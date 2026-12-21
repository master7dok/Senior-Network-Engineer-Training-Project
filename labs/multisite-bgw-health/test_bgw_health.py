#!/usr/bin/env python3
"""Unit tests for multisite-bgw-health."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_bgw_health  # noqa: E402


def _healthy_fabric() -> dict:
    return {
        "fabric_name": "UNIT-EUROFORGE-BGW",
        "bgws": [
            {
                "bgw_name": "ALPHA-BGW-01",
                "site_name": "DC-ALPHA",
                "site_id": 100,
                "multisite_loopback_ip": "10.100.255.100",
                "pip_ip": "10.100.255.1",
                "nve_multisite_interface_up": True,
                "fabric_evpn_peers_up": 2,
                "fabric_evpn_peers_expected": 2,
                "dci_tracking_links_up": 2,
                "dci_tracking_links_total": 2,
                "fabric_tracking_links_up": 2,
                "fabric_tracking_links_total": 2,
                "delay_restore_timer_sec": 300,
                "bum_replication_mode": "ingress-replication",
                "extended_l2vnis": [20010, 20020],
                "extended_l3vnis": [50000],
                "dci_evpn_sessions": [
                    {
                        "peer_bgw": "BETA-BGW-01",
                        "peer_site_id": 200,
                        "state": "Established",
                        "prefixes_received": 120,
                        "prefixes_advertised": 140,
                    }
                ],
            },
            {
                "bgw_name": "ALPHA-BGW-02",
                "site_name": "DC-ALPHA",
                "site_id": 100,
                "multisite_loopback_ip": "10.100.255.100",
                "pip_ip": "10.100.255.2",
                "nve_multisite_interface_up": True,
                "fabric_evpn_peers_up": 2,
                "fabric_evpn_peers_expected": 2,
                "dci_tracking_links_up": 2,
                "dci_tracking_links_total": 2,
                "fabric_tracking_links_up": 2,
                "fabric_tracking_links_total": 2,
                "delay_restore_timer_sec": 300,
                "bum_replication_mode": "ingress-replication",
                "extended_l2vnis": [20010, 20020],
                "extended_l3vnis": [50000],
                "dci_evpn_sessions": [
                    {
                        "peer_bgw": "BETA-BGW-01",
                        "peer_site_id": 200,
                        "state": "Established",
                        "prefixes_received": 120,
                        "prefixes_advertised": 140,
                    }
                ],
            },
            {
                "bgw_name": "BETA-BGW-01",
                "site_name": "DC-BETA",
                "site_id": 200,
                "multisite_loopback_ip": "10.200.255.200",
                "pip_ip": "10.200.255.1",
                "nve_multisite_interface_up": True,
                "fabric_evpn_peers_up": 2,
                "fabric_evpn_peers_expected": 2,
                "dci_tracking_links_up": 2,
                "dci_tracking_links_total": 2,
                "fabric_tracking_links_up": 2,
                "fabric_tracking_links_total": 2,
                "delay_restore_timer_sec": 180,
                "bum_replication_mode": "ingress-replication",
                "extended_l2vnis": [20010, 20020],
                "extended_l3vnis": [50000],
                "dci_evpn_sessions": [
                    {
                        "peer_bgw": "ALPHA-BGW-01",
                        "peer_site_id": 100,
                        "state": "Established",
                        "prefixes_received": 140,
                        "prefixes_advertised": 120,
                    }
                ],
            },
        ],
    }


class TestMultisiteBgwHealth(unittest.TestCase):
    def test_healthy_euroforge_bgws_pass(self) -> None:
        report = check_bgw_health.check_bgw_health(_healthy_fabric())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["findings"], [])
        self.assertEqual(report["recommended_commands"], [])

    def test_anycast_vip_and_vni_asymmetry_fail(self) -> None:
        data = _healthy_fabric()
        data["bgws"][1]["multisite_loopback_ip"] = "10.100.255.101"
        data["bgws"][1]["extended_l2vnis"] = [20010]
        report = check_bgw_health.check_bgw_health(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ANYCAST_VIP_MISMATCH", codes)
        self.assertIn("SITE_VNI_EXTENSION_ASYMMETRY", codes)

    def test_partial_tracking_and_low_delay_restore_warn_only(self) -> None:
        data = _healthy_fabric()
        data["bgws"][0]["dci_tracking_links_up"] = 1
        data["bgws"][0]["delay_restore_timer_sec"] = 30
        data["bgws"][0]["dci_evpn_sessions"][0]["prefixes_received"] = 0
        report = check_bgw_health.check_bgw_health(data)
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DCI_TRACKING_PARTIAL_DEGRADATION", codes)
        self.assertIn("DELAY_RESTORE_TIMER_AGGRESSIVE", codes)
        self.assertIn("DCI_EVPN_ZERO_PREFIXES_RECEIVED", codes)

    def test_boundary_delay_restore_60s_passes(self) -> None:
        data = _healthy_fabric()
        data["bgws"][0]["delay_restore_timer_sec"] = 60
        report = check_bgw_health.check_bgw_health(data)
        self.assertEqual(report["status"], "PASS")

    def test_nve_down_and_bum_mismatch_fail(self) -> None:
        data = _healthy_fabric()
        data["bgws"][0]["nve_multisite_interface_up"] = False
        data["bgws"][2]["bum_replication_mode"] = "multicast"
        report = check_bgw_health.check_bgw_health(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("NVE_MULTISITE_INTERFACE_DOWN", codes)
        self.assertIn("BUM_REPLICATION_MODE_MISMATCH", codes)

    def test_missing_or_unknown_evidence_triggers_insufficient_evidence(self) -> None:
        for mutator in (
            lambda d: d["bgws"][0].pop("dci_tracking_links_up"),
            lambda d: d["bgws"][0].update({"nve_multisite_interface_up": "unknown"}),
            lambda d: d["bgws"][0]["dci_evpn_sessions"][0].update({"state": "unknown"}),
            lambda d: d["bgws"][0].update({"bum_replication_mode": None}),
        ):
            data = _healthy_fabric()
            mutator(data)
            report = check_bgw_health.check_bgw_health(data)
            self.assertEqual(report["status"], "INSUFFICIENT_EVIDENCE")

    def test_contradictory_inputs_raise_value_error(self) -> None:
        bad_cases = [
            lambda d: d["bgws"][0].update({"dci_tracking_links_up": 5}),
            lambda d: d["bgws"][0].update({"fabric_evpn_peers_up": 3}),
            lambda d: d["bgws"][1].update({"pip_ip": "10.100.255.1"}),  # duplicate PIP
            lambda d: d["bgws"][0].update({"pip_ip": "10.100.255.100"}),  # PIP == Anycast VIP
            lambda d: d["bgws"][0]["dci_evpn_sessions"][0].update({"peer_site_id": 100}),  # same site_id
            lambda d: d["bgws"].append(dict(d["bgws"][0])),  # duplicate bgw_name
        ]
        for mutator in bad_cases:
            data = _healthy_fabric()
            mutator(data)
            with self.assertRaises(ValueError):
                check_bgw_health.check_bgw_health(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_bgw_health.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        codes = {f["code"] for f in payload["findings"]}
        self.assertIn("DCI_EVPN_SESSION_NOT_ESTABLISHED", codes)
        self.assertIn("DCI_TRACKING_PARTIAL_DEGRADATION", codes)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"bgws": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "check_bgw_health.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
