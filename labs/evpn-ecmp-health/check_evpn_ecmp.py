#!/usr/bin/env python3
"""Offline EVPN Spine-Leaf ECMP Symmetry & Hardware Next-Hop Health Auditor.

Audits VTEP /32 ECMP health across Spine-Leaf uplinks:
- Missing Spine paths in RIB vs hardware FIB/CEF next-hop tables
- Asymmetric BFD states across ECMP paths
- Single-defective-path brownouts (active FIB path with packet loss, CRC errors, or BFD down)
- ECMP hash polarization / uneven flow distribution across installed paths
- N-1 Spine/uplink loss flow redistribution and utilization skew calculations

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_BFD_STATES = {"up", "down", "init", "admin_down"}


def _validate_prefix(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Missing or invalid IP prefix in {context}.")
    try:
        net = ipaddress.ip_network(raw.strip(), strict=False)
    except ValueError as exc:
        raise ValueError(f"Invalid IP prefix '{raw}' in {context}: {exc}") from exc
    if (net.version == 4 and net.prefixlen != 32) or (net.version == 6 and net.prefixlen != 128):
        raise ValueError(f"VTEP route '{raw}' in {context} must be a host route (/32 or /128).")
    return str(net)


def _require_non_neg_float(raw: Any, name: str) -> float:
    if isinstance(raw, bool) or not isinstance(raw, (int, float)) or raw < 0:
        raise ValueError(f"Field '{name}' must be a non-negative number.")
    return float(raw)


def _require_non_neg_int(raw: Any, name: str) -> int:
    if isinstance(raw, bool) or not isinstance(raw, int) or raw < 0:
        raise ValueError(f"Field '{name}' must be a non-negative integer.")
    return raw


def audit_vtep_ecmp(route_spec: dict[str, Any]) -> dict[str, Any]:
    """Audit ECMP symmetry, BFD, hardware FIB installation, polarization, and N-1 skew for one VTEP route."""
    if not isinstance(route_spec, dict):
        raise ValueError("VTEP route specification must be a JSON object.")

    source_leaf = str(route_spec.get("source_leaf", "")).strip()
    if not source_leaf:
        raise ValueError("'source_leaf' is required.")

    target_vtep = _validate_prefix(route_spec.get("target_vtep_prefix"), "target_vtep_prefix")
    expected_spines_raw = route_spec.get("expected_spines")
    if not isinstance(expected_spines_raw, list) or len(expected_spines_raw) < 2:
        raise ValueError("'expected_spines' must be a list of at least 2 spine hostnames.")
    expected_spines = [str(s).strip() for s in expected_spines_raw]
    if any(not s for s in expected_spines) or len(set(expected_spines)) != len(expected_spines):
        raise ValueError("'expected_spines' must contain unique non-empty spine names.")

    thresholds = route_spec.get("thresholds", {})
    if not isinstance(thresholds, dict):
        raise ValueError("'thresholds' must be an object.")
    max_skew_pct = _require_non_neg_float(thresholds.get("max_skew_pct", 15.0), "thresholds.max_skew_pct")
    max_loss_pct = _require_non_neg_float(
        thresholds.get("max_packet_loss_pct", 0.1), "thresholds.max_packet_loss_pct"
    )
    max_crc_errors = _require_non_neg_int(thresholds.get("max_crc_errors", 0), "thresholds.max_crc_errors")
    max_n1_util_pct = _require_non_neg_float(
        thresholds.get("max_n_minus_1_utilization_pct", 80.0), "thresholds.max_n_minus_1_utilization_pct"
    )

    current_util_raw = route_spec.get("current_per_spine_utilization_pct", 40.0)
    current_util_pct = _require_non_neg_float(current_util_raw, "current_per_spine_utilization_pct")
    if current_util_pct > 100.0:
        raise ValueError("'current_per_spine_utilization_pct' cannot exceed 100.0.")

    raw_paths = route_spec.get("paths")
    if not isinstance(raw_paths, list):
        raise ValueError("'paths' must be a list.")

    paths_by_spine: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_paths):
        if not isinstance(entry, dict):
            raise ValueError(f"paths[{idx}] must be an object.")
        spine = str(entry.get("spine", "")).strip()
        if not spine:
            raise ValueError(f"paths[{idx}].spine is required.")
        if spine in paths_by_spine:
            raise ValueError(f"Duplicate path entry for spine '{spine}'.")
        paths_by_spine[spine] = entry

    findings: list[dict[str, Any]] = []

    def add_finding(category: str, severity: str, spine: str, detail: str) -> None:
        findings.append({
            "category": category,
            "severity": severity,
            "spine": spine,
            "detail": detail,
        })

    spine_count = len(expected_spines)
    baseline_share_pct = round(100.0 / spine_count, 2)
    n1_share_pct = round(100.0 / (spine_count - 1), 2)
    n1_load_jump_pct = round(((spine_count / (spine_count - 1)) - 1.0) * 100.0, 2)
    n1_projected_util_pct = round(current_util_pct * (spine_count / (spine_count - 1)), 2)

    rib_present_spines: list[str] = []
    fib_installed_spines: list[str] = []
    healthy_fib_spines: list[str] = []
    defective_fib_spines: list[str] = []
    bfd_states_observed: dict[str, str] = {}
    flow_shares: dict[str, float] = {}

    for spine in expected_spines:
        entry = paths_by_spine.get(spine)
        if entry is None:
            add_finding(
                "MISSING_SPINE_PATH",
                "FAIL",
                spine,
                f"Expected spine '{spine}' is completely absent from VTEP {target_vtep} ECMP telemetry.",
            )
            continue

        # Validate fail-closed required telemetry fields
        missing_fields = [
            k for k in ("rib_present", "fib_installed", "bfd_state") if entry.get(k) is None or entry.get(k) == ""
        ]
        if missing_fields:
            add_finding(
                "MISSING_EVIDENCE",
                "FAIL",
                spine,
                f"Spine '{spine}' is missing required telemetry fields: {', '.join(missing_fields)}.",
            )
            continue

        rib_present = entry["rib_present"]
        fib_installed = entry["fib_installed"]
        if not isinstance(rib_present, bool) or not isinstance(fib_installed, bool):
            raise ValueError(f"paths[{spine}] 'rib_present' and 'fib_installed' must be booleans.")

        bfd_state = str(entry["bfd_state"]).strip().lower()
        if bfd_state not in VALID_BFD_STATES:
            add_finding(
                "INVALID_OR_UNKNOWN_BFD",
                "FAIL",
                spine,
                f"Spine '{spine}' reports unrecognized BFD state '{bfd_state}'.",
            )
            continue
        bfd_states_observed[spine] = bfd_state

        loss_pct = _require_non_neg_float(entry.get("packet_loss_pct", 0.0), f"paths[{spine}].packet_loss_pct")
        crc_errors = _require_non_neg_int(entry.get("crc_errors", 0), f"paths[{spine}].crc_errors")
        link_up = entry.get("link_up", True)
        if not isinstance(link_up, bool):
            raise ValueError(f"paths[{spine}].link_up must be a boolean.")

        if rib_present:
            rib_present_spines.append(spine)
        else:
            add_finding(
                "MISSING_SPINE_PATH",
                "FAIL",
                spine,
                f"Spine '{spine}' missing from BGP/IGP RIB for VTEP {target_vtep}.",
            )

        if fib_installed:
            fib_installed_spines.append(spine)
            if "observed_flow_pct" in entry and entry["observed_flow_pct"] is not None:
                flow_shares[spine] = _require_non_neg_float(
                    entry["observed_flow_pct"], f"paths[{spine}].observed_flow_pct"
                )
        elif rib_present:
            add_finding(
                "FIB_NEXTHOP_MISSING",
                "FAIL",
                spine,
                f"Spine '{spine}' is in RIB for {target_vtep} but NOT installed in hardware FIB/CEF.",
            )

        # Defective active path / brownout detection
        defect_reasons: list[str] = []
        if not link_up:
            defect_reasons.append("physical link down")
        if bfd_state != "up":
            defect_reasons.append(f"BFD={bfd_state}")
        if loss_pct > max_loss_pct:
            defect_reasons.append(f"packet_loss={loss_pct}% > {max_loss_pct}%")
        if crc_errors > max_crc_errors:
            defect_reasons.append(f"crc_errors={crc_errors} > {max_crc_errors}")

        if fib_installed and defect_reasons:
            defective_fib_spines.append(spine)
            add_finding(
                "DEFECTIVE_PATH_BROWNOUT",
                "FAIL",
                spine,
                (
                    f"Spine '{spine}' remains programmed in hardware FIB while defective "
                    f"({'; '.join(defect_reasons)}), causing silent EVPN flow brownout."
                ),
            )
        elif fib_installed and not defect_reasons:
            healthy_fib_spines.append(spine)

    # Check asymmetric BFD states across observed paths
    unique_bfd = set(bfd_states_observed.values())
    if len(unique_bfd) > 1 or (unique_bfd and unique_bfd != {"up"}):
        add_finding(
            "ASYMMETRIC_BFD_STATE",
            "FAIL",
            "fabric",
            f"Asymmetric or unhealthy BFD states across spines: {bfd_states_observed}.",
        )

    # Flow distribution & polarization check across FIB-installed paths
    if fib_installed_spines:
        if len(flow_shares) == len(fib_installed_spines):
            shares_list = [flow_shares[s] for s in fib_installed_spines]
            total_share = sum(shares_list)
            if abs(total_share - 100.0) > 2.0:
                add_finding(
                    "INVALID_FLOW_SHARE_SUM",
                    "WARN",
                    "fabric",
                    f"Observed flow shares across FIB paths sum to {round(total_share, 2)}% instead of ~100%.",
                )
        else:
            # Uniform hash assumption if per-path counters not provided
            equal_share = 100.0 / len(fib_installed_spines)
            flow_shares = {s: round(equal_share, 2) for s in fib_installed_spines}
            shares_list = list(flow_shares.values())

        observed_skew_pct = round(max(shares_list) - min(shares_list), 2)
        if observed_skew_pct > max_skew_pct:
            add_finding(
                "ECMP_POLARIZATION",
                "FAIL",
                "fabric",
                (
                    f"ECMP hash polarization detected across installed paths ({flow_shares}): "
                    f"max-min skew {observed_skew_pct}% exceeds threshold {max_skew_pct}%."
                ),
            )
    else:
        observed_skew_pct = 100.0
        add_finding(
            "NO_FIB_PATHS",
            "FAIL",
            "fabric",
            f"Zero hardware FIB paths installed for VTEP {target_vtep}; complete overlay blackhole.",
        )

    brownout_impacted_pct = round(sum(flow_shares.get(s, 0.0) for s in defective_fib_spines), 2)
    effective_share_pct = round(100.0 / len(fib_installed_spines), 2) if fib_installed_spines else 0.0

    # N-1 capacity headroom check
    n1_over_target = n1_projected_util_pct > max_n1_util_pct
    if n1_over_target:
        add_finding(
            "N_MINUS_1_CAPACITY_RISK",
            "WARN",
            "fabric",
            (
                f"Under N-1 spine loss ({spine_count - 1} spines), per-spine utilization rises from "
                f"{current_util_pct}% to {n1_projected_util_pct}% (exceeds {max_n1_util_pct}% target)."
            ),
        )

    severities = [f["severity"] for f in findings]
    if "FAIL" in severities:
        status = "FAIL"
    elif "WARN" in severities:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "source_leaf": source_leaf,
        "target_vtep_prefix": target_vtep,
        "status": status,
        "ecmp_symmetry": {
            "expected_spine_count": spine_count,
            "rib_path_count": len(rib_present_spines),
            "fib_installed_count": len(fib_installed_spines),
            "healthy_fib_count": len(healthy_fib_spines),
            "defective_fib_count": len(defective_fib_spines),
            "symmetrical": (
                len(rib_present_spines) == spine_count
                and len(fib_installed_spines) == spine_count
                and len(healthy_fib_spines) == spine_count
            ),
        },
        "flow_distribution": {
            "baseline_per_spine_pct": baseline_share_pct,
            "current_nominal_per_fib_path_pct": effective_share_pct,
            "observed_path_shares_pct": flow_shares,
            "observed_skew_pct": observed_skew_pct,
            "brownout_impacted_traffic_pct": brownout_impacted_pct,
        },
        "n_minus_1_analysis": {
            "remaining_spines_under_n1": spine_count - 1,
            "n_minus_1_share_per_spine_pct": n1_share_pct,
            "n_minus_1_load_increase_pct": n1_load_jump_pct,
            "current_per_spine_utilization_pct": current_util_pct,
            "projected_n_minus_1_utilization_pct": n1_projected_util_pct,
            "exceeds_utilization_target": n1_over_target,
        },
        "findings": findings,
    }


def evaluate_evpn_ecmp(data: dict[str, Any]) -> dict[str, Any]:
    """Audit one or multiple VTEP /32 ECMP route entries."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"
    if "vtep_routes" in data:
        raw_routes = data["vtep_routes"]
        if not isinstance(raw_routes, list) or not raw_routes:
            raise ValueError("'vtep_routes' must be a non-empty list.")
        results = [audit_vtep_ecmp(item) for item in raw_routes]
    else:
        results = [audit_vtep_ecmp(data)]

    statuses = [r["status"] for r in results]
    if "FAIL" in statuses:
        overall_status = "FAIL"
    elif "WARN" in statuses:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return {
        "tool": "evpn-ecmp-health",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": overall_status,
        "summary": {
            "vtep_routes_evaluated": len(results),
            "pass_count": sum(1 for s in statuses if s == "PASS"),
            "warn_count": sum(1 for s in statuses if s == "WARN"),
            "fail_count": sum(1 for s in statuses if s == "FAIL"),
        },
        "routes": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN Spine-Leaf ECMP Health & Polarization Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VTEP ECMP telemetry")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_evpn_ecmp(data)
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
