#!/usr/bin/env python3
"""Offline Fail-Safe 15-Gate Brownfield-to-SD-Access Migration Readiness Engine.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Fail-closed guarantees:
- Zero hardcoded PASS values. Missing, null, empty, or unknown gates become NOT_CHECKED.
- Evidence older than max_evidence_age_days becomes STALE and blocks GO decisions.
- Future-skewed timestamps (>1 day ahead of as_of_utc) become REQUIRES_REVIEW.
- NOT_APPLICABLE is accepted ONLY for optional domain gates when explicitly disabled.

Gate statuses (6):
    NOT_CHECKED | PASS | FAIL | NOT_APPLICABLE | STALE | REQUIRES_REVIEW

Site decisions (7):
    GO_PILOT | GO_WAVE | CONDITIONAL_GO | HOLD_STALE_EVIDENCE |
    HOLD_PENDING_EVIDENCE | HOLD_REVIEW | NO_GO

Exit codes:
    0: All evaluated sites are GO_PILOT or GO_WAVE
    1: No NO_GO sites, but at least one CONDITIONAL_GO or HOLD_* site
    2: At least one NO_GO site, missing file, malformed JSON, or invalid schema
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import Counter
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

GATE_STATUSES = (
    "NOT_CHECKED",
    "PASS",
    "FAIL",
    "NOT_APPLICABLE",
    "STALE",
    "REQUIRES_REVIEW",
)
VALID_STATUS_SET = frozenset(GATE_STATUSES)

DECISIONS = (
    "GO_PILOT",
    "GO_WAVE",
    "CONDITIONAL_GO",
    "HOLD_STALE_EVIDENCE",
    "HOLD_PENDING_EVIDENCE",
    "HOLD_REVIEW",
    "NO_GO",
)

# 15 Brownfield-to-SD-Access readiness gates: (gate_id, description, optional_flag_field_or_None, mandatory_blocker)
GATES: tuple[tuple[str, str, str | None, bool], ...] = (
    ("G01_HARDWARE_COMPATIBILITY", "Catalyst 9k platform & DNA Advantage license check", None, True),
    ("G02_IOSXE_INSTALL_MODE", "Recommended IOS-XE release in Install Mode & flash headroom", None, True),
    ("G03_UNDERLAY_MTU_9100", "End-to-end Jumbo MTU >= 9100 across underlay transit links", None, True),
    ("G04_UNDERLAY_ROUTING_CONVERGENCE", "IS-IS/OSPF/eBGP underlay health & Loopback0 reachability", None, True),
    ("G05_CONTROL_PLANE_REDUNDANCY", "Dual Control-Plane nodes & LISP/EVPN design verified", None, True),
    ("G06_BORDER_FUSION_HANDOFF", "Dual Border VRF-Lite & Fusion eBGP handoff verified", None, True),
    ("G07_CATALYST_CENTER_HA", "3-node Catalyst Center cluster health & verified backup", None, True),
    ("G08_ISE_INTEGRATION_PXGRID", "ISE PAN/PSN HA, pxGrid v2, RADIUS/TACACS+ reachability", None, True),
    ("G09_IP_POOL_ANYCAST_PLAN", "RFC 1918 IP pools, Anycast GW plan & zero overlaps", None, True),
    ("G10_DHCP_DNS_NTP_PTP", "DHCP relays, DNS, NTP stratum sync reachable from VNs", None, True),
    ("G11_WIRELESS_FABRIC_READINESS", "WLC 9800 compatibility & Fabric Wireless AP plan", "has_wireless", False),
    ("G12_EXTENDED_NODE_OT_PLAN", "IE-3400 REP ring & safety-PLC wired-only OT plan", "has_ot_extended_nodes", False),
    ("G13_NAC_MIGRATION_STAGE", "Profiling, Monitor->Low-Impact staging & Critical-Auth verified", None, False),
    ("G14_ROLLBACK_CONTAINMENT_PLAN", "L2/L3 coexistence border rollback tested & window approved", None, True),
    ("G15_OPERATIONS_HANDOFF_P1_CLEAR", "No active P1/P2 incidents, NOC runbooks & canary verified", None, False),
)


@dataclass(frozen=True)
class GateEvaluation:
    gate_id: str
    status: str
    mandatory: bool
    evidence_age_days: float | None
    note: str


def _parse_iso(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value.strip():
        return None
    text = value.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(text)
    except ValueError:
        return None
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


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


def _evaluate_gate(
    gate_id: str,
    optional_flag: str | None,
    mandatory: bool,
    site: dict[str, Any],
    gates_map: dict[str, Any],
    as_of: datetime,
    max_evidence_age_days: int,
) -> GateEvaluation:
    raw = gates_map.get(gate_id)

    # Allow NOT_APPLICABLE only on optional domain gates when explicitly disabled
    domain_enabled = True
    if optional_flag is not None:
        flag_val = site.get(optional_flag)
        if flag_val is False:
            domain_enabled = False
            if raw is None or (
                isinstance(raw, dict) and str(raw.get("status", "")).strip().upper() in {"", "NOT_APPLICABLE"}
            ):
                return GateEvaluation(
                    gate_id=gate_id,
                    status="NOT_APPLICABLE",
                    mandatory=mandatory,
                    evidence_age_days=None,
                    note=f"Optional gate disabled ({optional_flag}=false).",
                )

    if not isinstance(raw, dict):
        return GateEvaluation(
            gate_id=gate_id,
            status="NOT_CHECKED",
            mandatory=mandatory,
            evidence_age_days=None,
            note="Missing or non-object gate record (fail-closed).",
        )

    status_raw = raw.get("status")
    if not isinstance(status_raw, str) or not status_raw.strip():
        return GateEvaluation(
            gate_id=gate_id,
            status="NOT_CHECKED",
            mandatory=mandatory,
            evidence_age_days=None,
            note="Missing or empty gate status (fail-closed).",
        )

    status = status_raw.strip().upper()
    note = str(raw.get("note", "")).strip()

    if status not in VALID_STATUS_SET:
        return GateEvaluation(
            gate_id=gate_id,
            status="REQUIRES_REVIEW",
            mandatory=mandatory,
            evidence_age_days=None,
            note=f"Unrecognized gate status '{status_raw}' (fail-closed).",
        )

    if status == "NOT_APPLICABLE":
        if optional_flag is None or domain_enabled:
            return GateEvaluation(
                gate_id=gate_id,
                status="REQUIRES_REVIEW",
                mandatory=mandatory,
                evidence_age_days=None,
                note=f"NOT_APPLICABLE is not allowed unless {optional_flag or 'optional flag'}=false.",
            )
        return GateEvaluation(
            gate_id=gate_id,
            status="NOT_APPLICABLE",
            mandatory=mandatory,
            evidence_age_days=None,
            note=note or f"Optional gate disabled ({optional_flag}=false).",
        )

    if status in {"NOT_CHECKED", "FAIL", "REQUIRES_REVIEW", "STALE"}:
        ev_dt = _parse_iso(raw.get("evidence_timestamp"))
        age_days = round((as_of - ev_dt).total_seconds() / 86400.0, 2) if ev_dt else None
        return GateEvaluation(
            gate_id=gate_id,
            status=status,
            mandatory=mandatory,
            evidence_age_days=age_days,
            note=note or f"Explicit gate status: {status}.",
        )

    # status == "PASS": verify evidence timestamp freshness strictly (fail-closed!)
    ev_dt = _parse_iso(raw.get("evidence_timestamp"))
    if ev_dt is None:
        return GateEvaluation(
            gate_id=gate_id,
            status="NOT_CHECKED",
            mandatory=mandatory,
            evidence_age_days=None,
            note="PASS rejected: missing or invalid evidence_timestamp.",
        )

    raw_age = (as_of - ev_dt).total_seconds() / 86400.0
    age_days = round(raw_age, 2)
    if raw_age < -1.0:
        return GateEvaluation(
            gate_id=gate_id,
            status="REQUIRES_REVIEW",
            mandatory=mandatory,
            evidence_age_days=age_days,
            note=f"PASS rejected: evidence_timestamp is {abs(age_days)}d in the future.",
        )
    if raw_age > max_evidence_age_days:
        return GateEvaluation(
            gate_id=gate_id,
            status="STALE",
            mandatory=mandatory,
            evidence_age_days=age_days,
            note=f"Evidence age {age_days}d exceeds max {max_evidence_age_days}d.",
        )

    return GateEvaluation(
        gate_id=gate_id,
        status="PASS",
        mandatory=mandatory,
        evidence_age_days=age_days,
        note=note or "Verified within freshness window.",
    )


def _decide_site(
    site: dict[str, Any],
    evals: list[GateEvaluation],
    pilot_max_switches: int,
    wave1_max_switches: int,
    wave2_max_switches: int,
) -> tuple[str, str]:
    statuses = [e.status for e in evals]
    has_fail = "FAIL" in statuses
    has_not_checked = "NOT_CHECKED" in statuses
    has_stale = "STALE" in statuses
    review_gates = [e for e in evals if e.status == "REQUIRES_REVIEW"]
    has_mandatory_review = any(e.mandatory for e in review_gates)
    waiver_approved = bool(site.get("waiver_approved", False))
    switch_count = int(site["switch_count"])
    pilot_candidate = bool(site.get("pilot_candidate", False))
    has_ot = bool(site.get("has_ot_extended_nodes", False))

    if has_fail:
        return "NO_GO", "HOLD"
    if has_not_checked:
        return "HOLD_PENDING_EVIDENCE", "HOLD"
    if has_stale:
        return "HOLD_STALE_EVIDENCE", "HOLD"
    if review_gates:
        if not has_mandatory_review and waiver_approved:
            decision = "CONDITIONAL_GO"
        else:
            return "HOLD_REVIEW", "HOLD"
    else:
        if pilot_candidate or switch_count <= pilot_max_switches:
            decision = "GO_PILOT"
        else:
            decision = "GO_WAVE"

    # Multi-site wave sizing (OT sites held out of PILOT into WAVE_2/WAVE_3 for blast-radius control)
    if decision == "GO_PILOT" and not has_ot and switch_count <= pilot_max_switches:
        wave = "PILOT"
    elif switch_count <= wave1_max_switches and not has_ot:
        wave = "WAVE_1"
    elif switch_count <= wave2_max_switches:
        wave = "WAVE_2"
    else:
        wave = "WAVE_3"
    return decision, wave


def assess_sda_migration(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate all sites across 15 Brownfield-to-SD-Access gates and size migration waves."""
    sites_raw = data.get("sites")
    if not isinstance(sites_raw, list) or not sites_raw:
        raise ValueError("Missing or empty list field: 'sites'")

    as_of = _parse_iso(data.get("as_of_utc"))
    if as_of is None:
        raise ValueError("Missing or invalid ISO-8601 timestamp field: 'as_of_utc'")

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("Field 'policy' must be an object when present.")
    max_evidence_age_days = int(policy.get("max_evidence_age_days", 14))
    pilot_max_switches = int(policy.get("pilot_max_switches", 15))
    wave1_max_switches = int(policy.get("wave1_max_switches", 60))
    wave2_max_switches = int(policy.get("wave2_max_switches", 150))
    max_switches_per_wave = int(policy.get("max_switches_per_wave", 250))

    site_results: list[dict[str, Any]] = []
    decision_counts: Counter[str] = Counter()
    gate_status_counts: Counter[str] = Counter()
    wave_totals: dict[str, dict[str, int]] = {}

    for idx, site in enumerate(sites_raw):
        if not isinstance(site, dict):
            raise ValueError(f"sites[{idx}] must be an object.")
        site_id = str(site.get("site_id") or "").strip()
        if not site_id:
            raise ValueError(f"sites[{idx}].site_id is required.")
        region = str(site.get("region") or "UNKNOWN").strip() or "UNKNOWN"
        switch_count = site.get("switch_count")
        endpoint_count = site.get("endpoint_count", 0)
        if isinstance(switch_count, bool) or not isinstance(switch_count, int) or switch_count < 0:
            raise ValueError(f"sites[{idx}].switch_count must be a non-negative integer.")
        if isinstance(endpoint_count, bool) or not isinstance(endpoint_count, int) or endpoint_count < 0:
            raise ValueError(f"sites[{idx}].endpoint_count must be a non-negative integer.")

        gates_map = site.get("gates")
        if gates_map is None:
            gates_map = {}
        elif not isinstance(gates_map, dict):
            raise ValueError(f"sites[{idx}].gates must be an object when present.")

        evals = [
            _evaluate_gate(
                gate_id=gate_id,
                optional_flag=optional_flag,
                mandatory=mandatory,
                site=site,
                gates_map=gates_map,
                as_of=as_of,
                max_evidence_age_days=max_evidence_age_days,
            )
            for gate_id, _desc, optional_flag, mandatory in GATES
        ]

        decision, wave = _decide_site(
            site=site,
            evals=evals,
            pilot_max_switches=pilot_max_switches,
            wave1_max_switches=wave1_max_switches,
            wave2_max_switches=wave2_max_switches,
        )

        sc = Counter(e.status for e in evals)
        for status_key, count in sc.items():
            gate_status_counts[status_key] += count
        decision_counts[decision] += 1

        applicable = len(GATES) - sc.get("NOT_APPLICABLE", 0)
        readiness_pct = round((sc.get("PASS", 0) / applicable) * 100.0, 1) if applicable > 0 else 0.0

        wt = wave_totals.setdefault(wave, {"sites": 0, "switches": 0, "endpoints": 0, "over_cap": 0})
        wt["sites"] += 1
        wt["switches"] += switch_count
        wt["endpoints"] += endpoint_count
        if wave != "HOLD" and wt["switches"] > max_switches_per_wave:
            wt["over_cap"] = 1

        site_results.append(
            {
                "site_id": site_id,
                "region": region,
                "switch_count": switch_count,
                "endpoint_count": endpoint_count,
                "decision": decision,
                "recommended_wave": wave,
                "readiness_score_pct": readiness_pct,
                "gate_counts": {st: sc.get(st, 0) for st in GATE_STATUSES},
                "gates": [asdict(e) for e in evals],
            }
        )

    # Determine overall program status / exit code
    if decision_counts.get("NO_GO", 0) > 0:
        overall_status = "NO_GO"
    elif any(
        decision_counts.get(d, 0) > 0
        for d in ("CONDITIONAL_GO", "HOLD_REVIEW", "HOLD_STALE_EVIDENCE", "HOLD_PENDING_EVIDENCE")
    ):
        overall_status = "HOLD_OR_CONDITIONAL"
    else:
        overall_status = "GO"

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "program_name": str(data.get("program_name", "unnamed-sda-migration")),
        "as_of_utc": as_of.isoformat(),
        "overall_status": overall_status,
        "gate_definitions_count": len(GATES),
        "supported_statuses": list(GATE_STATUSES),
        "supported_decisions": list(DECISIONS),
        "summary": {
            "sites_evaluated": len(site_results),
            "total_switches": sum(s["switch_count"] for s in site_results),
            "total_endpoints": sum(s["endpoint_count"] for s in site_results),
            "decision_counts": {d: decision_counts.get(d, 0) for d in DECISIONS},
            "gate_status_counts": {st: gate_status_counts.get(st, 0) for st in GATE_STATUSES},
        },
        "wave_sizing": {
            wave: {
                "sites": vals["sites"],
                "switches": vals["switches"],
                "endpoints": vals["endpoints"],
                "exceeds_wave_cap": bool(vals["over_cap"]),
            }
            for wave, vals in sorted(wave_totals.items())
        },
        "sites": site_results,
    }


