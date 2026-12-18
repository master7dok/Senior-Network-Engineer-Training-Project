#!/usr/bin/env python3
"""Enterprise Cisco Catalyst fleet hardware lifecycle, compliance & wave planner (stdlib only).

Synthesizes 50-site / 2,000-switch multinational inventories (JSON or CSV) across
C9200, C9300, C9400, C9500, C9600, and Legacy Catalyst platforms: computes platform
distribution, IOS-XE release compliance, EoS/LDoS hardware replacement queues,
single-PSU/missing-OOB/Bundle-mode/low-flash remediation backlogs, Lab->Canary->
Office->Critical Manufacturing wave sequencing, and rollback-window capacity.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter, defaultdict
import csv
from dataclasses import asdict, dataclass
from datetime import date
import json
import logging
import math
from pathlib import Path
import re
from typing import Any

LOGGER = logging.getLogger("cisco_hardware_lifecycle_report")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

WAVE_ORDER = [
    ("Wave 1: Lab", ("lab",)),
    ("Wave 2: Canary", ("canary",)),
    ("Wave 3: Office & R&D", ("office", "rd_campus", "rd")),
    ("Wave 4: Critical Manufacturing", ("critical_manufacturing", "manufacturing", "plant")),
]

LEGACY_PREFIXES = ("WS-C", "C2960", "C3560", "C3650", "C3750", "C3850", "C4500", "C450", "C6500", "C6800")

DEFAULT_POLICY: dict[str, Any] = {
    "fleet_id": "multinational-enterprise-fleet",
    "reference_date": "2026-12-18",
    "approved_iosxe_versions": ["17.9.5", "17.12.4", "17.12.5", "17.15.2"],
    "min_flash_gb": 1.6,
    "eol_horizon_days": 365,
    "window_duration_min": 240,
    "rollback_buffer_min": 45,
    "avg_upgrade_min_per_switch": 20,
    "engineer_teams": 4,
    "max_windows_warn": 15,
}


class LifecycleAuditInputError(ValueError):
    """Raised when fleet inventory JSON/CSV or policy parameters fail validation."""


@dataclass(frozen=True)
class LifecycleFinding:
    """Actionable fleet compliance, lifecycle, remediation, or capacity finding."""

    severity: str
    category: str
    scope: str
    affected_count: int
    message: str
    remediation: str


@dataclass(frozen=True)
class WavePlanSummary:
    """Wave execution and rollback-window capacity estimate."""

    wave_name: str
    sites_count: int
    total_switches: int
    upgrade_candidates: int
    already_compliant: int
    hw_replacement_excluded: int
    bundle_mode_blockers: int
    missing_oob_blockers: int
    single_psu_risks: int
    low_flash_blockers: int
    estimated_windows: int
    estimated_change_hours: float


@dataclass(frozen=True)
class LifecycleAuditReport:
    """Synthesized enterprise hardware & IOS-XE lifecycle report."""

    fleet_id: str
    reference_date: str
    status: str
    total_sites: int
    total_switches: int
    platform_distribution: dict[str, int]
    site_tier_distribution: dict[str, int]
    iosxe_compliance_summary: dict[str, int]
    lifecycle_status_summary: dict[str, int]
    remediation_queues: dict[str, int]
    remediation_samples: dict[str, list[str]]
    rollback_window_capacity: dict[str, Any]
    waves: list[WavePlanSummary]
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    findings: list[LifecycleFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def classify_platform(model: str) -> str:
    """Map hardware SKU string to C9200/C9300/C9400/C9500/C9600 or Legacy Catalyst."""
    m = model.strip().upper()
    if m.startswith("C92"):
        return "C9200"
    if m.startswith("C93"):
        return "C9300"
    if m.startswith("C94"):
        return "C9400"
    if m.startswith("C95"):
        return "C9500"
    if m.startswith("C96"):
        return "C9600"
    if any(m.startswith(pfx) for pfx in LEGACY_PREFIXES):
        return "Legacy Catalyst"
    raise LifecycleAuditInputError(f"Unrecognized Cisco Catalyst platform SKU '{model}'.")


def _parse_iso_date(raw: str, field: str, context: str) -> date:
    try:
        return date.fromisoformat(str(raw).strip())
    except ValueError as exc:
        raise LifecycleAuditInputError(f"Invalid ISO date '{raw}' for '{field}' in {context}.") from exc


def _parse_bool(raw: Any, field: str, context: str) -> bool:
    if isinstance(raw, bool):
        return raw
    if isinstance(raw, str):
        norm = raw.strip().lower()
        if norm in {"true", "1", "yes", "y"}:
            return True
        if norm in {"false", "0", "no", "n"}:
            return False
    if isinstance(raw, int) and raw in (0, 1):
        return bool(raw)
    raise LifecycleAuditInputError(f"Invalid boolean '{raw}' for '{field}' in {context}.")


def _normalize_switch(raw: dict[str, Any], idx: int) -> dict[str, Any]:
    ctx = f"switch[{idx}]"
    hostname = str(raw.get("hostname", "")).strip()
    site_id = str(raw.get("site_id", "")).strip()
    site_tier = str(raw.get("site_tier", "")).strip().lower()
    model = str(raw.get("model", "")).strip()
    ios_version = str(raw.get("ios_version", "")).strip()
    boot_mode = str(raw.get("boot_mode", "Install")).strip()

    if not hostname or not site_id or not model or not ios_version:
        raise LifecycleAuditInputError(f"{ctx} missing required hostname/site_id/model/ios_version.")

    valid_tiers = {t for _, tiers in WAVE_ORDER for t in tiers}
    if site_tier not in valid_tiers:
        raise LifecycleAuditInputError(
            f"{ctx} ('{hostname}') invalid site_tier '{site_tier}'. Expected one of: {sorted(valid_tiers)}."
        )

    family = classify_platform(model)
    if boot_mode.lower() not in {"install", "bundle"}:
        raise LifecycleAuditInputError(f"{ctx} ('{hostname}') invalid boot_mode '{boot_mode}'.")

    try:
        psu_count = int(raw.get("psu_count", 2))
        flash_free_gb = float(raw.get("flash_free_gb", 2.0))
    except (TypeError, ValueError) as exc:
        raise LifecycleAuditInputError(f"{ctx} ('{hostname}') invalid numeric psu_count or flash_free_gb.") from exc
    if psu_count < 0 or flash_free_gb < 0.0:
        raise LifecycleAuditInputError(f"{ctx} ('{hostname}') negative psu_count or flash_free_gb.")

    oob = _parse_bool(raw.get("oob_management", True), "oob_management", f"{ctx} ({hostname})")
    hw_eos = _parse_iso_date(str(raw.get("hw_eos_date", "")), "hw_eos_date", f"{ctx} ({hostname})")
    hw_ldos = _parse_iso_date(str(raw.get("hw_ldos_date", "")), "hw_ldos_date", f"{ctx} ({hostname})")
    if hw_ldos < hw_eos:
        raise LifecycleAuditInputError(f"{ctx} ('{hostname}') hw_ldos_date precedes hw_eos_date.")

    return {
        "hostname": hostname,
        "site_id": site_id,
        "site_tier": site_tier,
        "model": model,
        "family": family,
        "ios_version": ios_version,
        "boot_mode": "Install" if boot_mode.lower() == "install" else "Bundle",
        "psu_count": psu_count,
        "oob_management": oob,
        "flash_free_gb": flash_free_gb,
        "hw_eos_date": hw_eos,
        "hw_ldos_date": hw_ldos,
    }


def load_fleet_input(input_path: Path, policy_path: Path | None = None) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    """Load fleet switches from JSON or CSV and validate policy configuration."""
    policy = dict(DEFAULT_POLICY)
    if policy_path is not None:
        try:
            pol_doc = json.loads(policy_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            raise LifecycleAuditInputError(f"Unable to read policy JSON '{policy_path}': {exc}") from exc
        if not isinstance(pol_doc, dict):
            raise LifecycleAuditInputError("Policy JSON root must be an object.")
        policy.update(pol_doc)

    if not input_path.exists():
        raise LifecycleAuditInputError(f"Fleet input file '{input_path}' does not exist.")

    suffix = input_path.suffix.lower()
    raw_switches: list[dict[str, Any]] = []
    if suffix == ".csv":
        try:
            with input_path.open("r", encoding="utf-8", newline="") as fh:
                reader = csv.DictReader(fh)
                if not reader.fieldnames:
                    raise LifecycleAuditInputError(f"CSV file '{input_path}' has no header row.")
                for row in reader:
                    raw_switches.append(dict(row))
        except OSError as exc:
            raise LifecycleAuditInputError(f"Unable to read CSV '{input_path}': {exc}") from exc
    else:
        try:
            doc = json.loads(input_path.read_text(encoding="utf-8"))
        except OSError as exc:
            raise LifecycleAuditInputError(f"Unable to read JSON '{input_path}': {exc}") from exc
        except json.JSONDecodeError as exc:
            raise LifecycleAuditInputError(f"Malformed JSON in '{input_path}': {exc}") from exc
        if not isinstance(doc, dict):
            raise LifecycleAuditInputError("Fleet JSON root must be an object.")
        if isinstance(doc.get("policy"), dict) and policy_path is None:
            policy.update(doc["policy"])
        if "fleet_id" in doc and "fleet_id" not in (doc.get("policy") or {}):
            policy["fleet_id"] = doc["fleet_id"]
        sw_list = doc.get("switches")
        if not isinstance(sw_list, list) or not sw_list:
            raise LifecycleAuditInputError("Fleet JSON must define a non-empty 'switches' list.")
        raw_switches = [s if isinstance(s, dict) else {} for s in sw_list]

    if not raw_switches:
        raise LifecycleAuditInputError(f"Fleet input '{input_path}' contains zero switches.")

    seen_hosts: set[str] = set()
    normalized: list[dict[str, Any]] = []
    for idx, sw in enumerate(raw_switches):
        item = _normalize_switch(sw, idx)
        if item["hostname"] in seen_hosts:
            raise LifecycleAuditInputError(f"Duplicate hostname '{item['hostname']}' in fleet inventory.")
        seen_hosts.add(item["hostname"])
        normalized.append(item)

    _parse_iso_date(str(policy["reference_date"]), "reference_date", "policy")
    for int_fld in ("eol_horizon_days", "window_duration_min", "rollback_buffer_min", "avg_upgrade_min_per_switch", "engineer_teams"):
        val = policy.get(int_fld)
        if isinstance(val, bool) or not isinstance(val, int) or val < 0:
            raise LifecycleAuditInputError(f"Policy '{int_fld}' must be an integer >= 0 (got {val}).")
    if policy["avg_upgrade_min_per_switch"] <= 0 or policy["engineer_teams"] <= 0:
        raise LifecycleAuditInputError("Policy avg_upgrade_min_per_switch and engineer_teams must be > 0.")

    return policy, normalized


def _parse_version_key(ver: str) -> tuple[int, ...]:
    nums = re.findall(r"\d+", ver)
    return tuple(int(n) for n in nums[:4]) if nums else (0,)


def _classify_wave(site_tier: str) -> str:
    for wave_name, tiers in WAVE_ORDER:
        if site_tier in tiers:
            return wave_name
    return "Wave 4: Critical Manufacturing"


def audit_fleet_lifecycle(policy: dict[str, Any], switches: list[dict[str, Any]]) -> LifecycleAuditReport:
    """Synthesize platform distribution, IOS-XE compliance, EoL queues, and wave capacities."""
    ref_date = _parse_iso_date(str(policy["reference_date"]), "reference_date", "policy")
    approved = set(str(v).strip() for v in policy.get("approved_iosxe_versions", []))
    min_flash_gb = float(policy.get("min_flash_gb", 1.6))
    horizon_days = int(policy.get("eol_horizon_days", 365))

    win_dur = int(policy.get("window_duration_min", 240))
    rb_buf = int(policy.get("rollback_buffer_min", 45))
    avg_min = int(policy.get("avg_upgrade_min_per_switch", 20))
    teams = int(policy.get("engineer_teams", 4))
    usable_win = max(0, win_dur - rb_buf)
    per_team_cap = usable_win // avg_min
    cap_per_window = teams * per_team_cap

    platform_dist: Counter[str] = Counter()
    tier_dist: Counter[str] = Counter()
    iosxe_comp: Counter[str] = Counter()
    lifecycle_dist: Counter[str] = Counter()
    remediation_queues: Counter[str] = Counter()
    remediation_samples: dict[str, list[str]] = defaultdict(list)

    wave_buckets: dict[str, list[dict[str, Any]]] = defaultdict(list)
    sites_set: set[str] = set()
    crit_mfg_non_redundant_psu = 0
    crit_mfg_missing_oob = 0

    def record_queue(qname: str, hostname: str) -> None:
        remediation_queues[qname] += 1
        if len(remediation_samples[qname]) < 10:
            remediation_samples[qname].append(hostname)

    for sw in switches:
        sites_set.add(sw["site_id"])
        platform_dist[sw["family"]] += 1
        tier_dist[sw["site_tier"]] += 1

        # Hardware lifecycle state
        days_to_ldos = (sw["hw_ldos_date"] - ref_date).days
        days_to_eos = (sw["hw_eos_date"] - ref_date).days
        if days_to_ldos < 0:
            lc_state = "PAST_LDOS"
        elif days_to_eos < 0:
            lc_state = "APPROACHING_LDOS" if days_to_ldos <= horizon_days else "PAST_EOS_ACTIVE_SUPPORT"
        elif days_to_eos <= horizon_days:
            lc_state = "APPROACHING_EOS"
        else:
            lc_state = "ACTIVE_SUPPORT"
        lifecycle_dist[lc_state] += 1

        # IOS-XE compliance state
        if sw["family"] == "Legacy Catalyst" or lc_state == "PAST_LDOS":
            sw_comp = "LEGACY_HW_REFRESH_REQUIRED"
            record_queue("hardware_replacement_candidates", sw["hostname"])
        elif sw["ios_version"] in approved:
            sw_comp = "COMPLIANT"
        else:
            sw_comp = "NON_COMPLIANT_UPGRADEABLE"
            record_queue("iosxe_upgrade_candidates", sw["hostname"])
        iosxe_comp[sw_comp] += 1

        is_bundle = sw["family"] != "Legacy Catalyst" and sw["boot_mode"] == "Bundle"
        is_low_flash = sw["family"] != "Legacy Catalyst" and sw["flash_free_gb"] < min_flash_gb
        is_single_psu = sw["psu_count"] < 2
        is_missing_oob = not sw["oob_management"]

        if is_bundle:
            record_queue("bundle_mode_switches", sw["hostname"])
        if is_low_flash:
            record_queue("insufficient_flash_switches", sw["hostname"])
        if is_single_psu:
            record_queue("single_psu_switches", sw["hostname"])
        if is_missing_oob:
            record_queue("missing_oob_switches", sw["hostname"])

        wave_name = _classify_wave(sw["site_tier"])
        if wave_name == "Wave 4: Critical Manufacturing":
            if is_single_psu:
                crit_mfg_non_redundant_psu += 1
            if is_missing_oob:
                crit_mfg_missing_oob += 1

        wave_buckets[wave_name].append({
            **sw,
            "lc_state": lc_state,
            "sw_comp": sw_comp,
            "is_bundle": is_bundle,
            "is_low_flash": is_low_flash,
            "is_single_psu": is_single_psu,
            "is_missing_oob": is_missing_oob,
        })

    # Build ordered wave summaries
    waves: list[WavePlanSummary] = []
    for wave_name, _ in WAVE_ORDER:
        items = wave_buckets.get(wave_name, [])
        w_sites = {it["site_id"] for it in items}
        upg_cand = sum(1 for it in items if it["sw_comp"] == "NON_COMPLIANT_UPGRADEABLE")
        compliant = sum(1 for it in items if it["sw_comp"] == "COMPLIANT")
        hw_repl = sum(1 for it in items if it["sw_comp"] == "LEGACY_HW_REFRESH_REQUIRED")
        bundle_cnt = sum(1 for it in items if it["is_bundle"] and it["sw_comp"] != "LEGACY_HW_REFRESH_REQUIRED")
        oob_cnt = sum(1 for it in items if it["is_missing_oob"] and it["sw_comp"] != "LEGACY_HW_REFRESH_REQUIRED")
        psu_cnt = sum(1 for it in items if it["is_single_psu"])
        flash_cnt = sum(1 for it in items if it["is_low_flash"] and it["sw_comp"] != "LEGACY_HW_REFRESH_REQUIRED")

        if upg_cand == 0:
            est_windows = 0
        elif cap_per_window == 0:
            est_windows = -1
        else:
            est_windows = math.ceil(upg_cand / cap_per_window)

        est_hours = round(est_windows * (win_dur / 60.0), 1) if est_windows >= 0 else -1.0
        waves.append(
            WavePlanSummary(
                wave_name=wave_name,
                sites_count=len(w_sites),
                total_switches=len(items),
                upgrade_candidates=upg_cand,
                already_compliant=compliant,
                hw_replacement_excluded=hw_repl,
                bundle_mode_blockers=bundle_cnt,
                missing_oob_blockers=oob_cnt,
                single_psu_risks=psu_cnt,
                low_flash_blockers=flash_cnt,
                estimated_windows=est_windows,
                estimated_change_hours=est_hours,
            )
        )

    # Synthesize actionable findings
    findings: list[LifecycleFinding] = []
    past_ldos = lifecycle_dist.get("PAST_LDOS", 0)
    if past_ldos > 0:
        findings.append(
            LifecycleFinding(
                severity="CRITICAL",
                category="PAST_LDOS_HARDWARE_EXPOSURE",
                scope="FLEET",
                affected_count=past_ldos,
                message=f"{past_ldos} switch(es) are past Last Date of Support (LDoS) as of {ref_date.isoformat()} with zero PSIRT/TAC support.",
                remediation="Route PAST_LDOS hardware to capital refresh queue; exclude from IOS-XE 17.x upgrade waves.",
            )
        )

    approaching_ldos = lifecycle_dist.get("APPROACHING_LDOS", 0)
    if approaching_ldos > 0:
        findings.append(
            LifecycleFinding(
                severity="WARN",
                category="APPROACHING_LDOS_REFRESH_QUEUE",
                scope="FLEET",
                affected_count=approaching_ldos,
                message=f"{approaching_ldos} switch(es) reach hardware LDoS within {horizon_days} days.",
                remediation="Initiate BOM procurement for Catalyst 9200/9300/9400/9500 replacements.",
            )
        )

    non_comp = iosxe_comp.get("NON_COMPLIANT_UPGRADEABLE", 0)
    if non_comp > 0:
        pct = (non_comp / len(switches)) * 100.0
        findings.append(
            LifecycleFinding(
                severity="WARN" if pct < 40.0 else "CRITICAL",
                category="IOSXE_RELEASE_COMPLIANCE_GAP",
                scope="FLEET",
                affected_count=non_comp,
                message=f"{non_comp} upgradeable Catalyst 9K switch(es) ({pct:.1f}% of fleet) run non-approved IOS-XE releases.",
                remediation="Schedule staged upgrades across Lab -> Canary -> Office & R&D -> Critical Manufacturing waves.",
            )
        )

    bundle_q = remediation_queues.get("bundle_mode_switches", 0)
    if bundle_q > 0:
        findings.append(
            LifecycleFinding(
                severity="WARN",
                category="BUNDLE_MODE_REMEDIATION_BACKLOG",
                scope="PRE_UPGRADE_QUEUE",
                affected_count=bundle_q,
                message=f"{bundle_q} Catalyst 9K switch(es) boot in legacy Bundle (.bin) mode instead of Install mode.",
                remediation="Convert to Install mode (`install add file ... activate commit`) prior to wave execution.",
            )
        )

    oob_q = remediation_queues.get("missing_oob_switches", 0)
    if oob_q > 0:
        sev = "CRITICAL" if crit_mfg_missing_oob > 0 else "WARN"
        findings.append(
            LifecycleFinding(
                severity=sev,
                category="MISSING_OOB_MANAGEMENT_EXPOSURE",
                scope="PRE_UPGRADE_QUEUE",
                affected_count=oob_q,
                message=f"{oob_q} switch(es) lack Out-of-Band (OOB) console/management access ({crit_mfg_missing_oob} in Critical Manufacturing).",
                remediation="Deploy cellular/serial console servers before unattended remote IOS-XE reloads.",
            )
        )

    psu_q = remediation_queues.get("single_psu_switches", 0)
    if psu_q > 0:
        sev = "CRITICAL" if crit_mfg_non_redundant_psu > 0 else "WARN"
        findings.append(
            LifecycleFinding(
                severity=sev,
                category="SINGLE_PSU_REDUNDANCY_GAP",
                scope="PRE_UPGRADE_QUEUE",
                affected_count=psu_q,
                message=f"{psu_q} switch(es) operate on a single PSU ({crit_mfg_non_redundant_psu} in Critical Manufacturing).",
                remediation="Install dual redundant PSUs on Critical Manufacturing closets prior to reload windows.",
            )
        )

    flash_q = remediation_queues.get("insufficient_flash_switches", 0)
    if flash_q > 0:
        findings.append(
            LifecycleFinding(
                severity="WARN",
                category="INSUFFICIENT_FLASH_HEADROOM_BACKLOG",
                scope="PRE_UPGRADE_QUEUE",
                affected_count=flash_q,
                message=f"{flash_q} Catalyst 9K switch(es) have < {min_flash_gb:.1f} GB free flash.",
                remediation="Execute automated `install remove inactive` pre-cleanup job ahead of image staging.",
            )
        )

    if cap_per_window == 0 and non_comp > 0:
        findings.append(
            LifecycleFinding(
                severity="CRITICAL",
                category="ROLLBACK_WINDOW_ZERO_CAPACITY",
                scope="CAPACITY",
                affected_count=non_comp,
                message=f"Maintenance window ({win_dur}m) minus rollback buffer ({rb_buf}m) = {usable_win}m cannot fit a {avg_min}m switch upgrade.",
                remediation="Extend maintenance window duration or reduce upgrade duration using xFSU/ISSU.",
            )
        )
    else:
        max_w = max((w.estimated_windows for w in waves), default=0)
        if max_w > int(policy.get("max_windows_warn", 15)):
            findings.append(
                LifecycleFinding(
                    severity="INFO",
                    category="LARGE_WAVE_WINDOW_REQUIREMENT",
                    scope="CAPACITY",
                    affected_count=max_w,
                    message=f"Largest wave requires {max_w} maintenance windows at {cap_per_window} switches/window capacity.",
                    remediation="Increase parallel execution teams (`engineer_teams`) or split regional sub-waves.",
                )
            )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    else:
        status = "COMPLIANT"

    total_windows = sum(w.estimated_windows for w in waves if w.estimated_windows > 0)
    capacity_summary = {
        "window_duration_min": win_dur,
        "rollback_buffer_min": rb_buf,
        "usable_upgrade_min": usable_win,
        "avg_upgrade_min_per_switch": avg_min,
        "engineer_teams": teams,
        "switches_per_team_per_window": per_team_cap,
        "fleet_capacity_per_window": cap_per_window,
        "total_estimated_windows": total_windows if cap_per_window > 0 else -1,
        "total_estimated_change_hours": round(total_windows * (win_dur / 60.0), 1) if cap_per_window > 0 else -1.0,
    }

    return LifecycleAuditReport(
        fleet_id=str(policy.get("fleet_id", "multinational-enterprise-fleet")),
        reference_date=ref_date.isoformat(),
        status=status,
        total_sites=len(sites_set),
        total_switches=len(switches),
        platform_distribution=dict(sorted(platform_dist.items())),
        site_tier_distribution=dict(sorted(tier_dist.items())),
        iosxe_compliance_summary=dict(sorted(iosxe_comp.items())),
        lifecycle_status_summary=dict(sorted(lifecycle_dist.items())),
        remediation_queues={
            "hardware_replacement_candidates": remediation_queues.get("hardware_replacement_candidates", 0),
            "iosxe_upgrade_candidates": remediation_queues.get("iosxe_upgrade_candidates", 0),
            "bundle_mode_switches": remediation_queues.get("bundle_mode_switches", 0),
            "single_psu_switches": remediation_queues.get("single_psu_switches", 0),
            "missing_oob_switches": remediation_queues.get("missing_oob_switches", 0),
            "insufficient_flash_switches": remediation_queues.get("insufficient_flash_switches", 0),
        },
        remediation_samples={k: v for k, v in sorted(remediation_samples.items())},
        rollback_window_capacity=capacity_summary,
        waves=waves,
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        findings=findings,
    )


def render_json(report: LifecycleAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: LifecycleAuditReport) -> str:
    """Render Markdown executive lifecycle & wave capacity report."""
    cap = report.rollback_window_capacity
    lines = [
        f"# Enterprise Cisco Hardware Lifecycle & Wave Upgrade Audit (`{report.fleet_id}`)",
        "",
        f"- **Reference Date:** `{report.reference_date}` | **Overall Status:** `{report.status}`",
        f"- **Fleet Scope:** {report.total_sites} sites · {report.total_switches} switches",
        (
            f"- **Rollback Window Model:** {cap['window_duration_min']} min total - {cap['rollback_buffer_min']} min rollback reserve = "
            f"**{cap['usable_upgrade_min']} min usable** ({cap['switches_per_team_per_window']} switches/team x {cap['engineer_teams']} teams = "
            f"**{cap['fleet_capacity_per_window']} switches/window**)"
        ),
        "",
        "## Platform Distribution",
        "",
        "| Platform Family | Switches | Fleet Share |",
        "| --- | ---: | ---: |",
    ]
    for fam, cnt in report.platform_distribution.items():
        pct = (cnt / report.total_switches) * 100.0
        lines.append(f"| `{fam}` | {cnt} | {pct:.1f}% |")

    lines.extend([
        "",
        "## IOS-XE Compliance & Hardware Lifecycle Summary",
        "",
        "| Classification | Count |",
        "| --- | ---: |",
    ])
    for k, v in report.iosxe_compliance_summary.items():
        lines.append(f"| `{k}` | {v} |")
    for k, v in report.lifecycle_status_summary.items():
        lines.append(f"| Lifecycle: `{k}` | {v} |")

    lines.extend([
        "",
        "## Pre-Upgrade Remediation Queues",
        "",
        "| Remediation Queue | Count | Sample Hostnames |",
        "| --- | ---: | --- |",
    ])
    for qname, cnt in report.remediation_queues.items():
        samples = ", ".join(report.remediation_samples.get(qname, [])[:4]) or "-"
        lines.append(f"| `{qname}` | {cnt} | `{samples}` |")

    lines.extend([
        "",
        "## Wave Prioritization & Rollback-Window Capacity",
        "",
        "| Wave | Sites | Total | Upgradeable | Compliant | HW Refresh | Bundle | No OOB | 1 PSU | Low Flash | Est. Windows | Est. Hours |",
        "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ])
    for w in report.waves:
        win_str = str(w.estimated_windows) if w.estimated_windows >= 0 else "BLOCKED"
        hr_str = f"{w.estimated_change_hours:.1f}" if w.estimated_change_hours >= 0 else "BLOCKED"
        lines.append(
            f"| {w.wave_name} | {w.sites_count} | {w.total_switches} | {w.upgrade_candidates} | "
            f"{w.already_compliant} | {w.hw_replacement_excluded} | {w.bundle_mode_blockers} | "
            f"{w.missing_oob_blockers} | {w.single_psu_risks} | {w.low_flash_blockers} | {win_str} | {hr_str} |"
        )

    if report.findings:
        lines.extend([
            "",
            "## Findings & Program Actions",
            "",
            "| Severity | Scope | Category | Affected | Message |",
            "| --- | --- | --- | ---: | --- |",
        ])
        for f in report.findings:
            lines.append(f"| `{f.severity}` | `{f.scope}` | `{f.category}` | {f.affected_count} | {f.message} |")

    lines.extend([
        "",
        "## Governance & Rollback Guardrail",
        "",
        "> Never schedule `Wave 4: Critical Manufacturing` before `Wave 1: Lab` and `Wave 2: Canary` sign-off; clear Bundle-mode, low-flash (`< 1.6 GB`), and missing-OOB remediation queues before dispatching change windows, and preserve >= 45 min rollback buffer at the end of every window.",
    ])
    return "\n".join(lines)


def should_fail(report: LifecycleAuditReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Synthesize enterprise Catalyst hardware lifecycle, IOS-XE compliance, remediation queues, and wave capacity."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to fleet inventory JSON or CSV (default: bundled 50-site/2,000-switch sample_input.json).",
    )
    parser.add_argument(
        "--policy",
        type=Path,
        default=None,
        help="Optional policy JSON override (useful when passing a CSV fleet file).",
    )
    parser.add_argument(
        "--reference-date",
        type=str,
        default=None,
        help="Override policy reference date (YYYY-MM-DD).",
    )
    parser.add_argument(
        "--window-minutes",
        type=int,
        default=None,
        help="Override maintenance window duration in minutes.",
    )
    parser.add_argument(
        "--rollback-buffer-minutes",
        type=int,
        default=None,
        help="Override mandatory rollback reserve in minutes.",
    )
    parser.add_argument(
        "--teams",
        type=int,
        default=None,
        help="Override parallel execution team count.",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
        default="critical",
        help="Minimum severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        "--output",
        dest="out",
        type=Path,
        help="Optional file path to write report (writes stdout if omitted).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured stderr logging level (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        policy, switches = load_fleet_input(args.input, args.policy)
        if args.reference_date is not None:
            _parse_iso_date(args.reference_date, "reference-date", "CLI")
            policy["reference_date"] = args.reference_date
        if args.window_minutes is not None:
            if args.window_minutes < 0:
                raise LifecycleAuditInputError("--window-minutes must be >= 0.")
            policy["window_duration_min"] = args.window_minutes
        if args.rollback_buffer_minutes is not None:
            if args.rollback_buffer_minutes < 0:
                raise LifecycleAuditInputError("--rollback-buffer-minutes must be >= 0.")
            policy["rollback_buffer_min"] = args.rollback_buffer_minutes
        if args.teams is not None:
            if args.teams <= 0:
                raise LifecycleAuditInputError("--teams must be > 0.")
            policy["engineer_teams"] = args.teams
    except LifecycleAuditInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = audit_fleet_lifecycle(policy, switches)
    LOGGER.info(
        "Audited %d switches across %d sites -> status=%s upgradeable=%d hw_refresh=%d",
        report.total_switches,
        report.total_sites,
        report.status,
        report.remediation_queues["iosxe_upgrade_candidates"],
        report.remediation_queues["hardware_replacement_candidates"],
    )

    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
