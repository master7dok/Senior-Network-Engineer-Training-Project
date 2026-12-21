#!/usr/bin/env python3
"""Unit tests for aci-vlan-pool-auditor."""

from __future__ import annotations

import copy
import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import audit_vlan_pools  # noqa: E402


def _baseline_input() -> dict:
    return json.loads((LAB_DIR / "sample_input.json").read_text(encoding="utf-8"))


class TestAciVlanPoolAuditor(unittest.TestCase):
    def test_baseline_euroforge_vlan_pools_pass(self) -> None:
        report = audit_vlan_pools.audit_vlan_pools(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["summary"]["pool_count"], 3)
        self.assertEqual(report["summary"]["encaps_valid"], 4)
        self.assertEqual(report["findings"], [])

    def test_shared_domain_overlapping_pools_fail(self) -> None:
        data = _baseline_input()
        data["vlan_pools"].append(
            {
                "pool_name": "VP-PHYS-EXTRA",
                "alloc_mode": "static",
                "domains": ["PHYS-DOM-PROD"],
                "ranges": [{"from_vlan": 115, "to_vlan": 130}],
            }
        )
        report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(report["status"], "FAIL")
        self.assertEqual(report["findings"][0]["code"], "CROSS_POOL_SHARED_DOMAIN_OVERLAP")

    def test_infra_vlan_3967_pool_and_encap_collision_fail(self) -> None:
        data = _baseline_input()
        data["vlan_pools"][2]["ranges"] = [{"from_vlan": 3960, "to_vlan": 3970}]
        data["epg_encaps"].append(
            {"epg": "EPG-BAD-INFRA", "domain": "L3DOM-WAN-BGP", "vlan": 3967, "binding_mode": "static"}
        )
        report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("INFRA_VLAN_POOL_COLLISION", codes)
        self.assertIn("INFRA_VLAN_ENCAP_COLLISION", codes)

    def test_out_of_range_and_inverted_ranges_fail(self) -> None:
        data = _baseline_input()
        data["vlan_pools"][0]["ranges"].extend(
            [
                {"from_vlan": 0, "to_vlan": 10},
                {"from_vlan": 4090, "to_vlan": 4095},
                {"from_vlan": 250, "to_vlan": 240},
            ]
        )
        data["epg_encaps"].append({"epg": "EPG-OOR", "domain": "PHYS-DOM-PROD", "vlan": 5000, "binding_mode": "static"})
        report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("VLAN_OUT_OF_RANGE", codes)
        self.assertIn("INVERTED_VLAN_RANGE", codes)

    def test_missing_encap_in_pool_and_static_vs_dynamic_mismatch_fail(self) -> None:
        data = _baseline_input()
        data["epg_encaps"][0]["vlan"] = 199  # not in 101-120
        data["epg_encaps"][1]["binding_mode"] = "dynamic"  # static pool mismatch
        report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("ENCAP_NOT_IN_DOMAIN_POOL", codes)
        self.assertIn("ENCAP_ALLOC_MODE_MISMATCH", codes)

    def test_boundary_edge_vlans_2_and_4093_pass_while_1_warns(self) -> None:
        data = _baseline_input()
        data["vlan_pools"][0]["ranges"] = [{"from_vlan": 2, "to_vlan": 4093}]
        # Keep 3967 out by splitting around infra_vlan
        data["vlan_pools"][0]["ranges"] = [
            {"from_vlan": 2, "to_vlan": 500},
            {"from_vlan": 4000, "to_vlan": 4093},
        ]
        data["epg_encaps"] = [{"epg": "EPG-EDGE", "domain": "PHYS-DOM-PROD", "vlan": 2, "binding_mode": "static"}]
        ok_report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(ok_report["status"], "PASS")

        data["vlan_pools"][0]["ranges"][0]["from_vlan"] = 1
        warn_report = audit_vlan_pools.audit_vlan_pools(data)
        self.assertEqual(warn_report["status"], "WARN")
        self.assertEqual(warn_report["findings"][0]["code"], "RESERVED_EDGE_VLAN_INCLUDED")

    def test_missing_or_unknown_fields_raise_value_error(self) -> None:
        for mutator in (
            lambda d: d.pop("vlan_pools"),
            lambda d: d["vlan_pools"][0].update({"alloc_mode": "hybrid"}),
            lambda d: d["vlan_pools"][0].update({"domains": []}),
            lambda d: d["epg_encaps"][0].update({"domain": "unknown"}),
            lambda d: d.update({"infra_vlan": 5000}),
        ):
            data = copy.deepcopy(_baseline_input())
            mutator(data)
            with self.assertRaises(ValueError):
                audit_vlan_pools.audit_vlan_pools(data)

    def test_contradictory_duplicate_pool_and_cli_execution(self) -> None:
        data = _baseline_input()
        data["vlan_pools"].append(copy.deepcopy(data["vlan_pools"][0]))
        with self.assertRaises(ValueError):
            audit_vlan_pools.audit_vlan_pools(data)

        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "audit_vlan_pools.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "PASS")
        self.assertEqual(payload["device_tested"], 0)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"vlan_pools": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "audit_vlan_pools.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
