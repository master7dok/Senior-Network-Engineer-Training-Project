#!/usr/bin/env python3
"""Unit tests for evpn-bum-replication."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import analyze_bum_replication  # noqa: E402


class TestEvpnBumReplication(unittest.TestCase):
    def test_clean_ingress_replication_passes(self) -> None:
        data = {
            "source_vtep": "192.0.2.11",
            "l2vnis": [
                {
                    "vni": 10010,
                    "mode": "ingress-replication",
                    "expected_nve_peers": ["192.0.2.12", "192.0.2.13"],
                    "imet_peers": ["192.0.2.12", "192.0.2.13"],
                    "bum_pps": 100,
                }
            ],
        }
        report = analyze_bum_replication.analyze_bum_replication(data)
        self.assertEqual(report["status"], "PASS")
        model = report["vni_models"][0]
        self.assertEqual(model["headend_packets_per_bum"], 2)
        self.assertEqual(model["actual_headend_pps"], 200.0)
        self.assertEqual(model["headend_bandwidth_savings_pct"], 0.0)

    def test_clean_underlay_multicast_single_oif_passes_and_saves_bandwidth(self) -> None:
        data = {
            "source_vtep": "192.0.2.11",
            "l2vnis": [
                {
                    "vni": 10020,
                    "mode": "underlay-multicast",
                    "mcast_group": "239.1.1.20",
                    "pim_oif_count": 1,
                    "expected_nve_peers": ["192.0.2.12", "192.0.2.13", "192.0.2.14", "192.0.2.15"],
                    "bum_pps": 250,
                }
            ],
        }
        report = analyze_bum_replication.analyze_bum_replication(data)
        self.assertEqual(report["status"], "PASS")
        model = report["vni_models"][0]
        self.assertEqual(model["headend_packets_per_bum"], 1)
        self.assertEqual(model["ir_baseline_headend_pps"], 1000.0)
        self.assertEqual(model["actual_headend_pps"], 250.0)
        self.assertEqual(model["headend_bandwidth_savings_pct"], 75.0)

    def test_missing_type3_imet_peer_triggers_silent_bum_blackhole(self) -> None:
        data = {
            "l2vnis": [
                {
                    "vni": 10010,
                    "mode": "ingress-replication",
                    "expected_nve_peers": ["192.0.2.12", "192.0.2.13"],
                    "imet_peers": ["192.0.2.12"],
                    "bum_pps": 50,
                }
            ]
        }
        report = analyze_bum_replication.analyze_bum_replication(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["SILENT_BUM_BLACKHOLE"], 1)
        self.assertEqual(report["vni_models"][0]["missing_peers"], ["192.0.2.13"])

    def test_orphan_imet_peer_only_returns_warn(self) -> None:
        data = {
            "l2vnis": [
                {
                    "vni": 10010,
                    "mode": "ingress-replication",
                    "expected_nve_peers": ["192.0.2.12"],
                    "imet_peers": ["192.0.2.12", "192.0.2.99"],
                    "bum_pps": 50,
                }
            ]
        }
        report = analyze_bum_replication.analyze_bum_replication(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["category_counts"]["ORPHAN_PEER_MISS"], 1)
        self.assertEqual(report["vni_models"][0]["orphan_peers"], ["192.0.2.99"])

    def test_underlay_multicast_zero_pim_oif_and_group_mismatch_fail(self) -> None:
        data = {
            "l2vnis": [
                {
                    "vni": 10030,
                    "mode": "underlay-multicast",
                    "mcast_group": "239.1.1.30",
                    "pim_oif_count": 0,
                    "expected_nve_peers": ["192.0.2.12"],
                    "peer_mcast_groups": {"192.0.2.12": "239.1.1.99"},
                    "bum_pps": 10,
                }
            ]
        }
        report = analyze_bum_replication.analyze_bum_replication(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["SILENT_BUM_BLACKHOLE"], 1)
        self.assertEqual(report["summary"]["category_counts"]["MCAST_GROUP_MISMATCH"], 1)

    def test_negative_counts_and_unicast_mcast_group_rejected(self) -> None:
        neg_pps = {
            "l2vnis": [
                {
                    "vni": 10010,
                    "mode": "ingress-replication",
                    "expected_nve_peers": ["192.0.2.12"],
                    "imet_peers": ["192.0.2.12"],
                    "bum_pps": -5,
                }
            ]
        }
        with self.assertRaises(ValueError):
            analyze_bum_replication.analyze_bum_replication(neg_pps)

        neg_oif = {
            "l2vnis": [
                {
                    "vni": 10020,
                    "mode": "underlay-multicast",
                    "mcast_group": "239.1.1.20",
                    "pim_oif_count": -1,
                    "expected_nve_peers": ["192.0.2.12"],
                }
            ]
        }
        with self.assertRaises(ValueError):
            analyze_bum_replication.analyze_bum_replication(neg_oif)

        bad_mcast = {
            "l2vnis": [
                {
                    "vni": 10020,
                    "mode": "underlay-multicast",
                    "mcast_group": "10.0.0.1",
                    "pim_oif_count": 1,
                    "expected_nve_peers": ["192.0.2.12"],
                }
            ]
        }
        with self.assertRaises(ValueError):
            analyze_bum_replication.analyze_bum_replication(bad_mcast)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "analyze_bum_replication.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        counts = payload["summary"]["category_counts"]
        self.assertEqual(counts["SILENT_BUM_BLACKHOLE"], 2)
        self.assertEqual(counts["ORPHAN_PEER_MISS"], 1)
        self.assertEqual(counts["MCAST_GROUP_MISMATCH"], 1)


if __name__ == "__main__":
    unittest.main()
