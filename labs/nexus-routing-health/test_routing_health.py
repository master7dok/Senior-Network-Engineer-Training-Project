#!/usr/bin/env python3
"""Unit tests for NX-OS L3 underlay, SVI, and VRF routing health auditor."""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import copy
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import check_routing_health as crh  # noqa: E402


def make_healthy_doc() -> dict:
    """Return a clean synthetic NX-OS leaf+spine dataset with zero findings."""
    return {
        "audit_id": "clean-test",
        "devices": [
            {
                "hostname": "leaf-01",
                "platform": "N9K-C93180YC-FX3",
                "role": "vpc-leaf",
                "vpc_enabled": True,
                "vpc_peer_gateway": True,
                "vpc_peer_link_up": True,
                "vrfs": [
                    {"name": "default", "rib_prefixes": 500, "fib_prefixes": 500, "hw_programming_errors": 0}
                ],
                "svis": [
                    {"interface": "Vlan100", "vrf": "default", "admin_up": True, "oper_up": True}
                ],
                "ospf_neighbors": [
                    {
                        "vrf": "default",
                        "neighbor_id": "10.255.0.1",
                        "interface": "Ethernet1/49",
                        "state": "FULL",
                        "local_role": "P2P",
                        "peer_role": "P2P",
                    }
                ],
                "bgp_neighbors": [
                    {
                        "vrf": "default",
                        "neighbor_ip": "10.255.0.1",
                        "state": "Established",
                        "prefixes_received": 120,
                        "expect_prefixes": True,
                    }
                ],
                "hsrp_groups": [
                    {
                        "interface": "Vlan100",
                        "vrf": "default",
                        "group": 100,
                        "local_state": "ACTIVE",
                        "peer_state": "STANDBY",
                        "preempt": True,
                        "virtual_ip": "192.0.2.1",
                        "peer_virtual_ip": "192.0.2.1",
                    }
                ],
                "ecmp_groups": [
                    {
                        "vrf": "default",
                        "prefix": "198.51.100.0/24",
                        "expected_paths": 2,
                        "installed_rib_paths": 2,
                        "installed_fib_paths": 2,
                        "link_speeds_gbps": [100, 100],
                    }
                ],
                "bfd_sessions": [
                    {
                        "vrf": "default",
                        "neighbor_ip": "10.255.0.1",
                        "interface": "Ethernet1/49",
                        "client": "bgp",
                        "state": "Up",
                        "tx_interval_ms": 50,
                        "rx_interval_ms": 50,
                        "multiplier": 3,
                    }
                ],
            }
        ],
    }


