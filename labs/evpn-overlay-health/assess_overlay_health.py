#!/usr/bin/env python3
"""Offline 13-Layer EVPN Overlay Health & Root-Cause Isolation Gate Engine.

Evaluates all 13 EVPN overlay dependency layers in strict bottom-up order:
 1. physicalLink
 2. underlayAdjacency
 3. vtepReachability
 4. bgpSession
 5. nvePeer
 6. vniState
 7. vrfState
 8. routeImport
 9. macLearning
10. arpResolution
11. fibInstall
12. returnPath
13. externalFirewall

Fail-closed rule: missing, null, or 'unknown' evidence is NEVER treated as healthy
and is classified as INSUFFICIENT_EVIDENCE (blocking exit code 2).

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

LAYER_ORDER: tuple[str, ...] = (
    "physicalLink",
    "underlayAdjacency",
    "vtepReachability",
    "bgpSession",
    "nvePeer",
    "vniState",
    "vrfState",
    "routeImport",
    "macLearning",
    "arpResolution",
    "fibInstall",
    "returnPath",
    "externalFirewall",
)

UNKNOWN_TOKENS = {"unknown", "missing", "unverified", "n/a", "na", "pending", ""}


def _is_unknown(val: Any) -> bool:
    if val is None:
        return True
    if isinstance(val, str) and val.strip().lower() in UNKNOWN_TOKENS:
        return True
    return False


def _req_bool(obj: dict[str, Any], key: str, missing_keys: list[str]) -> bool | None:
    val = obj.get(key)
    if _is_unknown(val):
        missing_keys.append(key)
        return None
    if not isinstance(val, bool):
        raise ValueError(f"Field '{key}' must be a boolean (got {val!r}).")
    return val


def _req_int(obj: dict[str, Any], key: str, missing_keys: list[str], min_val: int = 0) -> int | None:
    val = obj.get(key)
    if _is_unknown(val):
        missing_keys.append(key)
        return None
    if isinstance(val, bool) or not isinstance(val, int) or val < min_val:
        raise ValueError(f"Field '{key}' must be an integer >= {min_val} (got {val!r}).")
    return val


def _req_str(obj: dict[str, Any], key: str, missing_keys: list[str]) -> str | None:
    val = obj.get(key)
    if _is_unknown(val):
        missing_keys.append(key)
        return None
    if not isinstance(val, str):
        raise ValueError(f"Field '{key}' must be a string (got {val!r}).")
    return val.strip().lower()


def _show_cmds_for_layer(layer: str, ctx: dict[str, Any]) -> list[str]:
    vtep = ctx.get("remote_vtep", "192.0.2.12")
    vrf = ctx.get("tenant_vrf", "TENANT-PROD")
    l2vni = ctx.get("l2vni", 10010)
    l3vni = ctx.get("l3vni", 50000)
    dst_ip = ctx.get("dst_ip", "10.20.20.22")

    mapping = {
        "physicalLink": [
            "show interface status",
            "show interface Ethernet1/1-2 counters errors",
        ],
        "underlayAdjacency": [
            "show ip ospf neighbors",
            "show isis adjacency",
        ],
        "vtepReachability": [
            f"show ip route {vtep}/32",
            f"ping {vtep} source-interface loopback0",
        ],
        "bgpSession": [
            "show bgp l2vpn evpn summary",
            "show bgp sessions",
        ],
        "nvePeer": [
            "show interface nve1",
            "show nve peers",
        ],
        "vniState": [
            "show nve vni",
            f"show nve vni {l2vni}",
        ],
        "vrfState": [
            f"show vrf {vrf} detail",
            f"show nve vni {l3vni}",
        ],
        "routeImport": [
            f"show bgp l2vpn evpn vni-id {l2vni}",
            f"show bgp l2vpn evpn {dst_ip}",
        ],
        "macLearning": [
            "show mac address-table dynamic",
            "show l2route evpn mac all",
        ],
        "arpResolution": [
            f"show ip arp vrf {vrf}",
            "show ip arp suppression-cache detail",
        ],
        "fibInstall": [
            f"show ip route {dst_ip} vrf {vrf}",
            f"show forwarding ipv4 route {dst_ip} vrf {vrf}",
        ],
        "returnPath": [
            f"show bgp l2vpn evpn {ctx.get('src_ip', '10.10.10.11')}",
            "show nve peers detail",
        ],
        "externalFirewall": [
            f"show ip route 0.0.0.0/0 vrf {vrf}",
            "show access-lists / firewall session-table",
        ],
    }
    return mapping[layer]


def _evaluate_layer(layer: str, raw: Any, ctx: dict[str, Any]) -> dict[str, Any]:
    cmds = _show_cmds_for_layer(layer, ctx)
    if raw is None or not isinstance(raw, dict):
        return {
            "layer": layer,
            "order": LAYER_ORDER.index(layer) + 1,
            "status": "INSUFFICIENT_EVIDENCE",
            "issues": [f"Layer '{layer}' is missing or null in input telemetry."],
            "warnings": [],
            "recommended_show_commands": cmds,
        }

    if str(raw.get("evidence_status", "")).strip().lower() in UNKNOWN_TOKENS - {""}:
        return {
            "layer": layer,
            "order": LAYER_ORDER.index(layer) + 1,
            "status": "INSUFFICIENT_EVIDENCE",
            "issues": [f"Layer '{layer}' marked with evidence_status='{raw.get('evidence_status')}'."],
            "warnings": [],
            "recommended_show_commands": cmds,
        }

    missing: list[str] = []
    failures: list[str] = []
    warnings: list[str] = []

    if layer == "physicalLink":
        ing = _req_bool(raw, "ingress_link_up", missing)
        egr = _req_bool(raw, "egress_link_up", missing)
        up_cnt = _req_int(raw, "uplinks_up", missing, 0)
        exp_cnt = _req_int(raw, "uplinks_expected", missing, 1)
        mtu_ok = _req_bool(raw, "mtu_ok", missing)
        if ing is False:
            failures.append("Ingress host-facing link is down.")
        if egr is False:
            failures.append("Egress host-facing link is down.")
        if up_cnt is not None and exp_cnt is not None:
            if up_cnt == 0:
                failures.append("Zero spine uplinks are up.")
            elif up_cnt < exp_cnt:
                warnings.append(f"Degraded uplink redundancy: {up_cnt}/{exp_cnt} uplinks up.")
        if mtu_ok is False:
            failures.append("Underlay/access physical MTU mismatch detected.")

    elif layer == "underlayAdjacency":
        state = _req_str(raw, "state", missing)
        nbrs_up = _req_int(raw, "igp_neighbors_up", missing, 0)
        nbrs_exp = _req_int(raw, "igp_neighbors_expected", missing, 1)
        if state is not None and state not in ("up", "full", "established"):
            failures.append(f"Underlay IGP/BGP adjacency state is '{state}'.")
        if nbrs_up is not None and nbrs_exp is not None:
            if nbrs_up == 0:
                failures.append("Zero underlay IGP neighbors established.")
            elif nbrs_up < nbrs_exp:
                warnings.append(f"Partial underlay adjacencies: {nbrs_up}/{nbrs_exp} neighbors up.")

    elif layer == "vtepReachability":
        src_ok = _req_bool(raw, "src_vtep_reachable", missing)
        dst_ok = _req_bool(raw, "dst_vtep_reachable", missing)
        ecmp = _req_int(raw, "ecmp_paths", missing, 0)
        if src_ok is False:
            failures.append("Source VTEP loopback is unreachable in underlay RIB.")
        if dst_ok is False:
            failures.append("Destination VTEP loopback is unreachable in underlay RIB.")
        if ecmp is not None and ecmp == 0:
            failures.append("Zero ECMP underlay paths for destination VTEP /32.")

    elif layer == "bgpSession":
        est = _req_int(raw, "evpn_sessions_established", missing, 0)
        exp = _req_int(raw, "evpn_sessions_expected", missing, 1)
        af_active = _req_bool(raw, "l2vpn_evpn_af_active", missing)
        if af_active is False:
            failures.append("BGP L2VPN EVPN address-family is not active.")
        if est is not None and exp is not None:
            if est == 0:
                failures.append("Zero BGP EVPN sessions established.")
            elif est < exp:
                warnings.append(f"Partial BGP EVPN RR redundancy: {est}/{exp} sessions established.")

    elif layer == "nvePeer":
        nve_up = _req_bool(raw, "nve_interface_up", missing)
        peer_state = _req_str(raw, "remote_nve_peer_state", missing)
        if nve_up is False:
            failures.append("Local NVE interface is administratively or operationally down.")
        if peer_state is not None and peer_state != "up":
            failures.append(f"Remote NVE peer state is '{peer_state}' (expected 'up').")

    elif layer == "vniState":
        l2_up = _req_bool(raw, "l2vni_up", missing)
        l3_up = _req_bool(raw, "l3vni_up", missing)
        if l2_up is False:
            failures.append("Required L2VNI is down or unmapped on NVE.")
        if l3_up is False:
            failures.append("Required L3VNI is down or unmapped on NVE.")

    elif layer == "vrfState":
        vrf_op = _req_bool(raw, "vrf_operational", missing)
        assoc = _req_bool(raw, "associate_vrf", missing)
        rmac = _req_bool(raw, "rmac_programmed", missing)
        if vrf_op is False:
            failures.append("Tenant VRF is not operational.")
        if assoc is False:
            failures.append("L3VNI 'associate-vrf' binding is missing.")
        if rmac is False:
            failures.append("Router MAC (RMAC) is not programmed in hardware for VRF.")

    elif layer == "routeImport":
        rx = _req_bool(raw, "evpn_route_received", missing)
        imp = _req_bool(raw, "rt_imported", missing)
        if rx is False:
            failures.append("EVPN Type-2/Type-5 route not received from remote VTEP.")
        if imp is False:
            failures.append("EVPN route rejected by route-target import or route-map.")

    elif layer == "macLearning":
        src_mac = _req_bool(raw, "src_mac_learned", missing)
        dst_mac = _req_bool(raw, "dst_mac_learned", missing)
        if src_mac is False:
            failures.append("Source host MAC not learned in local MAC table.")
        if dst_mac is False:
            failures.append("Destination host MAC not learned in L2RIB / EVPN Type-2.")

    elif layer == "arpResolution":
        arp_ok = _req_bool(raw, "arp_nd_resolved", missing)
        sup_ok = raw.get("arp_suppression_synced")
        if arp_ok is False:
            failures.append("ARP/ND resolution failed for target host or gateway.")
        if sup_ok is False:
            warnings.append("ARP suppression cache out of sync with BGP EVPN Type-2 host IP.")

    elif layer == "fibInstall":
        fib_ok = _req_bool(raw, "hardware_fib_installed", missing)
        adj_ok = _req_bool(raw, "adjacency_programmed", missing)
        if fib_ok is False:
            failures.append("Destination prefix not programmed in hardware FIB/LPM.")
        if adj_ok is False:
            failures.append("VXLAN/RMAC rewrite adjacency not programmed in hardware.")

    elif layer == "returnPath":
        rev_rt = _req_bool(raw, "reverse_route_present", missing)
        rev_nve = _req_bool(raw, "reverse_nve_peer_up", missing)
        sym_fwd = _req_bool(raw, "symmetric_forwarding", missing)
        if rev_rt is False:
            failures.append("Remote leaf lacks EVPN return route to source subnet/host.")
        if rev_nve is False:
            failures.append("Remote leaf NVE peer back to source VTEP is down.")
        if sym_fwd is False:
            failures.append("Return path exhibits asymmetric routing/blackhole behavior.")

    elif layer == "externalFirewall":
        fw_req = _req_bool(raw, "firewall_required", missing)
        if fw_req is True:
            pol = _req_bool(raw, "policy_permit", missing)
            sym = _req_bool(raw, "session_symmetric", missing)
            if pol is False:
                failures.append("External firewall policy denies traffic flow.")
            if sym is False:
                failures.append("External stateful firewall sees asymmetric forward/return flow.")
        elif fw_req is False:
            byp = _req_bool(raw, "bypass_verified", missing)
            if byp is False:
                failures.append("Firewall bypass path is unverified or blocked.")

    if failures:
        status = "FAIL"
    elif missing:
        status = "INSUFFICIENT_EVIDENCE"
        failures.append(f"Missing/unknown required evidence fields: {', '.join(missing)}.")
    elif warnings:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "layer": layer,
        "order": LAYER_ORDER.index(layer) + 1,
        "status": status,
        "issues": failures,
        "warnings": warnings,
        "recommended_show_commands": cmds,
    }


def assess_overlay_health(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate all 13 EVPN overlay layers fail-closed and isolate root-cause layer."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    layers_raw = data.get("layers")
    if not isinstance(layers_raw, dict):
        raise ValueError("'layers' must be a JSON object keyed by the 13 EVPN layer names.")

    ctx = data.get("context", {})
    if not isinstance(ctx, dict):
        raise ValueError("'context' must be a JSON object if provided.")

    evaluated: list[dict[str, Any]] = []
    for layer_name in LAYER_ORDER:
        evaluated.append(_evaluate_layer(layer_name, layers_raw.get(layer_name), ctx))

    fail_layers = [l for l in evaluated if l["status"] == "FAIL"]
    insuff_layers = [l for l in evaluated if l["status"] == "INSUFFICIENT_EVIDENCE"]
    warn_layers = [l for l in evaluated if l["status"] == "WARN"]
    blocking_layers = [l for l in evaluated if l["status"] in ("FAIL", "INSUFFICIENT_EVIDENCE")]

    if fail_layers:
        overall_status = "FAIL"
    elif insuff_layers:
        overall_status = "INSUFFICIENT_EVIDENCE"
    elif warn_layers:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    root_cause = blocking_layers[0] if blocking_layers else None
    cascading = [l["layer"] for l in blocking_layers[1:]] if len(blocking_layers) > 1 else []

    recommended_commands: list[str] = []
    if root_cause:
        recommended_commands.extend(root_cause["recommended_show_commands"])
    elif warn_layers:
        for w in warn_layers:
            for cmd in w["recommended_show_commands"]:
                if cmd not in recommended_commands:
                    recommended_commands.append(cmd)

    return {
        "tool": "evpn-overlay-health",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC",
        "flow_description": str(data.get("flow_description", "Tenant L2/L3 VXLAN flow")).strip(),
        "status": overall_status,
        "summary": {
            "total_layers": len(LAYER_ORDER),
            "pass_count": sum(1 for l in evaluated if l["status"] == "PASS"),
            "warn_count": len(warn_layers),
            "fail_count": len(fail_layers),
            "insufficient_evidence_count": len(insuff_layers),
        },
        "root_cause_isolation": {
            "root_cause_layer": root_cause["layer"] if root_cause else None,
            "root_cause_order": root_cause["order"] if root_cause else None,
            "root_cause_status": root_cause["status"] if root_cause else None,
            "root_cause_issues": root_cause["issues"] if root_cause else [],
            "cascading_impact_layers": cascading,
            "recommended_show_commands": recommended_commands,
        },
        "layers": evaluated,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="13-Layer EVPN Overlay Health Gate Engine (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON 13-layer overlay snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = assess_overlay_health(data)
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
