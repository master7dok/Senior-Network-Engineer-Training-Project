import json
from pathlib import Path
import tempfile
import unittest

import evaluate_wifi_migration as mod

SAMPLE = Path(__file__).with_name("sample_input.json")


def _perfect_site(site_id: str = "SITE-01", **overrides) -> dict:
    base = {
        "site_id": site_id,
        "region": "NA",
        "ap_count": 20,
        "rf_survey_signed": True,
        "poe_budget_verified": True,
        "vlan_dhcp_verified": True,
        "nac_radius_verified": True,
        "aruba_central_staged": True,
        "rollback_plan_tested": True,
        "change_window_approved": True,
        "firmware_parity_status": "VERIFIED",
        "cable_cert_pass_pct": 99.5,
        "active_p1_incidents": 0,
        "evidence_timestamp": "2026-12-10T00:00:00Z",
    }
    base.update(overrides)
    return base


class WifiMigrationReadinessTests(unittest.TestCase):
    def test_sample_input_has_50_sites_and_fail_safe_counts(self) -> None:
        payload = json.loads(SAMPLE.read_text(encoding="utf-8"))
        report = mod.evaluate_portfolio(payload)
        self.assertEqual(report["summary"]["total_sites"], 50)
        dc = report["summary"]["decision_counts"]
        self.assertGreater(dc["GO"], 0)
        self.assertGreater(dc["NO_GO"], 0)
        self.assertGreater(dc["BLOCKED_MISSING_EVIDENCE"], 0)
        self.assertEqual(dc["GO"] + dc["NO_GO"] + dc["BLOCKED_MISSING_EVIDENCE"], 50)

    def test_missing_or_null_evidence_never_passes(self) -> None:
        s1 = _perfect_site("MISS-1", rf_survey_signed=None)
        s2 = _perfect_site("MISS-2")
        del s2["nac_radius_verified"]
        s3 = _perfect_site("MISS-3", evidence_timestamp=None)
        s4 = _perfect_site("MISS-4", cable_cert_pass_pct="99.0")  # wrong type (string)
        report = mod.evaluate_portfolio({"as_of_date": "2026-12-19T00:00:00Z", "sites": [s1, s2, s3, s4]})
        for st in report["sites"]:
            self.assertEqual(st["decision"], "BLOCKED_MISSING_EVIDENCE")
            self.assertEqual(st["recommended_wave"], "HOLD")

    def test_wave_assignment_boundary_at_40_vs_41_aps(self) -> None:
        payload = {
            "as_of_date": "2026-12-19T00:00:00Z",
            "sites": [_perfect_site("W40", ap_count=40), _perfect_site("W41", ap_count=41)],
        }
        by_id = {s["site_id"]: s for s in mod.evaluate_portfolio(payload)["sites"]}
        self.assertEqual(by_id["W40"]["recommended_wave"], "WAVE_1")
        self.assertEqual(by_id["W41"]["recommended_wave"], "WAVE_2")

    def test_evidence_staleness_and_cable_pct_boundaries(self) -> None:
        payload = {
            "as_of_date": "2026-12-31T00:00:00Z",
            "sites": [
                _perfect_site("EXACT-OK", evidence_timestamp="2026-12-01T00:00:00Z", cable_cert_pass_pct=98.0),
                _perfect_site("STALE", evidence_timestamp="2026-11-30T23:59:59Z", cable_cert_pass_pct=98.0),
                _perfect_site("CABLE-LOW", evidence_timestamp="2026-12-20T00:00:00Z", cable_cert_pass_pct=97.9),
            ],
        }
        by_id = {s["site_id"]: s for s in mod.evaluate_portfolio(payload, max_evidence_age_days=30, min_cable_pct=98.0)["sites"]}
        self.assertEqual(by_id["EXACT-OK"]["decision"], "GO")
        self.assertEqual(by_id["STALE"]["decision"], "NO_GO")
        self.assertEqual(by_id["CABLE-LOW"]["decision"], "NO_GO")

    def test_p1_incident_and_failed_firmware_block_go(self) -> None:
        payload = {
            "as_of_date": "2026-12-19T00:00:00Z",
            "sites": [
                _perfect_site("P1", active_p1_incidents=1),
                _perfect_site("FW", firmware_parity_status="PENDING"),
            ],
        }
        by_id = {s["site_id"]: s for s in mod.evaluate_portfolio(payload)["sites"]}
        self.assertEqual(by_id["P1"]["decision"], "NO_GO")
        self.assertEqual(by_id["FW"]["decision"], "NO_GO")

    def test_malformed_inputs_and_duplicate_site_ids_raise_value_error(self) -> None:
        bad = [
            [],
            {"sites": []},
            {"sites": [_perfect_site("DUP"), _perfect_site("DUP")]},
            {"sites": [_perfect_site("BAD-AP", ap_count=-1)]},
            {"sites": [{"region": "NA", "ap_count": 5}]},
        ]
        for case in bad:
            with self.subTest(case=case):
                with self.assertRaises(ValueError):
                    mod.evaluate_portfolio(case)

    def test_cli_exit_codes(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--fail-on", "any-hold", "--out", str(Path(tmp) / "m.md")]), 2)
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--fail-on", "missing", "--out", str(Path(tmp) / "m.json"), "--format", "json"]), 2)
            self.assertEqual(mod.main(["--input", str(SAMPLE), "--fail-on", "none", "--out", str(Path(tmp) / "m2.md")]), 0)
            self.assertEqual(mod.main(["--input", str(Path(tmp) / "missing.json")]), 1)


if __name__ == "__main__":
    unittest.main()
