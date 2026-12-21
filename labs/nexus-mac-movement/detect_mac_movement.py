#!/usr/bin/env python3
"""Offline Cisco NX-OS MAC Movement & L2 Loop / NIC Teaming Detector (stdlib only).

Analyzes synthetic NX-OS mac-move notifications and MAC address table snapshots
to distinguish:
  - L2_SWITCHING_LOOP (multi-MAC oscillation across ports/trunks)
  - ROGUE_NIC_TEAMING_NO_LACP (host MAC oscillating between 2 unbundled NIC ports)
  - FLAPPING_HOST (sustained single-MAC oscillation / duplicate MAC flap)
  - VM_VMOTION (clean unidirectional MAC migration settled in MAC table)
  - STABLE (no movement)
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
import math
from pathlib import Path
import re
from typing import Any

LOGGER = logging.getLogger("nexus_mac_movement")

SEVERITY_ORDER = {"OK": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}
MIN_VLAN_ID = 1
MAX_VLAN_ID = 4094
MAC_HEX_RE = re.compile(r"^[0-9a-fA-F]{12}$")


class MacMovementInputError(ValueError):
    """Raised when NX-OS MAC movement JSON fails schema validation."""


@dataclass(frozen=True)
class MacAnalysisResult:
    """Per-(VLAN, MAC) movement classification and trajectory evidence."""

    vlan: int
    mac: str
    total_moves: int
    reversals: int
    distinct_ports: list[str]
    port_sequence: list[str]
    duration_sec: float
    mac_table_port: str | None
    classification: str
    severity: str
    notes: list[str]
    remediation: str


@dataclass(frozen=True)
class MacMovementFinding:
    """High-level L2 loop, rogue NIC teaming, flapping, or snapshot integrity finding."""

    severity: str
    category: str
    vlan: int
    ports: list[str]
    macs: list[str]
    message: str
    remediation: str


@dataclass(frozen=True)
class MacMovementReport:
    """Aggregated NX-OS MAC movement analysis report."""

    snapshot_id: str
    switch: str
    status: str
    macs_analyzed: int
    events_processed: int
    counts_by_classification: dict[str, int]
    counts_by_severity: dict[str, int]
    mac_results: list[MacAnalysisResult]
    findings: list[MacMovementFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def normalize_mac(raw_mac: Any, context: str) -> str:
    """Normalize Cisco dotted, colon, or hyphen MAC formats into aa:bb:cc:dd:ee:ff."""
    if not isinstance(raw_mac, str) or not raw_mac.strip():
        raise MacMovementInputError(f"MAC address in {context} must be a non-empty string.")
    stripped = re.sub(r"[:.\-\s]", "", raw_mac.strip())
    if not MAC_HEX_RE.match(stripped):
        raise MacMovementInputError(f"Invalid MAC address '{raw_mac}' in {context}.")
    lower = stripped.lower()
    return ":".join(lower[i : i + 2] for i in range(0, 12, 2))


def _validate_vlan(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int) or value < MIN_VLAN_ID or value > MAX_VLAN_ID:
        raise MacMovementInputError(
            f"VLAN in {context} must be an integer in {MIN_VLAN_ID}..{MAX_VLAN_ID} (got {value!r})."
        )
    return value


def _require_non_empty_str(value: Any, field: str, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise MacMovementInputError(f"Field '{field}' in {context} must be a non-empty string.")
    return value.strip()


def _require_non_neg_float(value: Any, field: str, context: str) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise MacMovementInputError(f"Field '{field}' in {context} must be a number.")
    num = float(value)
    if not math.isfinite(num) or num < 0.0:
        raise MacMovementInputError(f"Field '{field}' in {context} must be finite and >= 0.")
    return num


def validate_mac_doc(doc: Any) -> dict[str, Any]:
    """Validate NX-OS MAC table and mac-move notification JSON input."""
    if not isinstance(doc, dict):
        raise MacMovementInputError("Root JSON payload must be an object.")

    if "mac_table" not in doc or not isinstance(doc["mac_table"], list):
        raise MacMovementInputError("Input must contain a 'mac_table' list.")
    if "mac_move_events" not in doc or not isinstance(doc["mac_move_events"], list):
        raise MacMovementInputError("Input must contain a 'mac_move_events' list.")

    for idx, row in enumerate(doc["mac_table"]):
        if not isinstance(row, dict):
            raise MacMovementInputError(f"mac_table[{idx}] must be an object.")
        _validate_vlan(row.get("vlan"), f"mac_table[{idx}].vlan")
        normalize_mac(row.get("mac"), f"mac_table[{idx}].mac")
        _require_non_empty_str(row.get("port"), "port", f"mac_table[{idx}]")

    for idx, ev in enumerate(doc["mac_move_events"]):
        if not isinstance(ev, dict):
            raise MacMovementInputError(f"mac_move_events[{idx}] must be an object.")
        if "timestamp_sec" not in ev:
            raise MacMovementInputError(f"mac_move_events[{idx}] missing 'timestamp_sec'.")
        _require_non_neg_float(ev["timestamp_sec"], "timestamp_sec", f"mac_move_events[{idx}]")
        _validate_vlan(ev.get("vlan"), f"mac_move_events[{idx}].vlan")
        normalize_mac(ev.get("mac"), f"mac_move_events[{idx}].mac")
        from_port = _require_non_empty_str(ev.get("from_port"), "from_port", f"mac_move_events[{idx}]")
        to_port = _require_non_empty_str(ev.get("to_port"), "to_port", f"mac_move_events[{idx}]")
        if from_port == to_port:
            raise MacMovementInputError(
                f"mac_move_events[{idx}] has identical from_port and to_port ('{from_port}')."
            )
        if "move_count" in ev:
            mc = ev["move_count"]
            if isinstance(mc, bool) or not isinstance(mc, int) or mc < 1:
                raise MacMovementInputError(
                    f"mac_move_events[{idx}].move_count must be an integer >= 1 (got {mc!r})."
                )

    port_meta = doc.get("port_metadata", {})
    if port_meta is not None and not isinstance(port_meta, dict):
        raise MacMovementInputError("Field 'port_metadata' must be a JSON object when provided.")

    return doc


def load_mac_input(path: Path) -> dict[str, Any]:
    """Load and validate NX-OS MAC movement snapshot JSON."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise MacMovementInputError(f"Unable to read input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise MacMovementInputError(f"Malformed JSON in '{path}': {exc}") from exc
    return validate_mac_doc(doc)


