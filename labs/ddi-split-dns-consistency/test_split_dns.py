#!/usr/bin/env python3
"""Unit tests for DDI Split-Horizon & SOA Consistency Checker."""

from __future__ import annotations

import copy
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

import check_split_dns as csd  # noqa: E402


class DdiSplitDnsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "ddi_views.json").read_text(encoding="utf-8"))

    def test_clean_views_pass(self) -> None:
        findings = csd.audit_ddi_views(self.clean_doc)
        self.assertEqual(findings, [])
        self.assertEqual(csd.exit_code_for(findings), 0)

    def test_rfc1982_wraparound_arithmetic(self) -> None:
        self.assertEqual(csd.compare_soa_rfc1982(0, 2**32 - 1), "a_newer")
        self.assertEqual(csd.compare_soa_rfc1982(2**31, 0), "undefined")
        self.assertEqual(csd.compare_soa_rfc1982(100, 100), "equal")

    def test_detects_missing_msdcs_and_external_rfc1918_leak(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["internal_view"]["msdcs_delegation"]["present"] = False
        doc["external_view"]["records"]["erp.corp.example"] = ["10.20.30.40"]
        codes = {f.code for f in csd.audit_ddi_views(doc)}
        self.assertIn("MISSING_INTERNAL_MSDCS_DELEGATION", codes)
        self.assertIn("EXTERNAL_RFC1918_LEAK", codes)

    def test_detects_soa_drift_warning_and_truncated_paging_critical(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["internal_view"]["member_soa_serials"]["ddi-eu-02"] = 2026121803
        findings = csd.audit_ddi_views(doc)
        self.assertEqual(csd.exit_code_for(findings), 1)

        doc["api_paging_audit"] = {"total_expected": 2400, "fetched_count": 1000, "next_page_id_remaining": True}
        findings2 = csd.audit_ddi_views(doc)
        self.assertEqual(csd.exit_code_for(findings2), 2)
        self.assertIn("TRUNCATED_API_PAGING_RESULTS", {f.code for f in findings2})

    def test_cli_outputs_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_split_dns.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        self.assertEqual(json.loads(proc.stdout)["status"], "PASS")

        broken = copy.deepcopy(self.clean_doc)
        broken["external_view"]["records"]["_ldap._tcp._msdcs.corp.example"] = ["10.10.0.10"]
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_split_dns.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
