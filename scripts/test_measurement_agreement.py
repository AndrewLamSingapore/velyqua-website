import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from build_hosted_or_export import qualified_build
from website_core.measurement_agreement import fixtures, fixture_bytes, interval_example, verify_fixtures


class MeasurementAgreementTests(unittest.TestCase):
    def test_all_nine_fictional_examples(self):
        self.assertEqual(len(fixtures()), 9)
        self.assertEqual(len({(r["offset"],r["uncertainty"]) for r in fixtures()}),9)
        for row in fixtures():
            # Independent discrete interval oracle for integer endpoints.
            a = set(range(row["reference"][0],row["reference"][1]+1))
            b = set(range(row["comparison"][0],row["comparison"][1]+1))
            self.assertEqual(row["overlap"],bool(a & b))
        self.assertFalse(interval_example(4,1)["overlap"])
        self.assertTrue(interval_example(4,3)["overlap"])

    def test_strict_teaching_domain(self):
        for a,b in [(True,1),(0,True),(1,1),(0,0),(4,4),(2.0,1)]:
            with self.assertRaises(ValueError):
                interval_example(a,b)

    def test_build_preflight_rejects_stale_or_missing_fixtures(self):
        with tempfile.TemporaryDirectory() as directory:
            root=Path(directory)
            (root/"lib").mkdir()
            path=root/"lib"/"measurement-agreement.json"
            with patch("build_hosted_or_export.build") as child:
                with self.assertRaises(RuntimeError):
                    qualified_build(root,["node"],{})
                child.assert_not_called()
                path.write_bytes(fixture_bytes()+b" ")
                with self.assertRaises(RuntimeError):
                    qualified_build(root,["node"],{})
                child.assert_not_called()
                path.write_bytes(fixture_bytes())
                self.assertTrue(verify_fixtures(root))
                child.return_value=7
                self.assertEqual(qualified_build(root,["node"],{}),7)
                child.assert_called_once_with(root,["node"],{})

    def test_committed_artifact(self):
        root=Path(__file__).resolve().parents[1]
        self.assertTrue(verify_fixtures(root))
        self.assertEqual(json.loads(fixture_bytes()),fixtures())


if __name__ == "__main__":
    unittest.main()
