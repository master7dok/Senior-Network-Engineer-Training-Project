#!/usr/bin/env python3
"""Offline EVPN Route Type 1-5 NLRI Interpreter & FIB Usability Evaluator.

Parses and evaluates synthetic BGP EVPN NLRI records across Route Types 1 through 5:
- Type 1: Ethernet Auto-Discovery (EAD)
- Type 2: MAC/IP Advertisement (including MAC mobility sequence numbers)
- Type 3: Inclusive Multicast Ethernet Tag (IMET)
- Type 4: Ethernet Segment (ES)
- Type 5: IP Prefix Route

Separates BGP control-plane receipt (adj-RIB-in / syntax validity) from data-plane
FIB usability (reachable VTEP next-hop, Encap=8 VXLAN, local L2/L3VNI, RMAC,
import RT match, and non-stale/non-conflicting MAC mobility sequence).

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
ZERO_ESI = "00:00:00:00:00:00:00:00:00:00"
ROUTE_TYPE_NAMES = {
    1: "Type-1: Ethernet Auto-Discovery (EAD)",
    2: "Type-2: MAC/IP Advertisement",
    3: "Type-3: Inclusive Multicast Ethernet Tag (IMET)",
    4: "Type-4: Ethernet Segment (ES)",
    5: "Type-5: IP Prefix",
}
RD_RE = re.compile(r"^(?:\d+|\d{1,3}(?:\.\d{1,3}){3}):\d+$")
RT_RE = re.compile(r"^(?:target:)?(?:\d+|\d{1,3}(?:\.\d{1,3}){3}):\d+$")


def _normalize_mac(raw: Any) -> str | None:
    if not isinstance(raw, str):
        return None
    hex_only = re.sub(r"[:\-.]", "", raw.strip().lower())
    if len(hex_only) != 12 or not re.fullmatch(r"[0-9a-f]{12}", hex_only):
        return None
    if hex_only == "000000000000":
        return None
    return ":".join(hex_only[i : i + 2] for i in range(0, 12, 2))


def _normalize_esi(raw: Any) -> str | None:
    if not isinstance(raw, str):
        return None
    hex_only = re.sub(r"[:\-.]", "", raw.strip().lower())
    if len(hex_only) != 20 or not re.fullmatch(r"[0-9a-f]{20}", hex_only):
        return None
    return ":".join(hex_only[i : i + 2] for i in range(0, 20, 2))


def _parse_ipv4(raw: Any) -> str | None:
    if not isinstance(raw, str) or not raw.strip():
        return None
    try:
        return str(ipaddress.IPv4Address(raw.strip()))
    except ValueError:
        return None


def _parse_ipv4_prefix(raw: Any) -> str | None:
    if not isinstance(raw, str) or "/" not in raw.strip():
        return None
    try:
        return str(ipaddress.IPv4Network(raw.strip(), strict=False))
    except ValueError:
        return None


def _parse_rts(raw: Any) -> list[str] | None:
    items = [raw] if isinstance(raw, str) else raw
    if not isinstance(items, list) or not items:
        return None
    normalized: list[str] = []
    for item in items:
        if not isinstance(item, str):
            return None
        val = item.strip()
        if not RT_RE.match(val):
            return None
        normalized.append(val.removeprefix("target:"))
    return normalized


def _is_valid_vni(val: Any) -> bool:
    return not isinstance(val, bool) and isinstance(val, int) and (1 <= val <= 16777215)


def interpret_evpn_routes(data: dict[str, Any]) -> dict[str, Any]:
    """Parse and evaluate EVPN Type 1-5 routes, separating BGP receipt vs FIB usability."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    node_name = str(data.get("node_name", "leaf-01")).strip() or "leaf-01"

    raw_nh = data.get("reachable_vtep_nexthops", [])
    if not isinstance(raw_nh, list):
        raise ValueError("Field 'reachable_vtep_nexthops' must be a list.")
    reachable_nexthops: set[str] = set()
    for idx, item in enumerate(raw_nh):
        ip_str = _parse_ipv4(item)
        if not ip_str:
            raise ValueError(f"Invalid IPv4 address '{item}' in reachable_vtep_nexthops[{idx}].")
        reachable_nexthops.add(ip_str)

    raw_import_rts = data.get("local_import_rts")
    local_import_rts: set[str] | None = None
    if raw_import_rts is not None:
        parsed_rts = _parse_rts(raw_import_rts) if raw_import_rts else []
        if parsed_rts is None:
            raise ValueError("Field 'local_import_rts' contains invalid RT syntax.")
        local_import_rts = set(parsed_rts)

    configured_l2vnis: set[int] | None = None
    if "configured_l2vnis" in data and data["configured_l2vnis"] is not None:
        if not isinstance(data["configured_l2vnis"], list) or not all(_is_valid_vni(v) for v in data["configured_l2vnis"]):
            raise ValueError("Field 'configured_l2vnis' must be a list of valid VNI integers (1..16777215).")
        configured_l2vnis = set(data["configured_l2vnis"])

    configured_l3vnis: set[int] | None = None
    if "configured_l3vnis" in data and data["configured_l3vnis"] is not None:
        if not isinstance(data["configured_l3vnis"], list) or not all(_is_valid_vni(v) for v in data["configured_l3vnis"]):
            raise ValueError("Field 'configured_l3vnis' must be a list of valid VNI integers (1..16777215).")
        configured_l3vnis = set(data["configured_l3vnis"])

    raw_routes = data.get("routes")
    if not isinstance(raw_routes, list) or not raw_routes:
        raise ValueError("Field 'routes' must be a non-empty list.")

    evaluated_routes: list[dict[str, Any]] = []
    type2_groups: dict[tuple[int, str], list[dict[str, Any]]] = defaultdict(list)

    for idx, rec in enumerate(raw_routes):
        if not isinstance(rec, dict):
            raise ValueError(f"routes[{idx}] must be a JSON object.")

        route_id = str(rec.get("route_id") or f"route-{idx + 1}").strip()
        rtype = rec.get("route_type")
        if isinstance(rtype, bool) or not isinstance(rtype, int) or rtype not in ROUTE_TYPE_NAMES:
            raise ValueError(f"{route_id}.route_type must be an integer 1..5.")

        issues: list[dict[str, str]] = []

        def add_issue(severity: str, code: str, detail: str) -> None:
            issues.append({"severity": severity, "code": code, "detail": detail})

        bgp_valid_flag = rec.get("bgp_valid", True)
        if not isinstance(bgp_valid_flag, bool):
            raise ValueError(f"{route_id}.bgp_valid must be a boolean.")

        rd = rec.get("rd")
        rd_ok = isinstance(rd, str) and bool(RD_RE.match(rd.strip()))
        rts = _parse_rts(rec.get("rt"))
        next_hop = _parse_ipv4(rec.get("next_hop"))
        encap = rec.get("encap")
        encap_int_ok = not isinstance(encap, bool) and isinstance(encap, int)

        eth_tag = rec.get("eth_tag")
        eth_tag_ok = not isinstance(eth_tag, bool) and isinstance(eth_tag, int) and eth_tag >= 0

        esi = _normalize_esi(rec.get("esi")) if rec.get("esi") is not None else None
        mac = _normalize_mac(rec.get("mac")) if rec.get("mac") is not None else None
        rmac = _normalize_mac(rec.get("rmac")) if rec.get("rmac") is not None else None
        seq = rec.get("seq", 0)
        seq_ok = not isinstance(seq, bool) and isinstance(seq, int) and seq >= 0

        missing_nlri: list[str] = []
        if not rd_ok:
            missing_nlri.append("rd")
        if rts is None:
            missing_nlri.append("rt")
        if next_hop is None:
            missing_nlri.append("next_hop")
        if not encap_int_ok:
            missing_nlri.append("encap")

        l2vni = rec.get("l2vni", rec.get("vni"))
        l3vni = rec.get("l3vni")
        ip_addr = _parse_ipv4(rec.get("ip", rec.get("originating_ip")))
        ip_prefix = _parse_ipv4_prefix(rec.get("ip_prefix"))

        if rtype == 1:
            if not esi or esi == ZERO_ESI:
                missing_nlri.append("esi(non-zero)")
            if not eth_tag_ok:
                missing_nlri.append("eth_tag")
        elif rtype == 2:
            if not eth_tag_ok:
                missing_nlri.append("eth_tag")
            if not mac:
                missing_nlri.append("mac")
            if not _is_valid_vni(l2vni):
                missing_nlri.append("l2vni")
            if not seq_ok:
                missing_nlri.append("seq")
        elif rtype == 3:
            if not eth_tag_ok:
                missing_nlri.append("eth_tag")
            if not ip_addr:
                missing_nlri.append("originating_ip")
            if not _is_valid_vni(l2vni):
                missing_nlri.append("l2vni")
        elif rtype == 4:
            if not esi or esi == ZERO_ESI:
                missing_nlri.append("esi(non-zero)")
            if not ip_addr:
                missing_nlri.append("originating_ip")
        elif rtype == 5:
            if not eth_tag_ok:
                missing_nlri.append("eth_tag")
            if not ip_prefix:
                missing_nlri.append("ip_prefix")

        bgp_received = bgp_valid_flag and not missing_nlri
        if not bgp_valid_flag:
            add_issue("FAIL", "INCOMPLETE_RECORD", f"{route_id} rejected by BGP control plane (bgp_valid=false).")
        if missing_nlri:
            add_issue(
                "FAIL",
                "INCOMPLETE_RECORD",
                f"{route_id} ({ROUTE_TYPE_NAMES[rtype]}) has missing/invalid fields: {missing_nlri}.",
            )

        if bgp_received:
            if encap != 8:
                add_issue(
                    "FAIL",
                    "UNSUPPORTED_ENCAP",
                    f"{route_id} tunnel encap={encap} (VXLAN EVPN requires Encap=8).",
                )
            if next_hop not in reachable_nexthops:
                add_issue(
                    "FAIL",
                    "UNREACHABLE_NEXTHOP",
                    f"{route_id} BGP route received, but VTEP next-hop {next_hop} is unreachable in underlay RIB.",
                )
            if local_import_rts is not None and rts is not None and not (set(rts) & local_import_rts):
                add_issue(
                    "WARN",
                    "RT_NOT_IMPORTED",
                    f"{route_id} RTs {rts} do not match any local_import_rts; retained in Adj-RIB-In but not imported.",
                )

            if rtype in (2, 3) and configured_l2vnis is not None and _is_valid_vni(l2vni) and l2vni not in configured_l2vnis:
                add_issue(
                    "FAIL",
                    "MISSING_L2VNI",
                    f"{route_id} references L2VNI {l2vni}, which is not configured locally on {node_name}.",
                )

            if rtype == 5:
                if not _is_valid_vni(l3vni):
                    add_issue(
                        "FAIL",
                        "MISSING_L3VNI",
                        f"{route_id} (Type-5 {ip_prefix}) is missing valid L3VNI label required for VRF forwarding.",
                    )
                elif configured_l3vnis is not None and l3vni not in configured_l3vnis:
                    add_issue(
                        "FAIL",
                        "MISSING_L3VNI",
                        f"{route_id} (Type-5 {ip_prefix}) L3VNI {l3vni} is not configured locally on {node_name}.",
                    )
                if not rmac:
                    add_issue(
                        "FAIL",
                        "MISSING_L3VNI",
                        f"{route_id} (Type-5 {ip_prefix}) is missing Router's MAC (RMAC) extended community.",
                    )

        entry = {
            "route_id": route_id,
            "route_type": rtype,
            "route_type_name": ROUTE_TYPE_NAMES[rtype],
            "bgp_received": bgp_received,
            "fib_usable": bgp_received and not issues,
            "issues": issues,
            "_meta": {
                "l2vni": l2vni,
                "mac": mac,
                "seq": seq if seq_ok else 0,
                "next_hop": next_hop,
                "esi": esi or ZERO_ESI,
            },
        }
        evaluated_routes.append(entry)
        if bgp_received and rtype == 2 and _is_valid_vni(l2vni) and mac:
            type2_groups[(l2vni, mac)].append(entry)

    # Evaluate Type-2 MAC mobility sequences and duplicate MAC conflicts
    for (vni, mac_addr), entries in sorted(type2_groups.items()):
        if len(entries) < 2:
            continue
        max_seq = max(e["_meta"]["seq"] for e in entries)
        top_entries = [e for e in entries if e["_meta"]["seq"] == max_seq]

        for e in entries:
            if e["_meta"]["seq"] < max_seq:
                e["issues"].append({
                    "severity": "WARN",
                    "code": "STALE_MOBILITY_SEQ",
                    "detail": (
                        f"MAC {mac_addr} on L2VNI {vni} has stale mobility seq={e['_meta']['seq']} "
                        f"(superseded by seq={max_seq}); suppressed from FIB."
                    ),
                })

        if len(top_entries) > 1:
            distinct_nh = {e["_meta"]["next_hop"] for e in top_entries}
            distinct_esi = {e["_meta"]["esi"] for e in top_entries}
            all_active_same_esi = len(distinct_esi) == 1 and next(iter(distinct_esi)) != ZERO_ESI
            if len(distinct_nh) > 1 and not all_active_same_esi:
                for e in top_entries:
                    e["issues"].append({
                        "severity": "FAIL",
                        "code": "DUPLICATE_MAC_MOBILITY",
                        "detail": (
                            f"Duplicate MAC {mac_addr} on L2VNI {vni} at equal seq={max_seq} from distinct "
                            f"next-hops {sorted(distinct_nh)} without matching non-zero ESI."
                        ),
                    })

    all_issues: list[dict[str, Any]] = []
    for e in evaluated_routes:
        e.pop("_meta", None)
        e["fib_usable"] = e["bgp_received"] and not e["issues"]
        if not e["bgp_received"]:
            e["status"] = "INVALID"
        elif e["fib_usable"]:
            e["status"] = "USABLE"
        else:
            e["status"] = "SUPPRESSED"
        for iss in e["issues"]:
            all_issues.append({"route_id": e["route_id"], **iss})

    has_fail = any(iss["severity"] == "FAIL" for iss in all_issues)
    has_warn = any(iss["severity"] == "WARN" for iss in all_issues)
    overall_status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    bgp_received_count = sum(1 for e in evaluated_routes if e["bgp_received"])
    fib_usable_count = sum(1 for e in evaluated_routes if e["fib_usable"])

    return {
        "tool": "evpn-route-interpreter",
        "simulated_evidence": True,
        "device_tested": 0,
        "node_name": node_name,
        "status": overall_status,
        "summary": {
            "routes_evaluated": len(evaluated_routes),
            "bgp_received_count": bgp_received_count,
            "fib_usable_count": fib_usable_count,
            "bgp_received_but_not_fib_usable": bgp_received_count - fib_usable_count,
            "fail_count": sum(1 for iss in all_issues if iss["severity"] == "FAIL"),
            "warn_count": sum(1 for iss in all_issues if iss["severity"] == "WARN"),
        },
        "routes": evaluated_routes,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN Route Type 1-5 NLRI Interpreter (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON EVPN route table snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = interpret_evpn_routes(data)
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
