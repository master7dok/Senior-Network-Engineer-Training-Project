#!/usr/bin/env python3
"""Unit tests for aci-migration-readiness."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

LAB_DIR = Path(__file__).resolve().parent
sys.path.insert(0, str(LAB_DIR))

import check_aci_migration  # noqa: E402


def _clean_migration_input() -> dict:
    return {
        "policy": {
            "max_evidence_age_minutes": 60,
            "warn_tcam_utilization_pct": 70,
            "max_tcam_utilization_pct": 80,
        },
        "change_scope": {
            "migration_type": "l3out",
            "fabric": "DC-ALPHA-ACI",
            "change_ticket": "CHG-ACI-1001",
            "target_nodes": [
                {"node_id": 111, "model": "N9K-C93180YC-FX3", "apic_version": "6.0(4c)"},
                {"node_id": 115, "model": "N9K-C93180YC-FX3", "apic_version": "6.0(4c)"},
            ],
        },
        "evidence": {
            "vlan_and_vpc_mapping": {
                "vlan_pool_non_overlapping": True,
                "vpc_lacp_consistent": True,
                "stp_tcn_isolation_verified": True,
                "bridge_domain_flood_mode": "proxy",
                "evidence_age_minutes": 10,
            },
            "vmm_integration": {
                "vcenter_reachable": True,
                "dvs_uplinks_redundant": True,
                "dynamic_vlan_pool_free_pct": 40.0,
                "vmm_resolution_immediacy": "immediate",
                "evidence_age_minutes": 10,
            },
            "l3out_and_pbr": {
                "bgp_ospf_peering_ready": True,
                "no_default_route_export_trap": True,
                "pbr_service_graph_ipsla_up": True,
                "pbr_symmetric_hashing_verified": True,
                "tcam_projected_utilization_pct": 55.0,
                "evidence_age_minutes": 10,
            },
            "maintenance_group": {
                "gir_or_maint_group_defined": True,
                "odd_even_leaf_split_verified": True,
                "apic_quorum_healthy": True,
                "active_critical_faults": 0,
                "evidence_age_minutes": 10,
            },
            "backup_availability": {
                "apic_config_export_created": True,
                "remote_snapshot_checksum_verified": True,
                "crypto_passphrase_escrowed": True,
                "backup_available": True,
                "evidence_age_minutes": 10,
            },
            "rollback_feasibility": {
                "rollback_feasible": True,
                "l2_vlan_reversion_window_verified": True,
                "dvs_portgroup_revert_tested": True,
                "l3out_route_withdrawal_pre_staged": True,
                "estimated_rollback_minutes": 25,
                "max_window_minutes": 45,
                "evidence_age_minutes": 10,
            },
        },
        "operational_window": {
            "window_approved": True,
            "noc_bridge_staffed": True,
            "minor_warnings": 0,
            "evidence_age_minutes": 10,
        },
    }


class TestAciMigrationReadiness(unittest.TestCase):
    def test_clean_supported_migration_returns_go(self) -> None:
        report = check_aci_migration.check_aci_migration(_clean_migration_input())
        self.assertEqual(report["decision"], "GO")
        self.assertTrue(report["safe_to_proceed"])
        self.assertTrue(report["backup_available"])
        self.assertTrue(report["rollback_feasible"])
        self.assertEqual(report["summary"]["mandatory_gates_passed"], 6)

    def test_unsupported_or_gen1_leaf_model_returns_unsupported_model(self) -> None:
        legacy = _clean_migration_input()
        legacy["change_scope"]["target_nodes"][0]["model"] = "N9K-C9396PX"
        r1 = check_aci_migration.check_aci_migration(legacy)
        self.assertEqual(r1["decision"], "UNSUPPORTED_MODEL")
        self.assertFalse(r1["safe_to_proceed"])

        unknown = _clean_migration_input()
        unknown["change_scope"]["target_nodes"][0]["model"] = "VENDOR-Y-SWITCH"
        self.assertEqual(check_aci_migration.check_aci_migration(unknown)["decision"], "UNSUPPORTED_MODEL")

    def test_missing_or_stale_mandatory_gate_never_returns_go(self) -> None:
        for gate in check_aci_migration.MANDATORY_GATES:
            missing = _clean_migration_input()
            del missing["evidence"][gate]
            r_miss = check_aci_migration.check_aci_migration(missing)
            self.assertEqual(r_miss["decision"], "INSUFFICIENT_EVIDENCE")
            self.assertFalse(r_miss["safe_to_proceed"])

            stale = _clean_migration_input()
            stale["evidence"][gate]["evidence_age_minutes"] = 61
            r_stale = check_aci_migration.check_aci_migration(stale)
            self.assertEqual(r_stale["decision"], "INSUFFICIENT_EVIDENCE")
            self.assertFalse(r_stale["safe_to_proceed"])

    def test_freshness_boundary_60_minutes_is_go(self) -> None:
        data = _clean_migration_input()
        data["evidence"]["backup_availability"]["evidence_age_minutes"] = 60
        self.assertEqual(check_aci_migration.check_aci_migration(data)["decision"], "GO")

    def test_backup_available_does_not_imply_rollback_feasible(self) -> None:
        data = _clean_migration_input()
        data["evidence"]["rollback_feasibility"]["rollback_feasible"] = False
        data["evidence"]["rollback_feasibility"]["dvs_portgroup_revert_tested"] = False
        report = check_aci_migration.check_aci_migration(data)
        self.assertEqual(report["decision"], "NO_GO")
        self.assertTrue(report["backup_available"])
        self.assertFalse(report["rollback_feasible"])

    def test_contradictory_rollback_or_backup_evidence_returns_no_go(self) -> None:
        # Claiming rollback feasible while backup_availability failed
        d1 = _clean_migration_input()
        d1["evidence"]["backup_availability"]["backup_available"] = False
        r1 = check_aci_migration.check_aci_migration(d1)
        self.assertEqual(r1["decision"], "NO_GO")
        rb_gate = next(g for g in r1["gates"] if g["gate"] == "rollback_feasibility")
        self.assertEqual(rb_gate["classification"], "CONTRADICTORY_EVIDENCE")

        # Claiming rollback feasible when estimated minutes exceed window
        d2 = _clean_migration_input()
        d2["evidence"]["rollback_feasibility"]["estimated_rollback_minutes"] = 60
        d2["evidence"]["rollback_feasibility"]["max_window_minutes"] = 45
        self.assertEqual(check_aci_migration.check_aci_migration(d2)["decision"], "NO_GO")

    def test_tcam_warning_band_or_unapproved_window_returns_hold(self) -> None:
        tcam_warn = _clean_migration_input()
        tcam_warn["evidence"]["l3out_and_pbr"]["tcam_projected_utilization_pct"] = 75.0
        r1 = check_aci_migration.check_aci_migration(tcam_warn)
        self.assertEqual(r1["decision"], "HOLD")
        self.assertFalse(r1["safe_to_proceed"])

        unapproved = _clean_migration_input()
        unapproved["operational_window"]["window_approved"] = False
        self.assertEqual(check_aci_migration.check_aci_migration(unapproved)["decision"], "HOLD")

    def test_pbr_hashing_failure_or_critical_faults_returns_no_go(self) -> None:
        d1 = _clean_migration_input()
        d1["evidence"]["l3out_and_pbr"]["pbr_symmetric_hashing_verified"] = False
        self.assertEqual(check_aci_migration.check_aci_migration(d1)["decision"], "NO_GO")

        d2 = _clean_migration_input()
        d2["evidence"]["maintenance_group"]["active_critical_faults"] = 2
        self.assertEqual(check_aci_migration.check_aci_migration(d2)["decision"], "NO_GO")

    def test_cli_sample_input(self) -> None:
        proc = subprocess.run(
            [sys.executable, "-B", str(LAB_DIR / "check_aci_migration.py"), "--input", str(LAB_DIR / "sample_input.json")],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(proc.returncode, 2)
        payload = json.loads(proc.stdout)
        self.assertEqual(payload["decision"], "NO_GO")
        self.assertFalse(payload["safe_to_proceed"])
        self.assertTrue(payload["backup_available"])
        self.assertFalse(payload["rollback_feasible"])
        self.assertEqual(payload["device_tested"], 0)


if __name__ == "__main__":
    unittest.main()
