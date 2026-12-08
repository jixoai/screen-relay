import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
  get: (a2, b) => (typeof require !== "undefined" ? require : a2)[b]
}) : x)(function(x) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: true }) : target2,
  mod
));

// node_modules/@vercel/detect-agent/dist/index.js
var require_dist = __commonJS({
  "node_modules/@vercel/detect-agent/dist/index.js"(exports, module) {
    "use strict";
    var __defProp2 = Object.defineProperty;
    var __getOwnPropDesc2 = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames2 = Object.getOwnPropertyNames;
    var __hasOwnProp2 = Object.prototype.hasOwnProperty;
    var __export = (target2, all) => {
      for (var name in all)
        __defProp2(target2, name, { get: all[name], enumerable: true });
    };
    var __copyProps2 = (to, from, except, desc) => {
      if (from && typeof from === "object" || typeof from === "function") {
        for (let key of __getOwnPropNames2(from))
          if (!__hasOwnProp2.call(to, key) && key !== except)
            __defProp2(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc2(from, key)) || desc.enumerable });
      }
      return to;
    };
    var __toCommonJS = (mod) => __copyProps2(__defProp2({}, "__esModule", { value: true }), mod);
    var src_exports = {};
    __export(src_exports, {
      KNOWN_AGENTS: () => KNOWN_AGENTS,
      determineAgent: () => determineAgent2
    });
    module.exports = __toCommonJS(src_exports);
    var import_promises4 = __require("node:fs/promises");
    var import_node_fs13 = __require("node:fs");
    var DEVIN_LOCAL_PATH = "/opt/.devin";
    var CURSOR = "cursor";
    var CURSOR_CLI = "cursor-cli";
    var CLAUDE = "claude";
    var COWORK = "cowork";
    var DEVIN = "devin";
    var REPLIT = "replit";
    var GEMINI = "gemini";
    var CODEX = "codex";
    var ANTIGRAVITY = "antigravity";
    var AUGMENT_CLI = "augment-cli";
    var OPENCODE = "opencode";
    var GITHUB_COPILOT = "github-copilot";
    var GITHUB_COPILOT_CLI = "github-copilot-cli";
    var V0 = "v0";
    var FX = "fx";
    var EVE = "eve";
    var KNOWN_AGENTS = {
      CURSOR,
      CURSOR_CLI,
      CLAUDE,
      COWORK,
      DEVIN,
      REPLIT,
      GEMINI,
      CODEX,
      ANTIGRAVITY,
      AUGMENT_CLI,
      OPENCODE,
      GITHUB_COPILOT,
      V0,
      FX,
      EVE
    };
    async function determineAgent2() {
      if (process.env.AI_AGENT) {
        const name = process.env.AI_AGENT.trim();
        if (name) {
          if (name === GITHUB_COPILOT || name === GITHUB_COPILOT_CLI) {
            return {
              isAgent: true,
              agent: { name: GITHUB_COPILOT }
            };
          }
          if (name === V0) {
            return {
              isAgent: true,
              agent: { name: V0 }
            };
          }
          return {
            isAgent: true,
            agent: { name }
          };
        }
      }
      if (process.env.CURSOR_TRACE_ID) {
        return { isAgent: true, agent: { name: CURSOR } };
      }
      if (process.env.CURSOR_AGENT || process.env.CURSOR_EXTENSION_HOST_ROLE === "agent-exec") {
        return { isAgent: true, agent: { name: CURSOR_CLI } };
      }
      if (process.env.GEMINI_CLI) {
        return { isAgent: true, agent: { name: GEMINI } };
      }
      if (process.env.CODEX_SANDBOX || process.env.CODEX_CI || process.env.CODEX_THREAD_ID) {
        return { isAgent: true, agent: { name: CODEX } };
      }
      if (process.env.ANTIGRAVITY_AGENT) {
        return { isAgent: true, agent: { name: ANTIGRAVITY } };
      }
      if (process.env.AUGMENT_AGENT) {
        return { isAgent: true, agent: { name: AUGMENT_CLI } };
      }
      if (process.env.OPENCODE === "1" || process.env.OPENCODE_CLIENT) {
        return { isAgent: true, agent: { name: OPENCODE } };
      }
      if (process.env.CLAUDECODE || process.env.CLAUDE_CODE) {
        if (process.env.CLAUDE_CODE_IS_COWORK) {
          return { isAgent: true, agent: { name: COWORK } };
        }
        return { isAgent: true, agent: { name: CLAUDE } };
      }
      if (process.env.REPL_ID) {
        return { isAgent: true, agent: { name: REPLIT } };
      }
      if (process.env.COPILOT_MODEL || process.env.COPILOT_ALLOW_ALL || process.env.COPILOT_GITHUB_TOKEN) {
        return { isAgent: true, agent: { name: GITHUB_COPILOT } };
      }
      try {
        await (0, import_promises4.access)(DEVIN_LOCAL_PATH, import_node_fs13.constants.F_OK);
        return { isAgent: true, agent: { name: DEVIN } };
      } catch (_error) {
      }
      return { isAgent: false, agent: void 0 };
    }
  }
});

// src/cli/client.ts
import { readFileSync as readFileSync5, writeFileSync as writeFileSync3 } from "node:fs";
import { resolve as resolve2 } from "node:path";

// src/sdk/index.ts
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";

// src/sdk/transport.ts
import { X509Certificate } from "node:crypto";
import { readFileSync } from "node:fs";
import { Agent as HttpAgent } from "node:http";
import { Agent as HttpsAgent } from "node:https";
import { isIP } from "node:net";
import { checkServerIdentity } from "node:tls";

// src/protocol/errors.ts
var ERROR_REASONS = {
  invalid_input: { class: "usage", code: "INVALID_ARGUMENT", exitCode: 2 },
  invalid_option: { class: "usage", code: "INVALID_ARGUMENT", exitCode: 2 },
  unknown_command: { class: "usage", code: "INVALID_ARGUMENT", exitCode: 2 },
  missing_input: { class: "missing_input", code: "INVALID_ARGUMENT", exitCode: 2 },
  missing_command: { class: "missing_input", code: "INVALID_ARGUMENT", exitCode: 2 },
  not_found: { class: "not_found", code: "NOT_FOUND", exitCode: 1 },
  not_running: { class: "not_found", code: "NOT_FOUND", exitCode: 1 },
  already_running: { class: "conflict", code: "BUSY", exitCode: 1 },
  port_in_use: { class: "conflict", code: "BUSY", exitCode: 1 },
  busy: { class: "conflict", code: "BUSY", exitCode: 1 },
  control_taken: { class: "conflict", code: "BUSY", exitCode: 1 },
  unreachable: { class: "network", code: "NETWORK_ERROR", exitCode: 1 },
  timeout: { class: "network", code: "TIMEOUT", exitCode: 1 },
  disconnected: { class: "network", code: "DISCONNECTED", exitCode: 1 },
  unauthorized: { class: "permission", code: "UNAUTHORIZED", exitCode: 1 },
  forbidden: { class: "permission", code: "UNAUTHORIZED", exitCode: 1 },
  unsupported_input: { class: "platform", code: "UNSUPPORTED", exitCode: 1 },
  unsupported_platform: { class: "platform", code: "UNSUPPORTED", exitCode: 1 },
  clipboard_unavailable: { class: "platform", code: "UNSUPPORTED", exitCode: 1 },
  audio_unavailable: { class: "platform", code: "UNSUPPORTED", exitCode: 1 },
  missing_dependency: { class: "platform", code: "UNSUPPORTED", exitCode: 1 },
  component_failed: { class: "platform", code: "HTTP_ERROR", exitCode: 1 },
  spawn_failed: { class: "platform", code: "IO_ERROR", exitCode: 1 },
  io_error: { class: "platform", code: "IO_ERROR", exitCode: 1 },
  protocol_error: { class: "platform", code: "PROTOCOL_ERROR", exitCode: 1 },
  invalid_config: { class: "config", code: "CONFIG_ERROR", exitCode: 1 },
  internal: { class: "bug", code: "INTERNAL", exitCode: 1 },
  canceled: { class: "canceled", code: "CANCELED", exitCode: 130 }
};
var LEGACY_REASONS = {
  INVALID_ARGUMENT: "invalid_input",
  NOT_FOUND: "not_found",
  BUSY: "busy",
  NETWORK_ERROR: "unreachable",
  TIMEOUT: "timeout",
  DISCONNECTED: "disconnected",
  UNAUTHORIZED: "unauthorized",
  UNSUPPORTED: "unsupported_input",
  HTTP_ERROR: "component_failed",
  IO_ERROR: "io_error",
  PROTOCOL_ERROR: "protocol_error",
  CONFIG_ERROR: "invalid_config",
  INTERNAL: "internal",
  CANCELED: "canceled"
};
var RelayError = class extends Error {
  code;
  reason;
  class;
  exitCode;
  hint;
  data;
  next;
  status;
  label;
  constructor(reason, message, options = {}) {
    super(message);
    this.name = "RelayError";
    this.reason = Object.hasOwn(ERROR_REASONS, reason) ? reason : Object.hasOwn(LEGACY_REASONS, reason) ? LEGACY_REASONS[reason] : "internal";
    const definition = ERROR_REASONS[this.reason];
    this.code = definition.code;
    this.class = definition.class;
    this.exitCode = definition.exitCode;
    const details = typeof options === "string" ? { hint: options } : options;
    this.hint = details.hint;
    this.data = details.data;
    this.next = details.next;
    this.label = details.label;
    this.status = details.status ?? "error";
  }
};
function errorCodes(error, seen = /* @__PURE__ */ new Set()) {
  if (!error || typeof error !== "object" || seen.has(error)) return [];
  seen.add(error);
  const record2 = error;
  const codes = [];
  if (typeof record2.code === "string") codes.push(record2.code);
  if (Array.isArray(record2.errors)) for (const inner of record2.errors) codes.push(...errorCodes(inner, seen));
  if (record2.cause !== void 0) codes.push(...errorCodes(record2.cause, seen));
  return codes;
}
function errorText(error, seen = /* @__PURE__ */ new Set()) {
  if (!error || typeof error !== "object" || seen.has(error)) return "";
  seen.add(error);
  const record2 = error;
  const parts = [];
  if (typeof record2.message === "string") parts.push(record2.message);
  if (Array.isArray(record2.errors)) for (const inner of record2.errors) parts.push(errorText(inner, seen));
  if (record2.cause !== void 0) parts.push(errorText(record2.cause, seen));
  return parts.join(" ");
}
var CAUSES = {
  ECONNREFUSED: "Connection refused.",
  ENOTFOUND: "The host name did not resolve.",
  EAI_AGAIN: "The host name did not resolve.",
  ETIMEDOUT: "The request timed out.",
  ESOCKETTIMEDOUT: "The request timed out.",
  UND_ERR_CONNECT_TIMEOUT: "The request timed out.",
  UND_ERR_HEADERS_TIMEOUT: "The request timed out.",
  UND_ERR_BODY_TIMEOUT: "The request timed out.",
  ABORT_ERR: "The request timed out.",
  ECONNRESET: "The connection was reset.",
  EPIPE: "The connection was closed.",
  EHOSTUNREACH: "The host was unreachable.",
  ENETUNREACH: "The network was unreachable."
};
var TLS_CODES = /TLS|SSL|CERT/;
var TIMEOUT_CODES = /* @__PURE__ */ new Set(["ETIMEDOUT", "ESOCKETTIMEDOUT", "UND_ERR_CONNECT_TIMEOUT", "UND_ERR_HEADERS_TIMEOUT", "UND_ERR_BODY_TIMEOUT", "ABORT_ERR", "TimeoutError"]);
function networkError(error) {
  const codes = errorCodes(error);
  const text = errorText(error);
  if (codes.some((code) => TLS_CODES.test(code)) || /certificate/i.test(text)) return new RelayError("unreachable", "The TLS certificate was rejected.");
  const timedOut = codes.some((code) => TIMEOUT_CODES.has(code)) || typeof error === "object" && error !== null && error.name === "AbortError" || /timed? ?out/i.test(text);
  const blocked = /bad port/i.test(text);
  const message = blocked ? "Connection refused." : codes.map((code) => CAUSES[code]).find(Boolean) ?? (timedOut ? "The request timed out." : "The connection failed.");
  return new RelayError(timedOut ? "timeout" : "unreachable", message);
}
function responseError(status, detail2) {
  const body = detail2 && typeof detail2 === "object" ? detail2 : {};
  const reason = status === 401 ? "unauthorized" : status === 403 ? "forbidden" : status === 404 ? "not_found" : status === 409 || status === 429 || status === 503 && body.error === "busy" || body.error === "busy" ? "busy" : body.error === "clipboard_busy" ? "busy" : body.error === "clipboard_too_large" ? "component_failed" : body.error === "clipboard_unavailable" ? "clipboard_unavailable" : status === 422 || body.error === "unsupported_input" ? "unsupported_input" : status === 400 || status === 413 || body.error === "invalid_input" ? "invalid_input" : "component_failed";
  const messages = {
    unauthorized: "The engine rejected the token.",
    forbidden: "The engine rejected the connection origin.",
    not_found: "The engine endpoint was not found.",
    busy: "Another controller holds control of the desktop.",
    unsupported_input: "The engine does not support this input.",
    invalid_input: "The engine rejected the input.",
    clipboard_unavailable: "The engine could not reach the desktop clipboard."
  };
  const index = Number.isInteger(body.index) && Number(body.index) >= 0 ? Number(body.index) : void 0;
  const applied = Number.isInteger(body.applied) && Number(body.applied) >= 0 ? Number(body.applied) : void 0;
  const details = {
    screenshot_unavailable: "The engine could not take a screenshot. Read the engine log with screen-relay logs engine.",
    invalid_text: "The clipboard text must be UTF-8 without NUL characters.",
    too_large: "The text is larger than the engine accepts.",
    clipboard_busy: "The desktop clipboard request queue is full.",
    clipboard_too_large: "The desktop clipboard exceeds the 256 KiB read limit."
  };
  const message = (typeof body.error === "string" && Object.hasOwn(details, body.error) ? details[body.error] : void 0) ?? messages[reason] ?? "The engine could not complete the request.";
  return new RelayError(reason, message, {
    ...body.error === "clipboard_busy" ? { hint: "Wait briefly, then retry." } : {},
    data: { httpStatus: status, ...index === void 0 ? {} : { index }, ...applied === void 0 ? {} : { applied } }
  });
}

// src/protocol/index.ts
var MAGIC = 1314081841;
var VERSION = 1;
var HEADER_SIZE = 20;
var INPUT_SIZE = 16;
var MAX_INPUT_BATCH = 256;
var MAX_BYTES_IN_FLIGHT = 8388608;
var MAX_CLIPBOARD_BYTES = 262144;
var SUBPROTOCOL = "nsl1";
var CLOSE_TAKEN = 4001;
var CLOSE_BUSY = 4003;
var MESSAGE_TYPES = { frame: 1, ack: 2, input: 3, controlReady: 4, inputResponse: 5, cursor: 6, clipboard: 7, audio: 8, mic: 9, audioState: 10, trackMask: 11 };
var INPUT_TYPES = { keyDown: 1, keyUp: 2, pointerMove: 3, buttonDown: 4, buttonUp: 5, wheel: 6, releaseAll: 7, text: 8 };
var AUDIO_FLAG_PCM = 1;
var AUDIO_STATE_OUTPUT = 1;
var AUDIO_STATE_MIC = 2;
var AUDIO_STATE_MIC_DEMAND = 4;
var AUDIO_STATE_LOOPBACK_MIX = 8;
var AUDIO_STATE_BG_CONTINUE = 16;
var AUDIO_STATE_AEC = 32;
var AUDIO_STATE_NS = 64;
var AUDIO_STATE_AGC = 128;
var MAX_MIC_BYTES = 3840;
var MAX_TYPE = MESSAGE_TYPES.trackMask;
var MAX_PAYLOAD = MAX_BYTES_IN_FLIGHT + 12;
function integer(value, min, max, name) {
  if (!Number.isInteger(value) || value < min || value > max) throw new RelayError("invalid_input", `Invalid ${name}`);
  return value;
}
function coordinate(value, name) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1) throw new RelayError("invalid_input", `Invalid ${name}`);
  return Math.round(value * 65535);
}
function encodeInputRecord(event) {
  if (!event || typeof event !== "object" || !Object.hasOwn(INPUT_TYPES, event.type)) throw new RelayError("invalid_input", "Unknown input type");
  const bytes = new Uint8Array(INPUT_SIZE);
  const view = new DataView(bytes.buffer);
  view.setUint8(0, INPUT_TYPES[event.type]);
  const buttons = integer(event.buttons ?? 0, 0, 31, "buttons");
  const modifiers = integer(event.modifiers ?? 0, 0, 255, "modifiers");
  if ((event.type === "releaseAll" || event.type === "text") && (buttons || modifiers)) throw new RelayError("invalid_input", "Release and text events require zero masks");
  view.setUint16(12, buttons);
  view.setUint16(14, modifiers);
  if (event.type === "pointerMove" || event.type === "buttonDown" || event.type === "buttonUp" || event.type === "wheel") {
    view.setUint16(8, coordinate(event.x, "x"));
    view.setUint16(10, coordinate(event.y, "y"));
  }
  if (event.type === "keyDown" || event.type === "keyUp") view.setUint16(2, integer(event.key, 0, 231, "key"));
  if (event.type === "buttonDown" || event.type === "buttonUp") view.setUint16(2, integer(event.button, 1, 3, "button"));
  if (event.type === "wheel") {
    if (event.axis !== "vertical" && event.axis !== "horizontal") throw new RelayError("invalid_input", "Invalid wheel axis");
    const delta = integer(event.delta, -1200, 1200, "wheel delta");
    if (delta % 120) throw new RelayError("invalid_input", "Wheel delta must be a multiple of 120");
    view.setUint16(2, event.axis === "horizontal" ? 1 : 0);
    view.setInt32(4, delta);
  }
  if (event.type === "text") {
    const codepoint = integer(event.codepoint, 1, 1114111, "Unicode scalar");
    if (codepoint >= 55296 && codepoint <= 57343) throw new RelayError("invalid_input", "Invalid Unicode scalar");
    view.setInt32(4, codepoint);
    view.setUint16(8, 0);
    view.setUint16(10, 0);
  }
  return bytes;
}
function encodeInputBatch(events) {
  if (!Array.isArray(events)) throw new RelayError("invalid_input", "Input must be an array");
  integer(events.length, 1, MAX_INPUT_BATCH, "input batch length");
  const bytes = new Uint8Array(events.length * INPUT_SIZE);
  for (let index = 0; index < events.length; index++) bytes.set(encodeInputRecord(events[index]), index * INPUT_SIZE);
  return bytes;
}
function batches(groups, limit = MAX_INPUT_BATCH) {
  integer(limit, 1, MAX_INPUT_BATCH, "input batch limit");
  const result = [];
  let batch = [];
  for (const group of groups) {
    if (group.length > limit) throw new RelayError("invalid_input", `An input group has more than ${limit} events`);
    if (batch.length + group.length > limit) {
      result.push(batch);
      batch = [];
    }
    batch.push(...group);
  }
  if (batch.length) result.push(batch);
  return result;
}
function maxFlags(type) {
  return type === MESSAGE_TYPES.frame || type === MESSAGE_TYPES.audio || type === MESSAGE_TYPES.mic ? 1 : 0;
}
function header(type, generation, sequence, size2, flags = 0) {
  integer(type, 1, MAX_TYPE, "message type");
  integer(generation, 1, 4294967295, "generation");
  integer(sequence, 0, 4294967295, "sequence");
  integer(size2, 0, MAX_PAYLOAD, "payload length");
  integer(flags, 0, maxFlags(type), "flags");
  const bytes = new Uint8Array(HEADER_SIZE + size2);
  const view = new DataView(bytes.buffer);
  view.setUint32(0, MAGIC);
  view.setUint8(4, VERSION);
  view.setUint8(5, type);
  view.setUint16(6, flags);
  view.setUint32(8, generation);
  view.setUint32(12, sequence);
  view.setUint32(16, size2);
  return bytes;
}
function encodeInput(event, generation, sequence) {
  const bytes = header(MESSAGE_TYPES.input, generation, sequence, INPUT_SIZE);
  bytes.set(encodeInputRecord(event), HEADER_SIZE);
  return bytes;
}
function encodeAudioMic(data, generation, sequence, pcm = false) {
  if (!(data instanceof Uint8Array) || data.byteLength < 1 || data.byteLength > MAX_MIC_BYTES) throw new RelayError("invalid_input", "Invalid mic audio");
  if (pcm && data.byteLength % 2) throw new RelayError("invalid_input", "PCM mic audio must be an even number of bytes");
  const bytes = header(MESSAGE_TYPES.mic, generation, sequence, data.byteLength, pcm ? AUDIO_FLAG_PCM : 0);
  bytes.set(data, HEADER_SIZE);
  return bytes;
}
function parseHeader(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (data.byteLength < HEADER_SIZE || data.byteLength > HEADER_SIZE + MAX_PAYLOAD) throw new RelayError("protocol_error", "Invalid message length");
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const type = view.getUint8(5), flags = view.getUint16(6), generation = view.getUint32(8);
  if (view.getUint32(0) !== MAGIC || view.getUint8(4) !== VERSION || type < 1 || type > MAX_TYPE || flags > maxFlags(type) || !generation || view.getUint32(16) !== data.byteLength - HEADER_SIZE) {
    throw new RelayError("protocol_error", "Invalid message envelope");
  }
  return { type, flags, generation, sequence: view.getUint32(12), payloadLength: view.getUint32(16) };
}
function parseMessage(bytes) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const { type, flags, generation, sequence, payloadLength: size2 } = parseHeader(data);
  const view = new DataView(data.buffer, data.byteOffset + HEADER_SIZE, size2);
  const invalid2 = (what) => new RelayError("protocol_error", `Invalid ${what}`);
  if (type === MESSAGE_TYPES.frame) {
    if (size2 < 13 || !sequence) throw invalid2("frame header");
    const width = view.getUint16(0), height = view.getUint16(2), timestamp = view.getBigUint64(4);
    if (!width || !height || timestamp > BigInt(Number.MAX_SAFE_INTEGER)) throw invalid2("frame header");
    return { type: "frame", generation, sequence, keyframe: flags === 1, width, height, timestamp: Number(timestamp), data: data.subarray(HEADER_SIZE + 12) };
  }
  if (type === MESSAGE_TYPES.cursor) {
    if (size2 < 8 || sequence) throw invalid2("cursor envelope");
    const width = view.getUint16(0), height = view.getUint16(2), hotX = view.getUint16(4), hotY = view.getUint16(6);
    if (width > 256 || height > 256 || size2 !== 8 + width * height * 4 || (width && height ? hotX >= width || hotY >= height : width || height || hotX || hotY)) throw invalid2("cursor image");
    return { type: "cursor", generation, width, height, hotX, hotY, pixels: new Uint8ClampedArray(data.buffer, data.byteOffset + HEADER_SIZE + 8, size2 - 8) };
  }
  if (type === MESSAGE_TYPES.controlReady) {
    if (size2 !== 4 || sequence || !view.getUint16(0) || !view.getUint16(2)) throw invalid2("ready message");
    return { type: "controlReady", generation, width: view.getUint16(0), height: view.getUint16(2) };
  }
  if (type === MESSAGE_TYPES.inputResponse) {
    if (size2 !== 1 || !sequence || view.getUint8(0) > 2) throw invalid2("input response");
    return { type: "inputResponse", generation, sequence, status: view.getUint8(0) };
  }
  if (type === MESSAGE_TYPES.clipboard) {
    if (size2 || sequence) throw invalid2("clipboard notice");
    return { type: "clipboard", generation };
  }
  if (type === MESSAGE_TYPES.audio) {
    if (size2 <= 8 || !sequence || flags === AUDIO_FLAG_PCM && (size2 - 8) % 4) throw invalid2("audio message");
    const timestamp = view.getBigUint64(0);
    if (timestamp > BigInt(Number.MAX_SAFE_INTEGER)) throw invalid2("audio message");
    return {
      type: "audio",
      generation,
      sequence,
      format: flags === AUDIO_FLAG_PCM ? "pcm-s16le" : "opus",
      timestamp: Number(timestamp),
      data: data.subarray(HEADER_SIZE + 8)
    };
  }
  if (type === MESSAGE_TYPES.audioState) {
    if (size2 !== 3 || sequence) throw invalid2("audio state");
    const state = view.getUint8(0);
    return {
      type: "audioState",
      generation,
      output: (state & AUDIO_STATE_OUTPUT) !== 0,
      microphone: (state & AUDIO_STATE_MIC) !== 0,
      micDemanded: (state & AUDIO_STATE_MIC_DEMAND) !== 0,
      loopbackMix: (state & AUDIO_STATE_LOOPBACK_MIX) !== 0,
      backgroundContinue: (state & AUDIO_STATE_BG_CONTINUE) !== 0,
      echoCancellation: (state & AUDIO_STATE_AEC) !== 0,
      noiseSuppression: (state & AUDIO_STATE_NS) !== 0,
      autoGainControl: (state & AUDIO_STATE_AGC) !== 0,
      revision: view.getUint16(1)
    };
  }
  throw invalid2("message type");
}
function parseSocketTarget(path2) {
  if (path2 === "/control") return { socket: "control", clipboard: false, audio: null, video: true };
  if (path2 === "/stream") return { socket: "stream", clipboard: false, audio: null, video: true };
  if (typeof path2 !== "string" || !path2.startsWith("/stream?")) return null;
  const flags = path2.slice("/stream?".length);
  if (!flags) return null;
  const ranks = {
    "view=1": 0,
    "take=1": 1,
    "clipboard=1": 2,
    "audio=1": 3,
    "audio=pcm": 3,
    "video=0": 4,
    "codec=h264": 5,
    "codec=hevc": 5,
    "codec=av1": 5
  };
  const seen = /* @__PURE__ */ new Set();
  let last = -1;
  for (const flag of flags.split("&")) {
    if (!Object.hasOwn(ranks, flag) || ranks[flag] <= last) return null;
    last = ranks[flag];
    seen.add(flag);
  }
  const view = seen.has("view=1"), take = seen.has("take=1"), clipboard = seen.has("clipboard=1"), video = !seen.has("video=0");
  const audio = seen.has("audio=pcm") ? "pcm" : seen.has("audio=1") ? "opus" : null;
  const codec = seen.has("codec=hevc") ? "hevc" : seen.has("codec=av1") ? "av1" : seen.has("codec=h264") ? "h264" : void 0;
  if (view && take || view && clipboard || !video && !audio) return null;
  return { socket: view ? "watch" : take ? "take" : "stream", clipboard, audio, video, ...codec === void 0 ? {} : { codec } };
}
function streamPath(options = {}) {
  if (typeof options !== "object" || options === null) throw new RelayError("invalid_input", "Invalid stream options");
  const { view, take, clipboard, audio, video, codec } = options;
  for (const [name, value] of [["view", view], ["take", take], ["clipboard", clipboard], ["video", video]]) {
    if (value !== void 0 && typeof value !== "boolean") throw new RelayError("invalid_input", `Invalid stream option ${name}`);
  }
  if (audio !== void 0 && audio !== "opus" && audio !== "pcm") throw new RelayError("invalid_input", "Invalid stream audio");
  if (codec !== void 0 && codec !== "h264" && codec !== "hevc" && codec !== "av1") throw new RelayError("invalid_input", "Invalid stream codec");
  if (view && take) throw new RelayError("invalid_input", "View and take cannot be combined");
  if (view && clipboard) throw new RelayError("invalid_input", "View and clipboard cannot be combined");
  if (video === false && audio === void 0) throw new RelayError("invalid_input", "Audio is required when video is disabled");
  const flags = [];
  if (view) flags.push("view=1");
  if (take) flags.push("take=1");
  if (clipboard) flags.push("clipboard=1");
  if (audio !== void 0) flags.push(audio === "opus" ? "audio=1" : "audio=pcm");
  if (video === false) flags.push("video=0");
  if (codec !== void 0) flags.push(`codec=${codec}`);
  return flags.length ? `/stream?${flags.join("&")}` : "/stream";
}
function socketTarget(origin, path2, token) {
  if (parseSocketTarget(path2) === null) throw new RelayError("invalid_input", "Invalid socket path");
  const url = new URL(path2, origin);
  url.protocol = origin.protocol === "https:" ? "wss:" : "ws:";
  return { url, protocols: token ? [SUBPROTOCOL, `bearer.${token}`] : [SUBPROTOCOL] };
}
var HID_KEYS = {};
function assignKeys(first, names) {
  names.forEach((name, index) => {
    HID_KEYS[name] = first + index;
  });
}
assignKeys(4, Array.from({ length: 26 }, (_, index) => `Key${String.fromCharCode(65 + index)}`));
assignKeys(30, "Digit1 Digit2 Digit3 Digit4 Digit5 Digit6 Digit7 Digit8 Digit9 Digit0".split(" "));
assignKeys(40, "Enter Escape Backspace Tab Space Minus Equal BracketLeft BracketRight Backslash".split(" "));
assignKeys(51, "Semicolon Quote Backquote Comma Period Slash CapsLock".split(" "));
assignKeys(58, Array.from({ length: 12 }, (_, index) => `F${index + 1}`));
assignKeys(70, "PrintScreen ScrollLock Pause Insert Home PageUp Delete End PageDown ArrowRight ArrowLeft ArrowDown ArrowUp NumLock".split(" "));
assignKeys(84, "NumpadDivide NumpadMultiply NumpadSubtract NumpadAdd NumpadEnter Numpad1 Numpad2 Numpad3 Numpad4 Numpad5 Numpad6 Numpad7 Numpad8 Numpad9 Numpad0 NumpadDecimal".split(" "));
HID_KEYS.IntlBackslash = 100;
HID_KEYS.ContextMenu = 101;
assignKeys(104, Array.from({ length: 12 }, (_, index) => `F${index + 13}`));
assignKeys(224, "ControlLeft ShiftLeft AltLeft MetaLeft ControlRight ShiftRight AltRight MetaRight".split(" "));
Object.freeze(HID_KEYS);
var MODIFIERS = Object.freeze({ ctrl: 224, control: 224, shift: 225, alt: 226, super: 227, meta: 227, cmd: 227, win: 227 });
var NAMED_KEYS = Object.freeze({
  ...Object.fromEntries(Object.entries(HID_KEYS).filter(([name]) => !name.startsWith("Key") && !name.startsWith("Digit")).map(([name, code]) => [name.toLowerCase(), code])),
  return: 40,
  esc: 41,
  right: 79,
  left: 80,
  down: 81,
  up: 82,
  menu: 101
});
var characters = "abcdefghijklmnopqrstuvwxyz1234567890";
var punctuation = "-=[]\\";
var punctuationTail = ";'`,./";
var shifted = '!@#$%^&*()_+{}|:"~<>?';
var unshifted = "1234567890-=[]\\;'`,./";
function comboEvents(spec) {
  if (typeof spec !== "string" || !spec) throw new RelayError("invalid_input", "Invalid key combo");
  const split = spec === "+" || spec.endsWith("++") ? spec.length - 2 : spec.lastIndexOf("+");
  if (split === 0 && spec !== "+") throw new RelayError("invalid_input", `Invalid key combo "${spec}"`);
  const held = split > 0 ? spec.slice(0, split).split("+") : [];
  const key = spec === "+" || spec.endsWith("++") ? "+" : spec.slice(split + 1);
  const modifiers = [];
  for (const name of held) {
    if (!Object.hasOwn(MODIFIERS, name.toLowerCase())) throw new RelayError("invalid_input", `Invalid key combo "${spec}"`);
    const code2 = MODIFIERS[name.toLowerCase()];
    if (!modifiers.includes(code2)) modifiers.push(code2);
  }
  const lower = key.toLowerCase();
  let code = Object.hasOwn(NAMED_KEYS, lower) ? NAMED_KEYS[lower] : Object.hasOwn(MODIFIERS, lower) ? MODIFIERS[lower] : void 0;
  if (code === void 0 && key.length === 1) {
    const shiftedIndex = shifted.indexOf(key);
    const plain = shiftedIndex >= 0 ? unshifted[shiftedIndex] : lower;
    const index = characters.indexOf(plain);
    if (index >= 0) code = index + 4;
    else if (punctuation.includes(plain)) code = punctuation.indexOf(plain) + 45;
    else if (punctuationTail.includes(plain)) code = punctuationTail.indexOf(plain) + 51;
    else code = { "\n": 40, "	": 43, " ": 44 }[plain];
    if ((shiftedIndex >= 0 || /[A-Z]/.test(key)) && !modifiers.includes(225)) modifiers.push(225);
  }
  if (code === void 0 || !key) throw new RelayError("invalid_input", `Unknown key "${key}"`);
  const keys = [...modifiers.filter((modifier) => modifier !== code), code];
  return [...keys.map((key2) => ({ type: "keyDown", key: key2 })), ...keys.reverse().map((key2) => ({ type: "keyUp", key: key2 }))];
}
function textEvents(text) {
  if (typeof text !== "string") throw new RelayError("invalid_input", "Text must be a string");
  return Array.from(text, (character) => {
    const codepoint = character.codePointAt(0);
    if (!codepoint || codepoint >= 55296 && codepoint <= 57343) throw new RelayError("invalid_input", "Invalid Unicode scalar");
    return { type: "text", codepoint };
  });
}
function isLoopback(hostname) {
  return hostname === "localhost" || hostname === "127.0.0.1";
}
function validToken(token) {
  return typeof token === "string" && /^[0-9a-f]{64}$/.test(token);
}
function baseUrl(url, token) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw new RelayError("invalid_input", "Invalid server URL");
  }
  const local = isLoopback(parsed.hostname);
  if (!["http:", "https:"].includes(parsed.protocol) || !local && parsed.protocol !== "https:" || parsed.username || parsed.password || parsed.pathname !== "/" || parsed.search || parsed.hash) {
    throw new RelayError("invalid_input", "Server URL must be an HTTPS origin or loopback HTTP origin");
  }
  if (token !== void 0 && !validToken(token) || !local && !token) throw new RelayError("invalid_input", "Remote connections require a 64-character hexadecimal token");
  return parsed;
}

