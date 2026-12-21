#!/usr/bin/env python3
"""Unit tests for nexus-lacp-analyzer."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import analyze_lacp_bundles  # noqa: E402


class TestNexusLacpAnalyzer(unittest.TestCase):
    def test_healthy_lacp_bundle_with_balanced_l4_flows(self) -> None:
        data = {
            "device_name": "n9k-clean",
            "port_channels": [{
                "port_channel": "Po1",
                "reported_oper_state": "UP",
                "local_mode": "active",
                "partner_mode": "802.3ad",
                "min_links": 2,
                "suspend_individual": True,
                "hash_algorithm": "src-dst-ip-l4port",
                "members": [
                    {"interface": "Eth1/1", "flag": "P", "speed_gbps": 25},
                    {"interface": "Eth1/2", "flag": "P", "speed_gbps": 25},
                ],
                "sample_flows": [
                    {"src_ip": "10.1.1.1", "dst_ip": "10.2.2.2", "proto": "tcp", "src_port": 1001, "dst_port": 443, "mbps": 100},
                    {"src_ip": "10.1.1.2", "dst_ip": "10.2.2.3", "proto": "tcp", "src_port": 1002, "dst_port": 443, "mbps": 100},
                    {"src_ip": "10.1.1.3", "dst_ip": "10.2.2.4", "proto": "tcp", "src_port": 1003, "dst_port": 8443, "mbps": 100},
                    {"src_ip": "10.1.1.4", "dst_ip": "10.2.2.5", "proto": "tcp", "src_port": 1004, "dst_port": 9000, "mbps": 100},
                ],
            }],
        }
        report = analyze_lacp_bundles.analyze_lacp_bundles(data)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["port_channels"][0]["active_gbps"], 50.0)
        self.assertEqual(report["port_channels"][0]["negotiation_status"], "NEGOTIATED")

    def test_passive_passive_and_mode_on_mismatches_are_critical(self) -> None:
        data = {
            "port_channels": [
                {
                    "port_channel": "Po-PP",
                    "local_mode": "passive",
                    "partner_mode": "passive",
                    "members": [{"interface": "Eth1/1", "flag": "s", "speed_gbps": 10}],
                },
                {
                    "port_channel": "Po-ON",
                    "local_mode": "on",
                    "partner_mode": "active",
                    "members": [{"interface": "Eth1/2", "flag": "s", "speed_gbps": 10}],
                },
            ]
        }
        report = analyze_lacp_bundles.analyze_lacp_bundles(data)
        self.assertEqual(report["status"], "CRITICAL")
        codes_pp = {f["code"] for f in report["port_channels"][0]["findings"]}
        codes_on = {f["code"] for f in report["port_channels"][1]["findings"]}
        self.assertIn("PASSIVE_PASSIVE_DEADLOCK", codes_pp)
        self.assertIn("MEMBER_SUSPENDED_S", codes_pp)
        self.assertIn("MODE_ON_LACP_MISMATCH", codes_on)

    def test_linux_active_backup_and_individual_i_fallback(self) -> None:
        data = {
            "port_channels": [{
                "port_channel": "Po-LINUX",
                "local_mode": "active",
                "partner_mode": "active-backup",
                "min_links": 1,
                "suspend_individual": False,
                "members": [
                    {"interface": "Eth1/1", "flag": "I", "speed_gbps": 25},
                    {"interface": "Eth1/2", "flag": "D", "speed_gbps": 25},
                ],
            }]
        }
        report = analyze_lacp_bundles.analyze_lacp_bundles(data)
        self.assertEqual(report["status"], "CRITICAL")
        codes = {f["code"] for f in report["port_channels"][0]["findings"]}
        self.assertIn("LINUX_ACTIVE_BACKUP_MISMATCH", codes)
        self.assertIn("INDIVIDUAL_FALLBACK_I", codes)

    def test_min_links_cutoff_boundary(self) -> None:
        # Exactly at min_links (2 of 3 up) -> WARN (degraded + non-power-of-2), still UP
        at_min = analyze_lacp_bundles.analyze_lacp_bundles({
            "port_channels": [{
                "port_channel": "Po-BOUND",
                "local_mode": "active",
                "partner_mode": "active",
                "min_links": 2,
                "members": [
                    {"interface": "Eth1/1", "flag": "P", "speed_gbps": 25},
                    {"interface": "Eth1/2", "flag": "P", "speed_gbps": 25},
                    {"interface": "Eth1/3", "flag": "D", "speed_gbps": 25},
                ],
            }]
        })
        self.assertEqual(at_min["status"], "WARN")
        self.assertEqual(at_min["port_channels"][0]["effective_oper_state"], "UP")

        # 1 of 3 up < min_links=2 -> CRITICAL, DOWN
        below_min = analyze_lacp_bundles.analyze_lacp_bundles({
            "port_channels": [{
                "port_channel": "Po-BOUND",
                "local_mode": "active",
                "partner_mode": "active",
                "min_links": 2,
                "members": [
                    {"interface": "Eth1/1", "flag": "P", "speed_gbps": 25},
                    {"interface": "Eth1/2", "flag": "D", "speed_gbps": 25},
                    {"interface": "Eth1/3", "flag": "D", "speed_gbps": 25},
                ],
            }]
        })
        self.assertEqual(below_min["status"], "CRITICAL")
        self.assertEqual(below_min["port_channels"][0]["effective_oper_state"], "DOWN")
        self.assertIn("BELOW_MIN_LINKS_CUTOFF", {f["code"] for f in below_min["port_channels"][0]["findings"]})

    def test_illustrative_src_dst_ip_polarization_warns(self) -> None:
        report = analyze_lacp_bundles.analyze_lacp_bundles({
            "port_channels": [{
                "port_channel": "Po-HASH",
                "local_mode": "active",
                "partner_mode": "active",
                "hash_algorithm": "src-dst-ip",
                "members": [
                    {"interface": "Eth1/1", "flag": "P", "speed_gbps": 25},
                    {"interface": "Eth1/2", "flag": "P", "speed_gbps": 25},
                ],
                "sample_flows": [
                    {"src_ip": "10.1.1.10", "dst_ip": "10.2.2.20", "src_port": 10001, "dst_port": 443, "mbps": 500},
                    {"src_ip": "10.1.1.10", "dst_ip": "10.2.2.20", "src_port": 10002, "dst_port": 443, "mbps": 500},
                ],
            }]
        })
        self.assertEqual(report["status"], "WARN")
        dist = report["port_channels"][0]["illustrative_flow_distribution"]
        self.assertTrue(dist["illustrative"])
        self.assertTrue(dist["polarized"])
        self.assertIn("ILLUSTRATIVE_FLOW_POLARIZATION", {f["code"] for f in report["port_channels"][0]["findings"]})

    def test_contradictory_and_missing_inputs_raise_value_error(self) -> None:
        with self.assertRaises(ValueError):
            analyze_lacp_bundles.analyze_lacp_bundles({"port_channels": []})
        # Contradictory: flag I while suspend_individual=True
        with self.assertRaises(ValueError):
            analyze_lacp_bundles.analyze_lacp_bundles({
                "port_channels": [{
                    "port_channel": "Po1",
                    "local_mode": "active",
                    "partner_mode": "active",
                    "suspend_individual": True,
                    "members": [{"interface": "Eth1/1", "flag": "I", "speed_gbps": 25}],
                }]
            })
        # Contradictory: reported_oper_state UP while below min_links
        with self.assertRaises(ValueError):
            analyze_lacp_bundles.analyze_lacp_bundles({
                "port_channels": [{
                    "port_channel": "Po1",
                    "reported_oper_state": "UP",
                    "local_mode": "active",
                    "partner_mode": "active",
                    "min_links": 2,
                    "members": [{"interface": "Eth1/1", "flag": "P", "speed_gbps": 25}],
                }]
            })

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "analyze_lacp_bundles.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CRITICAL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["port_channel_count"], 4)
        self.assertEqual(payload["summary"]["critical_count"], 2)
        self.assertEqual(payload["summary"]["warn_count"], 1)


if __name__ == "__main__":
    unittest.main()
