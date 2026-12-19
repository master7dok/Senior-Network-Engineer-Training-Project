#!/usr/bin/env python3
"""Offline SD-Access LISP Map-Cache and Map-Server Database Analyzer.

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
import sys
from collections import defaultdict
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    instance_id: int | None
    eid: str
    rloc: str
    message: str


def _valid_ip_or_prefix(value: str) -> str:
    """Normalize an IPv4/IPv6 address or prefix string."""
    if "/" in value:
        return str(ipaddress.ip_network(value, strict=False))
    return str(ipaddress.ip_address(value))


def _valid_ip(value: str) -> str:
    return str(ipaddress.ip_address(value))


def _load_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        raise FileNotFoundError(f"Input file not found: {path}")
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except json.JSONDecodeError as exc:
        raise ValueError(f"Malformed JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Root JSON payload must be an object.")
    return data


def analyze_lisp_data(data: dict[str, Any]) -> dict[str, Any]:
    """Analyze synthetic LISP control-plane database, map-cache, and endpoints."""
    required_keys = ("control_plane_registrations", "map_cache_entries")
    for key in required_keys:
        if key not in data or not isinstance(data[key], list):
            raise ValueError(f"Missing or invalid list field: '{key}'")

    thresholds = data.get("thresholds", {})
    if not isinstance(thresholds, dict):
        raise ValueError("Field 'thresholds' must be an object when present.")
    silent_threshold = int(thresholds.get("silent_host_age_sec", 300))
    stale_roam_grace = int(thresholds.get("stale_roam_grace_sec", 30))

    registrations: list[dict[str, Any]] = data["control_plane_registrations"]
    map_cache: list[dict[str, Any]] = data["map_cache_entries"]
    expected_endpoints: list[dict[str, Any]] = data.get("expected_endpoints", [])
    if not isinstance(expected_endpoints, list):
        raise ValueError("Field 'expected_endpoints' must be a list when present.")

    findings: list[Finding] = []

    # Index registrations by (instance_id, normalized_eid)
    reg_by_eid: dict[tuple[int, str], list[dict[str, Any]]] = defaultdict(list)
    for idx, entry in enumerate(registrations):
        if not isinstance(entry, dict):
            raise ValueError(f"control_plane_registrations[{idx}] must be an object.")
        try:
            iid = int(entry["instance_id"])
            eid = _valid_ip_or_prefix(str(entry["eid"]))
            rloc = _valid_ip(str(entry["rloc"]))
            last_update_epoch = int(entry.get("last_update_epoch", 0))
            last_traffic_age_sec = int(entry.get("last_traffic_age_sec", 0))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid control_plane_registrations[{idx}]: {exc}") from exc

        reg_by_eid[(iid, eid)].append(
            {
                "rloc": rloc,
                "site_role": str(entry.get("site_role", "edge")),
                "anycast": bool(entry.get("anycast", False)),
                "last_update_epoch": last_update_epoch,
                "last_traffic_age_sec": last_traffic_age_sec,
                "packets_in": int(entry.get("packets_in", 0)),
                "packets_out": int(entry.get("packets_out", 0)),
                "state": str(entry.get("state", "registered")).lower(),
            }
        )

        # Silent host detection (registered, no recent traffic / zero inbound packets)
        packets_in = int(entry.get("packets_in", 0))
        if last_traffic_age_sec > silent_threshold and packets_in == 0:
            findings.append(
                Finding(
                    severity="WARN",
                    code="LISP_SILENT_HOST",
                    instance_id=iid,
                    eid=eid,
                    rloc=rloc,
                    message=(
                        f"EID {eid} (IID {iid}) on RLOC {rloc} has been silent for "
                        f"{last_traffic_age_sec}s (threshold {silent_threshold}s) with 0 inbound packets."
                    ),
                )
            )

        if str(entry.get("state", "registered")).lower() in {"expired", "incomplete", "absent"}:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="LISP_REGISTRATION_INVALID_STATE",
                    instance_id=iid,
                    eid=eid,
                    rloc=rloc,
                    message=f"EID {eid} (IID {iid}) on RLOC {rloc} is in invalid state '{entry.get('state')}'.",
                )
            )

    # Detect duplicate EIDs across multiple distinct RLOCs (non-anycast)
    authoritative_rloc: dict[tuple[int, str], tuple[str, int]] = {}
    for (iid, eid), regs in sorted(reg_by_eid.items()):
        distinct_rlocs = sorted({r["rloc"] for r in regs})
        newest = max(regs, key=lambda r: r["last_update_epoch"])
        authoritative_rloc[(iid, eid)] = (newest["rloc"], newest["last_update_epoch"])
        if len(distinct_rlocs) > 1 and not all(r["anycast"] for r in regs):
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="LISP_DUPLICATE_EID_MULTI_RLOC",
                    instance_id=iid,
                    eid=eid,
                    rloc=",".join(distinct_rlocs),
                    message=(
                        f"Non-anycast EID {eid} (IID {iid}) is simultaneously registered "
                        f"across RLOCs {distinct_rlocs}."
                    ),
                )
            )

    # Detect missing registrations (expected active endpoint absent from CP database)
    for idx, ep in enumerate(expected_endpoints):
        if not isinstance(ep, dict):
            raise ValueError(f"expected_endpoints[{idx}] must be an object.")
        try:
            iid = int(ep["instance_id"])
            eid = _valid_ip_or_prefix(str(ep["eid"]))
            attached_rloc = _valid_ip(str(ep["attached_rloc"]))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid expected_endpoints[{idx}]: {exc}") from exc

        regs = reg_by_eid.get((iid, eid), [])
        if not regs:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="LISP_MISSING_REGISTRATION",
                    instance_id=iid,
                    eid=eid,
                    rloc=attached_rloc,
                    message=(
                        f"Active endpoint {eid} (IID {iid}) attached to {attached_rloc} "
                        "is missing from control-plane map-server registrations."
                    ),
                )
            )
        elif attached_rloc not in {r["rloc"] for r in regs}:
            current_rlocs = sorted({r["rloc"] for r in regs})
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="LISP_ROAM_REGISTRATION_MISMATCH",
                    instance_id=iid,
                    eid=eid,
                    rloc=attached_rloc,
                    message=(
                        f"Endpoint {eid} (IID {iid}) is physically attached to {attached_rloc}, "
                        f"but control-plane still registers {current_rlocs}."
                    ),
                )
            )

    # Inspect ITR/Edge map-cache entries for negative replies & stale roamed RLOCs
    negative_reply_count = 0
    stale_roam_count = 0
    for idx, mc in enumerate(map_cache):
        if not isinstance(mc, dict):
            raise ValueError(f"map_cache_entries[{idx}] must be an object.")
        try:
            iid = int(mc["instance_id"])
            eid = _valid_ip_or_prefix(str(mc["eid"]))
            source_node = str(mc.get("node", "unknown-itr"))
            cached_rloc_raw = str(mc.get("cached_rloc", ""))
            action = str(mc.get("action", "encapsulate")).lower()
            cache_age_sec = int(mc.get("cache_age_sec", 0))
            last_update_epoch = int(mc.get("last_update_epoch", 0))
            drop_hits = int(mc.get("drop_hits", 0))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid map_cache_entries[{idx}]: {exc}") from exc

        if action in {"drop", "negative-reply", "no-map-reply", "map-reply-drop"} or (
            drop_hits > 0 and action != "encapsulate"
        ):
            negative_reply_count += 1
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="LISP_NEGATIVE_REPLY_DROP",
                    instance_id=iid,
                    eid=eid,
                    rloc=cached_rloc_raw or "none",
                    message=(
                        f"Node {source_node} has negative map-cache action '{action}' for "
                        f"{eid} (IID {iid}) with {drop_hits} drop hits."
                    ),
                )
            )
            continue

        cached_rloc = _valid_ip(cached_rloc_raw) if cached_rloc_raw else ""
        auth = authoritative_rloc.get((iid, eid))
        if auth and cached_rloc and cached_rloc != auth[0]:
            auth_rloc, auth_epoch = auth
            # Stale if cache predates authoritative registration past grace window
            if (auth_epoch - last_update_epoch) > stale_roam_grace or cache_age_sec > stale_roam_grace:
                # Avoid flagging valid anycast multi-homing
                regs = reg_by_eid.get((iid, eid), [])
                if not all(r["anycast"] for r in regs):
                    stale_roam_count += 1
                    findings.append(
                        Finding(
                            severity="CRITICAL",
                            code="LISP_STALE_ROAMED_RLOC",
                            instance_id=iid,
                            eid=eid,
                            rloc=cached_rloc,
                            message=(
                                f"Node {source_node} caches stale RLOC {cached_rloc} for roamed "
                                f"EID {eid} (IID {iid}); authoritative RLOC is {auth_rloc}."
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
            "registrations_checked": len(registrations),
            "map_cache_entries_checked": len(map_cache),
            "expected_endpoints_checked": len(expected_endpoints),
            "negative_reply_drops": negative_reply_count,
            "stale_roamed_rlocs": stale_roam_count,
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
        f"SD-Access LISP Map-Cache Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Checked: {s['registrations_checked']} registrations, "
            f"{s['map_cache_entries_checked']} map-cache entries, "
            f"{s['expected_endpoints_checked']} expected endpoints | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        iid_str = str(item["instance_id"]) if item["instance_id"] is not None else "n/a"
        lines.append(
            f"  [{item['severity']}] {item['code']} (IID {iid_str}, EID {item['eid']}, "
            f"RLOC {item['rloc']}): {item['message']}"
        )
    if not report["findings"]:
        lines.append("  No anomalies detected.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Analyze synthetic SD-Access LISP map-cache and database JSON."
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
        report = analyze_lisp_data(payload)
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
