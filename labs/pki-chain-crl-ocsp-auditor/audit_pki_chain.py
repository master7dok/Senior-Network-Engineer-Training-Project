#!/usr/bin/env python3
"""Offline Enterprise PKI chain, SAN/EKU, CRL NextUpdate & 47-day proportional lifetime auditor."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True


@dataclass
class PkiFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    subject: str
    detail: str


def _parse_iso(ts: str) -> datetime:
    return datetime.fromisoformat(ts.replace("Z", "+00:00"))


def audit_pki_inventory(doc: dict[str, Any]) -> list[PkiFinding]:
    """Audit X.509 chains, CDP/AIA URLs, RADIUS limits, CRL NextUpdate, and proportional expiry."""
    findings: list[PkiFinding] = []
    now = _parse_iso(str(doc["reference_now"]))

    for crl in doc.get("crls", []):
        name = str(crl.get("name", "crl"))
        url = str(crl.get("url", ""))
        next_upd = _parse_iso(str(crl["next_update"]))
        if url.startswith("https://"):
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "CIRCULAR_HTTPS_CDP_AIA_URL",
                    name,
                    f"CRL URL '{url}' uses https:// (creates circular TLS dependency).",
                )
            )
        if url.startswith("ldap://") and crl.get("non_ad_clients_consume", False):
            findings.append(
                PkiFinding(
                    "WARNING",
                    "UNREACHABLE_LDAP_CDP_FIRST",
                    name,
                    f"CRL URL '{url}' places ldap:// before http:// for non-AD switches/firewalls.",
                )
            )
        rem_hours = (next_upd - now).total_seconds() / 3600.0
        if rem_hours <= 0:
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "CRL_EXPIRED",
                    name,
                    f"CRL '{name}' NextUpdate expired {abs(rem_hours):.1f}h ago (chain validation offline!).",
                )
            )
        elif rem_hours < 24 * 14:
            findings.append(
                PkiFinding(
                    "WARNING",
                    "CRL_EXPIRING_SOON",
                    name,
                    f"CRL '{name}' NextUpdate expires in {rem_hours/24:.1f} days.",
                )
            )

    for cert in doc.get("certificates", []):
        cn = str(cert.get("common_name", "unknown"))
        chain = [str(x).lower() for x in cert.get("presented_chain", [])]
        if "leaf" in chain and "intermediate" not in chain and cert.get("signed_by_intermediate", True):
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "MISSING_INTERMEDIATE_SUBCA",
                    cn,
                    f"Server '{cn}' serves leaf without Intermediate Sub-CA (breaks Python/iOS with verify code 21).",
                )
            )

        sans = cert.get("sans", [])
        if not sans:
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "MISSING_SAN_EXTENSION",
                    cn,
                    f"Certificate '{cn}' lacks Subject Alternative Name (SAN); rejected by modern TLS stacks.",
                )
            )

        eku = set(cert.get("eku", []))
        role = str(cert.get("role", "server")).lower()
        if role in {"server", "radius"} and "serverAuth" not in eku:
            findings.append(PkiFinding("CRITICAL", "MISSING_REQUIRED_EKU", cn, f"{role} cert '{cn}' lacks serverAuth EKU."))
        if role in {"eap_client", "mtls_client"} and "clientAuth" not in eku:
            findings.append(PkiFinding("CRITICAL", "MISSING_REQUIRED_EKU", cn, f"{role} cert '{cn}' lacks clientAuth EKU."))

        if cert.get("is_proxy_subca", False) and (not cert.get("ca_true", False) or cert.get("pathlen") != 0):
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "UNSAFE_PROXY_SUBCA_CONSTRAINTS",
                    cn,
                    f"Proxy Sub-CA '{cn}' must enforce BasicConstraints CA:TRUE, pathlen:0.",
                )
            )

        not_before = _parse_iso(str(cert["not_before"]))
        not_after = _parse_iso(str(cert["not_after"]))
        total_days = (not_after - not_before).total_seconds() / 86400.0
        rem_days = (not_after - now).total_seconds() / 86400.0
        if role == "radius" and total_days > 397:
            findings.append(
                PkiFinding(
                    "CRITICAL",
                    "APPLE_397_DAY_RADIUS_VIOLATION",
                    cn,
                    f"RADIUS cert '{cn}' total validity {total_days:.0f}d exceeds 397-day Apple macOS/iOS limit.",
                )
            )
        if total_days > 0:
            pct = (rem_days / total_days) * 100.0
            if rem_days <= 0:
                findings.append(PkiFinding("CRITICAL", "CERT_EXPIRED", cn, f"Certificate '{cn}' expired."))
            elif pct < 15.0:
                findings.append(
                    PkiFinding("CRITICAL", "CERT_LIFETIME_CRITICAL_PCT", cn, f"'{cn}' has {pct:.1f}% lifetime left (<15%).")
                )
            elif pct < 33.0:
                findings.append(
                    PkiFinding("WARNING", "CERT_LIFETIME_BELOW_33_PCT", cn, f"'{cn}' has {pct:.1f}% lifetime left (<33%).")
                )

    return findings


def exit_code_for(findings: list[PkiFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[PkiFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# Enterprise PKI & CRL Audit — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.subject}): {f.detail}")
    if not findings:
        lines.append("All X.509 chains, SAN/EKU attributes, CRL NextUpdate deadlines, and lifetimes passed.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit X.509 chains, CRL NextUpdate, and 47-day readiness offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("pki_inventory.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = audit_pki_inventory(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
