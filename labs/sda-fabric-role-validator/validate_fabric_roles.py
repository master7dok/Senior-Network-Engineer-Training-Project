#!/usr/bin/env python3
"""Offline SD-Access Fabric Role & Platform Compatibility Validator.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Note: Platform capability matrix below is a synthetic lab abstraction modeled
after Cisco SD-Access compatibility concepts (not a substitute for checking the
live Cisco SD-Access Hardware/Software Compatibility Matrix for a specific IOS XE release).

Exit codes:
    0: HEALTHY (all roles supported, CP/Border redundancy satisfied, no warnings)
    1: WARN (warnings only, e.g., unknown platform, FIAB scale advisory, eWLC HA advisory)
    2: CRITICAL (unsupported platform/role, single-CP SPOF, missing Border redundancy,
       duplicate hostnames, invalid role name, malformed JSON, missing file, or invalid schema)
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

VALID_ROLES = frozenset({"edge", "control_plane", "border", "fiab", "ewlc", "extended_node"})

# Platform family prefix -> allowed SD-Access roles (longest prefix matched first)
PLATFORM_ROLE_MATRIX: dict[str, frozenset[str]] = {
    "C9200CX": frozenset({"edge", "extended_node"}),
    "C9200L": frozenset({"edge", "extended_node"}),
    "C9200": frozenset({"edge", "extended_node"}),
    "IE-3400": frozenset({"extended_node"}),
    "IE-3300": frozenset({"extended_node"}),
    "C9300X": frozenset({"edge", "control_plane", "border", "fiab", "ewlc"}),
    "C9300L": frozenset({"edge", "control_plane", "border", "fiab", "ewlc"}),
    "C9300": frozenset({"edge", "control_plane", "border", "fiab", "ewlc"}),
    "C9400": frozenset({"edge", "control_plane", "border", "ewlc"}),
    "C9500X": frozenset({"edge", "control_plane", "border"}),
    "C9500": frozenset({"edge", "control_plane", "border", "ewlc"}),
    "C9600": frozenset({"edge", "control_plane", "border"}),
    "C9800": frozenset({"ewlc"}),
}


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


def _lookup_platform(platform: str) -> tuple[str | None, frozenset[str] | None]:
    normalized = platform.strip().upper()
    for prefix in sorted(PLATFORM_ROLE_MATRIX.keys(), key=len, reverse=True):
        if normalized.startswith(prefix):
            return prefix, PLATFORM_ROLE_MATRIX[prefix]
    return None, None


def validate_fabric_roles(data: dict[str, Any]) -> dict[str, Any]:
    """Validate SD-Access node platforms, roles, and per-site CP/Border redundancy."""
    nodes = data.get("nodes")
    if not isinstance(nodes, list) or not nodes:
        raise ValueError("Missing or empty list field: 'nodes'")

    sites_meta = data.get("sites", {})
    if not isinstance(sites_meta, dict):
        raise ValueError("Field 'sites' must be an object when present.")

    findings: list[Finding] = []
    seen_hostnames: set[str] = set()
    site_roles: dict[str, dict[str, list[str]]] = defaultdict(lambda: defaultdict(list))

    for idx, node in enumerate(nodes):
        if not isinstance(node, dict):
            raise ValueError(f"nodes[{idx}] must be an object.")
        try:
            hostname = str(node["hostname"]).strip()
            site = str(node["site"]).strip()
            platform = str(node["platform"]).strip()
            roles_raw = node["roles"]
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid nodes[{idx}]: {exc}") from exc

        if not hostname or not site:
            raise ValueError(f"nodes[{idx}] requires non-empty 'hostname' and 'site'.")
        if not isinstance(roles_raw, list) or not roles_raw:
            raise ValueError(f"nodes[{idx}].roles must be a non-empty list.")

        if hostname in seen_hostnames:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ROLE_DUPLICATE_HOSTNAME",
                    scope=hostname,
                    message=f"Duplicate node hostname '{hostname}' detected in fabric inventory.",
                )
            )
        seen_hostnames.add(hostname)

        family, allowed_roles = _lookup_platform(platform)
        if family is None or allowed_roles is None:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ROLE_UNKNOWN_PLATFORM",
                    scope=hostname,
                    message=(
                        f"Node {hostname} uses platform '{platform}' not present in the local "
                        "compatibility matrix; verify manually."
                    ),
                )
            )

        for role_item in roles_raw:
            role = str(role_item).strip().lower()
            if role not in VALID_ROLES:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="ROLE_UNKNOWN_NAME",
                        scope=hostname,
                        message=f"Node {hostname} has invalid fabric role '{role}'.",
                    )
                )
                continue

            # Track role counts per site (FIAB implies edge + control_plane + border on one box)
            if role == "fiab":
                site_roles[site]["fiab"].append(hostname)
                site_roles[site]["edge"].append(hostname)
                site_roles[site]["control_plane"].append(hostname)
                site_roles[site]["border"].append(hostname)
            else:
                site_roles[site][role].append(hostname)

            if allowed_roles is not None and role not in allowed_roles:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="ROLE_UNSUPPORTED_PLATFORM",
                        scope=hostname,
                        message=(
                            f"Node {hostname} ({platform}, family {family}) does not support "
                            f"fabric role '{role}'. Allowed roles: {sorted(allowed_roles)}."
                        ),
                    )
                )

    # Per-site redundancy and scale checks
    site_summaries: list[dict[str, Any]] = []
    for site in sorted(site_roles.keys()):
        counts = {role: len(set(hosts)) for role, hosts in site_roles[site].items()}
        cp_count = counts.get("control_plane", 0)
        border_count = counts.get("border", 0)
        fiab_count = counts.get("fiab", 0)
        ewlc_count = counts.get("ewlc", 0)
        meta = sites_meta.get(site, {}) if isinstance(sites_meta.get(site, {}), dict) else {}
        allow_fiab_single = bool(meta.get("allow_single_fiab", False))
        endpoint_count = int(meta.get("endpoint_count", 0))
        ap_count = int(meta.get("ap_count", 0))

        is_fiab_only_ok = fiab_count >= 1 and allow_fiab_single

        if cp_count == 0:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ROLE_NO_CONTROL_PLANE",
                    scope=site,
                    message=f"Site '{site}' has no Control Plane node assigned.",
                )
            )
        elif cp_count == 1 and not is_fiab_only_ok:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ROLE_SINGLE_CP_SPOF",
                    scope=site,
                    message=(
                        f"Site '{site}' has only 1 Control Plane node "
                        f"({sorted(set(site_roles[site]['control_plane']))}) — single point of failure."
                    ),
                )
            )

        if border_count == 0:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ROLE_NO_BORDER",
                    scope=site,
                    message=f"Site '{site}' has no Border node assigned.",
                )
            )
        elif border_count == 1 and not is_fiab_only_ok:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="ROLE_MISSING_BORDER_REDUNDANCY",
                    scope=site,
                    message=(
                        f"Site '{site}' has only 1 Border node "
                        f"({sorted(set(site_roles[site]['border']))}) — missing Border redundancy."
                    ),
                )
            )

        if fiab_count >= 1 and endpoint_count > 1000:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ROLE_FIAB_SCALE_ADVISORY",
                    scope=site,
                    message=(
                        f"Site '{site}' uses FIAB with {endpoint_count} endpoints (>1000 lab advisory threshold); "
                        "consider dedicated CP/Border nodes."
                    ),
                )
            )

        if ewlc_count == 1 and ap_count >= 200:
            findings.append(
                Finding(
                    severity="WARN",
                    code="ROLE_EWLC_HA_ADVISORY",
                    scope=site,
                    message=(
                        f"Site '{site}' has {ap_count} APs served by a single eWLC node; "
                        "deploy HA/SSO pair for resilience."
                    ),
                )
            )

        site_summaries.append(
            {
                "site": site,
                "edge_count": counts.get("edge", 0),
                "control_plane_count": cp_count,
                "border_count": border_count,
                "fiab_count": fiab_count,
                "ewlc_count": ewlc_count,
                "extended_node_count": counts.get("extended_node", 0),
            }
        )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-fabric")),
        "status": status,
        "summary": {
            "nodes_checked": len(nodes),
            "sites_checked": len(site_summaries),
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "site_summaries": site_summaries,
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    return 2 if status == "CRITICAL" else (1 if status == "WARN" else 0)


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access Fabric Role Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['nodes_checked']} nodes across {s['sites_checked']} site(s) | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for st in report["site_summaries"]:
        lines.append(
            f"  Site {st['site']}: Edge={st['edge_count']} CP={st['control_plane_count']} "
            f"Border={st['border_count']} FIAB={st['fiab_count']} eWLC={st['ewlc_count']} "
            f"Ext={st['extended_node_count']}"
        )
    for item in report["findings"]:
        lines.append(f"  [{item['severity']}] {item['code']} ({item['scope']}): {item['message']}")
    if not report["findings"]:
        lines.append("  All platform roles and redundancy requirements pass.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Validate SD-Access hardware platforms vs assigned fabric roles."
    )
    parser.add_argument("--input", type=Path, default=default_input, help="Path to input JSON file.")
    parser.add_argument("--format", choices=("text", "json"), default="text", help="Output format.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = validate_fabric_roles(payload)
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
