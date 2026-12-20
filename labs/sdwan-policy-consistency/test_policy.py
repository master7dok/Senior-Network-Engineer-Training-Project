#!/usr/bin/env python3
"""Unit tests for sdwan-policy-consistency."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_policy  # noqa: E402


def _clean_bundle() -> dict:
    return {
        "sla_classes": ["SLA_VOICE", "SLA_BIZ"],
        "prefix_lists": ["PFX_CORP"],
        "app_lists": ["APP_VOICE"],
        "site_lists": ["SITES_BRANCH"],
        "vpn_lists": ["VPN_10"],
        "policies": [
            {
                "name": "AAR_CLEAN",
                "type": "app-route",
                "applied_site_lists": ["SITES_BRANCH"],
                "applied_vpn_lists": ["VPN_10"],
                "default_action": "backup-sla",
                "sequences": [
                    {"seq": 10, "match": {"app_list": "APP_VOICE"}, "action": "sla-class", "sla_class": "SLA_VOICE"},
                    {"seq": 20, "match": {"prefix_list": "PFX_CORP"}, "action": "sla-class", "sla_class": "SLA_BIZ"},
                ],
            }
        ],
    }


class TestPolicyConsistency(unittest.TestCase):
    def test_clean_bundle_passes(self) -> None:
        report = audit_policy.audit_policies(_clean_bundle())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)
        self.assertTrue(report["simulated_evidence"])

    def test_sequence_shadowing_detected(self) -> None:
        data = _clean_bundle()
        data["policies"][0]["sequences"].insert(
            0, {"seq": 5, "match": {"app_list": "any"}, "action": "sla-class", "sla_class": "SLA_BIZ"}
        )
        report = audit_policy.audit_policies(data)
        self.assertIn("SEQUENCE_SHADOWED", {f["code"] for f in report["findings"]})

    def test_undefined_references_detected(self) -> None:
        data = _clean_bundle()
        data["policies"][0]["applied_site_lists"] = ["MISSING_SITE"]
        data["policies"][0]["sequences"][0]["sla_class"] = "MISSING_SLA"
        report = audit_policy.audit_policies(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("UNDEFINED_SITE_LIST", codes)
        self.assertIn("UNDEFINED_SLA_CLASS", codes)

    def test_conflicting_action_and_duplicate_seq(self) -> None:
        data = _clean_bundle()
        data["policies"][0]["sequences"].append(
            {"seq": 10, "match": {"app_list": "APP_VOICE"}, "action": "drop"}
        )
        report = audit_policy.audit_policies(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DUPLICATE_SEQUENCE_NUMBER", codes)
        self.assertIn("CONFLICTING_RULE_ACTION", codes)

    def test_overlapping_policy_attachment(self) -> None:
        data = _clean_bundle()
        data["policies"].append(
            {
                "name": "AAR_DUP",
                "type": "app-route",
                "applied_site_lists": ["SITES_BRANCH"],
                "applied_vpn_lists": ["VPN_10"],
                "default_action": "backup-sla",
                "sequences": [],
            }
        )
        report = audit_policy.audit_policies(data)
        self.assertIn("OVERLAPPING_POLICY_ATTACHMENT", {f["code"] for f in report["findings"]})

    def test_invalid_input_raises(self) -> None:
        with self.assertRaises(ValueError):
            audit_policy.audit_policies({"policies": []})

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_policy.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)


if __name__ == "__main__":
    unittest.main()
