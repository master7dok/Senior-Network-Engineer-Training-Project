#!/usr/bin/env python3
"""Unit tests for Multi-Vendor & Catalyst EtherChannel / LACP Health Analyzer."""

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

import analyze_etherchannel as ae  # noqa: E402


def make_clean_etherchannel() -> dict:
    """Create a compliant multi-tier EtherChannel topology."""
    return {
        "metadata": {"site": "test-campus", "collected_utc": "2026-12-18T08:10:00Z"},
        "devices": [
            {
                "hostname": "core-svl-01",
                "vendor": "cisco_iosxe",
                "tier": "core",
                "load_balance": "src-dst-mixed-ip-port",
                "port_channels": [
                    {
                        "port_channel": "Po10",
                        "po_flags": "SU",
                        "protocol": "lacp",
                        "lacp_min_links": 2,
                        "is_mec": True,
                        "members": [
                            {"interface": "Twe1/0/1", "flag": "P", "speed_gbps": 25, "chassis_id": "SW1", "partner_system_id": "0200.0010.aaaa", "partner_oper_key": "0xa"},
                            {"interface": "Twe1/0/2", "flag": "P", "speed_gbps": 25, "chassis_id": "SW1", "partner_system_id": "0200.0010.aaaa", "partner_oper_key": "0xa"},
                            {"interface": "Twe2/0/1", "flag": "P", "speed_gbps": 25, "chassis_id": "SW2", "partner_system_id": "0200.0010.aaaa", "partner_oper_key": "0xa"},
                            {"interface": "Twe2/0/2", "flag": "P", "speed_gbps": 25, "chassis_id": "SW2", "partner_system_id": "0200.0010.aaaa", "partner_oper_key": "0xa"},
                        ],
                    }
                ],
            }
        ],
    }


class TestEtherChannelAnalyzer(unittest.TestCase):
    """Verify EtherChannel health checks, CLI parser, capacity math, and exit codes."""

    def test_clean_bundle_exits_zero_and_calculates_capacity(self) -> None:
        report = ae.analyze_etherchannels(make_clean_etherchannel())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.total_active_gbps, 100.0)
        self.assertEqual(report.total_max_gbps, 100.0)
        self.assertEqual(report.overall_capacity_pct, 100.0)
        self.assertEqual(report.findings, [])

    def test_mode_on_suspended_standalone_and_partner_conflict_exit_two(self) -> None:
        doc = make_clean_etherchannel()
        pcs = doc["devices"][0]["port_channels"]
        pcs[0]["members"][2]["partner_system_id"] = "0200.0010.bbbb"
        pcs[0]["members"][3]["flag"] = "s"
        pcs.append({
            "port_channel": "Po20",
            "po_flags": "SU",
            "protocol": "on",
            "is_mec": False,
            "members": [
                {"interface": "Gi1/0/47", "flag": "P", "speed_gbps": 1},
                {"interface": "Gi1/0/48", "flag": "I", "speed_gbps": 1},
            ],
        })
        report = ae.analyze_etherchannels(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "CONFLICTING_PARTNER_SYSTEM_ID",
            "MEMBER_SUSPENDED",
            "STATIC_MODE_ON_DANGER",
            "MEMBER_STANDALONE",
        }.issubset(cats))

    def test_asymmetric_mec_down_member_min_links_and_polarization_exit_one(self) -> None:
        doc = make_clean_etherchannel()
        doc["devices"][0]["load_balance"] = "src-dst-ip"
        doc["devices"][0]["port_channels"][0]["lacp_min_links"] = 1
        doc["devices"][0]["port_channels"][0]["members"][3]["flag"] = "D"
        # Add second device on access tier with duplicate src-dst-ip
        doc["devices"].append({
            "hostname": "idf-c9300-01",
            "vendor": "cisco_iosxe",
            "tier": "access",
            "load_balance": "src-dst-ip",
            "port_channels": [
                {
                    "port_channel": "Po30",
                    "po_flags": "SU",
                    "protocol": "lacp",
                    "lacp_min_links": 2,
                    "is_mec": False,
                    "members": [
                        {"interface": "Twe1/1/1", "flag": "P", "speed_gbps": 25, "partner_system_id": "0200.0020.cccc"},
                        {"interface": "Twe1/1/2", "flag": "P", "speed_gbps": 25, "partner_system_id": "0200.0020.cccc"},
                    ],
                }
            ],
        })
        report = ae.analyze_etherchannels(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "MEMBER_PORT_DOWN",
            "ASYMMETRIC_MEC_MEMBERS",
            "INSUFFICIENT_LACP_MIN_LINKS",
            "NON_POWER_OF_TWO_RBH_SKEW",
            "HASH_POLARIZATION_RISK",
        }.issubset(cats))
        # Capacity math: Po10 75/100G + Po30 50/50G = 125/150G
        self.assertEqual(report.total_active_gbps, 125.0)
        self.assertEqual(report.total_max_gbps, 150.0)

    def test_raw_iosxe_cli_fixture_parsing_detects_split_brain_and_suspended(self) -> None:
        doc = ae.load_input(LAB_DIR / "sample_cli.txt")
        report = ae.analyze_etherchannels(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "MEMBER_SUSPENDED",
            "CONFLICTING_PARTNER_SYSTEM_ID",
            "MEC_SINGLE_LEG_ACTIVE",
            "COARSE_HASH_ALGORITHM",
        }.issubset(cats))

    def test_bundled_json_fixture_covers_all_statuses(self) -> None:
        doc = ae.load_input(LAB_DIR / "sample_input.json")
        report = ae.analyze_etherchannels(doc)
        self.assertEqual(report.devices_evaluated, 4)
        self.assertEqual(report.bundles_evaluated, 5)
        self.assertEqual(report.exit_code, 2)
        by_po = {(b.device, b.port_channel): b for b in report.bundle_summaries}
        self.assertEqual(by_po[("core-svl-01", "Po10")].status, "HEALTHY")
        self.assertEqual(by_po[("dist-c9500-02", "Po20")].status, "WARN")
        self.assertEqual(by_po[("idf-c9300-04", "Po30")].status, "CRITICAL")
        self.assertEqual(by_po[("idf-c9300-04", "Po40")].status, "CRITICAL")

    def test_below_min_links_port_channel_down_and_hot_standby(self) -> None:
        doc = make_clean_etherchannel()
        pc = doc["devices"][0]["port_channels"][0]
        pc["po_flags"] = "SD"
        pc["lacp_min_links"] = 3
        pc["members"][0]["flag"] = "H"
        pc["members"][1]["flag"] = "D"
        pc["members"][2]["flag"] = "D"
        report = ae.analyze_etherchannels(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "PORT_CHANNEL_DOWN",
            "BELOW_LACP_MIN_LINKS",
            "UNEXPECTED_HOT_STANDBY",
            "MEC_SINGLE_LEG_ACTIVE",
        }.issubset(cats))

    def test_invalid_inputs_raise_error_and_cli_formats(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.txt"
            bad.write_text("not etherchannel output", encoding="utf-8")
            with self.assertRaises(ae.EtherChannelInputError):
                ae.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_etherchannel.py"), str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_out = Path(tmp) / "ec.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_etherchannel.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("CONFLICTING_PARTNER_SYSTEM_ID", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_etherchannel()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_etherchannel.py"), str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
