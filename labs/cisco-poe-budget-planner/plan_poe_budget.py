#!/usr/bin/env python3
"""Cisco Catalyst 9300/9300X PoE & StackPower N+1 budget planner (stdlib only).

Models datasheet PSU wattage (including PWR-C1-1900WAC-P 115V vs 230V derating),
Catalyst 9300/9300X/9300L/9300LM system power overheads, StackPower N+1 pools,
UPS/PDU circuit failure shedding, C9300LM/C9300L hardware incompatibilities,
and Perpetual/Fast PoE startup surge risks across 802.3af/at/UPOE/802.3bt loads.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger("cisco_poe_budget_planner")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

POE_CLASSES_WATTS: dict[str, float] = {
    "802.3af": 15.4,
    "class0": 15.4,
    "class1": 4.0,
    "class2": 7.0,
    "class3": 15.4,
    "802.3at": 30.0,
    "class4": 30.0,
    "poe+": 30.0,
    "class5": 45.0,
    "upoe": 60.0,
    "class6": 60.0,
    "class7": 75.0,
    "802.3bt": 90.0,
    "802.3btclass8": 90.0,
    "class8": 90.0,
    "upoe+": 90.0,
}

PSU_CATALOG: dict[str, dict[str, Any]] = {
    "PWR-C1-350WAC": {"family": "PWR-C1", "watts_230v": 350, "watts_115v": 350},
    "PWR-C1-350WAC-P": {"family": "PWR-C1", "watts_230v": 350, "watts_115v": 350},
    "PWR-C1-715WAC": {"family": "PWR-C1", "watts_230v": 715, "watts_115v": 715},
    "PWR-C1-715WAC-P": {"family": "PWR-C1", "watts_230v": 715, "watts_115v": 715},
    "PWR-C1-1100WAC": {"family": "PWR-C1", "watts_230v": 1100, "watts_115v": 1100},
    "PWR-C1-1100WAC-P": {"family": "PWR-C1", "watts_230v": 1100, "watts_115v": 1100},
    "PWR-C1-1900WAC-P": {"family": "PWR-C1", "watts_230v": 1900, "watts_115v": 1500},
    "PWR-C1-440WDC": {"family": "PWR-C1", "watts_230v": 440, "watts_115v": 440},
    "PWR-C1-715WDC": {"family": "PWR-C1", "watts_230v": 715, "watts_115v": 715},
    "PWR-C6-600WAC": {"family": "PWR-C6", "watts_230v": 600, "watts_115v": 600},
    "PWR-C6-1KWAC": {"family": "PWR-C6", "watts_230v": 1000, "watts_115v": 1000},
}

SWITCH_PROFILES: dict[str, dict[str, Any]] = {
    "C9300-24P": {
        "ports": 24,
        "max_port_watts": 30.0,
        "system_overhead_w": 270,
        "max_poe_budget_w": 720,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-48P": {
        "ports": 48,
        "max_port_watts": 30.0,
        "system_overhead_w": 278,
        "max_poe_budget_w": 1440,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-24U": {
        "ports": 24,
        "max_port_watts": 60.0,
        "system_overhead_w": 270,
        "max_poe_budget_w": 1440,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-48U": {
        "ports": 48,
        "max_port_watts": 60.0,
        "system_overhead_w": 278,
        "max_poe_budget_w": 1800,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-24H": {
        "ports": 24,
        "max_port_watts": 90.0,
        "system_overhead_w": 270,
        "max_poe_budget_w": 2160,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-48H": {
        "ports": 48,
        "max_port_watts": 90.0,
        "system_overhead_w": 278,
        "max_poe_budget_w": 2880,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300X-24HX": {
        "ports": 24,
        "max_port_watts": 90.0,
        "system_overhead_w": 490,
        "max_poe_budget_w": 2160,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300X-48HX": {
        "ports": 48,
        "max_port_watts": 90.0,
        "system_overhead_w": 510,
        "max_poe_budget_w": 3290,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300-48T": {
        "ports": 48,
        "max_port_watts": 0.0,
        "system_overhead_w": 278,
        "max_poe_budget_w": 0,
        "stackpower_capable": True,
        "psu_family": "PWR-C1",
    },
    "C9300L-48P-4X": {
        "ports": 48,
        "max_port_watts": 30.0,
        "system_overhead_w": 210,
        "max_poe_budget_w": 1440,
        "stackpower_capable": False,
        "psu_family": "PWR-C1",
    },
    "C9300L-48PF-4X": {
        "ports": 48,
        "max_port_watts": 30.0,
        "system_overhead_w": 210,
        "max_poe_budget_w": 1440,
        "stackpower_capable": False,
        "psu_family": "PWR-C1",
    },
    "C9300LM-24U-4Y": {
        "ports": 24,
        "max_port_watts": 60.0,
        "system_overhead_w": 170,
        "max_poe_budget_w": 1440,
        "stackpower_capable": False,
        "psu_family": "PWR-C6",
    },
    "C9300LM-48U-4Y": {
        "ports": 48,
        "max_port_watts": 60.0,
        "system_overhead_w": 180,
        "max_poe_budget_w": 1440,
        "stackpower_capable": False,
        "psu_family": "PWR-C6",
    },
}


class PoeBudgetInputError(ValueError):
    """Raised when PoE inventory JSON or parameters fail schema validation."""


@dataclass(frozen=True)
class PoeFinding:
    """Single PoE budget, hardware compatibility, or redundancy finding."""

    severity: str
    category: str
    scope: str
    target_id: str
    limit_value: Any
    observed_value: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SwitchPoeSummary:
    """Per-switch PoE demand and PSU allocation breakdown."""

    switch_id: str
    model: str
    stackpower_pool: str | None
    installed_psu_watts: int
    system_overhead_w: int
    standalone_nominal_poe_w: int
    standalone_n_plus_1_poe_w: int
    poe_ports_used: int
    physical_ports: int
    poe_demand_w: float
    utilization_pct: float
    perpetual_poe: bool
    fast_poe: bool
    status: str


@dataclass(frozen=True)
class StackPowerPoolSummary:
    """StackPower ring N+1 and circuit/UPS failover summary."""

    pool_id: str
    member_switches: list[str]
    total_psu_watts: int
    total_system_overhead_w: int
    nominal_poe_budget_w: int
    n_plus_1_poe_budget_w: int
    worst_circuit_loss_poe_budget_w: int
    worst_circuit_name: str | None
    total_poe_demand_w: float
    n_plus_1_headroom_w: float
    status: str


@dataclass(frozen=True)
class PoeBudgetReport:
    """Aggregated Catalyst PoE and StackPower readiness report."""

    site_id: str
    status: str
    switches_evaluated: int
    stackpower_pools_evaluated: int
    total_poe_demand_w: float
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    switches: list[SwitchPoeSummary]
    stackpower_pools: list[StackPowerPoolSummary]
    findings: list[PoeFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _normalize_poe_class(raw_class: str, context: str) -> float:
    key = raw_class.strip().lower().replace(" ", "").replace("_", "").replace("-", "")
    if key not in POE_CLASSES_WATTS:
        raise PoeBudgetInputError(
            f"Unknown PoE class '{raw_class}' in {context}. Supported: 802.3af, 802.3at, UPOE, 802.3bt Class 8."
        )
    return POE_CLASSES_WATTS[key]


def load_poe_input(path: Path) -> dict[str, Any]:
    """Load and validate PoE budget planning JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise PoeBudgetInputError(f"Unable to read PoE input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise PoeBudgetInputError(f"Malformed JSON in PoE input '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise PoeBudgetInputError("PoE input root must be a JSON object.")
    switches = doc.get("switches")
    if not isinstance(switches, list) or not switches:
        raise PoeBudgetInputError("PoE input must define a non-empty 'switches' list.")

    seen: set[str] = set()
    for idx, sw in enumerate(switches):
        if not isinstance(sw, dict):
            raise PoeBudgetInputError(f"Switch entry at index {idx} must be an object.")
        sw_id = str(sw.get("switch_id", "")).strip()
        if not sw_id or sw_id in seen:
            raise PoeBudgetInputError(f"Empty or duplicate switch_id '{sw_id}' at index {idx}.")
        seen.add(sw_id)

        model = str(sw.get("model", "")).strip().upper()
        if model not in SWITCH_PROFILES:
            supported = ", ".join(sorted(SWITCH_PROFILES))
            raise PoeBudgetInputError(f"Switch '{sw_id}' unsupported model '{model}'. Supported: {supported}.")

        psus = sw.get("psus")
        if not isinstance(psus, list) or not psus:
            raise PoeBudgetInputError(f"Switch '{sw_id}' must define a non-empty 'psus' list.")
        if len(psus) > 2:
            raise PoeBudgetInputError(f"Switch '{sw_id}' cannot have more than 2 internal PSUs (got {len(psus)}).")
        for p_idx, psu in enumerate(psus):
            if not isinstance(psu, dict):
                raise PoeBudgetInputError(f"PSU {p_idx} on '{sw_id}' must be an object.")
            p_model = str(psu.get("model", "")).strip().upper()
            if p_model not in PSU_CATALOG:
                raise PoeBudgetInputError(f"Switch '{sw_id}' PSU {p_idx} unknown model '{p_model}'.")
            volt = psu.get("voltage_v", sw.get("line_voltage_v", 230))
            if isinstance(volt, bool) or not isinstance(volt, (int, float)) or float(volt) <= 0:
                raise PoeBudgetInputError(f"Switch '{sw_id}' PSU {p_idx} invalid voltage_v '{volt}'.")

        loads = sw.get("poe_loads", [])
        if not isinstance(loads, list):
            raise PoeBudgetInputError(f"Switch '{sw_id}' field 'poe_loads' must be a list.")
        for l_idx, ld in enumerate(loads):
            if not isinstance(ld, dict):
                raise PoeBudgetInputError(f"Load {l_idx} on '{sw_id}' must be an object.")
            cnt = ld.get("port_count")
            if isinstance(cnt, bool) or not isinstance(cnt, int) or cnt < 0:
                raise PoeBudgetInputError(f"Switch '{sw_id}' load {l_idx} invalid port_count '{cnt}'.")
            if "watts_per_port" in ld:
                wpp = ld["watts_per_port"]
                if isinstance(wpp, bool) or not isinstance(wpp, (int, float)) or float(wpp) < 0:
                    raise PoeBudgetInputError(f"Switch '{sw_id}' load {l_idx} invalid watts_per_port '{wpp}'.")
            elif "poe_class" in ld:
                _normalize_poe_class(str(ld["poe_class"]), f"{sw_id}.poe_loads[{l_idx}]")
            else:
                raise PoeBudgetInputError(f"Switch '{sw_id}' load {l_idx} requires 'poe_class' or 'watts_per_port'.")

    return doc


def _effective_psu_watts(psu_model: str, voltage_v: float) -> tuple[int, bool]:
    spec = PSU_CATALOG[psu_model]
    if voltage_v < 150.0:
        derated = spec["watts_115v"] < spec["watts_230v"]
        return int(spec["watts_115v"]), derated
    return int(spec["watts_230v"]), False


def evaluate_poe_budget(doc: dict[str, Any]) -> PoeBudgetReport:
    """Evaluate per-switch and StackPower N+1 PoE budgets and failure risks."""
    site_id = str(doc.get("site_id", "enterprise-poe-audit"))
    findings: list[PoeFinding] = []
    switch_summaries: list[SwitchPoeSummary] = []

    # Intermediate per-switch data used for both standalone and StackPower evaluation
    sw_records: list[dict[str, Any]] = []
    pool_members: dict[str, list[dict[str, Any]]] = defaultdict(list)

    for sw in doc["switches"]:
        sw_id = str(sw["switch_id"])
        model = str(sw["model"]).strip().upper()
        profile = SWITCH_PROFILES[model]
        pool_id = str(sw["stackpower_pool"]).strip() if sw.get("stackpower_pool") else None
        stackpower_requested = bool(sw.get("stackpower_enabled", False) or pool_id)
        perpetual_poe = bool(sw.get("perpetual_poe", False))
        fast_poe = bool(sw.get("fast_poe", False))

        sw_findings: list[PoeFinding] = []

        if stackpower_requested and not profile["stackpower_capable"]:
            sw_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="STACKPOWER_UNSUPPORTED_PLATFORM",
                    scope="SWITCH",
                    target_id=sw_id,
                    limit_value="C9300/C9300X only",
                    observed_value=model,
                    message=(
                        f"{model} does not support Cisco StackPower hardware power pooling "
                        "(StackWise-320 data stacking only; no StackPower ports)."
                    ),
                    remediation="Remove StackPower pooling/cables and rely on dual internal PSUs per chassis.",
                )
            )

        compatible_psus: list[dict[str, Any]] = []
        for idx, psu in enumerate(sw["psus"]):
            p_model = str(psu["model"]).strip().upper()
            p_spec = PSU_CATALOG[p_model]
            volt = float(psu.get("voltage_v", sw.get("line_voltage_v", 230)))
            circuit = str(psu.get("circuit", "A")).strip().upper()

            if p_spec["family"] != profile["psu_family"]:
                sw_findings.append(
                    PoeFinding(
                        severity="CRITICAL",
                        category="INCOMPATIBLE_PSU_FAMILY",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=profile["psu_family"],
                        observed_value=f"{p_model} ({p_spec['family']})",
                        message=(
                            f"PSU '{p_model}' ({p_spec['family']}) is mechanically/electrically incompatible "
                            f"with {model} (requires {profile['psu_family']} family)."
                        ),
                        remediation=f"Replace PSU slot {idx + 1} with a verified {profile['psu_family']} supply.",
                    )
                )
                continue

            eff_w, derated = _effective_psu_watts(p_model, volt)
            if derated:
                sw_findings.append(
                    PoeFinding(
                        severity="WARN",
                        category="PSU_115V_DERATING",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=f"{p_spec['watts_230v']}W @ 230V",
                        observed_value=f"{eff_w}W @ {volt:.0f}V",
                        message=(
                            f"PSU {p_model} on {sw_id} is derated from {p_spec['watts_230v']}W to "
                            f"{eff_w}W because line input is {volt:.0f}V AC (< 200V)."
                        ),
                        remediation="Provision 208V/230V AC PDU feeds for PWR-C1-1900WAC-P to unlock full 1900W output.",
                    )
                )
            compatible_psus.append({"model": p_model, "watts": eff_w, "circuit": circuit})

        # Compute PoE port demand
        total_ports_used = 0
        total_demand_w = 0.0
        for ld in sw.get("poe_loads", []):
            cnt = int(ld["port_count"])
            if "watts_per_port" in ld:
                wpp = float(ld["watts_per_port"])
                cls_name = f"custom({wpp:.1f}W)"
            else:
                cls_name = str(ld["poe_class"])
                wpp = _normalize_poe_class(cls_name, sw_id)
            total_ports_used += cnt
            total_demand_w += cnt * wpp

            if cnt > 0 and wpp > profile["max_port_watts"]:
                sw_findings.append(
                    PoeFinding(
                        severity="CRITICAL",
                        category="PORT_CLASS_EXCEEDS_SWITCH_CAPABILITY",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=f"{profile['max_port_watts']:.1f}W/port",
                        observed_value=f"{cls_name} ({wpp:.1f}W/port)",
                        message=(
                            f"{model} supports max {profile['max_port_watts']:.1f}W/port, cannot supply "
                            f"{cnt} port(s) at {wpp:.1f}W ({cls_name})."
                        ),
                        remediation="Move high-power 60W/90W endpoints to C9300-48U/48H/C9300X-48HX.",
                    )
                )

        if total_ports_used > profile["ports"]:
            sw_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="PORT_COUNT_EXCEEDS_CHASSIS",
                    scope="SWITCH",
                    target_id=sw_id,
                    limit_value=profile["ports"],
                    observed_value=total_ports_used,
                    message=f"Requested {total_ports_used} PoE ports exceed {model} physical port count ({profile['ports']}).",
                    remediation="Redistribute endpoints across stack members.",
                )
            )

        installed_w = sum(p["watts"] for p in compatible_psus)
        overhead_w = int(profile["system_overhead_w"])
        max_chassis_poe_w = int(profile["max_poe_budget_w"])
        nominal_poe_w = min(max_chassis_poe_w, max(0, installed_w - overhead_w))

        largest_psu_w = max((p["watts"] for p in compatible_psus), default=0)
        rem_after_1_psu_w = installed_w - largest_psu_w
        n_plus_1_poe_w = (
            min(max_chassis_poe_w, max(0, rem_after_1_psu_w - overhead_w))
            if len(compatible_psus) >= 2
            else 0
        )

        if total_demand_w > max_chassis_poe_w and max_chassis_poe_w > 0:
            sw_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="CHASSIS_MAX_POE_LIMIT_EXCEEDED",
                    scope="SWITCH",
                    target_id=sw_id,
                    limit_value=max_chassis_poe_w,
                    observed_value=round(total_demand_w, 1),
                    message=(
                        f"PoE load ({total_demand_w:.1f}W) exceeds {model} hardware PoE maximum "
                        f"({max_chassis_poe_w}W) regardless of StackPower sharing."
                    ),
                    remediation="Split UPOE/802.3bt devices across additional switches.",
                )
            )

        if any(p["model"].startswith("PWR-C1-350W") for p in compatible_psus) and total_demand_w > 0:
            sw_findings.append(
                PoeFinding(
                    severity="WARN",
                    category="LOW_CAPACITY_350W_PSU_ON_POE",
                    scope="SWITCH",
                    target_id=sw_id,
                    limit_value=">=715W PSU recommended for PoE",
                    observed_value="PWR-C1-350WAC",
                    message=f"{sw_id} uses a 350W PSU on a PoE-loaded switch (leaves minimal headroom above {overhead_w}W overhead).",
                    remediation="Upgrade PSU to PWR-C1-715WAC-P or higher for PoE deployments.",
                )
            )

        # Standalone redundancy/budget checks (skipped for pool redundancy if valid StackPower pool member)
        in_valid_pool = bool(pool_id and profile["stackpower_capable"])
        if not in_valid_pool:
            if total_demand_w > nominal_poe_w:
                sw_findings.append(
                    PoeFinding(
                        severity="CRITICAL",
                        category="NOMINAL_POE_BUDGET_EXCEEDED",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=nominal_poe_w,
                        observed_value=round(total_demand_w, 1),
                        message=(
                            f"Standalone PoE demand ({total_demand_w:.1f}W) exceeds available PoE budget "
                            f"({nominal_poe_w}W) on {sw_id}."
                        ),
                        remediation="Add/upgrade power supplies or reduce connected PoE PD load.",
                    )
                )
            if len(compatible_psus) < 2:
                sev = "CRITICAL" if total_demand_w > 0 else "WARN"
                sw_findings.append(
                    PoeFinding(
                        severity=sev,
                        category="N_PLUS_1_REDUNDANCY_DEFICIT",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=">=2 compatible PSUs",
                        observed_value=len(compatible_psus),
                        message=f"Standalone switch {sw_id} has only {len(compatible_psus)} compatible PSU; single PSU loss drops switch & PoE.",
                        remediation="Install redundant second PSU on independent UPS feed B.",
                    )
                )
            elif total_demand_w > n_plus_1_poe_w:
                shed_w = total_demand_w - n_plus_1_poe_w
                sw_findings.append(
                    PoeFinding(
                        severity="CRITICAL",
                        category="N_PLUS_1_REDUNDANCY_DEFICIT",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value=n_plus_1_poe_w,
                        observed_value=round(total_demand_w, 1),
                        message=(
                            f"Loss of one PSU on {sw_id} cuts PoE budget from {nominal_poe_w}W to {n_plus_1_poe_w}W, "
                            f"shedding {shed_w:.1f}W of PoE endpoints."
                        ),
                        remediation="Upgrade PSUs (e.g., 1100W/1900W) or join a StackPower N+1 pool.",
                    )
                )

            # Check UPS/circuit diversity on standalone 2-PSU switch
            circuits = {p["circuit"] for p in compatible_psus}
            if len(compatible_psus) >= 2 and len(circuits) == 1:
                only_feed = next(iter(circuits))
                sw_findings.append(
                    PoeFinding(
                        severity="CRITICAL" if total_demand_w > 0 else "WARN",
                        category="SINGLE_UPS_CIRCUIT_EXPOSURE",
                        scope="SWITCH",
                        target_id=sw_id,
                        limit_value="Feeds A + B",
                        observed_value=f"Feed {only_feed} only",
                        message=f"Both PSUs on {sw_id} share UPS circuit '{only_feed}'; circuit outage drops entire switch.",
                        remediation="Split PSU-1 to UPS Feed A and PSU-2 to UPS Feed B.",
                    )
                )

            # Perpetual / Fast PoE startup surge check
            if (perpetual_poe or fast_poe) and total_demand_w > 0:
                if total_demand_w > n_plus_1_poe_w or (nominal_poe_w > 0 and total_demand_w / nominal_poe_w > 0.85):
                    sev = "CRITICAL" if total_demand_w > n_plus_1_poe_w else "WARN"
                    sw_findings.append(
                        PoeFinding(
                            severity=sev,
                            category="PERPETUAL_FAST_POE_SURGE_RISK",
                            scope="SWITCH",
                            target_id=sw_id,
                            limit_value=f"<=85% nominal & <=N+1 ({n_plus_1_poe_w}W)",
                            observed_value=round(total_demand_w, 1),
                            message=(
                                f"Perpetual/Fast PoE enabled on {sw_id} with {total_demand_w:.1f}W load risks "
                                "inrush brownout or uncontrolled port drop during cold boot/reload."
                            ),
                            remediation="Configure `power inline port priority high` on critical APs/phones and ensure N+1 PSU margin.",
                        )
                    )

        util_pct = round((total_demand_w / nominal_poe_w) * 100.0, 1) if nominal_poe_w > 0 else (100.0 if total_demand_w > 0 else 0.0)
        sw_sevs = {f.severity for f in sw_findings}
        sw_status = "CRITICAL" if "CRITICAL" in sw_sevs else ("WARN" if "WARN" in sw_sevs else "PASS")

        findings.extend(sw_findings)
        summary = SwitchPoeSummary(
            switch_id=sw_id,
            model=model,
            stackpower_pool=pool_id,
            installed_psu_watts=installed_w,
            system_overhead_w=overhead_w,
            standalone_nominal_poe_w=nominal_poe_w,
            standalone_n_plus_1_poe_w=n_plus_1_poe_w,
            poe_ports_used=total_ports_used,
            physical_ports=profile["ports"],
            poe_demand_w=round(total_demand_w, 1),
            utilization_pct=util_pct,
            perpetual_poe=perpetual_poe,
            fast_poe=fast_poe,
            status=sw_status,
        )
        switch_summaries.append(summary)

        rec = {
            "switch_id": sw_id,
            "model": model,
            "profile": profile,
            "compatible_psus": compatible_psus,
            "installed_w": installed_w,
            "overhead_w": overhead_w,
            "demand_w": total_demand_w,
            "perpetual_poe": perpetual_poe,
            "fast_poe": fast_poe,
            "summary_idx": len(switch_summaries) - 1,
        }
        sw_records.append(rec)
        if pool_id and profile["stackpower_capable"]:
            pool_members[pool_id].append(rec)

    # Evaluate StackPower N+1 pools
    pool_summaries: list[StackPowerPoolSummary] = []
    for pool_id, members in sorted(pool_members.items()):
        pool_findings: list[PoeFinding] = []
        if len(members) > 4:
            pool_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="STACKPOWER_RING_SIZE_EXCEEDED",
                    scope="STACKPOWER_POOL",
                    target_id=pool_id,
                    limit_value=4,
                    observed_value=len(members),
                    message=f"StackPower ring '{pool_id}' contains {len(members)} switches (Cisco maximum is 4 per ring).",
                    remediation="Split stack into two <=4-switch StackPower power rings.",
                )
            )

        all_psus = [p for m in members for p in m["compatible_psus"]]
        total_psu_w = sum(p["watts"] for p in all_psus)
        total_overhead_w = sum(m["overhead_w"] for m in members)
        total_demand_w = sum(m["demand_w"] for m in members)

        nominal_pool_poe_w = max(0, total_psu_w - total_overhead_w)
        largest_pool_psu_w = max((p["watts"] for p in all_psus), default=0)
        n_plus_1_pool_poe_w = max(0, (total_psu_w - largest_pool_psu_w) - total_overhead_w)

        if total_demand_w > nominal_pool_poe_w:
            pool_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="STACKPOWER_NOMINAL_DEFICIT",
                    scope="STACKPOWER_POOL",
                    target_id=pool_id,
                    limit_value=nominal_pool_poe_w,
                    observed_value=round(total_demand_w, 1),
                    message=(
                        f"StackPower pool '{pool_id}' demand ({total_demand_w:.1f}W) exceeds nominal pool PoE "
                        f"capacity ({nominal_pool_poe_w}W)."
                    ),
                    remediation="Upgrade pool PSUs or rebalance PoE loads across closets.",
                )
            )

        if total_demand_w > n_plus_1_pool_poe_w:
            pool_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="STACKPOWER_N_PLUS_1_DEFICIT",
                    scope="STACKPOWER_POOL",
                    target_id=pool_id,
                    limit_value=n_plus_1_pool_poe_w,
                    observed_value=round(total_demand_w, 1),
                    message=(
                        f"StackPower pool '{pool_id}' N+1 PSU loss reduces pool PoE budget to "
                        f"{n_plus_1_pool_poe_w}W, failing {total_demand_w:.1f}W demand."
                    ),
                    remediation="Add spare PSU capacity or upgrade 715W supplies to 1100W/1900W.",
                )
            )

        # Simulate UPS / Circuit feed outage across StackPower ring
        circuits = sorted({p["circuit"] for p in all_psus})
        worst_circuit_name: str | None = None
        worst_circuit_poe_w = n_plus_1_pool_poe_w
        if len(circuits) == 1 and all_psus:
            only_c = circuits[0]
            worst_circuit_name = only_c
            worst_circuit_poe_w = 0
            pool_findings.append(
                PoeFinding(
                    severity="CRITICAL",
                    category="SINGLE_UPS_CIRCUIT_EXPOSURE",
                    scope="STACKPOWER_POOL",
                    target_id=pool_id,
                    limit_value="Balanced Feeds A + B",
                    observed_value=f"All PSUs on Feed {only_c}",
                    message=f"All StackPower PSUs in '{pool_id}' depend on UPS circuit '{only_c}'; single UPS outage blacks out entire stack.",
                    remediation="Balance half of pool PSUs to UPS Feed A and half to UPS Feed B.",
                )
            )
        elif circuits:
            for c in circuits:
                rem_w = sum(p["watts"] for p in all_psus if p["circuit"] != c)
                rem_poe_w = max(0, rem_w - total_overhead_w)
                if rem_poe_w <= worst_circuit_poe_w or worst_circuit_name is None:
                    worst_circuit_poe_w = rem_poe_w
                    worst_circuit_name = c
                if rem_w < total_overhead_w:
                    pool_findings.append(
                        PoeFinding(
                            severity="CRITICAL",
                            category="CIRCUIT_FAILOVER_SWITCH_BROWNOUT",
                            scope="STACKPOWER_POOL",
                            target_id=pool_id,
                            limit_value=total_overhead_w,
                            observed_value=rem_w,
                            message=(
                                f"Failure of UPS circuit '{c}' leaves {rem_w}W in pool '{pool_id}', "
                                f"below switch base overhead ({total_overhead_w}W)!"
                            ),
                            remediation="Increase surviving feed PSU capacity so either Feed A or Feed B sustains switch base load.",
                        )
                    )
                elif total_demand_w > rem_poe_w:
                    pool_findings.append(
                        PoeFinding(
                            severity="CRITICAL",
                            category="CIRCUIT_FAILOVER_POE_DEFICIT",
                            scope="STACKPOWER_POOL",
                            target_id=pool_id,
                            limit_value=rem_poe_w,
                            observed_value=round(total_demand_w, 1),
                            message=(
                                f"Failure of UPS circuit '{c}' cuts pool '{pool_id}' PoE capacity to {rem_poe_w}W "
                                f"(below {total_demand_w:.1f}W demand)."
                            ),
                            remediation="Provision N+N feed capacity or configure PoE port shutdown priorities.",
                        )
                    )

        # Check Perpetual / Fast PoE surge across pool
        if any(m["perpetual_poe"] or m["fast_poe"] for m in members) and total_demand_w > 0:
            if total_demand_w > n_plus_1_pool_poe_w or (nominal_pool_poe_w > 0 and total_demand_w / nominal_pool_poe_w > 0.85):
                sev = "CRITICAL" if total_demand_w > n_plus_1_pool_poe_w else "WARN"
                pool_findings.append(
                    PoeFinding(
                        severity=sev,
                        category="PERPETUAL_FAST_POE_SURGE_RISK",
                        scope="STACKPOWER_POOL",
                        target_id=pool_id,
                        limit_value=f"<=85% nominal & <=N+1 ({n_plus_1_pool_poe_w}W)",
                        observed_value=round(total_demand_w, 1),
                        message=(
                            f"Perpetual/Fast PoE active on StackPower pool '{pool_id}' at {total_demand_w:.1f}W "
                            f"(N+1 capacity {n_plus_1_pool_poe_w}W) risks reload/cold-start power surge."
                        ),
                        remediation="Assign PoE port priorities and preserve >= 15% surge reserve above N+1 budget.",
                    )
                )

        findings.extend(pool_findings)
        pool_sevs = {f.severity for f in pool_findings}
        # Escalate pool status if any member switch itself has CRITICAL
        member_sevs = {switch_summaries[m["summary_idx"]].status for m in members}
        if "CRITICAL" in pool_sevs or "CRITICAL" in member_sevs:
            pool_status = "CRITICAL"
        elif "WARN" in pool_sevs or "WARN" in member_sevs:
            pool_status = "WARN"
        else:
            pool_status = "PASS"

        pool_summaries.append(
            StackPowerPoolSummary(
                pool_id=pool_id,
                member_switches=[m["switch_id"] for m in members],
                total_psu_watts=total_psu_w,
                total_system_overhead_w=total_overhead_w,
                nominal_poe_budget_w=nominal_pool_poe_w,
                n_plus_1_poe_budget_w=n_plus_1_pool_poe_w,
                worst_circuit_loss_poe_budget_w=worst_circuit_poe_w,
                worst_circuit_name=worst_circuit_name,
                total_poe_demand_w=round(total_demand_w, 1),
                n_plus_1_headroom_w=round(n_plus_1_pool_poe_w - total_demand_w, 1),
                status=pool_status,
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.target_id, f.category))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    else:
        status = "PASS"

    return PoeBudgetReport(
        site_id=site_id,
        status=status,
        switches_evaluated=len(switch_summaries),
        stackpower_pools_evaluated=len(pool_summaries),
        total_poe_demand_w=round(sum(s.poe_demand_w for s in switch_summaries), 1),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        switches=switch_summaries,
        stackpower_pools=pool_summaries,
        findings=findings,
    )


