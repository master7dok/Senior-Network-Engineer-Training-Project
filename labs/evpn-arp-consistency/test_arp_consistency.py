#!/usr/bin/env python3
"""Unit tests for evpn-arp-consistency."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_arp_consistency  # noqa: E402


def _clean_vni() -> dict:
    return {
        "fabric_name": "CLEAN-ARP",
        "vnis": [
            {
                "vni": 10010,
                "local_mac_table": [{"mac": "02:00:00:10:00:01", "interface": "Eth1/1"}],
                "arp_suppression_cache": [
                    {"ip": "10.10.10.11", "mac": "02:00:00:10:00:01"},
                    {"ip": "10.10.10.22", "mac": "02:00:00:10:00:22"},
                ],
                "l2rib_mac_ip": [
                    {"mac": "02:00:00:10:00:01", "ip": "10.10.10.11"},
                    {"mac": "02:00:00:10:00:22", "ip": "10.10.10.22"},
                ],
                "remote_bgp_type2": [
                    {"mac": "02:00:00:10:00:22", "ip": "10.10.10.22", "next_hop": "192.0.2.12"}
                ],
                "svi_anycast_gateways": [
                    {"vtep": "192.0.2.11", "anycast_gw_mac": "0200.0000.0001", "svi_ip": "10.10.10.1/24"},
                    {"vtep": "192.0.2.12", "anycast_gw_mac": "02:00:00:00:00:01", "svi_ip": "10.10.10.1/24"},
                ],
            }
        ],
    }


class TestEvpnArpConsistency(unittest.TestCase):
    def test_clean_four_table_parity_passes(self) -> None:
        report = audit_arp_consistency.audit_arp_consistency(_clean_vni())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_mac_only_no_ip_on_remote_type2_warns(self) -> None:
        data = _clean_vni()
        data["vnis"][0]["remote_bgp_type2"].append({
            "mac": "02:00:00:10:00:33",
            "ip": None,
            "next_hop": "192.0.2.13",
        })
        report = audit_arp_consistency.audit_arp_consistency(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["category_counts"]["MAC_ONLY_NO_IP"], 1)

    def test_silent_host_no_cache_warns(self) -> None:
        data = _clean_vni()
        data["vnis"][0]["local_mac_table"].append({"mac": "02:00:00:10:00:44", "interface": "Eth1/9"})
        report = audit_arp_consistency.audit_arp_consistency(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["category_counts"]["SILENT_HOST_NO_CACHE"], 1)

    def test_stale_suppression_entry_fails(self) -> None:
        data = _clean_vni()
        data["vnis"][0]["arp_suppression_cache"].append({
            "ip": "10.10.10.99",
            "mac": "02:00:00:10:00:99",
        })
        report = audit_arp_consistency.audit_arp_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["STALE_SUPPRESSION_ENTRY"], 1)

    def test_mac_ip_mismatch_across_tables_fails(self) -> None:
        data = _clean_vni()
        data["vnis"][0]["remote_bgp_type2"][0]["ip"] = "10.10.10.11"  # Conflicts with local .11 MAC
        report = audit_arp_consistency.audit_arp_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertGreaterEqual(report["summary"]["category_counts"]["MAC_IP_MISMATCH"], 1)

    def test_svi_anycast_gw_mac_and_ip_mismatch_fails(self) -> None:
        data = _clean_vni()
        data["vnis"][0]["svi_anycast_gateways"][1]["anycast_gw_mac"] = "02:00:00:00:00:02"
        data["vnis"][0]["svi_anycast_gateways"][1]["svi_ip"] = "10.10.10.254/24"
        report = audit_arp_consistency.audit_arp_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["ANYCAST_GW_MISMATCH"], 2)

    def test_invalid_mac_or_svi_ip_raises_value_error(self) -> None:
        bad_mac = _clean_vni()
        bad_mac["vnis"][0]["local_mac_table"][0]["mac"] = "not-a-mac"
        with self.assertRaises(ValueError):
            audit_arp_consistency.audit_arp_consistency(bad_mac)

        bad_svi = _clean_vni()
        bad_svi["vnis"][0]["svi_anycast_gateways"][0]["svi_ip"] = "999.1.1.1/24"
        with self.assertRaises(ValueError):
            audit_arp_consistency.audit_arp_consistency(bad_svi)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_arp_consistency.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        counts = payload["summary"]["category_counts"]
        self.assertEqual(counts["MAC_ONLY_NO_IP"], 1)
        self.assertEqual(counts["SILENT_HOST_NO_CACHE"], 1)
        self.assertEqual(counts["STALE_SUPPRESSION_ENTRY"], 1)
        self.assertEqual(counts["MAC_IP_MISMATCH"], 1)
        self.assertEqual(counts["ANYCAST_GW_MISMATCH"], 2)


if __name__ == "__main__":
    unittest.main()
