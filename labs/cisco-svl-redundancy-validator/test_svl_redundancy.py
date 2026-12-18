#!/usr/bin/env python3
"""Unit tests for Catalyst 9500/9600 StackWise Virtual Redundancy Validator."""

from __future__ import annotations

import copy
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

import validate_svl as vs  # noqa: E402


def make_clean_svl() -> dict:
    """Create a compliant Catalyst 9500/9600 SVL pair fixture."""
    return {
        "metadata": {"site": "test-core", "collected_utc": "2026-12-18T08:05:00Z"},
        "svl_pairs": [
            {
                "pair_name": "core-svl-clean",
                "recovery_reload_disabled": False,
                "recovery_runbook_acknowledged": True,
                "user_vlans": [10, 20, 100],
                "switches": [
                    {
                        "switch_id": 1,
                        "role": "Active",
                        "model": "C9606R-SUP1",
                        "priority": 15,
                        "svl_domain": 10,
                        "ios_xe_version": "17.15.2",
                        "boot_mode": "INSTALL",
                        "license_level": "network-advantage",
                        "sdm_template": "core",
                        "system_mtu": 9198,
                        "in_dual_active_recovery": False,
                    },
                    {
                        "switch_id": 2,
                        "role": "Standby",
                        "model": "C9606R-SUP1",
                        "priority": 14,
                        "svl_domain": 10,
                        "ios_xe_version": "17.15.2",
                        "boot_mode": "INSTALL",
                        "license_level": "network-advantage",
                        "sdm_template": "core",
                        "system_mtu": 9198,
                        "in_dual_active_recovery": False,
                    },
                ],
                "svl_links": [
                    {"sw1_port": "Hu1/1/0/1", "sw2_port": "Hu2/1/0/1", "sw1_slot": "slot1", "sw1_asic": "asic0", "sw2_slot": "slot1", "sw2_asic": "asic0", "fiber_path": "north", "speed_gbps": 100, "optic": "QSFP-100G-SR4-S", "is_breakout": False, "direct_link": True, "status": "up"},
                    {"sw1_port": "Hu1/2/0/1", "sw2_port": "Hu2/2/0/1", "sw1_slot": "slot2", "sw1_asic": "asic1", "sw2_slot": "slot2", "sw2_asic": "asic1", "fiber_path": "south", "speed_gbps": 100, "optic": "QSFP-100G-SR4-S", "is_breakout": False, "direct_link": True, "status": "up"},
                ],
                "dad": {
                    "bfd_dad_enabled": False,
                    "fast_hello_links": [
                        {"sw1_port": "Twe1/1/0/47", "sw2_port": "Twe2/1/0/47", "direct_l2": True, "carries_user_data": False, "status": "up"},
                        {"sw1_port": "Twe1/2/0/47", "sw2_port": "Twe2/2/0/47", "direct_l2": True, "carries_user_data": False, "status": "up"},
                    ],
                    "epagp": {"enabled": True, "peer_pagp_capable": True, "channel_mode": "desirable", "pagp_trust_configured": True, "status": "up"},
                },
                "traffic_profile": {"single_chassis_uplink_gbps": 200, "orphan_port_gbps": 40},
            }
        ],
    }


