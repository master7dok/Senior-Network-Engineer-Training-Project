#!/usr/bin/env python3
"""Offline Cloudflare & Akamai Edge SSL, Origin Lock-Down, Cache Key & Terraform WAF auditor."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

NON_HTTP_PREFIXES = ("ssh.", "sftp.", "vpn.", "mail.", "smtp.")
TRACKING_PARAMS = {"utm_source", "utm_medium", "utm_campaign", "fbclid", "gclid"}


@dataclass
class EdgeFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    zone: str
    detail: str


def audit_edge_zones(doc: dict[str, Any]) -> list[EdgeFinding]:
    """Audit Cloudflare SSL modes, origin bypass risks, Akamai cache keys, and Terraform ruleset safety."""
    findings: list[EdgeFinding] = []

    for zone in doc.get("cloudflare_zones", []):
        zname = str(zone.get("zone", "corp.example"))
        ssl_mode = str(zone.get("ssl_mode", "full_strict")).lower()
        if ssl_mode == "flexible" and zone.get("origin_forces_https_301", True):
            findings.append(
                EdgeFinding(
                    "CRITICAL",
                    "CLOUDFLARE_FLEXIBLE_301_LOOP",
                    zname,
                    "SSL mode 'flexible' + origin HTTP->HTTPS 301 redirect causes ERR_TOO_MANY_REDIRECTS.",
                )
            )
        elif ssl_mode in {"off", "flexible"}:
            findings.append(
                EdgeFinding("WARNING", "WEAK_ORIGIN_TLS_MODE", zname, f"Zone '{zname}' uses insecure SSL mode '{ssl_mode}'.")
            )

        if not zone.get("origin_ip_restricted", False) and not zone.get("mtls_origin_pull", False):
            findings.append(
                EdgeFinding(
                    "CRITICAL",
                    "UNPROTECTED_ORIGIN_WAF_BYPASS",
                    zname,
                    "Origin port 443 accepts internet ingress without Edge CIDR allow-list or Authenticated Origin Pulls (mTLS).",
                )
            )

        for rec in zone.get("dns_records", []):
            fqdn = str(rec.get("name", ""))
            if rec.get("proxied", False) and fqdn.startswith(NON_HTTP_PREFIXES) and not rec.get("spectrum", False):
                findings.append(
                    EdgeFinding(
                        "CRITICAL",
                        "NON_HTTP_PROXIED_DROP",
                        fqdn,
                        f"Non-HTTP record '{fqdn}' is Orange-Cloud proxied without Spectrum (drops SSH/SFTP/VPN/SMTP).",
                    )
                )

        if zone.get("terraform_ruleset_managed", False) and int(zone.get("unimported_manual_waf_rules", 0)) > 0:
            findings.append(
                EdgeFinding(
                    "CRITICAL",
                    "TERRAFORM_RULESET_WIPE_RISK",
                    zname,
                    f"Applying monolithic cloudflare_ruleset will overwrite {zone['unimported_manual_waf_rules']} unimported GUI WAF rules.",
                )
            )

    for prop in doc.get("akamai_properties", []):
        pname = str(prop.get("property", "shop"))
        if not prop.get("tiered_distribution", False):
            findings.append(
                EdgeFinding(
                    "WARNING",
                    "AKAMAI_NO_ORIGIN_SHIELD",
                    pname,
                    "Tiered Distribution (Origin Shield) disabled; cache cold-starts amplify origin stampede.",
                )
            )
        ck_params = set(prop.get("cache_key_included_params", []))
        leaked = sorted(ck_params & TRACKING_PARAMS)
        if leaked:
            findings.append(
                EdgeFinding(
                    "CRITICAL",
                    "AKAMAI_CACHE_KEY_FRAGMENTATION",
                    pname,
                    f"Unstripped marketing query params {leaked} in Cache Key force TCP_MISS bursts to origin.",
                )
            )

    return findings


def exit_code_for(findings: list[EdgeFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[EdgeFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# Edge CDN & WAF Origin Audit — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.zone}): {f.detail}")
    if not findings:
        lines.append("Cloudflare Full (Strict)/mTLS, Terraform WAF safety, and Akamai Cache Keys passed cleanly.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Verify Cloudflare and Akamai origin TLS, WAF, and Cache Key hygiene.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("edge_zones.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = audit_edge_zones(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