// src/sdk/transport.ts
var PEM_CERTIFICATE = /-----BEGIN CERTIFICATE-----[\s\S]*?-----END CERTIFICATE-----/;
function readCertificates(path2) {
  try {
    return readFileSync(path2);
  } catch (error) {
    throw new RelayError("io_error", `Cannot read certificate ${path2}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
function leafCertificate(pem, path2) {
  const block2 = PEM_CERTIFICATE.exec(pem.toString())?.[0];
  if (!block2) throw new RelayError("io_error", `Cannot read certificate ${path2}: the file contains no certificate`);
  try {
    const certificate = new X509Certificate(block2);
    return {
      der: certificate.raw,
      validFrom: Date.parse(certificate.validFrom),
      validTo: Date.parse(certificate.validTo)
    };
  } catch (error) {
    throw new RelayError("io_error", `Cannot read certificate ${path2}: ${error instanceof Error ? error.message : String(error)}`);
  }
}
function trust(target2) {
  if (target2.certificate) {
    return { kind: "certificate", certificate: leafCertificate(readCertificates(target2.certificate), target2.certificate) };
  }
  if (target2.ca) return { kind: "authority", bundle: readCertificates(target2.ca) };
  return { kind: "system" };
}
function verifyPin(pin, peer) {
  if (!peer.raw || !peer.raw.equals(pin.der)) return new Error("The server certificate does not match the pinned certificate.");
  const now = Date.now();
  if (!Number.isFinite(pin.validFrom) || !Number.isFinite(pin.validTo) || now < pin.validFrom || now > pin.validTo) {
    return new Error("The pinned certificate is not valid.");
  }
  return void 0;
}
var PinnedAgent = class extends HttpsAgent {
  constructor(pin, options, timeout2, signal) {
    super(options);
    this.timeout = timeout2;
    this.signal = signal;
    this.pin = pin;
  }
  timeout;
  signal;
  pin;
  createConnection(options, callback) {
    const socket = super.createConnection({ ...options, rejectUnauthorized: false });
    if (!socket || !callback) return socket;
    let state = "handshaking";
    const finish2 = (error) => {
      if (state !== "handshaking") return;
      state = error ? "failed" : "verified";
      clearTimeout(timer);
      socket.removeListener("error", fail);
      socket.removeListener("close", close);
      socket.removeListener("secureConnect", verify);
      this.signal?.removeEventListener("abort", abort);
      if (error) socket.destroy();
      callback(error, socket);
    };
    const fail = (error) => finish2(error);
    const close = () => finish2(new RelayError("unreachable", "The connection was closed."));
    const abort = () => finish2(new RelayError("canceled", "Request canceled."));
    const verify = () => finish2(verifyPin(this.pin, socket.getPeerCertificate()) ?? null);
    const timer = setTimeout(() => finish2(new RelayError("timeout", "The request timed out.")), this.timeout);
    socket.once("error", fail);
    socket.once("close", close);
    socket.once("secureConnect", verify);
    this.signal?.addEventListener("abort", abort, { once: true });
    if (this.signal?.aborted) abort();
    return void 0;
  }
};
function route(target2) {
  const identity2 = target2.url.hostname.replace(/^\[|\]$/g, "");
  return { dial: target2.connect ?? identity2, identity: identity2, ...isIP(identity2) ? {} : { servername: identity2 } };
}
function httpsAgent(where, trust2, timeout2, signal) {
  const servername = where.servername ? { servername: where.servername } : {};
  if (trust2.kind === "certificate") {
    return new PinnedAgent(trust2.certificate, { keepAlive: true, rejectUnauthorized: false, ...servername }, timeout2, signal);
  }
  const verify = (_dialed, certificate) => checkServerIdentity(where.identity, certificate);
  return new HttpsAgent({
    keepAlive: true,
    ...servername,
    checkServerIdentity: verify,
    ...trust2.kind === "authority" ? { ca: trust2.bundle } : {}
  });
}
function plan(target2) {
  if (!target2.ca && !target2.certificate && !target2.connect) return { kind: "fetch" };
  const where = route(target2);
  if (target2.url.protocol !== "https:") return { kind: "node", dial: where.dial, agent: new HttpAgent({ keepAlive: true }) };
  return { kind: "node", dial: where.dial, agent: httpsAgent(where, trust(target2), target2.timeout, target2.signal) };
}

// src/sdk/socket.ts
function openSocket(endpoint, path2, label) {
  if (endpoint.ca || endpoint.certificate || endpoint.connect) throw new RelayError("invalid_option", `${label} connections do not support ca, certificate, or connect options.`);
  if (endpoint.signal?.aborted) throw new RelayError("canceled", `${label} connection canceled.`);
  if (typeof WebSocket === "undefined") throw new RelayError("unsupported_platform", `${label} sessions require Node 22 or newer`);
  const { url, protocols } = socketTarget(endpoint.base, path2, endpoint.token);
  const socket = new WebSocket(url, protocols);
  socket.binaryType = "arraybuffer";
  return socket;
}
function decodeMessage(data) {
  if (!(data instanceof ArrayBuffer)) throw new Error("Non-binary message");
  return parseMessage(data);
}
function closeError(code, label) {
  if (code === CLOSE_TAKEN) return new RelayError("control_taken", "A viewer took control of the desktop.", { hint: "Wait for the viewer to release control, then connect again." });
  if (code === CLOSE_BUSY) return new RelayError("busy", "Another controller holds control of the desktop.", { hint: "Wait for it to release control, then connect again." });
  return new RelayError("disconnected", `${label} connection closed`);
}

// src/sdk/audio.ts
var SAMPLE_RATE = 48e3;
var MAX_RECORD_MS = 6e5;
var FRAME_MS = 20;
var MONO_BYTES_PER_MS = SAMPLE_RATE / 1e3 * 2;
var MIC_FRAME_BYTES = MONO_BYTES_PER_MS * FRAME_MS;
var STEREO_FRAME_BYTES = 4;
var OUTPUT_QUEUE_CHUNKS = 50;
var PACING_LEAD_MS = 60;
var STREAMED_DATA_SIZE = 4294967295;
var CONVERT_HINT = "Convert it to 16-bit PCM WAV at 48000 Hz, for example with ffmpeg -i input -ar 48000 -ac 1 -c:a pcm_s16le output.wav.";
function invalid(message, hint) {
  return new RelayError("invalid_input", message, hint ? { hint } : {});
}
function micUnavailable() {
  return new RelayError("audio_unavailable", "The desktop has no session microphone.", { hint: "Microphone input works on Linux sessions with audio.mic set to on-demand." });
}
function outputUnavailable() {
  return new RelayError("audio_unavailable", "The desktop has no audio output.", { hint: "Check audio.output in the host config, then run `screen-relay doctor` on the host." });
}
var AudioLink = class _AudioLink {
  constructor(socket, viewOnly, signal, timeout2, ready) {
    this.socket = socket;
    this.viewOnly = viewOnly;
    this.signal = signal;
    this.ready = ready;
    this.timer = setTimeout(() => this.finish(new RelayError("timeout", "Audio connection timed out")), timeout2);
    signal?.addEventListener("abort", this.cancel, { once: true });
    socket.addEventListener("error", () => this.finish(this.phase.name === "connecting" ? new RelayError("unreachable", "The connection failed.") : new RelayError("disconnected", "Audio connection failed")));
    socket.addEventListener("close", ({ code }) => this.finish(closeError(code, "Audio")));
    socket.addEventListener("message", ({ data }) => this.receive(data));
  }
  socket;
  viewOnly;
  signal;
  ready;
  phase = { name: "connecting" };
  generation = 0;
  sequence = 0;
  flags = { output: false, microphone: false, micDemanded: false };
  chunks = [];
  readers = [];
  sleepers = /* @__PURE__ */ new Set();
  observers = /* @__PURE__ */ new Set();
  timer;
  cancel = () => this.finish(new RelayError("canceled", "Audio connection canceled."));
  /** Opens `/stream?view=1&audio=pcm&video=0` when `viewOnly`, else `/stream?audio=pcm&video=0`, and resolves after the first audio state message. */
  static async open(endpoint, viewOnly) {
    const socket = openSocket(endpoint, streamPath(viewOnly ? { view: true, audio: "pcm", video: false } : { audio: "pcm", video: false }), "Audio");
    let link;
    await new Promise((resolve6, reject) => {
      link = new _AudioLink(socket, viewOnly, endpoint.signal, endpoint.timeout, { resolve: resolve6, reject });
    });
    return link;
  }
  get state() {
    return { ...this.flags };
  }
  get ended() {
    return this.phase.name === "closed" ? this.phase.error : void 0;
  }
  /** The public view of this connection. */
  stream() {
    const link = this;
    return {
      get output() {
        return link.output();
      },
      get micDemanded() {
        return link.flags.micDemanded;
      },
      onMicDemand: (listener) => link.onMicDemand(listener),
      write: (pcm) => link.write(pcm)
    };
  }
  output() {
    return { [Symbol.asyncIterator]: () => ({ next: () => this.read() }) };
  }
  onMicDemand(listener) {
    if (typeof listener !== "function") throw invalid("The microphone demand listener must be a function");
    return this.observe((previous, next) => {
      if (previous.micDemanded !== next.micDemanded) listener(next.micDemanded);
    });
  }
  /** Calls `observer` with the previous and new state on every audio state message and returns a function that removes it. */
  observe(observer) {
    this.observers.add(observer);
    return () => {
      this.observers.delete(observer);
    };
  }
  /** Ends the connection with `error`, which pending and later reads and writes reject with. */
  end(error) {
    this.finish(error);
  }
  async write(pcm) {
    this.writable();
    if (!(pcm instanceof Uint8Array) || pcm.length % 2) throw invalid("Microphone audio must be mono 48 kHz 16-bit PCM with an even byte length");
    if (!this.flags.microphone) throw micUnavailable();
    for (let offset = 0; offset < pcm.length; offset += MIC_FRAME_BYTES) {
      this.sequence = this.sequence % 4294967295 + 1;
      this.send(encodeAudioMic(pcm.subarray(offset, offset + MIC_FRAME_BYTES), this.generation, this.sequence, true));
    }
  }
  async input(event) {
    this.writable();
    this.send(encodeInput(event, this.generation, 0));
  }
  /** Waits `ms` milliseconds, rejecting early with the error that ends the connection. */
  sleep(ms) {
    if (this.phase.name === "closed") return Promise.reject(this.phase.error);
    return new Promise((resolve6, reject) => {
      const stop = (error) => {
        clearTimeout(timer);
        reject(error);
      };
      const timer = setTimeout(() => {
        this.sleepers.delete(stop);
        resolve6();
      }, ms);
      this.sleepers.add(stop);
    });
  }
  /** Resolves once the socket has handed every queued byte to the network. */
  async drained() {
    while (this.socket.bufferedAmount > 0) await this.sleep(10);
  }
  close() {
    this.finish(new RelayError("disconnected", "Audio connection closed"), true);
  }
  writable() {
    if (this.phase.name === "closed") throw this.phase.error;
    if (this.viewOnly) throw new RelayError("invalid_option", "This audio session is view-only.", { hint: "Connect without viewOnly to send input or microphone audio." });
  }
  send(bytes) {
    try {
      this.socket.send(bytes);
    } catch (error) {
      this.finish(new RelayError("disconnected", "Audio connection failed"));
      throw networkError(error);
    }
  }
  read() {
    const chunk = this.chunks.shift();
    if (chunk) return Promise.resolve({ done: false, value: chunk });
    if (this.phase.name === "closed") return this.phase.clean ? Promise.resolve({ done: true, value: void 0 }) : Promise.reject(this.phase.error);
    return new Promise((resolve6, reject) => {
      this.readers.push({ resolve: resolve6, reject });
    });
  }
  receive(data) {
    if (this.phase.name === "closed") return;
    let message;
    try {
      message = decodeMessage(data);
    } catch (error) {
      this.finish(new RelayError("protocol_error", error instanceof Error ? error.message : String(error)));
      return;
    }
    if (message.type === "audioState") this.update(message);
    else if (message.type === "audio" && this.phase.name === "open") this.push(message);
  }
  update(state) {
    const previous = this.flags;
    this.flags = { output: state.output, microphone: state.microphone, micDemanded: state.micDemanded };
    if (this.phase.name === "connecting") {
      this.generation = state.generation;
      this.phase = { name: "open" };
      clearTimeout(this.timer);
      this.ready.resolve();
    }
    for (const observer of [...this.observers]) observer(previous, this.flags);
  }
  push(packet) {
    if (packet.format !== "pcm-s16le") {
      this.finish(new RelayError("protocol_error", "Expected PCM audio"));
      return;
    }
    const chunk = { data: packet.data, timestampUs: packet.timestamp, sampleRate: SAMPLE_RATE, channels: 2 };
    const reader = this.readers.shift();
    if (reader) {
      reader.resolve({ done: false, value: chunk });
      return;
    }
    this.chunks.push(chunk);
    if (this.chunks.length > OUTPUT_QUEUE_CHUNKS) this.chunks.shift();
  }
  finish(error, clean = false) {
    if (this.phase.name === "closed") return;
    const connecting = this.phase.name === "connecting";
    this.phase = { name: "closed", error, clean };
    clearTimeout(this.timer);
    this.signal?.removeEventListener("abort", this.cancel);
    if (connecting) this.ready.reject(error);
    for (const reader of this.readers.splice(0)) {
      if (clean) reader.resolve({ done: true, value: void 0 });
      else reader.reject(error);
    }
    for (const stop of this.sleepers) stop(error);
    this.sleepers.clear();
    if (this.socket.readyState < WebSocket.CLOSING) this.socket.close();
  }
};
async function record(link, durationMs) {
  if (!link.state.output) throw outputUnavailable();
  const pcm = new Uint8Array(Math.round(durationMs * SAMPLE_RATE / 1e3) * STEREO_FRAME_BYTES);
  const start = performance.now();
  const stop = setTimeout(() => link.close(), durationMs);
  const unwatch = link.observe((_, next) => {
    if (!next.output) link.end(outputUnavailable());
  });
  let anchorUs;
  try {
    for await (const chunk of link.output()) {
      const lengthUs = chunk.data.length / STEREO_FRAME_BYTES / SAMPLE_RATE * 1e6;
      anchorUs ??= Math.max(0, (performance.now() - start) * 1e3 - lengthUs) - chunk.timestampUs;
      const at = Math.round((chunk.timestampUs + anchorUs) * SAMPLE_RATE / 1e6) * STEREO_FRAME_BYTES;
      const skip = Math.max(0, -at);
      if (skip >= chunk.data.length || at >= pcm.length) continue;
      const target2 = Math.max(0, at);
      pcm.set(chunk.data.subarray(skip, skip + pcm.length - target2), target2);
    }
  } finally {
    clearTimeout(stop);
    unwatch();
  }
  return wavFile(pcm);
}
async function play(link, pcm) {
  if (!link.state.microphone) throw micUnavailable();
  let playedUntil = performance.now();
  for (let offset = 0; offset < pcm.length; offset += MIC_FRAME_BYTES) {
    const frame = pcm.subarray(offset, offset + MIC_FRAME_BYTES);
    const frameMs = frame.length / MONO_BYTES_PER_MS;
    const wait = playedUntil + frameMs - PACING_LEAD_MS - performance.now();
    if (wait > 0) await link.sleep(wait);
    playedUntil = Math.max(playedUntil, performance.now()) + frameMs;
    await link.write(frame);
  }
  const remaining = playedUntil - performance.now();
  if (remaining > 0) await link.sleep(remaining);
  await link.drained();
}
function monoDurationMs(pcm) {
  return Math.round(pcm.length / MONO_BYTES_PER_MS);
}
function ascii(bytes, offset, length) {
  return offset + length <= bytes.length ? String.fromCharCode(...bytes.subarray(offset, offset + length)) : "";
}
var COMPRESSED = [
  ["MP3", (bytes) => ascii(bytes, 0, 3) === "ID3" || bytes[0] === 255 && (bytes[1] & 224) === 224],
  ["Ogg", (bytes) => ascii(bytes, 0, 4) === "OggS"],
  ["FLAC", (bytes) => ascii(bytes, 0, 4) === "fLaC"],
  ["MP4 or M4A", (bytes) => ascii(bytes, 4, 4) === "ftyp"]
];
function samples(pcm) {
  if (!pcm.length) throw invalid("The audio has no samples");
  if (pcm.length % 2) throw invalid("Raw PCM must be 16-bit samples with an even byte length");
  return pcm;
}
function parseWav(data) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let format;
  let body;
  for (let offset = 12; offset + 8 <= data.length && !(format && body); ) {
    const id = ascii(data, offset, 4), size2 = view.getUint32(offset + 4, true), start = offset + 8;
    if (id === "fmt ") {
      if (size2 < 16 || start + size2 > data.length) throw invalid("The WAV file has a malformed fmt chunk");
      const tag = view.getUint16(start, true);
      format = { tag: tag === 65534 && size2 >= 26 ? view.getUint16(start + 24, true) : tag, channels: view.getUint16(start + 2, true), rate: view.getUint32(start + 4, true), bits: view.getUint16(start + 14, true) };
    } else if (id === "data") {
      const streamed = size2 === STREAMED_DATA_SIZE;
      if (!streamed && start + size2 > data.length) throw invalid("The WAV file is truncated: its data chunk runs past the end of the file");
      body = data.subarray(start, streamed ? data.length : start + size2);
      if (streamed) break;
    }
    offset = start + size2 + (size2 & 1);
  }
  if (!format) throw invalid("The WAV file has no fmt chunk");
  if (!body) throw invalid("The WAV file has no data chunk");
  if (format.tag !== 1 || format.bits !== 16) throw invalid("WAV audio must be 16-bit PCM", CONVERT_HINT);
  if (format.rate !== SAMPLE_RATE) throw invalid(`WAV audio must be 48000 Hz; this file is ${format.rate} Hz`, CONVERT_HINT);
  if (format.channels !== 1 && format.channels !== 2) throw invalid("WAV audio must be mono or stereo", CONVERT_HINT);
  if (body.length % (format.channels * 2)) throw invalid("The WAV data ends partway through a sample frame");
  if (format.channels === 1) return samples(body);
  const frames = body.length / 4;
  const input = new DataView(body.buffer, body.byteOffset, body.length);
  const mono = new Uint8Array(frames * 2);
  const output = new DataView(mono.buffer);
  for (let frame = 0; frame < frames; frame++) output.setInt16(frame * 2, input.getInt16(frame * 4, true) + input.getInt16(frame * 4 + 2, true) >> 1, true);
  return samples(mono);
}
function decodeAudio(data, format) {
  if (!(data instanceof Uint8Array)) throw invalid("Audio data must be a Uint8Array");
  if (format !== void 0 && format !== "wav" && format !== "pcm-s16le") throw invalid("The audio format must be 'wav' or 'pcm-s16le'");
  const wav = ascii(data, 0, 4) === "RIFF" && ascii(data, 8, 4) === "WAVE";
  if (format === "pcm-s16le") {
    if (wav) throw invalid("The data is a WAV file, not raw PCM", "Use the wav format, or leave the format unset.");
    return samples(data);
  }
  if (wav) return parseWav(data);
  if (format === "wav") throw invalid("The data is not a WAV file", CONVERT_HINT);
  const kind = COMPRESSED.find(([, test]) => test(data))?.[0];
  throw invalid(kind ? `${kind} audio is not supported` : "Unrecognized audio data", `${CONVERT_HINT} Raw mono 48 kHz PCM needs the pcm-s16le format.`);
}
function wavFile(pcm) {
  const bytes = new Uint8Array(44 + pcm.length);
  const view = new DataView(bytes.buffer);
  const text = (offset, value) => {
    for (let index = 0; index < 4; index++) bytes[offset + index] = value.charCodeAt(index);
  };
  text(0, "RIFF");
  view.setUint32(4, 36 + pcm.length, true);
  text(8, "WAVE");
  text(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 2, true);
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * STEREO_FRAME_BYTES, true);
  view.setUint16(32, STEREO_FRAME_BYTES, true);
  view.setUint16(34, 16, true);
  text(36, "data");
  view.setUint32(40, pcm.length, true);
  bytes.set(pcm, 44);
  return bytes;
}

// src/sdk/index.ts
function target({ url = "http://127.0.0.1:8080", timeout: timeout2 = 1e4, token, ca, certificate, connect, signal }) {
  if (ca && certificate) throw new RelayError("invalid_option", "Pass ca or certificate, not both.");
  return {
    base: baseUrl(url, token),
    timeout: integer(timeout2, 1, 2147483647, "timeout"),
    token,
    ca,
    certificate,
    connect,
    signal,
    transport: void 0
  };
}
function transportPlan(server) {
  server.transport ??= plan({ url: server.base, ca: server.ca, certificate: server.certificate, connect: server.connect, timeout: server.timeout, signal: server.signal });
  return server.transport;
}
function headers(server, body) {
  const result = server.token ? { Authorization: `Bearer ${server.token}` } : {};
  if (body !== void 0) result["Content-Type"] = "application/octet-stream";
  return result;
}
function decode(data, binary) {
  if (binary) return data;
  try {
    return JSON.parse(data.toString("utf8"));
  } catch {
    throw new RelayError("protocol_error", "Invalid JSON response");
  }
}
var MAX_RESPONSE_BYTES = 8 * 1024 * 1024;
function disconnectedResponse() {
  return new RelayError("disconnected", "The connection closed before the response completed.");
}
async function readResponseBody(response) {
  const stream = response.body;
  if (!stream) return Buffer.alloc(0);
  const chunks = [];
  let size2 = 0;
  const reader = stream.getReader();
  try {
    for (; ; ) {
      const chunk = await reader.read();
      if (chunk.done) break;
      size2 += chunk.value.length;
      if (size2 > MAX_RESPONSE_BYTES) {
        void reader.cancel().catch(() => {
        });
        throw new RelayError("protocol_error", "Response exceeds 8 MiB");
      }
      chunks.push(chunk.value);
    }
  } finally {
    reader.releaseLock();
  }
  return Buffer.concat(chunks, size2);
}
function nodeRequest(server, where, path2, binary, body) {
  const base = server.base;
  const requestHeaders = headers(server, body);
  if (body !== void 0) requestHeaders["Content-Length"] = String(body.length);
  if (server.connect) requestHeaders.Host = base.host;
  const options = {
    protocol: base.protocol,
    hostname: where.dial,
    port: Number(base.port || (base.protocol === "https:" ? 443 : 80)),
    path: `${base.pathname === "/" ? "" : base.pathname}${path2}`,
    method: body === void 0 ? "GET" : "POST",
    headers: requestHeaders,
    timeout: server.timeout,
    signal: server.signal,
    agent: where.agent
  };
  return new Promise((resolve6, reject) => {
    let settled = false;
    let timer;
    const settle = (run2) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      run2();
    };
    const fail = (error) => settle(() => {
      if (server.signal?.aborted) reject(new RelayError("canceled", "Request canceled."));
      else if (error instanceof RelayError) reject(error);
      else reject(networkError(error));
    });
    const incomplete = () => fail(disconnectedResponse());
    const transport = base.protocol === "https:" ? httpsRequest : httpRequest;
    const sent = transport(options, (response) => {
      const chunks = [];
      let size2 = 0;
      response.on("data", (chunk) => {
        if (settled) return;
        size2 += chunk.length;
        if (size2 > MAX_RESPONSE_BYTES) {
          settle(() => reject(new RelayError("protocol_error", "Response exceeds 8 MiB")));
          sent.destroy();
          return;
        }
        chunks.push(chunk);
      });
      response.once("error", incomplete);
      response.once("aborted", incomplete);
      response.once("close", () => {
        if (!response.complete) incomplete();
      });
      response.once("end", () => settle(() => {
        const status = response.statusCode ?? 0;
        const data = Buffer.concat(chunks, size2);
        if (status >= 400) {
          let detail2 = null;
          try {
            detail2 = JSON.parse(data.toString("utf8"));
          } catch {
          }
          reject(responseError(status, detail2));
          return;
        }
        if (status >= 300) {
          reject(new RelayError("component_failed", "Server answered with a redirect; refusing to follow it"));
          return;
        }
        try {
          resolve6(decode(data, binary));
        } catch (error) {
          reject(error);
        }
      }));
    });
    const timeout2 = () => {
      fail(new RelayError("timeout", "The request timed out."));
      sent.destroy();
    };
    timer = setTimeout(timeout2, server.timeout);
    sent.once("timeout", timeout2);
    sent.once("error", fail);
    if (body !== void 0) sent.write(Buffer.from(body));
    sent.end();
  });
}
async function request(server, path2, binary = false, body) {
  if (server.signal?.aborted) throw new RelayError("canceled", "Request canceled.");
  const transport = transportPlan(server);
  if (transport.kind === "node") return nodeRequest(server, transport, path2, binary, body);
  const controller = new AbortController();
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new RelayError("timeout", "The request timed out."));
    }, server.timeout);
  });
  const fail = (error, fallback) => {
    if (server.signal?.aborted) throw new RelayError("canceled", "Request canceled.");
    if (controller.signal.aborted) throw new RelayError("timeout", "The request timed out.");
    if (error instanceof RelayError) throw error;
    throw fallback(error);
  };
  const operation = (async () => {
    const response = await fetch(new URL(path2, server.base), {
      signal: server.signal ? AbortSignal.any([controller.signal, server.signal]) : controller.signal,
      redirect: "error",
      headers: headers(server, body),
      method: body === void 0 ? "GET" : "POST",
      body: body === void 0 ? void 0 : Buffer.from(body)
    }).catch((error) => fail(error, networkError));
    if (response.ok && binary && !response.body) throw new RelayError("protocol_error", "Missing screenshot body");
    const data = await readResponseBody(response).catch((error) => fail(error, disconnectedResponse));
    if (!response.ok) {
      let detail2 = null;
      try {
        detail2 = JSON.parse(data.toString("utf8"));
      } catch {
      }
      throw responseError(response.status, detail2);
    }
    return decode(data, binary);
  })();
  try {
    return await Promise.race([operation, deadline]);
  } finally {
    clearTimeout(timer);
  }
}
function createClient(options = {}) {
  const server = target(options);
  const send = async (groups) => {
    if (!groups.length) return { events: 0 };
    const capabilities = await request(server, "/capabilities");
    const limit = integer(capabilities.max_input_batch, 1, MAX_INPUT_BATCH, "max_input_batch");
    const payloads = batches(groups, limit).map((events2) => ({ count: events2.length, body: encodeInputBatch(events2) }));
    let events = 0;
    for (const payload of payloads) {
      let result;
      try {
        result = await request(server, "/input", false, payload.body);
      } catch (error) {
        if (error instanceof RelayError) {
          const partial = Math.min(payload.count, typeof error.data?.applied === "number" ? error.data.applied : typeof error.data?.index === "number" ? error.data.index : 0);
          const applied = events + partial;
          Object.assign(error, { applied, data: { ...error.data, applied } });
        }
        throw error;
      }
      if (!result || result.applied !== payload.count) throw new RelayError("protocol_error", "Invalid input result");
      events += result.applied;
    }
    return { events };
  };
  return {
    capabilities: () => request(server, "/capabilities"),
    status: () => request(server, "/metrics"),
    screenshot: () => request(server, "/screenshot.png", true),
    async click(x, y, { button = "left" } = {}) {
      const buttons = { left: 1, middle: 2, right: 3 };
      if (!Object.hasOwn(buttons, button)) throw new RelayError("invalid_input", "Invalid button");
      const code = buttons[button];
      return send([[{ type: "buttonDown", button: code, x, y }, { type: "buttonUp", button: code, x, y }]]);
    },
    async move(x, y) {
      return send([[{ type: "pointerMove", x, y }]]);
    },
    async scroll(x, y, { dx = 0, dy = 0 } = {}) {
      integer(dx, -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, "dx");
      integer(dy, -Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER, "dy");
      if (!dx && !dy) throw new RelayError("invalid_input", "Nothing to scroll");
      integer(1 + Math.ceil(Math.abs(dx) / 10) + Math.ceil(Math.abs(dy) / 10), 1, MAX_INPUT_BATCH, "scroll event count");
      const events = [{ type: "pointerMove", x, y }];
      for (const [axis, notches] of [["vertical", dy], ["horizontal", dx]]) {
        let remaining = notches;
        while (remaining) {
          const step2 = Math.max(-10, Math.min(10, remaining));
          events.push({ type: "wheel", axis, delta: step2 * 120, x, y });
          remaining -= step2;
        }
      }
      return send([events]);
    },
    async key(...combos) {
      if (!combos.length) throw new RelayError("invalid_input", "At least one key combo is required");
      return send(combos.map(comboEvents));
    },
    async type(text) {
      return send(textEvents(text).map((event) => [event]));
    },
    async input(events) {
      if (!Array.isArray(events) || !events.length) throw new RelayError("invalid_input", "Input must be a nonempty array");
      return send(events.map((event) => [event]));
    },
    async clipboard() {
      const result = await request(server, "/clipboard");
      if (typeof result?.text !== "string") throw new RelayError("protocol_error", "Invalid clipboard result");
      return result.text;
    },
    async setClipboard(text) {
      if (typeof text !== "string" || text.includes("\0")) throw new RelayError("invalid_input", "Clipboard text must be a string without NUL characters");
      const body = new TextEncoder().encode(text);
      if (body.length > MAX_CLIPBOARD_BYTES) throw new RelayError("invalid_input", `Clipboard text exceeds ${MAX_CLIPBOARD_BYTES / 1024} KiB`);
      const result = await request(server, "/clipboard", false, body);
      if (result?.length !== body.length) throw new RelayError("protocol_error", "Invalid clipboard result");
    },
    async recordAudio(options2) {
      const durationMs = integer(options2?.durationMs, 1, MAX_RECORD_MS, "durationMs");
      const link = await AudioLink.open(withSignal(server, options2.signal), true);
      try {
        return await record(link, durationMs);
      } finally {
        link.close();
      }
    },
    async injectAudio(data, { format, signal } = {}) {
      const pcm = decodeAudio(data, format);
      const link = await AudioLink.open(withSignal(server, signal), false);
      try {
        await play(link, pcm);
      } finally {
        link.close();
      }
      return { durationMs: monoDurationMs(pcm) };
    }
  };
}
function withSignal(server, signal) {
  if (!signal) return server;
  return { ...server, signal: server.signal ? AbortSignal.any([server.signal, signal]) : signal };
}

// src/cli/host/common.ts
import { spawn, spawnSync } from "node:child_process";
import { accessSync, constants, existsSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { delimiter, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

// src/cli/mode.ts
var import_detect_agent = __toESM(require_dist(), 1);
var detection = await (0, import_detect_agent.determineAgent)();
var override = process.env.SCREEN_RELAY_AGENT;
var agent = override === "1" ? true : override === "0" ? false : detection.isAgent;
function outputMode(args = {}, stream = process.stderr) {
  const plain = !stream.isTTY || process.env.TERM === "dumb";
  const forced = process.env.FORCE_COLOR;
  const color = args["no-color"] || args.color === false || process.env.NO_COLOR ? false : forced !== void 0 ? forced !== "0" : !plain;
  return { tty: Boolean(stream.isTTY), plain, color: color && !plain && !args.json, pretty: Boolean(process.stdout.isTTY) };
}
function interactive(args = {}) {
  return Boolean(process.stdin.isTTY && process.stderr.isTTY) && !args.json && !agent && !process.env.CI && process.env.TERM !== "dumb";
}

// src/cli/theme.ts
function theme(args = {}, stream = process.stderr) {
  const mode = outputMode(args, stream);
  const paint = (value, open2, close = 0) => mode.color ? `\x1B[${open2}m${value}\x1B[${close}m` : value;
  return {
    plain: mode.plain,
    success: mode.plain ? "" : paint("\u2713", 32),
    warning: mode.plain ? "Warning:" : paint("!", 33),
    error: mode.plain ? "Error:" : paint("\u2717", 31),
    primary: (value) => paint(value, 1),
    strong: (value) => paint(value, 1, 22),
    dim: (value) => paint(value, 2, 22),
    italic: (value) => paint(value, 3, 23),
    muted: (value) => paint(value, 90, 39),
    command: (value) => paint(value, 36),
    accent: (value) => paint(value, 36, 39)
  };
}

// src/cli/format.ts
function tokens(command) {
  const result = [];
  let token = "";
  let quote2 = "";
  for (const character of command) {
    if (quote2) {
      if (character === quote2) quote2 = "";
      else token += character;
    } else if (character === "'" || character === '"') quote2 = character;
    else if (/\s/.test(character)) {
      if (token) result.push(token);
      token = "";
    } else token += character;
  }
  if (token) result.push(token);
  return result;
}
function nextCommand(command) {
  return { command, argv: tokens(command) };
}
function nextFor(command) {
  return [nextCommand(command)];
}
function quote(value) {
  return /^[A-Za-z0-9_./:@=-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;
}
function field(value) {
  if (typeof value !== "string") {
    return typeof value === "number" || typeof value === "boolean" || typeof value === "bigint" ? String(value) : "";
  }
  return value.replace(/[\t\r\n\u0085\u2028\u2029]+/g, " ").replace(/[\p{Cc}\p{Bidi_Control}]/gu, "");
}
function isCount(value) {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function screenResolution(caps) {
  const width = caps?.width, height = caps?.height;
  return isCount(width) && width > 0 && isCount(height) && height > 0 ? `${width}x${height}` : void 0;
}
function row(label, value, args = {}) {
  const gutter = theme(args).plain ? "" : " ";
  return `${gutter}${field(label).padEnd(16)}${field(value)}`;
}
function receipt(label, value, args = {}) {
  const style = theme(args);
  const name = field(label), text = field(value);
  return style.plain ? `${style.primary(name)} ${text}` : `${style.success} ${style.primary(name.padEnd(16))}${text}`;
}
function nextStep(benefit, command, args = {}) {
  const instruction = field(command) === command ? theme(args).command(command) : "Command omitted because it contains nonprinting characters.";
  return `
  ${field(benefit)}:
    ${instruction}`;
}
function sessionCommand(command, name) {
  return `screen-relay ${command}${name === "default" ? "" : ` --name ${quote(name)}`}`;
}
function count(value, noun) {
  return `${value} ${noun}${value === 1 ? "" : "s"}`;
}
function duration(seconds) {
  const rounded = Math.max(0, Math.round(seconds));
  return rounded < 60 ? `${rounded}s` : `${Math.floor(rounded / 60)}m${rounded % 60 ? ` ${rounded % 60}s` : ""}`;
}
function size(bytes) {
  return bytes < 1e3 ? count(bytes, "byte") : bytes < 1e6 ? `${(bytes / 1e3).toFixed(1)} kB` : `${(bytes / 1e6).toFixed(1)} MB`;
}

// src/cli/output.ts
var Failure = class extends RelayError {
  constructor(code, message, hint = "", extra = {}, options = {}) {
    const errorClass = ERROR_REASONS[code]?.class;
    super(code, message, {
      status: errorClass === "usage" || errorClass === "missing_input" ? "action_required" : "error",
      ...options,
      hint,
      data: extra
    });
    this.name = "Failure";
  }
  payload() {
    return { reason: this.reason, message: this.message, ...this.hint ? { hint: this.hint } : {}, ...this.data };
  }
};
function emit(args, data, text, mutation) {
  if (args.json) {
    process.stdout.write(`${JSON.stringify(data, null, outputMode(args).pretty ? 2 : void 0)}
`);
    return;
  }
  const stream = mutation ? process.stderr : process.stdout;
  if (text) stream.write(`${text}
`);
  if (mutation?.identifier !== void 0 && !outputMode(args, process.stdout).tty) process.stdout.write(`${mutation.identifier}
`);
}
function writeText(text) {
  process.stdout.write(text);
}
function printWarning(text, args = {}) {
  if (!args.json) process.stderr.write(`${theme(args).warning} ${field(text)}
`);
}
function printNext(args, benefit, command) {
  if (!args.json) process.stderr.write(`${nextStep(benefit, command, args)}
`);
}
function formatReady(info, args, background = false) {
  const lines = [receipt("Started", info.name, args), row("Viewer", info.viewer, args)];
  if (info.display) lines.push(row("Display", info.display, args));
  if (info.waylandDisplay) lines.push(row("Wayland display", info.waylandDisplay, args));
  if (info.resolution) lines.push(row("Resolution", `${info.resolution}${info.fps ? ` at ${info.fps} fps` : ""}`, args));
  lines.push(row("Logs", info.logs, args));
  const loopback = info.bind === "127.0.0.1";
  if (info.public) {
    if (!args["tls-cert"]) {
      const host = loopback ? info.bind : "<HOST>";
      lines.push(row("TLS proxy", `Forward ${info.url} to http://${host}:${info.port}`, args));
    } else if (loopback) {
      lines.push(row("Listening", `${info.bind}:${info.port}; pass --bind <ADDR> to accept remote clients`, args));
    }
  } else if (!loopback) {
    lines.push(row("Listening", `${info.bind}:${info.port}; use a loopback port publish or SSH tunnel`, args));
  }
  lines.push(nextStep(background ? "Stop it" : "Stop it (or press Ctrl-C)", sessionCommand("down", String(info.name)), args));
  return lines.join("\n");
}
function formatStatus(name, session, args = {}) {
  const lines = [row("Session", name, args), row("State", session.state, args)];
  const labels = { url: "URL", display: "Display", waylandDisplay: "Wayland display", resolution: "Resolution", fps: "FPS", logs: "Logs", token: "Token" };
  for (const key of ["url", "display", "waylandDisplay", "resolution", "fps", "logs", "token"]) {
    if (session[key] !== void 0) lines.push(row(labels[key], session[key], args));
  }
  lines.push(...audioRows(session.capabilities, args));
  if (session.error) lines.push(row("Error", session.error.message, args));
  if (session.health) lines.push(row("Health", session.health.message, args));
  return lines.join("\n");
}
function audioRows(capabilities, args = {}) {
  if (!capabilities || capabilities.audio === void 0 && !capabilities.audio_info) return [];
  const info = capabilities.audio_info;
  const output = info ? Boolean(info.output) : Boolean(capabilities.audio);
  const microphone = Boolean(info?.microphone);
  return [row("Audio output", output ? "available" : "unavailable", args), row("Microphone", microphone ? "available" : "unavailable", args)];
}
function formatRemoteStatus(url, capabilities, metrics, args = {}) {
  const backend = typeof capabilities?.backend === "string" ? field(capabilities.backend) : "";
  const frames = metrics?.frames_encoded;
  return [
    row("URL", url, args),
    row("State", "ready", args),
    row("Backend", backend.trim() ? backend : "?", args),
    row("Resolution", screenResolution(capabilities) ?? "?", args),
    row("Frames encoded", isCount(frames) ? frames : "?", args),
    ...audioRows(capabilities, args)
  ].join("\n");
}
function formatStopped(name, stopped, args = {}) {
  return receipt(stopped ? "Stopped" : "Unchanged", name, args);
}
function formatStarted(command, pid, display, log, args = {}) {
  return [receipt("Started", command, args), row("PID", pid, args), row("Display", display, args), row("Logs", log, args)].join("\n");
}
function formatDoctor(checks, args = {}) {
  const lines = [];
  for (const item of checks) {
    lines.push(row("Check", `${item.name}: ${item.status}; ${item.detail}`, args));
    if (item.fix) lines.push(row("Fix", item.fix, args));
  }
  return lines.join("\n");
}

// src/cli/host/common.ts
var DEFAULT_PORT = 8080;
var COMPONENTS = ["display", "dbus", "audio", "desktop", "engine", "apps"];
var LAUNCHER_DIR = dirname(fileURLToPath(import.meta.url));
var VERSION2 = typeof __RELAY_VERSION__ === "string" ? __RELAY_VERSION__ : "0.0.0";
function engineDirectory() {
  return join(process.env.XDG_DATA_HOME || join(homedir(), ".local", "share"), "screen-relay", "engine", VERSION2);
}
function isLinux() {
  return process.platform.startsWith("linux");
}
function requireHost() {
  if (!isLinux() && process.platform !== "darwin" && process.platform !== "win32") {
    throw new Failure(
      "unsupported_platform",
      "Host commands run on Linux, macOS, or Windows only",
      "Run this on the Linux, macOS, or Windows machine; client commands (status, screenshot, click, ...) work anywhere with --url."
    );
  }
}
function which(program) {
  if (program.includes("/") || process.platform === "win32" && program.includes("\\")) {
    try {
      if (statSync(program).isFile()) {
        accessSync(program, constants.X_OK);
        return program;
      }
    } catch {
    }
    return void 0;
  }
  const names = process.platform === "win32" && !extname(program) ? [`${program}.exe`] : [program];
  for (const directory of (process.env.PATH ?? "").split(delimiter)) {
    if (process.platform === "win32" && !directory) continue;
    for (const name of names) {
      const candidate = join(directory || ".", name);
      try {
        if (statSync(candidate).isFile()) {
          accessSync(candidate, constants.X_OK);
          return candidate;
        }
      } catch {
      }
    }
  }
  return void 0;
}
function pulsePlugin() {
  const directories = ["/usr/lib/alsa-lib", "/usr/lib64/alsa-lib"];
  try {
    for (const entry of readdirSync("/usr/lib", { withFileTypes: true })) {
      if (entry.isDirectory()) directories.push(join("/usr/lib", entry.name, "alsa-lib"));
    }
  } catch {
  }
  for (const directory of directories) {
    const file = join(directory, "libasound_module_pcm_pulse.so");
    if (existsSync(file)) return file;
  }
  return null;
}
function clearedCommand(command) {
  if (process.platform === "darwin" || process.platform === "win32") return command;
  return ["setpriv", "--inh-caps=-all", "--ambient-caps=-all", ...command];
}
function spawnCleared(command, options = {}) {
  const [program, ...args] = clearedCommand(command);
  return spawn(program, args, options);
}
function run(command, options = {}) {
  return spawnSync(command[0], command.slice(1), { encoding: "utf8", ...options });
}

// src/cli/host/supervisor.ts
import { spawnSync as spawnSync2 } from "node:child_process";
import { randomBytes } from "node:crypto";
import { accessSync as accessSync2, closeSync as closeSync2, constants as constants2, existsSync as existsSync3, fchmodSync as fchmodSync2, lstatSync as lstatSync3, mkdirSync as mkdirSync2, mkdtempSync, openSync as openSync2, readdirSync as readdirSync4, readFileSync as readFileSync4, rmSync as rmSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { dirname as dirname3, join as join5, resolve } from "node:path";

// src/cli/config.ts
import { readFileSync as readFileSync2, statSync as statSync2 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { join as join2 } from "node:path";
import { inspect, TextDecoder } from "node:util";
import { parseDocument } from "yaml";
var BACKENDS = ["x11", "wayland", "macos", "windows"];
var COMPOSITORS = ["auto", "on", "off"];
var SECTIONS = {
  display: ["resolution", "compositor"],
  stream: ["fps", "bitrate", "encoder"],
  server: ["port", "bind", "public", "allow_origin", "tls_cert", "tls_key", "ice_servers"],
  keyboard: ["layout"],
  audio: ["output", "mic", "background", "echo_cancellation", "noise_suppression", "auto_gain_control"]
};
var ROOT_KEYS = ["display", "stream", "server", "keyboard", "audio", "desktop", "backend"];
var BITRATE_KEYS = ["min", "start", "max"];
var AUDIO_BOOLEAN_PATHS = /* @__PURE__ */ new Set(["audio.echo_cancellation", "audio.noise_suppression", "audio.auto_gain_control"]);
var RESOLUTION = /^([0-9]+)x([0-9]+)$/;
var BITRATE = /^([0-9]+)([kM]?)$/;
function expandUser(path2) {
  if (path2 === "~") return homedir2();
  return path2.startsWith("~/") ? `${homedir2()}${path2.slice(1)}` : path2;
}
function isFile(path2) {
  try {
    return statSync2(path2).isFile();
  } catch {
    return false;
  }
}
function locate(path2) {
  if (path2 !== void 0) return [expandUser(path2), true];
  const environment = process.env.SCREEN_RELAY_CONFIG;
  if (environment) return [expandUser(environment), true];
  const configHome = process.env.XDG_CONFIG_HOME || join2(homedir2(), ".config");
  const defaultPath = join2(configHome, "screen-relay", "config.yaml");
  return [isFile(defaultPath) ? defaultPath : null, false];
}
function isMapping(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value) || value instanceof Date) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
function valueRepr(value) {
  if (value === null) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "string") return `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'").replaceAll("\n", "\\n").replaceAll("\r", "\\r")}'`;
  if (typeof value === "bigint") return String(value);
  if (typeof value === "object") return inspect(value, { depth: 3, colors: false });
  return String(value);
}
function readConfig(source) {
  let text;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(readFileSync2(source));
  } catch (error) {
    const detail2 = error instanceof Error ? error.message : String(error);
    throw new Failure("invalid_input", `Cannot read config file ${source}: ${detail2}`, "Check --config or SCREEN_RELAY_CONFIG.");
  }
  let data;
  try {
    const document = parseDocument(text, { intAsBigInt: true });
    if (document.errors.length) {
      const summaries = document.errors.map((error) => error.message.split("\n")[0] ?? "YAML syntax error");
      throw new Failure("invalid_input", summaries.join("\n"), "Fix the YAML syntax.");
    }
    data = document.toJS();
  } catch (error) {
    if (error instanceof Failure) throw error;
    const detail2 = (error instanceof Error ? error.message : String(error)).split("\n")[0] ?? "YAML syntax error";
    throw new Failure("invalid_input", `Cannot parse config file ${source}: ${detail2}`, "Fix the YAML syntax.");
  }
  if (data === null) return {};
  if (!isMapping(data)) throw new Failure("invalid_input", `Config file ${source} must be a mapping at the top level`);
  return data;
}
function checkKeys(data, allowed, prefix, errors) {
  const base = prefix ? `${prefix}.` : "";
  for (const key of Object.keys(data)) {
    if (!allowed.includes(key)) {
      errors.push(new Failure("invalid_input", `Unknown config key "${base}${key}"`, `Valid keys at ${prefix || "the top level"}: ${allowed.join(", ")}.`));
    }
  }
}
function wrong(path2, value, expected) {
  throw new Failure("invalid_input", `Invalid config value for ${path2}: ${valueRepr(value)}; expected ${expected}`);
}
function wrongSensitive(path2, expected) {
  throw new Failure("invalid_input", `Invalid config value for ${path2}; expected ${expected}`);
}
function outOfRange(path2, value, low, high) {
  throw new Failure("invalid_input", `Invalid config value for ${path2}: ${valueRepr(value)}; allowed ${low}..${high}`, `Set ${path2} between ${low} and ${high}.`);
}
function integer2(value, path2, low, high) {
  if (typeof value !== "bigint") wrong(path2, value, "an integer");
  if (value < BigInt(low) || value > BigInt(high)) outOfRange(path2, value, low, high);
  return Number(value);
}
function textValue(value, path2) {
  if (typeof value !== "string") wrong(path2, value, "a string");
  if (!value.trim()) wrong(path2, value, "a non-empty string");
  return value;
}
var HTTPS_ORIGIN = /^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(?::([1-9][0-9]{0,4}))?$/;
var LOOPBACK_HTTP_ORIGIN = /^http:\/\/(localhost|127\.0\.0\.1)(?::([1-9][0-9]{0,4}))?$/;
function portAllowed(port, excluded) {
  return port === void 0 || Number(port) <= 65535 && Number(port) !== excluded;
}
function allowedOrigins(value) {
  const origins = String(value).split(",");
  return origins.length <= 16 && origins.every((origin) => {
    const secure = HTTPS_ORIGIN.exec(origin);
    if (secure) return portAllowed(secure[2], 443);
    const local = LOOPBACK_HTTP_ORIGIN.exec(origin);
    return local !== null && portAllowed(local[2], 80);
  });
}
function encoderName(value) {
  return /^[A-Za-z0-9_]+$/.test(value);
}
var ICE_SCHEMES = ["stun:", "turn:", "turns:"];
var MAX_ICE_SERVERS = 8;
var MAX_ICE_SERVERS_BYTES = 16384;
function iceHostname(host) {
  if (!host || host.startsWith(".") || host.endsWith(".") || host.startsWith("-") || host.endsWith("-")) return false;
  return host.split(".").every((label) => label !== "" && !label.startsWith("-") && !label.endsWith("-") && /^[A-Za-z0-9-]+$/.test(label));
}
function iceIpv6(host) {
  return host !== "" && host.includes(":") && !host.startsWith(".") && !host.endsWith(".") && !host.includes("..") && /^[0-9A-Fa-f:.]+$/.test(host);
}
function icePort(text) {
  return /^[1-9][0-9]{0,4}$/.test(text) && Number(text) <= 65535;
}
function iceServerHasCredentials(spec) {
  const scheme = ICE_SCHEMES.find((candidate) => spec.startsWith(candidate));
  if (!scheme || scheme === "stun:") return false;
  const authority = spec.slice(scheme.length);
  const query = authority.indexOf("?");
  const hostPart = query >= 0 ? authority.slice(0, query) : authority;
  return hostPart.includes("@");
}
function iceServerSpec(spec) {
  if (!spec) return false;
  for (const character of spec) {
    const code = character.codePointAt(0) ?? 0;
    if (code <= 32 || code === 127) return false;
  }
  if (spec.includes("#") || spec.includes("/")) return false;
  const scheme = ICE_SCHEMES.find((candidate) => spec.startsWith(candidate));
  if (!scheme) return false;
  let authority = spec.slice(scheme.length);
  if (!authority) return false;
  const secure = scheme !== "stun:";
  if (secure) {
    const at = authority.indexOf("@");
    if (at >= 0) {
      const userinfo = authority.slice(0, at);
      const colon = userinfo.indexOf(":");
      if (!userinfo || colon <= 0 || colon === userinfo.length - 1 || userinfo.indexOf(":", colon + 1) >= 0 || /[@?]/.test(userinfo)) return false;
      authority = authority.slice(at + 1);
      if (!authority) return false;
    }
  } else if (authority.includes("@")) return false;
  const query = authority.indexOf("?");
  if (query >= 0) {
    if (!secure) return false;
    const transport = authority.slice(query);
    if (transport !== "?transport=udp" && transport !== "?transport=tcp") return false;
    authority = authority.slice(0, query);
  }
  if (!authority) return false;
  let host = "";
  let port = "";
  if (authority.startsWith("[")) {
    const close = authority.indexOf("]");
    if (close < 0 || close === 1) return false;
    host = authority.slice(1, close);
    if (!iceIpv6(host)) return false;
    if (close + 1 < authority.length) {
      if (authority[close + 1] !== ":") return false;
      port = authority.slice(close + 2);
      if (!port) return false;
    }
  } else {
    const colon = authority.indexOf(":");
    if (colon >= 0) {
      if (authority.indexOf(":", colon + 1) >= 0) return false;
      host = authority.slice(0, colon);
      port = authority.slice(colon + 1);
      if (!port) return false;
    } else host = authority;
    if (!iceHostname(host)) return false;
  }
  return host !== "" && (!port || icePort(port));
}
function iceServersList(value, path2, allowString = true) {
  const entries = allowString && typeof value === "string" ? value.split(/\s+/).filter(Boolean) : Array.isArray(value) ? value : wrongSensitive(path2, "a list of STUN or TURN server URLs");
  if (entries.length > MAX_ICE_SERVERS) wrongSensitive(path2, `at most ${MAX_ICE_SERVERS} STUN or TURN server URLs`);
  for (let index = 0; index < entries.length; index++) {
    const entry = entries[index];
    if (typeof entry !== "string" || !iceServerSpec(entry)) wrongSensitive(`${path2}[${index}]`, "a STUN or TURN URL such as stun:stun.example.com or turn:user:pass@turn.example.com:3478?transport=udp");
  }
  const list2 = entries;
  if (list2.length && Buffer.byteLength(`${list2.join("\n")}
`, "utf8") > MAX_ICE_SERVERS_BYTES) {
    wrongSensitive(path2, `at most ${MAX_ICE_SERVERS_BYTES} bytes of STUN or TURN server URLs`);
  }
  return list2;
}
function backendValue(value, path2) {
  const text = textValue(value, path2);
  const backend = BACKENDS.find((candidate) => candidate === text);
  if (!backend) wrong(path2, value, BACKENDS.join(" or "));
  return backend;
}
function choiceValue(allowed) {
  return (value, path2) => {
    const match = allowed.find((candidate) => candidate === value);
    if (!match) wrong(path2, value, allowed.join(" or "));
    return match;
  };
}
function booleanValue(value, path2) {
  if (typeof value !== "boolean") wrong(path2, value, "true or false");
  return value;
}
function resolution(value, path2) {
  if (typeof value !== "string") wrong(path2, value, "WIDTHxHEIGHT such as 1280x720");
  const match = RESOLUTION.exec(value.trim());
  if (!match) wrong(path2, value, "WIDTHxHEIGHT such as 1280x720");
  const width = BigInt(match[1]);
  const height = BigInt(match[2]);
  if (width % 2n || height % 2n) {
    throw new Failure("invalid_input", `Invalid config value for ${path2}: ${valueRepr(value)}; width and height must be even`);
  }
  if (width < 320n || width > 16384n || height < 240n || height > 16384n) {
    throw new Failure("invalid_input", `Invalid config value for ${path2}: ${valueRepr(value)}; allowed width 320..16384, height 240..16384`);
  }
  return `${width}x${height}`;
}
function bitrate(value, path2) {
  let amount;
  if (typeof value === "bigint") amount = value;
  else if (typeof value === "string") {
    const match = BITRATE.exec(value.trim());
    if (!match) wrong(path2, value, "an integer in bits per second, or one with a k or M suffix such as 8M");
    amount = BigInt(match[1]) * BigInt(match[2] === "k" ? 1e3 : match[2] === "M" ? 1e6 : 1);
  } else wrong(path2, value, "an integer in bits per second, or one with a k or M suffix");
  if (amount < 250000n || amount > 100000000n) outOfRange(path2, value, 25e4, 1e8);
  return Number(amount);
}
function collect(errors, validate) {
  try {
    validate();
  } catch (error) {
    if (!(error instanceof Failure)) throw error;
    errors.push(error);
  }
}
function report(errors, source, reason = "invalid_config") {
  if (!errors.length) return;
  throw new Failure(
    reason,
    errors.map((error) => `${source}: ${error.message}.`).join(" "),
    [...new Set(errors.map((error) => error.hint).filter(Boolean))].join(" ") || "Correct the values, then retry.",
    { errors: errors.map((error) => ({ source, ...error.payload() })) }
  );
}
function bitrates(settings2, block2, errors) {
  if (!isMapping(block2)) wrong("stream.bitrate", block2, "a mapping with min, start and max");
  checkKeys(block2, BITRATE_KEYS, "stream.bitrate", errors);
  const previousErrors = errors.length;
  for (const key of BITRATE_KEYS) {
    if (Object.hasOwn(block2, key)) collect(errors, () => {
      settings2.stream.bitrate[key] = bitrate(block2[key], `stream.bitrate.${key}`);
    });
  }
  if (errors.length === previousErrors) collect(errors, () => checkBitrateOrder(settings2));
}
function checkBitrateOrder(settings2) {
  const { min, start, max } = settings2.stream.bitrate;
  if (min > start || start > max) {
    throw new Failure("invalid_input", `Invalid config value for stream.bitrate: min ${min}, start ${start}, max ${max}; require min <= start <= max`, "Set stream.bitrate.min, stream.bitrate.start and stream.bitrate.max in that order.");
  }
}
var validators = {
  "display.resolution": resolution,
  "display.compositor": choiceValue(COMPOSITORS),
  "stream.fps": (value, path2) => integer2(value, path2, 10, 240),
  "stream.encoder": (value, path2) => {
    const name = textValue(value, path2);
    if (!encoderName(name)) wrong(path2, value, "auto, x264, or a name of letters, digits and underscores");
    return name;
  },
  "server.port": (value, path2) => integer2(value, path2, 1, 65535),
  "server.bind": textValue,
  "server.public": (value, path2) => {
    const origin = textValue(value, path2);
    if (!/^https:\/\/[^/?#@\\\s]+$/.test(origin)) wrong(path2, value, "an HTTPS origin without a path, query or credentials");
    return origin;
  },
  "server.allow_origin": (value, path2) => {
    const origins = textValue(value, path2);
    if (!allowedOrigins(origins)) wrong(path2, value, "1 to 16 comma-separated exact HTTPS origins, or loopback HTTP origins such as http://localhost:8081, without a path, wildcard or default port");
    return origins;
  },
  "server.tls_cert": textValue,
  "server.tls_key": textValue,
  "server.ice_servers": iceServersList,
  "keyboard.layout": (value, path2) => {
    const layout = textValue(value, path2);
    if (!/^[A-Za-z0-9_,-]+$/.test(layout)) {
      wrong(path2, value, 'a comma-separated layout using letters, digits, "_" or "-"');
    }
    return layout;
  },
  "audio.output": choiceValue(["auto", "off"]),
  "audio.mic": choiceValue(["on-demand", "off"]),
  "audio.background": choiceValue(["continue", "pause"]),
  "audio.echo_cancellation": booleanValue,
  "audio.noise_suppression": booleanValue,
  "audio.auto_gain_control": booleanValue,
  backend: backendValue
};
var validatorFor = validators;
var assign = {
  "display.resolution": (settings2, value, path2) => {
    settings2.display.resolution = validators["display.resolution"](value, path2);
  },
  "display.compositor": (settings2, value, path2) => {
    settings2.display.compositor = validators["display.compositor"](value, path2);
  },
  "stream.fps": (settings2, value, path2) => {
    settings2.stream.fps = validators["stream.fps"](value, path2);
  },
  "stream.encoder": (settings2, value, path2) => {
    settings2.stream.encoder = validators["stream.encoder"](value, path2);
  },
  "server.port": (settings2, value, path2) => {
    settings2.server.port = validators["server.port"](value, path2);
  },
  "server.bind": (settings2, value, path2) => {
    settings2.server.bind = validators["server.bind"](value, path2);
  },
  "server.public": (settings2, value, path2) => {
    settings2.server.public = validators["server.public"](value, path2);
  },
  "server.allow_origin": (settings2, value, path2) => {
    settings2.server.allow_origin = validators["server.allow_origin"](value, path2);
  },
  "server.tls_cert": (settings2, value, path2) => {
    settings2.server.tls_cert = validators["server.tls_cert"](value, path2);
  },
  "server.tls_key": (settings2, value, path2) => {
    settings2.server.tls_key = validators["server.tls_key"](value, path2);
  },
  "server.ice_servers": (settings2, value, path2) => {
    settings2.server.ice_servers = iceServersList(value, path2, false);
  },
  "keyboard.layout": (settings2, value, path2) => {
    settings2.keyboard.layout = validators["keyboard.layout"](value, path2);
  },
  "audio.output": (settings2, value, path2) => {
    settings2.audio.output = validators["audio.output"](value, path2);
  },
  "audio.mic": (settings2, value, path2) => {
    settings2.audio.mic = validators["audio.mic"](value, path2);
  },
  "audio.background": (settings2, value, path2) => {
    settings2.audio.background = validators["audio.background"](value, path2);
  },
  "audio.echo_cancellation": (settings2, value, path2) => {
    settings2.audio.echo_cancellation = validators["audio.echo_cancellation"](value, path2);
  },
  "audio.noise_suppression": (settings2, value, path2) => {
    settings2.audio.noise_suppression = validators["audio.noise_suppression"](value, path2);
  },
  "audio.auto_gain_control": (settings2, value, path2) => {
    settings2.audio.auto_gain_control = validators["audio.auto_gain_control"](value, path2);
  }
};
function loadConfig(path2) {
  const [source, required] = locate(path2);
  let loadedSource = source;
  const settings2 = {
    display: { resolution: "1280x720", compositor: "auto" },
    stream: { fps: 60, bitrate: { min: 1e6, start: 8e6, max: 4e7 }, encoder: "auto" },
    server: { port: 8080, bind: "127.0.0.1", public: null, allow_origin: null, tls_cert: null, tls_key: null, ice_servers: null },
    keyboard: { layout: "us" },
    audio: { output: "auto", mic: "on-demand", background: "continue", echo_cancellation: true, noise_suppression: true, auto_gain_control: true },
    desktop: "xfce"
  };
  const present = /* @__PURE__ */ new Set();
  if (source !== null) {
    if (!isFile(source)) {
      if (required) throw new Failure("invalid_config", `${source}: Config file not found.`, "Check --config or SCREEN_RELAY_CONFIG.");
      loadedSource = null;
    } else {
      const errors = [];
      collect(errors, () => applyConfig(settings2, readConfig(source), present, errors));
      report(errors, source);
    }
  }
  return [settings2, loadedSource, present];
}
function applyConfig(settings2, data, present, errors) {
  checkKeys(data, ROOT_KEYS, "", errors);
  for (const [section, allowed] of Object.entries(SECTIONS)) {
    if (!Object.hasOwn(data, section)) continue;
    const block2 = data[section];
    if (!isMapping(block2)) {
      collect(errors, () => wrong(section, block2, "a mapping"));
      continue;
    }
    checkKeys(block2, allowed, section, errors);
    for (const key of allowed) {
      if (!Object.hasOwn(block2, key)) continue;
      const path2 = `${section}.${key}`;
      collect(errors, () => {
        if (key === "bitrate") bitrates(settings2, block2[key], errors);
        else assign[path2](settings2, block2[key], path2);
      });
      present.add(path2);
    }
  }
  if (Object.hasOwn(data, "desktop")) {
    collect(errors, () => {
      settings2.desktop = textValue(data.desktop, "desktop");
    });
    present.add("desktop");
  }
  if (Object.hasOwn(data, "backend")) collect(errors, () => {
    settings2.backend = validators.backend(data.backend, "backend");
  });
}
function applyTo(args, settings2, present) {
  const fields = [
    ["port", "SCREEN_RELAY_PORT", "server.port", settings2.server.port],
    ["bind", "SCREEN_RELAY_BIND", "server.bind", present.has("server.bind") ? settings2.server.bind : void 0],
    ["public", "SCREEN_RELAY_PUBLIC", "server.public", settings2.server.public],
    ["allow-origin", "SCREEN_RELAY_ALLOW_ORIGIN", "server.allow_origin", settings2.server.allow_origin],
    ["tls-cert", "SCREEN_RELAY_TLS_CERT", "server.tls_cert", settings2.server.tls_cert],
    ["tls-key", "SCREEN_RELAY_TLS_KEY", "server.tls_key", settings2.server.tls_key],
    ["desktop", "SCREEN_RELAY_DESKTOP", "desktop", present.has("desktop") ? settings2.desktop : void 0],
    ["backend", "SCREEN_RELAY_BACKEND", "backend", settings2.backend],
    ["resolution", "SCREEN_RELAY_RESOLUTION", "display.resolution", settings2.display.resolution],
    ["compositor", "SCREEN_RELAY_COMPOSITOR", "display.compositor", settings2.display.compositor],
    ["fps", "SCREEN_RELAY_FPS", "stream.fps", settings2.stream.fps],
    ["encoder", "SCREEN_RELAY_ENCODER", "stream.encoder", settings2.stream.encoder],
    ["ice-server", "SCREEN_RELAY_ICE_SERVERS", "server.ice_servers", present.has("server.ice_servers") ? settings2.server.ice_servers : void 0],
    ["bitrateMin", "SCREEN_RELAY_BITRATE_MIN", "stream.bitrate.min", settings2.stream.bitrate.min],
    ["bitrateStart", "SCREEN_RELAY_BITRATE_START", "stream.bitrate.start", settings2.stream.bitrate.start],
    ["bitrateMax", "SCREEN_RELAY_BITRATE_MAX", "stream.bitrate.max", settings2.stream.bitrate.max],
    ["keyboardLayout", "SCREEN_RELAY_KEYBOARD_LAYOUT", "keyboard.layout", settings2.keyboard.layout],
    ["audio-output", "SCREEN_RELAY_AUDIO_OUTPUT", "audio.output", settings2.audio.output],
    ["mic", "SCREEN_RELAY_AUDIO_MIC", "audio.mic", settings2.audio.mic],
    ["audio-background", "SCREEN_RELAY_AUDIO_BACKGROUND", "audio.background", settings2.audio.background],
    ["echo-cancellation", "SCREEN_RELAY_AUDIO_ECHO_CANCELLATION", "audio.echo_cancellation", settings2.audio.echo_cancellation],
    ["noise-suppression", "SCREEN_RELAY_AUDIO_NOISE_SUPPRESSION", "audio.noise_suppression", settings2.audio.noise_suppression],
    ["auto-gain-control", "SCREEN_RELAY_AUDIO_AUTO_GAIN_CONTROL", "audio.auto_gain_control", settings2.audio.auto_gain_control]
  ];
  const resolved = {};
  const errors = [];
  for (const [key, environment, path2, fallback] of fields) {
    const explicit = args[key] !== void 0;
    const rawEnv = process.env[environment];
    const fromEnvironment = !explicit && rawEnv !== void 0 && !(key === "ice-server" && !rawEnv.trim());
    const value = explicit ? args[key] : fromEnvironment ? rawEnv : fallback;
    if (!explicit && !fromEnvironment) {
      resolved[key] = value;
      continue;
    }
    collect(errors, () => {
      const label = fromEnvironment ? environment : `--${key}`;
      let input = value;
      if (path2 === "server.port" || path2 === "stream.fps") {
        if (typeof input === "number" && Number.isSafeInteger(input)) input = BigInt(input);
        else if (typeof input === "string" && /^[0-9]+$/.test(input)) input = BigInt(input);
      } else if (path2.startsWith("stream.bitrate.") && typeof input === "number" && Number.isSafeInteger(input)) input = BigInt(input);
      else if (AUDIO_BOOLEAN_PATHS.has(path2) && typeof input === "string") input = input === "true" ? true : input === "false" ? false : input;
      const validate = path2.startsWith("stream.bitrate.") ? bitrate : path2 === "desktop" ? textValue : validatorFor[path2];
      resolved[key] = validate(input, label);
    });
  }
  if (!errors.some((error) => /bitrate|BITRATE/.test(error.message))) collect(errors, () => {
    checkBitrateOrder({ ...settings2, stream: { ...settings2.stream, bitrate: {
      min: resolved.bitrateMin,
      start: resolved.bitrateStart,
      max: resolved.bitrateMax
    } } });
  });
  if (Boolean(resolved["tls-cert"]) !== Boolean(resolved["tls-key"])) {
    errors.push(new Failure("invalid_input", "server.tls_cert and server.tls_key must be set together", "Set both or neither."));
  }
  report(errors, "Settings", "invalid_input");
  Object.assign(args, resolved);
}

// src/cli/host/state.ts
import { closeSync, fchmodSync, fstatSync, linkSync, lstatSync as lstatSync2, openSync, readFileSync as readFileSync3, readdirSync as readdirSync3, readSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync, spawn as spawn2 } from "node:child_process";
import { homedir as homedir3 } from "node:os";
import { join as join4 } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

// src/cli/host/windows.ts
import { existsSync as existsSync2, lstatSync, mkdirSync, readdirSync as readdirSync2, rmdirSync } from "node:fs";
import { dirname as dirname2, join as join3 } from "node:path";
var MSYS2_ROOT = "C:\\msys64";
var MSYS2_SHELL = `${MSYS2_ROOT}\\usr\\bin\\bash.exe`;
var MSYS2_LIBRARIES = `${MSYS2_ROOT}\\ucrt64\\bin`;
var MSYS2_SEARCH = ["usr/local/bin", "usr/bin", "ucrt64/bin"];
var MSYS2_PATH = MSYS2_SEARCH.map((directory) => `/${directory}`).join(":");
var TRUSTED_SIDS = /* @__PURE__ */ new Set(["S-1-5-18", "S-1-5-32-544", "S-1-5-80-956008885-3418522649-1831038044-1853292631-2271478464"]);
var WRITE_RIGHTS = 2 | 4 | 64 | 65536 | 262144 | 524288 | 268435456 | 1073741824;
var CREATOR_SIDS = /* @__PURE__ */ new Set(["S-1-3-0", "S-1-3-1", "S-1-3-4"]);
var installation;
var libraries;
function engineEnvironment(env = process.env) {
  if (process.platform !== "win32" || msys2Libraries().state !== "trusted") return env;
  const key = Object.keys(env).find((name) => name.toUpperCase() === "PATH") ?? "PATH";
  return { ...env, [key]: [MSYS2_LIBRARIES, env[key]].filter(Boolean).join(";") };
}
function engineWorkingDirectory(engine) {
  return process.platform === "win32" ? dirname2(engine) : void 0;
}
function msys2Installation() {
  installation ??= detectMsys2(MSYS2_SHELL, MSYS2_ROOT);
  return installation;
}
function msys2Libraries() {
  return installation ?? (libraries ??= detectMsys2(MSYS2_LIBRARIES, MSYS2_LIBRARIES));
}
function forgetMsys2Installation() {
  installation = void 0;
  libraries = void 0;
}
function msys2Shell() {
  const found = msys2Installation();
  if (found.state === "trusted") return found.shell;
  throw msys2Failure(found);
}
function msys2Failure(found) {
  if (found.state === "untrusted") return new Failure("missing_dependency", `MSYS2 at ${found.root} is not a trusted installation`, msys2Fix(found));
  return new Failure("missing_dependency", "MSYS2 is not installed", "Run screen-relay install to create and install MSYS2 with the access rules it checks.");
}
function msys2Fix(found) {
  return `${found.reason} Do not run any program from ${found.root}. Back up any files you need, delete ${found.root}, and run screen-relay install again. If winget then reports success without installing MSYS2, follow the manual steps in the Windows guide.`;
}
function trustedAcl(probe) {
  const trusted = (sid) => Boolean(sid) && (sid === probe.current || TRUSTED_SIDS.has(sid));
  for (const object of probe.objects) {
    if (object.reparse) return { trusted: false, reason: `${object.path} is a reparse point.` };
    if (!trusted(object.owner)) return { trusted: false, reason: `${object.path} is owned by ${object.ownerName}.` };
    for (const rule of object.rules) {
      if (!(rule.rights & WRITE_RIGHTS) || trusted(rule.sid) || CREATOR_SIDS.has(rule.sid)) continue;
      return { trusted: false, reason: `${object.path} lets ${rule.name} write to it.` };
    }
  }
  return { trusted: true };
}
function detectMsys2(required, scope) {
  if (!existsSync2(MSYS2_ROOT)) return { state: "missing", root: MSYS2_ROOT };
  if (!existsSync2(required)) return { state: "untrusted", root: MSYS2_ROOT, reason: `${required} is missing.` };
  const probe = probeMsys2Tree(MSYS2_ROOT, required, scope);
  if (!probe) return { state: "untrusted", root: MSYS2_ROOT, reason: `screen-relay could not read the owner and access rules of ${MSYS2_ROOT}.` };
  const verdict = trustedAcl(probe);
  return verdict.trusted ? { state: "trusted", root: MSYS2_ROOT, shell: MSYS2_SHELL } : { state: "untrusted", root: MSYS2_ROOT, reason: verdict.reason };
}
function privateMsys2Acl(root, account) {
  return [root, "/inheritance:r", "/grant:r", "*S-1-5-18:(OI)(CI)F", "*S-1-5-32-544:(OI)(CI)F", `*${account}:(OI)(CI)F`, "*S-1-5-32-545:(OI)(CI)RX"];
}
function createPrivateMsys2Root(root = MSYS2_ROOT) {
  if (process.platform !== "win32") return null;
  try {
    mkdirSync(root);
  } catch {
    return null;
  }
  let identity2;
  try {
    const stat = lstatSync(root, { bigint: true });
    if (!stat.isDirectory() || stat.ino === 0n) return null;
    identity2 = { dev: stat.dev, ino: stat.ino };
  } catch {
    return null;
  }
  const discard = () => {
    try {
      const stat = lstatSync(root, { bigint: true });
      if (!stat.isDirectory() || stat.dev !== identity2.dev || stat.ino !== identity2.ino) return false;
      rmdirSync(root);
      return true;
    } catch {
      return false;
    } finally {
      forgetMsys2Installation();
    }
  };
  const fail = () => {
    discard();
    return null;
  };
  const emptyBefore = (() => {
    try {
      return readdirSync2(root).length === 0;
    } catch {
      return false;
    }
  })();
  if (!emptyBefore) return fail();
  const first = probeMsys2Tree(root);
  if (!first || !/^S-\d+(-\d+)+$/.test(first.current)) return fail();
  if (first.objects.some((object) => object.reparse)) return fail();
  const emptyBeforeAcl = (() => {
    try {
      return readdirSync2(root).length === 0;
    } catch {
      return false;
    }
  })();
  if (!emptyBeforeAcl) return fail();
  const applied = run([systemTool("icacls.exe"), ...privateMsys2Acl(root, first.current)], { timeout: 12e4 }).status === 0;
  const probe = probeMsys2Tree(root);
  const emptyAfter = (() => {
    try {
      return readdirSync2(root).length === 0;
    } catch {
      return false;
    }
  })();
  forgetMsys2Installation();
  if (!applied || !probe || !trustedAcl(probe).trusted || !emptyAfter) return fail();
  return discard;
}
function probeMsys2Tree(root = MSYS2_ROOT, requiredPath, scope = root) {
  const literal = (path2) => `'${path2.replaceAll("'", "''")}'`;
  const script = [
    "$ErrorActionPreference = 'Stop'",
    "[Console]::OutputEncoding = [System.Text.Encoding]::UTF8",
    `$root = ${literal(root)}`,
    `$required = ${requiredPath ? literal(requiredPath) : "$null"}`,
    `$scope = ${literal(`${scope}\\`)}`,
    "$stack = New-Object System.Collections.Stack",
    "$stack.Push((Get-Item -LiteralPath $root -Force))",
    '$sections = [System.Security.AccessControl.AccessControlSections] "Access,Owner"',
    "$seen = @{}",
    "$objects = @(while ($stack.Count -gt 0) {",
    "  $item = $stack.Pop()",
    "  $path = $item.FullName",
    "  $isDirectory = $item.PSIsContainer",
    "  if ($item.Attributes -band [System.IO.FileAttributes]::ReparsePoint) {",
    "    [pscustomobject]@{ path = $path; directory = $isDirectory; reparse = $true }",
    "    continue",
    "  }",
    "  if ($isDirectory) { foreach ($child in (Get-ChildItem -LiteralPath $path -Force)) {",
    "    $inside = $child.FullName + '\\'",
    "    if ($inside.StartsWith($scope, [StringComparison]::OrdinalIgnoreCase) -or $scope.StartsWith($inside, [StringComparison]::OrdinalIgnoreCase)) { $stack.Push($child) }",
    "  } }",
    "  $acl = if ($isDirectory) { [System.IO.Directory]::GetAccessControl($path, $sections) } else { [System.IO.File]::GetAccessControl($path, $sections) }",
    '  $key = "$isDirectory|" + $acl.GetSecurityDescriptorSddlForm($sections)',
    "  if ($seen.ContainsKey($key) -and $path -ne $required) { continue }",
    "  $seen[$key] = $true",
    "  $owner = $acl.GetOwner([System.Security.Principal.SecurityIdentifier])",
    "  $ownerName = try { $owner.Translate([System.Security.Principal.NTAccount]).Value } catch { $owner.Value }",
    "  $rules = @($acl.Access | Where-Object { $_.AccessControlType -eq [System.Security.AccessControl.AccessControlType]::Allow } | ForEach-Object {",
    "    $sid = if ($_.IdentityReference -is [System.Security.Principal.SecurityIdentifier]) { $_.IdentityReference } else { $_.IdentityReference.Translate([System.Security.Principal.SecurityIdentifier]) }",
    "    $name = try { $sid.Translate([System.Security.Principal.NTAccount]).Value } catch { $sid.Value }",
    "    [pscustomobject]@{ sid = $sid.Value; name = $name; rights = [int]$_.FileSystemRights }",
    "  })",
    "  [pscustomobject]@{ path = $path; directory = $isDirectory; reparse = $false; owner = $owner.Value; ownerName = $ownerName; rules = $rules }",
    "})",
    "$current = [System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value",
    "[pscustomobject]@{ current = $current; objects = $objects } | ConvertTo-Json -Depth 5 -Compress"
  ].join("\n");
  const result = run([systemTool("WindowsPowerShell", "v1.0", "powershell.exe"), "-NoProfile", "-NonInteractive", "-Command", script], { timeout: 12e4 });
  if (result.status !== 0 || !result.stdout) return null;
  try {
    const decoded = JSON.parse(result.stdout.replace(/^\uFEFF/, "").trim());
    const objects = (Array.isArray(decoded.objects) ? decoded.objects : decoded.objects ? [decoded.objects] : []).map((object) => ({
      path: String(object.path ?? ""),
      kind: object.directory === true ? "directory" : "file",
      reparse: object.reparse === true,
      owner: String(object.owner ?? ""),
      ownerName: String(object.ownerName ?? object.owner ?? ""),
      rules: (Array.isArray(object.rules) ? object.rules : object.rules ? [object.rules] : []).map((rule) => ({
        sid: String(rule.sid ?? ""),
        name: String(rule.name ?? rule.sid ?? ""),
        rights: Number(rule.rights ?? 0)
      }))
    }));
    const normalized = (path2) => path2.replace(/[\\/]+$/, "").toLowerCase();
    const has = (path2) => objects.some((object) => normalized(object.path) === normalized(path2));
    if (!has(root) || requiredPath && !has(requiredPath)) return null;
    return { current: String(decoded.current ?? ""), objects };
  } catch {
    return null;
  }
}
function systemTool(...parts) {
  return join3(process.env.SystemRoot || "C:\\Windows", "System32", ...parts);
}
function wingetPath() {
  return process.env.LOCALAPPDATA ? join3(process.env.LOCALAPPDATA, "Microsoft", "WindowsApps", "winget.exe") : null;
}
function windowsSessionId() {
  const result = run([systemTool("WindowsPowerShell", "v1.0", "powershell.exe"), "-NoProfile", "-NonInteractive", "-Command", "[System.Diagnostics.Process]::GetCurrentProcess().SessionId"], { timeout: 15e3 });
  const text = result.stdout?.trim() ?? "";
  return result.status === 0 && /^\d+$/.test(text) ? Number(text) : null;
}
function windowsStartTime(pid) {
  const result = run([systemTool("WindowsPowerShell", "v1.0", "powershell.exe"), "-NoProfile", "-NonInteractive", "-Command", `(Get-Process -Id ${pid}).StartTime.ToFileTimeUtc()`], { timeout: 15e3 });
  const text = result.stdout?.trim() ?? "";
  return result.status === 0 && /^\d+$/.test(text) ? text : null;
}
function killTree(pid) {
  run([systemTool("taskkill.exe"), "/PID", String(pid), "/T", "/F"], { timeout: 1e4 });
}

// src/cli/host/state.ts
function stateDir(name) {
  if (!/^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,63}$/.test(name)) {
    throw new Failure("invalid_input", `Invalid session name "${name}"`, 'Use letters, digits, ".", "_" or "-".');
  }
  return join4(process.env.XDG_STATE_HOME || join4(homedir3(), ".local", "state"), "screen-relay", name);
}
function readSession(name) {
  try {
    return JSON.parse(readFileSync3(join4(stateDir(name), "session.json"), "utf8"));
  } catch {
    return null;
  }
}
function writeSession(directory, data) {
  const temporary = join4(directory, "session.json.tmp");
  writeFileSync(temporary, `${JSON.stringify(data, null, 2)}
`);
  renameSync(temporary, join4(directory, "session.json"));
}
function writePrivateFile(path2, contents) {
  rmSync(path2, { force: true });
  const descriptor = openSync(path2, "wx", 384);
  try {
    fchmodSync(descriptor, 384);
    writeFileSync(descriptor, contents);
  } finally {
    closeSync(descriptor);
  }
}
function removeOwnedDir(dir, pattern, identity2) {
  if (!pattern.test(dir) || !identity2 || typeof process.getuid !== "function") return;
  try {
    const stat = lstatSync2(dir, { bigint: true });
    if (stat.isDirectory() && String(stat.dev) === identity2.dev && String(stat.ino) === identity2.ino && String(stat.uid) === identity2.uid && stat.uid === BigInt(process.getuid())) {
      rmSync(dir, { recursive: true, force: true });
    }
  } catch {
  }
}
function cleanupWaylandRuntime(session) {
  if (session?.backend !== "wayland" || typeof session.runtimeDir !== "string") return false;
  const runtimeDir = session.runtimeDir;
  removeOwnedDir(runtimeDir, /^\/tmp\/relay-[a-zA-Z0-9]{6}$/, session.runtimeIdentity);
  if (session.environment?.XDG_RUNTIME_DIR === runtimeDir) delete session.environment.XDG_RUNTIME_DIR;
  if (typeof session.environment?.SWAYSOCK === "string" && session.environment.SWAYSOCK.startsWith(`${runtimeDir}/`)) delete session.environment.SWAYSOCK;
  delete session.runtimeDir;
  delete session.runtimeIdentity;
  delete session.waylandDisplay;
  return true;
}
function cleanupAudioDir(session) {
  if (!session || typeof session.audioDir !== "string") return false;
  const audioDir = session.audioDir;
  removeOwnedDir(audioDir, /^\/tmp\/sr-pa-[a-zA-Z0-9]{6}$/, session.audioIdentity);
  delete session.audioDir;
  delete session.audioIdentity;
  return true;
}
function tail(path2, lines = 20) {
  try {
    const descriptor = openSync(path2, "r");
    try {
      const size2 = fstatSync(descriptor).size;
      const buffer = Buffer.alloc(Math.min(size2, 65536));
      readSync(descriptor, buffer, 0, buffer.length, Math.max(0, size2 - buffer.length));
      return buffer.toString().split(/\r?\n/).slice(-lines).join("\n");
    } finally {
      closeSync(descriptor);
    }
  } catch {
    return "";
  }
}
function darwinStartTime(pid) {
  try {
    const output = execFileSync("ps", ["-o", "lstart=", "-p", String(pid)], {
      encoding: "utf8",
      timeout: 2e3,
      env: { ...process.env, LC_ALL: "C" }
    }).trim();
    const started = Date.parse(output);
    return Number.isNaN(started) ? output : String(started);
  } catch {
    return null;
  }
}
function startTime(pid) {
  if (process.platform === "win32") return windowsStartTime(pid);
  if (process.platform === "darwin") return darwinStartTime(pid);
  try {
    const stat = readFileSync3(`/proc/${pid}/stat`, "utf8");
    const fields = stat.slice(stat.lastIndexOf(")") + 2).split(/\s+/);
    return fields[0] === "Z" ? null : fields[19] ?? null;
  } catch {
    return null;
  }
}
function alive(record2) {
  if (!record2 || typeof record2 !== "object") return false;
  const value = record2;
  if (process.platform === "win32" && value.start === null) return false;
  return typeof value.pid === "number" && value.start !== void 0 && startTime(value.pid) === value.start;
}
function identity(pid) {
  return { pid, start: startTime(pid) };
}
function claimLock(file) {
  const claim = `${file}.${process.pid}`;
  writeFileSync(claim, JSON.stringify(identity(process.pid)));
  try {
    linkSync(claim, file);
    return true;
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    return false;
  } finally {
    rmSync(claim, { force: true });
  }
}
function lockOwnerAlive(file) {
  try {
    return alive(JSON.parse(readFileSync3(file, "utf8")));
  } catch {
    return false;
  }
}
async function sweep(directory, signal) {
  if (process.platform === "darwin" || process.platform === "win32") return;
  const marker = Buffer.from(`SCREEN_RELAY_SESSION=${directory}`);
  for (const killSignal of ["SIGTERM", "SIGKILL"]) {
    signal?.throwIfAborted();
    const found = [];
    let entries;
    try {
      entries = readdirSync3("/proc");
    } catch {
      return;
    }
    for (const entry of entries) {
      const pid = Number(entry);
      if (!Number.isInteger(pid) || pid === process.pid) continue;
      try {
        const environment = readFileSync3(`/proc/${entry}/environ`);
        if (environment.toString().split("\0").some((entry2) => entry2 === marker.toString())) {
          process.kill(pid, killSignal);
          found.push(pid);
        }
      } catch {
      }
    }
    if (!found.length) return;
    await delay(500, void 0, { signal });
  }
}
async function reap(directory, session, signal) {
  signal?.throwIfAborted();
  for (const record2 of Object.values(session?.components ?? {})) {
    if (alive(record2)) {
      try {
        if (process.platform === "win32") killTree(record2.pid);
        else process.kill(-Number(record2.pid), "SIGKILL");
      } catch {
      }
    }
  }
  await sweep(directory, signal);
}
async function lock(name, directory) {
  const file = join4(directory, "lock");
  const busy = () => new Failure(
    "already_running",
    `Session "${name}" is already running`,
    "Stop it with `screen-relay down --name " + name + "` or pick another --name."
  );
  if (process.platform === "win32") {
    while (!claimLock(file)) {
      if (lockOwnerAlive(file)) throw busy();
      rmSync(file, { force: true });
    }
    return { close: () => {
      rmSync(file, { force: true });
      return Promise.resolve();
    } };
  }
  const [command, args] = process.platform === "darwin" ? ["lockf", ["-k", "-s", "-t", "0", file, "sh", "-c", "printf .; cat"]] : ["flock", ["--exclusive", "--nonblock", "--conflict-exit-code", "75", file, "sh", "-c", "printf .; cat"]];
  const child = spawn2(command, args, { detached: true, stdio: ["pipe", "pipe", "ignore"] });
  const acquired = new Promise((resolve6, reject) => {
    let ready = false;
    child.stdout.on("data", () => {
      if (!ready) {
        ready = true;
        resolve6();
      }
    });
    child.once("error", reject);
    child.once("exit", (code) => reject(code === 75 ? busy() : new Failure("internal", `Cannot lock ${file}`, "Check the state directory permissions with `screen-relay doctor`.")));
  });
  try {
    await acquired;
  } catch (error) {
    child.stdin.destroy();
    if (error instanceof Failure) throw error;
    throw new Failure("internal", `Cannot lock ${file}: ${String(error)}`, "Check the state directory permissions with `screen-relay doctor`.");
  }
  return {
    close() {
      child.stdin.end();
      if (child.exitCode !== null || child.signalCode !== null) return Promise.resolve();
      return new Promise((resolve6) => child.once("exit", () => resolve6()));
    }
  };
}

// src/cli/host/supervisor.ts
var BACKEND_PROGRAMS = {
  x11: ["Xvfb", "xauth", "xprop", "xwininfo", "xdpyinfo", "setxkbmap"],
  wayland: ["sway", "Xwayland", "swaymsg", "foot"],
  macos: [],
  windows: []
};
var HINTS = {
  display: "Check Xvfb and /tmp/.X11-unix with `screen-relay doctor`.",
  dbus: "Read `screen-relay logs dbus` and check dbus-daemon is installed.",
  desktop: "Run `screen-relay doctor` (icon decoding, D-Bus) and read `screen-relay logs desktop`.",
  engine: "If the port is taken, pick another with --port; otherwise run `screen-relay doctor`."
};
var PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
var OPTIONAL_COMPONENTS = /* @__PURE__ */ new Set(["audio"]);
function sleep(ms) {
  return new Promise((resolve6) => setTimeout(resolve6, ms));
}
function waitSpawn(child) {
  if (child.pid) return Promise.resolve();
  return new Promise((resolve6, reject) => {
    child.once("spawn", () => resolve6());
    child.once("error", reject);
  });
}
function readLine(stream, timeout2, check) {
  stream.setEncoding("utf8");
  return new Promise((resolve6, reject) => {
    let text = "";
    const timer = setInterval(() => {
      try {
        check();
        if (Date.now() > deadline) finish2(reject, new Error("timeout"));
      } catch (error) {
        finish2(reject, error);
      }
    }, 200);
    const deadline = Date.now() + timeout2;
    const finish2 = (done, value) => {
      clearInterval(timer);
      done(value);
    };
    stream.on("data", (chunk) => {
      text += chunk;
      if (text.includes("\n")) finish2(resolve6, text.split(/\r?\n/)[0]);
      else if (text.length > 4096) finish2(reject, new Error("overflow"));
    });
    stream.once("end", () => finish2(reject, new Error("closed")));
    stream.once("error", (error) => finish2(reject, error));
  });
}
async function startXvfb(start, auth, resolution2 = "1280x720", signal) {
  const cookie = randomBytes(16).toString("hex");
  const authorize = (display2) => {
    const result = spawnSync2("xauth", ["-f", auth, "add", display2, ".", cookie], { stdio: "ignore" });
    if (result.status !== 0) throw new Failure("component_failed", "Cannot authorize X display", HINTS.display, { component: "display" });
  };
  authorize(":0");
  const child = start(["Xvfb", "-displayfd", "3", "-screen", "0", `${resolution2}x24`, "-nolisten", "tcp", "-noreset", "-s", "0", "-auth", auth], {
    stdio: ["ignore", "ignore", "ignore", "pipe"]
  });
  const pipe = child.stdio[3];
  let text;
  try {
    await waitSpawn(child);
    text = await readLine(pipe, 15e3, () => {
      signal?.throwIfAborted();
      if (child.exitCode !== null || child.signalCode !== null) throw new Failure("component_failed", `display exited with code ${child.exitCode ?? child.signalCode}`, HINTS.display, { component: "display" });
    });
  } catch (error) {
    if (error instanceof Failure) throw error;
    if (error instanceof Error && error.message === "timeout") throw new Failure("timeout", "Xvfb did not report a display", HINTS.display, { component: "display" });
    throw new Failure("component_failed", "Xvfb did not report a display", HINTS.display, { component: "display" });
  } finally {
    pipe.destroy();
  }
  if (!/^\d+$/.test(text.trim())) throw new Failure("component_failed", "Xvfb did not allocate a display", HINTS.display, { component: "display" });
  const display = `:${text.trim()}`;
  authorize(display);
  return display;
}
function pulseScript(directory) {
  return [
    "load-module module-null-sink sink_name=relay_speaker rate=48000 channels=2 sink_properties=device.description=screen-relay-speaker",
    "load-module module-null-sink sink_name=relay_mic_sink rate=48000 channels=1 sink_properties=device.description=screen-relay-mic-input",
    "load-module module-remap-source source_name=relay_mic master=relay_mic_sink.monitor channels=1 source_properties=device.description=screen-relay-microphone",
    "set-default-sink relay_speaker",
    "set-default-source relay_mic",
    `load-module module-native-protocol-unix socket=${join5(directory, "native")} auth-cookie=${join5(directory, "cookie")}`
  ].join("\n") + "\n";
}
function pulseEnvironment(directory) {
  const config = join5(directory, "asound.conf");
  return {
    PULSE_SERVER: `unix:${join5(directory, "native")}`,
    PULSE_SINK: "relay_speaker",
    PULSE_SOURCE: "relay_mic",
    PULSE_COOKIE: join5(directory, "cookie"),
    ALSA_CONFIG_PATH: existsSync3("/usr/share/alsa/alsa.conf") ? `/usr/share/alsa/alsa.conf:${config}` : config
  };
}
function writeAudioConfig(directory, plan2) {
  writeFileSync2(join5(directory, "asound.conf"), plan2 === "private" ? "pcm.!default { type pulse }\nctl.!default { type pulse }\n" : "pcm.!default { type null }\n");
}
async function startPulse(start, directory, signal, timeout2 = 5e3) {
  writeFileSync2(join5(directory, "pulse.pa"), pulseScript(directory));
  const child = start(["pulseaudio", "-n", "-F", join5(directory, "pulse.pa"), "--daemonize=no", "--use-pid-file=no", "--exit-idle-time=-1"], {
    env: { ...process.env, PULSE_RUNTIME_PATH: join5(directory, "runtime"), PULSE_STATE_PATH: join5(directory, "state") }
  });
  const socket = join5(directory, "native");
  const deadline = Date.now() + timeout2;
  const failed = (code, message) => new Failure(code, message, "Install pulseaudio and run `screen-relay doctor`.", { component: "audio" });
  try {
    await waitSpawn(child);
    for (; ; ) {
      if (signal?.aborted) throw failed("canceled", "Audio start was canceled");
      if (child.exitCode !== null || child.signalCode !== null) throw failed("component_failed", `pulseaudio exited with code ${child.exitCode ?? child.signalCode}`);
      try {
        if (lstatSync3(socket).isSocket()) return child;
      } catch {
      }
      if (Date.now() > deadline) throw failed("timeout", "pulseaudio did not create its socket");
      await sleep(100);
    }
  } catch (error) {
    if (error instanceof Failure) throw error;
    throw failed("component_failed", error instanceof Error ? error.message : String(error));
  }
}
function xQuery(env, ...command) {
  try {
    return spawnSync2(command[0], command.slice(1), { env, encoding: "utf8", timeout: 5e3 }).stdout ?? "";
  } catch {
    return "";
  }
}
function displaySize(env) {
  const match = /dimensions:\s+(\d+)x(\d+)/.exec(xQuery(env, "xdpyinfo"));
  return match ? `${match[1]}x${match[2]}` : null;
}
function connectHost(bind) {
  if (!bind || ["127.0.0.1", "0.0.0.0", "::"].includes(bind)) return null;
  return bind;
}
function audioPlan(args, backend, attached) {
  if (attached || backend !== "x11" && backend !== "wayland") return null;
  if (args["audio-output"] === "off" && args.mic === "off") return "isolated";
  return which("pulseaudio") ? "private" : "isolated";
}
function createPrivateDir(prefix) {
  const path2 = mkdtempSync(prefix);
  return {
    path: path2,
    identify() {
      const stat = lstatSync3(path2, { bigint: true });
      return { dev: String(stat.dev), ino: String(stat.ino), uid: String(stat.uid) };
    }
  };
}
var Session = class {
  args;
  dir;
  children = /* @__PURE__ */ new Map();
  logs = [];
  errors = /* @__PURE__ */ new Map();
  runtimeDir;
  env = {};
  data;
  constructor(args, directory) {
    this.args = args;
    this.dir = directory;
    this.data = { name: args.name, state: "starting", supervisor: identity(process.pid), logs: directory, port: args.port, components: {} };
  }
  save(changes = {}) {
    Object.assign(this.data, changes);
    writeSession(this.dir, this.data);
  }
  spawn(name, command, options = {}) {
    const log = openSync2(join5(this.dir, `${name}.log`), name === "apps" ? "a" : "w", 384);
    this.logs.push(log);
    let child;
    try {
      child = spawnCleared(command, {
        env: this.env,
        detached: true,
        windowsHide: true,
        signal: this.args.signal,
        ...options,
        stdio: ["ignore", log, log, ...(options.stdio ?? []).slice(3)]
      });
    } catch (error) {
      closeSync2(log);
      throw new Failure("component_failed", `Cannot start ${name}: ${String(error)}`, HINTS[name] ?? "", { component: name });
    }
    child.once("error", (error) => this.errors.set(name, error));
    this.children.set(name, child);
    if (child.pid) {
      this.data.components[name] = identity(child.pid);
      this.save();
    }
    return child;
  }
  failure(name, code, message) {
    const recovery = code === "component_failed" || code === "timeout" ? { next: nextFor(sessionCommand(`logs ${name}`, this.args.name)), label: "Read the logs" } : {};
    const hint = name === "display" && this.data.backend === "wayland" ? "Read `screen-relay logs display`, then run `SCREEN_RELAY_BACKEND=wayland screen-relay doctor`." : HINTS[name] ?? "";
    const log = tail(join5(this.dir, `${name}.log`));
    const detail2 = name === "engine" && attaches(this.data.backend) && code === "component_failed" ? log.trim().replace(/\r?\n/g, "; ") : "";
    return new Failure(code, detail2 ? `${message}: ${detail2}` : message, hint, { component: name, log, logs: this.dir }, recovery);
  }
  checkChildren() {
    this.args.signal?.throwIfAborted();
    for (const [name, child] of this.children) {
      if (OPTIONAL_COMPONENTS.has(name)) continue;
      const error = this.errors.get(name);
      if (error) throw this.failure(name, "component_failed", `Cannot start ${name}: ${error.message}`);
      if (child.exitCode !== null || child.signalCode !== null) {
        const code = child.exitCode ?? -1;
        throw this.failure(name, "component_failed", `${name} exited with code ${code}`);
      }
    }
  }
  async startBus() {
    const child = this.spawn("dbus", ["dbus-daemon", "--session", "--nofork", "--print-address=3"], {
      stdio: ["ignore", "ignore", "ignore", "pipe"]
    });
    await waitSpawn(child);
    try {
      const address = await readLine(child.stdio[3], 5e3, () => this.checkChildren());
      this.env.DBUS_SESSION_BUS_ADDRESS = address;
    } catch (error) {
      if (error instanceof Failure) throw error;
      throw this.failure("dbus", error instanceof Error && error.message === "timeout" ? "timeout" : "component_failed", "Session bus did not report its address");
    }
  }
  async startWaylandDisplay(layout) {
    this.env.XKB_DEFAULT_LAYOUT = layout;
    if (this.args.display) {
      this.env.XDG_RUNTIME_DIR = process.env.XDG_RUNTIME_DIR;
      this.env.WAYLAND_DISPLAY = this.args.display;
      return null;
    }
    this.env.LANG ??= "C.UTF-8";
    const runtime = createPrivateDir("/tmp/relay-");
    this.runtimeDir = runtime.path;
    this.save({ backend: "wayland", runtimeDir: this.runtimeDir, runtimeIdentity: runtime.identify() });
    this.env.XDG_RUNTIME_DIR = this.runtimeDir;
    delete this.env.DISPLAY;
    delete this.env.WAYLAND_DISPLAY;
    delete this.env.SWAYSOCK;
    delete this.env.XAUTHORITY;
    const config = join5(this.dir, "sway.conf");
    const displayFile = join5(this.dir, "wayland-display");
    writeFileSync2(config, `output * mode --custom ${this.args.resolution}@${this.args.fps}Hz
xwayland force
`);
    writeFileSync2(displayFile, "");
    const child = this.spawn("display", ["sway", "-c", config], {
      env: { ...this.env, WLR_BACKENDS: "headless", WLR_RENDERER: "pixman", WLR_HEADLESS_OUTPUTS: "1" }
    });
    try {
      await waitSpawn(child);
    } catch (error) {
      throw this.failure("display", "component_failed", `Cannot start display: ${String(error)}`);
    }
    const deadline = Date.now() + 15e3;
    while (!this.env.WAYLAND_DISPLAY || !this.env.SWAYSOCK) {
      this.checkChildren();
      const sockets = readdirSync4(this.runtimeDir, { withFileTypes: true }).filter((entry) => entry.isSocket()).map((entry) => entry.name);
      this.env.WAYLAND_DISPLAY = sockets.find((name) => /^wayland-\d+$/.test(name));
      const swaySocket = sockets.find((name) => /^sway-ipc\.\d+\.\d+\.sock$/.test(name));
      if (swaySocket) this.env.SWAYSOCK = join5(this.runtimeDir, swaySocket);
      if (this.env.WAYLAND_DISPLAY && this.env.SWAYSOCK) break;
      if (Date.now() > deadline) throw this.failure("display", "timeout", "Sway did not report a Wayland display");
      await sleep(200);
    }
    while (!this.env.DISPLAY) {
      this.checkChildren();
      spawnSync2("swaymsg", ["exec", 'echo $DISPLAY > "$SCREEN_RELAY_SESSION/wayland-display"'], { env: this.env, stdio: "ignore", timeout: 1e3 });
      this.env.DISPLAY = readFileSync4(displayFile, "utf8").trim() || void 0;
      if (this.env.DISPLAY) break;
      if (Date.now() > deadline) throw this.failure("display", "timeout", "Sway did not report an XWayland display");
      await sleep(200);
    }
    return this.args.resolution;
  }
  async start() {
    this.args.signal?.throwIfAborted();
    const runtime = join5(this.dir, "runtime");
    rmSync2(runtime, { recursive: true, force: true });
    mkdirSync2(runtime, { mode: 448 });
    const backend = resolveBackend(this.args.backend, this.args.display);
    const attached = attaches(backend) || Boolean(this.args.display);
    this.env = attached ? engineEnvironment({ ...process.env, SCREEN_RELAY_SESSION: this.dir }) : desktopEnv(this.dir);
    if (attaches(backend)) {
      delete this.env.DISPLAY;
      delete this.env.WAYLAND_DISPLAY;
      delete this.env.XAUTHORITY;
    }
    if (backend === "x11" && this.args.output !== void 0) {
      throw new Failure("invalid_input", "--output is only supported with the Wayland backend", "Use --backend wayland with --output, or remove --output for X11.");
    }
    if (backend === "wayland" && this.args.display && !process.env.XDG_RUNTIME_DIR) {
      throw new Failure("missing_input", "XDG_RUNTIME_DIR is required to attach to a Wayland display", "Run `export XDG_RUNTIME_DIR=/run/user/$(id -u)` if that is the compositor's runtime directory.");
    }
    const engine = findEngine();
    if (!engine) throw new Failure("missing_dependency", "relay-engine not found", `Run \`${installCommand(backend)}\` first.`, { component: "engine" });
    const needs = sessionNeeds(backend, this.args);
    const { desktop, missing: missing2, ownBus, layout } = needs;
    let desktopCommand = needs.desktopCommand;
    if (desktopCommand.length && !this.args.display && !ownBus && which("dbus-run-session")) desktopCommand = ["dbus-run-session", "--", ...desktopCommand];
    if (missing2.length) throw new Failure("missing_dependency", `Missing ${missing2.join(", ")}`, `Run \`${installCommand(backend)}\`, or check with \`${backend === "wayland" ? "SCREEN_RELAY_BACKEND=wayland " : ""}screen-relay doctor\`.`);
    const audio = audioPlan(this.args, backend, attached);
    if (audio) {
      const { path: audioDir, identify } = createPrivateDir("/tmp/sr-pa-");
      const audioIdentity = identify();
      writeAudioConfig(audioDir, audio);
      Object.assign(this.env, pulseEnvironment(audioDir));
      this.save({ audioDir, audioIdentity });
      if (audio === "private") {
        try {
          await startPulse((command, options) => this.spawn("audio", command, { ...options, env: { ...options.env, ...this.env } }), audioDir, this.args.signal);
        } catch (error) {
          if (this.args.signal?.aborted) throw error;
        }
      }
    }
    let resolution2;
    if (attaches(backend)) {
      resolution2 = null;
    } else if (backend === "wayland") {
      resolution2 = await this.startWaylandDisplay(layout);
    } else if (this.args.display) {
      this.env.DISPLAY = this.args.display;
      resolution2 = displaySize(this.env);
    } else {
      const auth = join5(this.dir, "Xauthority");
      writeFileSync2(auth, "");
      const fd = openSync2(auth, "r+");
      fchmodSync2(fd, 384);
      closeSync2(fd);
      this.env.XAUTHORITY = auth;
      try {
        this.env.DISPLAY = await startXvfb((command, options) => this.spawn("display", command, options), auth, this.args.resolution, this.args.signal);
      } catch (error) {
        const failure = error instanceof Failure ? error : this.failure("display", "component_failed", String(error));
        throw this.failure("display", failure.reason, failure.message);
      }
      if (layout !== "us") {
        const result = spawnSync2("setxkbmap", ["-layout", layout], { env: this.env, stdio: "ignore" });
        if (result.status !== 0) throw this.failure("display", "component_failed", `Cannot set keyboard layout ${layout}`);
      }
      resolution2 = this.args.resolution;
    }
    if (ownBus) await this.startBus();
    if (desktop === "xfce" && !this.args.display) writeCompositing(this.env.XDG_CONFIG_HOME, compositing(this.args.compositor, this.args.fps));
    const environment = {};
    for (const key of ["DBUS_SESSION_BUS_ADDRESS", "XDG_RUNTIME_DIR", "XDG_CONFIG_HOME", "XDG_CACHE_HOME", "ICEAUTHORITY", "PULSE_SERVER", "PULSE_SINK", "PULSE_SOURCE", "PULSE_COOKIE", "ALSA_CONFIG_PATH"]) {
      const value = this.env[key];
      if (value) environment[key] = value;
    }
    this.save({ backend, ...backend === "wayland" ? { waylandDisplay: this.env.WAYLAND_DISPLAY } : {}, display: this.env.DISPLAY, xauthority: this.env.XAUTHORITY ?? null, ownsDisplay: !attached, desktop, environment, resolution: resolution2, fps: this.args.fps });
    if (desktopCommand.length) await waitSpawn(this.spawn("desktop", desktopCommand));
    const bind = this.args.bind || "127.0.0.1";
    let token = null;
    const engineCommand = [engine, "--bind", bind, "--port", String(this.args.port), "--fps", String(this.args.fps), "--bitrate-min", String(this.args.bitrateMin), "--bitrate-start", String(this.args.bitrateStart), "--bitrate-max", String(this.args.bitrateMax)];
    engineCommand.push("--backend", backend);
    if (this.args.encoder && this.args.encoder !== "auto") engineCommand.push("--encoder", this.args.encoder);
    const codecs = Array.isArray(this.args.codec) ? this.args.codec : [];
    for (const codec of codecs) engineCommand.push("--codec", codec);
    const iceServersFile = this.args["ice-servers-file"] ?? join5(this.dir, "ice-servers");
    if (this.args["ice-server"]?.length && !this.args["ice-servers-file"]) writePrivateFile(iceServersFile, `${this.args["ice-server"].join("\n")}
`);
    if (this.args["ice-server"]?.length || this.args["ice-servers-file"]) engineCommand.push("--ice-servers-file", iceServersFile);
    else rmSync2(iceServersFile, { force: true });
    const viewer = join5(LAUNCHER_DIR, "..", "viewer");
    if (!existsSync3(join5(dirname3(engine), "viewer")) && existsSync3(join5(viewer, "viewer.js"))) engineCommand.push("--viewer-dir", viewer);
    if (this.args.output) engineCommand.push("--output", this.args.output);
    for (const flag of ["audio-output", "mic", "audio-background", "echo-cancellation", "noise-suppression", "auto-gain-control"]) {
      const value = this.args[flag];
      if (value !== void 0) engineCommand.push(`--${flag}`, value === true ? "on" : value === false ? "off" : value);
    }
    if (this.args.display) engineCommand.push("--audio-attached");
    if (bind !== "127.0.0.1" || this.args.public || this.args["allow-origin"] || attaches(backend)) {
      token = randomBytes(32).toString("hex");
      const tokenFile = join5(this.dir, "token");
      writePrivateFile(tokenFile, `${token}
`);
      engineCommand.push("--token-file", tokenFile);
      this.data.tokenFile = tokenFile;
    }
    if (this.args.public) engineCommand.push("--public-origin", this.args.public);
    if (this.args["allow-origin"]) engineCommand.push("--allow-origin", this.args["allow-origin"]);
    if (this.args["tls-cert"]) {
      const absolute = (file) => process.platform === "win32" && file ? resolve(file) : file;
      engineCommand.push("--tls-cert", absolute(this.args["tls-cert"]), "--tls-key", absolute(this.args["tls-key"] ?? ""));
    } else if (this.args.public) engineCommand.push("--behind-tls-proxy");
    const scheme = this.args["tls-cert"] ? "https" : "http";
    const localUrl = `${scheme}://127.0.0.1:${this.args.port}`;
    this.save({ bind, localUrl, url: this.args.public || localUrl, tlsCert: this.args["tls-cert"] ? resolve(String(this.args["tls-cert"])) : null });
    const engineChild = this.spawn("engine", engineCommand, { cwd: engineWorkingDirectory(engine) });
    await waitSpawn(engineChild);
    await this.waitReady(engineChild.pid, { url: localUrl, token, certificate: this.data.tlsCert, connect: connectHost(bind) }, desktop);
    this.save({ state: "ready", ready: Date.now() / 1e3 });
    const url = this.data.url;
    return {
      ready: true,
      name: this.args.name,
      url,
      viewer: token ? `${url}/#token=${token}` : url,
      token,
      display: this.env.DISPLAY,
      ...backend === "wayland" ? { waylandDisplay: this.env.WAYLAND_DISPLAY } : {},
      xauthority: this.env.XAUTHORITY ?? null,
      logs: this.dir,
      pid: process.pid,
      enginePid: engineChild.pid,
      bind,
      port: this.args.port,
      public: Boolean(this.args.public),
      resolution: this.data.resolution,
      fps: this.args.fps
    };
  }
  async engineReady(pid, where) {
    for (const line of tail(join5(this.dir, "engine.log"), 50).split(/\r?\n/)) {
      if (!line.startsWith("{")) continue;
      try {
        const message = JSON.parse(line);
        if (message.ready === true && message.pid === pid) {
          const client2 = createClient({
            url: where.url,
            token: where.token ?? void 0,
            certificate: where.certificate ?? void 0,
            connect: where.connect ?? void 0,
            timeout: 3e3,
            signal: this.args.signal
          });
          const image = Buffer.from(await client2.screenshot());
          if (!image.subarray(0, 8).equals(PNG)) return false;
          if (this.args.display || attaches(this.data.backend)) {
            if (image.length < 24) return false;
            let resolution2 = `${image.readUInt32BE(16)}x${image.readUInt32BE(20)}`;
            try {
              resolution2 = screenResolution(await client2.capabilities()) ?? resolution2;
            } catch {
            }
            this.save({ resolution: resolution2 });
          }
          return true;
        }
      } catch {
      }
    }
    return false;
  }
  desktopReady(desktop) {
    if (this.data.backend === "wayland") {
      if (this.args.display) return true;
      try {
        const tree = JSON.parse(xQuery(this.env, "swaymsg", "-t", "get_tree", "-r"));
        const hasWindow = (node) => Boolean(node.shell || node.app_id || node.window || [...node.nodes ?? [], ...node.floating_nodes ?? []].some(hasWindow));
        return hasWindow(tree);
      } catch {
        return false;
      }
    }
    if (desktop === "xfce") return (xQuery(this.env, "xprop", "-root", "_NET_SUPPORTING_WM_CHECK", "_NET_CLIENT_LIST").match(/window id # 0x/g) ?? []).length >= 2;
    const match = /(\d+) child/.exec(xQuery(this.env, "xwininfo", "-root", "-children"));
    return Boolean(match && Number(match[1]) > 0);
  }
  async waitReady(pid, where, desktop) {
    const deadline = Date.now() + (this.args.timeout ?? 30) * 1e3;
    const pending = ["engine", ...desktop !== "none" ? ["desktop"] : []];
    while (pending.length) {
      this.args.signal?.throwIfAborted();
      this.checkChildren();
      const ready = pending[0] === "engine" ? await this.engineReady(pid, where) : this.desktopReady(desktop);
      if (ready) pending.shift();
      else if (Date.now() > deadline) throw this.failure(pending[0], "timeout", `${pending[0]} not ready after ${this.args.timeout ?? 30}s`);
      else await sleep(200);
    }
  }
  async supervise(shouldStop) {
    while (!shouldStop()) {
      this.checkChildren();
      await sleep(200);
    }
  }
  async cleanup() {
    const engine = this.children.get("engine");
    if (engine && engine.exitCode === null) {
      engine.kill("SIGTERM");
      await Promise.race([new Promise((resolve6) => engine.once("exit", resolve6)), sleep(3e3)]);
    }
    const processes = [...this.children.values()].reverse();
    for (const child of processes) {
      if (!child.pid) continue;
      try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
      }
    }
    for (const child of processes) {
      if (!child.pid) continue;
      if (child.exitCode !== null || child.signalCode !== null) continue;
      const exited = await Promise.race([new Promise((resolve6) => child.once("exit", () => resolve6(true))), sleep(3e3).then(() => false)]);
      if (!exited && child.exitCode === null) {
        try {
          process.kill(-child.pid, "SIGKILL");
        } catch {
        }
        await new Promise((resolve6) => child.once("exit", resolve6));
      }
    }
    await sweep(this.dir);
    try {
      rmSync2(join5(this.dir, "ice-servers"), { force: true });
    } catch {
    }
    cleanupAudioDir(this.data);
    if (this.runtimeDir) {
      cleanupWaylandRuntime(this.data);
      delete this.env.XDG_RUNTIME_DIR;
      delete this.env.WAYLAND_DISPLAY;
      delete this.env.SWAYSOCK;
      if (!this.data.runtimeDir) this.runtimeDir = void 0;
    }
    for (const fd of this.logs) {
      try {
        closeSync2(fd);
      } catch {
      }
    }
  }
};
function desktopEnv(directory) {
  const env = {
    ...process.env,
    XDG_RUNTIME_DIR: join5(directory, "runtime"),
    XDG_CONFIG_HOME: join5(directory, "config"),
    XDG_CACHE_HOME: join5(directory, "cache"),
    ICEAUTHORITY: join5(directory, "ICEauthority"),
    SCREEN_RELAY_SESSION: directory
  };
  delete env.DBUS_SESSION_BUS_ADDRESS;
  return env;
}
function compositing(setting, fps) {
  return setting === "on" || setting !== "off" && fps <= 60;
}
function writeCompositing(configHome, enabled) {
  if (!configHome) return;
  const dir = join5(configHome, "xfce4", "xfconf", "xfce-perchannel-xml");
  const file = join5(dir, "xfwm4.xml");
  const wanted = `<property name="use_compositing" type="bool" value="${enabled}"/>`;
  const general = `  <property name="general" type="empty">
    ${wanted}
  </property>
`;
  let saved = "";
  try {
    saved = readFileSync4(file, "utf8");
  } catch {
  }
  const setting = /<property name="use_compositing"[^>]*\/>/;
  const group = /<property name="general" type="empty">/;
  const next = setting.test(saved) ? saved.replace(setting, wanted) : group.test(saved) ? saved.replace(group, (open2) => `${open2}
    ${wanted}`) : saved.includes("</channel>") ? saved.replace("</channel>", `${general}</channel>`) : `<?xml version="1.0" encoding="UTF-8"?>
<channel name="xfwm4" version="1.0">
${general}</channel>
`;
  mkdirSync2(dir, { recursive: true });
  writeFileSync2(file, next);
}
function findEngine() {
  const name = process.platform === "win32" ? "relay-engine.exe" : "relay-engine";
  for (const candidate of [join5(LAUNCHER_DIR, name), join5(LAUNCHER_DIR, "..", name), join5(engineDirectory(), name)]) {
    try {
      accessSync2(candidate, constants2.X_OK);
      return candidate;
    } catch {
    }
  }
  return which(name) ?? null;
}
function attaches(backend) {
  return backend === "macos" || backend === "windows";
}
function compiledBackends(engine = findEngine()) {
  const compiled = engine ? /^Compiled backends: (.+)$/m.exec(run([engine, "--help"], { env: engineEnvironment(), cwd: engineWorkingDirectory(engine) }).stdout ?? "")?.[1] : void 0;
  return compiled ? compiled.split(", ") : [];
}
function installCommand(backend) {
  return `screen-relay install${backend === "wayland" ? " --backend wayland" : ""}`;
}
function sessionNeeds(backend, args) {
  const desktop = attaches(backend) ? "none" : args.desktop || (args.display ? "none" : backend === "wayland" ? "foot" : "xfce");
  const desktopCommand = desktop === "xfce" ? ["xfce4-session"] : desktop === "none" ? [] : splitCommand(desktop);
  const layout = args.keyboardLayout ?? "us";
  const needed = attaches(backend) ? [] : backend === "wayland" ? ["setpriv", ...args.display ? [] : BACKEND_PROGRAMS.wayland.filter((program) => program !== "foot"), ...desktopCommand.length ? [desktopCommand[0]] : []] : ["setpriv", ...args.display ? [] : ["Xvfb", "xauth"], ...desktopCommand.length ? ["xprop", "xwininfo", desktopCommand[0]] : [], ...!args.display && layout !== "us" ? ["setxkbmap"] : []];
  const missing2 = needed.filter((program) => !which(program));
  const ownBus = Boolean(desktopCommand.length && !args.display && which("dbus-daemon"));
  if (desktop === "xfce" && !args.display && !ownBus && !which("dbus-run-session")) missing2.push("dbus-run-session");
  return { desktop, desktopCommand, layout, missing: missing2, ownBus };
}
function requestedBackend(explicit, display) {
  const requested = explicit !== void 0 ? backendValue(explicit, "SCREEN_RELAY_BACKEND") : process.platform === "darwin" ? "macos" : process.platform === "win32" ? "windows" : display !== void 0 && !display.includes(":") ? "wayland" : void 0;
  const owner = requested === "macos" ? "darwin" : requested === "windows" ? "win32" : "linux";
  if (requested && !process.platform.startsWith(owner)) {
    throw new Failure(
      "invalid_input",
      `The ${requested} backend is only supported on ${requested === "macos" ? "macOS" : requested === "windows" ? "Windows" : "Linux"}`,
      process.platform === "darwin" ? "Use --backend macos on macOS." : process.platform === "win32" ? "Use --backend windows on Windows." : "Use --backend x11 or --backend wayland on Linux."
    );
  }
  if (requested === "x11" && display !== void 0 && !display.includes(":")) {
    throw new Failure("invalid_input", `${display} is a Wayland socket, not an X display`, `Run \`screen-relay up -d --backend wayland --display ${display}\``);
  }
  if (requested === "wayland" && display !== void 0 && display.includes(":")) {
    throw new Failure("invalid_input", `${display} is an X display, not a Wayland socket`, `Run \`screen-relay up -d --backend x11 --display ${display}\``);
  }
  return requested;
}
function resolveBackend(explicit, display) {
  const requested = requestedBackend(explicit, display);
  const available = compiledBackends();
  const backend = requested ?? (!available.length || available.includes("x11") ? "x11" : "wayland");
  if (available.length && !available.includes(backend)) {
    const hint = backend === "macos" ? "Rebuild relay-engine with the macos backend." : backend === "windows" ? "Run `screen-relay install`." : `Run \`screen-relay install --backend ${backend}\``;
    throw new Failure("missing_dependency", `relay-engine was built without the ${backend} backend (compiled: ${available.join(", ")})`, hint);
  }
  return backend;
}
function splitCommand(value) {
  const result = [];
  let token = "";
  let started = false;
  let quote2 = "";
  let escaped = false;
  for (const char of value) {
    if (escaped) {
      token += char;
      started = true;
      escaped = false;
    } else if (char === "\\" && quote2 !== "'") {
      escaped = true;
      started = true;
    } else if (quote2) {
      if (char === quote2) quote2 = "";
      else token += char;
    } else if (char === '"' || char === "'") {
      quote2 = char;
      started = true;
    } else if (/\s/.test(char)) {
      if (started) result.push(token);
      token = "";
      started = false;
    } else {
      token += char;
      started = true;
    }
  }
  if (escaped) token += "\\";
  if (quote2) throw new Failure("invalid_input", "Invalid desktop command quoting", "Check --desktop.");
  if (started) result.push(token);
  return result;
}

// src/cli/client.ts
var PNG2 = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function detail(error) {
  return error instanceof Error ? error.message : String(error);
}
function invalidUrl(url) {
  let safe = url;
  try {
    const parsed = new URL(url);
    parsed.username = "";
    parsed.password = "";
    parsed.search = "";
    parsed.hash = "";
    safe = parsed.toString();
  } catch {
    safe = url.match(/^[A-Za-z][A-Za-z\d+.-]*:/)?.[0] ?? "";
  }
  return new Failure(
    "invalid_input",
    `Invalid server URL: ${safe}`,
    "Pass --url https://desktop.example.com or --url http://127.0.0.1:8080.",
    {},
    { label: "Use an HTTPS origin or a local address" }
  );
}
function checkUrl(url, token) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    throw invalidUrl(url);
  }
  const local = isLoopback(parsed.hostname);
  if (!["http:", "https:"].includes(parsed.protocol) || !local && parsed.protocol !== "https:" || parsed.username || parsed.password || !["", "/"].includes(parsed.pathname) || parsed.search || parsed.hash) {
    throw invalidUrl(url);
  }
  if (token !== void 0 && !validToken(token) || !local && !token) {
    throw new Failure("invalid_input", "Remote servers need a 64-character lowercase hex token", "Pass --token-file FILE or set SCREEN_RELAY_TOKEN_FILE.");
  }
  return url.replace(/\/$/, "");
}
function resolveTarget(args) {
  let url = typeof args.url === "string" && args.url ? args.url : void 0;
  if (!url && process.env.SCREEN_RELAY_URL) url = process.env.SCREEN_RELAY_URL;
  const explicit = Boolean(url);
  let tokenFile = typeof args["token-file"] === "string" ? args["token-file"] : process.env.SCREEN_RELAY_TOKEN_FILE;
  let certificate, connect;
  if (!url) {
    const session = readSession(String(args.name));
    if (session?.state === "ready" && alive(session.supervisor)) {
      url = String(session.localUrl);
      certificate = session.tlsCert ?? void 0;
      connect = connectHost(session.bind) ?? void 0;
      tokenFile = tokenFile || session.tokenFile;
    } else if (!session && args.name === "default" && args.nameExplicit === false) {
      url = `http://127.0.0.1:${DEFAULT_PORT}`;
    } else {
      throw new Failure(
        "not_running",
        `No running session named "${args.name}"`,
        `Start it with \`${sessionCommand("up -d", args.name)}\`, or pass --url.`,
        {},
        { next: nextFor(sessionCommand("up -d", args.name)), label: "Start a session" }
      );
    }
  }
  let token;
  if (tokenFile) {
    try {
      token = readFileSync5(tokenFile, "utf8").trim();
    } catch (error) {
      throw new Failure("invalid_input", `Cannot read token file: ${detail(error)}`, "Check --token-file.");
    }
  }
  return { url: checkUrl(url, token), token, certificate, connect, timeout: Number(args.timeout ?? 10), signal: args.signal, explicit };
}
var RECOVERY = {
  busy: "Close the other viewer or client, then retry.",
  unauthorized: "Pass the token with --token-file FILE or set SCREEN_RELAY_TOKEN_FILE.",
  forbidden: "Use the --public origin, or a loopback page whose origin matches the address it connects to. A browser page on another origin needs --allow-origin on `screen-relay up`.",
  unsupported_input: "Use screen-relay type for layout-neutral text.",
  disconnected: "Retry the command.",
  clipboard_unavailable: "Run screen-relay status --json and check capabilities.clipboard.",
  audio_unavailable: "Run screen-relay status and check Audio output and Microphone."
};
function clientFailure(error, target2) {
  if (error instanceof Failure) return error;
  if (error instanceof RelayError) {
    const host = new URL(target2.url).host;
    if (error.reason === "timeout") {
      return new Failure("timeout", `Couldn't reach ${host}. The request timed out.`, "Raise --timeout, or check the engine.", {}, remoteRecovery(target2));
    }
    if (error.reason === "unreachable") {
      return new Failure("unreachable", `Couldn't reach ${host}. ${error.message}`, "Check the address.", {}, remoteRecovery(target2));
    }
    const applied = error.applied;
    return new Failure(error.reason, error.message, error.hint ?? RECOVERY[error.reason] ?? "", { ...error.data, ...applied === void 0 ? {} : { applied } }, { next: error.next, status: error.status, label: error.label });
  }
  return new Failure("internal", detail(error));
}
function remoteRecovery(target2) {
  return target2.explicit ? { next: nextFor(`screen-relay status --url ${quote(target2.url)}`), label: "Check the remote session" } : { next: nextFor("screen-relay up -d"), label: "Start a session" };
}
function open(target2) {
  return createClient({ url: target2.url, token: target2.token, certificate: target2.certificate, connect: target2.connect, timeout: target2.timeout * 1e3, signal: target2.signal });
}
async function withClient(args, action, target2 = resolveTarget(args)) {
  try {
    return await action(open(target2));
  } catch (error) {
    throw clientFailure(error, target2);
  }
}
async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks);
}
async function textArgument(args, value) {
  if (Boolean(args.stdin) === (value !== void 0)) throw new Failure("invalid_input", "Give the argument or --stdin, not both or neither");
  if (!args.stdin) return String(value);
  return (await readStdin()).toString("utf8");
}
function number(value) {
  return String(Number(value));
}
function finish(args, events, what, target2) {
  emit(
    args,
    { input: { events }, outcome: "sent" },
    [
      receipt("Sent", count(events, "event"), args),
      row("Target", target2.url),
      row("Action", what),
      nextStep("Check the screen", `${sessionCommand("screenshot", args.name)}${args.url ? ` --url ${args.url}` : ""}${args["token-file"] ? ` --token-file '${String(args["token-file"]).replaceAll("'", "'\\''")}'` : ""}`, args)
    ].join("\n"),
    {}
  );
  return 0;
}
async function cmdScreenshot(args) {
  if (args.json && args.file === "-") throw new Failure("invalid_input", "--json cannot be combined with PNG output on stdout", "Run `screen-relay screenshot --help`.");
  const data = await withClient(args, (client2) => client2.screenshot());
  if (data.length < 24 || !Buffer.from(data).subarray(0, 8).equals(PNG2)) throw new Failure("internal", "Engine did not return a PNG", "Run `screen-relay doctor`.");
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  const width = view.getUint32(16), height = view.getUint32(20);
  if (args.file === "-") {
    process.stdout.write(data);
    return 0;
  }
  try {
    writeFileSync3(String(args.file), data);
  } catch (error) {
    throw new Failure("invalid_input", `Cannot write ${args.file}: ${detail(error)}`, "Check the path.");
  }
  const path2 = resolve2(String(args.file));
  emit(
    args,
    { screenshot: { path: path2, bytes: data.length, width, height }, outcome: "saved" },
    [receipt("Saved", path2, args), row("Resolution", `${width}x${height}`), row("Size", size(data.length))].join("\n"),
    { identifier: path2 }
  );
  return 0;
}
async function cmdClick(args) {
  const target2 = resolveTarget(args);
  const button = String(args.button);
  const events = await withClient(args, (client2) => client2.click(Number(args.x), Number(args.y), { button }), target2);
  return finish(args, events.events, `Clicked ${button} at ${number(args.x)},${number(args.y)}`, target2);
}
async function cmdMove(args) {
  const target2 = resolveTarget(args);
  const events = await withClient(args, (client2) => client2.move(Number(args.x), Number(args.y)), target2);
  return finish(args, events.events, `Moved to ${number(args.x)},${number(args.y)}`, target2);
}
async function cmdScroll(args) {
  const dx = Number(args.dx ?? 0), dy = Number(args.dy ?? 0);
  if (!dx && !dy) throw new Failure("invalid_input", "Nothing to scroll", "Pass --dy N (positive scrolls down) and/or --dx N.");
  const target2 = resolveTarget(args);
  const events = await withClient(args, (client2) => client2.scroll(Number(args.x), Number(args.y), { dx, dy }), target2);
  return finish(args, events.events, `Scrolled dx=${dx} dy=${dy}`, target2);
}
async function cmdKey(args) {
  const combos = (Array.isArray(args.combos) ? args.combos : [args.combos]).map(String);
  const target2 = resolveTarget(args);
  const events = await withClient(args, (client2) => client2.key(...combos), target2);
  return finish(args, events.events, `Pressed ${combos.join(" ")}`, target2);
}
async function cmdType(args) {
  const text = await textArgument(args, args.text);
  const target2 = resolveTarget(args);
  const events = await withClient(args, (client2) => client2.type(text), target2);
  return finish(args, events.events, `Typed ${count(Array.from(text).length, "character")}`, target2);
}
async function cmdInput(args) {
  let events;
  try {
    events = JSON.parse(await textArgument(args, args.events));
  } catch (error) {
    if (error instanceof Failure) throw error;
    throw new Failure("invalid_input", `Invalid JSON: ${detail(error)}`, "Pass a JSON array of SDK input events.");
  }
  if (!Array.isArray(events) || !events.length || events.length > MAX_INPUT_BATCH) {
    throw new Failure(
      "invalid_input",
      `Input must be a JSON array of 1 to ${MAX_INPUT_BATCH} events`,
      'Example: [{"type":"keyDown","key":4},{"type":"keyUp","key":4}]'
    );
  }
  const target2 = resolveTarget(args);
  const result = await withClient(args, (client2) => client2.input(events), target2);
  return finish(args, result.events, "Sent input", target2);
}
async function cmdClipboard(args) {
  const target2 = resolveTarget(args);
  if (args.action === "get") {
    const text2 = await withClient(args, (client2) => client2.clipboard(), target2);
    if (args.json) emit(args, { clipboard: { text: text2, bytes: Buffer.byteLength(text2) } }, "");
    else writeText(text2);
    return 0;
  }
  const text = await textArgument(args, args.text);
  await withClient(args, (client2) => client2.setClipboard(text), target2);
  const bytes = Buffer.byteLength(text);
  emit(
    args,
    { clipboard: { bytes }, outcome: "set" },
    [receipt(bytes ? "Set" : "Cleared", "clipboard", args), row("Target", target2.url), row("Size", size(bytes))].join("\n"),
    {}
  );
  return 0;
}
function parseDuration(value) {
  const match = typeof value === "string" ? /^(\d+(?:\.\d+)?)(ms|s|m)?$/.exec(value) : null;
  if (!match) return void 0;
  const ms = Number(match[1]) * (match[2] === "ms" ? 1 : match[2] === "m" ? 6e4 : 1e3);
  if (!Number.isFinite(ms) || ms < 1 || ms > MAX_RECORD_MS) return void 0;
  return Math.round(ms);
}
async function cmdAudio(args) {
  const target2 = resolveTarget(args);
  if (target2.certificate || target2.connect) {
    throw new Failure(
      "invalid_option",
      "Audio commands cannot reach a session started with --tls-cert or a non-loopback --bind",
      "Pass --url with a loopback HTTP origin, or an HTTPS origin whose certificate this machine trusts."
    );
  }
  const file = String(args.file);
  if (args.action === "record") {
    const durationMs = parseDuration(args.duration);
    const wav = await withClient(args, (client2) => client2.recordAudio({ durationMs, signal: args.signal }), target2);
    if (file === "-") {
      process.stdout.write(wav);
      return 0;
    }
    try {
      writeFileSync3(file, wav);
    } catch (error) {
      throw new Failure("invalid_input", `Cannot write ${file}: ${detail(error)}`, "Check the path.");
    }
    const path2 = resolve2(file);
    emit(
      args,
      { audio: { path: path2, bytes: wav.length, durationMs, sampleRate: SAMPLE_RATE, channels: 2 }, outcome: "recorded" },
      [receipt("Recorded", path2, args), row("Duration", duration(durationMs / 1e3), args), row("Size", size(wav.length))].join("\n"),
      { identifier: path2 }
    );
    return 0;
  }
  let data;
  try {
    data = file === "-" ? await readStdin() : readFileSync5(file);
  } catch (error) {
    throw new Failure("invalid_input", `Cannot read ${file}: ${detail(error)}`, "Check the path.");
  }
  const format = args.format === "wav" || args.format === "pcm-s16le" ? args.format : file.toLowerCase().endsWith(".wav") ? "wav" : void 0;
  const result = await withClient(args, (client2) => client2.injectAudio(data, { format, signal: args.signal }), target2);
  emit(
    args,
    { audio: { durationMs: result.durationMs, format: format ?? "wav" }, outcome: "injected" },
    [receipt("Injected", duration(result.durationMs / 1e3), args), row("Target", target2.url)].join("\n"),
    {}
  );
  return 0;
}
async function cmdRemoteStatus(args) {
  const target2 = resolveTarget(args);
  const client2 = open(target2);
  let capabilities, metrics;
  try {
    [capabilities, metrics] = await Promise.all([client2.capabilities(), client2.status()]);
  } catch (error) {
    throw clientFailure(error, target2);
  }
  emit(
    args,
    { session: { url: target2.url, state: "ready", capabilities, metrics } },
    args.json ? "" : formatRemoteStatus(target2.url, capabilities, metrics, args)
  );
  return 0;
}

