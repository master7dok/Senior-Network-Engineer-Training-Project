from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import analyze_bfd as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestBfdAnalyzer(unittest.TestCase):
    def test_sample_input_reports_down_flapping_and_degraded_mesh(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.analyze_bfd(payload)
        self.assertEqual(report["summary"]["total_sessions"], 4)
        self.assertEqual(report["summary"]["up_sessions"], 3)
        self.assertEqual(report["summary"]["flapping_sessions"], 2)
        self.assertEqual(report["summary"]["healthy_pct"], 75.0)
        cats = {f["category"] for f in report["findings"]}
        self.assertIn("session_down", cats)
        self.assertIn("session_flapping", cats)
        self.assertIn("mesh_degraded", cats)

    def test_all_sessions_up_and_stable(self) -> None:
        payload = {
            "sessions": [
                {
                    "system_ip": "10.255.1.1",
                    "remote_system_ip": "10.255.2.1",
                    "local_color": "mpls",
                    "remote_color": "mpls",
                    "state": "up",
                    "transitions": 0,
                    "hello_interval_ms": 1000,
                    "detect_multiplier": 7,
                }
            ]
        }
        report = mod.analyze_bfd(payload)
        self.assertEqual(report["summary"]["healthy_pct"], 100.0)
        self.assertEqual(report["findings"], [])

    def test_aggressive_timer_flagged(self) -> None:
        payload = {
            "sessions": [
                {
                    "system_ip": "10.255.1.1",
                    "remote_system_ip": "10.255.2.1",
                    "local_color": "mpls",
                    "remote_color": "mpls",
                    "state": "up",
                    "transitions": 0,
                    "hello_interval_ms": 100,
                    "detect_multiplier": 3,
                }
            ]
        }
        report = mod.analyze_bfd(payload)
        self.assertEqual(report["findings"][0]["category"], "aggressive_timer")

    def test_empty_sessions_returns_100_pct(self) -> None:
        report = mod.analyze_bfd({"sessions": []})
        self.assertEqual(report["summary"]["total_sessions"], 0)
        self.assertEqual(report["summary"]["healthy_pct"], 100.0)

    def test_invalid_schema_raises_value_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.analyze_bfd({"sessions": "not-a-list"})

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_bfd.json"]), 1)


if __name__ == "__main__":
    unittest.main()
