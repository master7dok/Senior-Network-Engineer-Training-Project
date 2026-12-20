#!/usr/bin/env python3
"""Unit tests for sdwan-wan-cost-optimizer."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import optimize_wan_cost  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "baseline_monthly_cost_usd": 2000.0,
        "sites": [
            {
                "site_id": "S1",
                "apps": [
                    {
                        "name": "VOICE",
                        "bandwidth_mbps": 5,
                        "max_latency_ms": 40,
                        "max_jitter_ms": 10,
                        "max_loss_pct": 0.2,
                        "criticality": "critical",
                    }
                ],
            }
        ],
        "circuits": [
            {"site_id": "S1", "circuit_id": "MPLS1", "color": "mpls", "bandwidth_mbps": 10, "monthly_cost_usd": 1200, "latency_ms": 20, "jitter_ms": 3, "loss_pct": 0.05},
            {"site_id": "S1", "circuit_id": "DIA1", "color": "biz-internet", "bandwidth_mbps": 50, "monthly_cost_usd": 300, "latency_ms": 30, "jitter_ms": 7, "loss_pct": 0.1},
        ],
    }


class TestWanCostOptimizer(unittest.TestCase):
    def test_clean_optimization_selects_cheapest_sla_primary(self) -> None:
        report = optimize_wan_cost.optimize_wan_cost(_clean_fixture())
        self.assertEqual(report["status"], "OPTIMIZED")
        asn = report["site_results"][0]["assignments"][0]
        self.assertEqual(asn["primary_circuit"], "DIA1")
        self.assertEqual(asn["backup_circuit"], "MPLS1")
        self.assertEqual(report["summary"]["monthly_savings_usd"], 500.0)

    def test_sla_violation_detected(self) -> None:
        data = _clean_fixture()
        data["circuits"][0]["latency_ms"] = 90
        data["circuits"][1]["latency_ms"] = 90
        report = optimize_wan_cost.optimize_wan_cost(data)
        self.assertEqual(report["status"], "WARNINGS")
        self.assertIn("APP_SLA_UNSATISFIED", {f["code"] for f in report["findings"]})

    def test_critical_app_single_circuit_spof(self) -> None:
        data = _clean_fixture()
        data["circuits"] = [data["circuits"][1]]
        report = optimize_wan_cost.optimize_wan_cost(data)
        self.assertEqual(report["status"], "WARNINGS")
        self.assertIn("CRITICAL_APP_SINGLE_CIRCUIT_SPOF", {f["code"] for f in report["findings"]})

    def test_capacity_exhaustion_flagged(self) -> None:
        data = _clean_fixture()
        data["sites"][0]["apps"][0]["bandwidth_mbps"] = 100
        report = optimize_wan_cost.optimize_wan_cost(data)
        self.assertIn("APP_SLA_UNSATISFIED", {f["code"] for f in report["findings"]})

    def test_invalid_circuit_cost_raises(self) -> None:
        data = _clean_fixture()
        data["circuits"][0]["monthly_cost_usd"] = -10
        with self.assertRaises(ValueError):
            optimize_wan_cost.optimize_wan_cost(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "optimize_wan_cost.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "OPTIMIZED")
        self.assertTrue(payload["simulated_evidence"])
        self.assertGreater(payload["summary"]["monthly_savings_usd"], 0)


if __name__ == "__main__":
    unittest.main()
