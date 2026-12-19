import json
import unittest
from pathlib import Path

from normalize_catc_aruba import normalize_inventories


class TestArubaCentralNormalizer(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_unifies_cisco_stack_and_aruba_vsx_physical_counts(self):
        res = normalize_inventories(self.data["catalyst_center"], self.data["aruba_central"])
        self.assertEqual(res["logical_total"], 3)
        self.assertEqual(res["physical_chassis_total"], 4)
        self.assertEqual(res["cisco_count"], 1)
        self.assertEqual(res["aruba_count"], 2)

    def test_handles_null_serial_and_malformed_rows(self):
        res = normalize_inventories([{"hostname": None}], [{"name": "AP1", "serial": None, "status": "Up"}])
        self.assertEqual(res["warning_count"], 1)
        self.assertEqual(res["records"][0]["serials"], [])


if __name__ == "__main__":
    unittest.main()
