#!/usr/bin/env python3
"""Unit tests for aci-managed-object-parser."""

from __future__ import annotations

import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import parse_aci_mo  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciManagedObjectParser(unittest.TestCase):
    def test_baseline_extracts_all_seven_mit_classes_and_cleared_fault(self) -> None:
        report = parse_aci_mo.parse_aci_mo(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["pagination"]["pagination_complete"])
        self.assertEqual(
            report["class_counts"],
            {
                "fvTenant": 1,
                "fvCtx": 2,
                "fvBD": 3,
                "fvAp": 2,
                "fvAEPg": 3,
                "vzBrCP": 2,
                "l3extOut": 1,
            },
        )
        self.assertEqual(report["fault_summary"]["total_faults"], 1)
        self.assertEqual(report["fault_summary"]["active_faults"], 0)
        self.assertTrue(report["correlated_faults"][0]["affected_mo_in_snapshot"])
        self.assertEqual(report["correlated_faults"][0]["affected_mo_class"], "fvAEPg")

    def test_active_critical_fault_correlates_to_parent_mo_and_fails(self) -> None:
        data = _baseline_input()
        data["imdata"][-1]["faultInst"]["attributes"].update(
            {
                "severity": "critical",
                "lc": "raised",
                "descr": "Missing VRF association on BD or EPG domain deployment failure",
            }
        )
        report = parse_aci_mo.parse_aci_mo(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["fault_summary"]["active_faults"], 1)
        self.assertEqual(report["findings"][0]["code"], "ACTIVE_HIGH_SEVERITY_FAULT")
        self.assertEqual(
            report["correlated_faults"][0]["affected_mo_dn"],
            "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
        )

    def test_minor_active_fault_returns_warn(self) -> None:
        data = _baseline_input()
        data["imdata"][-1]["faultInst"]["attributes"].update({"severity": "minor", "lc": "soaking"})
        report = parse_aci_mo.parse_aci_mo(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "ACTIVE_LOW_SEVERITY_FAULT")

    def test_pagination_incomplete_truncated_response_fails_or_warns(self) -> None:
        data = _baseline_input()
        data["totalCount"] = "25"
        fail_report = parse_aci_mo.parse_aci_mo(data)
        self.assertEqual(fail_report["status"], "FAIL")
        self.assertFalse(fail_report["pagination"]["pagination_complete"])
        self.assertEqual(fail_report["findings"][0]["code"], "PAGINATION_INCOMPLETE")

        data["strict_pagination"] = False
        warn_report = parse_aci_mo.parse_aci_mo(data)
        self.assertEqual(warn_report["status"], "WARN")

    def test_multi_page_assembly_validates_sequence_and_duplicate_dns(self) -> None:
        base = _baseline_input()
        paginated = {
            "pages": [
                {"page": 0, "totalCount": "2", "imdata": [base["imdata"][0]]},
                {"page": 1, "totalCount": "2", "imdata": [base["imdata"][1]]},
            ]
        }
        ok_report = parse_aci_mo.parse_aci_mo(paginated)
        self.assertEqual(ok_report["status"], "PASS")
        self.assertEqual(ok_report["pagination"]["pages_received"], 2)

        # Missing page gap (page 0 and page 2) + duplicate DN across pages
        paginated["pages"][1]["page"] = 2
        paginated["pages"][1]["imdata"] = [copy.deepcopy(base["imdata"][0])]
        bad_report = parse_aci_mo.parse_aci_mo(paginated)
        self.assertEqual(bad_report["status"], "FAIL")
        codes = {f["code"] for f in bad_report["findings"]}
        self.assertIn("PAGINATION_MISSING_PAGE_GAP", codes)
        self.assertIn("PAGINATION_DUPLICATE_TOP_LEVEL_DN", codes)

    def test_boundary_zero_objects_valid_totalcount_passes(self) -> None:
        report = parse_aci_mo.parse_aci_mo({"totalCount": "0", "imdata": []})
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["pagination"]["pagination_complete"])
        self.assertEqual(report["pagination"]["total_mos_indexed"], 0)

    def test_missing_totalcount_or_malformed_imdata_raises_value_error(self) -> None:
        bad_cases = [
            {"imdata": []},  # missing totalCount
            {"totalCount": "abc", "imdata": []},
            {"totalCount": "1", "imdata": [{"fvTenant": {"attributes": {}}}]},  # missing dn
            {"totalCount": "1", "imdata": [{"fvTenant": {}, "fvCtx": {}}]},  # multi-key imdata entry
            {"strict_pagination": "yes", "totalCount": "0", "imdata": []},
        ]
        for payload in bad_cases:
            with self.assertRaises(ValueError):
                parse_aci_mo.parse_aci_mo(payload)

    def test_contradictory_totalcount_lower_than_received_and_cli(self) -> None:
        data = _baseline_input()
        data["totalCount"] = "2"  # less than 7 top-level items
        report = parse_aci_mo.parse_aci_mo(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["findings"][0]["code"], "PAGINATION_COUNT_CONTRADICTION")

        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "parse_aci_mo.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "PASS")
        self.assertEqual(payload["device_tested"], 0)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"imdata": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "parse_aci_mo.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
