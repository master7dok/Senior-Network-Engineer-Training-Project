#!/usr/bin/env python3
"""Unit tests for OSPF LSDB Dijkstra SPF, Area 0 Partitioning, Cost Compression & FA Analyzer."""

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

import analyze_ospf_lsdb as ospf  # noqa: E402


def make_clean_ospf_doc() -> dict:
    """Create a compliant OSPF domain fixture."""
    return {
        "metadata": {"site": "test-ospf", "collected_utc": "2026-12-18T12:15:00Z"},
        "domains": [
            {
                "domain_name": "ospf-clean",
                "spf_source_router": "192.0.2.1",
                "target_reference_bandwidth_mbps": 100000,
                "routers": [
                    {"router_id": "192.0.2.1", "hostname": "r1", "reference_bandwidth_mbps": 100000, "areas": ["0.0.0.0"]},
                    {"router_id": "192.0.2.2", "hostname": "r2", "reference_bandwidth_mbps": 100000, "areas": ["0.0.0.0"]},
                    {"router_id": "192.0.2.3", "hostname": "r3", "reference_bandwidth_mbps": 100000, "areas": ["0.0.0.0", "0.0.0.10"]},
                    {"router_id": "192.0.2.4", "hostname": "r4", "reference_bandwidth_mbps": 100000, "areas": ["0.0.0.10"]},
                ],
                "areas": [
                    {"area_id": "0.0.0.0", "area_type": "normal"},
                    {"area_id": "0.0.0.10", "area_type": "nssa"},
                ],
                "virtual_links": [],
                "links": [
                    {"link_id": "r1-r2", "area_id": "0.0.0.0", "src_router_id": "192.0.2.1", "dst_router_id": "192.0.2.2", "speed_mbps": 100000, "src_mtu": 9000, "dst_mtu": 9000, "src_network_type": "point-to-point", "dst_network_type": "point-to-point", "is_p2p_subnet": True, "bidirectional_lsa": True, "status": "up"},
                    {"link_id": "r2-r3", "area_id": "0.0.0.0", "src_router_id": "192.0.2.2", "dst_router_id": "192.0.2.3", "speed_mbps": 10000, "src_mtu": 9000, "dst_mtu": 9000, "src_network_type": "point-to-point", "dst_network_type": "point-to-point", "is_p2p_subnet": True, "bidirectional_lsa": True, "status": "up"},
                    {"link_id": "r1-r3-1g", "area_id": "0.0.0.0", "src_router_id": "192.0.2.1", "dst_router_id": "192.0.2.3", "speed_mbps": 1000, "src_mtu": 9000, "dst_mtu": 9000, "src_network_type": "point-to-point", "dst_network_type": "point-to-point", "is_p2p_subnet": True, "bidirectional_lsa": True, "status": "up"},
                    {"link_id": "r3-r4", "area_id": "0.0.0.10", "src_router_id": "192.0.2.3", "dst_router_id": "192.0.2.4", "speed_mbps": 10000, "src_mtu": 9000, "dst_mtu": 9000, "src_network_type": "point-to-point", "dst_network_type": "point-to-point", "src_area_type": "nssa", "dst_area_type": "nssa", "is_p2p_subnet": True, "bidirectional_lsa": True, "status": "up"},
                ],
                "internal_prefixes": [
                    {"prefix": "10.10.10.0/24", "area_id": "0.0.0.10", "lsa_type": "intra_area"}
                ],
                "external_lsas": [
                    {"prefix": "198.51.100.0/24", "lsa_type": 7, "advertising_router": "192.0.2.4", "forwarding_address": "10.10.10.4", "p_bit": True}
                ],
            }
        ],
    }


