#!/usr/bin/env python3
"""Offline SD-Access VXLAN-GPO MTU & Encapsulation Overhead Auditor.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (all transit links meet required and recommended MTU)
    1: WARN (links meet minimum required MTU but lack headroom/recommended MTU)
    2: CRITICAL (under-provisioned link, asymmetry, missing file, malformed JSON, or invalid schema)
"""

from __future__ import annotations

import argparse
import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

ETH_HEADER_BYTES = 14
DOT1Q_TAG_BYTES = 4
VXLAN_GPO_HEADER_BYTES = 8
UDP_HEADER_BYTES = 8  # Outer UDP destination port 4789
IPV4_HEADER_BYTES = 20
IPV6_HEADER_BYTES = 40
CMD_HEADER_BYTES = 8  # Optional hop-by-hop Cisco MetaData header
DEFAULT_MACSEC_BYTES = 32  # 802.1AE SecTAG (16) + ICV (16)
DEFAULT_IPSEC_IPV4_BYTES = 54  # Outer IPv4 (20) + ESP (8) + IV (8) + pad/next (2) + ICV (16)
DEFAULT_IPSEC_IPV6_BYTES = 74  # Outer IPv6 (40) + ESP (8) + IV (8) + pad/next (2) + ICV (16)
IPSEC_NAT_T_BYTES = 8


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    link_name: str
    message: str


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


def compute_overhead(profile: dict[str, Any]) -> dict[str, int | str]:
    """Compute deterministic byte-by-byte VXLAN-GPO encapsulation overhead."""
    inner_l3_mtu = int(profile.get("inner_l3_mtu", 1500))
    if inner_l3_mtu < 576 or inner_l3_mtu > 9216:
        raise ValueError(f"Invalid inner_l3_mtu: {inner_l3_mtu}")

    outer_ip_version = str(profile.get("outer_ip_version", "ipv4")).lower()
    if outer_ip_version not in {"ipv4", "ipv6"}:
        raise ValueError(f"outer_ip_version must be 'ipv4' or 'ipv6', got '{outer_ip_version}'.")

    inner_dot1q = bool(profile.get("inner_dot1q", False))
    outer_dot1q = bool(profile.get("outer_dot1q", True))
    cmd_enabled = bool(profile.get("cmd_enabled", False))
    macsec_enabled = bool(profile.get("macsec_enabled", False))
    ipsec_enabled = bool(profile.get("ipsec_enabled", False))
    ipsec_nat_t = bool(profile.get("ipsec_nat_t", False))

    inner_eth = ETH_HEADER_BYTES
    inner_vlan = DOT1Q_TAG_BYTES if inner_dot1q else 0
    cmd_bytes = CMD_HEADER_BYTES if cmd_enabled else 0
    vxlan_gpo = VXLAN_GPO_HEADER_BYTES
    udp_bytes = UDP_HEADER_BYTES
    outer_ip = IPV4_HEADER_BYTES if outer_ip_version == "ipv4" else IPV6_HEADER_BYTES

    if ipsec_enabled:
        default_ipsec = (
            DEFAULT_IPSEC_IPV4_BYTES if outer_ip_version == "ipv4" else DEFAULT_IPSEC_IPV6_BYTES
        )
        ipsec_bytes = int(profile.get("ipsec_overhead_bytes", default_ipsec))
        if ipsec_nat_t and "ipsec_overhead_bytes" not in profile:
            ipsec_bytes += IPSEC_NAT_T_BYTES
        if ipsec_bytes < 0:
            raise ValueError("ipsec_overhead_bytes cannot be negative.")
    else:
        ipsec_bytes = 0

    outer_eth = ETH_HEADER_BYTES
    outer_vlan = DOT1Q_TAG_BYTES if outer_dot1q else 0
    if macsec_enabled:
        macsec_bytes = int(profile.get("macsec_overhead_bytes", DEFAULT_MACSEC_BYTES))
        if macsec_bytes < 0:
            raise ValueError("macsec_overhead_bytes cannot be negative.")
    else:
        macsec_bytes = 0

    l3_encap_overhead = inner_eth + inner_vlan + cmd_bytes + vxlan_gpo + udp_bytes + outer_ip + ipsec_bytes
    required_l3_mtu = inner_l3_mtu + l3_encap_overhead
    l2_outer_overhead = outer_eth + outer_vlan + macsec_bytes
    required_l2_frame_mtu = required_l3_mtu + l2_outer_overhead

    return {
        "outer_ip_version": outer_ip_version,
        "inner_l3_mtu": inner_l3_mtu,
        "inner_eth_bytes": inner_eth,
        "inner_dot1q_bytes": inner_vlan,
        "cmd_bytes": cmd_bytes,
        "vxlan_gpo_bytes": vxlan_gpo,
        "udp_4789_bytes": udp_bytes,
        "outer_ip_bytes": outer_ip,
        "ipsec_bytes": ipsec_bytes,
        "outer_eth_bytes": outer_eth,
        "outer_dot1q_bytes": outer_vlan,
        "macsec_bytes": macsec_bytes,
        "l3_encap_overhead_bytes": l3_encap_overhead,
        "total_wire_overhead_bytes": l3_encap_overhead + l2_outer_overhead,
        "required_l3_mtu": required_l3_mtu,
        "required_l2_frame_mtu": required_l2_frame_mtu,
    }


