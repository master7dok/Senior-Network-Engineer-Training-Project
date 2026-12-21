#!/usr/bin/env python3
"""Offline Cisco Nexus Optical Link Budget Calculator (stdlib only).

Computes passive fiber loss, worst-case and best-case Rx power in dBm,
safety margin headroom, and overload/attenuation failure flags:
  - FAIL_OVERLOAD
  - FAIL_ATTENUATION
  - WARN_LOW_MARGIN
  - PASS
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

LOGGER = logging.getLogger("nexus_optical_budget")

EPS = 1e-9
DEFAULT_CONNECTOR_LOSS_DB = 0.5
DEFAULT_SPLICE_LOSS_DB = 0.1
SEVERITY_ORDER = {"OK": 0, "WARN": 1, "CRITICAL": 2}

REQUIRED_LINK_FIELDS = (
    "link_id",
    "tx_min_dbm",
    "tx_max_dbm",
    "rx_sensitivity_dbm",
    "rx_overload_dbm",
    "distance_km",
    "attenuation_db_per_km",
    "connectors",
    "splices",
    "margin_db",
)


class OpticalBudgetInputError(ValueError):
    """Raised when optical link input JSON fails validation."""


@dataclass(frozen=True)
class OpticalLinkResult:
    """Computed optical budget metrics and status flags for one Nexus link."""

    link_id: str
    description: str
    optic_type: str
    tx_min_dbm: float
    tx_max_dbm: float
    rx_sensitivity_dbm: float
    rx_overload_dbm: float
    distance_km: float
    attenuation_db_per_km: float
    connectors: int
    splices: int
    margin_db: float
    fiber_loss_db: float
    connector_loss_total_db: float
    splice_loss_total_db: float
    extra_loss_db: float
    total_loss_db: float
    worst_case_rx_dbm: float
    best_case_rx_dbm: float
    available_budget_db: float
    raw_margin_db: float
    net_margin_db: float
    overload_headroom_db: float
    recommended_attenuator_db: float | None
    flags: list[str]
    severity: str
    status: str
    recommendation: str


@dataclass(frozen=True)
class OpticalBudgetReport:
    """Aggregated optical link budget report."""

    project_id: str
    status: str
    links_evaluated: int
    pass_count: int
    warn_count: int
    fail_count: int
    counts_by_flag: dict[str, int]
    links: list[OpticalLinkResult]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_finite_number(value: Any, field: str, context: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be a number (got {value!r}).")
    num = float(value)
    if not math.isfinite(num):
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be finite (got {value!r}).")
    return num


def _require_non_negative_number(value: Any, field: str, context: str) -> float:
    num = _require_finite_number(value, field, context)
    if num < 0.0:
        raise OpticalBudgetInputError(f"Field '{field}' in {context} must be >= 0 (got {num}).")
    return num


def _require_non_negative_int(value: Any, field: str, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise OpticalBudgetInputError(
            f"Field '{field}' in {context} must be an integer >= 0 (got {value!r})."
        )
    return value


def validate_optical_doc(doc: Any) -> dict[str, Any]:
    """Validate optical link budget JSON structure and physical parameter ranges."""
    if not isinstance(doc, dict):
        raise OpticalBudgetInputError("Root JSON payload must be an object.")
    links = doc.get("links")
    if not isinstance(links, list) or not links:
        raise OpticalBudgetInputError("Input must contain a non-empty 'links' list.")

    seen_ids: set[str] = set()
    for idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise OpticalBudgetInputError(f"Link at index {idx} must be an object.")
        for req in REQUIRED_LINK_FIELDS:
            if req not in link:
                raise OpticalBudgetInputError(f"Link at index {idx} missing required field '{req}'.")

        link_id = link["link_id"]
        if not isinstance(link_id, str) or not link_id.strip():
            raise OpticalBudgetInputError(f"Link at index {idx} must have a non-empty string 'link_id'.")
        link_id = link_id.strip()
        if link_id in seen_ids:
            raise OpticalBudgetInputError(f"Duplicate link_id '{link_id}'.")
        seen_ids.add(link_id)

        tx_min = _require_finite_number(link["tx_min_dbm"], "tx_min_dbm", link_id)
        tx_max = _require_finite_number(link["tx_max_dbm"], "tx_max_dbm", link_id)
        rx_sens = _require_finite_number(link["rx_sensitivity_dbm"], "rx_sensitivity_dbm", link_id)
        rx_over = _require_finite_number(link["rx_overload_dbm"], "rx_overload_dbm", link_id)

        if tx_min > tx_max:
            raise OpticalBudgetInputError(
                f"Link '{link_id}': invalid Tx range tx_min_dbm ({tx_min}) > tx_max_dbm ({tx_max})."
            )
        if rx_sens >= rx_over:
            raise OpticalBudgetInputError(
                f"Link '{link_id}': invalid Rx range rx_sensitivity_dbm ({rx_sens}) >= rx_overload_dbm ({rx_over})."
            )

        _require_non_negative_number(link["distance_km"], "distance_km", link_id)
        _require_non_negative_number(link["attenuation_db_per_km"], "attenuation_db_per_km", link_id)
        _require_non_negative_int(link["connectors"], "connectors", link_id)
        _require_non_negative_int(link["splices"], "splices", link_id)
        _require_non_negative_number(link["margin_db"], "margin_db", link_id)

        for opt in ("connector_loss_db", "splice_loss_db", "inline_attenuator_db", "patch_panel_loss_db"):
            if opt in link:
                _require_non_negative_number(link[opt], opt, link_id)

    return doc


def load_optical_input(path: Path) -> dict[str, Any]:
    """Read and validate optical budget JSON file."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise OpticalBudgetInputError(f"Unable to read input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise OpticalBudgetInputError(f"Malformed JSON in '{path}': {exc}") from exc
    return validate_optical_doc(doc)


