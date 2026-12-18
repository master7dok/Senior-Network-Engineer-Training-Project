#!/usr/bin/env python3
"""Catalyst 9200/9300 StackWise & StackPower Health Analyzer (stdlib only).

Parses structured JSON stack inventories OR raw Cisco IOS-XE `show switch`,
`show switch stack-ports summary`, and `show stack-power` CLI snapshots.
Evaluates Active/Standby priority readiness, StackWise ring/half-ring/split
integrity, V-Mismatch/L-Mismatch/Provisioned faults, and C9300 StackPower pools.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict, deque
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("cisco_stack_health_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

SHOW_SWITCH_RE = re.compile(
    r"^\s*(\*?)\s*(\d+)\s+(Active|Standby|Member)\s+"
    r"([0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4})\s+"
    r"(\d+)\s+(\S+)\s+(.+?)\s*$",
    re.IGNORECASE,
)

STACK_PORT_RE = re.compile(
    r"^\s*(\d+)\s+([12])\s+(OK|DOWN|Init|Waiting|Unknown)\s+"
    r"(\d+/[12]|None|-)\s+(.+?)\s+"
    r"(Yes|No)\s+(Yes|No)\s+(Yes|No)\s+(\d+)\s+(Yes|No)\s*$",
    re.IGNORECASE,
)

STACK_POWER_RE = re.compile(
    r"^\s*(\S+)\s+(SP-PS|SP-PR|RP-PS|RP-PR|Standalone)\s+"
    r"(Ring|Chain|Stndln|Radial|Unknown)\s+"
    r"(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s*$",
    re.IGNORECASE,
)


class StackInputError(ValueError):
    """Raised when input file, JSON schema, or raw IOS-XE CLI text is invalid."""


@dataclass(frozen=True)
class StackFinding:
    """Single StackWise or StackPower health finding."""

    severity: str
    category: str
    stack_name: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class StackSummary:
    """Per-stack operational evaluation summary."""

    stack_name: str
    platform_family: str
    source_format: str
    status: str
    member_count: int
    ready_members: int
    active_switch: int | None
    standby_switch: int | None
    ring_state: str
    stackpower_pools: int


@dataclass(frozen=True)
class StackHealthReport:
    """Aggregated StackWise health analysis report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    stacks_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    stack_summaries: list[StackSummary]
    findings: list[StackFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure output."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def parse_iosxe_stack_cli(
    raw_text: str,
    stack_name: str = "cli-stack",
    platform_family: str = "C9300",
) -> dict[str, Any]:
    """Parse raw IOS-XE `show switch`, `show switch stack-ports summary`, and `show stack-power`."""
    if not raw_text.strip():
        raise StackInputError("Raw IOS-XE CLI text is empty.")

    members: list[dict[str, Any]] = []
    stack_ports: list[dict[str, Any]] = []
    stack_power: list[dict[str, Any]] = []

    for line in raw_text.splitlines():
        if m := SHOW_SWITCH_RE.match(line):
            star, sw_id, role, mac, prio, hw_ver, state = m.groups()
            members.append(
                {
                    "switch_id": int(sw_id),
                    "is_local": star == "*",
                    "role": role.capitalize(),
                    "mac_address": mac.lower(),
                    "priority": int(prio),
                    "hw_version": hw_ver,
                    "state": state.strip(),
                }
            )
            continue

        if m := STACK_PORT_RE.match(line):
            sw_id, port_id, status, nbr, cable, link_ok, link_act, sync_ok, changes, loopback = m.groups()
            stack_ports.append(
                {
                    "switch_id": int(sw_id),
                    "port_id": int(port_id),
                    "port_status": status.upper(),
                    "neighbor_port": None if nbr in {"None", "-"} else nbr,
                    "cable_length": cable.strip(),
                    "link_ok": link_ok.lower() == "yes",
                    "link_active": link_act.lower() == "yes",
                    "sync_ok": sync_ok.lower() == "yes",
                    "link_ok_changes": int(changes),
                    "in_loopback": loopback.lower() == "yes",
                }
            )
            continue

        if m := STACK_POWER_RE.match(line):
            name, mode, topo, total_w, rsvd_w, alloc_w, avail_w, num_sw, num_ps = m.groups()
            stack_power.append(
                {
                    "pool_name": name,
                    "mode": mode,
                    "topology": topo,
                    "total_watts": int(total_w),
                    "reserved_watts": int(rsvd_w),
                    "allocated_watts": int(alloc_w),
                    "available_watts": int(avail_w),
                    "num_switches": int(num_sw),
                    "num_psus": int(num_ps),
                }
            )

    if not members and not stack_ports:
        raise StackInputError(
            "Unrecognized IOS-XE stack CLI text; expected 'show switch' or 'show switch stack-ports summary' rows."
        )

    return {
        "stack_name": stack_name,
        "platform_family": platform_family,
        "source_format": "raw_cli",
        "members": members,
        "stack_ports": stack_ports,
        "stack_power": stack_power,
    }


