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
    "node_modules\\npm\\bin next to it, as the Node.js installer sets up. "
    "Install Node.js 22 or newer, then run the command again."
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
    if os.environ.get(RUNNING):
        print(LOOP, file=sys.stderr)
        return 1
    os.environ[RUNNING] = "1"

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


def windows_npx() -> list[str] | None:
    """Return node.exe and npm's npx-cli.js, so that npx runs without cmd.exe parsing arguments."""
    node = shutil.which("node")
    if node is None or Path(node).suffix.lower() != ".exe":
        return None
    script = Path(node).parent / "node_modules" / "npm" / "bin" / "npx-cli.js"
    if not script.is_file():
        return None
    return [node, str(script)]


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
