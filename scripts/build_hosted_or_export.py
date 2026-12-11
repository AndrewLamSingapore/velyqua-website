"""Run the existing Next.js build with recoverable static-export preparation.

Requires Python 3.10+ and Node.js. Use one build at a time per checkout.
A parked proxy from an interrupted export must be inspected before retrying.
"""
import os
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from website_core.measurement_agreement import verify_fixtures


def build(root, command, env):
    source = root / "proxy.ts"
    parked = root / "proxy.ts.static-export-disabled"
    moved = False
    try:
        # Fail closed even for hosted builds if a prior export was interrupted.
        if os.path.lexists(parked):
            raise RuntimeError("Stale parked proxy file; inspect before building")
        if env.get("NEXT_EXPORT") == "1":
            source.rename(parked)
            moved = True
        return subprocess.run(command, cwd=root, env=env, check=False).returncode
    finally:
        if moved:
            if os.path.lexists(source):
                raise RuntimeError("Proxy reappeared during export; inspect both files")
            parked.rename(source)


def qualified_build(root, command, env):
    verify_fixtures(root)
    return build(root, command, env)


def main():
    root = Path(__file__).resolve().parents[1]
    node = shutil.which("node")
    if node is None:
        print("Node.js is required for the Next.js build", file=sys.stderr)
        return 1
    try:
        status = qualified_build(root, [node, "node_modules/next/dist/bin/next", "build"], os.environ.copy())
        return status if status >= 0 else 128 - status
    except (OSError, RuntimeError) as exc:
        print(f"Build preparation failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
