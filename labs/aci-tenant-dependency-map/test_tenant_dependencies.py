#!/usr/bin/env python3
"""Unit tests for aci-tenant-dependency-map."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import map_tenant_dependencies  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "tenants": [
            {
                "name": "TEN-PRODUCTION",
                "vrfs": [{"name": "VRF-PROD", "pcEnfPref": "enforced"}],
                "bridge_domains": [
                    {
                        "name": "BD-WEB-101",
                        "vrf": "VRF-PROD",
                        "unicast_routing": True,
                        "subnets": [{"ip": "10.101.1.1/24", "scope": ["public"]}],
                    }
                ],
                "app_profiles": [
                    {
                        "name": "AP-ERP-3TIER",
                        "epgs": [
                            {"name": "EPG-WEB", "bd": "BD-WEB-101", "domains": ["PHYS-DOM-PROD"]},
                        ],
                    }
                ],
            }
        ],
    }


class TestAciTenantDependencyMap(unittest.TestCase):
    def test_clean_tenant_graph_passes(self) -> None:
        report = map_tenant_dependencies.map_tenant_dependencies(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["epgs"], 1)
        self.assertEqual(report["summary"]["subnets"], 1)
        self.assertEqual(report["findings"], [])
        relations = {e["relation"] for e in report["dependency_graph"]["edges"]}
        self.assertEqual(relations, {"contains", "fvRsCtx", "fvRsBd"})

    def test_missing_vrf_link_fails(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["bridge_domains"][0]["vrf"] = "VRF-DOES-NOT-EXIST"
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["missing_vrf_links"], 1)

        data_null = _clean_fixture()
        data_null["tenants"][0]["bridge_domains"][0]["vrf"] = None
        report_null = map_tenant_dependencies.map_tenant_dependencies(data_null)
        self.assertEqual(report_null["summary"]["missing_vrf_links"], 1)

    def test_orphaned_epg_missing_bd_fails(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["app_profiles"][0]["epgs"][0]["bd"] = "BD-MISSING"
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["orphaned_epgs"], 1)

    def test_orphaned_bd_warns(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["bridge_domains"].append(
            {
                "name": "BD-UNUSED",
                "vrf": "VRF-PROD",
                "unicast_routing": True,
                "subnets": [{"ip": "10.109.1.1/24", "scope": ["private"]}],
            }
        )
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["orphaned_bds"], 1)

    def test_routed_bd_with_epg_and_no_subnets_fails_missing_gateway(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["bridge_domains"][0]["subnets"] = []
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["missing_gateways"], 1)

    def test_common_tenant_vrf_resolution_passes(self) -> None:
        data = {
            "fabric": "DC-ALPHA-EUROFORGE",
            "tenants": [
                {
                    "name": "common",
                    "vrfs": [{"name": "default", "pcEnfPref": "enforced"}],
                    "bridge_domains": [
                        {
                            "name": "BD-COMMON-MGMT",
                            "vrf": "default",
                            "unicast_routing": True,
                            "subnets": [{"ip": "10.250.20.1/24", "scope": ["private"]}],
                        }
                    ],
                    "app_profiles": [
                        {
                            "name": "AP-COMMON",
                            "epgs": [{"name": "EPG-COMMON-MGMT", "bd": "BD-COMMON-MGMT", "domains": ["PHYS-DOM-PROD"]}],
                        }
                    ],
                },
                {
                    "name": "TEN-DEVELOPMENT",
                    "vrfs": [],
                    "bridge_domains": [
                        {
                            "name": "BD-DEV-201",
                            "vrf": "default",
                            "unicast_routing": True,
                            "subnets": [{"ip": "10.201.1.1/24", "scope": ["private"]}],
                        }
                    ],
                    "app_profiles": [
                        {
                            "name": "AP-DEV-SANDBOX",
                            "epgs": [{"name": "EPG-DEV-APP", "bd": "BD-DEV-201", "domains": ["PHYS-DOM-PROD"]}],
                        }
                    ],
                },
            ],
        }
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "PASS")
        self.assertIn(
            {"from": "fvCtx:common/default", "to": "fvBD:TEN-DEVELOPMENT/BD-DEV-201", "relation": "fvRsCtx"},
            report["dependency_graph"]["edges"],
        )

    def test_null_telemetry_and_contradictory_l2_public_subnet(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["bridge_domains"][0]["subnets"] = None
        report = map_tenant_dependencies.map_tenant_dependencies(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["insufficient_evidence"], 1)

        contra = _clean_fixture()
        contra["tenants"][0]["bridge_domains"][0]["unicast_routing"] = False
        report_contra = map_tenant_dependencies.map_tenant_dependencies(contra)
        self.assertEqual(report_contra["status"], "FAIL")
        self.assertEqual(report_contra["summary"]["contradictions"], 1)

    def test_boundary_network_ip_in_subnet_raises_value_error(self) -> None:
        bad = _clean_fixture()
        bad["tenants"][0]["bridge_domains"][0]["subnets"][0]["ip"] = "10.101.1.0/24"
        with self.assertRaises(ValueError):
            map_tenant_dependencies.map_tenant_dependencies(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "map_tenant_dependencies.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["missing_vrf_links"], 1)
        self.assertEqual(payload["summary"]["orphaned_epgs"], 1)
        self.assertEqual(payload["summary"]["orphaned_bds"], 2)
        self.assertEqual(payload["summary"]["missing_gateways"], 1)
        self.assertEqual(payload["summary"]["insufficient_evidence"], 1)


if __name__ == "__main__":
    unittest.main()
