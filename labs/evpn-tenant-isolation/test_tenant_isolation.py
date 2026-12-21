#!/usr/bin/env python3
"""Unit tests for evpn-tenant-isolation."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_tenant_isolation  # noqa: E402


def _clean_tenants() -> dict:
    return {
        "fabric_name": "CLEAN-MULTI-TENANT",
        "vrfs": [
            {
                "vrf_name": "VRF-TENANT-A",
                "tenant": "TENANT-A",
                "rd": "192.0.2.1:100",
                "l3vni": 50100,
                "export_rts": ["65000:100"],
                "import_rts": ["65000:100"],
            },
            {
                "vrf_name": "VRF-TENANT-B",
                "tenant": "TENANT-B",
                "rd": "192.0.2.1:200",
                "l3vni": 50200,
                "export_rts": ["65000:200"],
                "import_rts": ["65000:200"],
            },
        ],
        "shared_service_policies": [],
    }


class TestEvpnTenantIsolation(unittest.TestCase):
    def test_clean_isolated_vrfs_pass(self) -> None:
        report = audit_tenant_isolation.audit_tenant_isolation(_clean_tenants())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)

    def test_authorized_shared_service_leak_is_allowed(self) -> None:
        data = _clean_tenants()
        data["vrfs"].append({
            "vrf_name": "VRF-SHARED",
            "tenant": "SHARED",
            "is_shared_service": True,
            "rd": "192.0.2.1:900",
            "l3vni": 50900,
            "export_rts": ["65000:900"],
            "import_rts": ["65000:900", "65000:100", "65000:200"],
        })
        data["vrfs"][0]["import_rts"].append("65000:900")
        data["vrfs"][1]["import_rts"].append("65000:900")
        data["shared_service_policies"] = [
            {
                "policy_id": "POL-A",
                "provider_vrf": "VRF-SHARED",
                "consumer_vrf": "VRF-TENANT-A",
                "rt": "target:65000:900",
                "return_rt": "65000:100",
            },
            {
                "policy_id": "POL-B",
                "provider_vrf": "VRF-SHARED",
                "consumer_vrf": "VRF-TENANT-B",
                "rt": "65000:900",
                "return_rt": "65000:200",
            },
        ]
        report = audit_tenant_isolation.audit_tenant_isolation(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["authorized_shared_leaks"], 4)

    def test_unauthorized_cross_tenant_rt_overlap_fails(self) -> None:
        data = _clean_tenants()
        data["vrfs"][1]["import_rts"].append("65000:100")
        report = audit_tenant_isolation.audit_tenant_isolation(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["CROSS_TENANT_RT_OVERLAP"], 1)

    def test_duplicate_l3vni_and_duplicate_rd_detected(self) -> None:
        data = _clean_tenants()
        data["vrfs"][1]["l3vni"] = 50100
        data["vrfs"][1]["rd"] = "192.0.2.1:100"
        report = audit_tenant_isolation.audit_tenant_isolation(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["DUPLICATE_L3VNI"], 1)
        self.assertEqual(report["summary"]["category_counts"]["DUPLICATE_RD"], 1)

    def test_missing_l3vni_and_empty_rt_detected(self) -> None:
        data = _clean_tenants()
        data["vrfs"][0]["l3vni"] = None
        data["vrfs"][1]["export_rts"] = []
        report = audit_tenant_isolation.audit_tenant_isolation(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["category_counts"]["MISSING_L3VNI"], 1)
        self.assertEqual(report["summary"]["category_counts"]["MISSING_RT"], 1)

    def test_stale_shared_service_policy_triggers_warn(self) -> None:
        data = _clean_tenants()
        data["shared_service_policies"] = [
            {
                "policy_id": "POL-MISSING",
                "provider_vrf": "VRF-TENANT-A",
                "consumer_vrf": "VRF-TENANT-B",
                "rt": "65000:999",
            }
        ]
        report = audit_tenant_isolation.audit_tenant_isolation(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["category_counts"]["POLICY_WARNING"], 1)

    def test_invalid_vni_or_rd_raises_value_error(self) -> None:
        bad_vni = _clean_tenants()
        bad_vni["vrfs"][0]["l3vni"] = 16777216  # > 24-bit VNI max
        with self.assertRaises(ValueError):
            audit_tenant_isolation.audit_tenant_isolation(bad_vni)

        bad_rd = _clean_tenants()
        bad_rd["vrfs"][0]["rd"] = "invalid-rd"
        with self.assertRaises(ValueError):
            audit_tenant_isolation.audit_tenant_isolation(bad_rd)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_tenant_isolation.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        counts = payload["summary"]["category_counts"]
        self.assertEqual(counts["DUPLICATE_RD"], 1)
        self.assertEqual(counts["DUPLICATE_L3VNI"], 1)
        self.assertEqual(counts["CROSS_TENANT_RT_OVERLAP"], 1)
        self.assertEqual(payload["summary"]["authorized_shared_leaks"], 2)


if __name__ == "__main__":
    unittest.main()
