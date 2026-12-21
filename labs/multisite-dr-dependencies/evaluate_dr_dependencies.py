#!/usr/bin/env python3
"""Offline Multi-Site DR Cross-Domain Dependency Evaluator.

Models end-to-end Disaster Recovery (DR) failover readiness across 6 coupled layers:
1. network
2. stateful_firewall
3. storage_replication
4. db_readiness
5. app_validation
6. dns_gslb

Proves fail-closed dependency gating: network UP alone yields HOLD or BLOCKED
whenever storage, DB, stateful firewall, DNS/GSLB, or app validation fails or
lacks fresh, non-contradictory evidence.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

DEPENDENCY_ORDER: tuple[str, ...] = (
    "network",
    "stateful_firewall",
    "storage_replication",
    "db_readiness",
    "app_validation",
    "dns_gslb",
)


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_number(val: Any) -> bool:
    return isinstance(val, (int, float)) and not isinstance(val, bool)


def _require_fields(obj: dict[str, Any], keys: tuple[str, ...]) -> list[str]:
    missing: list[str] = []
    for k in keys:
        val = obj.get(k)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(k)
    return missing


def _check_freshness(obj: dict[str, Any], max_age: float) -> tuple[str | None, str | None]:
    age = obj.get("evidence_age_minutes")
    if age is None:
        return "MISSING_EVIDENCE", "Missing required 'evidence_age_minutes'."
    if not _is_number(age) or age < 0:
        raise ValueError(f"'evidence_age_minutes' must be a non-negative number (got {age!r}).")
    if float(age) > max_age:
        return "STALE_EVIDENCE", f"Evidence age {age}m exceeds max allowed {max_age}m."
    return None, None


def _evaluate_layer(layer: str, raw: Any, max_age: float) -> dict[str, Any]:
    if raw is None or not isinstance(raw, dict):
        return {
            "layer": layer,
            "state": "HOLD",
            "classification": "MISSING_EVIDENCE",
            "reasons": [f"Dependency layer '{layer}' evidence is missing or null."],
        }

    reasons: list[str] = []
    classifications: list[str] = []

    stale_cls, stale_msg = _check_freshness(raw, max_age)
    if stale_cls and stale_msg:
        classifications.append(stale_cls)
        reasons.append(stale_msg)

    if layer == "network":
        req = ("status", "bgp_evpn_sessions_up", "dci_rtt_ms", "max_dci_rtt_ms", "packet_loss_pct", "max_packet_loss_pct")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            st = str(raw["status"]).strip().upper()
            if st not in {"UP", "DEGRADED", "DOWN"}:
                raise ValueError(f"network.status '{st}' invalid.")
            evpn = raw["bgp_evpn_sessions_up"]
            rtt, max_rtt = raw["dci_rtt_ms"], raw["max_dci_rtt_ms"]
            loss, max_loss = raw["packet_loss_pct"], raw["max_packet_loss_pct"]
            if not _is_bool(evpn):
                raise ValueError("network.bgp_evpn_sessions_up must be boolean.")
            for k, v in (("dci_rtt_ms", rtt), ("max_dci_rtt_ms", max_rtt), ("packet_loss_pct", loss), ("max_packet_loss_pct", max_loss)):
                if not _is_number(v) or v < 0:
                    raise ValueError(f"network.{k} must be non-negative number.")
            sla_bad = not evpn or float(rtt) > float(max_rtt) or float(loss) > float(max_loss)
            if st == "UP" and sla_bad:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: network.status=UP while evpn_up={evpn}, rtt={rtt}/{max_rtt}ms, loss={loss}/{max_loss}%."
                )
            elif st == "DOWN" or sla_bad:
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(f"Network transport unhealthy (status={st}, evpn_up={evpn}, rtt={rtt}ms, loss={loss}%).")
            elif st == "DEGRADED":
                classifications.append("DEGRADED_DEPENDENCY")
                reasons.append("Network transport reports DEGRADED state.")

    elif layer == "stateful_firewall":
        req = ("failover_state", "session_table_synced", "nat_policy_parity", "asymmetric_drop_risk")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            fw_st = str(raw["failover_state"]).strip().upper()
            if fw_st not in {"ACTIVE_STANDBY_READY", "SYNCING", "FAILED"}:
                raise ValueError(f"stateful_firewall.failover_state '{fw_st}' invalid.")
            sess = raw["session_table_synced"]
            nat = raw["nat_policy_parity"]
            asym = raw["asymmetric_drop_risk"]
            if not all(_is_bool(x) for x in (sess, nat, asym)):
                raise ValueError("stateful_firewall boolean flags invalid.")
            if fw_st == "ACTIVE_STANDBY_READY" and (not sess or not nat or asym):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: failover_state=ACTIVE_STANDBY_READY while session_synced={sess}, nat_parity={nat}, asymmetric_drop_risk={asym}."
                )
            elif fw_st == "FAILED" or not nat or asym:
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(f"Firewall failover blocked (state={fw_st}, nat_parity={nat}, asymmetric_drop_risk={asym}).")
            elif fw_st == "SYNCING" or not sess:
                classifications.append("DEGRADED_DEPENDENCY")
                reasons.append(f"Firewall state table not ready (state={fw_st}, session_table_synced={sess}).")

    elif layer == "storage_replication":
        req = ("mode", "replication_state", "rpo_lag_seconds", "max_allowed_lag_seconds", "split_brain_detected", "dr_volume_writable")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            mode = str(raw["mode"]).strip().lower()
            rep_st = str(raw["replication_state"]).strip().upper()
            if mode not in {"sync", "async"}:
                raise ValueError(f"storage_replication.mode '{mode}' invalid.")
            if rep_st not in {"IN_SYNC", "RESYNCING", "BROKEN"}:
                raise ValueError(f"storage_replication.replication_state '{rep_st}' invalid.")
            lag, max_lag = raw["rpo_lag_seconds"], raw["max_allowed_lag_seconds"]
            split = raw["split_brain_detected"]
            writable = raw["dr_volume_writable"]
            if not _is_number(lag) or lag < 0 or not _is_number(max_lag) or max_lag < 0:
                raise ValueError("storage_replication lag fields must be non-negative numbers.")
            if not _is_bool(split) or not _is_bool(writable):
                raise ValueError("storage_replication boolean flags invalid.")
            if rep_st == "IN_SYNC" and (split or not writable or float(lag) > float(max_lag)):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: replication_state=IN_SYNC while split_brain={split}, writable={writable}, lag={lag}/{max_lag}s."
                )
            elif rep_st == "BROKEN" or split or not writable or float(lag) > float(max_lag):
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(
                    f"Storage replication cannot support DR cutover (state={rep_st}, lag={lag}/{max_lag}s, split_brain={split}, writable={writable})."
                )
            elif rep_st == "RESYNCING":
                classifications.append("DEGRADED_DEPENDENCY")
                reasons.append("Storage replication is currently RESYNCING.")

    elif layer == "db_readiness":
        req = ("cluster_role", "redo_apply_lag_seconds", "max_redo_lag_seconds", "quorum_healthy", "backup_consistent")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            role = str(raw["cluster_role"]).strip().upper()
            if role not in {"STANDBY_READY", "PROMOTABLE", "LAGGING", "DOWN"}:
                raise ValueError(f"db_readiness.cluster_role '{role}' invalid.")
            lag, max_lag = raw["redo_apply_lag_seconds"], raw["max_redo_lag_seconds"]
            quorum = raw["quorum_healthy"]
            bkp = raw["backup_consistent"]
            if not _is_number(lag) or lag < 0 or not _is_number(max_lag) or max_lag < 0:
                raise ValueError("db_readiness redo lag fields must be non-negative numbers.")
            if not _is_bool(quorum) or not _is_bool(bkp):
                raise ValueError("db_readiness boolean flags invalid.")
            if role in {"STANDBY_READY", "PROMOTABLE"} and (not quorum or not bkp or float(lag) > float(max_lag)):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: cluster_role={role} while quorum_healthy={quorum}, backup_consistent={bkp}, redo_lag={lag}/{max_lag}s."
                )
            elif role == "DOWN" or not quorum or not bkp or float(lag) > float(max_lag):
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(
                    f"Database DR standby not promotable (role={role}, quorum={quorum}, backup_consistent={bkp}, redo_lag={lag}/{max_lag}s)."
                )
            elif role == "LAGGING":
                classifications.append("DEGRADED_DEPENDENCY")
                reasons.append("Database standby is LAGGING behind primary.")

    elif layer == "app_validation":
        req = ("canary_probes_passed", "synthetic_tx_success_pct", "min_tx_success_pct", "secret_kms_reachable")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            canary = raw["canary_probes_passed"]
            tx_pct, min_pct = raw["synthetic_tx_success_pct"], raw["min_tx_success_pct"]
            kms = raw["secret_kms_reachable"]
            if not _is_bool(canary) or not _is_bool(kms):
                raise ValueError("app_validation boolean flags invalid.")
            if not _is_number(tx_pct) or not _is_number(min_pct) or tx_pct < 0 or tx_pct > 100 or min_pct < 0 or min_pct > 100:
                raise ValueError("app_validation success percentages must be in [0, 100].")
            if canary and (not kms or float(tx_pct) < float(min_pct)):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: canary_probes_passed=true while kms_reachable={kms}, tx_success={tx_pct}% < {min_pct}%."
                )
            elif not canary or not kms or float(tx_pct) < float(min_pct):
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(
                    f"Application validation failed (canary={canary}, kms={kms}, tx_success={tx_pct}%/{min_pct}%)."
                )

    elif layer == "dns_gslb":
        req = ("gslb_pool_status", "health_monitors_passing", "ttl_seconds", "max_ttl_seconds", "authoritative_records_synced")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            pool_st = str(raw["gslb_pool_status"]).strip().upper()
            if pool_st not in {"HEALTHY", "DEGRADED", "FAILED"}:
                raise ValueError(f"dns_gslb.gslb_pool_status '{pool_st}' invalid.")
            hm = raw["health_monitors_passing"]
            ttl, max_ttl = raw["ttl_seconds"], raw["max_ttl_seconds"]
            synced = raw["authoritative_records_synced"]
            if not _is_bool(hm) or not _is_bool(synced):
                raise ValueError("dns_gslb boolean flags invalid.")
            if not _is_number(ttl) or ttl < 0 or not _is_number(max_ttl) or max_ttl < 0:
                raise ValueError("dns_gslb TTL values must be non-negative numbers.")
            if pool_st == "HEALTHY" and (not hm or not synced or float(ttl) > float(max_ttl)):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: gslb_pool_status=HEALTHY while health_monitors={hm}, synced={synced}, ttl={ttl}/{max_ttl}s."
                )
            elif pool_st == "FAILED" or not hm or not synced or float(ttl) > float(max_ttl):
                classifications.append("FAILED_DEPENDENCY")
                reasons.append(
                    f"DNS/GSLB traffic steering blocked (pool={pool_st}, monitors={hm}, synced={synced}, ttl={ttl}/{max_ttl}s)."
                )
            elif pool_st == "DEGRADED":
                classifications.append("DEGRADED_DEPENDENCY")
                reasons.append("GSLB pool reports DEGRADED state.")

    if not reasons:
        return {
            "layer": layer,
            "state": "PASS",
            "classification": "VERIFIED_READY",
            "reasons": [],
        }

    for prio, state in (
        ("CONTRADICTORY_EVIDENCE", "BLOCKED"),
        ("FAILED_DEPENDENCY", "BLOCKED"),
        ("STALE_EVIDENCE", "HOLD"),
        ("MISSING_EVIDENCE", "HOLD"),
        ("DEGRADED_DEPENDENCY", "HOLD"),
    ):
        if prio in classifications:
            return {
                "layer": layer,
                "state": state,
                "classification": prio,
                "reasons": reasons,
            }

    return {
        "layer": layer,
        "state": "BLOCKED",
        "classification": "FAILED_DEPENDENCY",
        "reasons": reasons,
    }


def evaluate_dr_dependencies(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate 6-layer multi-site DR dependencies and detect network-UP-only illusions."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object if provided.")
    max_age = policy.get("max_evidence_age_minutes", 30)
    if not _is_number(max_age) or max_age <= 0:
        raise ValueError("policy.max_evidence_age_minutes must be > 0.")

    deps = data.get("dependencies")
    if not isinstance(deps, dict):
        raise ValueError("'dependencies' must be a JSON object.")

    evaluated = [_evaluate_layer(layer, deps.get(layer), float(max_age)) for layer in DEPENDENCY_ORDER]
    by_layer = {item["layer"]: item for item in evaluated}

    states = {item["state"] for item in evaluated}
    if "BLOCKED" in states:
        decision = "BLOCKED"
    elif "HOLD" in states:
        decision = "HOLD"
    else:
        decision = "READY"

    net_item = by_layer["network"]
    network_up = net_item["state"] == "PASS"
    non_net_blockers = [item["layer"] for item in evaluated if item["layer"] != "network" and item["state"] != "PASS"]
    network_up_only_illusion = network_up and decision in {"HOLD", "BLOCKED"}

    illusion_note = (
        f"Network transport is UP/PASS, but DR cutover is {decision} because non-network dependencies "
        f"({', '.join(non_net_blockers)}) failed, degraded, or lack fresh evidence."
        if network_up_only_illusion
        else (
            "All 6 DR dependency layers are verified READY."
            if decision == "READY"
            else "Network layer itself is not verified PASS."
        )
    )

    return {
        "tool": "multisite-dr-dependencies",
        "simulated_evidence": True,
        "device_tested": 0,
        "dr_plan_id": str(data.get("dr_plan_id", "DR-FAILOVER-PLAN")).strip() or "DR-FAILOVER-PLAN",
        "decision": decision,
        "safe_to_failover": decision == "READY",
        "network_up": network_up,
        "network_up_only_illusion": network_up_only_illusion,
        "illusion_explanation": illusion_note,
        "summary": {
            "total_layers": len(DEPENDENCY_ORDER),
            "ready_layers": sum(1 for item in evaluated if item["state"] == "PASS"),
            "hold_layers": [item["layer"] for item in evaluated if item["state"] == "HOLD"],
            "blocked_layers": [item["layer"] for item in evaluated if item["state"] == "BLOCKED"],
        },
        "layers": evaluated,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site DR Cross-Domain Dependency Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON DR dependency snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_dr_dependencies(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"decision": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["decision"] == "READY" else 2


if __name__ == "__main__":
    raise SystemExit(main())
