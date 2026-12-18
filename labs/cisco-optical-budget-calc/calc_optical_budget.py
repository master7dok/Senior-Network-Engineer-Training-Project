#!/usr/bin/env python3
"""Multi-hop fiber optical link budget calculator and DOM telemetry auditor (stdlib only).

Models multi-span SMF/MMF attenuation, connector pairs, fusion/mechanical splices,
patch panels, inline attenuators, and aging/safety margins across 10G/25G/100G
optical transceiver presets. Detects RX overload saturation on short ER/ZR patches,
low RX power / margin deficits, medium mismatches, and asymmetric DOM Tx/Rx loss.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
import math
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger("cisco_optical_budget_calc")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

DEFAULT_CONNECTOR_LOSS_DB = 0.5
DEFAULT_FUSION_SPLICE_LOSS_DB = 0.1
DEFAULT_MECHANICAL_SPLICE_LOSS_DB = 0.3
DEFAULT_PATCH_PANEL_LOSS_DB = 0.5
DEFAULT_SAFETY_MARGIN_DB = 3.0
DEFAULT_ASYMMETRY_WARN_DB = 2.0
DEFAULT_ASYMMETRY_CRIT_DB = 4.0

FIBER_PROFILES: dict[str, dict[str, Any]] = {
    "SMF_1310": {
        "medium": "SMF",
        "wavelength_nm": 1310,
        "attenuation_db_per_km": 0.35,
        "description": "Single-Mode G.652.D @ 1310nm (0.35 dB/km)",
    },
    "SMF_1550": {
        "medium": "SMF",
        "wavelength_nm": 1550,
        "attenuation_db_per_km": 0.25,
        "description": "Single-Mode G.652.D @ 1550nm (0.25 dB/km)",
    },
    "MMF_OM3": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "attenuation_db_per_km": 3.5,
        "description": "Multi-Mode OM3 @ 850nm (3.5 dB/km)",
    },
    "MMF_OM4": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "attenuation_db_per_km": 3.0,
        "description": "Multi-Mode OM4 @ 850nm (3.0 dB/km)",
    },
    "MMF_OM5": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "attenuation_db_per_km": 3.0,
        "description": "Multi-Mode OM5 @ 850nm (3.0 dB/km)",
    },
    "MMF_1300": {
        "medium": "MMF",
        "wavelength_nm": 1300,
        "attenuation_db_per_km": 1.5,
        "description": "Multi-Mode @ 1300nm (1.5 dB/km)",
    },
}

TRANSCEIVER_PROFILES: dict[str, dict[str, Any]] = {
    "10GBASE-SR": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "lanes": 1,
        "tx_min_dbm": -7.3,
        "tx_max_dbm": -1.0,
        "rx_sensitivity_dbm": -9.9,
        "rx_overload_dbm": -1.0,
        "max_reach_km": 0.4,
        "reach_by_fiber": {"MMF_OM3": 0.3, "MMF_OM4": 0.4, "MMF_OM5": 0.4},
    },
    "10GBASE-LR": {
        "medium": "SMF",
        "wavelength_nm": 1310,
        "lanes": 1,
        "tx_min_dbm": -8.2,
        "tx_max_dbm": 0.5,
        "rx_sensitivity_dbm": -14.4,
        "rx_overload_dbm": 0.5,
        "max_reach_km": 10.0,
        "reach_by_fiber": {"SMF_1310": 10.0},
    },
    "10GBASE-ER": {
        "medium": "SMF",
        "wavelength_nm": 1550,
        "lanes": 1,
        "tx_min_dbm": -4.7,
        "tx_max_dbm": 4.0,
        "rx_sensitivity_dbm": -15.8,
        "rx_overload_dbm": -1.0,
        "max_reach_km": 40.0,
        "reach_by_fiber": {"SMF_1550": 40.0},
    },
    "10GBASE-ZR": {
        "medium": "SMF",
        "wavelength_nm": 1550,
        "lanes": 1,
        "tx_min_dbm": 0.0,
        "tx_max_dbm": 4.0,
        "rx_sensitivity_dbm": -24.0,
        "rx_overload_dbm": -7.0,
        "max_reach_km": 80.0,
        "reach_by_fiber": {"SMF_1550": 80.0},
    },
    "25GBASE-SR": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "lanes": 1,
        "tx_min_dbm": -8.4,
        "tx_max_dbm": 2.4,
        "rx_sensitivity_dbm": -10.3,
        "rx_overload_dbm": 2.4,
        "max_reach_km": 0.1,
        "reach_by_fiber": {"MMF_OM3": 0.07, "MMF_OM4": 0.1, "MMF_OM5": 0.1},
    },
    "25GBASE-LR": {
        "medium": "SMF",
        "wavelength_nm": 1310,
        "lanes": 1,
        "tx_min_dbm": -7.0,
        "tx_max_dbm": 2.0,
        "rx_sensitivity_dbm": -13.3,
        "rx_overload_dbm": 2.0,
        "max_reach_km": 10.0,
        "reach_by_fiber": {"SMF_1310": 10.0},
    },
    "100GBASE-SR4": {
        "medium": "MMF",
        "wavelength_nm": 850,
        "lanes": 4,
        "tx_min_dbm": -8.4,
        "tx_max_dbm": 2.4,
        "rx_sensitivity_dbm": -10.3,
        "rx_overload_dbm": 2.4,
        "max_reach_km": 0.1,
        "reach_by_fiber": {"MMF_OM3": 0.07, "MMF_OM4": 0.1, "MMF_OM5": 0.1},
    },
    "100GBASE-LR4": {
        "medium": "SMF",
        "wavelength_nm": 1310,
        "lanes": 4,
        "tx_min_dbm": -4.3,
        "tx_max_dbm": 4.5,
        "rx_sensitivity_dbm": -10.6,
        "rx_overload_dbm": 4.5,
        "max_reach_km": 10.0,
        "reach_by_fiber": {"SMF_1310": 10.0},
    },
}


class OpticalBudgetInputError(ValueError):
    """Raised when optical link topology JSON or CLI input fails schema validation."""


@dataclass(frozen=True)
class OpticalFinding:
    """Single optical link budget or DOM diagnostic finding."""

    severity: str
    category: str
    link_id: str
    direction: str
    metric: str
    limit_value: Any
    observed_value: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SpanLossBreakdown:
    """Passive optical loss breakdown for one physical span/hop."""

    span_name: str
    fiber_type: str
    medium: str
    wavelength_nm: int
    distance_km: float
    attenuation_db_per_km: float
    fiber_loss_db: float
    connector_pairs: int
    connector_loss_db: float
    fusion_splices: int
    fusion_splice_loss_db: float
    mechanical_splices: int
    mechanical_splice_loss_db: float
    patch_panel_loss_db: float
    external_attenuator_db: float
    dispersion_penalty_db: float
    span_total_loss_db: float


@dataclass(frozen=True)
class LinkBudgetResult:
    """Calculated link optical budget, DOM diagnostics, and verdict."""

    link_id: str
    description: str
    a_end_device: str
    b_end_device: str
    a_optic: str
    b_optic: str
    total_distance_km: float
    total_passive_loss_db: float
    safety_margin_db: float
    design_loss_with_margin_db: float
    worst_case_rx_a_to_b_dbm: float
    best_case_rx_a_to_b_dbm: float
    raw_margin_a_to_b_db: float
    net_margin_a_to_b_db: float
    worst_case_rx_b_to_a_dbm: float
    best_case_rx_b_to_a_dbm: float
    raw_margin_b_to_a_db: float
    net_margin_b_to_a_db: float
    recommended_attenuator_db: float | None
    dom_loss_a_to_b_db: float | None
    dom_loss_b_to_a_db: float | None
    dom_loss_asymmetry_db: float | None
    status: str
    spans: list[SpanLossBreakdown]
    findings: list[OpticalFinding]


@dataclass(frozen=True)
class OpticalBudgetReport:
    """Aggregated optical link budget and DOM audit summary."""

    project_id: str
    status: str
    links_evaluated: int
    pass_count: int
    warn_count: int
    block_count: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    links: list[LinkBudgetResult]
    findings: list[OpticalFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_non_negative_float(value: Any, field: str, context: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be a number.")
    num = float(value)
    if not math.isfinite(num) or num < 0.0:
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be >= 0 (got {value}).")
    return num


def _require_finite_float(value: Any, field: str, context: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be a number.")
    num = float(value)
    if not math.isfinite(num):
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be finite.")
    return num


def _require_non_negative_int(value: Any, field: str, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be an integer >= 0 (got {value}).")
    return value


def _resolve_transceiver(spec: Any, context: str) -> dict[str, Any]:
    if isinstance(spec, str):
        key = spec.strip().upper()
        if key not in TRANSCEIVER_PROFILES:
            supported = ", ".join(sorted(TRANSCEIVER_PROFILES))
            raise OpticalBudgetInputError(
                f"Unknown transceiver preset '{spec}' in {context}. Supported: {supported} or custom object."
            )
        profile = dict(TRANSCEIVER_PROFILES[key])
        profile["name"] = key
        return profile

    if not isinstance(spec, dict):
        raise OpticalBudgetInputError(f"Transceiver spec in {context} must be a preset string or object.")

    preset_raw = str(spec.get("preset", "CUSTOM")).strip().upper()
    if preset_raw != "CUSTOM":
        if preset_raw not in TRANSCEIVER_PROFILES:
            raise OpticalBudgetInputError(f"Unknown transceiver preset '{preset_raw}' in {context}.")
        base = dict(TRANSCEIVER_PROFILES[preset_raw])
        base["name"] = str(spec.get("name", preset_raw))
        for fld in ("tx_min_dbm", "tx_max_dbm", "rx_sensitivity_dbm", "rx_overload_dbm", "max_reach_km"):
            if fld in spec:
                base[fld] = _require_finite_float(spec[fld], fld, context)
    else:
        for req in ("tx_min_dbm", "tx_max_dbm", "rx_sensitivity_dbm", "rx_overload_dbm"):
            if req not in spec:
                raise OpticalBudgetInputError(f"Custom transceiver in {context} missing required field '{req}'.")
        medium = str(spec.get("medium", "SMF")).strip().upper()
        if medium not in {"SMF", "MMF"}:
            raise OpticalBudgetInputError(f"Custom transceiver in {context} invalid medium '{medium}'.")
        base = {
            "name": str(spec.get("name", "CUSTOM")),
            "medium": medium,
            "wavelength_nm": int(spec.get("wavelength_nm", 1310 if medium == "SMF" else 850)),
            "lanes": int(spec.get("lanes", 1)),
            "tx_min_dbm": _require_finite_float(spec["tx_min_dbm"], "tx_min_dbm", context),
            "tx_max_dbm": _require_finite_float(spec["tx_max_dbm"], "tx_max_dbm", context),
            "rx_sensitivity_dbm": _require_finite_float(spec["rx_sensitivity_dbm"], "rx_sensitivity_dbm", context),
            "rx_overload_dbm": _require_finite_float(spec["rx_overload_dbm"], "rx_overload_dbm", context),
            "max_reach_km": _require_non_negative_float(spec.get("max_reach_km", 10.0), "max_reach_km", context),
            "reach_by_fiber": {},
        }

    if base["tx_min_dbm"] > base["tx_max_dbm"]:
        raise OpticalBudgetInputError(f"Transceiver {context}: tx_min_dbm cannot exceed tx_max_dbm.")
    if base["rx_sensitivity_dbm"] > base["rx_overload_dbm"]:
        raise OpticalBudgetInputError(f"Transceiver {context}: rx_sensitivity_dbm cannot exceed rx_overload_dbm.")
    return base


def _validate_dom(dom: Any, context: str) -> dict[str, Any] | None:
    if dom is None:
        return None
    if not isinstance(dom, dict):
        raise OpticalBudgetInputError(f"DOM telemetry in {context} must be an object.")
    tx_lanes = dom.get("tx_lanes_dbm")
    rx_lanes = dom.get("rx_lanes_dbm")
    if tx_lanes is not None:
        if not isinstance(tx_lanes, list) or not tx_lanes:
            raise OpticalBudgetInputError(f"DOM tx_lanes_dbm in {context} must be a non-empty list.")
        tx_vals = [_require_finite_float(v, "tx_lanes_dbm[]", context) for v in tx_lanes]
        tx_min = min(tx_vals)
        tx_max = max(tx_vals)
        tx_avg = sum(tx_vals) / len(tx_vals)
    elif "tx_dbm" in dom:
        tx_val = _require_finite_float(dom["tx_dbm"], "tx_dbm", context)
        tx_vals = [tx_val]
        tx_min = tx_max = tx_avg = tx_val
    else:
        raise OpticalBudgetInputError(f"DOM telemetry in {context} must define 'tx_dbm' or 'tx_lanes_dbm'.")

    if rx_lanes is not None:
        if not isinstance(rx_lanes, list) or not rx_lanes:
            raise OpticalBudgetInputError(f"DOM rx_lanes_dbm in {context} must be a non-empty list.")
        rx_vals = [_require_finite_float(v, "rx_lanes_dbm[]", context) for v in rx_lanes]
        rx_min = min(rx_vals)
        rx_max = max(rx_vals)
        rx_avg = sum(rx_vals) / len(rx_vals)
    elif "rx_dbm" in dom:
        rx_val = _require_finite_float(dom["rx_dbm"], "rx_dbm", context)
        rx_vals = [rx_val]
        rx_min = rx_max = rx_avg = rx_val
    else:
        raise OpticalBudgetInputError(f"DOM telemetry in {context} must define 'rx_dbm' or 'rx_lanes_dbm'.")

    return {
        "tx_lanes_dbm": tx_vals,
        "rx_lanes_dbm": rx_vals,
        "tx_min_dbm": tx_min,
        "tx_max_dbm": tx_max,
        "tx_avg_dbm": round(tx_avg, 3),
        "rx_min_dbm": rx_min,
        "rx_max_dbm": rx_max,
        "rx_avg_dbm": round(rx_avg, 3),
    }


def load_optical_input(path: Path) -> dict[str, Any]:
    """Load and validate optical budget input JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise OpticalBudgetInputError(f"Unable to read optical input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise OpticalBudgetInputError(f"Malformed JSON in optical input '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise OpticalBudgetInputError("Optical input root must be a JSON object.")
    links = doc.get("links")
    if not isinstance(links, list) or not links:
        raise OpticalBudgetInputError("Optical input must contain a non-empty 'links' list.")

    seen_ids: set[str] = set()
    for idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise OpticalBudgetInputError(f"Link entry at index {idx} must be an object.")
        link_id = str(link.get("link_id", "")).strip()
        if not link_id or link_id in seen_ids:
            raise OpticalBudgetInputError(f"Empty or duplicate link_id '{link_id}' at index {idx}.")
        seen_ids.add(link_id)

        if "transceiver" in link:
            _resolve_transceiver(link["transceiver"], f"{link_id}.transceiver")
        else:
            if "a_end" not in link or "b_end" not in link:
                raise OpticalBudgetInputError(
                    f"Link '{link_id}' must define 'transceiver' or both 'a_end' and 'b_end'."
                )
            _resolve_transceiver(link["a_end"].get("transceiver"), f"{link_id}.a_end.transceiver")
            _resolve_transceiver(link["b_end"].get("transceiver"), f"{link_id}.b_end.transceiver")

        spans = link.get("spans")
        if not isinstance(spans, list) or not spans:
            raise OpticalBudgetInputError(f"Link '{link_id}' must contain a non-empty 'spans' list.")
        for s_idx, span in enumerate(spans):
            if not isinstance(span, dict):
                raise OpticalBudgetInputError(f"Span {s_idx} in '{link_id}' must be an object.")
            ftype = str(span.get("fiber_type", "")).strip().upper()
            if ftype not in FIBER_PROFILES and "attenuation_db_per_km" not in span:
                supported = ", ".join(sorted(FIBER_PROFILES))
                raise OpticalBudgetInputError(
                    f"Link '{link_id}' span {s_idx} unknown fiber_type '{ftype}'. Supported: {supported}."
                )
            _require_non_negative_float(span.get("distance_km", 0.0), "distance_km", f"{link_id}.spans[{s_idx}]")
            if "attenuation_db_per_km" in span:
                _require_non_negative_float(
                    span["attenuation_db_per_km"], "attenuation_db_per_km", f"{link_id}.spans[{s_idx}]"
                )
            _require_non_negative_int(
                span.get("connector_pairs", 0), "connector_pairs", f"{link_id}.spans[{s_idx}]"
            )
            _require_non_negative_int(
                span.get("fusion_splices", 0), "fusion_splices", f"{link_id}.spans[{s_idx}]"
            )
            _require_non_negative_int(
                span.get("mechanical_splices", 0), "mechanical_splices", f"{link_id}.spans[{s_idx}]"
            )
            if "connector_loss_db" in span:
                _require_non_negative_float(span["connector_loss_db"], "connector_loss_db", f"{link_id}.spans[{s_idx}]")
            if "splice_loss_db" in span:
                _require_non_negative_float(span["splice_loss_db"], "splice_loss_db", f"{link_id}.spans[{s_idx}]")
            if "patch_panels" in span:
                _require_non_negative_int(span["patch_panels"], "patch_panels", f"{link_id}.spans[{s_idx}]")
            if "patch_panel_loss_db" in span:
                _require_non_negative_float(
                    span["patch_panel_loss_db"], "patch_panel_loss_db", f"{link_id}.spans[{s_idx}]"
                )
            if "external_attenuator_db" in span:
                _require_non_negative_float(
                    span["external_attenuator_db"], "external_attenuator_db", f"{link_id}.spans[{s_idx}]"
                )
            if "dispersion_penalty_db" in span:
                _require_non_negative_float(
                    span["dispersion_penalty_db"], "dispersion_penalty_db", f"{link_id}.spans[{s_idx}]"
                )

        if "safety_margin_db" in link:
            _require_non_negative_float(link["safety_margin_db"], "safety_margin_db", link_id)
        if "a_end" in link and isinstance(link["a_end"], dict) and "dom" in link["a_end"]:
            _validate_dom(link["a_end"]["dom"], f"{link_id}.a_end.dom")
        if "b_end" in link and isinstance(link["b_end"], dict) and "dom" in link["b_end"]:
            _validate_dom(link["b_end"]["dom"], f"{link_id}.b_end.dom")

    return doc


def _calculate_span_loss(span: dict[str, Any], index: int) -> SpanLossBreakdown:
    ftype = str(span.get("fiber_type", "CUSTOM")).strip().upper()
    profile = FIBER_PROFILES.get(ftype)
    if profile:
        medium = str(span.get("medium", profile["medium"])).upper()
        wavelength_nm = int(span.get("wavelength_nm", profile["wavelength_nm"]))
        att_db_per_km = float(span.get("attenuation_db_per_km", profile["attenuation_db_per_km"]))
    else:
        medium = str(span.get("medium", "SMF")).upper()
        wavelength_nm = int(span.get("wavelength_nm", 1310 if medium == "SMF" else 850))
        att_db_per_km = float(span["attenuation_db_per_km"])

    distance_km = float(span.get("distance_km", 0.0))
    fiber_loss_db = distance_km * att_db_per_km

    connector_pairs = int(span.get("connector_pairs", 0))
    per_conn_db = float(span.get("connector_loss_db", DEFAULT_CONNECTOR_LOSS_DB))
    connector_loss_db = connector_pairs * per_conn_db

    fusion_splices = int(span.get("fusion_splices", 0))
    per_fusion_db = float(span.get("splice_loss_db", DEFAULT_FUSION_SPLICE_LOSS_DB))
    fusion_splice_loss_db = fusion_splices * per_fusion_db

    mechanical_splices = int(span.get("mechanical_splices", 0))
    per_mech_db = float(span.get("mechanical_splice_loss_db", DEFAULT_MECHANICAL_SPLICE_LOSS_DB))
    mechanical_splice_loss_db = mechanical_splices * per_mech_db

    patch_panels = int(span.get("patch_panels", 0))
    if "patch_panel_loss_db" in span and "patch_panels" in span:
        patch_loss_db = patch_panels * float(span["patch_panel_loss_db"])
    elif "patch_panel_loss_db" in span:
        patch_loss_db = float(span["patch_panel_loss_db"])
    else:
        patch_loss_db = patch_panels * DEFAULT_PATCH_PANEL_LOSS_DB

    external_attenuator_db = float(span.get("external_attenuator_db", 0.0))
    dispersion_penalty_db = float(span.get("dispersion_penalty_db", 0.0))

    span_total = (
        fiber_loss_db
        + connector_loss_db
        + fusion_splice_loss_db
        + mechanical_splice_loss_db
        + patch_loss_db
        + external_attenuator_db
        + dispersion_penalty_db
    )

    return SpanLossBreakdown(
        span_name=str(span.get("name", f"span-{index + 1}")),
        fiber_type=ftype,
        medium=medium,
        wavelength_nm=wavelength_nm,
        distance_km=round(distance_km, 4),
        attenuation_db_per_km=round(att_db_per_km, 4),
        fiber_loss_db=round(fiber_loss_db, 3),
        connector_pairs=connector_pairs,
        connector_loss_db=round(connector_loss_db, 3),
        fusion_splices=fusion_splices,
        fusion_splice_loss_db=round(fusion_splice_loss_db, 3),
        mechanical_splices=mechanical_splices,
        mechanical_splice_loss_db=round(mechanical_splice_loss_db, 3),
        patch_panel_loss_db=round(patch_loss_db, 3),
        external_attenuator_db=round(external_attenuator_db, 3),
        dispersion_penalty_db=round(dispersion_penalty_db, 3),
        span_total_loss_db=round(span_total, 3),
    )


def _evaluate_direction(
    link_id: str,
    direction: str,
    sender: dict[str, Any],
    receiver: dict[str, Any],
    passive_loss_db: float,
    safety_margin_db: float,
) -> tuple[float, float, float, float, float | None, list[OpticalFinding]]:
    findings: list[OpticalFinding] = []
    worst_rx = sender["tx_min_dbm"] - passive_loss_db
    best_rx = sender["tx_max_dbm"] - passive_loss_db
    raw_margin = worst_rx - receiver["rx_sensitivity_dbm"]
    net_margin = raw_margin - safety_margin_db
    rec_atten: float | None = None

    if best_rx > receiver["rx_overload_dbm"]:
        min_atten = best_rx - receiver["rx_overload_dbm"]
        max_safe_atten = worst_rx - safety_margin_db - receiver["rx_sensitivity_dbm"]
        rec_atten = round(math.ceil(min_atten), 1)
        if max_safe_atten >= min_atten:
            atten_advice = (
                f"Install a {rec_atten:.1f} dB inline LC/SC optical attenuator "
                f"(safe range {min_atten:.2f}–{max_safe_atten:.2f} dB preserving {safety_margin_db:.1f} dB margin)."
            )
        else:
            atten_advice = (
                f"Install at least {min_atten:.2f} dB attenuation or replace {sender['name']} "
                "with a shorter-reach optic (e.g., 10GBASE-LR) to avoid narrow dynamic window."
            )
        findings.append(
            OpticalFinding(
                severity="CRITICAL",
                category="RX_OVERLOAD_SATURATION",
                link_id=link_id,
                direction=direction,
                metric="best_case_rx_dbm",
                limit_value=round(receiver["rx_overload_dbm"], 2),
                observed_value=round(best_rx, 2),
                message=(
                    f"{direction} best-case Rx power ({best_rx:.2f} dBm at Tx max {sender['tx_max_dbm']:.2f} dBm "
                    f"minus {passive_loss_db:.2f} dB passive loss) exceeds receiver overload limit "
                    f"({receiver['rx_overload_dbm']:.2f} dBm) by {min_atten:.2f} dB."
                ),
                remediation=atten_advice,
            )
        )

    if worst_rx < receiver["rx_sensitivity_dbm"]:
        deficit = receiver["rx_sensitivity_dbm"] - worst_rx
        findings.append(
            OpticalFinding(
                severity="CRITICAL",
                category="LOW_RX_POWER_BUDGET_DEFICIT",
                link_id=link_id,
                direction=direction,
                metric="worst_case_rx_dbm",
                limit_value=round(receiver["rx_sensitivity_dbm"], 2),
                observed_value=round(worst_rx, 2),
                message=(
                    f"{direction} worst-case Rx power ({worst_rx:.2f} dBm) falls {deficit:.2f} dB below "
                    f"{receiver['name']} Rx sensitivity ({receiver['rx_sensitivity_dbm']:.2f} dBm)."
                ),
                remediation=(
                    "Reduce passive connector/patch-panel losses, clean/re-splice fiber, or upgrade "
                    "to higher-budget optics (e.g., 10GBASE-ER/ZR on SMF)."
                ),
            )
        )
    elif net_margin < 0.0:
        findings.append(
            OpticalFinding(
                severity="WARN",
                category="INSUFFICIENT_AGING_MARGIN",
                link_id=link_id,
                direction=direction,
                metric="net_margin_db",
                limit_value=round(safety_margin_db, 2),
                observed_value=round(raw_margin, 2),
                message=(
                    f"{direction} raw optical margin ({raw_margin:.2f} dB) is below required "
                    f"{safety_margin_db:.2f} dB aging/safety margin (net margin {net_margin:.2f} dB)."
                ),
                remediation="Audit splice/connector budget or reserve higher-power transceivers to restore >= 3 dB margin.",
            )
        )

    return worst_rx, best_rx, raw_margin, net_margin, rec_atten, findings


def _evaluate_dom_telemetry(
    link_id: str,
    a_optic: dict[str, Any],
    b_optic: dict[str, Any],
    dom_a: dict[str, Any] | None,
    dom_b: dict[str, Any] | None,
    expected_passive_loss_db: float,
    asym_warn_db: float,
    asym_crit_db: float,
) -> tuple[float | None, float | None, float | None, list[OpticalFinding]]:
    findings: list[OpticalFinding] = []
    endpoints = [("A_END", a_optic, dom_a), ("B_END", b_optic, dom_b)]

    for side, optic, dom in endpoints:
        if dom is None:
            continue
        if dom["tx_min_dbm"] < optic["tx_min_dbm"]:
            findings.append(
                OpticalFinding(
                    severity="WARN",
                    category="DOM_LOW_TX_POWER",
                    link_id=link_id,
                    direction=side,
                    metric="dom_tx_dbm",
                    limit_value=optic["tx_min_dbm"],
                    observed_value=dom["tx_min_dbm"],
                    message=(
                        f"{side} DOM Tx power ({dom['tx_min_dbm']:.2f} dBm) is below transceiver Tx min "
                        f"({optic['tx_min_dbm']:.2f} dBm), indicating laser degradation."
                    ),
                    remediation="Replace suspect transceiver after verifying interface SFP bias current.",
                )
            )
        if dom["rx_max_dbm"] > optic["rx_overload_dbm"]:
            findings.append(
                OpticalFinding(
                    severity="CRITICAL",
                    category="DOM_RX_OVERLOAD",
                    link_id=link_id,
                    direction=side,
                    metric="dom_rx_dbm",
                    limit_value=optic["rx_overload_dbm"],
                    observed_value=dom["rx_max_dbm"],
                    message=(
                        f"{side} live DOM Rx power ({dom['rx_max_dbm']:.2f} dBm) exceeds overload threshold "
                        f"({optic['rx_overload_dbm']:.2f} dBm)."
                    ),
                    remediation="Insert inline optical attenuator immediately to prevent photodiode saturation.",
                )
            )
        if dom["rx_min_dbm"] < optic["rx_sensitivity_dbm"]:
            findings.append(
                OpticalFinding(
                    severity="CRITICAL",
                    category="DOM_LOW_RX_POWER",
                    link_id=link_id,
                    direction=side,
                    metric="dom_rx_dbm",
                    limit_value=optic["rx_sensitivity_dbm"],
                    observed_value=dom["rx_min_dbm"],
                    message=(
                        f"{side} live DOM Rx power ({dom['rx_min_dbm']:.2f} dBm) is below Rx sensitivity "
                        f"({optic['rx_sensitivity_dbm']:.2f} dBm)."
                    ),
                    remediation="Inspect connectors/patch cords with scope and OTDR; clean LC ferrules.",
                )
            )

    if dom_a is None or dom_b is None:
        return None, None, None, findings

    loss_a_to_b = dom_a["tx_avg_dbm"] - dom_b["rx_avg_dbm"]
    loss_b_to_a = dom_b["tx_avg_dbm"] - dom_a["rx_avg_dbm"]
    loss_asym = abs(loss_a_to_b - loss_b_to_a)
    tx_asym = abs(dom_a["tx_avg_dbm"] - dom_b["tx_avg_dbm"])
    rx_asym = abs(dom_a["rx_avg_dbm"] - dom_b["rx_avg_dbm"])

    for dir_label, measured_loss in (("A->B", loss_a_to_b), ("B->A", loss_b_to_a)):
        excess = measured_loss - expected_passive_loss_db
        if excess > 2.0:
            sev = "CRITICAL" if excess >= 4.0 else "WARN"
            findings.append(
                OpticalFinding(
                    severity=sev,
                    category="DOM_EXCESS_MEASURED_LOSS",
                    link_id=link_id,
                    direction=dir_label,
                    metric="measured_span_loss_db",
                    limit_value=round(expected_passive_loss_db + 2.0, 2),
                    observed_value=round(measured_loss, 2),
                    message=(
                        f"{dir_label} measured DOM loss ({measured_loss:.2f} dB) exceeds modeled passive loss "
                        f"({expected_passive_loss_db:.2f} dB) by {excess:.2f} dB."
                    ),
                    remediation="Clean ferrules, inspect patch cables for macrobends, and run bidirectional OTDR.",
                )
            )

    if loss_asym >= asym_warn_db:
        sev = "CRITICAL" if loss_asym >= asym_crit_db else "WARN"
        findings.append(
            OpticalFinding(
                severity=sev,
                category="DOM_ASYMMETRIC_LOSS",
                link_id=link_id,
                direction="BIDIR",
                metric="bidirectional_loss_delta_db",
                limit_value=round(asym_warn_db, 2),
                observed_value=round(loss_asym, 2),
                message=(
                    f"Asymmetric bidirectional fiber loss detected: A->B={loss_a_to_b:.2f} dB vs "
                    f"B->A={loss_b_to_a:.2f} dB (delta={loss_asym:.2f} dB; Tx delta={tx_asym:.2f} dB, "
                    f"Rx delta={rx_asym:.2f} dB)."
                ),
                remediation=(
                    "Isolate contaminated or pinched simplex strand on the higher-loss Tx->Rx direction "
                    "and swap patch leads cleanly during maintenance window."
                ),
            )
        )
    elif rx_asym >= 3.0 or tx_asym >= 3.0:
        findings.append(
            OpticalFinding(
                severity="WARN",
                category="DOM_TX_RX_ASYMMETRY",
                link_id=link_id,
                direction="BIDIR",
                metric="tx_or_rx_delta_db",
                limit_value=3.0,
                observed_value=round(max(tx_asym, rx_asym), 2),
                message=(
                    f"Asymmetric DOM levels observed between endpoints (Tx delta={tx_asym:.2f} dB, "
                    f"Rx delta={rx_asym:.2f} dB)."
                ),
                remediation="Verify matching transceiver models and clean optical connectors on low-Rx side.",
            )
        )

    return round(loss_a_to_b, 3), round(loss_b_to_a, 3), round(loss_asym, 3), findings


def evaluate_optical_links(doc: dict[str, Any]) -> OpticalBudgetReport:
    """Evaluate all optical links and synthesize a complete budget/DOM report."""
    project_id = str(doc.get("project_id", "enterprise-optical-audit"))
    defaults = doc.get("defaults") or {}
    default_margin = float(defaults.get("safety_margin_db", DEFAULT_SAFETY_MARGIN_DB))
    asym_warn = float(defaults.get("asymmetry_warn_db", DEFAULT_ASYMMETRY_WARN_DB))
    asym_crit = float(defaults.get("asymmetry_crit_db", DEFAULT_ASYMMETRY_CRIT_DB))

    results: list[LinkBudgetResult] = []
    all_findings: list[OpticalFinding] = []

    for link in doc["links"]:
        link_id = str(link["link_id"])
        description = str(link.get("description", link_id))
        a_end = link.get("a_end") or {}
        b_end = link.get("b_end") or {}
        a_device = str(a_end.get("device", link.get("a_device", "node-a")))
        b_device = str(b_end.get("device", link.get("b_device", "node-b")))

        if "transceiver" in link:
            a_optic = _resolve_transceiver(link["transceiver"], f"{link_id}.transceiver")
            b_optic = dict(a_optic)
        else:
            a_optic = _resolve_transceiver(a_end["transceiver"], f"{link_id}.a_end.transceiver")
            b_optic = _resolve_transceiver(b_end["transceiver"], f"{link_id}.b_end.transceiver")

        spans = [_calculate_span_loss(sp, idx) for idx, sp in enumerate(link["spans"])]
        total_distance_km = sum(sp.distance_km for sp in spans)
        total_passive_loss_db = sum(sp.span_total_loss_db for sp in spans) + float(link.get("extra_loss_db", 0.0))
        safety_margin_db = float(link.get("safety_margin_db", default_margin))

        link_findings: list[OpticalFinding] = []

        if a_optic["name"] != b_optic["name"]:
            link_findings.append(
                OpticalFinding(
                    severity="CRITICAL",
                    category="TRANSCEIVER_PRESET_MISMATCH",
                    link_id=link_id,
                    direction="BIDIR",
                    metric="transceiver_pair",
                    limit_value=a_optic["name"],
                    observed_value=f"{a_optic['name']} <-> {b_optic['name']}",
                    message=f"Mismatched transceivers deployed on link ends: {a_optic['name']} vs {b_optic['name']}.",
                    remediation="Standardize identical IEEE optical standard/wavelength transceivers on both ends.",
                )
            )

        for sp in spans:
            if sp.medium != a_optic["medium"] or sp.medium != b_optic["medium"]:
                link_findings.append(
                    OpticalFinding(
                        severity="CRITICAL",
                        category="FIBER_MEDIUM_MISMATCH",
                        link_id=link_id,
                        direction="BIDIR",
                        metric="fiber_medium",
                        limit_value=a_optic["medium"],
                        observed_value=f"{sp.span_name}:{sp.medium}",
                        message=(
                            f"Span '{sp.span_name}' uses {sp.medium} ({sp.fiber_type}) which is incompatible "
                            f"with {a_optic['name']}/{b_optic['name']} optics ({a_optic['medium']})."
                        ),
                        remediation="Deploy matching SMF/MMF fiber patch/trunk or swap optics for matching medium.",
                    )
                )

        # Check maximum dispersion / standard reach against fiber spans
        primary_fiber = spans[0].fiber_type
        reach_map = a_optic.get("reach_by_fiber") or {}
        max_reach_km = float(reach_map.get(primary_fiber, a_optic["max_reach_km"]))
        if total_distance_km > max_reach_km:
            sev = "CRITICAL" if total_distance_km > max_reach_km * 1.15 else "WARN"
            link_findings.append(
                OpticalFinding(
                    severity=sev,
                    category="REACH_LIMIT_EXCEEDED",
                    link_id=link_id,
                    direction="BIDIR",
                    metric="total_distance_km",
                    limit_value=round(max_reach_km, 3),
                    observed_value=round(total_distance_km, 3),
                    message=(
                        f"Total fiber distance ({total_distance_km:.3f} km) exceeds rated standard reach "
                        f"({max_reach_km:.3f} km) for {a_optic['name']} on {primary_fiber}."
                    ),
                    remediation="Migrate MMF run to SMF LR or step up to longer-reach ER/ZR optics.",
                )
            )

        w_ab, b_ab, raw_ab, net_ab, atten_ab, find_ab = _evaluate_direction(
            link_id, "A->B", a_optic, b_optic, total_passive_loss_db, safety_margin_db
        )
        w_ba, b_ba, raw_ba, net_ba, atten_ba, find_ba = _evaluate_direction(
            link_id, "B->A", b_optic, a_optic, total_passive_loss_db, safety_margin_db
        )
        link_findings.extend(find_ab)
        link_findings.extend(find_ba)

        dom_a = _validate_dom(a_end.get("dom"), f"{link_id}.a_end.dom") if a_end.get("dom") is not None else None
        dom_b = _validate_dom(b_end.get("dom"), f"{link_id}.b_end.dom") if b_end.get("dom") is not None else None
        dom_ab, dom_ba, dom_asym, dom_findings = _evaluate_dom_telemetry(
            link_id, a_optic, b_optic, dom_a, dom_b, total_passive_loss_db, asym_warn, asym_crit
        )
        link_findings.extend(dom_findings)

        atten_candidates = [v for v in (atten_ab, atten_ba) if v is not None]
        rec_atten = max(atten_candidates) if atten_candidates else None

        link_sevs = {f.severity for f in link_findings}
        if "CRITICAL" in link_sevs:
            link_status = "CRITICAL"
        elif "WARN" in link_sevs:
            link_status = "WARN"
        else:
            link_status = "PASS"

        all_findings.extend(link_findings)
        results.append(
            LinkBudgetResult(
                link_id=link_id,
                description=description,
                a_end_device=a_device,
                b_end_device=b_device,
                a_optic=a_optic["name"],
                b_optic=b_optic["name"],
                total_distance_km=round(total_distance_km, 4),
                total_passive_loss_db=round(total_passive_loss_db, 3),
                safety_margin_db=round(safety_margin_db, 2),
                design_loss_with_margin_db=round(total_passive_loss_db + safety_margin_db, 3),
                worst_case_rx_a_to_b_dbm=round(w_ab, 2),
                best_case_rx_a_to_b_dbm=round(b_ab, 2),
                raw_margin_a_to_b_db=round(raw_ab, 2),
                net_margin_a_to_b_db=round(net_ab, 2),
                worst_case_rx_b_to_a_dbm=round(w_ba, 2),
                best_case_rx_b_to_a_dbm=round(b_ba, 2),
                raw_margin_b_to_a_db=round(raw_ba, 2),
                net_margin_b_to_a_db=round(net_ba, 2),
                recommended_attenuator_db=rec_atten,
                dom_loss_a_to_b_db=dom_ab,
                dom_loss_b_to_a_db=dom_ba,
                dom_loss_asymmetry_db=dom_asym,
                status=link_status,
                spans=spans,
                findings=link_findings,
            )
        )

    all_findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.link_id, f.category))
    sev_counts = Counter(f.severity for f in all_findings)
    cat_counts = Counter(f.category for f in all_findings)
    link_statuses = Counter(r.status for r in results)

    if sev_counts.get("CRITICAL", 0) > 0:
        overall_status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return OpticalBudgetReport(
        project_id=project_id,
        status=overall_status,
        links_evaluated=len(results),
        pass_count=link_statuses.get("PASS", 0),
        warn_count=link_statuses.get("WARN", 0),
        block_count=link_statuses.get("CRITICAL", 0),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        links=results,
        findings=all_findings,
    )


