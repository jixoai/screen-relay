"""Tests for the screen-relay Python launcher."""

import io
import os
import subprocess
import sys
import tempfile
import unittest
from contextlib import redirect_stderr
from pathlib import Path
from unittest import mock

import screen_relay
from screen_relay import __main__ as cli

PINNED = f"screen-relay@{screen_relay.__version__}"


class CommandTest(unittest.TestCase):
    def test_pins_the_npm_package_to_this_version(self) -> None:
        self.assertEqual(cli.command([]), ["npx", "--yes", PINNED])

    def test_forwards_arguments_unchanged_and_in_order(self) -> None:
        args = ["up", "-d", "--name", "two words", "--json", "--", "--not-for-npx"]
        self.assertEqual(cli.command(args), ["npx", "--yes", PINNED, *args])


class MainTest(unittest.TestCase):
    def test_reports_missing_npx(self) -> None:
        stderr = io.StringIO()
        with mock.patch.object(cli.shutil, "which", return_value=None), redirect_stderr(stderr):
            self.assertEqual(cli.main(["up"]), 1)
        self.assertIn("needs npx", stderr.getvalue())
        self.assertIn("Node.js 22", stderr.getvalue())

    def test_replaces_the_process_on_posix(self) -> None:
        with (
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli.os, "name", "posix"),
            mock.patch.object(cli.os, "execv") as execv,
        ):
            cli.main(["status", "--json"])
        execv.assert_called_once_with("/usr/bin/npx", ["npx", "--yes", PINNED, "status", "--json"])

    def test_reads_sys_argv_by_default(self) -> None:
        with (
            mock.patch.object(cli.sys, "argv", ["screen-relay", "doctor"]),
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli.os, "name", "posix"),
            mock.patch.object(cli.os, "execv") as execv,
        ):
            cli.main()
        execv.assert_called_once_with("/usr/bin/npx", ["npx", "--yes", PINNED, "doctor"])

    def test_returns_the_child_exit_code_on_windows(self) -> None:
        process = mock.MagicMock()
        process.__enter__.return_value = process
        process.wait.return_value = 3
        npx = r"C:\Program Files\nodejs\npx.cmd"
        with (
            mock.patch.object(cli.shutil, "which", return_value=npx),
            mock.patch.object(cli.os, "name", "nt"),
            mock.patch.object(cli.subprocess, "Popen", return_value=process) as popen,
        ):
            self.assertEqual(cli.main(["down"]), 3)
        popen.assert_called_once_with([npx, "--yes", PINNED, "down"])

    def test_waits_for_the_child_after_ctrl_c_on_windows(self) -> None:
        process = mock.MagicMock()
        process.__enter__.return_value = process
        process.wait.side_effect = [KeyboardInterrupt, 130]
        with mock.patch.object(cli.subprocess, "Popen", return_value=process):
            self.assertEqual(cli.run_child(["npx"]), 130)
        self.assertEqual(process.wait.call_count, 2)


POSIX_NPX = """#!/bin/sh
for arg in "$@"; do printf '%s\\n' "$arg"; done
exit 7
"""

WINDOWS_NPX = "@echo off\r\necho %*\r\nexit /b 7\r\n"


class FakeNpxTest(unittest.TestCase):
    """Runs the installed launcher in a subprocess against a fake npx that prints its arguments."""

    def run_launcher(self, path: Path, *args: str) -> subprocess.CompletedProcess[str]:
        env = {**os.environ, "PATH": str(path)}
        return subprocess.run(
            [sys.executable, "-m", "screen_relay", *args],
            capture_output=True,
            env=env,
            text=True,
            timeout=60,
        )

    def fake_npx(self, directory: Path) -> None:
        if os.name == "nt":
            (directory / "npx.cmd").write_bytes(WINDOWS_NPX.encode())
        else:
            npx = directory / "npx"
            npx.write_text(POSIX_NPX)
            npx.chmod(0o755)

    def test_forwards_arguments_and_exit_code(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            self.fake_npx(directory)
            result = self.run_launcher(directory, "up", "-d", "--json")
        self.assertEqual(result.returncode, 7, result.stderr)
        if os.name == "nt":
            self.assertEqual(result.stdout.strip(), f"--yes {PINNED} up -d --json")
        else:
            self.assertEqual(result.stdout.splitlines(), ["--yes", PINNED, "up", "-d", "--json"])

    @unittest.skipIf(os.name == "nt", "cmd.exe re-parses arguments to batch files")
    def test_keeps_arguments_with_spaces_and_quotes_intact(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            self.fake_npx(directory)
            result = self.run_launcher(directory, "run", "--", "sh", "-c", "echo 'a b' \"$HOME\"")
        self.assertEqual(
            result.stdout.splitlines()[2:],
            ["run", "--", "sh", "-c", "echo 'a b' \"$HOME\""],
        )

    def test_exits_1_without_npx(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            result = self.run_launcher(Path(name), "up")
        self.assertEqual(result.returncode, 1)
        self.assertIn("needs npx", result.stderr)


if __name__ == "__main__":
    unittest.main()
