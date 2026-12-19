#!/usr/bin/env python3
"""Offline 802.1X / RADIUS / 4-Way Handshake / DHCP / CoA session correlator.

Correlates synthetic wireless onboarding event timelines per client session to
distinguish EAP/RADIUS rejection, RADIUS server timeout, 4-way handshake failure,
DHCP failure/exhaustion, CoA disruption, and healthy onboarding. Pure Python
stdlib only; zero network calls.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")

ALLOWED_EVENT_TYPES = frozenset(
    {
        "DOT1X_START",
        "EAP_IDENTITY",
        "RADIUS_ACCESS_REQUEST",
        "RADIUS_ACCESS_CHALLENGE",
        "RADIUS_ACCESS_ACCEPT",
        "RADIUS_ACCESS_REJECT",
        "RADIUS_TIMEOUT",
        "EAP_SUCCESS",
        "EAP_FAILURE",
        "FOUR_WAY_HANDSHAKE_OK",
        "FOUR_WAY_HANDSHAKE_FAIL",
        "DHCP_DISCOVER",
        "DHCP_OFFER",
        "DHCP_REQUEST",
        "DHCP_ACK",
        "DHCP_NAK",
        "COA_DISCONNECT_REQ",
        "COA_DISCONNECT_ACK",
        "COA_CHANGE_AUTH_REQ",
        "COA_CHANGE_AUTH_ACK",
        "COA_NAK",
        "SESSION_DEAUTH",
    }
)

MAC_RE = re.compile(r"^[0-9a-fA-F]{2}([:\-]?[0-9a-fA-F]{2}){5}$")
DEFAULT_TIMEOUT_MS = 5000


@dataclass(frozen=True)
class SessionEvent:
    timestamp: datetime
    raw_timestamp: str
    seq: int
    session_id: str
    client_mac: str
    ap_name: str
    ssid: str
    event_type: str
    radius_server: str | None
    nas_ip: str | None
    vlan: int | None
    assigned_ip: str | None
    reason: str | None


@dataclass(frozen=True)
class SessionVerdict:
    session_id: str
    client_mac: str
    ap_name: str
    ssid: str
    verdict: str
    severity: str
    stage_reached: str
    event_count: int
    auth_duration_ms: float | None
    radius_latency_ms: float | None
    dhcp_duration_ms: float | None
    total_duration_ms: float | None
    clock_skew_detected: bool
    vlan: int | None
    assigned_ip: str | None
    radius_server: str | None
    reason: str
    recommended_action: str


def _parse_iso_timestamp(value: Any, field: str) -> datetime:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{field} must be a non-empty ISO-8601 string")
    text = value.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(text)
    except ValueError as exc:
        raise ValueError(f"{field} is not a valid ISO-8601 timestamp: {value!r}") from exc
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _normalize_mac(value: Any, index: int) -> str:
    if not isinstance(value, str) or not MAC_RE.match(value.strip()):
        raise ValueError(f"events[{index}].client_mac is invalid: {value!r}")
    hex_only = re.sub(r"[^0-9a-fA-F]", "", value).lower()
    return ":".join(hex_only[i : i + 2] for i in range(0, 12, 2))


def parse_events(payload: Any) -> list[SessionEvent]:
    """Validate and parse raw JSON payload into SessionEvent records."""
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")
    raw_events = payload.get("events")
    if not isinstance(raw_events, list) or not raw_events:
        raise ValueError("'events' must be a non-empty list")

    parsed: list[SessionEvent] = []
    for idx, item in enumerate(raw_events):
        if not isinstance(item, dict):
            raise ValueError(f"events[{idx}] must be an object")
        event_type = item.get("event_type")
        if not isinstance(event_type, str) or event_type.upper() not in ALLOWED_EVENT_TYPES:
            raise ValueError(
                f"events[{idx}].event_type {event_type!r} is unsupported"
            )
        event_type = event_type.upper()
        ts = _parse_iso_timestamp(item.get("timestamp"), f"events[{idx}].timestamp")
        mac = _normalize_mac(item.get("client_mac"), idx)
        ap_name = str(item.get("ap_name") or "UNKNOWN-AP").strip() or "UNKNOWN-AP"
        ssid = str(item.get("ssid") or "UNKNOWN-SSID").strip() or "UNKNOWN-SSID"
        session_id = item.get("session_id")
        if session_id is None or not str(session_id).strip():
            session_id = f"auto-{mac}-{ap_name}"
        else:
            session_id = str(session_id).strip()

        vlan_raw = item.get("vlan")
        vlan: int | None = None
        if vlan_raw is not None:
            if isinstance(vlan_raw, bool) or not isinstance(vlan_raw, int) or not (1 <= vlan_raw <= 4094):
                raise ValueError(f"events[{idx}].vlan must be an integer 1..4094")
            vlan = vlan_raw

        parsed.append(
            SessionEvent(
                timestamp=ts,
                raw_timestamp=str(item["timestamp"]),
                seq=idx,
                session_id=session_id,
                client_mac=mac,
                ap_name=ap_name,
                ssid=ssid,
                event_type=event_type,
                radius_server=str(item["radius_server"]).strip() if item.get("radius_server") else None,
                nas_ip=str(item["nas_ip"]).strip() if item.get("nas_ip") else None,
                vlan=vlan,
                assigned_ip=str(item["assigned_ip"]).strip() if item.get("assigned_ip") else None,
                reason=str(item["reason"]).strip() if item.get("reason") else None,
            )
        )
    return parsed


def _ms_between(start: datetime | None, end: datetime | None) -> float | None:
    if start is None or end is None:
        return None
    delta_ms = (end - start).total_seconds() * 1000.0
    if delta_ms < 0:
        return None
    return round(delta_ms, 2)


def _classify_session(events: list[SessionEvent], timeout_ms: int) -> SessionVerdict:
    # Detect whether input arrival order disagrees with event timestamps
    clock_skew = any(
        events[i].timestamp < events[i - 1].timestamp for i in range(1, len(events))
    )
    ordered = sorted(events, key=lambda e: (e.timestamp, e.seq))
    types = [e.event_type for e in ordered]
    type_set = set(types)

    def first_ts(*names: str) -> datetime | None:
        for ev in ordered:
            if ev.event_type in names:
                return ev.timestamp
        return None

    def last_event(*names: str) -> SessionEvent | None:
        for ev in reversed(ordered):
            if ev.event_type in names:
                return ev
        return None

    start_ts = ordered[0].timestamp
    end_ts = ordered[-1].timestamp
    auth_start = first_ts("DOT1X_START", "EAP_IDENTITY", "RADIUS_ACCESS_REQUEST")
    auth_end = first_ts("EAP_SUCCESS", "RADIUS_ACCESS_ACCEPT", "RADIUS_ACCESS_REJECT", "EAP_FAILURE")
    rad_req = first_ts("RADIUS_ACCESS_REQUEST")
    rad_resp = first_ts("RADIUS_ACCESS_ACCEPT", "RADIUS_ACCESS_REJECT")
    dhcp_start = first_ts("DHCP_DISCOVER", "DHCP_REQUEST")
    dhcp_end = first_ts("DHCP_ACK", "DHCP_NAK")

    radius_latency_ms = _ms_between(rad_req, rad_resp)
    auth_duration_ms = _ms_between(auth_start, auth_end)
    dhcp_duration_ms = _ms_between(dhcp_start, dhcp_end)
    total_duration_ms = _ms_between(start_ts, end_ts)

    vlan = next((e.vlan for e in reversed(ordered) if e.vlan is not None), None)
    assigned_ip = next((e.assigned_ip for e in reversed(ordered) if e.assigned_ip), None)
    radius_server = next((e.radius_server for e in reversed(ordered) if e.radius_server), None)

    has_accept = "RADIUS_ACCESS_ACCEPT" in type_set or "EAP_SUCCESS" in type_set
    has_reject = "RADIUS_ACCESS_REJECT" in type_set or "EAP_FAILURE" in type_set
    has_timeout = "RADIUS_TIMEOUT" in type_set
    has_4way_ok = "FOUR_WAY_HANDSHAKE_OK" in type_set
    has_4way_fail = "FOUR_WAY_HANDSHAKE_FAIL" in type_set
    has_dhcp_ack = "DHCP_ACK" in type_set
    has_dhcp_nak = "DHCP_NAK" in type_set
    has_dhcp_activity = bool(type_set & {"DHCP_DISCOVER", "DHCP_OFFER", "DHCP_REQUEST"})
    has_coa_disconnect = "COA_DISCONNECT_REQ" in type_set
    has_coa_nak = "COA_NAK" in type_set

    if has_reject and not has_accept:
        rej_ev = last_event("RADIUS_ACCESS_REJECT", "EAP_FAILURE")
        verdict = "EAP_AUTH_FAILURE"
        severity = "CRITICAL"
        stage = "802.1X_AUTH"
        reason = rej_ev.reason if rej_ev and rej_ev.reason else "RADIUS Access-Reject or EAP-Failure received"
        action = "Check ISE/RADIUS Live Logs for failure reason (cert EKU, expired CA, AD group, or wrong credentials)."
    elif has_timeout or (rad_req is not None and rad_resp is None and not has_accept and not has_reject):
        to_ev = last_event("RADIUS_TIMEOUT")
        elapsed = _ms_between(rad_req, end_ts)
        if has_timeout or (elapsed is not None and elapsed >= timeout_ms) or "SESSION_DEAUTH" in type_set:
            verdict = "RADIUS_TIMEOUT"
            severity = "CRITICAL"
            stage = "RADIUS_TRANSPORT"
            reason = (
                to_ev.reason
                if to_ev and to_ev.reason
                else f"No RADIUS Accept/Reject received after Access-Request (timeout threshold {timeout_ms} ms)"
            )
            action = "Verify UDP 1812 reachability, shared secret match, WLC source interface/NAS-IP, and PSN CPU/latency."
        else:
            verdict = "INCOMPLETE_STALL"
            severity = "WARN"
            stage = "RADIUS_TRANSPORT"
            reason = "RADIUS Access-Request observed without terminal response inside trace window"
            action = "Extend capture window or correlate AP/WLC client debugs with PSN logs."
    elif has_accept and has_4way_fail:
        f4_ev = last_event("FOUR_WAY_HANDSHAKE_FAIL")
        verdict = "HANDSHAKE_FAILURE"
        severity = "CRITICAL"
        stage = "4WAY_HANDSHAKE"
        reason = f4_ev.reason if f4_ev and f4_ev.reason else "4-way handshake failed after EAP success"
        action = "Inspect PMF/RSN capability mismatch, client driver defects, airtime retries, or key-timeout timers."
    elif (has_accept or has_4way_ok) and has_dhcp_nak:
        nak_ev = last_event("DHCP_NAK")
        verdict = "DHCP_FAILURE"
        severity = "CRITICAL"
        stage = "DHCP_L3"
        reason = nak_ev.reason if nak_ev and nak_ev.reason else "DHCP NAK received after wireless authentication"
        action = "Check VLAN assignment, SVI ip helper-address, and DHCP scope exhaustion/conflict."
    elif (has_accept or has_4way_ok) and has_dhcp_activity and not has_dhcp_ack:
        verdict = "DHCP_FAILURE"
        severity = "CRITICAL"
        stage = "DHCP_L3"
        reason = "DHCP Discover/Request observed without DHCP ACK"
        action = "Verify AP/WLC VLAN tagging, switch trunk allow-list, DHCP relay reachability, and pool utilization."
    elif has_accept and has_dhcp_ack and (has_coa_disconnect or has_coa_nak):
        coa_ev = last_event("COA_DISCONNECT_REQ", "COA_NAK")
        verdict = "COA_DISRUPTED"
        severity = "WARN"
        stage = "COA_POSTURE"
        reason = (
            coa_ev.reason
            if coa_ev and coa_ev.reason
            else ("CoA Disconnect triggered" if has_coa_disconnect else "CoA NAK returned by WLC/NAS")
        )
        action = "Verify RFC 5176 UDP 1700/3799 CoA reachability, posture compliance result, and dACL/VLAN policy."
    elif has_accept and has_dhcp_ack:
        if radius_latency_ms is not None and radius_latency_ms >= timeout_ms:
            verdict = "HEALTHY_SLOW_AUTH"
            severity = "WARN"
            stage = "COMPLETE"
            reason = f"Session connected but RADIUS RTT ({radius_latency_ms} ms) reached threshold ({timeout_ms} ms)"
            action = "Investigate PSN latency, WAN RTT, or AD/LDAP backend response times."
        else:
            verdict = "HEALTHY_CONNECTED"
            severity = "OK"
            stage = "COMPLETE"
            reason = "802.1X authentication and DHCP lease completed cleanly"
            action = "No remediation required."
    else:
        verdict = "INCOMPLETE_STALL"
        severity = "WARN"
        stage = "UNKNOWN"
        reason = f"Incomplete event sequence ({len(ordered)} event(s)); missing auth or DHCP terminal state"
        action = "Confirm trace covers full onboarding lifecycle (start -> auth -> 4-way -> DHCP)."

    first = ordered[0]
    return SessionVerdict(
        session_id=first.session_id,
        client_mac=first.client_mac,
        ap_name=first.ap_name,
        ssid=first.ssid,
        verdict=verdict,
        severity=severity,
        stage_reached=stage,
        event_count=len(ordered),
        auth_duration_ms=auth_duration_ms,
        radius_latency_ms=radius_latency_ms,
        dhcp_duration_ms=dhcp_duration_ms,
        total_duration_ms=total_duration_ms,
        clock_skew_detected=clock_skew,
        vlan=vlan,
        assigned_ip=assigned_ip,
        radius_server=radius_server,
        reason=reason,
        recommended_action=action,
    )


def correlate_sessions(payload: dict[str, Any], timeout_ms: int = DEFAULT_TIMEOUT_MS) -> dict[str, Any]:
    """Correlate all sessions in payload and return structured report."""
    if isinstance(timeout_ms, bool) or not isinstance(timeout_ms, int) or timeout_ms <= 0:
        raise ValueError("timeout_ms must be a positive integer")
    events = parse_events(payload)
    grouped: dict[str, list[SessionEvent]] = defaultdict(list)
    for ev in events:
        grouped[ev.session_id].append(ev)

    sessions = [_classify_session(ev_list, timeout_ms) for _, ev_list in sorted(grouped.items())]
    verdict_counts = Counter(s.verdict for s in sessions)
    severity_counts = Counter(s.severity for s in sessions)
    clock_skew_count = sum(1 for s in sessions if s.clock_skew_detected)

    return {
        "evidence_label": "Simulated evidence (offline synthetic trace; Device tested: 0)",
        "site": str(payload.get("site") or "UNSPECIFIED"),
        "timeout_ms": timeout_ms,
        "summary": {
            "total_events": len(events),
            "total_sessions": len(sessions),
            "verdict_counts": dict(sorted(verdict_counts.items())),
            "severity_counts": dict(sorted(severity_counts.items())),
            "clock_skew_sessions": clock_skew_count,
        },
        "sessions": [asdict(s) for s in sessions],
    }


def render_markdown(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        "# Wireless 802.1X / RADIUS / DHCP / CoA Session Correlation Report",
        "",
        f"> **{report['evidence_label']}** | Site: `{report['site']}` | Timeout threshold: `{report['timeout_ms']} ms`",
        "",
        "## Summary",
        "",
        f"- Total events: **{s['total_events']}**",
        f"- Total sessions: **{s['total_sessions']}**",
        f"- Severity counts: `{json.dumps(s['severity_counts'])}`",
        f"- Verdict counts: `{json.dumps(s['verdict_counts'])}`",
        f"- Out-of-order / clock-skew sessions: **{s['clock_skew_sessions']}**",
        "",
        "## Session Verdicts",
        "",
        "| Session ID | Client MAC | AP | SSID | Verdict | Severity | Auth ms | DHCP ms | Skew | Reason |",
        "| --- | --- | --- | --- | --- | --- | ---: | ---: | --- | --- |",
    ]
    for sess in report["sessions"]:
        auth_ms = "-" if sess["auth_duration_ms"] is None else f"{sess['auth_duration_ms']:.1f}"
        dhcp_ms = "-" if sess["dhcp_duration_ms"] is None else f"{sess['dhcp_duration_ms']:.1f}"
        skew = "YES" if sess["clock_skew_detected"] else "no"
        lines.append(
            f"| `{sess['session_id']}` | `{sess['client_mac']}` | `{sess['ap_name']}` | `{sess['ssid']}` "
            f"| `{sess['verdict']}` | **{sess['severity']}** | {auth_ms} | {dhcp_ms} | {skew} | {sess['reason']} |"
        )
    return "\n".join(lines) + "\n"


def _exit_code(report: dict[str, Any], fail_on: str) -> int:
    sev = report["summary"]["severity_counts"]
    if fail_on == "none":
        return 0
    if fail_on == "warn" and (sev.get("WARN", 0) > 0 or sev.get("CRITICAL", 0) > 0):
        return 2
    if fail_on == "critical" and sev.get("CRITICAL", 0) > 0:
        return 2
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Correlate synthetic wireless 802.1X/RADIUS/DHCP/CoA traces.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE, help="Input JSON path.")
    parser.add_argument("--format", choices=("json", "md"), default="md", help="Output format.")
    parser.add_argument("--timeout-ms", type=int, default=DEFAULT_TIMEOUT_MS, help="RADIUS timeout threshold in ms.")
    parser.add_argument("--fail-on", choices=("none", "critical", "warn"), default="critical", help="Exit 2 threshold.")
    parser.add_argument("--out", type=Path, default=None, help="Optional output file path.")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = correlate_sessions(payload, timeout_ms=args.timeout_ms)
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
