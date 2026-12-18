#!/usr/bin/env python3
"""Offline Split-Horizon DNS, _msdcs AD boundary, RFC 1982 SOA & WAPI pagination checker (stdlib only)."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import ipaddress
import json
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True


@dataclass
class DdiFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    zone: str
    detail: str


def compare_soa_rfc1982(a: int, b: int) -> str:
    """Compare 32-bit serials per RFC 1982: returns 'equal', 'a_newer', 'b_newer', or 'undefined'."""
    for n in (a, b):
        if type(n) is not int or not 0 <= n < 2**32:
            raise ValueError(f"Invalid 32-bit SOA serial: {n}")
    if a == b:
        return "equal"
    delta = (a - b) % (2**32)
    if delta == 2**31:
        return "undefined"
    return "a_newer" if delta < 2**31 else "b_newer"


PRIVATE_NETS = (
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.168.0.0/16"),
    ipaddress.ip_network("100.64.0.0/10"),
    ipaddress.ip_network("fc00::/7"),
)


def _is_private_ip(val: str) -> bool:
    try:
        addr = ipaddress.ip_address(val)
        return any(addr in net for net in PRIVATE_NETS)
    except ValueError:
        return False


def audit_ddi_views(doc: dict[str, Any]) -> list[DdiFinding]:
    """Audit internal/external DNS views, _msdcs delegation, SOA parity, and API paging."""
    findings: list[DdiFinding] = []
    corp_zone = str(doc.get("corp_zone", "corp.example"))
    internal = doc.get("internal_view", {})
    external = doc.get("external_view", {})

    # 1. Active Directory _msdcs boundary checks
    msdcs = internal.get("msdcs_delegation", {})
    if not msdcs.get("present", False) or not msdcs.get("targets"):
        findings.append(
            DdiFinding(
                "CRITICAL",
                "MISSING_INTERNAL_MSDCS_DELEGATION",
                f"_msdcs.{corp_zone}",
                "Internal DDI view lacks delegation/forwarding for _msdcs.<forest> to Domain Controllers.",
            )
        )

    ext_records = external.get("records", {})
    for fqdn, values in ext_records.items():
        if "_msdcs" in fqdn or fqdn.endswith(".internal"):
            findings.append(
                DdiFinding(
                    "CRITICAL",
                    "EXTERNAL_INTERNAL_NAMESPACE_LEAK",
                    fqdn,
                    f"Internal/AD record '{fqdn}' leaked into External DNS view.",
                )
            )
        for v in values:
            if _is_private_ip(str(v)):
                findings.append(
                    DdiFinding(
                        "CRITICAL",
                        "EXTERNAL_RFC1918_LEAK",
                        fqdn,
                        f"External DNS record '{fqdn}' answers with RFC 1918 private IP '{v}'.",
                    )
                )

    # 2. Authoritative SOA parity across members
    serials = internal.get("member_soa_serials", {})
    names = list(serials.keys())
    if len(names) >= 2:
        base_name, base_val = names[0], serials[names[0]]
        for peer_name in names[1:]:
            cmp_res = compare_soa_rfc1982(serials[peer_name], base_val)
            if cmp_res == "undefined":
                findings.append(
                    DdiFinding(
                        "CRITICAL",
                        "SOA_HALF_SPACE_UNDEFINED",
                        corp_zone,
                        f"SOA serial comparison between {base_name} ({base_val}) and {peer_name} ({serials[peer_name]}) hits RFC 1982 undefined boundary.",
                    )
                )
            elif cmp_res != "equal":
                findings.append(
                    DdiFinding(
                        "WARNING",
                        "SOA_MEMBER_DRIFT",
                        corp_zone,
                        f"SOA drift detected: {base_name}={base_val} vs {peer_name}={serials[peer_name]} ({cmp_res}).",
                    )
                )

    # 3. Infoblox WAPI / BlueCat pagination cursor integrity check
    paging = doc.get("api_paging_audit", {})
    if paging.get("total_expected") is not None and paging.get("fetched_count") is not None:
        if paging["fetched_count"] < paging["total_expected"] and paging.get("next_page_id_remaining"):
            findings.append(
                DdiFinding(
                    "CRITICAL",
                    "TRUNCATED_API_PAGING_RESULTS",
                    "api_reconciliation",
                    f"API fetch stopped at {paging['fetched_count']}/{paging['total_expected']} objects with unconsumed next_page_id.",
                )
            )

    return findings


def exit_code_for(findings: list[DdiFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[DdiFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# DDI Split-Horizon & SOA Consistency — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.zone}): {f.detail}")
    if not findings:
        lines.append("Split-Horizon views, _msdcs boundary, RFC 1982 SOA serials, and WAPI paging are consistent.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Validate Split-Horizon DDI views and SOA serials offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("ddi_views.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = audit_ddi_views(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
