#!/usr/bin/env python3
"""Unit tests for aci-l3out-routing."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_l3out_routing  # noqa: E402


def _clean_l3out_fixture() -> dict:
    return {
        "tenant": "TEN-PRODUCTION",
        "vrf": "VRF-PROD",
        "l3outs": [
            {
                "name": "L3OUT-WAN-BGP",
                "vrf": "VRF-PROD",
                "protocol": "bgp",
                "l3_domain": "L3DOM-WAN-BGP",
                "logical_node_profiles": [
                    {
                        "name": "LNP-BL-115-116",
                        "nodes": [
                            {"node_id": 115, "router_id": "10.0.255.115"},
                            {"node_id": 116, "router_id": "10.0.255.116"},
                        ],
                    }
                ],
                "logical_interface_profiles": [
                    {
                        "name": "LIFP-BL115",
                        "node_id": 115,
                        "interface": "Eth1/47",
                        "type": "sub-if",
                        "encap": "vlan-3901",
                        "ip": "10.254.1.1/30",
                        "mtu": 9000,
                        "peer_mtu": 9000,
                    },
                    {
                        "name": "LIFP-BL116",
                        "node_id": 116,
                        "interface": "Eth1/48",
                        "type": "sub-if",
                        "encap": "vlan-3902",
                        "ip": "10.254.1.5/30",
                        "mtu": 9000,
                        "peer_mtu": 9000,
                    },
                ],
                "peers": [
                    {
                        "peer_id": "WAN-RTR-01",
                        "node_id": 115,
                        "protocol": "bgp",
                        "peer_ip": "10.254.1.2",
                        "local_asn": 65100,
                        "peer_asn": 65500,
                        "state": "Established",
                        "bfd_enabled": True,
                        "prefixes_received": 200,
                        "prefixes_advertised": 2,
                    },
                    {
                        "peer_id": "WAN-RTR-02",
                        "node_id": 116,
                        "protocol": "bgp",
                        "peer_ip": "10.254.1.6",
                        "local_asn": 65100,
                        "peer_asn": 65500,
                        "state": "Established",
                        "bfd_enabled": True,
                        "prefixes_received": 200,
                        "prefixes_advertised": 2,
                    },
                ],
                "export_route_control": {
                    "enabled": True,
                    "exported_prefixes": ["10.101.1.0/24", "10.104.1.0/24"],
                    "default_route_originate": False,
                },
                "import_route_control": {
                    "enabled": True,
                    "imported_prefixes": ["172.16.0.0/12"],
                },
                "external_epgs": [
                    {
                        "name": "EXTEPG-CORP-WAN",
                        "subnets": [
                            {"cidr": "172.16.0.0/12", "scopes": ["import-security", "import-rtctrl"]},
                            {"cidr": "0.0.0.0/0", "scopes": ["import-security"]},
                        ],
                    }
                ],
            }
        ],
        "bridge_domains": [
            {
                "name": "BD-WEB-101",
                "vrf": "VRF-PROD",
                "subnets": [{"cidr": "10.101.1.1/24", "scope": ["public"]}],
                "associated_l3outs": ["L3OUT-WAN-BGP"],
            }
        ],
        "return_path_probes": [
            {
                "source_bd": "BD-WEB-101",
                "destination_prefix": "172.16.10.0/24",
                "egress_l3out": "L3OUT-WAN-BGP",
                "ingress_l3out": "L3OUT-WAN-BGP",
                "egress_node_id": 115,
                "ingress_node_id": 115,
                "asymmetric": False,
            }
        ],
    }


class TestAciL3OutRouting(unittest.TestCase):
    def test_clean_dual_border_bgp_l3out_passes(self) -> None:
        report = audit_l3out_routing.audit_l3out_routing(_clean_l3out_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["critical_findings"], 0)
        self.assertEqual(report["l3outs"][0]["peers_up"], 2)

    def test_default_route_export_trap_on_extepg_fails(self) -> None:
        data = _clean_l3out_fixture()
        data["l3outs"][0]["external_epgs"][0]["subnets"][1]["scopes"].append("export-rtctrl")
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DEFAULT_ROUTE_EXPORT_TRAP", codes)

    def test_bd_associated_to_l3out_without_public_scope_fails(self) -> None:
        data = _clean_l3out_fixture()
        data["bridge_domains"][0]["subnets"][0]["scope"] = ["private"]
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("BD_SUBNET_NOT_PUBLIC", codes)

    def test_orphan_public_bd_and_bfd_disabled_produces_warn(self) -> None:
        data = _clean_l3out_fixture()
        data["l3outs"][0]["peers"][0]["bfd_enabled"] = False
        data["bridge_domains"].append(
            {
                "name": "BD-ERP-104",
                "vrf": "VRF-PROD",
                "subnets": [{"cidr": "10.104.1.1/24", "scope": ["public"]}],
                "associated_l3outs": [],
            }
        )
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("BFD_DISABLED", codes)
        self.assertIn("ORPHAN_PUBLIC_BD", codes)

    def test_ospf_mtu_mismatch_and_non_full_neighbor_fails(self) -> None:
        data = _clean_l3out_fixture()
        data["l3outs"][0]["protocol"] = "ospf"
        data["l3outs"][0]["logical_interface_profiles"][0]["peer_mtu"] = 1500
        data["l3outs"][0]["peers"] = [
            {
                "peer_id": "FW-ALPHA-HA",
                "node_id": 115,
                "protocol": "ospf",
                "peer_ip": "10.254.1.2",
                "area_id": "0.0.0.0",
                "state": "ExStart",
                "bfd_enabled": True,
                "prefixes_received": 0,
                "prefixes_advertised": 2,
            }
        ]
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("INTERFACE_MTU_MISMATCH", codes)
        self.assertIn("PEERING_DOWN", codes)

    def test_multi_l3out_transit_loop_risk_detected(self) -> None:
        data = _clean_l3out_fixture()
        second = json.loads(json.dumps(data["l3outs"][0]))
        second["name"] = "L3OUT-PARTNER-BGP"
        second["export_route_control"]["enabled"] = False
        data["l3outs"].append(second)
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("TRANSIT_ROUTING_RISK", codes)

    def test_return_path_asymmetry_and_missing_l3_domain_fails(self) -> None:
        data = _clean_l3out_fixture()
        data["l3outs"][0]["l3_domain"] = ""
        data["return_path_probes"][0]["ingress_l3out"] = "L3OUT-FW-OSPF"
        data["return_path_probes"][0]["asymmetric"] = True
        report = audit_l3out_routing.audit_l3out_routing(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("MISSING_L3_DOMAIN", codes)
        self.assertIn("ASYMMETRIC_RETURN_PATH", codes)

    def test_missing_required_fields_raises_value_error(self) -> None:
        bad = _clean_l3out_fixture()
        bad["l3outs"] = []
        with self.assertRaises(ValueError):
            audit_l3out_routing.audit_l3out_routing(bad)

        bad_ip = _clean_l3out_fixture()
        bad_ip["l3outs"][0]["peers"][0]["peer_ip"] = "999.1.1.1"
        with self.assertRaises(ValueError):
            audit_l3out_routing.audit_l3out_routing(bad_ip)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_l3out_routing.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        codes = {f["code"] for f in payload["findings"]}
        self.assertIn("DEFAULT_ROUTE_EXPORT_TRAP", codes)
        self.assertIn("INTERFACE_MTU_MISMATCH", codes)
        self.assertIn("BD_SUBNET_NOT_PUBLIC", codes)
        self.assertIn("ASYMMETRIC_RETURN_PATH", codes)


if __name__ == "__main__":
    unittest.main()
