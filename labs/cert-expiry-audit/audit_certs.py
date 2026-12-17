#!/usr/bin/env python3
"""Enterprise X.509 certificate lifecycle and cryptographic strength auditor (stdlib only).

Classifies certificate metadata into:
- EXPIRED:      not_after <= reference_date (triggers non-zero exit code 2)
- CRITICAL:     0 < days_remaining < critical_days (default 14d; triggers exit code 2)
- WEAK_CRYPTO:  deprecated signature hash (SHA-1 / MD5) or insufficient key size
                (RSA < 2048 bits, EC/ECDSA < 256 bits, DSA any size)
- WARNING:      critical_days <= days_remaining < warning_days (default 45d)
- OK:           valid >= warning_days and strong cryptography

Precedence for primary `status` is: EXPIRED > CRITICAL > WEAK_CRYPTO > WARNING > OK.
All triggered conditions are always preserved in `flags` so dual issues (e.g. an expired
SHA-1 certificate) never mask each other.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any


WEAK_HASH_TOKENS = ("sha1", "sha-1", "md5", "md4", "md2")
STATUS_RANK = {
    "EXPIRED": 0,
    "CRITICAL": 1,
    "WEAK_CRYPTO": 2,
    "WARNING": 3,
    "OK": 4,
}


@dataclass(frozen=True)
class CertEvaluation:
    """Evaluated status and metadata for one X.509 certificate."""

    cert_id: str
    common_name: str
    platform: str
    service_role: str
    device_host: str
    not_after: str
    days_remaining: float
    signature_algorithm: str
    key_algorithm: str
    key_size_bits: int
    status: str
    flags: list[str]
    reasons: list[str]
    recommended_action: str


@dataclass(frozen=True)
class CertAuditSummary:
    """Aggregated certificate audit output."""

    reference_date: str
    critical_days: int
    warning_days: int
    total_certificates: int
    counts_by_status: dict[str, int]
    has_critical_findings: bool
    has_weak_crypto: bool
    results: list[CertEvaluation]


def parse_utc_timestamp(value: str) -> datetime:
    """Parse an ISO-8601 UTC timestamp into a timezone-aware datetime."""
    cleaned = value.strip()
    if cleaned.endswith("Z"):
        cleaned = cleaned[:-1] + "+00:00"
    dt = datetime.fromisoformat(cleaned)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def load_cert_inventory(path: Path) -> dict[str, Any]:
    """Load and validate certificate metadata inventory JSON."""
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except OSError as exc:
        raise ValueError(f"Unable to read certificate file {path}: {exc}") from exc
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON in {path}: {exc}") from exc

    if not isinstance(data, dict) or not isinstance(data.get("certificates"), list):
        raise ValueError("Certificate inventory must be a JSON object with a 'certificates' list.")

    required = (
        "cert_id",
        "common_name",
        "platform",
        "service_role",
        "not_after",
        "signature_algorithm",
        "key_algorithm",
        "key_size_bits",
    )
    for idx, cert in enumerate(data["certificates"]):
        if not isinstance(cert, dict):
            raise ValueError(f"Certificate entry #{idx} must be an object.")
        for key in required:
            if key not in cert:
                raise ValueError(f"Certificate entry #{idx} missing required field '{key}'.")
        parse_utc_timestamp(str(cert["not_after"]))
        if not isinstance(cert["key_size_bits"], int) or cert["key_size_bits"] <= 0:
            raise ValueError(f"Certificate {cert['cert_id']} has invalid key_size_bits.")
    return data


def detect_weak_crypto(
    signature_algorithm: str,
    key_algorithm: str,
    key_size_bits: int,
    min_rsa_bits: int = 2048,
    min_ecdsa_bits: int = 256,
) -> list[str]:
    """Return list of cryptographic weakness descriptions, or empty list if strong."""
    issues: list[str] = []
    sig_lower = signature_algorithm.lower()
    key_upper = key_algorithm.upper()

    if any(token in sig_lower for token in WEAK_HASH_TOKENS):
        issues.append(f"Deprecated signature algorithm '{signature_algorithm}'.")

    if key_upper == "RSA" and key_size_bits < min_rsa_bits:
        issues.append(f"Weak RSA key length {key_size_bits} bits (minimum {min_rsa_bits}).")
    elif key_upper in {"EC", "ECDSA"} and key_size_bits < min_ecdsa_bits:
        issues.append(f"Weak ECDSA curve length {key_size_bits} bits (minimum {min_ecdsa_bits}).")
    elif key_upper == "DSA":
        issues.append(f"Deprecated DSA key algorithm ({key_size_bits} bits).")

    return issues


def classify_certificate(
    cert: dict[str, Any],
    reference_dt: datetime,
    critical_days: int = 14,
    warning_days: int = 45,
    min_rsa_bits: int = 2048,
    min_ecdsa_bits: int = 256,
) -> CertEvaluation:
    """Classify one certificate into EXPIRED, CRITICAL, WEAK_CRYPTO, WARNING, or OK."""
    not_after_dt = parse_utc_timestamp(str(cert["not_after"]))
    delta_seconds = (not_after_dt - reference_dt).total_seconds()
    days_remaining = round(delta_seconds / 86400.0, 2)

    flags: list[str] = []
    reasons: list[str] = []

    if delta_seconds <= 0:
        flags.append("EXPIRED")
        reasons.append(f"Certificate expired ({days_remaining} days relative to reference UTC).")
    elif delta_seconds < critical_days * 86400:
        flags.append("CRITICAL")
        reasons.append(f"Expires in {days_remaining} days (< {critical_days}d critical window).")
    elif delta_seconds < warning_days * 86400:
        flags.append("WARNING")
        reasons.append(f"Expires in {days_remaining} days (< {warning_days}d warning window).")

    weak_reasons = detect_weak_crypto(
        signature_algorithm=str(cert["signature_algorithm"]),
        key_algorithm=str(cert["key_algorithm"]),
        key_size_bits=int(cert["key_size_bits"]),
        min_rsa_bits=min_rsa_bits,
        min_ecdsa_bits=min_ecdsa_bits,
    )
    if weak_reasons:
        flags.append("WEAK_CRYPTO")
        reasons.extend(weak_reasons)

    if not flags:
        status = "OK"
        reasons.append(f"Valid for {days_remaining} days with compliant cryptography.")
        action = "No immediate action; monitor on normal 45-day renewal schedule."
    else:
        ordered_flags = sorted(flags, key=lambda item: STATUS_RANK.get(item, 99))
        status = ordered_flags[0]
        if status == "EXPIRED":
            action = (
                "Emergency renewal: stage backup alias, deploy CA-signed replacement, "
                "and verify endpoint trust chain before cutover."
            )
        elif status == "CRITICAL":
            action = (
                "Urgent renewal (<14d): generate CSR, verify SAN/EKU, test on standby/canary "
                "node, and maintain prior certificate alias for instant rollback."
            )
        elif status == "WEAK_CRYPTO":
            action = (
                "Re-issue with SHA-256+ and RSA-2048+ or ECDSA-P256; validate legacy client "
                "compatibility before phasing out weak certificate."
            )
        else:
            action = "Open change ticket to renew certificate within standard maintenance window."

    return CertEvaluation(
        cert_id=str(cert["cert_id"]),
        common_name=str(cert["common_name"]),
        platform=str(cert["platform"]),
        service_role=str(cert["service_role"]),
        device_host=str(cert.get("device_host", "unknown")),
        not_after=not_after_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
        days_remaining=days_remaining,
        signature_algorithm=str(cert["signature_algorithm"]),
        key_algorithm=str(cert["key_algorithm"]),
        key_size_bits=int(cert["key_size_bits"]),
        status=status,
        flags=sorted(flags, key=lambda item: STATUS_RANK.get(item, 99)),
        reasons=reasons,
        recommended_action=action,
    )


def audit_certificates(
    data: dict[str, Any],
    reference_dt: datetime | None = None,
    critical_days: int | None = None,
    warning_days: int | None = None,
) -> CertAuditSummary:
    """Evaluate all certificates in the inventory."""
    thresholds = data.get("thresholds", {})
    eff_critical = critical_days if critical_days is not None else int(thresholds.get("critical_days", 14))
    eff_warning = warning_days if warning_days is not None else int(thresholds.get("warning_days", 45))
    min_rsa = int(thresholds.get("min_rsa_bits", 2048))
    min_ecdsa = int(thresholds.get("min_ecdsa_bits", 256))

    if eff_critical <= 0 or eff_warning <= eff_critical:
        raise ValueError("Thresholds must satisfy 0 < critical_days < warning_days.")

    if reference_dt is None:
        raw_ref = data.get("reference_date")
        reference_dt = parse_utc_timestamp(raw_ref) if raw_ref else datetime.now(timezone.utc)

    results = [
        classify_certificate(
            cert,
            reference_dt=reference_dt,
            critical_days=eff_critical,
            warning_days=eff_warning,
            min_rsa_bits=min_rsa,
            min_ecdsa_bits=min_ecdsa,
        )
        for cert in data["certificates"]
    ]
    results.sort(key=lambda r: (STATUS_RANK.get(r.status, 99), r.days_remaining, r.cert_id))

    counts = dict(sorted(Counter(r.status for r in results).items(), key=lambda kv: STATUS_RANK.get(kv[0], 99)))
    has_critical = any(r.status in {"EXPIRED", "CRITICAL"} for r in results)
    has_weak = any("WEAK_CRYPTO" in r.flags for r in results)

    return CertAuditSummary(
        reference_date=reference_dt.strftime("%Y-%m-%dT%H:%M:%SZ"),
        critical_days=eff_critical,
        warning_days=eff_warning,
        total_certificates=len(results),
        counts_by_status=counts,
        has_critical_findings=has_critical,
        has_weak_crypto=has_weak,
        results=results,
    )


def render_json(summary: CertAuditSummary) -> str:
    """Render certificate audit summary as formatted JSON."""
    payload = {
        "reference_date": summary.reference_date,
        "critical_days": summary.critical_days,
        "warning_days": summary.warning_days,
        "total_certificates": summary.total_certificates,
        "counts_by_status": summary.counts_by_status,
        "has_critical_findings": summary.has_critical_findings,
        "has_weak_crypto": summary.has_weak_crypto,
        "results": [asdict(r) for r in summary.results],
    }
    return json.dumps(payload, indent=2)


def render_markdown(summary: CertAuditSummary) -> str:
    """Render certificate audit summary as a Markdown report."""
    lines = [
        "# X.509 Certificate Lifecycle & Cryptography Audit",
        "",
        f"- **Reference UTC**: `{summary.reference_date}`",
        f"- **Thresholds**: `CRITICAL < {summary.critical_days}d`, `WARNING < {summary.warning_days}d`",
        f"- **Total Certificates**: `{summary.total_certificates}`",
        "- **Summary**: " + ", ".join(f"{k}: {v}" for k, v in summary.counts_by_status.items()),
        "",
        "| Status | Cert ID | Common Name | Platform | Days Left | Crypto | Reasons |",
        "| --- | --- | --- | --- | ---: | --- | --- |",
    ]
    for r in summary.results:
        crypto = f"{r.key_algorithm}-{r.key_size_bits} / {r.signature_algorithm}"
        reasons = "; ".join(r.reasons).replace("|", "\\|")
        lines.append(
            f"| `{r.status}` | `{r.cert_id}` | `{r.common_name}` | {r.platform} | "
            f"`{r.days_remaining}` | `{crypto}` | {reasons} |"
        )
    lines.extend([
        "",
        "> **Pre-Cutover Warning:** Never delete an expiring certificate from ISE, ClearPass, or PAN-OS until the replacement certificate and full CA trust chain pass client verification and the prior alias is retained for deterministic rollback.",
    ])
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    parser = argparse.ArgumentParser(
        description="Classify X.509 certificate expiration and cryptographic strength."
    )
    parser.add_argument(
        "inventory",
        type=Path,
        nargs="?",
        default=Path(__file__).resolve().parent / "sample_certs.json",
        help="Path to certificate metadata JSON file (default: sample_certs.json).",
    )
    parser.add_argument(
        "--reference-date",
        help="Override reference UTC timestamp (ISO-8601, e.g. 2026-12-17T00:00:00Z).",
    )
    parser.add_argument("--critical-days", type=int, help="Days threshold for CRITICAL (default 14).")
    parser.add_argument("--warning-days", type=int, help="Days threshold for WARNING (default 45).")
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Output format (default: markdown).",
    )
    parser.add_argument(
        "--fail-on-weak",
        action="store_true",
        help="Also return non-zero exit code (2) on WEAK_CRYPTO findings.",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point; exits 2 on EXPIRED/CRITICAL findings (or WEAK_CRYPTO with --fail-on-weak)."""
    args = parse_args(argv)
    try:
        data = load_cert_inventory(args.inventory)
        ref_dt = parse_utc_timestamp(args.reference_date) if args.reference_date else None
        summary = audit_certificates(
            data,
            reference_dt=ref_dt,
            critical_days=args.critical_days,
            warning_days=args.warning_days,
        )
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    output = render_json(summary) if args.format == "json" else render_markdown(summary)
    print(output)

    if summary.has_critical_findings or (args.fail_on_weak and summary.has_weak_crypto):
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
