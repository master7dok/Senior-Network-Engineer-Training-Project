#!/usr/bin/env python3
"""Offline Cisco ACI Fabric Inventory, TEP, Infra VLAN & Quorum Validator.

Audits synthetic EuroForge ACI fabric inventory for:
- Pod ID uniqueness and Pod TEP pool CIDR validity / non-overlap
- Switch Node ID & APIC ID collision detection and valid ID ranges
- Leaf / Spine TEP IP membership inside assigned Pod TEP pool and uniqueness
- Infra VLAN validity (1..4094), cross-pod consistency, and workload VLAN collision
- APIC cluster quorum vs data-plane headless forwarding distinction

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
STANDARD_ACI_INFRA_VLAN = 3967
VALID_SWITCH_ROLES = {"leaf", "border-leaf", "spine"}
HEALTHY_APIC_STATES = {"in-service", "available", "fully-fit"}
ACTIVE_FABRIC_STATES = {"active", "in-service"}


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    if val.strip().lower() == "unknown":
        raise ValueError(f"Field '{key}' cannot be 'unknown' (insufficient evidence).")
    return val.strip()


def _require_int(data: dict[str, Any], key: str, minimum: int, maximum: int | None = None) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int):
        raise ValueError(f"Field '{key}' must be an integer (got {type(val).__name__}).")
    if val < minimum:
        raise ValueError(f"Field '{key}' must be >= {minimum}.")
    if maximum is not None and val > maximum:
        raise ValueError(f"Field '{key}' must be <= {maximum}.")
    return val


def _parse_ipv4_network(cidr: str, field_name: str) -> ipaddress.IPv4Network:
    try:
        return ipaddress.IPv4Network(cidr, strict=True)
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 CIDR in '{field_name}': {cidr!r} ({exc}).") from exc


def _parse_ipv4_addr(addr: str, field_name: str) -> ipaddress.IPv4Address:
    try:
        return ipaddress.IPv4Address(addr)
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 address in '{field_name}': {addr!r} ({exc}).") from exc


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    detail: str,
    object_id: str | None = None,
) -> None:
    entry: dict[str, Any] = {"severity": severity, "code": code, "detail": detail}
    if object_id:
        entry["object_id"] = object_id
    findings.append(entry)


def _validate_pods(
    raw_pods: Any,
    findings: list[dict[str, Any]],
) -> tuple[dict[int, dict[str, Any]], set[int]]:
    if not isinstance(raw_pods, list) or not raw_pods:
        raise ValueError("Field 'pods' must be a non-empty list.")

    pods_by_id: dict[int, dict[str, Any]] = {}
    parsed_networks: list[tuple[int, ipaddress.IPv4Network]] = []
    infra_vlans: set[int] = set()

    for idx, entry in enumerate(raw_pods):
        if not isinstance(entry, dict):
            raise ValueError(f"pods[{idx}] must be an object.")
        pod_id = _require_int(entry, "pod_id", 1, 255)
        pod_name = _require_nonempty_str(entry, "pod_name")
        tep_cidr = _require_nonempty_str(entry, "tep_pool")
        tep_net = _parse_ipv4_network(tep_cidr, f"pods[{idx}].tep_pool")
        infra_vlan = _require_int(entry, "infra_vlan", 1, 4094)

        if pod_id in pods_by_id:
            _add_finding(
                findings,
                "FAIL",
                "POD_ID_COLLISION",
                f"Duplicate pod_id {pod_id} detected ({pods_by_id[pod_id]['pod_name']} vs {pod_name}).",
                f"pod-{pod_id}",
            )
            continue

        if tep_net.prefixlen > 24:
            _add_finding(
                findings,
                "WARN",
                "TEP_POOL_TOO_SMALL",
                f"Pod {pod_id} TEP pool {tep_net} (/{tep_net.prefixlen}) is smaller than recommended /16 or /24.",
                f"pod-{pod_id}",
            )

        for other_id, other_net in parsed_networks:
            if tep_net.overlaps(other_net):
                _add_finding(
                    findings,
                    "FAIL",
                    "TEP_POOL_OVERLAP",
                    f"Pod {pod_id} TEP pool {tep_net} overlaps with Pod {other_id} TEP pool {other_net}.",
                    f"pod-{pod_id}",
                )

        if infra_vlan != STANDARD_ACI_INFRA_VLAN:
            _add_finding(
                findings,
                "WARN",
                "NON_STANDARD_INFRA_VLAN",
                f"Pod {pod_id} uses Infra VLAN {infra_vlan} instead of ACI standard {STANDARD_ACI_INFRA_VLAN}.",
                f"pod-{pod_id}",
            )

        parsed_networks.append((pod_id, tep_net))
        infra_vlans.add(infra_vlan)
        pods_by_id[pod_id] = {
            "pod_id": pod_id,
            "pod_name": pod_name,
            "tep_pool": str(tep_net),
            "tep_network": tep_net,
            "infra_vlan": infra_vlan,
        }

    if len(infra_vlans) > 1:
        _add_finding(
            findings,
            "FAIL",
            "INFRA_VLAN_MISMATCH_ACROSS_PODS",
            f"Pods declare inconsistent Infra VLANs ({sorted(infra_vlans)}); Multi-Pod fabric requires uniform Infra VLAN.",
        )

    return pods_by_id, infra_vlans


def _check_workload_vlan_collisions(
    raw_ranges: Any,
    infra_vlans: set[int],
    findings: list[dict[str, Any]],
) -> None:
    if raw_ranges is None:
        return
    if not isinstance(raw_ranges, list):
        raise ValueError("Field 'workload_vlan_ranges' must be a list when provided.")
    for idx, item in enumerate(raw_ranges):
        if not isinstance(item, dict):
            raise ValueError(f"workload_vlan_ranges[{idx}] must be an object.")
        pool_name = _require_nonempty_str(item, "pool_name")
        start_v = _require_int(item, "from_vlan", 1, 4094)
        end_v = _require_int(item, "to_vlan", 1, 4094)
        if start_v > end_v:
            raise ValueError(f"workload_vlan_ranges[{idx}] has from_vlan ({start_v}) > to_vlan ({end_v}).")
        for iv in sorted(infra_vlans):
            if start_v <= iv <= end_v:
                _add_finding(
                    findings,
                    "FAIL",
                    "INFRA_VLAN_WORKLOAD_COLLISION",
                    f"Workload VLAN pool '{pool_name}' ({start_v}-{end_v}) overlaps fabric Infra VLAN {iv}.",
                    pool_name,
                )


def _validate_apics(
    raw_apics: Any,
    pods_by_id: dict[int, dict[str, Any]],
    seen_teps: dict[str, str],
    findings: list[dict[str, Any]],
) -> tuple[dict[int, dict[str, Any]], int, int]:
    if not isinstance(raw_apics, list) or not raw_apics:
        raise ValueError("Field 'apics' must be a non-empty list.")

    apics_by_id: dict[int, dict[str, Any]] = {}
    healthy_apics = 0

    for idx, entry in enumerate(raw_apics):
        if not isinstance(entry, dict):
            raise ValueError(f"apics[{idx}] must be an object.")
        apic_id = _require_int(entry, "apic_id", 1, 4000)
        name = _require_nonempty_str(entry, "node_name")
        pod_id = _require_int(entry, "pod_id", 1, 255)
        tep_str = _require_nonempty_str(entry, "tep_ip")
        tep_ip = _parse_ipv4_addr(tep_str, f"apics[{idx}].tep_ip")
        state = _require_nonempty_str(entry, "cluster_state").lower()

        if apic_id in apics_by_id:
            _add_finding(
                findings,
                "FAIL",
                "APIC_ID_COLLISION",
                f"Duplicate APIC ID {apic_id} ({apics_by_id[apic_id]['node_name']} vs {name}).",
                name,
            )
        else:
            apics_by_id[apic_id] = {"apic_id": apic_id, "node_name": name, "pod_id": pod_id, "state": state}

        if pod_id not in pods_by_id:
            _add_finding(findings, "FAIL", "APIC_UNKNOWN_POD", f"APIC {name} references unknown pod_id {pod_id}.", name)
        else:
            net = pods_by_id[pod_id]["tep_network"]
            if tep_ip not in net or tep_ip == net.network_address or tep_ip == net.broadcast_address:
                _add_finding(
                    findings,
                    "FAIL",
                    "APIC_TEP_OUTSIDE_POD_POOL",
                    f"APIC {name} TEP {tep_ip} is not a usable host IP in Pod {pod_id} TEP pool {net}.",
                    name,
                )

        if str(tep_ip) in seen_teps:
            _add_finding(
                findings,
                "FAIL",
                "TEP_IP_COLLISION",
                f"TEP IP {tep_ip} on APIC {name} collides with {seen_teps[str(tep_ip)]}.",
                name,
            )
        else:
            seen_teps[str(tep_ip)] = name

        if state in HEALTHY_APIC_STATES:
            healthy_apics += 1
        else:
            _add_finding(
                findings,
                "WARN",
                "APIC_DEGRADED_MEMBER",
                f"APIC {name} (id={apic_id}) is in cluster_state '{state}'.",
                name,
            )

    return apics_by_id, len(raw_apics), healthy_apics


def _validate_switches(
    raw_switches: Any,
    pods_by_id: dict[int, dict[str, Any]],
    apic_ids: set[int],
    seen_teps: dict[str, str],
    findings: list[dict[str, Any]],
) -> dict[str, Any]:
    if not isinstance(raw_switches, list) or not raw_switches:
        raise ValueError("Field 'switches' must be a non-empty list.")

    seen_node_ids: dict[int, str] = {}
    pod_role_counts: dict[int, dict[str, int]] = {pid: {"leaf": 0, "spine": 0} for pid in pods_by_id}
    active_switches = 0
    forwarding_verified_count = 0
    forwarding_missing_count = 0
    forwarding_down_count = 0

    for idx, entry in enumerate(raw_switches):
        if not isinstance(entry, dict):
            raise ValueError(f"switches[{idx}] must be an object.")
        node_id = _require_int(entry, "node_id", 1, 4000)
        name = _require_nonempty_str(entry, "node_name")
        role = _require_nonempty_str(entry, "role").lower()
        if role not in VALID_SWITCH_ROLES:
            raise ValueError(f"switches[{idx}].role must be one of {sorted(VALID_SWITCH_ROLES)}.")
        pod_id = _require_int(entry, "pod_id", 1, 255)
        model = _require_nonempty_str(entry, "model")
        tep_ip = _parse_ipv4_addr(_require_nonempty_str(entry, "tep_ip"), f"switches[{idx}].tep_ip")
        fabric_state = _require_nonempty_str(entry, "fabric_state").lower()

        if node_id < 101:
            _add_finding(
                findings,
                "WARN",
                "RESERVED_NODE_ID_RANGE",
                f"Switch {name} uses node_id {node_id} (<101); ACI best practice reserves 1-100 for controllers/system.",
                name,
            )
        if node_id in apic_ids:
            _add_finding(
                findings,
                "FAIL",
                "NODE_APIC_ID_COLLISION",
                f"Switch {name} node_id {node_id} collides with an APIC controller ID.",
                name,
            )
        if node_id in seen_node_ids:
            _add_finding(
                findings,
                "FAIL",
                "NODE_ID_COLLISION",
                f"Duplicate switch node_id {node_id} ({seen_node_ids[node_id]} vs {name}).",
                name,
            )
        else:
            seen_node_ids[node_id] = name

        if pod_id not in pods_by_id:
            _add_finding(
                findings,
                "FAIL",
                "SWITCH_UNKNOWN_POD",
                f"Switch {name} (node_id {node_id}, {model}) references unknown pod_id {pod_id}.",
                name,
            )
        else:
            net = pods_by_id[pod_id]["tep_network"]
            if tep_ip not in net or tep_ip == net.network_address or tep_ip == net.broadcast_address:
                _add_finding(
                    findings,
                    "FAIL",
                    "SWITCH_TEP_OUTSIDE_POD_POOL",
                    f"Switch {name} TEP {tep_ip} is outside Pod {pod_id} TEP pool {net}.",
                    name,
                )
            bucket = "spine" if role == "spine" else "leaf"
            pod_role_counts[pod_id][bucket] += 1

        if str(tep_ip) in seen_teps:
            _add_finding(
                findings,
                "FAIL",
                "TEP_IP_COLLISION",
                f"TEP IP {tep_ip} on switch {name} collides with {seen_teps[str(tep_ip)]}.",
                name,
            )
        else:
            seen_teps[str(tep_ip)] = name

        if fabric_state in ACTIVE_FABRIC_STATES:
            active_switches += 1
        else:
            _add_finding(
                findings,
                "FAIL",
                "SWITCH_NOT_ACTIVE",
                f"Switch {name} (node_id {node_id}) fabric_state is '{fabric_state}' (expected active/in-service).",
                name,
            )

        fwd = entry.get("forwarding_operational")
        if fwd is None:
            forwarding_missing_count += 1
        elif not isinstance(fwd, bool):
            raise ValueError(f"switches[{idx}].forwarding_operational must be boolean when provided.")
        elif fwd:
            forwarding_verified_count += 1
        else:
            forwarding_down_count += 1
            _add_finding(
                findings,
                "FAIL",
                "SWITCH_FORWARDING_DOWN",
                f"Switch {name} (node_id {node_id}) reports forwarding_operational=false.",
                name,
            )

    for pid, counts in sorted(pod_role_counts.items()):
        if counts["spine"] == 0 or counts["leaf"] == 0:
            _add_finding(
                findings,
                "FAIL",
                "POD_MISSING_SPINE_OR_LEAF",
                f"Pod {pid} lacks complete fabric tier (spines={counts['spine']}, leaves={counts['leaf']}).",
                f"pod-{pid}",
            )
        elif counts["spine"] < 2 or counts["leaf"] < 2:
            _add_finding(
                findings,
                "WARN",
                "POD_NO_TIER_REDUNDANCY",
                f"Pod {pid} has single-node tier (spines={counts['spine']}, leaves={counts['leaf']}); lacks N+1 redundancy.",
                f"pod-{pid}",
            )

    return {
        "total_switches": len(raw_switches),
        "active_switches": active_switches,
        "forwarding_verified_up": forwarding_verified_count,
        "forwarding_down": forwarding_down_count,
        "forwarding_missing_evidence": forwarding_missing_count,
        "pod_role_counts": {str(k): v for k, v in sorted(pod_role_counts.items())},
    }


def audit_fabric_inventory(data: dict[str, Any]) -> dict[str, Any]:
    """Audit ACI fabric inventory, TEP pools, Infra VLAN, ID collisions, and quorum vs headless mode."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EUROFORGE-ACI-FABRIC")).strip() or "EUROFORGE-ACI-FABRIC"
    findings: list[dict[str, Any]] = []
    seen_teps: dict[str, str] = {}

    pods_by_id, infra_vlans = _validate_pods(data.get("pods"), findings)
    _check_workload_vlan_collisions(data.get("workload_vlan_ranges"), infra_vlans, findings)

    apics_by_id, total_apics, healthy_apics = _validate_apics(
        data.get("apics"), pods_by_id, seen_teps, findings
    )
    switch_summary = _validate_switches(
        data.get("switches"), pods_by_id, set(apics_by_id.keys()), seen_teps, findings
    )

    expected_cluster_size = data.get("expected_apic_cluster_size", total_apics)
    if isinstance(expected_cluster_size, bool) or not isinstance(expected_cluster_size, int) or expected_cluster_size < 1:
        raise ValueError("Field 'expected_apic_cluster_size' must be a positive integer.")

    quorum_required = (expected_cluster_size // 2) + 1
    quorum_met = healthy_apics >= quorum_required

    if expected_cluster_size < 3 or expected_cluster_size % 2 == 0:
        _add_finding(
            findings,
            "WARN",
            "NON_ODD_OR_SMALL_APIC_CLUSTER",
            f"Expected APIC cluster size {expected_cluster_size} lacks standard odd quorum (>=3) fault tolerance.",
        )

    if not quorum_met:
        _add_finding(
            findings,
            "FAIL",
            "APIC_QUORUM_LOST_HEADLESS_MODE",
            (
                f"Only {healthy_apics}/{expected_cluster_size} APICs healthy (quorum requires {quorum_required}). "
                "Management plane is read-only/blocked; existing leaf/spine data-plane continues in headless mode."
            ),
        )

    if switch_summary["forwarding_missing_evidence"] > 0:
        _add_finding(
            findings,
            "WARN",
            "FORWARDING_EVIDENCE_INCOMPLETE",
            f"{switch_summary['forwarding_missing_evidence']} switch(es) omit 'forwarding_operational' telemetry.",
        )

    headless_forwarding_intact = (
        switch_summary["active_switches"] == switch_summary["total_switches"]
        and switch_summary["forwarding_down"] == 0
        and switch_summary["forwarding_missing_evidence"] == 0
    )

    if not quorum_met and headless_forwarding_intact:
        control_plane_state = "HEADLESS_READ_ONLY"
        data_plane_state = "FORWARDING_OPERATIONAL"
    elif quorum_met and headless_forwarding_intact:
        control_plane_state = "QUORUM_WRITABLE"
        data_plane_state = "FORWARDING_OPERATIONAL"
    elif not quorum_met:
        control_plane_state = "HEADLESS_READ_ONLY"
        data_plane_state = "DEGRADED_OR_UNVERIFIED"
    else:
        control_plane_state = "QUORUM_WRITABLE"
        data_plane_state = "DEGRADED_OR_UNVERIFIED"

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-fabric-inventory",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "pod_count": len(pods_by_id),
            "infra_vlans": sorted(infra_vlans),
            "apic_configured": total_apics,
            "apic_expected_cluster_size": expected_cluster_size,
            "apic_healthy": healthy_apics,
            "apic_quorum_required": quorum_required,
            "apic_quorum_met": quorum_met,
            "control_plane_state": control_plane_state,
            "data_plane_state": data_plane_state,
            **switch_summary,
        },
        "pods": [
            {k: v for k, v in pod.items() if k != "tep_network"}
            for _, pod in sorted(pods_by_id.items())
        ],
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI Fabric Inventory & Quorum Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON fabric inventory input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_fabric_inventory(data)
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
