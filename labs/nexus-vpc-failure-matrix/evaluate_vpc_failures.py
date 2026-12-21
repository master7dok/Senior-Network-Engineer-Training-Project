#!/usr/bin/env python3
"""Offline Stateful Cisco Nexus vPC Failure Matrix Evaluator.

Models deterministic and conditional vPC failure outcomes across:
- failure_order: NONE, PEERLINK_DOWN_ONLY, KEEPALIVE_DOWN_ONLY,
  KEEPALIVE_THEN_PEERLINK (dual-active split-brain),
  PEERLINK_THEN_KEEPALIVE, PEER_RELOAD, COLD_BOOT_ISOLATED
- orphan_port_suspend (`vpc orphan-port suspend`)
- auto_recovery & auto_recovery_reload_delay_sec
- delay_restore_sec

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

VALID_FAILURE_ORDERS = {
    "NONE",
    "PEERLINK_DOWN_ONLY",
    "KEEPALIVE_DOWN_ONLY",
    "KEEPALIVE_THEN_PEERLINK",
    "PEERLINK_THEN_KEEPALIVE",
    "PEER_RELOAD",
    "COLD_BOOT_ISOLATED",
}
VALID_PEERS = {"primary", "secondary"}


def _require_bool(val: Any, field: str, ctx: str) -> bool:
    if not isinstance(val, bool):
        raise ValueError(f"Field '{field}' in {ctx} must be a JSON boolean, got {type(val).__name__}.")
    return val


def _require_int(val: Any, field: str, ctx: str, *, min_val: int = 0) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise ValueError(f"Field '{field}' in {ctx} must be an integer, got {type(val).__name__}.")
    if val < min_val:
        raise ValueError(f"Field '{field}' in {ctx} must be >= {min_val}.")
    return val


def _validate_state_consistency(
    failure_order: str,
    peerlink_up: bool | None,
    keepalive_up: bool | None,
    ctx: str,
) -> None:
    if failure_order == "NONE":
        if peerlink_up is False or keepalive_up is False:
            raise ValueError(f"Contradictory state in {ctx}: failure_order='NONE' requires peerlink_up and keepalive_up not false.")
    elif failure_order == "PEERLINK_DOWN_ONLY":
        if peerlink_up is True or keepalive_up is False:
            raise ValueError(f"Contradictory state in {ctx}: 'PEERLINK_DOWN_ONLY' requires peerlink_up=false and keepalive_up=true.")
    elif failure_order == "KEEPALIVE_DOWN_ONLY":
        if keepalive_up is True or peerlink_up is False:
            raise ValueError(f"Contradictory state in {ctx}: 'KEEPALIVE_DOWN_ONLY' requires keepalive_up=false and peerlink_up=true.")
    elif failure_order in ("KEEPALIVE_THEN_PEERLINK", "PEERLINK_THEN_KEEPALIVE", "COLD_BOOT_ISOLATED"):
        if peerlink_up is True or keepalive_up is True:
            raise ValueError(f"Contradictory state in {ctx}: '{failure_order}' requires both peerlink_up and keepalive_up false when specified.")


def evaluate_scenario(scenario: dict[str, Any], index: int) -> dict[str, Any]:
    """Evaluate a single stateful vPC failure scenario."""
    if not isinstance(scenario, dict):
        raise ValueError(f"Scenario at index {index} must be a JSON object.")
    scenario_id = str(scenario.get("scenario_id", "")).strip()
    if not scenario_id:
        raise ValueError(f"Scenario at index {index} is missing non-empty 'scenario_id'.")
    ctx = f"scenario '{scenario_id}'"

    if "failure_order" not in scenario:
        raise ValueError(f"Missing required field 'failure_order' in {ctx}.")
    failure_order = str(scenario["failure_order"]).strip().upper()
    if failure_order not in VALID_FAILURE_ORDERS:
        raise ValueError(f"Invalid failure_order '{failure_order}' in {ctx}; expected one of {sorted(VALID_FAILURE_ORDERS)}.")

    peerlink_up = _require_bool(scenario["peerlink_up"], "peerlink_up", ctx) if "peerlink_up" in scenario else None
    keepalive_up = _require_bool(scenario["keepalive_up"], "keepalive_up", ctx) if "keepalive_up" in scenario else None
    _validate_state_consistency(failure_order, peerlink_up, keepalive_up, ctx)

    orphan_ports_present = _require_bool(scenario.get("orphan_ports_present", False), "orphan_ports_present", ctx)
    orphan_port_suspend = _require_bool(scenario.get("orphan_port_suspend", False), "orphan_port_suspend", ctx)
    auto_recovery = _require_bool(scenario.get("auto_recovery", True), "auto_recovery", ctx)
    auto_recovery_delay = _require_int(
        scenario.get("auto_recovery_reload_delay_sec", 240),
        "auto_recovery_reload_delay_sec",
        ctx,
        min_val=1,
    )
    delay_restore_sec = _require_int(scenario.get("delay_restore_sec", 30), "delay_restore_sec", ctx, min_val=0)

    reloaded_peer: str | None = None
    if failure_order == "PEER_RELOAD":
        if "reloaded_peer" not in scenario:
            raise ValueError(f"Missing 'reloaded_peer' ('primary'|'secondary') for PEER_RELOAD in {ctx}.")
        reloaded_peer = str(scenario["reloaded_peer"]).strip().lower()
        if reloaded_peer not in VALID_PEERS:
            raise ValueError(f"Invalid reloaded_peer '{reloaded_peer}' in {ctx}; expected 'primary' or 'secondary'.")

    conditions: list[str] = []
    recovery_actions: list[str] = []
    dual_active_risk = False
    orphan_impact = "NONE"

    if failure_order == "NONE":
        verdict_type = "DETERMINISTIC"
        severity = "LOW"
        outcome_code = "HEALTHY_STEADY_STATE"
        primary_state = "UP"
        secondary_state = "UP"
        if delay_restore_sec == 0:
            severity = "MEDIUM"
            conditions.append("delay_restore_sec is 0: future peer reload recovery may bring vPCs up before L3 routing converges.")
        if orphan_ports_present and not orphan_port_suspend:
            severity = "MEDIUM"
            orphan_impact = "UNPROTECTED_ON_FUTURE_PEERLINK_FAIL"
            conditions.append("Orphan ports lack 'vpc orphan-port suspend'; future Peer-Link failure risks silent blackholing on Secondary.")
        recovery_actions.append("No immediate recovery needed; maintain 'show vpc' and 'show vpc peer-keepalive' baseline monitoring.")

    elif failure_order == "PEERLINK_DOWN_ONLY":
        verdict_type = "DETERMINISTIC"
        outcome_code = "SECONDARY_VPCS_SUSPENDED_PRIMARY_ACTIVE"
        primary_state = "UP"
        secondary_state = "SUSPENDED"
        if orphan_ports_present and not orphan_port_suspend:
            severity = "HIGH"
            orphan_impact = "BLACKHOLE_RISK"
            conditions.append("Orphan ports on Secondary stay UP while Secondary vPCs and SVIs are suspended, blackholing traffic hashed to Secondary.")
        else:
            severity = "MEDIUM"
            orphan_impact = "PROTECTED_BY_ORPHAN_SUSPEND" if orphan_ports_present else "NONE"
        recovery_actions = [
            "Verify Peer-Keepalive remains Alive on both peers via OOB console ('show vpc peer-keepalive').",
            "Inspect physical/transceiver health on Peer-Link member ports ('show interface status', 'show port-channel summary').",
            "Restore Peer-Link physical connectivity; Secondary waits delay-restore timer before re-enabling vPC ports.",
        ]

    elif failure_order == "KEEPALIVE_DOWN_ONLY":
        verdict_type = "DETERMINISTIC"
        severity = "HIGH"
        outcome_code = "NO_FORWARDING_IMPACT_SPLIT_BRAIN_UNPROTECTED"
        primary_state = "UP"
        secondary_state = "UP"
        recovery_actions = [
            "Do NOT disrupt Peer-Link while Peer-Keepalive is down (loss of Peer-Link next will trigger dual-active split-brain).",
            "Restore out-of-band / dedicated VRF Peer-Keepalive L3 reachability ('ping <peer-ip> vrf management') immediately.",
            "Confirm 'show vpc peer-keepalive' reports 'peer is alive' before performing any Peer-Link optics or port maintenance.",
        ]

    elif failure_order == "KEEPALIVE_THEN_PEERLINK":
        verdict_type = "DETERMINISTIC"
        severity = "CRITICAL"
        outcome_code = "DUAL_ACTIVE_SPLIT_BRAIN"
        primary_state = "UP"
        secondary_state = "UP_DUAL_ACTIVE"
        dual_active_risk = True
        orphan_impact = "ASYMMETRIC_SPLIT_BRAIN_FLOODING" if orphan_ports_present else "NONE"
        recovery_actions = [
            "CRITICAL: Both peers are forwarding as Operational Primary (dual-active split-brain); do NOT blindly 'no shutdown' ports or reload both peers simultaneously.",
            "Connect via OOB console to Secondary and verify state ('show vpc brief', 'show vpc role').",
            "Restore Peer-Keepalive path FIRST if possible, or cleanly isolate Secondary vPC/L3 uplinks to stop duplicate MAC/HSRP forwarding.",
            "Restore Peer-Link only after keepalive is healthy or Secondary vPCs are safely isolated, then verify single Primary/Secondary election.",
        ]

    elif failure_order == "PEERLINK_THEN_KEEPALIVE":
        primary_state = "UP"
        if auto_recovery:
            verdict_type = "CONDITIONAL"
            severity = "HIGH"
            outcome_code = "SECONDARY_SUSPENDED_PENDING_AUTO_RECOVERY"
            secondary_state = "CONDITIONAL_UP"
            dual_active_risk = True
            conditions = [
                f"Secondary vPCs are initially SUSPENDED because Peer-Link failed before Keepalive.",
                f"Because auto_recovery=true, after {auto_recovery_delay}s without Peer-Link or Keepalive, Secondary assumes Primary died and brings vPCs UP.",
                "If Primary is actually still alive (pure keepalive + peer-link transport outage), dual-active split-brain occurs on timer expiry.",
            ]
            if auto_recovery_delay < 240:
                conditions.append(f"auto_recovery_reload_delay_sec ({auto_recovery_delay}s) is below NX-OS default 240s, accelerating split-brain risk.")
        else:
            verdict_type = "DETERMINISTIC"
            severity = "MEDIUM"
            outcome_code = "SECONDARY_VPCS_REMAIN_SUSPENDED_NO_SPLIT_BRAIN"
            secondary_state = "SUSPENDED"
        if orphan_ports_present and not orphan_port_suspend:
            orphan_impact = "BLACKHOLE_RISK"
            if severity == "MEDIUM":
                severity = "HIGH"
            conditions.append("Orphan ports on Secondary remain UP while Secondary vPCs are suspended.")
        elif orphan_ports_present:
            orphan_impact = "PROTECTED_BY_ORPHAN_SUSPEND"
        recovery_actions = [
            "Verify via OOB console whether Primary actually crashed or only Peer-Link + Keepalive links failed.",
            "Restore Peer-Keepalive FIRST if Primary is alive so Secondary confirms peer liveness and avoids auto-recovery split-brain.",
            "Restore Peer-Link; verify 'show vpc' consistency and delay-restore completion before confirming full convergence.",
        ]

    elif failure_order == "PEER_RELOAD":
        if reloaded_peer == "secondary":
            primary_state = "UP"
            secondary_state = "RELOADING"
            orphan_impact = "DOWN_DURING_RELOAD" if orphan_ports_present else "NONE"
            if delay_restore_sec == 0:
                verdict_type = "CONDITIONAL"
                severity = "HIGH"
                outcome_code = "SECONDARY_RELOAD_PREMATURE_RESTORE_RISK"
                conditions.append("delay_restore_sec=0 allows Secondary vPC ports to come UP before OSPF/BGP L3 uplinks converge, risking return-path blackhole.")
            else:
                verdict_type = "DETERMINISTIC"
                severity = "LOW"
                outcome_code = "SECONDARY_RELOAD_CONTROLLED_FAILOVER"
            recovery_actions = [
                f"Confirm Primary carries all dual-homed traffic during Secondary reload.",
                f"After Secondary boots, verify Peer-Link and Keepalive recover and delay-restore ({delay_restore_sec}s) holds vPCs until IGP/BGP adjacency is UP.",
            ]
        else:
            # Primary reloads
            primary_state = "RELOADING"
            orphan_impact = "DOWN_DURING_RELOAD" if orphan_ports_present else "NONE"
            if not auto_recovery:
                verdict_type = "CONDITIONAL"
                severity = "HIGH"
                outcome_code = "PRIMARY_RELOAD_SECONDARY_SUSPENSION_RISK"
                secondary_state = "CONDITIONAL_UP"
                conditions = [
                    "If Peer-Link drops marginally before Keepalive during ungraceful Primary crash and auto_recovery=false, Secondary may suspend vPCs until Primary finishes booting.",
                    "When old Primary returns, roles are non-preemptive (old Primary becomes Operational Secondary).",
                ]
            elif delay_restore_sec == 0:
                verdict_type = "CONDITIONAL"
                severity = "HIGH"
                outcome_code = "PRIMARY_RELOAD_PREMATURE_RESTORE_RISK"
                secondary_state = "UP"
                conditions = [
                    "Secondary takes over as Operational Primary; however, delay_restore_sec=0 risks premature vPC bringup when old Primary returns before L3 converges.",
                ]
            else:
                verdict_type = "DETERMINISTIC"
                severity = "MEDIUM"
                outcome_code = "PRIMARY_RELOAD_NON_PREEMPTIVE_FAILOVER"
                secondary_state = "UP"
                conditions = [
                    "vPC operational roles are non-preemptive: Secondary remains Operational Primary after old Primary boots back up.",
                ]
            recovery_actions = [
                "Verify Secondary promoted cleanly to Operational Primary ('show vpc role').",
                f"Wait for old Primary to rejoin as Operational Secondary after delay-restore ({delay_restore_sec}s) and L3 routing convergence.",
            ]

    else:  # COLD_BOOT_ISOLATED
        primary_state = "UNKNOWN_OR_ABSENT"
        if auto_recovery:
            verdict_type = "CONDITIONAL"
            severity = "HIGH"
            outcome_code = "AUTO_RECOVERY_ACTIVATED_AFTER_RELOAD_DELAY"
            secondary_state = "CONDITIONAL_UP"
            dual_active_risk = True
            conditions = [
                f"Isolated booting switch waits {auto_recovery_delay}s with both Peer-Link and Keepalive down, then activates vPCs via auto-recovery.",
                "Safe if the remote peer truly lost power; causes dual-active split-brain if remote peer is running with severed Peer-Link + Keepalive.",
            ]
        else:
            verdict_type = "DETERMINISTIC"
            severity = "MEDIUM"
            outcome_code = "VPCS_HELD_DOWN_UNTIL_PEERLINK_UP"
            secondary_state = "SUSPENDED"
        recovery_actions = [
            "Check physical Peer-Link and Keepalive status on the booting switch before manually overriding vPC state.",
            "Restore Peer-Link and Peer-Keepalive connectivity to allow clean Primary/Secondary election.",
        ]

    return {
        "scenario_id": scenario_id,
        "failure_order": failure_order,
        "verdict_type": verdict_type,
        "severity": severity,
        "outcome_code": outcome_code,
        "primary_vpc_state": primary_state,
        "secondary_vpc_state": secondary_state,
        "dual_active_risk": dual_active_risk,
        "orphan_port_impact": orphan_impact,
        "timers": {
            "auto_recovery": auto_recovery,
            "auto_recovery_reload_delay_sec": auto_recovery_delay,
            "delay_restore_sec": delay_restore_sec,
            "orphan_port_suspend": orphan_port_suspend,
        },
        "conditions": conditions,
        "safe_recovery_actions": recovery_actions,
    }


def evaluate_vpc_failures(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate a matrix of vPC failure scenarios."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    scenarios = data.get("scenarios")
    if not isinstance(scenarios, list) or len(scenarios) == 0:
        raise ValueError("Field 'scenarios' must be a non-empty list.")

    pair_name = str(data.get("vpc_pair_name", "VPC-PAIR")).strip() or "VPC-PAIR"
    results: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    for idx, sc in enumerate(scenarios):
        res = evaluate_scenario(sc, idx)
        if res["scenario_id"] in seen_ids:
            raise ValueError(f"Duplicate scenario_id '{res['scenario_id']}'.")
        seen_ids.add(res["scenario_id"])
        results.append(res)

    severities = {r["severity"] for r in results}
    verdicts = {r["verdict_type"] for r in results}
    if "CRITICAL" in severities:
        overall_status = "CRITICAL"
    elif "CONDITIONAL" in verdicts or "HIGH" in severities or "MEDIUM" in severities:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return {
        "tool": "nexus-vpc-failure-matrix",
        "simulated_evidence": True,
        "device_tested": 0,
        "vpc_pair_name": pair_name,
        "status": overall_status,
        "summary": {
            "total_scenarios": len(results),
            "deterministic_count": sum(1 for r in results if r["verdict_type"] == "DETERMINISTIC"),
            "conditional_count": sum(1 for r in results if r["verdict_type"] == "CONDITIONAL"),
            "dual_active_scenarios": [r["scenario_id"] for r in results if r["dual_active_risk"]],
        },
        "scenarios": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Nexus Stateful vPC Failure Matrix Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON failure matrix input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_vpc_failures(data)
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
