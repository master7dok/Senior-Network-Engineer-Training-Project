#!/usr/bin/env python3
"""Unit tests for aci-config-drift."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import detect_aci_drift  # noqa: E402


def _clean_drift_fixture() -> dict:
    return {
        "fabric_name": "DC-ALPHA-ACI",
        "intended_mit": [
            {
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
                "mo_class": "fvAEPg",
                "attributes": {"pcEnfPref": "unenforced", "encap": "vlan-101"},
                "expected_nodes": [111, 112],
            }
        ],
        "apic_snapshot": [
            {
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
                "mo_class": "fvAEPg",
                "attributes": {"pcEnfPref": "unenforced", "encap": "vlan-101"},
                "mod_ts": "2026-06-01T08:00:00Z",
                "uid": "15374",
            }
        ],
        "leaf_concrete_state": [
            {
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
                "node_id": 111,
                "deployed": True,
                "oper_state": "up",
                "encap": "vlan-101",
                "attributes": {"pcEnfPref": "unenforced"},
            },
            {
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
                "node_id": 112,
                "deployed": True,
                "oper_state": "up",
                "encap": "vlan-101",
                "attributes": {"pcEnfPref": "unenforced"},
            },
        ],
        "faults": [],
    }


class TestAciConfigDrift(unittest.TestCase):
    def test_clean_three_layer_alignment_passes(self) -> None:
        report = detect_aci_drift.detect_aci_drift(_clean_drift_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["clean_aligned_count"], 1)
        self.assertEqual(report["objects"][0]["primary_state"], "CLEAN_ALIGNED")

    def test_manual_apic_attribute_edit_detected(self) -> None:
        data = _clean_drift_fixture()
        data["apic_snapshot"][0]["attributes"]["pcEnfPref"] = "enforced"
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("MANUAL_APIC_EDIT", report["objects"][0]["classifications"])

    def test_missing_mo_from_apic_detected(self) -> None:
        data = _clean_drift_fixture()
        data["apic_snapshot"] = []
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("MISSING_FROM_APIC", report["objects"][0]["classifications"])

    def test_unmanaged_apic_object_detected(self) -> None:
        data = _clean_drift_fixture()
        data["apic_snapshot"].append(
            {
                "dn": "uni/tn-TEN-PRODUCTION/brc-CON-ADHOC",
                "mo_class": "vzBrCP",
                "attributes": {"scope": "context"},
                "uid": "15399",
            }
        )
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["summary"]["unmanaged_apic_objects"], 1)

    def test_undeployed_on_expected_leaf_node_detected(self) -> None:
        data = _clean_drift_fixture()
        data["leaf_concrete_state"][1]["deployed"] = False
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("UNDEPLOYED_ON_LEAF", report["objects"][0]["classifications"])
        self.assertEqual(report["summary"]["apic_aligned_but_leaf_broken_count"], 1)

    def test_concrete_encap_or_oper_drift_detected(self) -> None:
        data = _clean_drift_fixture()
        data["leaf_concrete_state"][0]["encap"] = "vlan-999"
        data["leaf_concrete_state"][0]["oper_state"] = "failed"
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("CONCRETE_OPER_DRIFT", report["objects"][0]["classifications"])

    def test_fault_inst_override_fails_even_when_apic_and_leaf_claim_clean(self) -> None:
        data = _clean_drift_fixture()
        data["faults"].append(
            {
                "code": "F0467",
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB/rspathAtt-[eth1/5]",
                "severity": "critical",
                "cause": "port-config-failure",
                "descr": "Missing domain",
                "ack": False,
            }
        )
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("FAULT_INST_OVERRIDE", report["objects"][0]["classifications"])
        self.assertEqual(report["summary"]["apic_aligned_but_leaf_broken_count"], 1)

    def test_acknowledged_or_minor_fault_produces_warn_without_hard_fail(self) -> None:
        data = _clean_drift_fixture()
        data["faults"].append(
            {
                "code": "F0103",
                "dn": "uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB",
                "severity": "minor",
                "cause": "port-down",
                "descr": "Transient flap",
                "ack": False,
            }
        )
        report = detect_aci_drift.detect_aci_drift(data)
        self.assertEqual(report["status"], "WARN")
        self.assertIn("MINOR_OR_ACK_FAULT", report["objects"][0]["classifications"])

    def test_missing_intended_mit_or_bad_oper_state_raises_value_error(self) -> None:
        bad = _clean_drift_fixture()
        bad["intended_mit"] = []
        with self.assertRaises(ValueError):
            detect_aci_drift.detect_aci_drift(bad)

        bad_leaf = _clean_drift_fixture()
        bad_leaf["leaf_concrete_state"][0]["oper_state"] = "unknown-bogus"
        with self.assertRaises(ValueError):
            detect_aci_drift.detect_aci_drift(bad_leaf)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "detect_aci_drift.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["clean_aligned_count"], 1)
        self.assertEqual(payload["summary"]["unmanaged_apic_objects"], 1)
        self.assertEqual(payload["summary"]["apic_aligned_but_leaf_broken_count"], 2)


if __name__ == "__main__":
    unittest.main()