def _validate_stack_dict(stack: dict[str, Any], idx: int) -> dict[str, Any]:
    if not isinstance(stack, dict):
        raise StackInputError(f"Stack entry at index {idx} must be an object.")
    name = str(stack.get("stack_name", "")).strip()
    if not name:
        raise StackInputError(f"Stack entry at index {idx} missing non-empty 'stack_name'.")

    platform = str(stack.get("platform_family", "C9300")).strip().upper()
    if "raw_cli" in stack:
        raw_cli = stack["raw_cli"]
        if not isinstance(raw_cli, str):
            raise StackInputError(f"Stack '{name}' field 'raw_cli' must be a string.")
        parsed = parse_iosxe_stack_cli(raw_cli, stack_name=name, platform_family=platform)
        for opt_key in ("expected_ios_xe_version", "expected_license", "expected_boot_mode"):
            if opt_key in stack:
                parsed[opt_key] = stack[opt_key]
        return parsed

    members = stack.get("members")
    if not isinstance(members, list) or not members:
        raise StackInputError(f"Stack '{name}' must contain a non-empty 'members' list.")

    seen_sw: set[int] = set()
    for m_idx, member in enumerate(members):
        if not isinstance(member, dict):
            raise StackInputError(f"Stack '{name}' member at index {m_idx} must be an object.")
        if "switch_id" not in member or "role" not in member or "state" not in member:
            raise StackInputError(f"Stack '{name}' member at index {m_idx} missing 'switch_id', 'role', or 'state'.")
        try:
            sw_id = int(member["switch_id"])
            prio = int(member.get("priority", 1))
        except (TypeError, ValueError) as exc:
            raise StackInputError(f"Stack '{name}' member at index {m_idx} has non-integer switch_id/priority.") from exc
        if sw_id < 1 or sw_id > 16 or sw_id in seen_sw:
            raise StackInputError(f"Stack '{name}' invalid or duplicate switch_id {sw_id}.")
        if prio < 0 or prio > 15:
            raise StackInputError(f"Stack '{name}' switch {sw_id} priority {prio} out of range 0..15.")
        seen_sw.add(sw_id)

    stack_ports = stack.get("stack_ports", [])
    if not isinstance(stack_ports, list):
        raise StackInputError(f"Stack '{name}' field 'stack_ports' must be a list.")

    stack_power = stack.get("stack_power", [])
    if not isinstance(stack_power, list):
        raise StackInputError(f"Stack '{name}' field 'stack_power' must be a list.")

    normalized = dict(stack)
    normalized["stack_name"] = name
    normalized["platform_family"] = platform
    normalized["source_format"] = str(stack.get("source_format", "json"))
    return normalized