def render_json(report: OpticalBudgetReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: OpticalBudgetReport) -> str:
    """Render Markdown optical link budget and DOM telemetry report."""
    lines = [
        f"# Cisco Optical Fiber Link Budget & DOM Report (`{report.project_id}`)",
        "",
        f"- **Overall Status:** `{report.status}`",
        f"- **Links Evaluated:** {report.links_evaluated} (PASS={report.pass_count}, WARN={report.warn_count}, CRITICAL={report.block_count})",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
        "## Link Budget Matrix",
        "",
        "| Link ID | Endpoints | Optics | Dist (km) | Passive Loss (dB) | Margin (dB) | Worst/Best Rx A->B (dBm) | DOM Delta (dB) | Status |",
        "| --- | --- | --- | ---: | ---: | ---: | --- | ---: | --- |",
    ]
    for link in report.links:
        dom_str = f"{link.dom_loss_asymmetry_db:.2f}" if link.dom_loss_asymmetry_db is not None else "n/a"
        lines.append(
            f"| `{link.link_id}` | `{link.a_end_device}` <-> `{link.b_end_device}` | "
            f"`{link.a_optic}` | {link.total_distance_km:.3f} | {link.total_passive_loss_db:.2f} | "
            f"{link.net_margin_a_to_b_db:.2f} | {link.worst_case_rx_a_to_b_dbm:.2f} / {link.best_case_rx_a_to_b_dbm:.2f} | "
            f"{dom_str} | `{link.status}` |"
        )

    if report.findings:
        lines.extend([
            "",
            "## Findings & Remediation",
            "",
            "| Severity | Link ID | Dir | Category | Limit | Observed | Message |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.link_id}` | `{f.direction}` | `{f.category}` | "
                f"`{f.limit_value}` | `{f.observed_value}` | {f.message} |"
            )

    lines.extend([
        "",
        "## Pre-Change & Rollback Guardrail",
        "",
        "> Always verify live laser safety and DOM readings (`show interfaces transceiver detail`) before inserting or removing inline optical attenuators; clean LC/APC/UPC ferrules prior to seating ER/ZR optics.",
    ])
    return "\n".join(lines)


def should_fail(report: OpticalBudgetReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Calculate multi-hop fiber optical link budgets, RX overload risks, and DOM asymmetry."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to optical link specification JSON (default: bundled sample_input.json).",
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
        doc = load_optical_input(args.input)
    except OpticalBudgetInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = evaluate_optical_links(doc)
    LOGGER.info(
        "Evaluated %d optical link(s) -> status=%s (pass=%d warn=%d block=%d)",
        report.links_evaluated,
        report.status,
        report.pass_count,
        report.warn_count,
        report.block_count,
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
