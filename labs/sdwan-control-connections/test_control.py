from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import check_control as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestControlConnectionsChecker(unittest.TestCase):
    def test_sample_input_reports_degraded_branch(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.check_control_connections(payload)
        self.assertEqual(report["summary"]["total_devices"], 2)
        self.assertEqual(report["summary"]["healthy_devices"], 1)
        categories = {f["category"] for f in report["findings"]}
        self.assertIn("insufficient_vsmart", categories)
        self.assertIn("insufficient_vmanage", categories)
        self.assertIn("connection_not_up", categories)

    def test_duplicate_color_to_same_vsmart_counts_as_one_unique_controller(self) -> None:
        payload = {
            "policy": {"min_vsmart_up": 2, "min_vmanage_up": 1},
            "devices": [
                {
                    "hostname": "edge-01",
                    "connections": [
                        {"peer_type": "vsmart", "peer_system_ip": "10.255.0.3", "protocol": "dtls", "state": "up"},
                        {"peer_type": "vsmart", "peer_system_ip": "10.255.0.3", "protocol": "dtls", "state": "up"},
                        {"peer_type": "vmanage", "peer_system_ip": "10.255.0.1", "protocol": "dtls", "state": "up"},
                    ],
                }
            ],
        }
        report = mod.check_control_connections(payload)
        self.assertEqual(report["device_reports"][0]["unique_vsmart_up"], 1)
        self.assertFalse(report["device_reports"][0]["healthy"])

    def test_disallowed_protocol_flagged(self) -> None:
        payload = {
            "policy": {"min_vsmart_up": 1, "min_vmanage_up": 0, "allowed_protocols": ["dtls"]},
            "devices": [
                {
                    "hostname": "edge-02",
                    "connections": [
                        {"peer_type": "vsmart", "peer_system_ip": "10.255.0.3", "protocol": "plaintext", "state": "up"}
                    ],
                }
            ],
        }
        report = mod.check_control_connections(payload)
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("disallowed_protocol", cats)

    def test_empty_connections_triggers_critical(self) -> None:
        payload = {"devices": [{"hostname": "edge-isolated", "connections": []}]}
        report = mod.check_control_connections(payload)
        self.assertEqual(report["summary"]["critical_findings"], 2)

    def test_invalid_schema_raises_or_records_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.check_control_connections({"devices": "bad"})
        report = mod.check_control_connections({"devices": [{"hostname": "edge-x", "connections": "bad"}]})
        self.assertEqual(report["findings"][0]["category"], "schema_error")

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_control.json"]), 1)


if __name__ == "__main__":
    unittest.main()
