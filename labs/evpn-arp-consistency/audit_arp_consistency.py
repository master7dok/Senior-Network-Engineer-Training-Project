#!/usr/bin/env python3
"""Offline EVPN ARP Suppression, L2RIB, Local MAC & Type-2 Consistency Auditor.

Cross-checks four tables plus SVI Anycast Gateway parity per L2VNI:
1. Local L2 MAC table (`local_mac_table`)
2. ARP suppression cache (`arp_suppression_cache` / `suppress-arp`)
3. L2RIB (`l2rib_mac_ip` / `l2route mac-ip`)
4. Remote BGP EVPN Type-2 MAC+IP routes (`remote_bgp_type2`)
5. SVI Anycast Gateway MAC & IP parity across VTEPs (`svi_anycast_gateways`)

Classifies findings into:
- MAC_ONLY_NO_IP (WARN)
- SILENT_HOST_NO_CACHE (WARN)
- STALE_SUPPRESSION_ENTRY (FAIL)
- MAC_IP_MISMATCH (FAIL)
- ANYCAST_GW_MISMATCH (FAIL)

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
HEX_12_RE = re.compile(r"^[0-9a-fA-F]{12}$")


def _normalize_mac(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid MAC address '{raw}' in {context}.")
    cleaned = re.sub(r"[:\-.]", "", raw.strip())
    if not HEX_12_RE.match(cleaned):
        raise ValueError(f"Invalid MAC address format '{raw}' in {context}.")
    lower = cleaned.lower()
    return ":".join(lower[i : i + 2] for i in range(0, 12, 2))


def _validate_ip(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid IP address '{raw}' in {context}.")
    try:
        return str(ipaddress.ip_address(raw.strip()))
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{raw}' in {context}: {exc}") from exc


def _validate_ip_interface(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid SVI IP/prefix '{raw}' in {context}.")
    try:
        iface = ipaddress.ip_interface(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid SVI IP/prefix '{raw}' in {context}: {exc}") from exc
    return str(iface)


def _validate_vni(raw: Any, context: str) -> int:
    if isinstance(raw, bool) or not isinstance(raw, int) or not (1 <= raw <= 16777215):
        raise ValueError(f"Invalid VNI '{raw}' in {context}; must be integer 1..16777215.")
    return raw


def audit_arp_consistency(data: dict[str, Any]) -> dict[str, Any]:
    """Cross-check local MAC, ARP suppression cache, L2RIB, Type-2 routes, and Anycast GW per VNI."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    raw_vnis = data.get("vnis")
    if not isinstance(raw_vnis, list) or not raw_vnis:
        raise ValueError("'vnis' must be a non-empty JSON array.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"
    seen_vnis: set[int] = set()
    findings: list[dict[str, Any]] = []
    vni_summaries: list[dict[str, Any]] = []

    def add_finding(category: str, severity: str, vni: int, subject: str, detail: str) -> None:
        findings.append({
            "category": category,
            "severity": severity,
            "vni": vni,
            "subject": subject,
            "detail": detail,
        })

    for idx, entry in enumerate(raw_vnis):
        if not isinstance(entry, dict):
            raise ValueError(f"vnis[{idx}] must be a JSON object.")
        vni = _validate_vni(entry.get("vni"), f"vnis[{idx}].vni")
        if vni in seen_vnis:
            raise ValueError(f"Duplicate VNI {vni} in vnis[].")
        seen_vnis.add(vni)

        raw_local = entry.get("local_mac_table", [])
        raw_arp = entry.get("arp_suppression_cache", [])
        raw_l2rib = entry.get("l2rib_mac_ip", [])
        raw_type2 = entry.get("remote_bgp_type2", [])
        raw_gws = entry.get("svi_anycast_gateways", [])

        for field_name, raw_val in (
            ("local_mac_table", raw_local),
            ("arp_suppression_cache", raw_arp),
            ("l2rib_mac_ip", raw_l2rib),
            ("remote_bgp_type2", raw_type2),
            ("svi_anycast_gateways", raw_gws),
        ):
            if not isinstance(raw_val, list):
                raise ValueError(f"vnis[{vni}].{field_name} must be a JSON array.")

        # Parse 4 tables
        local_macs: dict[str, dict[str, Any]] = {}
        for i, item in enumerate(raw_local):
            if not isinstance(item, dict):
                raise ValueError(f"vnis[{vni}].local_mac_table[{i}] must be a JSON object.")
            mac = _normalize_mac(item.get("mac"), f"vnis[{vni}].local_mac_table[{i}].mac")
            local_macs[mac] = {"mac": mac, "interface": item.get("interface")}

        arp_entries: list[dict[str, str]] = []
        arp_by_mac: dict[str, set[str]] = {}
        for i, item in enumerate(raw_arp):
            if not isinstance(item, dict):
                raise ValueError(f"vnis[{vni}].arp_suppression_cache[{i}] must be a JSON object.")
            mac = _normalize_mac(item.get("mac"), f"vnis[{vni}].arp_suppression_cache[{i}].mac")
            ip_str = _validate_ip(item.get("ip"), f"vnis[{vni}].arp_suppression_cache[{i}].ip")
            arp_entries.append({"mac": mac, "ip": ip_str})
            arp_by_mac.setdefault(mac, set()).add(ip_str)

        l2rib_entries: list[dict[str, str | None]] = []
        l2rib_ips_by_mac: dict[str, set[str]] = {}
        for i, item in enumerate(raw_l2rib):
            if not isinstance(item, dict):
                raise ValueError(f"vnis[{vni}].l2rib_mac_ip[{i}] must be a JSON object.")
            mac = _normalize_mac(item.get("mac"), f"vnis[{vni}].l2rib_mac_ip[{i}].mac")
            ip_raw = item.get("ip")
            ip_str = _validate_ip(ip_raw, f"vnis[{vni}].l2rib_mac_ip[{i}].ip") if ip_raw not in (None, "") else None
            l2rib_entries.append({"mac": mac, "ip": ip_str})
            if ip_str is not None:
                l2rib_ips_by_mac.setdefault(mac, set()).add(ip_str)

        type2_entries: list[dict[str, str | None]] = []
        remote_macs: set[str] = set()
        type2_ips_by_mac: dict[str, set[str]] = {}
        for i, item in enumerate(raw_type2):
            if not isinstance(item, dict):
                raise ValueError(f"vnis[{vni}].remote_bgp_type2[{i}] must be a JSON object.")
            mac = _normalize_mac(item.get("mac"), f"vnis[{vni}].remote_bgp_type2[{i}].mac")
            ip_raw = item.get("ip")
            ip_str = _validate_ip(ip_raw, f"vnis[{vni}].remote_bgp_type2[{i}].ip") if ip_raw not in (None, "") else None
            nh_raw = item.get("next_hop")
            nh = _validate_ip(nh_raw, f"vnis[{vni}].remote_bgp_type2[{i}].next_hop") if nh_raw is not None else None
            type2_entries.append({"mac": mac, "ip": ip_str, "next_hop": nh})
            remote_macs.add(mac)
            if ip_str is not None:
                type2_ips_by_mac.setdefault(mac, set()).add(ip_str)

        # 1. Cross-table MAC <-> IP consistency (MAC_IP_MISMATCH)
        ip_to_macs: dict[str, dict[str, set[str]]] = {}
        mac_to_ips_by_ver: dict[tuple[str, int], dict[str, set[str]]] = {}

        def _record_binding(source: str, mac: str, ip_str: str) -> None:
            ip_to_macs.setdefault(ip_str, {}).setdefault(source, set()).add(mac)
            ver = ipaddress.ip_address(ip_str).version
            mac_to_ips_by_ver.setdefault((mac, ver), {}).setdefault(source, set()).add(ip_str)

        for e in arp_entries:
            _record_binding("arp_suppression_cache", e["mac"], e["ip"])
        for e in l2rib_entries:
            if e["ip"] is not None:
                _record_binding("l2rib_mac_ip", e["mac"], e["ip"])
        for e in type2_entries:
            if e["ip"] is not None:
                _record_binding("remote_bgp_type2", e["mac"], e["ip"])

        mismatched_subjects: set[str] = set()
        for ip_str, src_map in sorted(ip_to_macs.items()):
            all_macs = sorted({m for macs in src_map.values() for m in macs})
            if len(all_macs) > 1:
                mismatched_subjects.add(ip_str)
                add_finding(
                    "MAC_IP_MISMATCH",
                    "FAIL",
                    vni,
                    ip_str,
                    f"IP {ip_str} on VNI {vni} maps to conflicting MACs {all_macs} across tables {sorted(src_map)}.",
                )

        for (mac, ver), src_map in sorted(mac_to_ips_by_ver.items()):
            all_ips = sorted({ip for ips in src_map.values() for ip in ips})
            if len(all_ips) > 1:
                # Avoid double-reporting if already reported purely on the IP conflict unless MAC has multiple IPs
                subj = f"{mac}/IPv{ver}"
                if subj not in mismatched_subjects:
                    mismatched_subjects.add(subj)
                    add_finding(
                        "MAC_IP_MISMATCH",
                        "FAIL",
                        vni,
                        mac,
                        f"MAC {mac} on VNI {vni} maps to conflicting IPv{ver} addresses {all_ips} across tables.",
                    )

        # 2. Stale ARP suppression entries (in suppress-arp cache, absent from local MAC & remote Type-2)
        for e in arp_entries:
            mac = e["mac"]
            if mac not in local_macs and mac not in remote_macs:
                add_finding(
                    "STALE_SUPPRESSION_ENTRY",
                    "FAIL",
                    vni,
                    f"{e['ip']}->{mac}",
                    (
                        f"ARP suppression entry ({e['ip']} -> {mac}) on VNI {vni} has no backing "
                        "local MAC or remote EVPN Type-2 route; proxy-ARP replies risk blackholing traffic."
                    ),
                )

        # 3. MAC_ONLY_NO_IP (remote Type-2 or L2RIB MAC-only without IP binding anywhere)
        reported_mac_only: set[str] = set()
        for e in type2_entries:
            mac = e["mac"]
            if e["ip"] is None and mac not in type2_ips_by_mac and mac not in l2rib_ips_by_mac and mac not in arp_by_mac:
                if mac not in reported_mac_only:
                    reported_mac_only.add(mac)
                    add_finding(
                        "MAC_ONLY_NO_IP",
                        "WARN",
                        vni,
                        mac,
                        (
                            f"Remote EVPN Type-2 route for MAC {mac} on VNI {vni} has no IP binding "
                            "(MAC-only route); local ARP suppression cannot answer for this host."
                        ),
                    )
        for e in l2rib_entries:
            mac = e["mac"]
            if e["ip"] is None and mac not in l2rib_ips_by_mac and mac not in arp_by_mac and mac not in type2_ips_by_mac:
                if mac not in reported_mac_only:
                    reported_mac_only.add(mac)
                    add_finding(
                        "MAC_ONLY_NO_IP",
                        "WARN",
                        vni,
                        mac,
                        f"L2RIB entry for MAC {mac} on VNI {vni} lacks an IP binding (MAC-only).",
                    )

        # 4. SILENT_HOST_NO_CACHE (local L2 MAC present, missing from ARP suppression cache and L2RIB MAC+IP)
        for mac, info in sorted(local_macs.items()):
            if mac not in arp_by_mac and mac not in l2rib_ips_by_mac:
                add_finding(
                    "SILENT_HOST_NO_CACHE",
                    "WARN",
                    vni,
                    mac,
                    (
                        f"Locally learned MAC {mac} (port {info.get('interface') or 'unknown'}) on VNI {vni} "
                        "has no entry in ARP suppression cache or L2RIB MAC+IP (silent host)."
                    ),
                )

        # 5. SVI Anycast Gateway MAC & IP parity across VTEPs
        if raw_gws:
            gw_macs: set[str | None] = set()
            gw_ips: set[str | None] = set()
            gw_details: list[dict[str, Any]] = []
            for i, gw in enumerate(raw_gws):
                if not isinstance(gw, dict):
                    raise ValueError(f"vnis[{vni}].svi_anycast_gateways[{i}] must be a JSON object.")
                vtep = _validate_ip(gw.get("vtep"), f"vnis[{vni}].svi_anycast_gateways[{i}].vtep")
                mac_raw = gw.get("anycast_gw_mac")
                ip_raw = gw.get("svi_ip")
                gw_mac = _normalize_mac(mac_raw, f"vnis[{vni}].svi_anycast_gateways[{vtep}].anycast_gw_mac") if mac_raw else None
                gw_ip = _validate_ip_interface(ip_raw, f"vnis[{vni}].svi_anycast_gateways[{vtep}].svi_ip") if ip_raw else None
                gw_macs.add(gw_mac)
                gw_ips.add(gw_ip)
                gw_details.append({"vtep": vtep, "anycast_gw_mac": gw_mac, "svi_ip": gw_ip})

            if len(gw_macs) > 1 or None in gw_macs:
                add_finding(
                    "ANYCAST_GW_MISMATCH",
                    "FAIL",
                    vni,
                    "anycast_gw_mac",
                    f"VNI {vni} SVI Anycast Gateway MAC mismatch across VTEPs: {gw_details}.",
                )
            if len(gw_ips) > 1 or None in gw_ips:
                add_finding(
                    "ANYCAST_GW_MISMATCH",
                    "FAIL",
                    vni,
                    "svi_ip",
                    f"VNI {vni} SVI Anycast Gateway IP/prefix mismatch across VTEPs: {gw_details}.",
                )

        vni_summaries.append({
            "vni": vni,
            "local_mac_count": len(local_macs),
            "arp_suppression_count": len(arp_entries),
            "l2rib_entry_count": len(l2rib_entries),
            "remote_type2_count": len(type2_entries),
            "anycast_gw_vteps": len(raw_gws),
        })

    counts = {
        "MAC_ONLY_NO_IP": 0,
        "SILENT_HOST_NO_CACHE": 0,
        "STALE_SUPPRESSION_ENTRY": 0,
        "MAC_IP_MISMATCH": 0,
        "ANYCAST_GW_MISMATCH": 0,
    }
    for f in findings:
        counts[f["category"]] += 1

    fail_count = sum(1 for f in findings if f["severity"] == "FAIL")
    warn_count = sum(1 for f in findings if f["severity"] == "WARN")
    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "evpn-arp-consistency",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "vnis_evaluated": len(vni_summaries),
            "total_findings": len(findings),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
            "category_counts": counts,
        },
        "vni_summaries": vni_summaries,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN ARP Suppression & L2RIB Consistency Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON EVPN ARP/MAC/L2RIB snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_arp_consistency(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
