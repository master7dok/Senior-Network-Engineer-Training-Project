#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN migration readiness gate engine (QA1.1 Follow-Up).

Fail-closed design aligned with sdwan-tools.js planSdwanMigration():
- Strict boolean validation for `mandatory` and `applicable` (when provided).
- Supports PASS, FAIL, WARN, NOT_APPLICABLE, UNKNOWN, NOT_CHECKED, STALE, REQUIRES_REVIEW.
- ALL gates NOT_APPLICABLE (or zero mandatory PASS) NEVER returns GO.
- Applicable conditional gates cannot be NOT_APPLICABLE, FAIL, UNKNOWN, NOT_CHECKED,
  STALE, or REQUIRES_REVIEW without blocking GO.
- Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


VALID_STATUSES = {
    "PASS",
    "FAIL",
    "WARN",
    "NOT_APPLICABLE",
    "UNKNOWN",
    "NOT_CHECKED",
    "STALE",
    "REQUIRES_REVIEW",
}


def _strict_bool(value: Any, field: str, gid: str) -> bool:
    if not isinstance(value, bool):
        raise ValueError(f"Field '{field}' on gate '{gid}' must be a JSON boolean, got {type(value).__name__}.")
    return value


def evaluate_readiness(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate migration readiness gates with strict fail-closed semantics."""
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
        if not isinstance(g, dict):
            raise ValueError("Each gate entry must be a JSON object.")
        gid = str(g.get("id", "<unknown>"))
        status = str(g.get("status", "UNKNOWN")).upper()
        if status not in VALID_STATUSES:
            raise ValueError(f"Invalid status '{status}' on gate '{gid}'.")

        mandatory = _strict_bool(g["mandatory"], "mandatory", gid) if "mandatory" in g else True
        applicable_provided = "applicable" in g
        applicable = _strict_bool(g["applicable"], "applicable", gid) if applicable_provided else True
        justification = str(g.get("justification", g.get("note", ""))).strip()
        counts[status] += 1

        if mandatory and applicable_provided and not applicable:
            blocking_gates.append({
                "id": gid,
                "status": status,
                "reason": "MANDATORY_CANNOT_BE_EXEMPT",
            })
            continue

        if mandatory and status == "NOT_APPLICABLE":
            blocking_gates.append({
                "id": gid,
                "status": status,
                "reason": "MANDATORY_NOT_APPLICABLE",
            })
            continue

        if (not mandatory) and applicable_provided and applicable and status == "NOT_APPLICABLE":
            blocking_gates.append({
                "id": gid,
                "status": status,
                "reason": "CONTRADICTORY_APPLICABILITY",
            })
            continue

        if (not mandatory) and (not applicable) and status == "FAIL":
            blocking_gates.append({
                "id": gid,
                "status": status,
                "reason": "CONTRADICTORY_APPLICABILITY",
            })
            continue

        if (not mandatory) and ((applicable_provided and not applicable) or status == "NOT_APPLICABLE"):
            if "justification" in g and len(justification) < 10:
                blocking_gates.append({
                    "id": gid,
                    "status": status,
                    "reason": "UNJUSTIFIED_EXEMPTION",
                })
            continue

        if status == "PASS" and mandatory:
            mandatory_pass += 1
        elif mandatory and status in ("FAIL", "UNKNOWN", "NOT_CHECKED", "STALE", "REQUIRES_REVIEW"):
            blocking_gates.append({
                "id": gid,
                "status": status,
                "reason": g.get("note", f"MANDATORY_{status}"),
            })
        elif (not mandatory) and applicable and status in ("FAIL", "UNKNOWN", "NOT_CHECKED", "STALE", "REQUIRES_REVIEW"):
            if applicable_provided or status in ("FAIL", "UNKNOWN", "NOT_CHECKED", "STALE", "REQUIRES_REVIEW"):
                blocking_gates.append({
                    "id": gid,
                    "status": status,
                    "reason": g.get("note", f"CONDITIONAL_{status}"),
                })
        elif status == "WARN":
            warning_gates.append({
                "id": gid,
                "status": status,
                "mandatory": mandatory,
                "reason": g.get("note", ""),
            })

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
        first_reason = blocking_gates[0]["reason"]
        if first_reason in ("CONTRADICTORY_APPLICABILITY", "UNJUSTIFIED_EXEMPTION", "MANDATORY_CANNOT_BE_EXEMPT", "MANDATORY_NOT_APPLICABLE"):
            reason = first_reason
        else:
            reason = "MANDATORY_OR_CONDITIONAL_GATE_BLOCKED"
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
