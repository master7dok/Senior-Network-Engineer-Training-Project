#!/usr/bin/env python3
"""Unit tests for multisite-ndfc-drift."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import detect_ndfc_drift  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "ndfc_cluster": "ND-CLUSTER-01",
        "msd_fabric": "MSD-EUROFORGE",
        "max_inventory_age_minutes": 60,
        "items": [
            {
                "item_id": "ITEM-CLEAN",
                "fabric": "FAB-ALPHA",
                "device": "ALPHA-BGW-01",
                "tenant": "TENANT-ERP",
                "scope": "L3VNI-50100",
                "intended": {"present": True, "hash": "h1"},
                "generated": {"present": True, "hash": "h1", "pending_lines": 0},
                "deployed": {"compliance": "In-Sync", "hash": "h1", "last_deploy_ok": True},
                "running": {"captured": True, "hash": "h1", "inventory_age_minutes": 10, "stale": False},
                "operational": {
                    "bgp_evpn_up": True,
                    "nve_peer_up": True,
                    "vni_oper_up": True,
                    "fib_programmed": True,
                    "dataplane_verified": True,
                },
            }
        ],
    }


class TestMultisiteNdfcDrift(unittest.TestCase):
    def test_clean_five_state_alignment_passes(self) -> None:
        report = detect_ndfc_drift.detect_ndfc_drift(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["state_model"], ["intended", "generated", "deployed", "running", "operational"])
        item = report["items"][0]
        self.assertEqual(item["classification"], "CLEAN_IN_SYNC_HEALTHY")
        self.assertFalse(item["false_green_in_sync"])
        self.assertEqual(set(item["state_layers"].keys()), set(report["state_model"]))

    def test_in_sync_with_stale_inventory_is_not_healthy(self) -> None:
        data = _clean_fixture()
        data["items"][0]["running"]["inventory_age_minutes"] = 61
        report = detect_ndfc_drift.detect_ndfc_drift(data)
        self.assertEqual(report["status"], "WARN")
        item = report["items"][0]
        self.assertEqual(item["ndfc_compliance"], "In-Sync")
        self.assertEqual(item["state_layers"]["running"]["status"], "Stale")
        self.assertEqual(item["classification"], "FALSE_GREEN_STALE_INVENTORY")
        # Stale inventory alone when operational probes are True still marks false_green?
        # Wait: let's verify operational missing when stale
        data["items"][0]["operational"]["dataplane_verified"] = None
        report2 = detect_ndfc_drift.detect_ndfc_drift(data)
        item2 = report2["items"][0]
        self.assertEqual(item2["ndfc_compliance"], "In-Sync")
        self.assertNotEqual(item2["operational_status"], "Healthy")
        self.assertTrue(item2["false_green_in_sync"])
        self.assertFalse(report2["compliance_operational_proof"]["in_sync_implies_healthy"])

    def test_in_sync_with_missing_dataplane_state_is_not_healthy(self) -> None:
        data = _clean_fixture()
        data["items"][0]["operational"]["vni_oper_up"] = None
        data["items"][0]["operational"]["fib_programmed"] = None
        report = detect_ndfc_drift.detect_ndfc_drift(data)
        self.assertEqual(report["status"], "WARN")
        item = report["items"][0]
        self.assertEqual(item["ndfc_compliance"], "In-Sync")
        self.assertEqual(item["operational_status"], "Unknown")
        self.assertTrue(item["false_green_in_sync"])
        self.assertIn("missing_dataplane_state", item["false_green_reasons"])
        self.assertEqual(item["classification"], "FALSE_GREEN_MISSING_DATAPLANE")
        self.assertFalse(report["compliance_operational_proof"]["in_sync_implies_healthy"])

    def test_in_sync_with_dataplane_down_fails_as_false_green(self) -> None:
        data = _clean_fixture()
        data["items"][0]["operational"]["nve_peer_up"] = False
        data["items"][0]["operational"]["dataplane_verified"] = False
        report = detect_ndfc_drift.detect_ndfc_drift(data)
        self.assertEqual(report["status"], "FAIL")
        item = report["items"][0]
        self.assertEqual(item["ndfc_compliance"], "In-Sync")
        self.assertEqual(item["operational_status"], "Down")
        self.assertTrue(item["false_green_in_sync"])
        self.assertEqual(item["classification"], "FALSE_GREEN_OPERATIONAL_FAILURE")

    def test_out_of_band_running_drift_and_intent_deploy_drift(self) -> None:
        oob = _clean_fixture()
        oob["items"][0]["running"]["hash"] = "h-manual-cli"
        rep_oob = detect_ndfc_drift.detect_ndfc_drift(oob)
        self.assertEqual(rep_oob["status"], "FAIL")
        self.assertEqual(rep_oob["items"][0]["classification"], "OUT_OF_BAND_RUNNING_DRIFT")

        dep_drift = _clean_fixture()
        dep_drift["items"][0]["deployed"]["compliance"] = "Out-Of-Sync"
        dep_drift["items"][0]["deployed"]["hash"] = "h-old-gen"
        dep_drift["items"][0]["running"]["hash"] = "h-old-gen"
        rep_dep = detect_ndfc_drift.detect_ndfc_drift(dep_drift)
        self.assertEqual(rep_dep["status"], "FAIL")
        self.assertEqual(rep_dep["items"][0]["classification"], "DEPLOY_PENDING_OUT_OF_SYNC")

    def test_boundary_inventory_age_exact_max_and_intent_gen_drift(self) -> None:
        exact = _clean_fixture()
        exact["items"][0]["running"]["inventory_age_minutes"] = 60
        self.assertEqual(detect_ndfc_drift.detect_ndfc_drift(exact)["status"], "PASS")

        int_drift = _clean_fixture()
        int_drift["items"][0]["generated"]["pending_lines"] = 3
        int_drift["items"][0]["deployed"]["compliance"] = "Pending"
        rep = detect_ndfc_drift.detect_ndfc_drift(int_drift)
        self.assertEqual(rep["status"], "FAIL")
        self.assertEqual(rep["items"][0]["classification"], "DEPLOY_PENDING_OUT_OF_SYNC")

    def test_contradictory_evidence_and_invalid_compliance_value(self) -> None:
        contra = _clean_fixture()
        contra["items"][0]["deployed"]["last_deploy_ok"] = False
        rep_c = detect_ndfc_drift.detect_ndfc_drift(contra)
        self.assertEqual(rep_c["status"], "FAIL")
        self.assertEqual(rep_c["items"][0]["classification"], "CONTRADICTORY_STATE")

        contra_op = _clean_fixture()
        contra_op["items"][0]["operational"]["vni_oper_up"] = False
        rep_op = detect_ndfc_drift.detect_ndfc_drift(contra_op)
        self.assertEqual(rep_op["status"], "FAIL")
        self.assertEqual(rep_op["items"][0]["classification"], "CONTRADICTORY_STATE")

        bad = _clean_fixture()
        bad["items"][0]["deployed"]["compliance"] = "Green"
        with self.assertRaises(ValueError):
            detect_ndfc_drift.detect_ndfc_drift(bad)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "detect_ndfc_drift.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        proof = payload["compliance_operational_proof"]
        self.assertEqual(proof["compliance_in_sync_count"], 4)
        self.assertEqual(proof["operational_healthy_count"], 2)
        self.assertEqual(proof["false_green_in_sync_count"], 3)
        self.assertFalse(proof["in_sync_implies_healthy"])


if __name__ == "__main__":
    unittest.main()
