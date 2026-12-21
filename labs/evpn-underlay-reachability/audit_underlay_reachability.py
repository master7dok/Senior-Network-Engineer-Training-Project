#!/usr/bin/env python3
"""Offline EVPN Underlay Reachability, MTU, ECMP & BFD Auditor.

Audits Clos EVPN underlay health across leaf and spine snapshots:
- VTEP /32 loopback presence and underlay routing advertisement
- /31 P2P link subnet pairing and duplicate IP checks
- Underlay IGP (OSPF/IS-IS) and eBGP adjacency states
- BFD session health
- End-to-end MTU >= required_mtu (default 9216) consistency
- VTEP /32 RIB next-hop reachability and ECMP path width
- Explicit separation of standard ICMP ping success from true ECMP/jumbo MTU health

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
VALID_ROLES = {"spine", "leaf"}
VALID_PROTOCOLS = {"ospf", "isis", "ebgp"}
HEALTHY_ADJ_STATES = {"FULL", "UP", "ESTABLISHED"}
VALID_BFD_STATES = {"UP", "DOWN", "ADMIN_DOWN", "MISSING"}


def _parse_ipv4_intf(raw: Any, context: str) -> ipaddress.IPv4Interface:
    if not isinstance(raw, str) or "/" not in raw.strip():
        raise ValueError(f"Invalid IPv4 CIDR '{raw}' in {context}; expected 'x.x.x.x/prefix'.")
    try:
        return ipaddress.IPv4Interface(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 CIDR '{raw}' in {context}: {exc}") from exc


def _parse_ipv4_addr(raw: Any, context: str) -> ipaddress.IPv4Address:
    if not isinstance(raw, str):
        raise ValueError(f"Invalid IPv4 address '{raw}' in {context}.")
    try:
        return ipaddress.IPv4Address(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 address '{raw}' in {context}: {exc}") from exc


def audit_underlay_reachability(data: dict[str, Any]) -> dict[str, Any]:
    """Audit EVPN underlay VTEP reachability, /31 links, adjacencies, BFD, MTU, and ECMP."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EVPN-UNDERLAY")).strip() or "EVPN-UNDERLAY"
    required_mtu = data.get("required_mtu", 9216)
    if isinstance(required_mtu, bool) or not isinstance(required_mtu, int) or not (1500 <= required_mtu <= 9216):
        raise ValueError("Field 'required_mtu' must be an integer 1500..9216.")

    bfd_required = data.get("bfd_required", True)
    if not isinstance(bfd_required, bool):
        raise ValueError("Field 'bfd_required' must be a JSON boolean.")

    raw_nodes = data.get("nodes")
    raw_links = data.get("p2p_links")
    if not isinstance(raw_nodes, list) or not raw_nodes:
        raise ValueError("Field 'nodes' must be a non-empty list.")
    if not isinstance(raw_links, list):
        raise ValueError("Field 'p2p_links' must be a list.")

    findings: list[dict[str, Any]] = []

    def add_finding(severity: str, category: str, scope: str, detail: str) -> None:
        findings.append({
            "severity": severity,
            "category": category,
            "scope": scope,
            "detail": detail,
        })

    nodes_by_name: dict[str, dict[str, Any]] = {}
    leaf_vteps: dict[str, str] = {}
    link_counts_by_node: dict[str, int] = {}

    for idx, node in enumerate(raw_nodes):
        if not isinstance(node, dict):
            raise ValueError(f"nodes[{idx}] must be a JSON object.")
        hostname = str(node.get("hostname", "")).strip()
        if not hostname:
            raise ValueError(f"nodes[{idx}] is missing 'hostname'.")
        if hostname in nodes_by_name:
            raise ValueError(f"Duplicate hostname '{hostname}' in 'nodes'.")
        role = str(node.get("role", "")).strip().lower()
        if role not in VALID_ROLES:
            raise ValueError(f"nodes[{idx}].role invalid '{role}'; expected one of {sorted(VALID_ROLES)}.")
        proto = str(node.get("routing_protocol", "")).strip().lower()
        if proto not in VALID_PROTOCOLS:
            raise ValueError(f"nodes[{idx}].routing_protocol invalid '{proto}'; expected one of {sorted(VALID_PROTOCOLS)}.")

        nodes_by_name[hostname] = node
        link_counts_by_node[hostname] = 0

        adv_raw = node.get("advertised_loopbacks", [])
        if not isinstance(adv_raw, list):
            raise ValueError(f"{hostname}.advertised_loopbacks must be a list.")
        adv_set = {str(_parse_ipv4_intf(item, f"{hostname}.advertised_loopbacks")) for item in adv_raw}

        vtep_raw = node.get("vtep_loopback")
        if role == "leaf":
            if not vtep_raw:
                add_finding("FAIL", "VTEP_LOOPBACK_ADVERTISEMENT", hostname, f"Leaf '{hostname}' is missing vtep_loopback.")
            else:
                vtep_intf = _parse_ipv4_intf(vtep_raw, f"{hostname}.vtep_loopback")
                if vtep_intf.network.prefixlen != 32:
                    add_finding(
                        "FAIL",
                        "VTEP_LOOPBACK_ADVERTISEMENT",
                        hostname,
                        f"Leaf '{hostname}' vtep_loopback '{vtep_intf}' must use /32 mask.",
                    )
                else:
                    vtep_cidr = str(vtep_intf)
                    leaf_vteps[hostname] = vtep_cidr
                    if vtep_cidr not in adv_set:
                        add_finding(
                            "FAIL",
                            "VTEP_LOOPBACK_ADVERTISEMENT",
                            hostname,
                            f"Leaf '{hostname}' VTEP loopback {vtep_cidr} is not advertised into underlay {proto.upper()}.",
                        )

    # 1. Audit /31 P2P links, adjacency, BFD, and MTU
    seen_p2p_ips: dict[str, str] = {}
    for idx, link in enumerate(raw_links):
        if not isinstance(link, dict):
            raise ValueError(f"p2p_links[{idx}] must be a JSON object.")
        link_id = str(link.get("link_id") or f"link-{idx}").strip()
        a_node = str(link.get("a_node", "")).strip()
        b_node = str(link.get("b_node", "")).strip()
        if a_node not in nodes_by_name or b_node not in nodes_by_name:
            raise ValueError(f"p2p_links[{idx}] references unknown node '{a_node}' or '{b_node}'.")
        if a_node == b_node:
            raise ValueError(f"p2p_links[{idx}] '{link_id}' cannot connect '{a_node}' to itself.")

        link_counts_by_node[a_node] += 1
        link_counts_by_node[b_node] += 1

        intf_a = _parse_ipv4_intf(link.get("a_ip"), f"{link_id}.a_ip")
        intf_b = _parse_ipv4_intf(link.get("b_ip"), f"{link_id}.b_ip")

        for end_label, end_intf in ((f"{a_node}:{link.get('a_intf', 'eth')}", intf_a), (f"{b_node}:{link.get('b_intf', 'eth')}", intf_b)):
            ip_str = str(end_intf.ip)
            if ip_str in seen_p2p_ips:
                add_finding(
                    "FAIL",
                    "P2P_SUBNET_MISMATCH",
                    link_id,
                    f"Duplicate P2P IP {ip_str} on {end_label} (already used on {seen_p2p_ips[ip_str]}).",
                )
            else:
                seen_p2p_ips[ip_str] = f"{link_id} ({end_label})"

        if intf_a.network.prefixlen != 31 or intf_b.network.prefixlen != 31:
            add_finding(
                "FAIL",
                "P2P_SUBNET_MISMATCH",
                link_id,
                f"P2P link '{link_id}' must use /31 addressing (got {intf_a} and {intf_b}).",
            )
        elif intf_a.network != intf_b.network or intf_a.ip == intf_b.ip:
            add_finding(
                "FAIL",
                "P2P_SUBNET_MISMATCH",
                link_id,
                f"P2P /31 mismatch on '{link_id}': {intf_a} ({a_node}) vs {intf_b} ({b_node}).",
            )

        a_mtu = link.get("a_mtu")
        b_mtu = link.get("b_mtu")
        for end_name, mtu_val in (("a_mtu", a_mtu), ("b_mtu", b_mtu)):
            if isinstance(mtu_val, bool) or not isinstance(mtu_val, int) or not (576 <= mtu_val <= 9216):
                raise ValueError(f"{link_id}.{end_name} must be an integer 576..9216.")

        if a_mtu != b_mtu:
            add_finding(
                "FAIL",
                "MTU_CONSISTENCY",
                link_id,
                f"MTU mismatch across '{link_id}': {a_node}={a_mtu} vs {b_node}={b_mtu}.",
            )
        elif min(a_mtu, b_mtu) < required_mtu:
            add_finding(
                "FAIL",
                "MTU_CONSISTENCY",
                link_id,
                f"Underlay MTU {min(a_mtu, b_mtu)} on '{link_id}' is below required VXLAN MTU {required_mtu}.",
            )

        adj_state = str(link.get("underlay_adj_state", "DOWN")).strip().upper()
        if adj_state not in HEALTHY_ADJ_STATES:
            add_finding(
                "FAIL",
                "ADJACENCY_STATE",
                link_id,
                f"Underlay adjacency on '{link_id}' is '{adj_state}' (expected FULL/UP/ESTABLISHED).",
            )

        bfd_state = str(link.get("bfd_state", "MISSING")).strip().upper()
        if bfd_state not in VALID_BFD_STATES:
            raise ValueError(f"{link_id}.bfd_state invalid '{bfd_state}'; expected one of {sorted(VALID_BFD_STATES)}.")
        if bfd_state in ("DOWN", "ADMIN_DOWN"):
            add_finding(
                "FAIL",
                "BFD_STATE",
                link_id,
                f"BFD session on '{link_id}' is {bfd_state}, indicating underlay forwarding or peer-link fault.",
            )
        elif bfd_state == "MISSING":
            sev = "FAIL" if bfd_required else "WARN"
            add_finding(
                sev,
                "BFD_STATE",
                link_id,
                f"BFD is MISSING on '{link_id}'; sub-second underlay failure detection is inactive.",
            )

    # 2. Audit VTEP RIB reachability, ECMP width, and ICMP vs Jumbo/ECMP separation
    icmp_standard_pass_pairs: list[str] = []
    full_healthy_pairs: list[str] = []
    false_green_ping_pairs: list[dict[str, Any]] = []

    for leaf_name, local_vtep_cidr in sorted(leaf_vteps.items()):
        node = nodes_by_name[leaf_name]
        expected_ecmp = node.get("expected_ecmp_paths", link_counts_by_node[leaf_name])
        if isinstance(expected_ecmp, bool) or not isinstance(expected_ecmp, int) or expected_ecmp < 1:
            raise ValueError(f"{leaf_name}.expected_ecmp_paths must be an integer >= 1.")

        raw_rib = node.get("rib_vtep_routes", [])
        if not isinstance(raw_rib, list):
            raise ValueError(f"{leaf_name}.rib_vtep_routes must be a list.")
        rib_by_prefix: dict[str, dict[str, Any]] = {}
        for r_idx, entry in enumerate(raw_rib):
            if not isinstance(entry, dict):
                raise ValueError(f"{leaf_name}.rib_vtep_routes[{r_idx}] must be an object.")
            pfx = str(_parse_ipv4_intf(entry.get("prefix"), f"{leaf_name}.rib_vtep_routes[{r_idx}].prefix"))
            rib_by_prefix[pfx] = entry

        probes_by_target: dict[str, dict[str, Any]] = {}
        raw_probes = node.get("ping_probes", [])
        if not isinstance(raw_probes, list):
            raise ValueError(f"{leaf_name}.ping_probes must be a list.")
        for p_idx, probe in enumerate(raw_probes):
            if not isinstance(probe, dict):
                raise ValueError(f"{leaf_name}.ping_probes[{p_idx}] must be an object.")
            target_ip = str(_parse_ipv4_addr(probe.get("target_vtep"), f"{leaf_name}.ping_probes[{p_idx}].target_vtep"))
            probes_by_target[target_ip] = probe

        for peer_leaf, peer_vtep_cidr in sorted(leaf_vteps.items()):
            if peer_leaf == leaf_name:
                continue
            pair_label = f"{leaf_name}->{peer_leaf} ({peer_vtep_cidr})"
            peer_ip = str(ipaddress.IPv4Interface(peer_vtep_cidr).ip)
            rib_entry = rib_by_prefix.get(peer_vtep_cidr)
            probe = probes_by_target.get(peer_ip)

            ecmp_degraded = False
            reachable = False
            if rib_entry is None:
                add_finding(
                    "FAIL",
                    "VTEP_NEXTHOP_UNREACHABLE",
                    leaf_name,
                    f"Leaf '{leaf_name}' is missing RIB route for remote VTEP {peer_vtep_cidr} ({peer_leaf}).",
                )
            else:
                next_hops = rib_entry.get("next_hops", [])
                if not isinstance(next_hops, list):
                    raise ValueError(f"{leaf_name}.rib_vtep_routes[{peer_vtep_cidr}].next_hops must be a list.")
                reachable = bool(rib_entry.get("reachable", False)) and len(next_hops) > 0
                if not reachable:
                    add_finding(
                        "FAIL",
                        "VTEP_NEXTHOP_UNREACHABLE",
                        leaf_name,
                        f"Remote VTEP {peer_vtep_cidr} ({peer_leaf}) is unreachable or has zero next-hops on '{leaf_name}'.",
                    )
                elif len(next_hops) < expected_ecmp:
                    ecmp_degraded = True
                    add_finding(
                        "WARN",
                        "ECMP_DEGRADED",
                        leaf_name,
                        f"VTEP {peer_vtep_cidr} on '{leaf_name}' has {len(next_hops)}/{expected_ecmp} ECMP next-hops.",
                    )

            icmp_ok = bool(probe.get("icmp_standard_ok", False)) if probe else False
            df_jumbo_ok = bool(probe.get("df_jumbo_ok", False)) if probe else False
            if probe and icmp_ok:
                icmp_standard_pass_pairs.append(pair_label)
                if not df_jumbo_ok:
                    add_finding(
                        "FAIL",
                        "MTU_CONSISTENCY",
                        pair_label,
                        f"Standard ICMP ping passes to {peer_ip}, but DF-bit jumbo ping failed (VXLAN payload blackhole risk).",
                    )

            if icmp_ok and reachable and df_jumbo_ok and not ecmp_degraded:
                full_healthy_pairs.append(pair_label)
            elif icmp_ok:
                false_green_ping_pairs.append({
                    "pair": pair_label,
                    "icmp_standard_ok": True,
                    "df_jumbo_ok": df_jumbo_ok,
                    "ecmp_degraded": ecmp_degraded,
                    "rib_reachable": reachable,
                })

    has_fail = any(f["severity"] == "FAIL" for f in findings)
    has_warn = any(f["severity"] == "WARN" for f in findings)
    status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    return {
        "tool": "evpn-underlay-reachability",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "required_mtu": required_mtu,
        "status": status,
        "summary": {
            "nodes_evaluated": len(nodes_by_name),
            "leaf_vteps": len(leaf_vteps),
            "p2p_links_evaluated": len(raw_links),
            "total_findings": len(findings),
            "fail_count": sum(1 for f in findings if f["severity"] == "FAIL"),
            "warn_count": sum(1 for f in findings if f["severity"] == "WARN"),
        },
        "icmp_vs_fabric_health": {
            "icmp_standard_pass_count": len(icmp_standard_pass_pairs),
            "full_ecmp_and_jumbo_healthy_count": len(full_healthy_pairs),
            "false_green_ping_count": len(false_green_ping_pairs),
            "false_green_ping_pairs": false_green_ping_pairs,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN Underlay Reachability, MTU & ECMP Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON underlay snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_underlay_reachability(data)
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
