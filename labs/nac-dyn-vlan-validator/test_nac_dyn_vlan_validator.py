#!/usr/bin/env python3
"""Unit tests for ISE Dynamic VLAN & TrustSec SGT Switch Validator."""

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

import validate_dyn_vlans as vdv  # noqa: E402


def make_clean_dyn_vlan() -> dict:
    """Create a compliant dynamic VLAN & TrustSec SGT fixture."""
    return {
        "metadata": {"site": "test-dvlan", "collected_utc": "2026-12-18T20:25:00Z"},
        "ise_authz_profiles": [
            {
                "profile_name": "CORP_DATA",
                "returned_vlan_id": 100,
                "returned_vlan_name": "CORP_USERS",
                "returned_sgt": 10,
                "target_nad_tags": ["campus"],
            }
        ],
        "switches": [
            {
                "hostname": "sw-ok-01",
                "nad_ip": "10.250.1.11",
                "site": "hq",
                "nad_tags": ["campus"],
                "trustsec_cts_enabled": True,
                "sxp_or_inline_tagging": True,
                "configured_sgts": [10],
                "active_vlans": [
                    {"vlan_id": 100, "name": "CORP_USERS", "state": "active"},
                    {"vlan_id": 999, "name": "NATIVE_UNUSED", "state": "active"},
                ],
                "uplinks": [
                    {"interface": "Po1", "mode": "trunk", "allowed_vlans": [100], "native_vlan": 999}
                ],
            }
        ],
    }


class TestDynVlanValidator(unittest.TestCase):
    """Verify dynamic VLAN blackholes, case-sensitive names, trunk pruning, and SGTs."""

    def test_clean_dyn_vlan_and_sgt_exits_zero(self) -> None:
        report = vdv.validate_dyn_vlans(make_clean_dyn_vlan())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_missing_local_vlan_and_non_cts_switch_exit_two(self) -> None:
        doc = make_clean_dyn_vlan()
        doc["switches"][0]["active_vlans"] = [{"vlan_id": 999, "name": "NATIVE_UNUSED", "state": "active"}]
        doc["switches"][0]["trustsec_cts_enabled"] = False
        report = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("DYNAMIC_VLAN_MISSING_BLACKHOLE", cats)
        self.assertIn("SGT_RETURNED_TO_NON_CTS_SWITCH", cats)

    def test_case_sensitive_vlan_name_blackhole_and_trunk_pruning_exit_two(self) -> None:
        doc = make_clean_dyn_vlan()
        doc["ise_authz_profiles"][0]["returned_vlan_id"] = None
        doc["ise_authz_profiles"][0]["returned_vlan_name"] = "CORP_USERS"
        doc["switches"][0]["active_vlans"][0]["name"] = "Corp_Users"  # Case mismatch!
        report = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertIn("DYNAMIC_VLAN_NAME_MISMATCH_BLACKHOLE", {f.category for f in report.findings})

        doc["switches"][0]["active_vlans"][0]["name"] = "CORP_USERS"
        doc["switches"][0]["uplinks"][0]["allowed_vlans"] = [10, 20]  # Pruned 100!
        report2 = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report2.exit_code, 2)
        self.assertIn("UPLINK_TRUNK_PRUNED_DYNAMIC_VLAN", {f.category for f in report2.findings})

    def test_suspended_vlan_and_id_name_conflict_exit_two(self) -> None:
        doc = make_clean_dyn_vlan()
        doc["switches"][0]["active_vlans"][0]["state"] = "suspend"
        doc["switches"][0]["active_vlans"][0]["name"] = "WRONG_NAME"
        report = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("DYNAMIC_VLAN_INACTIVE_BLACKHOLE", cats)
        self.assertIn("VLAN_ID_NAME_MAPPING_CONFLICT", cats)

    def test_warn_only_missing_sxp_and_native_vlan_overlap_exit_one(self) -> None:
        doc = make_clean_dyn_vlan()
        doc["switches"][0]["sxp_or_inline_tagging"] = False
        doc["switches"][0]["uplinks"][0]["native_vlan"] = 100
        doc["switches"][0]["configured_sgts"] = [20]
        report = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual(
            {f.category for f in report.findings},
            {"SGT_PROPAGATION_NOT_ENABLED", "SGT_NOT_IN_SWITCH_ENV_DATA", "DYNAMIC_VLAN_MATCHES_TRUNK_NATIVE_VLAN"},
        )

    def test_bundled_fixture_statuses(self) -> None:
        doc = vdv.load_input(LAB_DIR / "sample_input.json")
        report = vdv.validate_dyn_vlans(doc)
        self.assertEqual(report.exit_code, 2)
        by_sw = {s.hostname: s for s in report.switch_summaries}
        self.assertEqual(by_sw["c9300-bldg1-ok"].status, "HEALTHY")
        self.assertEqual(by_sw["c9300-bldg2-warn"].status, "WARN")
        self.assertEqual(by_sw["c9200-bldg3-blackhole"].status, "CRITICAL")

    def test_cli_outputs_and_invalid_vlan_id(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_dyn_vlan()), encoding="utf-8")
            j_out = tp / "dvlan.json"
            m_out = tp / "dvlan.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_dyn_vlans.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("ISE Dynamic VLAN & TrustSec SGT Validation", m_out.read_text(encoding="utf-8"))

            bad = make_clean_dyn_vlan()
            bad["ise_authz_profiles"][0]["returned_vlan_id"] = 4099
            bad_p = tp / "bad.json"
            bad_p.write_text(json.dumps(bad), encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_dyn_vlans.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
