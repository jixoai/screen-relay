"""Tests for the screen-relay Python launcher."""

import io
import json
import os
import shutil
import subprocess
import sys
import tempfile
import tomllib
import unittest
from contextlib import chdir, redirect_stderr
from importlib import import_module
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


class EntryPointTest(unittest.TestCase):
    def test_the_declared_console_script_resolves_to_main(self) -> None:
        project = tomllib.loads((Path(__file__).parent.parent / "pyproject.toml").read_text())
        module, attribute = project["project"]["scripts"]["screen-relay"].split(":")
        self.assertIs(getattr(import_module(module), attribute), cli.main)


UNTRUSTED_TEXT = [
    "hello & calc.exe",
    '"quoted" & whoami',
    "%PATH% !USERPROFILE!",
    "a ^ b | c > d < e",
    "it's (fine)",
    "trailing backslash \\",
]

FAKE_NPX_CLI = """
const argv = JSON.stringify(process.argv.slice(2));
require("fs").writeFileSync(process.env.SCREEN_RELAY_TEST_ARGV, argv);
process.exit(7);
"""


def windows_node(directory: Path, script: str | None = FAKE_NPX_CLI) -> Path:
    """Lay out ``directory`` like a Windows Node.js install with an optional npx-cli.js."""
    node = directory / "node.exe"
    node.touch()
    if script is not None:
        bin_dir = directory / "node_modules" / "npm" / "bin"
        bin_dir.mkdir(parents=True)
        (bin_dir / "npx-cli.js").write_text(script)
    return node


class LauncherTestCase(unittest.TestCase):
    """Restores the environment after each test, because the launcher marks it."""

    def setUp(self) -> None:
        environ = mock.patch.dict(os.environ)
        environ.start()
        self.addCleanup(environ.stop)
        os.environ.pop(cli.RUNNING, None)


