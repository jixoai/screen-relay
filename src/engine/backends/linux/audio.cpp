#include "backends/linux/audio.hpp"

#include <pulse/pulseaudio.h>

#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstring>
#include <memory>
#include <new>
#include <stdexcept>
#include <string>
#include <utility>
#include <vector>

namespace relay::linux_audio {
namespace {

constexpr uint32_t sample_rate = 48000;
constexpr uint32_t connect_timeout_usec = 3000000;
constexpr uint32_t reconnect_delay_usec = 1000000;
constexpr uint32_t capture_fragment_usec = 10000;
constexpr uint32_t mic_target_usec = 60000;
constexpr uint32_t mic_prebuffer_usec = 20000;
constexpr uint32_t mic_minimum_usec = 10000;
constexpr uint32_t mic_ceiling_usec = 120000;

const pa_sample_spec capture_format{PA_SAMPLE_S16LE, sample_rate, 2};
const pa_sample_spec mic_format{PA_SAMPLE_S16LE, sample_rate, 1};

uint64_t nowMicros() {
  return static_cast<uint64_t>(std::chrono::duration_cast<std::chrono::microseconds>(
                                   std::chrono::steady_clock::now().time_since_epoch())
                                   .count());
}

void logLine(const std::string& message) { std::fprintf(stderr, "screen-relay audio: %s\n", message.c_str()); }

class LoopLock {
 public:
  explicit LoopLock(pa_threaded_mainloop* mainloop) : loop(mainloop) {
    if (pa_threaded_mainloop_in_thread(loop)) return;
    pa_threaded_mainloop_lock(loop);
    locked = true;
  }
  ~LoopLock() {
    if (locked) pa_threaded_mainloop_unlock(loop);
  }
  LoopLock(const LoopLock&) = delete;
  LoopLock& operator=(const LoopLock&) = delete;

 private:
  pa_threaded_mainloop* loop;
  bool locked = false;
};

class PulseBackend final : public AudioBackend {
 public:
  explicit PulseBackend(const AudioBackendConfig& settings);
  ~PulseBackend() override;

  AudioCapabilities capabilities() const override {
    LoopLock guard(loop);
    return caps;
  }
  bool startOutput(AudioOutputCallback on_pcm, AudioErrorCallback on_error) override;
  void stopOutput() override;
  bool startMicDemand(MicDemandCallback on_demand) override;
  void stopMicDemand() override;
  bool writeMicPcm(const int16_t* mono, size_t frames) override;
  void flushMic() override;

 private:
  enum class Link { connecting, ready, retrying, closing };

  enum class Boot { waiting, resolved, failed, expired };

  struct Startup {
    Boot outcome = Boot::waiting;
    std::string reason;
  };

  struct SinkScan {
    bool speaker = false;
    bool mic_sink = false;
    std::string monitor;
  };

  struct OutputRequest {
    PulseBackend* backend;
    uint32_t index;
  };

  struct UnloadWait {
    PulseBackend* backend;
    bool done = false;
  };

  void openConnection();
  void becomeReady();
  void loseConnection();
  void connectFailed(const std::string& reason);
  void scheduleRetry();
  void cancelRetry();
  void armDeadline();
  void cancelDeadline();
  void shutdown();

  void startResolution();
  void resolveManaged();
  void resolveAttached();
  void findManagedMic();
  void findAttachedMic();
  void loadAttachedModules();
  void checkMicSink();
  void lookupRemapMicIndex();
  void finishResolution();
  void resolutionFailed(const std::string& reason);
  void micUnavailable(const std::string& reason);
  void unloadModule(uint32_t module);
  void unloadModules();

  void openCapture();
  void closeCapture();
  void readCapture();
  void openMic();
  void closeMic();

  void startWatcher();
  void stopWatcher();
  void handleListed(const pa_source_output_info* info, int eol);
  void fetchOutput(uint32_t index);
  void publishDemand();
  SourceOutput convert(const pa_source_output_info& info) const;
  void reportError(const std::string& message);