def _is_unbundled_host_pair(ports: list[str], port_metadata: dict[str, Any]) -> bool:
    """Return True if exactly 2 ports look like unbundled non-LACP host/server ports."""
    if len(ports) != 2:
        return False
    for p in ports:
        low = p.lower()
        meta = port_metadata.get(p, {}) if isinstance(port_metadata.get(p), dict) else {}
        if low.startswith(("po", "port-channel")):
            return False
        if meta.get("lacp_enabled") is True or meta.get("port_channel"):
            return False
        role = str(meta.get("role", "host")).strip().lower()
        if role in {"uplink", "isl", "vpc_peer_link", "peer_link", "trunk_uplink"}:
            return False
    return True


def _analyze_sequence(events: list[dict[str, Any]]) -> tuple[list[str], int, int, float, list[str]]:
    """Compute ordered port trajectory, total moves, reversal count, and continuity notes."""
    ordered = sorted(events, key=lambda e: float(e["timestamp_sec"]))
    seq: list[str] = [ordered[0]["from_port"].strip()]
    visited: set[str] = {seq[0]}
    total_moves = 0
    reversals = 0
    notes: list[str] = []

    for idx, ev in enumerate(ordered):
        fp = ev["from_port"].strip()
        tp = ev["to_port"].strip()
        mc = int(ev.get("move_count", 1))
        total_moves += mc

        if idx > 0 and fp != seq[-1]:
            notes.append(
                f"Discontinuity at t={ev['timestamp_sec']}s: expected from_port={seq[-1]}, observed {fp}."
            )
            if fp in visited:
                reversals += 1
            seq.append(fp)
            visited.add(fp)

        if tp in visited and tp != seq[-1]:
            reversals += 1
        if mc >= 3:
            reversals += max(1, mc // 2)

        seq.append(tp)
        visited.add(tp)

    duration = float(ordered[-1]["timestamp_sec"]) - float(ordered[0]["timestamp_sec"])
    return seq, total_moves, reversals, round(duration, 3), notes


def detect_mac_movement(doc: dict[str, Any]) -> MacMovementReport:
    """Analyze NX-OS mac-move notifications and MAC table snapshot."""
    validate_mac_doc(doc)
    snapshot_id = str(doc.get("snapshot_id", "nexus-mac-movement-audit"))
    switch = str(doc.get("switch", "n9k-leaf-01"))
    port_metadata = doc.get("port_metadata") or {}

    mac_table_ports: dict[tuple[int, str], list[str]] = defaultdict(list)
    for row in doc["mac_table"]:
        key = (int(row["vlan"]), normalize_mac(row["mac"], "mac_table"))
        mac_table_ports[key].append(row["port"].strip())

    events_by_key: dict[tuple[int, str], list[dict[str, Any]]] = defaultdict(list)
    for ev in doc["mac_move_events"]:
        key = (int(ev["vlan"]), normalize_mac(ev["mac"], "mac_move_events"))
        events_by_key[key].append(ev)

    all_keys = sorted(set(mac_table_ports.keys()) | set(events_by_key.keys()))
    preliminary: dict[tuple[int, str], dict[str, Any]] = {}
    findings: list[MacMovementFinding] = []

    for key in all_keys:
        vlan, mac = key
        table_ports = mac_table_ports.get(key, [])
        events = events_by_key.get(key, [])
        notes: list[str] = []

        if len(table_ports) > 1:
            notes.append(f"Duplicate MAC table entries observed on ports {table_ports}.")
            findings.append(
                MacMovementFinding(
                    severity="WARN",
                    category="MAC_TABLE_DUPLICATE_ENTRY",
                    vlan=vlan,
                    ports=table_ports,
                    macs=[mac],
                    message=f"VLAN {vlan} MAC {mac} appears multiple times in MAC table snapshot ({table_ports}).",
                    remediation="Re-collect `show mac address-table` and inspect for L2 control-plane desync.",
                )
            )

        table_port = table_ports[-1] if table_ports else None

        if not events:
            preliminary[key] = {
                "vlan": vlan,
                "mac": mac,
                "total_moves": 0,
                "reversals": 0,
                "distinct_ports": [table_port] if table_port else [],
                "port_sequence": [table_port] if table_port else [],
                "duration_sec": 0.0,
                "mac_table_port": table_port,
                "notes": notes,
                "prelim_class": "STABLE",
                "prelim_sev": "WARN" if len(table_ports) > 1 else "OK",
                "remediation": "No MAC movement observed.",
            }
            continue

        seq, total_moves, reversals, duration, seq_notes = _analyze_sequence(events)
        notes.extend(seq_notes)
        distinct_ports = list(dict.fromkeys(seq))
        final_to_port = seq[-1]

        if reversals == 0 and total_moves <= 2:
            if table_port is None or table_port != final_to_port:
                notes.append(
                    f"Snapshot mismatch: move events end on {final_to_port}, but MAC table shows {table_port!r}."
                )
                findings.append(
                    MacMovementFinding(
                        severity="WARN",
                        category="MAC_TABLE_SNAPSHOT_MISMATCH",
                        vlan=vlan,
                        ports=distinct_ports,
                        macs=[mac],
                        message=(
                            f"VLAN {vlan} MAC {mac} moved to {final_to_port}, but MAC table snapshot "
                            f"reports {table_port!r}."
                        ),
                        remediation="Verify whether MAC aged out or moved again after snapshot capture.",
                    )
                )
                prelim_class = "FLAPPING_HOST"
                prelim_sev = "WARN"
                remediation = "Verify endpoint reachability and re-check `show mac address-table`."
            else:
                prelim_class = "VM_VMOTION"
                prelim_sev = "INFO"
                remediation = "Expected unidirectional VM vMotion; settled cleanly on destination port."
        else:
            if _is_unbundled_host_pair(distinct_ports, port_metadata) and (reversals >= 2 or total_moves >= 4):
                prelim_class = "ROGUE_NIC_TEAMING_NO_LACP"
                prelim_sev = "CRITICAL"
                remediation = (
                    f"Server MAC {mac} is active-active load-balancing across {distinct_ports} without LACP; "
                    "configure `channel-group <id> mode active` + LACP on server NIC team or switch to active-standby."
                )
            else:
                prelim_class = "FLAPPING_HOST"
                prelim_sev = "CRITICAL" if (reversals >= 4 or total_moves >= 8) else "WARN"
                remediation = (
                    f"Investigate flapping MAC {mac} across {distinct_ports} (check duplicate MAC, "
                    "faulty transceiver/link flap, or misconfigured trunk)."
                )

        preliminary[key] = {
            "vlan": vlan,
            "mac": mac,
            "total_moves": total_moves,
            "reversals": reversals,
            "distinct_ports": distinct_ports,
            "port_sequence": seq,
            "duration_sec": duration,
            "mac_table_port": table_port,
            "notes": notes,
            "prelim_class": prelim_class,
            "prelim_sev": prelim_sev,
            "remediation": remediation,
        }

    # Detect multi-MAC L2 switching loops per (VLAN, unordered port-set)
    oscillating_by_vlan_ports: dict[tuple[int, tuple[str, ...]], list[tuple[int, str]]] = defaultdict(list)
    for key, info in preliminary.items():
        if info["reversals"] >= 1 and len(info["distinct_ports"]) >= 2:
            port_sig = tuple(sorted(info["distinct_ports"]))
            oscillating_by_vlan_ports[(key[0], port_sig)].append(key)

    loop_keys: set[tuple[int, str]] = set()
    for (vlan, port_sig), group_keys in oscillating_by_vlan_ports.items():
        if len(group_keys) >= 3:
            loop_macs = [preliminary[k]["mac"] for k in group_keys]
            loop_keys.update(group_keys)
            findings.append(
                MacMovementFinding(
                    severity="CRITICAL",
                    category="L2_SWITCHING_LOOP",
                    vlan=vlan,
                    ports=list(port_sig),
                    macs=loop_macs,
                    message=(
                        f"VLAN {vlan} L2 switching loop detected: {len(loop_macs)} distinct MACs "
                        f"simultaneously oscillating across ports {list(port_sig)}."
                    ),
                    remediation=(
                        "Check STP topology (`show spanning-tree vlan <id>`), enable BPDU Guard / Loop Guard, "
                        "and shut down the rogue looped port after verifying redundant paths."
                    ),
                )
            )

    # Emit non-loop high-level findings for rogue NIC teaming and flapping hosts
    for key, info in preliminary.items():
        if key in loop_keys:
            info["prelim_class"] = "L2_SWITCHING_LOOP"
            info["prelim_sev"] = "CRITICAL"
            info["remediation"] = (
                "Multi-MAC L2 switching loop on this VLAN/port pair; isolate loop via STP/port shut."
            )
            continue

        if info["prelim_class"] == "ROGUE_NIC_TEAMING_NO_LACP":
            findings.append(
                MacMovementFinding(
                    severity="CRITICAL",
                    category="ROGUE_NIC_TEAMING_NO_LACP",
                    vlan=info["vlan"],
                    ports=info["distinct_ports"],
                    macs=[info["mac"]],
                    message=(
                        f"VLAN {info['vlan']} MAC {info['mac']} oscillated {info['total_moves']} times "
                        f"between unbundled ports {info['distinct_ports']} (active-active NIC team without LACP)."
                    ),
                    remediation=info["remediation"],
                )
            )
        elif info["prelim_class"] == "FLAPPING_HOST":
            findings.append(
                MacMovementFinding(
                    severity=info["prelim_sev"],
                    category="FLAPPING_HOST",
                    vlan=info["vlan"],
                    ports=info["distinct_ports"],
                    macs=[info["mac"]],
                    message=(
                        f"VLAN {info['vlan']} MAC {info['mac']} flapping across {info['distinct_ports']} "
                        f"({info['total_moves']} moves, {info['reversals']} reversals)."
                    ),
                    remediation=info["remediation"],
                )
            )
        elif info["prelim_class"] == "VM_VMOTION":
            findings.append(
                MacMovementFinding(
                    severity="INFO",
                    category="VM_VMOTION",
                    vlan=info["vlan"],
                    ports=info["distinct_ports"],
                    macs=[info["mac"]],
                    message=(
                        f"VLAN {info['vlan']} MAC {info['mac']} completed clean unidirectional vMotion "
                        f"({' -> '.join(info['port_sequence'])})."
                    ),
                    remediation=info["remediation"],
                )
            )

    mac_results = [
        MacAnalysisResult(
            vlan=info["vlan"],
            mac=info["mac"],
            total_moves=info["total_moves"],
            reversals=info["reversals"],
            distinct_ports=info["distinct_ports"],
            port_sequence=info["port_sequence"],
            duration_sec=info["duration_sec"],
            mac_table_port=info["mac_table_port"],
            classification=info["prelim_class"],
            severity=info["prelim_sev"],
            notes=info["notes"],
            remediation=info["remediation"],
        )
        for key, info in preliminary.items()
    ]

    class_counts = dict(Counter(r.classification for r in mac_results))
    sev_counts = dict(Counter(r.severity for r in mac_results))
    max_sev = max((SEVERITY_ORDER[r.severity] for r in mac_results), default=0)
    overall = next(k for k, v in SEVERITY_ORDER.items() if v == max_sev)

    return MacMovementReport(
        snapshot_id=snapshot_id,
        switch=switch,
        status=overall,
        macs_analyzed=len(mac_results),
        events_processed=len(doc["mac_move_events"]),
        counts_by_classification=class_counts,
        counts_by_severity=sev_counts,
        mac_results=mac_results,
        findings=findings,
    )


def render_markdown(report: MacMovementReport) -> str:
    """Render Markdown summary of NX-OS MAC movement analysis."""
    lines = [
        f"# NX-OS MAC Movement & L2 Loop Detection Report (`{report.snapshot_id}`)",
        "",
        f"- **Switch**: `{report.switch}`",
        f"- **Overall Status**: `{report.status}`",
        f"- **MACs Analyzed**: {report.macs_analyzed} ({report.events_processed} move events)",
        f"- **Classifications**: {report.counts_by_classification}",
        "",
        "| VLAN | MAC | Moves | Reversals | Trajectory | Table Port | Classification | Severity |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for r in report.mac_results:
        traj = " -> ".join(r.port_sequence)
        lines.append(
            f"| {r.vlan} | `{r.mac}` | {r.total_moves} | {r.reversals} | `{traj}` | "
            f"`{r.mac_table_port or 'missing'}` | `{r.classification}` | `{r.severity}` |"
        )
    if report.findings:
        lines.extend(["", "## Findings", ""])
        for idx, f in enumerate(report.findings, start=1):
            lines.append(
                f"{idx}. **[{f.severity}] `{f.category}`** (VLAN {f.vlan}, ports `{f.ports}`): "
                f"{f.message} *Action*: {f.remediation}"
            )
    return "\n".join(lines) + "\n"


def determine_exit_code(report: MacMovementReport, fail_on: str) -> int:
    """Compute CLI exit code against --fail-on severity threshold."""
    if fail_on == "none" or not report.mac_results:
        return 0
    threshold = SEVERITY_ORDER[fail_on.upper()]
    max_seen = max(SEVERITY_ORDER[r.severity] for r in report.mac_results)
    return 2 if max_seen >= threshold else 0


def build_parser() -> argparse.ArgumentParser:
    """Build CLI argument parser."""
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Offline Cisco NX-OS MAC movement, L2 loop, NIC teaming, and vMotion analyzer."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help=f"Path to MAC movement JSON (default: {default_input.name}).",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format on stdout (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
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
        doc = load_mac_input(args.input)
        report = detect_mac_movement(doc)
    except MacMovementInputError as exc:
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
