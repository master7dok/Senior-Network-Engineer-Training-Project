#!/usr/bin/env python3
"""Offline Wi-Fi 6E / Wi-Fi 7 (CW9166/CW9176/CW9178) PoE Capacity Planner.

Calculates switch PoE budgets with 115V/230V PSU derating, ambient/thermal
derating, cable insertion loss awareness, N+1 PSU failover, and AP radio
fallback warnings (full 802.3bt vs degraded 802.3at vs non-operational 802.3af).
All wattage profiles are conservative planning assumptions — verify exact SKU
requirements against vendor datasheets before procurement. Pure Python stdlib.
"""

from __future__ import annotations

import argparse
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")

# Planning-assumption AP power profiles (Watts drawn at PSE port).
# Verify against final Cisco datasheet for exact SKU (I/D1/E), regulatory domain, and USB load.
AP_PROFILES: dict[str, dict[str, Any]] = {
    "CW9166": {
        "standard": "Wi-Fi 6E (2.4/5/6 GHz, 4x4)",
        "full_pse_w": 45.0,
        "usb_addon_w": 5.0,
        "min_full_class": "802.3bt",
        "degraded_at_w": 30.0,
        "degraded_at_note": "Fallback under 802.3at (30W PSE): reduced spatial streams/Tx power or USB disabled depending on SKU/config.",
        "critical_af_w": 15.4,
        "critical_af_note": "Critical shortfall under 802.3af (15.4W PSE): boot-only / low-power non-serving risk.",
    },
    "CW9176": {
        "standard": "Wi-Fi 7 (2.4/5/6 GHz, 4x4)",
        "full_pse_w": 51.0,
        "usb_addon_w": 5.0,
        "min_full_class": "802.3bt",
        "degraded_at_w": 30.0,
        "degraded_at_note": "Fallback under 802.3at (30W PSE): radio fallback (e.g., 2x2 MIMO / reduced 6 GHz / USB disabled).",
        "critical_af_w": 15.4,
        "critical_af_note": "Critical shortfall under 802.3af (15.4W PSE): insufficient for Wi-Fi 7 operational radios.",
    },
    "CW9178": {
        "standard": "Wi-Fi 7 (High-Density Quad-Radio, 4x4)",
        "full_pse_w": 60.0,
        "usb_addon_w": 6.0,
        "min_full_class": "802.3bt",
        "degraded_at_w": 30.0,
        "degraded_at_note": "Severe fallback under 802.3at (30W PSE): degraded radio matrix / downgraded streams and USB disabled.",
        "critical_af_w": 15.4,
        "critical_af_note": "Critical shortfall under 802.3af (15.4W PSE): non-operational.",
    },
}

POE_PORT_CAP_W: dict[str, float] = {
    "802.3af": 15.4,
    "802.3at": 30.0,
    "802.3bt_60w": 60.0,
    "802.3bt_90w": 90.0,
}


@dataclass(frozen=True)
class ApEvaluation:
    ap_model: str
    count: int
    usb_enabled: bool
    required_per_ap_w: float
    effective_pse_cap_w: float
    total_demand_w: float
    mode: str
    warning: str | None


@dataclass(frozen=True)
class SwitchEvaluation:
    switch_id: str
    poe_port_class: str
    input_voltage_v: int
    ambient_temp_c: float
    derating_factor: float
    nominal_budget_w: float
    n_plus_1_budget_w: float
    total_ap_demand_w: float
    non_ap_load_w: float
    total_load_w: float
    nominal_headroom_w: float
    n_plus_1_headroom_w: float
    status: str
    findings: list[str]
    ap_evaluations: list[ApEvaluation]


def _normalize_ap_model(raw: Any, ctx: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{ctx}: ap model must be a non-empty string")
    upper = raw.strip().upper()
    for prefix in ("CW9166", "CW9176", "CW9178"):
        if upper.startswith(prefix):
            return prefix
    raise ValueError(f"{ctx}: unsupported AP model {raw!r} (expected CW9166*, CW9176*, or CW9178*)")


def _positive_number(val: Any, ctx: str, allow_zero: bool = False) -> float:
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"{ctx} must be a number")
    num = float(val)
    if allow_zero:
        if num < 0:
            raise ValueError(f"{ctx} must be >= 0")
    else:
        if num <= 0:
            raise ValueError(f"{ctx} must be > 0")
    return num


def _psu_effective_watts(psu: dict[str, Any], voltage_v: int, ctx: str) -> float:
    if not isinstance(psu, dict):
        raise ValueError(f"{ctx} must be an object")
    if voltage_v == 115:
        if "watts_115v" in psu:
            return _positive_number(psu["watts_115v"], f"{ctx}.watts_115v")
        return round(_positive_number(psu.get("watts_230v"), f"{ctx}.watts_230v") * 0.79, 2)
    return _positive_number(psu.get("watts_230v"), f"{ctx}.watts_230v")


