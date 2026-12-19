import json
import unittest
from pathlib import Path

from build_capacity_dashboard import build_capacity_metrics


class TestCapacityDashboardBuilder(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_catches_port_and_endpoint_breach_on_standard_appliance(self):
        res = build_capacity_metrics(self.data)
        self.assertEqual(len(res["breaches"]), 2)  # 84k > 48k ports and 32k > 25k endpoints despite 4k <= 5k devices!
        self.assertEqual(res["low_poe_sites"], ["PL-S01-MFG"])

    def test_large_appliance_fits_cleanly(self):
        d = dict(self.data)
        d["appliance_sku"] = "DN3-HW-APL-L"
        res = build_capacity_metrics(d)
        self.assertEqual(res["breaches"], [])


if __name__ == "__main__":
    unittest.main()