def load_input(path: Path) -> dict[str, Any]:
    """Load JSON inventory or raw IOS-XE CLI fixture into normalized stack payload."""
    try:
        raw_text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise StackInputError(f"Unable to read input '{path}': {exc}") from exc

    stripped = raw_text.lstrip()
    if not stripped:
        raise StackInputError(f"Input file '{path}' is empty.")

    if stripped.startswith("{") or stripped.startswith("["):
        try:
            doc = json.loads(raw_text)
        except json.JSONDecodeError as exc:
            raise StackInputError(f"Malformed JSON in '{path}': {exc}") from exc

        if isinstance(doc, list):
            stacks_raw = doc
            meta: dict[str, Any] = {}
        elif isinstance(doc, dict):
            meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
            if "stacks" in doc:
                if not isinstance(doc["stacks"], list) or not doc["stacks"]:
                    raise StackInputError("JSON key 'stacks' must be a non-empty list.")
                stacks_raw = doc["stacks"]
            elif "members" in doc or "raw_cli" in doc:
                stacks_raw = [doc]
            else:
                raise StackInputError("JSON root must contain 'stacks', 'members', or 'raw_cli'.")
        else:
            raise StackInputError("JSON root must be an object or array of stack objects.")

        stacks = [_validate_stack_dict(s, idx) for idx, s in enumerate(stacks_raw)]
        return {
            "metadata": meta,
            "stacks": stacks,
        }

    # Fallback: treat file as raw IOS-XE CLI output
    parsed_cli = parse_iosxe_stack_cli(raw_text, stack_name=path.stem)
    return {
        "metadata": {"site": "cli-capture", "collected_utc": "offline-fixture"},
        "stacks": [parsed_cli],
    }


