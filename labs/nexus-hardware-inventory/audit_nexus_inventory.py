#!/usr/bin/env python3
"""Offline Nexus 9300/9500 hardware, airflow, lifecycle, and TCAM auditor (stdlib only).

Audits synthetic Nexus 9000 inventory snapshots for:
1. Chassis, line card, supervisor, and fabric module health & EoS/EoL status.
2. Airflow direction alignment (PSI vs PSE) across chassis, PSUs, and fan trays.
3. ASIC/SKU generation mixing (EX vs FX/FX2/FX3 vs GX/GX2) within N9K-C9500 chassis
   and across vPC peer groups / fabric tiers.
4. N+1 PSU and fan-tray redundancy plus power draw headroom.
5. Hardware TCAM region utilization against warning (75%) and critical (90%) gates.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
from datetime import date
import json
import logging
from pathlib import Path
import re
from typing import Any

LOGGER = logging.getLogger("nexus_hardware_inventory")

SEVERITY_ORDER = {"INFO": 1, "WARNING": 2, "CRITICAL": 3}
VALID_AIRFLOWS = frozenset({"PSI", "PSE"})
DEFAULT_TCAM_WARN_PCT = 75.0
DEFAULT_TCAM_CRITICAL_PCT = 90.0
APPROACHING_EOL_DAYS = 365


class InventoryInputError(ValueError):
    """Raised when synthetic Nexus hardware inventory JSON fails validation."""


@dataclass(frozen=True)
class InventoryFinding:
    """Single hardware inventory audit finding."""

    severity: str
    category: str
    device: str
    component: str
    expected: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class DeviceInventorySummary:
    """Per-switch Nexus hardware inventory summary."""

    device: str
    model: str
    chassis_family: str
    sku_generation: str
    peer_group: str
    expected_airflow: str
    healthy_psus: int
    total_psus: int
    healthy_fans: int
    total_fans: int
    max_tcam_pct: float
    status: str  # HEALTHY, WARNING, CRITICAL
    critical_count: int
    warning_count: int
    findings: list[InventoryFinding]


@dataclass(frozen=True)
class HardwareInventoryReport:
    """Fleet-wide Nexus 9300/9500 hardware inventory audit report."""

    audit_id: str
    audit_date: str
    simulated_evidence: bool
    device_tested: int
    overall_status: str  # HEALTHY, WARNING, CRITICAL
    devices_evaluated: int
    healthy_devices: int
    warning_devices: int
    critical_devices: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    devices: list[DeviceInventorySummary]
    findings: list[InventoryFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_dict(obj: Any, ctx: str) -> dict[str, Any]:
    if not isinstance(obj, dict):
        raise InventoryInputError(f"Expected JSON object at '{ctx}'.")
    return obj


def _require_list(obj: Any, ctx: str) -> list[Any]:
    if not isinstance(obj, list):
        raise InventoryInputError(f"Expected JSON list at '{ctx}'.")
    return obj


def _require_str(val: Any, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise InventoryInputError(f"Expected non-empty string at '{ctx}'.")
    return val.strip()


def _require_non_neg_int(val: Any, ctx: str) -> int:
    if isinstance(val, bool) or not isinstance(val, int) or val < 0:
        raise InventoryInputError(f"Expected non-negative integer at '{ctx}', got {val!r}.")
    return val


def _parse_iso_date(val: Any, ctx: str) -> date:
    s = _require_str(val, ctx)
    try:
        return date.fromisoformat(s)
    except ValueError as exc:
        raise InventoryInputError(f"Invalid ISO date '{s}' at '{ctx}'.") from exc


def extract_sku_generation(model: str) -> str:
    """Infer Cloud Scale / Nexus ASIC generation token (EX, FX, FX2, FX3, GX, GX2) from SKU."""
    upper = model.strip().upper()
    match = re.search(r"-(EX|FX3|FX2|FXP|FX|GX2B|GX2A|GX2|GX)\b", upper)
    if match:
        tok = match.group(1)
        if tok.startswith("GX2"):
            return "GX2"
        return tok
    if upper.startswith(("N9K-C95", "N9K-X97", "N9K-C9504-FM-E", "N9K-C9508-FM-E")):
        if "-E" in upper:
            return "EX"
        if "-G" in upper:
            return "GX"
    return "GENERIC"


def resolve_chassis_family(model: str) -> str:
    """Classify model into N9300 or N9500."""
    upper = model.strip().upper()
    if "C95" in upper or upper.startswith("N9K-C95"):
        return "N9500"
    if "C93" in upper or upper.startswith("N9K-C93"):
        return "N9300"
    raise InventoryInputError(
        f"Unsupported Nexus chassis model '{model}'. Expected Nexus 9300 (N9K-C93*) or 9500 (N9K-C95*)."
    )


def load_inventory_input(path: Path) -> dict[str, Any]:
    """Load and validate synthetic Nexus hardware inventory JSON."""
    if not path.is_file():
        raise InventoryInputError(f"Input file not found: '{path}'.")
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise InventoryInputError(f"Failed to parse JSON '{path}': {exc}") from exc

    doc = _require_dict(raw, "root")
    if "audit_date" in doc:
        _parse_iso_date(doc["audit_date"], "audit_date")

    devices = _require_list(doc.get("devices"), "devices")
    if not devices:
        raise InventoryInputError("'devices' list must not be empty.")

    seen_hosts: set[str] = set()
    for idx, dev in enumerate(devices):
        d = _require_dict(dev, f"devices[{idx}]")
        hostname = _require_str(d.get("hostname"), f"devices[{idx}].hostname")
        if hostname in seen_hosts:
            raise InventoryInputError(f"Duplicate device hostname '{hostname}'.")
        seen_hosts.add(hostname)

        model = _require_str(d.get("model"), f"devices[{idx}].model")
        resolve_chassis_family(model)

        airflow = _require_str(d.get("expected_airflow"), f"devices[{idx}].expected_airflow").upper()
        if airflow not in VALID_AIRFLOWS:
            raise InventoryInputError(
                f"Invalid expected_airflow '{airflow}' on '{hostname}'. Must be 'PSI' or 'PSE'."
            )

        eos = _parse_iso_date(d["eos_date"], f"devices[{idx}].eos_date") if d.get("eos_date") else None
        eol = _parse_iso_date(d["ldos_date"], f"devices[{idx}].ldos_date") if d.get("ldos_date") else None
        if eos and eol and eol < eos:
            raise InventoryInputError(
                f"Device '{hostname}' has ldos_date ({eol}) earlier than eos_date ({eos})."
            )

        for list_key in ("modules", "psus", "fans", "tcam_regions"):
            if list_key in d and d[list_key] is not None:
                _require_list(d[list_key], f"devices[{idx}].{list_key}")

        for t_idx, tcam in enumerate(d.get("tcam_regions") or []):
            td = _require_dict(tcam, f"devices[{idx}].tcam_regions[{t_idx}]")
            _require_str(td.get("region"), f"devices[{idx}].tcam_regions[{t_idx}].region")
            used = _require_non_neg_int(td.get("used"), f"devices[{idx}].tcam_regions[{t_idx}].used")
            total = _require_non_neg_int(td.get("total"), f"devices[{idx}].tcam_regions[{t_idx}].total")
            if total == 0:
                raise InventoryInputError(f"TCAM total must be > 0 on '{hostname}' region '{td.get('region')}'.")
            if used > total:
                raise InventoryInputError(
                    f"Contradictory TCAM telemetry on '{hostname}' region '{td.get('region')}': used ({used}) > total ({total})."
                )

    return doc


def _check_lifecycle(
    hostname: str,
    component: str,
    eos_raw: str | None,
    ldos_raw: str | None,
    audit_dt: date,
    findings: list[InventoryFinding],
) -> None:
    if not eos_raw and not ldos_raw:
        return
    eos_dt = date.fromisoformat(eos_raw) if eos_raw else None
    ldos_dt = date.fromisoformat(ldos_raw) if ldos_raw else None
    if eos_dt and ldos_dt and ldos_dt < eos_dt:
        raise InventoryInputError(f"{hostname}:{component} has ldos_date < eos_date.")

    if ldos_dt and audit_dt >= ldos_dt:
        findings.append(
            InventoryFinding(
                severity="CRITICAL",
                category="HARDWARE_PAST_EOL",
                device=hostname,
                component=component,
                expected=f"audit_date < ldos_date ({ldos_dt.isoformat()})",
                observed=audit_dt.isoformat(),
                message=f"{component} passed Last Date of Support ({ldos_dt.isoformat()}) and is unsupported.",
                remediation="Schedule hardware replacement before NX-OS upgrades or production expansion.",
            )
        )
    elif ldos_dt and (ldos_dt - audit_dt).days <= APPROACHING_EOL_DAYS:
        findings.append(
            InventoryFinding(
                severity="WARNING",
                category="HARDWARE_APPROACHING_EOL",
                device=hostname,
                component=component,
                expected=f"> {APPROACHING_EOL_DAYS} days until LDoS",
                observed=f"{(ldos_dt - audit_dt).days} days remaining ({ldos_dt.isoformat()})",
                message=f"{component} reaches LDoS on {ldos_dt.isoformat()} ({(ldos_dt - audit_dt).days} days remaining).",
                remediation="Initiate lifecycle refresh budgeting and migration planning.",
            )
        )
    elif eos_dt and audit_dt >= eos_dt:
        findings.append(
            InventoryFinding(
                severity="WARNING",
                category="HARDWARE_PAST_EOS",
                device=hostname,
                component=component,
                expected=f"audit_date < eos_date ({eos_dt.isoformat()})",
                observed=audit_dt.isoformat(),
                message=f"{component} passed End-of-Sale ({eos_dt.isoformat()}); spare procurement may be constrained.",
                remediation="Confirm RMA spares coverage and track LDoS milestone.",
            )
        )


def _check_airflow_hint(model: str, reported_airflow: str) -> bool:
    """Return False if PSU/Fan model suffix contradicts reported PSI/PSE airflow."""
    upper = model.strip().upper()
    if upper.endswith("-PI") and reported_airflow != "PSI":
        return False
    if upper.endswith("-PE") and reported_airflow != "PSE":
        return False
    return True


def audit_nexus_inventory(doc: dict[str, Any]) -> HardwareInventoryReport:
    """Evaluate Nexus 9300/9500 hardware inventory, airflow, SKU mixing, redundancy, and TCAM."""
    audit_id = str(doc.get("audit_id") or "nexus-hw-inventory-audit")
    audit_dt = date.fromisoformat(doc["audit_date"]) if doc.get("audit_date") else date(2026, 6, 1)
    policy = doc.get("policy") or {}
    tcam_warn = float(policy.get("tcam_warn_pct", DEFAULT_TCAM_WARN_PCT))
    tcam_crit = float(policy.get("tcam_critical_pct", DEFAULT_TCAM_CRITICAL_PCT))

    all_findings: list[InventoryFinding] = []
    summaries: list[DeviceInventorySummary] = []

    peer_group_skus: dict[str, list[tuple[str, str, str]]] = defaultdict(list)

    for dev in doc["devices"]:
        hostname = str(dev["hostname"]).strip()
        model = str(dev["model"]).strip()
        family = resolve_chassis_family(model)
        sku_gen = str(dev.get("sku_generation") or extract_sku_generation(model)).strip().upper()
        peer_group = str(dev.get("peer_group", "")).strip()
        expected_airflow = str(dev["expected_airflow"]).strip().upper()
        dev_findings: list[InventoryFinding] = []

        if peer_group:
            peer_group_skus[peer_group].append((hostname, model, sku_gen))

        _check_lifecycle(
            hostname,
            f"chassis:{model}",
            dev.get("eos_date"),
            dev.get("ldos_date"),
            audit_dt,
            dev_findings,
        )

        # Modular 9500 checks (line cards, supervisors, fabric modules)
        modules = dev.get("modules") or []
        lc_gens: set[str] = set()
        for mod in modules:
            md = _require_dict(mod, f"{hostname}.modules")
            slot = _require_str(md.get("slot"), f"{hostname}.module.slot")
            mod_model = _require_str(md.get("model"), f"{hostname}.module.model")
            mod_type = str(md.get("type", "LC")).strip().upper()
            mod_status = str(md.get("status", "ok")).strip().lower()
            mod_gen = str(md.get("sku_generation") or extract_sku_generation(mod_model)).strip().upper()

            if mod_status not in {"ok", "active", "ha-standby", "standby"}:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="MODULE_FAULT",
                        device=hostname,
                        component=f"{slot}:{mod_model}",
                        expected="ok/active/ha-standby",
                        observed=mod_status,
                        message=f"Module {mod_model} in {slot} has unhealthy status '{mod_status}'.",
                        remediation=f"Inspect `show module` and `show environment` on {hostname}.",
                    )
                )

            if mod_type in {"LC", "FM"} and mod_gen != "GENERIC":
                lc_gens.add(mod_gen)

            _check_lifecycle(
                hostname,
                f"{slot}:{mod_model}",
                md.get("eos_date"),
                md.get("ldos_date"),
                audit_dt,
                dev_findings,
            )

        if family == "N9500" and len(lc_gens) > 1 and not bool(dev.get("allow_mixed_module_generations", False)):
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="CHASSIS_MODULE_GENERATION_MIX",
                    device=hostname,
                    component="chassis-modules",
                    expected="Single ASIC generation across N9500 LC/FM slots",
                    observed=sorted(lc_gens),
                    message=f"Nexus 9500 chassis mixes incompatible module generations {sorted(lc_gens)}.",
                    remediation="Align Line Cards and Fabric Modules to a validated single ASIC family matrix.",
                )
            )

        # PSUs: status, airflow, N+1, wattage headroom
        psus = dev.get("psus") or []
        min_psus = _require_non_neg_int(dev.get("min_psus_for_power", 1), f"{hostname}.min_psus_for_power")
        power_draw = _require_non_neg_int(dev.get("power_draw_watts", 0), f"{hostname}.power_draw_watts")
        healthy_psu_watts: list[int] = []

        if not psus:
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="PSU_TELEMETRY_MISSING",
                    device=hostname,
                    component="psu-bay",
                    expected=">= 2 PSUs for N+1 redundancy",
                    observed=0,
                    message="No PSU inventory reported.",
                    remediation="Collect `show environment power`.",
                )
            )

        for psu in psus:
            pd = _require_dict(psu, f"{hostname}.psus")
            slot = _require_str(pd.get("slot"), f"{hostname}.psu.slot")
            p_model = _require_str(pd.get("model"), f"{hostname}.psu.model")
            p_status = str(pd.get("status", "ok")).strip().lower()
            p_air = _require_str(pd.get("airflow"), f"{hostname}.psu.airflow").upper()
            watts = _require_non_neg_int(pd.get("wattage", 0), f"{hostname}.psu.wattage")

            if p_air not in VALID_AIRFLOWS:
                raise InventoryInputError(f"Invalid PSU airflow '{p_air}' on {hostname}:{slot}.")
            if not _check_airflow_hint(p_model, p_air):
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="AIRFLOW_TELEMETRY_CONTRADICTION",
                        device=hostname,
                        component=f"psu:{slot}:{p_model}",
                        expected="Model suffix (-PI/-PE) matching reported airflow",
                        observed=f"model={p_model}, airflow={p_air}",
                        message=f"PSU {p_model} in {slot} has contradictory airflow metadata '{p_air}'.",
                        remediation="Verify physical PSU handle color (Blue=PSI, Burgundy=PSE) and part SKU.",
                    )
                )
            if p_air != expected_airflow:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="AIRFLOW_MISMATCH",
                        device=hostname,
                        component=f"psu:{slot}:{p_model}",
                        expected=expected_airflow,
                        observed=p_air,
                        message=f"PSU {p_model} in {slot} airflow ({p_air}) opposes chassis airflow ({expected_airflow}).",
                        remediation=f"Replace PSU in {slot} with {expected_airflow}-rated unit immediately.",
                    )
                )
            if p_status == "ok":
                healthy_psu_watts.append(watts)
            else:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="PSU_FAULT_DETECTED",
                        device=hostname,
                        component=f"psu:{slot}",
                        expected="ok",
                        observed=p_status,
                        message=f"PSU in {slot} ({p_model}) is '{p_status}'.",
                        remediation="Reseat or RMA faulty power supply.",
                    )
                )

        healthy_psus = len(healthy_psu_watts)
        if psus and healthy_psus < min_psus:
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="PSU_INSUFFICIENT_POWER",
                    device=hostname,
                    component="psu-redundancy",
                    expected=f">= {min_psus} healthy PSUs",
                    observed=healthy_psus,
                    message=f"Only {healthy_psus} healthy PSU(s), below minimum {min_psus} required for power.",
                    remediation="Restore failed PSU immediately; chassis risks ungraceful power-off.",
                )
            )
        elif psus and healthy_psus < min_psus + 1:
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="PSU_N_PLUS_1_MISSING",
                    device=hostname,
                    component="psu-redundancy",
                    expected=f">= {min_psus + 1} healthy PSUs (N+1)",
                    observed=healthy_psus,
                    message=f"N+1 PSU redundancy missing ({healthy_psus} healthy vs {min_psus} required minimum).",
                    remediation="Install/restore redundant PSU to achieve N+1 grid tolerance.",
                )
            )
        elif power_draw > 0 and healthy_psu_watts:
            # Verify N+1 power budget even if the largest PSU fails
            remaining_watts = sum(sorted(healthy_psu_watts)[:-1])
            if remaining_watts < power_draw:
                dev_findings.append(
                    InventoryFinding(
                        severity="WARNING",
                        category="PSU_N_PLUS_1_WATTAGE_SHORTFALL",
                        device=hostname,
                        component="power-budget",
                        expected=f">= {power_draw}W after 1 PSU loss",
                        observed=f"{remaining_watts}W",
                        message=f"Losing one PSU leaves {remaining_watts}W for {power_draw}W draw.",
                        remediation="Upgrade PSU wattage or reduce chassis power draw.",
                    )
                )

        # Fans: status, airflow, N+1
        fans = dev.get("fans") or []
        min_fans = _require_non_neg_int(dev.get("min_fans_required", max(len(fans) - 1, 1)), f"{hostname}.min_fans_required")
        healthy_fans = 0
        if not fans:
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="FAN_TELEMETRY_MISSING",
                    device=hostname,
                    component="fan-trays",
                    expected=">= 2 healthy fan trays",
                    observed=0,
                    message="No fan tray inventory reported.",
                    remediation="Collect `show environment fan`.",
                )
            )
        for fan in fans:
            fd = _require_dict(fan, f"{hostname}.fans")
            slot = _require_str(fd.get("slot"), f"{hostname}.fan.slot")
            f_model = _require_str(fd.get("model"), f"{hostname}.fan.model")
            f_status = str(fd.get("status", "ok")).strip().lower()
            f_air = _require_str(fd.get("airflow"), f"{hostname}.fan.airflow").upper()
            if f_air not in VALID_AIRFLOWS:
                raise InventoryInputError(f"Invalid fan airflow '{f_air}' on {hostname}:{slot}.")
            if f_air != expected_airflow:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="AIRFLOW_MISMATCH",
                        device=hostname,
                        component=f"fan:{slot}:{f_model}",
                        expected=expected_airflow,
                        observed=f_air,
                        message=f"Fan tray {f_model} in {slot} airflow ({f_air}) opposes chassis airflow ({expected_airflow}).",
                        remediation=f"Replace fan tray {slot} to match chassis {expected_airflow} airflow.",
                    )
                )
            if f_status == "ok":
                healthy_fans += 1
            else:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="FAN_FAULT_DETECTED",
                        device=hostname,
                        component=f"fan:{slot}",
                        expected="ok",
                        observed=f_status,
                        message=f"Fan tray in {slot} ({f_model}) is '{f_status}'.",
                        remediation="Replace failed fan tray before thermal throttling or shutdown.",
                    )
                )

        if fans and healthy_fans < min_fans + 1:
            dev_findings.append(
                InventoryFinding(
                    severity="CRITICAL",
                    category="FAN_N_PLUS_1_MISSING",
                    device=hostname,
                    component="fan-redundancy",
                    expected=f">= {min_fans + 1} healthy fan trays (N+1)",
                    observed=healthy_fans,
                    message=f"N+1 fan redundancy missing ({healthy_fans} healthy vs {min_fans} required minimum).",
                    remediation="Ensure all fan slots are populated and healthy.",
                )
            )

        # TCAM utilization thresholds
        max_tcam_pct = 0.0
        for tcam in dev.get("tcam_regions") or []:
            region = str(tcam["region"]).strip()
            used = int(tcam["used"])
            total = int(tcam["total"])
            pct = round((used / total) * 100.0, 2)
            max_tcam_pct = max(max_tcam_pct, pct)
            if pct >= tcam_crit:
                dev_findings.append(
                    InventoryFinding(
                        severity="CRITICAL",
                        category="TCAM_THRESHOLD_CRITICAL",
                        device=hostname,
                        component=f"tcam:{region}",
                        expected=f"< {tcam_crit:.1f}%",
                        observed=f"{pct:.2f}% ({used}/{total})",
                        message=f"TCAM region '{region}' at {pct:.2f}% (>= {tcam_crit:.1f}% critical gate).",
                        remediation="Carve TCAM (`hardware access-list tcam region ...`) or consolidate ACLs/routes.",
                    )
                )
            elif pct >= tcam_warn:
                dev_findings.append(
                    InventoryFinding(
                        severity="WARNING",
                        category="TCAM_THRESHOLD_WARNING",
                        device=hostname,
                        component=f"tcam:{region}",
                        expected=f"< {tcam_warn:.1f}%",
                        observed=f"{pct:.2f}% ({used}/{total})",
                        message=f"TCAM region '{region}' at {pct:.2f}% (>= {tcam_warn:.1f}% warning gate).",
                        remediation="Audit ACL/QoS entries and plan TCAM carving if growth continues.",
                    )
                )

        crit_cnt = sum(1 for f in dev_findings if f.severity == "CRITICAL")
        warn_cnt = sum(1 for f in dev_findings if f.severity == "WARNING")
        dev_status = "CRITICAL" if crit_cnt > 0 else ("WARNING" if warn_cnt > 0 else "HEALTHY")

        summaries.append(
            DeviceInventorySummary(
                device=hostname,
                model=model,
                chassis_family=family,
                sku_generation=sku_gen,
                peer_group=peer_group or "standalone",
                expected_airflow=expected_airflow,
                healthy_psus=healthy_psus,
                total_psus=len(psus),
                healthy_fans=healthy_fans,
                total_fans=len(fans),
                max_tcam_pct=max_tcam_pct,
                status=dev_status,
                critical_count=crit_cnt,
                warning_count=warn_cnt,
                findings=dev_findings,
            )
        )
        all_findings.extend(dev_findings)

    # Cross-device SKU / ASIC generation mixing checks within peer groups (e.g. vPC pairs)
    summary_by_host = {s.device: s for s in summaries}
    for pg, members in sorted(peer_group_skus.items()):
        gens = sorted({g for _, _, g in members if g != "GENERIC"})
        if len(gens) > 1:
            is_vpc = pg.lower().startswith("vpc") or len(members) == 2
            sev = "CRITICAL" if is_vpc else "WARNING"
            cat = "SKU_GENERATION_MIXING_VPC" if is_vpc else "SKU_GENERATION_MIXING_TIER"
            detail = ", ".join(f"{h}({m}:{g})" for h, m, g in members)
            finding = InventoryFinding(
                severity=sev,
                category=cat,
                device=pg,
                component="peer-group-sku-parity",
                expected="Homogeneous ASIC generation within peer group",
                observed=detail,
                message=f"Peer group '{pg}' mixes Nexus ASIC generations {gens}: {detail}.",
                remediation="Standardize peer-group hardware (e.g., all FX3 or all GX2) to preserve feature/buffer/TCAM parity.",
            )
            all_findings.append(finding)
            for h, _, _ in members:
                s = summary_by_host[h]
                new_findings = [*s.findings, finding]
                new_crit = s.critical_count + (1 if sev == "CRITICAL" else 0)
                new_warn = s.warning_count + (1 if sev == "WARNING" else 0)
                new_status = "CRITICAL" if new_crit > 0 else ("WARNING" if new_warn > 0 else "HEALTHY")
                summary_by_host[h] = DeviceInventorySummary(
                    device=s.device,
                    model=s.model,
                    chassis_family=s.chassis_family,
                    sku_generation=s.sku_generation,
                    peer_group=s.peer_group,
                    expected_airflow=s.expected_airflow,
                    healthy_psus=s.healthy_psus,
                    total_psus=s.total_psus,
                    healthy_fans=s.healthy_fans,
                    total_fans=s.total_fans,
                    max_tcam_pct=s.max_tcam_pct,
                    status=new_status,
                    critical_count=new_crit,
                    warning_count=new_warn,
                    findings=new_findings,
                )

    final_summaries = [summary_by_host[s.device] for s in summaries]
    sev_counts = dict(Counter(f.severity for f in all_findings))
    cat_counts = dict(Counter(f.category for f in all_findings))
    healthy_cnt = sum(1 for d in final_summaries if d.status == "HEALTHY")
    warn_cnt_dev = sum(1 for d in final_summaries if d.status == "WARNING")
    crit_cnt_dev = sum(1 for d in final_summaries if d.status == "CRITICAL")
    overall = "CRITICAL" if crit_cnt_dev > 0 else ("WARNING" if warn_cnt_dev > 0 else "HEALTHY")

    return HardwareInventoryReport(
        audit_id=audit_id,
        audit_date=audit_dt.isoformat(),
        simulated_evidence=True,
        device_tested=0,
        overall_status=overall,
        devices_evaluated=len(final_summaries),
        healthy_devices=healthy_cnt,
        warning_devices=warn_cnt_dev,
        critical_devices=crit_cnt_dev,
        counts_by_severity=sev_counts,
        counts_by_category=cat_counts,
        devices=final_summaries,
        findings=all_findings,
    )


def render_json(report: HardwareInventoryReport) -> str:
    """Render deterministic JSON output."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: HardwareInventoryReport) -> str:
    """Render Markdown hardware audit report."""
    lines = [
        f"# Nexus 9300/9500 Hardware Inventory Audit (`{report.audit_id}`)",
        "",
        f"> **Simulated evidence (`device_tested={report.device_tested}`, `audit_date={report.audit_date}`)**",
        "",
        f"- **Overall Status:** `{report.overall_status}`",
        f"- **Devices:** {report.devices_evaluated} (HEALTHY={report.healthy_devices}, WARNING={report.warning_devices}, CRITICAL={report.critical_devices})",
        "",
        "| Device | Model | Gen | Airflow | PSUs | Fans | Max TCAM % | Status |",
        "| --- | --- | --- | --- | --- | --- | ---: | --- |",
    ]
    for d in report.devices:
        lines.append(
            f"| `{d.device}` | `{d.model}` | `{d.sku_generation}` | `{d.expected_airflow}` | "
            f"{d.healthy_psus}/{d.total_psus} | {d.healthy_fans}/{d.total_fans} | {d.max_tcam_pct:.1f}% | `{d.status}` |"
        )
    if report.findings:
        lines.extend([
            "",
            "## Findings",
            "",
            "| Severity | Device | Component | Category | Observed | Message |",
            "| --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.device}` | `{f.component}` | `{f.category}` | `{f.observed}` | {f.message} |"
            )
    return "\n".join(lines)


def should_fail(report: HardwareInventoryReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    threshold = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= threshold for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Offline Nexus 9300/9500 hardware, airflow (PSI/PSE), EoS/EoL, SKU mixing, and TCAM auditor."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to synthetic Nexus hardware JSON (default: bundled sample_input.json).",
    )
    parser.add_argument("--format", choices=("json", "md"), default="json", help="Output format (default: json).")
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warning", "none"),
        default="critical",
        help="Minimum finding severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument("--out", type=Path, help="Optional output file path.")
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_inventory_input(args.input)
    except InventoryInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = audit_nexus_inventory(doc)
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
