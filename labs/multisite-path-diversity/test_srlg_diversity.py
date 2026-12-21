#!/usr/bin/env python3
"""Unit tests for multisite-path-diversity."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_srlg_diversity  # noqa: E402


def _diverse_baseline() -> dict:
    return {
        "fabric_name": "UNIT-EUROFORGE-DIVERSE",
        "require_srlg_disjoint_per_corridor": True,
        "require_carrier_diversity": True,
        "min_surviving_total_capacity_gbps": 20.0,
        "sites": [
            {"site_id": 100, "site_name": "DC-ALPHA"},
            {"site_id": 200, "site_name": "DC-BETA"},
            {"site_id": 300, "site_name": "DR-GAMMA"},
        ],
        "links": [
            {
                "link_id": "DCI-AB-01",
                "site_a": "DC-ALPHA",
                "site_b": "DC-BETA",
                "carrier": "DCI-CARRIER-A",
                "srlgs": ["SRLG-FIBER-NORTH"],
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-AB-02",
                "site_a": "DC-ALPHA",
                "site_b": "DC-BETA",
                "carrier": "DCI-CARRIER-B",
                "srlgs": ["SRLG-FIBER-SOUTH"],
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-AG-01",
                "site_a": "DC-ALPHA",
                "site_b": "DR-GAMMA",
                "carrier": "DCI-CARRIER-A",
                "srlgs": ["SRLG-FIBER-NORTH"],
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-AG-02",
                "site_a": "DC-ALPHA",
                "site_b": "DR-GAMMA",
                "carrier": "DCI-CARRIER-B",
                "srlgs": ["SRLG-FIBER-SOUTH"],
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-BG-01",
                "site_a": "DC-BETA",
                "site_b": "DR-GAMMA",
                "carrier": "DCI-CARRIER-A",
                "srlgs": ["SRLG-FIBER-NORTH"],
                "capacity_gbps": 10.0,
            },
            {
                "link_id": "DCI-BG-02",
                "site_a": "DC-BETA",
                "site_b": "DR-GAMMA",
                "carrier": "DCI-CARRIER-B",
                "srlgs": ["SRLG-FIBER-SOUTH"],
                "capacity_gbps": 10.0,
            },
        ],
    }


class TestMultisitePathDiversity(unittest.TestCase):
    def test_fully_diverse_mesh_passes_all_srlg_and_carrier_cuts(self) -> None:
        report = audit_srlg_diversity.audit_srlg_diversity(_diverse_baseline())
        self.assertEqual(report["status"], "PASS")
        self.assertTrue(report["summary"]["baseline_connected"])
        for sim in report["srlg_failure_simulations"]:
            self.assertTrue(sim["site_graph_connected"])
            self.assertEqual(sim["surviving_capacity_gbps"], 30.0)
        for corr in report["corridors"]:
            self.assertFalse(corr["hidden_single_srlg_spof"])

    def test_hidden_single_srlg_spof_detected_with_two_links_and_two_carriers(self) -> None:
        data = _diverse_baseline()
        # Force both DCI-AG links (on different carriers!) onto SRLG-SHARED-CONDUIT
        data["links"][2]["srlgs"] = ["SRLG-FIBER-NORTH", "SRLG-SHARED-CONDUIT"]
        data["links"][3]["srlgs"] = ["SRLG-FIBER-SOUTH", "SRLG-SHARED-CONDUIT"]
        report = audit_srlg_diversity.audit_srlg_diversity(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("CORRIDOR_HIDDEN_SINGLE_SRLG_SPOF", codes)
        ag_corridor = next(c for c in report["corridors"] if c["corridor"] == "DC-ALPHA <-> DR-GAMMA")
        self.assertEqual(ag_corridor["active_link_count"], 2)
        self.assertEqual(len(ag_corridor["carriers"]), 2)
        self.assertTrue(ag_corridor["hidden_single_srlg_spof"])
        self.assertEqual(ag_corridor["common_srlgs_across_all_links"], ["SRLG-SHARED-CONDUIT"])

    def test_global_srlg_partition_spof_isolates_site(self) -> None:
        data = _diverse_baseline()
        # Make DR-GAMMA reachable only via SRLG-FIBER-NORTH
        data["links"][3]["srlgs"] = ["SRLG-FIBER-NORTH"]
        data["links"][5]["srlgs"] = ["SRLG-FIBER-NORTH"]
        report = audit_srlg_diversity.audit_srlg_diversity(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("GLOBAL_SRLG_PARTITION_SPOF", codes)
        north_sim = next(s for s in report["srlg_failure_simulations"] if s["srlg"] == "SRLG-FIBER-NORTH")
        self.assertFalse(north_sim["site_graph_connected"])
        self.assertIn(["DR-GAMMA"], north_sim["components"])

    def test_admin_down_link_exposes_single_link_and_srlg_spof(self) -> None:
        data = _diverse_baseline()
        data["links"][5]["admin_up"] = False
        report = audit_srlg_diversity.audit_srlg_diversity(data)
        self.assertEqual(report["summary"]["inactive_link_count"], 1)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("CORRIDOR_SINGLE_LINK", codes)

    def test_boundary_two_sites_exact_min_surviving_capacity(self) -> None:
        data = {
            "fabric_name": "TWO-SITE-BOUNDARY",
            "min_surviving_total_capacity_gbps": 10.0,
            "sites": [
                {"site_id": 100, "site_name": "DC-ALPHA"},
                {"site_id": 200, "site_name": "DC-BETA"},
            ],
            "links": [
                {
                    "link_id": "L1",
                    "site_a": "DC-ALPHA",
                    "site_b": "DC-BETA",
                    "carrier": "DCI-CARRIER-A",
                    "srlgs": ["SRLG-FIBER-NORTH"],
                    "capacity_gbps": 10.0,
                },
                {
                    "link_id": "L2",
                    "site_a": "DC-ALPHA",
                    "site_b": "DC-BETA",
                    "carrier": "DCI-CARRIER-B",
                    "srlgs": ["SRLG-FIBER-SOUTH"],
                    "capacity_gbps": 10.0,
                },
            ],
        }
        report = audit_srlg_diversity.audit_srlg_diversity(data)
        self.assertEqual(report["status"], "PASS")

    def test_missing_or_unknown_srlg_carrier_rejected(self) -> None:
        for mutator in (
            lambda d: d["links"][0].pop("srlgs"),
            lambda d: d["links"][0].update({"srlgs": []}),
            lambda d: d["links"][0].update({"srlgs": ["unknown"]}),
            lambda d: d["links"][0].update({"carrier": "unknown"}),
        ):
            data = _diverse_baseline()
            mutator(data)
            with self.assertRaises(ValueError):
                audit_srlg_diversity.audit_srlg_diversity(data)

    def test_contradictory_topology_inputs_rejected(self) -> None:
        bad_cases = [
            lambda d: d["links"][0].update({"site_b": "DC-ALPHA"}),  # self-loop
            lambda d: d["links"][0].update({"site_b": "DC-UNKNOWN"}),  # unknown site
            lambda d: d["links"].append(dict(d["links"][0])),  # duplicate link_id
            lambda d: d["sites"].append({"site_id": 100, "site_name": "DC-DUP"}),  # dup site_id
            lambda d: d["links"][0].update({"capacity_gbps": 0}),
            lambda d: [lnk.update({"admin_up": False}) for lnk in d["links"]],
        ]
        for mutator in bad_cases:
            data = _diverse_baseline()
            mutator(data)
            with self.assertRaises(ValueError):
                audit_srlg_diversity.audit_srlg_diversity(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [
                sys.executable,
                "-B",
                str(LAB_DIR / "audit_srlg_diversity.py"),
                "--input",
                str(LAB_DIR / "sample_input.json"),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertEqual(payload["device_tested"], 0)
        codes = {f["code"] for f in payload["findings"]}
        self.assertIn("CORRIDOR_HIDDEN_SINGLE_SRLG_SPOF", codes)
        self.assertIn("GLOBAL_SRLG_PARTITION_SPOF", codes)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"sites": [], "links": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_srlg_diversity.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
