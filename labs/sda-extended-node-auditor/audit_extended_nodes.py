#!/usr/bin/env python3
"""Offline SD-Access Industrial IE-3400 Extended Node Auditor.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (no WARN or CRITICAL findings)
    1: WARN (warning findings only, no CRITICAL findings)
    2: CRITICAL (critical findings, missing file, malformed JSON, or invalid schema)
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

SUPPORTED_MODELS_PREFIXES = ("IE-3400", "IE-3300", "IE-9320", "C9300", "C9200")


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    node: str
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


def _int_set(values: Any, field_name: str) -> set[int]:
    if not isinstance(values, list):
        raise ValueError(f"{field_name} must be a list of VLAN IDs")
    out: set[int] = set()
    for v in values:
        if isinstance(v, bool) or not isinstance(v, int) or not (1 <= v <= 4094):
            raise ValueError(f"Invalid VLAN ID '{v}' in {field_name}")
        out.add(v)
    return out


def audit_extended_nodes(data: dict[str, Any]) -> dict[str, Any]:
    """Audit IE-3400 Extended Nodes, parent Edge bindings, trunks, REP rings, PoE, and safety PLCs."""
    for key in ("parent_edges", "extended_nodes"):
        if key not in data or not isinstance(data[key], list):
            raise ValueError(f"Missing or invalid list field: '{key}'")

    thresholds = data.get("thresholds", {})
    if not isinstance(thresholds, dict):
        raise ValueError("Field 'thresholds' must be an object when present.")
    poe_warn_pct = float(thresholds.get("poe_warn_pct", 80.0))

    findings: list[Finding] = []

    # 1. Index parent Fabric Edge nodes
    parents: dict[str, dict[str, Any]] = {}
    for idx, edge in enumerate(data["parent_edges"]):
        if not isinstance(edge, dict):
            raise ValueError(f"parent_edges[{idx}] must be an object.")
        try:
            node = str(edge["node"]).strip()
            if not node:
                raise ValueError("node must be non-empty")
            permitted = _int_set(edge.get("permitted_vlans", []), f"parent_edges[{idx}].permitted_vlans")
            bound_children = {
                str(c).strip() for c in edge.get("bound_extended_nodes", []) if str(c).strip()
            }
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid parent_edges[{idx}]: {exc}") from exc
        parents[node] = {"permitted_vlans": permitted, "bound_extended_nodes": bound_children}

    # 2. Audit each Extended Node
    rep_segments: dict[int, list[dict[str, Any]]] = defaultdict(list)
    safety_plc_count = 0
    safety_violations = 0

    for idx, ext in enumerate(data["extended_nodes"]):
        if not isinstance(ext, dict):
            raise ValueError(f"extended_nodes[{idx}] must be an object.")
        try:
            node = str(ext["node"]).strip()
            model = str(ext.get("model", "")).strip()
            parent_edge = str(ext["parent_edge"]).strip()
            if not node or not parent_edge:
                raise ValueError("node and parent_edge must be non-empty")
            uplink_vlans = _int_set(ext.get("uplink_trunk_vlans", []), f"extended_nodes[{idx}].uplink_trunk_vlans")
            poe_budget = float(ext["poe_budget_watts"])
            poe_drawn = float(ext["poe_drawn_watts"])
            if poe_budget < 0 or poe_drawn < 0:
                raise ValueError("PoE watt values must be non-negative")
            install_mode = bool(ext.get("ios_xe_install_mode", True))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid extended_nodes[{idx}]: {exc}") from exc

        if model and not model.upper().startswith(SUPPORTED_MODELS_PREFIXES):
            findings.append(
                Finding(
                    severity="WARN",
                    code="EXTENDED_NODE_UNSUPPORTED_MODEL",
                    node=node,
                    scope=model,
                    message=f"Model '{model}' is not in supported Extended Node prefixes.",
                )
            )

        if not install_mode:
            findings.append(
                Finding(
                    severity="WARN",
                    code="EXTENDED_NODE_BUNDLE_MODE",
                    node=node,
                    scope="IOS-XE",
                    message=f"{node} is not running IOS-XE Install mode (recommended for SD-Access).",
                )
            )

        # Parent Fabric Edge binding & trunk VLAN consistency
        parent = parents.get(parent_edge)
        if parent is None:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="EXTENDED_NODE_MISSING_PARENT_BINDING",
                    node=node,
                    scope=parent_edge,
                    message=f"Extended Node {node} references unknown parent Fabric Edge '{parent_edge}'.",
                )
            )
        else:
            if node not in parent["bound_extended_nodes"]:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="EXTENDED_NODE_MISSING_PARENT_BINDING",
                        node=node,
                        scope=parent_edge,
                        message=(
                            f"Parent Fabric Edge '{parent_edge}' does not list Extended Node "
                            f"'{node}' in bound_extended_nodes."
                        ),
                    )
                )
            extra_vlans = sorted(uplink_vlans - parent["permitted_vlans"])
            if extra_vlans:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="EXTENDED_NODE_TRUNK_VLAN_MISMATCH",
                        node=node,
                        scope=f"VLANs {extra_vlans}",
                        message=(
                            f"{node} uplink trunk carries VLANs {extra_vlans} not permitted on "
                            f"parent Fabric Edge '{parent_edge}'."
                        ),
                    )
                )

        # PoE budget limits
        if poe_budget > 0:
            util_pct = (poe_drawn / poe_budget) * 100.0
            if poe_drawn > poe_budget:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="EXTENDED_NODE_POE_OVER_BUDGET",
                        node=node,
                        scope=f"{poe_drawn:.1f}W/{poe_budget:.1f}W",
                        message=(
                            f"{node} PoE draw {poe_drawn:.1f}W exceeds budget {poe_budget:.1f}W "
                            f"({util_pct:.1f}%)."
                        ),
                    )
                )
            elif util_pct >= poe_warn_pct:
                findings.append(
                    Finding(
                        severity="WARN",
                        code="EXTENDED_NODE_POE_HIGH_UTIL",
                        node=node,
                        scope=f"{poe_drawn:.1f}W/{poe_budget:.1f}W",
                        message=(
                            f"{node} PoE utilization {util_pct:.1f}% meets/exceeds warning "
                            f"threshold {poe_warn_pct:.1f}%."
                        ),
                    )
                )
        elif poe_drawn > 0:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="EXTENDED_NODE_POE_OVER_BUDGET",
                    node=node,
                    scope=f"{poe_drawn:.1f}W/0.0W",
                    message=f"{node} draws {poe_drawn:.1f}W PoE with 0W configured budget.",
                )
            )

        # REP ring membership capture
        rep = ext.get("rep")
        if rep is not None:
            if not isinstance(rep, dict):
                raise ValueError(f"extended_nodes[{idx}].rep must be an object.")
            seg_raw = rep.get("segment_id")
            if seg_raw is None or isinstance(seg_raw, bool) or not isinstance(seg_raw, int) or seg_raw <= 0:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="REP_SEGMENT_INVALID",
                        node=node,
                        scope="REP",
                        message=f"{node} has missing or invalid REP segment_id '{seg_raw}'.",
                    )
                )
            else:
                rep_segments[seg_raw].append(
                    {
                        "node": node,
                        "ring_state": str(rep.get("ring_state", "unknown")).strip().lower(),
                        "alt_port_present": bool(rep.get("alt_port_present", False)),
                        "edge_role": bool(rep.get("edge_role", False)),
                        "expected_parent": parent_edge,
                    }
                )

        # Safety-PLC wired-only policy compliance
        endpoints = ext.get("connected_endpoints", [])
        if not isinstance(endpoints, list):
            raise ValueError(f"extended_nodes[{idx}].connected_endpoints must be a list.")
        for e_idx, ep in enumerate(endpoints):
            if not isinstance(ep, dict):
                raise ValueError(f"extended_nodes[{idx}].connected_endpoints[{e_idx}] must be an object.")
            if not bool(ep.get("safety_plc", False)):
                continue
            safety_plc_count += 1
            ep_name = str(ep.get("name", f"endpoint-{e_idx}"))
            wired_only = bool(ep.get("wired_only", False))
            wireless_allowed = bool(ep.get("wireless_allowed", False))
            vlan = ep.get("vlan")
            reasons: list[str] = []
            if not wired_only:
                reasons.append("wired_only=false")
            if wireless_allowed:
                reasons.append("wireless_allowed=true")
            if vlan is not None and isinstance(vlan, int) and vlan not in uplink_vlans:
                reasons.append(f"vlan {vlan} missing on uplink trunk")
            if reasons:
                safety_violations += 1
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="SAFETY_PLC_WIRED_POLICY_VIOLATION",
                        node=node,
                        scope=ep_name,
                        message=(
                            f"Safety PLC '{ep_name}' on {node} violates wired-only OT policy: "
                            f"{', '.join(reasons)}."
                        ),
                    )
                )

    # 3. Validate REP ring integrity across segments
    for seg_id in sorted(rep_segments):
        members = rep_segments[seg_id]
        nodes_str = ",".join(m["node"] for m in members)
        alt_count = sum(1 for m in members if m["alt_port_present"])
        open_nodes = [m["node"] for m in members if m["ring_state"] != "closed"]
        parent_set = {m["expected_parent"] for m in members}

        if open_nodes:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="REP_RING_OPEN",
                    node=",".join(open_nodes),
                    scope=f"REP Segment {seg_id}",
                    message=f"REP segment {seg_id} reports non-closed state on {open_nodes}.",
                )
            )
        if len(members) >= 2 and alt_count == 0:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="REP_NO_ALT_PORT",
                    node=nodes_str,
                    scope=f"REP Segment {seg_id}",
                    message=f"REP segment {seg_id} has no ALT blocking port (loop risk).",
                )
            )
        elif alt_count > 1:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="REP_MULTIPLE_ALT_PORTS",
                    node=nodes_str,
                    scope=f"REP Segment {seg_id}",
                    message=(
                        f"REP segment {seg_id} has {alt_count} ALT ports (expected exactly 1; "
                        "check for segmented ring or link failure)."
                    ),
                )
            )
        if len(parent_set) > 1:
            findings.append(
                Finding(
                    severity="WARN",
                    code="REP_MULTI_PARENT_SEGMENT",
                    node=nodes_str,
                    scope=f"REP Segment {seg_id}",
                    message=(
                        f"REP segment {seg_id} spans multiple parent Fabric Edges "
                        f"{sorted(parent_set)}; verify dual-homing design."
                    ),
                )
            )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "site_name": str(data.get("site_name", "unnamed-ot-site")),
        "status": status,
        "summary": {
            "parent_edges_checked": len(parents),
            "extended_nodes_checked": len(data["extended_nodes"]),
            "rep_segments_checked": len(rep_segments),
            "safety_plcs_checked": safety_plc_count,
            "safety_policy_violations": safety_violations,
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
        f"SD-Access Extended Node Audit: {report['site_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['parent_edges_checked']} parent edges, {s['extended_nodes_checked']} extended nodes, "
            f"{s['rep_segments_checked']} REP segments, {s['safety_plcs_checked']} safety PLCs | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        lines.append(
            f"  [{item['severity']}] {item['code']} ({item['node']}, {item['scope']}): "
            f"{item['message']}"
        )
    if not report["findings"]:
        lines.append("  All Extended Nodes and safety-PLC policies are compliant.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Audit synthetic IE-3400 SD-Access Extended Nodes."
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
        report = audit_extended_nodes(payload)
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
