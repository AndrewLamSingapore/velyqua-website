"""Verify the build lifecycle without installing or running Next.js."""
import os
from pathlib import Path
import sys
import tempfile
import unittest

from build_hosted_or_export import build


class BuildControllerTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.proxy = self.root / "proxy.ts"
        self.parked = self.root / "proxy.ts.static-export-disabled"
        self.proxy.write_bytes(b"original proxy")

    def run_build(self, export, exit_code=0):
        env = dict(os.environ, NEXT_EXPORT="1" if export else "0")
        check = (
            "from pathlib import Path; import sys; "
            f"assert Path('proxy.ts').exists() == {not export}; "
            f"assert Path('proxy.ts.static-export-disabled').exists() == {export}; "
            f"sys.exit({exit_code})"
        )
        return build(self.root, [sys.executable, "-c", check], env)

    def assert_restored(self):
        self.assertEqual(self.proxy.read_bytes(), b"original proxy")
        self.assertFalse(self.parked.exists())

    def test_hosted(self):
        self.assertEqual(self.run_build(False), 0)
        self.assert_restored()

    def test_export(self):
        self.assertEqual(self.run_build(True), 0)
        self.assert_restored()

    def test_nonzero_exit_restores_proxy(self):
        self.assertEqual(self.run_build(True, 7), 7)
        self.assert_restored()

    def test_spawn_failure_restores_proxy(self):
        with self.assertRaises(OSError):
            build(self.root, [str(self.root / "nonexistent")], dict(os.environ, NEXT_EXPORT="1"))
        self.assert_restored()

    def test_stale_parked_file_blocks_both_modes(self):
        self.parked.write_bytes(b"unrecovered")
        for export in (False, True):
            with self.assertRaises(RuntimeError):
                self.run_build(export)
        self.assertEqual(self.parked.read_bytes(), b"unrecovered")
        self.assertEqual(self.proxy.read_bytes(), b"original proxy")

    def test_recreated_proxy_preserves_both_files(self):
        command = [sys.executable, "-c", "from pathlib import Path; Path('proxy.ts').write_bytes(b'new')"]
        with self.assertRaises(RuntimeError):
            build(self.root, command, dict(os.environ, NEXT_EXPORT="1"))
        self.assertEqual(self.proxy.read_bytes(), b"new")
        self.assertEqual(self.parked.read_bytes(), b"original proxy")


if __name__ == "__main__":
    unittest.main()
