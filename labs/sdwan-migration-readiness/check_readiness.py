#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN migration readiness gate engine.

Fail-closed design: ALL gates NOT_APPLICABLE (or zero PASS gates) NEVER returns GO.
Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


VALID_STATUSES = {"PASS", "FAIL", "WARN", "NOT_APPLICABLE", "UNKNOWN"}


def evaluate_readiness(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate migration readiness gates with fail-closed semantics."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    if "gates" not in data or not isinstance(data["gates"], list):
        raise ValueError("Missing or invalid list key: 'gates'.")

    site_id = str(data.get("site_id", "UNKNOWN-SITE"))
    change_ticket = str(data.get("change_ticket", "UNASSIGNED"))
    gates: list[dict[str, Any]] = data["gates"]

    counts = {s: 0 for s in VALID_STATUSES}
    mandatory_pass = 0
    blocking_gates: list[dict[str, Any]] = []
    warning_gates: list[dict[str, Any]] = []

    for g in gates:
        gid = str(g.get("id", "<unknown>"))
        status = str(g.get("status", "UNKNOWN")).upper()
        mandatory = bool(g.get("mandatory", True))
        applicable = bool(g.get("applicable", True))
        if status not in VALID_STATUSES:
            raise ValueError(f"Invalid status '{status}' on gate '{gid}'.")
        counts[status] += 1

        if status == "PASS" and mandatory:
            mandatory_pass += 1
        elif mandatory and status in ("FAIL", "UNKNOWN", "NOT_APPLICABLE"):
            blocking_gates.append({"id": gid, "status": status, "reason": g.get("note", "Mandatory gate cannot be skipped or failed.")})
        elif (not mandatory) and applicable and status in ("FAIL", "UNKNOWN"):
            blocking_gates.append({"id": gid, "status": status, "reason": g.get("note", "Applicable conditional gate failed or missing evidence.")})
        elif status in ("WARN", "FAIL", "UNKNOWN"):
            warning_gates.append({"id": gid, "status": status, "mandatory": mandatory, "reason": g.get("note", "")})

    # Fail-closed decision matrix
    if not gates:
        decision = "NO_GO"
        reason = "NO_GATES_PROVIDED"
    elif counts["NOT_APPLICABLE"] == len(gates):
        decision = "NO_GO"
        reason = "INSUFFICIENT_EVIDENCE_ALL_NOT_APPLICABLE"
    elif mandatory_pass == 0:
        decision = "NO_GO"
        reason = "NO_MANDATORY_PASSING_GATES"
    elif blocking_gates:
        decision = "NO_GO"
        reason = "MANDATORY_GATE_BLOCKED"
    elif warning_gates:
        decision = "CONDITIONAL_GO"
        reason = "WARNINGS_REQUIRE_RISK_ACCEPTANCE"
    else:
        decision = "GO"
        reason = "ALL_MANDATORY_GATES_PASSED"

    return {
        "tool": "sdwan-migration-readiness",
        "simulated_evidence": True,
        "device_tested": 0,
        "site_id": site_id,
        "change_ticket": change_ticket,
        "decision": decision,
        "reason": reason,
        "summary": {
            "total_gates": len(gates),
            "mandatory_pass_count": mandatory_pass,
            "status_counts": counts,
            "blocking_count": len(blocking_gates),
            "warning_count": len(warning_gates),
        },
        "blocking_gates": blocking_gates,
        "warning_gates": warning_gates,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN Migration Readiness Engine (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON readiness gate input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_readiness(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["decision"] in ("GO", "CONDITIONAL_GO") else 1


if __name__ == "__main__":
    raise SystemExit(main())
