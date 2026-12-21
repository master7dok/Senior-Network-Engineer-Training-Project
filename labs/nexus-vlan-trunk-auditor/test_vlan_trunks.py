#!/usr/bin/env python3
"""Unit tests for NX-OS VLAN Trunk, STP Port Type, and MTU Auditor."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import audit_vlan_trunks as avt  # noqa: E402


def make_clean_doc() -> dict:
    """Build a compliant two-switch NX-OS trunk topology."""
    return {
        "audit_id": "unit-clean",
        "switches": [
            {
                "name": "sw-a",
                "local_vlans": "10,20,30,999",
                "interfaces": [
                    {
                        "name": "Ethernet1/49",
                        "role": "uplink",
                        "native_vlan": 999,
                        "allowed_vlans": "10,20,30,999",
                        "stp_port_type": "network",
                        "mtu": 9216,
                    },
                    {
                        "name": "Ethernet1/1",
                        "role": "server",
                        "native_vlan": 999,
                        "allowed_vlans": [10, 20],
                        "stp_port_type": "edge",
                        "mtu": 9216,
                    },
                ],
            },
            {
                "name": "sw-b",
                "local_vlans": [10, 20, 30, 999],
                "interfaces": [
                    {
                        "name": "Ethernet1/49",
                        "role": "uplink",
                        "native_vlan": 999,
                        "allowed_vlans": "10,20,30,999",
                        "stp_port_type": "network",
                        "mtu": 9216,
                    }
                ],
            },
        ],
        "links": [
            {
                "link_id": "sw-a-to-sw-b",
                "role": "uplink",
                "a_switch": "sw-a",
                "a_interface": "Ethernet1/49",
                "b_switch": "sw-b",
                "b_interface": "Ethernet1/49",
            }
        ],
    }


class TestNexusVlanTrunkAuditor(unittest.TestCase):
    """Test suite covering positive, negative, contradictory, missing, boundary, and CLI checks."""

    def test_positive_clean_topology_passes(self) -> None:
        report = avt.audit_vlan_trunks(make_clean_doc())
        self.assertEqual(report.status, "PASS")
        self.assertEqual(report.findings, [])
        self.assertEqual(avt.determine_exit_code(report, "critical"), 0)

    def test_negative_native_vlan_allowed_mtu_and_ba_mismatches(self) -> None:
        doc = make_clean_doc()
        b_if = doc["switches"][1]["interfaces"][0]
        b_if["native_vlan"] = 10
        b_if["allowed_vlans"] = "10,30,999"
        b_if["stp_port_type"] = "normal"
        b_if["mtu"] = 1500

        report = avt.audit_vlan_trunks(doc)
        self.assertEqual(report.status, "CRITICAL")
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "NATIVE_VLAN_MISMATCH",
                "TRUNK_ALLOWED_VLAN_ASYMMETRY",
                "STP_BRIDGE_ASSURANCE_ASYMMETRY",
                "MTU_MISMATCH",
            }.issubset(cats)
        )

    def test_negative_missing_local_vlan_and_host_network_port_type(self) -> None:
        doc = make_clean_doc()
        host_if = doc["switches"][0]["interfaces"][1]
        host_if["allowed_vlans"] = "10,20,45"
        host_if["stp_port_type"] = "network"

        report = avt.audit_vlan_trunks(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("MISSING_VLAN_IN_LOCAL_DB", cats)
        self.assertIn("STP_NETWORK_ON_HOST_PORT", cats)
        self.assertEqual(avt.determine_exit_code(report, "critical"), 2)

    def test_contradictory_active_and_suspended_vlan_overlap(self) -> None:
        doc = make_clean_doc()
        doc["switches"][0]["suspended_vlans"] = [20]
        report = avt.audit_vlan_trunks(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("VLAN_DB_ACTIVE_SUSPEND_CONFLICT", cats)
        self.assertIn("SUSPENDED_VLAN_ON_TRUNK", cats)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(avt.determine_exit_code(report, "critical"), 0)
        self.assertEqual(avt.determine_exit_code(report, "warn"), 2)

    def test_missing_data_and_invalid_ranges_raise_input_error(self) -> None:
        bad_missing_db = make_clean_doc()
        del bad_missing_db["switches"][0]["local_vlans"]
        with self.assertRaises(avt.VlanTrunkAuditInputError):
            avt.audit_vlan_trunks(bad_missing_db)

        bad_unknown_ep = make_clean_doc()
        bad_unknown_ep["links"][0]["b_interface"] = "Ethernet1/99"
        with self.assertRaises(avt.VlanTrunkAuditInputError):
            avt.audit_vlan_trunks(bad_unknown_ep)

        with self.assertRaises(avt.VlanTrunkAuditInputError):
            avt.parse_vlan_list("20-10", "reversed")
        with self.assertRaises(avt.VlanTrunkAuditInputError):
            avt.parse_vlan_list("0,4095", "out-of-bounds")

    def test_boundary_vlan_ids_and_mtu_limits(self) -> None:
        doc = make_clean_doc()
        doc["switches"][0]["local_vlans"] = "1,4094,999"
        doc["switches"][1]["local_vlans"] = [1, 4094, 999]
        doc["switches"][0]["interfaces"][0]["allowed_vlans"] = "1,4094,999"
        doc["switches"][1]["interfaces"][0]["allowed_vlans"] = "1,4094,999"
        doc["switches"][0]["interfaces"][0]["mtu"] = 1500
        doc["switches"][1]["interfaces"][0]["mtu"] = 1500
        doc["switches"][0]["interfaces"][1]["allowed_vlans"] = "4094"

        report = avt.audit_vlan_trunks(doc)
        self.assertEqual(report.status, "PASS")

        bad_mtu = make_clean_doc()
        bad_mtu["switches"][0]["interfaces"][0]["mtu"] = 9217
        with self.assertRaises(avt.VlanTrunkAuditInputError):
            avt.audit_vlan_trunks(bad_mtu)

    def test_unpruned_all_and_edge_on_interswitch_link(self) -> None:
        doc = make_clean_doc()
        doc["switches"][0]["interfaces"][0]["allowed_vlans"] = "all"
        doc["switches"][0]["interfaces"][0]["stp_port_type"] = "edge"
        report = avt.audit_vlan_trunks(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("TRUNK_ALLOWS_ALL_UNPRUNED", cats)
        self.assertIn("STP_EDGE_ON_INTERSWITCH_LINK", cats)
        self.assertIn("TRUNK_ALLOWED_VLAN_ASYMMETRY", cats)

    def test_cli_execution_against_sample_input_json(self) -> None:
        script = LAB_DIR / "audit_vlan_trunks.py"
        sample = LAB_DIR / "sample_input.json"
        proc = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2, proc.stderr)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CRITICAL")
        self.assertEqual(payload["switches_audited"], 3)
        self.assertEqual(payload["links_audited"], 2)
        cats = set(payload["counts_by_category"].keys())
        self.assertTrue(
            {
                "NATIVE_VLAN_MISMATCH",
                "TRUNK_ALLOWED_VLAN_ASYMMETRY",
                "MISSING_VLAN_IN_LOCAL_DB",
                "STP_BRIDGE_ASSURANCE_ASYMMETRY",
                "MTU_MISMATCH",
                "STP_NETWORK_ON_HOST_PORT",
            }.issubset(cats)
        )


if __name__ == "__main__":
    unittest.main()