class TestSvlRedundancyValidator(unittest.TestCase):
    """Verify Catalyst 9500/9600 SVL validation rules, media guards, DAD, and CLI outputs."""

    def test_clean_svl_pair_exits_zero(self) -> None:
        report = vs.validate_svl(make_clean_svl())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

        # Confirm valid 10G TenGigabitEthernet SVL ports are not misclassified as 1G
        doc_10g = make_clean_svl()
        for idx, lnk in enumerate(doc_10g["svl_pairs"][0]["svl_links"], start=1):
            lnk["sw1_port"] = f"TenGigabitEthernet1/{idx}/1"
            lnk["sw2_port"] = f"TenGigabitEthernet2/{idx}/1"
            lnk["speed_gbps"] = 10
            lnk["optic"] = "SFP-10G-SR"
        doc_10g["svl_pairs"][0]["traffic_profile"] = {"single_chassis_uplink_gbps": 40, "orphan_port_gbps": 10}
        report_10g = vs.validate_svl(doc_10g)
        self.assertEqual(report_10g.exit_code, 0)
        self.assertEqual(report_10g.findings, [])

    def test_rejects_unsupported_1g_sfp10gtx_and_breakout_svl_links(self) -> None:
        doc = make_clean_svl()
        pair = doc["svl_pairs"][0]
        pair["svl_links"] = [
            {"sw1_port": "GigabitEthernet1/0/1", "sw2_port": "GigabitEthernet2/0/1", "sw1_slot": "slot1", "sw1_asic": "asic0", "sw2_slot": "slot1", "sw2_asic": "asic0", "fiber_path": "a", "speed_gbps": 1, "optic": "GLC-SX-MMD", "is_breakout": False, "direct_link": True, "status": "up"},
            {"sw1_port": "Te1/0/2", "sw2_port": "Te2/0/2", "sw1_slot": "slot1", "sw1_asic": "asic1", "sw2_slot": "slot1", "sw2_asic": "asic1", "fiber_path": "b", "speed_gbps": 10, "optic": "SFP-10G-T-X", "is_breakout": False, "direct_link": True, "status": "up"},
            {"sw1_port": "Hu1/0/25:1", "sw2_port": "Hu2/0/25:1", "sw1_slot": "slot2", "sw1_asic": "asic1", "sw2_slot": "slot2", "sw2_asic": "asic1", "fiber_path": "c", "speed_gbps": 25, "optic": "QSFP-100G-SR4-S", "is_breakout": True, "direct_link": True, "status": "up"},
        ]
        report = vs.validate_svl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "UNSUPPORTED_1G_SVL_LINK",
            "UNSUPPORTED_SFP_10G_T_X",
            "UNSUPPORTED_BREAKOUT_SVL",
            "SVL_SPEED_MISMATCH",
        }.issubset(cats))

    def test_rejects_bfd_dad_indirect_fast_hello_and_missing_dad(self) -> None:
        doc = make_clean_svl()
        doc["svl_pairs"][0]["dad"] = {
            "bfd_dad_enabled": True,
            "fast_hello_links": [
                {"sw1_port": "Twe1/0/10", "sw2_port": "Twe2/0/10", "direct_l2": False, "carries_user_data": True, "status": "up"}
            ],
            "epagp": {"enabled": False},
        }
        report = vs.validate_svl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "UNSUPPORTED_BFD_DAD_CAT9K",
            "INDIRECT_FAST_HELLO_UNSUPPORTED",
            "FAST_HELLO_USER_TRAFFIC_PROHIBITED",
        }.issubset(cats))

        doc2 = make_clean_svl()
        doc2["svl_pairs"][0]["dad"] = {"bfd_dad_enabled": False, "fast_hello_links": [], "epagp": {"enabled": False}}
        self.assertIn("DAD_MISSING_SPLIT_BRAIN_RISK", {f.category for f in vs.validate_svl(doc2).findings})

    def test_warning_exit_one_on_diversity_priority_and_recovery_reload(self) -> None:
        doc = make_clean_svl()
        pair = doc["svl_pairs"][0]
        pair["recovery_reload_disabled"] = True
        pair["recovery_runbook_acknowledged"] = False
        pair["switches"][0]["priority"] = 1
        pair["switches"][1]["priority"] = 1
        for lnk in pair["svl_links"]:
            lnk["sw1_slot"] = "slot1"
            lnk["sw1_asic"] = "asic0"
            lnk["sw2_slot"] = "slot1"
            lnk["sw2_asic"] = "asic0"
            lnk["fiber_path"] = "same-duct"

        report = vs.validate_svl(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "RECOVERY_RELOAD_DISABLED_UNACKNOWLEDGED",
            "SVL_PRIORITY_SUBOPTIMAL",
            "SVL_LACK_OF_SLOT_ASIC_DIVERSITY",
            "SVL_SHARED_CONDUIT_RISK",
        }.issubset(cats))

    def test_orphan_east_west_ratio_and_parity_checks(self) -> None:
        doc = make_clean_svl()
        pair = doc["svl_pairs"][0]
        pair["traffic_profile"]["orphan_port_gbps"] = 250  # exceeds 200G SVL
        pair["switches"][1]["sdm_template"] = "nat"
        pair["switches"][1]["ios_xe_version"] = "17.12.4"
        pair["user_vlans"].append(4094)

        report = vs.validate_svl(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "ORPHAN_EAST_WEST_EXCEEDS_SVL",
            "SVL_SDM_TEMPLATE_MISMATCH",
            "SVL_VERSION_MISMATCH",
            "SVL_IPC_VLAN_4094_COLLISION",
        }.issubset(cats))

    def test_bundled_fixture_evaluates_healthy_warn_critical_pairs(self) -> None:
        doc = vs.load_input(LAB_DIR / "sample_input.json")
        report = vs.validate_svl(doc)
        self.assertEqual(report.pairs_evaluated, 3)
        self.assertEqual(report.exit_code, 2)
        by_pair = {s.pair_name: s for s in report.pair_summaries}
        self.assertEqual(by_pair["core-svl-01"].status, "HEALTHY")
        self.assertEqual(by_pair["dist-svl-02"].status, "WARN")
        self.assertEqual(by_pair["core-svl-03"].status, "CRITICAL")

    def test_invalid_json_raises_error_and_cli_outputs_formats(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{not valid", encoding="utf-8")
            with self.assertRaises(vs.SvlInputError):
                vs.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_svl.py"), str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_path = Path(tmp) / "svl.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_svl.py"), "--format", "md", "--out", str(md_path)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("UNSUPPORTED_BFD_DAD_CAT9K", md_path.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_svl()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_svl.py"), str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
