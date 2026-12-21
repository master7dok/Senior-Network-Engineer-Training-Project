#!/usr/bin/env python3
"""Unit tests for aci-epg-binding-validator."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import validate_epg_bindings  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "nodes": [
            {"node_id": 111, "role": "leaf", "vpc_peer_group": "VPC-PG-111-112", "port_local_vlan": False},
            {"node_id": 112, "role": "leaf", "vpc_peer_group": "VPC-PG-111-112", "port_local_vlan": False},
            {"node_id": 113, "role": "leaf", "vpc_peer_group": "VPC-PG-113-114", "port_local_vlan": False},
        ],
        "vlan_pools": [
            {"pool_id": "VP-PHYS-STATIC", "allocation_mode": "static", "ranges": ["101-120"]},
        ],
        "domains": [
            {"domain_id": "PHYS-DOM-PROD", "domain_type": "phys", "vlan_pool": "VP-PHYS-STATIC", "aeps": ["AEP-PROD-SERVERS"]},
        ],
        "paths": [
            {
                "tDn": "topology/pod-1/protpaths-111-112/pathep-[IFS-SRV-VPC-10]",
                "path_type": "vpc",
                "nodes": [111, 112],
                "interface": "Eth1/10",
                "aep": "AEP-PROD-SERVERS",
            },
            {
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
                "path_type": "access",
                "nodes": [113],
                "interface": "Eth1/5",
                "aep": "AEP-PROD-SERVERS",
            },
        ],
        "epg_bindings": [
            {
                "binding_id": "B1",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-DB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/protpaths-111-112/pathep-[IFS-SRV-VPC-10]",
                "encap": "vlan-103",
                "mode": "regular",
                "instrImedcy": "immediate",
            }
        ],
    }


class TestAciEpgBindingValidator(unittest.TestCase):
    def test_clean_vpc_static_binding_passes(self) -> None:
        report = validate_epg_bindings.validate_epg_bindings(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["verdict_counts"]["VALID"], 1)
        self.assertEqual(report["bindings"][0]["verdict"], "VALID")

    def test_same_leaf_overlapping_vlan_across_epgs_fails(self) -> None:
        data = _clean_fixture()
        data["paths"].append(
            {
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/6]",
                "path_type": "access",
                "nodes": [113],
                "interface": "Eth1/6",
                "aep": "AEP-PROD-SERVERS",
            }
        )
        data["epg_bindings"] = [
            {
                "binding_id": "B-WEB",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-WEB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
                "encap": "vlan-101",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
            {
                "binding_id": "B-DEV",
                "tenant": "TEN-DEVELOPMENT",
                "ap": "AP-DEV-SANDBOX",
                "epg": "EPG-DEV-APP",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/6]",
                "encap": "vlan-101",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
        ]
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["verdict_counts"]["CONFLICT"], 2)
        self.assertEqual(report["fabric_conflicts"][0]["type"], "SAME_LEAF_ENCAP_CONFLICT")

    def test_port_local_vlan_allows_same_leaf_different_port_same_vlan(self) -> None:
        data = _clean_fixture()
        data["nodes"][2]["port_local_vlan"] = True
        data["paths"].append(
            {
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/6]",
                "path_type": "access",
                "nodes": [113],
                "interface": "Eth1/6",
                "aep": "AEP-PROD-SERVERS",
            }
        )
        data["epg_bindings"] = [
            {
                "binding_id": "B-WEB",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-WEB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
                "encap": "vlan-101",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
            {
                "binding_id": "B-DEV",
                "tenant": "TEN-DEVELOPMENT",
                "ap": "AP-DEV-SANDBOX",
                "epg": "EPG-DEV-APP",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/6]",
                "encap": "vlan-101",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
        ]
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["fabric_conflict_count"], 0)

    def test_fault_f0467_out_of_pool_and_missing_domain(self) -> None:
        data = _clean_fixture()
        data["epg_bindings"][0]["encap"] = "vlan-199"
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["bindings"][0]["verdict"], "FAULT_F0467")
        self.assertIn("encap-out-of-pool", report["bindings"][0]["faults"][0])

        data2 = _clean_fixture()
        data2["epg_bindings"][0]["epg_domains"] = []
        report2 = validate_epg_bindings.validate_epg_bindings(data2)
        self.assertEqual(report2["bindings"][0]["verdict"], "FAULT_F0467")
        self.assertIn("missing-domain", report2["bindings"][0]["faults"][0])

    def test_multiple_untagged_and_asymmetric_vpc_conflict(self) -> None:
        data = _clean_fixture()
        data["paths"].append(
            {
                "tDn": "topology/pod-1/paths-111/pathep-[eth1/5]",
                "path_type": "access",
                "nodes": [111],
                "interface": "Eth1/5",
                "aep": "AEP-PROD-SERVERS",
            }
        )
        data["epg_bindings"] = [
            {
                "binding_id": "B-U1",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-WEB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
                "encap": "vlan-101",
                "mode": "untagged",
                "instrImedcy": "immediate",
            },
            {
                "binding_id": "B-U2",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-APP",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-113/pathep-[eth1/5]",
                "encap": "vlan-102",
                "mode": "native",
                "instrImedcy": "immediate",
            },
            {
                "binding_id": "B-VPC",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-DB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/protpaths-111-112/pathep-[IFS-SRV-VPC-10]",
                "encap": "vlan-103",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
            {
                "binding_id": "B-ASYM",
                "tenant": "TEN-PRODUCTION",
                "ap": "AP-ERP-3TIER",
                "epg": "EPG-DB",
                "epg_domains": ["PHYS-DOM-PROD"],
                "tDn": "topology/pod-1/paths-111/pathep-[eth1/5]",
                "encap": "vlan-103",
                "mode": "regular",
                "instrImedcy": "immediate",
            },
        ]
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "FAIL")
        conflict_types = {c["type"] for c in report["fabric_conflicts"]}
        self.assertIn("MULTIPLE_UNTAGGED_ON_PATH", conflict_types)
        self.assertIn("VPC_ASYMMETRIC_BINDING", conflict_types)

    def test_missing_aep_telemetry_returns_insufficient_evidence_warn(self) -> None:
        data = _clean_fixture()
        data["paths"][0]["aep"] = None
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["bindings"][0]["verdict"], "INSUFFICIENT_EVIDENCE")

    def test_contradictory_reported_f0467_on_clean_chain_fails(self) -> None:
        data = _clean_fixture()
        data["epg_bindings"][0]["fault_code"] = "F0467"
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["bindings"][0]["verdict"], "INSUFFICIENT_EVIDENCE")
        self.assertEqual(report["summary"]["contradiction_count"], 1)

    def test_boundary_reserved_vlan_and_invalid_encap_raises(self) -> None:
        data = _clean_fixture()
        data["epg_bindings"][0]["encap"] = "vlan-3967"
        report = validate_epg_bindings.validate_epg_bindings(data)
        self.assertEqual(report["bindings"][0]["verdict"], "FAULT_F0467")

        bad = _clean_fixture()
        bad["epg_bindings"][0]["encap"] = "vlan-4096"
        with self.assertRaises(ValueError):
            validate_epg_bindings.validate_epg_bindings(bad)

        bad_tdn = _clean_fixture()
        bad_tdn["epg_bindings"][0]["tDn"] = "topology/pod-1/paths-999/pathep-[eth1/1]"
        report_bad_tdn = validate_epg_bindings.validate_epg_bindings(bad_tdn)
        self.assertEqual(report_bad_tdn["bindings"][0]["verdict"], "FAULT_F0467")

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "validate_epg_bindings.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["bindings_evaluated"], 6)
        self.assertEqual(payload["summary"]["verdict_counts"]["VALID"], 1)
        self.assertEqual(payload["summary"]["verdict_counts"]["CONFLICT"], 2)
        self.assertEqual(payload["summary"]["verdict_counts"]["FAULT_F0467"], 2)
        self.assertEqual(payload["summary"]["verdict_counts"]["INSUFFICIENT_EVIDENCE"], 1)


if __name__ == "__main__":
    unittest.main()
