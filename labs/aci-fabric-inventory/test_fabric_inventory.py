#!/usr/bin/env python3
"""Unit tests for aci-fabric-inventory."""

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

import audit_fabric_inventory  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciFabricInventory(unittest.TestCase):
    def test_baseline_euroforge_fabric_passes(self) -> None:
        report = audit_fabric_inventory.audit_fabric_inventory(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["summary"]["apic_quorum_met"])
        self.assertEqual(report["summary"]["control_plane_state"], "QUORUM_WRITABLE")
        self.assertEqual(report["summary"]["data_plane_state"], "FORWARDING_OPERATIONAL")
        self.assertEqual(report["summary"]["infra_vlans"], [3967])
        self.assertEqual(report["findings"], [])

    def test_node_id_and_tep_ip_collisions_detected(self) -> None:
        data = _baseline_input()
        data["switches"][1]["node_id"] = 101  # collides with ALPHA-SPINE-101
        data["switches"][2]["tep_ip"] = "10.0.16.64"  # collides with ALPHA-SPINE-101 TEP
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("NODE_ID_COLLISION", codes)
        self.assertIn("TEP_IP_COLLISION", codes)

    def test_pod_tep_pool_overlap_and_switch_outside_pool_fail(self) -> None:
        data = _baseline_input()
        data["pods"][1]["tep_pool"] = "10.0.128.0/17"  # overlaps Pod 1 10.0.0.0/16
        data["switches"][-1]["tep_ip"] = "10.99.0.10"  # outside Pod 2 pool
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("TEP_POOL_OVERLAP", codes)
        self.assertIn("SWITCH_TEP_OUTSIDE_POD_POOL", codes)

    def test_infra_vlan_workload_collision_and_pod_mismatch_fail(self) -> None:
        data = _baseline_input()
        data["workload_vlan_ranges"].append({"pool_name": "VP-BAD", "from_vlan": 3960, "to_vlan": 3970})
        data["pods"][1]["infra_vlan"] = 3968
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("INFRA_VLAN_WORKLOAD_COLLISION", codes)
        self.assertIn("INFRA_VLAN_MISMATCH_ACROSS_PODS", codes)
        self.assertIn("NON_STANDARD_INFRA_VLAN", codes)

    def test_apic_quorum_loss_reports_headless_forwarding_intact(self) -> None:
        data = _baseline_input()
        data["apics"][1]["cluster_state"] = "out-of-service"
        data["apics"][2]["cluster_state"] = "out-of-service"
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertFalse(report["summary"]["apic_quorum_met"])
        self.assertEqual(report["summary"]["apic_healthy"], 1)
        self.assertEqual(report["summary"]["control_plane_state"], "HEADLESS_READ_ONLY")
        self.assertEqual(report["summary"]["data_plane_state"], "FORWARDING_OPERATIONAL")

    def test_boundary_infra_vlan_and_missing_forwarding_evidence_warn(self) -> None:
        data = _baseline_input()
        for pod in data["pods"]:
            pod["infra_vlan"] = 4094
        del data["switches"][0]["forwarding_operational"]
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("NON_STANDARD_INFRA_VLAN", codes)
        self.assertIn("FORWARDING_EVIDENCE_INCOMPLETE", codes)
        self.assertEqual(report["summary"]["data_plane_state"], "DEGRADED_OR_UNVERIFIED")

    def test_missing_or_unknown_required_fields_raise_value_error(self) -> None:
        for mutator in (
            lambda d: d.pop("pods"),
            lambda d: d["apics"][0].update({"cluster_state": "unknown"}),
            lambda d: d["switches"][0].update({"tep_ip": "not-an-ip"}),
            lambda d: d["pods"][0].update({"infra_vlan": 4095}),
            lambda d: d.update({"expected_apic_cluster_size": 0}),
        ):
            data = copy.deepcopy(_baseline_input())
            mutator(data)
            with self.assertRaises(ValueError):
                audit_fabric_inventory.audit_fabric_inventory(data)

    def test_contradictory_apic_and_switch_id_collision_and_cli(self) -> None:
        data = _baseline_input()
        data["switches"][0]["node_id"] = 1  # collides with APIC-ALPHA-01 id=1
        report = audit_fabric_inventory.audit_fabric_inventory(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("NODE_APIC_ID_COLLISION", codes)
        self.assertIn("RESERVED_NODE_ID_RANGE", codes)

        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_fabric_inventory.py"), "--input", str(LAB_DIR / "sample_input.json")],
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
            bad_file.write_text('{"pods": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_fabric_inventory.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
