#!/usr/bin/env python3
"""Unit tests for multi-vendor interface health analyzer."""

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

import analyze_interfaces as ai  # noqa: E402


def make_clean_snapshot() -> dict:
    """Build a minimal healthy multi-vendor interface snapshot."""
    return {
        "metadata": {"snapshot_id": "clean-test", "collected_utc": "2026-12-17T08:00:00Z"},
        "devices": [
            {
                "hostname": "waw-core-sw-01",
                "vendor": "cisco_iosxe",
                "site": "pl-waw-dc1",
                "interfaces": [
                    {
                        "name": "TwentyFiveGigE1/0/1",
                        "admin_state": "up",
                        "oper_state": "up",
                        "expected_speed_mbps": 25000,
                        "actual_speed_mbps": 25000,
                        "duplex": "full",
                        "prev_counters": {"crc_errors": 0, "input_errors": 0, "output_errors": 0, "out_discards": 10},
                        "curr_counters": {"crc_errors": 0, "input_errors": 0, "output_errors": 0, "out_discards": 12},
                        "dom": {"lanes": [{"lane": 0, "rx_dbm": -2.5, "tx_dbm": -1.5}]},
                    }
                ],
            },
            {
                "hostname": "ams-dist-sw-01",
                "vendor": "aruba_aoscx",
                "site": "nl-ams-dc1",
                "interfaces": [
                    {
                        "name": "1/1/49",
                        "admin_state": "up",
                        "oper_state": "up",
                        "expected_speed_mbps": 10000,
                        "actual_speed_mbps": 10000,
                        "duplex": "full",
                        "lacp": {
                            "bundle": "lag1",
                            "expected_members": 2,
                            "active_members": 2,
                            "min_links": 1,
                            "partner_sync": True,
                            "expected_rate": "fast",
                            "lacp_rate": "fast",
                            "member_states": {"1/1/49": "bundled", "1/1/50": "bundled"},
                        },
                    }
                ],
            },
        ],
    }


