#!/usr/bin/env python3
"""Unit tests for multisite-replication-window."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import calc_replication_window  # noqa: E402


def _baseline_input() -> dict:
    return {
        "scenario_name": "UNIT-REPLICATION",
        "strict_initial_seed": True,
        "paths": [
            {
                "path_id": "ALPHA-TO-BETA-DCI",
                "source_site": "DC-ALPHA (Site 100)",
                "target_site": "DC-BETA (Site 200)",
                "available_goodput_mbps": 4000.0,
                "degraded_goodput_mbps": 2000.0,
                "rtt_ms": 8.0,
            }
        ],
        "workloads": [
            {
                "workload_id": "EUROFORGE-VM-SYNC",
                "path_id": "ALPHA-TO-BETA-DCI",
                "dataset_size": 2,
                "dataset_unit": "TiB",
                "daily_change_pct": 5.0,
                "compression_ratio": 1.25,
                "cycles_per_day": 24,
                "rpo_target_minutes": 10.0,
                "initial_seed_window_hours": 6.0,
                "tcp_window_kib": 1024,
                "parallel_streams": 4,
                "outage_hours": 1.0,
                "bandwidth_share_pct": 100.0,
            }
        ],
    }


class TestMultisiteReplicationWindow(unittest.TestCase):
    def test_baseline_passes_with_adequate_tcp_window_and_rpo(self) -> None:
        report = calc_replication_window.calc_replication_window(_baseline_input())
        self.assertEqual(report["status"], "PASS")
        wl = report["workload_results"][0]
        self.assertTrue(wl["windows"]["initial_seed_feasible"])
        self.assertTrue(wl["windows"]["incremental_rpo_feasible"])
        self.assertTrue(wl["windows"]["degraded_rpo_feasible"])
        self.assertEqual(wl["throughput_analysis"]["bottleneck"], "PATH_GOODPUT")
        self.assertFalse(wl["outage_recovery"]["divergent_backlog"])

    def test_bdp_tcp_window_bottleneck_and_strict_seed_toggle(self) -> None:
        data = _baseline_input()
        data["paths"][0]["rtt_ms"] = 40.0
        data["workloads"][0]["tcp_window_kib"] = 64
        data["workloads"][0]["parallel_streams"] = 4
        data["strict_initial_seed"] = False
        warn_report = calc_replication_window.calc_replication_window(data)
        self.assertEqual(warn_report["status"], "WARN")
        codes = {f["code"] for f in warn_report["findings"]}
        self.assertIn("TCP_WINDOW_BDP_BOTTLENECK", codes)
        self.assertIn("INITIAL_SEED_WINDOW_EXCEEDED", codes)

        data["strict_initial_seed"] = True
        fail_report = calc_replication_window.calc_replication_window(data)
        self.assertEqual(fail_report["status"], "FAIL")

    def test_divergent_outage_backlog_fails(self) -> None:
        data = _baseline_input()
        data["paths"][0]["available_goodput_mbps"] = 50.0
        data["paths"][0]["degraded_goodput_mbps"] = 25.0
        data["workloads"][0]["dataset_size"] = 10
        data["workloads"][0]["daily_change_pct"] = 20.0
        data["workloads"][0]["compression_ratio"] = 1.0
        data["workloads"][0]["outage_hours"] = 2.0
        report = calc_replication_window.calc_replication_window(data)
        self.assertEqual(report["status"], "FAIL")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DIVERGENT_CATCHUP_BACKLOG", codes)
        self.assertIsNone(report["workload_results"][0]["outage_recovery"]["catchup_hours"])

    def test_degraded_path_rpo_warning_when_normal_passes(self) -> None:
        data = _baseline_input()
        data["paths"][0]["available_goodput_mbps"] = 1000.0
        data["paths"][0]["degraded_goodput_mbps"] = 100.0
        data["workloads"][0]["dataset_size"] = 20
        data["workloads"][0]["daily_change_pct"] = 10.0
        data["workloads"][0]["compression_ratio"] = 1.0
        data["workloads"][0]["cycles_per_day"] = 24
        data["workloads"][0]["rpo_target_minutes"] = 20.0
        data["workloads"][0]["initial_seed_window_hours"] = 100.0
        data["workloads"][0]["outage_hours"] = 0.0
        report = calc_replication_window.calc_replication_window(data)
        self.assertEqual(report["status"], "WARN")
        codes = {f["code"] for f in report["findings"]}
        self.assertIn("DEGRADED_PATH_RPO_RISK", codes)

    def test_boundary_zero_daily_change_and_equal_bandwidth_split(self) -> None:
        data = _baseline_input()
        del data["workloads"][0]["bandwidth_share_pct"]
        wl2 = dict(data["workloads"][0])
        wl2["workload_id"] = "EUROFORGE-ARCHIVE"
        wl2["daily_change_pct"] = 0.0
        wl2["outage_hours"] = 0.0
        data["workloads"].append(wl2)

        report = calc_replication_window.calc_replication_window(data)
        self.assertEqual(report["status"], "PASS")
        self.assertEqual(report["workload_results"][0]["bandwidth_share_pct"], 50.0)
        self.assertEqual(report["workload_results"][1]["windows"]["incremental_cycle_minutes"], 0.0)
        self.assertEqual(report["workload_results"][1]["outage_recovery"]["catchup_hours"], 0.0)

    def test_missing_or_unknown_evidence_rejected(self) -> None:
        for mutator in (
            lambda d: d["paths"][0].pop("rtt_ms"),
            lambda d: d["workloads"][0].pop("tcp_window_kib"),
            lambda d: d["workloads"][0].update({"dataset_unit": "unknown"}),
            lambda d: d.update({"paths": []}),
        ):
            data = _baseline_input()
            mutator(data)
            with self.assertRaises(ValueError):
                calc_replication_window.calc_replication_window(data)

    def test_contradictory_inputs_rejected(self) -> None:
        wl2 = dict(_baseline_input()["workloads"][0])
        wl2["workload_id"] = "WL-2"
        wl2["bandwidth_share_pct"] = 60.0

        bad_cases = [
            lambda d: d["paths"][0].update({"degraded_goodput_mbps": 5000.0}),
            lambda d: d["workloads"][0].update({"path_id": "NON-EXISTENT-PATH"}),
            lambda d: d["workloads"][0].update({"compression_ratio": 0.5}),
            lambda d: d["workloads"][0].update({"daily_change_pct": 120.0}),
            lambda d: d["workloads"].append(wl2),  # 100 + 60 = 160% > 100%
            lambda d: d.update({"strict_initial_seed": "true"}),
        ]
        for mutator in bad_cases:
            data = _baseline_input()
            mutator(data)
            with self.assertRaises(ValueError):
                calc_replication_window.calc_replication_window(data)

    def test_cli_sample_input_and_error_exit_code(self) -> None:
        proc = subprocess.run(
            [
                sys.executable,
                "-B",
                str(LAB_DIR / "calc_replication_window.py"),
                "--input",
                str(LAB_DIR / "sample_input.json"),
            ],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 1)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["status"], "WARN")
        self.assertEqual(payload["device_tested"], 0)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad_file = Path(tmpdir) / "bad.json"
            bad_file.write_text('{"paths": [], "workloads": []}', encoding="utf-8")
            err_proc = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "calc_replication_window.py"), "--input", str(bad_file)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(err_proc.returncode, 2)
            self.assertEqual(json.loads(err_proc.stderr)["status"], "ERROR")


if __name__ == "__main__":
    unittest.main()
