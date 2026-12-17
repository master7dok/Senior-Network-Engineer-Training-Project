#!/usr/bin/env python3
"""Unit tests for multi-vendor firmware lifecycle & HA-safe wave upgrade planner."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import firmware_planner as fp  # noqa: E402


def make_clean_ha_fleet() -> tuple[dict, dict]:
    """Create a 2-node eligible VSX HA pair and matching EoS matrix."""
    matrix = {
        "metadata": {"matrix_id": "test-mat", "reference_date": "2026-12-17"},
        "tracks": [
            {
                "vendor": "aruba_aoscx",
                "platform": "8325",
                "current_version": "10.10.1090",
                "target_version": "10.13.1040",
                "eos_date": "2026-10-01",
                "eol_date": "2028-10-01",
                "required_flash_mb": 1400,
                "psirts": [{"cve": "CVE-TEST-1", "severity": "CRITICAL", "cvss": 9.1}],
                "stop_gate_commands": ["show vsx status"],
                "rollback_commands": ["boot system secondary"],
            }
        ],
    }
    inventory = {
        "devices": [
            {
                "hostname": "vsx-01",
                "site": "dc1",
                "vendor": "aruba_aoscx",
                "platform": "8325",
                "current_version": "10.10.1090",
                "flash_free_mb": 3000,
                "redundancy_group": "vsx-pair-1",
                "ha_role": "primary",
                "peer_hostname": "vsx-02",
                "ha_state": {"config_sync": "in-sync", "peer_link_up": True, "split_brain": False},
            },
            {
                "hostname": "vsx-02",
                "site": "dc1",
                "vendor": "aruba_aoscx",
                "platform": "8325",
                "current_version": "10.10.1090",
                "flash_free_mb": 3000,
                "redundancy_group": "vsx-pair-1",
                "ha_role": "secondary",
                "peer_hostname": "vsx-01",
                "ha_state": {"config_sync": "in-sync", "peer_link_up": True, "split_brain": False},
            },
        ]
    }
    return inventory, matrix


class TestFirmwareLifecycle(unittest.TestCase):
    """Test peer separation, precondition blocking, EoS/PSIRT prioritization, and CLI codes."""

    def test_ha_peers_never_scheduled_in_same_wave_and_secondary_first(self) -> None:
        inv, mat = make_clean_ha_fleet()
        report = fp.build_upgrade_plan(inv, mat, max_per_wave=10)
        self.assertEqual(report.status, "READY")
        self.assertEqual(report.blocked_count, 0)
        self.assertEqual(len(report.waves), 2)
        self.assertEqual([d["hostname"] for d in report.waves[0].devices], ["vsx-02"])
        self.assertEqual([d["hostname"] for d in report.waves[1].devices], ["vsx-01"])
        self.assertTrue(any("show vsx status" in sg for sg in report.waves[0].exit_stop_gates))

    def test_flash_shortage_and_ha_out_of_sync_block_pair(self) -> None:
        inv, mat = make_clean_ha_fleet()
        inv["devices"][1]["flash_free_mb"] = 500
        report_flash = fp.build_upgrade_plan(inv, mat)
        self.assertEqual(report_flash.status, "READY_WITH_BLOCKED")
        self.assertEqual(report_flash.blocked_count, 2)  # Both peers held for asymmetric flash failure
        self.assertTrue(any("INSUFFICIENT_FLASH" in r for b in report_flash.blocked_devices for r in b.block_reasons))

        inv2, mat2 = make_clean_ha_fleet()
        inv2["devices"][0]["ha_state"]["config_sync"] = "out-of-sync"
        report_sync = fp.build_upgrade_plan(inv2, mat2)
        self.assertEqual(report_sync.blocked_count, 2)
        self.assertTrue(any("HA_NOT_IN_SYNC" in r for b in report_sync.blocked_devices for r in b.block_reasons))

    def test_bundled_multi_vendor_fleet_waves_and_blocked(self) -> None:
        inv = fp.load_fleet_inventory(LAB_DIR / "fleet_inventory.json")
        mat = fp.load_eos_matrix(LAB_DIR / "eos_matrix.json")
        report = fp.build_upgrade_plan(inv, mat, max_per_wave=4)

        self.assertEqual(report.status, "READY_WITH_BLOCKED")
        self.assertEqual(report.total_devices, 10)
        self.assertEqual(report.compliant_count, 1)  # de-ber-c9300-01
        self.assertEqual(report.blocked_count, 3)  # waw-c9300-acc-01 + fra-fg-fw-01/02
        self.assertEqual(report.scheduled_count, 6)  # SVL, VSX, PAN-OS pairs
        self.assertEqual(len(report.waves), 2)

        wave1_hosts = {d["hostname"] for d in report.waves[0].devices}
        wave2_hosts = {d["hostname"] for d in report.waves[1].devices}
        self.assertEqual(wave1_hosts, {"waw-c9500-svl-02", "waw-aruba-vsx-02", "fra-pan-fw-02"})
        self.assertEqual(wave2_hosts, {"waw-c9500-svl-01", "waw-aruba-vsx-01", "fra-pan-fw-01"})

    def test_max_per_wave_splits_into_additional_waves_preserving_peer_separation(self) -> None:
        inv = fp.load_fleet_inventory(LAB_DIR / "fleet_inventory.json")
        mat = fp.load_eos_matrix(LAB_DIR / "eos_matrix.json")
        report = fp.build_upgrade_plan(inv, mat, max_per_wave=1)
        self.assertEqual(report.scheduled_count, 6)
        self.assertEqual(len(report.waves), 6)
        for wave in report.waves:
            self.assertEqual(len(wave.devices), 1)

    def test_malformed_json_and_missing_track_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{bad", encoding="utf-8")
            with self.assertRaises(fp.FirmwarePlannerError):
                fp.load_fleet_inventory(bad)

        inv, mat = make_clean_ha_fleet()
        inv["devices"][0]["current_version"] = "99.99.99"
        with self.assertRaises(fp.FirmwarePlannerError):
            fp.build_upgrade_plan(inv, mat)

    def test_cli_exit_codes(self) -> None:
        script = LAB_DIR / "firmware_planner.py"
        # Bundled fixtures have blocked devices -> exit code 2
        res_blk = subprocess.run(
            [sys.executable, str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_blk.returncode, 2)
        parsed = json.loads(res_blk.stdout)
        self.assertEqual(parsed["blocked_count"], 3)

        # --allow-blocked returns 0
        res_allow = subprocess.run(
            [sys.executable, str(script), "--allow-blocked"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_allow.returncode, 0)

        # Invalid max-per-wave -> exit code 1
        res_bad = subprocess.run(
            [sys.executable, str(script), "--max-per-wave", "0"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_bad.returncode, 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