def render_json(report: PoeBudgetReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: PoeBudgetReport) -> str:
    """Render Markdown PoE and StackPower budget report."""
    lines = [
        f"# Cisco Catalyst 9300/9300X PoE & StackPower Budget Report (`{report.site_id}`)",
        "",
        f"- **Overall Status:** `{report.status}`",
        f"- **Switches Evaluated:** {report.switches_evaluated} | **StackPower Pools:** {report.stackpower_pools_evaluated} | **Total Demand:** {report.total_poe_demand_w:.1f} W",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
        "## Per-Switch PoE Allocation",
        "",
        "| Switch | Model | Pool | Installed PSU (W) | Overhead (W) | Standalone PoE (W) | Demand (W) | Util % | Status |",
        "| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | --- |",
    ]
    for s in report.switches:
        pool_label = f"`{s.stackpower_pool}`" if s.stackpower_pool else "standalone"
        lines.append(
            f"| `{s.switch_id}` | `{s.model}` | {pool_label} | {s.installed_psu_watts} | "
            f"{s.system_overhead_w} | {s.standalone_nominal_poe_w} | {s.poe_demand_w:.1f} | "
            f"{s.utilization_pct:.1f}% | `{s.status}` |"
        )

    if report.stackpower_pools:
        lines.extend([
            "",
            "## StackPower N+1 & UPS Circuit Failover Summary",
            "",
            "| Pool ID | Members | Pool PSU (W) | Nominal PoE (W) | N+1 PoE (W) | Worst Circuit Loss (W) | Demand (W) | N+1 Margin (W) | Status |",
            "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |",
        ])
        for p in report.stackpower_pools:
            lines.append(
                f"| `{p.pool_id}` | {len(p.member_switches)} | {p.total_psu_watts} | "
                f"{p.nominal_poe_budget_w} | {p.n_plus_1_poe_budget_w} | "
                f"{p.worst_circuit_loss_poe_budget_w} (`{p.worst_circuit_name or '-'}`) | "
                f"{p.total_poe_demand_w:.1f} | {p.n_plus_1_headroom_w:.1f} | `{p.status}` |"
            )

    if report.findings:
        lines.extend([
            "",
            "## Findings & Remediation",
            "",
            "| Severity | Scope | Target | Category | Limit | Observed | Message |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.scope}` | `{f.target_id}` | `{f.category}` | "
                f"`{f.limit_value}` | `{f.observed_value}` | {f.message} |"
            )

    lines.extend([
        "",
        "## Pre-Change & Rollback Guardrail",
        "",
        "> Always verify `show power inline`, `show env power all`, and `show stack-power` before enabling `power inline port poe-ha` (Perpetual PoE) or `fast-poe`, and configure `power inline port priority high` on critical APs/cameras prior to maintenance.",
    ])
    return "\n".join(lines)


def should_fail(report: PoeBudgetReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Plan Catalyst 9300/9300X PoE budgets, 115V/230V derating, and StackPower N+1 failover."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to PoE inventory JSON (default: bundled sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
        default="critical",
        help="Minimum severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        "--output",
        dest="out",
        type=Path,
        help="Optional file path to write report (writes stdout if omitted).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured stderr logging level (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_poe_input(args.input)
    except PoeBudgetInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = evaluate_poe_budget(doc)
    LOGGER.info(
        "Evaluated %d switch(es) across %d StackPower pool(s) -> status=%s demand=%.1fW",
        report.switches_evaluated,
        report.stackpower_pools_evaluated,
        report.status,
        report.total_poe_demand_w,
    )

    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
