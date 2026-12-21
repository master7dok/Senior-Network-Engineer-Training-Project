#!/usr/bin/env python3
"""Unit tests for aci-dn-relationship-validator."""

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

import validate_dn_relations  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciDnRelationshipValidator(unittest.TestCase):
    def test_baseline_all_dn_hierarchy_and_tdn_refs_pass(self) -> None:
        report = validate_dn_relations.validate_dn_relations(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["orphan_mo_count"], 0)
        self.assertEqual(report["summary"]["dangling_or_broken_relationships"], 0)
        self.assertEqual(report["summary"]["relationships_checked"], 7)
        self.assertEqual(report["findings"], [])

    def test_dangling_tdn_and_contradictory_formed_state_detected(self) -> None:
        data = _baseline_input()
        # Remove vzBrCP contract from tenant children while EPG-WEB/EPG-APP still reference it with state=formed
        tenant_children = data["imdata"][3]["fvTenant"]["children"]
        data["imdata"][3]["fvTenant"]["children"] = [
            c for c in tenant_children if "vzBrCP" not in c
        ]
        report = validate_dn_relations.validate_dn_relations(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["dangling_or_broken_relationships"], 2)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DANGLING_TDN_TARGET", codes)
        self.assertIn("CONTRADICTORY_FORMED_STATE", codes)

    def test_wrong_tdn_target_class_detected(self) -> None:
        data = _baseline_input()
        # Point fvRsBd to an fvCtx DN instead of fvBD
        epg_web = data["imdata"][3]["fvTenant"]["children"][3]["fvAp"]["children"][0]["fvAEPg"]
        epg_web["children"][0]["fvRsBd"]["attributes"]["tDn"] = "uni/tn-TEN-PRODUCTION/ctx-VRF-PROD"
        report = validate_dn_relations.validate_dn_relations(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["findings"][0]["code"], "WRONG_TDN_TARGET_CLASS")

    def test_orphan_mo_missing_parent_dn_detected(self) -> None:
        payload = {
            "managed_objects": [
                {
                    "class": "fvAEPg",
                    "dn": "uni/tn-TEN-PRODUCTION/ap-AP-MISSING/epg-EPG-ORPHAN",
                    "rn": "epg-EPG-ORPHAN",
                }
            ]
        }
        report = validate_dn_relations.validate_dn_relations(payload)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["orphan_mo_count"], 1)
        self.assertEqual(report["findings"][0]["code"], "ORPHAN_MISSING_PARENT_DN")

    def test_dn_rn_mismatch_and_rn_class_prefix_mismatch_detected(self) -> None:
        payload = {
            "managed_objects": [
                {"class": "fvTenant", "dn": "uni/tn-TEN-A", "rn": "tn-TEN-WRONG"},
                {"class": "fvBD", "dn": "uni/tn-TEN-A/ctx-WRONGPREFIX", "rn": "ctx-WRONGPREFIX"},
            ]
        }
        report = validate_dn_relations.validate_dn_relations(payload)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DN_RN_MISMATCH", codes)
        self.assertIn("RN_CLASS_PREFIX_MISMATCH", codes)

    def test_cross_non_common_tenant_reference_warns(self) -> None:
        payload = {
            "managed_objects": [
                {"class": "fvTenant", "dn": "uni/tn-TEN-A", "rn": "tn-TEN-A"},
                {"class": "fvTenant", "dn": "uni/tn-TEN-B", "rn": "tn-TEN-B"},
                {"class": "fvCtx", "dn": "uni/tn-TEN-B/ctx-VRF-B", "rn": "ctx-VRF-B"},
                {"class": "fvBD", "dn": "uni/tn-TEN-A/BD-BD-A", "rn": "BD-BD-A"},
                {
                    "class": "fvRsCtx",
                    "dn": "uni/tn-TEN-A/BD-BD-A/rsctx",
                    "rn": "rsctx",
                    "tDn": "uni/tn-TEN-B/ctx-VRF-B",
                    "state": "formed",
                },
            ]
        }
        report = validate_dn_relations.validate_dn_relations(payload)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "CROSS_NON_COMMON_TENANT_REF")

    def test_missing_or_unknown_dn_tdn_state_handling(self) -> None:
        for bad_payload in (
            {},
            {"imdata": []},
            {"managed_objects": [{"class": "fvTenant", "dn": "unknown"}]},
            {"managed_objects": [{"class": "fvRsCtx", "dn": "uni/tn-A/BD-B/rsctx", "state": "unknown"}]},
        ):
            with self.assertRaises(ValueError):
                validate_dn_relations.validate_dn_relations(bad_payload)

        missing_tdn = {
            "managed_objects": [
                {"class": "fvTenant", "dn": "uni/tn-A", "rn": "tn-A"},
                {"class": "fvBD", "dn": "uni/tn-A/BD-B", "rn": "BD-B"},
                {"class": "fvRsCtx", "dn": "uni/tn-A/BD-B/rsctx", "rn": "rsctx", "tDn": ""},
            ]
        }
        rep = validate_dn_relations.validate_dn_relations(missing_tdn)
        self.assertEqual(rep["status"], "FAIL")
        self.assertEqual(rep["findings"][0]["code"], "MISSING_RELATIONSHIP_TDN")

    def test_duplicate_dn_and_cli_execution(self) -> None:
        data = _baseline_input()
        data["imdata"].append(copy.deepcopy(data["imdata"][0]))  # duplicate physDomP DN
        dup_report = validate_dn_relations.validate_dn_relations(data)
        self.assertEqual(dup_report["status"], "FAIL")
        self.assertEqual(dup_report["findings"][0]["code"], "DUPLICATE_DN")

        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "validate_dn_relations.py"), "--input", str(LAB_DIR / "sample_input.json")],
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
                [sys.executable, "-B", str(LAB_DIR / "validate_dn_relations.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
