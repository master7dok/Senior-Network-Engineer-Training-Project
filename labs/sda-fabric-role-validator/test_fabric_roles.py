#!/usr/bin/env python3
"""Unit tests for validate_fabric_roles.py (stdlib unittest, offline)."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
SCRIPT = LAB_DIR / "validate_fabric_roles.py"
SAMPLE = LAB_DIR / "sample_input.json"
sys.path.insert(0, str(LAB_DIR))

import validate_fabric_roles as mod  # noqa: E402


class TestFabricRoleValidator(unittest.TestCase):
    def _clean_payload(self) -> dict:
        return {
            "fabric_name": "clean-hq-sda",
            "sites": {"hq-campus": {"endpoint_count": 2000, "ap_count": 120}},
            "nodes": [
                {"hostname": "cpb-01", "site": "hq-campus", "platform": "C9500-48Y4C", "roles": ["control_plane", "border"]},
                {"hostname": "cpb-02", "site": "hq-campus", "platform": "C9500-48Y4C", "roles": ["control_plane", "border"]},
                {"hostname": "edge-01", "site": "hq-campus", "platform": "C9300-48P", "roles": ["edge", "ewlc"]},
                {"hostname": "edge-02", "site": "hq-campus", "platform": "C9200L-48P", "roles": ["edge"]},
                {"hostname": "ext-01", "site": "hq-campus", "platform": "IE-3400-8T2S", "roles": ["extended_node"]},
            ],
        }

    def test_clean_fabric_returns_exit_zero(self) -> None:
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

    def test_sample_flags_c9200_ie3400_and_advisories(self) -> None:
        data = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.validate_fabric_roles(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("ROLE_UNSUPPORTED_PLATFORM", codes)
        self.assertIn("ROLE_UNKNOWN_PLATFORM", codes)
        self.assertIn("ROLE_FIAB_SCALE_ADVISORY", codes)
        self.assertIn("ROLE_EWLC_HA_ADVISORY", codes)
        unsupported_scopes = {f["scope"] for f in report["findings"] if f["code"] == "ROLE_UNSUPPORTED_PLATFORM"}
        self.assertIn("hq-edge-c9200-01", unsupported_scopes)
        self.assertIn("hq-ext-ie3400-01", unsupported_scopes)

    def test_single_cp_and_single_border_spof_detection(self) -> None:
        payload = {
            "fabric_name": "spof-test",
            "nodes": [
                {"hostname": "cpb-01", "site": "site-a", "platform": "C9500-48Y4C", "roles": ["control_plane", "border"]},
                {"hostname": "edge-01", "site": "site-a", "platform": "C9300-48P", "roles": ["edge"]},
            ],
        }
        report = mod.validate_fabric_roles(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ROLE_SINGLE_CP_SPOF", codes)
        self.assertIn("ROLE_MISSING_BORDER_REDUNDANCY", codes)

    def test_single_fiab_allowed_when_opted_in(self) -> None:
        payload = {
            "fabric_name": "fiab-branch",
            "sites": {"branch-1": {"allow_single_fiab": True, "endpoint_count": 300}},
            "nodes": [
                {"hostname": "br-fiab-01", "site": "branch-1", "platform": "C9300-48P", "roles": ["fiab", "ewlc"]}
            ],
        }
        report = mod.validate_fabric_roles(payload)
        self.assertEqual(report["status"], "HEALTHY")

    def test_malformed_json_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{invalid", encoding="utf-8")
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
            [sys.executable, "-B", str(SCRIPT), "--input", str(LAB_DIR / "missing.json")],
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
