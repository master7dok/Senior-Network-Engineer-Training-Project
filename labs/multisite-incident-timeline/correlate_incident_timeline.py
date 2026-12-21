#!/usr/bin/env python3
"""Offline Multi-Site NTP-Skewed Incident Timeline Correlator.

Aligns NTP-skewed controller, syslog, telemetry, and BGP events onto a single
chronological UTC timeline, detects raw-vs-normalized ordering inversions,
identifies the earliest root-cause transition, and distinguishes false-green
alerts from true root-cause and recovery transitions.

Clock offset convention:
  offset_ms = local_device_clock - true_utc
  normalized_utc = raw_timestamp - timedelta(milliseconds=offset_ms)

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

VALID_SOURCES = {"controller", "syslog", "telemetry", "bgp"}
VALID_SEVERITIES = {"CRITICAL", "ERROR", "WARNING", "INFO"}
FAULT_TRANSITIONS = {"UP->DOWN", "DEGRADED", "FAULT", "FLAP"}
RECOVERY_TRANSITIONS = {"DOWN->UP", "RECOVERED"}
GREEN_TRANSITIONS = {"OK", "HEALTHY"}
PLANE_PRIORITY = {
    "physical": 1,
    "underlay-dci": 2,
    "data-plane": 3,
    "overlay-evpn": 4,
    "control-plane": 5,
    "mgmt-plane": 6,
}


def _is_number(val: Any) -> bool:
    return isinstance(val, (int, float)) and not isinstance(val, bool)


def _parse_iso_utc(raw_ts: Any, ctx: str) -> datetime:
    if not isinstance(raw_ts, str) or not raw_ts.strip():
        raise ValueError(f"{ctx}.timestamp must be a non-empty ISO-8601 string.")
    dt = datetime.fromisoformat(raw_ts.strip())
    if dt.tzinfo is None:
        raise ValueError(f"{ctx}.timestamp '{raw_ts}' must include timezone offset or 'Z'.")
    return dt.astimezone(timezone.utc)


def _format_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def _classify_signal_kind(event: dict[str, Any]) -> str:
    trans = str(event.get("state_transition", "")).strip().upper()
    sev = str(event.get("severity", "")).strip().upper()
    cat = str(event.get("category", "")).strip().upper()

    if trans in FAULT_TRANSITIONS or sev in {"CRITICAL", "ERROR"}:
        return "FAULT"
    if trans in RECOVERY_TRANSITIONS:
        return "RECOVERY"
    if trans in GREEN_TRANSITIONS or cat.endswith("_OK") or cat.endswith("_UP"):
        return "GREEN"
    if sev == "WARNING":
        return "FAULT"
    return "INFO"


def correlate_incident_timeline(data: dict[str, Any]) -> dict[str, Any]:
    """Normalize NTP-skewed multi-source events and identify root-cause vs false-green alerts."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    incident_id = str(data.get("incident_id", "INC-MULTISITE-001")).strip() or "INC-MULTISITE-001"
    fabric_name = str(data.get("fabric_name", "MULTISITE-FABRIC")).strip() or "MULTISITE-FABRIC"

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object if provided.")

    skew_warn_ms = policy.get("max_ntp_skew_warning_ms", 500)
    corr_window_s = policy.get("correlation_window_seconds", 60)
    require_clocks = policy.get("require_complete_clock_offsets", True)
    if not _is_number(skew_warn_ms) or skew_warn_ms < 0:
        raise ValueError("policy.max_ntp_skew_warning_ms must be >= 0.")
    if not _is_number(corr_window_s) or corr_window_s <= 0:
        raise ValueError("policy.correlation_window_seconds must be > 0.")
    if not isinstance(require_clocks, bool):
        raise ValueError("policy.require_complete_clock_offsets must be boolean.")

    clock_offsets = data.get("clock_offsets")
    if not isinstance(clock_offsets, dict):
        raise ValueError("'clock_offsets' must be a JSON object keyed by device name.")

    raw_events = data.get("events")
    if not isinstance(raw_events, list) or not raw_events:
        raise ValueError("'events' must be a non-empty JSON list.")

    parsed_offsets: dict[str, dict[str, Any]] = {}
    skewed_devices: list[dict[str, Any]] = []
    for dev, meta in clock_offsets.items():
        if not isinstance(meta, dict):
            raise ValueError(f"clock_offsets['{dev}'] must be an object.")
        offset_ms = meta.get("offset_ms")
        ntp_synced = meta.get("ntp_synced")
        if not _is_number(offset_ms):
            raise ValueError(f"clock_offsets['{dev}'].offset_ms must be numeric.")
        if not isinstance(ntp_synced, bool):
            raise ValueError(f"clock_offsets['{dev}'].ntp_synced must be boolean.")
        parsed_offsets[dev] = {"offset_ms": float(offset_ms), "ntp_synced": ntp_synced}
        if abs(float(offset_ms)) > float(skew_warn_ms) or not ntp_synced:
            skewed_devices.append(
                {"device": dev, "offset_ms": float(offset_ms), "ntp_synced": ntp_synced}
            )

    normalized_events: list[dict[str, Any]] = []
    missing_clock_devices: set[str] = set()
    seen_ids: set[str] = set()

    for idx, ev in enumerate(raw_events):
        if not isinstance(ev, dict):
            raise ValueError(f"events[{idx}] must be an object.")
        eid = str(ev.get("event_id", "")).strip()
        if not eid:
            raise ValueError(f"events[{idx}].event_id is required.")
        if eid in seen_ids:
            raise ValueError(f"Duplicate event_id '{eid}'.")
        seen_ids.add(eid)

        src = str(ev.get("source_type", "")).strip().lower()
        if src not in VALID_SOURCES:
            raise ValueError(f"events[{idx}].source_type '{src}' invalid (expected {sorted(VALID_SOURCES)}).")

        dev = str(ev.get("device", "")).strip()
        if not dev:
            raise ValueError(f"events[{idx}].device is required.")

        sev = str(ev.get("severity", "")).strip().upper()
        if sev not in VALID_SEVERITIES:
            raise ValueError(f"events[{idx}].severity '{sev}' invalid.")

        cat = str(ev.get("category", "")).strip()
        if not cat:
            raise ValueError(f"events[{idx}].category is required.")

        plane = str(ev.get("plane", "control-plane")).strip().lower()
        raw_dt = _parse_iso_utc(ev.get("timestamp"), f"events[{idx}]")

        clock_info = parsed_offsets.get(dev)
        if clock_info is None:
            missing_clock_devices.add(dev)
            offset_ms = 0.0
            clock_verified = False
        else:
            offset_ms = clock_info["offset_ms"]
            clock_verified = True

        norm_dt = raw_dt - timedelta(milliseconds=offset_ms)
        sig_kind = _classify_signal_kind(ev)

        normalized_events.append(
            {
                "event_id": eid,
                "source_type": src,
                "device": dev,
                "severity": sev,
                "category": cat,
                "plane": plane,
                "state_transition": str(ev.get("state_transition", "")).strip().upper() or None,
                "signal_kind": sig_kind,
                "message": str(ev.get("message", "")).strip(),
                "raw_timestamp": _format_utc(raw_dt),
                "normalized_utc": _format_utc(norm_dt),
                "ntp_offset_ms": offset_ms,
                "clock_verified": clock_verified,
                "_raw_dt": raw_dt,
                "_norm_dt": norm_dt,
            }
        )

    raw_sorted = sorted(normalized_events, key=lambda e: (e["_raw_dt"], e["event_id"]))
    norm_sorted = sorted(
        normalized_events,
        key=lambda e: (e["_norm_dt"], PLANE_PRIORITY.get(e["plane"], 99), e["event_id"]),
    )

    raw_pos = {e["event_id"]: i + 1 for i, e in enumerate(raw_sorted)}
    inversions: list[dict[str, Any]] = []
    for norm_idx, ev in enumerate(norm_sorted, start=1):
        ev["raw_order"] = raw_pos[ev["event_id"]]
        ev["normalized_order"] = norm_idx
        if ev["raw_order"] != norm_idx:
            inversions.append(
                {
                    "event_id": ev["event_id"],
                    "device": ev["device"],
                    "raw_order": ev["raw_order"],
                    "normalized_order": norm_idx,
                    "ntp_offset_ms": ev["ntp_offset_ms"],
                }
            )

    fault_events = [e for e in norm_sorted if e["signal_kind"] == "FAULT"]
    root_cause_ev = fault_events[0] if fault_events else None

    # Track active fault window from earliest fault until verified recovery on the faulted plane
    active_fault_planes: set[str] = set()
    root_dt = root_cause_ev["_norm_dt"] if root_cause_ev else None

    false_green_alerts: list[dict[str, Any]] = []
    correlated_symptoms: list[dict[str, Any]] = []
    recoveries: list[dict[str, Any]] = []

    for ev in norm_sorted:
        delta_s = round((ev["_norm_dt"] - root_dt).total_seconds(), 3) if root_dt else None
        ev["delta_from_root_cause_seconds"] = delta_s

        if root_cause_ev and ev["event_id"] == root_cause_ev["event_id"]:
            ev["role"] = "ROOT_CAUSE_TRANSITION"
            active_fault_planes.add(ev["plane"])
            continue

        if ev["signal_kind"] == "FAULT":
            active_fault_planes.add(ev["plane"])
            if delta_s is not None and 0.0 <= delta_s <= float(corr_window_s):
                ev["role"] = "CORRELATED_SYMPTOM"
                correlated_symptoms.append(
                    {
                        "event_id": ev["event_id"],
                        "source_type": ev["source_type"],
                        "device": ev["device"],
                        "category": ev["category"],
                        "plane": ev["plane"],
                        "delta_seconds": delta_s,
                    }
                )
            else:
                ev["role"] = "SUBSEQUENT_FAULT"
        elif ev["signal_kind"] == "RECOVERY":
            active_fault_planes.discard(ev["plane"])
            ev["role"] = "RECOVERY_TRANSITION"
            recoveries.append(
                {
                    "event_id": ev["event_id"],
                    "device": ev["device"],
                    "plane": ev["plane"],
                    "normalized_utc": ev["normalized_utc"],
                }
            )
        elif ev["signal_kind"] == "GREEN":
            if active_fault_planes:
                ev["role"] = "FALSE_GREEN"
                reason = (
                    f"Green alert '{ev['category']}' on {ev['device']} ({ev['source_type']}, plane={ev['plane']}) "
                    f"fired +{delta_s}s after root cause while faulted plane(s) {sorted(active_fault_planes)} remained down."
                )
                ev["false_green_reason"] = reason
                false_green_alerts.append(
                    {
                        "event_id": ev["event_id"],
                        "source_type": ev["source_type"],
                        "device": ev["device"],
                        "category": ev["category"],
                        "plane": ev["plane"],
                        "normalized_utc": ev["normalized_utc"],
                        "reason": reason,
                    }
                )
            else:
                ev["role"] = "HEALTHY_BASELINE"
        else:
            ev["role"] = "CONTEXTUAL_INFO"

    # Strip internal datetime objects before serializing
    timeline_out = []
    for ev in norm_sorted:
        clean = {k: v for k, v in ev.items() if not k.startswith("_")}
        timeline_out.append(clean)

    incomplete_clocks = bool(missing_clock_devices)
    if incomplete_clocks and require_clocks:
        status = "INCOMPLETE_CLOCK_EVIDENCE"
    elif root_cause_ev is None:
        status = "NO_FAULT_DETECTED"
    else:
        status = "CORRELATED"

    return {
        "tool": "multisite-incident-timeline",
        "simulated_evidence": True,
        "device_tested": 0,
        "incident_id": incident_id,
        "fabric_name": fabric_name,
        "status": status,
        "clock_skew_audit": {
            "skewed_devices": sorted(skewed_devices, key=lambda d: d["device"]),
            "missing_clock_devices": sorted(missing_clock_devices),
            "chronological_inversions_count": len(inversions),
            "chronological_inversions": inversions,
            "correlation_confidence": "LOW" if incomplete_clocks else "HIGH",
        },
        "root_cause_transition": (
            {
                "event_id": root_cause_ev["event_id"],
                "source_type": root_cause_ev["source_type"],
                "device": root_cause_ev["device"],
                "category": root_cause_ev["category"],
                "plane": root_cause_ev["plane"],
                "raw_timestamp": root_cause_ev["raw_timestamp"],
                "normalized_utc": root_cause_ev["normalized_utc"],
                "raw_order": root_cause_ev["raw_order"],
                "normalized_order": root_cause_ev["normalized_order"],
            }
            if root_cause_ev
            else None
        ),
        "summary": {
            "total_events": len(timeline_out),
            "fault_events": len(fault_events),
            "correlated_symptoms_count": len(correlated_symptoms),
            "false_green_alerts_count": len(false_green_alerts),
            "recovery_transitions_count": len(recoveries),
        },
        "false_green_alerts": false_green_alerts,
        "correlated_symptoms": correlated_symptoms,
        "recoveries": recoveries,
        "timeline": timeline_out,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site NTP-Skewed Incident Timeline Correlator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON multi-source incident log")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = correlate_incident_timeline(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] in {"CORRELATED", "NO_FAULT_DETECTED"} else 2


if __name__ == "__main__":
    raise SystemExit(main())
