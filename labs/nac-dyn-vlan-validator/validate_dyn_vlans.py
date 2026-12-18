#!/usr/bin/env python3
"""Cisco ISE Dynamic VLAN & TrustSec SGT Switch Validator (stdlib only).

Cross-checks ISE Authorization Profile returned VLAN IDs/names and SGTs against
Catalyst switch local VLAN databases and uplink trunk allowed-VLAN lists:
- Catches silent Access-Accept blackholes from missing or suspended local VLANs
- Enforces IOS-XE case-sensitive dynamic VLAN name matching
- Verifies uplink trunk allowed_vlans permit every dynamically assigned VLAN
- Validates TrustSec CTS enablement, SXP/inline tagging, and SGT environment tables
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_dyn_vlan_validator")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}


class DynVlanInputError(ValueError):
    """Raised when dynamic VLAN / SGT JSON fixture fails validation."""


@dataclass(frozen=True)
class DynVlanFinding:
    """Single dynamic VLAN or TrustSec SGT mismatch finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SwitchDynVlanSummary:
    """Per-switch dynamic VLAN and SGT readiness summary."""

    hostname: str
    nad_ip: str
    site: str
    status: str
    profiles_checked: int
    active_vlan_count: int
    trustsec_cts_enabled: bool
    blackhole_risks: int
    sgt_warnings: int