def _evaluate_ring_integrity(
    stack_name: str,
    members: list[dict[str, Any]],
    stack_ports: list[dict[str, Any]],
) -> tuple[str, list[StackFinding]]:
    """Evaluate StackWise ring vs half-ring vs partition/split using BFS over stack ports."""
    findings: list[StackFinding] = []
    present_switches = {
        int(m["switch_id"])
        for m in members
        if str(m.get("state", "")).strip().lower() not in {"provisioned", "removed"}
    }

    if len(present_switches) <= 1:
        if len(members) > 1:
            return "DEGRADED_SINGLE_ACTIVE", findings
        findings.append(
            StackFinding(
                severity="WARN",
                category="SINGLE_MEMBER_NO_STACK_REDUNDANCY",
                stack_name=stack_name,
                subject=f"switch-{next(iter(present_switches), 1)}",
                observed=len(present_switches),
                expected=">=2 members",
                message="Standalone single-member switch lacks stack hardware/SSO redundancy.",
                remediation="Verify whether standalone deployment is intended; add second member for SSO.",
            )
        )
        return "STANDALONE", findings

    if not stack_ports:
        findings.append(
            StackFinding(
                severity="WARN",
                category="STACK_PORTS_TELEMETRY_MISSING",
                stack_name=stack_name,
                subject="stack-ports",
                observed=0,
                expected=len(present_switches) * 2,
                message="Stack port summary telemetry missing for multi-member stack.",
                remediation="Capture `show switch stack-ports summary` to verify full-ring integrity.",
            )
        )
        return "UNKNOWN", findings

    adj: dict[int, set[int]] = defaultdict(set)
    directed_ok: set[tuple[int, int]] = set()
    down_ports: list[str] = []

    for port in stack_ports:
        sw = int(port["switch_id"])
        pid = int(port["port_id"])
        label = f"Sw{sw}/Port{pid}"
        status = str(port.get("port_status", "DOWN")).upper()
        link_ok = bool(port.get("link_ok", False))
        link_act = bool(port.get("link_active", False))
        sync_ok = bool(port.get("sync_ok", False))
        nbr_raw = port.get("neighbor_port")
        changes = int(port.get("link_ok_changes", 0))
        in_loopback = bool(port.get("in_loopback", False))

        if in_loopback:
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="STACK_PORT_IN_LOOPBACK",
                    stack_name=stack_name,
                    subject=label,
                    observed="Loopback=Yes",
                    expected="Loopback=No",
                    message=f"{label} is operating in StackWise loopback state.",
                    remediation="Inspect stack cable seating and port hardware via `show switch stack-ports`.",
                )
            )

        if changes >= 5:
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="STACK_PORT_FLAPPING",
                    stack_name=stack_name,
                    subject=label,
                    observed=changes,
                    expected="< 5 transitions",
                    message=f"{label} recorded {changes} LinkOK transitions indicating loose/faulty stack cable.",
                    remediation="Reseat or replace StackWise cable during maintenance window.",
                )
            )

        healthy = status == "OK" and link_ok and link_act and sync_ok and bool(nbr_raw)
        if not healthy:
            down_ports.append(f"{label}({status})")
            continue

        m = re.match(r"^(\d+)/([12])$", str(nbr_raw).strip())
        if not m:
            down_ports.append(f"{label}(invalid-nbr:{nbr_raw})")
            continue
        nbr_sw = int(m.group(1))
        if nbr_sw != sw and nbr_sw in present_switches:
            directed_ok.add((sw, nbr_sw))
            adj[sw].add(nbr_sw)
            adj[nbr_sw].add(sw)

    # Check asymmetric neighbor reporting where both sides exist in stack_ports
    reported_switches = {int(p["switch_id"]) for p in stack_ports}
    for u, v in sorted(directed_ok):
        if v in reported_switches and (v, u) not in directed_ok:
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="STACK_PORT_ASYMMETRIC_LINK",
                    stack_name=stack_name,
                    subject=f"Sw{u}<->Sw{v}",
                    observed="one-way LinkOK",
                    expected="bidirectional LinkOK",
                    message=f"Switch {u} sees neighbor Switch {v} OK, but Switch {v} does not reciprocate.",
                    remediation="Run `show switch stack-ports summary` and inspect stack cable connectors.",
                )
            )

    # BFS connected components across present switches
    visited: set[int] = set()
    components: list[list[int]] = []
    for sw in sorted(present_switches):
        if sw in visited:
            continue
        comp: list[int] = []
        queue = deque([sw])
        visited.add(sw)
        while queue:
            cur = queue.popleft()
            comp.append(cur)
            for nxt in sorted(adj.get(cur, set())):
                if nxt not in visited and nxt in present_switches:
                    visited.add(nxt)
                    queue.append(nxt)
        components.append(sorted(comp))

    if len(components) > 1:
        findings.append(
            StackFinding(
                severity="CRITICAL",
                category="STACK_SPLIT_PARTITION",
                stack_name=stack_name,
                subject="stack-ring",
                observed=f"{len(components)} partitions: {components}",
                expected="1 connected ring",
                message=(
                    f"StackWise ring is partitioned into {len(components)} isolated segments ({components}); "
                    f"split-brain or isolated members risk duplicate control plane / blackholing."
                ),
                remediation="Restore failed StackWise cables immediately (`down_ports`: "
                + (", ".join(down_ports) or "none")
                + ") and reload partitioned slave cleanly if split-brain occurred.",
            )
        )
        return "SPLIT", findings

    if down_ports:
        findings.append(
            StackFinding(
                severity="WARN",
                category="STACK_HALF_RING_DEGRADED",
                stack_name=stack_name,
                subject="stack-ring",
                observed=", ".join(down_ports),
                expected="All stack ports OK",
                message=(
                    f"StackWise ring operates in degraded half-bandwidth daisy-chain ({len(down_ports)} port(s) down: "
                    f"{', '.join(down_ports)}). Any second cable failure will split the stack."
                ),
                remediation="Replace or reseat failed StackWise cable promptly to restore full closed-ring redundancy.",
            )
        )
        return "HALF_RING", findings

    return "FULL_RING", findings


