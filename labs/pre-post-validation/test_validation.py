#!/usr/bin/env python3
"""Unit tests for Maintenance Change Gate pre-vs-post validator."""

from __future__ import annotations

import copy
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import validator as val  # noqa: E402


def make_healthy_pair() -> tuple[dict, dict]:
    """Return matching clean pre_state and post_state snapshots."""
    state = {
        "change_id": "CHG-TEST-100",
        "devices": [
            {
                "hostname": "core-01",
                "vendor": "cisco_iosxe",
                "bgp": {"established_peers": 4},
                "ospf": {"full_neighbors": 4},
                "lacp_bundles": [{"bundle_name": "Po1", "configured_members": 4, "bundled_members": 4}],
                "optics": [{"interface": "Twe1/0/1", "rx_dbm": -5.2, "tx_dbm": -2.0}],
                "stp_instances": [{"instance_id": "VLAN0100", "root_bridge_id": "4096.0050.56ab.0100"}],
            }
        ],
    }
    return copy.deepcopy(state), copy.deepcopy(state)


class TestPrePostValidation(unittest.TestCase):
    """Verify GO vs ROLLBACK_ABORT gates, optical thresholds, malformed input, and CLI codes."""

    def test_clean_post_state_emits_go(self) -> None:
        pre, post = make_healthy_pair()
        res = val.evaluate_change_gate(pre, post)
        self.assertEqual(res.decision, "GO")
        self.assertEqual(res.abort_count, 0)
        self.assertEqual(res.warning_count, 0)
        self.assertEqual(res.pass_count, 5)

    def test_optical_warning_keeps_go_while_abort_triggers_rollback(self) -> None:
        pre, post = make_healthy_pair()
        # -12.0 dBm exact warning boundary -> WARN + GO
        post["devices"][0]["optics"][0]["rx_dbm"] = -12.0
        res_warn = val.evaluate_change_gate(pre, post)
        self.assertEqual(res_warn.decision, "GO")
        self.assertEqual(res_warn.warning_count, 1)
        self.assertEqual(res_warn.abort_count, 0)

        # -18.0 dBm exact abort boundary -> ABORT + ROLLBACK_ABORT
        post["devices"][0]["optics"][0]["rx_dbm"] = -18.0
        res_abort = val.evaluate_change_gate(pre, post)
        self.assertEqual(res_abort.decision, "ROLLBACK_ABORT")
        self.assertEqual(res_abort.abort_count, 1)

        # LOS (null) -> ABORT
        post["devices"][0]["optics"][0]["rx_dbm"] = None
        res_los = val.evaluate_change_gate(pre, post)
        self.assertEqual(res_los.decision, "ROLLBACK_ABORT")

    def test_bgp_ospf_lacp_and_stp_root_failures_trigger_rollback_abort(self) -> None:
        pre, post = make_healthy_pair()
        post["devices"][0]["bgp"]["established_peers"] = 3
        post["devices"][0]["ospf"]["full_neighbors"] = 2
        post["devices"][0]["lacp_bundles"][0]["bundled_members"] = 3
        post["devices"][0]["stp_instances"][0]["root_bridge_id"] = "32768.0000.5e00.5301"

        res = val.evaluate_change_gate(pre, post)
        self.assertEqual(res.decision, "ROLLBACK_ABORT")
        self.assertEqual(res.abort_count, 4)
        aborted_checks = {d.check for d in res.diff if d.gate_status == "ABORT"}
        self.assertEqual(
            aborted_checks,
            {"BGP_ESTABLISHED_PEERS", "OSPF_FULL_NEIGHBORS", "LACP_BUNDLED_MEMBERS", "STP_ROOT_BRIDGE"},
        )

    def test_missing_post_device_triggers_abort(self) -> None:
        pre, post = make_healthy_pair()
        post["devices"] = [{"hostname": "other-dev", "vendor": "pan_os", "bgp": {"established_peers": 0}, "ospf": {"full_neighbors": 0}, "lacp_bundles": [], "optics": [], "stp_instances": []}]
        res = val.evaluate_change_gate(pre, post)
        self.assertEqual(res.decision, "ROLLBACK_ABORT")
        self.assertTrue(any(d.check == "DEVICE_REACHABILITY" and d.gate_status == "ABORT" for d in res.diff))

    def test_bundled_fixtures_abort_on_seeded_degradations(self) -> None:
        pre = val.load_state_snapshot(LAB_DIR / "pre_state.json", "pre_state")
        post = val.load_state_snapshot(LAB_DIR / "post_state.json", "post_state")
        res = val.evaluate_change_gate(pre, post)

        self.assertEqual(res.decision, "ROLLBACK_ABORT")
        self.assertEqual(res.devices_checked, 4)
        self.assertEqual(res.warning_count, 1)  # dc1-core-sw-01 -13.4 dBm
        self.assertEqual(res.abort_count, 5)  # ospf, lacp, stp on dist-sw-02 + bgp, optic on edge-fw-01

    def test_malformed_json_and_bad_thresholds_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("[1, 2, 3]", encoding="utf-8")
            with self.assertRaises(val.ValidationInputError):
                val.load_state_snapshot(bad, "pre_state")

        pre, post = make_healthy_pair()
        with self.assertRaises(val.ValidationInputError):
            val.evaluate_change_gate(pre, post, optic_warn_dbm=-18.0, optic_abort_dbm=-12.0)

    def test_cli_exit_codes_go_vs_rollback_vs_error(self) -> None:
        script = LAB_DIR / "validator.py"
        # Bundled fixtures -> ROLLBACK_ABORT -> exit code 2
        res_abort = subprocess.run(
            [sys.executable, str(script), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_abort.returncode, 2)
        payload = json.loads(res_abort.stdout)
        self.assertEqual(payload["decision"], "ROLLBACK_ABORT")

        # Missing file -> exit code 1
        res_err = subprocess.run(
            [sys.executable, str(script), "--pre", str(LAB_DIR / "missing.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_err.returncode, 1)

        # Clean GO and GO-with-warning + --strict-warnings
        pre, post = make_healthy_pair()
        with tempfile.TemporaryDirectory() as tmpdir:
            p_pre = Path(tmpdir) / "pre.json"
            p_post = Path(tmpdir) / "post.json"
            p_pre.write_text(json.dumps(pre), encoding="utf-8")
            p_post.write_text(json.dumps(post), encoding="utf-8")

            res_go = subprocess.run(
                [sys.executable, str(script), "--pre", str(p_pre), "--post", str(p_post), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_go.returncode, 0)
            self.assertEqual(json.loads(res_go.stdout)["decision"], "GO")

            post["devices"][0]["optics"][0]["rx_dbm"] = -14.5
            p_post.write_text(json.dumps(post), encoding="utf-8")

            res_warn_go = subprocess.run(
                [sys.executable, str(script), "--pre", str(p_pre), "--post", str(p_post)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_warn_go.returncode, 0)

            res_warn_strict = subprocess.run(
                [sys.executable, str(script), "--pre", str(p_pre), "--post", str(p_post), "--strict-warnings"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_warn_strict.returncode, 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
