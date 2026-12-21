#!/usr/bin/env python3
"""Unit tests for aci-bd-subnet-auditor."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_bd_subnets  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "bridge_domains": [
            {
                "tenant": "TEN-PRODUCTION",
                "name": "BD-WEB-101",
                "vrf": "VRF-PROD",
                "unicastRouting": True,
                "unkMacUcastAct": "proxy",
                "arpFlood": False,
                "limitIpLearnToSubnet": True,
                "associated_l3outs": ["L3OUT-WAN-BGP"],
                "subnets": [{"ip": "10.101.1.1/24", "scope": ["public"]}],
            },
            {
                "tenant": "TEN-SHARED",
                "name": "BD-SHARED-DNS-AD",
                "vrf": "VRF-SHARED",
                "unicastRouting": True,
                "unkMacUcastAct": "proxy",
                "arpFlood": False,
                "limitIpLearnToSubnet": True,
                "associated_l3outs": ["L3OUT-WAN-BGP"],
                "subnets": [{"ip": "10.90.0.1/24", "scope": ["public", "shared"]}],
            },
        ],
        "shared_service_expectations": [
            {
                "consumer_vrf": "VRF-PROD",
                "provider_bd": "TEN-SHARED/BD-SHARED-DNS-AD",
                "provider_cidr": "10.90.0.0/24",
            }
        ],
    }


class TestAciBdSubnetAuditor(unittest.TestCase):
    def test_clean_bd_and_shared_service_passes(self) -> None:
        report = audit_bd_subnets.audit_bd_subnets(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["fail_findings"], 0)
        self.assertEqual(report["summary"]["warn_findings"], 0)

    def test_disabled_unicast_routing_with_gateway_and_proxy_fails(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][0]["unicastRouting"] = False
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "FAIL")
        types = {f["type"] for f in report["findings"]}
        self.assertIn("UNICAST_ROUTING_DISABLED_WITH_GATEWAY", types)
        self.assertIn("PROXY_WITHOUT_UNICAST_ROUTING", types)

    def test_overlapping_cidr_in_same_vrf_fails(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"].append(
            {
                "tenant": "TEN-PRODUCTION",
                "name": "BD-OVERLAP",
                "vrf": "VRF-PROD",
                "unicastRouting": True,
                "unkMacUcastAct": "proxy",
                "arpFlood": False,
                "limitIpLearnToSubnet": True,
                "associated_l3outs": [],
                "subnets": [{"ip": "10.101.1.129/25", "scope": ["private"]}],
            }
        )
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["overlapping_subnet_count"], 1)
        self.assertIn("OVERLAPPING_SUBNET_IN_VRF", {f["type"] for f in report["findings"]})

    def test_shared_service_leak_gap_missing_shared_scope_fails(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][1]["subnets"][0]["scope"] = ["public"]
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["shared_service_leak_gap_count"], 1)

    def test_l3out_attached_to_private_only_subnet_fails(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][0]["subnets"][0]["scope"] = ["private"]
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("L3OUT_WITH_PRIVATE_ONLY_SUBNET", {f["type"] for f in report["findings"]})

    def test_unbounded_ip_learning_and_arp_flood_warn(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][0]["limitIpLearnToSubnet"] = False
        data["bridge_domains"][0]["arpFlood"] = True
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "WARN")
        types = {f["type"] for f in report["findings"]}
        self.assertIn("UNBOUNDED_IP_LEARNING", types)
        self.assertIn("ARP_FLOOD_ON_ROUTED_BD", types)

    def test_null_flags_return_insufficient_evidence_warn(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][0]["unicastRouting"] = None
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["insufficient_evidence_bds"], 1)

    def test_contradictory_private_and_public_scope_fails(self) -> None:
        data = _clean_fixture()
        data["bridge_domains"][0]["subnets"][0]["scope"] = ["private", "public"]
        report = audit_bd_subnets.audit_bd_subnets(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("CONTRADICTORY_SUBNET_SCOPE", {f["type"] for f in report["findings"]})

    def test_boundary_invalid_broadcast_ip_raises_value_error(self) -> None:
        bad = _clean_fixture()
        bad["bridge_domains"][0]["subnets"][0]["ip"] = "10.101.1.255/24"
        with self.assertRaises(ValueError):
            audit_bd_subnets.audit_bd_subnets(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_bd_subnets.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["bridge_domains_audited"], 5)
        self.assertEqual(payload["summary"]["overlapping_subnet_count"], 1)
        self.assertEqual(payload["summary"]["shared_service_leak_gap_count"], 1)
        self.assertEqual(payload["summary"]["insufficient_evidence_bds"], 1)


if __name__ == "__main__":
    unittest.main()
