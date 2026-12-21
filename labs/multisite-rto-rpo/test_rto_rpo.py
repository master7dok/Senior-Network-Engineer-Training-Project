#!/usr/bin/env python3
"""Unit tests for multisite-rto-rpo."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import calc_rto_rpo  # noqa: E402


def _clean_sla_met_input() -> dict:
    return {
        "workload_name": "CLEAN-DR-APP",
        "sla_targets": {
            "rto_target_seconds": 300,
            "rpo_target_seconds": 60,
            "warn_utilization_ratio": 0.85,
        },
        "rto_stages": {
            "detection": 30,
            "network_convergence": 10,
            "storage_resync": 20,
            "db_recovery": 60,
            "app_validation": 30,
            "dns_propagation": 40,
            "parallel_overlap_seconds": 0,
        },
        "rpo_components": {
            "replication_mode": "async",
            "replication_interval_seconds": 15,
            "replication_lag_seconds": 10,
            "journal_flush_window_seconds": 5,
            "fencing_exposure_seconds": 0,
        },
    }


class TestRtoRpoCalc(unittest.TestCase):
    def test_sla_met_computes_exact_totals_and_margins(self) -> None:
        report = calc_rto_rpo.calculate_rto_rpo(_clean_sla_met_input())
        self.assertEqual(report["status"], "SLA_MET")
        self.assertTrue(report["sla_compliant"])
        self.assertEqual(report["rto"]["actual_rto_seconds"], 190.0)
        self.assertEqual(report["rto"]["margin_seconds"], 110.0)
        self.assertEqual(report["rto"]["bottleneck_stage"], "db_recovery")
        self.assertEqual(report["rpo"]["actual_rpo_seconds"], 30.0)
        self.assertEqual(report["rpo"]["margin_seconds"], 30.0)

    def test_warning_margin_boundary_triggers_at_risk(self) -> None:
        below_warn = _clean_sla_met_input()
        below_warn["rto_stages"]["db_recovery"] = 124  # total 254 / 300 = 84.67% < 85%
        self.assertEqual(calc_rto_rpo.calculate_rto_rpo(below_warn)["status"], "SLA_MET")

        at_warn = _clean_sla_met_input()
        at_warn["rto_stages"]["db_recovery"] = 125  # total 255 / 300 = 85.0% -> AT_RISK
        r_warn = calc_rto_rpo.calculate_rto_rpo(at_warn)
        self.assertEqual(r_warn["status"], "AT_RISK")
        self.assertTrue(r_warn["rto"]["at_risk"])
        self.assertTrue(r_warn["sla_compliant"])

    def test_rto_breach_when_dns_ttl_pushes_over_target(self) -> None:
        data = _clean_sla_met_input()
        data["rto_stages"]["dns_propagation"] = {"dns_ttl_seconds": 180, "gslb_probe_seconds": 15}
        report = calc_rto_rpo.calculate_rto_rpo(data)
        self.assertEqual(report["status"], "SLA_BREACHED")
        self.assertFalse(report["rto"]["compliant"])
        self.assertEqual(report["rto"]["actual_rto_seconds"], 345.0)
        self.assertEqual(report["rto"]["margin_seconds"], -45.0)
        self.assertEqual(report["rto"]["bottleneck_stage"], "dns_propagation")

    def test_zero_rpo_sync_replication_passes_at_zero_and_breaches_on_lag(self) -> None:
        zero_ok = _clean_sla_met_input()
        zero_ok["sla_targets"]["rpo_target_seconds"] = 0
        zero_ok["rpo_components"] = {
            "replication_mode": "sync",
            "replication_interval_seconds": 0,
            "replication_lag_seconds": 0,
            "journal_flush_window_seconds": 0,
            "fencing_exposure_seconds": 0,
        }
        r_ok = calc_rto_rpo.calculate_rto_rpo(zero_ok)
        self.assertEqual(r_ok["status"], "SLA_MET")
        self.assertTrue(r_ok["rpo"]["compliant"])

        zero_lag = _clean_sla_met_input()
        zero_lag["sla_targets"]["rpo_target_seconds"] = 0
        zero_lag["rpo_components"] = {
            "replication_mode": "sync",
            "replication_interval_seconds": 0,
            "replication_lag_seconds": 2,
            "journal_flush_window_seconds": 0,
            "fencing_exposure_seconds": 0,
        }
        r_fail = calc_rto_rpo.calculate_rto_rpo(zero_lag)
        self.assertEqual(r_fail["status"], "SLA_BREACHED")
        self.assertFalse(r_fail["rpo"]["compliant"])

    def test_parallel_overlap_reduces_rto_and_invalid_overlap_raises(self) -> None:
        data = _clean_sla_met_input()
        data["rto_stages"]["parallel_overlap_seconds"] = 30
        report = calc_rto_rpo.calculate_rto_rpo(data)
        self.assertEqual(report["rto"]["gross_sequential_seconds"], 190.0)
        self.assertEqual(report["rto"]["actual_rto_seconds"], 160.0)

        bad = _clean_sla_met_input()
        bad["rto_stages"]["parallel_overlap_seconds"] = 150  # > gross(190) - max_stage(60) = 130
        with self.assertRaises(ValueError):
            calc_rto_rpo.calculate_rto_rpo(bad)

    def test_contradictory_sync_interval_or_claimed_rpo_flagged(self) -> None:
        data = _clean_sla_met_input()
        data["rpo_components"]["replication_mode"] = "sync"
        data["rpo_components"]["replication_interval_seconds"] = 10
        data["rpo_components"]["claimed_rpo_seconds"] = 0
        report = calc_rto_rpo.calculate_rto_rpo(data)
        self.assertEqual(report["status"], "CONTRADICTORY_EVIDENCE")
        self.assertFalse(report["sla_compliant"])
        self.assertEqual(len(report["contradictions"]), 2)

    def test_missing_stage_raises_value_error(self) -> None:
        data = _clean_sla_met_input()
        del data["rto_stages"]["storage_resync"]
        with self.assertRaises(ValueError):
            calc_rto_rpo.calculate_rto_rpo(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "calc_rto_rpo.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "SLA_BREACHED")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["rto"]["actual_rto_seconds"], 697.0)
        self.assertEqual(payload["rto"]["bottleneck_stage"], "dns_propagation")
        self.assertEqual(payload["rpo"]["actual_rpo_seconds"], 95.0)


if __name__ == "__main__":
    unittest.main()
