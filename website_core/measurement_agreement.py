"""Deterministic fictional interval teaching fixtures; no real sensor claims."""
import json
from pathlib import Path

OFFSETS = (0, 2, 4)
HALF_WIDTHS = (1, 2, 3)


def interval_example(offset, uncertainty):
    if type(offset) is not int or offset not in OFFSETS:
        raise ValueError("Unsupported fictional offset")
    if type(uncertainty) is not int or uncertainty not in HALF_WIDTHS:
        raise ValueError("Unsupported fictional half-width")
    reference = [9, 11]
    comparison = [10 + offset - uncertainty, 10 + offset + uncertainty]
    overlap = max(reference[0], comparison[0]) <= min(reference[1], comparison[1])
    return dict(offset=offset, uncertainty=uncertainty, reference=reference,
                comparison=comparison, overlap=overlap)


def fixtures():
    return [interval_example(offset, uncertainty)
            for offset in OFFSETS for uncertainty in HALF_WIDTHS]


def fixture_bytes():
    return (json.dumps(fixtures(), indent=2) + "\n").encode("utf-8")


def verify_fixtures(root: Path):
    path = root / "lib" / "measurement-agreement.json"
    if path.is_symlink() or not path.is_file():
        raise RuntimeError("Missing ordinary measurement fixture file")
    expected = fixture_bytes()
    with path.open("rb") as stream:
        actual = stream.read(len(expected) + 1)
    if actual != expected:
        raise RuntimeError("Generated measurement fixtures differ; regenerate and review before building")
    return True
