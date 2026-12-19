#!/usr/bin/env python3
"""Offline SD-Access TrustSec SGACL Matrix Auditor.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (complete matrix, safe Unknown/OT handling, TCAM < 80%, enforce-ready)
    1: WARN (warnings only, e.g., TCAM 80-100%, cells still in monitor mode, unverified enforce)
    2: CRITICAL (missing cells without default, Unknown SGT permit, Corp->OT permit,
       TCAM overflow >100%, undefined SGT, malformed JSON, missing file, or invalid schema)
"""

from __future__ import annotations

import argparse
import json
import sys
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    cell: str
    message: str


def _load_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        raise FileNotFoundError(f"Input file not found: {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Malformed JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Root JSON payload must be an object.")
    return data


def audit_sgt_matrix(data: dict[str, Any]) -> dict[str, Any]:
    """Audit TrustSec SGT policy matrix for completeness, segmentation, and TCAM scale."""
    sgts_raw = data.get("sgts")
    cells_raw = data.get("cells")
    if not isinstance(sgts_raw, list) or not sgts_raw:
        raise ValueError("Missing or empty list field: 'sgts'")
    if not isinstance(cells_raw, list):
        raise ValueError("Missing or invalid list field: 'cells'")

    target_mode = str(data.get("target_mode", "enforce")).strip().lower()
    if target_mode not in {"monitor", "enforce"}:
        raise ValueError(f"target_mode must be 'monitor' or 'enforce', got '{target_mode}'.")

    default_cell_action = data.get("default_cell_action")
    tcam_budgets = data.get("tcam_budgets", [])
    if not isinstance(tcam_budgets, list):
        raise ValueError("Field 'tcam_budgets' must be a list when present.")

    findings: list[Finding] = []
    sgt_catalog: dict[int, dict[str, Any]] = {}
    for idx, entry in enumerate(sgts_raw):
        if not isinstance(entry, dict):
            raise ValueError(f"sgts[{idx}] must be an object.")
        try:
            tag = int(entry["tag"])
            name = str(entry["name"]).strip()
            zone = str(entry.get("zone", "general")).strip().lower()
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid sgts[{idx}]: {exc}") from exc
        if tag < 0 or tag > 65535:
            raise ValueError(f"SGT tag out of range (0-65535): {tag}")
        if tag in sgt_catalog:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="SGT_DUPLICATE_DEFINITION",
                    cell=f"SGT:{tag}",
                    message=f"SGT tag {tag} is defined multiple times in catalog.",
                )
            )
        sgt_catalog[tag] = {"name": name, "zone": zone}

    # Check if Unknown SGT 0 is registered
    if 0 not in sgt_catalog:
        findings.append(
            Finding(
                severity="WARN",
                code="SGT_UNKNOWN_ZERO_NOT_DEFINED",
                cell="SGT:0",
                message="Unknown SGT (0) is not explicitly included in the SGT catalog.",
            )
        )

    seen_cells: dict[tuple[int, int], dict[str, Any]] = {}
    total_ace_count = 0
    monitor_cell_count = 0
    enforce_cell_count = 0

    for idx, cell in enumerate(cells_raw):
        if not isinstance(cell, dict):
            raise ValueError(f"cells[{idx}] must be an object.")
        try:
            src = int(cell["src_sgt"])
            dst = int(cell["dst_sgt"])
            action = str(cell["action"]).strip().lower()
            mode = str(cell.get("mode", "enforce")).strip().lower()
            ace_count = int(cell.get("ace_count", 1))
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid cells[{idx}]: {exc}") from exc

        if mode not in {"monitor", "enforce"}:
            raise ValueError(f"cells[{idx}].mode must be 'monitor' or 'enforce', got '{mode}'.")
        if ace_count < 0:
            raise ValueError(f"cells[{idx}].ace_count cannot be negative.")

        cell_label = f"{src}->{dst}"
        if src not in sgt_catalog or dst not in sgt_catalog:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="SGT_UNDEFINED_REFERENCE",
                    cell=cell_label,
                    message=f"Matrix cell {cell_label} references an undefined SGT tag.",
                )
            )
            continue

        if (src, dst) in seen_cells:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="SGT_DUPLICATE_CELL",
                    cell=cell_label,
                    message=f"Matrix cell {cell_label} is defined more than once.",
                )
            )
        seen_cells[(src, dst)] = cell
        total_ace_count += ace_count

        if mode == "monitor":
            monitor_cell_count += 1
        else:
            enforce_cell_count += 1

        src_zone = sgt_catalog[src]["zone"]
        dst_zone = sgt_catalog[dst]["zone"]
        src_name = sgt_catalog[src]["name"]
        dst_name = sgt_catalog[dst]["name"]

        # Unknown SGT (0) handling
        if (src == 0 or dst == 0) and action in {"permit", "permit_ip"}:
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="SGT_UNKNOWN_PERMIT",
                    cell=cell_label,
                    message=(
                        f"Cell {cell_label} ({src_name} -> {dst_name}) permits traffic involving "
                        "Unknown SGT (0)."
                    ),
                )
            )

        # Accidental Corp-to-OT permit check
        if src_zone in {"corp", "user", "guest"} and dst_zone == "ot":
            if action in {"permit", "permit_ip"} or bool(cell.get("contains_permit_ip_any", False)):
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="SGT_CORP_TO_OT_PERMIT",
                        cell=cell_label,
                        message=(
                            f"Cell {cell_label} ({src_name}[{src_zone}] -> {dst_name}[{dst_zone}]) "
                            f"allows broad '{action}' access from Corp/User/Guest to OT."
                        ),
                    )
                )

        # Monitor vs Enforce readiness
        if target_mode == "enforce" and mode == "monitor":
            findings.append(
                Finding(
                    severity="WARN",
                    code="SGT_CELL_STILL_MONITOR",
                    cell=cell_label,
                    message=(
                        f"Cell {cell_label} ({src_name} -> {dst_name}) is still in 'monitor' mode "
                        "while target_mode is 'enforce'."
                    ),
                )
            )
        elif mode == "enforce" and "monitor_verified" in cell and not bool(cell["monitor_verified"]):
            findings.append(
                Finding(
                    severity="WARN",
                    code="SGT_ENFORCE_UNVERIFIED",
                    cell=cell_label,
                    message=(
                        f"Cell {cell_label} ({src_name} -> {dst_name}) is in 'enforce' mode "
                        "without completed monitor verification."
                    ),
                )
            )

    # Check missing matrix cells across full N x N grid
    missing_cells: list[str] = []
    tags_sorted = sorted(sgt_catalog.keys())
    for src in tags_sorted:
        for dst in tags_sorted:
            if (src, dst) not in seen_cells:
                label = f"{src}->{dst}"
                missing_cells.append(label)
                sev = "WARN" if default_cell_action else "CRITICAL"
                findings.append(
                    Finding(
                        severity=sev,
                        code="SGT_MISSING_MATRIX_CELL",
                        cell=label,
                        message=(
                            f"Missing policy cell {label} "
                            f"({sgt_catalog[src]['name']} -> {sgt_catalog[dst]['name']})"
                            + (f" (falls back to default '{default_cell_action}')." if default_cell_action else " (no default policy defined).")
                        ),
                    )
                )

    # Check TCAM rule budgets
    tcam_results: list[dict[str, Any]] = []
    for idx, budget in enumerate(tcam_budgets):
        if not isinstance(budget, dict):
            raise ValueError(f"tcam_budgets[{idx}] must be an object.")
        try:
            device = str(budget["device"])
            platform = str(budget.get("platform", "unknown"))
            tcam_limit = int(budget["tcam_limit"])
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid tcam_budgets[{idx}]: {exc}") from exc
        if tcam_limit <= 0:
            raise ValueError(f"tcam_budgets[{idx}].tcam_limit must be > 0.")

        # Optional device-specific rule override or subset of ACEs; defaults to full matrix ACE sum
        used_rules = int(budget.get("used_rules", total_ace_count))
        utilization_pct = round((used_rules / tcam_limit) * 100.0, 2)
        tcam_status = "PASS"
        if used_rules > tcam_limit:
            tcam_status = "CRITICAL"
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="SGT_TCAM_OVERFLOW",
                    cell=device,
                    message=(
                        f"Device {device} ({platform}) requires {used_rules} SGACL ACEs, "
                        f"exceeding TCAM budget {tcam_limit} ({utilization_pct}%)."
                    ),
                )
            )
        elif utilization_pct >= 80.0:
            tcam_status = "WARN"
            findings.append(
                Finding(
                    severity="WARN",
                    code="SGT_TCAM_HIGH_UTILIZATION",
                    cell=device,
                    message=(
                        f"Device {device} ({platform}) SGACL TCAM utilization is "
                        f"{utilization_pct}% ({used_rules}/{tcam_limit})."
                    ),
                )
            )
        tcam_results.append(
            {
                "device": device,
                "platform": platform,
                "used_rules": used_rules,
                "tcam_limit": tcam_limit,
                "utilization_pct": utilization_pct,
                "status": tcam_status,
            }
        )

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-trustsec-matrix")),
        "status": status,
        "target_mode": target_mode,
        "summary": {
            "sgts_defined": len(sgt_catalog),
            "expected_cells": len(sgt_catalog) ** 2,
            "present_cells": len(seen_cells),
            "missing_cells": len(missing_cells),
            "total_ace_count": total_ace_count,
            "monitor_cells": monitor_cell_count,
            "enforce_cells": enforce_cell_count,
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "tcam_results": tcam_results,
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    return 2 if status == "CRITICAL" else (1 if status == "WARN" else 0)


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access TrustSec SGT Matrix Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"SGTs={s['sgts_defined']} Cells={s['present_cells']}/{s['expected_cells']} "
            f"(missing={s['missing_cells']}) ACEs={s['total_ace_count']} "
            f"Mode(monitor={s['monitor_cells']}, enforce={s['enforce_cells']}) | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for tr in report["tcam_results"]:
        lines.append(
            f"  TCAM {tr['device']} ({tr['platform']}): {tr['used_rules']}/{tr['tcam_limit']} "
            f"({tr['utilization_pct']}%) [{tr['status']}]"
        )
    for item in report["findings"]:
        lines.append(f"  [{item['severity']}] {item['code']} ({item['cell']}): {item['message']}")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(description="Audit synthetic SD-Access TrustSec SGT matrix JSON.")
    parser.add_argument("--input", type=Path, default=default_input, help="Path to input JSON file.")
    parser.add_argument("--format", choices=("text", "json"), default="text", help="Output format.")
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = audit_sgt_matrix(payload)
    except (FileNotFoundError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.format == "json":
        print(json.dumps(report, indent=2))
    else:
        print(_format_text(report))
    return _exit_code_for_status(report["status"])


if __name__ == "__main__":
    raise SystemExit(main())
