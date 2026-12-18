#!/usr/bin/env python3
"""Cisco Catalyst 9200/9300/9400/9500/9600 IOS-XE upgrade pre-flight readiness validator (stdlib only).

Validates Install vs Bundle mode, boot variables (packages.conf + manual boot),
per-member flash headroom (>= 1.6 GB), xFSU eligibility (C9300 Install, 802.1D
STP blocker vs RSTP/MSTP pass, FPGA cold-reload warning), ISSU dual-SUP/SVL
constraints (C9400/9500/9600 only — never C9200/9300), LACP fast timers,
StackWise/SVL health, PSU redundancy, and OSPF/BGP pre-snapshot parity.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger("cisco_iosxe_upgrade_readiness")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "BLOCK": 3}

MIN_FLASH_FREE_GB = 1.6

ISSU_CAPABLE_FAMILIES = frozenset({"C9400", "C9500", "C9600"})
NO_ISSU_FAMILIES = frozenset({"C9200", "C9300"})
BOOTFLASH_FAMILIES = frozenset({"C9400", "C9500", "C9600"})


class UpgradeReadinessInputError(ValueError):
    """Raised when switch pre-flight inventory JSON fails schema checks."""


@dataclass(frozen=True)
class ReadinessFinding:
    """Single pre-flight check PASS/WARN/BLOCK finding."""

    severity: str
    category: str
    hostname: str
    platform: str
    check_area: str
    expected: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SwitchReadinessResult:
    """Per-switch IOS-XE upgrade readiness verdict and CLI checklist."""

    hostname: str
    platform: str
    family: str
    topology: str
    current_version: str
    target_version: str
    upgrade_method: str
    mode: str
    min_member_flash_gb: float
    verdict: str  # PASS, WARN, BLOCK
    block_count: int
    warn_count: int
    preflight_cli_checklist: list[str]
    rollback_commands: list[str]
    findings: list[ReadinessFinding]


@dataclass(frozen=True)
class UpgradeReadinessReport:
    """Fleet/change-window IOS-XE upgrade readiness report."""

    change_id: str
    overall_status: str  # PASS, WARN, BLOCK
    switches_evaluated: int
    pass_count: int
    warn_count: int
    block_count: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    switches: list[SwitchReadinessResult]
    findings: list[ReadinessFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def resolve_platform_family(platform: str) -> str:
    """Normalize Catalyst 9000 SKU string into C9200/C9300/C9400/C9500/C9600 family."""
    p = platform.strip().upper()
    if p.startswith("C92"):
        return "C9200"
    if p.startswith("C93"):
        return "C9300"
    if p.startswith("C94"):
        return "C9400"
    if p.startswith("C95"):
        return "C9500"
    if p.startswith("C96"):
        return "C9600"
    raise UpgradeReadinessInputError(
        f"Unsupported Catalyst platform '{platform}'. Supported families: C9200, C9300, C9400, C9500, C9600."
    )


def load_readiness_input(path: Path) -> dict[str, Any]:
    """Load and validate upgrade pre-flight JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise UpgradeReadinessInputError(f"Unable to read upgrade readiness file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise UpgradeReadinessInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise UpgradeReadinessInputError("Upgrade readiness root must be a JSON object.")
    switches = doc.get("switches")
    if not isinstance(switches, list) or not switches:
        raise UpgradeReadinessInputError("Input JSON must contain a non-empty 'switches' list.")

    seen_hosts: set[str] = set()
    for idx, sw in enumerate(switches):
        if not isinstance(sw, dict):
            raise UpgradeReadinessInputError(f"Switch at index {idx} must be an object.")
        host = str(sw.get("hostname", "")).strip()
        if not host or host in seen_hosts:
            raise UpgradeReadinessInputError(f"Empty or duplicate hostname '{host}' at index {idx}.")
        seen_hosts.add(host)

        platform = str(sw.get("platform", "")).strip()
        resolve_platform_family(platform)

        method = str(sw.get("upgrade_method", "install")).strip().lower()
        if method not in {"install", "xfsu", "issu"}:
            raise UpgradeReadinessInputError(
                f"Switch '{host}' invalid upgrade_method '{method}' (use install, xfsu, or issu)."
            )

        members = sw.get("members")
        if not isinstance(members, list) or not members:
            raise UpgradeReadinessInputError(f"Switch '{host}' must define a non-empty 'members' list.")
        for m_idx, member in enumerate(members):
            if not isinstance(member, dict):
                raise UpgradeReadinessInputError(f"Member {m_idx} on '{host}' must be an object.")
            flash = member.get("free_flash_gb")
            if isinstance(flash, bool) or not isinstance(flash, (int, float)) or float(flash) < 0:
                raise UpgradeReadinessInputError(
                    f"Switch '{host}' member {m_idx} invalid free_flash_gb '{flash}'."
                )

        for int_fld in ("psu_online_count", "psu_failed_count", "ospf_neighbors_expected",
                        "ospf_neighbors_full", "bgp_peers_expected", "bgp_peers_established"):
            if int_fld in sw:
                val = sw[int_fld]
                if isinstance(val, bool) or not isinstance(val, int) or val < 0:
                    raise UpgradeReadinessInputError(f"Switch '{host}' invalid '{int_fld}': {val}")

    return doc


def _build_cli_checklist(sw: dict[str, Any], family: str, method: str) -> tuple[list[str], list[str]]:
    fs = "bootflash:" if family in BOOTFLASH_FAMILIES else "flash:"
    topology = str(sw.get("topology", "standalone")).lower()
    checklist = [
        "show version",
        "show boot",
        f"dir {fs}",
        "install remove inactive",
        "show env power all",
        "show spanning-tree summary",
        "show etherchannel summary",
    ]
    if topology == "stack":
        checklist.insert(3, "show switch")
        checklist.insert(4, "show switch stack-ports summary")
    elif topology == "svl":
        checklist.insert(3, "show stackwise-virtual link")
        checklist.insert(4, "show stackwise-virtual dual-active-detection")
        checklist.insert(5, "show redundancy")
    elif family in {"C9400", "C9600"}:
        checklist.insert(3, "show redundancy")

    if method == "xfsu":
        checklist.append("show xfsu eligibility")
    elif method == "issu":
        checklist.append("show issu state detail")

    if int(sw.get("ospf_neighbors_expected", 0)) > 0:
        checklist.append("show ip ospf neighbor")
    if int(sw.get("bgp_peers_expected", 0)) > 0:
        checklist.append("show bgp all summary")

    target_bin = str(sw.get("target_image", f"cat9k_iosxe.{sw.get('target_version', '17.12.4')}.SPA.bin"))
    if method == "xfsu":
        rollback = [
            "install abort xfsu",
            "install rollback to committed",
            f"! Verify {fs}packages.conf integrity via 'show boot' before re-attempting reload",
        ]
    elif method == "issu":
        rollback = [
            "install abort issu",
            "install rollback to committed",
            "show issu state detail",
        ]
    else:
        rollback = [
            "install rollback to committed",
            f"! Emergency ROMMON recovery: boot {fs}{target_bin} or prior packages.conf",
        ]
    return checklist, rollback


def evaluate_switch(sw: dict[str, Any], min_flash_gb: float) -> SwitchReadinessResult:
    """Evaluate all pre-flight readiness gates for a single Catalyst switch/stack."""
    host = str(sw["hostname"]).strip()
    platform = str(sw["platform"]).strip()
    family = resolve_platform_family(platform)
    topology = str(sw.get("topology", "standalone")).strip().lower()
    current_ver = str(sw.get("current_version", "unknown"))
    target_ver = str(sw.get("target_version", "unknown"))
    method = str(sw.get("upgrade_method", "install")).strip().lower()
    mode = str(sw.get("mode", "Install")).strip()
    expected_fs = "bootflash:" if family in BOOTFLASH_FAMILIES else "flash:"
    expected_boot = f"{expected_fs}packages.conf"

    findings: list[ReadinessFinding] = []

    def add(severity: str, category: str, area: str, expected: Any, observed: Any, message: str, remediation: str) -> None:
        findings.append(
            ReadinessFinding(
                severity=severity,
                category=category,
                hostname=host,
                platform=platform,
                check_area=area,
                expected=expected,
                observed=observed,
                message=message,
                remediation=remediation,
            )
        )

    # 1. Install vs Bundle mode
    if mode.lower() != "install":
        add(
            "BLOCK",
            "BUNDLE_MODE_BLOCKER",
            "boot_mode",
            "Install",
            mode,
            f"{host} is running in {mode} mode; Cisco Catalyst 9K Install/xFSU/ISSU workflows require Install mode.",
            f"Convert to Install mode first via `install add file {expected_fs}<image>.bin activate commit`.",
        )

    # 2. Boot variable & manual boot
    boot_var = str(sw.get("boot_variable", "")).strip()
    manual_boot = bool(sw.get("manual_boot", False))
    if manual_boot:
        add(
            "BLOCK",
            "MANUAL_BOOT_ENABLED",
            "boot_config",
            "MANUAL_BOOT=no",
            "MANUAL_BOOT=yes",
            f"{host} has `boot manual` enabled; switch will halt at ROMMON/switch: prompt upon reload.",
            "Configure `no boot manual` in global config and save with `write memory`.",
        )

    if not boot_var or "packages.conf" not in boot_var.lower() or not boot_var.lower().startswith(expected_fs):
        add(
            "BLOCK",
            "INVALID_BOOT_VARIABLE",
            "boot_config",
            expected_boot,
            boot_var or "<unset>",
            f"Boot variable '{boot_var or '<unset>'}' does not match expected '{expected_boot}'.",
            f"Run `no boot system` then `boot system {expected_boot}` and verify `show boot`.",
        )

    # 3. Free flash headroom per stack member / supervisor
    members = sw["members"]
    member_flashes: list[float] = []
    for idx, member in enumerate(members):
        m_id = str(member.get("member_id", f"member-{idx + 1}"))
        free_gb = float(member["free_flash_gb"])
        member_flashes.append(free_gb)
        if free_gb < min_flash_gb:
            add(
                "BLOCK",
                "INSUFFICIENT_FLASH_HEADROOM",
                "storage",
                f">={min_flash_gb:.1f} GB",
                f"{m_id}: {free_gb:.2f} GB",
                f"Member '{m_id}' on {host} has {free_gb:.2f} GB free flash (below {min_flash_gb:.1f} GB threshold).",
                f"Run `install remove inactive` and purge obsolete crashinfo/core/.bin files from {m_id}.",
            )
        m_state = str(member.get("state", "Ready")).strip()
        if topology == "stack" and m_state.lower() != "ready":
            add(
                "BLOCK",
                "STACK_MEMBER_NOT_READY",
                "stackwise",
                "Ready",
                f"{m_id}: {m_state}",
                f"Stack member '{m_id}' state is '{m_state}' instead of 'Ready'.",
                "Resolve stack member initialization/version mismatch before starting upgrade.",
            )

    # 4. StackWise / SVL topology health
    if topology == "stack":
        if not bool(sw.get("stack_ring_redundant", True)):
            add(
                "BLOCK",
                "STACKWISE_HALF_RING_BROKEN",
                "stackwise",
                "Full redundant ring",
                "Half-ring / broken stack port",
                f"{host} StackWise ring is operating in degraded half-ring state.",
                "Reseat or replace failed StackWise cable and verify `show switch stack-ports summary` shows OK/OK.",
            )
        cfg_reg = str(sw.get("config_register", "0x102")).strip().lower()
        if cfg_reg != "0x102":
            add(
                "WARN",
                "NON_STANDARD_CONFIG_REGISTER",
                "boot_config",
                "0x102",
                cfg_reg,
                f"{host} config-register is '{cfg_reg}' instead of '0x102'.",
                "Verify `config-register 0x102` before reload.",
            )
    elif topology == "svl":
        svl_links = int(sw.get("svl_links_up", 2))
        if svl_links < 2:
            add(
                "BLOCK",
                "SVL_LINK_DEGRADED",
                "stackwise_virtual",
                ">=2 SVL links UP",
                svl_links,
                f"{host} StackWise Virtual has only {svl_links} SVL link(s) UP.",
                "Restore redundant 2+ SVL links (`show stackwise-virtual link`) before ISSU/upgrade.",
            )
        if not bool(sw.get("svl_dad_configured", True)):
            add(
                "WARN",
                "SVL_DAD_MISSING",
                "stackwise_virtual",
                "DAD configured",
                "Disabled",
                f"{host} SVL lacks Dual-Active Detection (DAD); dual-active split risk during reload.",
                "Configure ePAGP or fast-hello DAD link prior to maintenance.",
            )

    # 5. xFSU eligibility checks
    stp_mode = str(sw.get("stp_mode", "rapid-pvst")).strip().lower()
    if method == "xfsu":
        if family != "C9300" and not bool(sw.get("xfsu_supported", False)):
            add(
                "BLOCK",
                "XFSU_UNSUPPORTED_PLATFORM",
                "xfsu",
                "C9300 (Install mode)",
                platform,
                f"xFSU is targeted at Catalyst 9300; {platform} requires standard Install reload or ISSU (9400/9500/9600).",
                "Switch upgrade_method to `issu` (C9400/9500/9600) or `install` (C9200).",
            )
        if stp_mode in {"802.1d", "pvst", "pvst+", "ieee"}:
            add(
                "BLOCK",
                "XFSU_STP_802_1D_BLOCKER",
                "xfsu",
                "RSTP (rapid-pvst) or MSTP",
                sw.get("stp_mode"),
                f"Legacy 802.1D/PVST+ STP mode ('{sw.get('stp_mode')}') blocks xFSU on {host}.",
                "Migrate STP mode to `spanning-tree mode rapid-pvst` or `mst` and re-run `show xfsu eligibility`.",
            )
        if bool(sw.get("fpga_upgrade_required", False)):
            strict_xfsu = bool(sw.get("require_xfsu_fast_reload", False))
            add(
                "BLOCK" if strict_xfsu else "WARN",
                "XFSU_FPGA_COLD_RELOAD_FORCED",
                "xfsu",
                "No FPGA change",
                "FPGA upgrade required",
                f"{host} target release triggers an FPGA/microcode update, forcing a full cold reload (~10 min) instead of xFSU.",
                "Budget a full cold-reload maintenance window or pre-upgrade FPGA in a prior maintenance cycle.",
            )
        if "xfsu_eligible" in sw and not bool(sw["xfsu_eligible"]):
            reason = str(sw.get("xfsu_block_reason", "show xfsu eligibility reported NOT ELIGIBLE"))
            add(
                "BLOCK",
                "XFSU_INELIGIBLE",
                "xfsu",
                "ELIGIBLE",
                reason,
                f"`show xfsu eligibility` failed on {host}: {reason}.",
                "Resolve reported xFSU blocker or fall back to standard `install add ... activate commit` reload.",
            )

    # 6. ISSU dual-SUP / SVL checks
    if method == "issu":
        if family in NO_ISSU_FAMILIES:
            add(
                "BLOCK",
                "ISSU_UNSUPPORTED_PLATFORM",
                "issu",
                "C9400 / C9500 / C9600 only",
                platform,
                f"{platform} ({family}) NEVER supports ISSU; C9200/C9300 lack dual-SUP/SVL ISSU architecture.",
                "Use `xfsu` (C9300 eligible paths) or standard `install` reload instead of `issu`.",
            )
        else:
            if len(members) < 2 or topology not in {"dual_sup", "svl"}:
                add(
                    "BLOCK",
                    "ISSU_NO_REDUNDANT_SUP_OR_SVL",
                    "issu",
                    "Dual-SUP or SVL (>=2 members)",
                    f"{topology} ({len(members)} member)",
                    f"ISSU on {host} requires redundant Dual-SUP (C9400/9600) or StackWise Virtual (C9500/9600).",
                    "Install redundant standby supervisor or schedule cold Install reload.",
                )
            red_state = str(sw.get("redundancy_state", "SSO")).strip().upper()
            standby_states = [
                str(m.get("state", "")).strip().upper()
                for m in members
                if str(m.get("role", "")).strip().lower() in {"standby", "svl_standby"}
            ]
            if red_state != "SSO" or (standby_states and any(s not in {"STANDBY HOT", "READY", "STANDBY_HOT"} for s in standby_states)):
                add(
                    "BLOCK",
                    "ISSU_REDUNDANCY_NOT_SSO_HOT",
                    "issu",
                    "SSO / STANDBY HOT",
                    f"{red_state} ({standby_states or 'unknown'})",
                    f"{host} redundancy is not in SSO STANDBY HOT state; ISSU cannot proceed.",
                    "Confirm `show redundancy` shows `Operational Mode = SSO` and `STANDBY HOT` before ISSU.",
                )
            if not bool(sw.get("issu_compatible_path", True)):
                add(
                    "BLOCK",
                    "ISSU_INCOMPATIBLE_RELEASE_PATH",
                    "issu",
                    "Supported ISSU matrix step",
                    f"{current_ver} -> {target_ver}",
                    f"ISSU upgrade path {current_ver} -> {target_ver} is outside Cisco ISSU compatibility matrix.",
                    "Stage an intermediate ISSU hop or schedule a cold `install add ... activate commit` window.",
                )

    # 7. LACP fast timer warning
    lacp_rate = str(sw.get("lacp_rate", "normal")).strip().lower()
    if lacp_rate == "fast":
        add(
            "WARN",
            "LACP_FAST_TIMER_RELOAD_RISK",
            "port_channel",
            "lacp rate normal (30s) during upgrade",
            "lacp rate fast (1s / 3s timeout)",
            f"{host} has LACP `fast` timers configured; 3s timeout can drop port-channels during xFSU/ISSU/switchover pause.",
            "Temporarily configure `lacp rate normal` on uplink member interfaces during the upgrade window.",
        )

    # 8. PSU redundancy
    psu_failed = int(sw.get("psu_failed_count", 0))
    psu_online = int(sw.get("psu_online_count", 2))
    if psu_failed > 0:
        add(
            "BLOCK",
            "PSU_FAULT_DETECTED",
            "power",
            "0 failed PSUs",
            f"{psu_failed} failed PSU(s)",
            f"{host} has {psu_failed} faulted power supply; reloading under degraded hardware risks outage.",
            "Replace failed PSU before initiating IOS-XE software upgrade.",
        )
    elif psu_online < 2:
        add(
            "WARN",
            "PSU_NO_REDUNDANCY_DURING_UPGRADE",
            "power",
            ">=2 online PSUs",
            psu_online,
            f"{host} operates with only {psu_online} online PSU during upgrade window.",
            "Verify stable AC power feed or schedule on redundant power before upgrade.",
        )

    # 9. OSPF / BGP pre-snapshot parity
    if not bool(sw.get("pre_snapshot_captured", True)):
        add(
            "WARN",
            "PRE_SNAPSHOT_MISSING",
            "routing_parity",
            "Pre-change OSPF/BGP/MAC/ARP snapshot captured",
            "Missing",
            f"{host} lacks a pre-upgrade routing/L2 state snapshot for deterministic post-change diffing.",
            "Capture `show ip route summary`, `show ip ospf neighbor`, and `show bgp all summary` prior to install.",
        )

    ospf_exp = int(sw.get("ospf_neighbors_expected", 0))
    ospf_full = int(sw.get("ospf_neighbors_full", ospf_exp))
    if ospf_full < ospf_exp:
        add(
            "BLOCK",
            "ROUTING_PRE_CHECK_PARITY_FAILURE",
            "routing_parity",
            f"OSPF Full={ospf_exp}",
            f"OSPF Full={ospf_full}",
            f"{host} pre-check shows {ospf_full}/{ospf_exp} OSPF FULL adjacencies before upgrade.",
            "Stabilize missing OSPF adjacency before reloading or performing switchover.",
        )

    bgp_exp = int(sw.get("bgp_peers_expected", 0))
    bgp_est = int(sw.get("bgp_peers_established", bgp_exp))
    if bgp_est < bgp_exp:
        add(
            "BLOCK",
            "ROUTING_PRE_CHECK_PARITY_FAILURE",
            "routing_parity",
            f"BGP Established={bgp_exp}",
            f"BGP Established={bgp_est}",
            f"{host} pre-check shows {bgp_est}/{bgp_exp} BGP Established peers before upgrade.",
            "Restore missing BGP peerings before starting software upgrade.",
        )

    block_cnt = sum(1 for f in findings if f.severity == "BLOCK")
    warn_cnt = sum(1 for f in findings if f.severity == "WARN")
    verdict = "BLOCK" if block_cnt > 0 else ("WARN" if warn_cnt > 0 else "PASS")
    checklist, rollback = _build_cli_checklist(sw, family, method)

    return SwitchReadinessResult(
        hostname=host,
        platform=platform,
        family=family,
        topology=topology,
        current_version=current_ver,
        target_version=target_ver,
        upgrade_method=method,
        mode=mode,
        min_member_flash_gb=round(min(member_flashes), 2),
        verdict=verdict,
        block_count=block_cnt,
        warn_count=warn_cnt,
        preflight_cli_checklist=checklist,
        rollback_commands=rollback,
        findings=findings,
    )


def evaluate_upgrade_readiness(doc: dict[str, Any]) -> UpgradeReadinessReport:
    """Evaluate all Catalyst 9K switches and synthesize fleet upgrade readiness report."""
    change_id = str(doc.get("change_id", "iosxe-preflight-audit"))
    min_flash_gb = float(doc.get("min_flash_gb", MIN_FLASH_FREE_GB))

    results = [evaluate_switch(sw, min_flash_gb) for sw in doc["switches"]]
    all_findings = [f for r in results for f in r.findings]
    all_findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.hostname, f.category))

    sev_counts = Counter(f.severity for f in all_findings)
    cat_counts = Counter(f.category for f in all_findings)
    verdicts = Counter(r.verdict for r in results)

    if verdicts.get("BLOCK", 0) > 0:
        overall = "BLOCK"
    elif verdicts.get("WARN", 0) > 0:
        overall = "WARN"
    else:
        overall = "PASS"

    return UpgradeReadinessReport(
        change_id=change_id,
        overall_status=overall,
        switches_evaluated=len(results),
        pass_count=verdicts.get("PASS", 0),
        warn_count=verdicts.get("WARN", 0),
        block_count=verdicts.get("BLOCK", 0),
        counts_by_severity={k: sev_counts[k] for k in ("BLOCK", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        switches=results,
        findings=all_findings,
    )


def render_json(report: UpgradeReadinessReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: UpgradeReadinessReport) -> str:
    """Render Markdown pre-flight readiness report with exact per-switch CLI checklists."""
    lines = [
        f"# Cisco IOS-XE Upgrade Pre-Flight Readiness Report (`{report.change_id}`)",
        "",
        f"- **Overall Status:** `{report.overall_status}`",
        f"- **Switches Evaluated:** {report.switches_evaluated} (PASS={report.pass_count}, WARN={report.warn_count}, BLOCK={report.block_count})",
        (
            f"- **Severity Counts:** BLOCK={report.counts_by_severity.get('BLOCK', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
        "## Per-Switch Readiness Summary",
        "",
        "| Hostname | Platform | Method | Mode | Min Flash (GB) | Verdict | Blockers | Warnings |",
        "| --- | --- | --- | --- | ---: | --- | ---: | ---: |",
    ]
    for s in report.switches:
        lines.append(
            f"| `{s.hostname}` | `{s.platform}` | `{s.upgrade_method}` | `{s.mode}` | "
            f"{s.min_member_flash_gb:.2f} | `{s.verdict}` | {s.block_count} | {s.warn_count} |"
        )

    if report.findings:
        lines.extend([
            "",
            "## Pre-Flight Findings & Blockers",
            "",
            "| Severity | Hostname | Check Area | Category | Expected | Observed | Message |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.hostname}` | `{f.check_area}` | `{f.category}` | "
                f"`{f.expected}` | `{f.observed}` | {f.message} |"
            )

    lines.extend(["", "## Exact Pre-Flight CLI Checklists & Rollback Guardrails", ""])
    for s in report.switches:
        lines.append(f"### `{s.hostname}` (`{s.platform}` · `{s.upgrade_method}` · `{s.verdict}`)")
        lines.append("```text")
        lines.extend(s.preflight_cli_checklist)
        lines.append("! Rollback:")
        lines.extend(s.rollback_commands)
        lines.append("```")
        lines.append("")

    return "\n".join(lines)


def should_fail(report: UpgradeReadinessReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Pre-flight validator for Catalyst 9200/9300/9400/9500/9600 IOS-XE upgrades (Install/xFSU/ISSU)."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to switch readiness snapshot JSON (default: bundled sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("block", "warn", "info", "none"),
        default="block",
        help="Minimum severity triggering exit code 2 (default: block).",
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
        doc = load_readiness_input(args.input)
    except UpgradeReadinessInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = evaluate_upgrade_readiness(doc)
    LOGGER.info(
        "Validated %d Catalyst switch(es) -> status=%s (pass=%d warn=%d block=%d)",
        report.switches_evaluated,
        report.overall_status,
        report.pass_count,
        report.warn_count,
        report.block_count,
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
