#!/usr/bin/env python3
"""Offline SD-Access IS-IS Underlay Validator.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (all checks pass)
    1: WARN (warnings only, e.g., BFD disabled, metric-style transition, broadcast type)
    2: CRITICAL (duplicate NET/System-ID/Loopback0, MTU asymmetry, down adjacency,
       narrow metrics, malformed JSON, missing file, or invalid schema)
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

# Matches standard dotted ISO NET: AFI(2 hex).[area 2-24 hex in 4-char groups].sysid(XXXX.XXXX.XXXX).NSEL(2 hex)
NET_RE = re.compile(
    r"^(?P<afi>[0-9a-fA-F]{2})(?:\.(?P<area>[0-9a-fA-F]{4}(?:\.[0-9a-fA-F]{4}){0,5}))?\."
    r"(?P<sysid>[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4})\.(?P<nsel>[0-9a-fA-F]{2})$"
)


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    scope: str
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


def _parse_net(net: str) -> tuple[str, str, str] | None:
    m = NET_RE.match(net.strip())
    if not m:
        return None
    return m.group("afi").lower(), m.group("sysid").lower(), m.group("nsel").lower()


def check_isis_underlay(data: dict[str, Any]) -> dict[str, Any]:
    """Validate IS-IS underlay routers and P2P links for SD-Access readiness."""
    routers = data.get("routers")
    links = data.get("links")
    if not isinstance(routers, list):
        raise ValueError("Missing or invalid list field: 'routers'")
    if not isinstance(links, list):
        raise ValueError("Missing or invalid list field: 'links'")

    min_underlay_mtu = int(data.get("min_underlay_mtu", 9100))
    findings: list[Finding] = []

    net_to_routers: dict[str, list[str]] = defaultdict(list)
    sysid_to_routers: dict[str, list[str]] = defaultdict(list)
    lo0_to_routers: dict[str, list[str]] = defaultdict(list)
    known_routers: set[str] = set()

    for idx, r in enumerate(routers):
        if not isinstance(r, dict):
            raise ValueError(f"routers[{idx}] must be an object.")
        try:
            hostname = str(r["hostname"]).strip()
            net = str(r["net"]).strip()
            loopback0 = str(r["loopback0"]).strip()
            metric_style = str(r.get("metric_style", "wide")).strip().lower()
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid routers[{idx}]: {exc}") from exc

        if not hostname:
            raise ValueError(f"routers[{idx}].hostname cannot be empty.")
        known_routers.add(hostname)

        parsed_net = _parse_net(net)
        if not parsed_net:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_NET_MALFORMED",
                    scope=hostname,
                    message=f"Router {hostname} has malformed IS-IS NET '{net}'.",
                )
            )
        else:
            afi, sysid, nsel = parsed_net
            if nsel != "00":
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="ISIS_NET_INVALID_NSEL",
                        scope=hostname,
                        message=f"Router {hostname} NET '{net}' has NSEL '{nsel}' (must be '00').",
                    )
                )
            if afi != "49":
                findings.append(
                    Finding(
                        severity="WARN",
                        code="ISIS_NON_PRIVATE_AFI",
                        scope=hostname,
                        message=f"Router {hostname} uses AFI '{afi}' instead of standard private AFI '49'.",
                    )
                )
            net_to_routers[net.lower()].append(hostname)
            sysid_to_routers[sysid].append(hostname)

        # Validate Loopback0 /32
        try:
            iface = ipaddress.ip_interface(loopback0)
            if not isinstance(iface.ip, ipaddress.IPv4Address) or iface.network.prefixlen != 32:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="ISIS_LOOPBACK0_NOT_SLASH32",
                        scope=hostname,
                        message=f"Router {hostname} Loopback0 '{loopback0}' must be an IPv4 /32 host address.",
                    )
                )
            lo0_to_routers[str(iface.ip)].append(hostname)
        except ValueError:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_LOOPBACK0_INVALID",
                    scope=hostname,
                    message=f"Router {hostname} Loopback0 '{loopback0}' is not a valid IP address.",
                )
            )

        # Validate metric-style
        if metric_style == "narrow":
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_MISSING_WIDE_METRIC",
                    scope=hostname,
                    message=f"Router {hostname} uses metric-style 'narrow'; SD-Access requires 'wide'.",
                )
            )
        elif metric_style == "transition":
            findings.append(
                Finding(
                    severity="WARN",
                    code="ISIS_METRIC_STYLE_TRANSITION",
                    scope=hostname,
                    message=f"Router {hostname} is still in metric-style 'transition' instead of 'wide'.",
                )
            )
        elif metric_style != "wide":
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_METRIC_STYLE_INVALID",
                    scope=hostname,
                    message=f"Router {hostname} has unknown metric-style '{metric_style}'.",
                )
            )

        if not bool(r.get("loopback0_passive", True)):
            findings.append(
                Finding(
                    severity="WARN",
                    code="ISIS_LOOPBACK0_NOT_PASSIVE",
                    scope=hostname,
                    message=f"Router {hostname} Loopback0 is not marked passive in IS-IS.",
                )
            )

    for net_val, owners in sorted(net_to_routers.items()):
        if len(owners) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_DUPLICATE_NET",
                    scope=",".join(owners),
                    message=f"Duplicate IS-IS NET '{net_val}' configured on routers {owners}.",
                )
            )

    for sysid, owners in sorted(sysid_to_routers.items()):
        if len(owners) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_DUPLICATE_SYSTEM_ID",
                    scope=",".join(owners),
                    message=f"Duplicate IS-IS System-ID '{sysid}' shared by routers {owners}.",
                )
            )

    for lo0_ip, owners in sorted(lo0_to_routers.items()):
        if len(owners) > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_DUPLICATE_LOOPBACK0",
                    scope=",".join(owners),
                    message=f"Duplicate Loopback0 /32 '{lo0_ip}' assigned to routers {owners}.",
                )
            )

    for idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise ValueError(f"links[{idx}] must be an object.")
        try:
            link_id = str(link["link_id"])
            a_node = str(link["a_node"])
            b_node = str(link["b_node"])
            a_mtu = int(link["a_mtu"])
            b_mtu = int(link["b_mtu"])
            adjacency_state = str(link.get("adjacency_state", "Down")).strip().lower()
            network_type = str(link.get("network_type", "point-to-point")).strip().lower()
            bfd_enabled = bool(link.get("bfd_enabled", False))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid links[{idx}]: {exc}") from exc

        for endpoint in (a_node, b_node):
            if endpoint not in known_routers:
                findings.append(
                    Finding(
                        severity="WARN",
                        code="ISIS_LINK_UNKNOWN_ROUTER",
                        scope=link_id,
                        message=f"Link {link_id} references router '{endpoint}' not listed in routers[].",
                    )
                )

        if a_mtu != b_mtu:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_P2P_MTU_ASYMMETRY",
                    scope=link_id,
                    message=f"Link {link_id} ({a_node}<->{b_node}) MTU mismatch: {a_mtu}B vs {b_mtu}B.",
                )
            )
        elif a_mtu < min_underlay_mtu:
            sev = "CRITICAL" if a_mtu < 1550 else "WARN"
            findings.append(
                Finding(
                    severity=sev,
                    code="ISIS_P2P_MTU_BELOW_MIN",
                    scope=link_id,
                    message=(
                        f"Link {link_id} ({a_node}<->{b_node}) MTU {a_mtu}B is below "
                        f"SD-Access target {min_underlay_mtu}B."
                    ),
                )
            )

        if adjacency_state != "up":
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ISIS_ADJACENCY_NOT_UP",
                    scope=link_id,
                    message=(
                        f"Link {link_id} ({a_node}<->{b_node}) IS-IS adjacency state is "
                        f"'{link.get('adjacency_state')}' (expected 'Up')."
                    ),
                )
            )

        if network_type != "point-to-point":
            findings.append(
                Finding(
                    severity="WARN",
                    code="ISIS_LINK_NOT_P2P",
                    scope=link_id,
                    message=(
                        f"Link {link_id} ({a_node}<->{b_node}) uses network_type '{network_type}' "
                        "(recommended 'point-to-point' to skip DIS election)."
                    ),
                )
            )

        if not bfd_enabled:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ISIS_BFD_DISABLED",
                    scope=link_id,
                    message=f"Link {link_id} ({a_node}<->{b_node}) does not have BFD enabled for fast convergence.",
                )
            )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-underlay")),
        "status": status,
        "summary": {
            "routers_checked": len(routers),
            "links_checked": len(links),
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    return 2 if status == "CRITICAL" else (1 if status == "WARN" else 0)


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access IS-IS Underlay Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['routers_checked']} routers, {s['links_checked']} P2P links | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        lines.append(f"  [{item['severity']}] {item['code']} ({item['scope']}): {item['message']}")
    if not report["findings"]:
        lines.append("  No anomalies detected.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(description="Validate synthetic SD-Access IS-IS underlay JSON.")
    parser.add_argument("--input", type=Path, default=default_input, help="Path to input JSON file.")
    parser.add_argument("--format", choices=("text", "json"), default="text", help="Output format.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = check_isis_underlay(payload)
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
