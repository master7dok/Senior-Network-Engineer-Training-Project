import json
import unittest
from pathlib import Path

from reconcile_catc_netbox import reconcile_systems


class TestCatCNetBoxReconciler(unittest.TestCase):
    def setUp(self):
        self.data = json.loads((Path(__file__).parent / "sample_input.json").read_text(encoding="utf-8"))

    def test_preserves_planned_assets_and_detects_rma_and_shadow_devices(self):
        res = reconcile_systems(self.data["netbox"], self.data["catalyst_center"])
        self.assertEqual(res["details"]["reconciled"], ["PL-S01-MFG-SW01"])
        self.assertEqual(res["details"]["planned_not_live"], ["PL-S01-MFG-SW20"])
        self.assertEqual(res["details"]["unrecorded_in_netbox"], ["ACQ-LEGACY-09-SW1"])
        self.assertEqual(len(res["details"]["serial_mismatches"]), 1)
        self.assertEqual(len(res["details"]["partial_collection_hold"]), 1)

    def test_flags_site_drift_when_serial_matches(self):
        res = reconcile_systems(
            [{"hostname": "SW1", "serial": "SN1", "siteCode": "SITE-A", "status": "active"}],
            [{"hostname": "SW1", "serialNumber": "SN1", "siteCode": "SITE-B", "collectionStatus": "Managed"}],
        )
        self.assertEqual(len(res["details"]["site_mismatches"]), 1)

    def test_rejects_substring_serial_match_on_stack(self):
        res = reconcile_systems(
            [{"hostname": "STK1", "serial": "ABC12", "status": "active"}],
            [{"hostname": "STK1", "serialNumber": "ABC123, DEF456", "collectionStatus": "Managed"}],
        )
        self.assertEqual(len(res["details"]["serial_mismatches"]), 1)
        self.assertEqual(res["details"]["reconciled"], [])

    def test_flags_duplicate_hostnames_without_silent_overwrite(self):
        res = reconcile_systems(
            [{"hostname": "DUP1", "serial": "SN1", "status": "active"}],
            [
                {"hostname": "DUP1", "serialNumber": "SN1", "collectionStatus": "Managed"},
                {"hostname": "DUP1", "serialNumber": "SN2", "collectionStatus": "Managed"},
            ],
        )
        self.assertEqual(len(res["details"]["duplicate_identities"]), 1)
        self.assertFalse(res["auto_delete_performed"])

    def test_rejects_non_list_inputs(self):
        with self.assertRaises(ValueError):
            reconcile_systems("bad", [])


if __name__ == "__main__":
    unittest.main()
