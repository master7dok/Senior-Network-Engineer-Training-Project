#!/usr/bin/env python3
"""Unit tests for evpn-mtu-calculator."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import calc_vxlan_mtu  # noqa: E402


class TestVxlanMtuCalculator(unittest.TestCase):
    def test_ipv4_standard_50b_overhead_and_jumbo_pass(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "IPV4-JUMBO",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 9216,
            "outer_8021q": False,
            "inner_8021q": False,
            "include_fcs": False,
            "df_bit": True,
        })
        self.assertEqual(report["status"], "PASS")
        p = report["profiles"][0]
        self.assertEqual(p["overhead_breakdown_bytes"]["ip_encap_overhead_bytes"], 50)
        self.assertEqual(p["overhead_breakdown_bytes"]["total_wire_overhead_bytes"], 64)
        self.assertEqual(p["mtu_requirements"]["required_underlay_ip_mtu"], 1550)
        self.assertEqual(p["mtu_requirements"]["required_underlay_eth_mtu"], 1564)
        self.assertEqual(p["pmtud_and_mss"]["pmtud_blackhole_risk"], "NONE")
        self.assertEqual(p["pmtud_and_mss"]["recommended_tcp_mss"], 1460)
        self.assertFalse(p["pmtud_and_mss"]["mss_clamping_required"])

    def test_ipv6_outer_70b_overhead_plus_optional_tags_and_fcs(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "IPV6-TAGGED-FCS",
            "outer_ip_version": 6,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 9000,
            "outer_8021q": True,
            "inner_8021q": True,
            "include_fcs": True,
            "extra_overhead_bytes": 16,
        })
        self.assertEqual(report["status"], "PASS")
        p = report["profiles"][0]
        # IPv6(40) + UDP(8) + VXLAN(8) + innerEth(14) + inner8021q(4) + extra(16) = 90
        self.assertEqual(p["overhead_breakdown_bytes"]["ip_encap_overhead_bytes"], 90)
        # + outerEth(14) + outer8021q(4) + FCS(4) = 112
        self.assertEqual(p["overhead_breakdown_bytes"]["total_wire_overhead_bytes"], 112)
        self.assertEqual(p["mtu_requirements"]["required_underlay_ip_mtu"], 1590)
        self.assertEqual(p["mtu_requirements"]["required_underlay_l2_payload_mtu"], 1594)
        self.assertEqual(p["mtu_requirements"]["required_underlay_eth_mtu"], 1612)

    def test_1500b_underlay_df_blackhole_and_tcp_mss_clamp(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "BROWNFIELD-1500",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 1500,
            "df_bit": True,
            "pmtud_icmp_allowed": False,
        })
        self.assertEqual(report["status"], "FAIL")
        p = report["profiles"][0]
        self.assertEqual(p["mtu_requirements"]["underlay_ip_deficit_bytes"], 50)
        self.assertEqual(p["mtu_requirements"]["max_safe_inner_ip_mtu"], 1450)
        self.assertEqual(p["pmtud_and_mss"]["pmtud_blackhole_risk"], "HIGH")
        self.assertEqual(p["pmtud_and_mss"]["recommended_tcp_mss"], 1410)
        self.assertTrue(p["pmtud_and_mss"]["mss_clamping_required"])

    def test_df_false_ipv4_fragmentation_warns(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "IPV4-FRAG-WARN",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 1500,
            "df_bit": False,
        })
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["profiles"][0]["pmtud_and_mss"]["pmtud_blackhole_risk"], "LOW")

    def test_exact_boundary_underlay_1550_passes(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "EXACT-1550",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 1550,
            "df_bit": True,
        })
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["profiles"][0]["mtu_requirements"]["underlay_headroom_bytes"], 0)
        self.assertEqual(report["profiles"][0]["mtu_requirements"]["underlay_ip_deficit_bytes"], 0)

    def test_configured_eth_mtu_constrains_effective_ip_mtu(self) -> None:
        report = calc_vxlan_mtu.evaluate_vxlan_mtu({
            "name": "ETH-MTU-CAP",
            "outer_ip_version": 4,
            "inner_ip_version": 4,
            "inner_ip_mtu": 1500,
            "configured_underlay_ip_mtu": 9000,
            "configured_underlay_eth_mtu": 1518,  # 1518 - 14 - 4 = 1500 IP MTU
            "include_fcs": True,
            "df_bit": True,
        })
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["profiles"][0]["parameters"]["effective_underlay_ip_mtu"], 1500)
        self.assertEqual(report["profiles"][0]["pmtud_and_mss"]["recommended_tcp_mss"], 1410)

    def test_rejects_negative_zero_and_invalid_payloads(self) -> None:
        invalid_cases = [
            {"inner_ip_mtu": 0, "configured_underlay_ip_mtu": 1500},
            {"inner_ip_mtu": -100, "configured_underlay_ip_mtu": 1500},
            {"inner_ip_mtu": 1500, "configured_underlay_ip_mtu": 0},
            {"inner_ip_mtu": 1500, "configured_underlay_ip_mtu": 9216, "outer_ip_version": 5},
            {"inner_ip_mtu": 1500, "configured_underlay_ip_mtu": 9216, "extra_overhead_bytes": -1},
            {"inner_ip_mtu": 1500, "configured_underlay_ip_mtu": 9216, "df_bit": "yes"},
            {"inner_ip_mtu": 1000, "inner_ip_version": 6, "configured_underlay_ip_mtu": 9216},
            {"scenarios": []},
        ]
        for payload in invalid_cases:
            with self.subTest(payload=payload):
                with self.assertRaises(ValueError):
                    calc_vxlan_mtu.evaluate_vxlan_mtu(payload)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "calc_vxlan_mtu.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["profiles_evaluated"], 3)
        self.assertEqual(payload["summary"]["pass_count"], 2)
        self.assertEqual(payload["summary"]["fail_count"], 1)


if __name__ == "__main__":
    unittest.main()
