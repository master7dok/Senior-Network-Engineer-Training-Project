#!/usr/bin/env python3
"""Unit tests for Cisco IOS-XE upgrade pre-flight readiness validator."""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import json
from pathlib import Path
import subprocess
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import check_upgrade_readiness as cur  # noqa: E402


def make_clean_readiness_doc() -> dict:
    """Create a compliant Catalyst 9300 xFSU + Catalyst 9600 ISSU pair."""
    return {
        "change_id": "clean-iosxe-test",
        "switches": [
            {
                "hostname": "acc-c9300-01",
                "platform": "C9300-48U",
                "topology": "stack",
                "current_version": "17.9.4",
                "target_version": "17.12.4",
                "upgrade_method": "xfsu",
                "mode": "Install",
                "boot_variable": "flash:packages.conf",
                "manual_boot": False,
                "stp_mode": "rapid-pvst",
                "fpga_upgrade_required": False,
                "xfsu_eligible": True,
                "lacp_rate": "normal",
                "stack_ring_redundant": True,
                "psu_online_count": 2,
                "psu_failed_count": 0,
                "pre_snapshot_captured": True,
                "members": [
                    {"member_id": "switch-1", "role": "active", "state": "Ready", "free_flash_gb": 2.3},
                    {"member_id": "switch-2", "role": "standby", "state": "Ready", "free_flash_gb": 1.9},
                ],
            },
            {
                "hostname": "core-c9600-01",
                "platform": "C9606R",
                "topology": "dual_sup",
                "current_version": "17.9.4",
                "target_version": "17.12.4",
                "upgrade_method": "issu",
                "mode": "Install",
                "boot_variable": "bootflash:packages.conf",
                "manual_boot": False,
                "redundancy_state": "SSO",
                "issu_compatible_path": True,
                "stp_mode": "mst",
                "lacp_rate": "normal",
                "psu_online_count": 4,
                "psu_failed_count": 0,
                "pre_snapshot_captured": True,
                "ospf_neighbors_expected": 4,
                "ospf_neighbors_full": 4,
                "members": [
                    {"member_id": "sup-1", "role": "active", "state": "ACTIVE", "free_flash_gb": 4.1},
                    {"member_id": "sup-2", "role": "standby", "state": "STANDBY HOT", "free_flash_gb": 3.8},
                ],
            },
        ],
    }


