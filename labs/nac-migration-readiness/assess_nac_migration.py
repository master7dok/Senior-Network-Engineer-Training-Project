#!/usr/bin/env python3
"""Enterprise NAC Phase Transition Readiness Assessor (Monitor -> Low-Impact -> Closed, stdlib only).

Evaluates 50-site switch readiness before advancing NAC enforcement modes:
- Blocks unsafe direct Monitor -> Closed jumps skipping Low-Impact
- Verifies Critical-Auth (action=authorize + Critical VLAN/ACL) & tested rollback plans
- Checks SVI ip helper-address, voice CDP/LLDP-MED + multi-domain host mode
- Validates profiling certainty %, Unknown endpoint %, active failure %, and OT exclusion approval
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_migration_readiness")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_MODES = frozenset({"Monitor", "Low-Impact", "Closed"})
VALID_CRIT_ACTIONS = frozenset({"authorize", "deny", "none"})


class MigrationReadinessInputError(ValueError):
    """Raised when NAC migration readiness JSON fails file or schema validation."""


@dataclass(frozen=True)
class ReadinessFinding:
    """Single NAC phase-transition readiness finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SiteReadinessSummary:
    """Per-site migration readiness verdict."""

    site_id: str
    region: str
    switch_count: int
    endpoint_count: int
    transition: str
    readiness: str
    status: str
    profiling_certainty_pct: float
    unknown_endpoint_pct: float
    active_auth_failure_pct: float
    critical_auth_ok: bool
    ot_ok: bool


