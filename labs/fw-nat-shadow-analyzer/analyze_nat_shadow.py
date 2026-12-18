#!/usr/bin/env python3
"""Offline Check Point & PAN-OS NAT/Security Policy shadow & semantics auditor (stdlib only)."""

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
class PolicyFinding:
    severity: str  # CRITICAL | WARNING
    code: str
    vendor: str
    rule_id: str
    detail: str


def _parse_net(cidr: str) -> ipaddress.IPv4Network | ipaddress.IPv6Network:
    return ipaddress.ip_network("0.0.0.0/0" if cidr.lower() == "any" else cidr, strict=False)


def _covers(broad: dict[str, Any], narrow: dict[str, Any]) -> bool:
    bs, ns = _parse_net(broad["src"]), _parse_net(narrow["src"])
    bd, nd = _parse_net(broad["dst"]), _parse_net(narrow["dst"])
    b_ports = set(broad.get("ports", ["any"]))
    n_ports = set(narrow.get("ports", ["any"]))
    port_ok = "any" in b_ports or n_ports.issubset(b_ports)
    zone_ok = (broad.get("src_zone") in {narrow.get("src_zone"), "any"}) and (
        broad.get("dst_zone") in {narrow.get("dst_zone"), "any"}
    )
    return bs.supernet_of(ns) and bd.supernet_of(nd) and port_ok and zone_ok  # type: ignore[arg-type]


def audit_policies(doc: dict[str, Any]) -> list[PolicyFinding]:
    """Audit NAT semantics, rule shadowing, Manual NAT Proxy ARP, and cleanup logging."""
    findings: list[PolicyFinding] = []
    nat_entries = doc.get("nat_entries", [])
    rules = doc.get("security_rules", [])
    vendor = str(doc.get("vendor", "unknown"))

    # Build maps of Pre-NAT VIP -> Post-NAT private IP & target zone
    dnat_vip_to_priv = {
        n["orig_dst"]: (n["trans_dst"], n.get("post_nat_dst_zone"))
        for n in nat_entries
        if n.get("type") in {"dnat", "static_nat"}
    }
    priv_to_vip = {priv: (vip, pzone) for vip, (priv, pzone) in dnat_vip_to_priv.items()}

    for n in nat_entries:
        if vendor == "checkpoint_r82" and n.get("mode") == "manual" and not n.get("proxy_arp_configured", False):
            findings.append(
                PolicyFinding(
                    "CRITICAL",
                    "CP_MANUAL_NAT_MISSING_PROXY_ARP",
                    vendor,
                    n.get("id", "nat"),
                    f"Manual NAT for {n['orig_dst']} lacks Gaia Proxy ARP (local.arp) binding.",
                )
            )

    for idx, r in enumerate(rules):
        rid = str(r.get("id", f"rule-{idx+1}"))
        action = str(r.get("action", "allow")).lower()

        if r.get("is_cleanup", False) and action in {"deny", "drop"} and not r.get("log", False):
            findings.append(
                PolicyFinding(
                    "WARNING",
                    "CLEANUP_DROP_UNLOGGED",
                    vendor,
                    rid,
                    "Explicit cleanup drop rule has logging disabled (blinds SOC/incident triage).",
                )
            )

        # PAN-OS vs Check Point Pre-NAT / Post-NAT rule validation
        if r["dst"] in priv_to_vip and r.get("expects_external_vip", False):
            vip, _ = priv_to_vip[r["dst"]]
            findings.append(
                PolicyFinding(
                    "CRITICAL",
                    "SECURITY_RULE_USED_POSTNAT_IP",
                    vendor,
                    rid,
                    f"Rule matches private Post-NAT IP {r['dst']}; both PAN-OS and Check Point match Pre-NAT IP {vip}.",
                )
            )

        if vendor == "panos" and r["dst"] in dnat_vip_to_priv:
            _, expected_post_zone = dnat_vip_to_priv[r["dst"]]
            if expected_post_zone and r.get("dst_zone") != expected_post_zone:
                findings.append(
                    PolicyFinding(
                        "CRITICAL",
                        "PANOS_DNAT_WRONG_DST_ZONE",
                        vendor,
                        rid,
                        f"PAN-OS DNAT rule matches Pre-NAT VIP {r['dst']} in zone '{r.get('dst_zone')}', expected Post-NAT zone '{expected_post_zone}'.",
                    )
                )

        # Shadow detection against earlier active rules
        for prev in rules[:idx]:
            if not prev.get("enabled", True) or not r.get("enabled", True):
                continue
            if r.get("is_cleanup"):
                continue
            if _covers(prev, r):
                sev = "CRITICAL" if prev.get("action") != r.get("action") else "WARNING"
                findings.append(
                    PolicyFinding(
                        sev,
                        "SHADOWED_SECURITY_RULE",
                        vendor,
                        rid,
                        f"Rule '{rid}' ({r['action']}) is completely shadowed by earlier rule '{prev['id']}' ({prev['action']}).",
                    )
                )
                break

    return findings


def exit_code_for(findings: list[PolicyFinding]) -> int:
    if any(f.severity == "CRITICAL" for f in findings):
        return 2
    if any(f.severity == "WARNING" for f in findings):
        return 1
    return 0


def format_report(findings: list[PolicyFinding], fmt: str) -> str:
    code = exit_code_for(findings)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "FAIL"}[code],
        "critical": sum(1 for f in findings if f.severity == "CRITICAL"),
        "warnings": sum(1 for f in findings if f.severity == "WARNING"),
        "findings": [asdict(f) for f in findings],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# Firewall NAT & Shadow Audit — {payload['status']}"]
    for f in findings:
        lines.append(f"- **[{f.severity}] {f.code}** ({f.vendor} / {f.rule_id}): {f.detail}")
    if not findings:
        lines.append("Zero NAT semantic mismatches, shadowed rules, or unlogged cleanup drops.")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Audit PAN-OS / Check Point NAT & rule shadowing offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("fw_policies.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    findings = audit_policies(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(findings, args.format))
    return exit_code_for(findings)


if __name__ == "__main__":
    raise SystemExit(main())
