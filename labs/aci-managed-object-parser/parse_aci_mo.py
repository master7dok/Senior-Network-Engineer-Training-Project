#!/usr/bin/env python3
"""Offline Cisco ACI APIC MIT `imdata` Parser, Pagination Checker & Fault Correlator.

Parses APIC REST API `imdata` JSON responses (single-page or paginated) to:
- Recursively extract core policy MOs (`fvTenant`, `fvCtx`, `fvBD`, `fvAp`,
  `fvAEPg`, `vzBrCP`, `l3extOut`)
- Verify APIC `totalCount` vs returned top-level object counts and page coverage
- Correlate `faultInst` objects to their parent Managed Object DN and Tenant

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
TARGET_CLASSES = (
    "fvTenant",
    "fvCtx",
    "fvBD",
    "fvAp",
    "fvAEPg",
    "vzBrCP",
    "l3extOut",
)
HIGH_FAULT_SEVERITIES = {"critical", "major"}
LOW_FAULT_SEVERITIES = {"minor", "warning", "info"}
TENANT_DN_RE = re.compile(r"^uni/tn-([^/]+)")
FAULT_SUFFIX_RE = re.compile(r"/fault-[^/]+$")


def _parse_total_count(raw: Any, label: str) -> int:
    if isinstance(raw, bool):
        raise ValueError(f"Field '{label}' cannot be boolean.")
    if isinstance(raw, int):
        val = raw
    elif isinstance(raw, str) and raw.strip().isdigit():
        val = int(raw.strip())
    else:
        raise ValueError(f"Field '{label}' must be a non-negative integer or numeric string (got {raw!r}).")
    if val < 0:
        raise ValueError(f"Field '{label}' must be >= 0.")
    return val


def _extract_tenant_from_dn(dn: str) -> str | None:
    match = TENANT_DN_RE.match(dn)
    return match.group(1) if match else None


def _derive_parent_mo_dn(fault_dn: str) -> str | None:
    stripped = FAULT_SUFFIX_RE.sub("", fault_dn)
    return stripped if stripped and stripped != fault_dn else None


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    detail: str,
) -> None:
    findings.append({"severity": severity, "code": code, "detail": detail})


def _walk_mo_entry(
    entry: Any,
    all_mos: dict[str, dict[str, Any]],
    extracted: dict[str, list[dict[str, Any]]],
    raw_faults: list[dict[str, Any]],
    parent_dn: str | None = None,
) -> str | None:
    if not isinstance(entry, dict) or len(entry) != 1:
        raise ValueError("Each 'imdata' item must be a single-key object {<moClass>: {attributes, children?}}.")

    mo_class, body = next(iter(entry.items()))
    if not isinstance(mo_class, str) or not mo_class.strip() or not isinstance(body, dict):
        raise ValueError(f"Malformed MO entry for class {mo_class!r}.")

    attrs = body.get("attributes")
    if not isinstance(attrs, dict):
        raise ValueError(f"MO '{mo_class}' is missing an 'attributes' object.")

    dn = attrs.get("dn")
    rn = attrs.get("rn")
    if not isinstance(dn, str) or not dn.strip():
        if parent_dn and isinstance(rn, str) and rn.strip():
            dn = f"{parent_dn}/{rn.strip()}"
        else:
            raise ValueError(f"MO '{mo_class}' must provide a non-empty 'dn' (or parent_dn + 'rn').")
    dn = dn.strip()

    record = {
        "class": mo_class,
        "dn": dn,
        "name": attrs.get("name"),
        "tenant": _extract_tenant_from_dn(dn),
        "attributes": attrs,
    }
    all_mos[dn] = record

    if mo_class in TARGET_CLASSES:
        extracted[mo_class].append(
            {
                "dn": dn,
                "name": attrs.get("name") or attrs.get("rn") or dn.rsplit("/", 1)[-1],
                "tenant": record["tenant"],
                "descr": attrs.get("descr", ""),
                "status_flags": {
                    k: attrs[k]
                    for k in ("pcEnfPref", "unicastRoute", "arpFlood", "unkMacUcastAct", "scope", "prio")
                    if k in attrs
                },
            }
        )

    if mo_class == "faultInst":
        raw_faults.append(
            {
                "dn": dn,
                "code": str(attrs.get("code", "")).strip() or "UNKNOWN",
                "severity": str(attrs.get("severity", "unknown")).strip().lower(),
                "lc": str(attrs.get("lc", "unknown")).strip().lower(),
                "cause": str(attrs.get("cause", "")).strip(),
                "descr": str(attrs.get("descr", "")).strip(),
                "affected_mo_dn": _derive_parent_mo_dn(dn),
                "tenant": _extract_tenant_from_dn(dn),
            }
        )

    children = body.get("children", [])
    if children is not None:
        if not isinstance(children, list):
            raise ValueError(f"MO '{dn}' field 'children' must be a list when present.")
        for child in children:
            _walk_mo_entry(child, all_mos, extracted, raw_faults, parent_dn=dn)

    return dn


def parse_aci_mo(data: dict[str, Any]) -> dict[str, Any]:
    """Parse APIC MIT imdata response(s), validate pagination, and correlate faultInst records."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    findings: list[dict[str, Any]] = []
    extracted: dict[str, list[dict[str, Any]]] = {cls: [] for cls in TARGET_CLASSES}
    all_mos: dict[str, dict[str, Any]] = {}
    raw_faults: list[dict[str, Any]] = []

    strict_pagination = data.get("strict_pagination", True)
    if not isinstance(strict_pagination, bool):
        raise ValueError("Field 'strict_pagination' must be a boolean.")

    top_level_dns: list[str] = []
    duplicate_top_dns: set[str] = set()
    page_numbers: list[int] = []
    reported_total_counts: set[int] = set()

    if "pages" in data:
        pages = data.get("pages")
        if not isinstance(pages, list) or not pages:
            raise ValueError("Field 'pages' must be a non-empty list when provided.")
        for idx, page_obj in enumerate(pages):
            if not isinstance(page_obj, dict):
                raise ValueError(f"pages[{idx}] must be an object.")
            page_num = page_obj.get("page", idx)
            if isinstance(page_num, bool) or not isinstance(page_num, int) or page_num < 0:
                raise ValueError(f"pages[{idx}].page must be an integer >= 0.")
            page_numbers.append(page_num)
            tc = _parse_total_count(page_obj.get("totalCount"), f"pages[{idx}].totalCount")
            reported_total_counts.add(tc)
            imdata = page_obj.get("imdata")
            if not isinstance(imdata, list):
                raise ValueError(f"pages[{idx}].imdata must be a list.")
            for entry in imdata:
                dn = _walk_mo_entry(entry, all_mos, extracted, raw_faults)
                if dn:
                    if dn in top_level_dns:
                        duplicate_top_dns.add(dn)
                    top_level_dns.append(dn)
    elif "imdata" in data:
        tc = _parse_total_count(data.get("totalCount"), "totalCount")
        reported_total_counts.add(tc)
        imdata = data.get("imdata")
        if not isinstance(imdata, list):
            raise ValueError("Field 'imdata' must be a list.")
        page_numbers.append(0)
        for entry in imdata:
            dn = _walk_mo_entry(entry, all_mos, extracted, raw_faults)
            if dn:
                if dn in top_level_dns:
                    duplicate_top_dns.add(dn)
                top_level_dns.append(dn)
    else:
        raise ValueError("Payload must contain 'imdata' (single-page) or 'pages' (paginated APIC export).")

    # Pagination integrity checks
    if len(reported_total_counts) > 1:
        _add_finding(
            findings,
            "FAIL",
            "PAGINATION_TOTALCOUNT_DRIFT",
            f"Paginated responses disagree on totalCount: {sorted(reported_total_counts)}.",
        )
    expected_total = max(reported_total_counts)
    received_top_level = len(top_level_dns)

    if len(page_numbers) != len(set(page_numbers)):
        _add_finding(
            findings,
            "FAIL",
            "PAGINATION_DUPLICATE_PAGE_INDEX",
            f"Duplicate page numbers in paginated payload: {page_numbers}.",
        )
    elif len(page_numbers) > 1:
        sorted_pages = sorted(page_numbers)
        expected_seq = list(range(sorted_pages[0], sorted_pages[0] + len(sorted_pages)))
        if sorted_pages != expected_seq:
            _add_finding(
                findings,
                "FAIL",
                "PAGINATION_MISSING_PAGE_GAP",
                f"Page sequence has gaps: received {sorted_pages}, expected {expected_seq}.",
            )

    if duplicate_top_dns:
        _add_finding(
            findings,
            "FAIL",
            "PAGINATION_DUPLICATE_TOP_LEVEL_DN",
            f"Duplicate top-level DNs received across imdata: {sorted(duplicate_top_dns)}.",
        )

    pagination_complete = (
        received_top_level == expected_total
        and len(reported_total_counts) == 1
        and not duplicate_top_dns
    )
    if received_top_level < expected_total:
        _add_finding(
            findings,
            "FAIL" if strict_pagination else "WARN",
            "PAGINATION_INCOMPLETE",
            f"APIC totalCount={expected_total} exceeds received top-level imdata objects ({received_top_level}); truncated query.",
        )
    elif received_top_level > expected_total:
        _add_finding(
            findings,
            "FAIL",
            "PAGINATION_COUNT_CONTRADICTION",
            f"Received {received_top_level} top-level objects, exceeding APIC totalCount={expected_total}.",
        )

    # Correlate faultInst objects to parent MOs
    correlated_faults: list[dict[str, Any]] = []
    faults_by_mo: dict[str, list[str]] = {}
    active_fault_count = 0

    for fault in raw_faults:
        affected_dn = fault["affected_mo_dn"]
        parent_mo = all_mos.get(affected_dn) if affected_dn else None
        is_cleared = fault["lc"] == "cleared" or fault["severity"] == "cleared"

        if affected_dn:
            faults_by_mo.setdefault(affected_dn, []).append(fault["code"])

        correlated_faults.append(
            {
                "fault_dn": fault["dn"],
                "code": fault["code"],
                "severity": fault["severity"],
                "lifecycle": fault["lc"],
                "active": not is_cleared,
                "tenant": fault["tenant"],
                "affected_mo_dn": affected_dn,
                "affected_mo_class": parent_mo["class"] if parent_mo else None,
                "affected_mo_in_snapshot": parent_mo is not None,
                "descr": fault["descr"],
            }
        )

        if not is_cleared:
            active_fault_count += 1
            if fault["severity"] in HIGH_FAULT_SEVERITIES:
                _add_finding(
                    findings,
                    "FAIL",
                    "ACTIVE_HIGH_SEVERITY_FAULT",
                    f"Active {fault['severity']} fault {fault['code']} on '{affected_dn or fault['dn']}': {fault['descr']}",
                )
            elif fault["severity"] in LOW_FAULT_SEVERITIES:
                _add_finding(
                    findings,
                    "WARN",
                    "ACTIVE_LOW_SEVERITY_FAULT",
                    f"Active {fault['severity']} fault {fault['code']} on '{affected_dn or fault['dn']}': {fault['descr']}",
                )
            else:
                _add_finding(
                    findings,
                    "WARN",
                    "UNKNOWN_FAULT_SEVERITY",
                    f"Fault {fault['code']} has unrecognized severity '{fault['severity']}' on '{affected_dn or fault['dn']}'.",
                )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    class_counts = {cls: len(items) for cls, items in extracted.items()}

    return {
        "tool": "aci-managed-object-parser",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": status,
        "pagination": {
            "pages_received": len(page_numbers),
            "expected_total_count": expected_total,
            "received_top_level_count": received_top_level,
            "total_mos_indexed": len(all_mos),
            "pagination_complete": pagination_complete,
        },
        "class_counts": class_counts,
        "extracted_objects": extracted,
        "fault_summary": {
            "total_faults": len(correlated_faults),
            "active_faults": active_fault_count,
            "faults_by_mo": faults_by_mo,
        },
        "correlated_faults": correlated_faults,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI MIT imdata Parser & Fault Correlator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to APIC imdata JSON file")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = parse_aci_mo(data)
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