  static void onContextState(pa_context* context, void* userdata);
  static void onStartupTimeout(pa_mainloop_api* api, pa_time_event* event, const struct timeval* tv, void* userdata);
  static void onRetryTimer(pa_mainloop_api* api, pa_time_event* event, const struct timeval* tv, void* userdata);
  static void onCaptureReadable(pa_stream* stream, size_t nbytes, void* userdata);
  static void onCaptureStateChanged(pa_stream* stream, void* userdata);
  static void onMicStateChanged(pa_stream* stream, void* userdata);
  static void onSubscribeEvent(pa_context* context, pa_subscription_event_type_t type, uint32_t index, void* userdata);
  static void onSubscribed(pa_context* context, int success, void* userdata);
  static void onOutputListed(pa_context* context, const pa_source_output_info* info, int eol, void* userdata);
  static void onOutputFetched(pa_context* context, const pa_source_output_info* info, int eol, void* userdata);
  static void onSinkLine(pa_context* context, const pa_sink_info* info, int eol, void* userdata);
  static void onManagedMicSource(pa_context* context, const pa_source_info* info, int eol, void* userdata);
  static void onAttachedSource(pa_context* context, const pa_source_info* info, int eol, void* userdata);
  static void onMicSinkLine(pa_context* context, const pa_sink_info* info, int eol, void* userdata);
  static void onNullSinkLoaded(pa_context* context, uint32_t index, void* userdata);
  static void onRemapSourceLoaded(pa_context* context, uint32_t index, void* userdata);
  static void onRemapMicIndex(pa_context* context, const pa_source_info* info, int eol, void* userdata);
  static void onModuleUnloaded(pa_context* context, int success, void* userdata);

