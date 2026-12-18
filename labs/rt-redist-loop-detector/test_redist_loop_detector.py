#!/usr/bin/env python3
"""Unit tests for Dual/Multi-ASBR Mutual Redistribution Loop & AD Inversion Detector."""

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

import detect_redist_loops as drl  # noqa: E402


def make_clean_redist_doc() -> dict:
    """Create a compliant dual-ASBR tagged mutual redistribution fixture."""
    return {
        "metadata": {"site": "test-redist", "collected_utc": "2026-12-18T12:30:00Z"},
        "topologies": [
            {
                "topology_name": "clean-dual-asbr",
                "asbrs": [
                    {
                        "hostname": "asbr-1",
                        "router_id": "192.0.2.1",
                        "ad_overrides": {"ospf_external": 175},
                        "bgp_redistribute_internal": False,
                        "redistributions": [
                            {"rule_id": "e2o", "source_protocol": "eigrp", "target_protocol": "ospf", "subnets_keyword": True, "seed_metric_configured": True, "route_map": {"name": "RM-E2O", "deny_tags": [110], "set_tag": 90}},
                            {"rule_id": "o2e", "source_protocol": "ospf", "target_protocol": "eigrp", "subnets_keyword": True, "seed_metric_configured": True, "route_map": {"name": "RM-O2E", "deny_tags": [90], "set_tag": 110}},
                        ],
                    },
                    {
                        "hostname": "asbr-2",
                        "router_id": "192.0.2.2",
                        "ad_overrides": {"ospf_external": 175},
                        "bgp_redistribute_internal": False,
                        "redistributions": [
                            {"rule_id": "e2o", "source_protocol": "eigrp", "target_protocol": "ospf", "subnets_keyword": True, "seed_metric_configured": True, "route_map": {"name": "RM-E2O", "deny_tags": [110], "set_tag": 90}},
                            {"rule_id": "o2e", "source_protocol": "ospf", "target_protocol": "eigrp", "subnets_keyword": True, "seed_metric_configured": True, "route_map": {"name": "RM-O2E", "deny_tags": [90], "set_tag": 110}},
                        ],
                    },
                ],
                "tracked_prefixes": [
                    {"prefix": "10.10.1.0/24", "origin_domain": "eigrp", "origin_subtype": "eigrp_internal", "origin_asbr": "asbr-1", "primary_asbr_failure_test": True},
                    {"prefix": "10.10.99.0/24", "origin_domain": "eigrp", "origin_subtype": "eigrp_external", "origin_asbr": "asbr-1", "primary_asbr_failure_test": True},
                ],
            }
        ],
    }