// src/cli/host/doctor.ts
import { spawnSync as spawnSync3 } from "node:child_process";
import { accessSync as accessSync3, constants as constants3, mkdirSync as mkdirSync3, mkdtempSync as mkdtempSync2, readFileSync as readFileSync7, readdirSync as readdirSync5, rmSync as rmSync3, statSync as statSync3, writeFileSync as writeFileSync4 } from "node:fs";
import { homedir as homedir4, release, userInfo } from "node:os";
import { join as join7 } from "node:path";
import { tmpdir } from "node:os";
import { createServer } from "node:net";
import { deflateSync } from "node:zlib";

// src/cli/host/packages.ts
import { existsSync as existsSync4, readFileSync as readFileSync6 } from "node:fs";
import { dirname as dirname4, join as join6, resolve as resolve3 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
var families = /* @__PURE__ */ new Map([
  ["debian", "apt"],
  ["ubuntu", "apt"],
  ["fedora", "dnf"],
  ["arch", "pacman"],
  ["alpine", "apk"]
]);
var columns = { apt: 2, dnf: 3, pacman: 4, apk: 5 };
var unsupported = ["rhel", "rocky", "almalinux", "centos"];
var runtimeDirectory = dirname4(fileURLToPath2(import.meta.url));
var table;
function readOsRelease() {
  try {
    return readFileSync6("/etc/os-release", "utf8");
  } catch {
    return "";
  }
}
function rows() {
  if (table) return table;
  const candidates = [join6(runtimeDirectory, "packages.tsv"), resolve3(runtimeDirectory, "../../packages.tsv"), resolve3(runtimeDirectory, "../../../packages.tsv")];
  const path2 = candidates.find((candidate) => existsSync4(candidate));
  if (path2 === void 0) throw new Error(`packages.tsv not found beside ${runtimeDirectory}`);
  table = readFileSync6(path2, "utf8").split("\n").filter((line) => line !== "" && !line.startsWith("#")).map((line) => line.split("	"));
  return table;
}
function osReleaseWords(osRelease, key) {
  const line = osRelease.split("\n").find((row2) => row2.startsWith(`${key}=`));
  return line === void 0 ? [] : line.slice(key.length + 1).replace(/^["']|["']$/g, "").split(" ").filter(Boolean);
}
function detectFamily(osRelease) {
  for (const id of [...osReleaseWords(osRelease, "ID"), ...osReleaseWords(osRelease, "ID_LIKE")]) {
    if (unsupported.includes(id)) return void 0;
    const family = families.get(id);
    if (family !== void 0) return family;
  }
  return void 0;
}
function packagesFor(family, names) {
  const unknown = names.find((name) => !rows().some((row2) => row2[1] === name));
  if (unknown !== void 0) throw new Error(`unknown package name: ${unknown}`);
  const packages = /* @__PURE__ */ new Set();
  for (const row2 of rows().filter((entry) => names.includes(entry[1]))) {
    for (const cell of row2[columns[family]].split(" ")) {
      if (cell !== "-") packages.add(cell);
    }
  }
  return [...packages];
}
function groupPackages(family, groups, skip = []) {
  const packages = /* @__PURE__ */ new Set();
  for (const row2 of rows().filter((entry) => groups.includes(entry[0]) && !skip.includes(entry[1]))) {
    for (const cell of row2[columns[family]].split(" ")) {
      if (cell !== "-") packages.add(cell);
    }
  }
  return [...packages];
}
function provides(name) {
  return rows().some((row2) => row2[1] === name);
}
function installedCheck(family, name) {
  switch (family) {
    case "apt":
      return ["dpkg-query", "-W", "-f=${Status}", name];
    case "dnf":
      return ["rpm", "-q", name];
    case "pacman":
      return ["pacman", "-Q", name];
    case "apk":
      return ["apk", "info", "-e", name];
  }
}
function audioSetup(family, pulseaudio, plugin, installed) {
  if (pulseaudio && plugin) return "present";
  if (groupPackages(family, ["pipewire"]).some(installed)) return "pipewire";
  return "install";
}
function installCommand2(family, packages, prefix) {
  const list2 = packages.join(" ");
  switch (family) {
    case "apt":
      return `${prefix}apt-get install -y --no-install-recommends ${list2}`;
    case "dnf":
      return `${prefix}dnf -y install --setopt=install_weak_deps=False ${list2}`;
    case "pacman":
      return `${prefix}pacman -Syu --needed --noconfirm ${list2}`;
    case "apk":
      return `${prefix}apk add --no-cache ${list2}`;
  }
}

// src/cli/host/doctor.ts
var TINY_SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>');
function crc32(data) {
  let crc = 4294967295;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
  }
  return (crc ^ 4294967295) >>> 0;
}
function pngChunk(type, data) {
  const name = Buffer.from(type);
  const size2 = Buffer.alloc(4);
  size2.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(Buffer.concat([name, data])));
  return Buffer.concat([size2, name, data, checksum]);
}
function tinyPng() {
  const header2 = Buffer.alloc(13);
  header2.writeUInt32BE(1, 0);
  header2.writeUInt32BE(1, 4);
  header2[8] = 8;
  header2[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header2),
    pngChunk("IDAT", deflateSync(Buffer.from([0, 0, 0, 0, 0]))),
    pngChunk("IEND", Buffer.alloc(0))
  ]);
}
function findLibrary(name) {
  const prefix = `lib${name}.so`;
  const output = run(["ldconfig", "-p"]).stdout ?? "";
  const match = new RegExp(`^\\s*(lib${name}\\.so[^\\s]*)`, "m").exec(output);
  if (match) return match[1];
  for (const directory of ["/lib", "/usr/lib", "/usr/local/lib", "/usr/lib64"]) {
    try {
      const library = readdirSync5(directory, { withFileTypes: true }).find((entry) => entry.name.startsWith(prefix) && (entry.isFile() || entry.isSymbolicLink()));
      if (library) return library.name;
    } catch {
    }
  }
  return null;
}
var ICON_TOOLS = {
  "gdk-pixbuf-thumbnailer": (image) => ["-s", "16", image, `${image}.out.png`],
  "gdk-pixbuf-pixdata": (image) => [image, `${image}.out`]
};
function iconTool() {
  return Object.keys(ICON_TOOLS).find((program) => which(program));
}
function iconProbe(tool, suffix, data) {
  const directory = mkdtempSync2(join7(tmpdir(), "relay-icon-"));
  const image = join7(directory, `probe${suffix}`);
  try {
    writeFileSync4(image, data);
    const command = clearedCommand([tool, ...ICON_TOOLS[tool](image)]);
    const result = spawnSync3(command[0], command.slice(1), { encoding: "utf8", timeout: 2e4 });
    return [result.status === 0, result.stderr?.trim() || (result.status === 0 ? "" : "probe crashed or timed out")];
  } finally {
    rmSync3(directory, { recursive: true, force: true });
  }
}
function checkProgram(name, ok, detail2, fix, level = "fail") {
  return { name, status: ok ? "ok" : level, detail: detail2, fix: ok ? "" : fix };
}
async function withScratchProcesses(directory, probe) {
  const children = [];
  try {
    await probe((command, options) => {
      const child = spawnCleared(command, { ...options, detached: true });
      children.push(child);
      return child;
    });
  } finally {
    for (const child of children) {
      if (child.pid) try {
        process.kill(-child.pid, "SIGTERM");
      } catch {
      }
      if (child.exitCode === null && child.signalCode === null) await new Promise((resolve6) => child.once("exit", resolve6));
    }
    rmSync3(directory, { recursive: true, force: true });
  }
}
async function cmdDoctor(args) {
  const checks = [];
  const check = (name, ok, detail2, fix = "", level = "fail") => {
    checks.push(checkProgram(name, ok, detail2, fix, level));
    return ok;
  };
  const windows = process.platform === "win32";
  const linux = process.platform === "darwin" || windows ? false : check("platform", isLinux(), process.platform, "Run doctor on the Linux host; this machine can use client commands with --url.");
  if (process.platform === "darwin") {
    const versionResult = run(["sw_vers", "-productVersion"]);
    const version = versionResult.status === 0 ? versionResult.stdout.trim() : "";
    const parts = /^(\d+)\.(\d+)(?:\.\d+)?$/.exec(version);
    const supported = Boolean(parts && (Number(parts[1]) > 12 || Number(parts[1]) === 12 && Number(parts[2]) >= 3));
    check("platform", supported, version ? `macOS ${version}` : "macOS version unavailable", "Use macOS 12.3 or later.");
  }
  if (windows) {
    const version = release();
    check("platform", true, "Windows");
    check("windows version", Number(version.split(".")[0]) >= 10, `Windows ${version}`, "Use Windows 10 or later.");
    const installation2 = msys2Libraries();
    check(
      "msys2",
      installation2.state === "trusted",
      installation2.state === "untrusted" ? installation2.reason : MSYS2_ROOT,
      installation2.state === "untrusted" ? msys2Fix(installation2) : "Run `screen-relay install`."
    );
    const session = windowsSessionId();
    check("desktop session", session !== null && session !== 0, session === null ? "session unknown" : `session ${session}`, "Run screen-relay in a terminal on the signed-in user's desktop.");
  }
  if (linux || process.platform === "darwin" || windows) {
    const root = typeof process.getuid === "function" && process.getuid() === 0;
    const sudo = root ? "" : "sudo ";
    let family;
    if (linux) family = detectFamily(readOsRelease());
    const packageHint = (names) => family ? installCommand2(family, packagesFor(family, names), sudo) : `Install ${names.join(" ")} with your system package manager.`;
    let configuredBackend;
    try {
      configuredBackend = loadConfig(typeof args.config === "string" && args.config ? args.config : void 0)[0].backend;
    } catch (error) {
      if (!(error instanceof Failure)) throw error;
      check("config", false, error.message, error.hint);
    }
    const requestedBackend2 = process.env.SCREEN_RELAY_BACKEND ?? configuredBackend;
    let backend;
    let backendResolved = true;
    try {
      backend = resolveBackend(requestedBackend2);
    } catch (error) {
      if (!(error instanceof Failure)) throw error;
      backendResolved = check("backend", false, error.message, error.hint);
      backend = requestedBackend2 === "x11" || requestedBackend2 === "wayland" ? requestedBackend2 : "x11";
    }
    const x11 = backend === "x11";
    check("user", true, windows ? userInfo().username : root ? "root" : `uid ${process.getuid?.() ?? -1}`);
    check("node", Number(process.versions.node.split(".")[0]) >= 22, process.versions.node, "Install Node 22 or newer.");
    if (linux) check("setpriv", Boolean(which("setpriv")), which("setpriv") ?? "not found", packageHint(["setpriv"]));
    let homeWritable = true;
    try {
      accessSync3(homedir4(), constants3.W_OK);
    } catch {
      homeWritable = false;
    }
    check("home", homeWritable, homedir4(), "export HOME=/path/to/a/writable/dir");
    const state = join7(stateDir("default"), "..");
    let writable = true;
    try {
      mkdirSync3(state, { recursive: true });
      accessSync3(state, constants3.W_OK);
    } catch {
      writable = false;
    }
    check("state dir", writable, state, "export XDG_STATE_HOME=/path/to/a/writable/dir");
    const engine = findEngine();
    const blocked = windows && engine && msys2Libraries().state === "untrusted";
    const engineRuns = blocked ? check("engine", false, `${engine} cannot load its MSYS2 libraries until MSYS2 is trusted`, "Fix the msys2 check first.") : check("engine", Boolean(engine && run([engine, "--help"], { env: engineEnvironment(), cwd: engineWorkingDirectory(engine) }).status === 0), engine ?? "relay-engine not found", installCommand(backend));
    if (process.platform === "darwin") {
      if (engineRuns && backendResolved && engine) {
        const result = run([engine, "--backend", "macos", "--check"], { timeout: 2e4 });
        check("permissions", result.status === 0, result.status === 0 ? "Screen Recording and Accessibility granted" : "backend initialization failed", result.stderr?.trim() || result.error?.message || "Run `relay-engine --backend macos --check` for details.");
      } else {
        check("permissions", false, "not checked", "Fix the engine and backend checks first.", "warn");
      }
    } else if (linux) {
      const x264 = findLibrary("x264");
      const rpmFusionCommand = `${sudo}dnf -y install https://download1.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm`;
      const x264Hint = family === "apt" ? installCommand2(family, ["$(apt-cache search --names-only '^libx264-[0-9]+$' | cut -d' ' -f1)"], sudo) : family === "dnf" ? `Enable RPM Fusion Free with ${rpmFusionCommand}, then install with ${packageHint(["x264-dev"])}` : packageHint(["x264-dev"]);
      check("libx264", Boolean(x264), x264 ?? "not found", x264Hint);
      for (const program of BACKEND_PROGRAMS[backend]) {
        check(program, Boolean(which(program)), which(program) ?? "not found", packageHint([program === "swaymsg" ? "sway" : program]));
      }
      if (x11) {
        check("dbus-run-session", Boolean(which("dbus-run-session")), which("dbus-run-session") ?? "not found", packageHint(["dbus-run-session"]), "warn");
        const xfcePackages = ["xfce4-session", "xfwm4", "xfce4-panel", "xfdesktop"];
        check("xfce4-session", Boolean(which("xfce4-session")), which("xfce4-session") ?? "not found (use --desktop none)", `${installCommand(backend)} (or ${packageHint(xfcePackages)})`, "warn");
        let socketUsable = false;
        try {
          const info = statSync3("/tmp/.X11-unix");
          socketUsable = (info.mode & 1023) === 1023 || info.uid === process.getuid?.();
        } catch {
          try {
            accessSync3("/tmp", constants3.W_OK);
            socketUsable = true;
          } catch {
          }
        }
        check("/tmp/.X11-unix", socketUsable, socketUsable ? "usable" : "not writable for Xvfb", `${sudo}mkdir -p /tmp/.X11-unix && ${sudo}chmod 1777 /tmp/.X11-unix`);
      }
      check("pulseaudio", Boolean(which("pulseaudio")), which("pulseaudio") ?? "not found", packageHint(["pulseaudio"]), "warn");
      const plugin = pulsePlugin();
      check("alsa pulse plugin", Boolean(plugin), plugin ?? "not found", packageHint(["alsa-pulse"]), "warn");
      if (which("pulseaudio")) {
        const scratch = mkdtempSync2(join7(tmpdir(), "relay-audio-"));
        await withScratchProcesses(scratch, async (start) => {
          try {
            writeAudioConfig(scratch, "private");
            await startPulse(start, scratch);
            check("audio", true, "private speaker, monitor, and microphone loaded", "", "warn");
          } catch (error) {
            const failure = error instanceof Failure ? error : new Failure("component_failed", String(error));
            check("audio", false, failure.message, "Video still works without audio; read the pulseaudio output above.", "warn");
          }
        });
      }
    }
    const free = await new Promise((resolve6) => {
      const server = createServer();
      server.once("error", () => resolve6(false));
      server.listen(DEFAULT_PORT, "127.0.0.1", () => server.close(() => resolve6(true)));
    });
    check("port", free, `127.0.0.1:${DEFAULT_PORT} ${free ? "free" : "in use"}`, `screen-relay up --port ${DEFAULT_PORT + 1}`, "warn");
    if (linux) {
      if (x11 && which("Xvfb") && which("xauth") && which("xdpyinfo")) {
        const scratch = mkdtempSync2(join7(tmpdir(), "relay-doctor-"));
        const auth = join7(scratch, "auth");
        writeFileSync4(auth, "");
        await withScratchProcesses(scratch, async (start) => {
          try {
            const display = await startXvfb(start, auth);
            const output = xQuery({ ...process.env, DISPLAY: display, XAUTHORITY: auth }, "xdpyinfo");
            const missing2 = ["XTEST", "DAMAGE", "XFIXES", "MIT-SHM"].filter((extension) => !output.includes(extension));
            check("X extensions", !missing2.length, missing2.length ? `missing ${missing2.join(", ")}` : "XTEST DAMAGE XFIXES MIT-SHM", "Use the distribution Xvfb; MIT-SHM also needs SysV shared memory (shared IPC namespace).");
          } catch (error) {
            const failure = error instanceof Failure ? error : new Failure("component_failed", String(error));
            check("X extensions", false, failure.message, failure.hint);
          }
        });
      }
      const capLine = readFileSync7("/proc/self/status", "utf8").split(/\r?\n/).find((line) => line.startsWith("CapAmb:"))?.split(/\s+/)[1] ?? "0";
      check("ambient caps", BigInt(`0x${capLine}`) === 0n, capLine === "0" ? "none" : `${capLine}: apps that inherit them crash on icons`, "Start apps with `screen-relay run -- APP`, which clears them; the desktop and its menus already do.", "warn");
      if (x11) {
        const library = findLibrary("gdk_pixbuf-2.0");
        const tool = iconTool();
        const gdkPixbufHint = family === "apt" ? installCommand(backend) : packageHint(["gdk-pixbuf-bin"]);
        if (!library) check("icon decoding", false, "gdk-pixbuf not installed (desktop not installed)", gdkPixbufHint, "warn");
        else if (!tool) check("icon decoding", false, `gdk-pixbuf tools not installed (${Object.keys(ICON_TOOLS).join(" or ")})`, gdkPixbufHint, "warn");
        else {
          let [ok, message] = iconProbe(tool, ".png", tinyPng());
          let kind = "PNG";
          if (ok) {
            [ok, message] = iconProbe(tool, ".svg", TINY_SVG);
            kind = "SVG";
          }
          const defaultFix = "See the detail; read `screen-relay logs desktop` after a failed start.";
          let aptGlycinMissing = false;
          if (!ok && family === "apt") {
            const glycinPackage = packagesFor(family, ["glycin-loaders"])[0];
            aptGlycinMissing = run(["apt-cache", "show", glycinPackage]).status === 0 && run(["dpkg", "-s", glycinPackage]).status !== 0;
          }
          let bubblewrapNeedsUserNamespaces = false;
          if (!ok && !aptGlycinMissing && which("bwrap")) {
            const command = clearedCommand(["bwrap", "--ro-bind", "/", "/", "--unshare-user", "true"]);
            const sandbox = spawnSync3(command[0], command.slice(1), { encoding: "utf8" });
            if (sandbox.status !== 0) {
              message += `; bubblewrap failed: ${sandbox.stderr?.trim() ?? ""}`;
              bubblewrapNeedsUserNamespaces = true;
            }
          }
          let fix;
          if (aptGlycinMissing) {
            fix = packageHint(["glycin-loaders"]);
          } else if (bubblewrapNeedsUserNamespaces) {
            fix = "Image loaders sandbox with bubblewrap, which needs unprivileged user namespaces: allow them for bwrap (AppArmor profile or kernel.unprivileged_userns_clone=1). screen-relay never disables sandboxing.";
          } else if (!ok && family !== "apt" && kind === "SVG") {
            fix = packageHint(["glycin-loaders"]);
          } else {
            fix = defaultFix;
          }
          check("icon decoding", ok, ok ? "gdk-pixbuf decodes PNG and SVG" : `${kind}: ${message}`, fix, kind === "SVG" ? "warn" : "fail");
        }
      }
    }
  }
  const failed = checks.some((item) => item.status === "fail");
  const summary = {
    ok: !failed,
    passed: checks.filter((item) => item.status === "ok").length,
    warnings: checks.filter((item) => item.status === "warn").length,
    failed: checks.filter((item) => item.status === "fail").length
  };
  emit(args, { checks, summary }, formatDoctor(checks, args));
  return failed ? 1 : 0;
}

