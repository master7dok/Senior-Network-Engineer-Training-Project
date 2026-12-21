#!/usr/bin/env python3
"""Offline Multi-Site Asymmetric Return-Path & Stateful Firewall Verifier.

Evaluates bidirectional EVPN Type-5 forwarding and stateful firewall symmetry
across MSD-EUROFORGE sites (FAB-ALPHA, FAB-BETA, FAB-GAMMA) and HA firewalls
(FW-ALPHA-HA, FW-BETA-HA):
- Performs longest-prefix-match (LPM) + BGP best-path tie-breaking per site/VRF
  for both forward (src -> dst) and reverse (dst -> src) directions.
- Detects forward-via-ALPHA-BGW / return-via-FW-BETA-HA asymmetric drops where
  separate stateful HA firewall clusters lack cross-site session state sync.
- Detects missing or non-FIB-installed reverse EVPN Type-5 routes.
- Distinguishes SYMMETRIC_OK, SYMMETRIC_TROMBONE (WARN), ASYMMETRIC_FIREWALL_DROP,
  MISSING_REVERSE_TYPE5, FORWARD_PATH_UNUSABLE, RETURN_PATH_UNUSABLE, and
  INSUFFICIENT_EVIDENCE.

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


def _require_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _validate_opt_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _validate_int(value: Any, context: str, *, minimum: int = 0) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < minimum:
        raise ValueError(f"Field '{context}' must be an integer >= {minimum}.")
    return value


def _validate_ip(value: Any, context: str) -> str:
    text = _require_str(value, context)
    try:
        return str(ipaddress.ip_address(text))
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{value}' in {context}: {exc}") from exc


def _parse_network(value: Any, context: str, *, strict_cidr: bool = False) -> ipaddress.IPv4Network | ipaddress.IPv6Network:
    text = _require_str(value, context)
    try:
        return ipaddress.ip_network(text, strict=strict_cidr)
    except ValueError as exc:
        raise ValueError(f"Invalid prefix/IP '{value}' in {context}: {exc}") from exc


def _parse_firewalls(raw_fws: Any) -> dict[str, dict[str, Any]]:
    if raw_fws is None:
        return {}
    if not isinstance(raw_fws, list):
        raise ValueError("'firewalls' must be a JSON array.")
    fws: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_fws):
        if not isinstance(entry, dict):
            raise ValueError(f"firewalls[{idx}] must be a JSON object.")
        fw_id = _require_str(entry.get("fw_id"), f"firewalls[{idx}].fw_id")
        if fw_id in fws:
            raise ValueError(f"Duplicate firewall '{fw_id}' in firewalls[].")
        site = _require_str(entry.get("site"), f"firewalls[{fw_id}].site")
        stateful = entry.get("stateful", True)
        if not isinstance(stateful, bool):
            raise ValueError(f"firewalls[{fw_id}].stateful must be a boolean.")
        sync_raw = entry.get("state_sync_peers", [])
        if not isinstance(sync_raw, list) or not all(isinstance(p, str) and p.strip() for p in sync_raw):
            raise ValueError(f"firewalls[{fw_id}].state_sync_peers must be an array of strings.")
        fws[fw_id] = {
            "fw_id": fw_id,
            "site": site,
            "stateful": stateful,
            "state_sync_peers": {p.strip() for p in sync_raw},
        }
    return fws


def _parse_sites(raw_sites: Any, firewalls: dict[str, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    if not isinstance(raw_sites, list) or not raw_sites:
        raise ValueError("'sites' must be a non-empty JSON array.")
    sites: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_sites):
        if not isinstance(entry, dict):
            raise ValueError(f"sites[{idx}] must be a JSON object.")
        site_id = _require_str(entry.get("site_id"), f"sites[{idx}].site_id")
        if site_id in sites:
            raise ValueError(f"Duplicate site_id '{site_id}' in sites[].")
        bgw_node = _require_str(entry.get("bgw_node", f"{site_id}-BGW"), f"sites[{site_id}].bgw_node")
        bgw_vip = _validate_ip(entry.get("bgw_vip"), f"sites[{site_id}].bgw_vip")

        raw_vrfs = entry.get("vrf_type5_routes", {})
        if not isinstance(raw_vrfs, dict):
            raise ValueError(f"sites[{site_id}].vrf_type5_routes must be a JSON object.")
        parsed_vrfs: dict[str, list[dict[str, Any]]] = {}
        for vrf_name, route_list in raw_vrfs.items():
            vrf_key = _require_str(vrf_name, f"sites[{site_id}].vrf_type5_routes key")
            if not isinstance(route_list, list):
                raise ValueError(f"sites[{site_id}].vrf_type5_routes.{vrf_key} must be a JSON array.")
            parsed_routes: list[dict[str, Any]] = []
            for r_idx, r in enumerate(route_list):
                if not isinstance(r, dict):
                    raise ValueError(f"sites[{site_id}].vrf_type5_routes.{vrf_key}[{r_idx}] must be an object.")
                net = _parse_network(r.get("prefix"), f"{site_id}.{vrf_key}[{r_idx}].prefix", strict_cidr=True)
                nh = _validate_ip(r.get("next_hop"), f"{site_id}.{vrf_key}[{r_idx}].next_hop")
                via_fw = r.get("via_firewall")
                if via_fw is not None:
                    via_fw = _require_str(via_fw, f"{site_id}.{vrf_key}[{r_idx}].via_firewall")
                    if via_fw not in firewalls:
                        raise ValueError(f"Route references undefined firewall '{via_fw}' in {site_id}.{vrf_key}.")
                egress_bgw = r.get("egress_bgw")
                if egress_bgw is not None:
                    egress_bgw = _require_str(egress_bgw, f"{site_id}.{vrf_key}[{r_idx}].egress_bgw")
                fib_inst = _validate_opt_bool(r.get("fib_installed", True), f"{site_id}.{vrf_key}[{r_idx}].fib_installed")
                nh_reach = _validate_opt_bool(
                    r.get("next_hop_reachable", True), f"{site_id}.{vrf_key}[{r_idx}].next_hop_reachable"
                )
                local_pref = _validate_int(r.get("local_pref", 100), f"{site_id}.{vrf_key}[{r_idx}].local_pref")
                as_path_len = _validate_int(r.get("as_path_len", 1), f"{site_id}.{vrf_key}[{r_idx}].as_path_len")
                med = _validate_int(r.get("med", 0), f"{site_id}.{vrf_key}[{r_idx}].med")
                parsed_routes.append({
                    "network": net,
                    "prefix": str(net),
                    "next_hop": nh,
                    "egress_bgw": egress_bgw or bgw_node,
                    "via_firewall": via_fw,
                    "fib_installed": fib_inst,
                    "next_hop_reachable": nh_reach,
                    "local_pref": local_pref,
                    "as_path_len": as_path_len,
                    "med": med,
                })
            parsed_vrfs[vrf_key] = parsed_routes

        sites[site_id] = {
            "site_id": site_id,
            "bgw_node": bgw_node,
            "bgw_vip": bgw_vip,
            "vrf_type5_routes": parsed_vrfs,
        }
    return sites


def _select_best_route(
    site: dict[str, Any],
    vrf: str,
    target_net: ipaddress.IPv4Network | ipaddress.IPv6Network,
) -> dict[str, Any] | None:
    routes = site["vrf_type5_routes"].get(vrf, [])
    candidates = [
        r for r in routes if r["network"].version == target_net.version and target_net.subnet_of(r["network"])
    ]
    if not candidates:
        return None
    candidates.sort(
        key=lambda r: (
            -r["network"].prefixlen,
            -r["local_pref"],
            r["as_path_len"],
            r["med"],
            r["prefix"],
        )
    )
    return candidates[0]


def _check_route_usability(route: dict[str, Any] | None, missing_code: str, unusable_code: str, direction: str) -> tuple[str | None, str | None]:
    if route is None:
        return missing_code, f"No EVPN Type-5 route matches {direction} destination."
    if route["fib_installed"] is None or route["next_hop_reachable"] is None:
        return "INSUFFICIENT_EVIDENCE", f"{direction.capitalize()} Type-5 route {route['prefix']} has null FIB/reachability state."
    if not route["fib_installed"] or not route["next_hop_reachable"]:
        return (
            unusable_code,
            f"{direction.capitalize()} Type-5 route {route['prefix']} via {route['next_hop']} is not forwarding-usable "
            f"(fib_installed={route['fib_installed']}, next_hop_reachable={route['next_hop_reachable']}).",
        )
    return None, None


def _evaluate_flow(
    entry: dict[str, Any],
    idx: int,
    sites: dict[str, dict[str, Any]],
    firewalls: dict[str, dict[str, Any]],
) -> dict[str, Any]:
    if not isinstance(entry, dict):
        raise ValueError(f"flows[{idx}] must be a JSON object.")

    flow_id = _require_str(entry.get("flow_id", f"FLOW-{idx + 1}"), f"flows[{idx}].flow_id")
    tenant = _require_str(entry.get("tenant"), f"flows[{flow_id}].tenant")
    src_site = _require_str(entry.get("src_site"), f"flows[{flow_id}].src_site")
    dst_site = _require_str(entry.get("dst_site"), f"flows[{flow_id}].dst_site")
    if src_site not in sites:
        raise ValueError(f"flows[{flow_id}].src_site '{src_site}' is undefined.")
    if dst_site not in sites:
        raise ValueError(f"flows[{flow_id}].dst_site '{dst_site}' is undefined.")

    src_vrf = _require_str(entry.get("src_vrf", tenant), f"flows[{flow_id}].src_vrf")
    dst_vrf = _require_str(entry.get("dst_vrf", tenant), f"flows[{flow_id}].dst_vrf")
    src_net = _parse_network(entry.get("src_prefix"), f"flows[{flow_id}].src_prefix")
    dst_net = _parse_network(entry.get("dst_prefix"), f"flows[{flow_id}].dst_prefix")

    stateful_required = entry.get("stateful_required", True)
    if not isinstance(stateful_required, bool):
        raise ValueError(f"flows[{flow_id}].stateful_required must be a boolean.")

    obs_fwd_fw = entry.get("observed_forward_fw")
    obs_rev_fw = entry.get("observed_return_fw")
    if obs_fwd_fw is not None:
        obs_fwd_fw = _require_str(obs_fwd_fw, f"flows[{flow_id}].observed_forward_fw")
    if obs_rev_fw is not None:
        obs_rev_fw = _require_str(obs_rev_fw, f"flows[{flow_id}].observed_return_fw")

    fwd_route = _select_best_route(sites[src_site], src_vrf, dst_net)
    rev_route = _select_best_route(sites[dst_site], dst_vrf, src_net)

    fwd_err, fwd_msg = _check_route_usability(fwd_route, "MISSING_FORWARD_TYPE5", "FORWARD_PATH_UNUSABLE", "forward")
    rev_err, rev_msg = _check_route_usability(rev_route, "MISSING_REVERSE_TYPE5", "RETURN_PATH_UNUSABLE", "return")

    fwd_bgw = fwd_route["egress_bgw"] if fwd_route else None
    rev_bgw = rev_route["egress_bgw"] if rev_route else None
    fwd_fw = fwd_route["via_firewall"] if fwd_route else None
    rev_fw = rev_route["via_firewall"] if rev_route else None

    # Contradictory evidence check against optional observed telemetry
    contradictions: list[str] = []
    if obs_fwd_fw is not None and fwd_route is not None and obs_fwd_fw != fwd_fw:
        contradictions.append(
            f"Observed forward firewall '{obs_fwd_fw}' contradicts RIB best-path firewall '{fwd_fw}'."
        )
    if obs_rev_fw is not None and rev_route is not None and obs_rev_fw != rev_fw:
        contradictions.append(
            f"Observed return firewall '{obs_rev_fw}' contradicts RIB best-path firewall '{rev_fw}'."
        )

    site_local_fws = {fw["site"] for fw in firewalls.values()}

    if contradictions:
        verdict = "INSUFFICIENT_EVIDENCE"
        severity = "FAIL"
        reason = "; ".join(contradictions)
    elif fwd_err is not None:
        verdict = fwd_err
        severity = "WARN" if fwd_err == "INSUFFICIENT_EVIDENCE" else "FAIL"
        reason = fwd_msg or "Forward path verification failed."
    elif rev_err is not None:
        verdict = rev_err
        severity = "WARN" if rev_err == "INSUFFICIENT_EVIDENCE" else "FAIL"
        reason = rev_msg or "Return path verification failed."
    else:
        assert fwd_route is not None and rev_route is not None
        if stateful_required and fwd_fw != rev_fw:
            synced = (
                fwd_fw is not None
                and rev_fw is not None
                and rev_fw in firewalls[fwd_fw]["state_sync_peers"]
                and fwd_fw in firewalls[rev_fw]["state_sync_peers"]
            )
            if not synced:
                verdict = "ASYMMETRIC_FIREWALL_DROP"
                severity = "FAIL"
                reason = (
                    f"Asymmetric stateful path: forward traverses '{fwd_bgw}' -> '{fwd_fw or 'NO-FW'}', "
                    f"but return from '{dst_site}' uses '{rev_bgw}' -> '{rev_fw or 'NO-FW'}' without session state sync; "
                    "stateful inspection drops return packets."
                )
            else:
                verdict = "SYMMETRIC_OK"
                severity = "PASS"
                reason = f"Forward via '{fwd_fw}' and return via state-synced peer '{rev_fw}'."
        elif fwd_fw is not None and fwd_fw == rev_fw and firewalls[fwd_fw]["site"] != dst_site and dst_site in site_local_fws:
            verdict = "SYMMETRIC_TROMBONE"
            severity = "WARN"
            reason = (
                f"Bidirectional symmetry preserved via '{fwd_fw}', but '{dst_site}' return traffic "
                f"trombones back across DCI to '{firewalls[fwd_fw]['site']}'."
            )
        else:
            verdict = "SYMMETRIC_OK"
            severity = "PASS"
            reason = (
                f"Bidirectional path symmetric: forward {src_site}({fwd_bgw}/{fwd_fw or 'direct'}) -> "
                f"{dst_site}, return {dst_site}({rev_bgw}/{rev_fw or 'direct'}) -> {src_site}."
            )

    return {
        "flow_id": flow_id,
        "tenant": tenant,
        "src_site": src_site,
        "src_vrf": src_vrf,
        "src_prefix": str(src_net),
        "dst_site": dst_site,
        "dst_vrf": dst_vrf,
        "dst_prefix": str(dst_net),
        "stateful_required": stateful_required,
        "forward_path": {
            "matched_prefix": fwd_route["prefix"] if fwd_route else None,
            "egress_bgw": fwd_bgw,
            "via_firewall": fwd_fw,
            "next_hop": fwd_route["next_hop"] if fwd_route else None,
        },
        "return_path": {
            "matched_prefix": rev_route["prefix"] if rev_route else None,
            "egress_bgw": rev_bgw,
            "via_firewall": rev_fw,
            "next_hop": rev_route["next_hop"] if rev_route else None,
        },
        "contradictions": contradictions,
        "verdict": verdict,
        "severity": severity,
        "reason": reason,
    }


def verify_return_path(data: dict[str, Any]) -> dict[str, Any]:
    """Verify multi-site bidirectional return paths and firewall symmetry."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    msd_fabric = _require_str(data.get("msd_fabric", "MSD-EUROFORGE"), "msd_fabric")
    ndfc_cluster = _require_str(data.get("ndfc_cluster", "ND-CLUSTER-01"), "ndfc_cluster")
    firewalls = _parse_firewalls(data.get("firewalls"))
    sites = _parse_sites(data.get("sites"), firewalls)

    raw_flows = data.get("flows")
    if not isinstance(raw_flows, list) or not raw_flows:
        raise ValueError("'flows' must be a non-empty JSON array.")

    flow_results = [_evaluate_flow(entry, idx, sites, firewalls) for idx, entry in enumerate(raw_flows)]

    verdict_counts: dict[str, int] = {}
    for res in flow_results:
        verdict_counts[res["verdict"]] = verdict_counts.get(res["verdict"], 0) + 1

    fail_count = sum(1 for r in flow_results if r["severity"] == "FAIL")
    warn_count = sum(1 for r in flow_results if r["severity"] == "WARN")

    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-return-path",
        "simulated_evidence": True,
        "device_tested": 0,
        "msd_fabric": msd_fabric,
        "ndfc_cluster": ndfc_cluster,
        "status": status,
        "summary": {
            "flows_verified": len(flow_results),
            "fail_flows": fail_count,
            "warn_flows": warn_count,
            "verdict_counts": verdict_counts,
        },
        "flow_results": flow_results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site Asymmetric Return-Path & Firewall Verifier (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON multi-site return-path fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = verify_return_path(data)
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
