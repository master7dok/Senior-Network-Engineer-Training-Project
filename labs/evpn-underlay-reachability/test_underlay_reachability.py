#!/usr/bin/env python3
"""Unit tests for evpn-underlay-reachability."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_underlay_reachability  # noqa: E402


def _healthy_underlay() -> dict:
    return {
        "fabric_name": "HEALTHY-UNDERLAY",
        "required_mtu": 9216,
        "bfd_required": True,
        "nodes": [
            {"hostname": "spine-01", "role": "spine", "routing_protocol": "ebgp", "advertised_loopbacks": ["10.255.1.1/32"]},
            {"hostname": "spine-02", "role": "spine", "routing_protocol": "ebgp", "advertised_loopbacks": ["10.255.1.2/32"]},
            {
                "hostname": "leaf-01",
                "role": "leaf",
                "routing_protocol": "ebgp",
                "vtep_loopback": "10.255.0.1/32",
                "advertised_loopbacks": ["10.255.0.1/32"],
                "expected_ecmp_paths": 2,
                "rib_vtep_routes": [
                    {"prefix": "10.255.0.2/32", "next_hops": ["10.254.0.0", "10.254.0.2"], "reachable": True}
                ],
                "ping_probes": [
                    {"target_vtep": "10.255.0.2", "icmp_standard_ok": True, "df_jumbo_ok": True, "payload_bytes": 8972}
                ],
            },
            {
                "hostname": "leaf-02",
                "role": "leaf",
                "routing_protocol": "ebgp",
                "vtep_loopback": "10.255.0.2/32",
                "advertised_loopbacks": ["10.255.0.2/32"],
                "expected_ecmp_paths": 2,
                "rib_vtep_routes": [
                    {"prefix": "10.255.0.1/32", "next_hops": ["10.254.0.4", "10.254.0.6"], "reachable": True}
                ],
                "ping_probes": [
                    {"target_vtep": "10.255.0.1", "icmp_standard_ok": True, "df_jumbo_ok": True, "payload_bytes": 8972}
                ],
            },
        ],
        "p2p_links": [
            {
                "link_id": "l1-s1",
                "a_node": "leaf-01", "a_intf": "Eth1/49", "a_ip": "10.254.0.1/31", "a_mtu": 9216,
                "b_node": "spine-01", "b_intf": "Eth1/1", "b_ip": "10.254.0.0/31", "b_mtu": 9216,
                "underlay_adj_state": "ESTABLISHED", "bfd_state": "UP",
            },
            {
                "link_id": "l1-s2",
                "a_node": "leaf-01", "a_intf": "Eth1/50", "a_ip": "10.254.0.3/31", "a_mtu": 9216,
                "b_node": "spine-02", "b_intf": "Eth1/1", "b_ip": "10.254.0.2/31", "b_mtu": 9216,
                "underlay_adj_state": "ESTABLISHED", "bfd_state": "UP",
            },
            {
                "link_id": "l2-s1",
                "a_node": "leaf-02", "a_intf": "Eth1/49", "a_ip": "10.254.0.5/31", "a_mtu": 9216,
                "b_node": "spine-01", "b_intf": "Eth1/2", "b_ip": "10.254.0.4/31", "b_mtu": 9216,
                "underlay_adj_state": "ESTABLISHED", "bfd_state": "UP",
            },
            {
                "link_id": "l2-s2",
                "a_node": "leaf-02", "a_intf": "Eth1/50", "a_ip": "10.254.0.7/31", "a_mtu": 9216,
                "b_node": "spine-02", "b_intf": "Eth1/2", "b_ip": "10.254.0.6/31", "b_mtu": 9216,
                "underlay_adj_state": "ESTABLISHED", "bfd_state": "UP",
            },
        ],
    }


class TestUnderlayReachability(unittest.TestCase):
    def test_healthy_underlay_passes_with_zero_false_greens(self) -> None:
        report = audit_underlay_reachability.audit_underlay_reachability(_healthy_underlay())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)
        self.assertEqual(report["icmp_vs_fabric_health"]["full_ecmp_and_jumbo_healthy_count"], 2)
        self.assertEqual(report["icmp_vs_fabric_health"]["false_green_ping_count"], 0)

    def test_degraded_ecmp_warns_even_when_icmp_passes(self) -> None:
        data = _healthy_underlay()
        data["nodes"][2]["rib_vtep_routes"][0]["next_hops"] = ["10.254.0.0"]
        report = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["category"], "ECMP_DEGRADED")
        self.assertEqual(report["icmp_vs_fabric_health"]["false_green_ping_count"], 1)

    def test_standard_icmp_ok_but_df_jumbo_fail_is_detected(self) -> None:
        data = _healthy_underlay()
        data["nodes"][2]["ping_probes"][0]["df_jumbo_ok"] = False
        report = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["icmp_vs_fabric_health"]["icmp_standard_pass_count"], 2)
        self.assertEqual(report["icmp_vs_fabric_health"]["false_green_ping_count"], 1)
        self.assertIn("MTU_CONSISTENCY", {f["category"] for f in report["findings"]})

    def test_p2p_31_subnet_mismatch_and_duplicate_ip_fail(self) -> None:
        data = _healthy_underlay()
        data["p2p_links"][0]["b_ip"] = "10.254.0.99/31"
        report = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("P2P_SUBNET_MISMATCH", {f["category"] for f in report["findings"]})

    def test_vtep_loopback_not_32_or_not_advertised_fails(self) -> None:
        data = _healthy_underlay()
        data["nodes"][2]["vtep_loopback"] = "10.255.0.1/24"
        data["nodes"][3]["advertised_loopbacks"] = []
        report = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report["status"], "FAIL")
        vtep_findings = [f for f in report["findings"] if f["category"] == "VTEP_LOOPBACK_ADVERTISEMENT"]
        self.assertEqual(len(vtep_findings), 2)

    def test_bfd_missing_warns_when_optional_and_fails_when_required(self) -> None:
        data = _healthy_underlay()
        data["p2p_links"][0]["bfd_state"] = "MISSING"
        report_fail = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report_fail["status"], "FAIL")

        data["bfd_required"] = False
        report_warn = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report_warn["status"], "WARN")

    def test_missing_rib_entry_and_invalid_inputs(self) -> None:
        data = _healthy_underlay()
        data["nodes"][2]["rib_vtep_routes"] = []
        report = audit_underlay_reachability.audit_underlay_reachability(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("VTEP_NEXTHOP_UNREACHABLE", {f["category"] for f in report["findings"]})

        bad = _healthy_underlay()
        bad["p2p_links"][0]["a_ip"] = "not-an-ip"
        with self.assertRaises(ValueError):
            audit_underlay_reachability.audit_underlay_reachability(bad)

    def test_cli_sample_input_reports_fail_and_false_green_pings(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_underlay_reachability.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertGreaterEqual(payload["icmp_vs_fabric_health"]["false_green_ping_count"], 2)


if __name__ == "__main__":
    unittest.main()
