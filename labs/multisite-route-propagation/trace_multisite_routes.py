#!/usr/bin/env python3
"""Offline Multi-Site VXLAN EVPN Route Propagation Tracer.

Traces EVPN Type-2 and Type-5 route propagation across Cisco Nexus Dashboard /
Multi-Site Domain (MSD) fabrics independently through five explicit stages:
  1. LOCALLY_AVAILABLE   - Present in source site leaf/VTEP VRF/EVPN table
  2. REORIGINATED_BY_BGW - Re-originated by source-site Border Gateway (BGW)
  3. RECEIVED            - Received in target-site BGP L2VPN EVPN table
  4. IMPORTED            - Imported into target VRF (RT match & VNI alignment)
  5. INSTALLED_IN_FIB    - Installed in target FIB with reachable next-hop

Separates control-plane BGP route presence (RECEIVED / IMPORTED) from
data-plane forwarding usability, and distinguishes concrete UNUSABLE failures
from INSUFFICIENT_EVIDENCE (missing or contradictory stage telemetry).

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

STAGE_ORDER = [
    "LOCALLY_AVAILABLE",
    "REORIGINATED_BY_BGW",
    "RECEIVED",
    "IMPORTED",
    "INSTALLED_IN_FIB",
]


def _require_non_empty_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _validate_optional_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _validate_vni(value: Any, context: str, *, allow_none: bool = False) -> int | None:
    if value is None:
        if allow_none:
            return None
        raise ValueError(f"Field '{context}' must be an integer VNI (1..16777215).")
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 16777215):
        raise ValueError(f"Invalid VNI '{value}' in {context}; expected 1..16777215.")
    return value


def _validate_ip(value: Any, context: str) -> str:
    text = _require_non_empty_str(value, context)
    try:
        return str(ipaddress.ip_address(text))
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{value}' in {context}: {exc}") from exc


def _validate_optional_ip(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _validate_ip(value, context)


def _validate_prefix_or_host(value: Any, context: str) -> str:
    text = _require_non_empty_str(value, context)
    try:
        return str(ipaddress.ip_network(text, strict=True))
    except ValueError:
        try:
            return str(ipaddress.ip_address(text))
        except ValueError as exc:
            raise ValueError(f"Invalid CIDR prefix or host IP '{value}' in {context}: {exc}") from exc


def _normalize_rt(raw: Any, context: str) -> str:
    text = _require_non_empty_str(raw, context)
    if text.lower().startswith("target:"):
        text = text[7:].strip()
    parts = text.split(":")
    if len(parts) != 2 or not parts[1].strip().isdigit():
        raise ValueError(f"Invalid Route Target '{raw}' in {context}; expected 'ASN:NN' or 'IPv4:NN'.")
    admin, nn_str = parts[0].strip(), parts[1].strip()
    nn = int(nn_str)
    if admin.isdigit():
        asn = int(admin)
        if not (1 <= asn <= 4294967295):
            raise ValueError(f"Out-of-range ASN in RT '{raw}' ({context}).")
        max_nn = 4294967295 if asn <= 65535 else 65535
        if not (0 <= nn <= max_nn):
            raise ValueError(f"Out-of-range assigned number in RT '{raw}' ({context}).")
        return f"{asn}:{nn}"
    try:
        ipv4 = ipaddress.IPv4Address(admin)
    except ValueError as exc:
        raise ValueError(f"Invalid RT administrator '{admin}' in {context}.") from exc
    if not (0 <= nn <= 65535):
        raise ValueError(f"Out-of-range assigned number in IPv4 RT '{raw}' ({context}).")
    return f"{ipv4}:{nn}"


def _validate_rt_list(raw: Any, context: str) -> list[str] | None:
    if raw is None:
        return None
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array or null.")
    result: list[str] = []
    for idx, item in enumerate(raw):
        norm = _normalize_rt(item, f"{context}[{idx}]")
        if norm not in result:
            result.append(norm)
    return result


def _parse_sites(raw_sites: Any) -> dict[str, dict[str, Any]]:
    if not isinstance(raw_sites, list) or not raw_sites:
        raise ValueError("'sites' must be a non-empty JSON array.")
    sites: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_sites):
        if not isinstance(entry, dict):
            raise ValueError(f"sites[{idx}] must be a JSON object.")
        site_id = _require_non_empty_str(entry.get("site_id"), f"sites[{idx}].site_id")
        if site_id in sites:
            raise ValueError(f"Duplicate site_id '{site_id}' in sites[].")
        bgw_vip = _validate_optional_ip(entry.get("bgw_vip"), f"sites[{site_id}].bgw_vip")
        raw_reach = entry.get("reachable_next_hops")
        reachable_nhs: set[str] | None = None
        if raw_reach is not None:
            if not isinstance(raw_reach, list):
                raise ValueError(f"sites[{site_id}].reachable_next_hops must be a JSON array.")
            reachable_nhs = {
                _validate_ip(ip, f"sites[{site_id}].reachable_next_hops[{i}]")
                for i, ip in enumerate(raw_reach)
            }
        sites[site_id] = {
            "site_id": site_id,
            "bgw_vip": bgw_vip,
            "reachable_next_hops": reachable_nhs,
        }
    return sites


def _detect_contradictions(
    stage_states: dict[str, bool | None],
    stages: dict[str, Any],
    expected_l3vni: int,
    expected_l2vni: int | None,
    route_type: str,
) -> list[str]:
    """Identify impossible or internally inconsistent telemetry across stages."""
    contradictions: list[str] = []
    local_ok = stage_states["LOCALLY_AVAILABLE"]
    bgw_ok = stage_states["REORIGINATED_BY_BGW"]
    rx_ok = stage_states["RECEIVED"]
    imp_ok = stage_states["IMPORTED"]
    fib_ok = stage_states["INSTALLED_IN_FIB"]

    if bgw_ok is True and local_ok is False:
        contradictions.append("BGW claims re-origination while source local route is absent.")
    if rx_ok is True and bgw_ok is False:
        contradictions.append("Target claims EVPN route RECEIVED while source BGW did not re-originate.")
    if imp_ok is True and rx_ok is False:
        contradictions.append("Target VRF claims IMPORTED while BGP EVPN route was not RECEIVED.")
    if fib_ok is True and imp_ok is False:
        contradictions.append("Target claims INSTALLED_IN_FIB while VRF IMPORTED is false.")
    if fib_ok is True and rx_ok is False:
        contradictions.append("Target claims INSTALLED_IN_FIB while BGP EVPN route was not RECEIVED.")

    fib = stages.get("fib", {})
    if fib_ok is True and fib.get("next_hop_reachable") is False:
        contradictions.append("FIB claims INSTALLED_IN_FIB=true while next_hop_reachable=false.")

    vrf_imp = stages.get("vrf_import", {})
    remote_bgp = stages.get("remote_bgp", {})
    rx_rts = remote_bgp.get("received_rts")
    imp_rts = vrf_imp.get("target_vrf_import_rts")
    if imp_ok is True and rx_rts is not None and imp_rts is not None and not (set(rx_rts) & set(imp_rts)):
        contradictions.append(
            f"VRF claims IMPORTED=true despite zero RT intersection (received={rx_rts}, import={imp_rts})."
        )

    if imp_ok is True and vrf_imp.get("target_l3vni") is not None and vrf_imp["target_l3vni"] != expected_l3vni:
        contradictions.append(
            f"VRF claims IMPORTED=true with mismatched L3VNI {vrf_imp['target_l3vni']} != {expected_l3vni}."
        )
    if (
        route_type == "type-2"
        and expected_l2vni is not None
        and imp_ok is True
        and vrf_imp.get("target_l2vni") is not None
        and vrf_imp["target_l2vni"] != expected_l2vni
    ):
        contradictions.append(
            f"Type-2 route claims IMPORTED=true with mismatched L2VNI {vrf_imp['target_l2vni']} != {expected_l2vni}."
        )
    return contradictions


def _evaluate_trace(entry: dict[str, Any], idx: int, sites: dict[str, dict[str, Any]]) -> dict[str, Any]:
    if not isinstance(entry, dict):
        raise ValueError(f"route_traces[{idx}] must be a JSON object.")

    trace_id = _require_non_empty_str(entry.get("trace_id", f"TRACE-{idx + 1}"), f"route_traces[{idx}].trace_id")
    tenant = _require_non_empty_str(entry.get("tenant"), f"route_traces[{trace_id}].tenant")
    vrf = _require_non_empty_str(entry.get("vrf", tenant), f"route_traces[{trace_id}].vrf")
    route_type = _require_non_empty_str(entry.get("route_type", "type-5"), f"route_traces[{trace_id}].route_type").lower()
    if route_type not in {"type-2", "type-5"}:
        raise ValueError(f"route_traces[{trace_id}].route_type must be 'type-2' or 'type-5'.")

    prefix = _validate_prefix_or_host(entry.get("prefix"), f"route_traces[{trace_id}].prefix")
    l3vni = _validate_vni(entry.get("l3vni"), f"route_traces[{trace_id}].l3vni")
    l2vni = _validate_vni(entry.get("l2vni"), f"route_traces[{trace_id}].l2vni", allow_none=True)
    if route_type == "type-2" and l2vni is None:
        raise ValueError(f"route_traces[{trace_id}] is type-2 and requires a valid l2vni.")

    src_site = _require_non_empty_str(entry.get("source_site"), f"route_traces[{trace_id}].source_site")
    dst_site = _require_non_empty_str(entry.get("target_site"), f"route_traces[{trace_id}].target_site")
    if src_site not in sites:
        raise ValueError(f"route_traces[{trace_id}].source_site '{src_site}' is not defined in sites[].")
    if dst_site not in sites:
        raise ValueError(f"route_traces[{trace_id}].target_site '{dst_site}' is not defined in sites[].")
    if src_site == dst_site:
        raise ValueError(f"route_traces[{trace_id}] source_site and target_site must differ for multi-site trace.")

    raw_stages = entry.get("stages")
    if not isinstance(raw_stages, dict):
        raise ValueError(f"route_traces[{trace_id}].stages must be a JSON object.")

    local_raw = raw_stages.get("local") or {}
    bgw_raw = raw_stages.get("bgw_reorigination") or {}
    rx_raw = raw_stages.get("remote_bgp") or {}
    imp_raw = raw_stages.get("vrf_import") or {}
    fib_raw = raw_stages.get("fib") or {}
    for name, obj in [("local", local_raw), ("bgw_reorigination", bgw_raw), ("remote_bgp", rx_raw), ("vrf_import", imp_raw), ("fib", fib_raw)]:
        if not isinstance(obj, dict):
            raise ValueError(f"route_traces[{trace_id}].stages.{name} must be a JSON object.")

    # Parse stage fields
    local_present = _validate_optional_bool(local_raw.get("present"), f"{trace_id}.stages.local.present")
    bgw_reorig = _validate_optional_bool(bgw_raw.get("reoriginated"), f"{trace_id}.stages.bgw_reorigination.reoriginated")
    dci_peer_up = _validate_optional_bool(bgw_raw.get("dci_peer_up"), f"{trace_id}.stages.bgw_reorigination.dci_peer_up")
    bgw_vip = _validate_optional_ip(bgw_raw.get("bgw_vip"), f"{trace_id}.stages.bgw_reorigination.bgw_vip")

    rx_received = _validate_optional_bool(rx_raw.get("received"), f"{trace_id}.stages.remote_bgp.received")
    rx_nh = _validate_optional_ip(rx_raw.get("received_next_hop"), f"{trace_id}.stages.remote_bgp.received_next_hop")
    rx_rts = _validate_rt_list(rx_raw.get("received_rts"), f"{trace_id}.stages.remote_bgp.received_rts")
    as_loop_blocked = _validate_optional_bool(rx_raw.get("as_path_loop_blocked"), f"{trace_id}.stages.remote_bgp.as_path_loop_blocked")

    imp_imported = _validate_optional_bool(imp_raw.get("imported"), f"{trace_id}.stages.vrf_import.imported")
    imp_rts = _validate_rt_list(imp_raw.get("target_vrf_import_rts"), f"{trace_id}.stages.vrf_import.target_vrf_import_rts")
    target_l3vni = _validate_vni(imp_raw.get("target_l3vni"), f"{trace_id}.stages.vrf_import.target_l3vni", allow_none=True)
    target_l2vni = _validate_vni(imp_raw.get("target_l2vni"), f"{trace_id}.stages.vrf_import.target_l2vni", allow_none=True)

    fib_installed = _validate_optional_bool(fib_raw.get("installed"), f"{trace_id}.stages.fib.installed")
    fib_nh = _validate_optional_ip(fib_raw.get("resolved_next_hop"), f"{trace_id}.stages.fib.resolved_next_hop")
    fib_nh_reach_flag = _validate_optional_bool(fib_raw.get("next_hop_reachable"), f"{trace_id}.stages.fib.next_hop_reachable")
    encap_vni = _validate_vni(fib_raw.get("encap_vni"), f"{trace_id}.stages.fib.encap_vni", allow_none=True)

    # Effective reachability combines explicit flag + target site's reachable_next_hops table
    dst_reach_table = sites[dst_site]["reachable_next_hops"]
    effective_nh_reach: bool | None
    if fib_nh_reach_flag is False:
        effective_nh_reach = False
    elif fib_nh is not None and dst_reach_table is not None:
        table_ok = fib_nh in dst_reach_table
        effective_nh_reach = table_ok if fib_nh_reach_flag is None else (fib_nh_reach_flag and table_ok)
    else:
        effective_nh_reach = fib_nh_reach_flag

    # Determine each stage pass/fail/unknown
    bgw_effective: bool | None
    if bgw_reorig is False or dci_peer_up is False:
        bgw_effective = False
    elif bgw_reorig is True:
        bgw_effective = True if dci_peer_up is not False else False
    else:
        bgw_effective = None

    rx_effective: bool | None
    if rx_received is False or as_loop_blocked is True:
        rx_effective = False
    elif rx_received is True:
        rx_effective = True
    else:
        rx_effective = None

    rt_match_ok: bool | None = None
    if rx_rts is not None and imp_rts is not None:
        rt_match_ok = bool(set(rx_rts) & set(imp_rts))

    imp_effective: bool | None
    if imp_imported is False or rt_match_ok is False:
        imp_effective = False
    elif imp_imported is True:
        imp_effective = True
    else:
        imp_effective = None

    # FIB stage requires fib.installed == True AND reachable next-hop AND valid VNI
    expected_encap = l2vni if route_type == "type-2" else l3vni
    vni_mismatch = (
        (target_l3vni is not None and target_l3vni != l3vni)
        or (route_type == "type-2" and target_l2vni is not None and target_l2vni != l2vni)
        or (encap_vni is not None and encap_vni != expected_encap)
    )
    fib_effective: bool | None
    if fib_installed is False or effective_nh_reach is False or vni_mismatch:
        fib_effective = False
    elif fib_installed is True and effective_nh_reach is True:
        fib_effective = True
    else:
        fib_effective = None

    stage_states = {
        "LOCALLY_AVAILABLE": local_present,
        "REORIGINATED_BY_BGW": bgw_effective,
        "RECEIVED": rx_effective,
        "IMPORTED": imp_effective,
        "INSTALLED_IN_FIB": fib_effective,
    }

    parsed_stages = {
        "vrf_import": {
            "target_vrf_import_rts": imp_rts,
            "target_l3vni": target_l3vni,
            "target_l2vni": target_l2vni,
        },
        "remote_bgp": {
            "received_rts": rx_rts,
            "received_next_hop": rx_nh,
        },
        "fib": {
            "next_hop_reachable": effective_nh_reach,
            "resolved_next_hop": fib_nh,
            "encap_vni": encap_vni,
        },
    }

    contradictions = _detect_contradictions(stage_states, parsed_stages, l3vni, l2vni, route_type)

    highest_stage = "NONE"
    for stage in STAGE_ORDER:
        if stage_states[stage] is True:
            highest_stage = stage
        else:
            break

    bgp_route_present = bool(rx_effective is True or imp_effective is True)

    missing_reasons: list[str] = []
    failure_reasons: list[str] = []

    if local_present is False:
        failure_reasons.append("Route not locally available at source site.")
    elif local_present is None:
        missing_reasons.append("Missing source local route evidence (stages.local.present=null).")

    if local_present is not False:
        if bgw_reorig is False:
            failure_reasons.append("Source BGW did not re-originate EVPN route toward DCI.")
        elif dci_peer_up is False:
            failure_reasons.append("Source BGW DCI EVPN peer is down.")
        elif bgw_reorig is None and bgw_effective is None:
            missing_reasons.append("Missing BGW re-origination evidence (stages.bgw_reorigination.reoriginated=null).")

    if local_present is not False and bgw_effective is not False:
        if rx_received is False:
            failure_reasons.append("Target site did not receive EVPN route in BGP L2VPN EVPN table.")
        elif as_loop_blocked is True:
            failure_reasons.append("Target BGW/leaf rejected EVPN route due to AS-path loop / policy filter.")
        elif rx_received is None and rx_effective is None:
            missing_reasons.append("Missing remote BGP EVPN reception evidence (stages.remote_bgp.received=null).")

    if local_present is not False and bgw_effective is not False and rx_effective is not False:
        if rt_match_ok is False:
            failure_reasons.append(f"Route Targets {rx_rts} do not intersect target VRF import_rts {imp_rts}.")
        elif imp_imported is False:
            failure_reasons.append("Target VRF failed to import received EVPN route.")
        elif imp_imported is None and imp_effective is None:
            missing_reasons.append("Missing VRF import evidence (stages.vrf_import.imported=null).")

    if local_present is not False and bgw_effective is not False and rx_effective is not False and imp_effective is not False:
        if vni_mismatch:
            failure_reasons.append("Target VRF/FIB VNI mapping mismatches route L3VNI/L2VNI.")
        if effective_nh_reach is False:
            failure_reasons.append(f"Target FIB next-hop '{fib_nh}' is unreachable in underlay.")
        if fib_installed is False:
            failure_reasons.append("Route present in control plane but NOT installed in target FIB.")
        if fib_effective is None and not failure_reasons:
            missing_reasons.append("Missing FIB installation or next-hop reachability evidence.")

    # Decision: Contradictions or missing required evidence => INSUFFICIENT_EVIDENCE
    # Concrete broken stage => UNUSABLE
    # All 5 stages True & no contradictions => INSTALLED_IN_FIB (USABLE)
    if contradictions:
        verdict = "INSUFFICIENT_EVIDENCE"
        forwarding_usable = False
        reason = "Contradictory telemetry: " + "; ".join(contradictions)
    elif failure_reasons and not any(
        # If an earlier stage was unknown before the failure, still check: if failure is concrete, report UNUSABLE
        False for _ in [0]
    ):
        # Wait: if an earlier stage is missing (None) while a later stage fails, e.g. local=None and fib=False,
        # concrete failure still makes it UNUSABLE unless missing_reasons block certainty.
        # Better: if all stages up to the failing stage are known (not None), it's definitively UNUSABLE;
        # if an earlier stage was None before a later claim, check if missing prevents determining stage.
        if missing_reasons and any(stage_states[s] is None for s in STAGE_ORDER[: STAGE_ORDER.index(highest_stage) + 1] if s != highest_stage):
            verdict = "INSUFFICIENT_EVIDENCE"
            forwarding_usable = False
            reason = "Insufficient telemetry: " + "; ".join(missing_reasons)
        else:
            verdict = "UNUSABLE"
            forwarding_usable = False
            reason = "; ".join(failure_reasons)
    elif missing_reasons:
        verdict = "INSUFFICIENT_EVIDENCE"
        forwarding_usable = False
        reason = "Insufficient telemetry: " + "; ".join(missing_reasons)
    else:
        verdict = "INSTALLED_IN_FIB"
        forwarding_usable = True
        reason = (
            f"All 5 stages verified through INSTALLED_IN_FIB via BGW '{bgw_vip or 'unknown'}' "
            f"-> '{fib_nh or 'unknown'}'."
        )

    return {
        "trace_id": trace_id,
        "tenant": tenant,
        "vrf": vrf,
        "route_type": route_type,
        "prefix": prefix,
        "l3vni": l3vni,
        "l2vni": l2vni,
        "source_site": src_site,
        "target_site": dst_site,
        "stage_states": stage_states,
        "highest_verified_stage": highest_stage,
        "bgp_route_present": bgp_route_present,
        "forwarding_usable": forwarding_usable,
        "verdict": verdict,
        "contradictions": contradictions,
        "reason": reason,
    }


def trace_multisite_routes(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate all multi-site EVPN route propagation traces."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    msd_fabric = _require_non_empty_str(data.get("msd_fabric", "MSD-EUROFORGE"), "msd_fabric")
    ndfc_cluster = _require_non_empty_str(data.get("ndfc_cluster", "ND-CLUSTER-01"), "ndfc_cluster")
    sites = _parse_sites(data.get("sites"))

    raw_traces = data.get("route_traces")
    if not isinstance(raw_traces, list) or not raw_traces:
        raise ValueError("'route_traces' must be a non-empty JSON array.")

    traces = [_evaluate_trace(entry, idx, sites) for idx, entry in enumerate(raw_traces)]

    verdict_counts = {
        "INSTALLED_IN_FIB": 0,
        "UNUSABLE": 0,
        "INSUFFICIENT_EVIDENCE": 0,
    }
    stage_reach_counts = {stage: 0 for stage in STAGE_ORDER}
    bgp_present_but_unusable = 0
    contradiction_count = 0

    for trace in traces:
        verdict_counts[trace["verdict"]] += 1
        for stage in STAGE_ORDER:
            if trace["stage_states"][stage] is True:
                stage_reach_counts[stage] += 1
        if trace["bgp_route_present"] and not trace["forwarding_usable"]:
            bgp_present_but_unusable += 1
        if trace["contradictions"]:
            contradiction_count += 1

    if verdict_counts["UNUSABLE"] > 0 or contradiction_count > 0:
        status = "FAIL"
    elif verdict_counts["INSUFFICIENT_EVIDENCE"] > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-route-propagation",
        "simulated_evidence": True,
        "device_tested": 0,
        "msd_fabric": msd_fabric,
        "ndfc_cluster": ndfc_cluster,
        "status": status,
        "summary": {
            "traces_evaluated": len(traces),
            "verdict_counts": verdict_counts,
            "stage_pass_counts": stage_reach_counts,
            "bgp_present_but_not_usable_count": bgp_present_but_unusable,
            "contradiction_count": contradiction_count,
        },
        "traces": traces,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site VXLAN EVPN Route Propagation Tracer (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON route propagation fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = trace_multisite_routes(data)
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