// src/cli/host/session_commands.ts
import { spawn as spawn4 } from "node:child_process";
import { chmodSync, closeSync as closeSync3, existsSync as existsSync6, mkdirSync as mkdirSync5, openSync as openSync3, readFileSync as readFileSync8, readSync as readSync2, rmSync as rmSync5, statSync as statSync4, writeFileSync as writeFileSync5 } from "node:fs";
import { homedir as homedir5 } from "node:os";
import { basename, join as join9 } from "node:path";
import { setTimeout as delay3 } from "node:timers/promises";

// src/cli/host/setup.ts
import { spawn as spawn3 } from "node:child_process";
import { cpSync, existsSync as existsSync5, mkdirSync as mkdirSync4, mkdtempSync as mkdtempSync3, renameSync as renameSync2, rmSync as rmSync4 } from "node:fs";
import { dirname as dirname5, join as join8, resolve as resolve4 } from "node:path";
import { setTimeout as delay2 } from "node:timers/promises";

// node_modules/@clack/core/dist/index.mjs
import { stdout, stdin } from "node:process";
import f__default from "node:readline";

// node_modules/fast-string-truncated-width/dist/utils.js
var getCodePointsLength = /* @__PURE__ */ (() => {
  const SURROGATE_PAIR_RE = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
  return (input) => {
    let surrogatePairsNr = 0;
    SURROGATE_PAIR_RE.lastIndex = 0;
    while (SURROGATE_PAIR_RE.test(input)) {
      surrogatePairsNr += 1;
    }
    return input.length - surrogatePairsNr;
  };
})();
var isFullWidth = (x) => {
  return x === 12288 || x >= 65281 && x <= 65376 || x >= 65504 && x <= 65510;
};
var isWideNotCJKTNotEmoji = (x) => {
  return x === 8987 || x === 9001 || x >= 12272 && x <= 12287 || x >= 12289 && x <= 12350 || x >= 12441 && x <= 12543 || x >= 12549 && x <= 12591 || x >= 12593 && x <= 12686 || x >= 12688 && x <= 12771 || x >= 12783 && x <= 12830 || x >= 12832 && x <= 12871 || x >= 12880 && x <= 19903 || x >= 65040 && x <= 65049 || x >= 65072 && x <= 65106 || x >= 65108 && x <= 65126 || x >= 65128 && x <= 65131 || x >= 127488 && x <= 127490 || x >= 127504 && x <= 127547 || x >= 127552 && x <= 127560 || x >= 131072 && x <= 196605 || x >= 196608 && x <= 262141;
};

