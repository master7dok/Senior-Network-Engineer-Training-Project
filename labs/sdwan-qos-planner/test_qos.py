#!/usr/bin/env python3
"""Unit tests for sdwan-qos-planner."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import plan_qos  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "voice_calls_concurrent": 10,
        "voice_codec_kbps": 87.2,
        "constraints": {"max_pq_pct": 30.0, "max_total_pct": 100.0, "min_control_pct": 5.0},
        "circuits": [{"name": "MPLS_20M", "bandwidth_mbps": 20, "shaper_pct": 95, "encaps": "ipsec"}],
        "queues": [
            {"name": "Q0_CTRL", "class": "control", "priority": False, "bandwidth_pct": 5, "dscp_values": ["CS6"]},
            {"name": "Q1_VOICE", "class": "voice", "priority": True, "bandwidth_pct": 15, "dscp_values": ["EF"]},
            {"name": "Q2_DATA", "class": "data", "priority": False, "bandwidth_pct": 55, "dscp_values": ["AF21"]},
            {"name": "Q3_DEFAULT", "class": "default", "priority": False, "bandwidth_pct": 25, "dscp_values": ["BE"]},
        ],
    }


class TestQosPlanner(unittest.TestCase):
    def test_clean_plan_passes_and_calculates_overhead(self) -> None:
        report = plan_qos.plan_qos(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)
        plan = report["circuit_plans"][0]
        # 20Mbps * 95% = 19000 kbps; minus 8% IPsec overhead = 17480 kbps
        self.assertAlmostEqual(plan["effective_kbps"], 17480.0, places=1)
        voice_q = [q for q in plan["queues"] if q["priority"]][0]
        self.assertIsNotNone(voice_q["llq_burst_bytes_10ms"])

    def test_total_bandwidth_exceeded(self) -> None:
        data = _clean_fixture()
        data["queues"][2]["bandwidth_pct"] = 70
        report = plan_qos.plan_qos(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("TOTAL_BANDWIDTH_EXCEEDED", {f["code"] for f in report["findings"]})

    def test_excessive_llq_priority_detected(self) -> None:
        data = _clean_fixture()
        data["queues"][1]["bandwidth_pct"] = 40
        data["queues"][2]["bandwidth_pct"] = 30
        report = plan_qos.plan_qos(data)
        self.assertIn("LLQ_PRIORITY_EXCESSIVE", {f["code"] for f in report["findings"]})

    def test_duplicate_dscp_and_missing_default(self) -> None:
        data = _clean_fixture()
        data["queues"][2]["dscp_values"].append("EF")
        data["queues"][3]["class"] = "scavenger"
        report = plan_qos.plan_qos(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DUPLICATE_DSCP_MAPPING", codes)
        self.assertIn("MISSING_DEFAULT_CLASS", codes)

    def test_voice_capacity_shortfall(self) -> None:
        data = _clean_fixture()
        data["voice_calls_concurrent"] = 50  # 50 * 87.2 = 4360 kbps > 2622 kbps
        report = plan_qos.plan_qos(data)
        self.assertIn("VOICE_CAPACITY_SHORTFALL", {f["code"] for f in report["findings"]})

    def test_invalid_bandwidth_raises(self) -> None:
        data = _clean_fixture()
        data["circuits"][0]["bandwidth_mbps"] = 0
        with self.assertRaises(ValueError):
            plan_qos.plan_qos(data)

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "plan_qos.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "PASS")
        self.assertTrue(payload["simulated_evidence"])


if __name__ == "__main__":
    unittest.main()
