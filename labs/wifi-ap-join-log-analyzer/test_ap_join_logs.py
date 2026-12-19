#!/usr/bin/env python3
"""Unit tests for Synthetic C9800 AP Join Log Analyzer."""
from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path

from analyze_ap_join_logs import analyze_ap_join_logs, main


class TestApJoinLogAnalyzer(unittest.TestCase):
    def test_categorization_across_all_failure_modes(self) -> None:
        payload = {
            "logs": [
                {"timestamp": "2026-12-19T01:00:00Z", "ap_name": "A1", "message": "DHCP Option 43 invalid TLV"},
                {"timestamp": "2026-12-19T01:00:01Z", "ap_name": "A2", "message": "DNS resolution failed for CISCO-CAPWAP-CONTROLLER.lab"},
                {"timestamp": "2026-12-19T01:00:02Z", "ap_name": "A3", "message": "CAPWAP discovery request timed out UDP 5246"},
                {"timestamp": "2026-12-19T01:00:03Z", "ap_name": "A4", "message": "DTLS handshake failed cipher mismatch"},
                {"timestamp": "2026-12-19T01:00:04Z", "ap_name": "A5", "message": "MIC certificate expired"},
                {"timestamp": "2026-12-19T01:00:05Z", "ap_name": "A6", "message": "Image download failed checksum mismatch"},
                {"timestamp": "2026-12-19T01:00:06Z", "ap_name": "A7", "message": "country code mismatch"},
                {"timestamp": "2026-12-19T01:00:07Z", "ap_name": "A8", "message": "Max AP count license exhausted"},
            ]
        }
        report = analyze_ap_join_logs(payload)
        counts = report["summary"]["category_counts"]
        for expected in (
            "DHCP_OPTION43",
            "DNS_DISCOVERY",
            "CAPWAP_REACHABILITY",
            "DTLS_HANDSHAKE",
            "CERTIFICATE_TRUST",
            "IMAGE_DOWNLOAD",
            "REGULATORY_COUNTRY",
            "LICENSE_OR_CAPACITY",
        ):
            self.assertEqual(counts.get(expected), 1, f"missing {expected}")
        self.assertEqual(report["summary"]["failing_ap_count"], 8)

    def test_root_cause_precedence_cascaded_failure(self) -> None:
        payload = {
            "logs": [
                {"timestamp": "2026-12-19T01:00:05Z", "ap_name": "AP-X", "message": "DTLS handshake failed"},
                {"timestamp": "2026-12-19T01:00:01Z", "ap_name": "AP-X", "message": "certificate not yet valid due to clock skew"},
            ]
        }
        report = analyze_ap_join_logs(payload)
        ap = report["ap_summaries"][0]
        self.assertEqual(ap["primary_root_cause"], "CERTIFICATE_TRUST")
        self.assertEqual(ap["first_seen"], "2026-12-19T01:00:01Z")

    def test_raw_lines_and_unclassified_retention(self) -> None:
        payload = {
            "raw_lines": [
                "2026-12-19T02:00:00Z AP=AP-RAW-1 MAC=02:53:00:01:02:03: Option 43 missing",
                "2026-12-19T02:00:05Z AP=AP-RAW-2: Totally unknown hardware quirk 42",
            ]
        }
        report = analyze_ap_join_logs(payload)
        self.assertEqual(report["summary"]["total_events"], 2)
        self.assertEqual(report["summary"]["category_counts"]["DHCP_OPTION43"], 1)
        self.assertEqual(report["summary"]["unclassified_event_count"], 1)

    def test_recovery_marks_ap_not_failing(self) -> None:
        payload = {
            "logs": [
                {"timestamp": "2026-12-19T03:00:00Z", "ap_name": "AP-REC", "message": "CAPWAP discovery request timed out"},
                {"timestamp": "2026-12-19T03:01:00Z", "ap_name": "AP-REC", "message": "CAPWAP state: RUN - AP joined"},
            ]
        }
        report = analyze_ap_join_logs(payload)
        self.assertTrue(report["ap_summaries"][0]["recovered"])
        self.assertEqual(report["summary"]["failing_ap_count"], 0)
        self.assertEqual(report["summary"]["actionable_count"], 0)

    def test_malformed_inputs(self) -> None:
        with self.assertRaises(ValueError):
            analyze_ap_join_logs({})
        with self.assertRaises(ValueError):
            analyze_ap_join_logs({"logs": "bad"})
        with self.assertRaises(ValueError):
            analyze_ap_join_logs({"logs": [{"timestamp": "2026-12-19T00:00:00Z", "message": "   "}]})
        with self.assertRaises(ValueError):
            analyze_ap_join_logs({"logs": [{"message": "no ts"}]})
        with self.assertRaises(ValueError):
            analyze_ap_join_logs({"raw_lines": [123]})

    def test_boundary_empty_logs_and_cli_exit_codes(self) -> None:
        empty = analyze_ap_join_logs({"logs": []})
        self.assertEqual(empty["summary"]["total_events"], 0)
        self.assertEqual(empty["summary"]["actionable_count"], 0)

        sample = Path(__file__).parent / "sample_input.json"
        self.assertEqual(main(["--input", str(sample)]), 1)
        with tempfile.TemporaryDirectory() as tmp:
            clean = Path(tmp) / "clean.json"
            clean.write_text(json.dumps({"logs": [{"timestamp": "2026-12-19T00:00:00Z", "ap_name": "OK", "message": "AP joined"}]}), encoding="utf-8")
            self.assertEqual(main(["--input", str(clean)]), 0)
            self.assertEqual(main(["--input", str(Path(tmp) / "missing.json")]), 2)


if __name__ == "__main__":
    unittest.main()
