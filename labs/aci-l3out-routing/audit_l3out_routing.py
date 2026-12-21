#!/usr/bin/env python3
"""Offline Cisco ACI L3Out Routing, Route-Control & Return-Path Auditor.

Evaluates ACI L3Out health and routing safety across:
- Logical Node Profiles (l3extLNodeP) & router IDs
- Logical Interface Profiles (l3extLIfP), L3 domain bindings, and MTU alignment
- BGP (AS 65100 <-> AS 65500) and OSPF peering state & BFD readiness
- Bridge Domain -> L3Out association & BD subnet 'public' (Advertised Externally) scope
- Export/Import Route Control & Transit Loop Risk (0.0.0.0/0 export trap, multi-L3Out re-advertisement)
- Border Leaf return-path symmetry (return_path_probes & BL advertisement skew)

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

DEFAULT_ROUTES = {"0.0.0.0/0", "::/0"}


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


def _validate_ip(raw: Any, label: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{label} must be a non-empty IP string.")
    return str(ipaddress.ip_address(raw.strip()))


def _validate_cidr(raw: Any, label: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{label} must be a non-empty CIDR string.")
    return str(ipaddress.ip_network(raw.strip(), strict=False))


def _validate_if_ip(raw: Any, label: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{label} must be a non-empty interface IP/prefix string.")
    return str(ipaddress.ip_interface(raw.strip()))


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    scope: str,
    message: str,
) -> None:
    findings.append(
        {
            "severity": severity,
            "code": code,
            "scope": scope,
            "message": message,
        }
    )


def audit_l3out_routing(data: dict[str, Any]) -> dict[str, Any]:
    """Audit ACI L3Out routing configuration, BD associations, transit risk, and return symmetry."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    tenant = str(data.get("tenant", "")).strip()
    vrf = str(data.get("vrf", "")).strip()
    if not tenant or not vrf:
        raise ValueError("'tenant' and 'vrf' are required non-empty strings.")

    l3outs = data.get("l3outs")
    bds = data.get("bridge_domains")
    if not isinstance(l3outs, list) or not l3outs:
        raise ValueError("'l3outs' must be a non-empty array.")
    if not isinstance(bds, list):
        raise ValueError("'bridge_domains' must be an array.")

    probes = data.get("return_path_probes", [])
    if not isinstance(probes, list):
        raise ValueError("'return_path_probes' must be an array if provided.")

    findings: list[dict[str, Any]] = []
    l3out_summaries: list[dict[str, Any]] = []
    l3out_by_name: dict[str, dict[str, Any]] = {}
    l3outs_receiving_routes: list[str] = []
    l3outs_exporting_all: list[str] = []

    for idx, raw_l3 in enumerate(l3outs):
        if not isinstance(raw_l3, dict):
            raise ValueError(f"l3outs[{idx}] must be an object.")
        name = str(raw_l3.get("name", "")).strip()
        l3_vrf = str(raw_l3.get("vrf", "")).strip()
        protocol = str(raw_l3.get("protocol", "")).strip().lower()
        l3_domain = str(raw_l3.get("l3_domain", "")).strip()
        if not name or not l3_vrf or not protocol:
            raise ValueError(f"l3outs[{idx}] requires 'name', 'vrf', and 'protocol'.")
        if protocol not in {"bgp", "ospf", "bgp+ospf"}:
            raise ValueError(f"{name}: unsupported protocol {protocol!r}.")
        if l3_vrf != vrf:
            _add_finding(
                findings,
                "CRITICAL",
                "L3OUT_VRF_MISMATCH",
                name,
                f"L3Out {name} references VRF '{l3_vrf}' instead of audited VRF '{vrf}'.",
            )
        if not l3_domain:
            _add_finding(
                findings,
                "CRITICAL",
                "MISSING_L3_DOMAIN",
                name,
                f"L3Out {name} is missing an L3 Domain association (l3extRsL3DomAtt).",
            )

        node_profiles = raw_l3.get("logical_node_profiles")
        if_profiles = raw_l3.get("logical_interface_profiles")
        peers = raw_l3.get("peers")
        if not isinstance(node_profiles, list) or not node_profiles:
            _add_finding(
                findings,
                "CRITICAL",
                "MISSING_NODE_PROFILE",
                name,
                f"L3Out {name} has no logical node profiles (l3extLNodeP).",
            )
            node_profiles = []
        if not isinstance(if_profiles, list) or not if_profiles:
            _add_finding(
                findings,
                "CRITICAL",
                "MISSING_INTERFACE_PROFILE",
                name,
                f"L3Out {name} has no logical interface profiles (l3extLIfP).",
            )
            if_profiles = []
        if not isinstance(peers, list) or not peers:
            _add_finding(
                findings,
                "CRITICAL",
                "MISSING_PEERS",
                name,
                f"L3Out {name} has no routing peers defined.",
            )
            peers = []

        configured_nodes: set[int] = set()
        for np_idx, np_obj in enumerate(node_profiles):
            if not isinstance(np_obj, dict):
                raise ValueError(f"{name}.logical_node_profiles[{np_idx}] must be an object.")
            nodes = np_obj.get("nodes", [])
            if not isinstance(nodes, list) or not nodes:
                _add_finding(
                    findings,
                    "CRITICAL",
                    "EMPTY_NODE_PROFILE",
                    name,
                    f"Node profile '{np_obj.get('name', np_idx)}' contains zero border leaf nodes.",
                )
                continue
            for n in nodes:
                nid = n.get("node_id")
                if not _is_int(nid) or nid < 1:
                    raise ValueError(f"{name}: invalid node_id {nid!r}.")
                configured_nodes.add(nid)
                _validate_ip(n.get("router_id"), f"{name} node {nid} router_id")

        if len(configured_nodes) < 2:
            _add_finding(
                findings,
                "WARNING",
                "SINGLE_BORDER_LEAF",
                name,
                f"L3Out {name} is deployed on only {len(configured_nodes)} border leaf node(s); dual BL redundancy recommended.",
            )

        for if_idx, lif in enumerate(if_profiles):
            if not isinstance(lif, dict):
                raise ValueError(f"{name}.logical_interface_profiles[{if_idx}] must be an object.")
            nid = lif.get("node_id")
            if not _is_int(nid):
                raise ValueError(f"{name} interface profile missing integer node_id.")
            if nid not in configured_nodes:
                _add_finding(
                    findings,
                    "CRITICAL",
                    "ORPHAN_INTERFACE_PROFILE",
                    name,
                    f"Interface profile '{lif.get('name', if_idx)}' references node {nid} absent from logical_node_profiles.",
                )
            _validate_if_ip(lif.get("ip"), f"{name} {lif.get('interface', if_idx)} ip")
            mtu = lif.get("mtu")
            peer_mtu = lif.get("peer_mtu")
            if not _is_int(mtu) or mtu < 576:
                raise ValueError(f"{name} interface mtu must be integer >= 576.")
            if peer_mtu is not None:
                if not _is_int(peer_mtu) or peer_mtu < 576:
                    raise ValueError(f"{name} interface peer_mtu must be integer >= 576.")
                if mtu != peer_mtu:
                    _add_finding(
                        findings,
                        "CRITICAL",
                        "INTERFACE_MTU_MISMATCH",
                        name,
                        f"Node {nid} {lif.get('interface')} MTU {mtu} != peer MTU {peer_mtu}; risks OSPF ExStart stall or jumbo blackhole.",
                    )

        peers_up = 0
        adv_counts_by_node: dict[int, int] = {}
        rx_total = 0
        for p_idx, peer in enumerate(peers):
            if not isinstance(peer, dict):
                raise ValueError(f"{name}.peers[{p_idx}] must be an object.")
            pid = str(peer.get("peer_id") or f"PEER-{p_idx + 1}").strip()
            pnid = peer.get("node_id")
            p_proto = str(peer.get("protocol", "")).strip().lower()
            state = str(peer.get("state", "")).strip()
            _validate_ip(peer.get("peer_ip"), f"{name}.{pid}.peer_ip")
            bfd = peer.get("bfd_enabled")
            rx_pfx = peer.get("prefixes_received", 0)
            tx_pfx = peer.get("prefixes_advertised", 0)
            if not _is_int(pnid) or not _is_bool(bfd) or not _is_int(rx_pfx) or not _is_int(tx_pfx):
                raise ValueError(f"{name}.{pid}: invalid node_id, bfd_enabled, or prefix counts.")
            if rx_pfx < 0 or tx_pfx < 0:
                raise ValueError(f"{name}.{pid}: prefix counts cannot be negative.")

            rx_total += rx_pfx
            adv_counts_by_node[pnid] = adv_counts_by_node.get(pnid, 0) + tx_pfx

            if p_proto == "bgp":
                local_asn = peer.get("local_asn")
                peer_asn = peer.get("peer_asn")
                if not _is_int(local_asn) or not _is_int(peer_asn):
                    raise ValueError(f"{name}.{pid}: BGP peer requires integer local_asn and peer_asn.")
                if state.lower() != "established":
                    _add_finding(
                        findings,
                        "CRITICAL",
                        "PEERING_DOWN",
                        name,
                        f"BGP peer {pid} on node {pnid} is '{state}' (expected 'Established').",
                    )
                else:
                    peers_up += 1
            elif p_proto == "ospf":
                area_id = str(peer.get("area_id", "")).strip()
                if not area_id:
                    raise ValueError(f"{name}.{pid}: OSPF peer requires area_id.")
                if state.lower() != "full":
                    _add_finding(
                        findings,
                        "CRITICAL",
                        "PEERING_DOWN",
                        name,
                        f"OSPF neighbor {pid} on node {pnid} is '{state}' (expected 'Full').",
                    )
                else:
                    peers_up += 1
            else:
                raise ValueError(f"{name}.{pid}: unsupported peer protocol {p_proto!r}.")

            if not bfd:
                _add_finding(
                    findings,
                    "WARNING",
                    "BFD_DISABLED",
                    name,
                    f"Peer {pid} on node {pnid} has BFD disabled; slower border failover.",
                )

        if len(adv_counts_by_node) >= 2:
            counts = list(adv_counts_by_node.values())
            if max(counts) > 0 and min(counts) == 0:
                _add_finding(
                    findings,
                    "HIGH",
                    "BORDER_ADVERTISEMENT_ASYMMETRY",
                    name,
                    f"Border leaf prefix advertisement asymmetry across nodes: {adv_counts_by_node}.",
                )

        if rx_total > 0:
            l3outs_receiving_routes.append(name)

        # Export & Import Route Control checks
        exp_ctrl = raw_l3.get("export_route_control", {})
        imp_ctrl = raw_l3.get("import_route_control", {})
        if not isinstance(exp_ctrl, dict) or not isinstance(imp_ctrl, dict):
            raise ValueError(f"{name}: export_route_control and import_route_control must be objects.")

        exp_prefixes = [_validate_cidr(p, f"{name}.export_route_control") for p in exp_ctrl.get("exported_prefixes", [])]
        imp_prefixes = [_validate_cidr(p, f"{name}.import_route_control") for p in imp_ctrl.get("imported_prefixes", [])]

        if any(p in DEFAULT_ROUTES for p in exp_prefixes) or exp_ctrl.get("default_route_originate") is True:
            _add_finding(
                findings,
                "CRITICAL",
                "DEFAULT_ROUTE_EXPORT_TRAP",
                name,
                f"L3Out {name} exports/originates a default route ({DEFAULT_ROUTES & set(exp_prefixes) or 'default_route_originate=true'}); "
                "risks turning ACI fabric into an unintended transit blackhole.",
            )

        ext_epgs = raw_l3.get("external_epgs", [])
        if not isinstance(ext_epgs, list):
            raise ValueError(f"{name}.external_epgs must be an array.")
        has_export_rtctrl_default = False
        for epg in ext_epgs:
            epg_name = str(epg.get("name", "unknown")).strip()
            for sub in epg.get("subnets", []):
                cidr = _validate_cidr(sub.get("cidr"), f"{name}.{epg_name}.cidr")
                scopes = {str(s).strip().lower() for s in sub.get("scopes", [])}
                if cidr in DEFAULT_ROUTES and "export-rtctrl" in scopes:
                    has_export_rtctrl_default = True
                    _add_finding(
                        findings,
                        "CRITICAL",
                        "DEFAULT_ROUTE_EXPORT_TRAP",
                        f"{name}/{epg_name}",
                        f"External EPG {epg_name} sets 'export-rtctrl' on {cidr}; will re-advertise all external/default routes out {name}.",
                    )

        if not exp_ctrl.get("enabled", True) or has_export_rtctrl_default:
            l3outs_exporting_all.append(name)

        if imp_ctrl.get("enabled") and not imp_prefixes:
            _add_finding(
                findings,
                "HIGH",
                "IMPORT_ROUTE_CONTROL_EMPTY",
                name,
                f"L3Out {name} enables import-rtctrl with an empty imported_prefixes list; external routes will be dropped.",
            )

        summary = {
            "name": name,
            "protocol": protocol,
            "l3_domain": l3_domain,
            "nodes": sorted(configured_nodes),
            "peers_total": len(peers),
            "peers_up": peers_up,
            "prefixes_received": rx_total,
            "prefixes_advertised_by_node": {str(k): v for k, v in sorted(adv_counts_by_node.items())},
            "export_route_control_enabled": bool(exp_ctrl.get("enabled", False)),
            "import_route_control_enabled": bool(imp_ctrl.get("enabled", False)),
        }
        l3out_summaries.append(summary)
        l3out_by_name[name] = summary

    # Multi-L3Out transit routing risk in same VRF
    if len(l3outs) >= 2 and l3outs_receiving_routes and l3outs_exporting_all:
        for exp_l3 in l3outs_exporting_all:
            other_rx = [x for x in l3outs_receiving_routes if x != exp_l3]
            if other_rx:
                _add_finding(
                    findings,
                    "CRITICAL",
                    "TRANSIT_ROUTING_RISK",
                    exp_l3,
                    f"Multi-L3Out transit loop risk in {vrf}: {exp_l3} lacks strict export filtering while {other_rx} import external routes.",
                )

    # BD -> L3Out association & public subnet scope verification
    bd_checks: list[dict[str, Any]] = []
    for idx, bd in enumerate(bds):
        if not isinstance(bd, dict):
            raise ValueError(f"bridge_domains[{idx}] must be an object.")
        bd_name = str(bd.get("name", "")).strip()
        bd_vrf = str(bd.get("vrf", "")).strip()
        assoc = [str(x).strip() for x in bd.get("associated_l3outs", []) if str(x).strip()]
        subnets = bd.get("subnets", [])
        if not bd_name or not bd_vrf:
            raise ValueError(f"bridge_domains[{idx}] requires 'name' and 'vrf'.")

        has_public_subnet = False
        for sub in subnets:
            _validate_if_ip(sub.get("cidr"), f"{bd_name}.subnet")
            scopes = {str(s).strip().lower() for s in sub.get("scope", [])}
            if "public" in scopes:
                has_public_subnet = True

        for target_l3 in assoc:
            if target_l3 not in l3out_by_name:
                _add_finding(
                    findings,
                    "CRITICAL",
                    "MISSING_TARGET_L3OUT",
                    bd_name,
                    f"BD {bd_name} associates with unknown L3Out '{target_l3}'.",
                )

        if assoc and not has_public_subnet:
            _add_finding(
                findings,
                "CRITICAL",
                "BD_SUBNET_NOT_PUBLIC",
                bd_name,
                f"BD {bd_name} is associated with {assoc}, but no BD subnet has 'public' (Advertised Externally) scope; prefixes will not advertise.",
            )
        elif has_public_subnet and not assoc:
            _add_finding(
                findings,
                "WARNING",
                "ORPHAN_PUBLIC_BD",
                bd_name,
                f"BD {bd_name} has a 'public' subnet without any fvRsBDToOut L3Out association.",
            )

        bd_checks.append(
            {
                "name": bd_name,
                "vrf": bd_vrf,
                "has_public_subnet": has_public_subnet,
                "associated_l3outs": assoc,
            }
        )

    # Return path symmetry checks
    for p_idx, probe in enumerate(probes):
        if not isinstance(probe, dict):
            raise ValueError(f"return_path_probes[{p_idx}] must be an object.")
        src_bd = str(probe.get("source_bd", "")).strip()
        dst_pfx = _validate_cidr(probe.get("destination_prefix"), f"return_path_probes[{p_idx}].destination_prefix")
        eg_l3 = str(probe.get("egress_l3out", "")).strip()
        in_l3 = str(probe.get("ingress_l3out", "")).strip()
        eg_nid = probe.get("egress_node_id")
        in_nid = probe.get("ingress_node_id")
        asym_flag = probe.get("asymmetric")

        is_asym = (eg_l3 != in_l3) or (asym_flag is True)
        if is_asym:
            _add_finding(
                findings,
                "HIGH",
                "ASYMMETRIC_RETURN_PATH",
                f"{src_bd}->{dst_pfx}",
                f"Return path asymmetry: egress via {eg_l3} (node {eg_nid}) returns via {in_l3} (node {in_nid}); risks stateful firewall RPF/session drops.",
            )

    severities = {f["severity"] for f in findings}
    if "CRITICAL" in severities or "HIGH" in severities:
        status = "FAIL"
    elif "WARNING" in severities:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-l3out-routing",
        "simulated_evidence": True,
        "device_tested": 0,
        "tenant": tenant,
        "vrf": vrf,
        "status": status,
        "summary": {
            "l3outs_audited": len(l3out_summaries),
            "bridge_domains_audited": len(bd_checks),
            "return_probes_audited": len(probes),
            "critical_findings": sum(1 for f in findings if f["severity"] == "CRITICAL"),
            "high_findings": sum(1 for f in findings if f["severity"] == "HIGH"),
            "warning_findings": sum(1 for f in findings if f["severity"] == "WARNING"),
        },
        "l3outs": l3out_summaries,
        "bridge_domains": bd_checks,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI L3Out Routing & Transit Auditor")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON L3Out routing fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_l3out_routing(data)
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
