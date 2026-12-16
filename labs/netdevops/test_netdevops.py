"""Unit tests for NetDevOps SoT validation, BGP/VLAN drift detection, and NETCONF rollback."""

from __future__ import annotations

import copy
import json
import unittest
from pathlib import Path

from validate_change import (
    NetconfConfirmedCommitSimulator,
    build_healthy_observed_state,
    detect_drift,
    parse_intended_policy,
    validate_sot_schema,
)

LAB_DIR = Path(__file__).resolve().parent


class NetDevOpsTests(unittest.TestCase):
    def setUp(self) -> None:
        self.inventory = json.loads((LAB_DIR / "inventory.json").read_text(encoding="utf-8"))
        self.policy = parse_intended_policy(LAB_DIR / "intended_policy.yml")

    def test_valid_sot_schema(self) -> None:
        errors = validate_sot_schema(self.inventory)
        self.assertEqual(errors, [])

    def test_invalid_sot_schema_caught(self) -> None:
        broken = copy.deepcopy(self.inventory)
        broken["devices"][1]["mgmt_ip"] = broken["devices"][0]["mgmt_ip"]  # duplicate IP
        broken["devices"][1]["vlans"].append(999)  # undefined VLAN
        errors = validate_sot_schema(broken)
        self.assertTrue(any("Duplicate mgmt_ip" in e for e in errors))
        self.assertTrue(any("undefined VLAN 999" in e for e in errors))

    def test_healthy_state_has_zero_drift(self) -> None:
        observed = build_healthy_observed_state(self.inventory, self.policy)
        drift = detect_drift(self.inventory, self.policy, observed)
        self.assertEqual(drift["bgp_drift"], [])
        self.assertEqual(drift["vlan_drift"], [])

    def test_bgp_and_vlan_drift_detected(self) -> None:
        observed = build_healthy_observed_state(self.inventory, self.policy)
        observed["leaf-01"]["bgp_peers"]["spine-01"] = 65999  # wrong ASN
        observed["leaf-02"]["vlans"] = [100, 200, 999]  # missing 300, unauthorized 999

        drift = detect_drift(self.inventory, self.policy, observed)
        self.assertTrue(any("ASN mismatch" in d for d in drift["bgp_drift"]))
        self.assertTrue(any("missing required VLANs [300]" in d for d in drift["vlan_drift"]))
        self.assertTrue(any("unauthorized VLANs present [999]" in d for d in drift["vlan_drift"]))

    def test_netconf_confirmed_commit_and_rollback(self) -> None:
        sim = NetconfConfirmedCommitSimulator(running={"asn": 65101, "vlans": [100, 200]})
        sim.edit_config({"vlans": [100, 200, 300]})
        sim.commit_confirmed(timeout_sec=120)
        self.assertTrue(sim.pending_confirm)
        self.assertEqual(sim.running["vlans"], [100, 200, 300])

        # Simulate health-check failure triggering automatic rollback
        sim.rollback_on_timeout_or_failure("BGP session did not re-establish within 120s")
        self.assertFalse(sim.pending_confirm)
        self.assertEqual(sim.running["vlans"], [100, 200])

        # Now simulate a valid change that is confirmed
        sim.edit_config({"vlans": [100, 200, 300]})
        sim.commit_confirmed(timeout_sec=120)
        sim.confirm_commit()
        self.assertFalse(sim.pending_confirm)
        self.assertEqual(sim.running["vlans"], [100, 200, 300])


if __name__ == "__main__":
    unittest.main()
