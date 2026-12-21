#!/usr/bin/env python3
"""Unit tests for fail-closed NX-OS 64-bit upgrade readiness evaluator."""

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

import check_upgrade_readiness as cur  # noqa: E402

VALID_SHA512 = "a" * 128


def make_clean_go_doc() -> dict:
    """Create a compliant nxos64-cs vPC switch ready for disruptive upgrade -> GO."""
    return {
        "change_id": "clean-go-test",
        "switches": [
            {
                "hostname": "leaf-go-01",
                "platform": "N9K-C93180YC-FX3",
                "expected_image_family": "nxos64-cs",
                "target_image": "nxos64-cs.10.3.4a.M.bin",
                "upgrade_mode": "disruptive",
                "bootflash_free_mb": 10000,
                "image_size_mb": 2100,
                "expected_sha512": VALID_SHA512,
                "observed_sha512": VALID_SHA512,
                "incompatibility_check_passed": True,
                "incompatible_items": [],
                "checkpoint_created": True,
                "startup_config_saved": True,
                "offbox_backup_verified": True,
                "vpc_configured": True,
                "vpc_peer_status": "peer_ok",
                "vpc_consistency_status": "success",
                "vpc_peer_link_up": True,
                "rollback_plan_verified": True,
                "rollback_image": "nxos64-cs.10.2.6.M.bin",
                "rollback_checkpoint": "pre_upg_ckpt",
                "window_approved": True,
                "change_freeze_active": False,
                "window_duration_minutes": 180,
                "estimated_upgrade_minutes": 60,
                "rollback_buffer_minutes": 45,
            }
        ],
    }


class TestNexusUpgradeReadiness(unittest.TestCase):
    """Positive, negative, contradictory, missing-data, boundary, and CLI tests."""

    def test_positive_clean_nxos64_cs_and_explicit_issu_go(self) -> None:
        doc = make_clean_go_doc()
        doc["switches"][0]["upgrade_mode"] = "issu"
        doc["switches"][0]["issu_supported_on_platform"] = True
        doc["switches"][0]["issu_impact_non_disruptive"] = True
        doc["switches"][0]["epld_or_bios_upgrade_required"] = False
        doc["switches"][0]["issu_blockers"] = []

        rep = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep.overall_verdict, "GO")
        self.assertEqual(rep.go_count, 1)
        self.assertEqual(rep.switches[0].blocking_reasons, [])

    def test_negative_image_family_mismatch_sha_incompat_vpc_and_issu_never_assumed(self) -> None:
        doc = make_clean_go_doc()
        sw = doc["switches"][0]
        sw["target_image"] = "nxos64-msll.10.3.4a.M.bin"  # wrong family for nxos64-cs
        sw["observed_sha512"] = "b" * 128
        sw["incompatibility_check_passed"] = False
        sw["incompatible_items"] = ["feature ptp"]
        sw["vpc_peer_status"] = "peer_down"
        sw["upgrade_mode"] = "issu"  # ISSU requested without explicit eligibility fields

        rep = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep.overall_verdict, "NO_GO")
        reasons = set(rep.switches[0].blocking_reasons)
        self.assertTrue({
            "IMAGE_ARCHITECTURE_MISMATCH",
            "SHA512_CHECKSUM_MISMATCH",
            "INCOMPATIBLE_CONFIG_DETECTED",
            "VPC_PEER_UNHEALTHY",
            "ISSU_INELIGIBLE",
        }.issubset(reasons))

    def test_all_not_applicable_must_return_no_go(self) -> None:
        doc = make_clean_go_doc()
        doc["switches"][0]["not_applicable_gates"] = [
            "image_architecture",
            "bootflash_space",
            "sha512_checksum",
            "incompatibility_check",
            "checkpoint_backup",
            "vpc_peer_health",
            "rollback_plan",
            "business_window",
            "issu_eligibility",
        ]
        rep = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep.overall_verdict, "NO_GO")
        self.assertEqual(rep.switches[0].not_applicable_gates, 9)
        self.assertIn("ALL_GATES_NOT_APPLICABLE", rep.switches[0].blocking_reasons)

    def test_contradictory_incompatibility_and_epld_issu_fail_closed(self) -> None:
        doc = make_clean_go_doc()
        sw = doc["switches"][0]
        sw["incompatibility_check_passed"] = True
        sw["incompatible_items"] = ["orphan-port mismatch"]  # contradicts passed=True
        sw["upgrade_mode"] = "issu"
        sw["issu_supported_on_platform"] = True
        sw["issu_impact_non_disruptive"] = True
        sw["epld_or_bios_upgrade_required"] = True  # contradicts non-disruptive ISSU

        rep = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep.overall_verdict, "NO_GO")
        reasons = set(rep.switches[0].blocking_reasons)
        self.assertIn("CONTRADICTORY_INCOMPATIBILITY_TELEMETRY", reasons)
        self.assertIn("CONTRADICTORY_ISSU_EPLD_STATE", reasons)

    def test_missing_data_fails_closed_and_invalid_json_raises(self) -> None:
        doc = {
            "change_id": "missing-fields",
            "switches": [{"hostname": "bare-n9k", "platform": "N9K-C93180YC-FX3"}],
        }
        rep = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep.overall_verdict, "NO_GO")
        self.assertGreaterEqual(rep.switches[0].fail_gates, 8)

        with tempfile.TemporaryDirectory() as tmpdir:
            bad = Path(tmpdir) / "bad.json"
            bad_doc = copy.deepcopy(make_clean_go_doc())
            bad_doc["switches"][0]["bootflash_free_mb"] = -100
            bad.write_text(json.dumps(bad_doc), encoding="utf-8")
            with self.assertRaises(cur.UpgradeReadinessInputError):
                cur.load_upgrade_input(bad)

    def test_boundary_bootflash_and_window_exact_thresholds(self) -> None:
        doc = make_clean_go_doc()
        sw = doc["switches"][0]
        # Exact boundary: image_size=2100 + headroom=2048 = 4148 MB; window = 60 + 45 = 105 min
        sw["bootflash_free_mb"] = 4148
        sw["window_duration_minutes"] = 105
        rep_ok = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep_ok.overall_verdict, "GO")

        # 1 MB below bootflash threshold -> NO_GO
        sw["bootflash_free_mb"] = 4147
        rep_fail_bf = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep_fail_bf.overall_verdict, "NO_GO")
        self.assertIn("INSUFFICIENT_BOOTFLASH_SPACE", rep_fail_bf.switches[0].blocking_reasons)

        # Restore bootflash, 1 min short on rollback buffer -> NO_GO
        sw["bootflash_free_mb"] = 4148
        sw["window_duration_minutes"] = 104
        rep_fail_win = cur.evaluate_upgrade_readiness(doc)
        self.assertEqual(rep_fail_win.overall_verdict, "NO_GO")
        self.assertIn("WINDOW_INSUFFICIENT_FOR_ROLLBACK", rep_fail_win.switches[0].blocking_reasons)

    def test_cli_execution_against_sample_input(self) -> None:
        script = LAB_DIR / "check_upgrade_readiness.py"
        sample = LAB_DIR / "sample_input.json"
        res = subprocess.run(
            [sys.executable, "-B", str(script), "--input", str(sample), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res.returncode, 2)
        payload = json.loads(res.stdout)
        self.assertEqual(payload["overall_verdict"], "NO_GO")
        self.assertEqual(payload["switches_evaluated"], 3)
        self.assertEqual(payload["go_count"], 2)
        self.assertEqual(payload["no_go_count"], 1)


if __name__ == "__main__":
    unittest.main()
