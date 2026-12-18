#!/usr/bin/env python3
"""Unit tests for End-to-End Packet Path Tracer."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import trace_e2e_path as tep  # noqa: E402


class E2EPacketTracerTests(unittest.TestCase):
    def setUp(self) -> None:
        self.clean_doc = json.loads((LAB_DIR / "hybrid_topology.json").read_text(encoding="utf-8"))

    def test_clean_hybrid_trace_passes(self) -> None:
        events = tep.trace_path(self.clean_doc)
        self.assertEqual(tep.exit_code_for(events), 0)
        self.assertTrue(all(e.status == "OK" for e in events))

    def test_detects_missing_mss_clamp_and_tgw_appliance_mode(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["hops"][1]["tcp_mss_clamp"] = 1460
        doc["hops"][2]["appliance_mode"] = False
        codes = {e.code for e in tep.trace_path(doc)}
        self.assertIn("PMTUD_BLACKHOLE_MISSING_MSS_CLAMP", codes)
        self.assertIn("AWS_TGW_ASYMMETRIC_AZ_DROP", codes)

    def test_detects_f5_triangle_and_anycast_ecmp_split(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["hops"][3]["ecmp_hash"] = "per-packet"
        doc["hops"][4]["snat"] = "none"
        codes = {e.code for e in tep.trace_path(doc)}
        self.assertIn("ANYCAST_PER_PACKET_ECMP_SPLIT", codes)
        self.assertIn("F5_ONEARM_TRIANGLE_DROP", codes)

    def test_detects_cilium_rp_filter_and_etp_cluster_warning(self) -> None:
        doc = copy.deepcopy(self.clean_doc)
        doc["hops"][5]["service_etp"] = "Cluster"
        events_warn = tep.trace_path(doc)
        self.assertEqual(tep.exit_code_for(events_warn), 1)
        self.assertIn("ETP_CLUSTER_HIDES_CLIENT_IP", {e.code for e in events_warn})

        doc["hops"][5]["rp_filter"] = 1
        events_drop = tep.trace_path(doc)
        self.assertEqual(tep.exit_code_for(events_drop), 2)
        self.assertIn("CILIUM_STRICT_RP_FILTER_DROP", {e.code for e in events_drop})

    def test_cli_outputs_and_exit_codes(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "trace_e2e_path.py"), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 0)

        broken = copy.deepcopy(self.clean_doc)
        broken["hops"][2]["appliance_mode"] = False
        with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as tf:
            json.dump(broken, tf)
            tmp_path = tf.name
        try:
            proc2 = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "trace_e2e_path.py"), tmp_path, "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(proc2.returncode, 2)
        finally:
            Path(tmp_path).unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
