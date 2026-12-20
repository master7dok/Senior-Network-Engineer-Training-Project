from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import reconcile_omp as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestOmpReconciler(unittest.TestCase):
    def test_sample_input_finds_missing_extra_and_mismatch(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.reconcile_omp(payload)
        self.assertFalse(report["summary"]["in_sync"])
        self.assertEqual(report["summary"]["missing_on_edge"], 1)
        self.assertEqual(report["summary"]["extra_on_edge"], 1)
        self.assertEqual(report["summary"]["status_mismatches"], 1)

    def test_identical_tables_are_in_sync(self) -> None:
        route = {
            "vpn": 10,
            "prefix": "10.1.0.0/16",
            "tloc_ip": "10.255.1.1",
            "color": "mpls",
            "status": "installed",
            "origin": "connected",
        }
        report = mod.reconcile_omp({"vsmart_routes": [route], "edge_routes": [route]})
        self.assertTrue(report["summary"]["in_sync"])
        self.assertEqual(report["summary"]["errors"], 0)

    def test_origin_mismatch_flagged(self) -> None:
        payload = {
            "vsmart_routes": [
                {"vpn": 10, "prefix": "10.1.0.0/16", "tloc_ip": "10.255.1.1", "color": "mpls", "status": "chosen", "origin": "bgp"}
            ],
            "edge_routes": [
                {"vpn": 10, "prefix": "10.1.0.0/16", "tloc_ip": "10.255.1.1", "color": "mpls", "status": "installed", "origin": "ospf"}
            ],
        }
        report = mod.reconcile_omp(payload)
        self.assertEqual(report["summary"]["status_mismatches"], 1)

    def test_invalid_prefix_and_tloc_captured_as_errors(self) -> None:
        payload = {
            "vsmart_routes": [
                {"vpn": 10, "prefix": "not-a-cidr", "tloc_ip": "10.255.1.1", "color": "mpls", "status": "chosen"}
            ],
            "edge_routes": [
                {"vpn": -1, "prefix": "10.1.0.0/16", "tloc_ip": "bad-ip", "color": "mpls", "status": "installed"}
            ],
        }
        report = mod.reconcile_omp(payload)
        self.assertEqual(report["summary"]["errors"], 2)
        self.assertFalse(report["summary"]["in_sync"])

    def test_non_list_raises_value_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.reconcile_omp({"vsmart_routes": "bad", "edge_routes": []})

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stdout", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", str(SAMPLE_PATH), "--no-fail-on-drift"]), 0)
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_omp.json"]), 1)


if __name__ == "__main__":
    unittest.main()
