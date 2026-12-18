#!/usr/bin/env python3
"""Unit tests for Enterprise NAC Phase Migration Readiness Assessor."""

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

import assess_nac_migration as anm  # noqa: E402


def make_clean_site(site_id: str = "site-01", current: str = "Low-Impact", target: str = "Closed") -> dict:
    """Create a GO-ready site entry."""
    return {
        "site_id": site_id,
        "region": "AMER",
        "switch_count": 40,
        "endpoint_count": 800,
        "current_mode": current,
        "target_mode": target,
        "profiling_certainty_pct": 97.0,
        "unknown_endpoint_pct": 0.2,
        "active_auth_failure_pct": 0.1,
        "critical_auth_configured": True,
        "critical_auth_action": "authorize",
        "critical_auth_vlan_or_acl_ok": True,
        "ip_helper_configured_on_svis": True,
        "voice_cdp_lldp_med_enabled": True,
        "multi_domain_configured": True,
        "ot_exclusion_list_approved": True,
        "ot_endpoint_count": 10,
        "pre_auth_acl_verified": True,
        "rollback_plan_tested": True,
    }


def make_clean_doc() -> dict:
    return {
        "metadata": {"program_name": "test-rollout", "collected_utc": "2026-12-18T20:35:00Z"},
        "sites": [make_clean_site()],
    }


class TestNacMigrationReadiness(unittest.TestCase):
    """Verify Monitor -> Low-Impact -> Closed gates and 50-site portfolio checks."""

    def test_clean_closed_readiness_exits_zero(self) -> None:
        report = anm.assess_nac_migration(make_clean_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.go_count, 1)
        self.assertEqual(report.findings, [])

    def test_direct_monitor_to_closed_skip_and_missing_critical_auth_exit_two(self) -> None:
        doc = make_clean_doc()
        s = doc["sites"][0]
        s["current_mode"] = "Monitor"
        s["target_mode"] = "Closed"
        s["critical_auth_action"] = "deny"
        s["ip_helper_configured_on_svis"] = False
        report = anm.assess_nac_migration(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertEqual(report.blocked_count, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "UNSAFE_DIRECT_MONITOR_TO_CLOSED_SKIP",
            "MISSING_OR_BROKEN_CRITICAL_AUTH",
            "MISSING_IP_HELPER_FOR_PROFILING",
        }.issubset(cats))

    def test_unapproved_ot_voice_and_untested_rollback_exit_two(self) -> None:
        doc = make_clean_doc()
        s = doc["sites"][0]
        s["ot_exclusion_list_approved"] = False
        s["voice_cdp_lldp_med_enabled"] = False
        s["rollback_plan_tested"] = False
        report = anm.assess_nac_migration(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("UNAPPROVED_OT_EXCLUSIONS_FOR_CLOSED_MODE", cats)
        self.assertIn("VOICE_MULTI_DOMAIN_NOT_READY", cats)
        self.assertIn("MISSING_TESTED_ROLLBACK_PLAN", cats)

    def test_warn_only_closed_profiling_92_and_unknown_1pct_exit_one(self) -> None:
        doc = make_clean_doc()
        s = doc["sites"][0]
        s["profiling_certainty_pct"] = 92.5
        s["unknown_endpoint_pct"] = 1.0
        s["active_auth_failure_pct"] = 0.5
        report = anm.assess_nac_migration(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual(report.conditional_go_count, 1)
        self.assertEqual(
            {f.category for f in report.findings},
            {
                "CLOSED_MODE_PROFILING_BELOW_95",
                "CLOSED_MODE_UNKNOWN_ENDPOINTS_ELEVATED",
                "ACTIVE_AUTH_FAILURES_ELEVATED",
            },
        )

    def test_low_impact_transition_allows_clean_monitor_site(self) -> None:
        doc = {"metadata": {"program_name": "wave1"}, "sites": [make_clean_site("s-li", "Monitor", "Low-Impact")]}
        report = anm.assess_nac_migration(doc)
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.go_count, 1)

    def test_bundled_50_site_fixture_totals_and_statuses(self) -> None:
        doc = anm.load_input(LAB_DIR / "sample_input.json")
        report = anm.assess_nac_migration(doc)
        self.assertEqual(report.sites_evaluated, 50)
        self.assertEqual(report.total_switches, 2000)
        self.assertEqual(report.total_endpoints, 40000)
        self.assertEqual(report.go_count, 48)
        self.assertEqual(report.conditional_go_count, 1)
        self.assertEqual(report.blocked_count, 1)
        self.assertEqual(report.exit_code, 2)

    def test_cli_outputs_and_invalid_percentage(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_doc()), encoding="utf-8")
            j_out = tp / "mig.json"
            m_out = tp / "mig.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "assess_nac_migration.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("NAC Phase Migration Readiness Report", m_out.read_text(encoding="utf-8"))

            bad = make_clean_doc()
            bad["sites"][0]["profiling_certainty_pct"] = 150.0
            bad_p = tp / "bad.json"
            bad_p.write_text(json.dumps(bad), encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "assess_nac_migration.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
