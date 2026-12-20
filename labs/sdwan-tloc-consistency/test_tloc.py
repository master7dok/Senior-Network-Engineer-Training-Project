from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import check_tloc as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestTlocConsistency(unittest.TestCase):
    def test_sample_input_detects_collision_and_invalid_fields(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.check_tlocs(payload)
        cats = {f["category"] for f in report["findings"]}
        self.assertFalse(report["summary"]["consistent"])
        self.assertIn("duplicate_tloc_tuple", cats)
        self.assertIn("invalid_color", cats)
        self.assertIn("invalid_encap", cats)
        self.assertIn("invalid_port", cats)
        self.assertIn("inactive_tloc", cats)

    def test_clean_dual_color_tlocs_pass(self) -> None:
        payload = {
            "tlocs": [
                {
                    "hostname": "edge-01",
                    "site_id": 100,
                    "system_ip": "10.255.1.1",
                    "color": "mpls",
                    "encap": "ipsec",
                    "private_ip": "10.1.0.2",
                    "private_port": 12346,
                    "public_ip": "10.1.0.2",
                    "public_port": 12346,
                    "status": "installed",
                },
                {
                    "hostname": "edge-01",
                    "site_id": 100,
                    "system_ip": "10.255.1.1",
                    "color": "biz-internet",
                    "encap": "ipsec",
                    "private_ip": "192.168.1.2",
                    "private_port": 12346,
                    "public_ip": "198.51.100.2",
                    "public_port": 12346,
                    "status": "installed",
                },
            ]
        }
        report = mod.check_tlocs(payload)
        self.assertTrue(report["summary"]["consistent"])
        self.assertEqual(report["summary"]["unique_tuples"], 2)

    def test_invalid_ips_detected(self) -> None:
        payload = {
            "tlocs": [
                {
                    "hostname": "edge-bad",
                    "system_ip": "bad",
                    "color": "mpls",
                    "encap": "ipsec",
                    "private_ip": "999.1.1.1",
                    "private_port": 12346,
                    "public_ip": "198.51.100.1",
                    "public_port": 12346,
                    "status": "installed",
                }
            ]
        }
        report = mod.check_tlocs(payload)
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("invalid_system_ip", cats)
        self.assertIn("invalid_endpoint_ip", cats)

    def test_schema_error_handled(self) -> None:
        with self.assertRaises(ValueError):
            mod.check_tlocs({"tlocs": "not-a-list"})
        report = mod.check_tlocs({"tlocs": ["bad-entry"]})
        self.assertEqual(report["findings"][0]["category"], "schema_error")

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_tloc.json"]), 1)


if __name__ == "__main__":
    unittest.main()
