#!/usr/bin/env python3
"""Unit tests for enterprise migration readiness and risk assessment tool."""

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

import assess_migration as am  # noqa: E402


def make_go_plan() -> dict:
    """Create a fully green GO migration plan."""
    return {
        "metadata": {"plan_id": "clean-migration-plan"},
        "waves": [
            {
                "wave_id": "wave-clean-01",
                "track": "catalyst_to_ex",
                "site": "pl-waw-campus1",
                "maintenance_window_min": 180,
                "estimated_cutover_min": 50,
                "rollback_duration_min": 30,
                "pre_snapshot_captured": True,
                "snapshot_age_hours": 1.0,
                "rollback_plan_tested": True,
                "checkpoint_verified": True,
                "change_freeze_active": False,
                "concurrent_window_conflicts": [],
                "out_of_band_access_verified": True,
                "dns_ttl_seconds": 60,
                "optical_links": [
                    {"link": "uplink-a", "rx_dbm": -3.0, "rx_sensitivity_dbm": -9.5}
                ],
                "l2_safety": {
                    "stp_bpdu_guard_verified": True,
                    "stp_root_guard_verified": True,
                    "mlag_dual_primary_configured": True,
                    "vrrp_preempt_delay_verified": True,
                },
                "track_checks": {"native_vlan_aligned": True, "radius_coa_parity": True},
            }
        ],
    }


class TestMigrationReadinessAssessor(unittest.TestCase):
    """Test risk gate scoring, GO/CONDITIONAL/NO_GO verdicts, schema errors, and CLI."""

    def test_clean_plan_returns_go_score_100(self) -> None:
        report = am.assess_migration_plan(make_go_plan())
        self.assertEqual(report.overall_verdict, "GO")
        self.assertEqual(report.overall_score, 100)
        self.assertEqual(report.remediation_checklist, [])

    def test_conditional_verdict_on_warn_gates_only(self) -> None:
        plan = make_go_plan()
        plan["waves"][0]["dns_ttl_seconds"] = 180
        plan["waves"][0]["optical_links"][0]["rx_dbm"] = -7.0  # 2.5 dB margin -> WARN
        report = am.assess_migration_plan(plan)
        self.assertEqual(report.overall_verdict, "CONDITIONAL")
        self.assertEqual(report.overall_score, 76)
        self.assertEqual(len(report.remediation_checklist), 2)

    def test_no_go_verdict_across_critical_risk_gates(self) -> None:
        plan = make_go_plan()
        w = plan["waves"][0]
        w["pre_snapshot_captured"] = False
        w["rollback_plan_tested"] = False
        w["optical_links"][0]["rx_dbm"] = -8.2  # 1.3 dB < 2.0 dB -> CRITICAL
        w["change_freeze_active"] = True
        w["dns_ttl_seconds"] = 3600
        w["l2_safety"]["stp_bpdu_guard_verified"] = False

        report = am.assess_migration_plan(plan)
        self.assertEqual(report.overall_verdict, "NO_GO")
        self.assertEqual(report.overall_score, 0)
        gates = {f.gate for f in report.waves[0].findings}
        self.assertTrue({
            "PRE_SNAPSHOT_MISSING",
            "ROLLBACK_UNVERIFIED",
            "OPTICAL_MARGIN_BELOW_2DB",
            "CHANGE_FREEZE_CONFLICT",
            "DNS_TTL_TOO_HIGH",
            "STP_SPLIT_BRAIN_HAZARD",
        }.issubset(gates))

    def test_bundled_five_track_plan_verdicts(self) -> None:
        data = am.load_migration_plan(LAB_DIR / "migration_plan.json")
        report = am.assess_migration_plan(data)
        self.assertEqual(report.overall_verdict, "NO_GO")
        self.assertEqual(report.waves_evaluated, 5)
        by_wave = {w.wave_id: w.verdict for w in report.waves}
        self.assertEqual(by_wave["wave-01-campus-cat-to-ex"], "GO")
        self.assertEqual(by_wave["wave-02-dc-nexus-to-arista"], "NO_GO")
        self.assertEqual(by_wave["wave-03-core-vlan-to-spbm"], "NO_GO")
        self.assertEqual(by_wave["wave-04-vpn-ssl-to-ztna"], "CONDITIONAL")
        self.assertEqual(by_wave["wave-05-k8s-ingress-to-gwapi"], "NO_GO")

    def test_malformed_schema_raises_input_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{broken", encoding="utf-8")
            with self.assertRaises(am.MigrationPlanInputError):
                am.load_migration_plan(bad)

            bad_track = Path(tmpdir) / "bad_track.json"
            plan = make_go_plan()
            plan["waves"][0]["track"] = "unknown_track"
            bad_track.write_text(json.dumps(plan), encoding="utf-8")
            with self.assertRaises(am.MigrationPlanInputError):
                am.load_migration_plan(bad_track)

    def test_cli_subprocess_json_md_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "assess_migration.py"

        res_nogo = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_nogo.returncode, 2)
        self.assertEqual(json.loads(res_nogo.stdout)["overall_verdict"], "NO_GO")

        with tempfile.TemporaryDirectory() as tmpdir:
            plan_path = Path(tmpdir) / "plan.json"
            out_md = Path(tmpdir) / "readiness.md"
            plan_path.write_text(json.dumps(make_go_plan()), encoding="utf-8")

            res_go = subprocess.run(
                [sys.executable, "-B", str(script), "--plan", str(plan_path), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_go.returncode, 0)
            self.assertIn("`GO`", out_md.read_text(encoding="utf-8"))

            cond_plan = copy.deepcopy(make_go_plan())
            cond_plan["waves"][0]["dns_ttl_seconds"] = 180
            plan_path.write_text(json.dumps(cond_plan), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--plan", str(plan_path), "--fail-on", "critical"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--plan", str(plan_path), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        res_err = subprocess.run(
            [sys.executable, "-B", str(script), "--plan", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