def _evaluate_stack(stack: dict[str, Any]) -> tuple[StackSummary, list[StackFinding]]:
    findings: list[StackFinding] = []
    name = stack["stack_name"]
    platform = stack["platform_family"]
    members: list[dict[str, Any]] = sorted(stack["members"], key=lambda m: int(m["switch_id"]))
    stack_ports: list[dict[str, Any]] = stack.get("stack_ports", [])
    stack_power: list[dict[str, Any]] = stack.get("stack_power", [])

    # Check mixed platform families inside member metadata if specified
    member_models = {
        str(m.get("model", "")).strip().upper()
        for m in members
        if str(m.get("model", "")).strip()
    }
    families = set()
    for mod in member_models:
        if mod.startswith("C9200"):
            families.add("C9200")
        elif mod.startswith("C9300"):
            families.add("C9300")
    if len(families) > 1:
        findings.append(
            StackFinding(
                severity="CRITICAL",
                category="HARDWARE_FAMILY_MISMATCH",
                stack_name=name,
                subject="members",
                observed=sorted(member_models),
                expected=platform,
                message=f"Incompatible Catalyst families mixed in stack inventory: {sorted(member_models)}.",
                remediation="C9200 and C9300 hardware cannot stack together; segregate by chassis family.",
            )
        )

    active_members = [m for m in members if str(m["role"]).lower() == "active"]
    standby_members = [m for m in members if str(m["role"]).lower() == "standby"]
    ready_members = [m for m in members if str(m["state"]).strip().lower() == "ready"]

    active_sw = int(active_members[0]["switch_id"]) if active_members else None
    standby_sw = int(standby_members[0]["switch_id"]) if standby_members else None

    if len(active_members) != 1:
        findings.append(
            StackFinding(
                severity="CRITICAL",
                category="ACTIVE_ROLE_ANOMALY",
                stack_name=name,
                subject="stack-roles",
                observed=len(active_members),
                expected=1,
                message=f"Expected exactly 1 Active switch, found {len(active_members)}.",
                remediation="Inspect `show switch` across both halves for StackWise split-brain.",
            )
        )

    if len(members) >= 2 and not standby_members:
        findings.append(
            StackFinding(
                severity="CRITICAL",
                category="NO_STANDBY_SSO",
                stack_name=name,
                subject="stack-roles",
                observed="None",
                expected="1 Standby Ready",
                message="Multi-member stack lacks a Standby switch (zero SSO hitless failover protection).",
                remediation="Verify member readiness via `show switch detail` and `show redundancy states`.",
            )
        )

    # Active/Standby priority readiness
    if len(active_members) == 1:
        act = active_members[0]
        act_prio = int(act.get("priority", 1))
        if act_prio <= 1:
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="DEFAULT_PRIORITY_RISK",
                    stack_name=name,
                    subject=f"Switch {act['switch_id']} (Active)",
                    observed=f"priority={act_prio}",
                    expected="priority=15",
                    message=f"Active Switch {act['switch_id']} uses default/low priority {act_prio}; stack election is non-deterministic.",
                    remediation=f"Configure `switch {act['switch_id']} priority 15` to pin Active election.",
                )
            )
        elif act_prio < 15:
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="SUBOPTIMAL_ACTIVE_PRIORITY",
                    stack_name=name,
                    subject=f"Switch {act['switch_id']} (Active)",
                    observed=f"priority={act_prio}",
                    expected="priority=15",
                    message=f"Active Switch {act['switch_id']} priority is {act_prio} instead of standard 15.",
                    remediation=f"Set `switch {act['switch_id']} priority 15` for predictable failover hierarchy.",
                )
            )

        if standby_members:
            stby = standby_members[0]
            stby_prio = int(stby.get("priority", 1))
            if stby_prio <= 1:
                findings.append(
                    StackFinding(
                        severity="WARN",
                        category="DEFAULT_STANDBY_PRIORITY_RISK",
                        stack_name=name,
                        subject=f"Switch {stby['switch_id']} (Standby)",
                        observed=f"priority={stby_prio}",
                        expected="priority=14",
                        message=f"Standby Switch {stby['switch_id']} uses default/low priority {stby_prio}.",
                        remediation=f"Configure `switch {stby['switch_id']} priority 14` to pin Standby role.",
                    )
                )
            elif stby_prio >= act_prio:
                findings.append(
                    StackFinding(
                        severity="WARN",
                        category="PRIORITY_ROLE_INVERSION",
                        stack_name=name,
                        subject=f"Sw{act['switch_id']} vs Sw{stby['switch_id']}",
                        observed=f"Active={act_prio}, Standby={stby_prio}",
                        expected="Active(15) > Standby(14)",
                        message="Standby switch priority >= Active priority; next stack reload may flip Active chassis.",
                        remediation="Align `switch <active> priority 15` and `switch <standby> priority 14`.",
                    )
                )

    # Software, License, State, and Provision mismatches
    expected_ver = stack.get("expected_ios_xe_version")
    expected_lic = stack.get("expected_license")
    expected_boot = stack.get("expected_boot_mode")

    for m in members:
        sw_id = int(m["switch_id"])
        state = str(m["state"]).strip()
        state_l = state.lower()
        subj = f"Switch {sw_id}"

        if "v-mismatch" in state_l:
            findings.append(
                StackFinding(
                    severity="CRITICAL",
                    category="VERSION_MISMATCH",
                    stack_name=name,
                    subject=subj,
                    observed=state,
                    expected="Ready",
                    message=f"{subj} is in V-Mismatch state and cannot join stack control plane.",
                    remediation="Enable `software auto-upgrade enable` or install matching IOS-XE package in Install mode.",
                )
            )
        elif "l-mismatch" in state_l:
            findings.append(
                StackFinding(
                    severity="CRITICAL",
                    category="LICENSE_MISMATCH",
                    stack_name=name,
                    subject=subj,
                    observed=state,
                    expected="Ready",
                    message=f"{subj} is in L-Mismatch state (Network Essentials vs Network Advantage mismatch).",
                    remediation="Align `license boot level` across all stack members and reload mismatched switch.",
                )
            )
        elif state_l == "provisioned":
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="PROVISIONED_SWITCH_MISSING",
                    stack_name=name,
                    subject=subj,
                    observed="Provisioned",
                    expected="Ready",
                    message=f"{subj} is provisioned in configuration but physically absent or powered down.",
                    remediation="Verify power/stack cabling if switch should be active, or remove stale `switch <id> provision`.",
                )
            )
        elif state_l != "ready":
            findings.append(
                StackFinding(
                    severity="CRITICAL",
                    category="MEMBER_NOT_READY",
                    stack_name=name,
                    subject=subj,
                    observed=state,
                    expected="Ready",
                    message=f"{subj} is in non-Ready state '{state}'.",
                    remediation="Check `show switch detail` and console logs for boot or HA sync errors.",
                )
            )

        if expected_ver and m.get("ios_xe_version") and str(m["ios_xe_version"]) != str(expected_ver):
            if "v-mismatch" not in state_l:
                findings.append(
                    StackFinding(
                        severity="CRITICAL",
                        category="IOS_XE_VERSION_DRIFT",
                        stack_name=name,
                        subject=subj,
                        observed=m["ios_xe_version"],
                        expected=expected_ver,
                        message=f"{subj} runs IOS-XE {m['ios_xe_version']} instead of expected {expected_ver}.",
                        remediation="Stage `install add file ... activate commit` in Install mode.",
                    )
                )

        if expected_lic and m.get("license_level") and str(m["license_level"]).lower() != str(expected_lic).lower():
            if "l-mismatch" not in state_l:
                findings.append(
                    StackFinding(
                        severity="CRITICAL",
                        category="LICENSE_LEVEL_DRIFT",
                        stack_name=name,
                        subject=subj,
                        observed=m["license_level"],
                        expected=expected_lic,
                        message=f"{subj} license '{m['license_level']}' differs from expected '{expected_lic}'.",
                        remediation=f"Configure matching `license boot level {expected_lic}` and reload.",
                    )
                )

        if expected_boot and m.get("boot_mode") and str(m["boot_mode"]).upper() != str(expected_boot).upper():
            findings.append(
                StackFinding(
                    severity="WARN",
                    category="BOOT_MODE_MISMATCH",
                    stack_name=name,
                    subject=subj,
                    observed=m["boot_mode"],
                    expected=expected_boot,
                    message=f"{subj} boots in {m['boot_mode']} mode instead of recommended {expected_boot} mode.",
                    remediation="Convert member to Install mode via `install add file ... activate commit`.",
                )
            )

    # Ring integrity evaluation
    ring_state, ring_findings = _evaluate_ring_integrity(name, members, stack_ports)
    findings.extend(ring_findings)

    # C9300 StackPower pool evaluation
    if platform.startswith("C9200") and stack_power:
        findings.append(
            StackFinding(
                severity="WARN",
                category="STACKPOWER_UNSUPPORTED_ON_C9200",
                stack_name=name,
                subject="stack-power",
                observed=len(stack_power),
                expected="0 (N/A on C9200)",
                message="StackPower telemetry present on C9200 entry, but Catalyst 9200 does not support StackPower.",
                remediation="Verify hardware model (`C9300` required for StackPower).",
            )
        )
    elif platform.startswith("C9300"):
        for pool in stack_power:
            pname = str(pool.get("pool_name", "PowerStack"))
            topo = str(pool.get("topology", "Ring")).strip()
            total_w = int(pool.get("total_watts", 0))
            rsvd_w = int(pool.get("reserved_watts", 0))
            alloc_w = int(pool.get("allocated_watts", 0))
            avail_w = int(pool.get("available_watts", max(0, total_w - rsvd_w - alloc_w)))
            num_sw = int(pool.get("num_switches", 0))
            num_ps = int(pool.get("num_psus", 0))

            if topo.lower() != "ring":
                findings.append(
                    StackFinding(
                        severity="WARN",
                        category="STACKPOWER_TOPOLOGY_DEGRADED",
                        stack_name=name,
                        subject=pname,
                        observed=topo,
                        expected="Ring",
                        message=f"StackPower pool '{pname}' topology is '{topo}' instead of closed Ring.",
                        remediation="Verify rear StackPower cables (SP-CAB) to restore N+1 Ring power sharing.",
                    )
                )

            if num_sw > 0 and num_ps < num_sw:
                findings.append(
                    StackFinding(
                        severity="WARN",
                        category="STACKPOWER_INSUFFICIENT_PSUS",
                        stack_name=name,
                        subject=pname,
                        observed=f"{num_ps} PSUs / {num_sw} switches",
                        expected=f">= {num_sw} PSUs",
                        message=f"StackPower pool '{pname}' has fewer PSUs ({num_ps}) than switches ({num_sw}).",
                        remediation="Install redundant PSU capacity to survive single PSU or feed loss.",
                    )
                )

            if total_w > 0 and (alloc_w + rsvd_w > total_w or avail_w <= 0):
                findings.append(
                    StackFinding(
                        severity="CRITICAL",
                        category="STACKPOWER_BUDGET_EXHAUSTED",
                        stack_name=name,
                        subject=pname,
                        observed=f"alloc={alloc_w}W, rsvd={rsvd_w}W, total={total_w}W",
                        expected=f"alloc+rsvd <= {total_w}W",
                        message=f"StackPower pool '{pname}' power budget exhausted or oversubscribed.",
                        remediation="Add PSU capacity or shed non-critical PoE load (`power inline never`).",
                    )
                )
            elif total_w > 0 and (avail_w / total_w) < 0.15:
                findings.append(
                    StackFinding(
                        severity="WARN",
                        category="STACKPOWER_LOW_HEADROOM",
                        stack_name=name,
                        subject=pname,
                        observed=f"{avail_w}W free ({avail_w / total_w * 100:.1f}%)",
                        expected=">= 15% headroom",
                        message=f"StackPower pool '{pname}' has < 15% spare power headroom ({avail_w}W/{total_w}W).",
                        remediation="Plan PSU expansion before deploying additional PoE+ / UPOE endpoints.",
                    )
                )

    sev_counts = Counter(f.severity for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        st_status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        st_status = "WARN"
    else:
        st_status = "HEALTHY"

    summary = StackSummary(
        stack_name=name,
        platform_family=platform,
        source_format=str(stack.get("source_format", "json")),
        status=st_status,
        member_count=len(members),
        ready_members=len(ready_members),
        active_switch=active_sw,
        standby_switch=standby_sw,
        ring_state=ring_state,
        stackpower_pools=len(stack_power),
    )
    return summary, findings


def analyze_stacks(doc: dict[str, Any]) -> StackHealthReport:
    """Evaluate all stacks in normalized inventory and return StackHealthReport."""
    summaries: list[StackSummary] = []
    findings: list[StackFinding] = []

    for stack in doc["stacks"]:
        summary, stack_findings = _evaluate_stack(stack)
        summaries.append(summary)
        findings.extend(stack_findings)

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.stack_name, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
        exit_code = 2
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
        exit_code = 1
    else:
        status = "HEALTHY"
        exit_code = 0

    meta = doc.get("metadata") or {}
    return StackHealthReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        stacks_evaluated=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        stack_summaries=summaries,
        findings=findings,
    )