// node_modules/fast-string-truncated-width/dist/index.js
var ANSI_RE = /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]|\u001b\]8;[^;]*;.*?(?:\u0007|\u001b\u005c)/y;
var CONTROL_RE = /[\x00-\x08\x0A-\x1F\x7F-\x9F]{1,1000}/y;
var CJKT_WIDE_RE = /(?:(?![\uFF61-\uFF9F\uFF00-\uFFEF])[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Tangut}]){1,1000}/yu;
var TAB_RE = /\t{1,1000}/y;
var EMOJI_RE = /[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0061}-\u{E007A}]{2}[\u{E0030}-\u{E0039}\u{E0061}-\u{E007A}]{1,3}\u{E007F}|(?:\p{Emoji}\uFE0F\u20E3?|\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|\p{Emoji_Presentation})(?:\u200D(?:\p{Emoji_Modifier_Base}\p{Emoji_Modifier}?|\p{Emoji_Presentation}|\p{Emoji}\uFE0F\u20E3?))*/yu;
var LATIN_RE = /(?:[\x20-\x7E\xA0-\xFF](?!\uFE0F)){1,1000}/y;
var MODIFIER_RE = /\p{M}+/gu;
var NO_TRUNCATION = { limit: Infinity, ellipsis: "" };
var getStringTruncatedWidth = (input, truncationOptions = {}, widthOptions = {}) => {
  const LIMIT = truncationOptions.limit ?? Infinity;
  const ELLIPSIS = truncationOptions.ellipsis ?? "";
  const ELLIPSIS_WIDTH = truncationOptions?.ellipsisWidth ?? (ELLIPSIS ? getStringTruncatedWidth(ELLIPSIS, NO_TRUNCATION, widthOptions).width : 0);
  const ANSI_WIDTH = 0;
  const CONTROL_WIDTH = widthOptions.controlWidth ?? 0;
  const TAB_WIDTH = widthOptions.tabWidth ?? 8;
  const EMOJI_WIDTH = widthOptions.emojiWidth ?? 2;
  const FULL_WIDTH_WIDTH = 2;
  const REGULAR_WIDTH = widthOptions.regularWidth ?? 1;
  const WIDE_WIDTH = widthOptions.wideWidth ?? FULL_WIDTH_WIDTH;
  const PARSE_BLOCKS = [
    [LATIN_RE, REGULAR_WIDTH],
    [ANSI_RE, ANSI_WIDTH],
    [CONTROL_RE, CONTROL_WIDTH],
    [TAB_RE, TAB_WIDTH],
    [EMOJI_RE, EMOJI_WIDTH],
    [CJKT_WIDE_RE, WIDE_WIDTH]
  ];
  let indexPrev = 0;
  let index = 0;
  let length = input.length;
  let lengthExtra = 0;
  let truncationEnabled = false;
  let truncationIndex = length;
  let truncationLimit = Math.max(0, LIMIT - ELLIPSIS_WIDTH);
  let unmatchedStart = 0;
  let unmatchedEnd = 0;
  let width = 0;
  let widthExtra = 0;
  outer: while (true) {
    if (unmatchedEnd > unmatchedStart || index >= length && index > indexPrev) {
      const unmatched = input.slice(unmatchedStart, unmatchedEnd) || input.slice(indexPrev, index);
      lengthExtra = 0;
      for (const char of unmatched.replaceAll(MODIFIER_RE, "")) {
        const codePoint = char.codePointAt(0) || 0;
        if (isFullWidth(codePoint)) {
          widthExtra = FULL_WIDTH_WIDTH;
        } else if (isWideNotCJKTNotEmoji(codePoint)) {
          widthExtra = WIDE_WIDTH;
        } else {
          widthExtra = REGULAR_WIDTH;
        }
        if (width + widthExtra > truncationLimit) {
          truncationIndex = Math.min(truncationIndex, Math.max(unmatchedStart, indexPrev) + lengthExtra);
        }
        if (width + widthExtra > LIMIT) {
          truncationEnabled = true;
          break outer;
        }
        lengthExtra += char.length;
        width += widthExtra;
      }
      unmatchedStart = unmatchedEnd = 0;
    }
    if (index >= length) {
      break outer;
    }
    for (let i2 = 0, l = PARSE_BLOCKS.length; i2 < l; i2++) {
      const [BLOCK_RE, BLOCK_WIDTH] = PARSE_BLOCKS[i2];
      BLOCK_RE.lastIndex = index;
      if (BLOCK_RE.test(input)) {
        lengthExtra = BLOCK_RE === CJKT_WIDE_RE ? getCodePointsLength(input.slice(index, BLOCK_RE.lastIndex)) : BLOCK_RE === EMOJI_RE ? 1 : BLOCK_RE.lastIndex - index;
        widthExtra = lengthExtra * BLOCK_WIDTH;
        if (width + widthExtra > truncationLimit) {
          truncationIndex = Math.min(truncationIndex, index + Math.floor((truncationLimit - width) / BLOCK_WIDTH));
        }
        if (width + widthExtra > LIMIT) {
          truncationEnabled = true;
          break outer;
        }
        width += widthExtra;
        unmatchedStart = indexPrev;
        unmatchedEnd = index;
        index = indexPrev = BLOCK_RE.lastIndex;
        continue outer;
      }
    }
    index += 1;
  }
  return {
    width: truncationEnabled ? truncationLimit : width,
    index: truncationEnabled ? truncationIndex : length,
    truncated: truncationEnabled,
    ellipsed: truncationEnabled && LIMIT >= ELLIPSIS_WIDTH
  };
};
var dist_default = getStringTruncatedWidth;

