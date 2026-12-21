#!/usr/bin/env python3
"""Offline EVPN NVE / VTEP Inventory & Anycast VIP Auditor.

Audits leaf NVE configuration and runtime state snapshots:
- NVE interface presence (nve1) and admin/oper state
- source-interface loopback0 consistency
- host-reachability protocol bgp enforcement
- PIP uniqueness across all leaves vs Anycast VIP pairing across vPC peers
- Duplicate VTEP IP conflicts (PIP-PIP, VIP-VIP, VIP-PIP)
- NVE peer UP/DOWN states and self-peering checks
- Missing or unexpected VNI bindings under NVE

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_ROLES = {"standalone", "vpc-peer", "esi-leaf"}
VALID_ADMIN_STATES = {"up", "down"}
VALID_PEER_STATES = {"UP", "DOWN"}


def _parse_ipv4(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Missing or invalid IPv4 address '{raw}' in {context}.")
    try:
        addr = ipaddress.IPv4Address(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 address '{raw}' in {context}: {exc}") from exc
    if addr.is_multicast or addr.is_unspecified:
        raise ValueError(f"Non-unicast IPv4 address '{addr}' in {context}.")
    return str(addr)


def _parse_vni_list(raw: Any, context: str) -> list[int]:
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a list of VNI integers.")
    vnis: set[int] = set()
    for item in raw:
        if isinstance(item, bool) or not isinstance(item, int) or not (1 <= item <= 16777215):
            raise ValueError(f"Invalid VNI '{item}' in {context}; must be integer 1..16777215.")
        vnis.add(item)
    return sorted(vnis)


def audit_vtep_inventory(data: dict[str, Any]) -> dict[str, Any]:
    """Audit NVE interface, PIP/VIP uniqueness, BGP host-reachability, peers, and VNIs."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EVPN-VTEP-INVENTORY")).strip() or "EVPN-VTEP-INVENTORY"
    global_expected_vnis = set(_parse_vni_list(data.get("expected_vnis", []), "expected_vnis"))

    raw_vteps = data.get("vteps")
    if not isinstance(raw_vteps, list) or not raw_vteps:
        raise ValueError("Field 'vteps' must be a non-empty list.")

    findings: list[dict[str, Any]] = []

    def add_finding(severity: str, category: str, scope: str, detail: str) -> None:
        findings.append({
            "severity": severity,
            "category": category,
            "scope": scope,
            "detail": detail,
        })

    seen_hosts: set[str] = set()
    pip_owners: dict[str, list[str]] = defaultdict(list)
    vip_pairs: dict[str, list[tuple[str, str | None]]] = defaultdict(list)
    vip_to_pairs: dict[str, set[str]] = defaultdict(set)
    node_ips: dict[str, tuple[str, str | None]] = {}

    for idx, vtep in enumerate(raw_vteps):
        if not isinstance(vtep, dict):
            raise ValueError(f"vteps[{idx}] must be a JSON object.")
        host = str(vtep.get("hostname", "")).strip()
        if not host:
            raise ValueError(f"vteps[{idx}] is missing 'hostname'.")
        if host in seen_hosts:
            raise ValueError(f"Duplicate hostname '{host}' in 'vteps'.")
        seen_hosts.add(host)

        role = str(vtep.get("role", "standalone")).strip().lower()
        if role not in VALID_ROLES:
            raise ValueError(f"{host}.role invalid '{role}'; expected one of {sorted(VALID_ROLES)}.")

        # 1. NVE interface & admin state
        nve_intf = str(vtep.get("nve_interface", "")).strip().lower()
        admin_state = str(vtep.get("nve_admin_state", "")).strip().lower()
        if admin_state not in VALID_ADMIN_STATES:
            raise ValueError(f"{host}.nve_admin_state invalid '{admin_state}'; expected 'up' or 'down'.")
        if not nve_intf:
            add_finding("FAIL", "NVE_INTERFACE_STATE", host, f"{host} has no NVE interface defined.")
        else:
            if nve_intf != "nve1":
                add_finding("WARN", "NVE_INTERFACE_STATE", host, f"{host} uses '{nve_intf}' instead of standard 'nve1'.")
            if admin_state != "up":
                add_finding("FAIL", "NVE_INTERFACE_STATE", host, f"{host} interface '{nve_intf}' is admin/oper '{admin_state}'.")

        # 2. source-interface loopback0
        src_intf = str(vtep.get("source_interface", "")).strip().lower()
        if src_intf != "loopback0":
            add_finding(
                "FAIL",
                "SOURCE_INTERFACE_MISMATCH",
                host,
                f"{host} NVE source-interface is '{src_intf or 'unset'}' (expected 'loopback0').",
            )

        # 3. host-reachability protocol bgp
        hr_proto = str(vtep.get("host_reachability_protocol") or "").strip().lower()
        if hr_proto != "bgp":
            add_finding(
                "FAIL",
                "HOST_REACHABILITY_PROTOCOL",
                host,
                f"{host} host-reachability protocol is '{hr_proto or 'unset'}' (EVPN requires 'bgp').",
            )

        # 4. PIP & Anycast VIP parsing
        pip_ip = _parse_ipv4(vtep.get("pip_ip"), f"{host}.pip_ip")
        pip_owners[pip_ip].append(host)

        raw_vip = vtep.get("anycast_vip")
        anycast_vip = _parse_ipv4(raw_vip, f"{host}.anycast_vip") if raw_vip else None
        node_ips[host] = (pip_ip, anycast_vip)

        if role == "vpc-peer":
            pair_id = str(vtep.get("vpc_pair_id") or "").strip()
            if not pair_id:
                add_finding("FAIL", "VPC_ANYCAST_PAIRING", host, f"vPC leaf {host} is missing 'vpc_pair_id'.")
            else:
                vip_pairs[pair_id].append((host, anycast_vip))
                if anycast_vip:
                    vip_to_pairs[anycast_vip].add(pair_id)
        elif anycast_vip is not None:
            add_finding(
                "FAIL",
                "VPC_ANYCAST_PAIRING",
                host,
                f"Non-vPC leaf {host} (role='{role}') should not carry an anycast_vip ({anycast_vip}).",
            )

        # 5. VNI bindings
        configured_vnis = set(_parse_vni_list(vtep.get("configured_vnis", []), f"{host}.configured_vnis"))
        node_expected = set(_parse_vni_list(vtep.get("expected_vnis", []), f"{host}.expected_vnis"))
        expected_vnis = global_expected_vnis | node_expected
        missing_vnis = sorted(expected_vnis - configured_vnis)
        extra_vnis = sorted(configured_vnis - expected_vnis) if expected_vnis else []
        if missing_vnis:
            add_finding(
                "FAIL",
                "VNI_BINDING",
                host,
                f"{host} NVE is missing expected VNI bindings: {missing_vnis}.",
            )
        if extra_vnis:
            add_finding(
                "WARN",
                "VNI_BINDING",
                host,
                f"{host} NVE has unexpected VNI bindings not in fabric baseline: {extra_vnis}.",
            )

        # 6. NVE peers
        raw_peers = vtep.get("nve_peers", [])
        if not isinstance(raw_peers, list):
            raise ValueError(f"{host}.nve_peers must be a list.")
        seen_peers: set[str] = set()
        for p_idx, peer in enumerate(raw_peers):
            if not isinstance(peer, dict):
                raise ValueError(f"{host}.nve_peers[{p_idx}] must be an object.")
            peer_ip = _parse_ipv4(peer.get("peer_ip"), f"{host}.nve_peers[{p_idx}].peer_ip")
            state = str(peer.get("state", "")).strip().upper()
            if state not in VALID_PEER_STATES:
                raise ValueError(f"{host}.nve_peers[{p_idx}].state invalid '{state}'; expected UP or DOWN.")
            if peer_ip in seen_peers:
                add_finding("FAIL", "NVE_PEER_DOWN", host, f"{host} lists duplicate NVE peer {peer_ip}.")
            seen_peers.add(peer_ip)
            if peer_ip == pip_ip or (anycast_vip and peer_ip == anycast_vip):
                add_finding(
                    "FAIL",
                    "VTEP_IP_CONFLICT",
                    host,
                    f"{host} has an NVE peer entry pointing to its own VTEP IP {peer_ip}.",
                )
            if state != "UP":
                add_finding("FAIL", "NVE_PEER_DOWN", host, f"{host} NVE peer {peer_ip} is {state}.")

    # 7. Fabric-wide PIP uniqueness & Anycast VIP pairing checks
    for pip_ip, owners in sorted(pip_owners.items()):
        if len(owners) > 1:
            add_finding(
                "FAIL",
                "VTEP_IP_CONFLICT",
                "fabric",
                f"Duplicate Primary VTEP IP (PIP) {pip_ip} configured on multiple leaves: {owners}.",
            )

    for vip_ip, pairs in sorted(vip_to_pairs.items()):
        if vip_ip in pip_owners:
            add_finding(
                "FAIL",
                "VTEP_IP_CONFLICT",
                "fabric",
                f"Anycast VIP {vip_ip} (pairs {sorted(pairs)}) collides with PIP on {pip_owners[vip_ip]}.",
            )
        if len(pairs) > 1:
            add_finding(
                "FAIL",
                "VTEP_IP_CONFLICT",
                "fabric",
                f"Anycast VIP {vip_ip} is reused across multiple vPC pairs: {sorted(pairs)}.",
            )

    for pair_id, members in sorted(vip_pairs.items()):
        if len(members) != 2:
            add_finding(
                "FAIL",
                "VPC_ANYCAST_PAIRING",
                pair_id,
                f"vPC pair '{pair_id}' has {len(members)} member(s) {[m[0] for m in members]} (expected 2).",
            )
            continue
        (h1, vip1), (h2, vip2) = members
        if not vip1 or not vip2:
            add_finding(
                "FAIL",
                "VPC_ANYCAST_PAIRING",
                pair_id,
                f"vPC pair '{pair_id}' ({h1}, {h2}) is missing Anycast VIP on one or both peers ({vip1} vs {vip2}).",
            )
        elif vip1 != vip2:
            add_finding(
                "FAIL",
                "VPC_ANYCAST_PAIRING",
                pair_id,
                f"vPC pair '{pair_id}' Anycast VIP mismatch: {h1}={vip1} vs {h2}={vip2}.",
            )

    has_fail = any(f["severity"] == "FAIL" for f in findings)
    has_warn = any(f["severity"] == "WARN" for f in findings)
    status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    return {
        "tool": "evpn-vtep-inventory",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "vteps_evaluated": len(raw_vteps),
            "vpc_pairs_evaluated": len(vip_pairs),
            "total_findings": len(findings),
            "fail_count": sum(1 for f in findings if f["severity"] == "FAIL"),
            "warn_count": sum(1 for f in findings if f["severity"] == "WARN"),
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN NVE / VTEP Inventory & Anycast VIP Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VTEP inventory snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_vtep_inventory(data)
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
