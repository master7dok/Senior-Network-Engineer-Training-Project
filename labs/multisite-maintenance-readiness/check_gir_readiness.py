#!/usr/bin/env python3
"""Offline Multi-Site GIR Maintenance Readiness Engine.

Evaluates Graceful Insertion and Removal (GIR) maintenance readiness for
multi-site Nexus / Catalyst nodes across:
- device_profile (hardware/OS GIR model support)
- backup (checkpoint + remote archive + checksum)
- redundancy (dual-homed hosts + redundant uplinks)
- post_drain_capacity (peer current vs projected post-drain utilization)
- compatibility_matrix (GIR OS matrix & critical bug check)
- vpc_bgw_peer_health (vPC domain, peer-link, keepalive, BGW EVPN sessions)
- operational_window (advisory window approval, graceful shutdown, minor warnings)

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

MODEL_MATRIX: dict[str, dict[str, Any]] = {
    "N9K-C93180YC-FX3": {"family": "Nexus 9000", "gir_supported": True},
    "N9K-C9336C-FX2": {"family": "Nexus 9000", "gir_supported": True},
    "N9K-C9364C": {"family": "Nexus 9000", "gir_supported": True},
    "N9K-C9504": {"family": "Nexus 9500", "gir_supported": True},
    "N9K-C9508": {"family": "Nexus 9500", "gir_supported": True},
    "N9K-C93180YC-EX": {"family": "Nexus 9000", "gir_supported": True},
    "C9500-48Y4C": {"family": "Catalyst 9500", "gir_supported": True},
    "N3K-C3064PQ": {"family": "Nexus 3000", "gir_supported": False},
    "N5K-C5548UP": {"family": "Nexus 5500", "gir_supported": False},
    "C9300-48T": {"family": "Catalyst 9300", "gir_supported": False},
}

MANDATORY_GATES: tuple[str, ...] = (
    "backup",
    "redundancy",
    "post_drain_capacity",
    "compatibility_matrix",
    "vpc_bgw_peer_health",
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


def _check_device_profile(profile: Any) -> dict[str, Any]:
    if not isinstance(profile, dict):
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "classification": "MISSING_EVIDENCE",
            "reasons": ["'device_profile' object is missing."],
        }
    missing = _require_fields(profile, ("hostname", "model", "role", "os_version"))
    if missing:
        return {
            "status": "INSUFFICIENT_EVIDENCE",
            "classification": "MISSING_EVIDENCE",
            "reasons": [f"device_profile missing fields: {', '.join(missing)}."],
        }

    model = str(profile["model"]).strip()
    meta = MODEL_MATRIX.get(model)
    explicit_gir = profile.get("gir_supported")
    if explicit_gir is not None and not _is_bool(explicit_gir):
        raise ValueError("device_profile.gir_supported must be a boolean if provided.")

    if meta is None:
        return {
            "status": "UNSUPPORTED_MODEL",
            "classification": "UNSUPPORTED_MODEL",
            "model": model,
            "reasons": [f"Hardware model '{model}' is not in the supported GIR platform matrix."],
        }
    if not meta["gir_supported"] or explicit_gir is False:
        return {
            "status": "UNSUPPORTED_MODEL",
            "classification": "UNSUPPORTED_MODEL",
            "model": model,
            "reasons": [f"Platform '{model}' ({meta['family']}) does not support GIR maintenance mode."],
        }

    return {
        "status": "PASS",
        "classification": "VERIFIED_SUPPORTED",
        "hostname": str(profile["hostname"]).strip(),
        "model": model,
        "family": meta["family"],
        "role": str(profile["role"]).strip(),
        "os_version": str(profile["os_version"]).strip(),
        "reasons": [],
    }


def _evaluate_mandatory_gate(
    gate_name: str,
    raw: Any,
    max_age: float,
    default_max_util: float,
    default_warn_util: float,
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

    if gate_name == "backup":
        req = ("verified", "checkpoint_created", "remote_archive_synced", "checksum_verified")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            ver, ckpt, remote, csum = (
                raw["verified"],
                raw["checkpoint_created"],
                raw["remote_archive_synced"],
                raw["checksum_verified"],
            )
            if not all(_is_bool(x) for x in (ver, ckpt, remote, csum)):
                raise ValueError("backup boolean flags must be booleans.")
            incomplete = not (ckpt and remote and csum)
            if ver and incomplete:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: backup.verified=true while checkpoint={ckpt}, remote_archive={remote}, checksum={csum}."
                )
            elif not ver or incomplete:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Backup verification failed (verified={ver}, checkpoint={ckpt}, remote={remote}, checksum={csum})."
                )

    elif gate_name == "redundancy":
        req = ("dual_homed_verified", "single_homed_hosts", "redundant_uplinks_available")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            dual = raw["dual_homed_verified"]
            single_cnt = raw["single_homed_hosts"]
            uplinks = raw["redundant_uplinks_available"]
            if not _is_bool(dual):
                raise ValueError("redundancy.dual_homed_verified must be boolean.")
            if not _is_int(single_cnt) or single_cnt < 0:
                raise ValueError("redundancy.single_homed_hosts must be non-negative int.")
            if not _is_int(uplinks) or uplinks < 0:
                raise ValueError("redundancy.redundant_uplinks_available must be non-negative int.")
            bad_red = single_cnt > 0 or uplinks < 1
            if dual and bad_red:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: dual_homed_verified=true while single_homed_hosts={single_cnt}, redundant_uplinks={uplinks}."
                )
            elif not dual or bad_red:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Redundancy check failed (dual_homed={dual}, single_homed_hosts={single_cnt}, uplinks={uplinks})."
                )

    elif gate_name == "post_drain_capacity":
        req = ("capacity_ok", "pre_drain_utilization_pct", "peer_current_utilization_pct", "projected_post_drain_utilization_pct")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            cap_ok = raw["capacity_ok"]
            pre_u = raw["pre_drain_utilization_pct"]
            peer_u = raw["peer_current_utilization_pct"]
            proj_u = raw["projected_post_drain_utilization_pct"]
            max_u = raw.get("max_allowed_utilization_pct", default_max_util)
            warn_u = raw.get("warn_utilization_pct", default_warn_util)
            if not _is_bool(cap_ok):
                raise ValueError("post_drain_capacity.capacity_ok must be boolean.")
            for k, v in (
                ("pre_drain_utilization_pct", pre_u),
                ("peer_current_utilization_pct", peer_u),
                ("projected_post_drain_utilization_pct", proj_u),
                ("max_allowed_utilization_pct", max_u),
                ("warn_utilization_pct", warn_u),
            ):
                if not _is_number(v) or v < 0 or v > 200:
                    raise ValueError(f"post_drain_capacity.{k} must be between 0 and 200.")

            if float(proj_u) < float(peer_u):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: projected_post_drain_utilization_pct ({proj_u}%) < peer_current_utilization_pct ({peer_u}%)."
                )
            elif cap_ok and (float(proj_u) > float(max_u) or float(proj_u) > 100.0):
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: capacity_ok=true while projected utilization {proj_u}% exceeds ceiling {max_u}%."
                )
            elif not cap_ok or float(proj_u) > float(max_u) or float(proj_u) > 100.0:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Post-drain utilization {proj_u}% exceeds hard limit {max_u}% (capacity_ok={cap_ok})."
                )
            elif float(proj_u) >= float(warn_u):
                classifications.append("HOLD_CONDITION")
                reasons.append(
                    f"Post-drain utilization {proj_u}% is in warning band [{warn_u}%, {max_u}%]; hold for traffic off-peak."
                )

    elif gate_name == "compatibility_matrix":
        req = ("matrix_verified", "target_os_version", "gir_compatible", "known_critical_bugs")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            m_ver = raw["matrix_verified"]
            g_comp = raw["gir_compatible"]
            bugs = raw["known_critical_bugs"]
            if not _is_bool(m_ver) or not _is_bool(g_comp):
                raise ValueError("compatibility_matrix booleans invalid.")
            if not _is_int(bugs) or bugs < 0:
                raise ValueError("compatibility_matrix.known_critical_bugs must be non-negative int.")
            if m_ver and g_comp and bugs > 0:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: matrix_verified=true and gir_compatible=true while known_critical_bugs={bugs}."
                )
            elif not m_ver or not g_comp or bugs > 0:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Compatibility matrix check failed (verified={m_ver}, gir_compatible={g_comp}, critical_bugs={bugs})."
                )

    elif gate_name == "vpc_bgw_peer_health":
        req = ("peer_node", "vpc_domain_status", "peer_link_up", "keepalive_up", "bgw_evpn_sessions_established", "peer_healthy")
        missing = _require_fields(raw, req)
        if missing:
            classifications.append("MISSING_EVIDENCE")
            reasons.append(f"Missing fields: {', '.join(missing)}.")
        else:
            vpc_st = str(raw["vpc_domain_status"]).strip().lower()
            pl_up = raw["peer_link_up"]
            ka_up = raw["keepalive_up"]
            evpn_up = raw["bgw_evpn_sessions_established"]
            healthy = raw["peer_healthy"]
            if not all(_is_bool(x) for x in (pl_up, ka_up, evpn_up, healthy)):
                raise ValueError("vpc_bgw_peer_health link/session/healthy fields must be booleans.")
            peer_bad = vpc_st != "up" or not pl_up or not ka_up or not evpn_up
            if healthy and peer_bad:
                classifications.append("CONTRADICTORY_EVIDENCE")
                reasons.append(
                    f"Contradiction: peer_healthy=true while vpc_domain='{vpc_st}', peer_link={pl_up}, keepalive={ka_up}, evpn={evpn_up}."
                )
            elif not healthy or peer_bad:
                classifications.append("FAILED_GATE")
                reasons.append(
                    f"Peer health failed on {raw['peer_node']} (vpc_domain='{vpc_st}', peer_link={pl_up}, keepalive={ka_up}, evpn={evpn_up})."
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

    reasons: list[str] = []
    stale_cls, stale_msg = _check_freshness(raw, max_age)
    if stale_cls and stale_msg:
        return {
            "gate": "operational_window",
            "outcome": "INSUFFICIENT_EVIDENCE",
            "classification": stale_cls,
            "reasons": [stale_msg],
        }

    approved = raw.get("window_approved")
    gshut = raw.get("bgp_graceful_shutdown_configured")
    minor = raw.get("minor_warnings", 0)
    if not _is_bool(approved) or not _is_bool(gshut):
        raise ValueError("operational_window booleans must be valid.")
    if not _is_int(minor) or minor < 0:
        raise ValueError("operational_window.minor_warnings must be non-negative int.")

    if not approved:
        reasons.append("Maintenance change window is not yet approved.")
    if not gshut:
        reasons.append("BGP graceful-shutdown / maintenance-mode profile is not pre-staged.")
    if minor > 0:
        reasons.append(f"{minor} non-critical pre-maintenance warning(s) require operator acknowledgement.")

    return {
        "gate": "operational_window",
        "outcome": "HOLD" if reasons else "PASS",
        "classification": "HOLD_CONDITION" if reasons else "VERIFIED_FRESH",
        "reasons": reasons,
    }


def check_gir_readiness(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate multi-site GIR maintenance readiness and return deterministic decision."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    policy = data.get("policy", {})
    if not isinstance(policy, dict):
        raise ValueError("'policy' must be an object if provided.")

    max_age = policy.get("max_evidence_age_minutes", 60)
    if not _is_number(max_age) or max_age <= 0:
        raise ValueError("policy.max_evidence_age_minutes must be > 0.")

    max_util = policy.get("max_post_drain_utilization_pct", 80.0)
    warn_util = policy.get("warn_post_drain_utilization_pct", 70.0)
    if not _is_number(max_util) or not _is_number(warn_util) or warn_util <= 0 or warn_util > max_util or max_util > 100:
        raise ValueError("policy utilization thresholds invalid (require 0 < warn <= max <= 100).")

    profile_res = _check_device_profile(data.get("device_profile"))
    evidence = data.get("evidence")
    if evidence is None:
        evidence = {}
    if not isinstance(evidence, dict):
        raise ValueError("'evidence' must be a JSON object.")

    evaluated = [
        _evaluate_mandatory_gate(name, evidence.get(name), float(max_age), float(max_util), float(warn_util))
        for name in MANDATORY_GATES
    ]
    op_res = _evaluate_operational_window(data.get("operational_window"), float(max_age))
    if op_res is not None:
        evaluated.append(op_res)

    outcomes = {g["outcome"] for g in evaluated}
    if profile_res["status"] == "UNSUPPORTED_MODEL":
        decision = "UNSUPPORTED_MODEL"
    elif "NO_GO" in outcomes:
        decision = "NO_GO"
    elif profile_res["status"] == "INSUFFICIENT_EVIDENCE" or "INSUFFICIENT_EVIDENCE" in outcomes:
        decision = "INSUFFICIENT_EVIDENCE"
    elif "HOLD" in outcomes:
        decision = "HOLD"
    else:
        decision = "GO"

    blockers = [
        {"source": "device_profile", "classification": profile_res["classification"], "reasons": profile_res["reasons"]}
    ] if profile_res["reasons"] else []
    for g in evaluated:
        if g["reasons"]:
            blockers.append({"source": g["gate"], "classification": g["classification"], "reasons": g["reasons"]})

    return {
        "tool": "multisite-maintenance-readiness",
        "simulated_evidence": True,
        "device_tested": 0,
        "decision": decision,
        "safe_to_enter_gir": decision == "GO",
        "device_profile": profile_res,
        "summary": {
            "mandatory_gates_total": len(MANDATORY_GATES),
            "mandatory_gates_passed": sum(1 for g in evaluated if g["gate"] in MANDATORY_GATES and g["outcome"] == "PASS"),
            "blocking_sources": [b["source"] for b in blockers],
        },
        "blockers": blockers,
        "gates": evaluated,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site GIR Maintenance Readiness Engine (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON GIR readiness snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_gir_readiness(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"decision": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["decision"] == "GO" else 2


if __name__ == "__main__":
    raise SystemExit(main())