// node_modules/fast-string-width/dist/index.js
var NO_TRUNCATION2 = {
  limit: Infinity,
  ellipsis: "",
  ellipsisWidth: 0
};
var fastStringWidth = (input, options = {}) => {
  return dist_default(input, NO_TRUNCATION2, options).width;
};
var dist_default2 = fastStringWidth;

// node_modules/fast-wrap-ansi/lib/main.js
var ESC = "\x1B";
var CSI = "\x9B";
var END_CODE = 39;
var ANSI_ESCAPE_BELL = "\x07";
var ANSI_CSI = "[";
var ANSI_OSC = "]";
var ANSI_SGR_TERMINATOR = "m";
var ANSI_ESCAPE_LINK = `${ANSI_OSC}8;;`;
var GROUP_REGEX = new RegExp(`(?:\\${ANSI_CSI}(?<code>\\d+)m|\\${ANSI_ESCAPE_LINK}(?<uri>.*)${ANSI_ESCAPE_BELL})`, "y");
var getClosingCode = (openingCode) => {
  if (openingCode >= 30 && openingCode <= 37)
    return 39;
  if (openingCode >= 90 && openingCode <= 97)
    return 39;
  if (openingCode >= 40 && openingCode <= 47)
    return 49;
  if (openingCode >= 100 && openingCode <= 107)
    return 49;
  if (openingCode === 1 || openingCode === 2)
    return 22;
  if (openingCode === 3)
    return 23;
  if (openingCode === 4)
    return 24;
  if (openingCode === 7)
    return 27;
  if (openingCode === 8)
    return 28;
  if (openingCode === 9)
    return 29;
  if (openingCode === 0)
    return 0;
  return void 0;
};
var wrapAnsiCode = (code) => `${ESC}${ANSI_CSI}${code}${ANSI_SGR_TERMINATOR}`;
var wrapAnsiHyperlink = (url) => `${ESC}${ANSI_ESCAPE_LINK}${url}${ANSI_ESCAPE_BELL}`;
var wrapWord = (rows2, word, columns2) => {
  const characters2 = word[Symbol.iterator]();
  let isInsideEscape = false;
  let isInsideLinkEscape = false;
  let lastRow = rows2.at(-1);
  let visible = lastRow === void 0 ? 0 : dist_default2(lastRow);
  let currentCharacter = characters2.next();
  let nextCharacter = characters2.next();
  let rawCharacterIndex = 0;
  while (!currentCharacter.done) {
    const character = currentCharacter.value;
    const characterLength = dist_default2(character);
    if (visible + characterLength <= columns2) {
      rows2[rows2.length - 1] += character;
    } else {
      rows2.push(character);
      visible = 0;
    }
    if (character === ESC || character === CSI) {
      isInsideEscape = true;
      isInsideLinkEscape = word.startsWith(ANSI_ESCAPE_LINK, rawCharacterIndex + 1);
    }
    if (isInsideEscape) {
      if (isInsideLinkEscape) {
        if (character === ANSI_ESCAPE_BELL) {
          isInsideEscape = false;
          isInsideLinkEscape = false;
        }
      } else if (character === ANSI_SGR_TERMINATOR) {
        isInsideEscape = false;
      }
    } else {
      visible += characterLength;
      if (visible === columns2 && !nextCharacter.done) {
        rows2.push("");
        visible = 0;
      }
    }
    currentCharacter = nextCharacter;
    nextCharacter = characters2.next();
    rawCharacterIndex += character.length;
  }
  lastRow = rows2.at(-1);
  if (!visible && lastRow !== void 0 && lastRow.length && rows2.length > 1) {
    rows2[rows2.length - 2] += rows2.pop();
  }
};
var stringVisibleTrimSpacesRight = (string) => {
  const words = string.split(" ");
  let last = words.length;
  while (last) {
    if (dist_default2(words[last - 1])) {
      break;
    }
    last--;
  }
  if (last === words.length) {
    return string;
  }
  return words.slice(0, last).join(" ") + words.slice(last).join("");
};
var exec = (string, columns2, options = {}) => {
  if (options.trim !== false && string.trim() === "") {
    return "";
  }
  let returnValue = "";
  let escapeCode;
  let escapeUrl;
  const words = string.split(" ");
  let rows2 = [""];
  let rowLength = 0;
  for (let index = 0; index < words.length; index++) {
    const word = words[index];
    if (options.trim !== false) {
      const row2 = rows2.at(-1) ?? "";
      const trimmed = row2.trimStart();
      if (row2.length !== trimmed.length) {
        rows2[rows2.length - 1] = trimmed;
        rowLength = dist_default2(trimmed);
      }
    }
    if (index !== 0) {
      if (rowLength >= columns2 && (options.wordWrap === false || options.trim === false)) {
        rows2.push("");
        rowLength = 0;
      }
      if (rowLength || options.trim === false) {
        rows2[rows2.length - 1] += " ";
        rowLength++;
      }
    }
    const wordLength = dist_default2(word);
    if (options.hard && wordLength > columns2) {
      const remainingColumns = columns2 - rowLength;
      const breaksStartingThisLine = 1 + Math.floor((wordLength - remainingColumns - 1) / columns2);
      const breaksStartingNextLine = Math.floor((wordLength - 1) / columns2);
      if (breaksStartingNextLine < breaksStartingThisLine) {
        rows2.push("");
      }
      wrapWord(rows2, word, columns2);
      rowLength = dist_default2(rows2.at(-1) ?? "");
      continue;
    }
    if (rowLength + wordLength > columns2 && rowLength && wordLength) {
      if (options.wordWrap === false && rowLength < columns2) {
        wrapWord(rows2, word, columns2);
        rowLength = dist_default2(rows2.at(-1) ?? "");
        continue;
      }
      rows2.push("");
      rowLength = 0;
    }
    if (rowLength + wordLength > columns2 && options.wordWrap === false) {
      wrapWord(rows2, word, columns2);
      rowLength = dist_default2(rows2.at(-1) ?? "");
      continue;
    }
    rows2[rows2.length - 1] += word;
    rowLength += wordLength;
  }
  if (options.trim !== false) {
    rows2 = rows2.map((row2) => stringVisibleTrimSpacesRight(row2));
  }
  const preString = rows2.join("\n");
  let inSurrogate = false;
  for (let i2 = 0; i2 < preString.length; i2++) {
    const character = preString[i2];
    returnValue += character;
    if (!inSurrogate) {
      inSurrogate = character >= "\uD800" && character <= "\uDBFF";
      if (inSurrogate) {
        continue;
      }
    } else {
      inSurrogate = false;
    }
    if (character === ESC || character === CSI) {
      GROUP_REGEX.lastIndex = i2 + 1;
      const groupsResult = GROUP_REGEX.exec(preString);
      const groups = groupsResult?.groups;
      if (groups?.code !== void 0) {
        const code = Number.parseFloat(groups.code);
        escapeCode = code === END_CODE ? void 0 : code;
      } else if (groups?.uri !== void 0) {
        escapeUrl = groups.uri.length === 0 ? void 0 : groups.uri;
      }
    }
    if (preString[i2 + 1] === "\n") {
      if (escapeUrl) {
        returnValue += wrapAnsiHyperlink("");
      }
      const closingCode = escapeCode ? getClosingCode(escapeCode) : void 0;
      if (escapeCode && closingCode) {
        returnValue += wrapAnsiCode(closingCode);
      }
    } else if (character === "\n") {
      if (escapeCode && getClosingCode(escapeCode)) {
        returnValue += wrapAnsiCode(escapeCode);
      }
      if (escapeUrl) {
        returnValue += wrapAnsiHyperlink(escapeUrl);
      }
    }
  }
  return returnValue;
};
var CRLF_OR_LF = /\r?\n/;
function wrapAnsi(string, columns2, options) {
  return String(string).normalize().split(CRLF_OR_LF).map((line) => exec(line, columns2, options)).join("\n");
}

// node_modules/sisteransi/dist/index.js
var ESC2 = "\x1B";
var CSI2 = `${ESC2}[`;
var cursor = {
  to(x, y) {
    if (!y)
      return `${CSI2}${x + 1}G`;
    return `${CSI2}${y + 1};${x + 1}H`;
  },
  move(x, y) {
    let ret = "";
    if (x < 0)
      ret += `${CSI2}${-x}D`;
    else if (x > 0)
      ret += `${CSI2}${x}C`;
    if (y < 0)
      ret += `${CSI2}${-y}A`;
    else if (y > 0)
      ret += `${CSI2}${y}B`;
    return ret;
  },
  up: (count2 = 1) => `${CSI2}${count2}A`,
  down: (count2 = 1) => `${CSI2}${count2}B`,
  forward: (count2 = 1) => `${CSI2}${count2}C`,
  backward: (count2 = 1) => `${CSI2}${count2}D`,
  nextLine: (count2 = 1) => `${CSI2}E`.repeat(count2),
  prevLine: (count2 = 1) => `${CSI2}F`.repeat(count2),
  left: `${CSI2}G`,
  hide: `${CSI2}?25l`,
  show: `${CSI2}?25h`,
  save: `${ESC2}7`,
  restore: `${ESC2}8`
};
var erase = {
  screen: `${CSI2}2J`,
  up: (count2 = 1) => `${CSI2}1J`.repeat(count2),
  down: (count2 = 1) => `${CSI2}J`.repeat(count2),
  line: `${CSI2}2K`,
  lineEnd: `${CSI2}K`,
  lineStart: `${CSI2}1K`,
  lines(count2) {
    let clear2 = "";
    for (let i2 = 0; i2 < count2; i2++)
      clear2 += this.line + (i2 < count2 - 1 ? cursor.up() : "");
    if (count2)
      clear2 += cursor.left;
    return clear2;
  }
};
var clear = {
  screen: `${ESC2}c`
};

// node_modules/@clack/core/dist/index.mjs
function findCursor(o, s, l) {
  if (!l.some((r2) => !r2.disabled))
    return o;
  const t2 = o + s, n3 = Math.max(l.length - 1, 0), e = t2 < 0 ? n3 : t2 > n3 ? 0 : t2;
  return l[e]?.disabled ? findCursor(e, s < 0 ? -1 : 1, l) : e;
}
var a$1 = ["up", "down", "left", "right", "space", "enter", "cancel"];
var t = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var settings = {
  actions: new Set(a$1),
  aliases: /* @__PURE__ */ new Map([
    // vim support
    ["k", "up"],
    ["j", "down"],
    ["h", "left"],
    ["l", "right"],
    ["", "cancel"],
    // opinionated defaults!
    ["escape", "cancel"]
  ]),
  messages: {
    cancel: "Canceled",
    error: "Something went wrong"
  },
  withGuide: true,
  accessible: void 0,
  date: {
    monthNames: [...t],
    messages: {
      required: "Please enter a valid date",
      invalidMonth: "There are only 12 months in a year",
      invalidDay: (n3, e) => `There are only ${n3} days in ${e}`,
      afterMin: (n3) => `Date must be on or after ${n3.toISOString().slice(0, 10)}`,
      beforeMax: (n3) => `Date must be on or before ${n3.toISOString().slice(0, 10)}`
    }
  }
};
function isAccessible(n3) {
  if (n3 !== void 0) return n3;
  if (settings.accessible !== void 0) return settings.accessible;
  const e = process.env.ACCESSIBLE;
  return e !== void 0 && e !== "" && e !== "0" && e !== "false";
}
function isActionKey(n3, e) {
  if (typeof n3 == "string")
    return settings.aliases.get(n3) === e;
  for (const s of n3)
    if (s !== void 0 && isActionKey(s, e))
      return true;
  return false;
}
function diffLines(i2, s) {
  if (i2 === s) return;
  const e = i2.split(`
`), t2 = s.split(`
`), r2 = Math.max(e.length, t2.length), f = [];
  for (let n3 = 0; n3 < r2; n3++)
    e[n3] !== t2[n3] && f.push(n3);
  return {
    lines: f,
    numLinesBefore: e.length,
    numLinesAfter: t2.length,
    numLines: r2
  };
}
var R = globalThis.process.platform.startsWith("win");
var CANCEL_SYMBOL = /* @__PURE__ */ Symbol("clack:cancel");
function isCancel(e) {
  return e === CANCEL_SYMBOL;
}
function setRawMode(e, r2) {
  const o = e;
  o.isTTY && o.setRawMode(r2);
}
var getColumns = (e) => "columns" in e && typeof e.columns == "number" ? e.columns : 80;
var getRows = (e) => "rows" in e && typeof e.rows == "number" ? e.rows : 20;
function wrapTextWithPrefix(e, r2, o, n3 = o, s = o, t2) {
  const l = getColumns(e ?? stdout), i2 = dist_default2(o);
  return wrapAnsi(r2, l - i2, {
    hard: true,
    trim: false
  }).split(`
`).map((c3, a2, g) => {
    const m = t2 ? t2(c3, a2) : c3;
    return a2 === 0 ? `${n3}${m}` : a2 === g.length - 1 ? `${s}${m}` : `${o}${m}`;
  }).join(`
`);
}
function runValidation(e, a2) {
  if ("~standard" in e) {
    const n3 = e["~standard"].validate(a2);
    return n3 instanceof Promise ? n3.then((r2) => r2.issues?.at(0)?.message) : n3.issues?.at(0)?.message;
  }
  return e(a2);
}
var C$1 = class C {
  input;
  output;
  _abortSignal;
  rl;
  opts;
  _render;
  _track = false;
  _prevFrame = "";
  _subscribers = /* @__PURE__ */ new Map();
  _cursor = 0;
  state = "initial";
  error = "";
  value;
  userInput = "";
  /**
   * Whether accessible (static, screen-reader friendly) output is enabled for
   * this prompt, resolved from the `accessible` option, the global setting,
   * and the `ACCESSIBLE` env var.
   */
  get accessible() {
    return isAccessible(this.opts.accessible);
  }
  constructor(t2, e = true) {
    const { input: i2 = stdin, output: s = stdout, render: r2, signal: n3, ...o } = t2;
    this.opts = o, this.onKeypress = this.onKeypress.bind(this), this.close = this.close.bind(this), this.render = this.render.bind(this), this._render = r2.bind(this), this._track = e, this._abortSignal = n3, this.input = i2, this.output = s;
  }
  /**
   * Unsubscribe all listeners
   */
  unsubscribe() {
    this._subscribers.clear();
  }
  /**
   * Set a subscriber with opts
   * @param event - The event name
   */
  setSubscriber(t2, e) {
    const i2 = this._subscribers.get(t2) ?? [];
    i2.push(e), this._subscribers.set(t2, i2);
  }
  /**
   * Subscribe to an event
   * @param event - The event name
   * @param cb - The callback
   */
  on(t2, e) {
    this.setSubscriber(t2, { cb: e });
  }
  /**
   * Subscribe to an event once
   * @param event - The event name
   * @param cb - The callback
   */
  once(t2, e) {
    this.setSubscriber(t2, { cb: e, once: true });
  }
  /**
   * Emit an event with data
   * @param event - The event name
   * @param data - The data to pass to the callback
   */
  emit(t2, ...e) {
    const i2 = this._subscribers.get(t2) ?? [], s = [];
    for (const r2 of i2)
      r2.cb(...e), r2.once && s.push(() => i2.splice(i2.indexOf(r2), 1));
    for (const r2 of s)
      r2();
  }
  prompt() {
    return new Promise((t2) => {
      if (this._abortSignal) {
        if (this._abortSignal.aborted)
          return this.state = "cancel", this.close(), t2(CANCEL_SYMBOL);
        this._abortSignal.addEventListener(
          "abort",
          () => {
            this.state = "cancel", this.close();
          },
          { once: true }
        );
      }
      this.rl = f__default.createInterface({
        input: this.input,
        tabSize: 2,
        prompt: "",
        escapeCodeTimeout: 50,
        terminal: true
      }), this.rl.prompt(), this.opts.initialUserInput !== void 0 && this._setUserInput(this.opts.initialUserInput, true), this.input.on("keypress", this.onKeypress), setRawMode(this.input, true), this.output.on("resize", this.render), this.render(), this.once("submit", () => {
        this.output.write(cursor.show), this.output.off("resize", this.render), setRawMode(this.input, false), t2(this.value);
      }), this.once("cancel", () => {
        this.output.write(cursor.show), this.output.off("resize", this.render), setRawMode(this.input, false), t2(CANCEL_SYMBOL);
      });
    });
  }
  _isActionKey(t2, e) {
    return t2 === "	";
  }
  _shouldSubmit(t2, e) {
    return true;
  }
  _setValue(t2) {
    this.value = t2, this.emit("value", this.value);
  }
  _setUserInput(t2, e) {
    this.userInput = t2 ?? "", this.emit("userInput", this.userInput), e && this._track && this.rl && (this.rl.write(this.userInput), this._cursor = this.rl.cursor);
  }
  _clearUserInput() {
    this.rl?.write(null, { ctrl: true, name: "u" }), this._setUserInput("");
  }
  async onKeypress(t2, e) {
    if (this.state !== "validating") {
      if (this._track && e.name !== "return" && (e.name && this._isActionKey(t2, e) && this.rl?.write(null, { ctrl: true, name: "h" }), this._cursor = this.rl?.cursor ?? 0, this._setUserInput(this.rl?.line)), this.state === "error" && (this.state = "active"), e?.name && (!this._track && settings.aliases.has(e.name) && this.emit("cursor", settings.aliases.get(e.name)), settings.actions.has(e.name) && this.emit("cursor", e.name)), t2 && (t2.toLowerCase() === "y" || t2.toLowerCase() === "n") && this.emit("confirm", t2.toLowerCase() === "y"), this.emit("key", t2, e), e?.name === "return" && this._shouldSubmit(t2, e)) {
        if (this.opts.validate) {
          const i2 = runValidation(this.opts.validate, this.value);
          let s;
          i2 instanceof Promise ? (this.state = "validating", this.render(), s = await i2) : s = i2, s && (this.error = s instanceof Error ? s.message : s, this.state = "error", this.rl?.write(this.userInput));
        }
        this.state !== "error" && (this.state = "submit");
      }
      isActionKey([t2, e?.name, e?.sequence], "cancel") && (this.state = "cancel"), (this.state === "submit" || this.state === "cancel") && this.emit("finalize"), this.render(), (this.state === "submit" || this.state === "cancel") && this.close();
    }
  }
  close() {
    this.input.unpipe(), this.input.removeListener("keypress", this.onKeypress), this.output.write(`
`), setRawMode(this.input, false), this.rl?.close(), this.rl = void 0, this.emit(`${this.state}`, this.value), this.unsubscribe();
  }
  restoreCursor() {
    const t2 = wrapAnsi(this._prevFrame, getColumns(this.output), { hard: true, trim: false }).split(`
`).length - 1;
    this.output.write(cursor.move(-999, t2 * -1));
  }
  render() {
    const t2 = wrapAnsi(this._render(this) ?? "", getColumns(this.output), {
      hard: true,
      trim: false
    });
    if (t2 !== this._prevFrame) {
      if (this.state === "initial")
        this.output.write(cursor.hide);
      else {
        const e = diffLines(this._prevFrame, t2), i2 = getRows(this.output);
        if (this.restoreCursor(), e) {
          const s = Math.max(0, e.numLinesAfter - i2), r2 = Math.max(0, e.numLinesBefore - i2);
          let n3 = e.lines.find((o) => o >= s);
          if (n3 === void 0) {
            this._prevFrame = t2;
            return;
          }
          if (e.lines.length === 1) {
            this.output.write(cursor.move(0, n3 - r2)), this.output.write(erase.lines(1));
            const o = t2.split(`
`);
            this.output.write(o[n3]), this._prevFrame = t2, this.output.write(cursor.move(0, o.length - n3 - 1));
            return;
          } else if (e.lines.length > 1) {
            if (s < r2)
              n3 = s;
            else {
              const h2 = n3 - r2;
              h2 > 0 && this.output.write(cursor.move(0, h2));
            }
            this.output.write(erase.down());
            const m = t2.split(`
`).slice(n3);
            this.output.write(m.join(`
`)), this._prevFrame = t2;
            return;
          }
        }
        this.output.write(erase.down());
      }
      this.output.write(t2), this.state === "initial" && (this.state = "active"), this._prevFrame = t2;
    }
  }
};
var r = class extends C$1 {
  get cursor() {
    return this.value ? 0 : 1;
  }
  get _value() {
    return this.cursor === 0;
  }
  constructor(t2) {
    super(t2, false), this.value = !!t2.initialValue, this.on("userInput", () => {
      this.value = this._value;
    }), this.on("confirm", (i2) => {
      this.output.write(cursor.move(0, -1)), this.value = i2, this.state = "submit", this.close();
    }), this.on("cursor", () => {
      this.value = !this.value;
    });
  }
};
var n$1 = class n extends C$1 {
  options;
  cursor = 0;
  get _selectedValue() {
    return this.options[this.cursor];
  }
  changeValue() {
    const e = this._selectedValue;
    this.value = e === void 0 ? void 0 : e.value;
  }
  constructor(e) {
    super(e, false), this.options = e.options;
    const o = this.options.findIndex(({ value: s }) => s === e.initialValue), t2 = o === -1 ? 0 : o;
    this.cursor = this.options[t2]?.disabled ? findCursor(t2, 1, this.options) : t2, this.changeValue(), this.on("cursor", (s) => {
      switch (s) {
        case "left":
        case "up":
          this.cursor = findCursor(this.cursor, -1, this.options);
          break;
        case "down":
        case "right":
          this.cursor = findCursor(this.cursor, 1, this.options);
          break;
      }
      this.changeValue();
    });
  }
};

// node_modules/@clack/prompts/dist/index.mjs
import { styleText, stripVTControlCharacters } from "node:util";
import process$1 from "node:process";
function isUnicodeSupported() {
  if (process$1.platform !== "win32") {
    return process$1.env.TERM !== "linux";
  }
  return Boolean(process$1.env.CI) || Boolean(process$1.env.WT_SESSION) || Boolean(process$1.env.TERMINUS_SUBLIME) || process$1.env.ConEmuTask === "{cmd::Cmder}" || process$1.env.TERM_PROGRAM === "Terminus-Sublime" || process$1.env.TERM_PROGRAM === "vscode" || process$1.env.TERM === "xterm-256color" || process$1.env.TERM === "alacritty" || process$1.env.TERMINAL_EMULATOR === "JetBrains-JediTerm";
}
var unicode = isUnicodeSupported();
var unicodeOr = (e, o) => unicode ? e : o;
var S_STEP_ACTIVE = unicodeOr("\u25C6", "*");
var S_STEP_CANCEL = unicodeOr("\u25A0", "x");
var S_STEP_ERROR = unicodeOr("\u25B2", "x");
var S_STEP_SUBMIT = unicodeOr("\u25C7", "o");
var S_BAR_START = unicodeOr("\u250C", "T");
var S_BAR = unicodeOr("\u2502", "|");
var S_BAR_END = unicodeOr("\u2514", "\u2014");
var S_BAR_START_RIGHT = unicodeOr("\u2510", "T");
var S_BAR_END_RIGHT = unicodeOr("\u2518", "\u2014");
var S_RADIO_ACTIVE = unicodeOr("\u25CF", ">");
var S_RADIO_INACTIVE = unicodeOr("\u25CB", " ");
var S_CHECKBOX_ACTIVE = unicodeOr("\u25FB", "[\u2022]");
var S_CHECKBOX_SELECTED = unicodeOr("\u25FC", "[+]");
var S_CHECKBOX_INACTIVE = unicodeOr("\u25FB", "[ ]");
var S_PASSWORD_MASK = unicodeOr("\u25AA", "\u2022");
var S_BAR_H = unicodeOr("\u2500", "-");
var S_CORNER_TOP_RIGHT = unicodeOr("\u256E", "+");
var S_CONNECT_LEFT = unicodeOr("\u251C", "+");
var S_CORNER_BOTTOM_RIGHT = unicodeOr("\u256F", "+");
var S_CORNER_BOTTOM_LEFT = unicodeOr("\u2570", "+");
var S_CORNER_TOP_LEFT = unicodeOr("\u256D", "+");
var S_INFO = unicodeOr("\u25CF", "\u2022");
var S_SUCCESS = unicodeOr("\u25C6", "*");
var S_WARN = unicodeOr("\u25B2", "!");
var S_ERROR = unicodeOr("\u25A0", "x");
var symbol = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return styleText("cyan", S_STEP_ACTIVE);
    case "cancel":
      return styleText("red", S_STEP_CANCEL);
    case "error":
      return styleText("yellow", S_STEP_ERROR);
    case "submit":
      return styleText("green", S_STEP_SUBMIT);
    case "validating":
      return styleText("dim", S_STEP_ACTIVE);
  }
};
var symbolBar = (e) => {
  switch (e) {
    case "initial":
    case "active":
      return styleText("cyan", S_BAR);
    case "cancel":
      return styleText("red", S_BAR);
    case "error":
      return styleText("yellow", S_BAR);
    case "submit":
      return styleText("green", S_BAR);
  }
};
function formatInstructionFooter(e, o, r2) {
  const s = r2 ? `${styleText("cyan", S_BAR)}  ` : "", n3 = wrapTextWithPrefix(e, o.join(" \u2022 "), s).split(`
`);
  return r2 && n3.push(styleText("cyan", S_BAR_END)), n3;
}
var E$1 = (l, e, w, p, b, C2 = false) => {
  let r2 = e, O = 0;
  if (C2)
    for (let i2 = p - 1; i2 >= w; i2--) {
      const m = l[i2];
      if (m && (r2 -= m.length), O++, r2 <= b) break;
    }
  else
    for (let i2 = w; i2 < p; i2++) {
      const m = l[i2];
      if (m && (r2 -= m.length), O++, r2 <= b) break;
    }
  return { lineCount: r2, removals: O };
};
var limitOptions = ({
  cursor: l,
  options: e,
  style: w,
  output: p = process.stdout,
  maxItems: b = Number.POSITIVE_INFINITY,
  columnPadding: C2 = 0,
  rowPadding: r2 = 4
}) => {
  const i2 = getColumns(p) - C2, m = getRows(p), M = styleText("dim", "..."), v = Math.max(m - r2, 0), a2 = Math.max(Math.min(b, v), 5);
  let f = 0;
  l >= a2 - 3 && (f = Math.max(
    Math.min(l - a2 + 3, e.length - a2),
    0
  ));
  let d = a2 < e.length && f > 0, c3 = a2 < e.length && f + a2 < e.length;
  const I = Math.min(
    f + a2,
    e.length
  ), s = [];
  let g = 0;
  d && g++, c3 && g++;
  const T = f + (d ? 1 : 0), W = I - (c3 ? 1 : 0);
  for (let t2 = T; t2 < W; t2++) {
    const n3 = e[t2], o = n3 !== void 0 ? w(n3, t2 === l) : "", h2 = wrapAnsi(o, i2, {
      hard: true,
      trim: false
    }).split(`
`);
    s.push(h2), g += h2.length;
  }
  if (g > v) {
    let t2 = 0, n3 = 0, o = g;
    const h2 = l - T;
    let u3 = v;
    const L = () => E$1(s, o, 0, h2, u3), y = () => E$1(
      s,
      o,
      h2 + 1,
      s.length,
      u3,
      true
    );
    d ? ({ lineCount: o, removals: t2 } = L(), o > u3 && (c3 || (u3 -= 1), { lineCount: o, removals: n3 } = y())) : (c3 || (u3 -= 1), { lineCount: o, removals: n3 } = y(), o > u3 && (u3 -= 1, { lineCount: o, removals: t2 } = L())), t2 > 0 && (d = true, s.splice(0, t2)), n3 > 0 && (c3 = true, s.splice(s.length - n3, n3));
  }
  const x = [];
  d && x.push(M);
  for (const t2 of s)
    for (const n3 of t2)
      x.push(n3);
  return c3 && x.push(M), x;
};
var confirm = (e) => {
  const a2 = e.active ?? "Yes", o = e.inactive ?? "No";
  return new r({
    active: a2,
    inactive: o,
    signal: e.signal,
    input: e.input,
    output: e.output,
    initialValue: e.initialValue ?? true,
    render() {
      const i2 = e.withGuide ?? settings.withGuide, u3 = `${symbol(this.state)}  `, l = i2 ? `${styleText("gray", S_BAR)}  ` : "", f = wrapTextWithPrefix(
        e.output,
        e.message,
        l,
        u3
      ), s = `${i2 ? `${styleText("gray", S_BAR)}
` : ""}${f}
`, c3 = this.value ? a2 : o;
      switch (this.state) {
        case "submit": {
          const r2 = i2 ? `${styleText("gray", S_BAR)}  ` : "";
          return `${s}${r2}${styleText("dim", c3)}`;
        }
        case "cancel": {
          const r2 = i2 ? `${styleText("gray", S_BAR)}  ` : "";
          return `${s}${r2}${styleText(["strikethrough", "dim"], c3)}${i2 ? `
${styleText("gray", S_BAR)}` : ""}`;
        }
        default: {
          const r2 = i2 ? `${styleText("cyan", S_BAR)}  ` : "", g = i2 ? styleText("cyan", S_BAR_END) : "";
          return `${s}${r2}${this.value ? `${styleText("green", S_RADIO_ACTIVE)} ${a2}` : `${styleText("dim", S_RADIO_INACTIVE)} ${styleText("dim", a2)}`}${e.vertical ? i2 ? `
${styleText("cyan", S_BAR)}  ` : `
` : ` ${styleText("dim", "/")} `}${this.value ? `${styleText("dim", S_RADIO_INACTIVE)} ${styleText("dim", o)}` : `${styleText("green", S_RADIO_ACTIVE)} ${o}`}
${g}
`;
        }
      }
    }
  }).prompt();
};
var MULTISELECT_INSTRUCTIONS = [
  `${styleText("dim", "\u2191/\u2193")} to navigate`,
  `${styleText("dim", "Space:")} select`,
  `${styleText("dim", "Enter:")} confirm`
];
var u2 = {
  light: unicodeOr("\u2500", "-"),
  heavy: unicodeOr("\u2501", "="),
  block: unicodeOr("\u2588", "#")
};
var SELECT_INSTRUCTIONS = [
  `${styleText("dim", "\u2191/\u2193")} to navigate`,
  `${styleText("dim", "Enter:")} confirm`
];
var c2 = (t2, o) => t2.includes(`
`) ? t2.split(`
`).map((d) => o(d)).join(`
`) : o(t2);
var select = (t2) => {
  const o = (n3, m) => {
    if (n3 === void 0)
      return "";
    const s = n3.label ?? String(n3.value);
    switch (m) {
      case "disabled":
        return `${styleText("gray", S_RADIO_INACTIVE)} ${c2(s, (i2) => styleText("gray", i2))}${n3.hint ? ` ${styleText("dim", `(${n3.hint ?? "disabled"})`)}` : ""}`;
      case "selected":
        return `${c2(s, (i2) => styleText("dim", i2))}`;
      case "active":
        return `${styleText("green", S_RADIO_ACTIVE)} ${s}${n3.hint ? ` ${styleText("dim", `(${n3.hint})`)}` : ""}`;
      case "cancelled":
        return `${c2(s, (i2) => styleText(["strikethrough", "dim"], i2))}`;
      default:
        return `${styleText("dim", S_RADIO_INACTIVE)} ${c2(s, (i2) => styleText("dim", i2))}`;
    }
  }, d = t2.showInstructions ?? true;
  return new n$1({
    options: t2.options,
    signal: t2.signal,
    input: t2.input,
    output: t2.output,
    initialValue: t2.initialValue,
    render() {
      const n3 = t2.withGuide ?? settings.withGuide, m = `${symbol(this.state)}  `, s = `${symbolBar(this.state)}  `, i2 = wrapTextWithPrefix(
        t2.output,
        t2.message,
        s,
        m
      ), u3 = `${n3 ? `${styleText("gray", S_BAR)}
` : ""}${i2}
`;
      switch (this.state) {
        case "submit": {
          const r2 = n3 ? `${styleText("gray", S_BAR)}  ` : "", a2 = wrapTextWithPrefix(
            t2.output,
            o(this.options[this.cursor], "selected"),
            r2
          );
          return `${u3}${a2}`;
        }
        case "cancel": {
          const r2 = n3 ? `${styleText("gray", S_BAR)}  ` : "", a2 = wrapTextWithPrefix(
            t2.output,
            o(this.options[this.cursor], "cancelled"),
            r2
          );
          return `${u3}${a2}${n3 ? `
${styleText("gray", S_BAR)}` : ""}`;
        }
        default: {
          const r2 = n3 ? `${styleText("cyan", S_BAR)}  ` : "", a2 = u3.split(`
`).length, p = d ? formatInstructionFooter(t2.output, SELECT_INSTRUCTIONS, n3) : n3 ? [styleText("cyan", S_BAR_END)] : [], f = p.join(`
`), b = p.length + 1;
          return `${u3}${r2}${limitOptions({
            output: t2.output,
            cursor: this.cursor,
            options: this.options,
            maxItems: t2.maxItems,
            columnPadding: r2.length,
            rowPadding: a2 + b,
            style: (g, x) => o(g, g.disabled ? "disabled" : x ? "active" : "inactive")
          }).join(`
${r2}`)}
${f}
`;
        }
      }
    }
  }).prompt();
};
var i = `${styleText("gray", S_BAR)}  `;

