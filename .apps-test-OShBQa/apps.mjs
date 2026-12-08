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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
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
    var __export = (target, all) => {
      for (var name in all)
        __defProp2(target, name, { get: all[name], enumerable: true });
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
    var import_promises2 = __require("node:fs/promises");
    var import_node_fs4 = __require("node:fs");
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
        await (0, import_promises2.access)(DEVIN_LOCAL_PATH, import_node_fs4.constants.F_OK);
        return { isAgent: true, agent: { name: DEVIN } };
      } catch (_error) {
      }
      return { isAgent: false, agent: void 0 };
    }
  }
});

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

// src/cli/theme.ts
function theme(args = {}, stream = process.stderr) {
  const mode = outputMode(args, stream);
  const paint = (value, open, close = 0) => mode.color ? `\x1B[${open}m${value}\x1B[${close}m` : value;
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
function quote(value) {
  return /^[A-Za-z0-9_./:@=-]+$/.test(value) ? value : `'${value.replaceAll("'", "'\\''")}'`;
}
function field(value) {
  if (typeof value !== "string") {
    return typeof value === "number" || typeof value === "boolean" || typeof value === "bigint" ? String(value) : "";
  }
  return value.replace(/[\t\r\n\u0085\u2028\u2029]+/g, " ").replace(/[\p{Cc}\p{Bidi_Control}]/gu, "");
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
function formatStarted(command, pid, display, log, args = {}) {
  return [receipt("Started", command, args), row("PID", pid, args), row("Display", display, args), row("Logs", log, args)].join("\n");
}

// src/cli/host/common.ts
import { spawn, spawnSync } from "node:child_process";
import { accessSync, constants, existsSync, readdirSync, statSync } from "node:fs";
import { delimiter, dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
var LAUNCHER_DIR = dirname(fileURLToPath(import.meta.url));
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
  const result = await new Promise((resolve4) => {
    let data = "";
    const timeout = setTimeout(() => resolve4(""), 1e4);
    stream.on("data", (chunk) => {
      data += chunk.toString();
      if (data.includes("\n")) {
        clearTimeout(timeout);
        resolve4(data.split(/\r?\n/)[0]);
      }
    });
    watcher.once("exit", () => {
      clearTimeout(timeout);
      resolve4(data.split(/\r?\n/)[0] ?? "");
    });
    watcher.once("error", () => {
      clearTimeout(timeout);
      resolve4("");
    });
  });
  stream.destroy();
  if (!result) {
    watcher.kill("SIGTERM");
    if (!exited) await new Promise((resolve4) => watcher.once("exit", () => resolve4()));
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

// src/cli/host/state.ts
import { closeSync, fchmodSync, fstatSync, linkSync, lstatSync, openSync, readFileSync, readdirSync as readdirSync2, readSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync, spawn as spawn2 } from "node:child_process";
import { homedir } from "node:os";
import { join as join3 } from "node:path";

// src/cli/host/windows.ts
import { dirname as dirname2, join as join2 } from "node:path";
var MSYS2_ROOT = "C:\\msys64";
var MSYS2_SHELL = `${MSYS2_ROOT}\\usr\\bin\\bash.exe`;
var MSYS2_LIBRARIES = `${MSYS2_ROOT}\\ucrt64\\bin`;
var MSYS2_SEARCH = ["usr/local/bin", "usr/bin", "ucrt64/bin"];
var MSYS2_PATH = MSYS2_SEARCH.map((directory) => `/${directory}`).join(":");
var WRITE_RIGHTS = 2 | 4 | 64 | 65536 | 262144 | 524288 | 268435456 | 1073741824;
function systemTool(...parts) {
  return join2(process.env.SystemRoot || "C:\\Windows", "System32", ...parts);
}
function windowsStartTime(pid) {
  const result = run([systemTool("WindowsPowerShell", "v1.0", "powershell.exe"), "-NoProfile", "-NonInteractive", "-Command", `(Get-Process -Id ${pid}).StartTime.ToFileTimeUtc()`], { timeout: 15e3 });
  const text = result.stdout?.trim() ?? "";
  return result.status === 0 && /^\d+$/.test(text) ? text : null;
}

// src/cli/host/state.ts
function stateDir(name) {
  if (!/^[A-Za-z0-9_-][A-Za-z0-9_.-]{0,63}$/.test(name)) {
    throw new Failure("invalid_input", `Invalid session name "${name}"`, 'Use letters, digits, ".", "_" or "-".');
  }
  return join3(process.env.XDG_STATE_HOME || join3(homedir(), ".local", "state"), "screen-relay", name);
}
function readSession(name) {
  try {
    return JSON.parse(readFileSync(join3(stateDir(name), "session.json"), "utf8"));
  } catch {
    return null;
  }
}
function tail(path, lines = 20) {
  try {
    const descriptor = openSync(path, "r");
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
    const stat = readFileSync(`/proc/${pid}/stat`, "utf8");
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

// src/cli/host/session_commands.ts
import { chmodSync, closeSync as closeSync2, existsSync as existsSync2, mkdirSync, openSync as openSync2, readFileSync as readFileSync2, readSync as readSync2, rmSync as rmSync2, statSync as statSync2, writeFileSync as writeFileSync2 } from "node:fs";
import { homedir as homedir2 } from "node:os";
import { basename, join as join7 } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

// src/protocol/index.ts
var MAX_BYTES_IN_FLIGHT = 8388608;
var MESSAGE_TYPES = { frame: 1, ack: 2, input: 3, controlReady: 4, inputResponse: 5, cursor: 6, clipboard: 7, audio: 8, mic: 9, audioState: 10, trackMask: 11 };
var MAX_TYPE = MESSAGE_TYPES.trackMask;
var MAX_PAYLOAD = MAX_BYTES_IN_FLIGHT + 12;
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

// src/sdk/audio.ts
var SAMPLE_RATE = 48e3;
var FRAME_MS = 20;
var MONO_BYTES_PER_MS = SAMPLE_RATE / 1e3 * 2;
var MIC_FRAME_BYTES = MONO_BYTES_PER_MS * FRAME_MS;

// src/sdk/index.ts
var MAX_RESPONSE_BYTES = 8 * 1024 * 1024;

// src/cli/host/supervisor.ts
import { dirname as dirname3, join as join4, resolve } from "node:path";

// src/cli/config.ts
import { inspect, TextDecoder } from "node:util";
import { parseDocument } from "yaml";
var BACKENDS = ["x11", "wayland", "macos", "windows"];
var COMPOSITORS = ["auto", "on", "off"];
var RESOLUTION = /^([0-9]+)x([0-9]+)$/;
function valueRepr(value) {
  if (value === null) return "None";
  if (typeof value === "boolean") return value ? "True" : "False";
  if (typeof value === "string") return `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'").replaceAll("\n", "\\n").replaceAll("\r", "\\r")}'`;
  if (typeof value === "bigint") return String(value);
  if (typeof value === "object") return inspect(value, { depth: 3, colors: false });
  return String(value);
}
function wrong(path, value, expected) {
  throw new Failure("invalid_input", `Invalid config value for ${path}: ${valueRepr(value)}; expected ${expected}`);
}
function wrongSensitive(path, expected) {
  throw new Failure("invalid_input", `Invalid config value for ${path}; expected ${expected}`);
}
function outOfRange(path, value, low, high) {
  throw new Failure("invalid_input", `Invalid config value for ${path}: ${valueRepr(value)}; allowed ${low}..${high}`, `Set ${path} between ${low} and ${high}.`);
}
function integer2(value, path, low, high) {
  if (typeof value !== "bigint") wrong(path, value, "an integer");
  if (value < BigInt(low) || value > BigInt(high)) outOfRange(path, value, low, high);
  return Number(value);
}
function textValue(value, path) {
  if (typeof value !== "string") wrong(path, value, "a string");
  if (!value.trim()) wrong(path, value, "a non-empty string");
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
function iceServersList(value, path, allowString = true) {
  const entries = allowString && typeof value === "string" ? value.split(/\s+/).filter(Boolean) : Array.isArray(value) ? value : wrongSensitive(path, "a list of STUN or TURN server URLs");
  if (entries.length > MAX_ICE_SERVERS) wrongSensitive(path, `at most ${MAX_ICE_SERVERS} STUN or TURN server URLs`);
  for (let index = 0; index < entries.length; index++) {
    const entry = entries[index];
    if (typeof entry !== "string" || !iceServerSpec(entry)) wrongSensitive(`${path}[${index}]`, "a STUN or TURN URL such as stun:stun.example.com or turn:user:pass@turn.example.com:3478?transport=udp");
  }
  const list = entries;
  if (list.length && Buffer.byteLength(`${list.join("\n")}
`, "utf8") > MAX_ICE_SERVERS_BYTES) {
    wrongSensitive(path, `at most ${MAX_ICE_SERVERS_BYTES} bytes of STUN or TURN server URLs`);
  }
  return list;
}
function backendValue(value, path) {
  const text = textValue(value, path);
  const backend = BACKENDS.find((candidate) => candidate === text);
  if (!backend) wrong(path, value, BACKENDS.join(" or "));
  return backend;
}
function choiceValue(allowed) {
  return (value, path) => {
    const match = allowed.find((candidate) => candidate === value);
    if (!match) wrong(path, value, allowed.join(" or "));
    return match;
  };
}
function booleanValue(value, path) {
  if (typeof value !== "boolean") wrong(path, value, "true or false");
  return value;
}
function resolution(value, path) {
  if (typeof value !== "string") wrong(path, value, "WIDTHxHEIGHT such as 1280x720");
  const match = RESOLUTION.exec(value.trim());
  if (!match) wrong(path, value, "WIDTHxHEIGHT such as 1280x720");
  const width = BigInt(match[1]);
  const height = BigInt(match[2]);
  if (width % 2n || height % 2n) {
    throw new Failure("invalid_input", `Invalid config value for ${path}: ${valueRepr(value)}; width and height must be even`);
  }
  if (width < 320n || width > 16384n || height < 240n || height > 16384n) {
    throw new Failure("invalid_input", `Invalid config value for ${path}: ${valueRepr(value)}; allowed width 320..16384, height 240..16384`);
  }
  return `${width}x${height}`;
}
var validators = {
  "display.resolution": resolution,
  "display.compositor": choiceValue(COMPOSITORS),
  "stream.fps": (value, path) => integer2(value, path, 10, 240),
  "stream.encoder": (value, path) => {
    const name = textValue(value, path);
    if (!encoderName(name)) wrong(path, value, "auto, x264, or a name of letters, digits and underscores");
    return name;
  },
  "server.port": (value, path) => integer2(value, path, 1, 65535),
  "server.bind": textValue,
  "server.public": (value, path) => {
    const origin = textValue(value, path);
    if (!/^https:\/\/[^/?#@\\\s]+$/.test(origin)) wrong(path, value, "an HTTPS origin without a path, query or credentials");
    return origin;
  },
  "server.allow_origin": (value, path) => {
    const origins = textValue(value, path);
    if (!allowedOrigins(origins)) wrong(path, value, "1 to 16 comma-separated exact HTTPS origins, or loopback HTTP origins such as http://localhost:8081, without a path, wildcard or default port");
    return origins;
  },
  "server.tls_cert": textValue,
  "server.tls_key": textValue,
  "server.ice_servers": iceServersList,
  "keyboard.layout": (value, path) => {
    const layout = textValue(value, path);
    if (!/^[A-Za-z0-9_,-]+$/.test(layout)) {
      wrong(path, value, 'a comma-separated layout using letters, digits, "_" or "-"');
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

// src/cli/host/supervisor.ts
var PNG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function desktopEnv(directory) {
  const env = {
    ...process.env,
    XDG_RUNTIME_DIR: join4(directory, "runtime"),
    XDG_CONFIG_HOME: join4(directory, "config"),
    XDG_CACHE_HOME: join4(directory, "cache"),
    ICEAUTHORITY: join4(directory, "ICEauthority"),
    SCREEN_RELAY_SESSION: directory
  };
  delete env.DBUS_SESSION_BUS_ADDRESS;
  return env;
}
function attaches(backend) {
  return backend === "macos" || backend === "windows";
}

// src/cli/client.ts
var PNG2 = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// src/cli/host/setup.ts
import { dirname as dirname5, join as join6, resolve as resolve3 } from "node:path";

// node_modules/fast-wrap-ansi/lib/main.js
var ANSI_ESCAPE_BELL = "\x07";
var ANSI_CSI = "[";
var ANSI_OSC = "]";
var ANSI_ESCAPE_LINK = `${ANSI_OSC}8;;`;
var GROUP_REGEX = new RegExp(`(?:\\${ANSI_CSI}(?<code>\\d+)m|\\${ANSI_ESCAPE_LINK}(?<uri>.*)${ANSI_ESCAPE_BELL})`, "y");

// node_modules/sisteransi/dist/index.js
var ESC = "\x1B";
var CSI = `${ESC}[`;
var cursor = {
  to(x, y) {
    if (!y)
      return `${CSI}${x + 1}G`;
    return `${CSI}${y + 1};${x + 1}H`;
  },
  move(x, y) {
    let ret = "";
    if (x < 0)
      ret += `${CSI}${-x}D`;
    else if (x > 0)
      ret += `${CSI}${x}C`;
    if (y < 0)
      ret += `${CSI}${-y}A`;
    else if (y > 0)
      ret += `${CSI}${y}B`;
    return ret;
  },
  up: (count2 = 1) => `${CSI}${count2}A`,
  down: (count2 = 1) => `${CSI}${count2}B`,
  forward: (count2 = 1) => `${CSI}${count2}C`,
  backward: (count2 = 1) => `${CSI}${count2}D`,
  nextLine: (count2 = 1) => `${CSI}E`.repeat(count2),
  prevLine: (count2 = 1) => `${CSI}F`.repeat(count2),
  left: `${CSI}G`,
  hide: `${CSI}?25l`,
  show: `${CSI}?25h`,
  save: `${ESC}7`,
  restore: `${ESC}8`
};
var erase = {
  screen: `${CSI}2J`,
  up: (count2 = 1) => `${CSI}1J`.repeat(count2),
  down: (count2 = 1) => `${CSI}J`.repeat(count2),
  line: `${CSI}2K`,
  lineEnd: `${CSI}K`,
  lineStart: `${CSI}1K`,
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
  screen: `${ESC}c`
};

// node_modules/@clack/core/dist/index.mjs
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
      invalidDay: (n2, e) => `There are only ${n2} days in ${e}`,
      afterMin: (n2) => `Date must be on or after ${n2.toISOString().slice(0, 10)}`,
      beforeMax: (n2) => `Date must be on or before ${n2.toISOString().slice(0, 10)}`
    }
  }
};
var R = globalThis.process.platform.startsWith("win");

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
var i = `${styleText("gray", S_BAR)}  `;

// src/cli/host/packages.ts
import { dirname as dirname4, join as join5, resolve as resolve2 } from "node:path";
import { fileURLToPath as fileURLToPath2 } from "node:url";
var runtimeDirectory = dirname4(fileURLToPath2(import.meta.url));

// src/cli/host/setup.ts
var SOURCE = resolve3(LAUNCHER_DIR, "..", "..");

// src/cli/host/session_commands.ts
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
  const path = join7(directory, "apps.log");
  const log = openSync2(path, "a", 384);
  let pid;
  try {
    args.signal?.throwIfAborted();
    if (args.restart || session.backend === "macos") {
      const started = await startWatcher(command, env, log, args.signal, Boolean(args.restart));
      if (started.exited) throw new Failure("component_failed", `${command[0]} exited with code ${started.exited}`, "Read `screen-relay logs apps`.", { component: "apps", log: tail(path) });
      pid = started.pid;
    } else {
      const child = spawnCleared(spawned, { cwd: homedir2(), env, stdio: ["ignore", log, log], detached: true, signal: args.signal });
      await new Promise((resolve4, reject) => {
        child.once("spawn", () => resolve4());
        child.once("error", reject);
      });
      pid = child.pid;
      const earlyExit = child.exitCode !== null ? child.exitCode : child.signalCode !== null ? 1 : await Promise.race([
        new Promise((resolve4) => child.once("exit", (code) => resolve4(code ?? 1))),
        delay(1e3).then(() => null)
      ]);
      if (earlyExit) throw new Failure("component_failed", `${command[0]} exited with code ${earlyExit}`, "Read `screen-relay logs apps`.", { component: "apps", log: tail(path) });
      child.unref();
    }
  } catch (error) {
    if (error instanceof Failure) throw error;
    throw new Failure("spawn_failed", `Cannot start ${command[0]}: ${error instanceof Error ? error.message : String(error)}`, "Read `screen-relay logs apps`.");
  } finally {
    closeSync2(log);
  }
  emit(
    args,
    { app: { pid, command }, outcome: "started" },
    formatStarted(command[0], pid, session.backend === "macos" ? "macOS" : session.backend === "windows" ? "Windows" : session.display, path, args) + "\n" + nextStep("Read app output", sessionCommand("logs apps", args.name), args),
    { identifier: String(pid) }
  );
  return 0;
}
export {
  cmdRun,
  identity,
  startWatcher
};
