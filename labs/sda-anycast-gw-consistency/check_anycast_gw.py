#!/usr/bin/env python3
"""Offline SD-Access Anycast Gateway SVI Consistency Checker.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (no WARN or CRITICAL findings)
    1: WARN (warning findings only, no CRITICAL findings)
    2: CRITICAL (critical findings, missing file, malformed JSON, or invalid schema)
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

MAC_HEX_RE = re.compile(r"^[0-9a-f]{12}$")


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    scope: str
    nodes: str
    message: str


def _norm_mac(raw: str) -> str:
    cleaned = re.sub(r"[^0-9a-fA-F]", "", raw).lower()
    if not MAC_HEX_RE.match(cleaned):
        raise ValueError(f"Invalid MAC address: '{raw}'")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def _norm_interface(ip_cidr: str) -> tuple[str, str]:
    iface = ipaddress.ip_interface(ip_cidr)
    return str(iface), str(iface.network)


def _norm_ip(raw: str) -> str:
    return str(ipaddress.ip_address(raw))


def _load_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        raise FileNotFoundError(f"Input file not found: {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Malformed JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Root JSON payload must be an object.")
    return data


def analyze_anycast_gateways(data: dict[str, Any]) -> dict[str, Any]:
    """Verify Anycast GW SVI IP, mask, virtual MAC, VN/VRF, DHCP relay, and subnet uniqueness."""
    svis_raw = data.get("edge_svis")
    if not isinstance(svis_raw, list):
        raise ValueError("Missing or invalid list field: 'edge_svis'")

    findings: list[Finding] = []
    entries: list[dict[str, Any]] = []

    for idx, item in enumerate(svis_raw):
        if not isinstance(item, dict):
            raise ValueError(f"edge_svis[{idx}] must be an object.")
        try:
            node = str(item["node"]).strip()
            vlan_id = int(item["vlan_id"])
            if isinstance(item["vlan_id"], bool) or not (1 <= vlan_id <= 4094):
                raise ValueError("vlan_id must be 1..4094")
            vn_name = str(item["vn_name"]).strip()
            vrf = str(item.get("vrf", vn_name)).strip()
            gw_cidr, subnet = _norm_interface(str(item["gateway_ip_cidr"]))
            vmac = _norm_mac(str(item["virtual_mac"]))
            relays_raw = item.get("dhcp_relays", [])
            if not isinstance(relays_raw, list):
                raise ValueError("dhcp_relays must be a list")
            dhcp_relays = sorted({_norm_ip(str(r)) for r in relays_raw})
            dhcp_required = bool(item.get("dhcp_required", True))
            mtu = int(item.get("mtu", 9100))
            if not node or not vn_name or not vrf:
                raise ValueError("node, vn_name, and vrf must be non-empty")
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid edge_svis[{idx}]: {exc}") from exc

        entries.append(
            {
                "node": node,
                "vlan_id": vlan_id,
                "vn_name": vn_name,
                "vrf": vrf,
                "gateway_ip_cidr": gw_cidr,
                "subnet": subnet,
                "virtual_mac": vmac,
                "dhcp_relays": dhcp_relays,
                "dhcp_required": dhcp_required,
                "mtu": mtu,
            }
        )

    # Group by vlan_id to detect IP/mask, MAC, VN/VRF, DHCP relay, and MTU mismatches
    by_vlan: dict[int, list[dict[str, Any]]] = defaultdict(list)
    by_subnet: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for e in entries:
        by_vlan[e["vlan_id"]].append(e)
        by_subnet[e["subnet"]].append(e)

    for vlan_id in sorted(by_vlan):
        group = by_vlan[vlan_id]
        nodes_str = ",".join(sorted({g["node"] for g in group}))

        gws = sorted({g["gateway_ip_cidr"] for g in group})
        if len(gws) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ANYCAST_GATEWAY_IP_MISMATCH",
                    scope=f"VLAN {vlan_id}",
                    nodes=nodes_str,
                    message=(
                        f"VLAN {vlan_id} has inconsistent Anycast Gateway IP/mask across Edge nodes: "
                        f"{gws}."
                    ),
                )
            )

        macs = sorted({g["virtual_mac"] for g in group})
        if len(macs) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ANYCAST_VIRTUAL_MAC_MISMATCH",
                    scope=f"VLAN {vlan_id}",
                    nodes=nodes_str,
                    message=(
                        f"VLAN {vlan_id} has inconsistent Anycast virtual MAC across Edge nodes: "
                        f"{macs}."
                    ),
                )
            )

        vn_vrfs = sorted({(g["vn_name"], g["vrf"]) for g in group})
        if len(vn_vrfs) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ANYCAST_VRF_MAPPING_MISMATCH",
                    scope=f"VLAN {vlan_id}",
                    nodes=nodes_str,
                    message=(
                        f"VLAN {vlan_id} maps to conflicting (VN, VRF) pairs across Edge nodes: "
                        f"{[f'{vn}/{vrf}' for vn, vrf in vn_vrfs]}."
                    ),
                )
            )

        relay_sets = sorted({tuple(g["dhcp_relays"]) for g in group})
        if len(relay_sets) > 1:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ANYCAST_DHCP_RELAY_MISMATCH",
                    scope=f"VLAN {vlan_id}",
                    nodes=nodes_str,
                    message=(
                        f"VLAN {vlan_id} has inconsistent DHCP relay lists across Edge nodes: "
                        f"{[list(rs) for rs in relay_sets]}."
                    ),
                )
            )

        for g in group:
            if g["dhcp_required"] and not g["dhcp_relays"]:
                findings.append(
                    Finding(
                        severity="WARN",
                        code="ANYCAST_DHCP_RELAY_MISSING",
                        scope=f"VLAN {vlan_id}",
                        nodes=g["node"],
                        message=(
                            f"Edge node {g['node']} VLAN {vlan_id} ({g['vn_name']}) requires DHCP "
                            "but has no ip helper-address configured."
                        ),
                    )
                )

        mtus = sorted({g["mtu"] for g in group})
        if len(mtus) > 1:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ANYCAST_SVI_MTU_MISMATCH",
                    scope=f"VLAN {vlan_id}",
                    nodes=nodes_str,
                    message=f"VLAN {vlan_id} has inconsistent SVI MTU across Edge nodes: {mtus}.",
                )
            )

    # Check same subnet mapped to different VLAN IDs across Edge nodes
    for subnet in sorted(by_subnet):
        group = by_subnet[subnet]
        vlans = sorted({g["vlan_id"] for g in group})
        if len(vlans) > 1:
            nodes_str = ",".join(sorted({g["node"] for g in group}))
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ANYCAST_VLAN_ID_MISMATCH",
                    scope=subnet,
                    nodes=nodes_str,
                    message=(
                        f"Subnet {subnet} is bound to conflicting VLAN IDs across Edge nodes: "
                        f"{vlans}."
                    ),
                )
            )

    # Detect duplicate/overlapping distinct subnets across VLANs/VNs
    unique_subnets = sorted(by_subnet.keys(), key=lambda s: (ipaddress.ip_network(s).version, ipaddress.ip_network(s)))
    overlapping_pairs = 0
    for i in range(len(unique_subnets)):
        net_a = ipaddress.ip_network(unique_subnets[i])
        for j in range(i + 1, len(unique_subnets)):
            net_b = ipaddress.ip_network(unique_subnets[j])
            if net_a.version != net_b.version:
                continue
            if net_a.overlaps(net_b):
                overlapping_pairs += 1
                nodes_a = sorted({g["node"] for g in by_subnet[unique_subnets[i]]})
                nodes_b = sorted({g["node"] for g in by_subnet[unique_subnets[j]]})
                nodes_str = ",".join(sorted(set(nodes_a + nodes_b)))
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="DUPLICATE_SUBNET_OVERLAP",
                        scope=f"{net_a}<->{net_b}",
                        nodes=nodes_str,
                        message=(
                            f"Overlapping subnets {net_a} and {net_b} are configured across the "
                            "fabric Anycast Gateway table."
                        ),
                    )
                )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-fabric")),
        "status": status,
        "summary": {
            "svis_checked": len(entries),
            "unique_vlans": len(by_vlan),
            "unique_subnets": len(by_subnet),
            "overlapping_subnet_pairs": overlapping_pairs,
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    if status == "CRITICAL":
        return 2
    if status == "WARN":
        return 1
    return 0


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access Anycast GW Consistency Check: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['svis_checked']} SVIs, {s['unique_vlans']} VLANs, "
            f"{s['unique_subnets']} subnets | CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        lines.append(
            f"  [{item['severity']}] {item['code']} ({item['scope']}, nodes {item['nodes']}): "
            f"{item['message']}"
        )
    if not report["findings"]:
        lines.append("  All Anycast Gateways are consistent.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Verify Anycast Gateway SVI consistency across synthetic Fabric Edge nodes."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help="Path to input JSON file (default: sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("text", "json"),
        default="text",
        help="Output format (default: text).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = analyze_anycast_gateways(payload)
    except (FileNotFoundError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.format == "json":
        print(json.dumps(report, indent=2))
    else:
        print(_format_text(report))
    return _exit_code_for_status(report["status"])


if __name__ == "__main__":
    raise SystemExit(main())
