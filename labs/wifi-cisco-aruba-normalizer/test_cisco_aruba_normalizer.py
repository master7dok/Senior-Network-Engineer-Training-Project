import json
from pathlib import Path
import tempfile
import unittest

import normalize_cisco_aruba_wifi as mod

SAMPLE = Path(__file__).with_name("sample_input.json")


class WifiNormalizerTests(unittest.TestCase):
    def test_sample_normalizes_both_vendors_into_canonical_schema(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.normalize_inventory(payload)
        s = report["summary"]
        self.assertEqual(s["total_aps"], 3)
        self.assertEqual(s["total_radios"], 6)
        self.assertEqual(s["total_clients"], 4)
        self.assertEqual(s["aps_by_vendor"], {"aruba": 1, "cisco": 2})
        self.assertEqual(s["aps_by_status"], {"OFFLINE": 1, "ONLINE": 2})
        self.assertEqual(s["clients_by_band"], {"2.4GHz": 1, "5GHz": 1, "6GHz": 2})
        self.assertEqual(s["duplicate_ap_macs"], [])

    def test_mac_and_band_normalization_edge_cases(self) -> None:
        self.assertEqual(mod.normalize_mac("0200.5E00.AB12", "t"), "02:00:5e:00:ab:12")
        self.assertEqual(mod.normalize_mac("02-00-5e-00-ab-12", "t"), "02:00:5e:00:ab:12")
        self.assertEqual(mod.normalize_mac("02005e00ab12", "t"), "02:00:5e:00:ab:12")
        self.assertEqual(mod.normalize_band("dot11bg"), "2.4GHz")
        self.assertEqual(mod.normalize_band("dot11a"), "5GHz")
        self.assertEqual(mod.normalize_band("dot11-6g"), "6GHz")
        self.assertEqual(mod.normalize_band("weird"), "UNKNOWN")

    def test_duplicate_ap_mac_detected_across_vendors(self) -> None:
        payload = {
            "cisco_c9800": {
                "access_points": [{"wtp_name": "C-AP", "radio_mac": "0200.5e00.9999", "ap_state": "Registered"}],
                "clients": [],
            },
            "aruba_central": {
                "aps": [{"name": "A-AP", "macaddr": "02:00:5E:00:99:99", "status": "Up"}],
                "clients": [],
            },
        }
        report = mod.normalize_inventory(payload)
        self.assertEqual(report["summary"]["duplicate_ap_macs"], ["02:00:5e:00:99:99"])

    def test_single_vendor_only_payload_works(self) -> None:
        payload = {
            "aruba_central": {
                "aps": [{"name": "SOLO-AP", "macaddr": "02:00:00:00:00:01", "status": "offline"}],
                "clients": [],
            }
        }
        report = mod.normalize_inventory(payload)
        self.assertEqual(report["summary"]["total_aps"], 1)
        self.assertEqual(report["access_points"][0]["status"], "OFFLINE")

    def test_malformed_inputs_raise_value_error(self) -> None:
        bad = [
            [],
            {},
            {"cisco_c9800": {"access_points": [], "clients": []}},
            {"cisco_c9800": {"access_points": [{"wtp_name": "BAD", "radio_mac": "not-a-mac"}]}},
            {"aruba_central": {"aps": [{"macaddr": "02:00:00:00:00:01"}]}},
        ]
        for case in bad:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.normalize_inventory(case)

    def test_cli_exit_codes_and_duplicate_flag(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            out_md = Path(tmp) / "inv.md"
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--format", "md", "--out", str(out_md)]), 0)
            dup_file = Path(tmp) / "dup.json"
            dup_file.write_text(
                json.dumps(
                    {
                        "cisco_c9800": {"access_points": [{"wtp_name": "C", "radio_mac": "0200.5e00.0001"}]},
                        "aruba_central": {"aps": [{"name": "A", "macaddr": "02:00:5e:00:00:01"}]},
                    }
                ),
                encoding="utf-8",
            )
            self.assertEqual(mod.main(["--input", str(dup_file), "--fail-on-duplicates", "--out", str(Path(tmp) / "o.json")]), 2)
            self.assertEqual(mod.main(["--input", str(Path(tmp) / "missing.json")]), 1)


if __name__ == "__main__":
    unittest.main()
