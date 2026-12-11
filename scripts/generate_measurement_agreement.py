"""Generate the website's fictional measurement-agreement teaching fixtures."""
import argparse
import json
from pathlib import Path

OUTPUT = Path(__file__).resolve().parents[1] / "lib" / "measurement-agreement.json"


def fixtures():
    rows = []
    for offset in (0, 2, 4):
        for uncertainty in (1, 2, 3):
            reference = [9, 11]
            comparison = [10+offset-uncertainty, 10+offset+uncertainty]
            overlap = max(reference[0], comparison[0]) <= min(reference[1], comparison[1])
            rows.append(dict(offset=offset, uncertainty=uncertainty,
                             reference=reference, comparison=comparison, overlap=overlap))
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    content = json.dumps(fixtures(), indent=2) + "\n"
    if args.check:
        if OUTPUT.read_text(encoding="utf-8") != content:
            parser.exit(1, "Generated measurement fixtures differ\n")
    else:
        OUTPUT.write_text(content, encoding="utf-8")


if __name__ == "__main__":
    main()
