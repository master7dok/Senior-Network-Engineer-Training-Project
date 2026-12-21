#!/usr/bin/env python3
"""Unit tests for aci-access-policy-checker."""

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

import check_access_policies  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciAccessPolicyChecker(unittest.TestCase):
    def test_baseline_complete_euroforge_chains_pass(self) -> None:
        report = check_access_policies.check_access_policies(_baseline_input())
        self.assertEqual(report["verdict"], "pass")
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["pass_count"], 3)
        self.assertEqual(report["summary"]["blocked_count"], 0)
        self.assertEqual(report["summary"]["false_pass_prevented_count"], 0)

    def test_link_up_without_epg_domain_or_encap_is_blocked_never_false_pass(self) -> None:
        data = _baseline_input()
        # Keep only first attachment (link_state == "up"), strip EPG fvRsDomAtt and encap_vlan
        data["target_attachments"] = [data["target_attachments"][0]]
        data["target_attachments"][0]["encap_vlan"] = None
        data["epgs"][0]["fvRsDomAtt"] = []
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "blocked")
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["false_pass_prevented_count"], 1)
        self.assertTrue(report["attachments"][0]["false_pass_prevented"])

    def test_missing_fvrs_path_att_blocks_even_when_link_up_and_domain_ok(self) -> None:
        data = _baseline_input()
        data["target_attachments"] = [data["target_attachments"][0]]
        data["epgs"][0]["fvRsPathAtt"] = []
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "blocked")
        self.assertIn("zero fvRsPathAtt", report["attachments"][0]["blocked_reasons"][0])

    def test_domain_mismatch_between_aep_and_epg_blocks(self) -> None:
        data = _baseline_input()
        data["target_attachments"] = [data["target_attachments"][0]]
        data["epgs"][0]["fvRsDomAtt"] = ["VMM-DOM-VMWARE"]  # AEP-PROD-SERVERS only has PHYS-DOM-PROD
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "blocked")
        self.assertTrue(any("Domain mismatch" in r for r in report["attachments"][0]["blocked_reasons"]))

    def test_vlan_outside_pool_or_infra_vlan_collision_blocks(self) -> None:
        data = _baseline_input()
        data["target_attachments"] = [data["target_attachments"][0]]
        data["target_attachments"][0]["encap_vlan"] = 199
        data["epgs"][0]["fvRsPathAtt"][0]["encap_vlan"] = 199
        out_rep = check_access_policies.check_access_policies(data)
        self.assertEqual(out_rep["verdict"], "blocked")
        self.assertTrue(any("not inside VLAN Pool" in r for r in out_rep["attachments"][0]["blocked_reasons"]))

        data["target_attachments"][0]["encap_vlan"] = 3967
        data["epgs"][0]["fvRsPathAtt"][0]["encap_vlan"] = 3967
        infra_rep = check_access_policies.check_access_policies(data)
        self.assertEqual(infra_rep["verdict"], "blocked")
        self.assertTrue(any("Infra VLAN 3967" in r for r in infra_rep["attachments"][0]["blocked_reasons"]))

    def test_missing_evidence_returns_missing_evidence_verdict_not_pass(self) -> None:
        data = _baseline_input()
        data["target_attachments"] = [data["target_attachments"][0]]
        del data["aeps"]  # missing AEP inventory
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "missing_evidence")
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["summary"]["missing_evidence_count"], 1)
        self.assertTrue(report["attachments"][0]["false_pass_prevented"])

    def test_contradictory_vpc_vs_single_leaf_ipg_blocks(self) -> None:
        data = _baseline_input()
        data["target_attachments"] = [data["target_attachments"][0]]
        # Nodes [111, 112] pointed to leaf_access IPG instead of vpc IPG
        data["interface_profiles"][0]["selectors"][0]["ipg"] = "IPG-ACC-SINGLE"
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "blocked")
        self.assertTrue(any("requires IPG type 'vpc'" in r for r in report["attachments"][0]["blocked_reasons"]))

    def test_boundary_port_range_and_malformed_input_and_cli(self) -> None:
        # Verify port 1/21 (upper boundary of 1/20-21) passes
        data = _baseline_input()
        data["target_attachments"][2]["port"] = "Eth1/21"
        report = check_access_policies.check_access_policies(data)
        self.assertEqual(report["verdict"], "pass")

        for bad_mutator in (
            lambda d: d.pop("target_attachments"),
            lambda d: d["target_attachments"][0].update({"port": "bad-port"}),
            lambda d: d.update({"infra_vlan": 0}),
        ):
            bad = copy.deepcopy(_baseline_input())
            bad_mutator(bad)
            with self.assertRaises(ValueError):
                check_access_policies.check_access_policies(bad)

        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_access_policies.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["verdict"], "pass")
        self.assertEqual(payload["device_tested"], 0)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"target_attachments": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_access_policies.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
