#!/usr/bin/env python3
"""Unit tests for NX-OS golden baseline vs candidate configuration drift detector."""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import copy
import json
from pathlib import Path
import subprocess
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import detect_nxos_drift as dnd  # noqa: E402


def make_compliant_doc() -> dict:
    """Create a 100% compliant single-switch NX-OS baseline + snapshot."""
    return {
        "audit_id": "clean-drift-test",
        "golden_baseline": {
            "features": {"required": ["vpc", "lacp", "bgp"], "forbidden": ["telnetServer"]},
            "vpc_domain": {
                "enabled": True,
                "domain_id": 100,
                "peer_gateway": True,
                "peer_keepalive_vrf": "management",
                "auto_recovery": True,
                "delay_restore": 120,
            },
            "ntp_servers": [{"ip": "192.0.2.10", "use_vrf": "management", "prefer": True}],
            "syslog_servers": {
                "source_interface": "mgmt0",
                "servers": [{"ip": "198.51.100.10", "level": 5, "use_vrf": "management"}],
            },
            "snmp_rbac": {
                "allow_v1_v2c_communities": False,
                "snmpv3_users": [{"username": "netops", "role": "network-operator", "auth": "sha", "priv": "aes-128"}],
                "allowed_network_admins": ["admin"],
            },
            "interfaces": [
                {
                    "name": "port-channel10",
                    "admin_state": "up",
                    "mtu": 9216,
                    "mode": "trunk",
                    "native_vlan": 999,
                    "allowed_vlans": "100,200",
                    "vpc_id": 10,
                    "description": "UPLINK",
                }
            ],
            "vlans": [{"id": 100, "name": "PROD", "state": "active", "vn_segment": 10100}],
        },
        "switches": [
            {
                "hostname": "leaf-01",
                "platform": "N9K-C93180YC-FX3",
                "features": ["vpc", "lacp", "bgp"],
                "vpc_domain": {
                    "domain_id": 100,
                    "peer_gateway": True,
                    "peer_keepalive_vrf": "management",
                    "auto_recovery": True,
                    "delay_restore": 120,
                },
                "ntp_servers": [{"ip": "192.0.2.10", "use_vrf": "management", "prefer": True}],
                "syslog_servers": {
                    "source_interface": "mgmt0",
                    "servers": [{"ip": "198.51.100.10", "level": 5, "use_vrf": "management"}],
                },
                "snmp_rbac": {
                    "snmp_communities": [],
                    "snmpv3_users": [{"username": "netops", "role": "network-operator", "auth": "sha", "priv": "aes-128"}],
                    "network_admins": ["admin"],
                },
                "interfaces": [
                    {
                        "name": "port-channel10",
                        "admin_state": "up",
                        "mtu": 9216,
                        "mode": "trunk",
                        "native_vlan": 999,
                        "allowed_vlans": "100,200",
                        "vpc_id": 10,
                        "description": "UPLINK",
                    }
                ],
                "vlans": [{"id": 100, "name": "PROD", "state": "active", "vn_segment": 10100}],
            }
        ],
    }


