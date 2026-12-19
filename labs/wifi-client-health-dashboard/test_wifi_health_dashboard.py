import json
from pathlib import Path
import tempfile
import unittest

import build_wifi_health_dashboard as mod

SAMPLE = Path(__file__).with_name("sample_input.json")


class WifiHealthDashboardTests(unittest.TestCase):
    def test_sample_aggregates_and_ranks_degraded_aps_and_sites(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.build_dashboard(payload, top_n=3)
        self.assertEqual(report["global_kpis"]["total_sites"], 4)
        self.assertEqual(report["global_kpis"]["total_aps"], 6)
        self.assertEqual(report["global_kpis"]["total_clients"], 184)
        self.assertEqual(len(report["top_degraded_aps"]), 3)
        # Worst AP should be FRA-AP-01 (critical multi-domain degradation)
        worst = report["top_degraded_aps"][0]
        self.assertEqual(worst["ap_name"], "FRA-AP-01")
        self.assertIn("RF_CONTENTION_RETRIES", worst["domain_hint"])
        lon_ap = next(a for a in report["top_degraded_aps"] if a["ap_name"] == "LON-AP-01")
        self.assertIn("WIRED_UPLINK", lon_ap["domain_hint"])

    def test_zero_client_ap_does_not_divide_by_zero(self) -> None:
        payload = {
            "ap_metrics": [
                {"ap_name": "IDLE-AP", "site_id": "S1", "client_count": 0, "onboarding_success_pct": 100, "onboarding_avg_ms": 0, "roam_success_pct": 100, "roam_avg_ms": 0, "retry_rate_pct": 0, "channel_util_pct": 5, "wired_uplink_health_pct": 100},
            ]
        }
        report = mod.build_dashboard(payload)
        self.assertEqual(report["global_kpis"]["composite_health_score"], 100.0)
        self.assertEqual(report["global_kpis"]["status"], "HEALTHY")

    def test_threshold_boundaries_exact_values_do_not_flag_issue(self) -> None:
        payload = {
            "ap_metrics": [
                {"ap_name": "BND-AP", "site_id": "S1", "client_count": 10, "onboarding_success_pct": 97.0, "onboarding_avg_ms": 250, "roam_success_pct": 98.0, "roam_avg_ms": 40, "retry_rate_pct": 20.0, "channel_util_pct": 50, "wired_uplink_health_pct": 99.0},
            ]
        }
        ap = mod.build_dashboard(payload)["top_degraded_aps"][0]
        self.assertEqual(ap["domain_hint"], "NONE")

    def test_weighted_average_prioritizes_busy_ap(self) -> None:
        payload = {
            "ap_metrics": [
                {"ap_name": "BUSY", "site_id": "S1", "client_count": 90, "onboarding_success_pct": 90.0, "onboarding_avg_ms": 500, "roam_success_pct": 90.0, "roam_avg_ms": 100, "retry_rate_pct": 10.0, "channel_util_pct": 50, "wired_uplink_health_pct": 100.0},
                {"ap_name": "LIGHT", "site_id": "S1", "client_count": 10, "onboarding_success_pct": 100.0, "onboarding_avg_ms": 100, "roam_success_pct": 100.0, "roam_avg_ms": 20, "retry_rate_pct": 10.0, "channel_util_pct": 10, "wired_uplink_health_pct": 100.0},
            ]
        }
        site = mod.build_dashboard(payload)["sites"][0]
        self.assertEqual(site["onboarding_success_pct"], 91.0)

    def test_malformed_inputs_raise_value_error(self) -> None:
        bad = [
            "bad",
            {"ap_metrics": []},
            {"ap_metrics": [{"ap_name": "A1", "site_id": "S1", "client_count": -1, "onboarding_success_pct": 99, "onboarding_avg_ms": 100, "roam_success_pct": 99, "roam_avg_ms": 30, "retry_rate_pct": 5, "channel_util_pct": 20, "wired_uplink_health_pct": 100}]},
            {"ap_metrics": [{"ap_name": "A1", "site_id": "S1", "client_count": 5, "onboarding_success_pct": 105, "onboarding_avg_ms": 100, "roam_success_pct": 99, "roam_avg_ms": 30, "retry_rate_pct": 5, "channel_util_pct": 20, "wired_uplink_health_pct": 100}]},
        ]
        for case in bad:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.build_dashboard(case)

    def test_cli_outputs_and_fail_flag(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out_json = Path(tmp) / "dash.json"
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--format", "json", "--out", str(out_json)]), 0)
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--fail-on-critical", "--out", str(Path(tmp) / "d.md")]), 2)
            self.assertEqual(mod.main(["--input", str(Path(tmp) / "missing.json")]), 1)


if __name__ == "__main__":
    unittest.main()
