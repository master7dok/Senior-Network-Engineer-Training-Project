#!/usr/bin/env python3
"""Unit tests for NAC EKU, KeyUsage, CAP SAN & TEAP Pair Validator."""

from __future__ import annotations

import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.dont_write_bytecode = True

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import validate_nac_cert_eku as vce  # noqa: E402


def make_clean_eku_fixture() -> dict:
    """Create a compliant ISE server + TEAP machine/user cert fixture."""
    return {
        "metadata": {"site": "test-eku", "collected_utc": "2026-12-18T20:10:00Z"},
        "certificates": [
            {
                "cert_id": "ise-eap-srv",
                "role": "ise_eap_server",
                "subject_cn": "ise-psn-01.ise.lab.internal",
                "key_algorithm": "RSA",
                "key_usage": ["digitalSignature", "keyEncipherment"],
                "eku_oids": ["1.3.6.1.5.5.7.3.1"],
                "san": {"upn": "", "dns_names": ["ise-psn-01.ise.lab.internal"]},
                "expected_psn_fqdn": "ise-psn-01.ise.lab.internal",
                "is_ca": False,
                "cap_extraction_rule": "dns_name",
                "binary_comparison_ad_lookup": False,
            },
            {
                "cert_id": "teap-m1",
                "role": "teap_machine",
                "subject_cn": "laptop-01.corp.example",
                "key_algorithm": "ECDSA",
                "key_usage": ["digitalSignature"],
                "eku_oids": ["clientAuth"],
                "san": {"upn": "", "dns_names": ["laptop-01.corp.example"]},
                "is_ca": False,
                "cap_extraction_rule": "dns_name",
                "binary_comparison_ad_lookup": True,
                "expected_ad_dns": "laptop-01.corp.example",
                "teap_pair_id": "pair-1",
            },
            {
                "cert_id": "teap-u1",
                "role": "teap_user",
                "subject_cn": "Alice",
                "key_algorithm": "ECDSA",
                "key_usage": ["digitalSignature"],
                "eku_oids": ["1.3.6.1.5.5.7.3.2"],
                "san": {"upn": "alice@corp.example", "dns_names": []},
                "is_ca": False,
                "cap_extraction_rule": "upn",
                "binary_comparison_ad_lookup": True,
                "expected_ad_upn": "alice@corp.example",
                "teap_pair_id": "pair-1",
            },
        ],
    }


class TestNacCertEkuValidator(unittest.TestCase):
    """Verify 3.2/3.1 EKU checks, KeyUsage rules, ISE CAP SANs, and TEAP chaining."""

    def test_clean_eku_and_teap_pair_exits_zero(self) -> None:
        report = vce.validate_nac_cert_eku(make_clean_eku_fixture())
        self.assertEqual(report.status, "HEALTHY")
        self.assertEqual(report.exit_code, 0)
        self.assertEqual(report.findings, [])
        self.assertEqual(report.teap_pairs_evaluated, 1)

    def test_server_eku_on_client_and_missing_digital_sig_exit_two(self) -> None:
        doc = make_clean_eku_fixture()
        doc["certificates"][1]["eku_oids"] = ["1.3.6.1.5.5.7.3.1"]  # ServerAuth instead of ClientAuth!
        doc["certificates"][1]["key_usage"] = ["keyAgreement"]
        report = vce.validate_nac_cert_eku(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("MISSING_CLIENT_AUTH_EKU", cats)
        self.assertIn("MISSING_KEY_USAGE_DIGITAL_SIGNATURE", cats)

    def test_ise_server_missing_server_auth_and_san_mismatch_exit_two(self) -> None:
        doc = make_clean_eku_fixture()
        srv = doc["certificates"][0]
        srv["eku_oids"] = ["1.3.6.1.5.5.7.3.2"]
        srv["san"]["dns_names"] = ["wrong-psn.ise.lab.internal"]
        report = vce.validate_nac_cert_eku(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("MISSING_SERVER_AUTH_EKU", cats)
        self.assertIn("ISE_SERVER_SAN_DNS_MISMATCH", cats)

    def test_binary_comparison_mismatch_and_incomplete_teap_pair_exit_two(self) -> None:
        doc = make_clean_eku_fixture()
        doc["certificates"][2]["san"]["upn"] = "evil@corp.example"
        doc["certificates"] = doc["certificates"][:2]  # Drop teap_user half of pair-1
        doc["certificates"][1]["expected_ad_dns"] = "other-host.corp.example"
        report = vce.validate_nac_cert_eku(doc)
        self.assertEqual(report.exit_code, 2)
        cats = {f.category for f in report.findings}
        self.assertIn("INCOMPLETE_TEAP_CHAIN_PAIR", cats)
        self.assertIn("ISE_BINARY_COMPARISON_IDENTITY_MISMATCH", cats)

    def test_warn_only_ecdsa_key_encipherment_and_any_eku_exit_one(self) -> None:
        doc = make_clean_eku_fixture()
        doc["certificates"][1]["key_usage"] = ["digitalSignature", "keyEncipherment"]
        doc["certificates"][2]["eku_oids"] = ["1.3.6.1.5.5.7.3.2", "2.5.29.37.0"]
        report = vce.validate_nac_cert_eku(doc)
        self.assertEqual(report.status, "WARN")
        self.assertEqual(report.exit_code, 1)
        self.assertEqual({f.category for f in report.findings}, {"INCOMPATIBLE_ECDSA_KEY_ENCIPHERMENT", "OVERBROAD_ANY_EKU"})

    def test_bundled_fixture_statuses(self) -> None:
        doc = vce.load_input(LAB_DIR / "sample_input.json")
        report = vce.validate_nac_cert_eku(doc)
        self.assertEqual(report.exit_code, 2)
        by_id = {c.cert_id: c for c in report.cert_summaries}
        self.assertEqual(by_id["ise-psn-01-eap"].status, "HEALTHY")
        self.assertEqual(by_id["teap-host-win11-01"].status, "HEALTHY")
        self.assertEqual(by_id["legacy-cn-warn-01"].status, "WARN")
        self.assertEqual(by_id["scep-wrong-eku-fault"].status, "CRITICAL")
        self.assertEqual(by_id["teap-orphan-machine"].status, "CRITICAL")

    def test_cli_json_md_out_and_invalid_role(self) -> None:
        with tempfile.TemporaryDirectory() as tmp:
            tp = Path(tmp)
            clean_p = tp / "clean.json"
            clean_p.write_text(json.dumps(make_clean_eku_fixture()), encoding="utf-8")
            j_out = tp / "eku.json"
            m_out = tp / "eku.md"
            res = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_nac_cert_eku.py"), "--input", str(clean_p), "--json-out", str(j_out), "--md-out", str(m_out)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res.returncode, 0)
            self.assertEqual(json.loads(j_out.read_text(encoding="utf-8"))["status"], "HEALTHY")
            self.assertIn("NAC Certificate EKU", m_out.read_text(encoding="utf-8"))

            bad_p = tp / "bad.json"
            bad_doc = make_clean_eku_fixture()
            bad_doc["certificates"][0]["role"] = "unknown_role"
            bad_p.write_text(json.dumps(bad_doc), encoding="utf-8")
            res_bad = subprocess.run(
                [sys.executable, "-B", str(LAB_DIR / "validate_nac_cert_eku.py"), "--input", str(bad_p)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_bad.returncode, 2)


if __name__ == "__main__":
    unittest.main()
