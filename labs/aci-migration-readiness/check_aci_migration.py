#!/usr/bin/env python3
"""Offline Cisco ACI Migration & Change Readiness Gate (Fail-Closed).

Evaluates ACI migration/change readiness across:
- change_scope (VLAN->ACI, vPC->ACI, VMware VMM, L3Out, Firewall PBR, Maintenance Group)
- target_nodes hardware matrix (CloudScale FX3/FX/EX/GX vs unsupported legacy/non-ACI)
- Mandatory evidence gates:
  1. vlan_and_vpc_mapping (pool non-overlap, LACP vPC parity, STP TCN isolation, BD flood mode)
  2. vmm_integration (vCenter reachability, DVS uplink redundancy, dynamic VLAN headroom, immediacy)
  3. l3out_and_pbr (BGP/OSPF readiness, no 0.0.0.0/0 export trap, PBR IPSLA & symmetric hashing, TCAM)
  4. maintenance_group (GIR/maint group defined, odd/even leaf split, APIC 3-node quorum, zero critical faults)
  5. backup_availability (APIC config export, remote checksum, crypto passphrase escrowed)
  6. rollback_feasibility (modeled independently from backup availability: L2 revert, DVS revert, L3Out withdrawal, time <= window)
- operational_window (optional advisory approval, NOC bridge staffing, minor warnings)

Explicit decisions: GO, HOLD, NO_GO, INSUFFICIENT_EVIDENCE, UNSUPPORTED_MODEL.
NEVER returns GO when mandatory evidence is missing, stale, or contradictory.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

VALID_MIGRATION_TYPES = {
    "vlan_to_aci",
    "vpc_to_aci",
    "vmware_vmm",
    "l3out",
    "firewall_pbr",
    "maintenance_group",
}

MODEL_MATRIX: dict[str, dict[str, Any]] = {
    "N9K-C93180YC-FX3": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C93180YC-FX": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C93180YC-EX": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C9336C-FX2": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C9364C-GX": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C9332C": {"family": "Nexus 9000 CloudScale", "aci_supported": True},
    "N9K-C9508": {"family": "Nexus 9500 Spine", "aci_supported": True},
    "N9K-C9504": {"family": "Nexus 9500 Spine", "aci_supported": True},
    "N9K-C9396PX": {"family": "Nexus 9000 Gen1", "aci_supported": False},
    "N9K-C9372PX": {"family": "Nexus 9000 Gen1", "aci_supported": False},
    "N3K-C3064PQ": {"family": "Nexus 3000", "aci_supported": False},
    "C9300-48T": {"family": "Catalyst 9300", "aci_supported": False},
}

MANDATORY_GATES: tuple[str, ...] = (
    "vlan_and_vpc_mapping",
    "vmm_integration",
    "l3out_and_pbr",
    "maintenance_group",
    "backup_availability",
    "rollback_feasibility",
)


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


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


def _check_change_scope(scope: Any) -> dict[str, Any]:
    if not isinstance(scope, dict):
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "classification": "MISSING_EVIDENCE",
            "reasons": ["'change_scope' object is missing."],
        }
    missing = _require_fields(scope, ("migration_type", "fabric", "change_ticket"))
    nodes = scope.get("target_nodes")
    if missing or not isinstance(nodes, list) or not nodes:
        reasons = []
        if missing:
            reasons.append(f"change_scope missing fields: {', '.join(missing)}.")
        if not isinstance(nodes, list) or not nodes:
            reasons.append("change_scope.target_nodes must be a non-empty list.")
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "classification": "MISSING_EVIDENCE",
            "reasons": reasons,
        }

    m_type = str(scope["migration_type"]).strip().lower()
    if m_type not in VALID_MIGRATION_TYPES:
        raise ValueError(f"Unsupported change_scope.migration_type: {m_type!r}")

    unsupported: list[str] = []
    verified_nodes: list[dict[str, Any]] = []
    for idx, node in enumerate(nodes):
        if not isinstance(node, dict):
            raise ValueError(f"target_nodes[{idx}] must be an object.")
        n_miss = _require_fields(node, ("node_id", "model", "apic_version"))
        if n_miss:
            return {
                "status": "INSUFFICIENT_EVIDENCE",
                "classification": "MISSING_EVIDENCE",
                "reasons": [f"target_nodes[{idx}] missing fields: {', '.join(n_miss)}."],
            }
        model = str(node["model"]).strip()
        meta = MODEL_MATRIX.get(model)
        if meta is None or not meta["aci_supported"]:
            unsupported.append(f"Node {node['node_id']} ({model})")
        else:
            verified_nodes.append(
                {
                    "node_id": node["node_id"],
                    "model": model,
                    "family": meta["family"],
                    "apic_version": str(node["apic_version"]).strip(),
                }
            )

    if unsupported:
        return {
            "status": "UNSUPPORTED_MODEL",
            "classification": "UNSUPPORTED_MODEL",
            "migration_type": m_type,
            "reasons": [f"Unsupported or legacy non-ACI hardware detected: {', '.join(unsupported)}."],
        }

    return {
        "status": "PASS",
        "classification": "VERIFIED_SUPPORTED",
        "migration_type": m_type,
        "fabric": str(scope["fabric"]).strip(),
        "change_ticket": str(scope["change_ticket"]).strip(),
        "verified_nodes": verified_nodes,
        "reasons": [],
    }


def _evaluate_gate(
    gate_name: str,
    raw: Any,
    max_age: float,
    max_tcam: float,
    warn_tcam: float,
) -> dict[str, Any]:
    if raw is None or not isinstance(raw, dict):
        return {
            "gate": gate_name,
            "outcome": "INSUFFICIENT_EVIDENCE",
            "classification": "MISSING_EVIDENCE",
            "reasons": [f"Mandatory evidence '{gate_name}' is missing or null."],
        }

    reasons: list[str] = []
    classifications: list[str] = []

    stale_cls, stale_msg = _check_freshness(raw, max_age)
    if stale_cls and stale_msg:
        classifications.append(stale_cls)
        reasons.append(stale_msg)

    if gate_name == "vlan_and_vpc_mapping":
        req = ("vlan_pool_non_overlapping", "vpc_lacp_consistent", "stp_tcn_isolation_verified", "bridge_domain_flood_mode")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            pool_ok = raw["vlan_pool_non_overlapping"]
            vpc_ok = raw["vpc_lacp_consistent"]
            stp_ok = raw["stp_tcn_isolation_verified"]
            flood_mode = str(raw["bridge_domain_flood_mode"]).strip().lower()
            if not all(_is_bool(x) for x in (pool_ok, vpc_ok, stp_ok)):
                raise ValueError("vlan_and_vpc_mapping boolean flags must be booleans.")
            if flood_mode not in {"proxy", "flood"}:
                raise ValueError("bridge_domain_flood_mode must be 'proxy' or 'flood'.")
            if not (pool_ok and vpc_ok and stp_ok):
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"VLAN/vPC mapping gate failed (pool_non_overlapping={pool_ok}, vpc_lacp={vpc_ok}, stp_tcn_isolation={stp_ok})."
                )
            elif flood_mode == "flood":
                classifications.append("HOLD_CONDITION")
                reasons.append("Bridge domain unknown-unicast mode is 'flood' instead of 'proxy'; confirm migration flood profile.")

    elif gate_name == "vmm_integration":
        req = ("vcenter_reachable", "dvs_uplinks_redundant", "dynamic_vlan_pool_free_pct", "vmm_resolution_immediacy")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            vc = raw["vcenter_reachable"]
            dvs = raw["dvs_uplinks_redundant"]
            free_pct = raw["dynamic_vlan_pool_free_pct"]
            imm = str(raw["vmm_resolution_immediacy"]).strip().lower()
            if not _is_bool(vc) or not _is_bool(dvs):
                raise ValueError("vmm_integration booleans invalid.")
            if not _is_number(free_pct) or free_pct < 0 or free_pct > 100:
                raise ValueError("dynamic_vlan_pool_free_pct must be between 0 and 100.")
            if imm not in {"immediate", "pre-provision", "on-demand"}:
                raise ValueError("vmm_resolution_immediacy must be immediate, pre-provision, or on-demand.")
            if not vc or not dvs or float(free_pct) < 10.0:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"VMM integration failed (vcenter={vc}, dvs_redundant={dvs}, dynamic_pool_free={free_pct}%)."
                )
            elif imm == "on-demand":
                classifications.append("HOLD_CONDITION")
                reasons.append("VMM resolution immediacy is 'on-demand'; pre-provision or immediate recommended before cutover.")

    elif gate_name == "l3out_and_pbr":
        req = (
            "bgp_ospf_peering_ready",
            "no_default_route_export_trap",
            "pbr_service_graph_ipsla_up",
            "pbr_symmetric_hashing_verified",
            "tcam_projected_utilization_pct",
        )
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            peer = raw["bgp_ospf_peering_ready"]
            no_trap = raw["no_default_route_export_trap"]
            ipsla = raw["pbr_service_graph_ipsla_up"]
            sym = raw["pbr_symmetric_hashing_verified"]
            tcam = raw["tcam_projected_utilization_pct"]
            if not all(_is_bool(x) for x in (peer, no_trap, ipsla, sym)):
                raise ValueError("l3out_and_pbr boolean flags invalid.")
            if not _is_number(tcam) or tcam < 0 or tcam > 150:
                raise ValueError("tcam_projected_utilization_pct must be between 0 and 150.")
            if not (peer and no_trap and ipsla and sym) or float(tcam) > max_tcam or float(tcam) > 100.0:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"L3Out/PBR gate failed (peering={peer}, no_default_trap={no_trap}, ipsla={ipsla}, "
                    f"pbr_sym_hash={sym}, tcam={tcam}% > {max_tcam}% max)."
                )
            elif float(tcam) >= warn_tcam:
                classifications.append("HOLD_CONDITION")
                reasons.append(f"Projected leaf TCAM utilization {tcam}% is in warning band [{warn_tcam}%, {max_tcam}%].")

    elif gate_name == "maintenance_group":
        req = ("gir_or_maint_group_defined", "odd_even_leaf_split_verified", "apic_quorum_healthy", "active_critical_faults")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            mg = raw["gir_or_maint_group_defined"]
            split = raw["odd_even_leaf_split_verified"]
            quorum = raw["apic_quorum_healthy"]
            crit = raw["active_critical_faults"]
            if not all(_is_bool(x) for x in (mg, split, quorum)):
                raise ValueError("maintenance_group boolean flags invalid.")
            if not _is_int(crit) or crit < 0:
                raise ValueError("active_critical_faults must be non-negative int.")
            if not (mg and split and quorum) or crit > 0:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Maintenance group gate failed (maint_group={mg}, odd_even_split={split}, "
                    f"apic_quorum={quorum}, active_critical_faults={crit})."
                )

    elif gate_name == "backup_availability":
        req = ("apic_config_export_created", "remote_snapshot_checksum_verified", "crypto_passphrase_escrowed", "backup_available")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            exp, csum, esc, avail = (
                raw["apic_config_export_created"],
                raw["remote_snapshot_checksum_verified"],
                raw["crypto_passphrase_escrowed"],
                raw["backup_available"],
            )
            if not all(_is_bool(x) for x in (exp, csum, esc, avail)):
                raise ValueError("backup_availability boolean flags invalid.")
            incomplete = not (exp and csum and esc)
            if avail and incomplete:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: backup_available=true while export={exp}, checksum={csum}, passphrase_escrowed={esc}."
                )
            elif not avail or incomplete:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Backup availability failed (available={avail}, export={exp}, checksum={csum}, escrow={esc})."
                )

    elif gate_name == "rollback_feasibility":
        req = (
            "rollback_feasible",
            "l2_vlan_reversion_window_verified",
            "dvs_portgroup_revert_tested",
            "l3out_route_withdrawal_pre_staged",
            "estimated_rollback_minutes",
            "max_window_minutes",
        )
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            rb_ok = raw["rollback_feasible"]
            l2_rev = raw["l2_vlan_reversion_window_verified"]
            dvs_rev = raw["dvs_portgroup_revert_tested"]
            l3_rev = raw["l3out_route_withdrawal_pre_staged"]
            est_m = raw["estimated_rollback_minutes"]
            max_m = raw["max_window_minutes"]
            if not all(_is_bool(x) for x in (rb_ok, l2_rev, dvs_rev, l3_rev)):
                raise ValueError("rollback_feasibility boolean flags invalid.")
            if not _is_number(est_m) or est_m <= 0 or not _is_number(max_m) or max_m <= 0:
                raise ValueError("estimated_rollback_minutes and max_window_minutes must be > 0.")
            bad_rb = (not (l2_rev and dvs_rev and l3_rev)) or (float(est_m) > float(max_m))
            if rb_ok and bad_rb:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: rollback_feasible=true while l2_rev={l2_rev}, dvs_rev={dvs_rev}, "
                    f"l3_rev={l3_rev}, est={est_m}m vs window={max_m}m."
                )
            elif not rb_ok or bad_rb:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Rollback feasibility failed independently of backups (feasible={rb_ok}, l2_rev={l2_rev}, "
                    f"dvs_rev={dvs_rev}, l3_rev={l3_rev}, est={est_m}m vs max={max_m}m)."
                )

    if not reasons:
        return {
            "gate": gate_name,
            "outcome": "PASS",
            "classification": "VERIFIED_FRESH",
            "reasons": [],
        }

    for prio, outcome in (
        ("CONTRADICTORY_EVIDENCE", "NO_GO"),
        ("FAILED_GATE", "NO_GO"),
        ("STALE_EVIDENCE", "INSUFFICIENT_EVIDENCE"),
        ("MISSING_EVIDENCE", "INSUFFICIENT_EVIDENCE"),
        ("HOLD_CONDITION", "HOLD"),
    ):
        if prio in classifications:
            return {
                "gate": gate_name,
                "outcome": outcome,
                "classification": prio,
                "reasons": reasons,
            }

    return {
        "gate": gate_name,
        "outcome": "NO_GO",
        "classification": "FAILED_GATE",
        "reasons": reasons,
    }


def _evaluate_operational_window(raw: Any, max_age: float) -> dict[str, Any] | None:
    if raw is None:
        return None
    if not isinstance(raw, dict):
        raise ValueError("'operational_window' must be an object if provided.")

    stale_cls, stale_msg = _check_freshness(raw, max_age)
    if stale_cls and stale_msg:
        return {
            "gate": "operational_window",
            "outcome": "INSUFFICIENT_EVIDENCE",
            "classification": stale_cls,
            "reasons": [stale_msg],
        }

    approved = raw.get("window_approved")
    noc = raw.get("noc_bridge_staffed")
    minor = raw.get("minor_warnings", 0)
    if not _is_bool(approved) or not _is_bool(noc):
        raise ValueError("operational_window booleans invalid.")
    if not _is_int(minor) or minor < 0:
        raise ValueError("operational_window.minor_warnings must be non-negative int.")

    reasons: list[str] = []
    if not approved:
        reasons.append("Migration change window is not approved.")
    if not noc:
        reasons.append("NOC / VMware / Firewall bridge staffing is not confirmed.")
    if minor > 0:
        reasons.append(f"{minor} minor pre-migration warning(s) require acknowledgement.")

    return {
        "gate": "operational_window",
        "outcome": "HOLD" if reasons else "PASS",
        "classification": "HOLD_CONDITION" if reasons else "VERIFIED_FRESH",
        "reasons": reasons,
    }


def check_aci_migration(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate ACI migration readiness with fail-closed gates and separate backup/rollback checks."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be an object if provided.")

    max_age = policy.get("max_evidence_age_minutes", 60)
    max_tcam = policy.get("max_tcam_utilization_pct", 80.0)
    warn_tcam = policy.get("warn_tcam_utilization_pct", 70.0)
    if not _is_number(max_age) or max_age <= 0:
        raise ValueError("policy.max_evidence_age_minutes must be > 0.")
    if not _is_number(max_tcam) or not _is_number(warn_tcam) or warn_tcam <= 0 or warn_tcam > max_tcam or max_tcam > 100:
        raise ValueError("policy TCAM thresholds invalid (require 0 < warn <= max <= 100).")

    scope_res = _check_change_scope(data.get("change_scope"))
    evidence = data.get("evidence")
    if evidence is None:
        evidence = {}
    if not isinstance(evidence, dict):
        raise ValueError("'evidence' must be a JSON object.")

    evaluated = [
        _evaluate_gate(name, evidence.get(name), float(max_age), float(max_tcam), float(warn_tcam))
        for name in MANDATORY_GATES
    ]

    # Cross-gate semantic contradiction check: rollback cannot be feasible if backup itself is unavailable
    by_gate = {g["gate"]: g for g in evaluated}
    backup_gate = by_gate["backup_availability"]
    rollback_gate = by_gate["rollback_feasibility"]
    raw_rb = evidence.get("rollback_feasibility")
    if (
        isinstance(raw_rb, dict)
        and raw_rb.get("rollback_feasible") is True
        and backup_gate["outcome"] == "NO_GO"
    ):
        rollback_gate["outcome"] = "NO_GO"
        rollback_gate["classification"] = "CONTRADICTORY_EVIDENCE"
        rollback_gate["reasons"].append(
            f"Contradiction: rollback_feasible=true cannot hold while backup_availability is {backup_gate['outcome']}."
        )

    op_res = _evaluate_operational_window(data.get("operational_window"), float(max_age))
    if op_res is not None:
        evaluated.append(op_res)

    outcomes = {g["outcome"] for g in evaluated}
    if scope_res["status"] == "UNSUPPORTED_MODEL":
        decision = "UNSUPPORTED_MODEL"
    elif "NO_GO" in outcomes:
        decision = "NO_GO"
    elif scope_res["status"] == "INSUFFICIENT_EVIDENCE" or "INSUFFICIENT_EVIDENCE" in outcomes:
        decision = "INSUFFICIENT_EVIDENCE"
    elif "HOLD" in outcomes:
        decision = "HOLD"
    else:
        decision = "GO"

    blockers = (
        [{"source": "change_scope", "classification": scope_res["classification"], "reasons": scope_res["reasons"]}]
        if scope_res["reasons"]
        else []
    )
    for g in evaluated:
        if g["reasons"]:
            blockers.append({"source": g["gate"], "classification": g["classification"], "reasons": g["reasons"]})

    return {
        "tool": "aci-migration-readiness",
        "simulated_evidence": True,
        "device_tested": 0,
        "decision": decision,
        "safe_to_proceed": decision == "GO",
        "backup_available": backup_gate["outcome"] == "PASS",
        "rollback_feasible": rollback_gate["outcome"] == "PASS",
        "change_scope": scope_res,
        "summary": {
            "mandatory_gates_total": len(MANDATORY_GATES),
            "mandatory_gates_passed": sum(1 for g in evaluated if g["gate"] in MANDATORY_GATES and g["outcome"] == "PASS"),
            "blocking_sources": [b["source"] for b in blockers],
        },
        "blockers": blockers,
        "gates": evaluated,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI Migration Readiness Gate")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON migration readiness fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_aci_migration(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"decision": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["decision"] == "GO" else 2


if __name__ == "__main__":
    raise SystemExit(main())
