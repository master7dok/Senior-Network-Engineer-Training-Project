from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import audit_certs as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestCertExpiryAuditor(unittest.TestCase):
    def test_sample_input_classifies_all_states(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.audit_certificates(payload)
        self.assertEqual(report["summary"]["total_certificates"], 4)
        self.assertEqual(report["summary"]["ok"], 1)
        self.assertEqual(report["summary"]["warning"], 1)
        self.assertEqual(report["summary"]["critical"], 1)
        self.assertEqual(report["summary"]["expired"], 1)

    def test_revoked_and_not_yet_valid_detected(self) -> None:
        payload = {
            "reference_date": "2026-12-19T00:00:00Z",
            "certificates": [
                {
                    "hostname": "edge-rev",
                    "serial": "SER1",
                    "not_before": "2025-01-01T00:00:00Z",
                    "not_after": "2028-01-01T00:00:00Z",
                    "status": "revoked",
                },
                {
                    "hostname": "edge-future",
                    "serial": "SER2",
                    "not_before": "2027-01-01T00:00:00Z",
                    "not_after": "2029-01-01T00:00:00Z",
                    "status": "installed",
                },
            ],
        }
        report = mod.audit_certificates(payload)
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("cert_revoked", cats)
        self.assertIn("cert_not_yet_valid", cats)

    def test_duplicate_serial_flagged(self) -> None:
        payload = {
            "reference_date": "2026-12-19T00:00:00Z",
            "certificates": [
                {"hostname": "a", "serial": "abc123", "not_after": "2028-01-01T00:00:00Z"},
                {"hostname": "b", "serial": "ABC123", "not_after": "2028-01-01T00:00:00Z"},
            ],
        }
        report = mod.audit_certificates(payload)
        self.assertTrue(any(f["category"] == "duplicate_serial" for f in report["findings"]))

    def test_invalid_date_handled_gracefully(self) -> None:
        payload = {
            "reference_date": "2026-12-19T00:00:00Z",
            "certificates": [{"hostname": "bad-date", "serial": "XYZ", "not_after": "not-a-date"}],
        }
        report = mod.audit_certificates(payload)
        self.assertEqual(report["certificates"][0]["state"], "invalid")
        self.assertEqual(report["findings"][0]["category"], "invalid_date")

    def test_invalid_thresholds_raise_value_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.audit_certificates({"thresholds": {"warning_days": 5, "critical_days": 20}, "certificates": []})

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "no_such_certs.json"]), 1)


if __name__ == "__main__":
    unittest.main()
