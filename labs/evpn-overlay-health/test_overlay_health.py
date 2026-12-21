#!/usr/bin/env python3
"""Unit tests for evpn-overlay-health."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import assess_overlay_health  # noqa: E402


def _all_healthy_13_layers() -> dict:
    return {
        "fabric_name": "TEST-EVPN",
        "flow_description": "10.1.1.10 -> 10.2.2.20",
        "context": {
            "remote_vtep": "192.0.2.20",
            "tenant_vrf": "VRF-PROD",
            "l2vni": 10020,
            "l3vni": 50000,
            "src_ip": "10.1.1.10",
            "dst_ip": "10.2.2.20",
        },
        "layers": {
            "physicalLink": {
                "ingress_link_up": True,
                "egress_link_up": True,
                "uplinks_up": 2,
                "uplinks_expected": 2,
                "mtu_ok": True,
            },
            "underlayAdjacency": {
                "state": "full",
                "igp_neighbors_up": 2,
                "igp_neighbors_expected": 2,
            },
            "vtepReachability": {
                "src_vtep_reachable": True,
                "dst_vtep_reachable": True,
                "ecmp_paths": 2,
            },
            "bgpSession": {
                "evpn_sessions_established": 2,
                "evpn_sessions_expected": 2,
                "l2vpn_evpn_af_active": True,
            },
            "nvePeer": {
                "nve_interface_up": True,
                "remote_nve_peer_state": "up",
            },
            "vniState": {
                "l2vni_up": True,
                "l3vni_up": True,
            },
            "vrfState": {
                "vrf_operational": True,
                "associate_vrf": True,
                "rmac_programmed": True,
            },
            "routeImport": {
                "evpn_route_received": True,
                "rt_imported": True,
            },
            "macLearning": {
                "src_mac_learned": True,
                "dst_mac_learned": True,
            },
            "arpResolution": {
                "arp_nd_resolved": True,
                "arp_suppression_synced": True,
            },
            "fibInstall": {
                "hardware_fib_installed": True,
                "adjacency_programmed": True,
            },
            "returnPath": {
                "reverse_route_present": True,
                "reverse_nve_peer_up": True,
                "symmetric_forwarding": True,
            },
            "externalFirewall": {
                "firewall_required": True,
                "policy_permit": True,
                "session_symmetric": True,
            },
        },
    }


class TestOverlayHealth(unittest.TestCase):
    def test_all_13_layers_pass(self) -> None:
        report = assess_overlay_health.assess_overlay_health(_all_healthy_13_layers())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_layers"], 13)
        self.assertEqual(report["summary"]["pass_count"], 13)
        self.assertIsNone(report["root_cause_isolation"]["root_cause_layer"])

    def test_lowest_layer_isolated_as_root_cause_with_cascading_layers(self) -> None:
        data = _all_healthy_13_layers()
        data["layers"]["underlayAdjacency"]["igp_neighbors_up"] = 0
        data["layers"]["bgpSession"]["evpn_sessions_established"] = 0
        data["layers"]["fibInstall"]["hardware_fib_installed"] = False
        report = assess_overlay_health.assess_overlay_health(data)
        self.assertEqual(report["status"], "FAIL")
        rci = report["root_cause_isolation"]
        self.assertEqual(rci["root_cause_layer"], "underlayAdjacency")
        self.assertEqual(rci["root_cause_order"], 2)
        self.assertEqual(rci["cascading_impact_layers"], ["bgpSession", "fibInstall"])
        self.assertIn("show ip ospf neighbors", rci["recommended_show_commands"])

    def test_missing_layer_is_insufficient_evidence_never_healthy(self) -> None:
        data = _all_healthy_13_layers()
        del data["layers"]["externalFirewall"]
        report = assess_overlay_health.assess_overlay_health(data)
        self.assertEqual(report["status"], "INSUFFICIENT_EVIDENCE")
        self.assertEqual(report["summary"]["insufficient_evidence_count"], 1)
        self.assertEqual(report["root_cause_isolation"]["root_cause_layer"], "externalFirewall")

    def test_unknown_field_or_unknown_evidence_status_fails_closed(self) -> None:
        data = _all_healthy_13_layers()
        data["layers"]["nvePeer"]["remote_nve_peer_state"] = "unknown"
        data["layers"]["arpResolution"]["evidence_status"] = "unknown"
        report = assess_overlay_health.assess_overlay_health(data)
        self.assertEqual(report["status"], "INSUFFICIENT_EVIDENCE")
        self.assertEqual(report["summary"]["insufficient_evidence_count"], 2)
        self.assertEqual(report["root_cause_isolation"]["root_cause_layer"], "nvePeer")

    def test_degraded_redundancy_warns_without_fail(self) -> None:
        data = _all_healthy_13_layers()
        data["layers"]["bgpSession"]["evpn_sessions_established"] = 1  # 1 of 2 RRs up
        report = assess_overlay_health.assess_overlay_health(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["warn_count"], 1)
        self.assertTrue(report["root_cause_isolation"]["recommended_show_commands"])

    def test_external_firewall_asymmetric_session_fails(self) -> None:
        data = _all_healthy_13_layers()
        data["layers"]["externalFirewall"]["session_symmetric"] = False
        report = assess_overlay_health.assess_overlay_health(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["root_cause_isolation"]["root_cause_layer"], "externalFirewall")

    def test_invalid_boolean_field_raises_value_error(self) -> None:
        data = _all_healthy_13_layers()
        data["layers"]["physicalLink"]["mtu_ok"] = "yes"
        with self.assertRaises(ValueError):
            assess_overlay_health.assess_overlay_health(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "assess_overlay_health.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["total_layers"], 13)
        rci = payload["root_cause_isolation"]
        self.assertEqual(rci["root_cause_layer"], "vrfState")
        self.assertEqual(rci["cascading_impact_layers"], ["routeImport", "fibInstall"])


if __name__ == "__main__":
    unittest.main()
