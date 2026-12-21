#!/usr/bin/env python3
"""Offline Multi-Site Replication Window & BDP/RPO Calculator.

Evaluates EuroForge inter-site replication schedules across DCI paths, factoring
in decimal GB (10^9 B) vs binary GiB (2^30 B), Bandwidth-Delay Product (BDP)
and TCP window / parallel stream bottlenecks, initial full seed duration,
incremental RPO cycle duration, and post-outage backlog catch-up convergence.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

DECIMAL_GB_BYTES = 10**9
BINARY_GIB_BYTES = 2**30
UNIT_MULTIPLIERS_BYTES: dict[str, int] = {
    "GB": 10**9,
    "GIB": 2**30,
    "TB": 10**12,
    "TIB": 2**40,
}

DR_RECOVERY_NOTE = (
    "Meeting network replication windows does NOT guarantee application-consistent DR recovery. "
    "Verified DR requires storage snapshot consistency, database transaction log replay, "
    "RTO cutover automation, and periodic non-disruptive failover drills."
)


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


def _require_number(
    data: dict[str, Any],
    key: str,
    minimum: float,
    *,
    exclusive_min: bool = False,
    maximum: float | None = None,
) -> float:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"Field '{key}' must be a numeric value (got {type(val).__name__}).")
    num = float(val)
    if (exclusive_min and num <= minimum) or (not exclusive_min and num < minimum):
        op = ">" if exclusive_min else ">="
        raise ValueError(f"Field '{key}' must be {op} {minimum}.")
    if maximum is not None and num > maximum:
        raise ValueError(f"Field '{key}' must be <= {maximum}.")
    return num


def _require_bool(data: dict[str, Any], key: str, default: bool | None = None) -> bool:
    if key not in data:
        if default is not None:
            return default
        raise ValueError(f"Missing required boolean field '{key}'.")
    val = data[key]
    if not isinstance(val, bool):
        raise ValueError(f"Field '{key}' must be a boolean.")
    return val


def _evaluate_workload(
    wl: dict[str, Any],
    path: dict[str, Any],
    share_pct: float,
    strict_initial_seed: bool,
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    workload_id = wl["workload_id"]
    dataset_bytes = wl["dataset_bytes"]
    dataset_bits = dataset_bytes * 8

    allocated_goodput_mbps = path["available_goodput_mbps"] * (share_pct / 100.0)
    allocated_goodput_bps = allocated_goodput_mbps * 1e6
    degraded_allocated_mbps = path["degraded_goodput_mbps"] * (share_pct / 100.0)
    degraded_allocated_bps = degraded_allocated_mbps * 1e6

    rtt_sec = path["rtt_ms"] / 1000.0
    bdp_bits = allocated_goodput_bps * rtt_sec
    bdp_kib = bdp_bits / (8.0 * 1024.0)

    tcp_window_bits = wl["tcp_window_kib"] * 1024.0 * 8.0
    tcp_single_stream_bps = tcp_window_bits / rtt_sec
    tcp_aggregate_cap_bps = tcp_single_stream_bps * wl["parallel_streams"]
    tcp_aggregate_cap_mbps = tcp_aggregate_cap_bps / 1e6

    effective_bps = min(allocated_goodput_bps, tcp_aggregate_cap_bps)
    effective_mbps = effective_bps / 1e6
    degraded_effective_bps = min(degraded_allocated_bps, tcp_aggregate_cap_bps)
    degraded_effective_mbps = degraded_effective_bps / 1e6

    bottleneck = "TCP_WINDOW_BDP" if tcp_aggregate_cap_bps < allocated_goodput_bps else "PATH_GOODPUT"
    utilization_efficiency_pct = round((effective_bps / allocated_goodput_bps) * 100.0, 2)

    initial_seed_hours = (dataset_bits / effective_bps) / 3600.0
    initial_seed_feasible = initial_seed_hours <= wl["initial_seed_window_hours"]

    daily_wire_bits = (dataset_bits * (wl["daily_change_pct"] / 100.0)) / wl["compression_ratio"]
    per_cycle_wire_bits = daily_wire_bits / wl["cycles_per_day"]
    per_cycle_bytes = per_cycle_wire_bits / 8.0

    incremental_cycle_minutes = (per_cycle_wire_bits / effective_bps) / 60.0
    incremental_rpo_feasible = incremental_cycle_minutes <= wl["rpo_target_minutes"]

    if degraded_effective_bps > 0.0:
        degraded_cycle_minutes: float | None = (per_cycle_wire_bits / degraded_effective_bps) / 60.0
        degraded_rpo_feasible = degraded_cycle_minutes <= wl["rpo_target_minutes"]
    else:
        degraded_cycle_minutes = None
        degraded_rpo_feasible = False

    # Backlog catch-up after outage
    dirty_bits_per_hour = daily_wire_bits / 24.0
    outage_backlog_bits = dirty_bits_per_hour * wl["outage_hours"]
    effective_bits_per_hour = effective_bps * 3600.0
    net_catchup_bits_per_hour = effective_bits_per_hour - dirty_bits_per_hour
    if wl["outage_hours"] == 0.0:
        catchup_hours: float | None = 0.0
        divergent_backlog = False
    elif net_catchup_bits_per_hour <= 0.0:
        catchup_hours = None
        divergent_backlog = True
    else:
        catchup_hours = outage_backlog_bits / net_catchup_bits_per_hour
        divergent_backlog = False

    findings: list[dict[str, Any]] = []
    if not incremental_rpo_feasible:
        findings.append(
            {
                "severity": "FAIL",
                "workload_id": workload_id,
                "code": "INCREMENTAL_RPO_MISSED",
                "detail": (
                    f"Incremental cycle takes {round(incremental_cycle_minutes, 2)} min, exceeding "
                    f"RPO target {wl['rpo_target_minutes']} min at {round(effective_mbps, 2)} Mbps."
                ),
            }
        )
    if divergent_backlog:
        findings.append(
            {
                "severity": "FAIL",
                "workload_id": workload_id,
                "code": "DIVERGENT_CATCHUP_BACKLOG",
                "detail": (
                    f"Dirty data rate ({round(dirty_bits_per_hour / 3600e6, 2)} Mbps) meets or exceeds "
                    f"effective throughput ({round(effective_mbps, 2)} Mbps); post-outage backlog never converges."
                ),
            }
        )
    if not initial_seed_feasible:
        findings.append(
            {
                "severity": "FAIL" if strict_initial_seed else "WARN",
                "workload_id": workload_id,
                "code": "INITIAL_SEED_WINDOW_EXCEEDED",
                "detail": (
                    f"Initial full seed requires {round(initial_seed_hours, 2)}h vs target "
                    f"{wl['initial_seed_window_hours']}h (consider out-of-band seeding or TCP tuning)."
                ),
            }
        )
    if bottleneck == "TCP_WINDOW_BDP" and utilization_efficiency_pct < 80.0:
        findings.append(
            {
                "severity": "WARN",
                "workload_id": workload_id,
                "code": "TCP_WINDOW_BDP_BOTTLENECK",
                "detail": (
                    f"TCP windowing ({wl['tcp_window_kib']} KiB x {wl['parallel_streams']} streams @ "
                    f"{path['rtt_ms']} ms RTT) caps throughput at {round(tcp_aggregate_cap_mbps, 2)} Mbps "
                    f"({utilization_efficiency_pct}% of {round(allocated_goodput_mbps, 2)} Mbps allocated path)."
                ),
            }
        )
    if incremental_rpo_feasible and not degraded_rpo_feasible:
        findings.append(
            {
                "severity": "WARN",
                "workload_id": workload_id,
                "code": "DEGRADED_PATH_RPO_RISK",
                "detail": (
                    f"Incremental RPO passes normally ({round(incremental_cycle_minutes, 2)} min) "
                    f"but misses {wl['rpo_target_minutes']} min target on degraded path "
                    f"({round(degraded_effective_mbps, 2)} Mbps)."
                ),
            }
        )

    result = {
        "workload_id": workload_id,
        "path_id": path["path_id"],
        "bandwidth_share_pct": round(share_pct, 4),
        "dataset": {
            "input": f"{wl['dataset_size']} {wl['dataset_unit']}",
            "bytes": dataset_bytes,
            "decimal_GB": round(dataset_bytes / DECIMAL_GB_BYTES, 4),
            "binary_GiB": round(dataset_bytes / BINARY_GIB_BYTES, 4),
            "per_cycle_wire_bytes": round(per_cycle_bytes),
            "per_cycle_wire_GiB": round(per_cycle_bytes / BINARY_GIB_BYTES, 4),
        },
        "throughput_analysis": {
            "allocated_path_goodput_mbps": round(allocated_goodput_mbps, 2),
            "rtt_ms": path["rtt_ms"],
            "bdp_kib": round(bdp_kib, 2),
            "tcp_single_stream_cap_mbps": round(tcp_single_stream_bps / 1e6, 2),
            "tcp_aggregate_cap_mbps": round(tcp_aggregate_cap_mbps, 2),
            "effective_goodput_mbps": round(effective_mbps, 2),
            "degraded_effective_goodput_mbps": round(degraded_effective_mbps, 2),
            "bottleneck": bottleneck,
            "path_utilization_efficiency_pct": utilization_efficiency_pct,
        },
        "windows": {
            "initial_seed_hours": round(initial_seed_hours, 4),
            "initial_seed_window_hours": wl["initial_seed_window_hours"],
            "initial_seed_feasible": initial_seed_feasible,
            "incremental_cycle_minutes": round(incremental_cycle_minutes, 4),
            "rpo_target_minutes": wl["rpo_target_minutes"],
            "incremental_rpo_feasible": incremental_rpo_feasible,
            "degraded_cycle_minutes": round(degraded_cycle_minutes, 4) if degraded_cycle_minutes is not None else None,
            "degraded_rpo_feasible": degraded_rpo_feasible,
        },
        "outage_recovery": {
            "outage_hours": wl["outage_hours"],
            "dirty_rate_mbps": round(dirty_bits_per_hour / 3600e6, 4),
            "catchup_hours": round(catchup_hours, 4) if catchup_hours is not None else None,
            "divergent_backlog": divergent_backlog,
        },
    }
    return result, findings


def calc_replication_window(data: dict[str, Any]) -> dict[str, Any]:
    """Validate replication paths/workloads and compute window feasibility."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    scenario_name = str(data.get("scenario_name", "EUROFORGE-REPLICATION-WINDOW")).strip() or "EUROFORGE-REPLICATION-WINDOW"
    strict_initial_seed = _require_bool(data, "strict_initial_seed", default=False)

    raw_paths = data.get("paths")
    if not isinstance(raw_paths, list) or not raw_paths:
        raise ValueError("Field 'paths' must be a non-empty list of DCI path objects.")

    paths_by_id: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_paths):
        if not isinstance(entry, dict):
            raise ValueError(f"paths[{idx}] must be an object.")
        path_id = _require_nonempty_str(entry, "path_id")
        if path_id in paths_by_id:
            raise ValueError(f"Contradictory topology: duplicate path_id '{path_id}'.")
        source_site = _require_nonempty_str(entry, "source_site")
        target_site = _require_nonempty_str(entry, "target_site")
        avail_mbps = _require_number(entry, "available_goodput_mbps", 0.0, exclusive_min=True)
        rtt_ms = _require_number(entry, "rtt_ms", 0.0, exclusive_min=True)
        if "degraded_goodput_mbps" in entry:
            degraded_mbps = _require_number(entry, "degraded_goodput_mbps", 0.0, maximum=avail_mbps)
        else:
            degraded_mbps = avail_mbps
        paths_by_id[path_id] = {
            "path_id": path_id,
            "source_site": source_site,
            "target_site": target_site,
            "available_goodput_mbps": avail_mbps,
            "degraded_goodput_mbps": degraded_mbps,
            "rtt_ms": rtt_ms,
        }

    raw_workloads = data.get("workloads")
    if not isinstance(raw_workloads, list) or not raw_workloads:
        raise ValueError("Field 'workloads' must be a non-empty list of workload objects.")

    workloads: list[dict[str, Any]] = []
    seen_wl_ids: set[str] = set()
    workloads_by_path: dict[str, list[dict[str, Any]]] = {}

    for idx, entry in enumerate(raw_workloads):
        if not isinstance(entry, dict):
            raise ValueError(f"workloads[{idx}] must be an object.")
        wl_id = _require_nonempty_str(entry, "workload_id")
        if wl_id in seen_wl_ids:
            raise ValueError(f"Contradictory topology: duplicate workload_id '{wl_id}'.")
        seen_wl_ids.add(wl_id)

        path_id = _require_nonempty_str(entry, "path_id")
        if path_id not in paths_by_id:
            raise ValueError(f"Workload '{wl_id}' references unknown path_id '{path_id}'.")

        dataset_size = _require_number(entry, "dataset_size", 0.0, exclusive_min=True)
        raw_unit = _require_nonempty_str(entry, "dataset_unit").upper()
        if raw_unit not in UNIT_MULTIPLIERS_BYTES:
            raise ValueError("Field 'dataset_unit' must be one of ['GB', 'GiB', 'TB', 'TiB'].")
        dataset_bytes = round(dataset_size * UNIT_MULTIPLIERS_BYTES[raw_unit])

        daily_change_pct = _require_number(entry, "daily_change_pct", 0.0, maximum=100.0)
        compression_ratio = (
            _require_number(entry, "compression_ratio", 1.0) if "compression_ratio" in entry else 1.0
        )
        cycles_per_day = _require_int(entry, "cycles_per_day", 1) if "cycles_per_day" in entry else 1
        rpo_target_minutes = _require_number(entry, "rpo_target_minutes", 0.0, exclusive_min=True)
        initial_seed_window_hours = _require_number(entry, "initial_seed_window_hours", 0.0, exclusive_min=True)
        tcp_window_kib = _require_number(entry, "tcp_window_kib", 0.0, exclusive_min=True)
        parallel_streams = _require_int(entry, "parallel_streams", 1)
        outage_hours = _require_number(entry, "outage_hours", 0.0) if "outage_hours" in entry else 0.0

        share_pct: float | None = None
        if "bandwidth_share_pct" in entry:
            share_pct = _require_number(entry, "bandwidth_share_pct", 0.0, exclusive_min=True, maximum=100.0)

        wl_obj = {
            "workload_id": wl_id,
            "path_id": path_id,
            "dataset_size": dataset_size,
            "dataset_unit": raw_unit,
            "dataset_bytes": dataset_bytes,
            "daily_change_pct": daily_change_pct,
            "compression_ratio": compression_ratio,
            "cycles_per_day": cycles_per_day,
            "rpo_target_minutes": rpo_target_minutes,
            "initial_seed_window_hours": initial_seed_window_hours,
            "tcp_window_kib": tcp_window_kib,
            "parallel_streams": parallel_streams,
            "outage_hours": outage_hours,
            "bandwidth_share_pct": share_pct,
        }
        workloads.append(wl_obj)
        workloads_by_path.setdefault(path_id, []).append(wl_obj)

    shares_by_workload: dict[str, float] = {}
    for path_id, group in workloads_by_path.items():
        explicit = [w["bandwidth_share_pct"] for w in group if w["bandwidth_share_pct"] is not None]
        if explicit and len(explicit) != len(group):
            raise ValueError(
                f"Contradictory bandwidth_share_pct on path '{path_id}': specify it for all workloads on the path or omit for equal split."
            )
        if explicit:
            total_share = sum(explicit)
            if total_share > 100.0 + 1e-6:
                raise ValueError(
                    f"Contradictory bandwidth_share_pct on path '{path_id}': sum {total_share}% exceeds 100%."
                )
            for w in group:
                shares_by_workload[w["workload_id"]] = float(w["bandwidth_share_pct"])
        else:
            equal_share = 100.0 / len(group)
            for w in group:
                shares_by_workload[w["workload_id"]] = equal_share

    workload_results: list[dict[str, Any]] = []
    all_findings: list[dict[str, Any]] = []
    for wl in workloads:
        res, findings = _evaluate_workload(
            wl,
            paths_by_id[wl["path_id"]],
            shares_by_workload[wl["workload_id"]],
            strict_initial_seed,
        )
        workload_results.append(res)
        all_findings.extend(findings)

    if any(f["severity"] == "FAIL" for f in all_findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in all_findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-replication-window",
        "simulated_evidence": True,
        "device_tested": 0,
        "scenario_name": scenario_name,
        "status": status,
        "strict_initial_seed": strict_initial_seed,
        "workload_results": workload_results,
        "findings": all_findings,
        "dr_recovery_disclaimer": DR_RECOVERY_NOTE,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site Replication Window & BDP/RPO Calculator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON replication window input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = calc_replication_window(data)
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
