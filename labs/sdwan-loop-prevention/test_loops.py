#!/usr/bin/env python3
"""Unit tests for sdwan-loop-prevention."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import detect_loops  # noqa: E402


def _clean_fixture() -> dict:
    return {
        "sites": [
            {"site_id": 100, "name": "HUB-1"},
            {"site_id": 200, "name": "BRANCH-1"},
        ],
        "edges": [
            {
                "site_id": 100,
                "system_ip": "192.0.2.1",
                "bgp_as_override": False,
                "bgp_soo_enabled": True,
                "ospf_redistributed": False,
                "ospf_tag_filter": True,
            },
            {
                "site_id": 200,
                "system_ip": "192.0.2.10",
                "bgp_as_override": True,
                "bgp_soo_enabled": True,
                "ospf_redistributed": True,
                "ospf_tag_filter": True,
            },
        ],
        "redistribution_rules": [
            {"site_id": 200, "from_protocol": "omp", "to_protocol": "ospf", "tag_filter_enabled": True, "omp_tag": 200},
            {"site_id": 200, "from_protocol": "ospf", "to_protocol": "omp", "tag_filter_enabled": True, "omp_tag": 200},
        ],
        "prefixes": [
            {
                "prefix": "10.200.0.0/24",
                "origin_site": 200,
                "origin_system_ip": "192.0.2.10",
                "seen_on": [
                    {"site_id": 100, "system_ip": "192.0.2.1", "learned_from": "omp", "via_site_id": 200}
                ],
            }
        ],
        "advertisement_graph": [
            {"from": "site200:ospf", "to": "site200:omp"},
            {"from": "site200:omp", "to": "site100:omp"},
        ],
    }


class TestLoopPrevention(unittest.TestCase):
    def test_clean_topology_passes(self) -> None:
        report = detect_loops.analyze_loops(_clean_fixture())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["total_findings"], 0)
        self.assertTrue(report["simulated_evidence"])
        self.assertEqual(report["device_tested"], 0)

    def test_mutual_redistribution_missing_tag_detected(self) -> None:
        data = _clean_fixture()
        data["redistribution_rules"][0]["tag_filter_enabled"] = False
        report = detect_loops.analyze_loops(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertEqual(report["status"], "FAIL")
        self.assertIn("MUTUAL_REDISTRIBUTION_NO_TAG", codes)

    def test_omp_origin_reflection_detected(self) -> None:
        data = _clean_fixture()
        data["prefixes"][0]["seen_on"].append(
            {"site_id": 200, "system_ip": "192.0.2.11", "learned_from": "ospf", "via_site_id": 100}
        )
        report = detect_loops.analyze_loops(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("OMP_ORIGIN_LOOP_REFLECTION", codes)

    def test_directed_cycle_detected(self) -> None:
        data = _clean_fixture()
        data["advertisement_graph"].append({"from": "site100:omp", "to": "site200:ospf"})
        report = detect_loops.analyze_loops(data)
        self.assertEqual(report["summary"]["cycles_found"], 1)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ADVERTISEMENT_CYCLE_DETECTED", codes)

    def test_bgp_as_override_and_duplicate_site_id(self) -> None:
        data = _clean_fixture()
        data["sites"].append({"site_id": 200, "name": "BRANCH-ROGUE"})
        data["edges"][1]["bgp_soo_enabled"] = False
        report = detect_loops.analyze_loops(data)
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DUPLICATE_SITE_ID", codes)
        self.assertIn("BGP_AS_OVERRIDE_WITHOUT_SOO", codes)

    def test_invalid_input_raises(self) -> None:
        with self.assertRaises(ValueError):
            detect_loops.analyze_loops({"sites": []})

    def test_sample_fixture_cli_execution(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "detect_loops.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "FAIL")
        self.assertGreaterEqual(payload["summary"]["total_findings"], 5)


if __name__ == "__main__":
    unittest.main()
