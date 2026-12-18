#!/usr/bin/env python3
"""Unit tests for Catalyst STP Root Bridge & Hardening Validator."""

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

import validate_stp as vstp  # noqa: E402


def make_clean_stp() -> dict:
    """Create a compliant Rapid-PVST+ campus topology with 802.1t long costs."""
    return {
        "metadata": {"site": "test-stp", "collected_utc": "2026-12-18T08:15:00Z"},
        "vlan_id": 110,
        "bridges": [
            {"name": "core-01", "mac": "0200.0001.1001", "priority": 4096, "extend_system_id": True, "role_intent": "primary", "stp_mode": "rapid-pvst", "pathcost_method": "long", "loopguard_default": True, "udld_default": "aggressive"},
            {"name": "core-02", "mac": "0200.0001.1002", "priority": 8192, "extend_system_id": True, "role_intent": "secondary", "stp_mode": "rapid-pvst", "pathcost_method": "long", "loopguard_default": True, "udld_default": "aggressive"},
            {"name": "acc-01", "mac": "0200.0000.0010", "priority": 32768, "extend_system_id": True, "role_intent": "access", "stp_mode": "rapid-pvst", "pathcost_method": "long", "portfast_default": True, "bpduguard_default": True, "loopguard_default": True, "udld_default": "aggressive"},
        ],
        "links": [
            {"src_bridge": "core-01", "src_port": "Po1", "dst_bridge": "core-02", "dst_port": "Po1", "uplink_type": "core_peer", "bandwidth_mbps": 100000, "media": "fiber", "portfast": False, "rootguard": False, "loopguard": True, "udld": "aggressive"},
            {"src_bridge": "core-01", "src_port": "Po11", "dst_bridge": "acc-01", "dst_port": "Po1", "uplink_type": "downlink", "bandwidth_mbps": 25000, "media": "fiber", "portfast": False, "rootguard": True, "loopguard": False, "udld": "aggressive"},
            {"src_bridge": "core-02", "src_port": "Po12", "dst_bridge": "acc-01", "dst_port": "Po2", "uplink_type": "downlink", "bandwidth_mbps": 25000, "media": "fiber", "portfast": False, "rootguard": True, "loopguard": False, "udld": "aggressive"},
            {"src_bridge": "acc-01", "src_port": "Gi1/0/10", "uplink_type": "access_edge", "bandwidth_mbps": 1000, "media": "copper"},
        ],
    }


class TestStpRootValidator(unittest.TestCase):
    """Verify deterministic STP Root election, edge/downlink/uplink guards, and cost math."""

    def test_clean_topology_exits_zero_and_calculates_root_costs(self) -> None:
        report = vstp.validate_stp_topology(make_clean_stp())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.elected_root, "core-01")
        self.assertEqual(report.elected_secondary_root, "core-02")
        self.assertEqual(report.findings, [])
        costs = {b.name: b.root_path_cost for b in report.bridge_states}
        rps = {b.name: b.root_port for b in report.bridge_states}
        self.assertEqual(costs["core-01"], 0)
        self.assertEqual(costs["core-02"], 200)  # 100G long cost = 200
        self.assertEqual(costs["acc-01"], 800)   # 25G long cost = 800
        self.assertIsNone(rps["core-01"])
        self.assertEqual(rps["core-02"], "Po1")
        self.assertEqual(rps["acc-01"], "Po1")

    def test_access_switch_root_hijack_and_missing_guards_exit_two(self) -> None:
        doc = make_clean_stp()
        doc["bridges"][0]["priority"] = 32768
        doc["bridges"][1]["priority"] = 32768
        # acc-01 has lowest MAC 0200.0000.0010 so it wins Root when priorities tie!
        doc["links"][1]["rootguard"] = False
        doc["links"][3]["bpduguard"] = False
        report = vstp.validate_stp_topology(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertEqual(report.elected_root, "acc-01")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "STP_ROOT_ON_ACCESS_SWITCH",
            "DOWNLINK_MISSING_ROOT_GUARD",
            "EDGE_MISSING_BPDU_GUARD",
        }.issubset(cats))

    def test_short_vs_long_pathcost_mismatch_and_asymmetric_cost(self) -> None:
        doc = make_clean_stp()
        doc["bridges"][2]["pathcost_method"] = "short"
        doc["links"][1]["src_cost"] = 800
        doc["links"][1]["dst_cost"] = 2
        report = vstp.validate_stp_topology(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("PATHCOST_METHOD_MISMATCH", cats)
        self.assertIn("ASYMMETRIC_LINK_COST_MISMATCH", cats)

    def test_warning_only_exits_one_for_udld_gap_portfast_and_short_collision(self) -> None:
        doc = make_clean_stp()
        for b in doc["bridges"]:
            b["pathcost_method"] = "short"
        doc["links"][0]["udld"] = "normal"  # fiber core_peer with LoopGuard but only UDLD normal
        doc["links"][3]["portfast"] = False  # edge port missing PortFast (while explicit BPDU Guard kept True)
        doc["links"][3]["bpduguard"] = True
        report = vstp.validate_stp_topology(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "SHORT_PATHCOST_HIGH_SPEED_COLLISION",
            "UDLD_AGGRESSIVE_GAP",
            "EDGE_MISSING_PORTFAST",
        }.issubset(cats))

    def test_rootguard_loopguard_conflict_and_portfast_on_trunk(self) -> None:
        doc = make_clean_stp()
        doc["links"][1]["loopguard"] = True  # downlink already has rootguard=True
        doc["links"][0]["portfast"] = True   # trunk has portfast=True
        report = vstp.validate_stp_topology(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("ROOTGUARD_LOOPGUARD_CONFLICT", cats)
        self.assertIn("PORTFAST_ON_INTERSWITCH_TRUNK", cats)

    def test_bundled_fixture_detects_rogue_access_root_and_cost_asymmetry(self) -> None:
        doc = vstp.load_input(LAB_DIR / "sample_input.json")
        report = vstp.validate_stp_topology(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertEqual(report.elected_root, "idf-acc-01")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "STP_ROOT_ON_ACCESS_SWITCH",
            "PATHCOST_METHOD_MISMATCH",
            "ASYMMETRIC_LINK_COST_MISMATCH",
            "DOWNLINK_MISSING_ROOT_GUARD",
            "EDGE_MISSING_BPDU_GUARD",
        }.issubset(cats))

    def test_invalid_priority_mac_and_cli_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad_prio.json"
            doc = make_clean_stp()
            doc["bridges"][0]["priority"] = 5000  # invalid: not multiple of 4096
            bad.write_text(json.dumps(doc), encoding="utf-8")
            with self.assertRaises(vstp.StpInputError):
                vstp.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_stp.py"), str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_out = Path(tmp) / "stp.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_stp.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("STP_ROOT_ON_ACCESS_SWITCH", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_stp()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_stp.py"), str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
