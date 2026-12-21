#!/usr/bin/env python3
"""Unit tests for multisite-incident-timeline."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import correlate_incident_timeline  # noqa: E402


def _base_incident() -> dict:
    return {
        "incident_id": "INC-TEST-01",
        "fabric_name": "TEST-FABRIC",
        "policy": {
            "max_ntp_skew_warning_ms": 500,
            "correlation_window_seconds": 60,
            "require_complete_clock_offsets": True,
        },
        "clock_offsets": {
            "site1-bgw-01": {"offset_ms": 10000, "ntp_synced": False},  # 10s fast
            "site2-bgw-01": {"offset_ms": -5000, "ntp_synced": False},  # 5s slow
            "ndfc-controller": {"offset_ms": 0, "ntp_synced": True},
        },
        "events": [
            {
                "event_id": "E-SYSLOG-EARLY",
                "source_type": "syslog",
                "device": "site2-bgw-01",
                "timestamp": "2026-12-21T12:00:00.000Z",  # true UTC = 12:00:05.000Z
                "severity": "CRITICAL",
                "category": "INTERFACE_DOWN",
                "plane": "physical",
                "state_transition": "UP->DOWN",
                "message": "DCI uplink down",
            },
            {
                "event_id": "E-BGP-LATE-RAW",
                "source_type": "bgp",
                "device": "site1-bgw-01",
                "timestamp": "2026-12-21T12:00:20.000Z",  # true UTC = 12:00:10.000Z
                "severity": "ERROR",
                "category": "BGP_EVPN_DOWN",
                "plane": "overlay-evpn",
                "state_transition": "UP->DOWN",
                "message": "EVPN peer down",
            },
            {
                "event_id": "E-CTRL-GREEN",
                "source_type": "controller",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:00:12.000Z",  # true UTC = 12:00:12.000Z (after root cause!)
                "severity": "INFO",
                "category": "CONTROLLER_HEALTH_OK",
                "plane": "mgmt-plane",
                "state_transition": "OK",
                "message": "OOB mgmt healthy",
            },
        ],
    }


class TestIncidentTimelineCorrelator(unittest.TestCase):
    def test_ntp_skew_inversion_detects_true_root_cause_and_false_green(self) -> None:
        # Make site2-bgw-01 raw timestamp look LATER than site1-bgw-01 raw timestamp,
        # while true normalized UTC is EARLIER!
        data = _base_incident()
        data["clock_offsets"]["site1-bgw-01"]["offset_ms"] = 20000  # +20s fast
        data["clock_offsets"]["site2-bgw-01"]["offset_ms"] = -20000  # -20s slow
        # site2 raw 12:00:00 -> true 12:00:20; site1 raw 12:00:30 -> true 12:00:10
        data["events"][0]["timestamp"] = "2026-12-21T12:00:00.000Z"  # true 12:00:20
        data["events"][1]["timestamp"] = "2026-12-21T12:00:15.000Z"  # true 11:59:55 -> earlier!
        data["events"][2]["timestamp"] = "2026-12-21T12:00:05.000Z"  # true 12:00:05

        report = correlate_incident_timeline.correlate_incident_timeline(data)
        self.assertEqual(report["status"], "CORRELATED")
        self.assertEqual(report["root_cause_transition"]["event_id"], "E-BGP-LATE-RAW")
        self.assertEqual(report["root_cause_transition"]["raw_order"], 3)
        self.assertEqual(report["root_cause_transition"]["normalized_order"], 1)
        self.assertGreater(report["clock_skew_audit"]["chronological_inversions_count"], 0)
        self.assertEqual(report["summary"]["false_green_alerts_count"], 1)
        self.assertEqual(report["false_green_alerts"][0]["event_id"], "E-CTRL-GREEN")

    def test_green_before_fault_is_baseline_not_false_green(self) -> None:
        data = _base_incident()
        data["events"][2]["timestamp"] = "2026-12-21T11:59:50.000Z"  # before root cause
        report = correlate_incident_timeline.correlate_incident_timeline(data)
        self.assertEqual(report["summary"]["false_green_alerts_count"], 0)
        baseline_ev = [e for e in report["timeline"] if e["event_id"] == "E-CTRL-GREEN"][0]
        self.assertEqual(baseline_ev["role"], "HEALTHY_BASELINE")

    def test_recovery_closes_fault_plane_so_later_green_is_valid(self) -> None:
        data = _base_incident()
        data["events"] = [
            {
                "event_id": "E1",
                "source_type": "telemetry",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:00:00.000Z",
                "severity": "CRITICAL",
                "category": "DCI_DOWN",
                "plane": "underlay-dci",
                "state_transition": "UP->DOWN",
                "message": "Down",
            },
            {
                "event_id": "E2",
                "source_type": "telemetry",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:00:10.000Z",
                "severity": "INFO",
                "category": "DCI_UP",
                "plane": "underlay-dci",
                "state_transition": "DOWN->UP",
                "message": "Recovered",
            },
            {
                "event_id": "E3",
                "source_type": "controller",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:00:15.000Z",
                "severity": "INFO",
                "category": "CONTROLLER_HEALTH_OK",
                "plane": "underlay-dci",
                "state_transition": "OK",
                "message": "All healthy post recovery",
            },
        ]
        report = correlate_incident_timeline.correlate_incident_timeline(data)
        self.assertEqual(report["summary"]["recovery_transitions_count"], 1)
        self.assertEqual(report["summary"]["false_green_alerts_count"], 0)

    def test_correlation_window_boundary_includes_exact_and_excludes_outside(self) -> None:
        data = _base_incident()
        data["events"] = [
            {
                "event_id": "E-ROOT",
                "source_type": "syslog",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:00:00.000Z",
                "severity": "CRITICAL",
                "category": "LINK_DOWN",
                "plane": "physical",
                "state_transition": "UP->DOWN",
                "message": "Root",
            },
            {
                "event_id": "E-AT-60S",
                "source_type": "bgp",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:01:00.000Z",  # exactly +60s
                "severity": "ERROR",
                "category": "BGP_DOWN",
                "plane": "overlay-evpn",
                "state_transition": "UP->DOWN",
                "message": "Boundary symptom",
            },
            {
                "event_id": "E-AT-61S",
                "source_type": "bgp",
                "device": "ndfc-controller",
                "timestamp": "2026-12-21T12:01:01.000Z",  # +61s -> outside 60s window
                "severity": "ERROR",
                "category": "BGP_DOWN_2",
                "plane": "overlay-evpn",
                "state_transition": "UP->DOWN",
                "message": "Outside window",
            },
        ]
        report = correlate_incident_timeline.correlate_incident_timeline(data)
        self.assertEqual(report["summary"]["correlated_symptoms_count"], 1)
        self.assertEqual(report["correlated_symptoms"][0]["event_id"], "E-AT-60S")
        outside = [e for e in report["timeline"] if e["event_id"] == "E-AT-61S"][0]
        self.assertEqual(outside["role"], "SUBSEQUENT_FAULT")

    def test_missing_clock_offset_flags_incomplete_clock_evidence(self) -> None:
        data = _base_incident()
        del data["clock_offsets"]["site2-bgw-01"]
        report = correlate_incident_timeline.correlate_incident_timeline(data)
        self.assertEqual(report["status"], "INCOMPLETE_CLOCK_EVIDENCE")
        self.assertEqual(report["clock_skew_audit"]["missing_clock_devices"], ["site2-bgw-01"])
        self.assertEqual(report["clock_skew_audit"]["correlation_confidence"], "LOW")

    def test_naive_timestamp_without_timezone_raises_value_error(self) -> None:
        data = _base_incident()
        data["events"][0]["timestamp"] = "2026-12-21T12:00:00"
        with self.assertRaises(ValueError):
            correlate_incident_timeline.correlate_incident_timeline(data)

    def test_empty_events_or_duplicate_id_raises_value_error(self) -> None:
        empty = _base_incident()
        empty["events"] = []
        with self.assertRaises(ValueError):
            correlate_incident_timeline.correlate_incident_timeline(empty)

        dup = _base_incident()
        dup["events"][1]["event_id"] = dup["events"][0]["event_id"]
        with self.assertRaises(ValueError):
            correlate_incident_timeline.correlate_incident_timeline(dup)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "correlate_incident_timeline.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CORRELATED")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["root_cause_transition"]["event_id"], "EVT-01")
        self.assertEqual(payload["summary"]["false_green_alerts_count"], 2)
        self.assertEqual(
            [a["event_id"] for a in payload["false_green_alerts"]],
            ["EVT-04", "EVT-05"],
        )


if __name__ == "__main__":
    unittest.main()
