#!/usr/bin/env python3
"""Multi-vendor firmware lifecycle & HA-safe wave upgrade planner (stdlib only).

Evaluates EoS/EoL timelines, PSIRT severities, flash free-space preconditions,
and HA/VSX/SVL sync state across Catalyst 9300/9500, Aruba AOS-CX VSX,
PAN-OS HA pairs, and FortiGate HA pairs. Guarantees that redundancy peers are
never scheduled in the same upgrade wave and emits deterministic stop-gates.
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from dataclasses import asdict, dataclass
from datetime import date
import json
import logging
from pathlib import Path
import sys
from typing import Any

LOGGER = logging.getLogger("firmware_lifecycle")

PSIRT_RANK = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3, "NONE": 4}
SECONDARY_ROLES = {"standby", "secondary", "passive", "vsx_secondary", "svl_standby"}
PRIMARY_ROLES = {"active", "primary", "vsx_primary", "svl_active"}


class FirmwarePlannerError(ValueError):
    """Raised when fleet inventory, EoS matrix, or CLI parameters are invalid."""


@dataclass(frozen=True)
class DeviceAssessment:
    """Lifecycle, risk, and precondition evaluation for one fleet device."""

    hostname: str
    site: str
    vendor: str
    platform: str
    current_version: str
    target_version: str
    redundancy_group: str | None
    ha_role: str
    priority: str  # P1_CRITICAL, P2_HIGH, P3_STANDARD, COMPLIANT
    highest_psirt: str
    cves: list[str]
    past_eos: bool
    eos_date: str
    flash_free_mb: int
    required_flash_mb: int
    eligibility: str  # ELIGIBLE, COMPLIANT, BLOCKED
    block_reasons: list[str]
    remediation_before_upgrade: list[str]
    stop_gate_commands: list[str]
    rollback_commands: list[str]


@dataclass(frozen=True)
class UpgradeWave:
    """Single maintenance upgrade wave with strict peer separation and stop-gates."""

    wave_number: int
    wave_label: str
    devices: list[dict[str, Any]]
    entry_gates: list[str]
    exit_stop_gates: list[str]
    rollback_playbook: list[str]


@dataclass(frozen=True)
class FirmwarePlanReport:
    """Complete fleet firmware upgrade plan."""

    matrix_id: str
    reference_date: str
    status: str  # READY, READY_WITH_BLOCKED, ALL_COMPLIANT
    total_devices: int
    compliant_count: int
    scheduled_count: int
    blocked_count: int
    waves: list[UpgradeWave]
    blocked_devices: list[DeviceAssessment]
    compliant_devices: list[DeviceAssessment]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _load_json_dict(path: Path, label: str) -> dict[str, Any]:
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise FirmwarePlannerError(f"Unable to read {label} '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise FirmwarePlannerError(f"Malformed JSON in {label} '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise FirmwarePlannerError(f"{label} root must be a JSON object.")
    return data


def load_eos_matrix(path: Path) -> dict[str, Any]:
    """Load and validate eos_matrix.json."""
    doc = _load_json_dict(path, "eos_matrix")
    if "tracks" not in doc or not isinstance(doc["tracks"], list) or not doc["tracks"]:
        raise FirmwarePlannerError("eos_matrix must define a non-empty 'tracks' list.")
    for idx, t in enumerate(doc["tracks"]):
        if not isinstance(t, dict):
            raise FirmwarePlannerError(f"eos_matrix track index {idx} must be an object.")
        for req in ("vendor", "platform", "current_version", "target_version", "required_flash_mb"):
            if req not in t:
                raise FirmwarePlannerError(f"eos_matrix track index {idx} missing key '{req}'.")
        if isinstance(t["required_flash_mb"], bool) or not isinstance(t["required_flash_mb"], int):
            raise FirmwarePlannerError(f"eos_matrix track index {idx} required_flash_mb must be int.")
    return doc


def load_fleet_inventory(path: Path) -> dict[str, Any]:
    """Load and validate fleet_inventory.json."""
    doc = _load_json_dict(path, "fleet_inventory")
    if "devices" not in doc or not isinstance(doc["devices"], list) or not doc["devices"]:
        raise FirmwarePlannerError("fleet_inventory must define a non-empty 'devices' list.")

    seen: set[str] = set()
    for idx, dev in enumerate(doc["devices"]):
        if not isinstance(dev, dict):
            raise FirmwarePlannerError(f"fleet_inventory device index {idx} must be an object.")
        for req in ("hostname", "site", "vendor", "platform", "current_version", "flash_free_mb", "ha_role"):
            if req not in dev:
                raise FirmwarePlannerError(
                    f"Device '{dev.get('hostname', idx)}' missing required key '{req}'."
                )
        host = str(dev["hostname"]).strip()
        if not host:
            raise FirmwarePlannerError(f"Device index {idx} has empty 'hostname'.")
        if host in seen:
            raise FirmwarePlannerError(f"Duplicate hostname '{host}' in fleet_inventory.")
        seen.add(host)
        if isinstance(dev["flash_free_mb"], bool) or not isinstance(dev["flash_free_mb"], int) or dev["flash_free_mb"] < 0:
            raise FirmwarePlannerError(f"Device '{host}' flash_free_mb must be a non-negative integer.")
    return doc


def _parse_iso_date(val: str) -> date:
    try:
        return date.fromisoformat(val)
    except ValueError as exc:
        raise FirmwarePlannerError(f"Invalid ISO date '{val}'; expected YYYY-MM-DD.") from exc


def build_upgrade_plan(
    inventory_doc: dict[str, Any],
    matrix_doc: dict[str, Any],
    reference_date_str: str | None = None,
    max_per_wave: int = 4,
) -> FirmwarePlanReport:
    """Assess preconditions and build an HA-safe multi-wave upgrade schedule."""
    if max_per_wave <= 0:
        raise FirmwarePlannerError("max_per_wave must be >= 1.")

    ref_str = reference_date_str or str(matrix_doc.get("metadata", {}).get("reference_date", "2026-12-17"))
    ref_date = _parse_iso_date(ref_str)

    track_index: dict[tuple[str, str, str], dict[str, Any]] = {
        (t["vendor"], t["platform"], t["current_version"]): t for t in matrix_doc["tracks"]
    }
    devices = inventory_doc["devices"]
    devices_by_host = {d["hostname"]: d for d in devices}

    # First pass: evaluate individual device lifecycle, flash, and local HA status
    prelim: dict[str, dict[str, Any]] = {}
    groups: dict[str, list[str]] = defaultdict(list)

    for dev in devices:
        host = dev["hostname"]
        key = (dev["vendor"], dev["platform"], dev["current_version"])
        track = track_index.get(key)
        if track is None:
            raise FirmwarePlannerError(
                f"No EoS/PSIRT matrix track found for {host} ({key[0]}, {key[1]}, {key[2]})."
            )

        psirts = track.get("psirts", [])
        cves = [p["cve"] for p in psirts]
        highest_psirt = (
            min((p.get("severity", "LOW") for p in psirts), key=lambda s: PSIRT_RANK.get(s, 99))
            if psirts
            else "NONE"
        )
        eos_str = str(track.get("eos_date", "2099-12-31"))
        eos_dt = _parse_iso_date(eos_str)
        past_eos = ref_date > eos_dt
        days_to_eos = (eos_dt - ref_date).days

        if dev["current_version"] == track["target_version"] and not psirts:
            priority = "COMPLIANT"
        elif highest_psirt == "CRITICAL" or past_eos:
            priority = "P1_CRITICAL"
        elif highest_psirt == "HIGH" or days_to_eos <= 180:
            priority = "P2_HIGH"
        else:
            priority = "P3_STANDARD"

        block_reasons: list[str] = []
        remediation: list[str] = []

        req_flash = int(track["required_flash_mb"])
        free_flash = int(dev["flash_free_mb"])
        if priority != "COMPLIANT" and free_flash < req_flash:
            block_reasons.append(f"INSUFFICIENT_FLASH ({free_flash} MB free < {req_flash} MB required)")
            remediation.append(
                f"Reclaim >= {req_flash - free_flash} MB on {host} (e.g., 'install remove inactive' or delete stale cores)."
            )

        rgroup = dev.get("redundancy_group")
        if rgroup:
            groups[str(rgroup)].append(host)
            ha_state = dev.get("ha_state") or {}
            sync_state = str(ha_state.get("config_sync", "unknown"))
            peer_link = bool(ha_state.get("peer_link_up", False))
            split_brain = bool(ha_state.get("split_brain", True))
            peer_host = dev.get("peer_hostname")

            if not peer_host or peer_host not in devices_by_host:
                block_reasons.append(f"HA_PEER_MISSING ({peer_host})")
                remediation.append(f"Onboard redundancy peer '{peer_host}' into fleet_inventory before scheduling.")
            if sync_state != "in-sync":
                block_reasons.append(f"HA_NOT_IN_SYNC (config_sync={sync_state})")
                remediation.append(
                    f"Restore configuration synchronization ('in-sync') on redundancy group '{rgroup}' before upgrade."
                )
            if not peer_link:
                block_reasons.append("HA_PEER_LINK_DOWN")
                remediation.append(f"Restore HA/VSX/SVL peer-link health on '{host}'.")
            if split_brain:
                block_reasons.append("HA_SPLIT_BRAIN_DETECTED")
                remediation.append(f"Resolve split-brain condition on '{rgroup}' prior to firmware staging.")

        prelim[host] = {
            "dev": dev,
            "track": track,
            "priority": priority,
            "highest_psirt": highest_psirt,
            "cves": cves,
            "past_eos": past_eos,
            "eos_date": eos_str,
            "block_reasons": block_reasons,
            "remediation": remediation,
        }

    # Propagate redundancy group blocks so an asymmetric/out-of-sync pair is never partially upgraded
    for rgroup, members in groups.items():
        if len(members) > 2:
            for host in members:
                prelim[host]["block_reasons"].append(f"INVALID_PAIR_CARDINALITY ({len(members)} members in {rgroup})")
                prelim[host]["remediation"].append(f"Ensure redundancy group '{rgroup}' contains exactly 2 peers.")
        any_blocked = [h for h in members if prelim[h]["block_reasons"]]
        if any_blocked:
            for host in members:
                if not prelim[host]["block_reasons"]:
                    prelim[host]["block_reasons"].append(
                        f"PEER_PRECONDITION_BLOCKED (peer {any_blocked} failed preconditions)"
                    )
                    prelim[host]["remediation"].append(
                        f"Resolve precondition failures on {any_blocked} in '{rgroup}' first."
                    )

    assessments: list[DeviceAssessment] = []
    eligible: list[DeviceAssessment] = []
    blocked: list[DeviceAssessment] = []
    compliant: list[DeviceAssessment] = []

    for dev in devices:
        host = dev["hostname"]
        info = prelim[host]
        track = info["track"]
        if info["priority"] == "COMPLIANT" and not info["block_reasons"]:
            elig = "COMPLIANT"
        elif info["block_reasons"]:
            elig = "BLOCKED"
        else:
            elig = "ELIGIBLE"

        assessment = DeviceAssessment(
            hostname=host,
            site=dev["site"],
            vendor=dev["vendor"],
            platform=dev["platform"],
            current_version=dev["current_version"],
            target_version=track["target_version"],
            redundancy_group=dev.get("redundancy_group"),
            ha_role=str(dev["ha_role"]),
            priority=info["priority"],
            highest_psirt=info["highest_psirt"],
            cves=info["cves"],
            past_eos=info["past_eos"],
            eos_date=info["eos_date"],
            flash_free_mb=int(dev["flash_free_mb"]),
            required_flash_mb=int(track["required_flash_mb"]),
            eligibility=elig,
            block_reasons=info["block_reasons"],
            remediation_before_upgrade=info["remediation"],
            stop_gate_commands=list(track.get("stop_gate_commands", [])),
            rollback_commands=list(track.get("rollback_commands", [])),
        )
        assessments.append(assessment)
        if elig == "COMPLIANT":
            compliant.append(assessment)
        elif elig == "BLOCKED":
            blocked.append(assessment)
        else:
            eligible.append(assessment)

    # Wave scheduling with strict HA/VSX/SVL peer separation + secondary-before-primary ordering
    priority_rank = {"P1_CRITICAL": 0, "P2_HIGH": 1, "P3_STANDARD": 2}

    def role_stage(role: str) -> int:
        r = role.lower()
        if r in SECONDARY_ROLES:
            return 0  # Wave tier 0 (standby / passive / secondary first)
        if r == "standalone":
            return 0
        if r in PRIMARY_ROLES:
            return 1  # Wave tier 1 (active / primary strictly after peer verification)
        return 1

    eligible_sorted = sorted(
        eligible,
        key=lambda a: (role_stage(a.ha_role), priority_rank.get(a.priority, 9), a.site, a.hostname),
    )

    wave_buckets: list[list[DeviceAssessment]] = []
    assigned_wave: dict[str, int] = {}
    group_waves: dict[str, set[int]] = defaultdict(set)

    # Schedule tier 0 (standby/secondary/standalone) first, then tier 1 (active/primary)
    for dev in eligible_sorted:
        min_wave_idx = 0
        if dev.redundancy_group and role_stage(dev.ha_role) == 1:
            # Find peer wave and enforce strictly later wave
            peer_waves = group_waves.get(dev.redundancy_group, set())
            if peer_waves:
                min_wave_idx = max(peer_waves) + 1

        placed = False
        idx = min_wave_idx
        while not placed:
            while len(wave_buckets) <= idx:
                wave_buckets.append([])
            bucket = wave_buckets[idx]
            same_group_in_bucket = any(
                d.redundancy_group and d.redundancy_group == dev.redundancy_group for d in bucket
            )
            if not same_group_in_bucket and len(bucket) < max_per_wave:
                bucket.append(dev)
                assigned_wave[dev.hostname] = idx + 1
                if dev.redundancy_group:
                    group_waves[dev.redundancy_group].add(idx)
                placed = True
            else:
                idx += 1

    # Post-condition invariant assertion: no two peers in same wave
    for w_idx, bucket in enumerate(wave_buckets, start=1):
        seen_groups: set[str] = set()
        for dev in bucket:
            if dev.redundancy_group:
                if dev.redundancy_group in seen_groups:
                    raise AssertionError(
                        f"Safety invariant violated: redundancy group '{dev.redundancy_group}' scheduled twice in Wave {w_idx}."
                    )
                seen_groups.add(dev.redundancy_group)

    waves: list[UpgradeWave] = []
    for w_idx, bucket in enumerate(wave_buckets, start=1):
        has_primary = any(role_stage(d.ha_role) == 1 for d in bucket)
        label = (
            f"Wave {w_idx} - Secondary/Standby & Standalone Batch"
            if not has_primary
            else f"Wave {w_idx} - Active/Primary Peer Failover Batch"
        )
        stop_cmds: list[str] = []
        rollback_cmds: list[str] = []
        for d in bucket:
            for cmd in d.stop_gate_commands:
                entry = f"[{d.hostname}] {cmd}"
                if entry not in stop_cmds:
                    stop_cmds.append(entry)
            for cmd in d.rollback_commands:
                entry = f"[{d.hostname}] {cmd}"
                if entry not in rollback_cmds:
                    rollback_cmds.append(entry)

        waves.append(
            UpgradeWave(
                wave_number=w_idx,
                wave_label=label,
                devices=[
                    {
                        "hostname": d.hostname,
                        "site": d.site,
                        "vendor": d.vendor,
                        "platform": d.platform,
                        "redundancy_group": d.redundancy_group,
                        "ha_role": d.ha_role,
                        "priority": d.priority,
                        "cves": d.cves,
                        "from_version": d.current_version,
                        "to_version": d.target_version,
                    }
                    for d in bucket
                ],
                entry_gates=[
                    "Confirm pre-upgrade config backup/checkpoint and OOB serial console access.",
                    "Confirm HA/VSX/SVL peer config_sync == 'in-sync' and zero active P1 incidents.",
                    *(
                        ["Verify prior wave standby/secondary peers passed 15-minute traffic soak before starting primary wave."]
                        if w_idx > 1
                        else []
                    ),
                ],
                exit_stop_gates=[
                    *stop_cmds,
                    "Verify BGP Established, OSPF Full, LACP bundled members, and optical Rx dBm match pre-upgrade baseline.",
                    "STOP-GATE: Do NOT advance to next wave if any peer shows out-of-sync, split-brain, or traffic blackholing.",
                ],
                rollback_playbook=rollback_cmds,
            )
        )

    if blocked:
        status = "READY_WITH_BLOCKED"
    elif not waves:
        status = "ALL_COMPLIANT"
    else:
        status = "READY"

    matrix_id = str(matrix_doc.get("metadata", {}).get("matrix_id", "unknown-matrix"))
    LOGGER.info(
        "Plan status=%s total=%d scheduled=%d waves=%d blocked=%d compliant=%d",
        status,
        len(devices),
        len(eligible_sorted),
        len(waves),
        len(blocked),
        len(compliant),
    )
    return FirmwarePlanReport(
        matrix_id=matrix_id,
        reference_date=ref_str,
        status=status,
        total_devices=len(devices),
        compliant_count=len(compliant),
        scheduled_count=len(eligible_sorted),
        blocked_count=len(blocked),
        waves=waves,
        blocked_devices=blocked,
        compliant_devices=compliant,
    )


def render_json(report: FirmwarePlanReport) -> str:
    """Serialize FirmwarePlanReport to JSON."""
    payload = {
        "matrix_id": report.matrix_id,
        "reference_date": report.reference_date,
        "status": report.status,
        "total_devices": report.total_devices,
        "compliant_count": report.compliant_count,
        "scheduled_count": report.scheduled_count,
        "blocked_count": report.blocked_count,
        "waves": [asdict(w) for w in report.waves],
        "blocked_devices": [asdict(b) for b in report.blocked_devices],
        "compliant_devices": [asdict(c) for c in report.compliant_devices],
    }
    return json.dumps(payload, indent=2)


def render_markdown(report: FirmwarePlanReport) -> str:
    """Render FirmwarePlanReport as Markdown."""
    lines = [
        "# Multi-Vendor Firmware Lifecycle & Upgrade Wave Plan",
        "",
        f"- **Matrix ID**: `{report.matrix_id}` (Reference Date: `{report.reference_date}`)",
        f"- **Plan Status**: `{report.status}`",
        f"- **Fleet Summary**: `Total={report.total_devices}`, `Scheduled={report.scheduled_count}`, `Blocked={report.blocked_count}`, `Compliant={report.compliant_count}`",
        "",
    ]

    if report.waves:
        lines.append("## Upgrade Waves (Strict HA/SVL/VSX Peer Separation)")
        lines.append("")
        for wave in report.waves:
            lines.append(f"### {wave.wave_label}")
            lines.append("")
            lines.append("| Hostname | Site | Vendor / Platform | Redundancy Group | Role | Priority | Upgrade Path | CVEs |")
            lines.append("| --- | --- | --- | --- | --- | --- | --- | --- |")
            for d in wave.devices:
                cves_txt = ", ".join(d["cves"]) if d["cves"] else "EoS-only"
                lines.append(
                    f"| `{d['hostname']}` | `{d['site']}` | `{d['vendor']}` / `{d['platform']}` | "
                    f"`{d['redundancy_group'] or 'standalone'}` | `{d['ha_role']}` | `{d['priority']}` | "
                    f"`{d['from_version']} -> {d['to_version']}` | `{cves_txt}` |"
                )
            lines.append("")
            lines.append("**Entry Gates:**")
            for g in wave.entry_gates:
                lines.append(f"- {g}")
            lines.append("**Deterministic Stop-Gates:**")
            for sg in wave.exit_stop_gates:
                lines.append(f"- `{sg}`" if sg.startswith("[") else f"- {sg}")
            lines.append("**Rollback Playbook:**")
            for rb in wave.rollback_playbook:
                lines.append(f"- `{rb}`")
            lines.append("")

    if report.blocked_devices:
        lines.extend([
            "## Blocked Devices (Preconditions Failed)",
            "",
            "| Hostname | Vendor / Platform | Redundancy Group | Flash (Free/Req MB) | Block Reasons | Required Action |",
            "| --- | --- | --- | --- | --- | --- |",
        ])
        for b in report.blocked_devices:
            reasons = "; ".join(b.block_reasons).replace("|", "\\|")
            rems = "; ".join(b.remediation_before_upgrade).replace("|", "\\|")
            lines.append(
                f"| `{b.hostname}` | `{b.vendor}` / `{b.platform}` | `{b.redundancy_group or 'standalone'}` | "
                f"`{b.flash_free_mb}/{b.required_flash_mb}` | {reasons} | {rems} |"
            )
        lines.append("")

    if report.compliant_devices:
        lines.append("## Compliant Devices (No Upgrade Required)")
        lines.append("")
        for c in report.compliant_devices:
            lines.append(f"- `{c.hostname}` (`{c.vendor}` `{c.platform}` running `{c.current_version}`)")
        lines.append("")

    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Compute HA-safe multi-wave firmware upgrade schedules across enterprise network devices."
    )
    parser.add_argument(
        "--inventory",
        type=Path,
        default=base_dir / "fleet_inventory.json",
        help="Path to fleet_inventory.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--eos-matrix",
        type=Path,
        default=base_dir / "eos_matrix.json",
        help="Path to eos_matrix.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--reference-date",
        type=str,
        help="Override ISO reference date YYYY-MM-DD for EoS calculation.",
    )
    parser.add_argument(
        "--max-per-wave",
        type=int,
        default=4,
        help="Maximum devices allowed in a single wave (default: 4).",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Stdout / --output format (default: markdown).",
    )
    parser.add_argument("--output", type=Path, help="Optional output file path.")
    parser.add_argument("--json-out", type=Path, help="Optional JSON output file path.")
    parser.add_argument("--md-out", type=Path, help="Optional Markdown output file path.")
    parser.add_argument(
        "--allow-blocked",
        action="store_true",
        help="Exit 0 even when blocked devices fail flash or HA preconditions.",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured logging level on stderr (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        inv = load_fleet_inventory(args.inventory)
        mat = load_eos_matrix(args.eos_matrix)
        report = build_upgrade_plan(
            inv,
            mat,
            reference_date_str=args.reference_date,
            max_per_wave=args.max_per_wave,
        )
    except FirmwarePlannerError as exc:
        LOGGER.error("Planner error: %s", exc)
        return 1

    json_txt = render_json(report)
    md_txt = render_markdown(report)
    primary = json_txt if args.format == "json" else md_txt

    try:
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_txt + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_txt + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing report output: %s", exc)
        return 1

    if report.blocked_count > 0 and not args.allow_blocked:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
