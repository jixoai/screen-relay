"""Run the screen-relay npm CLI whose version matches this package."""

import os
import shutil
import subprocess
import sys

from screen_relay import __version__

NPM_PACKAGE = f"screen-relay@{__version__}"

MISSING_NPX = (
    "Error: screen-relay needs npx, which comes with npm. "
    "Install Node.js 22 or newer, then run the command again."
)


def command(args: list[str]) -> list[str]:
    """Return the npx arguments that run the pinned screen-relay CLI with ``args``."""
    return ["npx", "--yes", NPM_PACKAGE, *args]


def main(argv: list[str] | None = None) -> int:
    """Run the pinned screen-relay CLI with ``argv`` and return its exit code."""
    args = sys.argv[1:] if argv is None else argv
    npx = shutil.which("npx")
    if npx is None:
        print(MISSING_NPX, file=sys.stderr)
        return 1

    if os.name == "nt":
        return run_child([npx, *command(args)[1:]])

    os.execv(npx, command(args))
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
