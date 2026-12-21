#!/usr/bin/env python3
"""Offline EVPN MAC/IP Mobility & Duplication Analyzer.

Analyzes chronological EVPN Type-2 MAC/IP mobility events across VTEPs:
- Distinguishes NORMAL_VMOTION (clean VTEP move with incrementing sequence number & optional GARP)
- Detects STALE_REMOTE_CACHE (stale/lower/non-incremented sequence number from remote VTEP)
- Detects DUPLICATE_MAC_FREEZE (>= dup_move_threshold moves within dup_window_seconds)
- Detects STICKY_CONFLICT (static/sticky MAC claimed by a competing VTEP)
- Detects TIMESTAMP_ANOMALY (missing or out-of-order event timestamps without crashing)

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
HEX_12_RE = re.compile(r"^[0-9a-fA-F]{12}$")


def _normalize_mac(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid MAC address '{raw}' in {context}.")
    cleaned = re.sub(r"[:\-.]", "", raw.strip())
    if not HEX_12_RE.match(cleaned):
        raise ValueError(f"Invalid MAC address format '{raw}' in {context}.")
    lower = cleaned.lower()
    return ":".join(lower[i : i + 2] for i in range(0, 12, 2))


def _validate_ip(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid IP address '{raw}' in {context}.")
    try:
        return str(ipaddress.ip_address(raw.strip()))
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{raw}' in {context}: {exc}") from exc


def _validate_vni(raw: Any, context: str) -> int:
    if isinstance(raw, bool) or not isinstance(raw, int) or not (1 <= raw <= 16777215):
        raise ValueError(f"Invalid VNI '{raw}' in {context}; must be integer 1..16777215.")
    return raw


def _parse_timestamp(raw: Any, context: str) -> datetime | None:
    if raw is None or (isinstance(raw, str) and not raw.strip()):
        return None
    if not isinstance(raw, str):
        raise ValueError(f"Invalid timestamp '{raw}' in {context}; expected ISO-8601 string or null.")
    text = raw.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(text)
    except ValueError as exc:
        raise ValueError(f"Invalid ISO-8601 timestamp '{raw}' in {context}: {exc}") from exc
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def analyze_mac_mobility(data: dict[str, Any]) -> dict[str, Any]:
    """Analyze EVPN MAC/IP mobility events and classify anomalies."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    raw_events = data.get("events")
    if not isinstance(raw_events, list) or not raw_events:
        raise ValueError("'events' must be a non-empty JSON array.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"
    policy = data.get("policy", {})
    if policy is None:
        policy = {}
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object.")

    dup_move_threshold = policy.get("dup_move_threshold", 5)
    dup_window_seconds = policy.get("dup_window_seconds", 180)
    if isinstance(dup_move_threshold, bool) or not isinstance(dup_move_threshold, int) or dup_move_threshold < 2:
        raise ValueError("policy.dup_move_threshold must be an integer >= 2.")
    if isinstance(dup_window_seconds, bool) or not isinstance(dup_window_seconds, int) or dup_window_seconds <= 0:
        raise ValueError("policy.dup_window_seconds must be an integer > 0.")

    parsed_events: list[dict[str, Any]] = []
    for idx, entry in enumerate(raw_events):
        if not isinstance(entry, dict):
            raise ValueError(f"events[{idx}] must be a JSON object.")
        event_id = str(entry.get("event_id", f"evt-{idx + 1}")).strip() or f"evt-{idx + 1}"
        vni = _validate_vni(entry.get("vni"), f"events[{event_id}].vni")
        mac = _normalize_mac(entry.get("mac"), f"events[{event_id}].mac")
        ip_raw = entry.get("ip")
        ip_addr = _validate_ip(ip_raw, f"events[{event_id}].ip") if ip_raw is not None else None
        vtep = _validate_ip(entry.get("vtep"), f"events[{event_id}].vtep")

        seq = entry.get("seq")
        if isinstance(seq, bool) or not isinstance(seq, int) or seq < 0:
            raise ValueError(f"events[{event_id}].seq must be a non-negative integer.")

        sticky = entry.get("sticky", False)
        garp = entry.get("garp", False)
        if not isinstance(sticky, bool):
            raise ValueError(f"events[{event_id}].sticky must be a boolean.")
        if not isinstance(garp, bool):
            raise ValueError(f"events[{event_id}].garp must be a boolean.")

        ts = _parse_timestamp(entry.get("timestamp"), f"events[{event_id}].timestamp")
        parsed_events.append({
            "index": idx,
            "event_id": event_id,
            "vni": vni,
            "mac": mac,
            "ip": ip_addr,
            "vtep": vtep,
            "seq": seq,
            "sticky": sticky,
            "garp": garp,
            "timestamp": ts,
            "timestamp_raw": entry.get("timestamp"),
        })

    # Group events per (vni, mac)
    grouped: dict[tuple[int, str], list[dict[str, Any]]] = {}
    for ev in parsed_events:
        grouped.setdefault((ev["vni"], ev["mac"]), []).append(ev)

    findings: list[dict[str, Any]] = []
    event_results: list[dict[str, Any]] = []
    mac_summaries: list[dict[str, Any]] = []

    classification_counts = {
        "INITIAL_LEARN": 0,
        "NORMAL_VMOTION": 0,
        "REFRESH_SAME_VTEP": 0,
        "STALE_REMOTE_CACHE": 0,
        "DUPLICATE_MAC_FREEZE": 0,
        "STICKY_CONFLICT": 0,
    }
    timestamp_anomalies = 0

    for (vni, mac), ev_list in sorted(grouped.items()):
        # Pass 1: Detect missing or out-of-order timestamps in raw input stream
        last_input_ts: datetime | None = None
        for ev in ev_list:
            if ev["timestamp"] is None:
                timestamp_anomalies += 1
                findings.append({
                    "category": "TIMESTAMP_ANOMALY",
                    "severity": "WARN",
                    "vni": vni,
                    "mac": mac,
                    "event_id": ev["event_id"],
                    "detail": f"Event '{ev['event_id']}' for MAC {mac} (VNI {vni}) has a missing/null timestamp.",
                })
            else:
                if last_input_ts is not None and ev["timestamp"] < last_input_ts:
                    timestamp_anomalies += 1
                    findings.append({
                        "category": "TIMESTAMP_ANOMALY",
                        "severity": "WARN",
                        "vni": vni,
                        "mac": mac,
                        "event_id": ev["event_id"],
                        "detail": (
                            f"Event '{ev['event_id']}' timestamp ({ev['timestamp'].isoformat()}) arrived "
                            f"out of order (< {last_input_ts.isoformat()}) for MAC {mac} (VNI {vni})."
                        ),
                    })
                if last_input_ts is None or ev["timestamp"] > last_input_ts:
                    last_input_ts = ev["timestamp"]

        # Order valid-timestamp events chronologically; keep missing-timestamp events after/in stable order
        ordered = sorted(
            ev_list,
            key=lambda e: (0, e["timestamp"].timestamp(), e["index"]) if e["timestamp"] is not None else (1, 0.0, e["index"]),
        )

        current_vtep: str | None = None
        highest_seq = -1
        is_sticky = False
        frozen = False
        move_timestamps: list[datetime] = []
        vmotion_count = 0

        for ev in ordered:
            ts: datetime | None = ev["timestamp"]
            if current_vtep is None:
                classification = "INITIAL_LEARN"
                current_vtep = ev["vtep"]
                highest_seq = ev["seq"]
                is_sticky = ev["sticky"]
                detail = f"Initial EVPN MAC learn on VTEP {current_vtep} (seq={highest_seq}, sticky={is_sticky})."
            else:
                if (is_sticky or ev["sticky"]) and ev["vtep"] != current_vtep:
                    classification = "STICKY_CONFLICT"
                    detail = (
                        f"Sticky/static MAC {mac} anchored on VTEP {current_vtep} received conflicting "
                        f"advertisement from VTEP {ev['vtep']} (seq={ev['seq']})."
                    )
                    findings.append({
                        "category": "STICKY_CONFLICT",
                        "severity": "FAIL",
                        "vni": vni,
                        "mac": mac,
                        "event_id": ev["event_id"],
                        "detail": detail,
                    })
                elif ev["seq"] < highest_seq or (ev["vtep"] != current_vtep and ev["seq"] == highest_seq):
                    classification = "STALE_REMOTE_CACHE"
                    detail = (
                        f"Stale EVPN advertisement from VTEP {ev['vtep']} (seq={ev['seq']}) while active "
                        f"VTEP is {current_vtep} (highest_seq={highest_seq})."
                    )
                    findings.append({
                        "category": "STALE_REMOTE_CACHE",
                        "severity": "WARN",
                        "vni": vni,
                        "mac": mac,
                        "event_id": ev["event_id"],
                        "detail": detail,
                    })
                elif ev["vtep"] == current_vtep:
                    classification = "REFRESH_SAME_VTEP"
                    highest_seq = max(highest_seq, ev["seq"])
                    if ev["sticky"]:
                        is_sticky = True
                    detail = f"MAC refreshed on same VTEP {current_vtep} (seq={ev['seq']})."
                else:
                    # Clean VTEP change with ev["seq"] > highest_seq
                    if ts is not None:
                        move_timestamps = [
                            t for t in move_timestamps
                            if (ts - t).total_seconds() <= dup_window_seconds
                        ]
                        move_timestamps.append(ts)
                    moves_in_window = len(move_timestamps)

                    if frozen or moves_in_window >= dup_move_threshold:
                        frozen = True
                        classification = "DUPLICATE_MAC_FREEZE"
                        detail = (
                            f"MAC {mac} exceeded mobility threshold ({moves_in_window} moves in "
                            f"<= {dup_window_seconds}s window, threshold={dup_move_threshold}); "
                            "EVPN MAC frozen to stop L2 loop."
                        )
                        findings.append({
                            "category": "DUPLICATE_MAC_FREEZE",
                            "severity": "FAIL",
                            "vni": vni,
                            "mac": mac,
                            "event_id": ev["event_id"],
                            "detail": detail,
                        })
                    else:
                        classification = "NORMAL_VMOTION"
                        vmotion_count += 1
                        prev_vtep = current_vtep
                        current_vtep = ev["vtep"]
                        highest_seq = ev["seq"]
                        garp_note = " with GARP/RARP update" if ev["garp"] else ""
                        detail = (
                            f"Clean workload move from {prev_vtep} -> {current_vtep} "
                            f"(seq={highest_seq}{garp_note}; {moves_in_window}/{dup_move_threshold} in window)."
                        )

            classification_counts[classification] += 1
            event_results.append({
                "event_id": ev["event_id"],
                "vni": vni,
                "mac": mac,
                "ip": ev["ip"],
                "vtep": ev["vtep"],
                "seq": ev["seq"],
                "timestamp": ts.isoformat() if ts is not None else None,
                "sticky": ev["sticky"],
                "garp": ev["garp"],
                "classification": classification,
                "detail": detail,
            })

        mac_summaries.append({
            "vni": vni,
            "mac": mac,
            "active_vtep": current_vtep,
            "highest_seq": highest_seq,
            "sticky": is_sticky,
            "frozen": frozen,
            "normal_vmotions": vmotion_count,
        })

    fail_count = sum(1 for f in findings if f["severity"] == "FAIL")
    warn_count = sum(1 for f in findings if f["severity"] == "WARN")
    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "evpn-mac-mobility",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "policy": {
            "dup_move_threshold": dup_move_threshold,
            "dup_window_seconds": dup_window_seconds,
        },
        "status": status,
        "summary": {
            "events_evaluated": len(parsed_events),
            "macs_tracked": len(mac_summaries),
            "timestamp_anomalies": timestamp_anomalies,
            "classification_counts": classification_counts,
            "fail_findings": fail_count,
            "warn_findings": warn_count,
        },
        "mac_summaries": mac_summaries,
        "findings": findings,
        "events": event_results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN MAC/IP Mobility & Duplication Analyzer (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON EVPN MAC mobility event log")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_mac_mobility(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
