#!/usr/bin/env python3
"""Offline Cisco ACI APIC Cluster Health & Quorum Validator (`acidiag avread` style).

Evaluates synthetic EuroForge APIC cluster state for:
- Cluster quorum and majority vs minority partition calculation
- Minority read-only enforcement vs split controller write-safety contradictions
- `avread`-style cluster view symmetry and split-brain partition detection
- NTP synchronization and pairwise UTC clock skew across controllers
- APIC management/fabric TLS certificate expiration windows

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_OP_STATES = {
    "available",
    "unavailable",
    "data-layer-partially-diverged",
    "data-layer-completely-diverged",
}


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    if val.strip().lower() == "unknown":
        raise ValueError(f"Field '{key}' cannot be 'unknown' (insufficient evidence).")
    return val.strip()


def _require_int(data: dict[str, Any], key: str, minimum: int) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise ValueError(f"Field '{key}' must be an integer >= {minimum}.")
    return val


def _require_number(data: dict[str, Any], key: str, minimum: float) -> float:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)) or float(val) < minimum:
        raise ValueError(f"Field '{key}' must be a number >= {minimum}.")
    return float(val)


def _require_bool(data: dict[str, Any], key: str) -> bool:
    val = data.get(key)
    if not isinstance(val, bool):
        raise ValueError(f"Field '{key}' must be a boolean.")
    return val


def _parse_utc_timestamp(value: str, field_name: str) -> datetime:
    normalized = value.strip()
    if normalized.endswith("Z"):
        normalized = normalized[:-1] + "+00:00"
    try:
        dt = datetime.fromisoformat(normalized)
    except ValueError as exc:
        raise ValueError(f"Invalid ISO-8601 timestamp in '{field_name}': {value!r} ({exc}).") from exc
    if dt.tzinfo is None:
        raise ValueError(f"Timestamp '{field_name}' must include UTC offset or 'Z': {value!r}.")
    return dt.astimezone(timezone.utc)


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    detail: str,
    apic_id: int | None = None,
) -> None:
    entry: dict[str, Any] = {"severity": severity, "code": code, "detail": detail}
    if apic_id is not None:
        entry["apic_id"] = apic_id
    findings.append(entry)


def check_apic_cluster(data: dict[str, Any]) -> dict[str, Any]:
    """Validate APIC cluster quorum, minority read-only safety, NTP skew, and cert expiry."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    cluster_name = str(data.get("cluster_name", "EUROFORGE-APIC-CLUSTER")).strip() or "EUROFORGE-APIC-CLUSTER"
    cluster_target_size = _require_int(data, "cluster_target_size", 1)
    ref_time = _parse_utc_timestamp(_require_nonempty_str(data, "reference_time_utc"), "reference_time_utc")
    max_skew_seconds = _require_number(data, "max_skew_seconds", 0.0)
    cert_warn_days = _require_int(data, "cert_warn_days", 1)

    raw_apics = data.get("apics")
    if not isinstance(raw_apics, list) or not raw_apics:
        raise ValueError("Field 'apics' must be a non-empty list.")

    quorum_threshold = (cluster_target_size // 2) + 1
    findings: list[dict[str, Any]] = []
    seen_ids: set[int] = set()
    apic_records: list[dict[str, Any]] = []
    available_clocks: list[tuple[int, datetime]] = []

    if cluster_target_size < 3 or cluster_target_size % 2 == 0:
        _add_finding(
            findings,
            "WARN",
            "NON_ODD_OR_SMALL_CLUSTER_SIZE",
            f"cluster_target_size={cluster_target_size} does not provide standard odd-numbered (>=3) quorum tolerance.",
        )

    for idx, entry in enumerate(raw_apics):
        if not isinstance(entry, dict):
            raise ValueError(f"apics[{idx}] must be an object.")
        apic_id = _require_int(entry, "apic_id", 1)
        if apic_id in seen_ids:
            raise ValueError(f"Duplicate apic_id {apic_id} in 'apics'.")
        seen_ids.add(apic_id)

        node_name = _require_nonempty_str(entry, "node_name")
        op_state = _require_nonempty_str(entry, "operational_state").lower()
        if op_state not in VALID_OP_STATES:
            raise ValueError(f"apics[{idx}].operational_state must be one of {sorted(VALID_OP_STATES)}.")

        health_state = _require_nonempty_str(entry, "health_state").lower()
        read_only = _require_bool(entry, "read_only")
        ntp_synced = _require_bool(entry, "ntp_synced")
        db_synced = _require_bool(entry, "database_sharding_synced")
        clock_utc = _parse_utc_timestamp(_require_nonempty_str(entry, "clock_utc"), f"apics[{idx}].clock_utc")
        cert_expiry = _parse_utc_timestamp(
            _require_nonempty_str(entry, "apic_cert_not_after_utc"), f"apics[{idx}].apic_cert_not_after_utc"
        )

        raw_view = entry.get("cluster_view")
        if not isinstance(raw_view, list) or any(isinstance(v, bool) or not isinstance(v, int) or v < 1 for v in raw_view):
            raise ValueError(f"apics[{idx}].cluster_view must be a list of positive integer APIC IDs.")
        view_set = sorted(set(raw_view))

        if op_state != "unavailable" and apic_id not in view_set:
            raise ValueError(
                f"Contradictory avread state: {node_name} (apic_id={apic_id}) is '{op_state}' but omits itself from cluster_view."
            )

        cert_days_remaining = (cert_expiry - ref_time).total_seconds() / 86400.0
        if cert_days_remaining <= 0:
            _add_finding(
                findings,
                "FAIL",
                "APIC_CERT_EXPIRED",
                f"{node_name} certificate expired {abs(round(cert_days_remaining, 2))} day(s) ago ({cert_expiry.isoformat()}).",
                apic_id,
            )
        elif cert_days_remaining <= cert_warn_days:
            _add_finding(
                findings,
                "WARN",
                "APIC_CERT_EXPIRING_SOON",
                f"{node_name} certificate expires in {round(cert_days_remaining, 2)} day(s) (threshold {cert_warn_days}d).",
                apic_id,
            )

        if not ntp_synced:
            _add_finding(
                findings,
                "WARN",
                "APIC_NTP_UNSYNCED",
                f"{node_name} reports ntp_synced=false; cluster token/DB skew risk.",
                apic_id,
            )

        if op_state in {"data-layer-partially-diverged", "data-layer-completely-diverged"} or not db_synced:
            _add_finding(
                findings,
                "FAIL",
                "APIC_DATA_LAYER_DIVERGED",
                f"{node_name} reports operational_state='{op_state}' and database_sharding_synced={db_synced}.",
                apic_id,
            )
        elif op_state == "unavailable":
            _add_finding(
                findings,
                "WARN",
                "APIC_MEMBER_UNAVAILABLE",
                f"{node_name} (apic_id={apic_id}) is currently unavailable.",
                apic_id,
            )

        if health_state != "fully-fit":
            _add_finding(
                findings,
                "WARN" if op_state == "available" else "FAIL",
                "APIC_NOT_FULLY_FIT",
                f"{node_name} health_state is '{health_state}' (expected 'fully-fit').",
                apic_id,
            )

        in_majority_view = len(view_set) >= quorum_threshold
        if op_state != "unavailable":
            available_clocks.append((apic_id, clock_utc))
            if not in_majority_view and not read_only:
                _add_finding(
                    findings,
                    "FAIL",
                    "CONTRADICTORY_MINORITY_WRITABLE",
                    (
                        f"SPLIT SAFETY VIOLATION: {node_name} sees only {len(view_set)}/{cluster_target_size} "
                        f"APIC(s) {view_set} (< quorum {quorum_threshold}) yet reports read_only=false."
                    ),
                    apic_id,
                )
            elif not in_majority_view and read_only:
                _add_finding(
                    findings,
                    "WARN",
                    "MINORITY_PARTITION_READ_ONLY",
                    f"{node_name} is isolated in minority view {view_set} and safely enforced read_only=true.",
                    apic_id,
                )
            elif in_majority_view and read_only:
                _add_finding(
                    findings,
                    "FAIL",
                    "MAJORITY_PARTITION_READ_ONLY",
                    f"{node_name} sees majority view {view_set} (>= quorum {quorum_threshold}) yet is stuck read_only=true.",
                    apic_id,
                )

        apic_records.append(
            {
                "apic_id": apic_id,
                "node_name": node_name,
                "operational_state": op_state,
                "health_state": health_state,
                "cluster_view": view_set,
                "in_majority_view": in_majority_view,
                "read_only": read_only,
                "ntp_synced": ntp_synced,
                "database_sharding_synced": db_synced,
                "cert_days_remaining": round(cert_days_remaining, 2),
            }
        )

    # Pairwise clock skew among reachable APICs and offset vs reference time
    max_observed_skew_sec = 0.0
    if len(available_clocks) >= 2:
        times = [ts for _, ts in available_clocks]
        max_observed_skew_sec = (max(times) - min(times)).total_seconds()
        if max_observed_skew_sec > max_skew_seconds:
            sev = "FAIL" if max_observed_skew_sec > max(max_skew_seconds * 4.0, 30.0) else "WARN"
            _add_finding(
                findings,
                sev,
                "APIC_CLOCK_SKEW_EXCEEDED",
                f"Pairwise APIC clock skew is {round(max_observed_skew_sec, 3)}s (limit {max_skew_seconds}s).",
            )

    # Split-brain / asymmetric avread view check across active APICs
    active_views = {tuple(rec["cluster_view"]) for rec in apic_records if rec["operational_state"] != "unavailable"}
    split_brain_detected = len(active_views) > 1
    if split_brain_detected:
        _add_finding(
            findings,
            "FAIL",
            "CLUSTER_VIEW_SPLIT_BRAIN",
            f"Reachable APICs report conflicting cluster_view sets: {[list(v) for v in sorted(active_views)]}.",
        )

    healthy_fully_fit = sum(
        1
        for rec in apic_records
        if rec["operational_state"] == "available"
        and rec["health_state"] == "fully-fit"
        and rec["database_sharding_synced"]
        and rec["in_majority_view"]
    )
    quorum_met = healthy_fully_fit >= quorum_threshold and not split_brain_detected

    if not quorum_met:
        _add_finding(
            findings,
            "FAIL",
            "APIC_CLUSTER_QUORUM_LOST",
            f"Only {healthy_fully_fit}/{cluster_target_size} fully-fit APICs hold unified quorum (need {quorum_threshold}).",
        )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-apic-cluster-health",
        "simulated_evidence": True,
        "device_tested": 0,
        "cluster_name": cluster_name,
        "status": status,
        "summary": {
            "cluster_target_size": cluster_target_size,
            "quorum_threshold": quorum_threshold,
            "healthy_fully_fit_count": healthy_fully_fit,
            "quorum_met": quorum_met,
            "split_brain_detected": split_brain_detected,
            "max_observed_skew_seconds": round(max_observed_skew_sec, 3),
            "max_allowed_skew_seconds": max_skew_seconds,
        },
        "apics": apic_records,
        "findings": findings,
        "split_controller_safety": (
            "Never wipe or decommission the surviving majority partition. Confirm chassis IDs via 'acidiag avread', "
            "verify OOB/in-band/TEP reachability and NTP alignment, and only recommission a permanently diverged minority node."
        ),
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI APIC Cluster Health & Quorum Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON APIC cluster state input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_apic_cluster(data)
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
