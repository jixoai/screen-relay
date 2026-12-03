"""Install the matching screen-relay npm package once and run its CLI with Node."""

import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from screen_relay import __version__

NPM_PACKAGE = f"screen-relay@{__version__}"
ENTRY_PATH = Path("node_modules") / "screen-relay" / "dist" / "cli" / "relay.mjs"
WINDOWS = os.name == "nt"

MISSING_NODE = (
    "Error: screen-relay needs Node.js 22 or newer with node on your PATH. "
    "Install Node.js 22 or newer, then run the command again."
)

MISSING_NPM = (
    "Error: screen-relay needs npm on your PATH to install the CLI on first run. "
    "Install Node.js 22 or newer, then run the command again."
)

MISSING_WINDOWS_NPM = (
    "Error: screen-relay needs node.exe on your PATH with npm's npm-cli.js in "
    "node_modules\\npm\\bin next to it, or an npm.exe on your PATH, to install "
    "the CLI on first run. Install Node.js 22 or newer, then run the command again."
)


def cache_dir() -> Path:
    """Return the versioned directory that holds the isolated npm CLI install."""
    env_var = "LOCALAPPDATA" if WINDOWS else "XDG_CACHE_HOME"
    configured = os.environ.get(env_var, "")
    if configured and Path(configured).is_absolute():
        base = Path(configured)
    elif WINDOWS:
        base = Path.home() / "AppData" / "Local"
    else:
        base = Path.home() / ".cache"
    return base / "screen-relay" / "cli" / __version__


def find_executable(name: str) -> Path | None:
    """Return the first executable ``name`` in an absolute PATH directory, ignoring cwd."""
    for raw in os.environ.get("PATH", "").split(os.pathsep):
        entry = raw.strip().strip('"') if WINDOWS else raw
        if not entry:
            continue
        directory = Path(entry)
        if not directory.is_absolute():
            continue
        candidate = directory / name
        if candidate.is_file() and (WINDOWS or os.access(candidate, os.X_OK)):
            return candidate
    return None


def find_node() -> Path | None:
    """Return the Node.js executable from PATH, ignoring the working directory."""
    return find_executable("node.exe" if WINDOWS else "node")


def find_npm(node: Path) -> list[str] | None:
    """Return argv to run npm without invoking cmd.exe or consulting the working directory."""
    if WINDOWS:
        script = node.parent / "node_modules" / "npm" / "bin" / "npm-cli.js"
        if script.is_file():
            return [str(node), str(script)]
        npm_exe = find_executable("npm.exe")
        if npm_exe is not None:
            return [str(npm_exe)]
        return None
    npm = find_executable("npm")
    return [str(npm)] if npm is not None else None


def install_command(npm: list[str], prefix: Path) -> list[str]:
    """Return the npm argv that installs the pinned screen-relay package into ``prefix``."""
    return [
        *npm,
        "install",
        "--prefix",
        str(prefix),
        "--ignore-scripts",
        "--no-audit",
        "--no-fund",
        "--no-save",
        "--no-package-lock",
        NPM_PACKAGE,
    ]


def verified_entry(root: Path) -> Path | None:
    """Return the installed CLI entrypoint under ``root`` if it exists inside ``root``."""
    entry = root / ENTRY_PATH
    if not entry.is_file():
        return None
    if not entry.resolve().is_relative_to(root.resolve()):
        return None
    return entry


def ensure_cli(node: Path) -> tuple[Path | None, int]:
    """Ensure the pinned npm CLI is installed in the isolated cache and return its entrypoint."""
    target = cache_dir()
    existing = verified_entry(target)
    if existing is not None:
        return existing, 0

    npm = find_npm(node)
    if npm is None:
        print(MISSING_WINDOWS_NPM if WINDOWS else MISSING_NPM, file=sys.stderr)
        return None, 1

    target.parent.mkdir(parents=True, exist_ok=True)
    scratch = Path(tempfile.mkdtemp(prefix=f".install-{__version__}-", dir=target.parent))
    try:
        env = {**os.environ, "NPM_CONFIG_UPDATE_NOTIFIER": "false"}
        result = subprocess.run(
            install_command(npm, scratch),
            cwd=scratch,
            env=env,
            stdin=subprocess.DEVNULL,
            capture_output=True,
            text=True,
        )
        if result.returncode != 0:
            detail = (result.stderr or result.stdout).strip()
            if detail:
                print(detail, file=sys.stderr)
            return None, result.returncode

        if verified_entry(scratch) is None:
            print(f"Error: {NPM_PACKAGE} did not install {ENTRY_PATH}.", file=sys.stderr)
            return None, 1

        try:
            scratch.rename(target)
        except OSError:
            existing = verified_entry(target)
            if existing is not None:
                return existing, 0
            raise
    finally:
        if scratch.exists():
            shutil.rmtree(scratch, ignore_errors=True)

    entry = verified_entry(target)
    if entry is None:
        print(f"Error: {NPM_PACKAGE} did not install {ENTRY_PATH}.", file=sys.stderr)
        return None, 1
    return entry, 0


def main(argv: list[str] | None = None) -> int:
    """Run the pinned screen-relay CLI with ``argv`` and return its exit code."""
    args = sys.argv[1:] if argv is None else argv
    node = find_node()
    if node is None:
        print(MISSING_NODE, file=sys.stderr)
        return 1

    entry, status = ensure_cli(node)
    if entry is None:
        return status

    cli_argv = [str(node), str(entry), *args]
    if WINDOWS:
        return run_child(cli_argv)
    os.execv(str(node), cli_argv)
    return 0


def run_child(argv: list[str]) -> int:
    """Run ``argv`` as a child process and return its exit code once it exits."""
    with subprocess.Popen(argv) as process:
        while True:
            try:
                return process.wait()
            except KeyboardInterrupt:
                continue


if __name__ == "__main__":
    sys.exit(main())
