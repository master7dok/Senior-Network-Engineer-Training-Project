#!/usr/bin/env python3
"""Unit tests for Nexus 9300/9500 hardware inventory auditor."""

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

import audit_nexus_inventory as ani  # noqa: E402


def make_clean_inventory() -> dict:
    """Return a clean two-switch N9300 vPC pair with zero findings."""
    return {
        "audit_id": "clean-inv-test",
        "audit_date": "2026-06-01",
        "devices": [
            {
                "hostname": "leaf-01",
                "model": "N9K-C93180YC-FX3",
                "peer_group": "vpc-pair-1",
                "expected_airflow": "PSI",
                "eos_date": "2029-01-01",
                "ldos_date": "2034-01-01",
                "min_psus_for_power": 1,
                "min_fans_required": 3,
                "power_draw_watts": 300,
                "psus": [
                    {"slot": "PS1", "model": "NXA-PAC-650W-PI", "status": "ok", "airflow": "PSI", "wattage": 650},
                    {"slot": "PS2", "model": "NXA-PAC-650W-PI", "status": "ok", "airflow": "PSI", "wattage": 650},
                ],
                "fans": [
                    {"slot": "Fan1", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan2", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan3", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan4", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                ],
                "tcam_regions": [{"region": "ing-racl", "used": 500, "total": 1000}],
            },
            {
                "hostname": "leaf-02",
                "model": "N9K-C93180YC-FX3",
                "peer_group": "vpc-pair-1",
                "expected_airflow": "PSI",
                "eos_date": "2029-01-01",
                "ldos_date": "2034-01-01",
                "min_psus_for_power": 1,
                "min_fans_required": 3,
                "power_draw_watts": 300,
                "psus": [
                    {"slot": "PS1", "model": "NXA-PAC-650W-PI", "status": "ok", "airflow": "PSI", "wattage": 650},
                    {"slot": "PS2", "model": "NXA-PAC-650W-PI", "status": "ok", "airflow": "PSI", "wattage": 650},
                ],
                "fans": [
                    {"slot": "Fan1", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan2", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan3", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                    {"slot": "Fan4", "model": "NXA-FAN-35CFM-PI", "status": "ok", "airflow": "PSI"},
                ],
                "tcam_regions": [{"region": "ing-racl", "used": 500, "total": 1000}],
            },
        ],
    }


class TestNexusHardwareInventory(unittest.TestCase):
    """Positive, negative, contradictory, missing-data, boundary, and CLI tests."""

    def test_positive_clean_homogeneous_vpc_pair(self) -> None:
        rep = ani.audit_nexus_inventory(make_clean_inventory())
        self.assertEqual(rep.overall_status, "HEALTHY")
        self.assertEqual(rep.healthy_devices, 2)
        self.assertEqual(rep.findings, [])

    def test_negative_airflow_sku_mixing_eol_and_n_plus_1_loss(self) -> None:
        doc = make_clean_inventory()
        d2 = doc["devices"][1]
        d2["model"] = "N9K-C9332D-GX2B"  # GX2 mixed with FX3 in vPC pair
        d2["eos_date"] = "2021-01-01"
        d2["ldos_date"] = "2026-01-01"  # past EoL
        d2["psus"][1]["airflow"] = "PSE"
        d2["psus"][1]["model"] = "NXA-PAC-650W-PE"
        d2["psus"][1]["status"] = "failed"
        d2["fans"][3]["status"] = "failed"

        rep = ani.audit_nexus_inventory(doc)
        self.assertEqual(rep.overall_status, "CRITICAL")
        cats = {f.category for f in rep.findings}
        self.assertTrue({
            "SKU_GENERATION_MIXING_VPC",
            "HARDWARE_PAST_EOL",
            "AIRFLOW_MISMATCH",
            "PSU_FAULT_DETECTED",
            "PSU_N_PLUS_1_MISSING",
            "FAN_FAULT_DETECTED",
            "FAN_N_PLUS_1_MISSING",
        }.issubset(cats))

    def test_negative_n9500_mixed_modules(self) -> None:
        doc = make_clean_inventory()
        doc["devices"].append({
            "hostname": "core-9504",
            "model": "N9K-C9504",
            "expected_airflow": "PSE",
            "min_psus_for_power": 2,
            "min_fans_required": 2,
            "modules": [
                {"slot": "LC1", "model": "N9K-X9736C-FX", "type": "LC", "status": "ok"},
                {"slot": "LC2", "model": "N9K-X9732C-EX", "type": "LC", "status": "ok"},
            ],
            "psus": [
                {"slot": "PS1", "model": "N9K-PAC-3000W-B", "status": "ok", "airflow": "PSE", "wattage": 3000},
                {"slot": "PS2", "model": "N9K-PAC-3000W-B", "status": "ok", "airflow": "PSE", "wattage": 3000},
                {"slot": "PS3", "model": "N9K-PAC-3000W-B", "status": "ok", "airflow": "PSE", "wattage": 3000},
            ],
            "fans": [
                {"slot": "Fan1", "model": "N9K-C9504-FAN", "status": "ok", "airflow": "PSE"},
                {"slot": "Fan2", "model": "N9K-C9504-FAN", "status": "ok", "airflow": "PSE"},
                {"slot": "Fan3", "model": "N9K-C9504-FAN", "status": "ok", "airflow": "PSE"},
            ],
        })
        rep = ani.audit_nexus_inventory(doc)
        self.assertIn("CHASSIS_MODULE_GENERATION_MIX", {f.category for f in rep.findings})

    def test_contradictory_psu_suffix_vs_airflow_and_tcam_used_gt_total(self) -> None:
        doc = make_clean_inventory()
        doc["devices"][0]["psus"][0]["model"] = "NXA-PAC-650W-PE"  # -PE suffix vs PSI
        rep = ani.audit_nexus_inventory(doc)
        self.assertIn("AIRFLOW_TELEMETRY_CONTRADICTION", {f.category for f in rep.findings})

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad_tcam.json"
            bad_doc = copy.deepcopy(make_clean_inventory())
            bad_doc["devices"][0]["tcam_regions"][0]["used"] = 1200
            bad_doc["devices"][0]["tcam_regions"][0]["total"] = 1000
            bad.write_text(json.dumps(bad_doc), encoding="utf-8")
            with self.assertRaises(ani.InventoryInputError):
                ani.load_inventory_input(bad)

    def test_missing_psu_fan_telemetry_and_invalid_dates(self) -> None:
        doc = make_clean_inventory()
        doc["devices"][0]["psus"] = []
        doc["devices"][0]["fans"] = []
        rep = ani.audit_nexus_inventory(doc)
        cats = {f.category for f in rep.findings}
        self.assertIn("PSU_TELEMETRY_MISSING", cats)
        self.assertIn("FAN_TELEMETRY_MISSING", cats)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad_dates.json"
            bad_doc = copy.deepcopy(make_clean_inventory())
            bad_doc["devices"][0]["eos_date"] = "2030-01-01"
            bad_doc["devices"][0]["ldos_date"] = "2028-01-01"
            bad.write_text(json.dumps(bad_doc), encoding="utf-8")
            with self.assertRaises(ani.InventoryInputError):
                ani.load_inventory_input(bad)

    def test_boundary_tcam_75_warning_and_90_critical(self) -> None:
        doc = make_clean_inventory()
        doc["devices"][0]["tcam_regions"] = [{"region": "ing-racl", "used": 750, "total": 1000}]  # exactly 75%
        rep_warn = ani.audit_nexus_inventory(doc)
        self.assertEqual(rep_warn.overall_status, "WARNING")
        self.assertEqual(rep_warn.findings[0].category, "TCAM_THRESHOLD_WARNING")

        doc["devices"][0]["tcam_regions"] = [{"region": "ing-racl", "used": 900, "total": 1000}]  # exactly 90%
        rep_crit = ani.audit_nexus_inventory(doc)
        self.assertEqual(rep_crit.overall_status, "CRITICAL")
        self.assertEqual(rep_crit.findings[0].category, "TCAM_THRESHOLD_CRITICAL")

    def test_cli_execution_against_sample_input(self) -> None:
        script = LAB_DIR / "audit_nexus_inventory.py"
        sample = LAB_DIR / "sample_input.json"
        res = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res.returncode, 2)
        payload = json.loads(res.stdout)
        self.assertEqual(payload["overall_status"], "CRITICAL")
        self.assertEqual(payload["devices_evaluated"], 3)
        self.assertEqual(payload["healthy_devices"], 0)
        self.assertEqual(payload["critical_devices"], 3)


if __name__ == "__main__":
    unittest.main()