class TestUpgradeReadiness(unittest.TestCase):
    """Verify Install/Bundle, flash >=1.6GB, xFSU, ISSU platform gates, LACP, and CLI."""

    def test_clean_c9300_xfsu_and_c9600_issu_pass(self) -> None:
        report = cur.evaluate_upgrade_readiness(make_clean_readiness_doc())
        self.assertEqual(report.overall_status, "PASS")
        self.assertEqual(report.pass_count, 2)
        self.assertEqual(report.findings, [])
        self.assertIn("show xfsu eligibility", report.switches[0].preflight_cli_checklist)
        self.assertIn("show issu state detail", report.switches[1].preflight_cli_checklist)

    def test_bundle_mode_boot_var_and_low_flash_block(self) -> None:
        doc = make_clean_readiness_doc()
        sw = doc["switches"][0]
        sw["mode"] = "Bundle"
        sw["boot_variable"] = "flash:cat9k_iosxe.17.09.04.SPA.bin"
        sw["manual_boot"] = True
        sw["members"][1]["free_flash_gb"] = 1.55
        report = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(report.overall_status, "BLOCK")
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "BUNDLE_MODE_BLOCKER",
            "INVALID_BOOT_VARIABLE",
            "MANUAL_BOOT_ENABLED",
            "INSUFFICIENT_FLASH_HEADROOM",
        }.issubset(cats))

    def test_xfsu_802_1d_blocker_vs_rstp_pass_and_fpga_warning(self) -> None:
        doc = make_clean_readiness_doc()
        sw = doc["switches"][0]
        sw["stp_mode"] = "802.1D"
        sw["fpga_upgrade_required"] = True
        report = cur.evaluate_upgrade_readiness(doc)
        cats = {f.category for f in report.findings}
        self.assertIn("XFSU_STP_802_1D_BLOCKER", cats)
        self.assertIn("XFSU_FPGA_COLD_RELOAD_FORCED", cats)
        self.assertEqual(report.switches[0].verdict, "BLOCK")

        # Switching to MSTP clears STP blocker; only FPGA cold-reload WARN remains
        sw["stp_mode"] = "MSTP"
        rep2 = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep2.switches[0].verdict, "WARN")
        self.assertNotIn("XFSU_STP_802_1D_BLOCKER", {f.category for f in rep2.findings})

    def test_issu_never_allowed_on_c9200_or_c9300_and_svl_checks(self) -> None:
        doc = make_clean_readiness_doc()
        doc["switches"][0]["upgrade_method"] = "issu"
        doc["switches"].append({
            "hostname": "acc-c9200-issu",
            "platform": "C9200-48P",
            "topology": "stack",
            "upgrade_method": "issu",
            "mode": "Install",
            "boot_variable": "flash:packages.conf",
            "members": [{"member_id": "sw-1", "state": "Ready", "free_flash_gb": 2.0}],
        })
        # Also break C9600 standby state -> SSO block
        doc["switches"][1]["members"][1]["state"] = "COLD"
        report = cur.evaluate_upgrade_readiness(doc)
        by_host = {s.hostname: {f.category for f in s.findings} for s in report.switches}
        self.assertIn("ISSU_UNSUPPORTED_PLATFORM", by_host["acc-c9300-01"])
        self.assertIn("ISSU_UNSUPPORTED_PLATFORM", by_host["acc-c9200-issu"])
        self.assertIn("ISSU_REDUNDANCY_NOT_SSO_HOT", by_host["core-c9600-01"])

    def test_lacp_fast_timer_svl_and_routing_parity_checks(self) -> None:
        doc = make_clean_readiness_doc()
        c96 = doc["switches"][1]
        c96["topology"] = "svl"
        c96["svl_links_up"] = 1
        c96["svl_dad_configured"] = False
        c96["lacp_rate"] = "fast"
        c96["ospf_neighbors_full"] = 3
        c96["bgp_peers_expected"] = 2
        c96["bgp_peers_established"] = 1
        report = cur.evaluate_upgrade_readiness(doc)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "SVL_LINK_DEGRADED",
            "SVL_DAD_MISSING",
            "LACP_FAST_TIMER_RELOAD_RISK",
            "ROUTING_PRE_CHECK_PARITY_FAILURE",
        }.issubset(cats))

    def test_bundled_sample_fixture_and_bad_inputs(self) -> None:
        sample = cur.load_readiness_input(LAB_DIR / "sample_input.json")
        rep = cur.evaluate_upgrade_readiness(sample)
        self.assertEqual(rep.switches_evaluated, 6)
        self.assertEqual(rep.overall_status, "BLOCK")
        verdicts = {s.hostname: s.verdict for s in rep.switches}
        self.assertEqual(verdicts["idf-9300-clean-xfsu"], "PASS")
        self.assertEqual(verdicts["core-9500-svl-clean-issu"], "PASS")
        self.assertEqual(verdicts["idf-9300-xfsu-8021d-fpga"], "BLOCK")
        self.assertEqual(verdicts["acc-9300-bad-issu-bundle-flash"], "BLOCK")
        self.assertEqual(verdicts["dist-9407r-routing-block"], "BLOCK")
        self.assertEqual(verdicts["lab-9200-warn-lacp"], "WARN")

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{invalid", encoding="utf-8")
            with self.assertRaises(cur.UpgradeReadinessInputError):
                cur.load_readiness_input(bad)

            bad_plat = Path(tmpdir) / "plat.json"
            d = make_clean_readiness_doc()
            d["switches"][0]["platform"] = "WS-C2960X-48FPS-L"
            bad_plat.write_text(json.dumps(d), encoding="utf-8")
            with self.assertRaises(cur.UpgradeReadinessInputError):
                cur.load_readiness_input(bad_plat)

    def test_cli_exit_codes_and_json_markdown_output(self) -> None:
        script = LAB_DIR / "check_upgrade_readiness.py"
        blk = subprocess.run(
            [sys.executable, "-B", str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(blk.returncode, 2)
        self.assertEqual(json.loads(blk.stdout)["overall_status"], "BLOCK")

        with tempfile.TemporaryDirectory() as tmpdir:
            clean_p = Path(tmpdir) / "clean.json"
            out_md = Path(tmpdir) / "readiness.md"
            clean_p.write_text(json.dumps(make_clean_readiness_doc()), encoding="utf-8")
            ok = subprocess.run(
                [sys.executable, "-B", str(script), "--input", str(clean_p), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(ok.returncode, 0)
            md_txt = out_md.read_text(encoding="utf-8")
            self.assertIn("Exact Pre-Flight CLI Checklists", md_txt)
            self.assertIn("`PASS`", md_txt)

            # Warn-only switch exits 0 under default --fail-on block, and 2 under --fail-on warn
            warn_doc = make_clean_readiness_doc()
            warn_doc["switches"][0]["lacp_rate"] = "fast"
            warn_p = Path(tmpdir) / "warn.json"
            warn_p.write_text(json.dumps(warn_doc), encoding="utf-8")
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--input", str(warn_p), "--fail-on", "block"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                0,
            )
            self.assertEqual(
                subprocess.run(
                    [sys.executable, "-B", str(script), "--input", str(warn_p), "--fail-on", "warn"],
                    capture_output=True,
                    text=True,
                    check=False,
                ).returncode,
                2,
            )

        err = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(err.returncode, 1)


if __name__ == "__main__":
    unittest.main()