class TestRedistLoopDetector(unittest.TestCase):
    """Verify AD inversion detection, tag-barrier closure, N-1 failover simulation, and CLI outputs."""

    def test_clean_tagged_with_distance_override_exits_zero(self) -> None:
        report = drl.detect_redist_loops(make_clean_redist_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertTrue(all(sim.outcome == "LOOP_FREE" for sim in report.prefix_simulations))

    def test_ad_inversion_steady_state_without_tag_guard_and_failure_loop(self) -> None:
        doc = make_clean_redist_doc()
        topo = doc["topologies"][0]
        # Remove ospf_external distance override (reverts to default 110 < 170) AND break tag-deny on asbr-2
        topo["asbrs"][0]["ad_overrides"] = {}
        topo["asbrs"][1]["ad_overrides"] = {}
        topo["asbrs"][1]["redistributions"][1]["route_map"]["deny_tags"] = [999]  # mismatch vs 90

        report = drl.detect_redist_loops(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("REDIST_TAG_DENY_GAP_LOOP_RISK", cats)
        self.assertIn("REDIST_AD_INVERSION_LOOP_ON_FAILURE", cats)
        self.assertIn("REDIST_STEADY_STATE_AD_INVERSION_LOOP", cats)

    def test_tag_barrier_intact_without_distance_override_warns_suboptimal_detour(self) -> None:
        doc = make_clean_redist_doc()
        topo = doc["topologies"][0]
        topo["asbrs"][0]["ad_overrides"] = {}
        topo["asbrs"][1]["ad_overrides"] = {}
        # Only track eigrp_external (AD 170 vs OSPF 110) with intact tag barrier
        topo["tracked_prefixes"] = [topo["tracked_prefixes"][1]]

        report = drl.detect_redist_loops(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual(report.prefix_simulations[0].outcome, "SUBOPTIMAL_AD_DETOUR")
        self.assertIn("REDIST_SUBOPTIMAL_AD_INVERSION", {f.category for f in report.findings})

    def test_ibgp_ad_200_vs_ospf_110_and_bgp_redistribute_internal_and_missing_keywords(self) -> None:
        doc = {
            "metadata": {"site": "test-bgp-ospf"},
            "topologies": [
                {
                    "topology_name": "bgp-ospf-inversion",
                    "asbrs": [
                        {
                            "hostname": "r1",
                            "router_id": "192.0.2.1",
                            "ad_overrides": {},
                            "bgp_redistribute_internal": True,
                            "redistributions": [
                                {"rule_id": "b2o", "source_protocol": "bgp", "target_protocol": "ospf", "subnets_keyword": False, "seed_metric_configured": True, "route_map": None},
                            ],
                        },
                        {
                            "hostname": "r2",
                            "router_id": "192.0.2.2",
                            "ad_overrides": {},
                            "bgp_redistribute_internal": False,
                            "redistributions": [
                                {"rule_id": "o2b", "source_protocol": "ospf", "target_protocol": "bgp", "subnets_keyword": True, "seed_metric_configured": True, "route_map": {"name": "RM-O2B", "deny_tags": [], "set_tag": None}},
                            ],
                        },
                    ],
                    "tracked_prefixes": [
                        {"prefix": "198.51.100.0/24", "origin_domain": "bgp", "origin_subtype": "ibgp", "origin_asbr": "r1", "primary_asbr_failure_test": True}
                    ],
                }
            ],
        }
        report = drl.detect_redist_loops(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "REDIST_BGP_INTERNAL_ENABLED",
            "REDIST_OSPF_MISSING_SUBNETS",
            "REDIST_MISSING_ROUTE_MAP",
        }.issubset(cats))

    def test_inconsistent_ad_override_and_summary_null0_warning(self) -> None:
        doc = make_clean_redist_doc()
        doc["topologies"][0]["asbrs"][1]["ad_overrides"] = {"ospf_external": 180}
        doc["topologies"][0]["asbrs"][0]["summary_metrics"] = [{"prefix": "10.10.0.0/16", "null0_ad": 255, "tagged_deny": False}]
        report = drl.detect_redist_loops(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertIn("REDIST_INCONSISTENT_AD_OVERRIDE", cats)
        self.assertIn("REDIST_SUMMARY_NULL0_DISABLED", cats)

    def test_bundled_fixture_evaluates_healthy_warn_critical_topologies(self) -> None:
        doc = drl.load_input(LAB_DIR / "sample_input.json")
        report = drl.detect_redist_loops(doc)
        self.assertEqual(report.topologies_evaluated, 3)
        self.assertEqual(report.exit_code, 2)
        by_topo = {t.topology_name: t for t in report.topology_summaries}
        self.assertEqual(by_topo["dual-asbr-clean-tagged"].status, "HEALTHY")
        self.assertEqual(by_topo["dual-asbr-suboptimal-ad-warn"].status, "WARN")
        self.assertEqual(by_topo["dual-asbr-loop-critical"].status, "CRITICAL")

    def test_corrupt_schema_and_cli_formats_and_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{corrupt", encoding="utf-8")
            with self.assertRaises(drl.RedistInputError):
                drl.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "detect_redist_loops.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_out = Path(tmp) / "redist.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "detect_redist_loops.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("REDIST_AD_INVERSION_LOOP_ON_FAILURE", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_redist_doc()), encoding="utf-8")
            proc_json = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "detect_redist_loops.py"), str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_json.returncode, 0)
            self.assertEqual(json.loads(proc_json.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
