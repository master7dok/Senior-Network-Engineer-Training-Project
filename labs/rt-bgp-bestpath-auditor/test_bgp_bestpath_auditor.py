#!/usr/bin/env python3
"""Unit tests for BGP Policy Hygiene & Cisco Steps 0-13 Best-Path Auditor."""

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

import audit_bgp_bestpath as abp  # noqa: E402


def make_clean_bgp_doc() -> dict:
    """Create a compliant BGP policy & best-path fixture."""
    return {
        "metadata": {"site": "test-bgp", "collected_utc": "2026-12-18T12:00:00Z"},
        "routers": [
            {
                "hostname": "edge-clean-01",
                "router_id": "192.0.2.1",
                "role": "edge_asbr",
                "local_asn": 65010,
                "bgp_config": {
                    "always_compare_med": False,
                    "deterministic_med": True,
                    "med_missing_as_worst": True,
                    "bestpath_as_path_ignore": False,
                    "bestpath_compare_routerid": False,
                    "maximum_paths_ebgp": 2,
                    "maximum_paths_ibgp": 2,
                    "suppress_inactive": True,
                    "rpki_rov_enabled": True,
                    "rpki_rov_drop_invalid": True,
                    "ebgp_next_hop_in_igp": False,
                    "prefer_tcp_ao": True,
                },
                "neighbors": [
                    {
                        "peer_ip": "198.51.100.1",
                        "peer_asn": 64496,
                        "session_type": "ebgp",
                        "ebgp_multihop": False,
                        "ttl_security_hops": 1,
                        "next_hop_self": False,
                        "next_hop_self_all": False,
                        "maximum_prefix": 100000,
                        "maximum_prefix_threshold_pct": 80,
                        "maximum_prefix_action": "restart",
                        "active_prefixes": 50000,
                        "tcp_ao_keychain": "AO-ISP-A",
                        "md5_auth": False,
                        "inbound_filter": "RM-IN",
                        "outbound_filter": "RM-OUT",
                        "inbound_filter_permissive": False,
                        "outbound_filter_permissive": False,
                        "rpki_rov_applied": True,
                    },
                    {
                        "peer_ip": "192.0.2.254",
                        "peer_asn": 65010,
                        "session_type": "ibgp",
                        "ebgp_multihop": False,
                        "ttl_security_hops": None,
                        "next_hop_self": True,
                        "next_hop_self_all": False,
                        "maximum_prefix": 200000,
                        "maximum_prefix_threshold_pct": 80,
                        "maximum_prefix_action": "teardown",
                        "active_prefixes": 80000,
                        "tcp_ao_keychain": "AO-IBGP",
                        "md5_auth": False,
                        "rpki_rov_applied": True,
                    },
                ],
                "bestpath_evaluations": [
                    {
                        "prefix": "203.0.113.0/24",
                        "paths": [
                            {
                                "path_id": "p1",
                                "peer_ip": "198.51.100.1",
                                "peer_router_id": "198.51.100.254",
                                "originator_id": None,
                                "cluster_list": [],
                                "path_type": "ebgp",
                                "next_hop": "198.51.100.1",
                                "next_hop_reachable": True,
                                "weight": 0,
                                "local_pref": 100,
                                "origination": "learned",
                                "as_path": [64496, 64500],
                                "origin": "IGP",
                                "med": 50,
                                "igp_metric_to_next_hop": 20,
                                "age_seconds": 3600,
                                "rpki_state": "valid",
                                "rib_failure": False,
                                "arrival_order": 1,
                            },
                            {
                                "path_id": "p2",
                                "peer_ip": "198.51.100.5",
                                "peer_router_id": "198.51.100.253",
                                "originator_id": None,
                                "cluster_list": [],
                                "path_type": "ebgp",
                                "next_hop": "198.51.100.5",
                                "next_hop_reachable": True,
                                "weight": 0,
                                "local_pref": 100,
                                "origination": "learned",
                                "as_path": [64496, 64500],
                                "origin": "IGP",
                                "med": 100,
                                "igp_metric_to_next_hop": 5,
                                "age_seconds": 7200,
                                "rpki_state": "valid",
                                "rib_failure": False,
                                "arrival_order": 2,
                            },
                        ],
                    }
                ],
            }
        ],
    }