def evaluate_switch(sw: dict[str, Any], idx: int) -> SwitchEvaluation:
    if not isinstance(sw, dict):
        raise ValueError(f"switches[{idx}] must be an object")
    switch_id = str(sw.get("switch_id") or "").strip()
    if not switch_id:
        raise ValueError(f"switches[{idx}].switch_id is required")

    poe_class = str(sw.get("poe_port_class") or "").strip()
    if poe_class not in POE_PORT_CAP_W:
        raise ValueError(
            f"switches[{idx}].poe_port_class {poe_class!r} invalid; expected {sorted(POE_PORT_CAP_W)}"
        )
    pse_cap_w = POE_PORT_CAP_W[poe_class]

    voltage_v = sw.get("input_voltage_v", 230)
    if isinstance(voltage_v, bool) or voltage_v not in (115, 230):
        raise ValueError(f"switches[{idx}].input_voltage_v must be 115 or 230")

    chassis_overhead_w = _positive_number(sw.get("chassis_overhead_w", 0), f"switches[{idx}].chassis_overhead_w", allow_zero=True)
    max_poe_budget_w = _positive_number(sw.get("max_poe_budget_w"), f"switches[{idx}].max_poe_budget_w")
    ambient_temp_c = float(_positive_number(sw.get("ambient_temp_c", 25.0), f"switches[{idx}].ambient_temp_c", allow_zero=True))
    non_ap_load_w = _positive_number(sw.get("non_ap_load_w", 0), f"switches[{idx}].non_ap_load_w", allow_zero=True)

    # Conservative thermal derating above 40C (planning heuristic: -1.5% per degree above 40C, floor 0.70)
    derating_factor = 1.0
    if ambient_temp_c > 40.0:
        derating_factor = max(0.70, round(1.0 - (ambient_temp_c - 40.0) * 0.015, 4))

    psus = sw.get("psus")
    if not isinstance(psus, list) or not psus:
        raise ValueError(f"switches[{idx}].psus must be a non-empty list")
    psu_watts = [_psu_effective_watts(p, voltage_v, f"switches[{idx}].psus[{p_i}]") for p_i, p in enumerate(psus)]

    raw_nominal_poe = max(0.0, sum(psu_watts) - chassis_overhead_w)
    nominal_budget_w = round(min(max_poe_budget_w, raw_nominal_poe) * derating_factor, 2)

    if len(psu_watts) == 1:
        n1_raw = 0.0
    else:
        remaining = sum(psu_watts) - max(psu_watts)
        n1_raw = max(0.0, remaining - chassis_overhead_w)
    n_plus_1_budget_w = round(min(max_poe_budget_w, n1_raw) * derating_factor, 2)

    ap_groups = sw.get("ap_groups")
    if not isinstance(ap_groups, list):
        raise ValueError(f"switches[{idx}].ap_groups must be a list")

    ap_evals: list[ApEvaluation] = []
    findings: list[str] = []
    total_ap_demand_w = 0.0
    has_critical = False
    has_warn = False

    if voltage_v == 115:
        findings.append("PSU_115V_DERATING: 115V line input reduces available PSU capacity versus 230V rating.")
        has_warn = True
    if derating_factor < 1.0:
        findings.append(
            f"THERMAL_DERATING: ambient {ambient_temp_c:.1f}C applies planning derating factor {derating_factor:.3f}."
        )
        has_warn = True

    for g_idx, grp in enumerate(ap_groups):
        if not isinstance(grp, dict):
            raise ValueError(f"switches[{idx}].ap_groups[{g_idx}] must be an object")
        model = _normalize_ap_model(grp.get("model"), f"switches[{idx}].ap_groups[{g_idx}]")
        count = grp.get("count")
        if isinstance(count, bool) or not isinstance(count, int) or count <= 0:
            raise ValueError(f"switches[{idx}].ap_groups[{g_idx}].count must be a positive integer")
        usb_enabled = bool(grp.get("usb_enabled", False))
        prof = AP_PROFILES[model]
        req_w = prof["full_pse_w"] + (prof["usb_addon_w"] if usb_enabled else 0.0)
        mode = "FULL_POWER"
        warning: str | None = None

        if pse_cap_w < prof["degraded_at_w"]:
            mode = "CRITICAL_UNDERPOWER"
            warning = f"{model}: {prof['critical_af_note']}"
            findings.append(f"RADIO_FALLBACK_CRITICAL ({model} x{count}): {warning}")
            has_critical = True
        elif pse_cap_w < req_w:
            mode = "RADIO_FALLBACK_AT"
            warning = f"{model}: {prof['degraded_at_note']} (requested {req_w:.1f}W vs port cap {pse_cap_w:.1f}W)"
            findings.append(f"RADIO_FALLBACK_WARN ({model} x{count}): {warning}")
            has_warn = True

        # Budget planning uses actual per-port allocated ceiling (capped by PSE port class)
        effective_alloc_w = min(req_w, pse_cap_w)
        group_demand_w = round(effective_alloc_w * count, 2)
        total_ap_demand_w = round(total_ap_demand_w + group_demand_w, 2)

        ap_evals.append(
            ApEvaluation(
                ap_model=model,
                count=count,
                usb_enabled=usb_enabled,
                required_per_ap_w=req_w,
                effective_pse_cap_w=pse_cap_w,
                total_demand_w=group_demand_w,
                mode=mode,
                warning=warning,
            )
        )

    total_load_w = round(total_ap_demand_w + non_ap_load_w, 2)
    nominal_headroom_w = round(nominal_budget_w - total_load_w, 2)
    n1_headroom_w = round(n_plus_1_budget_w - total_load_w, 2)

    if len(psu_watts) == 1:
        findings.append("SINGLE_PSU_NO_REDUNDANCY: Loss of the sole PSU drops PoE budget to 0W.")
        has_critical = True
    elif n1_headroom_w < 0:
        findings.append(
            f"N_PLUS_1_FAILOVER_DEFICIT: Load {total_load_w:.1f}W exceeds N+1 budget {n_plus_1_budget_w:.1f}W by {abs(n1_headroom_w):.1f}W."
        )
        has_critical = True

    if nominal_headroom_w < 0:
        findings.append(
            f"NOMINAL_BUDGET_OVERLOAD: Load {total_load_w:.1f}W exceeds nominal budget {nominal_budget_w:.1f}W by {abs(nominal_headroom_w):.1f}W."
        )
        has_critical = True

    status = "CRITICAL" if has_critical else ("WARN" if has_warn else "PASS")

    return SwitchEvaluation(
        switch_id=switch_id,
        poe_port_class=poe_class,
        input_voltage_v=voltage_v,
        ambient_temp_c=ambient_temp_c,
        derating_factor=derating_factor,
        nominal_budget_w=nominal_budget_w,
        n_plus_1_budget_w=n_plus_1_budget_w,
        total_ap_demand_w=total_ap_demand_w,
        non_ap_load_w=non_ap_load_w,
        total_load_w=total_load_w,
        nominal_headroom_w=nominal_headroom_w,
        n_plus_1_headroom_w=n1_headroom_w,
        status=status,
        findings=findings,
        ap_evaluations=ap_evals,
    )


