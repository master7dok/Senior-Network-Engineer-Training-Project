#!/usr/bin/env python3
"""Enterprise Cisco ISE PSN Capacity, Reboot-Storm TPS, WAN RTT & N+1 Failover Planner.

Stdlib-only Python 3.11+ engineering tool for Batch 5C.1.
All profiles and fixtures represent synthetic planning calculations (Device tested: 0).
"""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
import math
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True


class PlannerInputError(ValueError):
    """Raised when the capacity input JSON fails structural or range validation."""


PERSONA_PROFILES: dict[str, dict[str, float | int]] = {
    "Small_VM_3715": {"max_active_sessions": 25000, "rated_tps": 100, "max_eps": 5000},
    "Medium_VM_3755": {"max_active_sessions": 50000, "rated_tps": 250, "max_eps": 10000},
    "Large_VM_3795": {"max_active_sessions": 100000, "rated_tps": 450, "max_eps": 20000},
}


@dataclass(frozen=True)
class RegionCapacitySummary:
    region_id: str
    sites: int
    switches: int
    endpoints: int
    psn_count: int
    psn_profile: str
    pan_rtt_ms: float
    steady_tps: float
    storm_tps: float
    estimated_eps: float
    normal_session_util_pct: float
    n_minus_1_session_util_pct: float
    n_minus_1_storm_tps_util_pct: float
    status: str


@dataclass(frozen=True)
class CapacityFinding:
    severity: str
    category: str
    region_id: str
    observed: Any
    threshold: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class CapacityPlanReport:
    program_name: str
    status: str
    exit_code: int
    total_sites: int
    total_switches: int
    total_endpoints: int
    total_psns: int
    total_steady_tps: float
    total_storm_tps: float
    total_eps: float
    regions: list[RegionCapacitySummary]
    findings: list[CapacityFinding]