def evaluate_link(link: dict[str, Any]) -> OpticalLinkResult:
    """Compute rigorous dBm/dB link budget and classify overload/attenuation/margin."""
    link_id = link["link_id"].strip()
    description = str(link.get("description", link_id))
    optic_type = str(link.get("optic_type", "CUSTOM"))

    tx_min = float(link["tx_min_dbm"])
    tx_max = float(link["tx_max_dbm"])
    rx_sens = float(link["rx_sensitivity_dbm"])
    rx_over = float(link["rx_overload_dbm"])
    distance_km = float(link["distance_km"])
    att_per_km = float(link["attenuation_db_per_km"])
    connectors = int(link["connectors"])
    splices = int(link["splices"])
    margin_db = float(link["margin_db"])

    per_conn = float(link.get("connector_loss_db", DEFAULT_CONNECTOR_LOSS_DB))
    per_splice = float(link.get("splice_loss_db", DEFAULT_SPLICE_LOSS_DB))
    patch_loss = float(link.get("patch_panel_loss_db", 0.0))
    inline_atten = float(link.get("inline_attenuator_db", 0.0))

    fiber_loss = round(distance_km * att_per_km, 3)
    conn_loss = round(connectors * per_conn, 3)
    splice_loss = round(splices * per_splice, 3)
    extra_loss = round(patch_loss + inline_atten, 3)
    total_loss = round(fiber_loss + conn_loss + splice_loss + extra_loss, 3)

    worst_rx = round(tx_min - total_loss, 3)
    best_rx = round(tx_max - total_loss, 3)
    avail_budget = round(tx_min - rx_sens, 3)
    raw_margin = round(worst_rx - rx_sens, 3)
    net_margin = round(raw_margin - margin_db, 3)
    overload_headroom = round(rx_over - best_rx, 3)

    flags: list[str] = []
    notes: list[str] = []
    rec_atten: float | None = None

    if best_rx > rx_over + EPS:
        flags.append("FAIL_OVERLOAD")
        excess_rx = best_rx - rx_over
        rec_atten = round(math.ceil(excess_rx), 1)
        notes.append(
            f"Best-case Rx ({best_rx:.2f} dBm) exceeds overload ({rx_over:.2f} dBm) by "
            f"{excess_rx:.2f} dB; add >= {rec_atten:.1f} dB inline optical attenuator."
        )

    if worst_rx < rx_sens - EPS:
        flags.append("FAIL_ATTENUATION")
        deficit = rx_sens - worst_rx
        notes.append(
            f"Worst-case Rx ({worst_rx:.2f} dBm) is {deficit:.2f} dB below Rx sensitivity "
            f"({rx_sens:.2f} dBm); reduce passive loss or deploy higher-budget optics."
        )
    elif net_margin < -EPS:
        flags.append("WARN_LOW_MARGIN")
        notes.append(
            f"Raw margin ({raw_margin:.2f} dB) is below required safety margin ({margin_db:.2f} dB) "
            f"by {abs(net_margin):.2f} dB; clean connectors/splices or add headroom."
        )

    if "FAIL_OVERLOAD" in flags and "FAIL_ATTENUATION" in flags:
        status = "FAIL_OVERLOAD+FAIL_ATTENUATION"
        severity = "CRITICAL"
    elif "FAIL_OVERLOAD" in flags:
        status = "FAIL_OVERLOAD"
        severity = "CRITICAL"
    elif "FAIL_ATTENUATION" in flags:
        status = "FAIL_ATTENUATION"
        severity = "CRITICAL"
    elif "WARN_LOW_MARGIN" in flags:
        status = "WARN_LOW_MARGIN"
        severity = "WARN"
    else:
        status = "PASS"
        severity = "OK"
        notes.append(
            f"Link meets sensitivity ({raw_margin:.2f} dB raw / {net_margin:.2f} dB net margin) "
            f"and overload ({overload_headroom:.2f} dB headroom) budgets."
        )

    return OpticalLinkResult(
        link_id=link_id,
        description=description,
        optic_type=optic_type,
        tx_min_dbm=round(tx_min, 3),
        tx_max_dbm=round(tx_max, 3),
        rx_sensitivity_dbm=round(rx_sens, 3),
        rx_overload_dbm=round(rx_over, 3),
        distance_km=round(distance_km, 4),
        attenuation_db_per_km=round(att_per_km, 4),
        connectors=connectors,
        splices=splices,
        margin_db=round(margin_db, 3),
        fiber_loss_db=round(fiber_loss, 3),
        connector_loss_total_db=round(conn_loss, 3),
        splice_loss_total_db=round(splice_loss, 3),
        extra_loss_db=round(extra_loss, 3),
        total_loss_db=round(total_loss, 3),
        worst_case_rx_dbm=round(worst_rx, 3),
        best_case_rx_dbm=round(best_rx, 3),
        available_budget_db=round(avail_budget, 3),
        raw_margin_db=round(raw_margin, 3),
        net_margin_db=round(net_margin, 3),
        overload_headroom_db=round(overload_headroom, 3),
        recommended_attenuator_db=rec_atten,
        flags=flags,
        severity=severity,
        status=status,
        recommendation=" ".join(notes),
    )


