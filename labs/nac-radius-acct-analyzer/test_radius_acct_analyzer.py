#!/usr/bin/env python3
"""Unit tests for RADIUS Accounting & CoA Telemetry Auditor."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import analyze_radius_acct as ara  # noqa: E402


def make_clean_acct() -> dict:
    """Create a healthy RADIUS Accounting & CoA fixture."""
    return {
        "metadata": {"site": "test-acct", "collected_utc": "2026-12-18T20:00:00Z"},
        "nads": [
            {
                "nad_id": "sw-01",
                "expected_nas_ip": "10.250.1.11",
                "expected_source_interface": "Loopback0",
                "interim_interval_sec": 600,
            }
        ],
        "accounting_records": [
            {
                "record_id": "r1",
                "timestamp_utc": "2026-12-18T19:45:00Z",
                "nad_id": "sw-01",
                "nas_ip_address": "10.250.1.11",
                "packet_source_ip": "10.250.1.11",
                "acct_status_type": "Start",
                "acct_session_id": "SESS-1001",
                "username": "alice@corp.example",
                "calling_station_id": "00:50:56:AA:00:01",
                "acct_terminate_cause": None,
                "session_duration_sec": 0,
            },
            {
                "record_id": "r2",
                "timestamp_utc": "2026-12-18T19:55:00Z",
                "nad_id": "sw-01",
                "nas_ip_address": "10.250.1.11",
                "packet_source_ip": "10.250.1.11",
                "acct_status_type": "Interim-Update",
                "acct_session_id": "SESS-1001",
                "username": "alice@corp.example",
                "calling_station_id": "00:50:56:AA:00:01",
                "acct_terminate_cause": None,
                "session_duration_sec": 600,
            },
        ],
        "coa_transactions": [
            {
                "coa_id": "c1",
                "timestamp_utc": "2026-12-18T19:56:00Z",
                "nad_id": "sw-01",
                "nas_ip_address": "10.250.1.11",
                "psn_ip": "10.200.50.21",
                "acct_session_id": "SESS-1001",
                "coa_type": "Push-ACL",
                "status": "ACK",
                "rtt_ms": 38,
            }
        ],
    }


class TestRadiusAcctAnalyzer(unittest.TestCase):
    """Verify RADIUS accounting, Terminate-Cause spikes, CoA gaps, and source-IP checks."""

    def test_clean_accounting_exits_zero(self) -> None:
        doc = make_clean_acct()
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertTrue(report.simulated_evidence)

    def test_duplicate_session_and_nas_ip_mismatch_exit_two(self) -> None:
        doc = make_clean_acct()
        doc["accounting_records"].append({
            "record_id": "r3",
            "timestamp_utc": "2026-12-18T19:46:00Z",
            "nad_id": "sw-01",
            "nas_ip_address": "10.250.1.11",
            "packet_source_ip": "172.16.10.11",
            "acct_status_type": "Start",
            "acct_session_id": "SESS-1001",
            "username": "bob@corp.example",
            "calling_station_id": "00:50:56:AA:00:02",
            "acct_terminate_cause": None,
            "session_duration_sec": 0,
        })
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("DUPLICATE_ACCT_SESSION_ID", cats)
        self.assertIn("NAS_IP_SOURCE_INTERFACE_MISMATCH", cats)

    def test_terminate_cause_spike_and_coa_stall_exit_two(self) -> None:
        doc = make_clean_acct()
        for idx in range(4):
            doc["accounting_records"].append({
                "record_id": f"stop-{idx}",
                "timestamp_utc": f"2026-12-18T19:50:0{idx}Z",
                "nad_id": "sw-01",
                "nas_ip_address": "10.250.1.11",
                "packet_source_ip": "10.250.1.11",
                "acct_status_type": "Stop",
                "acct_session_id": f"SESS-STOP-{idx}",
                "username": "iot",
                "calling_station_id": f"00:50:56:BB:00:0{idx}",
                "acct_terminate_cause": "NAS-Reboot",
                "session_duration_sec": 100,
            })
        doc["coa_transactions"].append({
            "coa_id": "c2",
            "timestamp_utc": "2026-12-18T19:57:00Z",
            "nad_id": "sw-01",
            "nas_ip_address": "10.250.1.11",
            "psn_ip": "10.200.50.21",
            "acct_session_id": "SESS-1001",
            "coa_type": "Reauth",
            "status": "TIMEOUT",
            "rtt_ms": 5000,
        })
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("ACCT_TERMINATE_CAUSE_SPIKE", cats)
        self.assertIn("COA_ACK_TIMEOUT_STALL", cats)

    def test_warnings_only_stale_interim_and_elevated_coa_exit_one(self) -> None:
        doc = make_clean_acct()
        doc["accounting_records"][0]["timestamp_utc"] = "2026-12-18T19:10:00Z"
        doc["accounting_records"][1]["timestamp_utc"] = "2026-12-18T19:20:00Z"  # 40m gap > 2.5*10m
        doc["coa_transactions"][0]["rtt_ms"] = 1200
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertEqual(cats, {"STALE_INTERIM_ACCOUNTING_GAP", "COA_ACK_LATENCY_ELEVATED"})

    def test_orphaned_interim_without_start_warns(self) -> None:
        doc = make_clean_acct()
        doc["accounting_records"] = [doc["accounting_records"][1]]  # Interim only
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.exit_code, 1)
        self.assertEqual([f.category for f in report.findings], ["ORPHANED_INTERIM_WITHOUT_START"])

    def test_bundled_fixture_summary(self) -> None:
        doc = ara.load_input(LAB_DIR / "sample_input.json")
        report = ara.analyze_radius_acct(doc)
        self.assertEqual(report.exit_code, 2)
        by_nad = {n.nad_id: n for n in report.nad_summaries}
        self.assertEqual(by_nad["sw-acc-01"].status, "HEALTHY")
        self.assertEqual(by_nad["sw-acc-02-warn"].status, "WARN")
        self.assertEqual(by_nad["sw-acc-03-fault"].status, "CRITICAL")

    def test_cli_json_out_md_out_and_invalid_input(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            clean_p = tmp_path / "clean.json"
            clean_p.write_text(json.dumps(make_clean_acct()), encoding="utf-8")
            j_out = tmp_path / "out" / "report.json"
            m_out = tmp_path / "out" / "report.md"

            proc_ok = subprocess.run(
                [
                    sys.executable, "-B", str(LAB_DIR / "analyze_radius_acct.py"),
                    "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out),
                ],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("RADIUS Accounting & CoA Telemetry Audit", m_out.read_text(encoding="utf-8"))

            bad_p = tmp_path / "bad.json"
            bad_p.write_text('{"nads":[]}', encoding="utf-8")
            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_radius_acct.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
