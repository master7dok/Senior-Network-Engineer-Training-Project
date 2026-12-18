#!/usr/bin/env python3
"""RADIUS Accounting (RFC 2866) & CoA (RFC 5176) Telemetry Auditor (stdlib only).

Audits:
- Duplicate Acct-Session-Id Start collisions or multi-NAD session conflicts
- NAS-IP-Address vs packet source-IP mismatches (missing ip radius source-interface)
- Acct-Terminate-Cause abnormal disconnect spikes per NAD (NAS-Reboot, Lost-Carrier, Port-Error)
- Stalled CoA (UDP 1700) ACK latency and timeout gaps
- Orphaned Interim-Updates without prior Start and stale interim accounting gaps
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_radius_acct_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_ACCT_TYPES = frozenset({"Start", "Interim-Update", "Stop", "Accounting-On", "Accounting-Off"})
VALID_COA_TYPES = frozenset({"Reauth", "Bounce-Host-Port", "Terminate", "Push-ACL"})
VALID_COA_STATUS = frozenset({"ACK", "NAK", "TIMEOUT"})
ABNORMAL_TERMINATE_CAUSES = frozenset({
    "NAS-Reboot",
    "Lost-Carrier",
    "Lost-Service",
    "Port-Error",
    "Admin-Reset",
    "Admin-Reboot",
    "NAS-Error",
    "Supplicant-Restart",
    "Port-Preempted",
})
CRITICAL_TERMINATE_CAUSES = frozenset({"NAS-Reboot", "Admin-Reboot", "Port-Error", "Lost-Carrier", "NAS-Error"})


class RadiusAcctInputError(ValueError):
    """Raised when RADIUS accounting fixture fails file or schema validation."""


@dataclass(frozen=True)
class RadiusAcctFinding:
    """Single RADIUS accounting or CoA compliance finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class NadAcctSummary:
    """Per-NAD RADIUS accounting and CoA health summary."""

    nad_id: str
    expected_nas_ip: str
    status: str
    start_count: int
    interim_count: int
    stop_count: int
    coa_total: int
    coa_timeouts: int
    max_coa_rtt_ms: float
    nas_ip_mismatches: int
    top_abnormal_cause: str
    abnormal_stop_pct: float


@dataclass(frozen=True)
class RadiusAcctReport:
    """Aggregated RADIUS accounting & CoA audit report."""

    site: str
    collected_utc: str
    simulated_evidence: bool
    status: str
    exit_code: int
    nads_evaluated: int
    accounting_records_evaluated: int
    coa_transactions_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    nad_summaries: list[NadAcctSummary]
    findings: list[RadiusAcctFinding]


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
        raise RadiusAcctInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_number(value: Any, field_name: str, minimum: float | None = None) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise RadiusAcctInputError(f"Field '{field_name}' must be numeric, got {type(value).__name__}.")
    val = float(value)
    if minimum is not None and val < minimum:
        raise RadiusAcctInputError(f"Field '{field_name}' must be >= {minimum}, got {val}.")
    return val


def _require_ip(value: Any, field_name: str) -> str:
    raw = _require_str(value, field_name)
    try:
        return str(ipaddress.ip_address(raw))
    except ValueError as exc:
        raise RadiusAcctInputError(f"Field '{field_name}' invalid IP '{raw}': {exc}") from exc


