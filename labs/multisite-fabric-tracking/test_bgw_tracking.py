#!/usr/bin/env python3
"""Unit tests for multisite-fabric-tracking."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import evaluate_bgw_tracking  # noqa: E402


def _healthy_pair() -> dict:
    return {
        "site_name": "DC-ALPHA",
        "site_id": 100,
        "remote_sites": ["DC-BETA (Site 200)", "DR-GAMMA (Site 300)"],
        "bgws": [
            {
                "bgw_name": "ALPHA-BGW-01",
                "fabric_tracking_up": True,
                "dci_tracking_up": True,
                "peer_bgw_up": True,
                "dci_advertise_pip": True,
                "fabric_tracking_configured": True,
                "dci_tracking_configured": True,
                "vpc_enabled": True,
                "vpc_peer_link_up": True,
                "delay_restore_sec": 300,
            },
            {
                "bgw_name": "ALPHA-BGW-02",
                "fabric_tracking_up": True,
                "dci_tracking_up": True,
                "peer_bgw_up": True,
                "dci_advertise_pip": True,
                "fabric_tracking_configured": True,
                "dci_tracking_configured": True,
                "vpc_enabled": True,
                "vpc_peer_link_up": True,
                "delay_restore_sec": 300,
            },
        ],
    }


class TestMultisiteFabricTracking(unittest.TestCase):
    def test_healthy_anycast_vpc_pair_passes(self) -> None:
        report = evaluate_bgw_tracking.evaluate_bgw_tracking(_healthy_pair())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["findings"], [])
        for bgw in report["bgws"]:
            self.assertEqual(bgw["blackhole_risk"], "NONE")
            self.assertEqual(bgw["config_completeness"], "COMPLETE")

    def test_clean_fabric_and_dci_tracking_withdrawal_warns_without_blackhole(self) -> None:
        data = _healthy_pair()
        data["bgws"][0]["fabric_tracking_up"] = False
        report = evaluate_bgw_tracking.evaluate_bgw_tracking(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["bgws"][0]["route_withdrawal_state"], "ANYCAST_VIP_WITHDRAWN_BY_FABRIC_TRACKING")
        self.assertEqual(report["bgws"][0]["blackhole_risk"], "LOW")

        data2 = _healthy_pair()
        data2["bgws"][0]["dci_tracking_up"] = False
        report2 = evaluate_bgw_tracking.evaluate_bgw_tracking(data2)
        self.assertEqual(report2["status"], "WARN")
        self.assertEqual(report2["bgws"][0]["route_withdrawal_state"], "MULTISITE_DISABLED_BY_DCI_TRACKING")

    def test_unconfigured_tracking_causes_critical_blackhole_fail(self) -> None:
        data = _healthy_pair()
        data["bgws"][0]["dci_tracking_up"] = False
        data["bgws"][0]["dci_tracking_configured"] = False
        report = evaluate_bgw_tracking.evaluate_bgw_tracking(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["bgws"][0]["blackhole_risk"], "CRITICAL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DCI_ISOLATION_EGRESS_BLACKHOLE", codes)

    def test_split_brain_cross_isolation_and_vpc_peer_link_failure(self) -> None:
        data = _healthy_pair()
        data["bgws"][0]["fabric_tracking_up"] = False
        data["bgws"][1]["dci_tracking_up"] = False
        data["bgws"][0]["vpc_peer_link_up"] = False
        report = evaluate_bgw_tracking.evaluate_bgw_tracking(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("SPLIT_BRAIN_CROSS_ISOLATION", codes)
        self.assertIn("VPC_PEER_LINK_DOWN_SPLIT_BRAIN", codes)

    def test_conditional_behavior_when_optional_config_fields_missing(self) -> None:
        # Healthy state with missing optional config -> WARN (cannot guarantee future withdrawal)
        data_warn = _healthy_pair()
        del data_warn["bgws"][0]["fabric_tracking_configured"]
        del data_warn["bgws"][0]["dci_tracking_configured"]
        del data_warn["bgws"][0]["vpc_enabled"]
        del data_warn["bgws"][0]["vpc_peer_link_up"]
        del data_warn["bgws"][0]["delay_restore_sec"]
        warn_report = evaluate_bgw_tracking.evaluate_bgw_tracking(data_warn)
        self.assertEqual(warn_report["status"], "WARN")
        self.assertEqual(warn_report["bgws"][0]["config_completeness"], "PARTIAL")
        codes = {f["code"] for f in warn_report["findings"]}
        self.assertIn("CONDITIONAL_FABRIC_TRACKING_UNVERIFIED", codes)
        self.assertIn("CONDITIONAL_DCI_TRACKING_UNVERIFIED", codes)

        # Degraded tracking with missing fabric_tracking_configured -> FAIL (indeterminate withdrawal)
        data_fail = _healthy_pair()
        data_fail["bgws"][0]["fabric_tracking_up"] = False
        del data_fail["bgws"][0]["fabric_tracking_configured"]
        fail_report = evaluate_bgw_tracking.evaluate_bgw_tracking(data_fail)
        self.assertEqual(fail_report["status"], "FAIL")
        self.assertEqual(fail_report["bgws"][0]["blackhole_risk"], "HIGH")

    def test_boundary_delay_restore_60s_and_single_bgw_non_vpc(self) -> None:
        data = {
            "site_name": "DR-GAMMA",
            "site_id": 300,
            "bgws": [
                {
                    "bgw_name": "GAMMA-BGW-01",
                    "fabric_tracking_up": True,
                    "dci_tracking_up": True,
                    "peer_bgw_up": False,
                    "dci_advertise_pip": True,
                    "fabric_tracking_configured": True,
                    "dci_tracking_configured": True,
                    "vpc_enabled": False,
                    "delay_restore_sec": 60,
                }
            ],
        }
        report = evaluate_bgw_tracking.evaluate_bgw_tracking(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["findings"][0]["code"], "PEER_BGW_DOWN_SINGLE_HOMED")

    def test_missing_core_evidence_triggers_insufficient_evidence(self) -> None:
        for mutator in (
            lambda d: d["bgws"][0].pop("fabric_tracking_up"),
            lambda d: d["bgws"][0].update({"dci_tracking_up": "unknown"}),
            lambda d: d["bgws"][0].update({"peer_bgw_up": None}),
            lambda d: d["bgws"][0].pop("dci_advertise_pip"),
        ):
            data = _healthy_pair()
            mutator(data)
            report = evaluate_bgw_tracking.evaluate_bgw_tracking(data)
            self.assertEqual(report["status"], "INSUFFICIENT_EVIDENCE")

    def test_contradictory_inputs_rejected(self) -> None:
        bad_cases = [
            lambda d: d["bgws"][0].update({"vpc_enabled": False, "vpc_peer_link_up": True}),
            lambda d: d["bgws"][0].update({"fabric_tracking_up": "yes"}),
            lambda d: d["bgws"][0].update({"delay_restore_sec": -10}),
            lambda d: d["bgws"].append(dict(d["bgws"][0])),  # duplicate bgw_name
            lambda d: d.update({"site_id": 0}),
            lambda d: d.update({"bgws": []}),
        ]
        for mutator in bad_cases:
            data = _healthy_pair()
            mutator(data)
            with self.assertRaises(ValueError):
                evaluate_bgw_tracking.evaluate_bgw_tracking(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [
                sys.executable,
                "-B",
                str(LAB_DIR / "evaluate_bgw_tracking.py"),
                "--input",
                str(LAB_DIR / "sample_input.json"),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        codes = {f["code"] for f in payload["findings"]}
        self.assertIn("FABRIC_ISOLATION_ANYCAST_BLACKHOLE", codes)
        self.assertIn("TYPE5_ANYCAST_RETURN_BLACKHOLE_RISK", codes)
        self.assertIn("CONDITIONAL_DELAY_RESTORE_UNVERIFIED", codes)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"site_name": "DC-ALPHA", "site_id": 0, "bgws": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "evaluate_bgw_tracking.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
