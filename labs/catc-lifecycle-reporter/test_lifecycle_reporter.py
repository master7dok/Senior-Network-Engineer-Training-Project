import json
import unittest
from pathlib import Path

from generate_lifecycle_report import evaluate_lifecycle


class TestLifecycleReporter(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_classifies_supported_eosw_and_past_ldos(self):
        res = evaluate_lifecycle(self.data)
        self.assertEqual(res["counts"]["SUPPORTED"], 1)
        self.assertEqual(res["counts"]["LDOS_CRITICAL"], 1)
        self.assertEqual(res["counts"]["EOSW_PLANNING"], 1)

    def test_handles_null_platform_id(self):
        d = dict(self.data)
        d["devices"] = [{"hostname": "BAD-1", "platformId": None}]
        res = evaluate_lifecycle(d)
        self.assertEqual(res["counts"]["UNKNOWN_MODEL"], 1)


if __name__ == "__main__":
    unittest.main()
