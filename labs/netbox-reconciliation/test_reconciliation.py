#!/usr/bin/env python3
"""Unit tests for paginated NetBox SoT & LLDP reconciliation engine."""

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

import reconcile_netbox as rn  # noqa: E402


def make_clean_pair() -> tuple[dict, dict]:
    """Build a fully converged NetBox + LLDP dataset with a legitimate SVL pair."""
    devices = [
        {
            "id": 1,
            "name": "svl-01",
            "site": "dc1",
            "vendor": "cisco_iosxe",
            "device_type": "C9500",
            "serial": "SER-SVL-1",
            "virtual_chassis": "vc-1",
            "vc_position": 1,
            "deployment_mode": "svl",
        },
        {
            "id": 2,
            "name": "svl-02",
            "site": "dc1",
            "vendor": "cisco_iosxe",
            "device_type": "C9500",
            "serial": "SER-SVL-1",
            "virtual_chassis": "vc-1",
            "vc_position": 2,
            "deployment_mode": "svl",
        },
    ]
    netbox_doc = {
        "devices": devices,
        "interfaces": [
            {"id": 10, "device": "svl-01", "name": "Hu1/0/1", "type": "100gbase-x-qsfp28"},
            {"id": 11, "device": "svl-02", "name": "Hu1/0/1", "type": "100gbase-x-qsfp28"},
        ],
        "cables": [
            {"id": 20, "a_device": "svl-01", "a_interface": "Hu1/0/1", "b_device": "svl-02", "b_interface": "Hu1/0/1"}
        ],
    }
    lldp_doc = {
        "devices": [
            {
                "hostname": "svl-01",
                "site": "dc1",
                "vendor": "cisco_iosxe",
                "platform": "C9500",
                "serial": "SER-SVL-1",
                "virtual_chassis": "vc-1",
                "vc_position": 1,
                "deployment_mode": "svl",
                "interfaces": [{"name": "Hu1/0/1", "type": "100gbase-x-qsfp28"}],
                "lldp_neighbors": [
                    {"local_interface": "Hu1/0/1", "remote_device": "svl-02", "remote_interface": "Hu1/0/1"}
                ],
            },
            {
                "hostname": "svl-02",
                "site": "dc1",
                "vendor": "cisco_iosxe",
                "platform": "C9500",
                "serial": "SER-SVL-1",
                "virtual_chassis": "vc-1",
                "vc_position": 2,
                "deployment_mode": "svl",
                "interfaces": [{"name": "Hu1/0/1", "type": "100gbase-x-qsfp28"}],
                "lldp_neighbors": [
                    {"local_interface": "Hu1/0/1", "remote_device": "svl-01", "remote_interface": "Hu1/0/1"}
                ],
            },
        ]
    }
    return netbox_doc, lldp_doc


