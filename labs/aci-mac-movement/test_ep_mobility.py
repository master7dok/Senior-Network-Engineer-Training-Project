#!/usr/bin/env python3
"""Unit tests for aci-mac-movement."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import detect_ep_mobility  # noqa: E402


def _clean_vmotion_fixture() -> dict:
    return {
        "fabric_name": "DC-ALPHA-ACI",
        "policy": {
            "epLoopProtectPol": {
                "enabled": True,
                "loop_detect_mult": 4,
                "loop_detect_intvl_sec": 60,
                "action": "bd-learn-disable",
            },
            "rogueEpContPol": {
                "enabled": True,
                "rogue_ep_detect_mult": 5,
                "rogue_ep_detect_intvl_sec": 60,
                "hold_interval_sec": 1800,
            },
            "require_monotonic_timestamps": True,
        },
        "events": [
            {
                "event_id": "E1",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "00:50:56:aa:10:01",
                "ip": "10.102.1.25",
                "node_id": 111,
                "interface": "vpc-esx-111-112",
                "encap": "vlan-1102",
                "timestamp": "2026-06-01T10:00:00Z",
                "move_type": "learn",
                "vmm_domain": "VMM-DOM-VMWARE",
                "ep_flags": ["local", "vmm"],
            },
            {
                "event_id": "E2",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "0050.56aa.1001",
                "ip": "10.102.1.25",
                "node_id": 113,
                "interface": "vpc-esx-113-114",
                "encap": "vlan-1102",
                "timestamp": "2026-06-01T10:00:10Z",
                "move_type": "vmotion",
                "vmm_domain": "VMM-DOM-VMWARE",
                "ep_flags": ["local", "vmm"],
            },
        ],
    }


class TestAciEpMobility(unittest.TestCase):
    def test_clean_vmotion_passes(self) -> None:
        report = detect_ep_mobility.detect_ep_mobility(_clean_vmotion_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["events"][0]["classification"], "INITIAL_LEARN")
        self.assertEqual(report["events"][1]["classification"], "CLEAN_VMOTION")
        self.assertEqual(report["events"][1]["mac"], "00:50:56:aa:10:01")

    def test_duplicate_ip_across_different_macs_fails(self) -> None:
        data = _clean_vmotion_fixture()
        data["events"][1]["mac"] = "00:50:56:aa:10:99"
        data["events"][1]["move_type"] = "learn"
        report = detect_ep_mobility.detect_ep_mobility(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["events"][1]["classification"], "DUPLICATE_IP_FLAP")
        self.assertEqual(len(report["summary"]["duplicate_ip_conflicts"]), 1)

    def test_ep_loop_protect_boundary_triggers_on_exact_multiplier(self) -> None:
        data = _clean_vmotion_fixture()
        data["policy"]["epLoopProtectPol"]["loop_detect_mult"] = 3
        data["policy"]["rogueEpContPol"]["rogue_ep_detect_mult"] = 6
        base_ts = ["10:00:00Z", "10:00:05Z", "10:00:10Z", "10:00:15Z"]
        data["events"] = []
        for idx, ts in enumerate(base_ts):
            data["events"].append(
                {
                    "event_id": f"L{idx}",
                    "tenant": "TEN-PRODUCTION",
                    "vrf": "VRF-PROD",
                    "bd": "BD-ERP-104",
                    "epg": "EPG-ERP-MFG",
                    "mac": "00:11:22:33:44:55",
                    "ip": "10.104.1.10",
                    "node_id": 111 if idx % 2 == 0 else 112,
                    "interface": "Eth1/10",
                    "encap": "vlan-104",
                    "timestamp": f"2026-06-01T{ts}",
                    "move_type": "bounce",
                    "vmm_domain": None,
                    "ep_flags": ["local"],
                }
            )
        report = detect_ep_mobility.detect_ep_mobility(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["events"][2]["classification"], "UNEXPECTED_PHYSICAL_MOVE")
        self.assertEqual(report["events"][3]["classification"], "EP_LOOP_DETECTED")
        self.assertEqual(report["events"][3]["action_triggered"], "bd-learn-disable")

    def test_rogue_ep_detection_triggers_quarantine(self) -> None:
        data = _clean_vmotion_fixture()
        data["policy"]["epLoopProtectPol"]["loop_detect_mult"] = 10
        data["policy"]["rogueEpContPol"]["rogue_ep_detect_mult"] = 3
        data["events"] = [
            {
                "event_id": f"R{i}",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "00:11:22:33:44:66",
                "ip": "10.102.1.55",
                "node_id": 111 if i % 2 == 0 else 112,
                "interface": "Eth1/7",
                "encap": "vlan-102",
                "timestamp": f"2026-06-01T10:00:{i * 5:02d}Z",
                "move_type": "bounce",
                "vmm_domain": None,
                "ep_flags": ["local"],
            }
            for i in range(4)
        ]
        report = detect_ep_mobility.detect_ep_mobility(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["events"][3]["classification"], "ROGUE_EP_DETECTED")
        self.assertEqual(report["events"][3]["action_triggered"], "quarantine-hold-1800s")

    def test_moves_outside_interval_window_do_not_trigger_loop(self) -> None:
        data = _clean_vmotion_fixture()
        data["policy"]["epLoopProtectPol"]["loop_detect_mult"] = 2
        data["policy"]["epLoopProtectPol"]["loop_detect_intvl_sec"] = 30
        data["events"] = [
            {
                "event_id": "W1",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "00:50:56:aa:10:01",
                "ip": "10.102.1.25",
                "node_id": 111,
                "interface": "vpc-esx-111-112",
                "encap": "vlan-1102",
                "timestamp": "2026-06-01T10:00:00Z",
                "move_type": "learn",
                "vmm_domain": "VMM-DOM-VMWARE",
                "ep_flags": ["local", "vmm"],
            },
            {
                "event_id": "W2",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "00:50:56:aa:10:01",
                "ip": "10.102.1.25",
                "node_id": 113,
                "interface": "vpc-esx-113-114",
                "encap": "vlan-1102",
                "timestamp": "2026-06-01T10:00:10Z",
                "move_type": "vmotion",
                "vmm_domain": "VMM-DOM-VMWARE",
                "ep_flags": ["local", "vmm"],
            },
            {
                "event_id": "W3",
                "tenant": "TEN-PRODUCTION",
                "vrf": "VRF-PROD",
                "bd": "BD-APP-102",
                "epg": "EPG-APP",
                "mac": "00:50:56:aa:10:01",
                "ip": "10.102.1.25",
                "node_id": 111,
                "interface": "vpc-esx-111-112",
                "encap": "vlan-1102",
                "timestamp": "2026-06-01T10:05:00Z",
                "move_type": "vmotion",
                "vmm_domain": "VMM-DOM-VMWARE",
                "ep_flags": ["local", "vmm"],
            },
        ]
        report = detect_ep_mobility.detect_ep_mobility(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["events"][2]["classification"], "CLEAN_VMOTION")

    def test_non_monotonic_or_missing_timestamp_produces_warn(self) -> None:
        data = _clean_vmotion_fixture()
        data["events"][1]["timestamp"] = "2026-06-01T09:59:50Z"
        report = detect_ep_mobility.detect_ep_mobility(data)
        self.assertEqual(report["status"], "WARN")
        self.assertEqual(report["events"][1]["classification"], "TIMESTAMP_ANOMALY")
        self.assertEqual(report["summary"]["timestamp_anomalies_count"], 1)

        missing_ts = _clean_vmotion_fixture()
        missing_ts["events"][1]["timestamp"] = None
        r2 = detect_ep_mobility.detect_ep_mobility(missing_ts)
        self.assertEqual(r2["status"], "WARN")
        self.assertEqual(r2["events"][1]["classification"], "TIMESTAMP_ANOMALY")

    def test_contradictory_static_move_or_vmotion_without_vmm(self) -> None:
        static_move = _clean_vmotion_fixture()
        static_move["events"][0]["move_type"] = "static"
        static_move["events"][0]["ep_flags"] = ["static"]
        r1 = detect_ep_mobility.detect_ep_mobility(static_move)
        self.assertEqual(r1["status"], "FAIL")
        self.assertEqual(r1["events"][1]["classification"], "CONTRADICTORY_EVENT")

        no_vmm = _clean_vmotion_fixture()
        no_vmm["events"][1]["vmm_domain"] = None
        r2 = detect_ep_mobility.detect_ep_mobility(no_vmm)
        self.assertEqual(r2["status"], "FAIL")
        self.assertEqual(r2["events"][1]["classification"], "CONTRADICTORY_EVENT")

    def test_missing_required_fields_raises_value_error(self) -> None:
        bad = _clean_vmotion_fixture()
        bad["events"][0]["mac"] = "not-a-mac"
        with self.assertRaises(ValueError):
            detect_ep_mobility.detect_ep_mobility(bad)

        empty = {"fabric_name": "DC-ALPHA-ACI", "events": []}
        with self.assertRaises(ValueError):
            detect_ep_mobility.detect_ep_mobility(empty)

    def test_cli_sample_input_reports_expected_failures(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "detect_ep_mobility.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        classes = payload["summary"]["classifications"]
        self.assertEqual(classes["CLEAN_VMOTION"], 1)
        self.assertEqual(classes["DUPLICATE_IP_FLAP"], 1)
        self.assertEqual(classes["EP_LOOP_DETECTED"], 1)
        self.assertEqual(classes["ROGUE_EP_DETECTED"], 1)
        self.assertEqual(payload["summary"]["timestamp_anomalies_count"], 1)


if __name__ == "__main__":
    unittest.main()