class TestNexusRoutingHealth(unittest.TestCase):
    """Positive, negative, contradictory, missing-data, boundary, and CLI tests."""

    def test_positive_clean_nxos_underlay_and_vpc_hsrp(self) -> None:
        report = crh.audit_routing_health(make_healthy_doc())
        self.assertEqual(report.overall_status, "HEALTHY")
        self.assertEqual(report.healthy_devices, 1)
        self.assertEqual(report.findings, [])

    def test_negative_rib_fib_mismatch_ospf_exstart_and_ecmp_degradation(self) -> None:
        doc = make_healthy_doc()
        dev = doc["devices"][0]
        dev["vrfs"][0]["fib_prefixes"] = 480
        dev["vrfs"][0]["hw_programming_errors"] = 1
        dev["ospf_neighbors"][0]["state"] = "EXSTART"
        dev["bgp_neighbors"][0]["state"] = "Active"
        dev["ecmp_groups"][0]["installed_fib_paths"] = 1
        dev["ecmp_groups"][0]["link_speeds_gbps"] = [100, 25]

        report = crh.audit_routing_health(doc)
        self.assertEqual(report.overall_status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "RIB_FIB_PARITY_MISMATCH",
            "FIB_HW_PROGRAMMING_ERROR",
            "OSPF_NEIGHBOR_NOT_FULL",
            "BGP_NEIGHBOR_NOT_ESTABLISHED",
            "ECMP_SINGLE_PATH_DEGRADED",
            "ECMP_BANDWIDTH_ASYMMETRY",
        }.issubset(cats))

    def test_negative_vpc_missing_peer_gateway_and_hsrp_dual_active(self) -> None:
        doc = make_healthy_doc()
        dev = doc["devices"][0]
        dev["vpc_peer_gateway"] = False
        dev["hsrp_groups"][0]["peer_state"] = "ACTIVE"
        dev["hsrp_groups"][0]["peer_virtual_ip"] = "192.0.2.2"

        report = crh.audit_routing_health(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("VPC_PEER_GATEWAY_DISABLED", cats)
        self.assertIn("HSRP_DUAL_ACTIVE", cats)
        self.assertIn("HSRP_VIP_MISMATCH", cats)

    def test_contradictory_fib_gt_rib_and_bfd_down_while_bgp_established(self) -> None:
        doc = make_healthy_doc()
        dev = doc["devices"][0]
        dev["vrfs"][0]["rib_prefixes"] = 100
        dev["vrfs"][0]["fib_prefixes"] = 115  # stale FIB > RIB
        dev["ecmp_groups"][0]["installed_rib_paths"] = 2
        dev["ecmp_groups"][0]["installed_fib_paths"] = 3  # FIB > RIB paths
        dev["bfd_sessions"][0]["state"] = "Down"  # BGP still Established

        report = crh.audit_routing_health(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("RIB_FIB_CONTRADICTORY_STALE", cats)
        self.assertIn("ECMP_CONTRADICTORY_FIB_PATHS", cats)
        self.assertIn("BFD_CONTROL_PLANE_DESYNC", cats)

    def test_missing_data_and_schema_rejection(self) -> None:
        doc = make_healthy_doc()
        doc["devices"][0]["vrfs"] = []
        report = crh.audit_routing_health(doc)
        self.assertEqual(report.overall_status, "CRITICAL")
        self.assertIn("VRF_TELEMETRY_MISSING", {f.category for f in report.findings})

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad_doc = copy.deepcopy(make_healthy_doc())
            bad_doc["devices"][0]["vrfs"][0]["fib_prefixes"] = -1
            bad.write_text(json.dumps(bad_doc), encoding="utf-8")
            with self.assertRaises(crh.RoutingHealthInputError):
                crh.load_routing_input(bad)

    def test_boundary_ospf_2way_drother_and_rib_zero_routes(self) -> None:
        doc = make_healthy_doc()
        dev = doc["devices"][0]
        dev["ospf_neighbors"][0]["state"] = "2WAY"
        dev["ospf_neighbors"][0]["local_role"] = "DROTHER"
        dev["ospf_neighbors"][0]["peer_role"] = "DROTHER"
        # 2WAY between DROTHERs is valid -> still HEALTHY
        healthy_rep = crh.audit_routing_health(doc)
        self.assertEqual(healthy_rep.overall_status, "HEALTHY")

        # Zero routes in VRF triggers WARNING (not CRITICAL)
        dev["vrfs"][0]["rib_prefixes"] = 0
        dev["vrfs"][0]["fib_prefixes"] = 0
        warn_rep = crh.audit_routing_health(doc)
        self.assertEqual(warn_rep.overall_status, "WARNING")
        self.assertEqual(warn_rep.findings[0].category, "VRF_ZERO_ROUTES")

    def test_cli_execution_against_sample_input(self) -> None:
        script = LAB_DIR / "check_routing_health.py"
        sample = LAB_DIR / "sample_input.json"
        res = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res.returncode, 2)
        payload = json.loads(res.stdout)
        self.assertEqual(payload["overall_status"], "CRITICAL")
        self.assertEqual(payload["devices_evaluated"], 3)
        self.assertEqual(payload["healthy_devices"], 1)
        self.assertEqual(payload["critical_devices"], 2)


if __name__ == "__main__":
    unittest.main()
