#!/usr/bin/env python3
"""Offline EVPN VXLAN MTU, Encapsulation Overhead & TCP MSS Clamp Calculator.

Computes exact VXLAN encapsulation overhead byte-by-byte:
- Outer IPv4 (20B) vs IPv6 (40B)
- Outer UDP (8B) + VXLAN (8B)
- Outer Ethernet (14B) + optional outer 802.1Q (4B)
- Inner Ethernet (14B) + optional inner 802.1Q (4B)
- Optional Ethernet FCS (4B) and extra tunnel overhead
- Required underlay IP MTU & underlay Ethernet MTU
- DF-bit PMTUD blackhole risk and safe TCP MSS clamp values

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
OUTER_ETH_BYTES = 14
INNER_ETH_BYTES = 14
UDP_BYTES = 8
VXLAN_BYTES = 8
DOT1Q_BYTES = 4
FCS_BYTES = 4
TCP_BASE_BYTES = 20


def _require_int(raw: Any, name: str, min_val: int, max_val: int | None = None) -> int:
    if isinstance(raw, bool) or not isinstance(raw, int):
        raise ValueError(f"Field '{name}' must be an integer.")
    if raw < min_val:
        raise ValueError(f"Field '{name}' must be >= {min_val} (got {raw}).")
    if max_val is not None and raw > max_val:
        raise ValueError(f"Field '{name}' must be <= {max_val} (got {raw}).")
    return raw


def _require_bool(raw: Any, name: str) -> bool:
    if not isinstance(raw, bool):
        raise ValueError(f"Field '{name}' must be a boolean.")
    return raw


def calculate_vxlan_profile(profile: dict[str, Any]) -> dict[str, Any]:
    """Calculate exact VXLAN overhead, required MTUs, PMTUD risk, and TCP MSS clamp."""
    if not isinstance(profile, dict):
        raise ValueError("Profile entry must be a JSON object.")

    name = str(profile.get("name", "VXLAN-PROFILE")).strip() or "VXLAN-PROFILE"
    outer_ip_version = _require_int(profile.get("outer_ip_version", 4), "outer_ip_version", 4, 6)
    if outer_ip_version not in (4, 6):
        raise ValueError(f"Field 'outer_ip_version' must be 4 or 6 (got {outer_ip_version}).")

    inner_ip_version = _require_int(profile.get("inner_ip_version", 4), "inner_ip_version", 4, 6)
    if inner_ip_version not in (4, 6):
        raise ValueError(f"Field 'inner_ip_version' must be 4 or 6 (got {inner_ip_version}).")

    inner_ip_mtu = _require_int(profile.get("inner_ip_mtu", 1500), "inner_ip_mtu", 68, 65535)
    configured_underlay_ip_mtu = _require_int(
        profile.get("configured_underlay_ip_mtu"), "configured_underlay_ip_mtu", 68, 65535
    )

    outer_8021q = _require_bool(profile.get("outer_8021q", False), "outer_8021q")
    inner_8021q = _require_bool(profile.get("inner_8021q", False), "inner_8021q")
    include_fcs = _require_bool(profile.get("include_fcs", False), "include_fcs")
    df_bit = _require_bool(profile.get("df_bit", True), "df_bit")
    pmtud_icmp_allowed = _require_bool(profile.get("pmtud_icmp_allowed", False), "pmtud_icmp_allowed")

    extra_overhead_bytes = _require_int(profile.get("extra_overhead_bytes", 0), "extra_overhead_bytes", 0, 1024)
    tcp_options_bytes = _require_int(profile.get("tcp_options_bytes", 0), "tcp_options_bytes", 0, 40)

    outer_ip_bytes = 20 if outer_ip_version == 4 else 40
    inner_ip_header_bytes = 20 if inner_ip_version == 4 else 40
    inner_min_ip_mtu = 68 if inner_ip_version == 4 else 1280
    if inner_ip_version == 6 and inner_ip_mtu < 1280:
        raise ValueError(f"IPv6 inner_ip_mtu must be >= 1280 bytes (got {inner_ip_mtu}).")

    outer_dot1q_bytes = DOT1Q_BYTES if outer_8021q else 0
    inner_dot1q_bytes = DOT1Q_BYTES if inner_8021q else 0
    fcs_bytes = FCS_BYTES if include_fcs else 0

    outer_l2_bytes = OUTER_ETH_BYTES + outer_dot1q_bytes
    inner_l2_bytes = INNER_ETH_BYTES + inner_dot1q_bytes

    # Overhead carried inside the outer Ethernet payload (counts against underlay IP MTU)
    ip_encap_overhead_bytes = (
        outer_ip_bytes + UDP_BYTES + VXLAN_BYTES + inner_l2_bytes + extra_overhead_bytes
    )
    total_wire_overhead_bytes = outer_l2_bytes + ip_encap_overhead_bytes + fcs_bytes

    required_underlay_ip_mtu = inner_ip_mtu + ip_encap_overhead_bytes
    required_underlay_l2_payload_mtu = required_underlay_ip_mtu + outer_dot1q_bytes
    required_underlay_eth_mtu = outer_l2_bytes + required_underlay_ip_mtu + fcs_bytes

    configured_underlay_eth_mtu = profile.get("configured_underlay_eth_mtu")
    if configured_underlay_eth_mtu is not None:
        configured_underlay_eth_mtu = _require_int(
            configured_underlay_eth_mtu, "configured_underlay_eth_mtu", 68, 65535
        )
        eth_derived_ip_mtu = configured_underlay_eth_mtu - outer_l2_bytes - fcs_bytes
        if eth_derived_ip_mtu <= 0:
            raise ValueError(
                f"configured_underlay_eth_mtu ({configured_underlay_eth_mtu}) is too small for outer L2 + FCS ({outer_l2_bytes + fcs_bytes}B)."
            )
        effective_underlay_ip_mtu = min(configured_underlay_ip_mtu, eth_derived_ip_mtu)
    else:
        effective_underlay_ip_mtu = configured_underlay_ip_mtu

    underlay_ip_deficit_bytes = max(0, required_underlay_ip_mtu - effective_underlay_ip_mtu)
    underlay_headroom_bytes = effective_underlay_ip_mtu - required_underlay_ip_mtu

    max_safe_inner_ip_mtu = effective_underlay_ip_mtu - ip_encap_overhead_bytes
    inner_tcp_ip_headers = inner_ip_header_bytes + TCP_BASE_BYTES + tcp_options_bytes
    standard_inner_tcp_mss = inner_ip_mtu - inner_tcp_ip_headers
    if standard_inner_tcp_mss <= 0:
        raise ValueError(
            f"inner_ip_mtu ({inner_ip_mtu}) is too small for inner IP/TCP headers ({inner_tcp_ip_headers}B)."
        )

    max_safe_tcp_mss = max(0, max_safe_inner_ip_mtu - inner_tcp_ip_headers)
    recommended_tcp_mss = min(standard_inner_tcp_mss, max_safe_tcp_mss)
    mss_clamping_required = recommended_tcp_mss < standard_inner_tcp_mss

    # PMTUD / blackhole risk evaluation
    if underlay_ip_deficit_bytes == 0:
        pmtud_blackhole_risk = "NONE"
        status = "PASS"
        detail = (
            f"Effective underlay IP MTU ({effective_underlay_ip_mtu}B) satisfies required "
            f"{required_underlay_ip_mtu}B (+{underlay_headroom_bytes}B headroom)."
        )
    elif max_safe_inner_ip_mtu < inner_min_ip_mtu or max_safe_tcp_mss == 0:
        pmtud_blackhole_risk = "CRITICAL"
        status = "FAIL"
        detail = (
            f"Underlay IP MTU ({effective_underlay_ip_mtu}B) leaves only {max_safe_inner_ip_mtu}B inner IP MTU, "
            f"below minimum viable threshold."
        )
    elif outer_ip_version == 6:
        pmtud_blackhole_risk = "HIGH"
        status = "FAIL"
        detail = (
            f"IPv6 outer routers cannot fragment in-flight; required underlay IP MTU {required_underlay_ip_mtu}B "
            f"exceeds {effective_underlay_ip_mtu}B by {underlay_ip_deficit_bytes}B (PMTUD blackhole risk)."
        )
    elif df_bit:
        pmtud_blackhole_risk = "MODERATE" if pmtud_icmp_allowed else "HIGH"
        status = "FAIL"
        detail = (
            f"DF=1 with underlay IP MTU {effective_underlay_ip_mtu}B < required {required_underlay_ip_mtu}B "
            f"(deficit {underlay_ip_deficit_bytes}B). "
            + (
                "ICMP Frag-Needed allowed, but silent tunnel PMTUD failure remains likely without MSS clamping."
                if pmtud_icmp_allowed
                else "ICMP Frag-Needed blocked/unverified -> silent PMTUD blackhole for oversized inner packets."
            )
        )
    else:
        pmtud_blackhole_risk = "LOW"
        status = "WARN"
        detail = (
            f"DF=0 allows IPv4 outer fragmentation across {effective_underlay_ip_mtu}B underlay "
            f"(deficit {underlay_ip_deficit_bytes}B), degrading VTEP throughput and risking fragment drops."
        )

    return {
        "name": name,
        "status": status,
        "detail": detail,
        "parameters": {
            "outer_ip_version": outer_ip_version,
            "inner_ip_version": inner_ip_version,
            "inner_ip_mtu": inner_ip_mtu,
            "configured_underlay_ip_mtu": configured_underlay_ip_mtu,
            "configured_underlay_eth_mtu": configured_underlay_eth_mtu,
            "effective_underlay_ip_mtu": effective_underlay_ip_mtu,
            "outer_8021q": outer_8021q,
            "inner_8021q": inner_8021q,
            "include_fcs": include_fcs,
            "extra_overhead_bytes": extra_overhead_bytes,
            "df_bit": df_bit,
            "pmtud_icmp_allowed": pmtud_icmp_allowed,
            "tcp_options_bytes": tcp_options_bytes,
        },
        "overhead_breakdown_bytes": {
            "outer_eth": OUTER_ETH_BYTES,
            "outer_8021q": outer_dot1q_bytes,
            "outer_ip": outer_ip_bytes,
            "udp": UDP_BYTES,
            "vxlan": VXLAN_BYTES,
            "inner_eth": INNER_ETH_BYTES,
            "inner_8021q": inner_dot1q_bytes,
            "extra_tunnel_overhead": extra_overhead_bytes,
            "fcs": fcs_bytes,
            "ip_encap_overhead_bytes": ip_encap_overhead_bytes,
            "total_wire_overhead_bytes": total_wire_overhead_bytes,
        },
        "mtu_requirements": {
            "required_underlay_ip_mtu": required_underlay_ip_mtu,
            "required_underlay_l2_payload_mtu": required_underlay_l2_payload_mtu,
            "required_underlay_eth_mtu": required_underlay_eth_mtu,
            "underlay_ip_deficit_bytes": underlay_ip_deficit_bytes,
            "underlay_headroom_bytes": underlay_headroom_bytes,
            "max_safe_inner_ip_mtu": max_safe_inner_ip_mtu,
        },
        "pmtud_and_mss": {
            "pmtud_blackhole_risk": pmtud_blackhole_risk,
            "standard_inner_tcp_mss": standard_inner_tcp_mss,
            "recommended_tcp_mss": recommended_tcp_mss,
            "mss_clamping_required": mss_clamping_required,
        },
    }


def evaluate_vxlan_mtu(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate single-profile or multi-scenario VXLAN MTU payload."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    if "scenarios" in data:
        raw_scenarios = data["scenarios"]
        if not isinstance(raw_scenarios, list) or not raw_scenarios:
            raise ValueError("'scenarios' must be a non-empty list of profile objects.")
        results = [calculate_vxlan_profile(item) for item in raw_scenarios]
    else:
        results = [calculate_vxlan_profile(data)]

    statuses = [r["status"] for r in results]
    if "FAIL" in statuses:
        overall_status = "FAIL"
    elif "WARN" in statuses:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return {
        "tool": "evpn-mtu-calculator",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": overall_status,
        "summary": {
            "profiles_evaluated": len(results),
            "pass_count": sum(1 for s in statuses if s == "PASS"),
            "warn_count": sum(1 for s in statuses if s == "WARN"),
            "fail_count": sum(1 for s in statuses if s == "FAIL"),
        },
        "profiles": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN VXLAN MTU & TCP MSS Calculator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VXLAN MTU input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_vxlan_mtu(data)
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
