#!/usr/bin/env python3
"""Offline EVPN RD vs Route Target Import/Export Matrix Evaluator.

Evaluates BGP EVPN control-plane import decisions separately from data-plane
forwarding usability across tenant VRFs and advertised EVPN routes:
- Proves RD equality NEVER triggers route import; Route Target intersection governs import.
- Separates control-plane import status:
  - IMPORTED
  - REJECTED_NO_RT_MATCH
  - UNINTENDED_LEAK_WARNING
- Separates data-plane forwarding usability for imported routes:
  - USABLE
  - DROP_NH_UNREACHABLE
  - DROP_MISSING_L3VNI
- Detects overlapping/conflicting VRFs (RD collisions, L3VNI reuse, cross-tenant RT overlap)
  and rejects malformed RDs, RTs, prefixes, or next-hop IPs.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")


def _validate_rd(raw: Any, context: str) -> str:
    """Validate BGP Route Distinguisher (ASN:NN or IPv4:NN; no 'target:' prefix)."""
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid RD '{raw}' in {context}; expected non-empty 'ASN:NN' or 'IPv4:NN'.")
    text = raw.strip()
    if text.lower().startswith("target:"):
        raise ValueError(f"Invalid RD '{raw}' in {context}; RD must not carry 'target:' prefix.")
    parts = text.split(":")
    if len(parts) != 2:
        raise ValueError(f"Invalid RD '{raw}' in {context}; expected 'ASN:NN' or 'IPv4:NN'.")
    admin, nn_str = parts[0].strip(), parts[1].strip()
    if not nn_str.isdigit():
        raise ValueError(f"Invalid RD assigned number '{nn_str}' in {context}.")
    nn = int(nn_str)

    if admin.isdigit():
        asn = int(admin)
        if not (1 <= asn <= 4294967295):
            raise ValueError(f"Out-of-range ASN '{asn}' in RD '{raw}' ({context}).")
        if asn <= 65535 and not (0 <= nn <= 4294967295):
            raise ValueError(f"Out-of-range RD assigned number '{nn}' for 2-byte ASN ({context}).")
        if asn > 65535 and not (0 <= nn <= 65535):
            raise ValueError(f"Out-of-range RD assigned number '{nn}' for 4-byte ASN ({context}).")
        return f"{asn}:{nn}"

    try:
        ipv4 = ipaddress.IPv4Address(admin)
    except ValueError as exc:
        raise ValueError(f"Invalid RD administrator '{admin}' in {context}.") from exc
    if not (0 <= nn <= 65535):
        raise ValueError(f"Out-of-range RD assigned number '{nn}' for IPv4 RD ({context}).")
    return f"{ipv4}:{nn}"


def _normalize_rt(raw: Any, context: str) -> str:
    """Validate and normalize EVPN Route Target ('ASN:NN', 'IPv4:NN', or 'target:...')."""
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid RT '{raw}' in {context}; expected non-empty Route Target.")
    text = raw.strip()
    if text.lower().startswith("target:"):
        text = text[7:].strip()
    return _validate_rd(text, context)


def _validate_rt_list(raw: Any, context: str) -> list[str]:
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array of Route Targets.")
    seen: list[str] = []
    for idx, item in enumerate(raw):
        norm = _normalize_rt(item, f"{context}[{idx}]")
        if norm not in seen:
            seen.append(norm)
    return seen


def _validate_l3vni(raw: Any, context: str) -> int | None:
    if raw is None:
        return None
    if isinstance(raw, bool) or not isinstance(raw, int) or not (1 <= raw <= 16777215):
        raise ValueError(f"Invalid L3VNI '{raw}' in {context}; expected integer 1..16777215 or null.")
    return raw


def _validate_prefix(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid prefix '{raw}' in {context}.")
    try:
        net = ipaddress.ip_network(raw.strip(), strict=True)
    except ValueError as exc:
        raise ValueError(f"Invalid CIDR prefix '{raw}' in {context}: {exc}") from exc
    return str(net)


def _validate_ip(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid IP address '{raw}' in {context}.")
    try:
        addr = ipaddress.ip_address(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{raw}' in {context}: {exc}") from exc
    return str(addr)


def evaluate_rt_import(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate EVPN RD vs RT import matrix and forwarding usability across VRFs."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    raw_vrfs = data.get("vrfs")
    raw_routes = data.get("routes")
    if not isinstance(raw_vrfs, list) or not raw_vrfs:
        raise ValueError("'vrfs' must be a non-empty JSON array.")
    if not isinstance(raw_routes, list):
        raise ValueError("'routes' must be a JSON array.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"

    reachable_vteps: set[str] | None = None
    if "reachable_vteps" in data and data["reachable_vteps"] is not None:
        if not isinstance(data["reachable_vteps"], list):
            raise ValueError("'reachable_vteps' must be a JSON array of IP addresses.")
        reachable_vteps = {
            _validate_ip(ip_raw, f"reachable_vteps[{idx}]")
            for idx, ip_raw in enumerate(data["reachable_vteps"])
        }

    vrfs: list[dict[str, Any]] = []
    seen_vrf_names: set[str] = set()
    for idx, entry in enumerate(raw_vrfs):
        if not isinstance(entry, dict):
            raise ValueError(f"vrfs[{idx}] must be a JSON object.")
        vrf_name = entry.get("vrf_name")
        if not isinstance(vrf_name, str) or not vrf_name.strip():
            raise ValueError(f"vrfs[{idx}].vrf_name must be a non-empty string.")
        vrf_name = vrf_name.strip()
        if vrf_name in seen_vrf_names:
            raise ValueError(f"Duplicate VRF name '{vrf_name}' in vrfs[].")
        seen_vrf_names.add(vrf_name)

        tenant = str(entry.get("tenant", vrf_name)).strip() or vrf_name
        rd = _validate_rd(entry.get("rd"), f"vrfs[{vrf_name}].rd")
        l3vni = _validate_l3vni(entry.get("l3vni"), f"vrfs[{vrf_name}].l3vni")
        export_rts = _validate_rt_list(entry.get("export_rts", []), f"vrfs[{vrf_name}].export_rts")
        import_rts = _validate_rt_list(entry.get("import_rts", []), f"vrfs[{vrf_name}].import_rts")

        allowed_raw = entry.get("allowed_source_tenants")
        if allowed_raw is None:
            allowed_tenants = {tenant}
        else:
            if not isinstance(allowed_raw, list) or not all(isinstance(t, str) and t.strip() for t in allowed_raw):
                raise ValueError(f"vrfs[{vrf_name}].allowed_source_tenants must be an array of non-empty strings.")
            allowed_tenants = {t.strip() for t in allowed_raw} | {tenant}

        vrfs.append({
            "vrf_name": vrf_name,
            "tenant": tenant,
            "rd": rd,
            "l3vni": l3vni,
            "export_rts": export_rts,
            "import_rts": import_rts,
            "allowed_source_tenants": sorted(allowed_tenants),
        })

    # Detect overlapping / conflicting VRF definitions
    vrf_conflicts: list[dict[str, Any]] = []
    by_rd: dict[str, list[str]] = {}
    by_l3vni: dict[int, list[str]] = {}
    by_import_rt: dict[str, list[dict[str, str]]] = {}

    for vrf in vrfs:
        by_rd.setdefault(vrf["rd"], []).append(vrf["vrf_name"])
        if vrf["l3vni"] is not None:
            by_l3vni.setdefault(vrf["l3vni"], []).append(vrf["vrf_name"])
        for rt in vrf["import_rts"]:
            by_import_rt.setdefault(rt, []).append({"vrf": vrf["vrf_name"], "tenant": vrf["tenant"]})

    for rd, names in sorted(by_rd.items()):
        if len(names) > 1:
            vrf_conflicts.append({
                "category": "VRF_RD_CONFLICT",
                "severity": "FAIL",
                "value": rd,
                "vrfs": names,
                "detail": f"RD '{rd}' is shared across multiple VRFs {names}; breaks EVPN prefix uniqueness.",
            })

    for vni, names in sorted(by_l3vni.items()):
        if len(names) > 1:
            vrf_conflicts.append({
                "category": "VRF_L3VNI_CONFLICT",
                "severity": "FAIL",
                "value": vni,
                "vrfs": names,
                "detail": f"L3VNI {vni} is assigned to multiple VRFs {names}; causes cross-VRF symmetric IRB collision.",
            })

    for rt, owners in sorted(by_import_rt.items()):
        unique_tenants = sorted({o["tenant"] for o in owners})
        if len(unique_tenants) > 1:
            vrf_conflicts.append({
                "category": "VRF_RT_OVERLAP",
                "severity": "WARN",
                "value": rt,
                "vrfs": [o["vrf"] for o in owners],
                "detail": (
                    f"Import RT '{rt}' is configured on multiple tenants {unique_tenants}; "
                    "verify intentional shared-service policy."
                ),
            })

    # Validate and normalize routes
    routes: list[dict[str, Any]] = []
    for idx, r_entry in enumerate(raw_routes):
        if not isinstance(r_entry, dict):
            raise ValueError(f"routes[{idx}] must be a JSON object.")
        route_id = str(r_entry.get("route_id", f"route-{idx + 1}")).strip() or f"route-{idx + 1}"
        prefix = _validate_prefix(r_entry.get("prefix"), f"routes[{route_id}].prefix")
        rd = _validate_rd(r_entry.get("rd"), f"routes[{route_id}].rd")
        route_targets = _validate_rt_list(r_entry.get("route_targets", []), f"routes[{route_id}].route_targets")
        next_hop = _validate_ip(r_entry.get("next_hop"), f"routes[{route_id}].next_hop")

        nh_reach_raw = r_entry.get("next_hop_reachable", True)
        if not isinstance(nh_reach_raw, bool):
            raise ValueError(f"routes[{route_id}].next_hop_reachable must be a JSON boolean.")
        nh_reachable = nh_reach_raw and (reachable_vteps is None or next_hop in reachable_vteps)

        has_route_l3vni = "l3vni" in r_entry
        route_l3vni = _validate_l3vni(r_entry.get("l3vni"), f"routes[{route_id}].l3vni") if has_route_l3vni else None

        source_tenant = r_entry.get("source_tenant")
        if source_tenant is not None:
            if not isinstance(source_tenant, str) or not source_tenant.strip():
                raise ValueError(f"routes[{route_id}].source_tenant must be a non-empty string if provided.")
            source_tenant = source_tenant.strip()

        routes.append({
            "route_id": route_id,
            "prefix": prefix,
            "rd": rd,
            "route_targets": route_targets,
            "next_hop": next_hop,
            "next_hop_reachable": nh_reachable,
            "has_route_l3vni": has_route_l3vni,
            "route_l3vni": route_l3vni,
            "source_tenant": source_tenant,
            "source_vrf": str(r_entry.get("source_vrf", "")).strip() or None,
        })

    # Evaluate (route x vrf) matrix
    matrix: list[dict[str, Any]] = []
    import_counts = {
        "IMPORTED": 0,
        "REJECTED_NO_RT_MATCH": 0,
        "UNINTENDED_LEAK_WARNING": 0,
    }
    forwarding_counts = {
        "USABLE": 0,
        "DROP_NH_UNREACHABLE": 0,
        "DROP_MISSING_L3VNI": 0,
        "NOT_IMPORTED": 0,
    }
    rd_match_without_rt_rejections = 0

    for route in routes:
        route_rt_set = set(route["route_targets"])
        for vrf in vrfs:
            rd_equals = route["rd"] == vrf["rd"]
            matched_rts = sorted(route_rt_set & set(vrf["import_rts"]))

            if not matched_rts:
                import_decision = "REJECTED_NO_RT_MATCH"
                forwarding_status = "NOT_IMPORTED"
                if rd_equals:
                    rd_match_without_rt_rejections += 1
                    reason = (
                        f"RD matches ({route['rd']}), but Route Targets {route['route_targets']} "
                        f"do not intersect VRF import_rts {vrf['import_rts']}; RD equality never triggers import."
                    )
                else:
                    reason = (
                        f"Route Targets {route['route_targets']} do not intersect "
                        f"VRF import_rts {vrf['import_rts']}."
                    )
            else:
                src_tenant = route["source_tenant"]
                if src_tenant is not None and src_tenant not in vrf["allowed_source_tenants"]:
                    import_decision = "UNINTENDED_LEAK_WARNING"
                    reason = (
                        f"Matched import RT {matched_rts}, leaking route from source_tenant '{src_tenant}' "
                        f"into VRF '{vrf['vrf_name']}' (allowed: {vrf['allowed_source_tenants']})."
                    )
                else:
                    import_decision = "IMPORTED"
                    reason = f"Matched import RT {matched_rts}."

                missing_l3vni = vrf["l3vni"] is None or (route["has_route_l3vni"] and route["route_l3vni"] is None)
                if missing_l3vni:
                    forwarding_status = "DROP_MISSING_L3VNI"
                    reason += " Forwarding dropped: missing L3VNI on VRF or EVPN route."
                elif not route["next_hop_reachable"]:
                    forwarding_status = "DROP_NH_UNREACHABLE"
                    reason += f" Forwarding dropped: next-hop VTEP {route['next_hop']} is unreachable."
                else:
                    forwarding_status = "USABLE"
                    reason += f" Forwarding usable via next-hop {route['next_hop']} (L3VNI {vrf['l3vni']})."

            import_counts[import_decision] += 1
            forwarding_counts[forwarding_status] += 1
            matrix.append({
                "route_id": route["route_id"],
                "prefix": route["prefix"],
                "route_rd": route["rd"],
                "vrf_name": vrf["vrf_name"],
                "vrf_rd": vrf["rd"],
                "rd_equals_vrf_rd": rd_equals,
                "matched_rts": matched_rts,
                "import_decision": import_decision,
                "forwarding_status": forwarding_status,
                "reason": reason,
            })

    hard_conflicts = sum(1 for c in vrf_conflicts if c["severity"] == "FAIL")
    warn_conflicts = sum(1 for c in vrf_conflicts if c["severity"] == "WARN")
    drop_count = forwarding_counts["DROP_NH_UNREACHABLE"] + forwarding_counts["DROP_MISSING_L3VNI"]
    leak_warnings = import_counts["UNINTENDED_LEAK_WARNING"]

    if hard_conflicts > 0 or drop_count > 0:
        status = "FAIL"
    elif leak_warnings > 0 or warn_conflicts > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "evpn-rt-import-matrix",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "vrfs_evaluated": len(vrfs),
            "routes_evaluated": len(routes),
            "matrix_cells": len(matrix),
            "rd_match_without_rt_rejections": rd_match_without_rt_rejections,
            "import_decision_counts": import_counts,
            "forwarding_status_counts": forwarding_counts,
            "vrf_conflict_count": len(vrf_conflicts),
        },
        "vrf_conflicts": vrf_conflicts,
        "matrix": matrix,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN RD vs Route Target Import Matrix Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON EVPN VRF/route matrix input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_rt_import(data)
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
