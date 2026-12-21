#!/usr/bin/env python3
"""Unit tests for aci-filter-validator."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import validate_filters  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "fabric": "DC-ALPHA-EUROFORGE",
        "filters": [
            {
                "name": "FLT-HTTPS-8443",
                "entries": [
                    {
                        "name": "tcp-8443-est",
                        "etherT": "ip",
                        "prot": "tcp",
                        "sFromPort": "unspecified",
                        "sToPort": "unspecified",
                        "dFromPort": 8443,
                        "dToPort": 8443,
                        "tcpRules": ["est"],
                        "stateful": True,
                    }
                ],
            }
        ],
        "subject_bindings": [
            {
                "subject": "SUBJ-HTTPS-8443",
                "apply_both_directions": True,
                "reverse_filter_ports": True,
                "filters": ["FLT-HTTPS-8443"],
            }
        ],
    }


class TestAciFilterValidator(unittest.TestCase):
    def test_clean_stateful_tcp_filter_and_subject_passes(self) -> None:
        report = validate_filters.validate_filters(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["fail_findings"], 0)
        self.assertEqual(report["summary"]["warn_findings"], 0)

    def test_inverted_source_vs_dest_server_port_trap_fails(self) -> None:
        data = _clean_fixture()
        data["filters"][0]["entries"][0]["sFromPort"] = 443
        data["filters"][0]["entries"][0]["sToPort"] = 443
        data["filters"][0]["entries"][0]["dFromPort"] = "unspecified"
        data["filters"][0]["entries"][0]["dToPort"] = "unspecified"
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("INVERTED_PORT_TRAP", {f["type"] for f in report["findings"]})

    def test_stateless_udp_with_tcp_established_fails(self) -> None:
        data = _clean_fixture()
        data["filters"][0]["entries"][0]["prot"] = "udp"
        data["filters"][0]["entries"][0]["dFromPort"] = 53
        data["filters"][0]["entries"][0]["dToPort"] = 53
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("STATEFUL_UDP_TRAP", {f["type"] for f in report["findings"]})

    def test_overly_broad_unspecified_entry_warns(self) -> None:
        data = _clean_fixture()
        data["filters"][0]["entries"][0]["dFromPort"] = "unspecified"
        data["filters"][0]["entries"][0]["dToPort"] = "unspecified"
        data["filters"][0]["entries"][0]["tcpRules"] = []
        data["filters"][0]["entries"][0]["stateful"] = False
        data["subject_bindings"] = []
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "WARN")
        self.assertIn("OVERLY_BROAD_ENTRY", {f["type"] for f in report["findings"]})

    def test_unidirectional_missing_reverse_rule_fails_and_matched_reverse_passes(self) -> None:
        data = {
            "fabric": "DC-ALPHA-EUROFORGE",
            "filters": [
                {
                    "name": "FLT-FWD-5432",
                    "entries": [
                        {
                            "name": "fwd",
                            "etherT": "ip",
                            "prot": "tcp",
                            "sFromPort": "unspecified",
                            "sToPort": "unspecified",
                            "dFromPort": 5432,
                            "dToPort": 5432,
                            "tcpRules": [],
                        }
                    ],
                },
                {
                    "name": "FLT-REV-5432",
                    "entries": [
                        {
                            "name": "rev-est",
                            "etherT": "ip",
                            "prot": "tcp",
                            "sFromPort": 5432,
                            "sToPort": 5432,
                            "dFromPort": "unspecified",
                            "dToPort": "unspecified",
                            "tcpRules": ["est"],
                        }
                    ],
                },
            ],
            "subject_bindings": [
                {
                    "subject": "SUBJ-UNIDIR",
                    "apply_both_directions": False,
                    "consumer_to_provider_filters": ["FLT-FWD-5432"],
                    "provider_to_consumer_filters": [],
                }
            ],
        }
        report_fail = validate_filters.validate_filters(data)
        self.assertEqual(report_fail["status"], "FAIL")
        self.assertIn("MISSING_REVERSE_RULE", {f["type"] for f in report_fail["findings"]})

        # Add matching reverse filter; note FLT-REV-5432 standalone also triggers INVERTED_PORT_TRAP heuristic
        # unless scoped by unidirectionality—verify unidirectional subject itself passes when reverse exists
        data["subject_bindings"][0]["provider_to_consumer_filters"] = ["FLT-REV-5432"]
        report_rev = validate_filters.validate_filters(data)
        self.assertEqual(report_rev["subjects"][0]["verdict"], "PASS")

    def test_bidirectional_without_reverse_filter_ports_fails(self) -> None:
        data = _clean_fixture()
        data["subject_bindings"][0]["reverse_filter_ports"] = False
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("MISSING_REVERSE_RULE", {f["type"] for f in report["findings"]})

    def test_bidirectional_tcp_without_established_warns_unstateful(self) -> None:
        data = _clean_fixture()
        data["filters"][0]["entries"][0]["tcpRules"] = []
        data["filters"][0]["entries"][0]["stateful"] = False
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "WARN")
        self.assertIn("UNSTATEFUL_REVERSE_TCP_RISK", {f["type"] for f in report["findings"]})

    def test_null_protocol_returns_insufficient_evidence_and_bad_range_raises(self) -> None:
        data = _clean_fixture()
        data["filters"][0]["entries"][0]["prot"] = None
        data["subject_bindings"] = []
        report = validate_filters.validate_filters(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["filters"][0]["verdict"], "INSUFFICIENT_EVIDENCE")

        bad = _clean_fixture()
        bad["filters"][0]["entries"][0]["dFromPort"] = 9000
        bad["filters"][0]["entries"][0]["dToPort"] = 8000
        with self.assertRaises(ValueError):
            validate_filters.validate_filters(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "validate_filters.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["summary"]["filters_validated"], 6)
        self.assertEqual(payload["summary"]["subjects_validated"], 2)
        self.assertEqual(payload["summary"]["fail_findings"], 3)
        self.assertEqual(payload["summary"]["warn_findings"], 2)


if __name__ == "__main__":
    unittest.main()