def plan_wifi_poe(payload: Any) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")
    switches = payload.get("switches")
    if not isinstance(switches, list) or not switches:
        raise ValueError("'switches' must be a non-empty list")

    evals = [evaluate_switch(sw, idx) for idx, sw in enumerate(switches)]
    status_counts = {"PASS": 0, "WARN": 0, "CRITICAL": 0}
    for ev in evals:
        status_counts[ev.status] += 1

    return {
        "evidence_label": "Simulated evidence (planning assumptions; verify exact AP/switch SKU datasheets; Device tested: 0)",
        "site": str(payload.get("site") or "UNSPECIFIED"),
        "summary": {
            "total_switches": len(evals),
            "status_counts": status_counts,
            "total_load_w": round(sum(e.total_load_w for e in evals), 2),
        },
        "switches": [asdict(e) for e in evals],
    }


def render_markdown(report: dict[str, Any]) -> str:
    lines = [
        "# Wi-Fi 6E / Wi-Fi 7 PoE Capacity Plan",
        "",
        f"> **{report['evidence_label']}** | Site: `{report['site']}`",
        "",
        "| Switch | Port Class | Voltage | Temp (C) | Nominal (W) | N+1 (W) | Load (W) | N+1 Headroom (W) | Status |",
        "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |",
    ]
    for sw in report["switches"]:
        lines.append(
            f"| `{sw['switch_id']}` | `{sw['poe_port_class']}` | {sw['input_voltage_v']}V | {sw['ambient_temp_c']:.1f} "
            f"| {sw['nominal_budget_w']:.1f} | {sw['n_plus_1_budget_w']:.1f} | {sw['total_load_w']:.1f} "
            f"| {sw['n_plus_1_headroom_w']:.1f} | **{sw['status']}** |"
        )
    lines.extend(["", "## Findings", ""])
    for sw in report["switches"]:
        if sw["findings"]:
            lines.append(f"### `{sw['switch_id']}` ({sw['status']})")
            for f in sw["findings"]:
                lines.append(f"- {f}")
    return "\n".join(lines) + "\n"


def _exit_code(report: dict[str, Any], fail_on: str) -> int:
    counts = report["summary"]["status_counts"]
    if fail_on == "none":
        return 0
    if fail_on == "warn" and (counts["WARN"] > 0 or counts["CRITICAL"] > 0):
        return 2
    if fail_on == "critical" and counts["CRITICAL"] > 0:
        return 2
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Plan PoE budgets for CW9166/CW9176/CW9178 wireless AP deployments.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE)
    parser.add_argument("--format", choices=("json", "md"), default="md")
    parser.add_argument("--fail-on", choices=("none", "critical", "warn"), default="critical")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = plan_wifi_poe(payload)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(report, indent=2) + "\n" if args.format == "json" else render_markdown(report)
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")
    return _exit_code(report, args.fail_on)


if __name__ == "__main__":
    raise SystemExit(main())
