import json
from pathlib import Path
import tempfile
import unittest

import compare_ssid_policies as mod

SAMPLE = Path(__file__).with_name("sample_input.json")


class SsidPolicyComparatorTests(unittest.TestCase):
    def test_sample_detects_security_pmf_6ghz_vlan_11r_and_acl_drift(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.compare_policies(payload)
        self.assertEqual(report["summary"]["parity_status"], "CRITICAL_DRIFT")
        fields = {(d["ssid"], d["field"]) for d in report["diffs"]}
        self.assertIn(("CORP-ENT", "security"), fields)
        self.assertIn(("CORP-ENT", "pmf"), fields)
        self.assertIn(("CORP-ENT", "6ghz_compliance_aruba"), fields)
        self.assertIn(("CORP-ENT", "ft_11r"), fields)
        self.assertIn(("CORP-ENT", "acl_missing_on_aruba"), fields)
        self.assertIn(("IOT-MPSK", "vlan_id"), fields)
        self.assertIn(("IOT-MPSK", "client_isolation"), fields)
        self.assertIn(("IOT-MPSK", "acl_extra_on_aruba"), fields)
        # GUEST-OPEN uses Enhanced-Open/Required vs OWE/Required -> full parity
        guest_diffs = [d for d in report["diffs"] if d["ssid"] == "GUEST-OPEN"]
        self.assertEqual(guest_diffs, [])

    def test_exact_alias_parity_passes_cleanly(self) -> None:
        payload = {
            "cisco_c9800_wlans": [
                {"ssid": "S1", "security": "WPA3-Enterprise", "pmf": "Mandatory", "vlan_id": 100, "ft_11r": True, "bands": ["6GHz", "5GHz"], "acl_rules": ["ALLOW-WEB"]}
            ],
            "aruba_aos10_ssids": [
                {"ssid": "S1", "security": "wpa3_ent", "pmf": "required", "vlan_id": 100, "ft_11r": True, "bands": ["5", "6"], "acl_rules": ["allow-web"]}
            ],
        }
        report = mod.compare_policies(payload)
        self.assertEqual(report["summary"]["parity_status"], "IN_PARITY")
        self.assertEqual(report["diffs"], [])

    def test_unmatched_ssid_presence_is_critical(self) -> None:
        payload = {
            "cisco_c9800_wlans": [{"ssid": "ONLY-CISCO", "security": "WPA2-ENT", "pmf": "Optional", "vlan_id": 10}],
            "aruba_aos10_ssids": [{"ssid": "ONLY-ARUBA", "security": "WPA2-ENT", "pmf": "Optional", "vlan_id": 10}],
        }
        report = mod.compare_policies(payload)
        self.assertEqual(report["summary"]["diff_counts"]["CRITICAL"], 2)

    def test_pmf_upgrade_is_warn_while_downgrade_is_critical(self) -> None:
        payload = {
            "cisco_c9800_wlans": [{"ssid": "UP", "security": "WPA2-ENT", "pmf": "Optional", "vlan_id": 20}],
            "aruba_aos10_ssids": [{"ssid": "UP", "security": "WPA2-ENT", "pmf": "Required", "vlan_id": 20}],
        }
        report = mod.compare_policies(payload)
        self.assertEqual(report["diffs"][0]["severity"], "WARN")
        self.assertEqual(report["summary"]["parity_status"], "WARN_DRIFT")

    def test_malformed_inputs_rejected(self) -> None:
        bad = [
            "bad",
            {"cisco_c9800_wlans": [], "aruba_aos10_ssids": []},
            {"cisco_c9800_wlans": [{"ssid": "X", "security": "WEP", "pmf": "Disabled", "vlan_id": 10}], "aruba_aos10_ssids": []},
            {"cisco_c9800_wlans": [{"ssid": "X", "security": "OPEN", "pmf": "Disabled", "vlan_id": 0}], "aruba_aos10_ssids": []},
            {"cisco_c9800_wlans": [{"ssid": "DUP", "security": "OPEN", "pmf": "Disabled", "vlan_id": 10}, {"ssid": "DUP", "security": "OPEN", "pmf": "Disabled", "vlan_id": 10}], "aruba_aos10_ssids": []},
        ]
        for case in bad:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.compare_policies(case)

    def test_cli_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--format", "json", "--out", str(Path(tmp) / "p.json")]), 2)
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--fail-on", "none", "--out", str(Path(tmp) / "p.md")]), 0)
            self.assertEqual(mod.main(["--input", str(Path(tmp) / "missing.json")]), 1)


if __name__ == "__main__":
    unittest.main()
