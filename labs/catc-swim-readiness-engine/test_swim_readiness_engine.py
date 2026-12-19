import json
import unittest
from pathlib import Path

from evaluate_swim_readiness import assess_switch_readiness, evaluate_fleet_readiness


class TestSwimReadinessEngine(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_catches_low_flash_on_secondary_member_and_unsaved_config(self):
        res = evaluate_fleet_readiness(self.data["switches"])
        self.assertEqual(res["ready_count"], 1)
        self.assertEqual(res["blocked_count"], 1)
        blockers = res["results"][1]["blockers"]
        self.assertTrue(any("flash-3" in b for b in blockers))
        self.assertTrue(any("Unsaved" in b for b in blockers))

    def test_blocks_manual_boot_bundle_mode_and_degraded_ha(self):
        bad = assess_switch_readiness({
            "hostname": "BAD-SVL",
            "collectionStatus": "Managed",
            "installMode": False,
            "manualBoot": True,
            "haDegraded": True,
            "imageSizeMb": 1300,
            "flashFreeMbByMember": {"flash-1": 5000},
        })
        self.assertFalse(bad["ready"])
        self.assertGreaterEqual(len(bad["blockers"]), 3)

    def test_blocks_missing_flash_map_and_non_managed_collection(self):
        bad = assess_switch_readiness({
            "hostname": "SW-PARTIAL",
            "collectionStatus": "Partial Collection Failure",
            "installMode": True,
            "imageSizeMb": 1240,
            "flashFreeMbByMember": {},
        })
        self.assertFalse(bad["ready"])
        self.assertGreaterEqual(len(bad["blockers"]), 2)

    def test_handles_malformed_record_and_rejects_non_list_fleet(self):
        self.assertFalse(assess_switch_readiness({})["ready"])
        with self.assertRaises(ValueError):
            evaluate_fleet_readiness("invalid")

    def test_boundary_exact_2_5x_flash_passes(self):
        ok = assess_switch_readiness({
            "hostname": "SW-EXACT",
            "collectionStatus": "Managed",
            "installMode": True,
            "imageSizeMb": 1000,
            "flashFreeMbByMember": {"flash-1": 2500},
        })
        self.assertTrue(ok["ready"])


if __name__ == "__main__":
    unittest.main()
