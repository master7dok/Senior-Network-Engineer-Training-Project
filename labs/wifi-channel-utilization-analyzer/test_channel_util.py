#!/usr/bin/env python3
"""Unit tests for Wi-Fi Channel Utilization Analyzer."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from analyze_channel_util import analyze_channel_utilization, main


def _radio(**overrides):
    base = {
        "ap_name": "AP-TEST-01",
        "band": "5GHz",
        "channel": 36,
        "channel_width_mhz": 40,
        "is_dfs": False,
        "total_util_pct": 15.0,
        "tx_util_pct": 5.0,
        "rx_own_pct": 5.0,
        "cci_pct": 3.0,
        "aci_pct": 1.0,
        "non_wifi_pct": 1.0,
        "noise_floor_dbm": -95,
        "dfs_radar_events_24h": 0,
        "dfs_channel_changes_24h": 0,
        "client_count": 5,
    }
    base.update(overrides)
    return base


class TestChannelUtilAnalyzer(unittest.TestCase):
    def test_healthy_baseline(self) -> None:
        report = analyze_channel_utilization({"radios": [_radio()]})
        self.assertEqual(report["summary"]["ok_count"], 1)
        self.assertEqual(report["summary"]["actionable_findings_count"], 0)
        self.assertEqual(report["radios"][0]["dfs"]["impact"], "NONE")

    def test_dominant_interference_drivers(self) -> None:
        payload = {
            "radios": [
                _radio(ap_name="AP-CCI", total_util_pct=65.0, cci_pct=61.0, aci_pct=1.0, non_wifi_pct=1.0, tx_util_pct=1.0, rx_own_pct=1.0),
                _radio(ap_name="AP-ACI", total_util_pct=65.0, cci_pct=2.0, aci_pct=55.0, non_wifi_pct=1.0, tx_util_pct=3.0, rx_own_pct=4.0),
                _radio(ap_name="AP-NONWIFI", total_util_pct=70.0, cci_pct=2.0, aci_pct=2.0, non_wifi_pct=60.0, tx_util_pct=3.0, rx_own_pct=3.0),
            ]
        }
        report = analyze_channel_utilization(payload)
        by_name = {r["ap_name"]: r for r in report["radios"]}
        self.assertEqual(by_name["AP-CCI"]["dominant_driver"], "CCI")
        self.assertEqual(by_name["AP-CCI"]["severity"], "CONGESTED")
        self.assertEqual(by_name["AP-ACI"]["dominant_driver"], "ACI")
        self.assertEqual(by_name["AP-NONWIFI"]["dominant_driver"], "NON_WIFI")
        self.assertEqual(by_name["AP-NONWIFI"]["severity"], "CRITICAL")

    def test_dfs_radar_impact_escalation(self) -> None:
        payload = {
            "radios": [
                _radio(ap_name="AP-DFS-MOD", channel=52, is_dfs=True, dfs_radar_events_24h=1, dfs_channel_changes_24h=1),
                _radio(ap_name="AP-DFS-HIGH", channel=100, is_dfs=True, dfs_radar_events_24h=3, dfs_channel_changes_24h=4),
            ]
        }
        report = analyze_channel_utilization(payload)
        by_name = {r["ap_name"]: r for r in report["radios"]}
        self.assertEqual(by_name["AP-DFS-MOD"]["dfs"]["impact"], "MODERATE")
        self.assertEqual(by_name["AP-DFS-HIGH"]["dfs"]["impact"], "HIGH_CAC_DISRUPTION")
        self.assertEqual(report["summary"]["high_dfs_disruption_count"], 1)

    def test_utilization_sum_warning_and_dfs_flag_mismatch(self) -> None:
        radio = _radio(total_util_pct=90.0, tx_util_pct=5.0, rx_own_pct=5.0, cci_pct=5.0, aci_pct=0.0, non_wifi_pct=0.0, is_dfs=False, dfs_radar_events_24h=1)
        report = analyze_channel_utilization({"radios": [radio]})
        self.assertEqual(report["summary"]["data_warning_count"], 2)

    def test_malformed_inputs(self) -> None:
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": "invalid"})
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": [_radio(cci_pct=105.0)]})
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": [_radio(cci_pct=True)]})
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": [_radio(non_wifi_pct=float("nan"))]})
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": [_radio(band="900MHz")]})
        with self.assertRaises(ValueError):
            analyze_channel_utilization({"radios": [_radio(channel_width_mhz=30)]})

    def test_boundary_idle_and_saturated_radios(self) -> None:
        idle = _radio(total_util_pct=0.0, tx_util_pct=0.0, rx_own_pct=0.0, cci_pct=0.0, aci_pct=0.0, non_wifi_pct=0.0)
        sat = _radio(total_util_pct=100.0, tx_util_pct=0.0, rx_own_pct=0.0, cci_pct=100.0, aci_pct=100.0, non_wifi_pct=100.0)
        report = analyze_channel_utilization({"radios": [idle, sat]})
        self.assertEqual(report["radios"][0]["dominant_driver"], "IDLE")
        self.assertEqual(report["radios"][0]["interference_score"], 0.0)
        self.assertEqual(report["radios"][1]["interference_score"], 100.0)

    def test_cli_exit_codes(self) -> None:
        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)
        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps({"radios": [_radio()]}), encoding="utf-8")
            self.assertEqual(main(["--input", str(clean)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "nope.json")]), 2)


if __name__ == "__main__":
    unittest.main()
