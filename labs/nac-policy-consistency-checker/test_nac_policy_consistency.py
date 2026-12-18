#!/usr/bin/env python3
"""Unit tests for NAC Policy Set & Authorization Rule Consistency Checker."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import check_nac_policies as cnp  # noqa: E402


def make_clean_policies() -> dict:
    """Create a compliant NAC policy set fixture."""
    return {
        "metadata": {"site": "test-pol", "collected_utc": "2026-12-18T20:05:00Z"},
        "catalog": {
            "dacls": ["DACL_CORP", "DACL_CRIT"],
            "vlans": [10, 900],
            "sgts": ["10"],
            "service_templates": ["CRIT_TMPL"],
        },
        "policy_sets": [
            {
                "policy_set_id": "PS_WIRED",
                "name": "Wired 802.1X",
                "rank": 1,
                "enabled": True,
                "critical_auth_verified": True,
                "conditions": [{"attribute": "Device_Type", "operator": "EQUALS", "value": "Switches"}],
                "authz_rules": [
                    {
                        "rule_id": "R1",
                        "name": "Corp Laptop",
                        "rank": 1,
                        "enabled": True,
                        "match_mode": "ALL",
                        "conditions": [
                            {"attribute": "Auth_Method", "operator": "EQUALS", "value": "EAP-TLS"},
                            {"attribute": "AD_Group", "operator": "EQUALS", "value": "Domain_Computers"},
                        ],
                        "profile": {"name": "Corp_Prof", "dacl": "DACL_CORP", "vlan": 10, "sgt": "10", "permit_any": False},
                    },
                    {
                        "rule_id": "R2",
                        "name": "Critical Auth",
                        "rank": 2,
                        "enabled": True,
                        "match_mode": "ALL",
                        "conditions": [{"attribute": "Result_Type", "operator": "EQUALS", "value": "AAA-Timeout"}],
                        "profile": {"name": "Crit_Prof", "dacl": "DACL_CRIT", "vlan": 900, "service_template": "CRIT_TMPL", "is_critical_auth": True},
                    },
                    {
                        "rule_id": "R99",
                        "name": "Default Deny",
                        "rank": 99,
                        "enabled": True,
                        "match_mode": "ALL",
                        "conditions": [],
                        "profile": {"name": "DenyAccess", "deny_access": True},
                    },
                ],
            }
        ],
    }


class TestNacPolicyConsistency(unittest.TestCase):
    """Verify rule shadowing, dangling refs, wildcards, and Critical-Auth rules."""

    def test_clean_policy_exits_zero(self) -> None:
        report = cnp.check_nac_policies(make_clean_policies())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_rule_shadowing_and_dangling_refs_exit_two(self) -> None:
        doc = make_clean_policies()
        rules = doc["policy_sets"][0]["authz_rules"]
        # Insert broad rule at rank 1 shadowing existing R1 at rank 2
        rules.insert(
            0,
            {
                "rule_id": "R0_BROAD",
                "name": "Broad EAP-TLS",
                "rank": 0 + 1,
                "enabled": True,
                "match_mode": "ALL",
                "conditions": [{"attribute": "Auth_Method", "operator": "EQUALS", "value": "EAP-TLS"}],
                "profile": {"name": "Missing_Ref", "dacl": "NONEXISTENT_DACL", "vlan": 888, "sgt": "777"},
            },
        )
        rules[1]["rank"] = 2
        rules[2]["rank"] = 3
        report = cnp.check_nac_policies(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("UNREACHABLE_SHADOWED_RULE", cats)
        self.assertIn("DANGLING_POLICY_ARTIFACT_REF", cats)

    def test_policy_set_shadowed_by_earlier_catchall(self) -> None:
        doc = make_clean_policies()
        doc["policy_sets"][0]["conditions"] = []  # Unconditional Policy Set rank 1
        second = json.loads(json.dumps(doc["policy_sets"][0]))
        second["policy_set_id"] = "PS_SECOND"
        second["rank"] = 2
        second["conditions"] = [{"attribute": "Location", "operator": "EQUALS", "value": "Branch"}]
        doc["policy_sets"].append(second)
        report = cnp.check_nac_policies(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertIn("POLICY_SET_SHADOWED", {f.category for f in report.findings})

    def test_missing_critical_auth_and_wildcard_mab_exit_two(self) -> None:
        doc = make_clean_policies()
        ps = doc["policy_sets"][0]
        ps["critical_auth_verified"] = False
        ps["authz_rules"] = [
            {
                "rule_id": "M1",
                "name": "MAB Permit Any",
                "rank": 1,
                "enabled": True,
                "match_mode": "ALL",
                "conditions": [{"attribute": "Auth_Method", "operator": "EQUALS", "value": "MAB"}],
                "profile": {"name": "Permit_All", "permit_any": True, "vlan": 10},
            },
            ps["authz_rules"][2],
        ]
        report = cnp.check_nac_policies(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("MISSING_CRITICAL_AUTH_FALLBACK", cats)
        self.assertIn("OVERLY_PERMISSIVE_WILDCARD_RULE", cats)

    def test_warn_only_missing_default_deny_and_scoped_broad_permit_exit_one(self) -> None:
        doc = make_clean_policies()
        ps = doc["policy_sets"][0]
        ps["authz_rules"][0]["profile"]["permit_any"] = True
        ps["authz_rules"] = ps["authz_rules"][:2]  # Remove explicit default deny
        report = cnp.check_nac_policies(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual({f.category for f in report.findings}, {"BROAD_PERMISSIVE_RULE", "MISSING_DEFAULT_DENY_RULE"})

    def test_bundled_fixture_statuses(self) -> None:
        doc = cnp.load_input(LAB_DIR / "sample_input.json")
        report = cnp.check_nac_policies(doc)
        self.assertEqual(report.exit_code, 2)
        by_ps = {p.policy_set_id: p for p in report.policy_set_summaries}
        self.assertEqual(by_ps["PS_WIRED_CORP"].status, "HEALTHY")
        self.assertEqual(by_ps["PS_WIRELESS_CORP_WARN"].status, "WARN")
        self.assertEqual(by_ps["PS_IOT_FAULTY"].status, "CRITICAL")

    def test_cli_outputs_and_invalid_input(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_policies()), encoding="utf-8")
            j_out = tp / "pol.json"
            m_out = tp / "pol.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_nac_policies.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("NAC Policy Set & Authorization Rule Audit", m_out.read_text(encoding="utf-8"))

            bad_p = tp / "bad.json"
            bad_p.write_text('{"catalog":{"dacls":[],"vlans":[],"sgts":[]},"policy_sets":[]}', encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_nac_policies.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
