#!/usr/bin/env python3
"""Unit tests for Catalyst 9200/9300 StackWise & StackPower Health Analyzer."""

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

import analyze_stack as ash  # noqa: E402


def make_healthy_stack() -> dict:
    """Create a minimal healthy 3-member Catalyst 9300 stack."""
    return {
        "metadata": {"site": "test-idf", "collected_utc": "2026-12-18T08:00:00Z"},
        "stacks": [
            {
                "stack_name": "idf-c9300-clean",
                "platform_family": "C9300",
                "expected_ios_xe_version": "17.15.2",
                "expected_license": "network-advantage",
                "expected_boot_mode": "INSTALL",
                "members": [
                    {"switch_id": 1, "role": "Active", "model": "C9300-48P", "priority": 15, "state": "Ready", "ios_xe_version": "17.15.2", "license_level": "network-advantage", "boot_mode": "INSTALL"},
                    {"switch_id": 2, "role": "Standby", "model": "C9300-48P", "priority": 14, "state": "Ready", "ios_xe_version": "17.15.2", "license_level": "network-advantage", "boot_mode": "INSTALL"},
                    {"switch_id": 3, "role": "Member", "model": "C9300-48P", "priority": 1, "state": "Ready", "ios_xe_version": "17.15.2", "license_level": "network-advantage", "boot_mode": "INSTALL"},
                ],
                "stack_ports": [
                    {"switch_id": 1, "port_id": 1, "port_status": "OK", "neighbor_port": "3/2", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                    {"switch_id": 1, "port_id": 2, "port_status": "OK", "neighbor_port": "2/1", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                    {"switch_id": 2, "port_id": 1, "port_status": "OK", "neighbor_port": "1/2", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                    {"switch_id": 2, "port_id": 2, "port_status": "OK", "neighbor_port": "3/1", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                    {"switch_id": 3, "port_id": 1, "port_status": "OK", "neighbor_port": "2/2", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                    {"switch_id": 3, "port_id": 2, "port_status": "OK", "neighbor_port": "1/1", "link_ok": True, "link_active": True, "sync_ok": True, "link_ok_changes": 1, "in_loopback": False},
                ],
                "stack_power": [
                    {"pool_name": "PS-1", "mode": "SP-PS", "topology": "Ring", "total_watts": 2200, "reserved_watts": 300, "allocated_watts": 900, "available_watts": 1000, "num_switches": 3, "num_psus": 3},
                ],
            }
        ],
    }


class TestCiscoStackHealthAnalyzer(unittest.TestCase):
    """Verify Catalyst 9200/9300 StackWise & StackPower diagnostics and CLI outputs."""

    def test_healthy_stack_exits_zero(self) -> None:
        report = ash.analyze_stacks(make_healthy_stack())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertEqual(report.stack_summaries[0].ring_state, "FULL_RING")

    def test_half_ring_and_default_priority_exit_one(self) -> None:
        doc = make_healthy_stack()
        doc["stacks"][0]["members"][0]["priority"] = 1
        doc["stacks"][0]["stack_ports"][3]["port_status"] = "DOWN"
        doc["stacks"][0]["stack_ports"][3]["neighbor_port"] = None
        doc["stacks"][0]["stack_ports"][3]["link_ok"] = False
        doc["stacks"][0]["stack_ports"][4]["port_status"] = "DOWN"
        doc["stacks"][0]["stack_ports"][4]["neighbor_port"] = None
        doc["stacks"][0]["stack_ports"][4]["link_ok"] = False

        report = ash.analyze_stacks(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertIn("DEFAULT_PRIORITY_RISK", cats)
        self.assertIn("STACK_HALF_RING_DEGRADED", cats)
        self.assertEqual(report.stack_summaries[0].ring_state, "HALF_RING")

    def test_stack_split_partition_and_mismatches_exit_two(self) -> None:
        doc = make_healthy_stack()
        # Break two cables so Sw3 is isolated -> split partition
        for idx in (0, 3, 4, 5):
            doc["stacks"][0]["stack_ports"][idx]["port_status"] = "DOWN"
            doc["stacks"][0]["stack_ports"][idx]["neighbor_port"] = None
            doc["stacks"][0]["stack_ports"][idx]["link_ok"] = False
        doc["stacks"][0]["members"][1]["state"] = "V-Mismatch"
        doc["stacks"][0]["members"][2]["state"] = "L-Mismatch"

        report = ash.analyze_stacks(doc)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({"STACK_SPLIT_PARTITION", "VERSION_MISMATCH", "LICENSE_MISMATCH"}.issubset(cats))
        self.assertEqual(report.stack_summaries[0].ring_state, "SPLIT")

    def test_stackpower_budget_exhausted_and_chain_topology(self) -> None:
        doc = make_healthy_stack()
        doc["stacks"][0]["stack_power"] = [
            {"pool_name": "PS-LOW", "mode": "SP-PS", "topology": "Chain", "total_watts": 1100, "reserved_watts": 300, "allocated_watts": 900, "available_watts": 0, "num_switches": 3, "num_psus": 2}
        ]
        report = ash.analyze_stacks(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "STACKPOWER_TOPOLOGY_DEGRADED",
            "STACKPOWER_INSUFFICIENT_PSUS",
            "STACKPOWER_BUDGET_EXHAUSTED",
        }.issubset(cats))

    def test_raw_iosxe_cli_fixture_parsing(self) -> None:
        doc = ash.load_input(LAB_DIR / "sample_cli.txt")
        report = ash.analyze_stacks(doc)
        self.assertEqual(report.stacks_evaluated, 1)
        summary = report.stack_summaries[0]
        self.assertEqual(summary.source_format, "raw_cli")
        self.assertEqual(summary.active_switch, 1)
        self.assertEqual(summary.standby_switch, 2)
        self.assertEqual(summary.ring_state, "HALF_RING")
        self.assertEqual(report.exit_code, 1)

    def test_bundled_json_fixture_detects_all_fault_classes(self) -> None:
        doc = ash.load_input(LAB_DIR / "sample_input.json")
        report = ash.analyze_stacks(doc)
        self.assertEqual(report.stacks_evaluated, 4)
        self.assertEqual(report.exit_code, 2)
        by_name = {s.stack_name: s for s in report.stack_summaries}
        self.assertEqual(by_name["idf-c9300-01"].status, "HEALTHY")
        self.assertEqual(by_name["idf-c9300-02"].status, "WARN")
        self.assertEqual(by_name["idf-c9300-03"].status, "CRITICAL")
        self.assertEqual(by_name["idf-c9200-04"].status, "WARN")

    def test_invalid_and_corrupt_inputs_raise_error_and_cli_exits_two(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad_json = Path(tmp) / "bad.json"
            bad_json.write_text("{corrupt", encoding="utf-8")
            with self.assertRaises(ash.StackInputError):
                ash.load_input(bad_json)

            bad_cli = Path(tmp) / "bad.txt"
            bad_cli.write_text("random unstructured router log\nno switch table here", encoding="utf-8")
            with self.assertRaises(ash.StackInputError):
                ash.load_input(bad_cli)

            proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_stack.py"), str(bad_json)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc.returncode, 2)

    def test_cli_subprocess_formats_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "analyze_stack.py"
        # Bundled sample_input.json -> exit 2 + valid JSON
        res_json = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_json.returncode, 2)
        payload = json.loads(res_json.stdout)
        self.assertEqual(payload["status"], "CRITICAL")

        # Bundled sample_cli.txt -> exit 1 + Markdown export via --out
        with tempfile.TemporaryDirectory() as tmp:
            md_out = Path(tmp) / "stack_report.md"
            res_md = subprocess.run(
                [sys.executable, "-B", str(script), "--input", str(LAB_DIR / "sample_cli.txt"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_md.returncode, 1)
            self.assertIn("STACK_HALF_RING_DEGRADED", md_out.read_text(encoding="utf-8"))

            # Clean JSON -> exit 0
            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_healthy_stack()), encoding="utf-8")
            res_ok = subprocess.run(
                [sys.executable, "-B", str(script), str(clean_path), "--format", "cli"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertIn("Status: HEALTHY (exit 0)", res_ok.stdout)


if __name__ == "__main__":
    unittest.main()