def audit_vxlan_mtu(data: dict[str, Any]) -> dict[str, Any]:
    """Audit transit links against computed VXLAN-GPO encapsulation overhead."""
    default_profile = data.get("encapsulation_profile", {})
    if not isinstance(default_profile, dict):
        raise ValueError("Field 'encapsulation_profile' must be an object.")
    links = data.get("links")
    if not isinstance(links, list):
        raise ValueError("Missing or invalid list field: 'links'")

    recommended_l3_mtu = int(data.get("recommended_l3_mtu", 0))
    baseline_breakdown = compute_overhead(default_profile)

    findings: list[Finding] = []
    link_results: list[dict[str, Any]] = []

    for idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise ValueError(f"links[{idx}] must be an object.")
        try:
            name = str(link["name"])
            configured_l3_mtu = int(link["configured_l3_mtu"])
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid links[{idx}]: {exc}") from exc

        # Allow per-link profile overrides (e.g., MACsec/IPsec enabled on WAN border link)
        merged_profile = dict(default_profile)
        if isinstance(link.get("profile_override"), dict):
            merged_profile.update(link["profile_override"])
        overhead = compute_overhead(merged_profile)

        req_l3 = int(overhead["required_l3_mtu"])
        req_l2 = int(overhead["required_l2_frame_mtu"])
        l3_encap = int(overhead["l3_encap_overhead_bytes"])
        total_wire = int(overhead["total_wire_overhead_bytes"])

        safe_inner_l3 = max(0, configured_l3_mtu - l3_encap)
        configured_l2_mtu = int(link["configured_l2_mtu"]) if "configured_l2_mtu" in link else None
        if configured_l2_mtu is not None:
            safe_inner_from_l2 = max(0, configured_l2_mtu - total_wire)
            safe_inner_l3 = min(safe_inner_l3, safe_inner_from_l2)

        link_status = "PASS"
        if configured_l3_mtu < req_l3:
            link_status = "CRITICAL"
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="MTU_TRANSIT_L3_UNDERPROVISIONED",
                    link_name=name,
                    message=(
                        f"Link {name} has L3 MTU {configured_l3_mtu} < required {req_l3} "
                        f"(deficit {req_l3 - configured_l3_mtu}B; safe inner L3 MTU={safe_inner_l3}B)."
                    ),
                )
            )
        if configured_l2_mtu is not None and configured_l2_mtu < req_l2:
            link_status = "CRITICAL"
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="MTU_TRANSIT_L2_UNDERPROVISIONED",
                    link_name=name,
                    message=(
                        f"Link {name} has L2 frame MTU {configured_l2_mtu} < required {req_l2} "
                        f"(deficit {req_l2 - configured_l2_mtu}B including outer L2/dot1q/MACsec)."
                    ),
                )
            )
        if "peer_l3_mtu" in link:
            peer_l3_mtu = int(link["peer_l3_mtu"])
            if peer_l3_mtu != configured_l3_mtu:
                link_status = "CRITICAL"
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="MTU_PEER_ASYMMETRY",
                        link_name=name,
                        message=(
                            f"Link {name} has asymmetric L3 MTU: local={configured_l3_mtu}B vs "
                            f"peer={peer_l3_mtu}B."
                        ),
                    )
                )

        if (
            link_status == "PASS"
            and recommended_l3_mtu > 0
            and configured_l3_mtu < recommended_l3_mtu
        ):
            link_status = "WARN"
            findings.append(
                Finding(
                    severity="WARN",
                    code="MTU_BELOW_RECOMMENDED",
                    link_name=name,
                    message=(
                        f"Link {name} L3 MTU {configured_l3_mtu}B meets minimum {req_l3}B "
                        f"but is below recommended {recommended_l3_mtu}B."
                    ),
                )
            )

        link_results.append(
            {
                "name": name,
                "status": link_status,
                "configured_l3_mtu": configured_l3_mtu,
                "configured_l2_mtu": configured_l2_mtu,
                "required_l3_mtu": req_l3,
                "required_l2_frame_mtu": req_l2,
                "safe_inner_l3_mtu": safe_inner_l3,
                "headroom_l3_bytes": configured_l3_mtu - req_l3,
                "overhead_breakdown": overhead,
            }
        )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-fabric")),
        "status": status,
        "baseline_overhead": baseline_breakdown,
        "summary": {
            "links_checked": len(links),
            "under_provisioned_links": sum(1 for r in link_results if r["status"] == "CRITICAL"),
            "warn_links": sum(1 for r in link_results if r["status"] == "WARN"),
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "links": link_results,
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    return 2 if status == "CRITICAL" else (1 if status == "WARN" else 0)


def _format_text(report: dict[str, Any]) -> str:
    b = report["baseline_overhead"]
    s = report["summary"]
    lines = [
        f"SD-Access VXLAN-GPO MTU Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Baseline ({b['outer_ip_version'].upper()}): inner={b['inner_l3_mtu']}B, "
            f"L3 overhead={b['l3_encap_overhead_bytes']}B (req L3={b['required_l3_mtu']}B), "
            f"wire overhead={b['total_wire_overhead_bytes']}B (req L2={b['required_l2_frame_mtu']}B)"
        ),
        (
            f"Checked {s['links_checked']} links | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for lr in report["links"]:
        lines.append(
            f"  - {lr['name']}: {lr['status']} (cfg L3={lr['configured_l3_mtu']}B, "
            f"req L3={lr['required_l3_mtu']}B, safe inner={lr['safe_inner_l3_mtu']}B)"
        )
    for item in report["findings"]:
        lines.append(f"  [{item['severity']}] {item['code']} ({item['link_name']}): {item['message']}")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Audit SD-Access VXLAN-GPO encapsulation overhead and transit link MTUs."
    )
    parser.add_argument("--input", type=Path, default=default_input, help="Path to input JSON file.")
    parser.add_argument("--format", choices=("text", "json"), default="text", help="Output format.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = audit_vxlan_mtu(payload)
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
