#!/usr/bin/env python3
"""Offline Multi-Site DCI Capacity & Backup Window Planner.

Models EuroForge DCI links across SRLGs, separating bits vs bytes, decimal GB
(10^9 B) vs binary GiB (2^30 B), Mbps vs Gbps, protocol and encryption
overhead, competing production traffic, headroom reserve, normal vs
failure-state remaining capacity, backup window feasibility, and shortfall.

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
    "Network bandwidth and backup window feasibility do NOT imply application DR recovery. "
    "Actual RPO/RTO recovery additionally requires storage array IOPS/replication queue depth, "
    "application-consistent quiescing and transaction log replay, DNS/GSLB cutover, "
    "firewall/routing policy parity, and tested failover runbooks."
)


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    if val.strip().lower() == "unknown":
        raise ValueError(f"Field '{key}' cannot be 'unknown' (insufficient evidence).")
    return val.strip()


def _require_number(
    data: dict[str, Any],
    key: str,
    minimum: float,
    *,
    exclusive_min: bool = False,
    maximum: float | None = None,
    exclusive_max: bool = False,
) -> float:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"Field '{key}' must be a numeric value (got {type(val).__name__}).")
    num = float(val)
    if (exclusive_min and num <= minimum) or (not exclusive_min and num < minimum):
        op = ">" if exclusive_min else ">="
        raise ValueError(f"Field '{key}' must be {op} {minimum}.")
    if maximum is not None:
        if (exclusive_max and num >= maximum) or (not exclusive_max and num > maximum):
            op = "<" if exclusive_max else "<="
            raise ValueError(f"Field '{key}' must be {op} {maximum}.")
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


def _evaluate_state(
    state_name: str,
    active_links: list[dict[str, Any]],
    total_overhead_pct: float,
    headroom_pct: float,
    competing_prod_gbps: float,
    dataset_bits: int,
    backup_window_seconds: float,
) -> dict[str, Any]:
    wire_gbps = sum(link["capacity_gbps"] for link in active_links)
    wire_mbps = wire_gbps * 1000.0
    efficiency_factor = 1.0 - (total_overhead_pct / 100.0)
    after_overhead_gbps = wire_gbps * efficiency_factor
    headroom_reserved_gbps = after_overhead_gbps * (headroom_pct / 100.0)
    usable_before_prod_gbps = after_overhead_gbps - headroom_reserved_gbps
    net_backup_gbps = usable_before_prod_gbps - competing_prod_gbps
    remaining_backup_gbps = max(0.0, net_backup_gbps)
    remaining_backup_mbps = remaining_backup_gbps * 1000.0

    required_goodput_bps = dataset_bits / backup_window_seconds
    required_goodput_gbps = required_goodput_bps / 1e9
    shortfall_gbps = max(0.0, required_goodput_gbps - remaining_backup_gbps)
    shortfall_mbps = shortfall_gbps * 1000.0
    feasible = remaining_backup_gbps >= required_goodput_gbps and wire_gbps > 0.0

    if remaining_backup_gbps > 0.0:
        estimated_transfer_seconds = dataset_bits / (remaining_backup_gbps * 1e9)
        estimated_transfer_hours: float | None = round(estimated_transfer_seconds / 3600.0, 4)
        bytes_per_sec = (remaining_backup_gbps * 1e9) / 8.0
        throughput_gb_per_hour = round((bytes_per_sec * 3600.0) / DECIMAL_GB_BYTES, 4)
        throughput_gib_per_hour = round((bytes_per_sec * 3600.0) / BINARY_GIB_BYTES, 4)
    else:
        estimated_transfer_hours = None
        throughput_gb_per_hour = 0.0
        throughput_gib_per_hour = 0.0

    return {
        "state": state_name,
        "active_link_ids": [link["link_id"] for link in active_links],
        "active_link_count": len(active_links),
        "wire_capacity_gbps": round(wire_gbps, 4),
        "wire_capacity_mbps": round(wire_mbps, 2),
        "after_overhead_gbps": round(after_overhead_gbps, 4),
        "after_overhead_mbps": round(after_overhead_gbps * 1000.0, 2),
        "headroom_reserved_gbps": round(headroom_reserved_gbps, 4),
        "usable_before_prod_gbps": round(usable_before_prod_gbps, 4),
        "competing_prod_traffic_gbps": round(competing_prod_gbps, 4),
        "remaining_for_backup_gbps": round(remaining_backup_gbps, 4),
        "remaining_for_backup_mbps": round(remaining_backup_mbps, 2),
        "net_margin_before_clamp_gbps": round(net_backup_gbps, 4),
        "effective_throughput_decimal_GB_per_hour": throughput_gb_per_hour,
        "effective_throughput_binary_GiB_per_hour": throughput_gib_per_hour,
        "estimated_transfer_hours": estimated_transfer_hours,
        "backup_window_feasible": feasible,
        "shortfall_gbps": round(shortfall_gbps, 4),
        "shortfall_mbps": round(shortfall_mbps, 2),
    }


def plan_dci_capacity(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate normal and failure-state DCI capacity against backup window targets."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    scenario_name = str(data.get("scenario_name", "EUROFORGE-DCI-CAPACITY")).strip() or "EUROFORGE-DCI-CAPACITY"
    source_site = str(data.get("source_site", "DC-ALPHA (Site 100)")).strip() or "DC-ALPHA (Site 100)"
    target_site = str(data.get("target_site", "DR-GAMMA (Site 300)")).strip() or "DR-GAMMA (Site 300)"

    raw_links = data.get("dci_links")
    if not isinstance(raw_links, list) or not raw_links:
        raise ValueError("Field 'dci_links' must be a non-empty list of DCI link objects.")

    links: list[dict[str, Any]] = []
    seen_link_ids: set[str] = set()
    known_srlgs: set[str] = set()
    for idx, entry in enumerate(raw_links):
        if not isinstance(entry, dict):
            raise ValueError(f"dci_links[{idx}] must be an object.")
        link_id = _require_nonempty_str(entry, "link_id")
        if link_id in seen_link_ids:
            raise ValueError(f"Contradictory topology: duplicate link_id '{link_id}'.")
        seen_link_ids.add(link_id)
        carrier = _require_nonempty_str(entry, "carrier")
        srlg = _require_nonempty_str(entry, "srlg")
        known_srlgs.add(srlg)
        cap_gbps = _require_number(entry, "capacity_gbps", 0.0, exclusive_min=True)
        links.append(
            {
                "link_id": link_id,
                "carrier": carrier,
                "srlg": srlg,
                "capacity_gbps": cap_gbps,
            }
        )

    dataset_size = _require_number(data, "dataset_size", 0.0, exclusive_min=True)
    raw_unit = _require_nonempty_str(data, "dataset_unit").upper()
    if raw_unit not in UNIT_MULTIPLIERS_BYTES:
        raise ValueError("Field 'dataset_unit' must be one of ['GB', 'GiB', 'TB', 'TiB'].")

    dataset_bytes = round(dataset_size * UNIT_MULTIPLIERS_BYTES[raw_unit])
    dataset_bits = dataset_bytes * 8
    dataset_decimal_gb = round(dataset_bytes / DECIMAL_GB_BYTES, 6)
    dataset_binary_gib = round(dataset_bytes / BINARY_GIB_BYTES, 6)

    backup_window_hours = _require_number(data, "backup_window_hours", 0.0, exclusive_min=True)
    backup_window_seconds = backup_window_hours * 3600.0

    protocol_overhead_pct = _require_number(data, "protocol_overhead_pct", 0.0, maximum=100.0, exclusive_max=True)
    encryption_overhead_pct = _require_number(data, "encryption_overhead_pct", 0.0, maximum=100.0, exclusive_max=True)
    total_overhead_pct = protocol_overhead_pct + encryption_overhead_pct
    if total_overhead_pct >= 100.0:
        raise ValueError(
            f"Contradictory overhead: protocol_overhead_pct ({protocol_overhead_pct}%) + "
            f"encryption_overhead_pct ({encryption_overhead_pct}%) >= 100% leaves zero payload capacity."
        )

    headroom_pct = _require_number(data, "headroom_pct", 0.0, maximum=100.0, exclusive_max=True)
    competing_prod_gbps = _require_number(data, "competing_prod_traffic_gbps", 0.0)

    failed_srlgs = data.get("failed_srlgs", [])
    if not isinstance(failed_srlgs, list) or any(not isinstance(s, str) or not s.strip() for s in failed_srlgs):
        raise ValueError("Field 'failed_srlgs' must be a list of non-empty SRLG strings.")
    failed_srlg_set = {s.strip() for s in failed_srlgs}
    unknown_srlgs = failed_srlg_set - known_srlgs
    if unknown_srlgs:
        raise ValueError(f"Contradictory failure scenario: unknown failed_srlgs {sorted(unknown_srlgs)}.")

    failed_link_ids = data.get("failed_link_ids", [])
    if not isinstance(failed_link_ids, list) or any(not isinstance(s, str) or not s.strip() for s in failed_link_ids):
        raise ValueError("Field 'failed_link_ids' must be a list of non-empty link_id strings.")
    failed_link_set = {s.strip() for s in failed_link_ids}
    unknown_links = failed_link_set - seen_link_ids
    if unknown_links:
        raise ValueError(f"Contradictory failure scenario: unknown failed_link_ids {sorted(unknown_links)}.")

    require_failure_feasible = _require_bool(data, "require_failure_state_feasibility", default=True)

    required_goodput_bps = dataset_bits / backup_window_seconds
    required_goodput_gbps = required_goodput_bps / 1e9
    required_goodput_mbps = required_goodput_bps / 1e6
    required_bytes_per_sec = dataset_bytes / backup_window_seconds

    normal_state = _evaluate_state(
        "normal",
        links,
        total_overhead_pct,
        headroom_pct,
        competing_prod_gbps,
        dataset_bits,
        backup_window_seconds,
    )

    surviving_links = [
        link for link in links if link["srlg"] not in failed_srlg_set and link["link_id"] not in failed_link_set
    ]
    failure_state = _evaluate_state(
        "failure",
        surviving_links,
        total_overhead_pct,
        headroom_pct,
        competing_prod_gbps,
        dataset_bits,
        backup_window_seconds,
    )

    findings: list[dict[str, Any]] = []
    if normal_state["net_margin_before_clamp_gbps"] < 0:
        findings.append(
            {
                "severity": "FAIL",
                "code": "PROD_TRAFFIC_EXCEEDS_USABLE_CAPACITY",
                "detail": (
                    f"Competing production traffic ({competing_prod_gbps} Gbps) exceeds normal usable "
                    f"capacity after overhead and headroom ({normal_state['usable_before_prod_gbps']} Gbps)."
                ),
            }
        )
    if not normal_state["backup_window_feasible"]:
        findings.append(
            {
                "severity": "FAIL",
                "code": "NORMAL_BACKUP_WINDOW_INFEASIBLE",
                "detail": (
                    f"Normal remaining capacity ({normal_state['remaining_for_backup_gbps']} Gbps) is below "
                    f"required goodput ({round(required_goodput_gbps, 4)} Gbps); shortfall is "
                    f"{normal_state['shortfall_gbps']} Gbps ({normal_state['shortfall_mbps']} Mbps)."
                ),
            }
        )

    if failure_state["active_link_count"] == 0:
        findings.append(
            {
                "severity": "FAIL",
                "code": "FAILURE_STATE_TOTAL_DCI_LOSS",
                "detail": "Simulated SRLG/link failure removes all active DCI links (0 Gbps remaining).",
            }
        )
    elif not failure_state["backup_window_feasible"]:
        sev = "FAIL" if require_failure_feasible else "WARN"
        findings.append(
            {
                "severity": sev,
                "code": "FAILURE_BACKUP_WINDOW_INFEASIBLE",
                "detail": (
                    f"Failure-state remaining capacity ({failure_state['remaining_for_backup_gbps']} Gbps) "
                    f"cannot meet {backup_window_hours}h window (requires {round(required_goodput_gbps, 4)} Gbps; "
                    f"shortfall {failure_state['shortfall_gbps']} Gbps)."
                ),
            }
        )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-dci-capacity",
        "simulated_evidence": True,
        "device_tested": 0,
        "scenario_name": scenario_name,
        "corridor": {"source_site": source_site, "target_site": target_site},
        "status": status,
        "unit_conversions": {
            "input_dataset": f"{dataset_size} {raw_unit}",
            "dataset_bytes": dataset_bytes,
            "dataset_bits": dataset_bits,
            "dataset_decimal_GB": dataset_decimal_gb,
            "dataset_binary_GiB": dataset_binary_gib,
            "decimal_vs_binary_delta_pct": round(((dataset_binary_gib - dataset_decimal_gb) / dataset_decimal_gb) * 100.0, 4)
            if dataset_decimal_gb
            else 0.0,
            "unit_semantics": "1 GB = 10^9 B (1,000,000,000 B); 1 GiB = 2^30 B (1,073,741,824 B); 1 Gbps = 10^9 bps = 1,000 Mbps.",
        },
        "workload_requirement": {
            "backup_window_hours": backup_window_hours,
            "backup_window_seconds": round(backup_window_seconds, 2),
            "required_goodput_bps": round(required_goodput_bps, 2),
            "required_goodput_mbps": round(required_goodput_mbps, 2),
            "required_goodput_gbps": round(required_goodput_gbps, 4),
            "required_decimal_GB_per_sec": round(required_bytes_per_sec / DECIMAL_GB_BYTES, 6),
            "required_binary_GiB_per_sec": round(required_bytes_per_sec / BINARY_GIB_BYTES, 6),
        },
        "overhead_and_reserve": {
            "protocol_overhead_pct": protocol_overhead_pct,
            "encryption_overhead_pct": encryption_overhead_pct,
            "total_overhead_pct": round(total_overhead_pct, 4),
            "payload_efficiency_factor": round(1.0 - (total_overhead_pct / 100.0), 4),
            "headroom_pct": headroom_pct,
            "competing_prod_traffic_gbps": competing_prod_gbps,
        },
        "failure_simulation": {
            "failed_srlgs": sorted(failed_srlg_set),
            "failed_link_ids": sorted(failed_link_set),
            "require_failure_state_feasibility": require_failure_feasible,
        },
        "normal_state": normal_state,
        "failure_state": failure_state,
        "findings": findings,
        "dr_recovery_disclaimer": DR_RECOVERY_NOTE,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site DCI Capacity & Backup Window Planner (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON DCI capacity input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = plan_dci_capacity(data)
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
