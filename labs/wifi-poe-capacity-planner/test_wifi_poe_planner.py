import json
from pathlib import Path
import tempfile
import unittest

import plan_wifi_poe as mod

SAMPLE = Path(__file__).with_name("sample_input.json")


class WifiPoePlannerTests(unittest.TestCase):
    def test_sample_input_statuses_and_warnings(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.plan_wifi_poe(payload)
        by_id = {s["switch_id"]: s for s in report["switches"]}
        self.assertEqual(by_id["sw-fl1-bt-ok"]["status"], "PASS")
        self.assertEqual(by_id["sw-fl2-115v-warn"]["status"], "WARN")
        self.assertTrue(any("RADIO_FALLBACK_WARN" in f for f in by_id["sw-fl2-115v-warn"]["findings"]))
        self.assertTrue(any("THERMAL_DERATING" in f for f in by_id["sw-fl2-115v-warn"]["findings"]))
        self.assertEqual(by_id["sw-fl3-n1-fail"]["status"], "CRITICAL")
        self.assertTrue(any("N_PLUS_1_FAILOVER_DEFICIT" in f for f in by_id["sw-fl3-n1-fail"]["findings"]))
        self.assertEqual(by_id["sw-idf-af-bad"]["status"], "CRITICAL")
        self.assertTrue(any("RADIO_FALLBACK_CRITICAL" in f for f in by_id["sw-idf-af-bad"]["findings"]))
        self.assertTrue(any("SINGLE_PSU_NO_REDUNDANCY" in f for f in by_id["sw-idf-af-bad"]["findings"]))

    def test_thermal_derating_boundary_at_40c_vs_41c(self) -> None:
        base = {
            "switches": [
                {
                    "switch_id": "t40",
                    "poe_port_class": "802.3bt_60w",
                    "ambient_temp_c": 40,
                    "chassis_overhead_w": 200,
                    "max_poe_budget_w": 1500,
                    "psus": [{"watts_230v": 1000}, {"watts_230v": 1000}],
                    "ap_groups": [{"model": "CW9166", "count": 4}],
                },
                {
                    "switch_id": "t41",
                    "poe_port_class": "802.3bt_60w",
                    "ambient_temp_c": 41,
                    "chassis_overhead_w": 200,
                    "max_poe_budget_w": 1500,
                    "psus": [{"watts_230v": 1000}, {"watts_230v": 1000}],
                    "ap_groups": [{"model": "CW9166", "count": 4}],
                },
            ]
        }
        by_id = {s["switch_id"]: s for s in mod.plan_wifi_poe(base)["switches"]}
        self.assertEqual(by_id["t40"]["derating_factor"], 1.0)
        self.assertEqual(by_id["t40"]["status"], "PASS")
        self.assertLess(by_id["t41"]["derating_factor"], 1.0)
        self.assertEqual(by_id["t41"]["status"], "WARN")

    def test_exact_n_plus_1_boundary_passes(self) -> None:
        # 2x 1000W PSUs - 200W overhead = 800W N+1. 10x CW9166 (45W) + 350W non-AP = 800W exact.
        payload = {
            "switches": [
                {
                    "switch_id": "exact",
                    "poe_port_class": "802.3bt_60w",
                    "chassis_overhead_w": 200,
                    "max_poe_budget_w": 2000,
                    "non_ap_load_w": 350,
                    "psus": [{"watts_230v": 1000}, {"watts_230v": 1000}],
                    "ap_groups": [{"model": "CW9166", "count": 10}],
                }
            ]
        }
        sw = mod.plan_wifi_poe(payload)["switches"][0]
        self.assertEqual(sw["n_plus_1_headroom_w"], 0.0)
        self.assertEqual(sw["status"], "PASS")

    def test_115v_default_derating_when_watts_115v_omitted(self) -> None:
        payload = {
            "switches": [
                {
                    "switch_id": "v115",
                    "poe_port_class": "802.3bt_60w",
                    "input_voltage_v": 115,
                    "chassis_overhead_w": 200,
                    "max_poe_budget_w": 2000,
                    "psus": [{"watts_230v": 1000}, {"watts_230v": 1000}],
                    "ap_groups": [{"model": "CW9176", "count": 5}],
                }
            ]
        }
        sw = mod.plan_wifi_poe(payload)["switches"][0]
        # 1000*0.79 = 790W per PSU -> nominal = 1580-200=1380W, N+1 = 790-200=590W
        self.assertEqual(sw["nominal_budget_w"], 1380.0)
        self.assertEqual(sw["n_plus_1_budget_w"], 590.0)

    def test_malformed_inputs_rejected(self) -> None:
        bad_inputs = [
            "not-a-dict",
            {"switches": []},
            {"switches": [{"switch_id": "bad", "poe_port_class": "802.9zz", "max_poe_budget_w": 100, "psus": [{"watts_230v": 500}], "ap_groups": []}]},
            {"switches": [{"switch_id": "bad", "poe_port_class": "802.3bt_60w", "input_voltage_v": 48, "max_poe_budget_w": 100, "psus": [{"watts_230v": 500}], "ap_groups": []}]},
            {"switches": [{"switch_id": "bad", "poe_port_class": "802.3bt_60w", "max_poe_budget_w": 100, "psus": [{"watts_230v": 500}], "ap_groups": [{"model": "AP-999", "count": 2}]}]},
            {"switches": [{"switch_id": "bad", "poe_port_class": "802.3bt_60w", "max_poe_budget_w": 100, "psus": [{"watts_230v": 500}], "ap_groups": [{"model": "CW9178", "count": 0}]}]},
        ]
        for case in bad_inputs:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.plan_wifi_poe(case)

    def test_cli_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "poe.json"
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--format", "json", "--out", str(out)]), 2)
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--format", "md", "--fail-on", "none", "--out", str(Path(tmp) / "poe.md")]), 0)
            self.assertEqual(mod.main(["--input", str(Path(tmp) / "nope.json")]), 1)


if __name__ == "__main__":
    unittest.main()
