#!/usr/bin/env python3
"""Catalyst IOS-XE IBNS 2.0 Access-Session Details Analyzer (stdlib only).

Parses BOTH raw IOS-XE `show access-session interface details` CLI text output AND structured JSON:
- Detects `Authc Failed` / `Unauthorized` IBNS 2.0 port authentication failures
- Flags `multi-domain` (>1 DATA/VOICE host) and `single-host` conflicts + Voice-in-DATA domain placement
- Detects missing / failed downloadable ACLs (`ACS ACL`) on authorized sessions
- Cross-checks session domain VLANs against active switch VLAN lists
- Identifies orphaned/untracked sessions (`IPv4 Unknown`, `Acct Session ID 0x00000000`, stale pending)
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_switch_session_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}


class SwitchSessionInputError(ValueError):
    """Raised when switch access-session input fails file or format validation."""


@dataclass(frozen=True)
class SessionFinding:
    """Single IOS-XE IBNS 2.0 access-session finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SessionSummary:
    """Evaluated summary for one IBNS 2.0 access session."""

    interface: str
    mac_address: str
    status_verdict: str
    auth_status: str
    domain: str
    oper_host_mode: str
    vlan_id: int | None
    acs_acl: str
    sgt: str
    dot1x_state: str
    mab_state: str
    ipv4_address: str


