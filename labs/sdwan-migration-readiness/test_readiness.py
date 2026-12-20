#!/usr/bin/env python3
"""Unit tests for sdwan-migration-readiness."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_readiness  # noqa: E402


class TestMigrationReadiness(unittest.TestCase):
    def test_all_not_applicable_never_returns_go(self) -> None:
        data = {
            "site_id": "SITE-NA",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "NOT_APPLICABLE"},
                {"id": "G2", "mandatory": True, "status": "NOT_APPLICABLE"},
                {"id": "G3", "mandatory": False, "status": "NOT_APPLICABLE"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertNotEqual(report["decision"], "GO")
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["reason"], "INSUFFICIENT_EVIDENCE_ALL_NOT_APPLICABLE")

    def test_empty_gates_returns_no_go(self) -> None:
        report = check_readiness.evaluate_readiness({"site_id": "SITE-EMPTY", "gates": []})
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["reason"], "NO_GATES_PROVIDED")

    def test_only_optional_pass_returns_no_go(self) -> None:
        data = {
            "site_id": "SITE-OPT",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "NOT_APPLICABLE"},
                {"id": "G2", "mandatory": False, "status": "PASS"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["reason"], "NO_MANDATORY_PASSING_GATES")

    def test_mandatory_fail_returns_no_go(self) -> None:
        data = {
            "site_id": "SITE-FAIL",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "PASS"},
                {"id": "G2", "mandatory": True, "status": "FAIL", "note": "BFD down"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["summary"]["blocking_count"], 1)

    def test_mandatory_unknown_returns_no_go(self) -> None:
        data = {
            "site_id": "SITE-UNK",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "PASS"},
                {"id": "G2", "mandatory": True, "status": "UNKNOWN"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "NO_GO")

    def test_warn_returns_conditional_go(self) -> None:
        data = {
            "site_id": "SITE-WARN",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "PASS"},
                {"id": "G2", "mandatory": False, "status": "WARN"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "CONDITIONAL_GO")

    def test_clean_pass_returns_go(self) -> None:
        data = {
            "site_id": "SITE-GO",
            "gates": [
                {"id": "G1", "mandatory": True, "status": "PASS"},
                {"id": "G2", "mandatory": True, "status": "PASS"},
                {"id": "G3", "mandatory": False, "status": "NOT_APPLICABLE"},
            ],
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "GO")
        self.assertTrue(report["simulated_evidence"])

    def test_invalid_status_raises(self) -> None:
        with self.assertRaises(ValueError):
            check_readiness.evaluate_readiness({"gates": [{"id": "G1", "status": "MAYBE"}]})

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_readiness.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["decision"], "CONDITIONAL_GO")
        self.assertEqual(payload["device_tested"], 0)

    def test_contradictory_applicable_not_applicable_returns_no_go(self) -> None:
        data = {
            "gates": [
                {"id": "x", "status": "PASS"},
                {"id": "y", "mandatory": False, "applicable": True, "status": "NOT_APPLICABLE"},
            ]
        }
        report = check_readiness.evaluate_readiness(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["reason"], "CONTRADICTORY_APPLICABILITY")

    def test_conditional_not_checked_stale_requires_review_block_go(self) -> None:
        for st in ("UNKNOWN", "NOT_CHECKED", "STALE", "REQUIRES_REVIEW", "FAIL"):
            report = check_readiness.evaluate_readiness({
                "gates": [
                    {"id": "x", "status": "PASS"},
                    {"id": "y", "mandatory": False, "applicable": True, "status": st},
                ]
            })
            self.assertEqual(report["decision"], "NO_GO", f"Expected NO_GO for status {st}")

    def test_unjustified_exemption_returns_no_go(self) -> None:
        report = check_readiness.evaluate_readiness({
            "gates": [
                {"id": "x", "status": "PASS"},
                {"id": "y", "mandatory": False, "applicable": False, "status": "NOT_APPLICABLE", "justification": "no"},
            ]
        })
        self.assertEqual(report["decision"], "NO_GO")
        self.assertEqual(report["reason"], "UNJUSTIFIED_EXEMPTION")

    def test_invalid_boolean_values_raise(self) -> None:
        with self.assertRaises(ValueError):
            check_readiness.evaluate_readiness({"gates": [{"id": "x", "mandatory": "false", "status": "PASS"}]})
        with self.assertRaises(ValueError):
            check_readiness.evaluate_readiness({"gates": [{"id": "x", "applicable": 1, "status": "PASS"}]})


if __name__ == "__main__":
    unittest.main()