  AudioBackendConfig config;
  AudioCapabilities caps;
  pa_threaded_mainloop* loop = nullptr;
  pa_context* ctx = nullptr;
  pa_stream* capture = nullptr;
  pa_stream* mic = nullptr;
  pa_time_event* retry = nullptr;
  pa_time_event* deadline = nullptr;
  Link link = Link::connecting;
  Startup* startup = nullptr;
  std::string capture_source;
  uint32_t mic_index = PA_INVALID_INDEX;
  std::vector<uint32_t> modules;
  SinkScan scan;
  AudioOutputCallback on_pcm;
  AudioErrorCallback on_error;
  MicDemandCallback on_demand;
  MicDemandReconciler reconciler;
  bool demand_delivered = false;
};

PulseBackend::PulseBackend(const AudioBackendConfig& settings) : config(settings) {
  loop = pa_threaded_mainloop_new();
  if (!loop) throw std::runtime_error("PulseAudio is unavailable: cannot create a main loop");
  if (pa_threaded_mainloop_start(loop) < 0) {
    pa_threaded_mainloop_free(loop);
    loop = nullptr;
    throw std::runtime_error("PulseAudio is unavailable: cannot start the main loop thread");
  }
  try {
    LoopLock guard(loop);
    Startup waiting;
    startup = &waiting;
    openConnection();
    armDeadline();
    while (waiting.outcome == Boot::waiting) pa_threaded_mainloop_wait(loop);
    cancelDeadline();
    startup = nullptr;
    if (waiting.outcome == Boot::expired) throw std::runtime_error("PulseAudio is unavailable: the server did not answer in time");
    if (waiting.outcome == Boot::failed) throw std::runtime_error("PulseAudio is unavailable: " + waiting.reason);
  } catch (...) {
    startup = nullptr;
    {
      LoopLock guard(loop);
      shutdown();
    }
    pa_threaded_mainloop_stop(loop);
    pa_threaded_mainloop_free(loop);
    loop = nullptr;
    throw;
  }
}

PulseBackend::~PulseBackend() {
  if (!loop) return;
  {
    LoopLock guard(loop);
    shutdown();
  }
  pa_threaded_mainloop_stop(loop);
  pa_threaded_mainloop_free(loop);
  loop = nullptr;
}

bool PulseBackend::startOutput(AudioOutputCallback pcm, AudioErrorCallback error) {
  LoopLock guard(loop);
  if (!caps.output) return false;
  on_pcm = std::move(pcm);
  on_error = std::move(error);
  if (ctx && link == Link::ready && !capture && !capture_source.empty()) openCapture();
  return true;
}

void PulseBackend::stopOutput() {
  LoopLock guard(loop);
  on_pcm = nullptr;
  on_error = nullptr;
}

bool PulseBackend::startMicDemand(MicDemandCallback callback) {
  LoopLock guard(loop);
  if (!caps.microphone) return false;
  on_demand = std::move(callback);
  if (ctx && link == Link::ready && !mic) openMic();
  return true;
}

void PulseBackend::stopMicDemand() {
  LoopLock guard(loop);
  on_demand = nullptr;
  closeMic();
  stopWatcher();
}

bool PulseBackend::writeMicPcm(const int16_t* mono, size_t frames) {
  LoopLock guard(loop);
  if (!mic || pa_stream_get_state(mic) != PA_STREAM_READY) return false;
  if (!mono || frames == 0) return true;
  return pa_stream_write(mic, mono, frames * sizeof(int16_t), nullptr, 0, PA_SEEK_RELATIVE) == 0;
}

void PulseBackend::flushMic() {
  LoopLock guard(loop);
  if (!mic || pa_stream_get_state(mic) != PA_STREAM_READY) return;
  if (pa_operation* operation = pa_stream_flush(mic, nullptr, nullptr)) pa_operation_unref(operation);
}

void PulseBackend::openConnection() {
  if (link == Link::closing) return;
  link = Link::connecting;
  pa_proplist* properties = pa_proplist_new();
  if (properties) pa_proplist_sets(properties, PA_PROP_APPLICATION_NAME, "screen-relay");
  ctx = pa_context_new_with_proplist(pa_threaded_mainloop_get_api(loop), "screen-relay", properties);
  if (properties) pa_proplist_free(properties);
  if (!ctx) {
    connectFailed("cannot create a PulseAudio context");
    return;
  }
  pa_context* context = ctx;
  pa_context_set_state_callback(context, &PulseBackend::onContextState, this);
  if (pa_context_connect(context, nullptr, PA_CONTEXT_NOAUTOSPAWN, nullptr) < 0 && ctx == context) {
    const std::string reason = pa_strerror(pa_context_errno(context));
    pa_context_set_state_callback(context, nullptr, nullptr);
    pa_context_unref(context);
    ctx = nullptr;
    connectFailed("cannot connect to the PulseAudio server: " + reason);
  }
}

void PulseBackend::becomeReady() {
  if (link == Link::ready || link == Link::closing) return;
  link = Link::ready;
  startResolution();
}

void PulseBackend::loseConnection() {
  if (link == Link::closing) return;
  const std::string reason = ctx ? pa_strerror(pa_context_errno(ctx)) : "the PulseAudio connection was lost";
  closeCapture();
  closeMic();
  if (ctx) {
    pa_context_set_subscribe_callback(ctx, nullptr, nullptr);
    pa_context_set_state_callback(ctx, nullptr, nullptr);
    pa_context_disconnect(ctx);
    pa_context_unref(ctx);
    ctx = nullptr;
  }
  reconciler.disconnected();
  publishDemand();
  modules.clear();
  link = Link::retrying;
  if (startup) {
    startup->outcome = Boot::failed;
    startup->reason = reason;
    pa_threaded_mainloop_signal(loop, 0);
    return;
  }
  scheduleRetry();
}

void PulseBackend::connectFailed(const std::string& reason) {
  logLine(reason);
  if (startup) {
    startup->outcome = Boot::failed;
    startup->reason = reason;
    pa_threaded_mainloop_signal(loop, 0);
    return;
  }
  scheduleRetry();
}

void PulseBackend::scheduleRetry() {
  if (retry || link == Link::closing) return;
  pa_mainloop_api* api = pa_threaded_mainloop_get_api(loop);
  struct timeval when;
  pa_gettimeofday(&when);
  pa_timeval_add(&when, reconnect_delay_usec);
  retry = api->time_new(api, &when, &PulseBackend::onRetryTimer, this);
  if (!retry) logLine("cannot schedule a PulseAudio reconnect");
}

void PulseBackend::cancelRetry() {
  if (!retry) return;
  pa_threaded_mainloop_get_api(loop)->time_free(retry);
  retry = nullptr;
}

void PulseBackend::armDeadline() {
  if (deadline) return;
  pa_mainloop_api* api = pa_threaded_mainloop_get_api(loop);
  struct timeval when;
  pa_gettimeofday(&when);
  pa_timeval_add(&when, connect_timeout_usec);
  deadline = api->time_new(api, &when, &PulseBackend::onStartupTimeout, this);
}

void PulseBackend::cancelDeadline() {
  if (!deadline) return;
  pa_threaded_mainloop_get_api(loop)->time_free(deadline);
  deadline = nullptr;
}

void PulseBackend::shutdown() {
  link = Link::closing;
  cancelDeadline();
  cancelRetry();
  closeCapture();
  closeMic();
  if (ctx) {
    pa_context_set_subscribe_callback(ctx, nullptr, nullptr);
    unloadModules();
    pa_context_disconnect(ctx);
    pa_context_set_state_callback(ctx, nullptr, nullptr);
    pa_context_unref(ctx);
    ctx = nullptr;
  }
  reconciler.disconnected();
}

void PulseBackend::startResolution() {
  scan = SinkScan{};
  mic_index = PA_INVALID_INDEX;
  capture_source.clear();
  caps = AudioCapabilities{};
  if (config.attached_display) {
    resolveAttached();
  } else {
    resolveManaged();
  }
}

void PulseBackend::resolveManaged() {
  if (pa_operation* operation = pa_context_get_sink_info_list(ctx, &PulseBackend::onSinkLine, this)) {
    pa_operation_unref(operation);
  } else {
    resolutionFailed("cannot list the PulseAudio sinks");
  }
}

void PulseBackend::resolveAttached() {
  capture_source = "@DEFAULT_MONITOR@";
  if (!config.enable_mic) {
    finishResolution();
    return;
  }
  findAttachedMic();
}

void PulseBackend::onSinkLine(pa_context*, const pa_sink_info* info, int eol, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (eol == 0) {
    if (!info || !info->name) return;
    if (std::strcmp(info->name, speaker_sink) == 0) {
      backend->scan.speaker = true;
      if (info->monitor_source_name) backend->scan.monitor = info->monitor_source_name;
    } else if (std::strcmp(info->name, mic_sink) == 0) {
      backend->scan.mic_sink = true;
    }
    return;
  }
  if (backend->link != Link::ready) return;
  if (!backend->scan.speaker || backend->scan.monitor.empty()) {
    backend->resolutionFailed(std::string("the ") + speaker_sink + " sink is not available");
    return;
  }
  backend->capture_source = backend->scan.monitor;
  if (!backend->config.enable_mic || !backend->scan.mic_sink) {
    backend->finishResolution();
    return;
  }
  backend->findManagedMic();
}

void PulseBackend::findManagedMic() {
  if (pa_operation* operation = pa_context_get_source_info_by_name(ctx, mic_source, &PulseBackend::onManagedMicSource, this)) {
    pa_operation_unref(operation);
  } else {
    resolutionFailed("cannot query the relay microphone source");
  }
}

void PulseBackend::onManagedMicSource(pa_context*, const pa_source_info* info, int eol, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (eol == 0) {
    if (info) backend->mic_index = info->index;
    return;
  }
  if (backend->link != Link::ready) return;
  if (backend->mic_index == PA_INVALID_INDEX) {
    backend->finishResolution();
    return;
  }
  backend->checkMicSink();
}

void PulseBackend::findAttachedMic() {
  if (pa_operation* operation = pa_context_get_source_info_by_name(ctx, mic_source, &PulseBackend::onAttachedSource, this)) {
    pa_operation_unref(operation);
  } else {
    micUnavailable("cannot query the relay microphone source");
  }
}

void PulseBackend::onAttachedSource(pa_context*, const pa_source_info* info, int eol, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (eol == 0) {
    if (info) backend->mic_index = info->index;
    return;
  }
  if (backend->link != Link::ready) return;
  if (backend->mic_index != PA_INVALID_INDEX) {
    backend->checkMicSink();
    return;
  }
  backend->loadAttachedModules();
}

void PulseBackend::loadAttachedModules() {
  if (pa_operation* operation = pa_context_load_module(
          ctx, "module-null-sink",
          "sink_name=relay_mic_sink rate=48000 channels=1 sink_properties=device.description=screen-relay-mic-input",
          &PulseBackend::onNullSinkLoaded, this)) {
    pa_operation_unref(operation);
  } else {
    micUnavailable("cannot load the relay microphone sink");
  }
}

void PulseBackend::onNullSinkLoaded(pa_context*, uint32_t index, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (backend->link != Link::ready) return;
  if (index == PA_INVALID_INDEX) {
    backend->micUnavailable("cannot load the relay microphone sink");
    return;
  }
  backend->modules.push_back(index);
  if (pa_operation* operation = pa_context_load_module(
          backend->ctx, "module-remap-source",
          "source_name=relay_mic master=relay_mic_sink.monitor channels=1 source_properties=device.description=screen-relay-microphone",
          &PulseBackend::onRemapSourceLoaded, backend)) {
    pa_operation_unref(operation);
  } else {
    backend->unloadModule(index);
    backend->micUnavailable("cannot load the relay microphone source");
  }
}

void PulseBackend::onRemapSourceLoaded(pa_context*, uint32_t index, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (backend->link != Link::ready) return;
  if (index == PA_INVALID_INDEX) {
    if (!backend->modules.empty()) backend->unloadModule(backend->modules.back());
    backend->micUnavailable("cannot load the relay microphone source");
    return;
  }
  backend->modules.push_back(index);
  backend->lookupRemapMicIndex();
}

void PulseBackend::lookupRemapMicIndex() {
  if (pa_operation* operation = pa_context_get_source_info_by_name(ctx, mic_source, &PulseBackend::onRemapMicIndex, this)) {
    pa_operation_unref(operation);
  } else {
    micUnavailable("cannot query the relay microphone source");
  }
}

void PulseBackend::onRemapMicIndex(pa_context*, const pa_source_info* info, int eol, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (eol == 0) {
    if (info) backend->mic_index = info->index;
    return;
  }
  if (backend->link != Link::ready) return;
  if (backend->mic_index == PA_INVALID_INDEX) {
    backend->micUnavailable("the relay microphone source did not appear");
    return;
  }
  backend->finishResolution();
}

void PulseBackend::checkMicSink() {
  scan.mic_sink = false;
  if (pa_operation* operation = pa_context_get_sink_info_by_name(ctx, mic_sink, &PulseBackend::onMicSinkLine, this)) {
    pa_operation_unref(operation);
  } else {
    mic_index = PA_INVALID_INDEX;
    finishResolution();
  }
}

void PulseBackend::onMicSinkLine(pa_context*, const pa_sink_info* info, int eol, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (eol == 0) {
    if (info) backend->scan.mic_sink = true;
    return;
  }
  if (backend->link != Link::ready) return;
  if (!backend->scan.mic_sink) backend->mic_index = PA_INVALID_INDEX;
  backend->finishResolution();
}

void PulseBackend::finishResolution() {
  scan = SinkScan{};
  caps = AudioCapabilities{};
  caps.output = config.enable_output && !capture_source.empty();
  caps.microphone = config.enable_mic && mic_index != PA_INVALID_INDEX;
  caps.mic_demand = caps.microphone;
  caps.loopback_mix = config.attached_display;
  caps.sample_rate = sample_rate;
  if (startup) {
    startup->outcome = Boot::resolved;
    pa_threaded_mainloop_signal(loop, 0);
  }
  if (caps.output && !capture) openCapture();
  if (on_demand && caps.microphone && !mic) openMic();
}

void PulseBackend::resolutionFailed(const std::string& reason) {
  scan = SinkScan{};
  mic_index = PA_INVALID_INDEX;
  capture_source.clear();
  caps = AudioCapabilities{};
  caps.loopback_mix = config.attached_display;
  caps.sample_rate = sample_rate;
  logLine(reason);
  if (startup) {
    startup->outcome = Boot::failed;
    startup->reason = reason;
    pa_threaded_mainloop_signal(loop, 0);
    return;
  }
  closeCapture();
  closeMic();
  stopWatcher();
}

void PulseBackend::micUnavailable(const std::string& reason) {
  logLine(reason);
  mic_index = PA_INVALID_INDEX;
  finishResolution();
}

void PulseBackend::unloadModule(uint32_t module) {
  const auto at = std::find(modules.begin(), modules.end(), module);
  if (at != modules.end()) modules.erase(at);
  if (!ctx || pa_context_get_state(ctx) != PA_CONTEXT_READY) return;
  if (pa_operation* operation = pa_context_unload_module(ctx, module, nullptr, nullptr)) pa_operation_unref(operation);
}

void PulseBackend::unloadModules() {
  if (!ctx || pa_context_get_state(ctx) != PA_CONTEXT_READY) {
    modules.clear();
    return;
  }
  for (uint32_t module : modules) {
    UnloadWait waiting{this};
    pa_operation* operation = pa_context_unload_module(ctx, module, &PulseBackend::onModuleUnloaded, &waiting);
    if (!operation) continue;
    while (pa_operation_get_state(operation) == PA_OPERATION_RUNNING && !waiting.done) {
      pa_threaded_mainloop_wait(loop);
    }
    pa_operation_unref(operation);
  }
  modules.clear();
}

void PulseBackend::onModuleUnloaded(pa_context*, int, void* userdata) {
  auto* waiting = static_cast<UnloadWait*>(userdata);
  waiting->done = true;
  pa_threaded_mainloop_signal(waiting->backend->loop, 0);
}

void PulseBackend::openCapture() {
  capture = pa_stream_new(ctx, "screen-relay desktop audio", &capture_format, nullptr);
  if (!capture) {
    reportError("cannot create the desktop audio capture stream");
    return;
  }
  pa_stream_set_state_callback(capture, &PulseBackend::onCaptureStateChanged, this);
  pa_stream_set_read_callback(capture, &PulseBackend::onCaptureReadable, this);
  pa_buffer_attr attributes{};
  attributes.maxlength = static_cast<uint32_t>(-1);
  attributes.fragsize = static_cast<uint32_t>(pa_usec_to_bytes(capture_fragment_usec, &capture_format));
  if (pa_stream_connect_record(capture, capture_source.c_str(), &attributes, PA_STREAM_ADJUST_LATENCY) < 0) {
    reportError(std::string("cannot record desktop audio: ") + pa_strerror(pa_context_errno(ctx)));
    closeCapture();
  }
}

void PulseBackend::closeCapture() {
  if (!capture) return;
  pa_stream* stream = capture;
  capture = nullptr;
  pa_stream_set_read_callback(stream, nullptr, nullptr);
  pa_stream_set_state_callback(stream, nullptr, nullptr);
  pa_stream_disconnect(stream);
  pa_stream_unref(stream);
}

void PulseBackend::onCaptureReadable(pa_stream*, size_t, void* userdata) {
  static_cast<PulseBackend*>(userdata)->readCapture();
}

void PulseBackend::readCapture() {
  for (;;) {
    if (!capture) return;
    pa_stream* stream = capture;
    const void* data = nullptr;
    size_t bytes = 0;
    if (pa_stream_peek(stream, &data, &bytes) < 0) {
      reportError(std::string("cannot read desktop audio: ") +
                  pa_strerror(ctx ? pa_context_errno(ctx) : PA_ERR_UNKNOWN));
      closeCapture();
      return;
    }
    if (bytes == 0) return;
    const AudioOutputCallback callback = on_pcm;
    if (data && callback) callback(static_cast<const int16_t*>(data), bytes / 4, nowMicros());
    if (capture != stream) return;
    pa_stream_drop(stream);
  }
}

void PulseBackend::onCaptureStateChanged(pa_stream* stream, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (backend->capture != stream || backend->link != Link::ready) return;
  if (pa_stream_get_state(stream) != PA_STREAM_FAILED) return;
  backend->reportError(std::string("desktop audio capture stopped: ") +
                       pa_strerror(backend->ctx ? pa_context_errno(backend->ctx) : PA_ERR_UNKNOWN));
  backend->closeCapture();
}

void PulseBackend::openMic() {
  mic = pa_stream_new(ctx, "screen-relay microphone", &mic_format, nullptr);
  if (!mic) {
    reportError("cannot create the microphone playback stream");
    stopWatcher();
    return;
  }
  pa_stream_set_state_callback(mic, &PulseBackend::onMicStateChanged, this);
  pa_buffer_attr attributes{};
  attributes.maxlength = static_cast<uint32_t>(pa_usec_to_bytes(mic_ceiling_usec, &mic_format));
  attributes.tlength = static_cast<uint32_t>(pa_usec_to_bytes(mic_target_usec, &mic_format));
  attributes.prebuf = static_cast<uint32_t>(pa_usec_to_bytes(mic_prebuffer_usec, &mic_format));
  attributes.minreq = static_cast<uint32_t>(pa_usec_to_bytes(mic_minimum_usec, &mic_format));
  attributes.fragsize = static_cast<uint32_t>(-1);
  if (pa_stream_connect_playback(mic, mic_sink, &attributes, PA_STREAM_ADJUST_LATENCY, nullptr, nullptr) < 0) {
    reportError(std::string("cannot open the microphone stream: ") + pa_strerror(pa_context_errno(ctx)));
    closeMic();
    stopWatcher();
    return;
  }
  startWatcher();
}

void PulseBackend::closeMic() {
  if (!mic) return;
  pa_stream* stream = mic;
  mic = nullptr;
  pa_stream_set_state_callback(stream, nullptr, nullptr);
  pa_stream_disconnect(stream);
  pa_stream_unref(stream);
}

void PulseBackend::onMicStateChanged(pa_stream* stream, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (backend->mic != stream || backend->link != Link::ready) return;
  if (pa_stream_get_state(stream) != PA_STREAM_FAILED) return;
  backend->reportError(std::string("the microphone stream stopped: ") +
                       pa_strerror(backend->ctx ? pa_context_errno(backend->ctx) : PA_ERR_UNKNOWN));
  backend->closeMic();
  backend->stopWatcher();
}

void PulseBackend::startWatcher() {
  reconciler.connected(mic_index);
  publishDemand();
  pa_context_set_subscribe_callback(ctx, &PulseBackend::onSubscribeEvent, this);
  if (pa_operation* operation =
          pa_context_subscribe(ctx, PA_SUBSCRIPTION_MASK_SOURCE_OUTPUT, &PulseBackend::onSubscribed, this)) {
    pa_operation_unref(operation);
  } else {
    logLine("cannot subscribe to PulseAudio source output events");
    stopWatcher();
  }
}

void PulseBackend::stopWatcher() {
  if (ctx && pa_context_get_state(ctx) == PA_CONTEXT_READY) {
    pa_context_set_subscribe_callback(ctx, nullptr, nullptr);
    if (pa_operation* operation = pa_context_subscribe(ctx, PA_SUBSCRIPTION_MASK_NULL, nullptr, nullptr)) {
      pa_operation_unref(operation);
    }
  }
  reconciler.disconnected();
  publishDemand();
}

void PulseBackend::onSubscribed(pa_context* context, int success, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (!success) {
    logLine(std::string("cannot watch microphone demand: ") + pa_strerror(pa_context_errno(context)));
    backend->stopWatcher();
    return;
  }
  backend->reconciler.subscribed();
  backend->publishDemand();
  if (pa_operation* operation = pa_context_get_source_output_info_list(context, &PulseBackend::onOutputListed, backend)) {
    pa_operation_unref(operation);
  } else {
    backend->handleListed(nullptr, -1);
  }
}

void PulseBackend::onOutputListed(pa_context*, const pa_source_output_info* info, int eol, void* userdata) {
  static_cast<PulseBackend*>(userdata)->handleListed(info, eol);
}

void PulseBackend::handleListed(const pa_source_output_info* info, int eol) {
  if (eol == 0) {
    if (!info) return;
    reconciler.listed(convert(*info));
    publishDemand();
    return;
  }
  if (eol < 0) logLine("cannot list the PulseAudio source outputs");
  const std::vector<uint32_t> indices = reconciler.listDone();
  publishDemand();
  for (uint32_t index : indices) fetchOutput(index);
}

void PulseBackend::onSubscribeEvent(pa_context*, pa_subscription_event_type_t type, uint32_t index, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if ((static_cast<int>(type) & PA_SUBSCRIPTION_EVENT_FACILITY_MASK) != PA_SUBSCRIPTION_EVENT_SOURCE_OUTPUT) return;
  StreamEvent kind = StreamEvent::changed;
  switch (static_cast<int>(type) & PA_SUBSCRIPTION_EVENT_TYPE_MASK) {
    case PA_SUBSCRIPTION_EVENT_NEW:
      kind = StreamEvent::added;
      break;
    case PA_SUBSCRIPTION_EVENT_CHANGE:
      kind = StreamEvent::changed;
      break;
    case PA_SUBSCRIPTION_EVENT_REMOVE:
      kind = StreamEvent::removed;
      break;
    default:
      return;
  }
  const std::vector<uint32_t> indices = backend->reconciler.event(kind, index);
  backend->publishDemand();
  for (uint32_t fetch : indices) backend->fetchOutput(fetch);
}

void PulseBackend::fetchOutput(uint32_t index) {
  auto* request = new (std::nothrow) OutputRequest{this, index};
  if (!request) {
    logLine("cannot track a PulseAudio source output");
    return;
  }
  pa_operation* operation = pa_context_get_source_output_info(ctx, index, &PulseBackend::onOutputFetched, request);
  if (!operation) {
    delete request;
    logLine("cannot query a PulseAudio source output");
    return;
  }
  pa_operation_unref(operation);
}

void PulseBackend::onOutputFetched(pa_context*, const pa_source_output_info* info, int eol, void* userdata) {
  auto* request = static_cast<OutputRequest*>(userdata);
  PulseBackend* backend = request->backend;
  if (eol == 0) {
    if (info) {
      backend->reconciler.fetched(backend->convert(*info));
      backend->publishDemand();
    }
    return;
  }
  if (eol < 0) {
    backend->reconciler.missing(request->index);
    backend->publishDemand();
  }
  delete request;
}

void PulseBackend::publishDemand() {
  const bool demanded = reconciler.demanded();
  if (demanded == demand_delivered) return;
  demand_delivered = demanded;
  const MicDemandCallback callback = on_demand;
  if (callback) callback(demanded);
}

SourceOutput PulseBackend::convert(const pa_source_output_info& info) const {
  SourceOutput stream;
  stream.index = info.index;
  stream.source = info.source;
  stream.corked = info.corked != 0;
  stream.level_meter = info.resample_method && std::strcmp(info.resample_method, "peaks") == 0;
  if (!stream.level_meter && info.proplist) {
    const char* monitor = pa_proplist_gets(info.proplist, "stream.monitor");
    stream.level_meter = monitor && std::strcmp(monitor, "true") == 0;
  }
  stream.internal = info.client == PA_INVALID_INDEX || (ctx && info.client == pa_context_get_index(ctx));
  return stream;
}

void PulseBackend::reportError(const std::string& message) {
  logLine(message);
  const AudioErrorCallback callback = on_error;
  if (callback) callback(message);
}

void PulseBackend::onContextState(pa_context* context, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  if (backend->ctx != context) return;
  switch (pa_context_get_state(context)) {
    case PA_CONTEXT_READY:
      backend->becomeReady();
      break;
    case PA_CONTEXT_FAILED:
    case PA_CONTEXT_TERMINATED:
      backend->loseConnection();
      break;
    default:
      break;
  }
}

void PulseBackend::onStartupTimeout(pa_mainloop_api* api, pa_time_event* event, const struct timeval*, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  api->time_free(event);
  backend->deadline = nullptr;
  if (backend->startup && backend->startup->outcome == Boot::waiting) backend->startup->outcome = Boot::expired;
  pa_threaded_mainloop_signal(backend->loop, 0);
}

void PulseBackend::onRetryTimer(pa_mainloop_api* api, pa_time_event* event, const struct timeval*, void* userdata) {
  auto* backend = static_cast<PulseBackend*>(userdata);
  api->time_free(event);
  backend->retry = nullptr;
  backend->openConnection();
}

}

std::unique_ptr<AudioBackend> makeAudioBackend(const AudioBackendConfig& config) {
  return std::make_unique<PulseBackend>(config);
}

}
