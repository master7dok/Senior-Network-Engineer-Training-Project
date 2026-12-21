#!/usr/bin/env python3
"""Unit tests for multisite-tenant-extension."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_tenant_extension  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "msd_fabric": "MSD-EUROFORGE",
        "ndfc_cluster": "ND-CLUSTER-01",
        "member_sites": ["FAB-ALPHA", "FAB-BETA", "FAB-GAMMA"],
        "tenants": [
            {
                "tenant": "TENANT-ERP",
                "vrf_name": "TENANT-ERP",
                "expected_l3vni": 50100,
                "intended_sites": ["FAB-ALPHA", "FAB-BETA"],
                "expected_inter_site_rts": ["65100:50100"],
                "stretched_l2vnis": [
                    {
                        "l2vni": 10110,
                        "vlan_id": 110,
                        "intended_sites": ["FAB-ALPHA", "FAB-BETA"],
                        "expected_anycast_gw_ip": "10.10.11.1/24",
                        "expected_anycast_gw_mac": "2020.0000.00aa",
                        "require_multisite_ir": True,
                    }
                ],
                "site_deployments": {
                    "FAB-ALPHA": {
                        "vrf_present": True,
                        "l3vni": 50100,
                        "rd": "10.255.1.100:50100",
                        "export_rts": ["65100:50100"],
                        "import_rts": ["65100:50100"],
                        "nve_l3vni_attached": True,
                        "bgw_vrf_deployed": True,
                        "l2vnis": {
                            "10110": {
                                "present": True,
                                "vlan_id": 110,
                                "vrf_name": "TENANT-ERP",
                                "anycast_gw_ip": "10.10.11.1/24",
                                "anycast_gw_mac": "20:20:00:00:00:aa",
                                "multisite_ir_enabled": True,
                                "arp_suppression": True,
                            }
                        },
                    },
                    "FAB-BETA": {
                        "vrf_present": True,
                        "l3vni": 50100,
                        "rd": "10.255.2.100:50100",
                        "export_rts": ["65100:50100"],
                        "import_rts": ["65100:50100"],
                        "nve_l3vni_attached": True,
                        "bgw_vrf_deployed": True,
                        "l2vnis": {
                            "10110": {
                                "present": True,
                                "vlan_id": 110,
                                "vrf_name": "TENANT-ERP",
                                "anycast_gw_ip": "10.10.11.1/24",
                                "anycast_gw_mac": "2020.0000.00aa",
                                "multisite_ir_enabled": True,
                                "arp_suppression": True,
                            }
                        },
                    },
                },
            }
        ],
    }


class TestMultisiteTenantExtension(unittest.TestCase):
    def test_clean_extension_and_mac_normalization_passes(self) -> None:
        report = audit_tenant_extension.audit_tenant_extension(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)
        self.assertEqual(report["tenant_reports"][0]["status"], "ALIGNED")

    def test_anycast_gw_mac_and_multisite_ir_mismatch_fails(self) -> None:
        data = _clean_fixture()
        l2_beta = data["tenants"][0]["site_deployments"]["FAB-BETA"]["l2vnis"]["10110"]
        l2_beta["anycast_gw_mac"] = "2020.0000.00ff"
        l2_beta["multisite_ir_enabled"] = False
        report = audit_tenant_extension.audit_tenant_extension(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("ANYCAST_GW_MAC_MISMATCH", cats)
        self.assertIn("MULTISITE_IR_DISABLED", cats)

    def test_unintended_site_extension_fails(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["site_deployments"]["FAB-GAMMA"] = {
            "vrf_present": True,
            "l3vni": 50100,
            "bgw_vrf_deployed": True,
        }
        report = audit_tenant_extension.audit_tenant_extension(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(any(f["category"] == "UNINTENDED_SITE_EXTENSION" and f["site"] == "FAB-GAMMA" for f in report["findings"]))

    def test_missing_intended_site_and_l3vni_mismatch_fails(self) -> None:
        data = _clean_fixture()
        del data["tenants"][0]["site_deployments"]["FAB-BETA"]
        data["tenants"][0]["site_deployments"]["FAB-ALPHA"]["l3vni"] = 50999
        report = audit_tenant_extension.audit_tenant_extension(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("MISSING_TENANT_SITE_EXTENSION", cats)
        self.assertIn("L3VNI_MISMATCH", cats)

    def test_cross_tenant_l3vni_collision_detected(self) -> None:
        data = _clean_fixture()
        data["tenants"].append({
            "tenant": "TENANT-OT-WMS",
            "vrf_name": "TENANT-OT-WMS",
            "expected_l3vni": 50100,
            "intended_sites": ["FAB-ALPHA"],
            "expected_inter_site_rts": ["65100:50200"],
            "site_deployments": {
                "FAB-ALPHA": {
                    "vrf_present": True,
                    "l3vni": 50100,
                    "rd": "10.255.1.100:50200",
                    "export_rts": ["65100:50200"],
                    "import_rts": ["65100:50200"],
                    "nve_l3vni_attached": True,
                    "bgw_vrf_deployed": True,
                }
            },
        })
        report = audit_tenant_extension.audit_tenant_extension(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(any(f["category"] == "L3VNI_COLLISION" for f in report["findings"]))

    def test_missing_telemetry_and_vlan_drift_returns_warn(self) -> None:
        data = _clean_fixture()
        data["tenants"][0]["site_deployments"]["FAB-BETA"]["l2vnis"]["10110"]["vlan_id"] = 111
        data["tenants"][0]["site_deployments"]["FAB-BETA"]["nve_l3vni_attached"] = None
        report = audit_tenant_extension.audit_tenant_extension(data)
        self.assertEqual(report["status"], "WARN")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("L2VNI_VLAN_DRIFT", cats)
        self.assertIn("INSUFFICIENT_EVIDENCE", cats)

    def test_invalid_inputs_raise_value_error(self) -> None:
        bad_mac = _clean_fixture()
        bad_mac["tenants"][0]["stretched_l2vnis"][0]["expected_anycast_gw_mac"] = "not-a-mac"
        with self.assertRaises(ValueError):
            audit_tenant_extension.audit_tenant_extension(bad_mac)

        bad_site = _clean_fixture()
        bad_site["tenants"][0]["intended_sites"].append("FAB-UNKNOWN")
        with self.assertRaises(ValueError):
            audit_tenant_extension.audit_tenant_extension(bad_site)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_tenant_extension.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["tenants_audited"], 3)
        by_tenant = {t["tenant"]: t for t in payload["tenant_reports"]}
        self.assertEqual(by_tenant["TENANT-ERP"]["status"], "DRIFTED")
        self.assertEqual(by_tenant["TENANT-OT-WMS"]["status"], "DRIFTED")
        self.assertEqual(by_tenant["TENANT-SHARED"]["status"], "ALIGNED")


if __name__ == "__main__":
    unittest.main()
