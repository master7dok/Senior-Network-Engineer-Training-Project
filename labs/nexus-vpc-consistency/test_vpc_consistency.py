#!/usr/bin/env python3
"""Unit tests for nexus-vpc-consistency."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_vpc_consistency  # noqa: E402


def _clean_pair() -> dict:
    peer_cfg = {
        "hostname": "n9k-a",
        "global": {
            "domain_id": 10,
            "stp_mode": "rapid-pvst",
            "stp_priority": 4096,
            "lacp_system_priority": 32667,
            "peer_switch": True,
            "peer_gateway": True,
        },
        "vpcs": [
            {
                "vpc_id": 10,
                "port_channel": "Po10",
                "mtu": 9216,
                "native_vlan": 999,
                "port_channel_mode": "active",
                "allowed_vlans": [10, 20, 30],
            }
        ],
    }
    return {
        "vpc_pair_name": "CLEAN-PAIR",
        "peer_a": json.loads(json.dumps(peer_cfg)),
        "peer_b": json.loads(json.dumps({**peer_cfg, "hostname": "n9k-b"})),
    }


class TestVpcConsistency(unittest.TestCase):
    def test_clean_symmetric_pair_passes(self) -> None:
        data = _clean_pair()
        data["peer_b"]["vpcs"][0]["allowed_vlans"] = "10,20,30"
        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_type1_global_domain_stp_lacp_and_peer_switch_mismatches(self) -> None:
        data = _clean_pair()
        data["peer_b"]["global"]["domain_id"] = 20
        data["peer_b"]["global"]["stp_mode"] = "mst"
        data["peer_b"]["global"]["stp_priority"] = 8192
        data["peer_b"]["global"]["lacp_system_priority"] = 100
        data["peer_b"]["global"]["peer_switch"] = False

        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["TYPE1_GLOBAL"], 5)

    def test_type1_interface_mtu_native_vlan_and_mode_mismatches(self) -> None:
        data = _clean_pair()
        data["peer_b"]["vpcs"][0]["mtu"] = 1500
        data["peer_b"]["vpcs"][0]["native_vlan"] = 1
        data["peer_b"]["vpcs"][0]["port_channel_mode"] = "on"

        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["TYPE1_INTERFACE"], 3)

    def test_type1_vlan_allowed_vlans_mismatch(self) -> None:
        data = _clean_pair()
        data["peer_b"]["vpcs"][0]["allowed_vlans"] = [10, 20, 40]
        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["TYPE1_VLAN"], 1)
        self.assertIn("only_peer_a=[30]", report["findings"][0]["detail"])
        self.assertIn("only_peer_b=[40]", report["findings"][0]["detail"])

    def test_type2_warning_peer_gateway_returns_warn(self) -> None:
        data = _clean_pair()
        data["peer_b"]["global"]["peer_gateway"] = False
        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["category_counts"]["TYPE2_WARNING"], 1)

    def test_missing_config_global_field_and_unpaired_vpc(self) -> None:
        data = _clean_pair()
        del data["peer_b"]["global"]["lacp_system_priority"]
        data["peer_a"]["vpcs"].append({
            "vpc_id": 50,
            "port_channel": "Po50",
            "mtu": 9216,
            "native_vlan": 1,
            "port_channel_mode": "active",
            "allowed_vlans": [50],
        })
        report = audit_vpc_consistency.audit_vpc_consistency(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["MISSING_CONFIG"], 2)

    def test_invalid_inputs_raise_value_error(self) -> None:
        data = _clean_pair()
        data["peer_a"]["global"]["stp_priority"] = 5000  # Not multiple of 4096
        with self.assertRaises(ValueError):
            audit_vpc_consistency.audit_vpc_consistency(data)

        bad_vlan = _clean_pair()
        bad_vlan["peer_a"]["vpcs"][0]["allowed_vlans"] = "10,5000"
        with self.assertRaises(ValueError):
            audit_vpc_consistency.audit_vpc_consistency(bad_vlan)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_vpc_consistency.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        counts = payload["summary"]["category_counts"]
        self.assertEqual(counts["TYPE1_GLOBAL"], 1)
        self.assertEqual(counts["TYPE1_INTERFACE"], 1)
        self.assertEqual(counts["TYPE1_VLAN"], 1)
        self.assertEqual(counts["TYPE2_WARNING"], 1)
        self.assertEqual(counts["MISSING_CONFIG"], 1)


if __name__ == "__main__":
    unittest.main()