def _parse_iso_utc(value: Any, field_name: str) -> datetime:
    raw = _require_str(value, field_name)
    try:
        dt = datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except ValueError as exc:
        raise RadiusAcctInputError(f"Field '{field_name}' invalid ISO-8601 timestamp '{raw}': {exc}") from exc
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate RADIUS accounting & CoA JSON snapshot."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise RadiusAcctInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise RadiusAcctInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise RadiusAcctInputError("Root JSON payload must be an object.")
    if not isinstance(doc.get("nads"), list) or not doc["nads"]:
        raise RadiusAcctInputError("Field 'nads' must be a non-empty list.")
    if not isinstance(doc.get("accounting_records"), list):
        raise RadiusAcctInputError("Field 'accounting_records' must be a list.")
    if not isinstance(doc.get("coa_transactions"), list):
        raise RadiusAcctInputError("Field 'coa_transactions' must be a list.")

    seen_nads: set[str] = set()
    for idx, nad in enumerate(doc["nads"]):
        if not isinstance(nad, dict):
            raise RadiusAcctInputError(f"nads[{idx}] must be an object.")
        nid = _require_str(nad.get("nad_id"), f"nads[{idx}].nad_id")
        if nid in seen_nads:
            raise RadiusAcctInputError(f"Duplicate nad_id '{nid}'.")
        seen_nads.add(nid)
        _require_ip(nad.get("expected_nas_ip"), f"nads[{idx}].expected_nas_ip")
        _require_str(nad.get("expected_source_interface"), f"nads[{idx}].expected_source_interface")
        _require_number(nad.get("interim_interval_sec", 600), f"nads[{idx}].interim_interval_sec", minimum=30)

    for idx, rec in enumerate(doc["accounting_records"]):
        if not isinstance(rec, dict):
            raise RadiusAcctInputError(f"accounting_records[{idx}] must be an object.")
        _require_str(rec.get("record_id"), f"accounting_records[{idx}].record_id")
        _parse_iso_utc(rec.get("timestamp_utc"), f"accounting_records[{idx}].timestamp_utc")
        _require_str(rec.get("nad_id"), f"accounting_records[{idx}].nad_id")
        _require_ip(rec.get("nas_ip_address"), f"accounting_records[{idx}].nas_ip_address")
        _require_ip(rec.get("packet_source_ip"), f"accounting_records[{idx}].packet_source_ip")
        stype = _require_str(rec.get("acct_status_type"), f"accounting_records[{idx}].acct_status_type")
        if stype not in VALID_ACCT_TYPES:
            raise RadiusAcctInputError(f"accounting_records[{idx}].acct_status_type invalid: '{stype}'.")
        _require_str(rec.get("acct_session_id"), f"accounting_records[{idx}].acct_session_id")
        if "session_duration_sec" in rec and rec["session_duration_sec"] is not None:
            _require_number(rec["session_duration_sec"], f"accounting_records[{idx}].session_duration_sec", minimum=0)

    for idx, coa in enumerate(doc["coa_transactions"]):
        if not isinstance(coa, dict):
            raise RadiusAcctInputError(f"coa_transactions[{idx}] must be an object.")
        _require_str(coa.get("coa_id"), f"coa_transactions[{idx}].coa_id")
        _parse_iso_utc(coa.get("timestamp_utc"), f"coa_transactions[{idx}].timestamp_utc")
        _require_str(coa.get("nad_id"), f"coa_transactions[{idx}].nad_id")
        _require_ip(coa.get("nas_ip_address"), f"coa_transactions[{idx}].nas_ip_address")
        _require_ip(coa.get("psn_ip"), f"coa_transactions[{idx}].psn_ip")
        ctype = _require_str(coa.get("coa_type"), f"coa_transactions[{idx}].coa_type")
        if ctype not in VALID_COA_TYPES:
            raise RadiusAcctInputError(f"coa_transactions[{idx}].coa_type invalid: '{ctype}'.")
        status = _require_str(coa.get("status"), f"coa_transactions[{idx}].status")
        if status not in VALID_COA_STATUS:
            raise RadiusAcctInputError(f"coa_transactions[{idx}].status invalid: '{status}'.")
        _require_number(coa.get("rtt_ms", 0), f"coa_transactions[{idx}].rtt_ms", minimum=0)

    return doc


def _add_finding(
    findings: list[RadiusAcctFinding],
    nad_worst: dict[str, str],
    nad_id: str,
    severity: str,
    category: str,
    scope: str,
    subject: str,
    observed: Any,
    expected: Any,
    message: str,
    remediation: str,
) -> None:
    findings.append(
        RadiusAcctFinding(
            severity=severity,
            category=category,
            scope=scope,
            subject=subject,
            observed=observed,
            expected=expected,
            message=message,
            remediation=remediation,
        )
    )
    prev = nad_worst.get(nad_id, "HEALTHY")
    rank = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}
    if rank[severity] > rank[prev]:
        nad_worst[nad_id] = severity