class TestNexusConfigDrift(unittest.TestCase):
    """Positive, negative, contradictory, missing-data, boundary, and CLI tests."""

    def test_positive_compliant_switch_zero_drift(self) -> None:
        rep = dnd.detect_nxos_drift(make_compliant_doc())
        self.assertEqual(rep.overall_status, "COMPLIANT")
        self.assertEqual(rep.fleet_compliance_score_pct, 100.0)
        self.assertEqual(rep.findings, [])
        self.assertEqual(rep.devices[0].rollback_commands, [])

    def test_negative_critical_drift_across_all_seven_sections(self) -> None:
        doc = make_compliant_doc()
        sw = doc["switches"][0]
        sw["features"] = ["vpc", "lacp", "telnetServer"]  # missing bgp + forbidden telnetServer
        sw["vpc_domain"]["peer_gateway"] = False
        sw["ntp_servers"].append({"ip": "203.0.113.50", "use_vrf": "default", "prefer": False})
        sw["syslog_servers"]["servers"][0]["level"] = 2
        sw["snmp_rbac"]["snmp_communities"] = ["private"]
        sw["snmp_rbac"]["network_admins"] = ["admin", "backdoor"]
        sw["interfaces"][0]["mtu"] = 1500
        sw["vlans"][0]["state"] = "suspend"

        rep = dnd.detect_nxos_drift(doc)
        self.assertEqual(rep.overall_status, "CRITICAL_DRIFT")
        cats = {f.category for f in rep.findings}
        self.assertTrue({
            "FEATURE_MISSING",
            "FEATURE_FORBIDDEN",
            "VPC_PEER_GATEWAY_DRIFT",
            "NTP_ROGUE_SERVER",
            "SYSLOG_SEVERITY_REDUCED",
            "SNMP_INSECURE_COMMUNITY",
            "RBAC_UNAUTHORIZED_ADMIN",
            "INTERFACE_CRITICAL_DRIFT",
            "VLAN_CRITICAL_DRIFT",
        }.issubset(cats))
        rb_text = "\n".join(rep.devices[0].rollback_commands)
        self.assertIn("feature bgp", rb_text)
        self.assertIn("no feature telnetServer", rb_text)
        self.assertIn("peer-gateway", rb_text)
        self.assertIn("mtu 9216", rb_text)

    def test_contradictory_golden_features_and_interface_mode_conflict(self) -> None:
        doc = make_compliant_doc()
        doc["switches"][0]["interfaces"][0]["mode"] = "access"  # contradicts allowed_vlans="100,200"
        rep = dnd.detect_nxos_drift(doc)
        self.assertIn("INTERFACE_CONTRADICTORY_CONFIG", {f.category for f in rep.findings})

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad_golden.json"
            bad_doc = copy.deepcopy(make_compliant_doc())
            bad_doc["golden_baseline"]["features"]["forbidden"].append("vpc")
            bad.write_text(json.dumps(bad_doc), encoding="utf-8")
            with self.assertRaises(dnd.ConfigDriftInputError):
                dnd.load_drift_input(bad)

    def test_missing_snapshot_sections_flagged_critical(self) -> None:
        doc = make_compliant_doc()
        del doc["switches"][0]["vlans"]
        del doc["switches"][0]["snmp_rbac"]
        rep = dnd.detect_nxos_drift(doc)
        self.assertEqual(rep.overall_status, "CRITICAL_DRIFT")
        missing_sections = {f.section for f in rep.findings if f.category == "TELEMETRY_SECTION_MISSING"}
        self.assertEqual(missing_sections, {"vlans", "snmp_rbac"})

    def test_boundary_warning_only_drift_and_fail_on_behavior(self) -> None:
        doc = make_compliant_doc()
        sw = doc["switches"][0]
        sw["interfaces"][0]["description"] = "DRIFTED-DESC"
        sw["vlans"][0]["name"] = "PROD-RENAMED"
        rep = dnd.detect_nxos_drift(doc)
        self.assertEqual(rep.overall_status, "WARNING")
        self.assertEqual(rep.devices[0].critical_count, 0)
        self.assertEqual(rep.devices[0].warning_count, 2)
        self.assertFalse(dnd.should_fail(rep, "critical"))
        self.assertTrue(dnd.should_fail(rep, "warning"))

    def test_cli_execution_against_sample_input(self) -> None:
        script = LAB_DIR / "detect_nxos_drift.py"
        sample = LAB_DIR / "sample_input.json"
        res = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res.returncode, 2)
        payload = json.loads(res.stdout)
        self.assertEqual(payload["overall_status"], "CRITICAL_DRIFT")
        self.assertEqual(payload["devices_evaluated"], 3)
        self.assertEqual(payload["compliant_devices"], 1)
        self.assertEqual(payload["warning_devices"], 1)
        self.assertEqual(payload["critical_drift_devices"], 1)


if __name__ == "__main__":
    unittest.main()
