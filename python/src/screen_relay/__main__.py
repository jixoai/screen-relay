"""Run the screen-relay npm CLI whose version matches this package."""

import os
import shutil
import subprocess
import sys
from pathlib import Path

from screen_relay import __version__

NPM_PACKAGE = f"screen-relay@{__version__}"

WINDOWS = os.name == "nt"

RUNNING = "SCREEN_RELAY_PYTHON_LAUNCHER"

MISSING_NPX = (
    "Error: screen-relay needs npx, which comes with npm. "
    "Install Node.js 22 or newer, then run the command again."
)

MISSING_WINDOWS_NPX = (
    "Error: screen-relay needs node.exe on your PATH with npm's npx-cli.js in "
    "node_modules\\npm\\bin next to it, or an npx.exe on your PATH for that "
    "node.exe. Install Node.js 22 or newer, then run the command again."
)

LOOP = (
    "Error: npx ran this Python launcher instead of the screen-relay npm CLI. "
    "This happens inside a project whose package.json is named screen-relay; "
    "run the command from another directory."
)


def command(args: list[str]) -> list[str]:
    """Return the npx arguments that run the pinned screen-relay CLI with ``args``."""
    return ["npx", "--yes", NPM_PACKAGE, *args]


def main(argv: list[str] | None = None) -> int:
    """Run the pinned screen-relay CLI with ``argv`` and return its exit code."""
    args = sys.argv[1:] if argv is None else argv
    if os.environ.get(RUNNING) == "1":
        print(LOOP, file=sys.stderr)
        return 1
    os.environ[RUNNING] = "1"
    os.environ["NPM_CONFIG_UPDATE_NOTIFIER"] = "false"

    if WINDOWS:
        npx = windows_npx()
        if npx is None:
            print(MISSING_WINDOWS_NPX, file=sys.stderr)
            return 1
        return run_child([*npx, *command(args)[1:]])

    npx = shutil.which("npx")
    if npx is None:
        print(MISSING_NPX, file=sys.stderr)
        return 1
    os.execv(npx, command(args))
    return 0


def windows_path_exe(name: str) -> Path | None:
    """Return the first ``name`` file in an absolute PATH directory, ignoring cwd."""
    for raw in os.environ.get("PATH", "").split(os.pathsep):
        entry = raw.strip().strip('"')
        if not entry:
            continue
        directory = Path(entry)
        if not directory.is_absolute():
            continue
        candidate = directory / name
        if candidate.is_file():
            return candidate
    return None


def windows_npx() -> list[str] | None:
    """Return a command that runs npx on Windows without cmd.exe parsing its arguments.

    Searches only absolute PATH directories for .exe binaries, never batch shims or cwd.
    """
    node = windows_path_exe("node.exe")
    if node is not None:
        script = node.parent / "node_modules" / "npm" / "bin" / "npx-cli.js"
        if script.is_file():
            return [str(node), str(script)]
    npx = windows_path_exe("npx.exe")
    if npx is not None:
        return [str(npx)]
    return None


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
