#!/usr/bin/env python3
"""Unit tests for Fail-Safe 15-Gate Brownfield-to-SD-Access Migration Readiness Engine."""

from __future__ import annotations

import io
import json
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import assess_sda_migration as mod


def _all_pass_gates(ts: str = "2026-12-18T10:00:00Z") -> dict:
    return {gate_id: {"status": "PASS", "evidence_timestamp": ts} for gate_id, _, _, _ in mod.GATES}


def _single_site_payload(site: dict) -> dict:
    return {
        "program_name": "TEST-SDA-MIG",
        "as_of_utc": "2026-12-19T10:00:00Z",
        "policy": {
            "max_evidence_age_days": 14,
            "pilot_max_switches": 15,
            "wave1_max_switches": 60,
            "wave2_max_switches": 150,
            "max_switches_per_wave": 250,
        },
        "sites": [site],
    }


class TestSdaMigrationReadinessEngine(unittest.TestCase):
    def test_sample_exercises_all_6_statuses_and_7_decisions(self) -> None:
        payload = json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))
        report = mod.assess_sda_migration(payload)
        self.assertEqual(report["gate_definitions_count"], 15)
        self.assertEqual(report["evidence_status"], "Simulated evidence (Device tested: 0)")

        gate_counts = report["summary"]["gate_status_counts"]
        for status in ("NOT_CHECKED", "PASS", "FAIL", "NOT_APPLICABLE", "STALE", "REQUIRES_REVIEW"):
            self.assertGreater(gate_counts[status], 0, f"Expected status {status} in sample")

        dec_counts = report["summary"]["decision_counts"]
        for decision in (
            "GO_PILOT",
            "GO_WAVE",
            "CONDITIONAL_GO",
            "HOLD_STALE_EVIDENCE",
            "HOLD_PENDING_EVIDENCE",
            "HOLD_REVIEW",
            "NO_GO",
        ):
            self.assertEqual(dec_counts[decision], 1, f"Expected 1 site with decision {decision}")

    def test_all_pass_go_pilot_exit_0(self) -> None:
        payload = _single_site_payload(
            {
                "site_id": "PILOT-A",
                "region": "EU",
                "switch_count": 12,
                "endpoint_count": 300,
                "has_wireless": True,
                "has_ot_extended_nodes": False,
                "gates": _all_pass_gates(),
            }
        )
        payload["sites"][0]["gates"]["G12_EXTENDED_NODE_OT_PLAN"] = {"status": "NOT_APPLICABLE"}
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "go.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(p), "--format", "json"])
        self.assertEqual(rc, 0)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["overall_status"], "GO")
        self.assertEqual(report["sites"][0]["decision"], "GO_PILOT")
        self.assertEqual(report["sites"][0]["recommended_wave"], "PILOT")

    def test_zero_hardcoded_pass_empty_gates_fail_closed(self) -> None:
        payload = _single_site_payload(
            {
                "site_id": "EMPTY-01",
                "region": "EU",
                "switch_count": 8,
                "endpoint_count": 100,
                "has_wireless": True,
                "has_ot_extended_nodes": True,
                "gates": {},
            }
        )
        report = mod.assess_sda_migration(payload)
        site = report["sites"][0]
        self.assertEqual(site["decision"], "HOLD_PENDING_EVIDENCE")
        self.assertEqual(site["gate_counts"]["NOT_CHECKED"], 15)
        self.assertEqual(site["gate_counts"]["PASS"], 0)
        self.assertEqual(site["readiness_score_pct"], 0.0)

    def test_pass_without_timestamp_downgraded_to_not_checked(self) -> None:
        gates = _all_pass_gates()
        gates["G03_UNDERLAY_MTU_9100"] = {"status": "PASS"}
        payload = _single_site_payload(
            {"site_id": "NO-TS", "switch_count": 20, "endpoint_count": 400, "gates": gates}
        )
        report = mod.assess_sda_migration(payload)
        self.assertEqual(report["sites"][0]["decision"], "HOLD_PENDING_EVIDENCE")
        g03 = next(g for g in report["sites"][0]["gates"] if g["gate_id"] == "G03_UNDERLAY_MTU_9100")
        self.assertEqual(g03["status"], "NOT_CHECKED")

    def test_stale_evidence_holds_site_exit_1(self) -> None:
        gates = _all_pass_gates()
        gates["G04_UNDERLAY_ROUTING_CONVERGENCE"] = {
            "status": "PASS",
            "evidence_timestamp": "2026-11-01T00:00:00Z",
        }
        payload = _single_site_payload(
            {"site_id": "STALE-01", "switch_count": 30, "endpoint_count": 600, "gates": gates}
        )
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "stale.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(p), "--format", "json"])
        self.assertEqual(rc, 1)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["sites"][0]["decision"], "HOLD_STALE_EVIDENCE")

    def test_mandatory_gate_not_applicable_rejected_to_review(self) -> None:
        gates = _all_pass_gates()
        gates["G03_UNDERLAY_MTU_9100"] = {"status": "NOT_APPLICABLE"}
        payload = _single_site_payload(
            {"site_id": "BAD-NA", "switch_count": 25, "endpoint_count": 500, "waiver_approved": True, "gates": gates}
        )
        report = mod.assess_sda_migration(payload)
        self.assertEqual(report["sites"][0]["decision"], "HOLD_REVIEW")

    def test_malformed_json_and_missing_file_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{invalid", encoding="utf-8")
            err = io.StringIO()
            with redirect_stderr(err):
                rc_bad = mod.main(["--input", str(bad)])
        self.assertEqual(rc_bad, 2)
        self.assertIn("Malformed JSON", err.getvalue())

        err2 = io.StringIO()
        with redirect_stderr(err2):
            rc_missing = mod.main(["--input", str(LAB_DIR / "absent.json")])
        self.assertEqual(rc_missing, 2)
        self.assertIn("Input file not found", err2.getvalue())

    def test_cli_sample_exit_2_and_wave_sizing(self) -> None:
        stdout = io.StringIO()
        with redirect_stdout(stdout):
            rc = mod.main(["--input", str(LAB_DIR / "sample_input.json"), "--format", "json"])
        self.assertEqual(rc, 2)
        report = json.loads(stdout.getvalue())
        self.assertIn("PILOT", report["wave_sizing"])
        self.assertIn("WAVE_1", report["wave_sizing"])
        self.assertIn("WAVE_2", report["wave_sizing"])
        self.assertIn("HOLD", report["wave_sizing"])


if __name__ == "__main__":
    unittest.main()
