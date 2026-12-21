#!/usr/bin/env python3
"""Unit tests for multisite-ndfc-inventory."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_ndfc_inventory  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "ndfc_cluster": "ND-CLUSTER-01",
        "msd_fabric": "MSD-EUROFORGE",
        "max_sync_age_minutes": 60,
        "fabrics": [
            {
                "fabric_name": "FAB-ALPHA",
                "msd_member": True,
                "expected_asn": 65101,
                "target_nxos_version": "10.3(4a)",
            }
        ],
        "expected_devices": [
            {
                "device_id": "ALPHA-BGW-01",
                "fabric_name": "FAB-ALPHA",
                "role": "border_gateway",
                "serial_number": "FDO2501ALPHA1",
                "mgmt_ip": "172.16.1.11",
                "expected_asn": 65101,
                "bgw_vip": "10.255.1.100",
            }
        ],
        "ndfc_inventory": [
            {
                "device_id": "ALPHA-BGW-01",
                "fabric_name": "FAB-ALPHA",
                "msd_member": True,
                "role": "border_gateway",
                "serial_number": "FDO2501ALPHA1",
                "mgmt_ip": "172.16.1.11",
                "asn": 65101,
                "bgw_vip": "10.255.1.100",
                "nxos_version": "10.3(4a)",
                "reachability": "Reachable",
                "sync_age_minutes": 15,
                "discovery_status": "ok",
            }
        ],
    }


class TestMultisiteNdfcInventory(unittest.TestCase):
    def test_clean_reconciled_inventory_passes(self) -> None:
        report = audit_ndfc_inventory.audit_ndfc_inventory(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["reconciled_clean"], 1)
        self.assertEqual(report["device_results"][0]["reconciliation_status"], "RECONCILED")

    def test_missing_device_and_role_serial_mismatch_fail(self) -> None:
        data = _clean_fixture()
        data["expected_devices"].append({
            "device_id": "ALPHA-LEAF-01",
            "fabric_name": "FAB-ALPHA",
            "role": "leaf",
            "serial_number": "FDO2501ALPHA2",
            "mgmt_ip": "172.16.1.21",
            "expected_asn": 65101,
        })
        data["ndfc_inventory"][0]["role"] = "leaf"
        data["ndfc_inventory"][0]["serial_number"] = "WRONG-SERIAL"
        report = audit_ndfc_inventory.audit_ndfc_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("MISSING_IN_NDFC", cats)
        self.assertIn("ROLE_MISMATCH", cats)
        self.assertIn("SERIAL_MISMATCH", cats)

    def test_duplicate_serial_and_mgmt_ip_fail(self) -> None:
        data = _clean_fixture()
        data["expected_devices"].append({
            "device_id": "ALPHA-BGW-02",
            "fabric_name": "FAB-ALPHA",
            "role": "border_gateway",
            "serial_number": "FDO2501ALPHA2",
            "mgmt_ip": "172.16.1.12",
            "expected_asn": 65101,
            "bgw_vip": "10.255.1.100",
        })
        data["ndfc_inventory"].append({
            "device_id": "ALPHA-BGW-02",
            "fabric_name": "FAB-ALPHA",
            "msd_member": True,
            "role": "border_gateway",
            "serial_number": "FDO2501ALPHA1",
            "mgmt_ip": "172.16.1.11",
            "asn": 65101,
            "bgw_vip": "10.255.1.100",
            "nxos_version": "10.3(4a)",
            "reachability": "Reachable",
            "sync_age_minutes": 10,
            "discovery_status": "ok",
        })
        report = audit_ndfc_inventory.audit_ndfc_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("DUPLICATE_SERIAL", cats)
        self.assertIn("DUPLICATE_MGMT_IP", cats)

    def test_boundary_sync_age_exact_max_passes_and_over_warns(self) -> None:
        exact = _clean_fixture()
        exact["ndfc_inventory"][0]["sync_age_minutes"] = 60
        self.assertEqual(audit_ndfc_inventory.audit_ndfc_inventory(exact)["status"], "PASS")

        stale = _clean_fixture()
        stale["ndfc_inventory"][0]["sync_age_minutes"] = 61
        report = audit_ndfc_inventory.audit_ndfc_inventory(stale)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["category"], "STALE_INVENTORY")

    def test_orphan_device_and_image_drift_warn(self) -> None:
        data = _clean_fixture()
        data["ndfc_inventory"][0]["nxos_version"] = "10.3(3)"
        data["ndfc_inventory"].append({
            "device_id": "ORPHAN-01",
            "fabric_name": "FAB-ALPHA",
            "msd_member": True,
            "role": "leaf",
            "serial_number": "FDO999999",
            "mgmt_ip": "172.16.1.99",
            "asn": 65101,
            "nxos_version": "10.3(4a)",
            "reachability": "Reachable",
            "sync_age_minutes": 5,
            "discovery_status": "ok",
        })
        report = audit_ndfc_inventory.audit_ndfc_inventory(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["orphan_devices"], ["ORPHAN-01"])
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("IMAGE_VERSION_DRIFT", cats)
        self.assertIn("UNEXPECTED_ORPHAN_DEVICE", cats)

    def test_missing_and_contradictory_discovery_telemetry(self) -> None:
        missing = _clean_fixture()
        missing["ndfc_inventory"][0]["sync_age_minutes"] = None
        missing["ndfc_inventory"][0]["discovery_status"] = None
        rep_missing = audit_ndfc_inventory.audit_ndfc_inventory(missing)
        self.assertEqual(rep_missing["status"], "WARN")
        self.assertTrue(all(f["category"] == "INSUFFICIENT_EVIDENCE" for f in rep_missing["findings"]))

        contra = _clean_fixture()
        contra["ndfc_inventory"][0]["reachability"] = "Reachable"
        contra["ndfc_inventory"][0]["discovery_status"] = "failed"
        rep_contra = audit_ndfc_inventory.audit_ndfc_inventory(contra)
        self.assertEqual(rep_contra["status"], "FAIL")
        self.assertEqual(rep_contra["findings"][0]["category"], "CONTRADICTORY_DISCOVERY_STATE")

    def test_invalid_inputs_raise_value_error(self) -> None:
        bad_role = _clean_fixture()
        bad_role["expected_devices"][0]["role"] = "router_on_a_stick"
        with self.assertRaises(ValueError):
            audit_ndfc_inventory.audit_ndfc_inventory(bad_role)

        neg_age = _clean_fixture()
        neg_age["ndfc_inventory"][0]["sync_age_minutes"] = -1
        with self.assertRaises(ValueError):
            audit_ndfc_inventory.audit_ndfc_inventory(neg_age)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_ndfc_inventory.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["ndfc_cluster"], "ND-CLUSTER-01")
        self.assertEqual(payload["summary"]["reconciled_clean"], 3)
        self.assertEqual(payload["orphan_devices"], ["GAMMA-ORPHAN-99"])


if __name__ == "__main__":
    unittest.main()
