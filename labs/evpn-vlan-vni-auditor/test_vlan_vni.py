#!/usr/bin/env python3
"""Unit tests for evpn-vlan-vni-auditor."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_vlan_vni  # noqa: E402


def _clean_fabric() -> dict:
    return {
        "fabric_name": "CLEAN-VLAN-VNI",
        "leaves": [
            {
                "hostname": "leaf-01",
                "l2_mappings": [
                    {"vlan_id": 10, "l2vni": 10010, "vrf": "CORP"},
                    {"vlan_id": 20, "l2vni": 10020, "vrf": "CORP"},
                ],
                "l3_vnis": [
                    {"vrf": "CORP", "l3vni": 50001, "vlan_id": 3001},
                ],
            },
            {
                "hostname": "leaf-02",
                "l2_mappings": [
                    {"vlan_id": 10, "l2vni": 10010, "vrf": "CORP"},
                    {"vlan_id": 20, "l2vni": 10020, "vrf": "CORP"},
                ],
                "l3_vnis": [
                    {"vrf": "CORP", "l3vni": 50001, "vlan_id": 3001},
                ],
            },
        ],
    }


class TestVlanVniAuditor(unittest.TestCase):
    def test_clean_symmetric_fabric_passes(self) -> None:
        report = audit_vlan_vni.audit_vlan_vni(_clean_fabric())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_default_vlan1_mapping_warns(self) -> None:
        data = _clean_fabric()
        for leaf in data["leaves"]:
            leaf["l2_mappings"].append({"vlan_id": 1, "l2vni": 10001, "vrf": "CORP"})
        report = audit_vlan_vni.audit_vlan_vni(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["category"], "RESERVED_VLAN_GUARD")

    def test_reserved_vlan_ranges_fail(self) -> None:
        data = _clean_fabric()
        data["leaves"][0]["l2_mappings"].append({"vlan_id": 1002, "l2vni": 11002, "vrf": "CORP"})
        data["leaves"][1]["l2_mappings"].append({"vlan_id": 4000, "l2vni": 14000, "vrf": "CORP"})
        report = audit_vlan_vni.audit_vlan_vni(data)
        self.assertEqual(report["status"], "FAIL")
        reserved = [f for f in report["findings"] if f["category"] == "RESERVED_VLAN_GUARD"]
        self.assertEqual(len(reserved), 2)

    def test_local_and_fabric_vn_segment_collisions_fail(self) -> None:
        data = _clean_fabric()
        data["leaves"][0]["l2_mappings"].append({"vlan_id": 30, "l2vni": 10010, "vrf": "CORP"})
        report = audit_vlan_vni.audit_vlan_vni(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("VN_SEGMENT_COLLISION", {f["category"] for f in report["findings"]})

    def test_cross_leaf_vlan_to_vni_mismatch_fails(self) -> None:
        data = _clean_fabric()
        data["leaves"][1]["l2_mappings"][1]["l2vni"] = 10999
        report = audit_vlan_vni.audit_vlan_vni(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("VLAN_TO_VNI_MISMATCH", {f["category"] for f in report["findings"]})

    def test_l3vni_uniqueness_and_l2_l3_vni_collision_fail(self) -> None:
        data = _clean_fabric()
        data["leaves"][1]["l3_vnis"].append({"vrf": "GUEST", "l3vni": 10020, "vlan_id": 3002})
        report = audit_vlan_vni.audit_vlan_vni(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("VN_SEGMENT_COLLISION", cats)

        vrf_drift = _clean_fabric()
        vrf_drift["leaves"][1]["l3_vnis"][0]["l3vni"] = 50099
        report_drift = audit_vlan_vni.audit_vlan_vni(vrf_drift)
        self.assertEqual(report_drift["status"], "FAIL")
        self.assertIn("L3VNI_UNIQUENESS", {f["category"] for f in report_drift["findings"]})

    def test_out_of_bounds_vlan_and_vni_raise_value_error(self) -> None:
        bad_vlan = _clean_fabric()
        bad_vlan["leaves"][0]["l2_mappings"][0]["vlan_id"] = 4095
        with self.assertRaises(ValueError):
            audit_vlan_vni.audit_vlan_vni(bad_vlan)

        bad_vni = _clean_fabric()
        bad_vni["leaves"][0]["l2_mappings"][0]["l2vni"] = 0
        with self.assertRaises(ValueError):
            audit_vlan_vni.audit_vlan_vni(bad_vni)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_vlan_vni.py"), "--input", str(LAB_DIR / "sample_input.json")],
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
            {"RESERVED_VLAN_GUARD", "VLAN_TO_VNI_MISMATCH", "VN_SEGMENT_COLLISION", "L3VNI_UNIQUENESS"} <= cats
        )


if __name__ == "__main__":
    unittest.main()
