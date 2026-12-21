#!/usr/bin/env python3
"""Offline Brownfield-to-EVPN Migration Readiness & Abort-Gate Engine.

Fail-closed readiness validator across 9 mandatory cutover gates:
1. prechecks
2. checkpoint_backup
3. underlay_mtu_9216
4. retain_route_target_all
5. bum_mode_match
6. anycast_gw_mac_parity
7. advertise_pip_vpc_borders
8. rollback_window
9. pilot_wave

Blocks (NO_GO, exit code 2) on ANY missing, stale, contradictory, or failed
evidence, and computes deterministic pre-cutover & runtime abort gates.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
GATE_ORDER: tuple[str, ...] = (
    "prechecks",
    "checkpoint_backup",
    "underlay_mtu_9216",
    "retain_route_target_all",
    "bum_mode_match",
    "anycast_gw_mac_parity",
    "advertise_pip_vpc_borders",
    "rollback_window",
    "pilot_wave",
)
VALID_BUM_MODES = {"ingress-replication", "multicast"}
MAC_COLON_RE = re.compile(r"^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$")
MAC_DOT_RE = re.compile(r"^[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}$")


def _normalize_mac(raw: Any) -> str | None:
    if not isinstance(raw, str) or not raw.strip():
        return None
    text = raw.strip()
    if MAC_COLON_RE.match(text):
        hex_chars = text.replace(":", "").lower()
    elif MAC_DOT_RE.match(text):
        hex_chars = text.replace(".", "").lower()
    else:
        return None
    return ":".join(hex_chars[i : i + 2] for i in range(0, 12, 2))


def _check_freshness(gate_obj: dict[str, Any], max_age: float) -> tuple[str | None, str | None]:
    age = gate_obj.get("evidence_age_minutes")
    if age is None:
        return "MISSING_EVIDENCE", "Missing required 'evidence_age_minutes' timestamp age."
    if isinstance(age, bool) or not isinstance(age, (int, float)) or age < 0:
        raise ValueError(f"'evidence_age_minutes' must be a non-negative number (got {age!r}).")
    if float(age) > max_age:
        return "STALE_EVIDENCE", f"Evidence age {age}m exceeds max allowed {max_age}m."
    return None, None


def _require_fields(gate_obj: dict[str, Any], keys: tuple[str, ...]) -> list[str]:
    missing: list[str] = []
    for k in keys:
        val = gate_obj.get(k)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(k)
    return missing


def _evaluate_gate(
    gate_name: str,
    raw_gate: Any,
    max_age: float,
    min_rollback_minutes: int,
    max_pilot_vlans: int,
) -> dict[str, Any]:
    if raw_gate is None or not isinstance(raw_gate, dict):
        return {
            "gate": gate_name,
            "status": "FAIL",
            "classification": "MISSING_EVIDENCE",
            "reasons": [f"Gate '{gate_name}' is missing or null."],
        }

    reasons: list[str] = []
    classifications: list[str] = []

    stale_cls, stale_msg = _check_freshness(raw_gate, max_age)
    if stale_cls and stale_msg:
        classifications.append(stale_cls)
        reasons.append(stale_msg)

    if gate_name == "prechecks":
        req = ("passed", "critical_alarms", "stp_disputes", "vpc_suspended_ports")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            passed = raw_gate["passed"]
            alarms = raw_gate["critical_alarms"]
            stp = raw_gate["stp_disputes"]
            vpc_susp = raw_gate["vpc_suspended_ports"]
            if not isinstance(passed, bool):
                raise ValueError("prechecks.passed must be boolean.")
            for k, v in (("critical_alarms", alarms), ("stp_disputes", stp), ("vpc_suspended_ports", vpc_susp)):
                if isinstance(v, bool) or not isinstance(v, int) or v < 0:
                    raise ValueError(f"prechecks.{k} must be a non-negative integer.")
            has_faults = alarms > 0 or stp > 0 or vpc_susp > 0
            if passed and has_faults:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: prechecks.passed=true while faults exist "
                    f"(critical_alarms={alarms}, stp_disputes={stp}, vpc_suspended_ports={vpc_susp})."
                )
            elif not passed or has_faults:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Baseline prechecks failed (passed={passed}, alarms={alarms}, stp_disputes={stp}, vpc_suspended={vpc_susp})."
                )

    elif gate_name == "checkpoint_backup":
        req = ("verified", "devices_backed_up", "devices_expected", "checksum_verified")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            ver = raw_gate["verified"]
            backed = raw_gate["devices_backed_up"]
            exp = raw_gate["devices_expected"]
            csum = raw_gate["checksum_verified"]
            if not isinstance(ver, bool) or not isinstance(csum, bool):
                raise ValueError("checkpoint_backup booleans invalid.")
            if isinstance(backed, bool) or not isinstance(backed, int) or backed < 0:
                raise ValueError("checkpoint_backup.devices_backed_up must be non-negative int.")
            if isinstance(exp, bool) or not isinstance(exp, int) or exp < 1:
                raise ValueError("checkpoint_backup.devices_expected must be integer >= 1.")
            incomplete = backed < exp or not csum
            if ver and incomplete:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: checkpoint_backup.verified=true while backed_up={backed}/{exp} or checksum_verified={csum}."
                )
            elif not ver or incomplete:
                classifications.append("FAILED_GATE")
                reasons.append(f"Checkpoint backup incomplete ({backed}/{exp}, checksum_verified={csum}).")

    elif gate_name == "underlay_mtu_9216":
        req = ("compliant", "min_observed_mtu", "interfaces_checked")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            comp = raw_gate["compliant"]
            min_mtu = raw_gate["min_observed_mtu"]
            if_cnt = raw_gate["interfaces_checked"]
            if not isinstance(comp, bool):
                raise ValueError("underlay_mtu_9216.compliant must be boolean.")
            if isinstance(min_mtu, bool) or not isinstance(min_mtu, int) or min_mtu <= 0:
                raise ValueError("underlay_mtu_9216.min_observed_mtu must be positive int.")
            if isinstance(if_cnt, bool) or not isinstance(if_cnt, int) or if_cnt < 0:
                raise ValueError("underlay_mtu_9216.interfaces_checked must be non-negative int.")
            if if_cnt == 0:
                classifications.append("MISSING_EVIDENCE")
                reasons.append("Zero underlay interfaces checked for MTU 9216.")
            elif comp and min_mtu < 9216:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: underlay_mtu_9216.compliant=true while min_observed_mtu={min_mtu} < 9216."
                )
            elif not comp and min_mtu >= 9216:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: underlay_mtu_9216.compliant=false while min_observed_mtu={min_mtu} >= 9216."
                )
            elif min_mtu < 9216:
                classifications.append("FAILED_GATE")
                reasons.append(f"Underlay MTU below 9216 requirement (min_observed_mtu={min_mtu}).")

    elif gate_name == "retain_route_target_all":
        req = ("enabled_on_all_spines", "spine_rr_states")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            all_on = raw_gate["enabled_on_all_spines"]
            rr_states = raw_gate["spine_rr_states"]
            if not isinstance(all_on, bool) or not isinstance(rr_states, dict):
                raise ValueError("retain_route_target_all types invalid.")
            if not rr_states:
                classifications.append("MISSING_EVIDENCE")
                reasons.append("spine_rr_states is empty; cannot verify route-reflector retain route-target all.")
            else:
                bad_spines = [k for k, v in rr_states.items() if v is not True]
                if all_on and bad_spines:
                    classifications.append("CONTRADICTORY_EVIDENCE")
                    reasons.append(
                        f"Contradiction: enabled_on_all_spines=true while spines {bad_spines} have retain_rt_all=false."
                    )
                elif not all_on or bad_spines:
                    classifications.append("FAILED_GATE")
                    reasons.append(f"Spines lacking 'retain route-target all': {bad_spines or 'global flag false'}.")

    elif gate_name == "bum_mode_match":
        req = ("consistent", "expected_mode", "leaf_modes")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            consistent = raw_gate["consistent"]
            exp_mode = str(raw_gate["expected_mode"]).strip().lower()
            leaf_modes = raw_gate["leaf_modes"]
            if not isinstance(consistent, bool) or not isinstance(leaf_modes, dict):
                raise ValueError("bum_mode_match types invalid.")
            if exp_mode not in VALID_BUM_MODES:
                raise ValueError(f"Invalid bum_mode_match.expected_mode '{exp_mode}'.")
            if not leaf_modes:
                classifications.append("MISSING_EVIDENCE")
                reasons.append("leaf_modes is empty; cannot verify fabric BUM replication parity.")
            else:
                mismatched = {
                    k: v for k, v in leaf_modes.items() if str(v).strip().lower() != exp_mode
                }
                if consistent and mismatched:
                    classifications.append("CONTRADICTORY_EVIDENCE")
                    reasons.append(
                        f"Contradiction: bum_mode_match.consistent=true while leaves {mismatched} differ from '{exp_mode}'."
                    )
                elif not consistent or mismatched:
                    classifications.append("FAILED_GATE")
                    reasons.append(f"BUM replication mode mismatch vs '{exp_mode}': {mismatched or 'consistent=false'}.")

    elif gate_name == "anycast_gw_mac_parity":
        req = ("parity_ok", "expected_mac", "leaf_macs")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            parity = raw_gate["parity_ok"]
            exp_mac = _normalize_mac(raw_gate["expected_mac"])
            leaf_macs = raw_gate["leaf_macs"]
            if not isinstance(parity, bool) or not isinstance(leaf_macs, dict):
                raise ValueError("anycast_gw_mac_parity types invalid.")
            if exp_mac is None:
                raise ValueError(f"Malformed expected_mac '{raw_gate['expected_mac']}'.")
            if not leaf_macs:
                classifications.append("MISSING_EVIDENCE")
                reasons.append("leaf_macs is empty; cannot verify Anycast Gateway MAC parity.")
            else:
                bad_leaves = {
                    k: v for k, v in leaf_macs.items() if _normalize_mac(v) != exp_mac
                }
                if parity and bad_leaves:
                    classifications.append("CONTRADICTORY_EVIDENCE")
                    reasons.append(
                        f"Contradiction: parity_ok=true while leaves {bad_leaves} do not match expected MAC {exp_mac}."
                    )
                elif not parity or bad_leaves:
                    classifications.append("FAILED_GATE")
                    reasons.append(f"Anycast Gateway MAC mismatch vs {exp_mac}: {bad_leaves or 'parity_ok=false'}.")

    elif gate_name == "advertise_pip_vpc_borders":
        req = ("enabled_on_all_vpc_borders", "vpc_border_leaves")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            all_pip = raw_gate["enabled_on_all_vpc_borders"]
            borders = raw_gate["vpc_border_leaves"]
            if not isinstance(all_pip, bool) or not isinstance(borders, dict):
                raise ValueError("advertise_pip_vpc_borders types invalid.")
            if not borders:
                classifications.append("MISSING_EVIDENCE")
                reasons.append("vpc_border_leaves is empty; cannot verify vPC border advertise-pip.")
            else:
                missing_pip = [k for k, v in borders.items() if v is not True]
                if all_pip and missing_pip:
                    classifications.append("CONTRADICTORY_EVIDENCE")
                    reasons.append(
                        f"Contradiction: enabled_on_all_vpc_borders=true while borders {missing_pip} have advertise-pip=false."
                    )
                elif not all_pip or missing_pip:
                    classifications.append("FAILED_GATE")
                    reasons.append(f"vPC border leaves missing 'advertise-pip': {missing_pip or 'flag false'}.")

    elif gate_name == "rollback_window":
        req = ("approved", "change_ticket", "window_minutes", "estimated_rollback_minutes", "rollback_tested")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            app = raw_gate["approved"]
            win = raw_gate["window_minutes"]
            est = raw_gate["estimated_rollback_minutes"]
            tested = raw_gate["rollback_tested"]
            if not isinstance(app, bool) or not isinstance(tested, bool):
                raise ValueError("rollback_window booleans invalid.")
            if isinstance(win, bool) or not isinstance(win, int) or win <= 0:
                raise ValueError("rollback_window.window_minutes must be positive int.")
            if isinstance(est, bool) or not isinstance(est, int) or est <= 0:
                raise ValueError("rollback_window.estimated_rollback_minutes must be positive int.")
            bad_window = win < min_rollback_minutes or est > win or not tested
            if app and est > win:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: rollback_window.approved=true while estimated_rollback_minutes ({est}m) > window ({win}m)."
                )
            elif not app or bad_window:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Rollback window insufficient/unverified (approved={app}, window={win}m, min={min_rollback_minutes}m, "
                    f"est_rollback={est}m, rollback_tested={tested})."
                )

    elif gate_name == "pilot_wave":
        req = ("defined", "pilot_vlans", "pilot_leaves", "canary_checks_defined")
        missing = _require_fields(raw_gate, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            defined = raw_gate["defined"]
            vlans = raw_gate["pilot_vlans"]
            leaves = raw_gate["pilot_leaves"]
            canary = raw_gate["canary_checks_defined"]
            if not isinstance(defined, bool) or not isinstance(canary, bool):
                raise ValueError("pilot_wave booleans invalid.")
            if not isinstance(vlans, list) or not isinstance(leaves, list):
                raise ValueError("pilot_wave.pilot_vlans and pilot_leaves must be lists.")
            too_wide = len(vlans) > max_pilot_vlans
            empty_scope = len(vlans) == 0 or len(leaves) == 0
            if defined and (empty_scope or too_wide or not canary):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: pilot_wave.defined=true while scope invalid "
                    f"(vlans={len(vlans)} max={max_pilot_vlans}, leaves={len(leaves)}, canary={canary})."
                )
            elif not defined or empty_scope or too_wide or not canary:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Pilot wave scope invalid (defined={defined}, vlans={len(vlans)}, leaves={len(leaves)}, canary={canary})."
                )

    if reasons:
        # Pick highest-precedence classification
        for prio in ("CONTRADICTORY_EVIDENCE", "STALE_EVIDENCE", "MISSING_EVIDENCE", "FAILED_GATE"):
            if prio in classifications:
                primary_cls = prio
                break
        else:
            primary_cls = "FAILED_GATE"
        return {
            "gate": gate_name,
            "status": "FAIL",
            "classification": primary_cls,
            "reasons": reasons,
        }

    return {
        "gate": gate_name,
        "status": "PASS",
        "classification": "VERIFIED_FRESH",
        "reasons": [],
    }


def check_evpn_migration(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate 9-gate brownfield-to-EVPN readiness fail-closed and compute abort gates."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be a JSON object if provided.")

    max_age = policy.get("max_evidence_age_minutes", 60)
    if isinstance(max_age, bool) or not isinstance(max_age, (int, float)) or max_age <= 0:
        raise ValueError("policy.max_evidence_age_minutes must be > 0.")

    min_rb = policy.get("min_rollback_window_minutes", 45)
    if isinstance(min_rb, bool) or not isinstance(min_rb, int) or min_rb <= 0:
        raise ValueError("policy.min_rollback_window_minutes must be positive int.")

    max_pilot_vlans = policy.get("max_pilot_vlans", 5)
    if isinstance(max_pilot_vlans, bool) or not isinstance(max_pilot_vlans, int) or max_pilot_vlans < 1:
        raise ValueError("policy.max_pilot_vlans must be >= 1.")

    gates_raw = data.get("gates")
    if not isinstance(gates_raw, dict):
        raise ValueError("'gates' must be a JSON object keyed by the 9 readiness gate names.")

    evaluated = [
        _evaluate_gate(name, gates_raw.get(name), float(max_age), min_rb, max_pilot_vlans)
        for name in GATE_ORDER
    ]

    failing = [g for g in evaluated if g["status"] == "FAIL"]
    decision = "GO" if not failing else "NO_GO"
    status = "PASS" if not failing else "FAIL"

    pre_cutover_aborts = [
        {
            "gate": g["gate"],
            "action": "ABORT_BEFORE_CUTOVER",
            "classification": g["classification"],
            "trigger": "; ".join(g["reasons"]),
        }
        for g in failing
    ]

    rb_raw = gates_raw.get("rollback_window") if isinstance(gates_raw.get("rollback_window"), dict) else {}
    est_rb = rb_raw.get("estimated_rollback_minutes")
    win_min = rb_raw.get("window_minutes")
    reserve_trigger = (
        f"Remaining maintenance window drops below estimated rollback time ({est_rb}m of {win_min}m)"
        if isinstance(est_rb, int) and isinstance(win_min, int)
        else "Remaining maintenance window drops below required rollback duration"
    )

    runtime_abort_gates = [
        {
            "id": "ABORT-RT-01",
            "action": "ABORT_AND_ROLLBACK",
            "condition": "Any Spine-Leaf BGP L2VPN EVPN session flaps or fails to reach Established within 60s",
        },
        {
            "id": "ABORT-RT-02",
            "action": "ABORT_AND_ROLLBACK",
            "condition": "Any pilot NVE peer remains down or VNI state fails to come up after VLAN mapping",
        },
        {
            "id": "ABORT-RT-03",
            "action": "ABORT_AND_ROLLBACK",
            "condition": "Pilot canary synthetic probe packet loss > 0.1% or ARP/MAC convergence > 30s",
        },
        {
            "id": "ABORT-RT-04",
            "action": "ABORT_AND_ROLLBACK",
            "condition": reserve_trigger,
        },
    ]

    return {
        "tool": "evpn-migration-readiness",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": str(data.get("fabric_name", "BROWNFIELD-TO-EVPN")).strip() or "BROWNFIELD-TO-EVPN",
        "decision": decision,
        "status": status,
        "summary": {
            "total_gates": len(GATE_ORDER),
            "passed_gates": sum(1 for g in evaluated if g["status"] == "PASS"),
            "failed_gates": len(failing),
            "blocking_gate_names": [g["gate"] for g in failing],
            "classifications": {
                "VERIFIED_FRESH": sum(1 for g in evaluated if g["classification"] == "VERIFIED_FRESH"),
                "MISSING_EVIDENCE": sum(1 for g in evaluated if g["classification"] == "MISSING_EVIDENCE"),
                "STALE_EVIDENCE": sum(1 for g in evaluated if g["classification"] == "STALE_EVIDENCE"),
                "CONTRADICTORY_EVIDENCE": sum(1 for g in evaluated if g["classification"] == "CONTRADICTORY_EVIDENCE"),
                "FAILED_GATE": sum(1 for g in evaluated if g["classification"] == "FAILED_GATE"),
            },
        },
        "abort_gates": {
            "pre_cutover_blockers": pre_cutover_aborts,
            "runtime_abort_triggers": runtime_abort_gates,
        },
        "gates": evaluated,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Brownfield-to-EVPN Migration Readiness Engine (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON migration readiness snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_evpn_migration(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 2


if __name__ == "__main__":
    raise SystemExit(main())
