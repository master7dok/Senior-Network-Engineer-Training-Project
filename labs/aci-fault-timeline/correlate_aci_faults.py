#!/usr/bin/env python3
"""Offline Cisco ACI NTP-Skewed Fault, Audit & EPM Timeline Correlator.

Normalizes clock-skewed telemetry across four ACI log planes:
- faultInst (APIC/leaf fault lifecycle: raised, soaking, cleared)
- aaaModLR (APIC user/API configuration audit trail)
- eventRecord (physical link, LACP, BFD, VMM, or policy events)
- epmCounter (leaf hardware EPM move/sec & MAC drop spikes)

Capabilities:
1. NTP Clock-Skew Normalization (normalized_utc = raw_timestamp - offset_ms)
2. Chronological Inversion Detection (raw log order vs true UTC causality)
3. Root-Cause Triage Reconstruction (distinguishing trigger aaaModLR / physical event
   from cascading faultInst alarms and EPM dataplane symptoms)
4. False-Green Signal Detection (e.g., APIC cluster health OK / cleared transient fault
   while leaf EPM drops or critical faultInsts remain active)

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

VALID_SOURCE_TYPES = {"faultInst", "aaaModLR", "eventRecord", "epmCounter"}
FAULT_SEVERITIES_ACTIVE = {"critical", "major", "minor", "warning"}


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


def _is_number(val: Any) -> bool:
    return isinstance(val, (int, float)) and not isinstance(val, bool)


def parse_timestamp(raw_ts: Any, label: str) -> datetime:
    if not isinstance(raw_ts, str) or not raw_ts.strip():
        raise ValueError(f"{label}: timestamp must be a non-empty ISO-8601 string.")
    text = raw_ts.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    dt = datetime.fromisoformat(text)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _fmt_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).isoformat(timespec="milliseconds").replace("+00:00", "Z")


def _parse_policy(policy_raw: Any) -> dict[str, Any]:
    if policy_raw is None:
        policy_raw = {}
    if not isinstance(policy_raw, dict):
        raise ValueError("'policy' must be a JSON object.")

    max_skew = policy_raw.get("max_ntp_skew_warning_ms", 500)
    corr_win = policy_raw.get("correlation_window_seconds", 90)
    req_clocks = policy_raw.get("require_complete_clock_offsets", True)
    epm_spike = policy_raw.get("epm_move_spike_threshold", 50)

    if not _is_number(max_skew) or max_skew < 0:
        raise ValueError("policy.max_ntp_skew_warning_ms must be >= 0.")
    if not _is_number(corr_win) or corr_win <= 0:
        raise ValueError("policy.correlation_window_seconds must be > 0.")
    if not _is_bool(req_clocks):
        raise ValueError("policy.require_complete_clock_offsets must be boolean.")
    if not _is_int(epm_spike) or epm_spike < 1:
        raise ValueError("policy.epm_move_spike_threshold must be integer >= 1.")

    return {
        "max_ntp_skew_warning_ms": float(max_skew),
        "correlation_window_seconds": float(corr_win),
        "require_complete_clock_offsets": req_clocks,
        "epm_move_spike_threshold": epm_spike,
    }


def correlate_aci_faults(data: dict[str, Any]) -> dict[str, Any]:
    """Normalize NTP skew and reconstruct root-cause triage timeline across ACI telemetry."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    incident_id = str(data.get("incident_id", "INC-ACI-001")).strip() or "INC-ACI-001"
    fabric_name = str(data.get("fabric_name", "DC-ALPHA-ACI")).strip() or "DC-ALPHA-ACI"
    policy = _parse_policy(data.get("policy"))

    clock_offsets_raw = data.get("clock_offsets")
    records_raw = data.get("records")
    if not isinstance(clock_offsets_raw, dict):
        raise ValueError("'clock_offsets' must be a JSON object.")
    if not isinstance(records_raw, list) or not records_raw:
        raise ValueError("'records' must be a non-empty array.")

    clock_offsets: dict[str, dict[str, Any]] = {}
    skewed_nodes: list[dict[str, Any]] = []
    for node, meta in clock_offsets_raw.items():
        if not isinstance(meta, dict):
            raise ValueError(f"clock_offsets['{node}'] must be an object.")
        offset_ms = meta.get("offset_ms")
        ntp_synced = meta.get("ntp_synced")
        if not _is_number(offset_ms) or not _is_bool(ntp_synced):
            raise ValueError(f"clock_offsets['{node}'] requires numeric 'offset_ms' and boolean 'ntp_synced'.")
        clock_offsets[node] = {"offset_ms": float(offset_ms), "ntp_synced": ntp_synced}
        if abs(float(offset_ms)) > policy["max_ntp_skew_warning_ms"] or not ntp_synced:
            skewed_nodes.append(
                {
                    "node": node,
                    "offset_ms": float(offset_ms),
                    "ntp_synced": ntp_synced,
                }
            )

    missing_clock_nodes: list[str] = []
    normalized_records: list[dict[str, Any]] = []

    for idx, rec in enumerate(records_raw):
        if not isinstance(rec, dict):
            raise ValueError(f"records[{idx}] must be an object.")
        rid = str(rec.get("record_id") or f"REC-{idx + 1:03d}").strip()
        src_type = str(rec.get("source_type", "")).strip()
        node = str(rec.get("node", "")).strip()
        if src_type not in VALID_SOURCE_TYPES:
            raise ValueError(f"{rid}: unsupported source_type {src_type!r}.")
        if not node:
            raise ValueError(f"{rid}: 'node' is required.")

        raw_dt = parse_timestamp(rec.get("timestamp"), rid)
        clk = clock_offsets.get(node)
        if clk is None:
            if node not in missing_clock_nodes:
                missing_clock_nodes.append(node)
            offset_ms = 0.0
            ntp_synced = False
        else:
            offset_ms = clk["offset_ms"]
            ntp_synced = clk["ntp_synced"]

        norm_dt = raw_dt - timedelta(milliseconds=offset_ms)

        is_false_green = False
        is_problem = False
        category = ""
        summary = ""

        if src_type == "faultInst":
            code = str(rec.get("fault_code", "")).strip()
            dn = str(rec.get("dn", "")).strip()
            sev = str(rec.get("severity", "")).strip().lower()
            life = str(rec.get("lifecycle", "raised")).strip().lower()
            descr = str(rec.get("descr", "")).strip()
            if not code or not dn or sev not in FAULT_SEVERITIES_ACTIVE | {"cleared", "info"}:
                raise ValueError(f"{rid}: faultInst requires valid fault_code, dn, and severity.")
            category = f"fault:{code}:{life}"
            summary = descr or f"{code} ({sev}/{life}) on {dn}"
            if life == "cleared" or sev == "cleared":
                is_false_green = bool(rec.get("claims_healthy", False))
            else:
                is_problem = sev in {"critical", "major"}

        elif src_type == "aaaModLR":
            user = str(rec.get("user", "")).strip()
            action = str(rec.get("action", "")).strip().lower()
            dn = str(rec.get("dn", "")).strip()
            changeset = str(rec.get("changeset", "")).strip()
            if not user or action not in {"creation", "modification", "deletion"} or not dn:
                raise ValueError(f"{rid}: aaaModLR requires user, valid action, and dn.")
            category = f"audit:{action}"
            summary = f"{user} {action} on {dn}" + (f" ({changeset})" if changeset else "")
            is_problem = True  # candidate operational trigger

        elif src_type == "eventRecord":
            cause = str(rec.get("cause", "")).strip()
            dn = str(rec.get("dn", "")).strip()
            sev = str(rec.get("severity", "info")).strip().lower()
            descr = str(rec.get("descr", "")).strip()
            if not cause or not dn:
                raise ValueError(f"{rid}: eventRecord requires cause and dn.")
            category = f"event:{cause}"
            summary = descr or f"{cause} on {dn}"
            if rec.get("claims_healthy") is True or sev in {"info", "ok"} and "ok" in cause.lower():
                is_false_green = True
            elif sev in {"critical", "major", "warning"} or any(
                tok in cause.lower() for tok in ("down", "fail", "drop", "flap", "loss")
            ):
                is_problem = True

        elif src_type == "epmCounter":
            moves = rec.get("ep_moves_per_sec", 0)
            drops = rec.get("mac_drops", 0)
            iface = str(rec.get("interface", "")).strip()
            bd = str(rec.get("bd", "")).strip()
            if not _is_int(moves) or moves < 0 or not _is_int(drops) or drops < 0 or not iface:
                raise ValueError(f"{rid}: epmCounter requires non-negative ep_moves_per_sec, mac_drops, and interface.")
            category = "epm:counter"
            summary = str(rec.get("descr", "")).strip() or f"EPM {iface} ({bd}): {moves} moves/s, {drops} drops"
            if moves >= policy["epm_move_spike_threshold"] or drops > 0:
                is_problem = True

        normalized_records.append(
            {
                "record_id": rid,
                "source_type": src_type,
                "node": node,
                "raw_timestamp": _fmt_utc(raw_dt),
                "normalized_utc": _fmt_utc(norm_dt),
                "_raw_dt": raw_dt,
                "_norm_dt": norm_dt,
                "offset_ms": offset_ms,
                "ntp_synced": ntp_synced,
                "category": category,
                "summary": summary,
                "is_problem": is_problem,
                "is_false_green": is_false_green,
            }
        )

    if missing_clock_nodes and policy["require_complete_clock_offsets"]:
        return {
            "tool": "aci-fault-timeline",
            "simulated_evidence": True,
            "device_tested": 0,
            "incident_id": incident_id,
            "fabric_name": fabric_name,
            "status": "INCOMPLETE_CLOCK_EVIDENCE",
            "missing_clock_nodes": sorted(missing_clock_nodes),
            "timeline": [],
            "findings": [
                {
                    "severity": "CRITICAL",
                    "code": "MISSING_CLOCK_OFFSETS",
                    "message": f"Missing NTP clock offsets for nodes: {sorted(missing_clock_nodes)}.",
                }
            ],
        }

    # Count chronological inversions between raw timestamp ordering and normalized UTC ordering
    inversions = 0
    for i in range(len(normalized_records)):
        for j in range(i + 1, len(normalized_records)):
            a, b = normalized_records[i], normalized_records[j]
            raw_cmp = (a["_raw_dt"] < b["_raw_dt"]) - (a["_raw_dt"] > b["_raw_dt"])
            norm_cmp = (a["_norm_dt"] < b["_norm_dt"]) - (a["_norm_dt"] > b["_norm_dt"])
            if raw_cmp != 0 and norm_cmp != 0 and raw_cmp != norm_cmp:
                inversions += 1

    timeline = sorted(normalized_records, key=lambda r: (r["_norm_dt"], r["record_id"]))

    problem_events = [r for r in timeline if r["is_problem"]]
    false_greens = [r for r in timeline if r["is_false_green"]]

    if not problem_events:
        cleaned_timeline = [_strip_internal(r, "INFO") for r in timeline]
        return {
            "tool": "aci-fault-timeline",
            "simulated_evidence": True,
            "device_tested": 0,
            "incident_id": incident_id,
            "fabric_name": fabric_name,
            "status": "NO_FAULT_DETECTED",
            "clock_skew_audit": {
                "skewed_nodes": skewed_nodes,
                "chronological_inversions_count": inversions,
            },
            "root_cause": None,
            "correlated_symptoms_count": 0,
            "false_green_alerts": [_strip_internal(r, "FALSE_GREEN") for r in false_greens],
            "timeline": cleaned_timeline,
        }

    # Earliest problem event in normalized UTC is root cause trigger
    root = problem_events[0]
    root_dt = root["_norm_dt"]
    corr_window = policy["correlation_window_seconds"]

    # Assign triage roles across the sorted timeline
    annotated_timeline: list[dict[str, Any]] = []
    correlated_count = 0
    for rec in timeline:
        delta_s = (rec["_norm_dt"] - root_dt).total_seconds()
        if rec["record_id"] == root["record_id"]:
            role = "ROOT_TRIGGER_CHANGE" if rec["source_type"] == "aaaModLR" else "ROOT_CAUSE_EVENT"
        elif rec["is_false_green"]:
            role = "FALSE_GREEN"
        elif rec["is_problem"] and 0 <= delta_s <= corr_window:
            correlated_count += 1
            if rec["source_type"] == "epmCounter":
                role = "DATAPLANE_SYMPTOM"
            elif rec["source_type"] == "faultInst":
                role = "CASCADING_FAULT"
            else:
                role = "CORRELATED_EVENT"
        elif rec["is_problem"]:
            role = "UNCORRELATED_PROBLEM"
        else:
            role = "INFO"
        entry = _strip_internal(rec, role)
        entry["seconds_from_root"] = round(delta_s, 3)
        annotated_timeline.append(entry)

    return {
        "tool": "aci-fault-timeline",
        "simulated_evidence": True,
        "device_tested": 0,
        "incident_id": incident_id,
        "fabric_name": fabric_name,
        "status": "CORRELATED",
        "clock_skew_audit": {
            "skewed_nodes": skewed_nodes,
            "chronological_inversions_count": inversions,
        },
        "root_cause": {
            "record_id": root["record_id"],
            "source_type": root["source_type"],
            "node": root["node"],
            "raw_timestamp": root["raw_timestamp"],
            "normalized_utc": root["normalized_utc"],
            "offset_ms": root["offset_ms"],
            "category": root["category"],
            "summary": root["summary"],
        },
        "summary": {
            "total_records": len(annotated_timeline),
            "correlated_symptoms_count": correlated_count,
            "false_green_alerts_count": len(false_greens),
            "skewed_nodes_count": len(skewed_nodes),
            "chronological_inversions_count": inversions,
        },
        "false_green_alerts": [e for e in annotated_timeline if e["triage_role"] == "FALSE_GREEN"],
        "timeline": annotated_timeline,
    }


def _strip_internal(rec: dict[str, Any], role: str) -> dict[str, Any]:
    return {
        "record_id": rec["record_id"],
        "triage_role": role,
        "source_type": rec["source_type"],
        "node": rec["node"],
        "raw_timestamp": rec["raw_timestamp"],
        "normalized_utc": rec["normalized_utc"],
        "offset_ms": rec["offset_ms"],
        "ntp_synced": rec["ntp_synced"],
        "category": rec["category"],
        "summary": rec["summary"],
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI NTP-Skewed Fault Timeline Correlator")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON ACI fault/telemetry fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = correlate_aci_faults(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] in {"CORRELATED", "NO_FAULT_DETECTED"} else 2


if __name__ == "__main__":
    raise SystemExit(main())
