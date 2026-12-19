#!/usr/bin/env python3
"""Unit tests for SD-Access Host Mobility & Roam Event Tracker."""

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

import track_host_mobility as mod


def _clean_payload() -> dict:
    return {
        "fabric_name": "CLEAN-MOBILITY",
        "thresholds": {
            "flap_roam_threshold": 3,
            "flap_window_sec": 60,
            "dereg_grace_sec": 15,
            "stale_cache_grace_sec": 30,
        },
        "events": [
            {
                "timestamp_epoch": 1000,
                "instance_id": 4099,
                "mac": "aa:bb:cc:11:22:33",
                "ip": "10.10.20.10",
                "event_type": "attach",
                "node": "EDGE-01",
                "rloc": "10.0.0.11",
            },
            {
                "timestamp_epoch": 1020,
                "instance_id": 4099,
                "mac": "aa:bb:cc:11:22:33",
                "ip": "10.10.20.10",
                "event_type": "roam",
                "node": "EDGE-02",
                "rloc": "10.0.0.12",
                "prev_rloc": "10.0.0.11",
            },
            {
                "timestamp_epoch": 1025,
                "instance_id": 4099,
                "mac": "aa:bb:cc:11:22:33",
                "ip": "10.10.20.10",
                "event_type": "deregister",
                "node": "EDGE-01",
                "rloc": "10.0.0.11",
            },
        ],
        "map_cache_snapshots": [
            {
                "timestamp_epoch": 1080,
                "node": "EDGE-03",
                "instance_id": 4099,
                "mac": "aa:bb:cc:11:22:33",
                "cached_rloc": "10.0.0.12",
            }
        ],
    }


class TestHostMobilityTracker(unittest.TestCase):
    def test_clean_single_roam_healthy(self) -> None:
        report = mod.track_host_mobility(_clean_payload())
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["evidence_status"], "Simulated evidence (Device tested: 0)")
        self.assertEqual(report["host_timelines"][0]["roam_count"], 1)

    def test_sample_detects_flap_stale_and_missing_dereg(self) -> None:
        payload = json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))
        report = mod.track_host_mobility(payload)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "CRITICAL")
        self.assertIn("HOST_FLAPPING", codes)
        self.assertIn("STALE_PREV_RLOC_CACHE", codes)
        self.assertIn("MISSING_DEREGISTRATION", codes)

    def test_exact_flap_threshold_boundary_not_flagged(self) -> None:
        payload = {
            "thresholds": {"flap_roam_threshold": 3, "flap_window_sec": 60, "dereg_grace_sec": 60},
            "events": [
                {"timestamp_epoch": 100, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "attach", "node": "E1", "rloc": "10.0.0.1"},
                {"timestamp_epoch": 110, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "roam", "node": "E2", "rloc": "10.0.0.2"},
                {"timestamp_epoch": 111, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "deregister", "node": "E1", "rloc": "10.0.0.1"},
                {"timestamp_epoch": 120, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "roam", "node": "E1", "rloc": "10.0.0.1"},
                {"timestamp_epoch": 121, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "deregister", "node": "E2", "rloc": "10.0.0.2"},
                {"timestamp_epoch": 130, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "roam", "node": "E2", "rloc": "10.0.0.2"},
                {"timestamp_epoch": 131, "instance_id": 4099, "mac": "aa:bb:cc:00:00:01", "ip": "10.10.20.1", "event_type": "deregister", "node": "E1", "rloc": "10.0.0.1"},
            ],
        }
        report = mod.track_host_mobility(payload)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["summary"]["flapping_hosts"], 0)

    def test_out_of_order_replay_sorted_cleanly(self) -> None:
        payload = _clean_payload()
        payload["events"].reverse()
        report = mod.track_host_mobility(payload)
        self.assertEqual(report["status"], "HEALTHY")
        self.assertEqual(report["host_timelines"][0]["authoritative_rloc"], "10.0.0.12")

    def test_missing_dereg_only_returns_warn_exit_1(self) -> None:
        payload = _clean_payload()
        payload["events"] = [e for e in payload["events"] if e["event_type"] != "deregister"]
        payload["map_cache_snapshots"] = [
            {"timestamp_epoch": 1100, "node": "EDGE-03", "instance_id": 4099, "mac": "aa:bb:cc:11:22:33", "cached_rloc": "10.0.0.12"}
        ]
        # Force event replay span past dereg_grace_sec (15s)
        payload["events"].append(
            {
                "timestamp_epoch": 1060,
                "instance_id": 4099,
                "mac": "aa:bb:cc:99:99:99",
                "ip": "10.10.20.99",
                "event_type": "attach",
                "node": "EDGE-03",
                "rloc": "10.0.0.13",
            }
        )
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "warn.json"
            p.write_text(json.dumps(payload), encoding="utf-8")
            stdout = io.StringIO()
            with redirect_stdout(stdout):
                rc = mod.main(["--input", str(p), "--format", "json"])
        self.assertEqual(rc, 1)
        report = json.loads(stdout.getvalue())
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "MISSING_DEREGISTRATION")

    def test_malformed_json_exit_2(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{\"events\": [", encoding="utf-8")
            stderr = io.StringIO()
            with redirect_stderr(stderr):
                rc = mod.main(["--input", str(bad)])
        self.assertEqual(rc, 2)
        self.assertIn("Malformed JSON", stderr.getvalue())

    def test_missing_file_exit_2(self) -> None:
        stderr = io.StringIO()
        with redirect_stderr(stderr):
            rc = mod.main(["--input", str(LAB_DIR / "no_file.json")])
        self.assertEqual(rc, 2)
        self.assertIn("Input file not found", stderr.getvalue())

    def test_cli_json_sample_exit_2(self) -> None:
        stdout = io.StringIO()
        with redirect_stdout(stdout):
            rc = mod.main(["--input", str(LAB_DIR / "sample_input.json"), "--format", "json"])
        self.assertEqual(rc, 2)
        summary = json.loads(stdout.getvalue())["summary"]
        self.assertEqual(summary["flapping_hosts"], 1)
        self.assertGreaterEqual(summary["stale_cache_entries"], 1)


if __name__ == "__main__":
    unittest.main()
