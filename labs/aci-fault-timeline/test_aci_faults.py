#!/usr/bin/env python3
"""Unit tests for aci-fault-timeline."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import correlate_aci_faults  # noqa: E402


def _clean_fault_fixture() -> dict:
    return {
        "incident_id": "INC-TEST-01",
        "fabric_name": "DC-ALPHA-ACI",
        "policy": {
            "max_ntp_skew_warning_ms": 500,
            "correlation_window_seconds": 90,
            "require_complete_clock_offsets": True,
            "epm_move_spike_threshold": 50,
        },
        "clock_offsets": {
            "APIC-ALPHA-01": {"offset_ms": 0, "ntp_synced": True},
            "ALPHA-LEAF-101": {"offset_ms": -20000, "ntp_synced": False},
            "ALPHA-LEAF-102": {"offset_ms": 15000, "ntp_synced": False},
        },
        "records": [
            {
                "record_id": "R1",
                "source_type": "aaaModLR",
                "node": "APIC-ALPHA-01",
                "timestamp": "2026-06-01T14:00:10.000Z",
                "user": "admin",
                "action": "modification",
                "dn": "uni/tn-TEN-PRODUCTION/BD-BD-ERP-104",
                "changeset": "arpFlood: no -> yes",
            },
            {
                "record_id": "R2",
                "source_type": "epmCounter",
                "node": "ALPHA-LEAF-101",
                "timestamp": "2026-06-01T13:59:55.000Z",
                "ep_moves_per_sec": 200,
                "mac_drops": 40,
                "interface": "Eth1/10",
                "bd": "BD-ERP-104",
            },
            {
                "record_id": "R3",
                "source_type": "faultInst",
                "node": "ALPHA-LEAF-102",
                "timestamp": "2026-06-01T14:00:35.000Z",
                "fault_code": "F0467",
                "dn": "uni/tn-TEN-PRODUCTION/BD-BD-ERP-104",
                "severity": "critical",
                "lifecycle": "raised",
                "descr": "Deploy failure",
            },
        ],
    }


class TestAciFaultTimeline(unittest.TestCase):
    def test_ntp_normalization_restores_true_aaamodlr_trigger(self) -> None:
        # Raw R2 is 13:59:55Z (appears before R1 14:00:10Z), but with -20s offset its true UTC is 14:00:15Z!
        report = correlate_aci_faults.correlate_aci_faults(_clean_fault_fixture())
        self.assertEqual(report["status"], "CORRELATED")
        self.assertEqual(report["root_cause"]["record_id"], "R1")
        self.assertEqual(report["root_cause"]["source_type"], "aaaModLR")
        self.assertEqual([x["record_id"] for x in report["timeline"]], ["R1", "R2", "R3"])
        self.assertGreater(report["clock_skew_audit"]["chronological_inversions_count"], 0)

    def test_missing_clock_offset_fails_closed_when_required(self) -> None:
        data = _clean_fault_fixture()
        del data["clock_offsets"]["ALPHA-LEAF-101"]
        report = correlate_aci_faults.correlate_aci_faults(data)
        self.assertEqual(report["status"], "INCOMPLETE_CLOCK_EVIDENCE")
        self.assertEqual(report["missing_clock_nodes"], ["ALPHA-LEAF-101"])

    def test_missing_clock_offset_allowed_when_not_required(self) -> None:
        data = _clean_fault_fixture()
        data["policy"]["require_complete_clock_offsets"] = False
        del data["clock_offsets"]["ALPHA-LEAF-101"]
        report = correlate_aci_faults.correlate_aci_faults(data)
        self.assertEqual(report["status"], "CORRELATED")

    def test_no_fault_detected_when_only_benign_events_and_low_epm(self) -> None:
        data = _clean_fault_fixture()
        data["records"] = [
            {
                "record_id": "OK1",
                "source_type": "epmCounter",
                "node": "ALPHA-LEAF-101",
                "timestamp": "2026-06-01T14:00:00.000Z",
                "ep_moves_per_sec": 2,
                "mac_drops": 0,
                "interface": "Eth1/10",
                "bd": "BD-WEB-101",
            },
            {
                "record_id": "OK2",
                "source_type": "faultInst",
                "node": "APIC-ALPHA-01",
                "timestamp": "2026-06-01T14:00:05.000Z",
                "fault_code": "F0103",
                "dn": "topology/pod-1/node-111/sys/phys-[eth1/5]",
                "severity": "cleared",
                "lifecycle": "cleared",
                "descr": "Link recovered",
            },
        ]
        report = correlate_aci_faults.correlate_aci_faults(data)
        self.assertEqual(report["status"], "NO_FAULT_DETECTED")
        self.assertIsNone(report["root_cause"])

    def test_false_green_alert_tagged_during_active_incident(self) -> None:
        data = _clean_fault_fixture()
        data["records"].append(
            {
                "record_id": "FG1",
                "source_type": "eventRecord",
                "node": "APIC-ALPHA-01",
                "timestamp": "2026-06-01T14:00:18.000Z",
                "cause": "apic-cluster-health-ok",
                "dn": "topology/pod-1/node-1/av",
                "severity": "info",
                "claims_healthy": True,
            }
        )
        report = correlate_aci_faults.correlate_aci_faults(data)
        self.assertEqual(report["summary"]["false_green_alerts_count"], 1)
        self.assertEqual(report["false_green_alerts"][0]["record_id"], "FG1")

    def test_correlation_window_boundary_separates_uncorrelated_problem(self) -> None:
        data = _clean_fault_fixture()
        data["policy"]["correlation_window_seconds"] = 30
        data["records"][2]["timestamp"] = "2026-06-01T14:05:00.000Z"  # far outside 30s window
        report = correlate_aci_faults.correlate_aci_faults(data)
        roles = {e["record_id"]: e["triage_role"] for e in report["timeline"]}
        self.assertEqual(roles["R2"], "DATAPLANE_SYMPTOM")
        self.assertEqual(roles["R3"], "UNCORRELATED_PROBLEM")

    def test_skew_warning_boundary_500ms(self) -> None:
        data = _clean_fault_fixture()
        data["clock_offsets"]["ALPHA-LEAF-101"] = {"offset_ms": 500, "ntp_synced": True}
        data["clock_offsets"]["ALPHA-LEAF-102"] = {"offset_ms": -501, "ntp_synced": True}
        report = correlate_aci_faults.correlate_aci_faults(data)
        skewed_names = {s["node"] for s in report["clock_skew_audit"]["skewed_nodes"]}
        self.assertNotIn("ALPHA-LEAF-101", skewed_names)
        self.assertIn("ALPHA-LEAF-102", skewed_names)

    def test_invalid_source_type_or_empty_records_raises_value_error(self) -> None:
        bad = _clean_fault_fixture()
        bad["records"][0]["source_type"] = "bogusType"
        with self.assertRaises(ValueError):
            correlate_aci_faults.correlate_aci_faults(bad)

        empty = _clean_fault_fixture()
        empty["records"] = []
        with self.assertRaises(ValueError):
            correlate_aci_faults.correlate_aci_faults(empty)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "correlate_aci_faults.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CORRELATED")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["root_cause"]["record_id"], "ACI-REC-02")
        self.assertEqual(payload["root_cause"]["source_type"], "aaaModLR")
        self.assertEqual(payload["summary"]["false_green_alerts_count"], 1)
        self.assertGreater(payload["summary"]["chronological_inversions_count"], 0)


if __name__ == "__main__":
    unittest.main()