class TestOspfLsdbAnalyzer(unittest.TestCase):
    """Verify OSPF Dijkstra SPF, ref-bw compression, MTU/network-type checks, and FA validation."""

    def test_clean_ospf_spf_prefers_100g_10g_over_1g_and_exits_zero(self) -> None:
        report = ospf.analyze_ospf_lsdb(make_clean_ospf_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        by_dst = {r.dest_router: r for r in report.spf_results}
        self.assertEqual(by_dst["192.0.2.3"].effective_path, ["192.0.2.1", "192.0.2.2", "192.0.2.3"])
        self.assertEqual(by_dst["192.0.2.3"].effective_cost, 11)  # 1 + 10 vs 100 on 1G direct

    def test_ref_bw_100_cost_compression_triggers_suboptimal_spf_inversion(self) -> None:
        doc = make_clean_ospf_doc()
        for r in doc["domains"][0]["routers"]:
            r["reference_bandwidth_mbps"] = 100
        report = ospf.analyze_ospf_lsdb(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("OSPF_REF_BW_COST_COMPRESSION", cats)
        self.assertIn("OSPF_COST_COMPRESSION_SUBOPTIMAL_PATH", cats)
        by_dst = {r.dest_router: r for r in report.spf_results}
        self.assertEqual(by_dst["192.0.2.3"].effective_path, ["192.0.2.1", "192.0.2.3"])  # 1G direct cost 1 beats 1+1=2!
        self.assertTrue(by_dst["192.0.2.3"].suboptimal_due_to_cost_compression)

    def test_mtu_exstart_network_type_and_area0_partition_failures(self) -> None:
        doc = make_clean_ospf_doc()
        dom = doc["domains"][0]
        # Break r1-r2 with MTU mismatch + break r1-r3 with network-type mismatch -> isolates r1 from Area 0!
        dom["links"][0]["src_mtu"] = 1500
        dom["links"][0]["dst_mtu"] = 9000
        dom["links"][2]["src_network_type"] = "broadcast"
        dom["links"][2]["dst_network_type"] = "point-to-point"

        report = ospf.analyze_ospf_lsdb(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "OSPF_MTU_MISMATCH_EXSTART",
            "OSPF_NETWORK_TYPE_MISMATCH",
            "OSPF_AREA0_PARTITIONED",
            "OSPF_UNREACHABLE_ROUTER",
        }.issubset(cats))

    def test_unreachable_forwarding_address_and_external_fa_rejection(self) -> None:
        doc = make_clean_ospf_doc()
        dom = doc["domains"][0]
        dom["external_lsas"] = [
            {"prefix": "203.0.113.0/24", "lsa_type": 5, "advertising_router": "192.0.2.4", "forwarding_address": "10.99.0.1", "p_bit": True},
            {"prefix": "198.51.100.128/25", "lsa_type": 7, "advertising_router": "192.0.2.4", "forwarding_address": "10.10.10.4", "p_bit": False},
        ]
        # Also test when FA only matches an external prefix (must still fail OSPF FA resolution!)
        dom["internal_prefixes"].append({"prefix": "10.99.0.0/24", "area_id": "0.0.0.0", "lsa_type": "external"})
        report = ospf.analyze_ospf_lsdb(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("OSPF_UNREACHABLE_FORWARDING_ADDRESS", cats)
        self.assertIn("OSPF_NSSA_TYPE7_PBIT_CLEAR", cats)

    def test_warning_only_mtu_ignore_and_broadcast_p2p_exits_one(self) -> None:
        doc = make_clean_ospf_doc()
        dom = doc["domains"][0]
        dom["links"][0]["src_mtu"] = 1500
        dom["links"][0]["dst_mtu"] = 9000
        dom["links"][0]["src_mtu_ignore"] = True
        dom["links"][0]["dst_mtu_ignore"] = True
        dom["links"][1]["src_network_type"] = "broadcast"
        dom["links"][1]["dst_network_type"] = "broadcast"

        report = ospf.analyze_ospf_lsdb(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        cats = {f.category for f in report.findings}
        self.assertIn("OSPF_MTU_IGNORE_MASKS_MISMATCH", cats)
        self.assertIn("OSPF_SUBOPTIMAL_BROADCAST_ON_P2P", cats)

    def test_bundled_fixture_evaluates_healthy_warn_critical_domains(self) -> None:
        doc = ospf.load_input(LAB_DIR / "sample_input.json")
        report = ospf.analyze_ospf_lsdb(doc)
        self.assertEqual(report.domains_analyzed, 3)
        self.assertEqual(report.exit_code, 2)
        by_dom = {d.domain_name: d for d in report.domain_summaries}
        self.assertEqual(by_dom["ospf-core-clean"].status, "HEALTHY")
        self.assertEqual(by_dom["ospf-campus-warn"].status, "WARN")
        self.assertEqual(by_dom["ospf-broken-critical"].status, "CRITICAL")

    def test_corrupt_input_and_cli_json_md_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text("{corrupt", encoding="utf-8")
            with self.assertRaises(ospf.OspfInputError):
                ospf.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_ospf_lsdb.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_out = Path(tmp) / "ospf.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_ospf_lsdb.py"), "--format", "md", "--out", str(md_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("OSPF_UNREACHABLE_FORWARDING_ADDRESS", md_out.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_ospf_doc()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "analyze_ospf_lsdb.py"), str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
