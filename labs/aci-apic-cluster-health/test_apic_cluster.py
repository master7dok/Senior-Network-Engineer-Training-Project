#!/usr/bin/env python3
"""Unit tests for aci-apic-cluster-health."""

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

import check_apic_cluster  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciApicClusterHealth(unittest.TestCase):
    def test_healthy_three_node_cluster_passes(self) -> None:
        report = check_apic_cluster.check_apic_cluster(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["summary"]["quorum_met"])
        self.assertFalse(report["summary"]["split_brain_detected"])
        self.assertEqual(report["summary"]["healthy_fully_fit_count"], 3)
        self.assertEqual(report["summary"]["max_observed_skew_seconds"], 2.0)
        self.assertEqual(report["findings"], [])

    def test_single_apic_unavailable_keeps_quorum_with_warn(self) -> None:
        data = _baseline_input()
        data["apics"][0]["cluster_view"] = [1, 2]
        data["apics"][1]["cluster_view"] = [1, 2]
        data["apics"][2]["operational_state"] = "unavailable"
        data["apics"][2]["health_state"] = "data-layer-partially-diverged"
        data["apics"][2]["cluster_view"] = []
        data["apics"][2]["read_only"] = True
        data["apics"][2]["database_sharding_synced"] = False

        report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(report["summary"]["quorum_met"])
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("APIC_DATA_LAYER_DIVERGED", codes)

    def test_split_brain_minority_read_only_vs_majority_writable(self) -> None:
        data = _baseline_input()
        data["apics"][0]["cluster_view"] = [1, 2]
        data["apics"][1]["cluster_view"] = [1, 2]
        data["apics"][2]["cluster_view"] = [3]
        data["apics"][2]["read_only"] = True

        report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertTrue(report["summary"]["split_brain_detected"])
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("CLUSTER_VIEW_SPLIT_BRAIN", codes)
        self.assertIn("MINORITY_PARTITION_READ_ONLY", codes)

    def test_contradictory_minority_writable_triggers_split_safety_violation(self) -> None:
        data = _baseline_input()
        data["apics"][0]["cluster_view"] = [1, 2]
        data["apics"][1]["cluster_view"] = [1, 2]
        data["apics"][2]["cluster_view"] = [3]
        data["apics"][2]["read_only"] = False  # unsafe!

        report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("CONTRADICTORY_MINORITY_WRITABLE", codes)

    def test_ntp_unsynced_and_boundary_skew_warning_vs_failure(self) -> None:
        data = _baseline_input()
        data["apics"][2]["ntp_synced"] = False
        data["apics"][2]["clock_utc"] = "2026-06-01T12:00:08Z"  # 9s skew vs 11:59:59Z (>5s, <=30s -> WARN)
        warn_report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(warn_report["status"], "WARN")
        codes = {f["code"] for f in warn_report["findings"]}
        self.assertIn("APIC_NTP_UNSYNCED", codes)
        self.assertIn("APIC_CLOCK_SKEW_EXCEEDED", codes)

        data["apics"][2]["clock_utc"] = "2026-06-01T12:02:00Z"  # 121s skew -> FAIL
        fail_report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(fail_report["status"], "FAIL")

    def test_certificate_expiring_soon_warns_and_expired_fails(self) -> None:
        data = _baseline_input()
        data["apics"][0]["apic_cert_not_after_utc"] = "2026-06-20T12:00:00Z"  # 19 days (<30)
        warn_report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(warn_report["status"], "WARN")
        self.assertEqual(warn_report["findings"][0]["code"], "APIC_CERT_EXPIRING_SOON")

        data["apics"][0]["apic_cert_not_after_utc"] = "2026-05-31T12:00:00Z"  # expired
        fail_report = check_apic_cluster.check_apic_cluster(data)
        self.assertEqual(fail_report["status"], "FAIL")
        self.assertEqual(fail_report["findings"][0]["code"], "APIC_CERT_EXPIRED")

    def test_missing_unknown_or_contradictory_avread_rejected(self) -> None:
        bad_cases = [
            lambda d: d.pop("reference_time_utc"),
            lambda d: d["apics"][0].update({"operational_state": "unknown"}),
            lambda d: d["apics"][0].update({"read_only": "no"}),
            lambda d: d["apics"][0].update({"clock_utc": "2026-06-01T12:00:00"}),  # missing TZ
            lambda d: d["apics"][0].update({"cluster_view": [2, 3]}),  # available apic-1 missing itself
            lambda d: d["apics"].append(copy.deepcopy(d["apics"][0])),  # duplicate apic_id
        ]
        for mutator in bad_cases:
            data = copy.deepcopy(_baseline_input())
            mutator(data)
            with self.assertRaises(ValueError):
                check_apic_cluster.check_apic_cluster(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_apic_cluster.py"), "--input", str(LAB_DIR / "sample_input.json")],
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
            bad_file.write_text('{"apics": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_apic_cluster.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
