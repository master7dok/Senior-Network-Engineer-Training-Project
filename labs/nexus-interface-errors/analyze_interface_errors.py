#!/usr/bin/env python3
"""Offline Cisco NX-OS Interface Counter, DOM & FEC Fault Classifier (stdlib only).

Classifies synthetic NX-OS interface snapshots (CRC/FCS, input_errors,
output_discards, pause_frames, rx_power_dbm, uncorrected_fec) into:
  - L1_OPTICAL_CABLING_FAULT
  - MICROBURST_CONGESTION
  - COMPOUND_L1_AND_CONGESTION
  - CLEAN_BASELINE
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

LOGGER = logging.getLogger("nexus_interface_errors")

SEVERITY_ORDER = {"OK": 0, "WARN": 1, "CRITICAL": 2}
VALID_STATES = {"up", "down"}
VALID_MEDIA = {"optical", "copper"}

DEFAULT_THRESHOLDS = {
    "rx_low_crit_dbm": -14.0,
    "rx_low_warn_dbm": -11.5,
    "rx_high_crit_dbm": 1.0,
    "output_discards_crit": 100,
    "pause_frames_crit": 5000,
}

REQUIRED_FIELDS = (
    "device",
    "interface",
    "crc_fcs",
    "input_errors",
    "output_discards",
    "pause_frames",
    "rx_power_dbm",
    "uncorrected_fec",
)


class InterfaceErrorInputError(ValueError):
    """Raised when NX-OS interface snapshot JSON fails schema validation."""


@dataclass(frozen=True)
class InterfaceSignal:
    """Single diagnostic signal extracted from an interface snapshot."""

    severity: str
    domain: str
    code: str
    metric: str
    observed: Any
    threshold: Any
    message: str


@dataclass(frozen=True)
class InterfaceClassification:
    """Classification result for one NX-OS interface."""

    device: str
    interface: str
    media_type: str
    admin_state: str
    oper_state: str
    classification: str
    severity: str
    crc_fcs: int
    input_errors: int
    output_discards: int
    pause_frames: int
    uncorrected_fec: int
    rx_power_dbm: float | None
    signals: list[InterfaceSignal]
    remediation: str


@dataclass(frozen=True)
class InterfaceErrorReport:
    """Aggregated NX-OS interface error classification report."""

    snapshot_id: str
    status: str
    interfaces_evaluated: int
    counts_by_classification: dict[str, int]
    counts_by_severity: dict[str, int]
    interfaces: list[InterfaceClassification]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_non_empty_str(value: Any, field: str, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise InterfaceErrorInputError(f"Field '{field}' in {context} must be a non-empty string.")
    return value.strip()


def _require_non_neg_int(value: Any, field: str, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise InterfaceErrorInputError(
            f"Field '{field}' in {context} must be an integer >= 0 (got {value!r})."
        )
    return value


def _require_optional_finite_float(value: Any, field: str, context: str) -> float | None:
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise InterfaceErrorInputError(f"Field '{field}' in {context} must be a number or null.")
    num = float(value)
    if not math.isfinite(num):
        raise InterfaceErrorInputError(f"Field '{field}' in {context} must be finite.")
    return num


def validate_snapshot_doc(doc: Any) -> dict[str, Any]:
    """Validate NX-OS interface telemetry JSON document."""
    if not isinstance(doc, dict):
        raise InterfaceErrorInputError("Root JSON payload must be an object.")
    interfaces = doc.get("interfaces")
    if not isinstance(interfaces, list) or not interfaces:
        raise InterfaceErrorInputError("Input must contain a non-empty 'interfaces' list.")

    seen: set[tuple[str, str]] = set()
    for idx, item in enumerate(interfaces):
        if not isinstance(item, dict):
            raise InterfaceErrorInputError(f"Interface entry at index {idx} must be an object.")
        for req in REQUIRED_FIELDS:
            if req not in item:
                raise InterfaceErrorInputError(f"Interface at index {idx} missing required field '{req}'.")

        device = _require_non_empty_str(item["device"], "device", f"interfaces[{idx}]")
        iface = _require_non_empty_str(item["interface"], "interface", f"interfaces[{idx}]")
        key = (device, iface)
        if key in seen:
            raise InterfaceErrorInputError(f"Duplicate device/interface pair '{device}:{iface}'.")
        seen.add(key)

        ctx = f"{device}:{iface}"
        media = str(item.get("media_type", "optical")).strip().lower()
        if media not in VALID_MEDIA:
            raise InterfaceErrorInputError(f"Invalid media_type '{media}' in {ctx}.")

        for st_field in ("admin_state", "oper_state"):
            if st_field in item:
                val = str(item[st_field]).strip().lower()
                if val not in VALID_STATES:
                    raise InterfaceErrorInputError(f"Invalid {st_field} '{val}' in {ctx}.")

        for cnt_field in ("crc_fcs", "input_errors", "output_discards", "pause_frames", "uncorrected_fec"):
            _require_non_neg_int(item[cnt_field], cnt_field, ctx)
        if "stomped_crc" in item:
            _require_non_neg_int(item["stomped_crc"], "stomped_crc", ctx)
        if "corrected_fec" in item:
            _require_non_neg_int(item["corrected_fec"], "corrected_fec", ctx)

        _require_optional_finite_float(item["rx_power_dbm"], "rx_power_dbm", ctx)
        for opt_f in ("rx_low_threshold_dbm", "rx_low_warn_dbm", "rx_high_threshold_dbm"):
            if opt_f in item:
                _require_optional_finite_float(item[opt_f], opt_f, ctx)

    return doc


def load_snapshot_input(path: Path) -> dict[str, Any]:
    """Read and validate interface error snapshot JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise InterfaceErrorInputError(f"Unable to read input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise InterfaceErrorInputError(f"Malformed JSON in '{path}': {exc}") from exc
    return validate_snapshot_doc(doc)


def classify_interface(item: dict[str, Any], thresholds: dict[str, float]) -> InterfaceClassification:
    """Classify a single NX-OS interface snapshot into L1 fault, congestion, or clean baseline."""
    device = item["device"].strip()
    iface = item["interface"].strip()
    media = str(item.get("media_type", "optical")).strip().lower()
    admin_state = str(item.get("admin_state", "up")).strip().lower()
    oper_state = str(item.get("oper_state", "up")).strip().lower()

    crc_fcs = int(item["crc_fcs"])
    input_errors = int(item["input_errors"])
    output_discards = int(item["output_discards"])
    pause_frames = int(item["pause_frames"])
    uncorrected_fec = int(item["uncorrected_fec"])
    stomped_crc = int(item.get("stomped_crc", 0))
    rx_power = float(item["rx_power_dbm"]) if item["rx_power_dbm"] is not None else None

    rx_low_crit = float(item.get("rx_low_threshold_dbm", thresholds["rx_low_crit_dbm"]))
    rx_low_warn = float(item.get("rx_low_warn_dbm", max(thresholds["rx_low_warn_dbm"], rx_low_crit + 2.0)))
    rx_high_crit = float(item.get("rx_high_threshold_dbm", thresholds["rx_high_crit_dbm"]))
    discards_crit = int(thresholds["output_discards_crit"])
    pause_crit = int(thresholds["pause_frames_crit"])

    signals: list[InterfaceSignal] = []

    if crc_fcs > 0:
        if stomped_crc > 0 and stomped_crc >= crc_fcs:
            signals.append(
                InterfaceSignal(
                    severity="WARN",
                    domain="L1",
                    code="UPSTREAM_STOMPED_CRC",
                    metric="stomped_crc",
                    observed=stomped_crc,
                    threshold=0,
                    message=(
                        f"{crc_fcs} CRC/FCS errors match stomped_crc={stomped_crc}; frame corruption "
                        "originated upstream in cut-through path."
                    ),
                )
            )
        else:
            signals.append(
                InterfaceSignal(
                    severity="CRITICAL",
                    domain="L1",
                    code="CRC_FCS_ERRORS",
                    metric="crc_fcs",
                    observed=crc_fcs,
                    threshold=0,
                    message=f"Non-zero CRC/FCS errors ({crc_fcs}) indicate physical-layer framing corruption.",
                )
            )

    if uncorrected_fec > 0:
        signals.append(
            InterfaceSignal(
                severity="CRITICAL",
                domain="L1",
                code="UNCORRECTED_FEC_CODEWORDS",
                metric="uncorrected_fec",
                observed=uncorrected_fec,
                threshold=0,
                message=(
                    f"Uncorrected RS-FEC/FC-FEC codewords ({uncorrected_fec}) confirm unrecoverable "
                    "PCS/PMD symbol errors and active packet drops."
                ),
            )
        )

    if input_errors > 0 and crc_fcs == 0 and uncorrected_fec == 0:
        signals.append(
            InterfaceSignal(
                severity="WARN",
                domain="L1",
                code="INPUT_ERRORS_NON_CRC",
                metric="input_errors",
                observed=input_errors,
                threshold=0,
                message=f"Non-zero input_errors ({input_errors}) without CRC suggest framing/runt/giant drops.",
            )
        )

    if rx_power is not None:
        if rx_power < rx_low_crit:
            signals.append(
                InterfaceSignal(
                    severity="CRITICAL",
                    domain="L1",
                    code="DOM_RX_POWER_CRITICAL_LOW",
                    metric="rx_power_dbm",
                    observed=round(rx_power, 2),
                    threshold=round(rx_low_crit, 2),
                    message=(
                        f"DOM Rx power ({rx_power:.2f} dBm) is below critical sensitivity threshold "
                        f"({rx_low_crit:.2f} dBm)."
                    ),
                )
            )
        elif rx_power > rx_high_crit:
            signals.append(
                InterfaceSignal(
                    severity="CRITICAL",
                    domain="L1",
                    code="DOM_RX_POWER_OVERLOAD",
                    metric="rx_power_dbm",
                    observed=round(rx_power, 2),
                    threshold=round(rx_high_crit, 2),
                    message=(
                        f"DOM Rx power ({rx_power:.2f} dBm) exceeds overload threshold "
                        f"({rx_high_crit:.2f} dBm)."
                    ),
                )
            )
        elif rx_power < rx_low_warn:
            signals.append(
                InterfaceSignal(
                    severity="WARN",
                    domain="L1",
                    code="DOM_RX_POWER_LOW_MARGIN",
                    metric="rx_power_dbm",
                    observed=round(rx_power, 2),
                    threshold=round(rx_low_warn, 2),
                    message=(
                        f"DOM Rx power ({rx_power:.2f} dBm) is below warning margin "
                        f"({rx_low_warn:.2f} dBm)."
                    ),
                )
            )
    elif media == "optical" and oper_state == "up":
        signals.append(
            InterfaceSignal(
                severity="WARN",
                domain="INTEGRITY",
                code="MISSING_OPTICAL_DOM",
                metric="rx_power_dbm",
                observed=None,
                threshold="numeric dBm",
                message="Optical port is oper_state=up but DOM rx_power_dbm is null.",
            )
        )

    if output_discards > 0:
        sev = "CRITICAL" if output_discards >= discards_crit else "WARN"
        signals.append(
            InterfaceSignal(
                severity=sev,
                domain="CONGESTION",
                code="EGRESS_OUTPUT_DISCARDS",
                metric="output_discards",
                observed=output_discards,
                threshold=discards_crit,
                message=(
                    f"Egress output_discards ({output_discards}) indicate VoQ/egress buffer exhaustion "
                    "during microbursts or speed-stepdown fan-in."
                ),
            )
        )

    if pause_frames > 0:
        sev = "CRITICAL" if pause_frames >= pause_crit else "WARN"
        signals.append(
            InterfaceSignal(
                severity=sev,
                domain="CONGESTION",
                code="PAUSE_FLOW_CONTROL_FRAMES",
                metric="pause_frames",
                observed=pause_frames,
                threshold=pause_crit,
                message=(
                    f"Flow-control pause_frames ({pause_frames}) indicate downstream backpressure "
                    "(802.3x PAUSE / PFC XOFF)."
                ),
            )
        )

    if crc_fcs > input_errors:
        signals.append(
            InterfaceSignal(
                severity="WARN",
                domain="INTEGRITY",
                code="CRC_EXCEEDS_INPUT_ERRORS",
                metric="crc_fcs_vs_input_errors",
                observed=f"crc={crc_fcs} > input_errors={input_errors}",
                threshold="crc_fcs <= input_errors",
                message=(
                    f"Contradictory counters: crc_fcs ({crc_fcs}) exceeds aggregate input_errors "
                    f"({input_errors}), suggesting staggered counter poll or wrap."
                ),
            )
        )

    if (admin_state == "down" or oper_state == "down") and (
        crc_fcs > 0 or output_discards > 0 or pause_frames > 0 or uncorrected_fec > 0
    ):
        signals.append(
            InterfaceSignal(
                severity="WARN",
                domain="INTEGRITY",
                code="DOWN_PORT_NONZERO_COUNTERS",
                metric="oper_state",
                observed=f"admin={admin_state}, oper={oper_state}",
                threshold="counters cleared on down port or port up",
                message="Port reports down state while holding non-zero fault/discard counters (possible stale clear).",
            )
        )

    has_l1 = any(s.domain == "L1" for s in signals)
    has_cong = any(s.domain == "CONGESTION" for s in signals)

    if has_l1 and has_cong:
        classification = "COMPOUND_L1_AND_CONGESTION"
        remediation = (
            "Isolate L1 optical/cabling fault first (clean ferrules, swap transceiver/patch, inspect FEC) "
            "before tuning egress QoS queues/buffer thresholds for microbursts."
        )
    elif has_l1:
        classification = "L1_OPTICAL_CABLING_FAULT"
        remediation = (
            "Inspect fiber end-faces with scope, wet-to-dry clean LC connectors, check DOM Tx/Rx & FEC, "
            "and replace degraded patch cord or transceiver."
        )
    elif has_cong:
        classification = "MICROBURST_CONGESTION"
        remediation = (
            "Check `show queuing interface` / buffer microburst telemetry, verify speed symmetry "
            "(e.g., 100G->25G fan-in), and audit PFC/ECN/QoS policy."
        )
    else:
        classification = "CLEAN_BASELINE"
        remediation = "No L1 or congestion faults detected; maintain baseline monitoring."

    if not signals:
        severity = "OK"
    else:
        max_sev = max(SEVERITY_ORDER[s.severity] for s in signals)
        severity = next(k for k, v in SEVERITY_ORDER.items() if v == max_sev)

    return InterfaceClassification(
        device=device,
        interface=iface,
        media_type=media,
        admin_state=admin_state,
        oper_state=oper_state,
        classification=classification,
        severity=severity,
        crc_fcs=crc_fcs,
        input_errors=input_errors,
        output_discards=output_discards,
        pause_frames=pause_frames,
        uncorrected_fec=uncorrected_fec,
        rx_power_dbm=round(rx_power, 2) if rx_power is not None else None,
        signals=signals,
        remediation=remediation,
    )


def analyze_interface_errors(doc: dict[str, Any]) -> InterfaceErrorReport:
    """Validate and classify all interfaces in an NX-OS snapshot document."""
    validate_snapshot_doc(doc)
    snapshot_id = str(doc.get("snapshot_id", "nexus-interface-error-snapshot"))
    thresholds = dict(DEFAULT_THRESHOLDS)
    if isinstance(doc.get("thresholds"), dict):
        for k, v in doc["thresholds"].items():
            if k in thresholds and isinstance(v, (int, float)) and not isinstance(v, bool):
                thresholds[k] = float(v)

    results = [classify_interface(item, thresholds) for item in doc["interfaces"]]
    class_counts = dict(Counter(r.classification for r in results))
    sev_counts = dict(Counter(r.severity for r in results))

    max_sev = max(SEVERITY_ORDER[r.severity] for r in results)
    overall = next(k for k, v in SEVERITY_ORDER.items() if v == max_sev)

    return InterfaceErrorReport(
        snapshot_id=snapshot_id,
        status=overall,
        interfaces_evaluated=len(results),
        counts_by_classification=class_counts,
        counts_by_severity=sev_counts,
        interfaces=results,
    )


def render_markdown(report: InterfaceErrorReport) -> str:
    """Render Markdown interface classification summary."""
    lines = [
        f"# NX-OS Interface Error & DOM Classification Report (`{report.snapshot_id}`)",
        "",
        f"- **Overall Status**: `{report.status}`",
        f"- **Interfaces Evaluated**: {report.interfaces_evaluated}",
        f"- **Classifications**: {report.counts_by_classification}",
        "",
        "| Device:Interface | State | CRC/FCS | Input Err | Out Discards | Pause | Uncorr FEC | Rx (dBm) | Classification | Severity |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for r in report.interfaces:
        rx_str = f"{r.rx_power_dbm:.2f}" if r.rx_power_dbm is not None else "n/a"
        lines.append(
            f"| `{r.device}:{r.interface}` | `{r.oper_state}` | {r.crc_fcs} | {r.input_errors} | "
            f"{r.output_discards} | {r.pause_frames} | {r.uncorrected_fec} | {rx_str} | "
            f"`{r.classification}` | `{r.severity}` |"
        )
    lines.extend(["", "## Diagnostic Details", ""])
    for r in report.interfaces:
        if r.signals:
            sig_msgs = "; ".join(f"[{s.severity}] {s.code}: {s.message}" for s in r.signals)
            lines.append(f"- **`{r.device}:{r.interface}`** (`{r.classification}`): {sig_msgs} *Action*: {r.remediation}")
    return "\n".join(lines) + "\n"


def determine_exit_code(report: InterfaceErrorReport, fail_on: str) -> int:
    """Compute CLI exit code based on --fail-on severity gate."""
    if fail_on == "none" or not report.interfaces:
        return 0
    threshold = SEVERITY_ORDER["CRITICAL" if fail_on == "critical" else "WARN"]
    max_seen = max(SEVERITY_ORDER[r.severity] for r in report.interfaces)
    return 2 if max_seen >= threshold else 0


def build_parser() -> argparse.ArgumentParser:
    """Build CLI argument parser."""
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Offline Cisco NX-OS interface counter, DOM, and FEC fault classifier."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help=f"Path to interface snapshot JSON (default: {default_input.name}).",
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
        doc = load_snapshot_input(args.input)
        report = analyze_interface_errors(doc)
    except InterfaceErrorInputError as exc:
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
