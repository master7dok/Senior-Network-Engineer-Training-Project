#!/usr/bin/env python3
"""Unit tests for check_isis_underlay.py (stdlib unittest, offline)."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
SCRIPT = LAB_DIR / "check_isis_underlay.py"
SAMPLE = LAB_DIR / "sample_input.json"
sys.path.insert(0, str(LAB_DIR))

import check_isis_underlay as mod  # noqa: E402


class TestIsisUnderlayChecker(unittest.TestCase):
    def _clean_payload(self) -> dict:
        return {
            "fabric_name": "clean-isis-sda",
            "min_underlay_mtu": 9100,
            "routers": [
                {
                    "hostname": "core-01",
                    "net": "49.0001.1000.0000.0001.00",
                    "loopback0": "10.255.0.1/32",
                    "metric_style": "wide",
                    "loopback0_passive": True,
                },
                {
                    "hostname": "edge-01",
                    "net": "49.0001.1000.0000.0011.00",
                    "loopback0": "10.255.0.11/32",
                    "metric_style": "wide",
                    "loopback0_passive": True,
                },
            ],
            "links": [
                {
                    "link_id": "core-01_to_edge-01",
                    "a_node": "core-01",
                    "b_node": "edge-01",
                    "a_mtu": 9100,
                    "b_mtu": 9100,
                    "adjacency_state": "Up",
                    "network_type": "point-to-point",
                    "bfd_enabled": True,
                }
            ],
        }

    def test_clean_underlay_returns_exit_zero(self) -> None:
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

    def test_sample_detects_all_critical_and_warn_issues(self) -> None:
        data = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.check_isis_underlay(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("ISIS_DUPLICATE_SYSTEM_ID", codes)
        self.assertIn("ISIS_DUPLICATE_LOOPBACK0", codes)
        self.assertIn("ISIS_LOOPBACK0_NOT_SLASH32", codes)
        self.assertIn("ISIS_MISSING_WIDE_METRIC", codes)
        self.assertIn("ISIS_METRIC_STYLE_TRANSITION", codes)
        self.assertIn("ISIS_P2P_MTU_ASYMMETRY", codes)
        self.assertIn("ISIS_ADJACENCY_NOT_UP", codes)
        self.assertIn("ISIS_BFD_DISABLED", codes)
        self.assertIn("ISIS_LINK_NOT_P2P", codes)

    def test_warn_only_payload_exits_one(self) -> None:
        payload = self._clean_payload()
        payload["links"][0]["bfd_enabled"] = False
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "warn.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            proc = subprocess.run(
                [sys.executable, "-B", str(SCRIPT), "--input", str(p)],
                capture_output=True,
                text=True,
                check=False,
            )
        self.assertEqual(proc.returncode, 1)
        self.assertIn("ISIS_BFD_DISABLED", proc.stdout)

    def test_malformed_net_and_nonzero_nsel(self) -> None:
        payload = self._clean_payload()
        payload["routers"][0]["net"] = "49.0001.1000.0000.0001.01"
        payload["routers"][1]["net"] = "BAD-NET"
        report = mod.check_isis_underlay(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ISIS_NET_INVALID_NSEL", codes)
        self.assertIn("ISIS_NET_MALFORMED", codes)

    def test_malformed_json_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("[unterminated", encoding="utf-8")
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
            [sys.executable, "-B", str(SCRIPT), "--input", str(LAB_DIR / "nope.json")],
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
