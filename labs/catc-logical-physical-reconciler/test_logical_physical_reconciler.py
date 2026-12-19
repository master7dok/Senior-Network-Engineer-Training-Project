import json
import unittest
from pathlib import Path

from reconcile_logical_physical import expand_logical_inventory


class TestLogicalPhysicalReconciler(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_expands_stacks_and_flags_duplicate_and_member_mismatch(self):
        res = expand_logical_inventory(self.data["devices"])
        self.assertEqual(res["logical_count"], 3)
        self.assertEqual(res["physical_chassis_count"], 6)
        types = {a["type"] for a in res["anomalies"]}
        self.assertIn("DUPLICATE_SERIAL", types)
        self.assertIn("STACK_MEMBER_COUNT_MISMATCH", types)
        self.assertIn("PARTIAL_OR_UNMANAGED", types)

    def test_handles_null_serials_without_crash(self):
        res = expand_logical_inventory([{"hostname": "UNREACH-1", "serialNumber": None, "platformId": None, "collectionStatus": "Unreachable"}])
        self.assertEqual(res["physical_chassis_count"], 0)
        self.assertIn("MISSING_SERIAL", {a["type"] for a in res["anomalies"]})

    def test_rejects_non_list_input(self):
        with self.assertRaises(ValueError):
            expand_logical_inventory({"bad": "type"})  # type: ignore[arg-type]


if __name__ == "__main__":
    unittest.main()
