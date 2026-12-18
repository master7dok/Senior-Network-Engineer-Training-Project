#!/usr/bin/env python3
"""Unit tests for Multicast PIM RPF, Anycast-RP MSDP, IGMP Querier & SSM Auditor."""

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

import audit_mcast_rpf as am  # noqa: E402


def make_clean_mcast() -> dict:
    """Create a compliant multicast topology fixture."""
    return {
        "metadata": {"site": "test-mcast", "collected_utc": "2026-12-18T19:00:00Z"},
        "routers": [
            {
                "router_name": "rp-01",
                "platform": "C9500-48Y4C",
                "anycast_rp": {
                    "rp_ip": "10.255.255.1",
                    "anycast_rp_rfc4610": False,
                    "msdp_peers": [
                        {
                            "peer_ip": "10.255.0.2",
                            "update_source_ip": "10.255.0.1",
                            "state": "established",
                            "mesh_group": "RP-MESH",
                        }
                    ],
                },
                "rpf_entries": [
                    {
                        "source_ip": "10.10.20.5",
                        "group_ip": "232.10.20.1",
                        "pim_rpf_intf": "Twe1/0/1",
                        "pim_rpf_nbr": "10.0.12.2",
                        "unicast_rib_intf": "Twe1/0/1",
                        "unicast_rib_nbr": "10.0.12.2",
                        "mbgp_rib_intf": None,
                        "mbgp_rib_nbr": None,
                        "rpf_protocol": "ospf",
                        "ecmp_paths_count": 2,
                        "ecmp_multipath_enabled": True,
                        "pim_neighbor_up_on_rpf_intf": True,
                    }
                ],
                "ssm_policy": {
                    "ssm_enabled": True,
                    "ssm_range": "232.0.0.0/8",
                    "configured_ssm_groups": ["232.10.20.1"],
                    "asm_groups_in_ssm_range": [],
                    "igmpv3_enabled_on_receivers": True,
                },
            },
            {
                "router_name": "rp-02",
                "platform": "C9500-48Y4C",
                "anycast_rp": {
                    "rp_ip": "10.255.255.1",
                    "anycast_rp_rfc4610": False,
                    "msdp_peers": [
                        {
                            "peer_ip": "10.255.0.1",
                            "update_source_ip": "10.255.0.2",
                            "state": "established",
                            "mesh_group": "RP-MESH",
                        }
                    ],
                },
                "rpf_entries": [],
                "ssm_policy": {
                    "ssm_enabled": True,
                    "ssm_range": "232.0.0.0/8",
                    "configured_ssm_groups": ["232.10.20.1"],
                    "asm_groups_in_ssm_range": [],
                    "igmpv3_enabled_on_receivers": True,
                },
            },
        ],
        "igmp_segments": [
            {
                "vlan_id": 110,
                "subnet": "10.110.0.0/24",
                "igmp_version": 3,
                "snooping_enabled": True,
                "ssm_used_on_vlan": True,
                "igmp_querier_enabled_svis": [
                    {"router": "rp-01", "ip": "10.110.0.2"},
                    {"router": "rp-02", "ip": "10.110.0.3"},
                ],
                "observed_active_querier_ip": "10.110.0.2",
                "expected_primary_querier_ip": "10.110.0.2",
                "querier_election_stable": True,
            }
        ],
    }


