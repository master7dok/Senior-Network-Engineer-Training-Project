#!/usr/bin/env python3
"""Offline EVPN VLAN-to-VNI & L3VNI Auditor.

Audits leaf VLAN-to-vn-segment (L2VNI) and VRF-to-L3VNI mappings across an EVPN fabric:
- VLAN ID bounds (1..4094) and reserved VLAN guards (1002-1005, 3968-4094, VLAN 1 warning)
- VNI bounds (1..16777215)
- vn-segment collisions (one VNI mapped to multiple VLANs locally or fabric-wide)
- Inconsistent VLAN-to-L2VNI mappings across leaf peers
- L3VNI uniqueness per VRF, cross-leaf VRF-to-L3VNI parity, and L2/L3 VNI collisions

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
DEFAULT_RESERVED_RANGES = [(1002, 1005), (3968, 4094)]


def _require_vlan(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 4094):
        raise ValueError(f"Invalid VLAN ID '{value}' in {context}; must be integer 1..4094.")
    return value


def _require_vni(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 16777215):
        raise ValueError(f"Invalid VNI '{value}' in {context}; must be integer 1..16777215.")
    return value


def _parse_reserved_ranges(raw: Any) -> list[tuple[int, int]]:
    if raw is None:
        return list(DEFAULT_RESERVED_RANGES)
    if not isinstance(raw, list):
        raise ValueError("Field 'reserved_vlan_ranges' must be a list.")
    ranges: list[tuple[int, int]] = []
    for idx, item in enumerate(raw):
        if isinstance(item, list) and len(item) == 2:
            start = _require_vlan(item[0], f"reserved_vlan_ranges[{idx}][0]")
            end = _require_vlan(item[1], f"reserved_vlan_ranges[{idx}][1]")
        elif isinstance(item, str) and "-" in item:
            parts = item.split("-")
            if len(parts) != 2 or not parts[0].strip().isdigit() or not parts[1].strip().isdigit():
                raise ValueError(f"Invalid range '{item}' in reserved_vlan_ranges[{idx}].")
            start = _require_vlan(int(parts[0].strip()), f"reserved_vlan_ranges[{idx}]")
            end = _require_vlan(int(parts[1].strip()), f"reserved_vlan_ranges[{idx}]")
        else:
            raise ValueError(f"reserved_vlan_ranges[{idx}] must be [start, end] or 'start-end'.")
        if start > end:
            raise ValueError(f"reserved_vlan_ranges[{idx}] start ({start}) > end ({end}).")
        ranges.append((start, end))
    return ranges


def _is_reserved_vlan(vlan_id: int, ranges: list[tuple[int, int]]) -> bool:
    return any(start <= vlan_id <= end for start, end in ranges)


def audit_vlan_vni(data: dict[str, Any]) -> dict[str, Any]:
    """Audit VLAN->L2VNI and VRF->L3VNI mappings for collisions and cross-leaf drift."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EVPN-VLAN-VNI")).strip() or "EVPN-VLAN-VNI"
    reserved_ranges = _parse_reserved_ranges(data.get("reserved_vlan_ranges"))

    raw_leaves = data.get("leaves")
    if not isinstance(raw_leaves, list) or not raw_leaves:
        raise ValueError("Field 'leaves' must be a non-empty list.")

    findings: list[dict[str, Any]] = []

    def add_finding(severity: str, category: str, scope: str, detail: str) -> None:
        findings.append({
            "severity": severity,
            "category": category,
            "scope": scope,
            "detail": detail,
        })

    seen_leaves: set[str] = set()
    fabric_vlan_to_vnis: dict[int, dict[int, list[str]]] = defaultdict(lambda: defaultdict(list))
    fabric_l2vni_to_vlans: dict[int, dict[int, list[str]]] = defaultdict(lambda: defaultdict(list))
    fabric_vrf_to_l3vnis: dict[str, dict[int, list[str]]] = defaultdict(lambda: defaultdict(list))
    fabric_l3vni_to_vrfs: dict[int, dict[str, list[str]]] = defaultdict(lambda: defaultdict(list))

    total_l2_mappings = 0
    total_l3_mappings = 0

    for idx, leaf in enumerate(raw_leaves):
        if not isinstance(leaf, dict):
            raise ValueError(f"leaves[{idx}] must be a JSON object.")
        host = str(leaf.get("hostname", "")).strip()
        if not host:
            raise ValueError(f"leaves[{idx}] is missing 'hostname'.")
        if host in seen_leaves:
            raise ValueError(f"Duplicate hostname '{host}' in 'leaves'.")
        seen_leaves.add(host)

        raw_l2 = leaf.get("l2_mappings", [])
        raw_l3 = leaf.get("l3_vnis", [])
        if not isinstance(raw_l2, list) or not isinstance(raw_l3, list):
            raise ValueError(f"{host}.l2_mappings and {host}.l3_vnis must be lists.")

        local_vlans: set[int] = set()
        local_l2vni_to_vlans: dict[int, list[int]] = defaultdict(list)

        for m_idx, entry in enumerate(raw_l2):
            if not isinstance(entry, dict):
                raise ValueError(f"{host}.l2_mappings[{m_idx}] must be an object.")
            vlan_id = _require_vlan(entry.get("vlan_id"), f"{host}.l2_mappings[{m_idx}].vlan_id")
            l2vni = _require_vni(entry.get("l2vni"), f"{host}.l2_mappings[{m_idx}].l2vni")
            total_l2_mappings += 1

            if _is_reserved_vlan(vlan_id, reserved_ranges):
                add_finding(
                    "FAIL",
                    "RESERVED_VLAN_GUARD",
                    host,
                    f"{host} maps reserved VLAN {vlan_id} to L2VNI {l2vni}.",
                )
            elif vlan_id == 1:
                add_finding(
                    "WARN",
                    "RESERVED_VLAN_GUARD",
                    host,
                    f"{host} maps default VLAN 1 to L2VNI {l2vni}; avoid extending default native VLAN 1 into EVPN.",
                )

            if vlan_id in local_vlans:
                add_finding(
                    "FAIL",
                    "LOCAL_DUPLICATE_VLAN",
                    host,
                    f"{host} defines duplicate L2 mapping for VLAN {vlan_id}.",
                )
            local_vlans.add(vlan_id)
            local_l2vni_to_vlans[l2vni].append(vlan_id)

            fabric_vlan_to_vnis[vlan_id][l2vni].append(host)
            fabric_l2vni_to_vlans[l2vni][vlan_id].append(host)

        for l2vni, vids in sorted(local_l2vni_to_vlans.items()):
            if len(set(vids)) > 1:
                add_finding(
                    "FAIL",
                    "VN_SEGMENT_COLLISION",
                    host,
                    f"{host} assigns the same vn-segment L2VNI {l2vni} to multiple local VLANs {sorted(set(vids))}.",
                )

        local_vrfs: set[str] = set()
        local_l3vni_to_vrfs: dict[int, list[str]] = defaultdict(list)

        for r_idx, entry in enumerate(raw_l3):
            if not isinstance(entry, dict):
                raise ValueError(f"{host}.l3_vnis[{r_idx}] must be an object.")
            vrf = str(entry.get("vrf", "")).strip()
            if not vrf:
                raise ValueError(f"{host}.l3_vnis[{r_idx}] is missing 'vrf'.")
            l3vni = _require_vni(entry.get("l3vni"), f"{host}.l3_vnis[{r_idx}].l3vni")
            total_l3_mappings += 1

            if vrf in local_vrfs:
                add_finding(
                    "FAIL",
                    "L3VNI_UNIQUENESS",
                    host,
                    f"{host} defines multiple L3VNI mappings for VRF '{vrf}'.",
                )
            local_vrfs.add(vrf)
            local_l3vni_to_vrfs[l3vni].append(vrf)

            raw_l3_vlan = entry.get("vlan_id")
            if raw_l3_vlan is not None:
                l3_vlan = _require_vlan(raw_l3_vlan, f"{host}.l3_vnis[{r_idx}].vlan_id")
                if _is_reserved_vlan(l3_vlan, reserved_ranges):
                    add_finding(
                        "FAIL",
                        "RESERVED_VLAN_GUARD",
                        host,
                        f"{host} uses reserved VLAN {l3_vlan} for L3VNI {l3vni} (VRF '{vrf}').",
                    )
                if l3_vlan in local_vlans:
                    add_finding(
                        "FAIL",
                        "RESERVED_VLAN_GUARD",
                        host,
                        f"{host} L3VNI transit VLAN {l3_vlan} (VRF '{vrf}') collides with local L2 tenant VLAN {l3_vlan}.",
                    )

            fabric_vrf_to_l3vnis[vrf][l3vni].append(host)
            fabric_l3vni_to_vrfs[l3vni][vrf].append(host)

        for l3vni, vrfs in sorted(local_l3vni_to_vrfs.items()):
            if len(set(vrfs)) > 1:
                add_finding(
                    "FAIL",
                    "L3VNI_UNIQUENESS",
                    host,
                    f"{host} assigns duplicate L3VNI {l3vni} across multiple VRFs {sorted(set(vrfs))}.",
                )

    # Fabric-wide cross-leaf consistency and collision checks
    for vlan_id, vni_map in sorted(fabric_vlan_to_vnis.items()):
        if len(vni_map) > 1:
            detail_map = {vni: hosts for vni, hosts in sorted(vni_map.items())}
            add_finding(
                "FAIL",
                "VLAN_TO_VNI_MISMATCH",
                "fabric",
                f"VLAN {vlan_id} maps to inconsistent L2VNIs across leaves: {detail_map}.",
            )

    for l2vni, vlan_map in sorted(fabric_l2vni_to_vlans.items()):
        if len(vlan_map) > 1:
            detail_map = {vid: hosts for vid, hosts in sorted(vlan_map.items())}
            add_finding(
                "FAIL",
                "VN_SEGMENT_COLLISION",
                "fabric",
                f"L2VNI {l2vni} is mapped to multiple VLANs across the fabric: {detail_map}.",
            )

    for vrf, l3vni_map in sorted(fabric_vrf_to_l3vnis.items()):
        if len(l3vni_map) > 1:
            detail_map = {vni: hosts for vni, hosts in sorted(l3vni_map.items())}
            add_finding(
                "FAIL",
                "L3VNI_UNIQUENESS",
                "fabric",
                f"VRF '{vrf}' uses inconsistent L3VNIs across leaves: {detail_map}.",
            )

    for l3vni, vrf_map in sorted(fabric_l3vni_to_vrfs.items()):
        if len(vrf_map) > 1:
            detail_map = {vrf: hosts for vrf, hosts in sorted(vrf_map.items())}
            add_finding(
                "FAIL",
                "L3VNI_UNIQUENESS",
                "fabric",
                f"L3VNI {l3vni} is shared across multiple VRFs: {detail_map}.",
            )
        if l3vni in fabric_l2vni_to_vlans:
            add_finding(
                "FAIL",
                "VN_SEGMENT_COLLISION",
                "fabric",
                f"VNI {l3vni} is used as both an L3VNI (VRFs {sorted(vrf_map)}) and an L2VNI (VLANs {sorted(fabric_l2vni_to_vlans[l3vni])}).",
            )

    has_fail = any(f["severity"] == "FAIL" for f in findings)
    has_warn = any(f["severity"] == "WARN" for f in findings)
    status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    return {
        "tool": "evpn-vlan-vni-auditor",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "leaves_evaluated": len(raw_leaves),
            "l2_mappings_evaluated": total_l2_mappings,
            "l3_vnis_evaluated": total_l3_mappings,
            "total_findings": len(findings),
            "fail_count": sum(1 for f in findings if f["severity"] == "FAIL"),
            "warn_count": sum(1 for f in findings if f["severity"] == "WARN"),
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN VLAN-to-VNI & L3VNI Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VLAN/VNI mapping snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_vlan_vni(data)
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
