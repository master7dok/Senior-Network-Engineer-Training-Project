import json
import unittest
from pathlib import Path

from analyze_swim_compliance import analyze_firmware_compliance


class TestSwimComplianceAnalyzer(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_honors_ot_site_exception_and_quarantines_partial(self):
        res = analyze_firmware_compliance(self.data)
        self.assertEqual(res["compliant_count"], 1)  # PL-S01-MFG IE-3400 exception matched
        self.assertEqual(res["non_compliant_count"], 1)  # DE-S07-RND 17.6.5
        self.assertEqual(res["stale_hold_count"], 1)  # MX-S40 partial null

    def test_flags_unknown_pid_safely(self):
        d = dict(self.data)
        d["devices"] = [{"hostname": "UNK-1", "platformId": "NEXUS-3548", "softwareVersion": "9.3", "collectionStatus": "Managed"}]
        res = analyze_firmware_compliance(d)
        self.assertEqual(res["unknown_pid_count"], 1)

    def test_rejects_bad_schema(self):
        with self.assertRaises(ValueError):
            analyze_firmware_compliance({"devices": "bad"})


if __name__ == "__main__":
    unittest.main()