@dataclass(frozen=True)
class SwitchSessionReport:
    """Aggregated IOS-XE IBNS 2.0 access-session audit report."""

    switch_name: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    sessions_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    session_summaries: list[SessionSummary]
    findings: list[SessionFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def parse_show_access_session_text(raw_text: str) -> list[dict[str, Any]]:
    """Parse IOS-XE `show access-session interface ... details` output into structured session dicts."""
    blocks = re.split(r"(?=^\s*Interface:\s*\S+)", raw_text.strip(), flags=re.MULTILINE)
    sessions: list[dict[str, Any]] = []
    for block in blocks:
        if "Interface:" not in block:
            continue

        def grab(pattern: str) -> str:
            m = re.search(pattern, block, flags=re.MULTILINE | re.IGNORECASE)
            return m.group(1).strip() if m else ""

        iface = grab(r"^\s*Interface:\s*(.+)$")
        mac = grab(r"^\s*MAC Address:\s*(.+)$")
        if not iface or not mac:
            continue
        ipv4 = grab(r"^\s*IPv4 Address:\s*(.+)$") or "Unknown"
        user = grab(r"^\s*User-Name:\s*(.+)$")
        auth_status = grab(r"^\s*Status:\s*(.+)$") or "Unknown"
        domain = grab(r"^\s*Domain:\s*(.+)$") or "UNKNOWN"
        host_mode = grab(r"^\s*Oper host mode:\s*(.+)$") or "multi-auth"
        acct_id = grab(r"^\s*Acct Session ID:\s*(.+)$")
        policy = grab(r"^\s*Current Policy:\s*(.+)$")
        vlan_raw = grab(r"^\s*Vlan Group:\s*Vlan:\s*(\d+)") or grab(r"^\s*VLAN:\s*(\d+)")
        vlan_id = int(vlan_raw) if vlan_raw.isdigit() else None
        acs_acl = grab(r"^\s*ACS ACL:\s*(.+)$")
        sgt = grab(r"^\s*Security Group Tag:\s*(.+)$")
        rem_raw = grab(r"Remaining:\s*(\d+)s")
        remaining_sec = int(rem_raw) if rem_raw.isdigit() else None

        dot1x_state = grab(r"^\s*dot1x\s+(.+)$")
        mab_state = grab(r"^\s*mab\s+(.+)$")

        sessions.append({
            "interface": iface,
            "mac_address": mac,
            "ipv4_address": ipv4,
            "username": user,
            "auth_status": auth_status,
            "domain": domain,
            "oper_host_mode": host_mode,
            "acct_session_id": acct_id,
            "current_policy": policy,
            "vlan_id": vlan_id,
            "acs_acl": acs_acl,
            "sgt": sgt,
            "remaining_sec": remaining_sec,
            "dot1x_state": dot1x_state,
            "mab_state": mab_state,
        })
    return sessions


def load_input(path: Path) -> dict[str, Any]:
    """Load JSON snapshot or raw IOS-XE `show access-session` text file."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise SwitchSessionInputError(f"Unable to read input file '{path}': {exc}") from exc

    stripped = text.strip()
    if not stripped:
        raise SwitchSessionInputError(f"Input file '{path}' is empty.")

    if stripped.startswith("{"):
        try:
            doc = json.loads(stripped)
        except json.JSONDecodeError as exc:
            raise SwitchSessionInputError(f"Invalid JSON in '{path}': {exc}") from exc
        if not isinstance(doc, dict):
            raise SwitchSessionInputError("Root JSON payload must be an object.")
        sessions = list(doc.get("sessions", []))
        raw_cli = doc.get("raw_cli_output")
        if isinstance(raw_cli, str) and raw_cli.strip():
            sessions.extend(parse_show_access_session_text(raw_cli))
        if not sessions:
            raise SwitchSessionInputError("JSON payload must contain non-empty 'sessions' or parseable 'raw_cli_output'.")
        for idx, s in enumerate(sessions):
            if not isinstance(s, dict) or not str(s.get("interface", "")).strip() or not str(s.get("mac_address", "")).strip():
                raise SwitchSessionInputError(f"sessions[{idx}] requires 'interface' and 'mac_address'.")
        doc = dict(doc)
        doc["sessions"] = sessions
        return doc

    # Raw CLI text input
    parsed = parse_show_access_session_text(text)
    if not parsed:
        raise SwitchSessionInputError(f"No valid 'show access-session interface details' blocks found in '{path}'.")
    return {
        "metadata": {"switch_name": path.stem, "collected_utc": "offline-cli-capture"},
        "expect_dacl_on_authorized_data": True,
        "active_vlans": [],
        "sessions": parsed,
    }


def analyze_switch_sessions(doc: dict[str, Any]) -> SwitchSessionReport:
    """Audit IBNS 2.0 switch access sessions for auth failures, domain conflicts, and orphans."""
    meta = doc.get("metadata") or {}
    active_vlans = {int(v) for v in doc.get("active_vlans", [])}
    expect_dacl = bool(doc.get("expect_dacl_on_authorized_data", True))

    sessions = doc["sessions"]
    findings: list[SessionFinding] = []
    sess_worst: dict[str, str] = {}
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    def session_key(s: dict[str, Any]) -> str:
        return f"{s['interface']}:{s['mac_address']}"

    def add_finding(skey: str, sev: str, cat: str, scope: str, subj: str, obs: Any, exp: Any, msg: str, rem: str) -> None:
        findings.append(SessionFinding(sev, cat, scope, subj, obs, exp, msg, rem))
        if rank_map[sev] > rank_map.get(sess_worst.get(skey, "HEALTHY"), 0):
            sess_worst[skey] = sev

    by_iface: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for s in sessions:
        by_iface[str(s["interface"]).strip()].append(s)

    # Port-level multi-domain / single-host validation
    for iface, port_sessions in sorted(by_iface.items()):
        modes = {str(s.get("oper_host_mode", "multi-auth")).strip().lower() for s in port_sessions}
        if "single-host" in modes and len(port_sessions) > 1:
            for s in port_sessions:
                add_finding(
                    session_key(s),
                    "CRITICAL",
                    "SINGLE_HOST_MODE_VIOLATION",
                    "HOST_MODE",
                    iface,
                    f"{len(port_sessions)} MACs on single-host port",
                    "1 MAC max or multi-domain/multi-auth",
                    f"Port '{iface}' is in 'single-host' mode with {len(port_sessions)} active MAC sessions, dropping secondary devices.",
                    "Change port configuration to 'authentication host-mode multi-domain' (PC+Phone) or 'multi-auth'.",
                )
        if "multi-domain" in modes:
            data_sessions = [s for s in port_sessions if str(s.get("domain", "")).strip().upper() == "DATA"]
            voice_sessions = [s for s in port_sessions if str(s.get("domain", "")).strip().upper() == "VOICE"]
            if len(data_sessions) > 1:
                for s in data_sessions:
                    add_finding(
                        session_key(s),
                        "CRITICAL",
                        "MULTI_DOMAIN_HOST_CONFLICT",
                        "HOST_MODE",
                        iface,
                        f"{len(data_sessions)} MACs in DATA domain",
                        "<= 1 DATA + <= 1 VOICE MAC in multi-domain",
                        f"Port '{iface}' in 'multi-domain' mode has {len(data_sessions)} devices competing in DATA domain (hub/daisy-chain conflict).",
                        "Switch port to 'multi-auth' if behind mini-switch, or remove daisy-chained endpoints.",
                    )
            if len(voice_sessions) > 1:
                for s in voice_sessions:
                    add_finding(
                        session_key(s),
                        "CRITICAL",
                        "MULTI_DOMAIN_HOST_CONFLICT",
                        "HOST_MODE",
                        iface,
                        f"{len(voice_sessions)} MACs in VOICE domain",
                        "<= 1 VOICE MAC",
                        f"Port '{iface}' has {len(voice_sessions)} VOICE domain sessions in multi-domain mode.",
                        "Verify CDP/LLDP-MED voice VLAN assignment and remove rogue voice devices.",
                    )

    summaries: list[SessionSummary] = []
    for s in sessions:
        skey = session_key(s)
        sess_worst.setdefault(skey, "HEALTHY")
        iface = str(s["interface"]).strip()
        mac = str(s["mac_address"]).strip()
        auth_status = str(s.get("auth_status", "Unknown")).strip()
        domain = str(s.get("domain", "UNKNOWN")).strip().upper()
        host_mode = str(s.get("oper_host_mode", "multi-auth")).strip().lower()
        vlan_id = s.get("vlan_id")
        acs_acl = str(s.get("acs_acl") or "").strip()
        sgt = str(s.get("sgt") or "").strip()
        dot1x_st = str(s.get("dot1x_state") or "").strip()
        mab_st = str(s.get("mab_state") or "").strip()
        ipv4 = str(s.get("ipv4_address") or "Unknown").strip()
        acct_id = str(s.get("acct_session_id") or "").strip()
        user = str(s.get("username") or "").strip()
        remaining = s.get("remaining_sec")
        require_dacl = bool(s.get("expect_dacl", expect_dacl))

        # 1. Authc Failed / Unauthorized
        if auth_status.lower() in {"unauthorized", "authc failed", "failed"} or "authc failed" in dot1x_st.lower() or "authc failed" in mab_st.lower():
            add_finding(
                skey,
                "CRITICAL",
                "IBNS2_AUTHC_FAILED",
                "SESSION_AUTH",
                skey,
                {"status": auth_status, "dot1x": dot1x_st, "mab": mab_st},
                "Status=Authorized, Authc Success",
                f"Session '{skey}' failed authentication (Status='{auth_status}', dot1x='{dot1x_st}', mab='{mab_st}').",
                "Inspect ISE Live Logs for failure reason, verify endpoint cert/MAB policy, and run 'clear access-session interface ...'.",
            )

        # 2. Voice device stuck in DATA domain
        is_voice_hint = bool(s.get("is_voice_device", False)) or user.upper().startswith("SEP") or "phone" in user.lower()
        if is_voice_hint and domain == "DATA":
            add_finding(
                skey,
                "CRITICAL",
                "VOICE_DEVICE_IN_DATA_DOMAIN",
                "DOMAIN_PLACEMENT",
                skey,
                f"Voice user '{user}' in Domain=DATA",
                "Domain=VOICE with Voice VLAN",
                f"IP Phone '{user}' on '{iface}' landed in DATA domain instead of VOICE domain, blocking PC pass-through.",
                "Verify 'switchport voice vlan <id>', CDP/LLDP-MED, and ISE 'device-traffic-class=voice' AVPair.",
            )

        # 3. Missing / failed dACL on Authorized DATA session
        if auth_status.lower() == "authorized" and domain == "DATA" and require_dacl:
            if not acs_acl or acs_acl.lower() in {"none", "download_failed", "failed"}:
                add_finding(
                    skey,
                    "CRITICAL",
                    "MISSING_APPLIED_DACL",
                    "POLICY_ENFORCEMENT",
                    skey,
                    acs_acl or "<empty>",
                    "valid xACSACLx-IP-... dACL applied",
                    f"Authorized DATA session '{skey}' has no applied dACL ('{acs_acl or 'none'}'), leaving port unsegmented or failed.",
                    "Confirm ISE AuthZ profile specifies a valid dACL name and verify 'ip device tracking' / switch dACL download.",
                )

        # 4. Inactive / missing local VLAN
        if vlan_id is not None and active_vlans and int(vlan_id) not in active_vlans:
            add_finding(
                skey,
                "CRITICAL",
                "INACTIVE_SESSION_DOMAIN_VLAN",
                "VLAN_DB",
                skey,
                f"VLAN {vlan_id} missing/inactive",
                f"VLAN {vlan_id} active in switch VLAN DB",
                f"Session '{skey}' assigned VLAN {vlan_id}, which is absent/inactive on switch.",
                f"Create and activate VLAN {vlan_id} on switch and allow it on uplinks.",
            )

        # 5. Orphaned / untracked / stale sessions
        if auth_status.lower() == "authorized" and (ipv4.lower() == "unknown" or acct_id in {"", "0x00000000", "0"}):
            add_finding(
                skey,
                "WARN",
                "ORPHANED_OR_UNTRACKED_SESSION",
                "SESSION_HYGIENE",
                skey,
                {"ipv4": ipv4, "acct_session_id": acct_id or "<empty>"},
                "valid IPv4 address + non-zero Acct Session ID",
                f"Authorized session '{skey}' lacks IPv4 binding ('{ipv4}') or valid Acct-Session-Id ('{acct_id}').",
                "Enable 'device-tracking attach-policy' on access ports and verify RADIUS accounting Start delivery.",
            )
        if auth_status.lower() in {"authc pending", "pending"} or (remaining is not None and int(remaining) <= 0):
            add_finding(
                skey,
                "WARN",
                "STALE_PENDING_SESSION",
                "SESSION_HYGIENE",
                skey,
                {"status": auth_status, "remaining_sec": remaining},
                "Authorized with positive remaining timer",
                f"Session '{skey}' is stuck in '{auth_status}' or expired timer (remaining={remaining}s).",
                "Run 'clear access-session mac <mac>' to purge stale state and force fresh reauthentication.",
            )

        summaries.append(
            SessionSummary(
                interface=iface,
                mac_address=mac,
                status_verdict=sess_worst[skey],
                auth_status=auth_status,
                domain=domain,
                oper_host_mode=host_mode,
                vlan_id=vlan_id,
                acs_acl=acs_acl or "-",
                sgt=sgt or "-",
                dot1x_state=dot1x_st or "-",
                mab_state=mab_st or "-",
                ipv4_address=ipv4,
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

    return SwitchSessionReport(
        switch_name=str(meta.get("switch_name", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        sessions_evaluated=len(summaries),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        session_summaries=summaries,
        findings=findings,
    )


def render_json(report: SwitchSessionReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: SwitchSessionReport) -> str:
    """Render Markdown IBNS 2.0 switch access-session audit report."""
    lines = [
        f"# IOS-XE IBNS 2.0 Access-Session Audit (`{report.switch_name}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **Sessions Evaluated:** {report.sessions_evaluated}",
        "",
        "## Session Summary",
        "",
        "| Interface | MAC | Verdict | Auth Status | Domain | Mode | VLAN | ACS ACL | SGT | IPv4 |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.session_summaries:
        lines.append(
            f"| `{s.interface}` | `{s.mac_address}` | `{s.status_verdict}` | `{s.auth_status}` | `{s.domain}` | "
            f"`{s.oper_host_mode}` | `{s.vlan_id if s.vlan_id is not None else '-'}` | `{s.acs_acl}` | `{s.sgt}` | `{s.ipv4_address}` |"
        )
    if not report.findings:
        lines.extend(["", "All IBNS 2.0 access sessions are cleanly authorized with valid domains, dACLs, and VLANs."])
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


def render_cli(report: SwitchSessionReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"IOS-XE Access-Session Analyzer | Switch: {report.switch_name} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | Sessions={report.sessions_evaluated}",
        "-" * 96,
    ]
    for s in report.session_summaries:
        lines.append(
            f"  [{s.status_verdict:<8}] {s.interface:<18} {s.mac_address} {s.auth_status:<12} {s.domain:<6} "
            f"vlan={s.vlan_id if s.vlan_id is not None else '-':<4} dacl={s.acs_acl}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All IBNS 2.0 switch access sessions passed validation.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Parse and audit IOS-XE `show access-session interface details` text and JSON fixtures.")
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional JSON or raw CLI text path.")
    parser.add_argument("-i", "--input", dest="input_opt", type=Path, help=f"Path to JSON or CLI text capture (default: {base_dir / 'sample_input.json'}).")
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
    except SwitchSessionInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_switch_sessions(doc)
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