@dataclass(frozen=True)
class DynVlanReport:
    """Aggregated ISE dynamic VLAN & SGT validation report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    profiles_evaluated: int
    switches_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    switch_summaries: list[SwitchDynVlanSummary]
    findings: list[DynVlanFinding]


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
        raise DynVlanInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_int(value: Any, field_name: str, minimum: int = 1, maximum: int = 4094) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise DynVlanInputError(f"Field '{field_name}' must be an integer.")
    if value < minimum or value > maximum:
        raise DynVlanInputError(f"Field '{field_name}' out of range [{minimum}..{maximum}]: {value}.")
    return value


def _require_bool(value: Any, field_name: str) -> bool:
    if not isinstance(value, bool):
        raise DynVlanInputError(f"Field '{field_name}' must be boolean.")
    return value


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate ISE AuthZ profiles + Catalyst switch VLAN/trunk snapshot."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise DynVlanInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise DynVlanInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise DynVlanInputError("Root JSON payload must be an object.")
    profiles = doc.get("ise_authz_profiles")
    switches = doc.get("switches")
    if not isinstance(profiles, list) or not profiles:
        raise DynVlanInputError("Field 'ise_authz_profiles' must be a non-empty list.")
    if not isinstance(switches, list) or not switches:
        raise DynVlanInputError("Field 'switches' must be a non-empty list.")

    for idx, prof in enumerate(profiles):
        if not isinstance(prof, dict):
            raise DynVlanInputError(f"ise_authz_profiles[{idx}] must be an object.")
        _require_str(prof.get("profile_name"), f"ise_authz_profiles[{idx}].profile_name")
        vid = prof.get("returned_vlan_id")
        vname = prof.get("returned_vlan_name")
        if vid is None and not (isinstance(vname, str) and vname.strip()):
            raise DynVlanInputError(f"ise_authz_profiles[{idx}] must define returned_vlan_id or returned_vlan_name.")
        if vid is not None:
            _require_int(vid, f"ise_authz_profiles[{idx}].returned_vlan_id", minimum=1, maximum=4094)
        if prof.get("returned_sgt") is not None:
            _require_int(prof["returned_sgt"], f"ise_authz_profiles[{idx}].returned_sgt", minimum=0, maximum=65535)

    for idx, sw in enumerate(switches):
        if not isinstance(sw, dict):
            raise DynVlanInputError(f"switches[{idx}] must be an object.")
        _require_str(sw.get("hostname"), f"switches[{idx}].hostname")
        nad_ip = _require_str(sw.get("nad_ip"), f"switches[{idx}].nad_ip")
        try:
            ipaddress.ip_address(nad_ip)
        except ValueError as exc:
            raise DynVlanInputError(f"switches[{idx}].nad_ip invalid '{nad_ip}': {exc}") from exc
        _require_bool(sw.get("trustsec_cts_enabled", False), f"switches[{idx}].trustsec_cts_enabled")
        if not isinstance(sw.get("active_vlans"), list):
            raise DynVlanInputError(f"switches[{idx}].active_vlans must be a list.")
        for v_idx, vl in enumerate(sw["active_vlans"]):
            if not isinstance(vl, dict):
                raise DynVlanInputError(f"switches[{idx}].active_vlans[{v_idx}] must be an object.")
            _require_int(vl.get("vlan_id"), f"switches[{idx}].active_vlans[{v_idx}].vlan_id")
            _require_str(vl.get("name"), f"switches[{idx}].active_vlans[{v_idx}].name")
        if not isinstance(sw.get("uplinks"), list) or not sw["uplinks"]:
            raise DynVlanInputError(f"switches[{idx}].uplinks must be a non-empty list.")

    return doc


def _trunk_permits_vlan(uplink: dict[str, Any], vlan_id: int) -> bool:
    allowed = uplink.get("allowed_vlans")
    if isinstance(allowed, str) and allowed.strip().lower() == "all":
        return True
    if isinstance(allowed, list):
        return vlan_id in {int(x) for x in allowed}
    return False


def validate_dyn_vlans(doc: dict[str, Any]) -> DynVlanReport:
    """Validate ISE dynamic VLAN and SGT assignments against switch VLAN DBs and trunks."""
    meta = doc.get("metadata") or {}
    findings: list[DynVlanFinding] = []
    summaries: list[SwitchDynVlanSummary] = []
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    profiles = doc["ise_authz_profiles"]
    switches = doc["switches"]

    for sw in switches:
        host = str(sw["hostname"]).strip()
        nad_ip = str(sw["nad_ip"]).strip()
        site = str(sw.get("site", "unknown")).strip()
        sw_tags = {str(t).strip() for t in sw.get("nad_tags", [])}
        cts_enabled = bool(sw.get("trustsec_cts_enabled", False))
        sxp_or_inline = bool(sw.get("sxp_or_inline_tagging", False))
        configured_sgts = {int(s) for s in sw.get("configured_sgts", [])}

        vlan_by_id: dict[int, dict[str, Any]] = {int(v["vlan_id"]): v for v in sw["active_vlans"]}
        vlan_by_exact_name: dict[str, dict[str, Any]] = {str(v["name"]).strip(): v for v in sw["active_vlans"]}
        vlan_by_lower_name: dict[str, dict[str, Any]] = {str(v["name"]).strip().lower(): v for v in sw["active_vlans"]}
        uplinks = sw["uplinks"]

        sw_worst = "HEALTHY"
        checked_cnt = 0
        blackhole_cnt = 0
        sgt_warn_cnt = 0

        def add_finding(sev: str, cat: str, scope: str, subj: str, obs: Any, exp: Any, msg: str, rem: str, *, is_blackhole: bool = False, is_sgt: bool = False) -> None:
            nonlocal sw_worst, blackhole_cnt, sgt_warn_cnt
            findings.append(DynVlanFinding(sev, cat, scope, subj, obs, exp, msg, rem))
            if rank_map[sev] > rank_map[sw_worst]:
                sw_worst = sev
            if is_blackhole:
                blackhole_cnt += 1
            if is_sgt:
                sgt_warn_cnt += 1

        for prof in profiles:
            pname = str(prof["profile_name"]).strip()
            target_tags = {str(t).strip() for t in prof.get("target_nad_tags", [])}
            if target_tags and sw_tags and not (target_tags & sw_tags):
                continue
            checked_cnt += 1

            ret_vid = prof.get("returned_vlan_id")
            ret_vname = str(prof.get("returned_vlan_name") or "").strip()
            resolved_vid: int | None = None

            if ret_vid is not None:
                vid_int = int(ret_vid)
                v_obj = vlan_by_id.get(vid_int)
                if v_obj is None:
                    add_finding(
                        "CRITICAL",
                        "DYNAMIC_VLAN_MISSING_BLACKHOLE",
                        "VLAN_DB",
                        f"{host}:{pname}",
                        f"VLAN {vid_int} missing",
                        f"VLAN {vid_int} active in switch VLAN DB",
                        f"ISE profile '{pname}' returns VLAN {vid_int}, which does not exist on '{host}' — causes Access-Accept blackhole!",
                        f"Create VLAN {vid_int} on '{host}' and allow it on uplink trunks.",
                        is_blackhole=True,
                    )
                else:
                    v_state = str(v_obj.get("state", "active")).strip().lower()
                    if v_state != "active":
                        add_finding(
                            "CRITICAL",
                            "DYNAMIC_VLAN_INACTIVE_BLACKHOLE",
                            "VLAN_DB",
                            f"{host}:{pname}",
                            f"VLAN {vid_int} state={v_state}",
                            "state=active",
                            f"ISE profile '{pname}' returns VLAN {vid_int} which is '{v_state}' on '{host}', blackholing endpoint traffic.",
                            f"Activate VLAN {vid_int} ('state active', 'no shutdown') on '{host}'.",
                            is_blackhole=True,
                        )
                    else:
                        resolved_vid = vid_int

                    if ret_vname and str(v_obj["name"]).strip() != ret_vname:
                        add_finding(
                            "CRITICAL",
                            "VLAN_ID_NAME_MAPPING_CONFLICT",
                            "VLAN_DB",
                            f"{host}:{pname}",
                            f"ID {vid_int} -> '{v_obj['name']}'",
                            f"ID {vid_int} -> '{ret_vname}'",
                            f"ISE profile '{pname}' expects VLAN {vid_int}='{ret_vname}', but switch '{host}' maps {vid_int} to '{v_obj['name']}'.",
                            "Align VLAN ID and exact case-sensitive VLAN name between ISE AuthZ Profile and Catalyst switch.",
                            is_blackhole=True,
                        )
            elif ret_vname:
                v_obj = vlan_by_exact_name.get(ret_vname)
                if v_obj is None:
                    ci_match = vlan_by_lower_name.get(ret_vname.lower())
                    if ci_match:
                        add_finding(
                            "CRITICAL",
                            "DYNAMIC_VLAN_NAME_MISMATCH_BLACKHOLE",
                            "VLAN_NAME",
                            f"{host}:{pname}",
                            f"switch has '{ci_match['name']}' vs ISE '{ret_vname}'",
                            f"exact case-sensitive match '{ret_vname}'",
                            f"IOS-XE dynamic VLAN name lookup is case-sensitive: ISE sends '{ret_vname}', switch '{host}' has '{ci_match['name']}' (Access-Accept blackhole!).",
                            f"Rename switch VLAN {ci_match['vlan_id']} to '{ret_vname}' or return numeric VLAN ID in ISE.",
                            is_blackhole=True,
                        )
                    else:
                        add_finding(
                            "CRITICAL",
                            "DYNAMIC_VLAN_MISSING_BLACKHOLE",
                            "VLAN_DB",
                            f"{host}:{pname}",
                            f"VLAN name '{ret_vname}' missing",
                            f"active VLAN '{ret_vname}'",
                            f"ISE profile '{pname}' returns VLAN name '{ret_vname}', which does not exist on '{host}'.",
                            f"Define active VLAN named '{ret_vname}' on '{host}' and trunk uplinks.",
                            is_blackhole=True,
                        )
                else:
                    v_state = str(v_obj.get("state", "active")).strip().lower()
                    if v_state != "active":
                        add_finding(
                            "CRITICAL",
                            "DYNAMIC_VLAN_INACTIVE_BLACKHOLE",
                            "VLAN_DB",
                            f"{host}:{pname}",
                            f"VLAN '{ret_vname}' state={v_state}",
                            "state=active",
                            f"VLAN '{ret_vname}' on '{host}' is '{v_state}', blackholing ISE-authorized sessions.",
                            f"Activate VLAN {v_obj['vlan_id']} ('{ret_vname}') on '{host}'.",
                            is_blackhole=True,
                        )
                    else:
                        resolved_vid = int(v_obj["vlan_id"])

            if resolved_vid is not None:
                permitting_uplinks = [u for u in uplinks if _trunk_permits_vlan(u, resolved_vid)]
                if not permitting_uplinks:
                    add_finding(
                        "CRITICAL",
                        "UPLINK_TRUNK_PRUNED_DYNAMIC_VLAN",
                        "TRUNK_ALLOWED",
                        f"{host}:{pname}",
                        f"VLAN {resolved_vid} missing from all uplink trunks",
                        f"VLAN {resolved_vid} in switchport trunk allowed vlan",
                        f"VLAN {resolved_vid} exists locally on '{host}' but is pruned from every uplink trunk — endpoint gets Access-Accept with zero upstream reachability!",
                        f"Add VLAN {resolved_vid} via 'switchport trunk allowed vlan add {resolved_vid}' on uplink port-channels.",
                        is_blackhole=True,
                    )
                for u in uplinks:
                    if u.get("native_vlan") is not None and int(u["native_vlan"]) == resolved_vid:
                        add_finding(
                            "WARN",
                            "DYNAMIC_VLAN_MATCHES_TRUNK_NATIVE_VLAN",
                            "TRUNK_ALLOWED",
                            f"{host}:{u['interface']}:{pname}",
                            f"dynamic VLAN {resolved_vid} == native VLAN",
                            "dedicated unused native VLAN on trunks",
                            f"Dynamic VLAN {resolved_vid} returned by '{pname}' matches trunk native VLAN on '{host}' '{u['interface']}', risking VLAN hopping.",
                            "Configure an unused dedicated native VLAN (e.g. VLAN 999) and 'vlan dot1q tag native'.",
                        )

            ret_sgt = prof.get("returned_sgt")
            if ret_sgt is not None:
                sgt_int = int(ret_sgt)
                if not cts_enabled:
                    add_finding(
                        "CRITICAL",
                        "SGT_RETURNED_TO_NON_CTS_SWITCH",
                        "TRUSTSEC",
                        f"{host}:{pname}",
                        f"SGT {sgt_int} pushed, trustsec_cts_enabled=False",
                        "TrustSec CTS enabled on switch",
                        f"ISE profile '{pname}' pushes SGT {sgt_int} to '{host}', which does not have TrustSec CTS enabled.",
                        "Enable 'cts authorization list' and TrustSec hardware support, or scope profile away from legacy switches.",
                        is_sgt=True,
                    )
                else:
                    if not sxp_or_inline:
                        add_finding(
                            "WARN",
                            "SGT_PROPAGATION_NOT_ENABLED",
                            "TRUSTSEC",
                            f"{host}:{pname}",
                            f"SGT {sgt_int} without SXP or inline CTS tagging",
                            "CTS inline tagging or SXP peer enabled",
                            f"Switch '{host}' assigns SGT {sgt_int} locally but lacks SXP or inline CTS tagging on uplinks, dropping SGT upstream.",
                            "Enable 'cts manual' / 'cts role-based enforcement' inline tagging or configure SXP peering to distribution switches.",
                            is_sgt=True,
                        )
                    if configured_sgts and sgt_int not in configured_sgts:
                        add_finding(
                            "WARN",
                            "SGT_NOT_IN_SWITCH_ENV_DATA",
                            "TRUSTSEC",
                            f"{host}:{pname}",
                            f"SGT {sgt_int} absent from switch CTS env-data",
                            f"SGT {sgt_int} learned in CTS environment-data",
                            f"SGT {sgt_int} returned by '{pname}' is not present in '{host}' CTS environment-data table.",
                            "Refresh TrustSec environment data ('cts refresh environment-data') and verify SGACL download.",
                            is_sgt=True,
                        )

        active_cnt = sum(1 for v in sw["active_vlans"] if str(v.get("state", "active")).lower() == "active")
        summaries.append(
            SwitchDynVlanSummary(
                hostname=host,
                nad_ip=nad_ip,
                site=site,
                status=sw_worst,
                profiles_checked=checked_cnt,
                active_vlan_count=active_cnt,
                trustsec_cts_enabled=cts_enabled,
                blackhole_risks=blackhole_cnt,
                sgt_warnings=sgt_warn_cnt,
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

    return DynVlanReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        profiles_evaluated=len(profiles),
        switches_evaluated=len(summaries),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        switch_summaries=summaries,
        findings=findings,
    )


def render_json(report: DynVlanReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: DynVlanReport) -> str:
    """Render Markdown dynamic VLAN & SGT audit report."""
    lines = [
        f"# ISE Dynamic VLAN & TrustSec SGT Validation (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **AuthZ Profiles:** {report.profiles_evaluated} | **Switches:** {report.switches_evaluated}",
        "",
        "## Switch Readiness Summary",
        "",
        "| Switch | NAD IP | Site | Status | Profiles Checked | Active VLANs | CTS Enabled | Blackhole Risks | SGT Issues |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.switch_summaries:
        lines.append(
            f"| `{s.hostname}` | `{s.nad_ip}` | `{s.site}` | `{s.status}` | {s.profiles_checked} | "
            f"{s.active_vlan_count} | `{s.trustsec_cts_enabled}` | {s.blackhole_risks} | {s.sgt_warnings} |"
        )
    if not report.findings:
        lines.extend(["", "All dynamic VLANs, uplink trunks, and TrustSec SGT configurations validated cleanly."])
        return "\n".join(lines)
    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | `{f.observed}` | `{f.expected}` | {f.message} |")
    return "\n".join(lines)


def render_cli(report: DynVlanReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"ISE Dynamic VLAN & SGT Validator | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | Profiles={report.profiles_evaluated} Switches={report.switches_evaluated}",
        "-" * 96,
    ]
    for s in report.switch_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.hostname:<18} ({s.nad_ip}) vlans={s.active_vlan_count} cts={str(s.trustsec_cts_enabled):<5} "
            f"blackholes={s.blackhole_risks} sgt_issues={s.sgt_warnings}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All dynamic VLANs, trunks, and SGT mappings passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Cross-check ISE AuthZ returned VLANs and SGTs against Catalyst switch VLAN DBs and trunk allowed lists.")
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
    except DynVlanInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = validate_dyn_vlans(doc)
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