@dataclass(frozen=True)
class MigrationReadinessReport:
    """Aggregated multi-site NAC migration readiness report."""

    program_name: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    sites_evaluated: int
    total_switches: int
    total_endpoints: int
    go_count: int
    conditional_go_count: int
    blocked_count: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    site_summaries: list[SiteReadinessSummary]
    findings: list[ReadinessFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_str(value: Any, field_name: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise MigrationReadinessInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_int(value: Any, field_name: str, minimum: int = 0) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise MigrationReadinessInputError(f"Field '{field_name}' must be an integer.")
    if value < minimum:
        raise MigrationReadinessInputError(f"Field '{field_name}' must be >= {minimum}.")
    return value


def _require_pct(value: Any, field_name: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise MigrationReadinessInputError(f"Field '{field_name}' must be numeric.")
    val = float(value)
    if val < 0.0 or val > 100.0:
        raise MigrationReadinessInputError(f"Field '{field_name}' percentage out of [0..100]: {val}.")
    return val


def _require_bool(value: Any, field_name: str) -> bool:
    if not isinstance(value, bool):
        raise MigrationReadinessInputError(f"Field '{field_name}' must be boolean.")
    return value


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate multi-site NAC readiness fixture."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise MigrationReadinessInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise MigrationReadinessInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise MigrationReadinessInputError("Root JSON payload must be an object.")
    sites = doc.get("sites")
    if not isinstance(sites, list) or not sites:
        raise MigrationReadinessInputError("Field 'sites' must be a non-empty list.")

    seen: set[str] = set()
    for idx, s in enumerate(sites):
        if not isinstance(s, dict):
            raise MigrationReadinessInputError(f"sites[{idx}] must be an object.")
        sid = _require_str(s.get("site_id"), f"sites[{idx}].site_id")
        if sid in seen:
            raise MigrationReadinessInputError(f"Duplicate site_id '{sid}'.")
        seen.add(sid)
        _require_int(s.get("switch_count"), f"sites[{idx}].switch_count", minimum=1)
        _require_int(s.get("endpoint_count"), f"sites[{idx}].endpoint_count", minimum=1)
        cur = _require_str(s.get("current_mode"), f"sites[{idx}].current_mode")
        tgt = _require_str(s.get("target_mode"), f"sites[{idx}].target_mode")
        if cur not in VALID_MODES or tgt not in VALID_MODES:
            raise MigrationReadinessInputError(f"sites[{idx}] invalid mode transition '{cur}' -> '{tgt}'.")
        _require_pct(s.get("profiling_certainty_pct"), f"sites[{idx}].profiling_certainty_pct")
        _require_pct(s.get("unknown_endpoint_pct", 0.0), f"sites[{idx}].unknown_endpoint_pct")
        _require_pct(s.get("active_auth_failure_pct", 0.0), f"sites[{idx}].active_auth_failure_pct")
        action = _require_str(s.get("critical_auth_action", "none"), f"sites[{idx}].critical_auth_action")
        if action not in VALID_CRIT_ACTIONS:
            raise MigrationReadinessInputError(f"sites[{idx}].critical_auth_action invalid: '{action}'.")
        for bfield in (
            "critical_auth_configured",
            "critical_auth_vlan_or_acl_ok",
            "ip_helper_configured_on_svis",
            "voice_cdp_lldp_med_enabled",
            "multi_domain_configured",
            "ot_exclusion_list_approved",
            "pre_auth_acl_verified",
            "rollback_plan_tested",
        ):
            _require_bool(s.get(bfield), f"sites[{idx}].{bfield}")
        _require_int(s.get("ot_endpoint_count", 0), f"sites[{idx}].ot_endpoint_count", minimum=0)

    return doc


def assess_nac_migration(doc: dict[str, Any]) -> MigrationReadinessReport:
    """Assess Monitor -> Low-Impact -> Closed transition readiness across all sites."""
    meta = doc.get("metadata") or {}
    findings: list[ReadinessFinding] = []
    summaries: list[SiteReadinessSummary] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    total_switches = 0
    total_endpoints = 0
    go_cnt = 0
    cond_cnt = 0
    blocked_cnt = 0

    for site in doc["sites"]:
        sid = str(site["site_id"]).strip()
        region = str(site.get("region", "global")).strip()
        sw_cnt = int(site["switch_count"])
        ep_cnt = int(site["endpoint_count"])
        total_switches += sw_cnt
        total_endpoints += ep_cnt

        cur = str(site["current_mode"]).strip()
        tgt = str(site["target_mode"]).strip()
        prof_pct = float(site["profiling_certainty_pct"])
        unk_pct = float(site.get("unknown_endpoint_pct", 0.0))
        fail_pct = float(site.get("active_auth_failure_pct", 0.0))
        crit_cfg = bool(site["critical_auth_configured"])
        crit_act = str(site["critical_auth_action"]).strip()
        crit_ok = crit_cfg and crit_act == "authorize" and bool(site["critical_auth_vlan_or_acl_ok"])
        ip_helper = bool(site["ip_helper_configured_on_svis"])
        voice_ok = bool(site["voice_cdp_lldp_med_enabled"]) and bool(site["multi_domain_configured"])
        ot_cnt = int(site.get("ot_endpoint_count", 0))
        ot_ok = (ot_cnt == 0) or bool(site["ot_exclusion_list_approved"])
        pre_acl = bool(site["pre_auth_acl_verified"])
        rb_ok = bool(site["rollback_plan_tested"])

        worst = "HEALTHY"

        def add_finding(sev: str, cat: str, scope: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
            nonlocal worst
            findings.append(ReadinessFinding(sev, cat, scope, sid, obs, exp, msg, rem))
            if rank_map[sev] > rank_map[worst]:
                worst = sev

        if cur == "Monitor" and tgt == "Closed":
            add_finding(
                "CRITICAL",
                "UNSAFE_DIRECT_MONITOR_TO_CLOSED_SKIP",
                "PHASE_GATE",
                f"{cur} -> {tgt}",
                "Monitor -> Low-Impact -> Closed",
                f"Site '{sid}' attempts direct Monitor -> Closed jump without staging Low-Impact mode.",
                "Transition to Low-Impact with pre-auth ACLs first, validate logs for 2 weeks, then promote to Closed.",
            )

        if not ip_helper:
            add_finding(
                "CRITICAL",
                "MISSING_IP_HELPER_FOR_PROFILING",
                "INFRA_PREREQ",
                "ip_helper_configured_on_svis=False",
                "ip helper-address pointing to ISE PSNs on every SVI",
                f"Site '{sid}' lacks SVI ip helper-address forwarding to ISE PSNs, blinding DHCP profiling and breaking pre-auth DHCP.",
                "Configure 'ip helper-address <PSN_IP>' on all access VLAN SVIs.",
            )

        if not voice_ok:
            add_finding(
                "CRITICAL",
                "VOICE_MULTI_DOMAIN_NOT_READY",
                "VOICE_RESILIENCE",
                {"cdp_lldp_med": site["voice_cdp_lldp_med_enabled"], "multi_domain": site["multi_domain_configured"]},
                "CDP/LLDP-MED + host-mode multi-domain",
                f"Site '{sid}' lacks Voice CDP/LLDP-MED or IBNS 2.0 multi-domain host mode, risking dropped VoIP calls on enforcement.",
                "Enable CDP + LLDP-MED and configure 'authentication host-mode multi-domain' on access ports.",
            )

        if tgt in {"Low-Impact", "Closed"} and not pre_acl and cur == "Monitor":
            add_finding(
                "CRITICAL",
                "MISSING_LOW_IMPACT_PRE_AUTH_ACL",
                "ACL_READINESS",
                "pre_auth_acl_verified=False",
                "verified pre-auth ACL permitting DHCP/DNS/PXE/ISE",
                f"Site '{sid}' has not verified pre-auth ACLs before enabling Low-Impact enforcement.",
                "Stage and test pre-auth ACL permitting DHCP/DNS/GPO/ISE before removing 'authentication open'.",
            )

        if tgt == "Closed":
            if not crit_ok:
                add_finding(
                    "CRITICAL",
                    "MISSING_OR_BROKEN_CRITICAL_AUTH",
                    "SURVIVABILITY",
                    {"configured": crit_cfg, "action": crit_act, "vlan_acl_ok": site["critical_auth_vlan_or_acl_ok"]},
                    "critical_auth_configured=True, action=authorize, vlan_acl_ok=True",
                    f"Site '{sid}' lacks verified Critical-Auth authorize fallback for Closed mode, risking total site outage if PSNs disconnect.",
                    "Deploy IBNS 2.0 AAA_DOWN Critical-Auth service-template with authorize + aaa-available recovery.",
                )
            if prof_pct < 90.0:
                add_finding(
                    "CRITICAL",
                    "CLOSED_MODE_PROFILING_BELOW_90",
                    "PROFILING",
                    f"{prof_pct:.1f}%",
                    ">= 95.0% certainty",
                    f"Site '{sid}' profiling certainty {prof_pct:.1f}% is below 90% hard floor for Closed mode.",
                    "Complete ISE profiling probe tuning and endpoint cleanup prior to Closed cutover.",
                )
            elif prof_pct < 95.0:
                add_finding(
                    "WARN",
                    "CLOSED_MODE_PROFILING_BELOW_95",
                    "PROFILING",
                    f"{prof_pct:.1f}%",
                    ">= 95.0% certainty",
                    f"Site '{sid}' profiling certainty {prof_pct:.1f}% is between 90% and 95% target for Closed mode.",
                    "Resolve remaining unprofiled printers/IoT devices to reach >= 95% certainty.",
                )
            if unk_pct > 2.0:
                add_finding(
                    "CRITICAL",
                    "CLOSED_MODE_UNKNOWN_ENDPOINTS_TOO_HIGH",
                    "ENDPOINTS",
                    f"{unk_pct:.1f}%",
                    "<= 0.5% Unknown endpoints",
                    f"Site '{sid}' has {unk_pct:.1f}% Unknown endpoints (>2%), blocking Closed mode.",
                    "Classify Unknown MACs and update ISE profiling/CMDB inventory.",
                )
            elif unk_pct > 0.5:
                add_finding(
                    "WARN",
                    "CLOSED_MODE_UNKNOWN_ENDPOINTS_ELEVATED",
                    "ENDPOINTS",
                    f"{unk_pct:.1f}%",
                    "<= 0.5% Unknown endpoints",
                    f"Site '{sid}' Unknown endpoint ratio {unk_pct:.1f}% exceeds 0.5% Closed-mode target.",
                    "Audit remaining Unknown ports prior to strict Closed enforcement.",
                )
            if fail_pct > 1.0:
                add_finding(
                    "CRITICAL",
                    "ACTIVE_AUTH_FAILURES_BLOCK_CLOSED_MODE",
                    "AUTH_HEALTH",
                    f"{fail_pct:.2f}%",
                    "<= 0.3% active failure rate",
                    f"Site '{sid}' currently experiences {fail_pct:.2f}% auth failures in Low-Impact; Closed mode will drop live users!",
                    "Remediate AD/cert/supplicant auth failures in MnT before dropping 'authentication open'.",
                )
            elif fail_pct > 0.3:
                add_finding(
                    "WARN",
                    "ACTIVE_AUTH_FAILURES_ELEVATED",
                    "AUTH_HEALTH",
                    f"{fail_pct:.2f}%",
                    "<= 0.3% active failure rate",
                    f"Site '{sid}' shows {fail_pct:.2f}% active auth failures (warn >0.3%).",
                    "Inspect failing endpoints in MnT Live Logs before cutover.",
                )
            if not ot_ok:
                add_finding(
                    "CRITICAL",
                    "UNAPPROVED_OT_EXCLUSIONS_FOR_CLOSED_MODE",
                    "OT_GOVERNANCE",
                    {"ot_endpoints": ot_cnt, "approved": site["ot_exclusion_list_approved"]},
                    "approved OT/ICS MAB exclusion list",
                    f"Site '{sid}' hosts {ot_cnt} OT endpoints without an approved OT exclusion list for Closed mode.",
                    "Obtain plant engineering sign-off on OT MAC exceptions or keep OT ports in isolated Low-Impact VLAN.",
                )
            if not rb_ok:
                add_finding(
                    "CRITICAL",
                    "MISSING_TESTED_ROLLBACK_PLAN",
                    "CHANGE_CONTROL",
                    "rollback_plan_tested=False",
                    "tested port/switch rollback script",
                    f"Site '{sid}' lacks a tested rollback plan to restore Low-Impact/Monitor mode.",
                    "Dry-run automated Netmiko/Ansible rollback template on a lab or canary switch.",
                )
        else:  # Low-Impact target
            if prof_pct < 70.0:
                add_finding(
                    "CRITICAL",
                    "LOW_IMPACT_PROFILING_TOO_LOW",
                    "PROFILING",
                    f"{prof_pct:.1f}%",
                    ">= 85.0% certainty",
                    f"Site '{sid}' profiling certainty {prof_pct:.1f}% is below 70% minimum for Low-Impact transition.",
                    "Verify DHCP/HTTP/CDP probes and re-evaluate Monitor mode telemetry.",
                )
            elif prof_pct < 85.0:
                add_finding(
                    "WARN",
                    "LOW_IMPACT_PROFILING_BELOW_85",
                    "PROFILING",
                    f"{prof_pct:.1f}%",
                    ">= 85.0% certainty",
                    f"Site '{sid}' profiling certainty {prof_pct:.1f}% is below 85% Low-Impact target.",
                    "Verify probe feeds on remote closets before wave cutover.",
                )
            if not crit_ok:
                add_finding(
                    "WARN",
                    "CRITICAL_AUTH_NOT_READY_FOR_LOW_IMPACT",
                    "SURVIVABILITY",
                    {"configured": crit_cfg, "action": crit_act},
                    "critical_auth_action=authorize",
                    f"Site '{sid}' Critical-Auth authorize fallback is not yet verified ahead of Closed transition.",
                    "Stage Critical-Auth service-template during Low-Impact deployment.",
                )
            if not ot_ok:
                add_finding(
                    "WARN",
                    "OT_EXCLUSIONS_PENDING_APPROVAL",
                    "OT_GOVERNANCE",
                    {"ot_endpoints": ot_cnt, "approved": site["ot_exclusion_list_approved"]},
                    "approved OT exclusion inventory",
                    f"Site '{sid}' has {ot_cnt} OT endpoints awaiting exclusion sign-off.",
                    "Complete OT asset sign-off before scheduling Closed mode.",
                )
            if not rb_ok:
                add_finding(
                    "WARN",
                    "ROLLBACK_PLAN_NOT_TESTED",
                    "CHANGE_CONTROL",
                    "rollback_plan_tested=False",
                    "tested rollback runbook",
                    f"Site '{sid}' rollback runbook has not been tested prior to Low-Impact wave.",
                    "Validate rollback template on a single closet switch.",
                )

        if worst == "CRITICAL":
            readiness = "BLOCKED"
            blocked_cnt += 1
        elif worst == "WARN":
            readiness = "CONDITIONAL_GO"
            cond_cnt += 1
        else:
            readiness = "GO"
            go_cnt += 1

        summaries.append(
            SiteReadinessSummary(
                site_id=sid,
                region=region,
                switch_count=sw_cnt,
                endpoint_count=ep_cnt,
                transition=f"{cur} -> {tgt}",
                readiness=readiness,
                status=worst,
                profiling_certainty_pct=prof_pct,
                unknown_endpoint_pct=unk_pct,
                active_auth_failure_pct=fail_pct,
                critical_auth_ok=crit_ok,
                ot_ok=ot_ok,
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    return MigrationReadinessReport(
        program_name=str(meta.get("program_name", "enterprise-nac-rollout")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        sites_evaluated=len(summaries),
        total_switches=total_switches,
        total_endpoints=total_endpoints,
        go_count=go_cnt,
        conditional_go_count=cond_cnt,
        blocked_count=blocked_cnt,
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        site_summaries=summaries,
        findings=findings,
    )


def render_json(report: MigrationReadinessReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: MigrationReadinessReport) -> str:
    """Render Markdown NAC migration readiness report."""
    lines = [
        f"# NAC Phase Migration Readiness Report (`{report.program_name}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **Portfolio Scope:** {report.sites_evaluated} sites | {report.total_switches} switches | {report.total_endpoints} endpoints",
        f"- **Gate Verdicts:** GO={report.go_count}, CONDITIONAL_GO={report.conditional_go_count}, BLOCKED={report.blocked_count}",
        "",
        "## Site Readiness Matrix",
        "",
        "| Site ID | Region | Switches | Endpoints | Transition | Verdict | Status | Profiling % | Unknown % | Fail % | Crit-Auth | OT OK |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.site_summaries:
        lines.append(
            f"| `{s.site_id}` | `{s.region}` | {s.switch_count} | {s.endpoint_count} | `{s.transition}` | "
            f"`{s.readiness}` | `{s.status}` | {s.profiling_certainty_pct:g}% | {s.unknown_endpoint_pct:g}% | {s.active_auth_failure_pct:g}% | `{s.critical_auth_ok}` | `{s.ot_ok}` |"
        )
    if not report.findings:
        lines.extend(["", "All sites passed Monitor -> Low-Impact -> Closed transition readiness gates."])
        return "\n".join(lines)
    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Site | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | `{f.observed}` | `{f.expected}` | {f.message} |")
    return "\n".join(lines)


def render_cli(report: MigrationReadinessReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"NAC Migration Readiness | Program: {report.program_name} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | Sites={report.sites_evaluated} Switches={report.total_switches} Endpoints={report.total_endpoints} | GO={report.go_count} COND={report.conditional_go_count} BLOCKED={report.blocked_count}",
        "-" * 96,
    ]
    for s in report.site_summaries:
        if s.status != "HEALTHY" or len(report.site_summaries) <= 15:
            lines.append(
                f"  [{s.readiness:<14}] {s.site_id:<18} ({s.transition:<20}) sw={s.switch_count:<3} ep={s.endpoint_count:<4} "
                f"prof={s.profiling_certainty_pct:g}% fail={s.active_auth_failure_pct:g}% crit={s.critical_auth_ok}"
            )
    if len(report.site_summaries) > 15:
        lines.append(f"  ... ({report.go_count} GO sites passed all readiness gates)")
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All evaluated sites passed NAC phase transition gates.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Assess multi-site readiness for Monitor -> Low-Impact -> Closed NAC mode transitions.")
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional JSON input path.")
    parser.add_argument("-i", "--input", dest="input_opt", type=Path, help=f"Path to JSON fixture (default: {base_dir / 'sample_input.json'}).")
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Stdout output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional primary output file path.")
    parser.add_argument("--json-out", dest="json_out", type=Path, help="Optional JSON report output file path.")
    parser.add_argument("--md-out", dest="md_out", type=Path, help="Optional Markdown report output file path.")
    parser.add_argument("--log-level", choices=("DEBUG", "INFO", "WARNING", "ERROR"), default="WARNING", help="Stderr log level.")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except MigrationReadinessInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = assess_nac_migration(doc)
    json_text = render_json(report)
    md_text = render_markdown(report)
    primary = json_text if args.format == "json" else (md_text if args.format == "md" else render_cli(report))

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_text + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_text + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing output: %s", exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
