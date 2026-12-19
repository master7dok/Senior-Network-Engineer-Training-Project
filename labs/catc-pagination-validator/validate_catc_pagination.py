#!/usr/bin/env python3
"""Catalyst Center API Pagination & Partial-Response Integrity Validator."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def validate_pagination_trace(trace: dict[str, Any]) -> dict[str, Any]:
    expected = trace.get("authoritative_count")
    pages = trace.get("pages")
    if not isinstance(expected, int) or expected < 0 or not isinstance(pages, list):
        raise ValueError("Input requires non-negative int 'authoritative_count' and list 'pages'")

    seen_ids: set[str] = set()
    duplicates: list[str] = []
    violations: list[str] = []
    null_fields: list[str] = []

    for i, p in enumerate(pages, start=1):
        offset = p.get("offset")
        limit = p.get("limit")
        rows = p.get("response")
        if not isinstance(offset, int) or offset < 1:
            violations.append(f"Page {i}: invalid 1-based offset={offset}")
        if not isinstance(limit, int) or limit < 1 or limit > 500:
            violations.append(f"Page {i}: limit={limit} violates 1..500 range")
        if not isinstance(rows, list):
            violations.append(f"Page {i}: 'response' must be a list")
            continue
        for r in rows:
            if not isinstance(r, dict) or not r.get("id"):
                violations.append(f"Page {i}: missing device UUID")
                continue
            uid = str(r["id"])
            if uid in seen_ids:
                duplicates.append(uid)
            seen_ids.add(uid)
            if r.get("serialNumber") is None:
                null_fields.append(uid)

    if len(seen_ids) != expected:
        violations.append(f"Count mismatch: unique={len(seen_ids)} vs authoritative_count={expected}")

    return {
        "authoritative_count": expected,
        "unique_collected": len(seen_ids),
        "duplicate_count": len(duplicates),
        "null_serial_count": len(null_fields),
        "violation_count": len(violations),
        "violations": violations,
        "duplicates": duplicates,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate Catalyst Center API Pagination Trace")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = validate_pagination_trace(data)
        print(json.dumps(res, indent=2))
        return 1 if (res["violation_count"] > 0 or res["duplicate_count"] > 0) else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
