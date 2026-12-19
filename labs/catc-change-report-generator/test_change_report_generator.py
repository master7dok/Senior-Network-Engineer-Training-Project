import json
import unittest
from pathlib import Path

from generate_change_report import evaluate_change_evidence


class TestChangeReportGenerator(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_catches_post_upgrade_lacp_leg_loss(self):
        res = evaluate_change_evidence(self.data)
        self.assertEqual(res["gate_decision"], "ROLLBACK_REQUIRED")
        self.assertEqual(res["verified_count"], 1)
        self.assertEqual(res["regression_count"], 1)

    def test_detects_missing_post_snapshot_after_timeout(self):
        d = {"pre_snapshots": [{"hostname": "SW-LOST", "ospfFull": 2}], "post_snapshots": []}
        res = evaluate_change_evidence(d)
        self.assertEqual(res["regressions"][0]["issue"], "MISSING_POST_SNAPSHOT")


if __name__ == "__main__":
    unittest.main()
