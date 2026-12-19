#!/usr/bin/env python3
"""Fail-safe 50-site Cisco-to-Aruba wireless migration readiness gate.

Enforces strict fail-closed semantics: missing, null, unknown, or stale evidence
NEVER passes a site readiness gate. Pure Python stdlib only; zero network calls.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")

REQUIRED_BOOL_GATES = (
    "rf_survey_signed",
    "poe_budget_verified",
    "vlan_dhcp_verified",
    "nac_radius_verified",
    "aruba_central_staged",
    "rollback_plan_tested",
    "change_window_approved",
)


@dataclass(frozen=True)
class SiteDecision:
    site_id: str
    region: str
    ap_count: int
    decision: str  # GO | NO_GO | BLOCKED_MISSING_EVIDENCE
    recommended_wave: str  # WAVE_1 | WAVE_2 | HOLD
    passed_gates: int
    total_gates: int
    readiness_score_pct: float
    missing_evidence: list[str]
    failed_gates: list[str]
    evidence_age_days: float | None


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


def evaluate_site(
    site: dict[str, Any],
    idx: int,
    as_of: datetime,
    max_evidence_age_days: int,
    min_cable_pct: float,
) -> SiteDecision:
    if not isinstance(site, dict):
        raise ValueError(f"sites[{idx}] must be an object")
    site_id = str(site.get("site_id") or "").strip()
    if not site_id:
        raise ValueError(f"sites[{idx}].site_id is required")
    region = str(site.get("region") or "UNKNOWN").strip() or "UNKNOWN"
    ap_count = site.get("ap_count")
    if isinstance(ap_count, bool) or not isinstance(ap_count, int) or ap_count < 0:
        raise ValueError(f"sites[{idx}].ap_count must be a non-negative integer")

    missing: list[str] = []
    failed: list[str] = []
    passed = 0
    total_gates = len(REQUIRED_BOOL_GATES) + 4  # firmware, cable_pct, active_p1, evidence_timestamp

    for gate in REQUIRED_BOOL_GATES:
        if gate not in site or site[gate] is None:
            missing.append(f"{gate}:MISSING")
        elif not isinstance(site[gate], bool):
            missing.append(f"{gate}:INVALID_TYPE")
        elif site[gate] is True:
            passed += 1
        else:
            failed.append(f"{gate}:FALSE")

    # firmware_parity_status
    fw = site.get("firmware_parity_status")
    if fw is None or not isinstance(fw, str) or not fw.strip():
        missing.append("firmware_parity_status:MISSING")
    elif fw.strip().upper() == "VERIFIED":
        passed += 1
    else:
        failed.append(f"firmware_parity_status:{fw.strip().upper()}")

    # cable_cert_pass_pct
    cable = site.get("cable_cert_pass_pct")
    if cable is None:
        missing.append("cable_cert_pass_pct:MISSING")
    elif isinstance(cable, bool) or not isinstance(cable, (int, float)) or not (0.0 <= float(cable) <= 100.0):
        missing.append("cable_cert_pass_pct:INVALID_VALUE")
    elif float(cable) >= min_cable_pct:
        passed += 1
    else:
        failed.append(f"cable_cert_pass_pct:{float(cable):.1f}<{min_cable_pct:.1f}")

    # active_p1_incidents
    p1 = site.get("active_p1_incidents")
    if p1 is None:
        missing.append("active_p1_incidents:MISSING")
    elif isinstance(p1, bool) or not isinstance(p1, int) or p1 < 0:
        missing.append("active_p1_incidents:INVALID_VALUE")
    elif p1 == 0:
        passed += 1
    else:
        failed.append(f"active_p1_incidents:{p1}")

    # evidence_timestamp freshness
    ev_raw = site.get("evidence_timestamp")
    ev_dt = _parse_iso(ev_raw)
    age_days: float | None = None
    if ev_dt is None:
        missing.append("evidence_timestamp:MISSING_OR_INVALID")
    else:
        raw_age_days = (as_of - ev_dt).total_seconds() / 86400.0
        age_days = round(raw_age_days, 2)
        if raw_age_days < -1.0:
            missing.append(f"evidence_timestamp:FUTURE_SKEW({age_days}d)")
        elif raw_age_days > max_evidence_age_days:
            failed.append(f"evidence_timestamp:STALE({age_days}d>{max_evidence_age_days}d)")
        else:
            passed += 1

    score_pct = round((passed / total_gates) * 100.0, 1)

    if missing:
        decision = "BLOCKED_MISSING_EVIDENCE"
        wave = "HOLD"
    elif failed:
        decision = "NO_GO"
        wave = "HOLD"
    else:
        decision = "GO"
        wave = "WAVE_1" if ap_count <= 40 else "WAVE_2"

    return SiteDecision(
        site_id=site_id,
        region=region,
        ap_count=ap_count,
        decision=decision,
        recommended_wave=wave,
        passed_gates=passed,
        total_gates=total_gates,
        readiness_score_pct=score_pct,
        missing_evidence=missing,
        failed_gates=failed,
        evidence_age_days=age_days,
    )


def evaluate_portfolio(
    payload: Any,
    max_evidence_age_days: int = 30,
    min_cable_pct: float = 98.0,
) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")
    if isinstance(max_evidence_age_days, bool) or not isinstance(max_evidence_age_days, int) or max_evidence_age_days <= 0:
        raise ValueError("max_evidence_age_days must be a positive integer")
    if isinstance(min_cable_pct, bool) or not isinstance(min_cable_pct, (int, float)) or not (0.0 <= float(min_cable_pct) <= 100.0):
        raise ValueError("min_cable_pct must be between 0 and 100")

    as_of = _parse_iso(payload.get("as_of_date")) or datetime(2026, 12, 19, 0, 0, tzinfo=timezone.utc)
    sites = payload.get("sites")
    if not isinstance(sites, list) or not sites:
        raise ValueError("'sites' must be a non-empty list")

    seen_ids: set[str] = set()
    decisions: list[SiteDecision] = []
    for idx, site in enumerate(sites):
        dec = evaluate_site(site, idx, as_of, max_evidence_age_days, float(min_cable_pct))
        if dec.site_id in seen_ids:
            raise ValueError(f"Duplicate site_id detected: {dec.site_id}")
        seen_ids.add(dec.site_id)
        decisions.append(dec)

    counts = Counter(d.decision for d in decisions)
    wave_counts = Counter(d.recommended_wave for d in decisions)
    go_aps = sum(d.ap_count for d in decisions if d.decision == "GO")
    total_aps = sum(d.ap_count for d in decisions)

    return {
        "evidence_label": "Simulated evidence (fail-closed readiness gate; Device tested: 0)",
        "as_of_date": as_of.isoformat().replace("+00:00", "Z"),
        "policy": {
            "max_evidence_age_days": max_evidence_age_days,
            "min_cable_pct": float(min_cable_pct),
            "fail_closed": True,
        },
        "summary": {
            "total_sites": len(decisions),
            "total_aps": total_aps,
            "go_aps": go_aps,
            "decision_counts": {
                "GO": counts.get("GO", 0),
                "NO_GO": counts.get("NO_GO", 0),
                "BLOCKED_MISSING_EVIDENCE": counts.get("BLOCKED_MISSING_EVIDENCE", 0),
            },
            "wave_counts": {
                "WAVE_1": wave_counts.get("WAVE_1", 0),
                "WAVE_2": wave_counts.get("WAVE_2", 0),
                "HOLD": wave_counts.get("HOLD", 0),
            },
        },
        "sites": [asdict(d) for d in decisions],
    }


def render_markdown(report: dict[str, Any]) -> str:
    s = report["summary"]
    dc = s["decision_counts"]
    lines = [
        "# Cisco-to-Aruba Wi-Fi Site Migration Readiness Gate",
        "",
        f"> **{report['evidence_label']}** | As-of: `{report['as_of_date']}` | Fail-closed: `true`",
        "",
        "## Portfolio Summary",
        "",
        f"- Total sites: **{s['total_sites']}** ({s['total_aps']} APs total, {s['go_aps']} APs approved `GO`)",
        f"- `GO`: **{dc['GO']}** | `NO_GO`: **{dc['NO_GO']}** | `BLOCKED_MISSING_EVIDENCE`: **{dc['BLOCKED_MISSING_EVIDENCE']}**",
        f"- Waves: `{json.dumps(s['wave_counts'])}`",
        "",
        "## Sites Not Ready (`NO_GO` / `BLOCKED_MISSING_EVIDENCE`)",
        "",
        "| Site | Region | APs | Decision | Score % | Missing Evidence | Failed Gates |",
        "| --- | --- | ---: | --- | ---: | --- | --- |",
    ]
    for st in report["sites"]:
        if st["decision"] == "GO":
            continue
        lines.append(
            f"| `{st['site_id']}` | `{st['region']}` | {st['ap_count']} | **{st['decision']}** "
            f"| {st['readiness_score_pct']:.1f}% | {', '.join(st['missing_evidence']) or '-'} "
            f"| {', '.join(st['failed_gates']) or '-'} |"
        )
    return "\n".join(lines) + "\n"


def _exit_code(report: dict[str, Any], fail_on: str) -> int:
    dc = report["summary"]["decision_counts"]
    if fail_on == "none":
        return 0
    if fail_on == "missing" and dc["BLOCKED_MISSING_EVIDENCE"] > 0:
        return 2
    if fail_on == "any-hold" and (dc["NO_GO"] > 0 or dc["BLOCKED_MISSING_EVIDENCE"] > 0):
        return 2
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Fail-safe 50-site Cisco-to-Aruba Wi-Fi migration gate.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE)
    parser.add_argument("--format", choices=("json", "md"), default="md")
    parser.add_argument("--max-evidence-age-days", type=int, default=30)
    parser.add_argument("--min-cable-pct", type=float, default=98.0)
    parser.add_argument("--fail-on", choices=("none", "missing", "any-hold"), default="any-hold")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = evaluate_portfolio(
            payload,
            max_evidence_age_days=args.max_evidence_age_days,
            min_cable_pct=args.min_cable_pct,
        )
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(report, indent=2) + "\n" if args.format == "json" else render_markdown(report)
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")
    return _exit_code(report, args.fail_on)


if __name__ == "__main__":
    raise SystemExit(main())
