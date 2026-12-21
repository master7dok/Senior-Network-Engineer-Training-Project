#!/usr/bin/env python3
"""Unit tests for evpn-vtep-inventory."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_vtep_inventory  # noqa: E402


def _healthy_inventory() -> dict:
    return {
        "fabric_name": "HEALTHY-VTEP",
        "expected_vnis": [10010, 50001],
        "vteps": [
            {
                "hostname": "leaf-1a",
                "role": "vpc-peer",
                "vpc_pair_id": "PAIR-1",
                "nve_interface": "nve1",
                "nve_admin_state": "up",
                "source_interface": "Loopback0",
                "pip_ip": "10.255.0.1",
                "anycast_vip": "10.255.255.1",
                "host_reachability_protocol": "bgp",
                "configured_vnis": [10010, 50001],
                "nve_peers": [{"peer_ip": "10.255.0.3", "state": "UP", "uptime": "1d"}],
            },
            {
                "hostname": "leaf-1b",
                "role": "vpc-peer",
                "vpc_pair_id": "PAIR-1",
                "nve_interface": "nve1",
                "nve_admin_state": "up",
                "source_interface": "loopback0",
                "pip_ip": "10.255.0.2",
                "anycast_vip": "10.255.255.1",
                "host_reachability_protocol": "bgp",
                "configured_vnis": [10010, 50001],
                "nve_peers": [{"peer_ip": "10.255.0.3", "state": "UP", "uptime": "1d"}],
            },
            {
                "hostname": "leaf-03",
                "role": "esi-leaf",
                "vpc_pair_id": None,
                "nve_interface": "nve1",
                "nve_admin_state": "up",
                "source_interface": "loopback0",
                "pip_ip": "10.255.0.3",
                "anycast_vip": None,
                "host_reachability_protocol": "bgp",
                "configured_vnis": [10010, 50001],
                "nve_peers": [{"peer_ip": "10.255.255.1", "state": "UP", "uptime": "1d"}],
            },
        ],
    }


class TestVtepInventory(unittest.TestCase):
    def test_healthy_inventory_passes(self) -> None:
        report = audit_vtep_inventory.audit_vtep_inventory(_healthy_inventory())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_extra_vni_triggers_warn_only(self) -> None:
        data = _healthy_inventory()
        data["vteps"][2]["configured_vnis"].append(10099)
        report = audit_vtep_inventory.audit_vtep_inventory(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["category"], "VNI_BINDING")

    def test_nve_admin_down_wrong_source_and_non_bgp_reachability_fail(self) -> None:
        data = _healthy_inventory()
        data["vteps"][0]["nve_admin_state"] = "down"
        data["vteps"][1]["source_interface"] = "loopback1"
        data["vteps"][2]["host_reachability_protocol"] = "flood-and-learn"
        report = audit_vtep_inventory.audit_vtep_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertEqual(cats, {"NVE_INTERFACE_STATE", "SOURCE_INTERFACE_MISMATCH", "HOST_REACHABILITY_PROTOCOL"})

    def test_duplicate_pip_and_vip_pip_collision_detected(self) -> None:
        data = _healthy_inventory()
        data["vteps"][1]["pip_ip"] = "10.255.0.1"
        data["vteps"][2]["pip_ip"] = "10.255.255.1"
        report = audit_vtep_inventory.audit_vtep_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        conflicts = [f for f in report["findings"] if f["category"] == "VTEP_IP_CONFLICT"]
        self.assertGreaterEqual(len(conflicts), 2)

    def test_vpc_anycast_vip_mismatch_and_single_member_pair_fail(self) -> None:
        data = _healthy_inventory()
        data["vteps"][1]["anycast_vip"] = "10.255.255.99"
        report = audit_vtep_inventory.audit_vtep_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("VPC_ANYCAST_PAIRING", {f["category"] for f in report["findings"]})

        solo = _healthy_inventory()
        del solo["vteps"][1]
        report_solo = audit_vtep_inventory.audit_vtep_inventory(solo)
        self.assertEqual(report_solo["status"], "FAIL")
        self.assertIn("1 member(s)", report_solo["findings"][0]["detail"])

    def test_nve_peer_down_and_missing_vni_binding_fail(self) -> None:
        data = _healthy_inventory()
        data["vteps"][0]["nve_peers"][0]["state"] = "DOWN"
        data["vteps"][2]["configured_vnis"] = [10010]
        report = audit_vtep_inventory.audit_vtep_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("NVE_PEER_DOWN", cats)
        self.assertIn("VNI_BINDING", cats)

    def test_invalid_ip_and_vni_bounds_raise_value_error(self) -> None:
        bad_ip = _healthy_inventory()
        bad_ip["vteps"][0]["pip_ip"] = "224.0.0.1"  # Multicast
        with self.assertRaises(ValueError):
            audit_vtep_inventory.audit_vtep_inventory(bad_ip)

        bad_vni = _healthy_inventory()
        bad_vni["vteps"][0]["configured_vnis"] = [16777216]
        with self.assertRaises(ValueError):
            audit_vtep_inventory.audit_vtep_inventory(bad_vni)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_vtep_inventory.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        cats = {f["category"] for f in payload["findings"]}
        self.assertTrue(
            {"SOURCE_INTERFACE_MISMATCH", "VPC_ANYCAST_PAIRING", "VNI_BINDING", "NVE_PEER_DOWN", "HOST_REACHABILITY_PROTOCOL", "VTEP_IP_CONFLICT"}
            <= cats
        )


if __name__ == "__main__":
    unittest.main()
