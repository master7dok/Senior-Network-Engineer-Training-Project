#!/usr/bin/env python3
"""Unit tests for audit_sgt_matrix.py (stdlib unittest, offline)."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
SCRIPT = LAB_DIR / "audit_sgt_matrix.py"
SAMPLE = LAB_DIR / "sample_input.json"
sys.path.insert(0, str(LAB_DIR))

import audit_sgt_matrix as mod  # noqa: E402


class TestSgtMatrixAuditor(unittest.TestCase):
    def _clean_payload(self) -> dict:
        return {
            "fabric_name": "clean-trustsec",
            "target_mode": "enforce",
            "sgts": [
                {"tag": 0, "name": "Unknown", "zone": "unknown"},
                {"tag": 4, "name": "Corp_Users", "zone": "corp"},
                {"tag": 20, "name": "OT_PLCs", "zone": "ot"},
            ],
            "cells": [
                {"src_sgt": 0, "dst_sgt": 0, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 0, "dst_sgt": 4, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 0, "dst_sgt": 20, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 4, "dst_sgt": 0, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 4, "dst_sgt": 4, "action": "permit", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 4, "dst_sgt": 20, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 20, "dst_sgt": 0, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 20, "dst_sgt": 4, "action": "deny", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
                {"src_sgt": 20, "dst_sgt": 20, "action": "permit", "mode": "enforce", "ace_count": 1, "monitor_verified": True},
            ],
            "tcam_budgets": [
                {"device": "edge-01", "platform": "C9300-48P", "tcam_limit": 2000}
            ],
        }

    def test_clean_matrix_returns_exit_zero(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "clean.json"
            p.write_text(json.dumps(self._clean_payload()), encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, "-B", str(SCRIPT), "--input", str(p), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(proc.returncode, 0, proc.stderr)
        report = json.loads(proc.stdout)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["summary"]["missing_cells"], 0)

    def test_sample_detects_all_critical_and_warn_conditions(self) -> None:
        data = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.audit_sgt_matrix(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("SGT_UNKNOWN_PERMIT", codes)
        self.assertIn("SGT_CORP_TO_OT_PERMIT", codes)
        self.assertIn("SGT_MISSING_MATRIX_CELL", codes)
        self.assertIn("SGT_TCAM_OVERFLOW", codes)
        self.assertIn("SGT_TCAM_HIGH_UTILIZATION", codes)
        self.assertIn("SGT_CELL_STILL_MONITOR", codes)
        self.assertIn("SGT_ENFORCE_UNVERIFIED", codes)

    def test_tcam_80_and_100_percent_boundaries(self) -> None:
        payload = self._clean_payload()
        # total_ace_count is 9; limit 12 -> 75% (PASS)
        payload["tcam_budgets"] = [{"device": "sw-a", "platform": "C9300", "tcam_limit": 12}]
        self.assertEqual(mod.audit_sgt_matrix(payload)["status"], "HEALTHY")
        # limit 10 -> 90% (WARN)
        payload["tcam_budgets"] = [{"device": "sw-a", "platform": "C9300", "tcam_limit": 10}]
        rep_warn = mod.audit_sgt_matrix(payload)
        self.assertEqual(rep_warn["status"], "WARN")
        self.assertEqual(rep_warn["findings"][0]["code"], "SGT_TCAM_HIGH_UTILIZATION")
        # limit 8 -> 112.5% (CRITICAL)
        payload["tcam_budgets"] = [{"device": "sw-a", "platform": "C9300", "tcam_limit": 8}]
        rep_crit = mod.audit_sgt_matrix(payload)
        self.assertEqual(rep_crit["status"], "CRITICAL")
        self.assertEqual(rep_crit["findings"][0]["code"], "SGT_TCAM_OVERFLOW")

    def test_missing_cell_with_default_action_is_warn_only(self) -> None:
        payload = self._clean_payload()
        payload["default_cell_action"] = "deny"
        payload["cells"].pop()  # remove 20->20
        report = mod.audit_sgt_matrix(payload)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "SGT_MISSING_MATRIX_CELL")

    def test_malformed_json_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{oops", encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, "-B", str(SCRIPT), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("Malformed JSON", proc.stderr)

    def test_missing_file_exits_two(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), "--input", str(LAB_DIR / "absent.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("not found", proc.stderr)

    def test_cli_sample_exits_two(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), "--input", str(SAMPLE)],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("CRITICAL", proc.stdout)


if __name__ == "__main__":
    unittest.main()