class TestMcastRpfAuditor(unittest.TestCase):
    """Verify multicast RPF, Anycast-RP MSDP, IGMP querier, and SSM validation rules."""

    def test_clean_topology_exits_zero(self) -> None:
        report = am.audit_mcast_rpf(make_clean_mcast())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])

    def test_flags_msdp_sourced_from_shared_anycast_loopback_and_duplicate_source(self) -> None:
        doc = make_clean_mcast()
        doc["routers"][0]["anycast_rp"]["msdp_peers"][0]["update_source_ip"] = "10.255.255.1"
        doc["routers"][1]["anycast_rp"]["msdp_peers"][0]["update_source_ip"] = "10.255.0.1"
        doc["routers"].append(
            {
                "router_name": "rp-03",
                "platform": "C9500-48Y4C",
                "anycast_rp": {
                    "rp_ip": "10.255.255.1",
                    "msdp_peers": [
                        {
                            "peer_ip": "10.255.0.2",
                            "update_source_ip": "10.255.0.1",
                            "state": "connect",
                            "mesh_group": "RP-MESH",
                        }
                    ],
                },
                "rpf_entries": [],
            }
        )
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "MSDP_SOURCE_USES_SHARED_ANYCAST_RP",
                "MSDP_DUPLICATE_SOURCE_IP",
                "MSDP_PEER_NOT_ESTABLISHED",
            }.issubset(cats)
        )

    def test_rpf_parity_against_unicast_and_mbgp_rib(self) -> None:
        doc = make_clean_mcast()
        entry = doc["routers"][0]["rpf_entries"][0]
        # MBGP SAFI-2 points to Twe1/0/2 while PIM picks Twe1/0/1 -> CRITICAL
        entry["mbgp_rib_intf"] = "Twe1/0/2"
        entry["mbgp_rib_nbr"] = "10.0.13.2"
        entry["pim_neighbor_up_on_rpf_intf"] = False
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("PIM_RPF_INTERFACE_MISMATCH", cats)
        self.assertIn("PIM_MISSING_ON_RPF_INTERFACE", cats)

    def test_igmp_querier_lowest_ip_determinism_and_missing_querier(self) -> None:
        doc = make_clean_mcast()
        seg = doc["igmp_segments"][0]
        seg["observed_active_querier_ip"] = "10.110.0.3"
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertIn("IGMP_QUERIER_NOT_LOWEST_IP", {f.category for f in report.findings})

        doc2 = make_clean_mcast()
        doc2["igmp_segments"][0]["igmp_querier_enabled_svis"] = []
        doc2["igmp_segments"][0]["observed_active_querier_ip"] = None
        doc2["igmp_segments"][0]["expected_primary_querier_ip"] = None
        self.assertIn("IGMP_SNOOPING_WITHOUT_QUERIER", {f.category for f in am.audit_mcast_rpf(doc2).findings})

    def test_ssm_232_8_compliance_and_igmpv3_requirement(self) -> None:
        doc = make_clean_mcast()
        ssm = doc["routers"][0]["ssm_policy"]
        ssm["configured_ssm_groups"] = ["239.1.1.1"]
        ssm["asm_groups_in_ssm_range"] = ["232.10.20.99"]
        ssm["igmpv3_enabled_on_receivers"] = False
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue(
            {
                "SSM_GROUP_OUTSIDE_232_8",
                "ASM_TREE_INSIDE_SSM_RANGE",
                "SSM_REQUIRES_IGMPV3_OR_SSM_MAP",
            }.issubset(cats)
        )

    def test_warnings_only_exit_one(self) -> None:
        doc = make_clean_mcast()
        doc["routers"][0]["rpf_entries"][0]["rpf_protocol"] = "static_mroute"
        doc["routers"][0]["rpf_entries"][0]["static_mroute_justified"] = False
        doc["routers"][0]["rpf_entries"][0]["ecmp_multipath_enabled"] = False
        doc["igmp_segments"][0]["expected_primary_querier_ip"] = "10.110.0.3"
        doc["igmp_segments"][0]["igmp_version"] = 2
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)

    def test_bundled_fixture_evaluates_healthy_warn_critical(self) -> None:
        doc = am.load_input(LAB_DIR / "sample_input.json")
        report = am.audit_mcast_rpf(doc)
        self.assertEqual(report.exit_code, 2)
        by_rtr = {r.router_name: r for r in report.router_summaries}
        self.assertEqual(by_rtr["core-rp-01"].status, "HEALTHY")
        self.assertEqual(by_rtr["dist-rtr-02"].status, "WARN")
        self.assertEqual(by_rtr["core-rp-02-faulty"].status, "CRITICAL")
        by_vlan = {s.vlan_id: s for s in report.segment_summaries}
        self.assertEqual(by_vlan[110].status, "HEALTHY")
        self.assertEqual(by_vlan[120].status, "WARN")
        self.assertEqual(by_vlan[130].status, "CRITICAL")

    def test_invalid_inputs_and_cli_formats(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "bad.json"
            bad.write_text('{"routers":[{"router_name":"r1","rpf_entries":[{"source_ip":"999.1.1.1","group_ip":"232.1.1.1","pim_rpf_intf":"Gi1","unicast_rib_intf":"Gi1"}]}]}', encoding="utf-8")
            with self.assertRaises(am.McastRpfInputError):
                am.load_input(bad)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mcast_rpf.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            out_md = Path(tmp) / "mcast.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mcast_rpf.py"), "--format", "md", "--out", str(out_md)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("MSDP_SOURCE_USES_SHARED_ANYCAST_RP", out_md.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_mcast()), encoding="utf-8")
            proc_ok = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_mcast_rpf.py"), "--input", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_ok.returncode, 0)
            self.assertEqual(json.loads(proc_ok.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
