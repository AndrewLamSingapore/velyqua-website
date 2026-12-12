"""Generate or check the canonical Python-owned fictional teaching fixtures."""
import argparse
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from website_core.measurement_agreement import fixture_bytes, fixtures, verify_fixtures

OUTPUT = ROOT / "lib" / "measurement-agreement.json"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    try:
        if args.check:
            verify_fixtures(ROOT)
        else:
            if OUTPUT.is_symlink():
                raise RuntimeError("Refusing to overwrite a symlink")
            OUTPUT.write_bytes(fixture_bytes())
    except (OSError, RuntimeError) as exc:
        parser.exit(1, str(exc) + "\n")


if __name__ == "__main__":
    main()
