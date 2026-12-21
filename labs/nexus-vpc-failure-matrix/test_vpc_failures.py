#!/usr/bin/env python3
"""Unit tests for nexus-vpc-failure-matrix."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import evaluate_vpc_failures  # noqa: E402


class TestVpcFailureMatrix(unittest.TestCase):
    def test_keepalive_then_peerlink_causes_deterministic_dual_active_split_brain(self) -> None:
        report = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "S1",
                "failure_order": "KEEPALIVE_THEN_PEERLINK",
                "peerlink_up": False,
                "keepalive_up": False,
            }]
        })
        sc = report["scenarios"][0]
        self.assertEqual(report["status"], "CRITICAL")
        self.assertEqual(sc["verdict_type"], "DETERMINISTIC")
        self.assertEqual(sc["outcome_code"], "DUAL_ACTIVE_SPLIT_BRAIN")
        self.assertEqual(sc["secondary_vpc_state"], "UP_DUAL_ACTIVE")
        self.assertTrue(sc["dual_active_risk"])
        self.assertGreaterEqual(len(sc["safe_recovery_actions"]), 3)

    def test_peerlink_then_keepalive_differs_by_auto_recovery(self) -> None:
        no_ar = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "NO-AR",
                "failure_order": "PEERLINK_THEN_KEEPALIVE",
                "auto_recovery": False,
            }]
        })["scenarios"][0]
        self.assertEqual(no_ar["verdict_type"], "DETERMINISTIC")
        self.assertEqual(no_ar["secondary_vpc_state"], "SUSPENDED")
        self.assertFalse(no_ar["dual_active_risk"])

        with_ar = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "WITH-AR",
                "failure_order": "PEERLINK_THEN_KEEPALIVE",
                "auto_recovery": True,
                "auto_recovery_reload_delay_sec": 120,
            }]
        })["scenarios"][0]
        self.assertEqual(with_ar["verdict_type"], "CONDITIONAL")
        self.assertEqual(with_ar["outcome_code"], "SECONDARY_SUSPENDED_PENDING_AUTO_RECOVERY")
        self.assertTrue(with_ar["dual_active_risk"])
        self.assertTrue(any("below NX-OS default 240s" in c for c in with_ar["conditions"]))

    def test_peerlink_down_orphan_suspend_protection(self) -> None:
        unprotected = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "UNPROT",
                "failure_order": "PEERLINK_DOWN_ONLY",
                "orphan_ports_present": True,
                "orphan_port_suspend": False,
            }]
        })["scenarios"][0]
        self.assertEqual(unprotected["severity"], "HIGH")
        self.assertEqual(unprotected["orphan_port_impact"], "BLACKHOLE_RISK")

        protected = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "PROT",
                "failure_order": "PEERLINK_DOWN_ONLY",
                "orphan_ports_present": True,
                "orphan_port_suspend": True,
            }]
        })["scenarios"][0]
        self.assertEqual(protected["severity"], "MEDIUM")
        self.assertEqual(protected["orphan_port_impact"], "PROTECTED_BY_ORPHAN_SUSPEND")

    def test_clean_secondary_reload_and_steady_state_pass(self) -> None:
        report = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [
                {
                    "scenario_id": "STEADY",
                    "failure_order": "NONE",
                    "orphan_ports_present": True,
                    "orphan_port_suspend": True,
                    "delay_restore_sec": 30,
                },
                {
                    "scenario_id": "SEC-RELOAD",
                    "failure_order": "PEER_RELOAD",
                    "reloaded_peer": "secondary",
                    "delay_restore_sec": 45,
                },
            ]
        })
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["conditional_count"], 0)

    def test_delay_restore_zero_boundary_triggers_conditional_risk(self) -> None:
        sc = evaluate_vpc_failures.evaluate_vpc_failures({
            "scenarios": [{
                "scenario_id": "ZERO-DELAY",
                "failure_order": "PEER_RELOAD",
                "reloaded_peer": "secondary",
                "delay_restore_sec": 0,
            }]
        })["scenarios"][0]
        self.assertEqual(sc["verdict_type"], "CONDITIONAL")
        self.assertEqual(sc["outcome_code"], "SECONDARY_RELOAD_PREMATURE_RESTORE_RISK")

    def test_contradictory_and_missing_inputs_raise_value_error(self) -> None:
        with self.assertRaises(ValueError):
            evaluate_vpc_failures.evaluate_vpc_failures({"scenarios": []})
        with self.assertRaises(ValueError):
            evaluate_vpc_failures.evaluate_vpc_failures({
                "scenarios": [{
                    "scenario_id": "CONTRA",
                    "failure_order": "KEEPALIVE_THEN_PEERLINK",
                    "peerlink_up": True,
                    "keepalive_up": False,
                }]
            })
        with self.assertRaises(ValueError):
            evaluate_vpc_failures.evaluate_vpc_failures({
                "scenarios": [{
                    "scenario_id": "MISSING-PEER",
                    "failure_order": "PEER_RELOAD",
                }]
            })

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "evaluate_vpc_failures.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CRITICAL")
        self.assertEqual(payload["device_tested"], 0)
        self.assertEqual(payload["summary"]["total_scenarios"], 5)
        self.assertIn("SC1-KEEPALIVE-THEN-PEERLINK", payload["summary"]["dual_active_scenarios"])


if __name__ == "__main__":
    unittest.main()
