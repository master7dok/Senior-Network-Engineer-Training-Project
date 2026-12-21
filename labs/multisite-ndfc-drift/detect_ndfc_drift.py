#!/usr/bin/env python3
"""Offline Multi-Site NDFC 5-State Config & Operational Drift Detector.

Explicitly evaluates 5 distinct state layers per MSD-EUROFORGE scope item:
  1. intended     - Desired GitOps / SoT intent
  2. generated    - NDFC rendered intent / pending config
  3. deployed     - NDFC compliance & deployment state ('In-Sync', 'Out-Of-Sync', ...)
  4. running      - Live switch running-config snapshot & inventory freshness
  5. operational  - Live control-plane & data-plane state ('Healthy', 'Degraded', 'Down', 'Unknown')

Proves that NDFC compliance == 'In-Sync' does NOT imply operational == 'Healthy'
when stale inventory, out-of-band running drift, missing dataplane telemetry,
or control/data-plane failures exist.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

FIVE_STATES = ("intended", "generated", "deployed", "running", "operational")
VALID_COMPLIANCE = {"In-Sync", "Out-Of-Sync", "Pending", "Unknown"}


def _require_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _validate_opt_str(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _require_str(value, context)


def _validate_opt_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _validate_non_neg_int(value: Any, context: str) -> int | None:
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValueError(f"Field '{context}' must be a non-negative integer or null.")
    return value


def _evaluate_item(entry: dict[str, Any], idx: int, max_inv_age: int) -> dict[str, Any]:
    if not isinstance(entry, dict):
        raise ValueError(f"items[{idx}] must be a JSON object.")

    item_id = _require_str(entry.get("item_id", f"DRIFT-{idx + 1}"), f"items[{idx}].item_id")
    fabric = _require_str(entry.get("fabric"), f"items[{item_id}].fabric")
    device = _require_str(entry.get("device"), f"items[{item_id}].device")
    tenant = _require_str(entry.get("tenant"), f"items[{item_id}].tenant")
    scope = _require_str(entry.get("scope"), f"items[{item_id}].scope")

    for state_name in FIVE_STATES:
        if not isinstance(entry.get(state_name), dict):
            raise ValueError(f"items[{item_id}].{state_name} must be a JSON object.")

    raw_int = entry["intended"]
    raw_gen = entry["generated"]
    raw_dep = entry["deployed"]
    raw_run = entry["running"]
    raw_op = entry["operational"]

    # 1. Intended state
    int_present = raw_int.get("present", True)
    if not isinstance(int_present, bool):
        raise ValueError(f"items[{item_id}].intended.present must be a boolean.")
    int_hash = _require_str(raw_int.get("hash"), f"items[{item_id}].intended.hash")
    intended_state = {
        "status": "Defined" if int_present else "Absent",
        "present": int_present,
        "hash": int_hash,
    }

    # 2. Generated state
    gen_present = _validate_opt_bool(raw_gen.get("present"), f"{item_id}.generated.present")
    gen_hash = _validate_opt_str(raw_gen.get("hash"), f"{item_id}.generated.hash")
    pending_lines = _validate_non_neg_int(raw_gen.get("pending_lines", 0), f"{item_id}.generated.pending_lines")
    if gen_present is None or gen_hash is None or pending_lines is None:
        gen_status = "Unknown"
    elif gen_present != int_present or gen_hash != int_hash or pending_lines > 0:
        gen_status = "Drifted"
    else:
        gen_status = "Aligned"
    generated_state = {
        "status": gen_status,
        "present": gen_present,
        "hash": gen_hash,
        "pending_lines": pending_lines,
    }

    # 3. Deployed state (NDFC compliance)
    compliance = _require_str(raw_dep.get("compliance"), f"{item_id}.deployed.compliance")
    if compliance not in VALID_COMPLIANCE:
        raise ValueError(f"items[{item_id}].deployed.compliance must be one of {sorted(VALID_COMPLIANCE)}.")
    dep_hash = _validate_opt_str(raw_dep.get("hash"), f"{item_id}.deployed.hash")
    last_deploy_ok = _validate_opt_bool(raw_dep.get("last_deploy_ok"), f"{item_id}.deployed.last_deploy_ok")

    contradictions: list[str] = []
    if compliance == "In-Sync" and last_deploy_ok is False:
        contradictions.append("NDFC reports compliance='In-Sync' while last_deploy_ok=false.")
    if compliance == "In-Sync" and gen_hash is not None and dep_hash is not None and dep_hash != gen_hash:
        contradictions.append(
            f"NDFC reports compliance='In-Sync' despite deployed hash '{dep_hash}' != generated hash '{gen_hash}'."
        )

    if compliance == "Unknown" or dep_hash is None:
        dep_status = "Unknown"
    elif compliance in {"Out-Of-Sync", "Pending"} or last_deploy_ok is False or (gen_hash is not None and dep_hash != gen_hash):
        dep_status = "Out-Of-Sync"
    else:
        dep_status = "Aligned"
    deployed_state = {
        "status": dep_status,
        "compliance": compliance,
        "hash": dep_hash,
        "last_deploy_ok": last_deploy_ok,
    }

    # 4. Running state
    run_captured = _validate_opt_bool(raw_run.get("captured"), f"{item_id}.running.captured")
    run_hash = _validate_opt_str(raw_run.get("hash"), f"{item_id}.running.hash")
    inv_age = _validate_non_neg_int(raw_run.get("inventory_age_minutes"), f"{item_id}.running.inventory_age_minutes")
    stale_flag = _validate_opt_bool(raw_run.get("stale"), f"{item_id}.running.stale")

    is_stale = bool(stale_flag is True or (inv_age is not None and inv_age > max_inv_age))
    if run_captured is False or run_hash is None or inv_age is None:
        run_status = "Stale" if is_stale else "Unknown"
    elif is_stale:
        run_status = "Stale"
    elif dep_hash is not None and run_hash != dep_hash:
        run_status = "Drifted"
    else:
        run_status = "Aligned"

    running_state = {
        "status": run_status,
        "captured": run_captured,
        "hash": run_hash,
        "inventory_age_minutes": inv_age,
        "stale": is_stale,
    }

    # 5. Operational state
    bgp_evpn_up = _validate_opt_bool(raw_op.get("bgp_evpn_up"), f"{item_id}.operational.bgp_evpn_up")
    nve_peer_up = _validate_opt_bool(raw_op.get("nve_peer_up"), f"{item_id}.operational.nve_peer_up")
    vni_oper_up = _validate_opt_bool(raw_op.get("vni_oper_up"), f"{item_id}.operational.vni_oper_up")
    fib_prog = _validate_opt_bool(raw_op.get("fib_programmed"), f"{item_id}.operational.fib_programmed")
    dp_verified = _validate_opt_bool(raw_op.get("dataplane_verified"), f"{item_id}.operational.dataplane_verified")

    probes = {
        "bgp_evpn_up": bgp_evpn_up,
        "nve_peer_up": nve_peer_up,
        "vni_oper_up": vni_oper_up,
        "fib_programmed": fib_prog,
        "dataplane_verified": dp_verified,
    }

    if dp_verified is True and (
        bgp_evpn_up is False or nve_peer_up is False or vni_oper_up is False or fib_prog is False
    ):
        contradictions.append("Operational claims dataplane_verified=true while a control/data-plane probe is false.")

    if bgp_evpn_up is False or nve_peer_up is False or vni_oper_up is False:
        op_status = "Down"
    elif fib_prog is False or dp_verified is False:
        op_status = "Degraded"
    elif any(v is None for v in probes.values()):
        op_status = "Unknown"
    else:
        op_status = "Healthy"

    operational_state = {
        "status": op_status,
        **probes,
    }

    state_layers = {
        "intended": intended_state,
        "generated": generated_state,
        "deployed": deployed_state,
        "running": running_state,
        "operational": operational_state,
    }

    # False-green proof: compliance == 'In-Sync' does NOT imply operational == 'Healthy'
    false_green_reasons: list[str] = []
    if compliance == "In-Sync" and op_status != "Healthy":
        if is_stale:
            false_green_reasons.append("stale_inventory")
        if run_status == "Drifted":
            false_green_reasons.append("running_config_drift")
        if op_status == "Unknown":
            false_green_reasons.append("missing_dataplane_state")
        if op_status in {"Degraded", "Down"}:
            false_green_reasons.append("operational_failure")
        if not false_green_reasons:
            false_green_reasons.append("unverified_operational_state")

    false_green = bool(false_green_reasons)

    # Classification & severity
    if contradictions:
        classification = "CONTRADICTORY_STATE"
        severity = "FAIL"
        reason = "; ".join(contradictions)
    elif op_status in {"Down", "Degraded"} and compliance == "In-Sync":
        classification = "FALSE_GREEN_OPERATIONAL_FAILURE"
        severity = "FAIL"
        reason = f"NDFC compliance is 'In-Sync' but operational state is '{op_status}'."
    elif run_status == "Drifted":
        classification = "OUT_OF_BAND_RUNNING_DRIFT"
        severity = "FAIL"
        reason = f"Live running config hash '{run_hash}' diverges from deployed hash '{dep_hash}'."
    elif dep_status == "Out-Of-Sync":
        classification = "DEPLOY_PENDING_OUT_OF_SYNC"
        severity = "FAIL"
        reason = f"NDFC deployment is '{compliance}' (generated='{gen_hash}', deployed='{dep_hash}')."
    elif gen_status == "Drifted":
        classification = "INTENT_GENERATION_DRIFT"
        severity = "FAIL"
        reason = f"Generated config '{gen_hash}' diverges from intended '{int_hash}' (pending_lines={pending_lines})."
    elif op_status in {"Down", "Degraded"}:
        classification = "OPERATIONAL_FAILURE"
        severity = "FAIL"
        reason = f"Operational state is '{op_status}'."
    elif is_stale and compliance == "In-Sync":
        classification = "FALSE_GREEN_STALE_INVENTORY"
        severity = "WARN"
        reason = f"NDFC compliance is 'In-Sync' based on stale running inventory (age={inv_age}m > {max_inv_age}m)."
    elif op_status == "Unknown" and compliance == "In-Sync":
        classification = "FALSE_GREEN_MISSING_DATAPLANE"
        severity = "WARN"
        reason = "NDFC compliance is 'In-Sync', but missing dataplane/control-plane probes prevent operational='Healthy'."
    elif any(state_layers[s]["status"] == "Unknown" for s in ("generated", "deployed", "running", "operational")):
        classification = "INSUFFICIENT_EVIDENCE"
        severity = "WARN"
        reason = "One or more state layers lack required telemetry."
    else:
        classification = "CLEAN_IN_SYNC_HEALTHY"
        severity = "PASS"
        reason = "All 5 states (intended, generated, deployed, running, operational) are aligned and Healthy."

    return {
        "item_id": item_id,
        "fabric": fabric,
        "device": device,
        "tenant": tenant,
        "scope": scope,
        "ndfc_compliance": compliance,
        "operational_status": op_status,
        "false_green_in_sync": false_green,
        "false_green_reasons": false_green_reasons,
        "state_layers": state_layers,
        "contradictions": contradictions,
        "classification": classification,
        "severity": severity,
        "reason": reason,
    }


def detect_ndfc_drift(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate 5-state NDFC drift across MSD-EUROFORGE items."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    ndfc_cluster = _require_str(data.get("ndfc_cluster", "ND-CLUSTER-01"), "ndfc_cluster")
    msd_fabric = _require_str(data.get("msd_fabric", "MSD-EUROFORGE"), "msd_fabric")
    max_inv_age = _validate_non_neg_int(data.get("max_inventory_age_minutes", 60), "max_inventory_age_minutes")
    assert max_inv_age is not None

    raw_items = data.get("items")
    if not isinstance(raw_items, list) or not raw_items:
        raise ValueError("'items' must be a non-empty JSON array.")

    results = [_evaluate_item(entry, idx, max_inv_age) for idx, entry in enumerate(raw_items)]

    in_sync_items = [r for r in results if r["ndfc_compliance"] == "In-Sync"]
    healthy_items = [r for r in results if r["operational_status"] == "Healthy"]
    false_green_items = [r for r in results if r["false_green_in_sync"]]

    cause_counts: dict[str, int] = {}
    classification_counts: dict[str, int] = {}
    for r in results:
        c = r["classification"]
        classification_counts[c] = classification_counts.get(c, 0) + 1
        for reason in r["false_green_reasons"]:
            cause_counts[reason] = cause_counts.get(reason, 0) + 1

    fail_count = sum(1 for r in results if r["severity"] == "FAIL")
    warn_count = sum(1 for r in results if r["severity"] == "WARN")
    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-ndfc-drift",
        "simulated_evidence": True,
        "device_tested": 0,
        "ndfc_cluster": ndfc_cluster,
        "msd_fabric": msd_fabric,
        "max_inventory_age_minutes": max_inv_age,
        "status": status,
        "state_model": list(FIVE_STATES),
        "compliance_operational_proof": {
            "compliance_in_sync_count": len(in_sync_items),
            "operational_healthy_count": len(healthy_items),
            "false_green_in_sync_count": len(false_green_items),
            "false_green_item_ids": [r["item_id"] for r in false_green_items],
            "false_green_causes": cause_counts,
            "in_sync_implies_healthy": False if false_green_items else None,
            "note": (
                "Counterexamples prove compliance == 'In-Sync' does NOT imply operational == 'Healthy'."
                if false_green_items
                else "No counterexamples in this fixture; compliance == 'In-Sync' still requires independent dataplane verification."
            ),
        },
        "summary": {
            "items_evaluated": len(results),
            "fail_items": fail_count,
            "warn_items": warn_count,
            "classification_counts": classification_counts,
        },
        "items": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site NDFC 5-State Drift Detector (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON 5-state NDFC drift fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = detect_ndfc_drift(data)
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