class MainTest(LauncherTestCase):
    def test_refuses_to_run_itself_again(self) -> None:
        stderr = io.StringIO()
        with (
            mock.patch.dict(os.environ, {cli.RUNNING: "1"}),
            mock.patch.object(cli.os, "execv") as execv,
            mock.patch.object(cli.subprocess, "Popen") as popen,
            redirect_stderr(stderr),
        ):
            self.assertEqual(cli.main(["up"]), 1)
        execv.assert_not_called()
        popen.assert_not_called()
        self.assertIn("instead of the screen-relay npm CLI", stderr.getvalue())

    def test_runs_when_the_marker_is_not_one(self) -> None:
        with (
            mock.patch.dict(os.environ, {cli.RUNNING: "0"}),
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli, "WINDOWS", False),
            mock.patch.object(cli.os, "execv") as execv,
        ):
            cli.main(["up"])
        execv.assert_called_once()

    def test_marks_the_child_environment(self) -> None:
        with (
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli, "WINDOWS", False),
            mock.patch.object(cli.os, "execv"),
        ):
            cli.main(["up"])
            self.assertEqual(os.environ[cli.RUNNING], "1")

    def test_reports_missing_npx(self) -> None:
        stderr = io.StringIO()
        with (
            mock.patch.object(cli.shutil, "which", return_value=None),
            mock.patch.object(cli, "WINDOWS", False),
            redirect_stderr(stderr),
        ):
            self.assertEqual(cli.main(["up"]), 1)
        self.assertIn("needs npx", stderr.getvalue())
        self.assertIn("Node.js 22", stderr.getvalue())

    def test_replaces_the_process_on_posix(self) -> None:
        with (
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli, "WINDOWS", False),
            mock.patch.object(cli.os, "execv") as execv,
        ):
            cli.main(["status", "--json"])
        execv.assert_called_once_with("/usr/bin/npx", ["npx", "--yes", PINNED, "status", "--json"])

    def test_reads_sys_argv_by_default(self) -> None:
        with (
            mock.patch.object(cli.sys, "argv", ["screen-relay", "doctor"]),
            mock.patch.object(cli.shutil, "which", return_value="/usr/bin/npx"),
            mock.patch.object(cli, "WINDOWS", False),
            mock.patch.object(cli.os, "execv") as execv,
        ):
            cli.main()
        execv.assert_called_once_with("/usr/bin/npx", ["npx", "--yes", PINNED, "doctor"])

    def test_runs_node_and_npx_cli_on_windows(self) -> None:
        process = mock.MagicMock()
        process.__enter__.return_value = process
        process.wait.return_value = 3
        with tempfile.TemporaryDirectory() as name:
            node = windows_node(Path(name))
            script = Path(name) / "node_modules" / "npm" / "bin" / "npx-cli.js"
            with (
                mock.patch.dict(os.environ, {"PATH": name}),
                mock.patch.object(cli, "WINDOWS", True),
                mock.patch.object(cli.subprocess, "Popen", return_value=process) as popen,
            ):
                self.assertEqual(cli.main(["type", *UNTRUSTED_TEXT]), 3)
        popen.assert_called_once_with(
            [str(node), str(script), "--yes", PINNED, "type", *UNTRUSTED_TEXT]
        )

    def test_never_runs_a_batch_file_on_windows(self) -> None:
        stderr = io.StringIO()
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            (directory / "node.cmd").touch()
            (directory / "npx.cmd").touch()
            with (
                mock.patch.dict(os.environ, {"PATH": name}),
                mock.patch.object(cli, "WINDOWS", True),
                mock.patch.object(cli.subprocess, "Popen") as popen,
                redirect_stderr(stderr),
            ):
                self.assertEqual(cli.main(["type", "hello & calc.exe"]), 1)
        popen.assert_not_called()
        self.assertIn("node.exe", stderr.getvalue())

    def test_reports_missing_npx_cli_on_windows(self) -> None:
        stderr = io.StringIO()
        with tempfile.TemporaryDirectory() as name:
            windows_node(Path(name), script=None)
            with (
                mock.patch.dict(os.environ, {"PATH": name}),
                mock.patch.object(cli, "WINDOWS", True),
                mock.patch.object(cli.subprocess, "Popen") as popen,
                redirect_stderr(stderr),
            ):
                self.assertEqual(cli.main(["up"]), 1)
        popen.assert_not_called()
        self.assertIn("npx-cli.js", stderr.getvalue())

    def test_uses_an_npx_executable_beside_a_foreign_node(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            (directory / "node.exe").touch()
            npx = directory / "npx.exe"
            npx.touch()
            with mock.patch.dict(os.environ, {"PATH": name}):
                self.assertEqual(cli.windows_npx(), [str(npx)])

    def test_ignores_decoy_executables_in_working_directory(self) -> None:
        with (
            tempfile.TemporaryDirectory() as decoy_name,
            tempfile.TemporaryDirectory() as real_name,
        ):
            decoy = Path(decoy_name)
            windows_node(decoy)
            (decoy / "npx.exe").touch()
            real = Path(real_name)
            real_node = windows_node(real)
            real_script = real / "node_modules" / "npm" / "bin" / "npx-cli.js"
            with chdir(decoy):
                with mock.patch.dict(os.environ, {"PATH": os.pathsep.join(["", ".", "relative"])}):
                    self.assertIsNone(cli.windows_npx())
                with mock.patch.dict(os.environ, {"PATH": os.pathsep.join(["", ".", real_name])}):
                    self.assertEqual(cli.windows_npx(), [str(real_node), str(real_script)])

    def test_waits_for_the_child_after_ctrl_c_on_windows(self) -> None:
        process = mock.MagicMock()
        process.__enter__.return_value = process
        process.wait.side_effect = [KeyboardInterrupt, 130]
        with mock.patch.object(cli.subprocess, "Popen", return_value=process):
            self.assertEqual(cli.run_child(["npx"]), 130)
        self.assertEqual(process.wait.call_count, 2)


@unittest.skipUnless(shutil.which("node"), "needs Node.js")
class WindowsArgumentsTest(LauncherTestCase):
    """Runs the Windows path with real Node.js and a fake npx-cli.js that records its arguments."""

    def run_windows_path(self, *args: str) -> tuple[int, list[str]]:
        real_node = shutil.which("node")
        assert real_node is not None
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            windows_node(directory)
            node = directory / "node.exe"
            node.unlink()
            if os.name == "nt":
                shutil.copy(real_node, node)
            else:
                node.symlink_to(Path(real_node).resolve())
            recorded = directory / "argv.json"
            path = os.pathsep.join(entry for entry in (name, os.environ.get("PATH", "")) if entry)
            with (
                mock.patch.dict(
                    os.environ,
                    {"PATH": path, "SCREEN_RELAY_TEST_ARGV": str(recorded)},
                ),
                mock.patch.object(cli, "WINDOWS", True),
            ):
                code = cli.main(list(args))
            return code, json.loads(recorded.read_text())

    def test_type_text_reaches_npx_literally(self) -> None:
        for text in UNTRUSTED_TEXT:
            with self.subTest(text=text):
                code, argv = self.run_windows_path("type", text)
                self.assertEqual(code, 7)
                self.assertEqual(argv, ["--yes", PINNED, "type", text])

    def test_clipboard_text_reaches_npx_literally(self) -> None:
        code, argv = self.run_windows_path("clipboard", "set", *UNTRUSTED_TEXT)
        self.assertEqual(code, 7)
        self.assertEqual(argv, ["--yes", PINNED, "clipboard", "set", *UNTRUSTED_TEXT])


POSIX_NPX = """#!/bin/sh
for arg in "$@"; do printf '%s\\n' "$arg"; done
exit 7
"""


@unittest.skipIf(os.name == "nt", "Windows runs node.exe directly instead of npx")
class FakeNpxTest(unittest.TestCase):
    """Runs the launcher in a subprocess against a fake npx that prints its arguments."""

    def run_launcher(self, path: Path, *args: str) -> subprocess.CompletedProcess[str]:
        env = {**os.environ, "PATH": str(path)}
        env.pop(cli.RUNNING, None)
        return subprocess.run(
            [sys.executable, "-m", "screen_relay", *args],
            capture_output=True,
            env=env,
            text=True,
            timeout=60,
        )

    def fake_npx(self, directory: Path) -> None:
        npx = directory / "npx"
        npx.write_text(POSIX_NPX)
        npx.chmod(0o755)

    def test_forwards_arguments_and_exit_code(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            self.fake_npx(directory)
            result = self.run_launcher(directory, "up", "-d", "--json")
        self.assertEqual(result.returncode, 7, result.stderr)
        self.assertEqual(result.stdout.splitlines(), ["--yes", PINNED, "up", "-d", "--json"])

    def test_keeps_untrusted_text_intact(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            directory = Path(name)
            self.fake_npx(directory)
            result = self.run_launcher(directory, "type", *UNTRUSTED_TEXT)
        self.assertEqual(result.stdout.splitlines()[2:], ["type", *UNTRUSTED_TEXT])

    def test_exits_1_without_npx(self) -> None:
        with tempfile.TemporaryDirectory() as name:
            result = self.run_launcher(Path(name), "up")
        self.assertEqual(result.returncode, 1)
        self.assertIn("needs npx", result.stderr)


if __name__ == "__main__":
    unittest.main()
