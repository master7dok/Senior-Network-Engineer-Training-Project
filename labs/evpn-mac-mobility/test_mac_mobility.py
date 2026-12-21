#!/usr/bin/env python3
"""Unit tests for evpn-mac-mobility."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import analyze_mac_mobility  # noqa: E402


def _event(
    event_id: str,
    vtep: str,
    seq: int,
    timestamp: str | None,
    *,
    mac: str = "02:00:00:10:00:01",
    vni: int = 10010,
    sticky: bool = False,
    garp: bool = False,
) -> dict:
    return {
        "event_id": event_id,
        "vni": vni,
        "mac": mac,
        "ip": "10.10.10.10",
        "vtep": vtep,
        "seq": seq,
        "timestamp": timestamp,
        "sticky": sticky,
        "garp": garp,
    }


class TestEvpnMacMobility(unittest.TestCase):
    def test_normal_vmotion_passes(self) -> None:
        data = {
            "fabric_name": "CLEAN-MOBILITY",
            "events": [
                _event("e1", "192.0.2.11", 0, "2026-04-01T10:00:00Z"),
                _event("e2", "192.0.2.12", 1, "2026-04-01T10:02:00Z", garp=True),
            ],
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["classification_counts"]["INITIAL_LEARN"], 1)
        self.assertEqual(report["summary"]["classification_counts"]["NORMAL_VMOTION"], 1)

    def test_stale_remote_cache_equal_or_lower_seq_warns(self) -> None:
        data = {
            "events": [
                _event("e1", "192.0.2.11", 0, "2026-04-01T10:00:00Z"),
                _event("e2", "192.0.2.12", 1, "2026-04-01T10:01:00Z"),
                _event("e3-eq", "192.0.2.13", 1, "2026-04-01T10:01:10Z"),
                _event("e4-low", "192.0.2.11", 0, "2026-04-01T10:01:20Z"),
            ]
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["classification_counts"]["STALE_REMOTE_CACHE"], 2)

    def test_duplicate_mac_freeze_boundary_at_threshold(self) -> None:
        # Threshold 3 moves within 60s -> 3rd VTEP change triggers DUPLICATE_MAC_FREEZE
        data = {
            "policy": {"dup_move_threshold": 3, "dup_window_seconds": 60},
            "events": [
                _event("e0", "192.0.2.11", 0, "2026-04-01T10:00:00Z"),
                _event("e1", "192.0.2.12", 1, "2026-04-01T10:00:10Z"),
                _event("e2", "192.0.2.11", 2, "2026-04-01T10:00:20Z"),
                _event("e3", "192.0.2.12", 3, "2026-04-01T10:00:30Z"),
            ],
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["classification_counts"]["NORMAL_VMOTION"], 2)
        self.assertEqual(report["summary"]["classification_counts"]["DUPLICATE_MAC_FREEZE"], 1)
        self.assertTrue(report["mac_summaries"][0]["frozen"])

    def test_moves_spread_outside_window_do_not_freeze(self) -> None:
        # 3 moves spread 100s apart with 60s window -> never >= 3 in window
        data = {
            "policy": {"dup_move_threshold": 3, "dup_window_seconds": 60},
            "events": [
                _event("e0", "192.0.2.11", 0, "2026-04-01T10:00:00Z"),
                _event("e1", "192.0.2.12", 1, "2026-04-01T10:01:40Z"),
                _event("e2", "192.0.2.11", 2, "2026-04-01T10:03:20Z"),
                _event("e3", "192.0.2.12", 3, "2026-04-01T10:05:00Z"),
            ],
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["classification_counts"]["DUPLICATE_MAC_FREEZE"], 0)
        self.assertEqual(report["summary"]["classification_counts"]["NORMAL_VMOTION"], 3)

    def test_sticky_conflict_detected_across_vteps(self) -> None:
        data = {
            "events": [
                _event("e1", "192.0.2.11", 0, "2026-04-01T10:00:00Z", sticky=True),
                _event("e2", "192.0.2.12", 1, "2026-04-01T10:00:05Z", sticky=False),
            ]
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["classification_counts"]["STICKY_CONFLICT"], 1)

    def test_missing_and_out_of_order_timestamps_flagged_without_crash(self) -> None:
        data = {
            "events": [
                _event("e1", "192.0.2.11", 0, "2026-04-01T10:02:00Z"),
                _event("e2-ooo", "192.0.2.12", 1, "2026-04-01T10:01:00Z"),
                _event("e3-null", "192.0.2.12", 1, None),
            ]
        }
        report = analyze_mac_mobility.analyze_mac_mobility(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["timestamp_anomalies"], 2)

    def test_invalid_mac_or_negative_seq_raises_value_error(self) -> None:
        bad_mac = {"events": [_event("e1", "192.0.2.11", 0, "2026-04-01T10:00:00Z", mac="zz:zz:zz:00:00:01")]}
        with self.assertRaises(ValueError):
            analyze_mac_mobility.analyze_mac_mobility(bad_mac)

        bad_seq = {"events": [_event("e1", "192.0.2.11", -1, "2026-04-01T10:00:00Z")]}
        with self.assertRaises(ValueError):
            analyze_mac_mobility.analyze_mac_mobility(bad_seq)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "analyze_mac_mobility.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        counts = payload["summary"]["classification_counts"]
        self.assertEqual(counts["NORMAL_VMOTION"], 5)
        self.assertEqual(counts["STALE_REMOTE_CACHE"], 1)
        self.assertEqual(counts["STICKY_CONFLICT"], 1)
        self.assertEqual(counts["DUPLICATE_MAC_FREEZE"], 1)
        self.assertEqual(payload["summary"]["timestamp_anomalies"], 1)


if __name__ == "__main__":
    unittest.main()
