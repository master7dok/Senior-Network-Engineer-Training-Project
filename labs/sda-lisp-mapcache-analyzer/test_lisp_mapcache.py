#!/usr/bin/env python3
"""Unit tests for analyze_lisp_mapcache.py (stdlib unittest, offline)."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
SCRIPT = LAB_DIR / "analyze_lisp_mapcache.py"
SAMPLE = LAB_DIR / "sample_input.json"
sys.path.insert(0, str(LAB_DIR))

import analyze_lisp_mapcache as mod  # noqa: E402


class TestLispMapCacheAnalyzer(unittest.TestCase):
    def _clean_payload(self) -> dict:
        return {
            "fabric_name": "clean-campus-sda",
            "thresholds": {"silent_host_age_sec": 300, "stale_roam_grace_sec": 30},
            "control_plane_registrations": [
                {
                    "instance_id": 4099,
                    "eid": "10.10.20.10/32",
                    "rloc": "10.255.0.11",
                    "last_update_epoch": 1000,
                    "last_traffic_age_sec": 10,
                    "packets_in": 100,
                    "packets_out": 90,
                    "state": "registered",
                },
                {
                    "instance_id": 4099,
                    "eid": "10.10.20.254/32",
                    "rloc": "10.255.0.11",
                    "anycast": True,
                    "last_update_epoch": 1000,
                    "last_traffic_age_sec": 1,
                    "packets_in": 500,
                    "packets_out": 500,
                    "state": "registered",
                },
                {
                    "instance_id": 4099,
                    "eid": "10.10.20.254/32",
                    "rloc": "10.255.0.12",
                    "anycast": True,
                    "last_update_epoch": 1000,
                    "last_traffic_age_sec": 1,
                    "packets_in": 500,
                    "packets_out": 500,
                    "state": "registered",
                },
            ],
            "expected_endpoints": [
                {"instance_id": 4099, "eid": "10.10.20.10/32", "attached_rloc": "10.255.0.11"}
            ],
            "map_cache_entries": [
                {
                    "node": "edge-01",
                    "instance_id": 4099,
                    "eid": "10.10.20.10/32",
                    "cached_rloc": "10.255.0.11",
                    "action": "encapsulate",
                    "cache_age_sec": 5,
                    "last_update_epoch": 1000,
                    "drop_hits": 0,
                }
            ],
        }

    def test_clean_fabric_returns_healthy_exit_zero(self) -> None:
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
        self.assertEqual(report["summary"]["critical_findings"], 0)
        self.assertEqual(report["summary"]["warn_findings"], 0)

    def test_sample_detects_all_critical_and_warn_conditions(self) -> None:
        data = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.analyze_lisp_data(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("LISP_SILENT_HOST", codes)
        self.assertIn("LISP_DUPLICATE_EID_MULTI_RLOC", codes)
        self.assertIn("LISP_MISSING_REGISTRATION", codes)
        self.assertIn("LISP_STALE_ROAMED_RLOC", codes)
        self.assertIn("LISP_NEGATIVE_REPLY_DROP", codes)
        # Anycast gateway 10.10.20.254/32 must NOT be flagged as duplicate
        dup_eids = {f["eid"] for f in report["findings"] if f["code"] == "LISP_DUPLICATE_EID_MULTI_RLOC"}
        self.assertNotIn("10.10.20.254/32", dup_eids)

    def test_silent_host_boundary_threshold(self) -> None:
        payload = self._clean_payload()
        payload["control_plane_registrations"][0]["packets_in"] = 0
        payload["control_plane_registrations"][0]["last_traffic_age_sec"] = 300
        self.assertEqual(mod.analyze_lisp_data(payload)["status"], "HEALTHY")

        payload["control_plane_registrations"][0]["last_traffic_age_sec"] = 301
        report = mod.analyze_lisp_data(payload)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "LISP_SILENT_HOST")

    def test_roam_grace_window_edge_case(self) -> None:
        payload = self._clean_payload()
        payload["control_plane_registrations"][0]["rloc"] = "10.255.0.22"
        payload["control_plane_registrations"][0]["last_update_epoch"] = 1020
        payload["expected_endpoints"][0]["attached_rloc"] = "10.255.0.22"
        # Within 30s grace window -> should not flag stale roam yet
        payload["map_cache_entries"][0]["cache_age_sec"] = 10
        payload["map_cache_entries"][0]["last_update_epoch"] = 1000
        report = mod.analyze_lisp_data(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertNotIn("LISP_STALE_ROAMED_RLOC", codes)

    def test_malformed_json_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{not valid json", encoding="utf-8")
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
            [sys.executable, "-B", str(SCRIPT), "--input", str(LAB_DIR / "does_not_exist.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("not found", proc.stderr)

    def test_cli_sample_exits_two_text_mode(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(SCRIPT), "--input", str(SAMPLE)],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        self.assertIn("CRITICAL", proc.stdout)
        self.assertIn("Simulated evidence", proc.stdout)


if __name__ == "__main__":
    unittest.main()