def render_json(report: StackHealthReport) -> str:
    """Serialize StackHealthReport to deterministic JSON."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: StackHealthReport) -> str:
    """Render Markdown StackWise health report."""
    lines = [
        f"# Catalyst 9200/9300 StackWise Health Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Stacks Evaluated:** {report.stacks_evaluated}",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}"
        ),
        "",
        "## Stack Inventory Summary",
        "",
        "| Stack | Platform | Source | Status | Ready/Total | Active/Standby | Ring State | StackPower Pools |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.stack_summaries:
        lines.append(
            f"| `{s.stack_name}` | `{s.platform_family}` | `{s.source_format}` | `{s.status}` | "
            f"{s.ready_members}/{s.member_count} | Sw{s.active_switch}/Sw{s.standby_switch} | "
            f"`{s.ring_state}` | {s.stackpower_pools} |"
        )

    if not report.findings:
        lines.extend(["", "All evaluated Catalyst stacks passed priority, ring, software/license, and StackPower checks."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Stack | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.stack_name}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: StackHealthReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"Catalyst StackWise Health Analyzer | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Stacks: {report.stacks_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 92,
    ]
    for s in report.stack_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.stack_name:<16} ({s.platform_family}/{s.source_format}) "
            f"ready={s.ready_members}/{s.member_count} active=Sw{s.active_switch} "
            f"standby=Sw{s.standby_switch} ring={s.ring_state} power_pools={s.stackpower_pools}"
        )
    if report.findings:
        lines.append("-" * 92)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.stack_name} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All Catalyst StackWise members, rings, versions, licenses, and StackPower pools are healthy.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Analyze Catalyst 9200/9300 StackWise & StackPower health from JSON or raw IOS-XE CLI output."
    )
    parser.add_argument(
        "input_pos",
        nargs="?",
        type=Path,
        help="Optional positional path to JSON inventory or raw IOS-XE CLI fixture.",
    )
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to JSON or raw IOS-XE CLI fixture (default: {base_dir / 'sample_input.json'}).",
    )
    parser.add_argument(
        "--format",
        choices=("cli", "md", "json"),
        default="cli",
        help="Output format (default: cli).",
    )
    parser.add_argument(
        "--out",
        "--output",
        dest="out",
        type=Path,
        help="Optional file path to write report.",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Structured stderr log level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except StackInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_stacks(doc)
    LOGGER.info("Evaluated %d stacks -> status=%s exit=%d", report.stacks_evaluated, report.status, report.exit_code)

    if args.format == "json":
        rendered = render_json(report)
    elif args.format == "md":
        rendered = render_markdown(report)
    else:
        rendered = render_cli(report)

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
