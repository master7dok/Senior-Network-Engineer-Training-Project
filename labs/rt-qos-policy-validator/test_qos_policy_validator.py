#!/usr/bin/env python3
"""Unit tests for MQC QoS LLQ 33%, 2P6Q3T/HQoS Alignment, Serialization & WRED/ECN Validator."""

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

import validate_qos_policy as qos  # noqa: E402


def make_clean_qos_doc() -> dict:
    """Create a compliant Catalyst 2P6Q3T MQC QoS fixture right on the 33% LLQ boundary."""
    return {
        "metadata": {"site": "test-qos", "collected_utc": "2026-12-18T13:00:00Z"},
        "policies": [
            {
                "policy_id": "clean-2p6q3t",
                "platform_profile": "catalyst_2p6q3t",
                "interface_name": "Hu1/0/1",
                "physical_link_bps": 100000000000,
                "carrier_cir_bps": None,
                "parent_shaper": None,
                "require_ecn": True,
                "mtu_bytes": 1500,
                "voice_packet_bytes": 218,
                "classes": [
                    {"name": "VOICE-P1", "dscps": ["EF"], "queue_mode": "priority", "priority_level": 1, "percent": 15.0, "wred": None},
                    {"name": "VIDEO-P2", "dscps": ["AF41", "CS4"], "queue_mode": "priority", "priority_level": 2, "percent": 18.0, "wred": None},
                    {"name": "CTRL-SIG", "dscps": ["CS6", "CS3"], "queue_mode": "bandwidth", "percent": 10.0, "wred": None},
                    {
                        "name": "AF2-DATA",
                        "dscps": ["AF21", "AF22", "AF23"],
                        "queue_mode": "bandwidth",
                        "percent": 32.0,
                        "wred": {
                            "ecn": True,
                            "thresholds": [
                                {"dscp": "AF21", "min_threshold": 60, "max_threshold": 90, "mark_prob_denom": 10},
                                {"dscp": "AF22", "min_threshold": 40, "max_threshold": 75, "mark_prob_denom": 10},
                                {"dscp": "AF23", "min_threshold": 20, "max_threshold": 60, "mark_prob_denom": 10},
                            ],
                        },
                    },
                    {"name": "class-default", "dscps": ["DF"], "queue_mode": "default", "percent": 25.0, "wred": None},
                ],
            }
        ],
    }


