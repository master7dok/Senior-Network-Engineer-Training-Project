#!/usr/bin/env python3
"""Unit tests for X.509 certificate expiration & cryptographic strength auditor."""

from __future__ import annotations

from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

LAB_DIR = Path(__file__).resolve().parent
if str(LAB_DIR) not in sys.path:
    sys.path.insert(0, str(LAB_DIR))

import audit_certs as ac  # noqa: E402


REF_UTC = datetime(2026, 12, 17, 0, 0, 0, tzinfo=timezone.utc)


def make_cert(
    cert_id: str,
    days_delta: float,
    sig: str = "sha256WithRSAEncryption",
    key_alg: str = "RSA",
    key_bits: int = 2048,
) -> dict:
    """Create a synthetic certificate dict offset from REF_UTC."""
    not_after = REF_UTC + timedelta(days=days_delta)
    return {
        "cert_id": cert_id,
        "common_name": f"{cert_id.lower()}.example.test",
        "platform": "PAN-OS 11.1",
        "service_role": "GlobalProtect Portal",
        "device_host": "lab-fw-01",
        "not_after": not_after.strftime("%Y-%m-%dT%H:%M:%SZ"),
        "signature_algorithm": sig,
        "key_algorithm": key_alg,
        "key_size_bits": key_bits,
    }


class TestCertificateAudit(unittest.TestCase):
    """Test expiry classification boundaries, weak crypto detection, and CLI exit codes."""

    def test_expiry_classification_boundaries(self) -> None:
        cases = [
            (-1.0, "EXPIRED"),
            (0.0, "EXPIRED"),
            (0.5, "CRITICAL"),
            (13.99, "CRITICAL"),
            (14.0, "WARNING"),
            (44.99, "WARNING"),
            (45.0, "OK"),
            (180.0, "OK"),
        ]
        for delta, expected in cases:
            cert = make_cert(f"BOUND-{delta}", delta)
            ev = ac.classify_certificate(cert, reference_dt=REF_UTC)
            self.assertEqual(ev.status, expected, f"Failed boundary delta={delta}")

    def test_weak_crypto_rules_and_dual_flags(self) -> None:
        weak_sha1 = ac.classify_certificate(
            make_cert("WEAK-SHA1", 120, sig="sha1WithRSAEncryption", key_bits=2048),
            reference_dt=REF_UTC,
        )
        self.assertEqual(weak_sha1.status, "WEAK_CRYPTO")
        self.assertIn("WEAK_CRYPTO", weak_sha1.flags)

        weak_rsa1024 = ac.classify_certificate(
            make_cert("WEAK-RSA", 120, sig="sha256WithRSAEncryption", key_bits=1024),
            reference_dt=REF_UTC,
        )
        self.assertEqual(weak_rsa1024.status, "WEAK_CRYPTO")

        weak_ecdsa = ac.classify_certificate(
            make_cert("WEAK-EC", 120, sig="ecdsa-with-SHA256", key_alg="ECDSA", key_bits=192),
            reference_dt=REF_UTC,
        )
        self.assertEqual(weak_ecdsa.status, "WEAK_CRYPTO")

        strong_ecdsa = ac.classify_certificate(
            make_cert("OK-EC", 120, sig="ecdsa-with-SHA256", key_alg="ECDSA", key_bits=256),
            reference_dt=REF_UTC,
        )
        self.assertEqual(strong_ecdsa.status, "OK")

        # Expired + SHA-1 must expose both EXPIRED (primary) and WEAK_CRYPTO in flags
        dual = ac.classify_certificate(
            make_cert("DUAL", -3, sig="sha1WithRSAEncryption", key_bits=1024),
            reference_dt=REF_UTC,
        )
        self.assertEqual(dual.status, "EXPIRED")
        self.assertEqual(dual.flags, ["EXPIRED", "WEAK_CRYPTO"])

    def test_bundled_sample_certs_classification_counts(self) -> None:
        data = ac.load_cert_inventory(LAB_DIR / "sample_certs.json")
        summary = ac.audit_certificates(data)
        self.assertEqual(summary.total_certificates, 8)
        self.assertTrue(summary.has_critical_findings)
        self.assertTrue(summary.has_weak_crypto)
        self.assertEqual(
            summary.counts_by_status,
            {
                "EXPIRED": 1,
                "CRITICAL": 1,
                "WEAK_CRYPTO": 2,
                "WARNING": 2,
                "OK": 2,
            },
        )

    def test_cli_non_zero_exit_on_critical_and_zero_on_warning_or_ok(self) -> None:
        script = LAB_DIR / "audit_certs.py"
        sample_path = LAB_DIR / "sample_certs.json"

        res_crit = subprocess.run(
            [sys.executable, str(script), str(sample_path), "--format", "json"],
            capture_output=True,
            text=True,
            check=False,
        )
        self.assertEqual(res_crit.returncode, 2)
        payload = json.loads(res_crit.stdout)
        self.assertTrue(payload["has_critical_findings"])

        with tempfile.TemporaryDirectory() as tmpdir:
            warn_only_path = Path(tmpdir) / "warn_only.json"
            warn_only_data = {
                "reference_date": "2026-12-17T00:00:00Z",
                "certificates": [
                    make_cert("WARN-1", 30),
                    make_cert("OK-1", 120),
                ],
            }
            warn_only_path.write_text(json.dumps(warn_only_data), encoding="utf-8")
            res_ok = subprocess.run(
                [sys.executable, str(script), str(warn_only_path), "--format", "json"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_ok.returncode, 0)
            self.assertFalse(json.loads(res_ok.stdout)["has_critical_findings"])

            weak_only_path = Path(tmpdir) / "weak_only.json"
            weak_only_data = {
                "reference_date": "2026-12-17T00:00:00Z",
                "certificates": [
                    make_cert("WEAK-1", 120, sig="sha1WithRSAEncryption", key_bits=2048),
                ],
            }
            weak_only_path.write_text(json.dumps(weak_only_data), encoding="utf-8")
            res_weak_default = subprocess.run(
                [sys.executable, str(script), str(weak_only_path)],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_weak_default.returncode, 0)

            res_weak_strict = subprocess.run(
                [sys.executable, str(script), str(weak_only_path), "--fail-on-weak"],
                capture_output=True,
                text=True,
                check=False,
            )
            self.assertEqual(res_weak_strict.returncode, 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
