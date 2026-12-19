#!/usr/bin/env python3
"""Unit tests for Wi-Fi Client Roaming Analyzer."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from analyze_roaming import analyze_roaming, main


def _ev(**overrides):
    base = {
        "client_mac": "02:aa:00:00:00:01",
        "device_class": "voip",
        "timestamp_ms": 1000,
        "from_ap": "AP-1",
        "to_ap": "AP-2",
        "from_rssi_dbm": -68,
        "to_rssi_dbm": -60,
        "roam_duration_ms": 45,
        "auth_method": "802.1X",
        "ft_80211r": True,
        "status": "SUCCESS",
    }
    base.update(overrides)
    return base


class TestRoamingAnalyzer(unittest.TestCase):
    def test_clean_ft_roam_within_sla(self) -> None:
        report = analyze_roaming({"events": [_ev()]})
        self.assertEqual(report["summary"]["total_findings_count"], 0)
        self.assertEqual(report["clients"][0]["roam_ms_stats"]["p95_nearest_rank"], 45.0)

    def test_sticky_client_and_boundary(self) -> None:
        payload = {
            "events": [
                _ev(timestamp_ms=1000, from_rssi_dbm=-78, to_rssi_dbm=-66),  # exact sticky boundary
                _ev(timestamp_ms=20000, from_rssi_dbm=-77, to_rssi_dbm=-66),  # just above threshold
            ]
        }
        report = analyze_roaming(payload)
        self.assertEqual(report["summary"]["sticky_event_count"], 1)

    def test_ping_pong_inside_and_outside_window(self) -> None:
        payload = {
            "events": [
                _ev(timestamp_ms=1000, from_ap="AP-A", to_ap="AP-B"),
                _ev(timestamp_ms=11000, from_ap="AP-B", to_ap="AP-A"),  # exact 10000ms boundary -> ping-pong
                _ev(timestamp_ms=30000, from_ap="AP-A", to_ap="AP-B"),  # 19000ms later -> ok
            ]
        }
        report = analyze_roaming(payload)
        self.assertEqual(report["summary"]["ping_pong_count"], 1)

    def test_voip_vs_agv_sla_and_failed_roam(self) -> None:
        payload = {
            "events": [
                _ev(client_mac="02:aa:00:00:00:11", device_class="agv", roam_duration_ms=101, ft_80211r=False),
                _ev(client_mac="02:aa:00:00:00:22", device_class="voip", roam_duration_ms=150, status="SUCCESS"),  # exact OK
                _ev(client_mac="02:aa:00:00:00:33", device_class="voip", roam_duration_ms=50, status="DEAUTH"),
            ]
        }
        report = analyze_roaming(payload)
        self.assertEqual(report["summary"]["sla_breach_count"], 1)
        self.assertEqual(report["summary"]["failed_roam_count"], 1)
        sla_finding = [f for f in report["findings"] if f["type"] == "SLA_BREACH"][0]
        self.assertIn("note", sla_finding)

    def test_out_of_order_sorting_and_p95(self) -> None:
        events = [
            _ev(timestamp_ms=2000, from_ap="AP-B", to_ap="AP-A", roam_duration_ms=10),
            _ev(timestamp_ms=1000, from_ap="AP-A", to_ap="AP-B", roam_duration_ms=100),
            _ev(timestamp_ms=40000, from_ap="AP-A", to_ap="AP-C", roam_duration_ms=30),
        ]
        report = analyze_roaming({"events": events})
        self.assertEqual(report["summary"]["ping_pong_count"], 1)
        self.assertEqual(report["clients"][0]["roam_ms_stats"]["p95_nearest_rank"], 100.0)

    def test_malformed_inputs(self) -> None:
        with self.assertRaises(ValueError):
            analyze_roaming({"events": "bad"})
        with self.assertRaises(ValueError):
            analyze_roaming({"events": [_ev(client_mac="ZZ:ZZ:ZZ:ZZ:ZZ:ZZ")]})
        with self.assertRaises(ValueError):
            analyze_roaming({"events": [_ev(roam_duration_ms=-5)]})
        with self.assertRaises(ValueError):
            analyze_roaming({"events": [_ev(from_rssi_dbm=10)]})
        with self.assertRaises(ValueError):
            analyze_roaming({"events": [_ev(status="MYSTERY")]})

    def test_empty_events_and_cli_exit_codes(self) -> None:
        empty = analyze_roaming({"events": []})
        self.assertEqual(empty["summary"]["client_count"], 0)
        self.assertEqual(empty["summary"]["total_findings_count"], 0)

        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)
        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps({"events": [_ev()]}), encoding="utf-8")
            self.assertEqual(main(["--input", str(clean)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "missing.json")]), 2)


if __name__ == "__main__":
    unittest.main()