class TestQosPolicyValidator(unittest.TestCase):
    """Verify MQC LLQ <=33% boundary, 2P6Q3T/HQoS alignment, serialization math, and WRED/ECN checks."""

    def test_exact_33_pct_llq_boundary_passes_cleanly(self) -> None:
        report = qos.validate_qos_policies(make_clean_qos_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertEqual(report.policy_summaries[0].llq_total_pct, 33.0)

        # Pushing LLQ by 0.5% to 33.5% triggers CRITICAL QOS_LLQ_EXCEEDS_33_PCT
        over = make_clean_qos_doc()
        over["policies"][0]["classes"][1]["percent"] = 18.5
        rep_over = qos.validate_qos_policies(over)
        self.assertEqual(rep_over.exit_code, 2)
        self.assertIn("QOS_LLQ_EXCEEDS_33_PCT", {f.category for f in rep_over.findings})

    def test_2p6q3t_queue_limits_and_dscp_misalignment(self) -> None:
        doc = make_clean_qos_doc()
        pol = doc["policies"][0]
        # Mix EF + AF41 in P1, move CS3 into class-default, add third priority queue
        pol["classes"][0]["dscps"] = ["EF", "AF41"]
        pol["classes"][2]["dscps"] = ["CS6"]
        pol["classes"][4]["dscps"] = ["DF", "CS3"]
        pol["classes"].append({"name": "EXTRA-P3", "dscps": ["CS5"], "queue_mode": "priority", "priority_level": 3, "percent": 5.0, "wred": None})

        report = qos.validate_qos_policies(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "QOS_VOICE_VIDEO_SHARED_LLQ_JITTER",
            "QOS_CONTROL_SIGNALING_MISQUEUED",
            "QOS_2P6Q3T_PRIORITY_QUEUE_EXCEEDED",
            "QOS_LLQ_EXCEEDS_33_PCT",
            "QOS_BANDWIDTH_EXCEEDS_100_PCT",
        }.issubset(cats))

    def test_hqos_missing_shaper_and_tc_warning(self) -> None:
        doc = make_clean_qos_doc()
        pol = doc["policies"][0]
        pol["platform_profile"] = "hqos_wan"
        pol["physical_link_bps"] = 1000000000
        pol["carrier_cir_bps"] = 100000000
        pol["parent_shaper"] = {"shape_average_bps": 95000000, "bc_bits": 1900000}  # Tc = 20ms -> WARN
        pol["classes"][3]["wred"]["ecn"] = False  # ECN disabled -> WARN

        warn_rep = qos.validate_qos_policies(doc)
        self.assertEqual(warn_rep.status, "WARN")
        self.assertEqual(warn_rep.exit_code, 1)
        self.assertEqual(warn_rep.policy_summaries[0].shaper_tc_ms, 20.0)
        self.assertIn("QOS_HQOS_SHAPER_TC_EXCEEDS_10MS", {f.category for f in warn_rep.findings})
        self.assertIn("QOS_WRED_ECN_DISABLED", {f.category for f in warn_rep.findings})

        # Remove parent shaper on sub-rate WAN -> CRITICAL
        pol["parent_shaper"] = None
        crit_rep = qos.validate_qos_policies(doc)
        self.assertEqual(crit_rep.exit_code, 2)
        self.assertIn("QOS_HQOS_MISSING_PARENT_SHAPER", {f.category for f in crit_rep.findings})

    def test_serialization_delay_math_and_critical_threshold(self) -> None:
        doc = make_clean_qos_doc()
        pol = doc["policies"][0]
        pol["platform_profile"] = "hqos_wan"
        pol["physical_link_bps"] = 512000  # 1500*8 / 512000 = 23.4375 ms!
        pol["mtu_bytes"] = 1500
        report = qos.validate_qos_policies(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertAlmostEqual(report.policy_summaries[0].mtu_serialization_ms, 23.4375, places=4)
        self.assertIn("QOS_SERIALIZATION_DELAY_CRITICAL", {f.category for f in report.findings})

    def test_wred_llq_prohibited_and_drop_precedence_inversion(self) -> None:
        doc = make_clean_qos_doc()
        pol = doc["policies"][0]
        pol["classes"][0]["wred"] = {"ecn": False, "thresholds": [{"dscp": "EF", "min_threshold": 40, "max_threshold": 40, "mark_prob_denom": 10}]}
        pol["classes"][3]["wred"]["thresholds"] = [
            {"dscp": "AF21", "min_threshold": 20, "max_threshold": 50, "mark_prob_denom": 10},
            {"dscp": "AF23", "min_threshold": 60, "max_threshold": 90, "mark_prob_denom": 10},
        ]
        report = qos.validate_qos_policies(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("QOS_WRED_ON_LLQ_PROHIBITED", cats)
        self.assertIn("QOS_WRED_DROP_PRECEDENCE_INVERSION", cats)

    def test_bundled_fixture_evaluates_healthy_warn_critical_policies(self) -> None:
        doc = qos.load_input(LAB_DIR / "sample_input.json")
        report = qos.validate_qos_policies(doc)
        self.assertEqual(report.policies_validated, 3)
        self.assertEqual(report.exit_code, 2)
        by_pol = {p.policy_id: p for p in report.policy_summaries}
        self.assertEqual(by_pol["cat9300-2p6q3t-clean"].status, "HEALTHY")
        self.assertEqual(by_pol["cat8300-hqos-wan-warn"].status, "WARN")
        self.assertEqual(by_pol["branch-wan-broken-critical"].status, "CRITICAL")

    def test_invalid_qos_json_and_cli_formats_and_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad_qos.json"
            bad.write_text("{invalid", encoding="utf-8")
            with self.assertRaises(qos.QosInputError):
                qos.load_input(bad)

            bad_dscp = make_clean_qos_doc()
            bad_dscp["policies"][0]["classes"][0]["dscps"] = ["DSCP99"]
            bad_dscp_path = Path(tmp) / "bad_dscp.json"
            bad_dscp_path.write_text(json.dumps(bad_dscp), encoding="utf-8")
            with self.assertRaises(qos.QosInputError):
                qos.load_input(bad_dscp_path)

            md_out = Path(tmp) / "qos.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_qos_policy.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("QOS_LLQ_EXCEEDS_33_PCT", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean_qos.json"
            clean_path.write_text(json.dumps(make_clean_qos_doc()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_qos_policy.py"), "--input", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
