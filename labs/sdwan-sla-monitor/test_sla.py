from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import evaluate_sla as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestSlaMonitor(unittest.TestCase):
    def test_sample_input_reports_two_compliant_and_one_violated(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.evaluate_sla(payload)
        self.assertEqual(report["summary"]["total_tunnels"], 3)
        self.assertEqual(report["summary"]["compliant"], 2)
        self.assertEqual(report["summary"]["violated"], 1)
        violated = [e for e in report["evaluations"] if e["status"] == "violated"][0]
        self.assertEqual(len(violated["breaches"]), 3)

    def test_boundary_equal_to_threshold_is_compliant(self) -> None:
        payload = {
            "sla_classes": {"voice": {"max_latency_ms": 100, "max_jitter_ms": 20, "max_loss_pct": 1.0}},
            "tunnels": [
                {
                    "tunnel_id": "t1",
                    "sla_class": "voice",
                    "latency_ms": 100,
                    "jitter_ms": 20,
                    "loss_pct": 1.0,
                }
            ],
        }
        report = mod.evaluate_sla(payload)
        self.assertEqual(report["summary"]["compliant"], 1)
        self.assertEqual(report["summary"]["violated"], 0)

    def test_unknown_sla_class_records_error(self) -> None:
        payload = {
            "sla_classes": {},
            "tunnels": [{"tunnel_id": "t1", "sla_class": "missing", "latency_ms": 10, "jitter_ms": 1, "loss_pct": 0}],
        }
        report = mod.evaluate_sla(payload)
        self.assertEqual(report["summary"]["errors"], 1)
        self.assertEqual(report["evaluations"][0]["status"], "error")

    def test_out_of_range_loss_records_error(self) -> None:
        payload = {
            "sla_classes": {"voice": {"max_latency_ms": 100, "max_jitter_ms": 20, "max_loss_pct": 1.0}},
            "tunnels": [{"tunnel_id": "t1", "sla_class": "voice", "latency_ms": 10, "jitter_ms": 1, "loss_pct": 120.0}],
        }
        report = mod.evaluate_sla(payload)
        self.assertEqual(report["summary"]["errors"], 1)

    def test_invalid_payload_raises_value_error(self) -> None:
        with self.assertRaises(ValueError):
            mod.evaluate_sla({"sla_classes": [], "tunnels": []})

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 2)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stdout", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", str(SAMPLE_PATH), "--no-fail-on-breach"]), 0)
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_sla.json"]), 1)


if __name__ == "__main__":
    unittest.main()
