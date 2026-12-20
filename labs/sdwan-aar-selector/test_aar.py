from __future__ import annotations

import io
import json
from pathlib import Path
import unittest
from unittest.mock import patch

import select_aar_path as mod


SAMPLE_PATH = Path(__file__).with_name("sample_input.json")


class TestAarPathSelector(unittest.TestCase):
    def test_sample_input_fails_over_voice_and_keeps_erp_on_mpls(self) -> None:
        with SAMPLE_PATH.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = mod.select_aar_paths(payload)
        by_flow = {d["flow"]: d for d in report["decisions"]}
        self.assertEqual(by_flow["voip-rtp"]["action"], "forward-backup")
        self.assertEqual(by_flow["voip-rtp"]["selected_color"], "biz-internet")
        self.assertEqual(by_flow["sap-erp"]["action"], "forward-preferred")
        self.assertEqual(by_flow["sap-erp"]["selected_color"], "mpls")

    def test_strict_drop_when_no_tunnel_meets_sla(self) -> None:
        payload = {
            "sla_classes": {"voice": {"max_latency_ms": 50, "max_jitter_ms": 5, "max_loss_pct": 0.1}},
            "tunnels": [{"tunnel_id": "t1", "color": "mpls", "state": "up", "latency_ms": 120, "jitter_ms": 20, "loss_pct": 1.0}],
            "flows": [{"name": "voip", "sla_class": "voice", "preferred_colors": ["mpls"], "fallback_action": "strict-drop"}],
        }
        report = mod.select_aar_paths(payload)
        self.assertEqual(report["decisions"][0]["action"], "drop")
        self.assertFalse(report["decisions"][0]["sla_met"])

    def test_best_of_worst_selects_least_degraded_tunnel(self) -> None:
        payload = {
            "sla_classes": {"app": {"max_latency_ms": 50, "max_jitter_ms": 10, "max_loss_pct": 1.0}},
            "tunnels": [
                {"tunnel_id": "bad", "color": "mpls", "state": "up", "latency_ms": 250, "jitter_ms": 60, "loss_pct": 5.0},
                {"tunnel_id": "less-bad", "color": "biz-internet", "state": "up", "latency_ms": 70, "jitter_ms": 12, "loss_pct": 1.2},
            ],
            "flows": [{"name": "erp", "sla_class": "app", "preferred_colors": ["mpls"], "fallback_action": "best-of-worst"}],
        }
        report = mod.select_aar_paths(payload)
        self.assertEqual(report["decisions"][0]["action"], "forward-degraded")
        self.assertEqual(report["decisions"][0]["selected_tunnel"], "less-bad")

    def test_down_tunnels_are_never_selected(self) -> None:
        payload = {
            "sla_classes": {"app": {"max_latency_ms": 100, "max_jitter_ms": 20, "max_loss_pct": 1.0}},
            "tunnels": [{"tunnel_id": "t-down", "color": "mpls", "state": "down", "latency_ms": 10, "jitter_ms": 1, "loss_pct": 0.0}],
            "flows": [{"name": "app1", "sla_class": "app", "preferred_colors": ["mpls"], "fallback_action": "last-resort"}],
        }
        report = mod.select_aar_paths(payload)
        self.assertEqual(report["decisions"][0]["action"], "drop")

    def test_unknown_sla_class_and_invalid_payload(self) -> None:
        with self.assertRaises(ValueError):
            mod.select_aar_paths({"sla_classes": {}, "tunnels": "bad", "flows": []})
        report = mod.select_aar_paths({
            "sla_classes": {},
            "tunnels": [],
            "flows": [{"name": "f1", "sla_class": "missing"}],
        })
        self.assertEqual(report["decisions"][0]["action"], "error")

    def test_cli_exit_codes(self) -> None:
        with patch("sys.stdout", new_callable=io.StringIO) as out:
            rc = mod.main(["--input", str(SAMPLE_PATH)])
        self.assertEqual(rc, 0)
        self.assertEqual(json.loads(out.getvalue())["evidence"], "Simulated evidence (Device tested: 0)")
        with patch("sys.stderr", new_callable=io.StringIO):
            self.assertEqual(mod.main(["--input", "missing_aar.json"]), 1)


if __name__ == "__main__":
    unittest.main()
