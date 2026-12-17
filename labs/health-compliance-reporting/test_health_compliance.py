#!/usr/bin/env python3
"""Unit tests for multi-site telemetry & CIS/NIS2 health compliance aggregator."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import health_compliance as hc  # noqa: E402


def make_clean_fleet(site_count: int = 12) -> tuple[dict, dict]:
    """Generate a healthy 12-site synthetic fleet passing all CIS/NIS2 and SLO checks."""
    policy = hc.load_policy(LAB_DIR / "cis_policy.json")
    sites = []
    for idx in range(1, site_count + 1):
        sites.append(
            {
                "site_id": f"site-{idx:02d}",
                "region": "EMEA",
                "primary_vendor": "cisco_iosxe",
                "telemetry": {
                    "packet_drop_pct": 0.01,
                    "cpu_pct": 35.0,
                    "memory_pct": 50.0,
                    "tls_cert_days_remaining": 180,
                    "bgp_flaps_24h": 0,
                    "error_budget_burn_rate": 0.8,
                },
                "controls": {
                    "CIS-1.1": True,
                    "CIS-2.1": True,
                    "CIS-3.1": True,
                    "CIS-4.1": True,
                    "CIS-5.1": True,
                    "CIS-6.1": True,
                },
            }
        )
    return {"metadata": {"snapshot_utc": "2026-12-17T08:00:00Z"}, "sites": sites}, policy


class TestHealthCompliance(unittest.TestCase):
    """Test executive/engineering aggregation, threshold gates, malformed feeds, and CLI exit codes."""

    def test_clean_12_site_fleet_passes_100_percent(self) -> None:
        feed, policy = make_clean_fleet(12)
        report = hc.evaluate_fleet_compliance(feed, policy)
        self.assertEqual(report.gate_status, "PASS")
        self.assertEqual(report.total_sites, 12)
        self.assertEqual(report.healthy_sites, 12)
        self.assertEqual(report.critical_sites, 0)
        self.assertEqual(report.fleet_compliance_pct, 100.0)

    def test_degraded_vs_critical_classification_and_burn_rate(self) -> None:
        feed, policy = make_clean_fleet(12)
        # Site 1 degraded via warning burn rate + TLS < 45d
        feed["sites"][0]["telemetry"]["error_budget_burn_rate"] = 2.5
        feed["sites"][0]["telemetry"]["tls_cert_days_remaining"] = 30
        # Site 2 critical via burn rate >= 6.0 and CIS-2.1 disabled
        feed["sites"][1]["telemetry"]["error_budget_burn_rate"] = 6.5
        feed["sites"][1]["controls"]["CIS-2.1"] = False

        report = hc.evaluate_fleet_compliance(feed, policy)
        self.assertEqual(report.gate_status, "FAIL")
        self.assertEqual(report.degraded_sites, 1)
        self.assertEqual(report.critical_sites, 1)
        self.assertEqual(report.max_burn_rate, 6.5)

    def test_compliance_percentage_threshold_breach_without_critical_sites(self) -> None:
        feed, policy = make_clean_fleet(2)
        # Fail only HIGH-severity controls (CIS-3.1, CIS-5.1) -> DEGRADED, 66.67% compliance (< 85%)
        for s in feed["sites"]:
            s["controls"]["CIS-3.1"] = False
            s["controls"]["CIS-5.1"] = False

        report = hc.evaluate_fleet_compliance(feed, policy)
        self.assertEqual(report.critical_sites, 0)
        self.assertEqual(report.degraded_sites, 2)
        self.assertAlmostEqual(report.fleet_compliance_pct, 66.67, places=2)
        self.assertEqual(report.gate_status, "FAIL")
        self.assertTrue(any("below minimum threshold" in r for r in report.gate_breach_reasons))

    def test_bundled_14_site_fixture_and_dual_audience_markdown(self) -> None:
        policy = hc.load_policy(LAB_DIR / "cis_policy.json")
        feed = hc.load_telemetry_feed(LAB_DIR / "telemetry_feed.json")
        report = hc.evaluate_fleet_compliance(feed, policy)

        self.assertEqual(report.total_sites, 14)
        self.assertEqual(report.critical_sites, 2)  # de-ber-branch, it-mil-hub
        self.assertEqual(report.degraded_sites, 2)  # fr-par-sales, us-sjc-cloud
        self.assertEqual(report.healthy_sites, 10)
        self.assertEqual(report.gate_status, "FAIL")

        exec_md = hc.render_markdown(report, audience="executive")
        self.assertIn("## Executive Summary", exec_md)
        self.assertNotIn("## Engineering Site-Level", exec_md)

        eng_md = hc.render_markdown(report, audience="engineering")
        self.assertIn("## Engineering Site-Level", eng_md)
        self.assertNotIn("## Executive Summary", eng_md)

    def test_malformed_feed_and_out_of_range_metrics_rejected(self) -> None:
        feed, _ = make_clean_fleet(1)
        feed["sites"][0]["telemetry"]["cpu_pct"] = 140.0
        with tempfile.TemporaryDirectory() as tmpdir:
            bad_range = Path(tmpdir) / "range.json"
            bad_range.write_text(json.dumps(feed), encoding="utf-8")
            with self.assertRaises(hc.ComplianceInputError):
                hc.load_telemetry_feed(bad_range)

            bad_json = Path(tmpdir) / "broken.json"
            bad_json.write_text("{not_valid", encoding="utf-8")
            with self.assertRaises(hc.ComplianceInputError):
                hc.load_telemetry_feed(bad_json)

    def test_cli_exit_codes_breach_vs_pass_vs_error(self) -> None:
        script = LAB_DIR / "health_compliance.py"
        # Bundled 14-site fixture fails critical gate -> exit code 2
        res_fail = subprocess.run(
            [sys.executable, str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_fail.returncode, 2)
        parsed = json.loads(res_fail.stdout)
        self.assertEqual(parsed["executive_summary"]["total_sites"], 14)

        # --audit-only exits 0
        res_audit = subprocess.run(
            [sys.executable, str(script), "--audit-only"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_audit.returncode, 0)

        # Clean 12-site feed exits 0
        feed, _ = make_clean_fleet(12)
        with tempfile.TemporaryDirectory() as tmpdir:
            clean_path = Path(tmpdir) / "clean.json"
            clean_path.write_text(json.dumps(feed), encoding="utf-8")
            res_ok = subprocess.run(
                [sys.executable, str(script), "--telemetry", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertEqual(json.loads(res_ok.stdout)["gate_status"], "PASS")

        # Invalid compliance threshold -> exit code 1
        res_err = subprocess.run(
            [sys.executable, str(script), "--min-compliance-pct", "150"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