def _req_str(val: Any, name: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise PlannerInputError(f"Field '{name}' must be a non-empty string.")
    return val.strip()


def _req_int(val: Any, name: str, minimum: int = 0) -> int:
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise PlannerInputError(f"Field '{name}' must be an integer >= {minimum}.")
    return val


def _req_num(val: Any, name: str, minimum: float = 0.0) -> float:
    if isinstance(val, bool) or not isinstance(val, (int, float)) or not math.isfinite(float(val)) or float(val) < minimum:
        raise PlannerInputError(f"Field '{name}' must be a finite number >= {minimum}.")
    return float(val)


def load_and_validate(path: Path) -> dict[str, Any]:
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise PlannerInputError(f"Failed to read JSON input '{path}': {exc}") from exc

    if not isinstance(raw, dict):
        raise PlannerInputError("Root JSON payload must be an object.")
    regions = raw.get("regions")
    if not isinstance(regions, list) or not regions:
        raise PlannerInputError("Field 'regions' must be a non-empty array.")

    reauth_sec = _req_int(raw.get("reauth_interval_sec", 14400), "reauth_interval_sec", minimum=60)
    storm_pct = _req_num(raw.get("power_restore_burst_pct", 20.0), "power_restore_burst_pct", minimum=1.0)
    if storm_pct > 100.0:
        raise PlannerInputError("power_restore_burst_pct cannot exceed 100.0%.")
    storm_window_sec = _req_int(raw.get("storm_window_sec", 60), "storm_window_sec", minimum=10)
    teap_factor = _req_num(raw.get("teap_chaining_factor", 1.8), "teap_chaining_factor", minimum=1.0)
    acct_events_per_auth = _req_num(raw.get("acct_syslog_multiplier", 4.0), "acct_syslog_multiplier", minimum=1.0)

    seen_ids: set[str] = set()
    for idx, r in enumerate(regions):
        if not isinstance(r, dict):
            raise PlannerInputError(f"regions[{idx}] must be an object.")
        rid = _req_str(r.get("region_id"), f"regions[{idx}].region_id")
        if rid in seen_ids:
            raise PlannerInputError(f"Duplicate region_id '{rid}'.")
        seen_ids.add(rid)
        _req_int(r.get("sites"), f"regions[{idx}].sites", minimum=1)
        _req_int(r.get("switches"), f"regions[{idx}].switches", minimum=1)
        _req_int(r.get("endpoints"), f"regions[{idx}].endpoints", minimum=1)
        _req_int(r.get("psn_count"), f"regions[{idx}].psn_count", minimum=1)
        prof = _req_str(r.get("psn_profile"), f"regions[{idx}].psn_profile")
        if prof not in PERSONA_PROFILES:
            raise PlannerInputError(f"regions[{idx}].psn_profile invalid '{prof}'. Allowed: {sorted(PERSONA_PROFILES)}")
        _req_num(r.get("pan_rtt_ms"), f"regions[{idx}].pan_rtt_ms", minimum=0.1)

    raw["_normalized"] = {
        "reauth_interval_sec": reauth_sec,
        "power_restore_burst_pct": storm_pct,
        "storm_window_sec": storm_window_sec,
        "teap_chaining_factor": teap_factor,
        "acct_syslog_multiplier": acct_events_per_auth,
    }
    return raw


def plan_psn_capacity(doc: dict[str, Any]) -> CapacityPlanReport:
    if "_normalized" not in doc:
        # Support direct programmatic calls
        norm = {
            "reauth_interval_sec": _req_int(doc.get("reauth_interval_sec", 14400), "reauth_interval_sec", minimum=60),
            "power_restore_burst_pct": _req_num(doc.get("power_restore_burst_pct", 20.0), "power_restore_burst_pct", minimum=1.0),
            "storm_window_sec": _req_int(doc.get("storm_window_sec", 60), "storm_window_sec", minimum=10),
            "teap_chaining_factor": _req_num(doc.get("teap_chaining_factor", 1.8), "teap_chaining_factor", minimum=1.0),
            "acct_syslog_multiplier": _req_num(doc.get("acct_syslog_multiplier", 4.0), "acct_syslog_multiplier", minimum=1.0),
        }
    else:
        norm = doc["_normalized"]

    meta = doc.get("metadata") or {}
    program_name = str(meta.get("program_name") or "Enterprise-ISE-PSN-Plan").strip()
    mnt_cap_eps = _req_int(doc.get("mnt_node_capacity_eps", 50000), "mnt_node_capacity_eps", minimum=100)

    findings: list[CapacityFinding] = []
    summaries: list[RegionCapacitySummary] = []
    rank = {"HEALTHY": 0, "WARN": 1, "CRITICAL": 2}
    overall = "HEALTHY"

    tot_sites = tot_sw = tot_ep = tot_psns = 0
    tot_steady = tot_storm = tot_eps = 0.0

    for reg in doc["regions"]:
        rid = str(reg["region_id"]).strip()
        sites = int(reg["sites"])
        switches = int(reg["switches"])
        endpoints = int(reg["endpoints"])
        psn_count = int(reg["psn_count"])
        prof_name = str(reg["psn_profile"]).strip()
        prof = PERSONA_PROFILES[prof_name]
        rtt = float(reg["pan_rtt_ms"])

        tot_sites += sites
        tot_sw += switches
        tot_ep += endpoints
        tot_psns += psn_count

        # Steady TPS: endpoints * teap_factor / reauth_interval_sec
        steady_tps = (endpoints * norm["teap_chaining_factor"]) / norm["reauth_interval_sec"]
        # Burst storm TPS: (% of endpoints re-authing concurrently across storm window) * teap_factor / window
        burst_endpoints = endpoints * (norm["power_restore_burst_pct"] / 100.0)
        storm_tps = steady_tps + (burst_endpoints * norm["teap_chaining_factor"]) / norm["storm_window_sec"]
        est_eps = storm_tps * norm["acct_syslog_multiplier"]

        tot_steady += steady_tps
        tot_storm += storm_tps
        tot_eps += est_eps

        active_psns = max(1, psn_count)
        n1_psns = max(1, psn_count - 1) if psn_count > 1 else 0

        normal_sess_util = (endpoints / (active_psns * prof["max_active_sessions"])) * 100.0
        n1_sess_util = (endpoints / (n1_psns * prof["max_active_sessions"])) * 100.0 if n1_psns > 0 else float("inf")
        n1_storm_util = (storm_tps / (n1_psns * prof["rated_tps"])) * 100.0 if n1_psns > 0 else float("inf")

        reg_status = "HEALTHY"

        def add_f(sev: str, cat: str, obs: Any, thr: Any, msg: str, rem: str) -> None:
            nonlocal reg_status, overall
            findings.append(CapacityFinding(sev, cat, rid, obs, thr, msg, rem))
            if rank[sev] > rank[reg_status]:
                reg_status = sev
            if rank[sev] > rank[overall]:
                overall = sev

        if psn_count < 2:
            add_f(
                "CRITICAL",
                "PSN_SINGLE_POINT_OF_FAILURE",
                f"psn_count={psn_count}",
                ">= 2 PSNs per region for N+1 resilience",
                f"Region '{rid}' deploys only 1 PSN; a patch reboot or outage forces full branch Critical-Auth fallback.",
                "Add a redundant secondary PSN in the regional server group."
            )

        if rtt >= 300.0:
            add_f(
                "CRITICAL",
                "PAN_PSN_WAN_RTT_EXCEEDED",
                round(rtt, 1),
                "< 300 ms PAN-to-PSN maximum",
                f"Region '{rid}' WAN RTT to Primary PAN is {rtt:.1f} ms (>= 300 ms Cisco replication threshold), risking Oracle/JGroups sync stalls.",
                "Deploy regional PSNs within <100 ms RTT or upgrade WAN/relocate PAN closer."
            )
        elif rtt >= 100.0:
            add_f(
                "WARN",
                "PAN_PSN_WAN_RTT_ELEVATED",
                round(rtt, 1),
                "< 100 ms recommended target",
                f"Region '{rid}' WAN RTT ({rtt:.1f} ms) exceeds 100 ms optimal deployment guideline; expect slower CoA/Live Log updates.",
                "Co-locate PAN closer or verify WAN QoS prioritization for ISE management sync."
            )

        if n1_psns > 0:
            if n1_sess_util >= 100.0:
                add_f(
                    "CRITICAL",
                    "N_MINUS_1_SESSION_OVERFLOW",
                    f"{n1_sess_util:.1f}%",
                    "< 100% session capacity under N-1 failover",
                    f"Region '{rid}' exceeds {prof_name} session cap ({prof['max_active_sessions']}) during single-PSN failure ({n1_sess_util:.1f}%).",
                    "Add another PSN or upgrade persona tier (Small -> Medium/Large VM)."
                )
            elif n1_sess_util >= 75.0:
                add_f(
                    "WARN",
                    "N_MINUS_1_SESSION_TIGHT",
                    f"{n1_sess_util:.1f}%",
                    "<= 75% headroom target",
                    f"Region '{rid}' reaches {n1_sess_util:.1f}% session utilization during single-PSN loss.",
                    "Plan PSN expansion before endpoint count grows beyond 20%."
                )

            if n1_storm_util >= 100.0:
                add_f(
                    "CRITICAL",
                    "REBOOT_STORM_TPS_EXHAUSTION",
                    f"{storm_tps:.1f} TPS ({n1_storm_util:.1f}% of N-1 cap)",
                    "< 100% rated TPS under power-restore storm + N-1",
                    f"Region '{rid}' burst storm ({storm_tps:.1f} TPS) saturates surviving {n1_psns} PSN(s) under N-1 loss.",
                    "Raise reauth_interval_sec, stagger IBNS 2.0 reauth timers, or add a PSN."
                )
            elif n1_storm_util >= 75.0:
                add_f(
                    "WARN",
                    "REBOOT_STORM_TPS_ELEVATED",
                    f"{storm_tps:.1f} TPS ({n1_storm_util:.1f}% of N-1 cap)",
                    "<= 75% burst TPS margin",
                    f"Region '{rid}' burst storm hits {n1_storm_util:.1f}% of N-1 PSN TPS capacity.",
                    "Enable reauth randomization / longer reauthentication timers to flatten bursts."
                )

        summaries.append(
            RegionCapacitySummary(
                region_id=rid,
                sites=sites,
                switches=switches,
                endpoints=endpoints,
                psn_count=psn_count,
                psn_profile=prof_name,
                pan_rtt_ms=round(rtt, 1),
                steady_tps=round(steady_tps, 2),
                storm_tps=round(storm_tps, 2),
                estimated_eps=round(est_eps, 2),
                normal_session_util_pct=round(normal_sess_util, 2),
                n_minus_1_session_util_pct=999.9 if math.isinf(n1_sess_util) else round(n1_sess_util, 2),
                n_minus_1_storm_tps_util_pct=999.9 if math.isinf(n1_storm_util) else round(n1_storm_util, 2),
                status=reg_status,
            )
        )

    if tot_eps >= mnt_cap_eps:
        overall = "CRITICAL"
        findings.append(
            CapacityFinding(
                "CRITICAL",
                "MNT_EPS_SATURATED",
                "global-mnt",
                round(tot_eps, 1),
                f"< {mnt_cap_eps} EPS",
                f"Aggregate burst MnT logging ({tot_eps:.1f} EPS) exceeds dedicated MnT ceiling ({mnt_cap_eps} EPS).",
                "Upgrade MnT appliance tier and suppress redundant interim accounting bursts."
            )
        )
    elif tot_eps >= mnt_cap_eps * 0.75:
        if rank[overall] < rank["WARN"]:
            overall = "WARN"
        findings.append(
            CapacityFinding(
                "WARN",
                "MNT_EPS_HIGH",
                "global-mnt",
                round(tot_eps, 1),
                f"< {mnt_cap_eps * 0.75:.0f} EPS headroom",
                f"Aggregate burst MnT logging ({tot_eps:.1f} EPS) exceeds 75% of MnT node ceiling.",
                "Audit profiling SNMP/Accounting verbosity and move MnT to dedicated Large VM."
            )
        )

    exit_code = 0 if overall == "HEALTHY" else (1 if overall == "WARN" else 2)
    return CapacityPlanReport(
        program_name=program_name,
        status=overall,
        exit_code=exit_code,
        total_sites=tot_sites,
        total_switches=tot_sw,
        total_endpoints=tot_ep,
        total_psns=tot_psns,
        total_steady_tps=round(tot_steady, 2),
        total_storm_tps=round(tot_storm, 2),
        total_eps=round(tot_eps, 2),
        regions=summaries,
        findings=findings,
    )


def render_markdown(report: CapacityPlanReport) -> str:
    lines = [
        f"# Cisco ISE PSN Capacity & Failover Plan: {report.program_name}",
        "",
        f"- **Status:** `{report.status}` (Exit Code `{report.exit_code}`)",
        f"- **Scope:** `{report.total_sites}` sites · `{report.total_switches}` switches · `{report.total_endpoints}` endpoints · `{report.total_psns}` PSNs",
        f"- **Load Summary:** Steady `{report.total_steady_tps}` TPS | Burst Storm `{report.total_storm_tps}` TPS | Burst MnT `{report.total_eps}` EPS",
        "- **Verification Note:** Synthetic capacity calculation model (`Device tested: 0`).",
        "",
        "| Region | Sites | Endpoints | PSNs | Profile | PAN RTT (ms) | N-1 Session % | N-1 Storm TPS % | Status |",
        "|---|---:|---:|---:|---|---:|---:|---:|---|",
    ]
    for r in report.regions:
        lines.append(
            f"| `{r.region_id}` | {r.sites} | {r.endpoints} | {r.psn_count} | `{r.psn_profile}` | {r.pan_rtt_ms} | {r.n_minus_1_session_util_pct}% | {r.n_minus_1_storm_tps_util_pct}% | **{r.status}** |"
        )
    if report.findings:
        lines.extend(["", "## Findings"])
        for f in report.findings:
            lines.append(f"- **[{f.severity}] {f.category}** (`{f.region_id}`): {f.message} *(Remediation: {f.remediation})*")
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    ap = argparse.ArgumentParser(description="Cisco ISE PSN Capacity & Failover Planner")
    ap.add_argument("--input", required=True, type=Path, help="Input capacity JSON path")
    ap.add_argument("--json-out", type=Path, help="Optional JSON report output path")
    ap.add_argument("--md-out", type=Path, help="Optional Markdown summary output path")
    args = ap.parse_args(argv)

    try:
        doc = load_and_validate(args.input)
        report = plan_psn_capacity(doc)
    except PlannerInputError as exc:
        print(f"INPUT_ERROR: {exc}", file=sys.stderr)
        return 2

    if args.json_out:
        args.json_out.write_text(json.dumps(asdict(report), indent=2), encoding="utf-8")
    if args.md_out:
        args.md_out.write_text(render_markdown(report), encoding="utf-8")
    print(f"ISE PSN Plan '{report.program_name}': status={report.status}, storm_tps={report.total_storm_tps}, findings={len(report.findings)}")
    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
