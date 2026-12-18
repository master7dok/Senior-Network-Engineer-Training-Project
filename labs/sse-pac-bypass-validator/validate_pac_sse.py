#!/usr/bin/env python3
"""Offline SSE PAC, 100.64.0.0/16 ZPA coexistence, DoH canary & VPN bypass auditor (stdlib only)."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import ipaddress
import json
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True


@dataclass
class SseFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    scope: str
    detail: str


def audit_sse_bundle(doc: dict[str, Any]) -> list[SseFinding]:
    """Validate PAC 100.64.0.0/16 handling, VPN headend exclusions, DoH blocking & ZTNA segments."""
    findings: list[SseFinding] = []
    pac_rules = doc.get("pac_routes", [])
    bypass_ips = set(doc.get("tunnel2_bypass_ips", []))
    vpn_headends = [str(x) for x in doc.get("legacy_vpn_headends", [])]

    # 1. Verify 100.64.0.0/16 is routed DIRECT (never wrapped into ZIA PROXY!)
    cgnat_rule = next((r for r in pac_rules if r.get("prefix") == "100.64.0.0/16"), None)
    if not cgnat_rule or str(cgnat_rule.get("action", "")).upper() != "DIRECT":
        findings.append(
            SseFinding(
                "CRITICAL",
                "ZPA_CGNAT_NOT_DIRECT_IN_PAC",
                "pac_routes",
                "100.64.0.0/16 MUST return DIRECT in PAC; proxying into ZIA breaks all ZPA apps.",
            )
        )

    # 2. Verify every legacy VPN headend IP is exempted in Tunnel 2.0 / CFW bypass
    for gw in vpn_headends:
        if gw not in bypass_ips:
            findings.append(
                SseFinding(
                    "CRITICAL",
                    "VPN_HEADEND_MISSING_FROM_BYPASS",
                    gw,
                    f"Legacy VPN gateway IP '{gw}' is missing from Tunnel 2.0 bypass (double-encap disconnect).",
                )
            )

    # 3. Verify Tunnel 2.0 UDP/443 permitted (prevent TCP-over-TCP TLS fallback)
    if not doc.get("udp_443_permitted", True):
        findings.append(
            SseFinding(
                "WARNING",
                "UDP_443_BLOCKED_TLS_FALLBACK",
                "transport",
                "UDP/443 is blocked toward SSE edge; endpoints suffer TCP-over-TCP TLS fallback jitter.",
            )
        )

    # 4. Verify Browser DoH canary defense & Split Tunnel Include/Exclude conflict
    if doc.get("doh_canary_answer", "NXDOMAIN").upper() != "NXDOMAIN" or not doc.get("browser_doh_gpo_disabled", False):
        findings.append(
            SseFinding(
                "CRITICAL",
                "BROWSER_DOH_BYPASS_RISK",
                "dns_interception",
                "Browser DoH not disabled / use-application-dns.net does not return NXDOMAIN (ZPA/NPA DNS bypass).",
            )
        )

    # 5. Detect broad RFC 1918 Exclude shadowing WARP/ZPA Private Network CIDRs
    excludes = [ipaddress.ip_network(x, strict=False) for x in doc.get("split_tunnel_exclude_cidrs", [])]
    private_apps = [ipaddress.ip_network(x, strict=False) for x in doc.get("private_routed_cidrs", [])]
    for app_net in private_apps:
        for ex in excludes:
            if ex.overlaps(app_net) and ex.prefixlen <= app_net.prefixlen:
                findings.append(
                    SseFinding(
                        "CRITICAL",
                        "PRIVATE_CIDR_SHADOWED_BY_SPLIT_EXCLUDE",
                        str(app_net),
                        f"Private app route {app_net} is swallowed by Split Tunnel Exclude {ex}.",
                    )
                )

    # 6. Check ZTNA wildcard segment shadows vs explicit subdomains
    segs = [str(s) for s in doc.get("ztna_app_segments", [])]
    wildcards = [s for s in segs if s.startswith("*.")]
    for wc in wildcards:
        suffix = wc[1:]
        for exact in segs:
            if exact != wc and not exact.startswith("*.") and exact.endswith(suffix):
                findings.append(
                    SseFinding(
                        "WARNING",
                        "OVERLAPPING_ZTNA_WILDCARD_SEGMENT",
                        exact,
                        f"Exact segment '{exact}' overlaps wildcard '{wc}' (check policy precedence).",
                    )
                )

    # 7. Basic PAC brace balance check if pac_raw included
    pac_raw = str(doc.get("pac_raw", ""))
    if pac_raw and (pac_raw.count("{") != pac_raw.count("}") or not re.search(r"FindProxyForURL\s*\(", pac_raw)):
        findings.append(SseFinding("CRITICAL", "INVALID_PAC_SYNTAX", "pac_raw", "PAC script syntax/braces invalid."))

    return findings


def exit_code_for(findings: list[SseFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[SseFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# SSE PAC & ZTNA Bypass Audit — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.scope}): {f.detail}")
    if not findings:
        lines.append("PAC 100.64 DIRECT, VPN headend exclusions, DoH defense, and Split-Tunnel boundaries are clean.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate SSE PAC files and ZTNA split-tunnel rules offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("sse_steering_bundle.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = audit_sse_bundle(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