class TestInterfaceHealthAnalyzer(unittest.TestCase):
    """Test multi-vendor interface health parsing, severity classification, and CLI."""

    def test_clean_snapshot_returns_healthy_zero_findings(self) -> None:
        report = ai.analyze_snapshots(make_clean_snapshot())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.devices_evaluated, 2)
        self.assertEqual(report.interfaces_evaluated, 2)
        self.assertEqual(report.findings, [])

    def test_dom_lane_imbalance_and_crc_deltas_classified(self) -> None:
        snap = make_clean_snapshot()
        iface = snap["devices"][0]["interfaces"][0]
        iface["curr_counters"]["crc_errors"] = 18
        iface["curr_counters"]["input_errors"] = 20
        iface["dom"]["lanes"] = [
            {"lane": 0, "rx_dbm": -3.0, "tx_dbm": -1.5},
            {"lane": 1, "rx_dbm": -15.5, "tx_dbm": -1.6},
        ]
        report = ai.analyze_snapshots(snap)
        self.assertEqual(report.status, "CRITICAL")
        categories = {f.category for f in report.findings}
        self.assertIn("CRC_ERRORS", categories)
        self.assertIn("DOM_RX_POWER", categories)
        self.assertIn("DOM_LANE_IMBALANCE", categories)

    def test_lacp_mismatch_half_duplex_and_speed_downshift(self) -> None:
        snap = make_clean_snapshot()
        snap["devices"][0]["interfaces"][0]["duplex"] = "half"
        snap["devices"][0]["interfaces"][0]["actual_speed_mbps"] = 100
        snap["devices"][1]["interfaces"][0]["lacp"]["partner_sync"] = False
        snap["devices"][1]["interfaces"][0]["lacp"]["active_members"] = 1
        snap["devices"][1]["interfaces"][0]["lacp"]["lacp_rate"] = "slow"

        report = ai.analyze_snapshots(snap)
        self.assertEqual(report.status, "CRITICAL")
        categories = {f.category for f in report.findings}
        self.assertTrue({"DUPLEX_MISMATCH", "SPEED_DOWNSHIFT", "LACP_MISMATCH", "LACP_DEGRADED", "LACP_TIMER_MISMATCH"}.issubset(categories))

    def test_raw_cli_counter_parser_extracts_metrics(self) -> None:
        raw = (
            "Ethernet49/1 is up, line protocol is up (connected)\n"
            "  Half-duplex, 100Mb/s\n"
            "  5 input errors, 3 CRC, 0 frame\n"
            "  12 output errors, 0 total output drops\n"
            "  Rx Power: -11.5 dBm, Tx Power: -2.0 dBm\n"
        )
        parsed = ai.parse_raw_cli_counters("arista_eos", raw)
        self.assertEqual(parsed["oper_state"], "up")
        self.assertEqual(parsed["duplex"], "half")
        self.assertEqual(parsed["actual_speed_mbps"], 100)
        self.assertEqual(parsed["curr_counters"]["crc_errors"], 3)
        self.assertEqual(parsed["dom"]["lanes"][0]["rx_dbm"], -11.5)

    def test_bundled_fixture_detects_all_five_vendors_and_faults(self) -> None:
        data = ai.load_snapshots(LAB_DIR / "interface_snapshots.json")
        report = ai.analyze_snapshots(data)
        self.assertEqual(report.status, "CRITICAL")
        self.assertEqual(report.devices_evaluated, 6)
        self.assertEqual(
            set(report.counts_by_vendor.keys()),
            {"cisco_iosxe", "juniper_junos", "arista_eos", "extreme_exos", "aruba_aoscx"},
        )
        self.assertFalse(any(f.hostname == "waw-core-sw-01" for f in report.findings))
        self.assertFalse(any(f.hostname == "waw-leaf-02" for f in report.findings))
        self.assertGreaterEqual(report.counts_by_severity.get("CRITICAL", 0), 5)
        self.assertGreaterEqual(report.counts_by_severity.get("WARN", 0), 3)
        self.assertGreaterEqual(report.counts_by_severity.get("INFO", 0), 2)

    def test_malformed_json_and_missing_schema_raise_input_error(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{broken", encoding="utf-8")
            with self.assertRaises(ai.InterfaceInputError):
                ai.load_snapshots(bad)

            missing = Path(tmpdir) / "missing.json"
            missing.write_text(json.dumps({"devices": [{"hostname": "x", "vendor": "unknown_os", "site": "s", "interfaces": [{}]}]}), encoding="utf-8")
            with self.assertRaises(ai.InterfaceInputError):
                ai.load_snapshots(missing)

    def test_cli_subprocess_formats_out_and_exit_codes(self) -> None:
        script = LAB_DIR / "analyze_interfaces.py"

        # 1. Bundled fixture -> exit code 2 (CRITICAL), JSON stdout
        res_fail = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_fail.returncode, 2)
        payload = json.loads(res_fail.stdout)
        self.assertEqual(payload["status"], "CRITICAL")

        # 2. --fail-on none -> exit code 0 with Markdown written to --out
        with tempfile.TemporaryDirectory() as tmpdir:
            out_md = Path(tmpdir) / "report.md"
            res_none = subprocess.run(
                [sys.executable, "-B", str(script), "--format", "md", "--fail-on", "none", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_none.returncode, 0)
            self.assertIn("Multi-Vendor Interface Health Report", out_md.read_text(encoding="utf-8"))

            # 3. Clean snapshot -> exit code 0 under default --fail-on critical
            clean_path = Path(tmpdir) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_snapshot()), encoding="utf-8")
            res_clean = subprocess.run(
                [sys.executable, "-B", str(script), "--snapshots", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_clean.returncode, 0)
            self.assertEqual(json.loads(res_clean.stdout)["status"], "HEALTHY")

            # 4. WARN-only snapshot -> 0 under critical, 2 under warn
            warn_snap = copy.deepcopy(make_clean_snapshot())
            warn_snap["devices"][0]["interfaces"][0]["actual_speed_mbps"] = 10000
            warn_path = Path(tmpdir) / "warn.json"
            warn_path.write_text(json.dumps(warn_snap), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--snapshots", str(warn_path), "--fail-on", "critical"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--snapshots", str(warn_path), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        # 5. Missing file -> exit code 1
        res_missing = subprocess.run(
            [sys.executable, "-B", str(script), "--snapshots", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_missing.returncode, 1)


if __name__ == "__main__":
    unittest.main()
