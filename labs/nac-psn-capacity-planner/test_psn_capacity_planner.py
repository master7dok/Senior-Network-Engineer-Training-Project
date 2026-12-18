#!/usr/bin/env python3
"""Unit tests for Cisco ISE PSN Capacity & Failover Planner."""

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

import plan_psn_capacity as ppc  # noqa: E402


def make_clean_plan() -> dict:
    return {
        "metadata": {"program_name": "unit-clean"},
        "reauth_interval_sec": 14400,
        "power_restore_burst_pct": 10.0,
        "storm_window_sec": 120,
        "teap_chaining_factor": 1.8,
        "acct_syslog_multiplier": 4.0,
        "mnt_node_capacity_eps": 10000,
        "regions": [
            {
                "region_id": "EU-Core",
                "sites": 10,
                "switches": 400,
                "endpoints": 8000,
                "psn_count": 3,
                "psn_profile": "Medium_VM_3755",
                "pan_rtt_ms": 20.0,
            }
        ],
    }


class TestPsnCapacityPlanner(unittest.TestCase):
    """Verify steady vs storm TPS, N+1 survivability, WAN RTT gates & CLI behavior."""

    def test_clean_region_passes_with_zero_findings(self) -> None:
        rep = ppc.plan_psn_capacity(make_clean_plan())
        self.assertEqual(rep.status, "HEALTHY")
        self.assertEqual(rep.exit_code, 0)
        self.assertEqual(rep.findings, [])

    def test_single_psn_and_pan_rtt_over_300ms_exit_two(self) -> None:
        doc = make_clean_plan()
        doc["regions"][0]["psn_count"] = 1
        doc["regions"][0]["pan_rtt_ms"] = 320.0
        rep = ppc.plan_psn_capacity(doc)
        self.assertEqual(rep.status, "CRITICAL")
        self.assertEqual(rep.exit_code, 2)
        cats = {f.category for f in rep.findings}
        self.assertIn("PSN_SINGLE_POINT_OF_FAILURE", cats)
        self.assertIn("PAN_PSN_WAN_RTT_EXCEEDED", cats)

    def test_reboot_storm_exhausts_n_minus_1_tps_capacity(self) -> None:
        doc = make_clean_plan()
        doc["power_restore_burst_pct"] = 50.0
        doc["storm_window_sec"] = 30
        doc["regions"][0]["endpoints"] = 20000
        doc["regions"][0]["psn_count"] = 2
        doc["regions"][0]["psn_profile"] = "Small_VM_3715"
        rep = ppc.plan_psn_capacity(doc)
        self.assertEqual(rep.status, "CRITICAL")
        self.assertEqual(rep.exit_code, 2)
        self.assertIn("REBOOT_STORM_TPS_EXHAUSTION", {f.category for f in rep.findings})

    def test_bundled_50site_2000switch_40000ep_fixture_returns_warn_due_to_rtt(self) -> None:
        doc = ppc.load_and_validate(LAB_DIR / "sample_input.json")
        rep = ppc.plan_psn_capacity(doc)
        self.assertEqual(rep.total_sites, 50)
        self.assertEqual(rep.total_switches, 2000)
        self.assertEqual(rep.total_endpoints, 40000)
        self.assertEqual(rep.exit_code, 1)
        self.assertEqual([f.category for f in rep.findings], ["PAN_PSN_WAN_RTT_ELEVATED"])

    def test_n_minus_1_session_overflow_and_mnt_saturation(self) -> None:
        doc = make_clean_plan()
        doc["mnt_node_capacity_eps"] = 150
        doc["regions"][0]["endpoints"] = 30000
        doc["regions"][0]["psn_count"] = 2
        doc["regions"][0]["psn_profile"] = "Small_VM_3715"
        rep = ppc.plan_psn_capacity(doc)
        cats = {f.category for f in rep.findings}
        self.assertIn("N_MINUS_1_SESSION_OVERFLOW", cats)
        self.assertIn("MNT_EPS_SATURATED", cats)

    def test_cli_outputs_and_malformed_input_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            in_p = tp / "plan.json"
            in_p.write_text(json.dumps(make_clean_plan()), encoding="utf-8")
            j_out = tp / "out.json"
            m_out = tp / "out.md"
            ok_run = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "plan_psn_capacity.py"), "--input", str(in_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True, text=True, check=False
            )
            self.assertEqual(ok_run.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("Cisco ISE PSN Capacity & Failover Plan", m_out.read_text(encoding="utf-8"))

            bad = make_clean_plan()
            bad["regions"][0]["psn_profile"] = "Ultra_Fake_VM"
            bad_p = tp / "bad.json"
            bad_p.write_text(json.dumps(bad), encoding="utf-8")
            bad_run = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "plan_psn_capacity.py"), "--input", str(bad_p)],
                capture_output=True, text=True, check=False
            )
            self.assertEqual(bad_run.returncode, 2)


if __name__ == "__main__":
    unittest.main()
