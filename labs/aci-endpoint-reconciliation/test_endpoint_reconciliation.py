#!/usr/bin/env python3
"""Unit tests for aci-endpoint-reconciliation."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import reconcile_endpoints  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "leaf_teps": {
            "ALPHA-LEAF-101": "10.0.0.111",
            "ALPHA-LEAF-102": "10.0.0.112",
            "ALPHA-LEAF-103": "10.0.0.113",
        },
        "endpoints": [
            {
                "endpoint_id": "EP-CLEAN",
                "mac": "00:50:56:88:01:01",
                "expected_ip": "10.101.1.11",
                "tenant": "TEN-PRODUCTION",
                "bd": "BD-WEB-101",
                "epg": "EPG-WEB",
                "bd_config": {
                    "unicast_routing": True,
                    "limit_ip_learn_to_subnet": True,
                    "subnets": ["10.101.1.0/24"],
                },
                "leaf_epm": {
                    "local_present": True,
                    "local_leaf": "ALPHA-LEAF-103",
                    "local_tep": "10.0.0.113",
                    "learned_ips": ["10.101.1.11"],
                    "drop_reason": None,
                    "remote_xr_caches": [
                        {"leaf": "ALPHA-LEAF-101", "learned_tep": "10.0.0.113", "stale": False}
                    ],
                },
                "coop": {
                    "present": True,
                    "coop_tep": "10.0.0.113",
                    "coop_ip": "10.101.1.11",
                    "status": "active",
                },
                "apic": {
                    "known": True,
                    "reported_leaf": "ALPHA-LEAF-103",
                    "reported_ip": "10.101.1.11",
                    "expected_active": True,
                },
            }
        ],
    }


class TestAciEndpointReconciliation(unittest.TestCase):
    def test_clean_reconciled_endpoint_passes(self) -> None:
        report = reconcile_endpoints.reconcile_endpoints(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["verdict_counts"]["RECONCILED"], 1)
        self.assertEqual(report["endpoints"][0]["discrepancy_types"], [])

    def test_silent_host_detected(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["leaf_epm"] = {
            "local_present": False,
            "local_leaf": None,
            "local_tep": None,
            "learned_ips": [],
            "drop_reason": None,
            "remote_xr_caches": [],
        }
        data["endpoints"][0]["coop"] = {"present": False, "coop_tep": None, "coop_ip": None, "status": None}
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("SILENT_HOST", report["endpoints"][0]["discrepancy_types"])

    def test_stale_remote_xr_cache_detected(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["leaf_epm"]["remote_xr_caches"] = [
            {"leaf": "ALPHA-LEAF-102", "learned_tep": "10.0.0.111", "stale": False}
        ]
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("STALE_REMOTE_CACHE", report["endpoints"][0]["discrepancy_types"])

    def test_missing_ip_gleaning_detected(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["leaf_epm"]["learned_ips"] = []
        data["endpoints"][0]["coop"]["coop_ip"] = None
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("MISSING_IP_GLEANING", report["endpoints"][0]["discrepancy_types"])

    def test_limit_ip_learn_to_subnet_drop_detected(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["expected_ip"] = "192.168.99.50"
        data["endpoints"][0]["leaf_epm"]["learned_ips"] = []
        data["endpoints"][0]["leaf_epm"]["drop_reason"] = "limit-ip-learn-to-subnet"
        data["endpoints"][0]["coop"]["coop_ip"] = None
        data["endpoints"][0]["apic"]["reported_ip"] = None
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["endpoints"][0]["discrepancy_types"], ["LIMIT_IP_LEARN_TO_SUBNET_DROP"])

    def test_coop_epm_tep_mismatch_and_apic_drift_detected(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["coop"]["coop_tep"] = "10.0.0.111"
        data["endpoints"][0]["apic"]["reported_leaf"] = "ALPHA-LEAF-101"
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        types = set(report["endpoints"][0]["discrepancy_types"])
        self.assertIn("COOP_EPM_TEP_MISMATCH", types)
        self.assertIn("APIC_EPM_DRIFT", types)

    def test_missing_telemetry_warns_insufficient_evidence(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["coop"]["present"] = None
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["endpoints"][0]["verdict"], "INSUFFICIENT_EVIDENCE")

    def test_contradictory_epm_learned_ips_when_absent_fails(self) -> None:
        data = _clean_fixture()
        data["endpoints"][0]["leaf_epm"]["local_present"] = False
        report = reconcile_endpoints.reconcile_endpoints(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["endpoints"][0]["verdict"], "INSUFFICIENT_EVIDENCE")
        self.assertEqual(report["summary"]["contradiction_count"], 1)

    def test_boundary_invalid_mac_raises_value_error(self) -> None:
        bad = _clean_fixture()
        bad["endpoints"][0]["mac"] = "not-a-mac"
        with self.assertRaises(ValueError):
            reconcile_endpoints.reconcile_endpoints(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "reconcile_endpoints.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["endpoints_reconciled"], 6)
        self.assertEqual(payload["summary"]["verdict_counts"]["RECONCILED"], 1)
        self.assertEqual(payload["summary"]["verdict_counts"]["DISCREPANCY"], 4)
        self.assertEqual(payload["summary"]["verdict_counts"]["INSUFFICIENT_EVIDENCE"], 1)


if __name__ == "__main__":
    unittest.main()
