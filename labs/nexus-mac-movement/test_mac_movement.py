#!/usr/bin/env python3
"""Unit tests for NX-OS MAC Movement & L2 Loop / NIC Teaming Detector."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import detect_mac_movement as dmm  # noqa: E402


class TestNexusMacMovement(unittest.TestCase):
    """Tests covering positive, negative, contradictory, missing, boundary, and CLI checks."""

    def test_positive_stable_and_clean_vmotion(self) -> None:
        doc = {
            "port_metadata": {
                "Ethernet1/10": {"role": "hypervisor", "lacp_enabled": False},
                "Ethernet1/11": {"role": "hypervisor", "lacp_enabled": False},
            },
            "mac_table": [
                {"vlan": 10, "mac": "0050.5681.0001", "port": "Ethernet1/11"},
                {"vlan": 10, "mac": "0050.5681.0002", "port": "Ethernet1/10"},
            ],
            "mac_move_events": [
                {
                    "timestamp_sec": 1.0,
                    "vlan": 10,
                    "mac": "00:50:56:81:00:01",
                    "from_port": "Ethernet1/10",
                    "to_port": "Ethernet1/11",
                }
            ],
        }
        report = dmm.detect_mac_movement(doc)
        self.assertEqual(report.status, "INFO")
        self.assertEqual(dmm.determine_exit_code(report, "critical"), 0)
        by_mac = {r.mac: r for r in report.mac_results}
        self.assertEqual(by_mac["00:50:56:81:00:01"].classification, "VM_VMOTION")
        self.assertEqual(by_mac["00:50:56:81:00:02"].classification, "STABLE")

    def test_negative_rogue_nic_teaming_without_lacp(self) -> None:
        doc = {
            "port_metadata": {
                "Ethernet1/1": {"role": "host", "lacp_enabled": False},
                "Ethernet1/2": {"role": "host", "lacp_enabled": False},
            },
            "mac_table": [{"vlan": 20, "mac": "3c:fd:fe:9e:10:02", "port": "Ethernet1/2"}],
            "mac_move_events": [
                {"timestamp_sec": 1.0, "vlan": 20, "mac": "3c:fd:fe:9e:10:02", "from_port": "Ethernet1/1", "to_port": "Ethernet1/2"},
                {"timestamp_sec": 1.2, "vlan": 20, "mac": "3c:fd:fe:9e:10:02", "from_port": "Ethernet1/2", "to_port": "Ethernet1/1"},
                {"timestamp_sec": 1.4, "vlan": 20, "mac": "3c:fd:fe:9e:10:02", "from_port": "Ethernet1/1", "to_port": "Ethernet1/2"},
                {"timestamp_sec": 1.6, "vlan": 20, "mac": "3c:fd:fe:9e:10:02", "from_port": "Ethernet1/2", "to_port": "Ethernet1/1"},
            ],
        }
        report = dmm.detect_mac_movement(doc)
        self.assertEqual(report.mac_results[0].classification, "ROGUE_NIC_TEAMING_NO_LACP")
        self.assertEqual(report.mac_results[0].severity, "CRITICAL")
        self.assertEqual(dmm.determine_exit_code(report, "critical"), 2)

    def test_negative_l2_switching_loop_multi_mac_oscillation(self) -> None:
        macs = ["aa:bb:cc:00:00:01", "aa:bb:cc:00:00:02", "aa:bb:cc:00:00:03"]
        events = []
        for m in macs:
            events.extend(
                [
                    {"timestamp_sec": 5.0, "vlan": 30, "mac": m, "from_port": "Ethernet1/21", "to_port": "Ethernet1/22"},
                    {"timestamp_sec": 5.1, "vlan": 30, "mac": m, "from_port": "Ethernet1/22", "to_port": "Ethernet1/21"},
                ]
            )
        doc = {
            "mac_table": [{"vlan": 30, "mac": m, "port": "Ethernet1/21"} for m in macs],
            "mac_move_events": events,
        }
        report = dmm.detect_mac_movement(doc)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.counts_by_classification.get("L2_SWITCHING_LOOP"), 3)
        self.assertEqual({f.category for f in report.findings}, {"L2_SWITCHING_LOOP"})

    def test_flapping_host_involving_port_channel_not_misclassified_as_rogue_nic(self) -> None:
        doc = {
            "port_metadata": {"port-channel10": {"role": "uplink", "lacp_enabled": True}},
            "mac_table": [{"vlan": 40, "mac": "00:1b:21:44:55:66", "port": "port-channel10"}],
            "mac_move_events": [
                {"timestamp_sec": 1.0, "vlan": 40, "mac": "00:1b:21:44:55:66", "from_port": "port-channel10", "to_port": "Ethernet1/10"},
                {"timestamp_sec": 2.0, "vlan": 40, "mac": "00:1b:21:44:55:66", "from_port": "Ethernet1/10", "to_port": "port-channel10"},
                {"timestamp_sec": 3.0, "vlan": 40, "mac": "00:1b:21:44:55:66", "from_port": "port-channel10", "to_port": "Ethernet1/10"},
                {"timestamp_sec": 4.0, "vlan": 40, "mac": "00:1b:21:44:55:66", "from_port": "Ethernet1/10", "to_port": "port-channel10"},
            ],
        }
        report = dmm.detect_mac_movement(doc)
        self.assertEqual(report.mac_results[0].classification, "FLAPPING_HOST")
        self.assertEqual(report.mac_results[0].severity, "WARN")

    def test_contradictory_snapshot_mismatch_and_duplicate_table_entry(self) -> None:
        doc = {
            "mac_table": [
                {"vlan": 10, "mac": "00:50:56:00:00:10", "port": "Ethernet1/10"},
                {"vlan": 10, "mac": "00:50:56:00:00:10", "port": "Ethernet1/12"},
            ],
            "mac_move_events": [
                {
                    "timestamp_sec": 1.0,
                    "vlan": 10,
                    "mac": "00:50:56:00:00:10",
                    "from_port": "Ethernet1/10",
                    "to_port": "Ethernet1/11",
                }
            ],
        }
        report = dmm.detect_mac_movement(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("MAC_TABLE_DUPLICATE_ENTRY", cats)
        self.assertIn("MAC_TABLE_SNAPSHOT_MISMATCH", cats)
        self.assertNotEqual(report.mac_results[0].classification, "VM_VMOTION")

    def test_missing_data_and_invalid_mac_or_self_move_rejected(self) -> None:
        with self.assertRaises(dmm.MacMovementInputError):
            dmm.detect_mac_movement({"mac_table": []})  # missing mac_move_events

        with self.assertRaises(dmm.MacMovementInputError):
            dmm.detect_mac_movement(
                {
                    "mac_table": [{"vlan": 10, "mac": "not-a-mac", "port": "Ethernet1/1"}],
                    "mac_move_events": [],
                }
            )

        with self.assertRaises(dmm.MacMovementInputError):
            dmm.detect_mac_movement(
                {
                    "mac_table": [],
                    "mac_move_events": [
                        {
                            "timestamp_sec": 1.0,
                            "vlan": 10,
                            "mac": "00:11:22:33:44:55",
                            "from_port": "Ethernet1/1",
                            "to_port": "Ethernet1/1",
                        }
                    ],
                }
            )

    def test_boundary_rapid_multi_vm_vmotion_is_not_loop(self) -> None:
        # 4 distinct VMs all migrating cleanly A -> B (0 reversals each) must be VM_VMOTION, not L2_SWITCHING_LOOP
        vm_macs = [f"00:50:56:01:00:0{i}" for i in range(1, 5)]
        doc = {
            "mac_table": [{"vlan": 100, "mac": m, "port": "Ethernet1/11"} for m in vm_macs],
            "mac_move_events": [
                {
                    "timestamp_sec": 10.0 + i * 0.05,
                    "vlan": 100,
                    "mac": m,
                    "from_port": "Ethernet1/10",
                    "to_port": "Ethernet1/11",
                }
                for i, m in enumerate(vm_macs)
            ],
        }
        report = dmm.detect_mac_movement(doc)
        self.assertEqual(report.counts_by_classification.get("VM_VMOTION"), 4)
        self.assertNotIn("L2_SWITCHING_LOOP", report.counts_by_classification)
        self.assertEqual(dmm.determine_exit_code(report, "critical"), 0)

    def test_cli_execution_against_sample_input_json(self) -> None:
        script = LAB_DIR / "detect_mac_movement.py"
        sample = LAB_DIR / "sample_input.json"
        proc = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2, proc.stderr)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "CRITICAL")
        self.assertEqual(payload["counts_by_classification"].get("VM_VMOTION"), 1)
        self.assertEqual(payload["counts_by_classification"].get("ROGUE_NIC_TEAMING_NO_LACP"), 1)
        self.assertEqual(payload["counts_by_classification"].get("L2_SWITCHING_LOOP"), 3)
        self.assertEqual(payload["counts_by_classification"].get("FLAPPING_HOST"), 1)
        self.assertEqual(payload["counts_by_classification"].get("STABLE"), 1)


if __name__ == "__main__":
    unittest.main()
