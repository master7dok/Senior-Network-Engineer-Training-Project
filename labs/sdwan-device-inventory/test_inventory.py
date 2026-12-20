from __future__ import annotations

import io
import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

import audit_inventory as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestDeviceInventoryAuditor(unittest.TestCase):
    def test_sample_input_detects_expected_findings(self) -> None:
        payload = mod.load_json(SAMPLE_PATH)
        report = mod.audit_inventory(payload)
        categories = {f["category"] for f in report["findings"]}
        self.assertEqual(report["summary"]["total_devices"], 6)
        self.assertIn("duplicate_system_ip", categories)
        self.assertIn("reachability", categories)
        self.assertIn("config_drift", categories)
        self.assertIn("version_below_baseline", categories)
        self.assertFalse(report["summary"]["compliant"])

    def test_healthy_inventory_is_compliant(self) -> None:
        payload = {
            "baseline": {"min_controller_version": "20.12.4", "min_edge_version": "17.12.3"},
            "devices": [
                {
                    "hostname": "mgr-01",
                    "personality": "vmanage",
                    "system_ip": "10.255.0.1",
                    "site_id": 100,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "20.12.4",
                    "uuid": "SIM-1",
                },
                {
                    "hostname": "edge-01",
                    "personality": "vedge",
                    "system_ip": "10.255.1.1",
                    "site_id": 1001,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "17.12.5",
                    "uuid": "SIM-2",
                },
            ],
        }
        report = mod.audit_inventory(payload)
        self.assertTrue(report["summary"]["compliant"])
        self.assertEqual(report["summary"]["findings_total"], 0)
        self.assertEqual(report["counts_by_personality"], {"vedge": 1, "vmanage": 1})

    def test_duplicate_uuid_flagged_critical(self) -> None:
        payload = {
            "devices": [
                {
                    "hostname": "edge-a",
                    "personality": "vedge",
                    "system_ip": "10.255.1.1",
                    "site_id": 10,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "17.12.3",
                    "uuid": "DUP-UUID-01",
                },
                {
                    "hostname": "edge-b",
                    "personality": "vedge",
                    "system_ip": "10.255.1.2",
                    "site_id": 11,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "17.12.3",
                    "uuid": "DUP-UUID-01",
                },
            ]
        }
        report = mod.audit_inventory(payload)
        dup_findings = [f for f in report["findings"] if f["category"] == "duplicate_uuid"]
        self.assertEqual(len(dup_findings), 1)
        self.assertEqual(dup_findings[0]["severity"], "critical")

    def test_invalid_ip_site_id_and_personality_handled_safely(self) -> None:
        payload = {
            "devices": [
                {
                    "hostname": "bad-01",
                    "personality": "unknown",
                    "system_ip": "10.255.1.1",
                    "site_id": 1,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "17.12.3",
                },
                {
                    "hostname": "bad-02",
                    "personality": "vedge",
                    "system_ip": "999.0.0.1",
                    "site_id": -5,
                    "reachability": "reachable",
                    "config_status": "In Sync",
                    "version": "not-a-ver",
                },
            ]
        }
        report = mod.audit_inventory(payload)
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("invalid_personality", cats)
        self.assertIn("invalid_system_ip", cats)
        self.assertIn("invalid_site_id", cats)
        self.assertIn("invalid_version", cats)

    def test_unreachable_controller_is_critical(self) -> None:
        payload = {
            "devices": [
                {
                    "hostname": "vsmart-02",
                    "personality": "vsmart",
                    "system_ip": "10.255.0.4",
                    "site_id": 100,
                    "reachability": "unreachable",
                    "config_status": "In Sync",
                    "version": "20.12.4",
                }
            ]
        }
        report = mod.audit_inventory(payload)
        self.assertEqual(report["findings"][0]["severity"], "critical")

    def test_cli_exit_codes_and_missing_file(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        parsed = json.loads(out.getvalue())
        self.assertEqual(parsed["evidence"], "Simulated evidence (Device tested: 0)")

        with patch("sys.stdout", new_callable=io.StringIO):
            rc_ok = mod.main(["--input", str(SAMPLE_PATH), "--no-fail-on-findings"])
        self.assertEqual(rc_ok, 0)

        with patch("sys.stderr", new_callable=io.StringIO):
            rc_missing = mod.main(["--input", "does_not_exist_12345.json"])
        self.assertEqual(rc_missing, 1)

    def test_malformed_json_payload_raises_value_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.audit_inventory({"devices": "not-a-list"})
        with tempfile.TemporaryDirectory() as tmp:
            bad_file = Path(tmp) / "bad.json"
            bad_file.write_text('{"devices": []', encoding="utf-8")
            with patch("sys.stderr", new_callable=io.StringIO):
                self.assertEqual(mod.main(["--input", str(bad_file)]), 1)


if __name__ == "__main__":
    unittest.main()