def evaluate_optical_budget(doc: dict[str, Any]) -> OpticalBudgetReport:
    """Validate and evaluate all optical links in the input document."""
    validate_optical_doc(doc)
    project_id = str(doc.get("project_id", "nexus-optical-budget"))
    results = [evaluate_link(link) for link in doc["links"]]

    flag_counter: Counter[str] = Counter()
    for res in results:
        flag_counter.update(res.flags)

    pass_count = sum(1 for r in results if r.severity == "OK")
    warn_count = sum(1 for r in results if r.severity == "WARN")
    fail_count = sum(1 for r in results if r.severity == "CRITICAL")

    if fail_count > 0:
        overall = "CRITICAL"
    elif warn_count > 0:
        overall = "WARN"
    else:
        overall = "PASS"

    return OpticalBudgetReport(
        project_id=project_id,
        status=overall,
        links_evaluated=len(results),
        pass_count=pass_count,
        warn_count=warn_count,
        fail_count=fail_count,
        counts_by_flag=dict(flag_counter),
        links=results,
    )


def render_markdown(report: OpticalBudgetReport) -> str:
    """Render Markdown summary table and per-link recommendations."""
    lines = [
        f"# Nexus Optical Link Budget Report (`{report.project_id}`)",
        "",
        f"- **Overall Status**: `{report.status}`",
        (
            f"- **Summary**: {report.links_evaluated} links "
            f"({report.pass_count} PASS, {report.warn_count} WARN, {report.fail_count} CRITICAL)"
        ),
        "",
        "| Link ID | Optic | Dist (km) | Total Loss (dB) | Worst Rx (dBm) | Best Rx (dBm) | Net Margin (dB) | Status |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for r in report.links:
        lines.append(
            f"| `{r.link_id}` | `{r.optic_type}` | {r.distance_km:.2f} | {r.total_loss_db:.2f} | "
            f"{r.worst_case_rx_dbm:.2f} | {r.best_case_rx_dbm:.2f} | {r.net_margin_db:+.2f} | `{r.status}` |"
        )
    lines.extend(["", "## Link Engineering Notes", ""])
    for r in report.links:
        lines.append(f"- **`{r.link_id}`** (`{r.status}`): {r.recommendation}")
    return "\n".join(lines) + "\n"


def determine_exit_code(report: OpticalBudgetReport, fail_on: str) -> int:
    """Return exit code 0 or 2 depending on --fail-on threshold."""
    if fail_on == "none" or not report.links:
        return 0
    threshold = SEVERITY_ORDER["CRITICAL" if fail_on == "critical" else "WARN"]
    max_seen = max(SEVERITY_ORDER[r.severity] for r in report.links)
    return 2 if max_seen >= threshold else 0


def build_parser() -> argparse.ArgumentParser:
    """Build CLI argument parser."""
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Offline Cisco Nexus optical link budget calculator (dBm/dB)."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help=f"Path to optical links JSON (default: {default_input.name}).",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format on stdout (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "none"),
        default="critical",
        help="Minimum severity returning exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=None,
        help="Optional output file path.",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging level (default: WARNING).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = build_parser().parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_optical_input(args.input)
        report = evaluate_optical_budget(doc)
    except OpticalBudgetInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    rendered = (
        json.dumps(asdict(report), indent=2) + "\n"
        if args.format == "json"
        else render_markdown(report)
    )
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    sys.stdout.write(rendered)
    return determine_exit_code(report, args.fail_on)


if __name__ == "__main__":
    raise SystemExit(main())