def analyze_radius_acct(doc: dict[str, Any]) -> RadiusAcctReport:
    """Analyze RADIUS accounting records and CoA telemetry."""
    meta = doc.get("metadata") or {}
    thresholds = doc.get("thresholds") or {}
    spike_pct_warn = _require_number(thresholds.get("terminate_cause_spike_pct", 25.0), "thresholds.terminate_cause_spike_pct", minimum=1)
    spike_pct_crit = _require_number(thresholds.get("terminate_cause_critical_pct", 40.0), "thresholds.terminate_cause_critical_pct", minimum=1)
    min_stops_for_spike = int(_require_number(thresholds.get("min_nas_events_for_spike", 4), "thresholds.min_nas_events_for_spike", minimum=1))
    interim_mult = _require_number(thresholds.get("interim_stale_multiplier", 2.5), "thresholds.interim_stale_multiplier", minimum=1.1)
    coa_ack_warn_ms = _require_number(thresholds.get("coa_ack_warn_ms", 1000.0), "thresholds.coa_ack_warn_ms", minimum=1)
    coa_ack_crit_ms = _require_number(thresholds.get("coa_ack_critical_ms", 3000.0), "thresholds.coa_ack_critical_ms", minimum=1)
    coa_timeout_crit_pct = _require_number(thresholds.get("coa_timeout_critical_pct", 10.0), "thresholds.coa_timeout_critical_pct", minimum=0.1)

    ref_time = _parse_iso_utc(meta.get("collected_utc", "2026-12-18T20:00:00Z"), "metadata.collected_utc")
    nads_by_id: dict[str, dict[str, Any]] = {str(n["nad_id"]).strip(): n for n in doc["nads"]}
    findings: list[RadiusAcctFinding] = []
    nad_worst: dict[str, str] = {nid: "HEALTHY" for nid in nads_by_id}

    starts_by_session: dict[str, list[dict[str, Any]]] = defaultdict(list)
    records_by_nad: dict[str, list[dict[str, Any]]] = defaultdict(list)
    records_by_session: dict[tuple[str, str], list[dict[str, Any]]] = defaultdict(list)
    mismatch_counts: Counter[str] = Counter()

    sorted_records = sorted(
        doc["accounting_records"],
        key=lambda r: (_parse_iso_utc(r["timestamp_utc"], "timestamp_utc"), str(r["record_id"])),
    )

    for rec in sorted_records:
        nid = str(rec["nad_id"]).strip()
        records_by_nad[nid].append(rec)
        sess_id = str(rec["acct_session_id"]).strip()
        records_by_session[(nid, sess_id)].append(rec)
        nas_ip = str(ipaddress.ip_address(str(rec["nas_ip_address"]).strip()))
        src_ip = str(ipaddress.ip_address(str(rec["packet_source_ip"]).strip()))

        if nid not in nads_by_id:
            _add_finding(
                findings,
                nad_worst,
                nid,
                "CRITICAL",
                "UNINVENTORIED_NAD_ACCOUNTING",
                "NAD",
                nid,
                src_ip,
                "registered NAD in inventory",
                f"Accounting record '{rec['record_id']}' originated from unregistered NAD '{nid}' ({src_ip}).",
                "Register NAD loopback IP and shared secret in ISE Administration > Network Resources > Network Devices.",
            )
        else:
            exp_ip = str(ipaddress.ip_address(str(nads_by_id[nid]["expected_nas_ip"]).strip()))
            if nas_ip != src_ip or nas_ip != exp_ip:
                mismatch_counts[nid] += 1

        if rec["acct_status_type"] == "Start":
            starts_by_session[sess_id].append(rec)

    for nid, count in sorted(mismatch_counts.items()):
        exp_ip = str(nads_by_id[nid]["expected_nas_ip"])
        exp_if = str(nads_by_id[nid]["expected_source_interface"])
        _add_finding(
            findings,
            nad_worst,
            nid,
            "CRITICAL",
            "NAS_IP_SOURCE_INTERFACE_MISMATCH",
            "RADIUS_SOURCE",
            nid,
            f"{count} mismatched accounting packets",
            f"NAS-IP={exp_ip} == Packet-Src-IP ({exp_if})",
            f"NAD '{nid}' emitted {count} accounting packet(s) where NAS-IP-Address != packet source IP or expected {exp_ip}, breaking CoA target resolution.",
            f"Configure 'ip radius source-interface {exp_if}' and 'radius-server attribute 4 {exp_ip}' consistently on '{nid}'.",
        )

    for sess_id, start_list in sorted(starts_by_session.items()):
        if len(start_list) > 1:
            nads_involved = sorted({str(r["nad_id"]).strip() for r in start_list})
            macs = sorted({str(r.get("calling_station_id", "unknown")) for r in start_list})
            primary_nad = nads_involved[0]
            _add_finding(
                findings,
                nad_worst,
                primary_nad,
                "CRITICAL",
                "DUPLICATE_ACCT_SESSION_ID",
                "SESSION",
                sess_id,
                {"count": len(start_list), "nads": nads_involved, "macs": macs},
                "unique Acct-Session-Id per Start",
                f"Duplicate Acct-Session-Id '{sess_id}' observed across {len(start_list)} Start packets (NADs={nads_involved}, MACs={macs}); causes MnT session overwrite.",
                "Verify unique AAA session-ID generation ('aaa accounting send stop-record authentication failure' / IOS-XE patch) and clear stale sessions.",
            )

    for (nid, sess_id), sess_recs in sorted(records_by_session.items()):
        types = [r["acct_status_type"] for r in sess_recs]
        has_start = "Start" in types
        has_stop = "Stop" in types
        if not has_start and "Interim-Update" in types:
            _add_finding(
                findings,
                nad_worst,
                nid,
                "WARN",
                "ORPHANED_INTERIM_WITHOUT_START",
                "SESSION",
                f"{nid}:{sess_id}",
                types,
                "Start prior to Interim-Update",
                f"Session '{sess_id}' on '{nid}' logged Interim-Update without an observed Start packet in MnT window.",
                "Check UDP/1813 packet loss or enable 'aaa accounting update newinfo periodic' so ISE receives initial Start records.",
            )
        elif has_start and not has_stop and nid in nads_by_id:
            interval = float(nads_by_id[nid].get("interim_interval_sec", 600))
            last_ts = max(_parse_iso_utc(r["timestamp_utc"], "timestamp_utc") for r in sess_recs)
            gap_sec = (ref_time - last_ts).total_seconds()
            if gap_sec > interval * interim_mult:
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "WARN",
                    "STALE_INTERIM_ACCOUNTING_GAP",
                    "SESSION",
                    f"{nid}:{sess_id}",
                    round(gap_sec, 1),
                    f"<= {interval * interim_mult:.1f}s ({interim_mult}x {interval:g}s)",
                    f"Active session '{sess_id}' on '{nid}' has not sent Interim-Update or Stop for {gap_sec:.1f}s (>{interim_mult}x {interval:g}s).",
                    "Verify 'aaa accounting update periodic' timer and check MnT collector queue saturation.",
                )

    coa_by_nad: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for coa in doc["coa_transactions"]:
        nid = str(coa["nad_id"]).strip()
        coa_by_nad[nid].append(coa)
        if nid in nads_by_id:
            exp_ip = str(ipaddress.ip_address(str(nads_by_id[nid]["expected_nas_ip"]).strip()))
            coa_ip = str(ipaddress.ip_address(str(coa["nas_ip_address"]).strip()))
            if coa_ip != exp_ip:
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "CRITICAL",
                    "COA_TARGET_NAS_IP_MISMATCH",
                    "COA",
                    str(coa["coa_id"]),
                    coa_ip,
                    exp_ip,
                    f"CoA '{coa['coa_id']}' targeted {coa_ip} instead of NAD expected IP {exp_ip}.",
                    "Align ISE Network Device IP with switch 'ip radius source-interface' and 'aaa server radius dynamic-author'.",
                )

    for nid, coas in sorted(coa_by_nad.items()):
        total = len(coas)
        timeouts = [c for c in coas if c["status"] == "TIMEOUT"]
        naks = [c for c in coas if c["status"] == "NAK"]
        acks = [c for c in coas if c["status"] == "ACK"]
        timeout_pct = (len(timeouts) / total) * 100.0 if total else 0.0
        if len(timeouts) >= 2 or (timeouts and timeout_pct > coa_timeout_crit_pct):
            _add_finding(
                findings,
                nad_worst,
                nid,
                "CRITICAL",
                "COA_ACK_TIMEOUT_STALL",
                "COA",
                nid,
                f"{len(timeouts)}/{total} TIMEOUT ({timeout_pct:.1f}%)",
                f"<= {coa_timeout_crit_pct:g}% CoA timeout",
                f"NAD '{nid}' dropped {len(timeouts)}/{total} CoA requests ({timeout_pct:.1f}%) with UDP/1700 ACK timeouts.",
                "Verify 'aaa server radius dynamic-author' lists every PSN IP, check UDP/1700 firewall rules, and validate shared secret.",
            )
        elif timeouts or naks:
            _add_finding(
                findings,
                nad_worst,
                nid,
                "WARN",
                "COA_NAK_OR_ISOLATED_TIMEOUT",
                "COA",
                nid,
                {"timeouts": len(timeouts), "naks": len(naks), "total": total},
                "100% CoA ACK",
                f"NAD '{nid}' reported {len(timeouts)} CoA timeout(s) and {len(naks)} CoA NAK(s) out of {total} requests.",
                "Inspect 'show aaa dynamic-author statistics' and ISE CoA Live Logs for session-not-found or key mismatch.",
            )
        if acks:
            max_rtt = max(float(c["rtt_ms"]) for c in acks)
            if max_rtt >= coa_ack_crit_ms:
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "CRITICAL",
                    "COA_ACK_LATENCY_HIGH",
                    "COA",
                    nid,
                    f"{max_rtt:g}ms",
                    f"< {coa_ack_crit_ms:g}ms",
                    f"NAD '{nid}' CoA ACK latency reached {max_rtt:g}ms, stalling dynamic dACL/VLAN transitions.",
                    "Inspect switch CPU, WAN queuing for UDP/1700, and ISE PSN CoA backlog.",
                )
            elif max_rtt >= coa_ack_warn_ms:
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "WARN",
                    "COA_ACK_LATENCY_ELEVATED",
                    "COA",
                    nid,
                    f"{max_rtt:g}ms",
                    f"< {coa_ack_warn_ms:g}ms",
                    f"NAD '{nid}' CoA ACK latency peaked at {max_rtt:g}ms (warning >= {coa_ack_warn_ms:g}ms).",
                    "Monitor UDP/1700 RTT and CoA queue depth during peak profiling transitions.",
                )

    nad_summaries: list[NadAcctSummary] = []
    for nid, nad in sorted(nads_by_id.items()):
        recs = records_by_nad.get(nid, [])
        starts = sum(1 for r in recs if r["acct_status_type"] == "Start")
        interims = sum(1 for r in recs if r["acct_status_type"] == "Interim-Update")
        stops = [r for r in recs if r["acct_status_type"] == "Stop"]
        cause_counts = Counter(str(r.get("acct_terminate_cause") or "Unspecified") for r in stops)
        abnormal_counts = Counter({k: v for k, v in cause_counts.items() if k in ABNORMAL_TERMINATE_CAUSES})
        top_cause = abnormal_counts.most_common(1)[0][0] if abnormal_counts else "None"
        abnormal_total = sum(abnormal_counts.values())
        abnormal_pct = (abnormal_total / len(stops) * 100.0) if stops else 0.0

        if len(stops) >= min_stops_for_spike and abnormal_counts:
            top_count = abnormal_counts[top_cause]
            top_pct = (top_count / len(stops)) * 100.0
            if top_pct >= spike_pct_crit or (top_cause in CRITICAL_TERMINATE_CAUSES and top_pct >= spike_pct_warn):
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "CRITICAL",
                    "ACCT_TERMINATE_CAUSE_SPIKE",
                    "TERMINATE_CAUSE",
                    nid,
                    f"{top_cause}: {top_count}/{len(stops)} ({top_pct:.1f}%)",
                    f"< {spike_pct_warn:g}% abnormal stops",
                    f"NAD '{nid}' suffered an abnormal '{top_cause}' disconnect spike ({top_count}/{len(stops)} stops = {top_pct:.1f}%).",
                    "Correlate switch uptime/power/PoE resets, transceiver link flaps, and 'show logging' on NAD.",
                )
            elif top_pct >= spike_pct_warn:
                _add_finding(
                    findings,
                    nad_worst,
                    nid,
                    "WARN",
                    "ACCT_TERMINATE_CAUSE_SPIKE",
                    "TERMINATE_CAUSE",
                    nid,
                    f"{top_cause}: {top_count}/{len(stops)} ({top_pct:.1f}%)",
                    f"< {spike_pct_warn:g}% abnormal stops",
                    f"NAD '{nid}' shows elevated '{top_cause}' disconnect rate ({top_count}/{len(stops)} stops = {top_pct:.1f}%).",
                    "Review supplicant timeout/link stability on access ports.",
                )

        coas = coa_by_nad.get(nid, [])
        timeouts_cnt = sum(1 for c in coas if c["status"] == "TIMEOUT")
        ack_rtts = [float(c["rtt_ms"]) for c in coas if c["status"] == "ACK"]
        nad_summaries.append(
            NadAcctSummary(
                nad_id=nid,
                expected_nas_ip=str(nad["expected_nas_ip"]),
                status=nad_worst.get(nid, "HEALTHY"),
                start_count=starts,
                interim_count=interims,
                stop_count=len(stops),
                coa_total=len(coas),
                coa_timeouts=timeouts_cnt,
                max_coa_rtt_ms=round(max(ack_rtts) if ack_rtts else 0.0, 2),
                nas_ip_mismatches=mismatch_counts.get(nid, 0),
                top_abnormal_cause=top_cause,
                abnormal_stop_pct=round(abnormal_pct, 1),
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

    return RadiusAcctReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        nads_evaluated=len(nad_summaries),
        accounting_records_evaluated=len(doc["accounting_records"]),
        coa_transactions_evaluated=len(doc["coa_transactions"]),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        nad_summaries=nad_summaries,
        findings=findings,
    )


def render_json(report: RadiusAcctReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: RadiusAcctReport) -> str:
    """Render Markdown RADIUS Accounting & CoA report."""
    lines = [
        f"# RADIUS Accounting & CoA Telemetry Audit (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **NADs:** {report.nads_evaluated} | **Accounting Records:** {report.accounting_records_evaluated} | **CoA Transactions:** {report.coa_transactions_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Per-NAD Summary",
        "",
        "| NAD | Expected NAS-IP | Status | Start/Int/Stop | CoA (Timeout / Max RTT) | NAS-IP Mismatches | Top Abnormal Cause | Abnormal Stop % |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for n in report.nad_summaries:
        lines.append(
            f"| `{n.nad_id}` | `{n.expected_nas_ip}` | `{n.status}` | {n.start_count}/{n.interim_count}/{n.stop_count} | "
            f"{n.coa_total} ({n.coa_timeouts} / {n.max_coa_rtt_ms:g}ms) | {n.nas_ip_mismatches} | `{n.top_abnormal_cause}` | {n.abnormal_stop_pct:g}% |"
        )
    if not report.findings:
        lines.extend(["", "All RADIUS Accounting and CoA telemetry checks passed cleanly."])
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


def render_cli(report: RadiusAcctReport) -> str:
    """Render concise CLI terminal output."""
    lines = [
        f"RADIUS Acct & CoA Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | NADs={report.nads_evaluated} Acct={report.accounting_records_evaluated} CoA={report.coa_transactions_evaluated}",
        "-" * 96,
    ]
    for n in report.nad_summaries:
        lines.append(
            f"  [{n.status:<8}] {n.nad_id:<18} nas={n.expected_nas_ip:<13} S/I/St={n.start_count}/{n.interim_count}/{n.stop_count} "
            f"coa_to={n.coa_timeouts}/{n.coa_total} max_rtt={n.max_coa_rtt_ms:g}ms mismatch={n.nas_ip_mismatches} abn={n.abnormal_stop_pct:g}%"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All RADIUS accounting and CoA telemetry checks passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Audit RADIUS Accounting Start/Interim/Stop logs, Terminate-Cause spikes, CoA gaps, and NAS-IP mismatches.")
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
    except RadiusAcctInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_radius_acct(doc)
    json_text = render_json(report)
    md_text = render_markdown(report)
    primary = json_text if args.format == "json" else (md_text if args.format == "md" else render_cli(report))

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(primary + "\n", encoding="utf-8")
        elif not (args.json_out or args.md_out) or args.format != "cli":
            print(primary)
        else:
            print(primary)

        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_text + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_text + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing report output: %s", exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
