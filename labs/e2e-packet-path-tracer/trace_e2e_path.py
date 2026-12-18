#!/usr/bin/env python3
"""Deterministic End-to-End Hybrid Packet Path Tracer (MTU/MSS, TGW Appliance Mode, F5 SNAT, Cilium rp_filter)."""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True


@dataclass
class HopEvent:
    hop: str
    status: str  # OK | WARN | DROP
    code: str
    detail: str


def trace_path(doc: dict[str, Any]) -> list[HopEvent]:
    """Trace packet hops evaluating MTU/MSS clamping, NAT symmetry, Anycast ECMP, and Cilium eBPF state."""
    events: list[HopEvent] = []
    min_mss = 1460

    for step in doc.get("hops", []):
        name = str(step.get("name", "hop"))
        kind = str(step.get("kind", "l3"))
        link_mtu = int(step.get("mtu", 1500))
        tcp_mss_clamp = step.get("tcp_mss_clamp")
        effective_max_mss = link_mtu - 40
        if tcp_mss_clamp is not None:
            min_mss = min(min_mss, int(tcp_mss_clamp))

        if kind in {"ipsec_sdwan", "gre_tunnel"} and effective_max_mss < min_mss and step.get("pmtud_blocked", True):
            events.append(
                HopEvent(
                    name,
                    "DROP",
                    "PMTUD_BLACKHOLE_MISSING_MSS_CLAMP",
                    f"Tunnel MTU {link_mtu} supports max MSS {effective_max_mss}, but active TCP MSS {min_mss} lacks adjust-mss clamping.",
                )
            )
            continue

        if kind == "aws_tgw_inspection" and step.get("multi_az", True) and not step.get("appliance_mode", False):
            events.append(
                HopEvent(
                    name,
                    "DROP",
                    "AWS_TGW_ASYMMETRIC_AZ_DROP",
                    "Multi-AZ TGW Inspection VPC lacks ApplianceModeSupport=enable (~50% cross-AZ SYN-ACK drop).",
                )
            )
            continue

        if kind == "f5_ltm" and step.get("topology") == "one-arm" and step.get("snat") in {None, "none"} and not step.get("f5_is_default_gw", False):
            events.append(
                HopEvent(
                    name,
                    "DROP",
                    "F5_ONEARM_TRIANGLE_DROP",
                    "One-arm F5 VS lacks SNAT AutoMap/Pool while pool servers route replies directly to core gateway.",
                )
            )
            continue

        if kind == "anycast_ecmp" and step.get("ecmp_hash") == "per-packet" and step.get("protocol") == "TCP/53":
            events.append(
                HopEvent(
                    name,
                    "DROP",
                    "ANYCAST_PER_PACKET_ECMP_SPLIT",
                    "Per-packet ECMP splits TCP/53 segments across distinct Anycast DDI members causing TCP RST.",
                )
            )
            continue

        if kind == "cilium_worker":
            if int(step.get("rp_filter", 2)) == 1:
                events.append(
                    HopEvent(
                        name,
                        "DROP",
                        "CILIUM_STRICT_RP_FILTER_DROP",
                        "Worker node sysctl rp_filter=1 drops asymmetric inter-rack native-routed Cilium packets.",
                    )
                )
                continue
            if step.get("service_etp") == "Cluster":
                events.append(
                    HopEvent(
                        name,
                        "WARN",
                        "ETP_CLUSTER_HIDES_CLIENT_IP",
                        "externalTrafficPolicy: Cluster performs cross-node SNAT hiding real caller IP.",
                    )
                )
                continue

        events.append(HopEvent(name, "OK", "FORWARDED", f"Hop '{name}' ({kind}) forwarded cleanly (MTU {link_mtu})."))

    return events


def exit_code_for(events: list[HopEvent]) -> int:
    if any(e.status == "DROP" for e in events):
        return 2
    if any(e.status == "WARN" for e in events):
        return 1
    return 0


def format_report(events: list[HopEvent], fmt: str) -> str:
    code = exit_code_for(events)
    payload = {
        "status": {0: "PASS", 1: "WARN", 2: "DROP"}[code],
        "drops": sum(1 for e in events if e.status == "DROP"),
        "warnings": sum(1 for e in events if e.status == "WARN"),
        "hops": [asdict(e) for e in events],
    }
    if fmt == "json":
        return json.dumps(payload, indent=2)
    lines = [f"# End-to-End Packet Path Trace — {payload['status']}"]
    for idx, e in enumerate(events, start=1):
        lines.append(f"{idx}. **[{e.status}] {e.hop}** (`{e.code}`): {e.detail}")
    return "\n".join(lines)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Trace end-to-end hybrid and K8s packet forwarding paths offline.")
    parser.add_argument("input", nargs="?", default=str(Path(__file__).with_name("hybrid_topology.json")))
    parser.add_argument("--format", choices=("md", "json"), default="md")
    args = parser.parse_args(argv)
    events = trace_path(json.loads(Path(args.input).read_text(encoding="utf-8")))
    print(format_report(events, args.format))
    return exit_code_for(events)


if __name__ == "__main__":
    raise SystemExit(main())
