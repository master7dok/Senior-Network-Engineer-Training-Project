#!/usr/bin/env python3
"""Offline Multi-Site DR RTO & RPO Quantifier.

Quantifies actual Recovery Time Objective (RTO) across 6 critical-path stages:
1. detection
2. network_convergence
3. storage_resync
4. db_recovery
5. app_validation
6. dns_propagation

And quantifies actual Recovery Point Objective (RPO) across replication
interval, transport lag, journal flush window, and fencing exposure, comparing
both against SLA targets and identifying bottlenecks and contradictions.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

RTO_STAGE_ORDER: tuple[str, ...] = (
    "detection",
    "network_convergence",
    "storage_resync",
    "db_recovery",
    "app_validation",
    "dns_propagation",
)


def _is_number(val: Any) -> bool:
    return isinstance(val, (int, float)) and not isinstance(val, bool)


def _require_non_neg_num(val: Any, name: str) -> float:
    if not _is_number(val) or float(val) < 0:
        raise ValueError(f"{name} must be a non-negative number (got {val!r}).")
    return float(val)


def _resolve_rto_stage(stage_name: str, raw: Any, contradictions: list[str]) -> dict[str, Any]:
    if raw is None:
        raise ValueError(f"Missing required RTO stage '{stage_name}'.")
    if _is_number(raw):
        sec = _require_non_neg_num(raw, f"rto_stages.{stage_name}")
        return {"seconds": round(sec, 3), "source": "direct"}
    if not isinstance(raw, dict):
        raise ValueError(f"rto_stages.{stage_name} must be a number or object.")

    computed: float | None = None
    if stage_name == "detection" and {"poll_interval_seconds", "consecutive_failures"} <= raw.keys():
        poll = _require_non_neg_num(raw["poll_interval_seconds"], "detection.poll_interval_seconds")
        fails = _require_non_neg_num(raw["consecutive_failures"], "detection.consecutive_failures")
        decision = _require_non_neg_num(raw.get("decision_overhead_seconds", 0), "detection.decision_overhead_seconds")
        computed = poll * fails + decision
    elif stage_name == "storage_resync" and {"backlog_mb", "replication_bandwidth_mbps"} <= raw.keys():
        backlog = _require_non_neg_num(raw["backlog_mb"], "storage_resync.backlog_mb")
        bw = _require_non_neg_num(raw["replication_bandwidth_mbps"], "storage_resync.replication_bandwidth_mbps")
        if bw <= 0:
            raise ValueError("storage_resync.replication_bandwidth_mbps must be > 0.")
        mount = _require_non_neg_num(raw.get("mount_overhead_seconds", 0), "storage_resync.mount_overhead_seconds")
        computed = (backlog * 8.0) / bw + mount
    elif stage_name == "dns_propagation" and "dns_ttl_seconds" in raw:
        ttl = _require_non_neg_num(raw["dns_ttl_seconds"], "dns_propagation.dns_ttl_seconds")
        probe = _require_non_neg_num(raw.get("gslb_probe_seconds", 0), "dns_propagation.gslb_probe_seconds")
        buf = _require_non_neg_num(raw.get("resolver_cache_buffer_seconds", 0), "dns_propagation.resolver_cache_buffer_seconds")
        computed = ttl + probe + buf

    explicit = raw.get("seconds")
    if explicit is not None:
        sec = _require_non_neg_num(explicit, f"rto_stages.{stage_name}.seconds")
        if computed is not None and abs(sec - computed) > 0.5:
            contradictions.append(
                f"Contradiction in rto_stages.{stage_name}: declared seconds={sec}s differs from component sum {round(computed, 3)}s."
            )
        return {"seconds": round(sec, 3), "source": "explicit"}

    if computed is not None:
        return {"seconds": round(computed, 3), "source": "derived"}

    raise ValueError(f"rto_stages.{stage_name} must provide 'seconds' or valid formula components.")


def _evaluate_rpo(raw: Any, contradictions: list[str]) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raise ValueError("'rpo_components' must be a JSON object.")

    mode = str(raw.get("replication_mode", "")).strip().lower()
    if mode not in {"sync", "async"}:
        raise ValueError("rpo_components.replication_mode must be 'sync' or 'async'.")

    interval = _require_non_neg_num(raw.get("replication_interval_seconds", 0), "rpo_components.replication_interval_seconds")
    lag = _require_non_neg_num(raw.get("replication_lag_seconds", 0), "rpo_components.replication_lag_seconds")
    flush = _require_non_neg_num(raw.get("journal_flush_window_seconds", 0), "rpo_components.journal_flush_window_seconds")
    fencing = _require_non_neg_num(raw.get("fencing_exposure_seconds", 0), "rpo_components.fencing_exposure_seconds")

    if mode == "sync" and interval > 0:
        contradictions.append(
            f"Contradiction: replication_mode='sync' cannot have replication_interval_seconds={interval}s > 0."
        )

    actual_rpo = round(interval + lag + flush + fencing, 3)

    claimed = raw.get("claimed_rpo_seconds")
    if claimed is not None:
        claimed_val = _require_non_neg_num(claimed, "rpo_components.claimed_rpo_seconds")
        if abs(claimed_val - actual_rpo) > 0.5:
            contradictions.append(
                f"Contradiction: claimed_rpo_seconds={claimed_val}s does not match computed RPO={actual_rpo}s."
            )

    comp_map = {
        "replication_interval": interval,
        "replication_lag": lag,
        "journal_flush_window": flush,
        "fencing_exposure": fencing,
    }
    bottleneck = max(comp_map.items(), key=lambda item: item[1])[0]
    breakdown = {
        k: {
            "seconds": round(v, 3),
            "share_pct": round((v / actual_rpo * 100.0) if actual_rpo > 0 else 0.0, 2),
        }
        for k, v in comp_map.items()
    }

    return {
        "replication_mode": mode,
        "actual_rpo_seconds": actual_rpo,
        "bottleneck_component": bottleneck if actual_rpo > 0 else None,
        "components": breakdown,
    }


def calculate_rto_rpo(data: dict[str, Any]) -> dict[str, Any]:
    """Compute actual RTO/RPO against SLA targets, margins, and bottlenecks."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    sla = data.get("sla_targets")
    if not isinstance(sla, dict):
        raise ValueError("'sla_targets' must be a JSON object.")

    rto_target = _require_non_neg_num(sla.get("rto_target_seconds"), "sla_targets.rto_target_seconds")
    if rto_target <= 0:
        raise ValueError("sla_targets.rto_target_seconds must be > 0.")
    rpo_target = _require_non_neg_num(sla.get("rpo_target_seconds"), "sla_targets.rpo_target_seconds")

    warn_ratio = sla.get("warn_utilization_ratio", 0.85)
    if not _is_number(warn_ratio) or float(warn_ratio) <= 0 or float(warn_ratio) > 1.0:
        raise ValueError("sla_targets.warn_utilization_ratio must be in (0, 1].")
    warn_ratio_f = float(warn_ratio)

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object if provided.")
    fail_on_at_risk = policy.get("fail_on_at_risk", False)
    if not isinstance(fail_on_at_risk, bool):
        raise ValueError("policy.fail_on_at_risk must be boolean.")

    rto_raw = data.get("rto_stages")
    if not isinstance(rto_raw, dict):
        raise ValueError("'rto_stages' must be a JSON object.")

    contradictions: list[str] = []
    stage_values: dict[str, dict[str, Any]] = {}
    for stage in RTO_STAGE_ORDER:
        stage_values[stage] = _resolve_rto_stage(stage, rto_raw.get(stage), contradictions)

    gross_rto = sum(v["seconds"] for v in stage_values.values())
    max_single_stage = max(v["seconds"] for v in stage_values.values())
    overlap = _require_non_neg_num(rto_raw.get("parallel_overlap_seconds", 0), "rto_stages.parallel_overlap_seconds")
    max_possible_overlap = max(0.0, gross_rto - max_single_stage)
    if overlap > max_possible_overlap:
        raise ValueError(
            f"rto_stages.parallel_overlap_seconds ({overlap}s) exceeds non-critical-path sum ({round(max_possible_overlap, 3)}s)."
        )

    actual_rto = round(gross_rto - overlap, 3)
    rto_margin = round(rto_target - actual_rto, 3)
    rto_util_pct = round((actual_rto / rto_target) * 100.0, 2)
    rto_compliant = actual_rto <= rto_target
    rto_bottleneck = max(RTO_STAGE_ORDER, key=lambda s: stage_values[s]["seconds"])

    stage_breakdown = {
        s: {
            "seconds": stage_values[s]["seconds"],
            "share_pct": round((stage_values[s]["seconds"] / gross_rto * 100.0) if gross_rto > 0 else 0.0, 2),
            "source": stage_values[s]["source"],
        }
        for s in RTO_STAGE_ORDER
    }

    rpo_eval = _evaluate_rpo(data.get("rpo_components"), contradictions)
    actual_rpo = rpo_eval["actual_rpo_seconds"]
    rpo_margin = round(rpo_target - actual_rpo, 3)
    rpo_compliant = actual_rpo <= rpo_target
    if rpo_target == 0:
        rpo_util_pct: float | None = 0.0 if actual_rpo == 0 else None
        rpo_at_risk = False
    else:
        rpo_util_pct = round((actual_rpo / rpo_target) * 100.0, 2)
        rpo_at_risk = rpo_compliant and (actual_rpo / rpo_target) >= warn_ratio_f

    rto_at_risk = rto_compliant and (actual_rto / rto_target) >= warn_ratio_f

    if contradictions:
        status = "CONTRADICTORY_EVIDENCE"
    elif not rto_compliant or not rpo_compliant:
        status = "SLA_BREACHED"
    elif rto_at_risk or rpo_at_risk:
        status = "AT_RISK"
    else:
        status = "SLA_MET"

    recommendations: list[str] = []
    if not rto_compliant or rto_at_risk:
        recommendations.append(
            f"Primary RTO bottleneck is '{rto_bottleneck}' ({stage_values[rto_bottleneck]['seconds']}s); "
            f"reduce this stage to recover margin (current RTO margin={rto_margin}s)."
        )
    if not rpo_compliant or rpo_at_risk:
        bc = rpo_eval["bottleneck_component"] or "replication"
        recommendations.append(
            f"Primary RPO contributor is '{bc}'; tighten replication schedule or switch critical tier to synchronous replication (RPO margin={rpo_margin}s)."
        )

    return {
        "tool": "multisite-rto-rpo",
        "simulated_evidence": True,
        "device_tested": 0,
        "workload_name": str(data.get("workload_name", "MULTISITE-DR-WORKLOAD")).strip() or "MULTISITE-DR-WORKLOAD",
        "status": status,
        "sla_compliant": status in {"SLA_MET", "AT_RISK"} and not contradictions,
        "contradictions": contradictions,
        "rto": {
            "actual_rto_seconds": actual_rto,
            "gross_sequential_seconds": round(gross_rto, 3),
            "parallel_overlap_seconds": round(overlap, 3),
            "target_rto_seconds": rto_target,
            "margin_seconds": rto_margin,
            "sla_utilization_pct": rto_util_pct,
            "compliant": rto_compliant,
            "at_risk": rto_at_risk,
            "bottleneck_stage": rto_bottleneck,
            "stages": stage_breakdown,
        },
        "rpo": {
            "replication_mode": rpo_eval["replication_mode"],
            "actual_rpo_seconds": actual_rpo,
            "target_rpo_seconds": rpo_target,
            "margin_seconds": rpo_margin,
            "sla_utilization_pct": rpo_util_pct,
            "compliant": rpo_compliant,
            "at_risk": rpo_at_risk,
            "bottleneck_component": rpo_eval["bottleneck_component"],
            "components": rpo_eval["components"],
        },
        "recommendations": recommendations,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site DR RTO/RPO Calculator & SLA Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON RTO/RPO scenario")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = calculate_rto_rpo(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    fail_on_risk = bool(data.get("policy", {}).get("fail_on_at_risk", False)) if isinstance(data, dict) and isinstance(data.get("policy"), dict) else False
    if report["status"] == "SLA_MET":
        return 0
    if report["status"] == "AT_RISK" and not fail_on_risk:
        return 0
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