def _exit_code_for_overall(overall: str) -> int:
    if overall == "NO_GO":
        return 2
    if overall == "HOLD_OR_CONDITIONAL":
        return 1
    return 0


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access 15-Gate Migration Readiness: {report['program_name']} [{report['overall_status']}]",
        f"Evidence: {report['evidence_status']} | As-Of: {report['as_of_utc']}",
        (
            f"Sites: {s['sites_evaluated']} | Switches: {s['total_switches']} | "
            f"Endpoints: {s['total_endpoints']}"
        ),
        "Decisions: "
        + ", ".join(f"{k}={v}" for k, v in s["decision_counts"].items() if v > 0),
        "Sites detail:",
    ]
    for site in report["sites"]:
        lines.append(
            f"  - {site['site_id']} ({site['region']}, {site['switch_count']} sw): "
            f"{site['decision']} -> {site['recommended_wave']} ({site['readiness_score_pct']}%)"
        )
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Fail-safe 15-gate Brownfield-to-SD-Access migration readiness evaluator."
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
        report = assess_sda_migration(payload)
    except (FileNotFoundError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.format == "json":
        print(json.dumps(report, indent=2))
    else:
        print(_format_text(report))
    return _exit_code_for_overall(report["overall_status"])


if __name__ == "__main__":
    raise SystemExit(main())