// src/cli/host/setup.ts
var SOURCE = resolve4(LAUNCHER_DIR, "..", "..");
var BREW_PACKAGES = ["pkgconf", "x264", "libwebsockets", "opus"];
var MSYS2_PACKAGES = ["make", "diffutils", "mingw-w64-ucrt-x86_64-gcc", "mingw-w64-ucrt-x86_64-pkgconf", "mingw-w64-ucrt-x86_64-libwebsockets", "mingw-w64-ucrt-x86_64-x264", "mingw-w64-ucrt-x86_64-opus", "mingw-w64-ucrt-x86_64-ffmpeg"];
var WINGET_MSYS2 = ["install", "--id", "MSYS2.MSYS2", "-e", "--silent", "--accept-package-agreements", "--accept-source-agreements"];
var OPTIONAL_APT = ["glycin-loaders", "gdk-pixbuf-bin"];
var PIPEWIRE_AUDIO = "Skipping PulseAudio: PipeWire provides this machine's audio server\n";
function msysEnv() {
  return { ...process.env, MSYSTEM: "UCRT64", CHERE_INVOKING: "1" };
}
function msysCommand(command) {
  return `export PATH=${MSYS2_PATH}; ${command}`;
}
function shellPath(path2) {
  return process.platform === "win32" ? path2.replaceAll("\\", "/") : path2;
}
function buildable(backends) {
  if (!existsSync5(join8(SOURCE, "Makefile"))) return false;
  if (process.platform !== "win32") return run(["make", "-s", "-C", SOURCE, `BACKENDS=${backends.join(" ")}`, "deps"]).status === 0;
  const installation2 = msys2Installation();
  if (installation2.state !== "trusted") return false;
  return run([installation2.shell, "-lc", msysCommand(`make -s -C ${quote(shellPath(SOURCE))} BACKENDS=${quote(backends.join(" "))} deps`)], { env: msysEnv() }).status === 0;
}
function linuxFamily() {
  if (!isLinux()) return void 0;
  return detectFamily(readOsRelease());
}
function installedProbe(family) {
  return (name) => {
    const result = run(installedCheck(family, name));
    return family === "apt" ? (result.stdout ?? "").includes("install ok installed") : result.status === 0;
  };
}
function hostAudio() {
  const family = linuxFamily();
  return family === void 0 ? "unsupported" : audioSetup(family, which("pulseaudio") !== void 0, pulsePlugin() !== null, installedProbe(family));
}
function planSetup(request2) {
  const compiled = compiledBackends();
  const build = request2.backends.some((backend) => !compiled.includes(backend));
  const backends = BACKENDS.filter((backend) => compiled.includes(backend) || request2.backends.includes(backend));
  const programs = request2.backends.flatMap((backend) => sessionNeeds(backend, request2).missing).filter((program) => provides(program === "swaymsg" ? "sway" : program));
  const untrusted = process.platform === "win32" && msys2Libraries().state === "untrusted";
  const packages = programs.length > 0 || untrusted || build && !buildable(backends);
  const xfce = request2.backends.includes("x11") && sessionNeeds("x11", request2).desktop === "xfce";
  const groups = ["core", ...backends, ...xfce ? ["xfce"] : []];
  return { state: packages ? "needs-packages" : build ? "needs-build" : "ready", backends, build, groups, audio: hostAudio() };
}
function audioAction(state, audio, context, permitted) {
  if (audio === "present" || audio === "unsupported" || context === "up" && state === "ready") return "none";
  if (audio === "pipewire") return "skip-pipewire";
  return permitted ? "install" : "ask";
}
async function step(title, done, command, args, required = true, argv) {
  const style = theme(args);
  const started = Date.now();
  const quiet = Boolean(args.json);
  if (!quiet) process.stderr.write(`${style.strong(title)}
${style.muted(`  ${command}`)}
`);
  let output = "";
  const msys = process.platform === "win32" && !argv;
  const [program, ...programArgs] = argv ?? (msys ? [msys2Shell(), "-lc", msysCommand(command)] : ["sh", "-c", command]);
  const code = await new Promise((resolveExit, reject) => {
    const child = spawn3(program, programArgs, { stdio: quiet ? ["ignore", "pipe", "pipe"] : ["inherit", 2, 2], env: msys ? msysEnv() : process.env, signal: args.signal });
    for (const stream of [child.stdout, child.stderr]) stream?.on("data", (chunk) => {
      output = (output + chunk.toString()).slice(-16e3);
    });
    child.once("error", reject);
    child.once("close", resolveExit);
  });
  if (code !== 0) {
    if (required) {
      throw new Failure(
        "missing_dependency",
        `${title} failed`,
        "Fix the cause, then run `screen-relay install` again.",
        quiet ? { command, log: output.trim().split("\n").slice(-40).join("\n") } : {}
      );
    }
    printWarning(`${title} reported errors; continuing`, args);
    return;
  }
  if (!quiet) process.stderr.write(`${style.success ? `${style.success} ` : ""}${done} (${duration((Date.now() - started) / 1e3)})
`);
}
function elevation(prompt) {
  if (process.getuid?.() === 0) return "";
  if (!which("sudo")) throw new Failure("forbidden", "Installing system packages needs root or sudo", "Run this as root.");
  if (prompt) return "sudo ";
  if (run(["sudo", "-n", "true"]).status !== 0) {
    throw new Failure("forbidden", "Installing system packages needs root or passwordless sudo", "Run this as root, or at a terminal where sudo can ask for your password.");
  }
  return "sudo -n ";
}
function packagePrefix(family, args) {
  const elevate = elevation(interactive(args));
  return family === "apt" ? `${elevate}env DEBIAN_FRONTEND=noninteractive ` : elevate;
}
async function updateLists(prefix, args) {
  await step("Updating package lists", "Updated package lists", `${prefix}apt-get update`, args, false);
}
async function audioStep(family, args, prefix) {
  await step("Installing audio packages", "Installed audio packages", installCommand2(family, groupPackages(family, ["audio"]), prefix), args, false);
}
async function installAudio(family, args, prefix) {
  if (family === "apt") await updateLists(prefix, args);
  await audioStep(family, args, prefix);
}
function packageWork(groups, audio, args) {
  if (process.platform === "darwin") {
    if (!which("brew")) {
      throw new Failure("missing_dependency", "Homebrew is not installed", `Install it from https://brew.sh, or install ${BREW_PACKAGES.join(", ")} yourself. Then run screen-relay install again.`);
    }
    return { manager: "brew", packages: BREW_PACKAGES, run: () => step("Installing Homebrew packages", "Installed Homebrew packages", `brew install ${BREW_PACKAGES.join(" ")}`, args) };
  }
  if (process.platform === "win32") {
    const installation2 = msys2Installation();
    return {
      manager: "MSYS2 pacman",
      packages: installation2.state === "trusted" ? MSYS2_PACKAGES : ["MSYS2", ...MSYS2_PACKAGES],
      run: async () => {
        if (installation2.state === "untrusted") throw msys2Failure(installation2);
        if (installation2.state === "missing") {
          if (existsSync5(MSYS2_ROOT)) {
            throw new Failure("missing_dependency", `${MSYS2_ROOT} appeared before setup could install MSYS2`, `Delete ${MSYS2_ROOT} and run screen-relay install again.`);
          }
          const winget = wingetPath();
          if (!winget || run([winget, "--version"]).status !== 0) {
            throw new Failure("missing_dependency", "MSYS2 is not installed, and winget is not available to install it", "Install App Installer, or install MSYS2 from https://www.msys2.org with the access rules in the Windows guide, then run screen-relay install again.");
          }
          const discardRoot = createPrivateMsys2Root();
          if (!discardRoot) {
            throw new Failure("missing_dependency", `Setup could not create a private ${MSYS2_ROOT}`, `Run screen-relay install from an elevated terminal. If ${MSYS2_ROOT} exists, delete it first.`);
          }
          try {
            await step("Installing MSYS2", "Installed MSYS2", `winget ${WINGET_MSYS2.join(" ")}`, args, true, [winget, ...WINGET_MSYS2]);
          } catch (error) {
            if (!discardRoot() && error instanceof Failure) {
              throw new Failure(error.reason, error.message, `Check ${MSYS2_ROOT} before retrying. Back up any files you need, then remove the incomplete installation and run screen-relay install again.`, error.data);
            }
            throw error;
          }
          const installed = msys2Installation();
          if (installed.state !== "trusted") {
            if (discardRoot()) throw new Failure("missing_dependency", "winget reported success but did not install MSYS2", "Install MSYS2 with the manual steps at https://screen-relay.dev/docs/windows#install-msys2-manually, then run screen-relay install again.");
            throw msys2Failure(installed);
          }
        }
        const keyring = "{ [ -d /etc/pacman.d/gnupg ] || { pacman-key --init && pacman-key --populate msys2 && gpgconf --kill all; }; }";
        await step("Installing MSYS2 packages", "Installed MSYS2 packages", `${keyring} && pacman -Sy --noconfirm --needed ${MSYS2_PACKAGES.join(" ")}`, args);
      }
    };
  }
  const osRelease = readOsRelease();
  const family = detectFamily(osRelease);
  if (!family) {
    throw new Failure(
      "unsupported_platform",
      "Automatic setup supports Debian, Ubuntu, Fedora, Arch Linux, and Alpine",
      "Install the build tools and libraries yourself, then run screen-relay install again to build the engine. screen-relay doctor lists what is missing."
    );
  }
  const packages = groupPackages(family, groups, family === "apt" ? OPTIONAL_APT : []);
  const audioPackages = groupPackages(family, ["audio"]);
  const x264 = packagesFor(family, ["x264-dev"])[0];
  const install = async () => {
    const prefix = packagePrefix(family, args);
    const available = (name) => /Candidate: [^ (]/.test(run(["apt-cache", "policy", name], { env: { ...process.env, LC_ALL: "C" } }).stdout ?? "");
    if (family === "apt") {
      await updateLists(prefix, args);
      if (/^ID(_LIKE)?=.*ubuntu/m.test(osRelease) && !available(x264)) {
        const sources = "/etc/apt/sources.list.d/ubuntu.sources";
        if (!existsSync5(sources)) throw new Failure("missing_dependency", `${x264} is not available`, "Enable the Ubuntu universe component, then run `screen-relay install` again.");
        await step(
          "Enabling the Ubuntu universe component",
          "Enabled the Ubuntu universe component",
          `${prefix}sed -i '/^Components:/{/universe/!s/$/ universe/}' ${sources} && ${prefix}apt-get update`,
          args
        );
        if (!available(x264)) throw new Failure("missing_dependency", `Cannot install ${x264} after enabling Ubuntu universe`, "Check the apt sources on this machine.");
      }
      if (groups.includes("xfce")) packages.push(...packagesFor("apt", OPTIONAL_APT).filter((name) => run(["apt-cache", "show", name]).status === 0));
    }
    if (family === "dnf") {
      const query = run(["sh", "-c", `${prefix}dnf -q repoquery --available ${x264}`]);
      if (query.status !== 0) throw new Failure("missing_dependency", "dnf could not query its repositories", "Fix the repository configuration or network, then run `screen-relay install` again.");
      if (!query.stdout.trim()) {
        throw new Failure(
          "missing_dependency",
          "x264 needs RPM Fusion Free on Fedora",
          `Enable it with ${prefix}dnf -y install https://download1.rpmfusion.org/free/fedora/rpmfusion-free-release-$(rpm -E %fedora).noarch.rpm and run screen-relay install again.`
        );
      }
    }
    await step("Installing system packages", "Installed system packages", installCommand2(family, packages, prefix), args);
    if (audio === "install") await audioStep(family, args, prefix);
    else if (audio === "pipewire" && !args.json) process.stderr.write(PIPEWIRE_AUDIO);
  };
  return { manager: { apt: "apt-get", dnf: "dnf", pacman: "pacman", apk: "apk" }[family], packages: audio === "install" ? [...packages, ...audioPackages] : packages, run: install };
}
async function buildEngine(backends, args) {
  if (!existsSync5(join8(SOURCE, "src", "engine"))) {
    throw new Failure("missing_dependency", "The engine source is missing from this install", "Reinstall it with `npm install -g screen-relay`.");
  }
  const target2 = engineDirectory();
  mkdirSync4(dirname5(target2), { recursive: true });
  const scratch = mkdtempSync3(join8(dirname5(target2), "build-"));
  try {
    mkdirSync4(join8(scratch, "src"));
    cpSync(join8(SOURCE, "Makefile"), join8(scratch, "Makefile"));
    cpSync(join8(SOURCE, "src", "engine"), join8(scratch, "src", "engine"), { recursive: true });
    await step(`Building the engine (${backends.join(", ")})`, "Built the engine", `make -C ${quote(shellPath(scratch))} BACKENDS=${quote(backends.join(" "))} relay-engine`, args);
    for (const name of ["src", "build", "Makefile"]) rmSync4(join8(scratch, name), { recursive: true, force: true });
    rmSync4(target2, { recursive: true, force: true });
    renameSync2(scratch, target2);
  } finally {
    rmSync4(scratch, { recursive: true, force: true });
  }
}
async function withSetupLock(args, work) {
  const directory = dirname5(dirname5(engineDirectory()));
  mkdirSync4(directory, { recursive: true });
  const file = join8(directory, "setup.lock");
  let announced = false;
  while (!claimLock(file)) {
    if (!lockOwnerAlive(file)) {
      rmSync4(file, { force: true });
      continue;
    }
    if (!announced && !args.json) process.stderr.write("Waiting for another screen-relay setup to finish\n");
    announced = true;
    await delay2(500, void 0, { signal: args.signal });
  }
  try {
    return await work();
  } finally {
    rmSync4(file, { force: true });
  }
}
async function setUp(request2, args) {
  if (planSetup(request2).state === "ready") return false;
  return withSetupLock(args, async () => {
    const plan2 = planSetup(request2);
    if (plan2.state === "ready") return false;
    await applySetup(request2, plan2, args);
    return true;
  });
}
async function answer(prompt) {
  const value = await prompt;
  if (isCancel(value)) throw new Failure("canceled", "Setup canceled.");
  return value;
}
function canceled(error, args) {
  return Boolean(args.signal?.aborted) || error instanceof Error && error.name === "AbortError" || error instanceof Failure && error.reason === "canceled";
}
async function optionalAudio(plan2, context, args) {
  const action = audioAction(plan2.state, plan2.audio, context, Boolean(args.yes));
  if (action === "skip-pipewire") {
    if (!args.json) process.stderr.write(PIPEWIRE_AUDIO);
    return false;
  }
  if (action === "none") return false;
  if (action === "ask" && (!interactive(args) || !await answer(confirm({ message: "Install PulseAudio for desktop audio?", output: process.stderr, signal: args.signal })))) {
    if (!args.json) process.stderr.write("Skipping PulseAudio: run `screen-relay install --yes` to install it\n");
    return false;
  }
  const family = linuxFamily();
  if (family === void 0) return false;
  try {
    await installAudio(family, args, packagePrefix(family, args));
    return true;
  } catch (error) {
    if (canceled(error, args)) throw error;
    printWarning(`Skipping PulseAudio: ${error instanceof Error ? error.message : String(error)}`, args);
    return false;
  }
}
async function applySetup(request2, plan2, args) {
  const names = request2.backends.join(" and ");
  if (plan2.state === "needs-packages") {
    if (!args.yes && !interactive(args)) {
      const flag = process.platform === "darwin" || process.platform === "win32" ? "" : ` --backend ${request2.backends.length > 1 ? "all" : request2.backends[0]}`;
      throw new Failure("missing_input", `Setting up the ${names} backend installs system packages`, `Run \`screen-relay install${flag} --yes\` to allow it.`);
    }
    const work = packageWork(plan2.groups, plan2.audio, args);
    if (!args.yes) {
      process.stderr.write(`Setting up the ${names} backend installs ${count(work.packages.length, "package")} with ${work.manager}, then builds the engine:
  ${work.packages.join(" ")}
`);
      if (!await answer(confirm({ message: "Install them now?", output: process.stderr, signal: args.signal }))) throw new Failure("canceled", "Setup canceled.");
    }
    await work.run();
  }
  if (plan2.state === "needs-build") await optionalAudio(plan2, "up", args);
  if (plan2.build) await buildEngine(plan2.backends, args);
  if (planSetup(request2).state !== "ready") {
    throw new Failure("missing_dependency", `This machine is still missing what the ${names} backend needs`, "Run `screen-relay doctor` to see what is missing.");
  }
}
async function ensureSetup(args) {
  const extra = [];
  const requested = requestedBackend(args.backend, args.display);
  let backends = requested ? [requested] : [];
  if (!requested) {
    const compiled = compiledBackends();
    if (compiled.length) backends = [compiled.includes("x11") ? "x11" : "wayland"];
    else if (args.display || !interactive(args)) backends = ["x11"];
    else {
      const running = process.env.WAYLAND_DISPLAY || process.env.DISPLAY;
      const attach = running ? await answer(select({
        message: `A desktop is already running here (${running}). What should screen-relay stream?`,
        options: [{ value: false, label: "A new virtual desktop" }, { value: true, label: `The running desktop (${running})` }],
        output: process.stderr,
        signal: args.signal
      })) : false;
      if (attach && running) {
        args.display = running;
        extra.push("--display", running);
        backends = [requestedBackend(void 0, running) ?? "x11"];
      } else {
        backends = await answer(select({
          message: "Which backend should this machine use?",
          options: [
            { value: ["x11"], label: "X11 with the XFCE desktop", hint: "default" },
            { value: ["wayland"], label: "Wayland with sway" },
            { value: ["x11", "wayland"], label: "Both" }
          ],
          output: process.stderr,
          signal: args.signal
        }));
      }
    }
  }
  await setUp({ backends, display: args.display, desktop: args.desktop, keyboardLayout: args.keyboardLayout }, args);
  return extra;
}
async function cmdInstall(args) {
  requireHost();
  const [settings2, , present] = loadConfig(typeof args.config === "string" && args.config ? args.config : void 0);
  const chosen = args.backend ?? settings2.backend;
  if (chosen === "all" && !isLinux()) throw new Failure("invalid_input", "--backend all is only supported on Linux", process.platform === "win32" ? "Use --backend windows on Windows." : "Use --backend macos on macOS.");
  const backends = chosen === "all" ? ["x11", "wayland"] : [requestedBackend(chosen) ?? "x11"];
  const request2 = { backends, desktop: args.desktop ?? (present.has("desktop") ? settings2.desktop : void 0) };
  const changed = await setUp(request2, args);
  const plan2 = planSetup(request2);
  const audio = changed || audioAction(plan2.state, plan2.audio, "install", Boolean(args.yes)) === "none" ? false : await withSetupLock(args, async () => {
    const current = planSetup(request2);
    return current.state === "ready" ? optionalAudio(current, "install", args) : false;
  });
  const label = changed || audio ? "Installed" : "Unchanged";
  const install = { backends: compiledBackends(), engine: findEngine() };
  const start = ["screen-relay up -d", ...chosen === "wayland" ? ["--backend wayland"] : [], ...request2.desktop ? [`--desktop ${quote(request2.desktop)}`] : []].join(" ");
  emit(args, { install, outcome: label.toLowerCase() }, [
    receipt(label, install.backends.join(", "), args),
    row("Engine", install.engine, args),
    nextStep("Start a session", start, args)
  ].join("\n"), {});
  return 0;
}

// src/cli/host/watcher.ts
var WATCHER_SCRIPT = `
import fs from 'node:fs';
import os from 'node:os';
import { execFileSync, spawn } from 'node:child_process';
let readyFd = Number(process.argv[1]);
const restart = process.argv[2] === 'restart';
const command = process.argv.slice(3);
const caps = 'import ctypes,os,sys; ctypes.CDLL(None).prctl(47,4,0,0,0); os.execvp(sys.argv[0],sys.argv)';
const stopping = { value: false };
for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) process.on(signal, () => { stopping.value = true; });
function startTime(pid) {
  if (process.platform === 'darwin') {
    try {
      const output = execFileSync('ps', ['-o', 'lstart=', '-p', String(pid)], { encoding: 'utf8', timeout: 2000, env: { ...process.env, LC_ALL: 'C' } }).trim();
      const started = Date.parse(output);
      return Number.isNaN(started) ? output : String(started);
    } catch { return null; }
  }
  try {
    const stat = fs.readFileSync('/proc/' + pid + '/stat', 'utf8');
    const fields = stat.slice(stat.lastIndexOf(')') + 2).split(/\\s+/);
    return fields[0] === 'Z' ? null : fields[19] ?? null;
  } catch { return null; }
}
function alive(record) { return Boolean(record) && startTime(record.pid) === record.start; }
function present(record) {
  if (!record || typeof record.pid !== 'number') return false;
  try { process.kill(record.pid, 0); return true; } catch (error) { return error.code === 'EPERM'; }
}
function sessionSupervisor() {
  try { return JSON.parse(fs.readFileSync(process.env.SCREEN_RELAY_SESSION + '/session.json', 'utf8')).supervisor; }
  catch { return null; }
}
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }
function sendReady(data) {
  if (!Number.isInteger(readyFd) || readyFd < 0) return;
  fs.writeSync(readyFd, JSON.stringify(data) + '\\n');
  fs.closeSync(readyFd);
  readyFd = -1;
}
function ownGroup() {
  try {
    const group = Number(execFileSync('ps', ['-o', 'pgid=', '-p', String(process.pid)], { encoding: 'utf8', timeout: 2000, env: { ...process.env, LC_ALL: 'C' } }).trim());
    return Number.isInteger(group) && group > 0 ? group : process.pid;
  } catch { return process.pid; }
}
/** Reads ps output from a child in its own group, so the probe is not counted as a group member. */
function psOutput(args) {
  return new Promise((resolve) => {
    const child = spawn('ps', args, { detached: true, stdio: ['ignore', 'pipe', 'ignore'], env: { ...process.env, LC_ALL: 'C' } });
    const timer = setTimeout(() => { try { child.kill('SIGKILL'); } catch {} resolve(null); }, 2000);
    let output = '';
    child.stdout.on('data', (chunk) => { output += chunk; });
    child.once('error', () => { clearTimeout(timer); resolve(null); });
    child.once('close', (code) => { clearTimeout(timer); resolve(code === 0 ? output : null); });
  });
}
async function groupMembers(group) {
  const output = await psOutput(['-ax', '-o', 'pgid=', '-o', 'stat=']);
  if (output === null) return -1;
  let count = 0;
  for (const line of output.split('\\n')) {
    const fields = line.trim().split(/\\s+/);
    if (fields.length < 2 || fields[1].startsWith('Z')) continue;
    if (Number(fields[0]) === group) count++;
  }
  return count;
}
function launch(detached) {
  const childCommand = process.platform === 'linux' ? ['setpriv', '--inh-caps=-all', '--ambient-caps=-all', ...command] : command;
  const child = spawn(childCommand[0], childCommand.slice(1), {
    cwd: os.homedir(), env: process.env, detached: detached,
    stdio: ['ignore', 'inherit', 'inherit']
  });
  return new Promise((resolve, reject) => {
    child.once('spawn', () => resolve(child));
    child.once('error', reject);
  });
}
/** Runs the app as a member of this process's group and stops that group when the session ends. */
async function hold(supervisor) {
  const group = ownGroup();
  let child;
  try {
    child = await launch(false);
  } catch (error) {
    if (readyFd >= 0) {
      sendReady({ error: String(error) });
      return 1;
    }
    console.log('screen-relay: cannot start ' + command[0] + ': ' + String(error));
    return 1;
  }
  const exited = child.exitCode !== null ? child.exitCode : child.signalCode !== null ? 1 : await Promise.race([
    new Promise((resolve) => child.once('exit', (code) => resolve(code ?? 1))),
    sleep(1000).then(() => null),
  ]);
  if (readyFd >= 0) sendReady(exited === null ? { pid: child.pid } : { pid: child.pid, exited });
  else if (exited === null) console.log('screen-relay: started ' + command[0] + ' (pid ' + child.pid + ')');
  let checked = 0;
  let counted = 0;
  let members = 1;
  while (!stopping.value) {
    if (!present(supervisor)) break;
    if (Date.now() - checked >= 5000) {
      if (!alive(supervisor)) break;
      checked = Date.now();
    }
    if (child.exitCode !== null || child.signalCode !== null) {
      if (Date.now() - counted >= 500) {
        members = await groupMembers(group);
        counted = Date.now();
      }
      if (members >= 0 && members <= 1) return 0;
    }
    await sleep(100);
  }
  try { process.kill(-group, 'SIGTERM'); } catch {}
  await sleep(200);
  try { process.kill(-group, 'SIGKILL'); } catch {}
  return 0;
}
async function main() {
  let supervisor = sessionSupervisor();
  let processChild = null;
  let delay = 1000;
  try {
    if (!restart) return await hold(supervisor);
    while (!stopping.value && alive(supervisor)) {
      const started = Date.now();
      processChild = null;
      try {
        processChild = await launch(true);
      } catch (error) {
        if (readyFd >= 0) {
          sendReady({ error: String(error) });
          return 1;
        }
        console.log('screen-relay: cannot restart ' + command[0] + ': ' + String(error));
      }
      if (processChild && processChild.pid) {
        if (readyFd >= 0) sendReady({ pid: processChild.pid });
        else console.log('screen-relay: restarted ' + command[0] + ' (pid ' + processChild.pid + ')');
        while (!stopping.value && alive(supervisor) && processChild.exitCode === null && processChild.signalCode === null) await sleep(100);
        if (!stopping.value && alive(supervisor) && Date.now() - started >= 60000) delay = 1000;
        if (!stopping.value && alive(supervisor)) console.log('screen-relay: ' + command[0] + ' exited with code ' + processChild.exitCode + '; restarting in ' + delay / 1000 + 's');
      }
      if (stopping.value || !alive(supervisor)) break;
      await sleep(delay);
      delay = Math.min(delay * 2, 30000);
      supervisor = sessionSupervisor();
    }
  } finally {
    if (readyFd >= 0) fs.closeSync(readyFd);
    if (restart && processChild && processChild.pid && processChild.exitCode === null && processChild.signalCode === null) {
      const ended = new Promise(resolve => processChild.once('exit', resolve));
      try { process.kill(-processChild.pid, 'SIGTERM'); } catch {}
      await sleep(200);
      try { process.kill(-processChild.pid, 'SIGKILL'); } catch {}
      await ended;
    }
  }
  return 0;
}
main().then(code => { process.exitCode = code; });
`;
async function startWatcher(command, env, logFd, signal, restart) {
  const watcher = spawnCleared([
    process.execPath,
    "--input-type=module",
    "-e",
    WATCHER_SCRIPT,
    "3",
    restart ? "restart" : "once",
    ...command
  ], {
    cwd: LAUNCHER_DIR,
    env,
    detached: true,
    signal,
    stdio: ["ignore", logFd, logFd, "pipe"]
  });
  const stream = watcher.stdio[3];
  let exited = false;
  watcher.once("exit", () => {
    exited = true;
  });
  const result = await new Promise((resolve6) => {
    let data = "";
    const timeout2 = setTimeout(() => resolve6(""), 1e4);
    stream.on("data", (chunk) => {
      data += chunk.toString();
      if (data.includes("\n")) {
        clearTimeout(timeout2);
        resolve6(data.split(/\r?\n/)[0]);
      }
    });
    watcher.once("exit", () => {
      clearTimeout(timeout2);
      resolve6(data.split(/\r?\n/)[0] ?? "");
    });
    watcher.once("error", () => {
      clearTimeout(timeout2);
      resolve6("");
    });
  });
  stream.destroy();
  if (!result) {
    watcher.kill("SIGTERM");
    if (!exited) await new Promise((resolve6) => watcher.once("exit", () => resolve6()));
    throw new Failure("timeout", "App watcher did not report startup", "Read `screen-relay logs apps`.");
  }
  let response;
  try {
    response = JSON.parse(result);
  } catch {
    throw new Failure("spawn_failed", "App watcher exited before starting the app", "Read `screen-relay logs apps`.");
  }
  if (response.error) throw new Failure("spawn_failed", `Cannot start ${command[0]}: ${response.error}`);
  if (typeof response.pid !== "number") throw new Failure("spawn_failed", "App watcher exited before starting the app", "Read `screen-relay logs apps`.");
  watcher.unref();
  return { pid: response.pid, exited: response.exited };
}

// src/cli/host/session_commands.ts
async function reapSession(directory, session, signal) {
  await reap(directory, session, signal);
  const wayland = cleanupWaylandRuntime(session);
  const audio = cleanupAudioDir(session);
  return wayland || audio;
}
function detachedSupervisorSpawn(argv, env, iceServersFile) {
  const args = [];
  for (let index = 0; index < argv.length; index++) {
    const token = argv[index];
    if (token === "--") {
      args.push(...argv.slice(index));
      break;
    }
    if (token === "--ice-server") {
      if (index + 1 < argv.length) index++;
      continue;
    }
    if (token.startsWith("--ice-server=")) continue;
    args.push(token);
  }
  const childEnv = { ...env, SCREEN_RELAY_READY_FD: "3" };
  delete childEnv.SCREEN_RELAY_ICE_SERVERS;
  if (iceServersFile) childEnv.SCREEN_RELAY_ICE_SERVERS_FILE = iceServersFile;
  return { args, env: childEnv };
}
async function cmdUp(args) {
  requireHost();
  const attachedHost = process.platform === "darwin" ? "macOS" : process.platform === "win32" ? "Windows" : void 0;
  if (attachedHost && args.display !== void 0) {
    throw new Failure("invalid_input", `--display is not supported on ${attachedHost}`, `Remove --display; screen-relay attaches to the current display on ${attachedHost}.`);
  }
  const [settings2, , present] = loadConfig(typeof args.config === "string" && args.config ? args.config : void 0);
  const warnings = (args.display || attachedHost) && present.has("display.resolution") ? [{ reason: "display_resolution_ignored", message: attachedHost ? `display.resolution is ignored on ${attachedHost}; the existing display size is used` : "display.resolution is ignored with --display; the existing display size is used" }] : [];
  for (const warning of warnings) printWarning(warning.message, args);
  applyTo(args, settings2, present);
  delete process.env.SCREEN_RELAY_ICE_SERVERS;
  const port = Number(args.port ?? 8080);
  const timeout2 = Number(args.timeout ?? 30);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Failure("invalid_input", "Port must be between 1 and 65535", "Run `screen-relay up --help`.");
  if (args.public && !/^https:\/\/[^/?#@\\\s]+$/.test(String(args.public))) {
    throw new Failure("invalid_input", "--public must be an HTTPS origin like https://desk.example.com", "No path, query or credentials.");
  }
  if (Boolean(args["tls-cert"]) !== Boolean(args["tls-key"])) throw new Failure("invalid_input", "--tls-cert and --tls-key go together", "Run `screen-relay up --help`.");
  const directory = stateDir(args.name);
  mkdirSync5(directory, { recursive: true, mode: 448 });
  chmodSync(directory, 448);
  const readyFd = Number(process.env.SCREEN_RELAY_READY_FD ?? -1);
  delete process.env.SCREEN_RELAY_READY_FD;
  const preparedIceServersFile = process.env.SCREEN_RELAY_ICE_SERVERS_FILE;
  delete process.env.SCREEN_RELAY_ICE_SERVERS_FILE;
  const chosen = readyFd < 0 ? await ensureSetup(args) : [];
  if (args.detach && readyFd < 0) return detach(args, directory, timeout2, warnings, chosen);
  let pipeFd = readyFd;
  const report2 = (data) => {
    if (pipeFd < 0) return false;
    try {
      writeFileSync5(pipeFd, `${JSON.stringify(data)}
`);
    } finally {
      closeSync3(pipeFd);
      pipeFd = -1;
    }
    return true;
  };
  const signal = args.signal;
  let held;
  let session;
  let ready;
  let final = { state: "stopped" };
  try {
    try {
      held = await lock(args.name, directory);
    } catch (error) {
      if (error instanceof Failure) report2({ error: error.payload() });
      throw error;
    }
    await reapSession(directory, readSession(args.name));
    if (preparedIceServersFile) args["ice-servers-file"] = preparedIceServersFile;
    session = new Session({
      ...args,
      port,
      timeout: timeout2,
      resolution: String(args.resolution),
      fps: Number(args.fps),
      bitrateMin: Number(args.bitrateMin),
      bitrateStart: Number(args.bitrateStart),
      bitrateMax: Number(args.bitrateMax),
      keyboardLayout: String(args.keyboardLayout ?? "us")
    }, directory);
    session.save();
    const info = await session.start();
    if (!report2(info)) {
      if (args.json) ready = info;
      else emit(args, { session: info, outcome: "started" }, formatReady(info, args), { identifier: String(info.viewer) });
    }
    await session.supervise(() => Boolean(signal?.aborted));
  } catch (error) {
    if (signal?.aborted) return 130;
    const failure = error instanceof Failure ? error : new Failure("internal", `${error instanceof Error ? error.name : "Error"}: ${String(error)}`, "Run `screen-relay doctor`.", { logs: directory });
    final = { state: "failed", error: failure.payload() };
    report2({ error: failure.payload() });
    throw failure;
  } finally {
    if (session) {
      await session.cleanup();
      session.save({ stopped: Date.now() / 1e3, ...final });
    }
    await held?.close();
  }
  if (ready && !signal?.aborted) emit(args, { session: ready, outcome: "started", ...warnings.length ? { warnings } : {} }, "");
  return signal?.aborted ? 130 : 0;
}
async function detach(args, directory, timeout2, warnings, chosen) {
  const probe = await lock(args.name, directory);
  await probe.close();
  const logPath = join9(directory, "supervisor.log");
  const log = openSync3(logPath, "w", 384);
  const iceServers = Array.isArray(args["ice-server"]) ? args["ice-server"] : [];
  const iceServersFile = join9(directory, "ice-servers");
  if (iceServers.length) writePrivateFile(iceServersFile, `${iceServers.join("\n")}
`);
  else rmSync5(iceServersFile, { force: true });
  const detached = detachedSupervisorSpawn(process.argv.slice(2), process.env, iceServers.length ? iceServersFile : void 0);
  const child = spawn4(process.execPath, [process.argv[1] ?? "", ...detached.args, ...chosen], {
    cwd: process.cwd(),
    env: detached.env,
    detached: true,
    windowsHide: true,
    stdio: ["ignore", log, log, "pipe"]
  });
  const signal = args.signal;
  const stopChild = () => {
    if (process.platform !== "win32") child.kill("SIGTERM");
    else if (child.pid !== void 0) killTree(child.pid);
  };
  signal?.addEventListener("abort", stopChild, { once: true });
  if (signal?.aborted) stopChild();
  closeSync3(log);
  const stream = child.stdio[3];
  let data = "";
  const result = await new Promise((resolve6) => {
    const timer = setTimeout(() => resolve6(data), (timeout2 + 30) * 1e3);
    stream.on("data", (chunk) => {
      data += chunk.toString();
    });
    stream.once("end", () => {
      clearTimeout(timer);
      resolve6(data);
    });
    child.once("exit", () => {
      clearTimeout(timer);
      resolve6(data);
    });
    child.once("error", () => {
      clearTimeout(timer);
      resolve6(data);
    });
  });
  signal?.removeEventListener("abort", stopChild);
  if (signal?.aborted) throw new Failure("canceled", "Session startup canceled.");
  if (!result) {
    if (child.exitCode === null) {
      stopChild();
      throw new Failure("timeout", "Background supervisor did not report readiness in time", `See ${logPath}.`, { component: "supervisor", log: tail(logPath), logs: directory });
    }
    throw new Failure("component_failed", "Background supervisor exited before it was ready", `See ${logPath}.`, { component: "supervisor", log: tail(logPath), logs: directory });
  }
  const payload = JSON.parse(result.trim().split(/\r?\n/).at(-1) ?? "{}");
  if (payload.error) {
    const { reason, message, hint, ...extra } = payload.error;
    throw new Failure(reason, message, hint ?? "", extra);
  }
  emit(args, { session: payload, outcome: "started", ...warnings.length ? { warnings } : {} }, formatReady(payload, args, true), { identifier: String(payload.viewer) });
  child.unref();
  stream.destroy();
  return 0;
}
async function cmdDown(args) {
  requireHost();
  args.signal?.throwIfAborted();
  const directory = stateDir(args.name);
  let session = readSession(args.name);
  const supervisor = session?.supervisor;
  const running = alive(supervisor);
  if (running) {
    if (process.platform === "win32") killTree(supervisor.pid);
    else process.kill(supervisor.pid, "SIGTERM");
    const deadline = Date.now() + 2e4;
    while (alive(supervisor) && Date.now() < deadline) await delay3(100, void 0, { signal: args.signal });
    args.signal?.throwIfAborted();
    if (alive(supervisor) && process.platform !== "win32") {
      process.kill(supervisor.pid, "SIGKILL");
      while (alive(supervisor)) await delay3(50, void 0, { signal: args.signal });
    }
    if (alive(supervisor) && process.platform === "win32") {
      throw new Failure("timeout", `Session "${args.name}" did not stop`, "Run `" + sessionCommand("down", args.name) + "` again from a terminal with the same rights as the one that started the session.");
    }
  }
  if (session) {
    let held;
    try {
      held = await lock(args.name, directory);
    } catch {
    }
    if (held) {
      try {
        session = readSession(args.name);
        if (JSON.stringify(session?.supervisor) === JSON.stringify(supervisor)) {
          const cleared = await reapSession(directory, session, args.signal);
          if (session) {
            const stopping = ["starting", "ready"].includes(session.state);
            if (stopping) Object.assign(session, { state: "stopped", stopped: Date.now() / 1e3 });
            if (cleared || stopping) writeSession(directory, session);
          }
        }
      } finally {
        await held.close();
      }
    }
  }
  try {
    rmSync5(join9(directory, "ice-servers"), { force: true });
  } catch {
  }
  args.signal?.throwIfAborted();
  emit(
    args,
    { session: { name: args.name, state: "stopped" }, outcome: running ? "stopped" : "unchanged" },
    formatStopped(args.name, running, args) + "\n" + nextStep("Start it", sessionCommand("up -d", args.name), args),
    {}
  );
  return 0;
}
async function cmdStatus(args) {
  if (args.url || process.env.SCREEN_RELAY_URL) return cmdRemoteStatus(args);
  const session = readSession(args.name);
  if (!session) throw new Failure("not_running", `No session named "${args.name}"`, "Start one with `screen-relay up -d`.");
  const running = alive(session.supervisor);
  if (["starting", "ready"].includes(session.state) && !running) session.state = "failed";
  delete session.components;
  delete session.runtimeIdentity;
  session.running = running && session.state === "ready";
  if (!args["show-token"]) delete session.token;
  if (args["show-token"] && session.tokenFile && running) session.token = readFileSync8(session.tokenFile, "utf8").trim();
  if (session.running) {
    try {
      let token = null;
      if (session.tokenFile) token = readFileSync8(session.tokenFile, "utf8").trim();
      const timeout2 = Number(args.timeout ?? 10);
      session.capabilities = await createClient({
        url: session.localUrl,
        token: token ?? void 0,
        certificate: session.tlsCert ?? void 0,
        connect: connectHost(session.bind) ?? void 0,
        timeout: timeout2 * 1e3,
        signal: args.signal
      }).capabilities();
    } catch (error) {
      session.health = clientFailure(error, { url: String(session.localUrl), timeout: Number(args.timeout ?? 10), explicit: false }).payload();
    }
  }
  args.signal?.throwIfAborted();
  emit(args, { session }, formatStatus(args.name, session, args));
  printNext(args, session.running ? "Read the engine log" : "Start it", sessionCommand(session.running ? "logs engine" : "up -d", args.name));
  return 0;
}
async function cmdLogs(args) {
  const directory = stateDir(args.name);
  const components = args.component ? [String(args.component)] : COMPONENTS;
  const files = components.map((component) => join9(directory, `${component}.log`)).filter(existsSync6);
  if (!files.length) throw new Failure("not_running", `No logs for "${args.name}"`, "Start a session with `screen-relay up`.");
  if (args.json) {
    if (args.follow) throw new Failure("invalid_input", "--follow cannot be combined with --json", "Run `screen-relay logs --help`.");
    emit(args, { logs: Object.fromEntries(files.map((file) => [basename(file, ".log"), tail(file, 200)])) }, "");
    return 0;
  }
  if (process.platform === "win32") return printWindowsLogs(files, args);
  const child = spawn4("tail", ["-n", "200", ...args.follow ? ["-F"] : [], ...files], { stdio: "inherit", signal: args.signal });
  return await new Promise((resolve6) => {
    child.once("error", () => resolve6(1));
    child.once("exit", (code) => resolve6(code ?? 1));
  });
}
async function printWindowsLogs(files, args) {
  const offsets = /* @__PURE__ */ new Map();
  files.forEach((file, index) => {
    if (files.length > 1) process.stdout.write(`${index ? "\n" : ""}==> ${file} <==
`);
    const text = tail(file, 201).replace(/\r?\n$/, "");
    if (text) process.stdout.write(`${text.split(/\r?\n/).slice(-200).join("\n")}
`);
    offsets.set(file, statSync4(file).size);
  });
  if (!args.follow) return 0;
  for (; ; ) {
    await delay3(200, void 0, { signal: args.signal });
    for (const file of files) {
      const size2 = statSync4(file).size;
      const previous = offsets.get(file) ?? 0;
      const from = size2 < previous ? 0 : previous;
      if (size2 > from) {
        const descriptor = openSync3(file, "r");
        try {
          const buffer = Buffer.alloc(size2 - from);
          readSync2(descriptor, buffer, 0, buffer.length, from);
          process.stdout.write(buffer);
        } finally {
          closeSync3(descriptor);
        }
      }
      offsets.set(file, size2);
    }
  }
}
async function cmdRun(args) {
  requireHost();
  if (args.restart && process.platform === "win32") throw new Failure("invalid_input", "--restart is not supported on Windows", "Remove --restart and run the app again.");
  const rest = args.args === void 0 ? [] : Array.isArray(args.args) ? args.args : [args.args];
  const command = [args.app, ...rest].filter((value) => value !== void 0).map(String);
  if (!command.length) throw new Failure("missing_command", "Name the app to start", "Run `screen-relay run --help`.");
  const found = which(command[0]);
  if (!found) throw new Failure("spawn_failed", `${command[0]} was not found`, "Install it or check the name, then run the command again.");
  const spawned = process.platform === "win32" ? [found, ...command.slice(1)] : command;
  const session = readSession(args.name);
  if (!session || session.state !== "ready" || !alive(session.supervisor)) throw new Failure("not_found", `No running session named "${args.name}"`, "Start one with `screen-relay up -d`.");
  const directory = stateDir(args.name);
  const env = session.ownsDisplay === false ? { ...process.env, ...attaches(session.backend) ? session.environment ?? {} : {}, SCREEN_RELAY_SESSION: directory } : { ...desktopEnv(directory), ...session.environment ?? {} };
  if (attaches(session.backend)) {
    delete env.DISPLAY;
    delete env.WAYLAND_DISPLAY;
    delete env.XAUTHORITY;
  } else {
    env.DISPLAY = session.display;
    const runtimeDir = session.runtimeDir ?? (session.waylandDisplay ? session.environment?.XDG_RUNTIME_DIR : void 0);
    if (runtimeDir) env.XDG_RUNTIME_DIR = runtimeDir;
    if (session.waylandDisplay) env.WAYLAND_DISPLAY = session.waylandDisplay;
    if (session.xauthority) env.XAUTHORITY = session.xauthority;
  }
  const path2 = join9(directory, "apps.log");
  const log = openSync3(path2, "a", 384);
  let pid;
  try {
    args.signal?.throwIfAborted();
    if (args.restart || session.backend === "macos") {
      const started = await startWatcher(command, env, log, args.signal, Boolean(args.restart));
      if (started.exited) throw new Failure("component_failed", `${command[0]} exited with code ${started.exited}`, "Read `screen-relay logs apps`.", { component: "apps", log: tail(path2) });
      pid = started.pid;
    } else {
      const child = spawnCleared(spawned, { cwd: homedir5(), env, stdio: ["ignore", log, log], detached: true, signal: args.signal });
      await new Promise((resolve6, reject) => {
        child.once("spawn", () => resolve6());
        child.once("error", reject);
      });
      pid = child.pid;
      const earlyExit = child.exitCode !== null ? child.exitCode : child.signalCode !== null ? 1 : await Promise.race([
        new Promise((resolve6) => child.once("exit", (code) => resolve6(code ?? 1))),
        delay3(1e3).then(() => null)
      ]);
      if (earlyExit) throw new Failure("component_failed", `${command[0]} exited with code ${earlyExit}`, "Read `screen-relay logs apps`.", { component: "apps", log: tail(path2) });
      child.unref();
    }
  } catch (error) {
    if (error instanceof Failure) throw error;
    throw new Failure("spawn_failed", `Cannot start ${command[0]}: ${error instanceof Error ? error.message : String(error)}`, "Read `screen-relay logs apps`.");
  } finally {
    closeSync3(log);
  }
  emit(
    args,
    { app: { pid, command }, outcome: "started" },
    formatStarted(command[0], pid, session.backend === "macos" ? "macOS" : session.backend === "windows" ? "Windows" : session.display, path2, args) + "\n" + nextStep("Read app output", sessionCommand("logs apps", args.name), args),
    { identifier: String(pid) }
  );
  return 0;
}

// src/cli/skills.ts
import { readdirSync as readdirSync6, readFileSync as readFileSync9, statSync as statSync5 } from "node:fs";
import { dirname as dirname6, join as join10, resolve as resolve5 } from "node:path";
import { fileURLToPath as fileURLToPath3 } from "node:url";
import { parse } from "yaml";
var runtimeDirectory2 = dirname6(fileURLToPath3(import.meta.url));
var skillsDirectory = [join10(runtimeDirectory2, "skills"), resolve5(runtimeDirectory2, "../../skills")].find((path2) => {
  try {
    return statSync5(path2).isDirectory();
  } catch {
    return false;
  }
}) ?? join10(runtimeDirectory2, "skills");
function discover() {
  let entries;
  try {
    entries = readdirSync6(skillsDirectory);
  } catch {
    return [];
  }
  return entries.flatMap((entry) => {
    const location = join10(skillsDirectory, entry);
    const file = join10(location, "SKILL.md");
    try {
      if (!statSync5(location).isDirectory()) return [];
      const content = readFileSync9(file, "utf8");
      const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)?.[1];
      if (!frontmatter) return [];
      const metadata = parse(frontmatter);
      if (typeof metadata.name !== "string") return [];
      return [{ name: metadata.name, description: typeof metadata.description === "string" ? metadata.description : "", hidden: metadata.hidden === true, directory: location }];
    } catch {
      return [];
    }
  }).sort((left, right) => left.name.localeCompare(right.name));
}
function list() {
  return discover().filter((skill) => !skill.hidden).map(({ name, description }) => ({ name, description }));
}
function missing(name) {
  return new Failure("not_found", `Skill not found: ${name}`, "List the skills with `screen-relay skills list`.");
}
function get(name, options = {}) {
  const skill = discover().find((candidate) => candidate.name === name);
  if (!skill) throw missing(name);
  let content = readFileSync9(join10(skill.directory, "SKILL.md"), "utf8");
  if (options.full) {
    for (const subdirectory of ["references", "templates"]) {
      const directory = join10(skill.directory, subdirectory);
      let entries;
      try {
        entries = readdirSync6(directory).sort();
      } catch {
        continue;
      }
      for (const entry of entries) {
        const path2 = join10(directory, entry);
        if (!statSync5(path2).isFile()) continue;
        content += `

## ${subdirectory}/${entry}

${readFileSync9(path2, "utf8").trimEnd()}
`;
      }
    }
  }
  return { name: skill.name, content };
}
function path(name) {
  if (!name) return skillsDirectory;
  const skill = discover().find((candidate) => candidate.name === name);
  if (!skill) throw missing(name);
  return skill.directory;
}
function unknownAction(action) {
  if (!list().some((skill) => skill.name === action)) return new Failure("invalid_input", `Unknown command '${action}' for screen-relay skills.`, "Run `screen-relay help skills`.");
  return new Failure("invalid_input", `Unknown command '${action}' for screen-relay skills. Did you mean \`screen-relay skills get ${action}\`?`, "", {}, { next: nextFor(`screen-relay skills get ${action}`), label: `Show the ${action} skill` });
}
async function cmdSkills(args) {
  const action = String(args.action ?? "list");
  if (action === "list") {
    const skills = list();
    emit(args, { skills }, skills.map(({ name, description }) => `${name.padEnd(18)}${description}`).join("\n") || "No skills found.");
    return 0;
  }
  if (action === "get") {
    const skill = get(String(args.skill), { full: Boolean(args.full) });
    emit(args, { skill }, skill.content.trimEnd());
    return 0;
  }
  const directory = path(args.skill === void 0 ? void 0 : String(args.skill));
  emit(args, { path: directory }, directory);
  return 0;
}

// src/cli/commands.ts
var globalOptions = [
  { name: "help", short: "h", type: "boolean", summary: "Show help" },
  { name: "version", short: "v", type: "boolean", summary: "Print the version" },
  { name: "json", type: "boolean", summary: "Print JSON" },
  { name: "no-color", type: "boolean", summary: "Disable color", default: false },
  { name: "name", type: "string", valueHint: "<NAME>", summary: "Select the session", default: "default", validate: (value) => /^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,63}$/.test(String(value)) }
];
var timeout = { name: "timeout", type: "number", valueHint: "<DURATION>", summary: "Wait this many seconds", default: 10, validate: (value) => Number(value) > 0 };
var yes = { name: "yes", short: "y", type: "boolean", summary: "Install system packages without asking" };
var configOption = { name: "config", type: "string", valueHint: "<FILE>", summary: "Load the YAML config", environment: "SCREEN_RELAY_CONFIG" };
var client = [
  { name: "url", type: "string", valueHint: "<URL>", summary: "Use this engine origin", environment: "SCREEN_RELAY_URL" },
  { name: "token-file", type: "string", valueHint: "<FILE>", summary: "Read the token from this file", environment: "SCREEN_RELAY_TOKEN_FILE" },
  timeout
];
var coordinates = ["x", "y"].map((name) => ({ name, summary: "Fraction of the screen from 0 to 1", type: "number", valueHint: `<${name}>`, required: true, validate: (value) => Number(value) >= 0 && Number(value) <= 1 }));
var inputResult = { input: { events: "number" }, outcome: "sent" };
var stdin2 = { name: "stdin", type: "boolean", summary: "Read the argument from stdin" };
var textSource = (key) => (args) => Boolean(args.stdin) === (args[key] !== void 0) ? "Give the argument or --stdin, not both or neither" : void 0;
var example = (description, command) => [{ description, command }];
var coordinateNotes = ["Coordinates are fractions of the screen from 0 to 1."];
var commands = {
  up: {
    summary: "Start or attach to a display and start the engine",
    group: "Session",
    runsOn: "vm",
    arguments: [],
    options: [
      { name: "detach", short: "d", type: "boolean", summary: "Run in the background", default: false },
      configOption,
      { name: "port", type: "number", valueHint: "<PORT>", summary: "Listen on this port", environment: "SCREEN_RELAY_PORT", default: 8080, deferredDefault: true, validate: (value) => Number.isInteger(value) && Number(value) >= 1 && Number(value) <= 65535 },
      { name: "desktop", type: "string", valueHint: "<COMMAND>", summary: "Start xfce, none, or a desktop command; defaults to xfce on x11, foot on wayland, or none when attaching. On macOS and Windows, the desktop is always none", environment: "SCREEN_RELAY_DESKTOP" },
      { name: "display", type: "string", valueHint: "<DISPLAY>", summary: "Attach to an existing X display (:0) or Wayland socket (wayland-1) on Linux" },
      { name: "backend", type: "string", valueHint: "<BACKEND>", summary: "On Linux, defaults to x11 when the engine has it, else wayland; a --display without a colon selects wayland. On macOS, defaults to macos; on Windows, defaults to windows", environment: "SCREEN_RELAY_BACKEND", acceptedValues: BACKENDS },
      { name: "output", type: "string", valueHint: "<NAME>", summary: "Capture a Wayland output by name, a macOS display by CGDirectDisplayID, or a Windows display by device name" },
      { name: "encoder", type: "string", valueHint: "<ENCODER>", summary: "Encode with auto, x264, or a hardware encoder name", environment: "SCREEN_RELAY_ENCODER", default: "auto", deferredDefault: true, validate: (value) => encoderName(String(value)) },
      { name: "codec", type: "string", valueHint: "<CODEC>", repeat: "collect", summary: "Serve this codec on its own video lane: h264, hevc, or av1; repeat to serve several at once", environment: "SCREEN_RELAY_CODEC", acceptedValues: ["h264", "hevc", "av1"] },
      { name: "public", type: "string", valueHint: "<URL>", summary: "Advertise this HTTPS origin without changing the listen address", environment: "SCREEN_RELAY_PUBLIC", validate: (value) => /^https:\/\/[^/?#@\\\s]+$/.test(String(value)) },
      { name: "allow-origin", type: "string", valueHint: "<ORIGINS>", summary: "Also accept browser requests from these comma-separated exact origins: HTTPS for any host, or HTTP for localhost and 127.0.0.1", environment: "SCREEN_RELAY_ALLOW_ORIGIN", validate: allowedOrigins },
      { name: "ice-server", type: "string", valueHint: "<URL>", repeat: "collect", sensitive: true, summary: "Add a credential-free STUN or TURN server URL for WebRTC viewers; repeat up to 8 times (set credential-bearing TURN URLs in config.yaml or SCREEN_RELAY_ICE_SERVERS)", environment: "SCREEN_RELAY_ICE_SERVERS", validate: (value, fromEnvironment) => {
        const spec = String(value);
        if (!iceServerSpec(spec)) return false;
        if (!fromEnvironment && iceServerHasCredentials(spec)) {
          return new Failure("invalid_input", "ICE server credentials cannot be passed in --ice-server", "Set credential-bearing TURN URLs in server.ice_servers in config.yaml or SCREEN_RELAY_ICE_SERVERS instead.");
        }
        return true;
      } },
      { name: "audio-output", type: "string", valueHint: "<MODE>", summary: "Stream desktop audio (auto) or turn it off", acceptedValues: ["auto", "off"], environment: "SCREEN_RELAY_AUDIO_OUTPUT", default: "auto", deferredDefault: true },
      { name: "mic", type: "string", valueHint: "<MODE>", summary: "Feed the session microphone when a desktop app records (on-demand), or turn it off", acceptedValues: ["on-demand", "off"], environment: "SCREEN_RELAY_AUDIO_MIC", default: "on-demand", deferredDefault: true },
      { name: "audio-background", type: "string", valueHint: "<POLICY>", summary: "Keep audio playing in a hidden viewer tab (continue) or pause the viewer", acceptedValues: ["continue", "pause"], environment: "SCREEN_RELAY_AUDIO_BACKGROUND", default: "continue", deferredDefault: true },
      { name: "echo-cancellation", type: "boolean", summary: "Ask viewer browsers for echo cancellation; --no-echo-cancellation turns it off" },
      { name: "noise-suppression", type: "boolean", summary: "Ask viewer browsers for noise suppression; --no-noise-suppression turns it off" },
      { name: "auto-gain-control", type: "boolean", summary: "Ask viewer browsers for auto gain control; --no-auto-gain-control turns it off" },
      { name: "tls-cert", type: "string", valueHint: "<FILE>", summary: "Serve TLS with this certificate", environment: "SCREEN_RELAY_TLS_CERT" },
      { name: "tls-key", type: "string", valueHint: "<FILE>", summary: "Read the TLS private key", environment: "SCREEN_RELAY_TLS_KEY" },
      { name: "bind", type: "string", valueHint: "<ADDRESS>", summary: "Listen on this address", environment: "SCREEN_RELAY_BIND", default: "127.0.0.1", deferredDefault: true },
      { ...timeout, default: 30 },
      yes
    ],
    examples: [
      { description: "Start a session in the background", command: "screen-relay up -d" },
      { description: "Start a Wayland session on Linux", command: "screen-relay up -d --backend wayland" },
      { description: "Attach to the running Wayland compositor", command: 'screen-relay up -d --display "$WAYLAND_DISPLAY"' },
      { description: "Attach to the current display on macOS", command: "screen-relay up -d --backend macos" },
      { description: "Encode with x264 instead of choosing automatically", command: "screen-relay up -d --encoder x264" }
    ],
    notes: ["Without --detach, Ctrl+C stops the session.", "On Linux, --display uses the existing display size and defaults to no desktop. On macOS and Windows, screen-relay always attaches to the existing display.", "Flags override config values. SCREEN_RELAY_CONFIG selects the config file.", "Config-only settings and their variables: display.resolution (SCREEN_RELAY_RESOLUTION), stream.fps (SCREEN_RELAY_FPS), stream.bitrate.* (SCREEN_RELAY_BITRATE_MIN, SCREEN_RELAY_BITRATE_START, SCREEN_RELAY_BITRATE_MAX), keyboard.layout (SCREEN_RELAY_KEYBOARD_LAYOUT).", "The --no- forms turn off a microphone processing default. SCREEN_RELAY_AUDIO_ECHO_CANCELLATION, SCREEN_RELAY_AUDIO_NOISE_SUPPRESSION and SCREEN_RELAY_AUDIO_AUTO_GAIN_CONTROL take true or false.", "On a machine that is not set up yet, up installs the system packages and builds the engine first. At a terminal it asks before installing; anywhere else it needs --yes."],
    resultSchema: { session: "object", outcome: "started" },
    validate: (args) => {
      if (args.display === "") return new Failure("invalid_input", "--display is empty", "Set WAYLAND_DISPLAY or DISPLAY, or drop --display to start a new desktop.");
      const servers = Array.isArray(args["ice-server"]) ? args["ice-server"] : [];
      if (servers.length > 8) return new Failure("invalid_input", `At most 8 ICE server entries; got ${servers.length}`, "Pass up to 8 STUN or TURN server URLs.");
      if (servers.length && Buffer.byteLength(`${servers.join("\n")}
`, "utf8") > 16384) {
        return new Failure("invalid_input", "ICE server entries exceed the 16 KiB limit", "Shorten the STUN or TURN server list to fit within 16 KiB.");
      }
      return void 0;
    },
    run: cmdUp
  },
  down: { summary: "Stop a session", group: "Session", runsOn: "vm", arguments: [], options: [], examples: example("Stop the default session", "screen-relay down"), notes: ["Safe to repeat."], resultSchema: { session: "object", outcome: ["stopped", "unchanged"] }, run: cmdDown },
  status: { summary: "Show the session or remote engine state", group: "Session", runsOn: "client", arguments: [], options: [...client, { name: "show-token", type: "boolean", summary: "Include the session token" }], examples: example("Inspect the default session", "screen-relay status"), notes: [], resultSchema: { session: "object" }, run: cmdStatus },
  logs: { summary: "Print component logs", group: "Session", runsOn: "vm", arguments: [{ name: "component", type: "string", valueHint: "component", summary: "Select a component log", acceptedValues: COMPONENTS }], options: [{ name: "follow", short: "f", type: "boolean", summary: "Keep printing new lines" }], examples: example("Follow engine logs", "screen-relay logs engine --follow"), notes: ["Prints the last 200 lines. --follow cannot be combined with --json.", "Keys inside logs are the names of the available component logs."], resultSchema: { logs: { "[component]": "string" } }, validate: (args) => args.follow && args.json ? "--follow cannot be combined with --json" : void 0, run: cmdLogs },
  run: {
    summary: "Start an app on the session desktop",
    group: "Session",
    runsOn: "vm",
    separator: "--",
    arguments: [
      { name: "app", type: "string", valueHint: "<app>", summary: "App to start", required: true, missingReason: "missing_command" },
      { name: "args", type: "string", valueHint: "[args]", brackets: false, repeat: "collect", summary: "Arguments passed to the app" }
    ],
    options: [{ name: "restart", type: "boolean", summary: "Restart the app after it exits" }],
    examples: example("Start an editor", "screen-relay run -- mousepad notes.txt"),
    notes: ["Returns the app pid. Read app output with screen-relay logs apps.", "Use -- before the app to pass its flags unchanged."],
    resultSchema: { app: { pid: "number", command: "string[]" }, outcome: "started" },
    run: cmdRun
  },
  install: {
    summary: "Install system packages and build the engine",
    group: "Machine",
    runsOn: "vm",
    arguments: [],
    options: [
      { name: "backend", type: "string", valueHint: "<BACKEND>", summary: "Set up x11, wayland, or all on Linux; defaults to x11. On macOS, the backend is always macos; on Windows, it is always windows", environment: "SCREEN_RELAY_BACKEND", acceptedValues: [...BACKENDS, "all"] },
      { name: "desktop", type: "string", valueHint: "<COMMAND>", summary: "Install the XFCE packages only for xfce, the x11 default; none or another command skips them", environment: "SCREEN_RELAY_DESKTOP" },
      configOption,
      yes
    ],
    examples: [
      { description: "Set up this machine without prompts", command: "screen-relay install --yes" },
      { description: "Set up the Wayland backend on Linux", command: "screen-relay install --backend wayland --yes" }
    ],
    notes: ["Installs packages with the system package manager, using sudo unless you are root, then builds the engine under ~/.local/share/screen-relay.", "On Windows, creates C:\\msys64 with its access rules and installs MSYS2 with winget when the folder is absent. It uses an existing folder only when the owner and write rules pass its check and never changes the access rules of an existing installation; if the check fails, delete C:\\msys64 without running any program from it and run install again.", "Safe to repeat. Adding a backend keeps the ones the engine already has.", "At a terminal it asks before installing packages; anywhere else it needs --yes."],
    resultSchema: { install: { backends: "array", engine: "string" }, outcome: ["installed", "unchanged"] },
    run: cmdInstall
  },
  doctor: { summary: "Check this machine and show fixes", group: "Machine", runsOn: "vm", arguments: [], options: [configOption], examples: example("Check host dependencies", "screen-relay doctor"), notes: ["On Linux, checks the x11 backend unless SCREEN_RELAY_BACKEND or the config backend key says otherwise; run SCREEN_RELAY_BACKEND=wayland screen-relay doctor for Wayland. On macOS, checks the macos backend. On Windows, checks the windows backend, MSYS2 and the desktop session."], resultSchema: { checks: "array", summary: "object" }, run: cmdDoctor },
  screenshot: { summary: "Save a PNG of the screen", group: "Control", runsOn: "client", arguments: [{ name: "file", type: "string", valueHint: "file", summary: "Destination path, or - for PNG stdout", default: "screen.png" }], options: client, examples: example("Save the current screen", "screen-relay screenshot screen.png"), notes: ["Use - to write PNG bytes to stdout. This cannot be combined with --json."], resultSchema: { screenshot: { path: "string", width: "number", height: "number", bytes: "number" }, outcome: "saved" }, validate: (args) => args.file === "-" && args.json ? "PNG stdout cannot be combined with --json" : void 0, run: cmdScreenshot },
  click: { summary: "Click at screen coordinates", group: "Control", runsOn: "client", arguments: coordinates, options: [...client, { name: "button", type: "string", valueHint: "<BUTTON>", summary: "Select the mouse button", default: "left", acceptedValues: ["left", "middle", "right"] }], examples: example("Click the center", "screen-relay click 0.5 0.5"), notes: coordinateNotes, resultSchema: inputResult, run: cmdClick },
  move: { summary: "Move the pointer to screen coordinates", group: "Control", runsOn: "client", arguments: coordinates, options: client, examples: example("Move to the center", "screen-relay move 0.5 0.5"), notes: coordinateNotes, resultSchema: inputResult, run: cmdMove },
  scroll: { summary: "Scroll at screen coordinates", group: "Control", runsOn: "client", arguments: coordinates, options: [...client, ...["dx", "dy"].map((name) => ({ name, type: "number", valueHint: "<NUMBER>", summary: `${name === "dx" ? "Horizontal" : "Vertical"} wheel notches`, default: 0, validate: (value) => Number.isInteger(value) }))], examples: example("Scroll down at the center", "screen-relay scroll 0.5 0.5 --dy 3"), notes: [...coordinateNotes, "Positive dy scrolls down; positive dx scrolls right."], resultSchema: inputResult, validate: (args) => !args.dx && !args.dy ? "Give a nonzero --dx or --dy" : void 0, run: cmdScroll },
  key: { summary: "Press key combinations", group: "Control", runsOn: "client", arguments: [{ name: "combos", type: "string", valueHint: "<combo>", summary: "Key combinations to press in order", required: true, repeat: "collect" }], options: client, examples: example("Focus the address bar", "screen-relay key ctrl+l"), notes: ["Keys are physical. cmd and meta are aliases of super."], resultSchema: inputResult, run: cmdKey },
  type: { summary: "Type text using the remote keyboard layout", group: "Control", runsOn: "client", arguments: [{ name: "text", type: "string", valueHint: "<text>", brackets: false, summary: "Text to type" }], options: [...client, stdin2], examples: example("Type a greeting", 'screen-relay type "Hello"'), notes: [], resultSchema: inputResult, validate: textSource("text"), run: cmdType },
  input: { summary: "Send a JSON array of input events", group: "Control", runsOn: "client", arguments: [{ name: "events", type: "string", valueHint: "<json>", brackets: false, summary: "SDK input events" }], options: [...client, stdin2], examples: example("Send raw key events", `screen-relay input '[{"type":"keyDown","key":4},{"type":"keyUp","key":4}]'`), notes: ["Accepts 1 to 256 events."], resultSchema: inputResult, validate: textSource("events"), run: cmdInput },
  clipboard: {
    summary: "Read or set the remote clipboard text",
    group: "Control",
    runsOn: "client",
    usageTail: "<command> [text]",
    arguments: [
      { name: "action", type: "string", valueHint: "<command>", summary: "Get or set", required: true, acceptedValues: ["get", "set"] },
      { name: "text", type: "string", valueHint: "<text>", brackets: false, summary: "Text to put on the clipboard" }
    ],
    options: [...client, stdin2],
    subcommands: [
      { name: "get", summary: "Print the clipboard text", examples: example("Read what the desktop copied", "screen-relay clipboard get"), resultSchema: { clipboard: { text: "string", bytes: "number" } } },
      { name: "set", summary: "Replace the clipboard text", examples: example("Put a URL on the clipboard", 'screen-relay clipboard set "https://example.com"'), resultSchema: { clipboard: { bytes: "number" }, outcome: "set" } }
    ],
    examples: [
      { description: "Read what the desktop copied", command: "screen-relay clipboard get" },
      { description: "Put a URL on the clipboard", command: 'screen-relay clipboard set "https://example.com"' },
      { description: "Put piped text on the clipboard", command: "screen-relay clipboard set --stdin" }
    ],
    notes: ["get prints the text exactly, with no newline added. Use --json for the text and byte count.", 'Text is UTF-8, up to 256 KiB. set "" clears the clipboard.', "To paste the text, press the paste keys afterwards, such as screen-relay key ctrl+v."],
    validate: (args) => args.action === "get" && (args.text !== void 0 || args.stdin) ? "screen-relay clipboard get takes no text" : args.action === "set" ? textSource("text")(args) : void 0,
    run: cmdClipboard
  },
  audio: {
    summary: "Record desktop audio or play audio into the session microphone",
    group: "Control",
    runsOn: "client",
    usageTail: "<command> <file>",
    arguments: [
      { name: "action", type: "string", valueHint: "<command>", summary: "Record or inject", required: true, acceptedValues: ["record", "inject"] },
      { name: "file", type: "string", valueHint: "<file>", summary: "WAV file to write or read, or - for stdout or stdin", required: true }
    ],
    options: [
      ...client,
      { name: "duration", type: "string", valueHint: "<DURATION>", summary: "Record for this long, such as 500ms, 3s, or 2m", validate: (value) => parseDuration(value) !== void 0 },
      { name: "format", type: "string", valueHint: "<FORMAT>", summary: "Read the input as wav or pcm-s16le", acceptedValues: ["wav", "pcm-s16le"] }
    ],
    subcommands: [
      { name: "record", summary: "Save desktop audio as a WAV file", examples: example("Record 5 seconds of desktop audio", "screen-relay audio record clip.wav --duration 5s"), resultSchema: { audio: { path: "string", bytes: "number", durationMs: "number", sampleRate: "number", channels: "number" }, outcome: "recorded" } },
      { name: "inject", summary: "Play a WAV or raw PCM file into the session microphone", examples: example("Play an audio file into the microphone", "screen-relay audio inject prompt.wav"), resultSchema: { audio: { durationMs: "number", format: "string" }, outcome: "injected" } }
    ],
    examples: [
      { description: "Record 5 seconds of desktop audio", command: "screen-relay audio record clip.wav --duration 5s" },
      { description: "Play an audio file into the microphone", command: "screen-relay audio inject prompt.wav" },
      { description: "Play raw mono 48 kHz PCM", command: "screen-relay audio inject voice.raw --format pcm-s16le" }
    ],
    notes: [
      "record writes a 48 kHz stereo 16-bit WAV from a read-only audio tap, so it does not take control. Silence is recorded as zero samples.",
      "inject owns input while it plays and exits after the audio has played. It fails with busy while a viewer holds control. Microphone input works on Linux sessions only.",
      "inject takes 16-bit PCM WAV at 48000 Hz, mono or stereo, or raw mono 48 kHz PCM with --format pcm-s16le. Convert other files first, for example with ffmpeg -i in.mp3 -ar 48000 -ac 1 -c:a pcm_s16le out.wav.",
      "Use - to write WAV to stdout (record) or read from stdin (inject). WAV stdout cannot be combined with --json."
    ],
    validate(args) {
      if (args.action === "record") {
        if (args.duration === void 0) return "screen-relay audio record needs --duration";
        if (args.format !== void 0) return "--format only applies to screen-relay audio inject";
        if (args.file === "-" && args.json) return "WAV stdout cannot be combined with --json";
      }
      if (args.action === "inject" && args.duration !== void 0) return "--duration only applies to screen-relay audio record";
      return void 0;
    },
    run: cmdAudio
  },
  skills: {
    summary: "Read the agent skills shipped with this CLI",
    group: "Machine",
    runsOn: "anywhere",
    usageTail: "<command> [name]",
    arguments: [
      { name: "action", type: "string", valueHint: "<command>", summary: "List, get or path", default: "list", acceptedValues: ["list", "get", "path"] },
      { name: "skill", type: "string", valueHint: "<name>", summary: "Skill name" }
    ],
    options: [{ name: "full", type: "boolean", summary: "Append the skill references" }],
    subcommands: [
      { name: "list", summary: "List the skills shipped with this CLI", examples: example("List the skills", "screen-relay skills list") },
      { name: "get", summary: "Print one skill workflow", examples: example("Read the core workflow", "screen-relay skills get core") },
      { name: "path", summary: "Print the skills directory", examples: example("Print the skill directory", "screen-relay skills path") }
    ],
    examples: [
      { description: "List the skills", command: "screen-relay skills list" },
      { description: "Read the core workflow", command: "screen-relay skills get core" },
      { description: "Print the skill directory", command: "screen-relay skills path" }
    ],
    notes: ["Skills ship with the CLI, so their instructions match the installed version.", "get --full appends the references and templates."],
    resultSchema: { skills: "array", skill: { name: "string", content: "string" }, path: "string" },
    validate: (args) => args.action !== void 0 && !["list", "get", "path"].includes(String(args.action)) ? unknownAction(String(args.action)) : args.action === "get" && args.skill === void 0 ? "Name the skill to get" : args.action === "list" && args.skill !== void 0 ? "screen-relay skills list takes no skill name" : args.full && args.action !== "get" ? "--full only applies to screen-relay skills get" : void 0,
    run: cmdSkills
  },
  help: { summary: "Show command help", group: "Machine", runsOn: "anywhere", arguments: [{ name: "topic", type: "string", valueHint: "command", summary: "Command to describe" }], options: [{ name: "all", type: "boolean", summary: "Describe every command" }], examples: example("Read click help", "screen-relay help click"), notes: [], resultSchema: { path: "string", summary: "string", arguments: "array", options: "array", examples: "array", resultSchema: "object" } }
};

// src/cli/parser.ts
function usageFailure(message, command = "", reason = "invalid_input") {
  return new Failure(reason, message, `Run \`screen-relay help${command ? ` ${command}` : ""}\`.`);
}
function distance(left, right) {
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (const [index, character] of [...left].entries()) {
    const current = [index + 1];
    for (let offset = 0; offset < right.length; offset++) current.push(Math.min(current[offset] + 1, previous[offset + 1] + 1, previous[offset] + Number(character !== right[offset])));
    previous = current;
  }
  return previous[right.length];
}
function unknownToken(kind, token, choices, command = "") {
  const closest = choices.map((choice) => ({ choice, distance: distance(token, choice) })).sort((left, right) => left.distance - right.distance)[0];
  return usageFailure(`Unknown ${kind} '${token}'.${closest && closest.distance <= 2 ? ` Did you mean '${closest.choice}'?` : ""}`, command, kind === "command" ? "unknown_command" : "invalid_option");
}
function valueFor(parameter, raw, command, fromEnvironment = false) {
  const value = parameter.type === "number" ? Number(raw) : raw;
  const check = parameter.validate ? parameter.validate(value, fromEnvironment) : true;
  if (check instanceof Failure) throw check;
  if (parameter.type === "number" && (String(raw).trim() === "" || !Number.isFinite(value)) || parameter.acceptedValues && !parameter.acceptedValues.includes(String(value)) || !check) {
    const target2 = fromEnvironment ? parameter.environment : parameter.name;
    const detail2 = parameter.sensitive ? `Invalid ${target2}.` : `Invalid ${target2}: '${String(raw)}'.`;
    throw usageFailure(`${detail2}${parameter.acceptedValues ? ` Expected ${parameter.acceptedValues.join(", ")}.` : ""}`, command);
  }
  return value;
}
function parseCommand(argv, environment = process.env) {
  const values = {};
  const positionals = [];
  let name = "";
  let ended = false;
  for (let index = 0; index < argv.length; index++) {
    const token = argv[index];
    if (!ended && token === "--") {
      ended = true;
      continue;
    }
    if (!ended && token.startsWith("-") && token !== "-" && !/^-\d/.test(token)) {
      const options = [...globalOptions, ...name ? commands[name].options : []];
      const separator = token.indexOf("=");
      const flag = separator < 0 ? token : token.slice(0, separator);
      const negated = flag.startsWith("--no-");
      const option = options.find((entry) => flag === `--${entry.name}` || entry.short && flag === `-${entry.short}` || negated && entry.type === "boolean" && flag === `--no-${entry.name}`);
      if (!option) throw unknownToken("option", flag, options.map((entry) => `--${entry.name}`), name);
      let raw;
      if (option.type === "boolean") {
        if (separator >= 0) throw usageFailure(`Option '${flag}' does not take a value.`, name);
        raw = flag !== `--no-${option.name}`;
      } else {
        raw = separator < 0 ? argv[++index] : token.slice(separator + 1);
        if (raw === void 0 || typeof raw === "string" && raw.startsWith("-") && raw !== "-" && !/^-\d/.test(raw)) throw usageFailure(`Option '${flag}' requires ${option.valueHint ?? "a value"}.`, name);
      }
      if (option.repeat === "collect") {
        const collected = values[option.name];
        if (Array.isArray(collected)) collected.push(raw);
        else values[option.name] = [raw];
      } else values[option.name] = raw;
    } else if (!name) {
      if (!Object.hasOwn(commands, token)) throw unknownToken("command", token, Object.keys(commands));
      name = token;
    } else positionals.push(token);
  }
  const command = commands[name];
  const args = { ...values, command: name, json: Boolean(values.json), name: String(values.name ?? "default"), nameExplicit: values.name !== void 0 };
  if (!command) {
    for (const parameter of globalOptions) if (args[parameter.name] !== void 0) args[parameter.name] = valueFor(parameter, args[parameter.name], name);
    return args;
  }
  let offset = 0;
  for (const argument of command.arguments) {
    const raw = argument.repeat === "collect" ? positionals.slice(offset) : positionals[offset];
    if (argument.repeat === "collect") offset = positionals.length;
    else if (raw !== void 0) offset++;
    if (raw !== void 0 && (!Array.isArray(raw) || raw.length)) args[argument.name] = raw;
  }
  if (offset < positionals.length) throw usageFailure(`Unexpected argument '${positionals[offset]}'.`, name);
  if (args.help || args.version) return args;
  const early = command.validate?.(args);
  if (early instanceof Failure) throw early;
  for (const parameter of [...globalOptions, ...command.options, ...command.arguments]) {
    const rawEnvironment = parameter.environment ? environment[parameter.environment] : void 0;
    const environmentValue = parameter.environment === "SCREEN_RELAY_CONFIG" ? rawEnvironment || void 0 : parameter.repeat === "collect" && rawEnvironment !== void 0 && !rawEnvironment.trim() ? void 0 : rawEnvironment;
    let raw = args[parameter.name] ?? environmentValue ?? (parameter.deferredDefault ? void 0 : parameter.default);
    if (parameter.repeat === "collect" && typeof raw === "string") raw = raw.split(/\s+/).filter(Boolean);
    if (raw === void 0) {
      if (parameter.required) throw usageFailure(`Missing argument ${parameter.valueHint ?? parameter.name}.`, name, parameter.missingReason ?? "missing_input");
      continue;
    }
    const fromEnvironment = args[parameter.name] === void 0 && environmentValue !== void 0;
    args[parameter.name] = Array.isArray(raw) ? raw.map((item) => valueFor(parameter, item, name, fromEnvironment)) : valueFor(parameter, raw, name, fromEnvironment);
  }
  const problem = command.validate?.(args);
  if (problem) throw problem instanceof Failure ? problem : usageFailure(problem, name);
  return args;
}
export {
  Session,
  cmdRun,
  commands,
  detachedSupervisorSpawn,
  formatReady,
  nextStep,
  parseCommand,
  parseDuration,
  planSetup,
  pulseEnvironment,
  pulseScript,
  resolveBackend,
  startPulse,
  writePrivateFile
};