class TestNetBoxReconciliation(unittest.TestCase):
    """Test pagination, fault injection retries, serial classification, and non-destructive plans."""

    def test_clean_svl_pair_converged(self) -> None:
        nb, lldp = make_clean_pair()
        server = rn.MockNetBoxServer(nb, page_size=1)
        client = rn.NetBoxPaginatedClient(server, max_retries=2, base_backoff_sec=0.0)
        report = rn.run_reconciliation(client, lldp, page_size=1)

        self.assertEqual(report.status, "CONVERGED")
        self.assertEqual(report.in_sync_cables, 1)
        self.assertEqual(report.convergence_plan, [])
        self.assertEqual(len(report.serial_findings), 1)
        self.assertEqual(report.serial_findings[0].classification, "LEGITIMATE_STACK_SVL_SERIAL")
        self.assertGreaterEqual(report.api_stats["pages_fetched"], 5)

    def test_transient_429_and_504_fault_recovery_and_exhaustion(self) -> None:
        nb, lldp = make_clean_pair()
        # Recoverable 429 + 504 within max_retries=2
        faults = {
            ("/api/dcim/devices/", 1): [{"status": 429, "retry_after": 0.0}],
            ("/api/dcim/cables/", 0): [{"status": 504}],
        }
        server = rn.MockNetBoxServer(nb, page_size=1, fault_schedule=faults)
        client = rn.NetBoxPaginatedClient(server, max_retries=2, base_backoff_sec=0.0)
        report = rn.run_reconciliation(client, lldp, page_size=1)
        self.assertEqual(report.status, "CONVERGED")
        self.assertEqual(report.api_stats["retries_performed"], 2)

        # Exhaustion when 504 happens twice with max_retries=1
        exhaust_faults = {("/api/dcim/devices/", 0): [{"status": 504}, {"status": 504}]}
        server_fail = rn.MockNetBoxServer(nb, page_size=1, fault_schedule=exhaust_faults)
        client_fail = rn.NetBoxPaginatedClient(server_fail, max_retries=1, base_backoff_sec=0.0)
        with self.assertRaises(rn.NetBoxApiError):
            rn.run_reconciliation(client_fail, lldp, page_size=1)

    def test_pagination_cursor_loop_detected(self) -> None:
        nb, lldp = make_clean_pair()
        server = rn.MockNetBoxServer(nb, page_size=1, corrupt_loop_endpoint="/api/dcim/devices/")
        client = rn.NetBoxPaginatedClient(server, max_retries=1, base_backoff_sec=0.0)
        with self.assertRaises(rn.NetBoxApiError) as ctx:
            rn.run_reconciliation(client, lldp, page_size=1)
        self.assertIn("cursor loop", str(ctx.exception))

    def test_conflicting_duplicate_serial_vs_stack_member(self) -> None:
        nb, lldp = make_clean_pair()
        # Same vc_position on SVL or standalone conflict triggers CONFLICTING_DUPLICATE_SERIAL
        lldp["devices"][1]["deployment_mode"] = "standalone"
        lldp["devices"][1]["virtual_chassis"] = None
        server = rn.MockNetBoxServer(nb, page_size=2)
        client = rn.NetBoxPaginatedClient(server, max_retries=1, base_backoff_sec=0.0)
        report = rn.run_reconciliation(client, lldp, page_size=2)

        self.assertEqual(report.status, "HOLD_CONFLICTS")
        self.assertEqual(report.serial_findings[0].classification, "CONFLICTING_DUPLICATE_SERIAL")
        self.assertTrue(any(p.operation == "HOLD_SERIAL_CONFLICT" for p in report.convergence_plan))

    def test_bundled_fixtures_non_mutating_and_all_reconciliation_paths(self) -> None:
        nb_path = LAB_DIR / "mock_netbox_api.json"
        lldp_path = LAB_DIR / "discovered_lldp.json"
        before_nb = nb_path.read_text(encoding="utf-8")
        before_lldp = lldp_path.read_text(encoding="utf-8")

        nb = rn.load_json_checked(nb_path, "mock_netbox_api", ("devices", "interfaces", "cables"))
        lldp = rn.load_json_checked(lldp_path, "discovered_lldp", ("devices",))
        rn.validate_lldp_discovery(lldp)

        server = rn.MockNetBoxServer(nb, page_size=2)
        client = rn.NetBoxPaginatedClient(server, max_retries=2, base_backoff_sec=0.0)
        report = rn.run_reconciliation(client, lldp, page_size=2)

        self.assertEqual(report.status, "HOLD_CONFLICTS")
        self.assertEqual(report.devices_in_netbox, 8)
        self.assertEqual(report.devices_discovered, 8)
        self.assertEqual(report.in_sync_cables, 1)
        self.assertEqual(len(report.missing_interfaces), 3)
        self.assertEqual(len(report.missing_cables), 2)
        self.assertEqual(len(report.cable_mismatches), 1)

        classes = {s.serial: s.classification for s in report.serial_findings}
        self.assertEqual(classes["SYN-SVL-9500-A"], "LEGITIMATE_STACK_SVL_SERIAL")
        self.assertEqual(classes["SYN-STK-9300-B"], "LEGITIMATE_STACK_SVL_SERIAL")
        self.assertEqual(classes["SYN-PAN-DUP-9901"], "CONFLICTING_DUPLICATE_SERIAL")

        # Confirm source fixtures remain byte-for-byte untouched
        self.assertEqual(nb_path.read_text(encoding="utf-8"), before_nb)
        self.assertEqual(lldp_path.read_text(encoding="utf-8"), before_lldp)

    def test_malformed_json_and_cli_exit_codes(self) -> None:
        script = LAB_DIR / "reconcile_netbox.py"
        # Bundled run with transient faults returns 2 (HOLD_CONFLICTS) and logs retries on stderr
        res_hold = subprocess.run(
            [sys.executable, str(script), "--simulate-transient-faults", "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_hold.returncode, 2)
        parsed = json.loads(res_hold.stdout)
        self.assertEqual(parsed["status"], "HOLD_CONFLICTS")
        self.assertEqual(parsed["api_stats"]["retries_performed"], 2)

        # --audit-only returns 0 despite HOLD_CONFLICTS
        res_audit = subprocess.run(
            [sys.executable, str(script), "--audit-only", "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_audit.returncode, 0)

        # Exhausted transient faults -> exit code 3
        res_exhaust = subprocess.run(
            [sys.executable, str(script), "--simulate-transient-faults", "--max-retries", "0"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_exhaust.returncode, 3)

        # Malformed JSON -> exit code 1
        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad.write_text("{broken", encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, str(script), "--lldp-data", str(bad)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