class TestBgpBestpathAuditor(unittest.TestCase):
    """Verify BGP policy hygiene, Steps 0-13 best-path engine, MED traps, and CLI outputs."""

    def test_clean_bgp_baseline_exits_zero(self) -> None:
        report = abp.audit_bgp_bestpath(make_clean_bgp_doc())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertEqual(report.bestpath_decisions[0].winning_path_id, "p1")
        self.assertEqual(report.bestpath_decisions[0].winning_step_number, 6)

    def test_steps_0_to_13_tie_breakers_and_ecmp_count(self) -> None:
        doc = make_clean_bgp_doc()
        rtr = doc["routers"][0]
        # Verify Step 10 (oldest eBGP) -> Step 11 (Originator/Router ID) -> Step 12 (Cluster List) -> Step 13 (Peer IP)
        base_p = copy.deepcopy(rtr["bestpath_evaluations"][0]["paths"][0])
        p_a = copy.deepcopy(base_p)
        p_a.update({"path_id": "pa", "path_type": "ibgp", "med": 10, "originator_id": "192.0.2.10", "cluster_list": ["192.0.2.254", "192.0.2.253"], "peer_ip": "192.0.2.250"})
        p_b = copy.deepcopy(base_p)
        p_b.update({"path_id": "pb", "path_type": "ibgp", "med": 10, "originator_id": "192.0.2.10", "cluster_list": ["192.0.2.254"], "peer_ip": "192.0.2.251"})
        p_c = copy.deepcopy(base_p)
        p_c.update({"path_id": "pc", "path_type": "ibgp", "med": 10, "originator_id": "192.0.2.10", "cluster_list": ["192.0.2.254"], "peer_ip": "192.0.2.249"})
        rtr["bestpath_evaluations"][0]["paths"] = [p_a, p_b, p_c]

        report = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report.exit_code, 0)
        dec = report.bestpath_decisions[0]
        self.assertEqual(dec.winning_path_id, "pc")
        self.assertEqual(dec.winning_step_number, 13)
        self.assertEqual(dec.ecmp_multipath_count, 2)  # max_paths_ibgp=2

    def test_deterministic_med_vs_always_compare_med_and_order_flip(self) -> None:
        doc = make_clean_bgp_doc()
        rtr = doc["routers"][0]
        rtr["bgp_config"]["deterministic_med"] = False
        rtr["bgp_config"]["always_compare_med"] = False

        p_a = copy.deepcopy(rtr["bestpath_evaluations"][0]["paths"][0])
        p_a.update({"path_id": "p_a", "as_path": [64498, 64510], "med": 50, "igp_metric_to_next_hop": 30, "arrival_order": 1})
        p_b = copy.deepcopy(p_a)
        p_b.update({"path_id": "p_b", "peer_ip": "198.51.100.5", "as_path": [64499, 64510], "med": 100, "igp_metric_to_next_hop": 15, "arrival_order": 2})
        p_c = copy.deepcopy(p_a)
        p_c.update({"path_id": "p_c", "peer_ip": "198.51.100.9", "as_path": [64498, 64510], "med": 200, "igp_metric_to_next_hop": 5, "arrival_order": 3})
        rtr["bestpath_evaluations"][0]["paths"] = [p_a, p_b, p_c]

        report = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report.exit_code, 2)
        self.assertIn("BGP_NONDETERMINISTIC_MED_ORDER", {f.category for f in report.findings})
        self.assertTrue(report.bestpath_decisions[0].nondeterministic_med_risk)

        # Enabling deterministic_med resolves order flip and selects p_b cleanly
        rtr["bgp_config"]["deterministic_med"] = True
        report_det = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report_det.exit_code, 0)
        self.assertEqual(report_det.bestpath_decisions[0].winning_path_id, "p_b")

        # Enabling always_compare_med compares MED across AS 64498 and 64499 -> p_a (MED 50) wins
        rtr["bgp_config"]["deterministic_med"] = False
        rtr["bgp_config"]["always_compare_med"] = True
        report_always = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report_always.exit_code, 0)
        self.assertEqual(report_always.bestpath_decisions[0].winning_path_id, "p_a")

    def test_critical_policy_hygiene_gtsm_rfc8212_rpki_and_rib_failure(self) -> None:
        doc = make_clean_bgp_doc()
        rtr = doc["routers"][0]
        rtr["bgp_config"]["rpki_rov_drop_invalid"] = False
        rtr["bgp_config"]["suppress_inactive"] = False
        ebgp = rtr["neighbors"][0]
        ebgp["ebgp_multihop"] = True
        ebgp["ttl_security_hops"] = 2  # conflict
        ebgp["maximum_prefix"] = None
        ebgp["inbound_filter"] = None
        ebgp["outbound_filter"] = None
        ibgp = rtr["neighbors"][1]
        ibgp["next_hop_self"] = False

        p1 = rtr["bestpath_evaluations"][0]["paths"][0]
        p1["rpki_state"] = "invalid"
        p1["rib_failure"] = True

        report = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertTrue({
            "BGP_GTSM_MULTIHOP_CONFLICT",
            "BGP_MISSING_MAX_PREFIX",
            "RFC8212_MISSING_INBOUND_FILTER",
            "RFC8212_MISSING_OUTBOUND_FILTER",
            "BGP_MISSING_NEXT_HOP_SELF",
            "RPKI_INVALID_ROUTE_ACCEPTED",
            "BGP_RIB_FAILURE_ADVERTISED_UNINSTALLED",
        }.issubset(cats))

    def test_warning_only_boundary_threshold_and_nexthop_skip(self) -> None:
        doc = make_clean_bgp_doc()
        rtr = doc["routers"][0]
        ebgp = rtr["neighbors"][0]
        ebgp["active_prefixes"] = 80000  # exactly 80% threshold
        ebgp["maximum_prefix_action"] = "warning-only"
        ebgp["tcp_ao_keychain"] = None
        ebgp["md5_auth"] = True
        ebgp["ttl_security_hops"] = None

        rtr["bestpath_evaluations"][0]["paths"][0]["next_hop_reachable"] = False
        report = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual(report.bestpath_decisions[0].winning_path_id, "p2")
        self.assertIn("BGP_MAX_PREFIX_THRESHOLD_NEAR", {f.category for f in report.findings})
        self.assertIn("BGP_NEXTHOP_UNREACHABLE_SKIPPED", {f.category for f in report.findings})

    def test_bundled_fixture_evaluates_healthy_warn_critical_routers(self) -> None:
        doc = abp.load_input(LAB_DIR / "sample_input.json")
        report = abp.audit_bgp_bestpath(doc)
        self.assertEqual(report.routers_audited, 3)
        self.assertEqual(report.exit_code, 2)
        by_rtr = {r.hostname: r for r in report.router_summaries}
        self.assertEqual(by_rtr["edge-rtr-01"].status, "HEALTHY")
        self.assertEqual(by_rtr["edge-rtr-02"].status, "WARN")
        self.assertEqual(by_rtr["core-br-03"].status, "CRITICAL")

    def test_invalid_json_schema_and_cli_formats_and_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "corrupt.json"
            bad.write_text("{bad json", encoding="utf-8")
            with self.assertRaises(abp.BgpAuditInputError):
                abp.load_input(bad)

            # Boolean where int is expected must be rejected strictly
            bad_bool = make_clean_bgp_doc()
            bad_bool["routers"][0]["neighbors"][0]["maximum_prefix"] = True
            bad_bool_path = Path(tmp) / "bad_bool.json"
            bad_bool_path.write_text(json.dumps(bad_bool), encoding="utf-8")
            with self.assertRaises(abp.BgpAuditInputError):
                abp.load_input(bad_bool_path)

            proc_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bgp_bestpath.py"), "--input", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_bad.returncode, 2)

            md_path = Path(tmp) / "bgp_report.md"
            proc_md = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bgp_bestpath.py"), "--format", "md", "--out", str(md_path)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_md.returncode, 2)
            self.assertIn("BGP_NONDETERMINISTIC_MED_ORDER", md_path.read_text(encoding="utf-8"))

            clean_path = Path(tmp) / "clean.json"
            clean_path.write_text(json.dumps(make_clean_bgp_doc()), encoding="utf-8")
            proc_json = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_bgp_bestpath.py"), "--input", str(clean_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc_json.returncode, 0)
            self.assertEqual(json.loads(proc_json.stdout)["status"], "HEALTHY")


if __name__ == "__main__":
    unittest.main()
