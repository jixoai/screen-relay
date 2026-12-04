#include "backend.hpp"
#ifdef RELAY_AUDIO
#if defined(RELAY_BACKEND_x11) || defined(RELAY_BACKEND_wayland)
#include "backends/linux/audio.hpp"
#endif
#ifdef RELAY_BACKEND_macos
#include "backends/macos/audio.hpp"
#endif
#ifdef RELAY_BACKEND_windows
#include "backends/windows/audio.hpp"
#endif
#endif
#include <stdexcept>

namespace relay {
#ifdef RELAY_BACKEND_x11
namespace x11 {
bool initializeNativeBackend(const std::string& output);
std::unique_ptr<CaptureSource> makeCaptureSource();
std::unique_ptr<InputBackend> makeInputBackend();
std::unique_ptr<ClipboardBackend> makeClipboard(ClipboardChanged changed);
}
#endif
#ifdef RELAY_BACKEND_wayland
namespace wayland {
bool initializeNativeBackend(const std::string& output);
std::unique_ptr<CaptureSource> makeCaptureSource();
std::unique_ptr<InputBackend> makeInputBackend();
std::unique_ptr<ClipboardBackend> makeClipboard(ClipboardChanged changed);
}
#endif
#ifdef RELAY_BACKEND_windows
namespace windows {
bool initializeNativeBackend(const std::string& output);
std::unique_ptr<CaptureSource> makeCaptureSource();
std::unique_ptr<InputBackend> makeInputBackend();
std::unique_ptr<ClipboardBackend> makeClipboard(ClipboardChanged changed);
}
#endif
#ifdef RELAY_BACKEND_macos
namespace macos {
bool initializeNativeBackend(const std::string& output);
std::unique_ptr<CaptureSource> makeCaptureSource();
std::unique_ptr<InputBackend> makeInputBackend();
std::unique_ptr<ClipboardBackend> makeClipboard(ClipboardChanged changed);
}
#endif

namespace {
const Backend backends[] = {
#ifdef RELAY_BACKEND_x11
  {"x11", x11::initializeNativeBackend, x11::makeCaptureSource, x11::makeInputBackend, x11::makeClipboard,
#ifdef RELAY_AUDIO
   linux_audio::makeAudioBackend
#else
   nullptr
#endif
  },
#endif
#ifdef RELAY_BACKEND_wayland
  {"wayland", wayland::initializeNativeBackend, wayland::makeCaptureSource, wayland::makeInputBackend, wayland::makeClipboard,
#ifdef RELAY_AUDIO
   linux_audio::makeAudioBackend
#else
   nullptr
#endif
  },
#endif
#ifdef RELAY_BACKEND_windows
  {"windows", windows::initializeNativeBackend, windows::makeCaptureSource, windows::makeInputBackend, windows::makeClipboard,
#ifdef RELAY_AUDIO
   windows::makeAudioBackend
#else
   nullptr
#endif
  },
#endif
#ifdef RELAY_BACKEND_macos
  {"macos", macos::initializeNativeBackend, macos::makeCaptureSource, macos::makeInputBackend, macos::makeClipboard,
#ifdef RELAY_AUDIO
   macos::makeAudioBackend
#else
   nullptr
#endif
  },
#endif
};
}

const Backend& defaultBackend() { return backends[0]; }
std::string backendNames() {
  std::string names;
  for (const auto& backend : backends) {
    if (!names.empty()) names += ", ";
    names += backend.name;
  }
  return names;
}
const Backend& backendFor(const std::string& name) {
  for (const auto& backend : backends)
    if (name == backend.name) return backend;
  throw std::runtime_error("Unknown backend '" + name + "'; compiled backends: " + backendNames());
}
}
