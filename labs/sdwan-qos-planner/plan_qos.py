#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN QoS queue & shaper planner.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


ENCAPS_OVERHEAD_PCT = {
    "ipsec": 8.0,
    "gre": 4.0,
    "mpls_raw": 1.5,
}


def _finding(code: str, severity: str, scope: str, detail: str) -> dict[str, Any]:
    return {"code": code, "severity": severity, "scope": scope, "detail": detail}


def plan_qos(data: dict[str, Any]) -> dict[str, Any]:
    """Validate QoS queue design and compute effective per-circuit allocations."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for key in ("circuits", "queues"):
        if key not in data or not isinstance(data[key], list):
            raise ValueError(f"Missing or invalid list key: '{key}'.")

    circuits: list[dict[str, Any]] = data["circuits"]
    queues: list[dict[str, Any]] = data["queues"]
    constraints = data.get("constraints", {}) or {}
    max_pq_pct = float(constraints.get("max_pq_pct", 30.0))
    max_total_pct = float(constraints.get("max_total_pct", 100.0))
    min_control_pct = float(constraints.get("min_control_pct", 5.0))
    concurrent_calls = int(data.get("voice_calls_concurrent", 0))
    codec_kbps = float(data.get("voice_codec_kbps", 87.2))  # G.711 w/ RTP/IP/IPsec estimate

    findings: list[dict[str, Any]] = []

    # Queue-level validations
    total_pct = 0.0
    pq_pct = 0.0
    control_pct = 0.0
    has_default = False
    dscp_owner: dict[str, str] = {}

    for q in queues:
        qname = str(q.get("name", "<unnamed>"))
        qclass = str(q.get("class", "")).lower()
        pct = float(q.get("bandwidth_pct", 0.0))
        if pct < 0:
            raise ValueError(f"Negative bandwidth_pct on queue '{qname}'.")
        total_pct += pct
        if q.get("priority", False):
            pq_pct += pct
        if qclass == "control":
            control_pct += pct
        if qclass == "default":
            has_default = True
        for dscp in q.get("dscp_values", []):
            key = str(dscp).upper()
            if key in dscp_owner and dscp_owner[key] != qname:
                findings.append(
                    _finding(
                        "DUPLICATE_DSCP_MAPPING",
                        "HIGH",
                        qname,
                        f"DSCP '{key}' is mapped to both '{dscp_owner[key]}' and '{qname}'.",
                    )
                )
            dscp_owner[key] = qname

    if total_pct > max_total_pct + 1e-6:
        findings.append(
            _finding(
                "TOTAL_BANDWIDTH_EXCEEDED",
                "CRITICAL",
                "global_queues",
                f"Total queue allocation is {total_pct:.1f}% (exceeds max {max_total_pct:.1f}%).",
            )
        )
    if pq_pct > max_pq_pct + 1e-6:
        findings.append(
            _finding(
                "LLQ_PRIORITY_EXCESSIVE",
                "HIGH",
                "global_queues",
                f"Strict-priority (LLQ) queues total {pq_pct:.1f}% (exceeds recommended ceiling {max_pq_pct:.1f}%).",
            )
        )
    if control_pct < min_control_pct:
        findings.append(
            _finding(
                "INSUFFICIENT_CONTROL_RESERVATION",
                "HIGH",
                "global_queues",
                f"Control/OMP/BFD queue allocation is {control_pct:.1f}% (minimum required {min_control_pct:.1f}%).",
            )
        )
    if not has_default:
        findings.append(
            _finding(
                "MISSING_DEFAULT_CLASS",
                "HIGH",
                "global_queues",
                "Queue profile does not include a 'default' class for unclassified traffic.",
            )
        )

    required_voice_kbps = concurrent_calls * codec_kbps
    circuit_plans: list[dict[str, Any]] = []

    for c in circuits:
        cname = str(c["name"])
        raw_mbps = float(c["bandwidth_mbps"])
        if raw_mbps <= 0:
            raise ValueError(f"Circuit '{cname}' bandwidth_mbps must be positive.")
        shaper_pct = float(c.get("shaper_pct", 95.0))
        encaps = str(c.get("encaps", "ipsec")).lower()
        overhead_pct = ENCAPS_OVERHEAD_PCT.get(encaps, 8.0)

        shaped_kbps = raw_mbps * 1000.0 * (shaper_pct / 100.0)
        effective_kbps = shaped_kbps * (1.0 - overhead_pct / 100.0)

        q_allocations: list[dict[str, Any]] = []
        voice_kbps_available = 0.0
        for q in queues:
            pct = float(q.get("bandwidth_pct", 0.0))
            rate_kbps = effective_kbps * (pct / 100.0)
            is_pq = bool(q.get("priority", False))
            # Standard 10ms burst calculation in bytes: (kbps * 1000 * 0.01) / 8 = kbps * 1.25
            burst_bytes = round(rate_kbps * 1.25) if is_pq else None
            if is_pq:
                voice_kbps_available += rate_kbps
            q_allocations.append(
                {
                    "name": q["name"],
                    "class": q.get("class"),
                    "priority": is_pq,
                    "bandwidth_pct": pct,
                    "rate_kbps": round(rate_kbps, 2),
                    "llq_burst_bytes_10ms": burst_bytes,
                    "drop_policy": q.get("drop_policy", "tail-drop"),
                }
            )

        if concurrent_calls > 0 and voice_kbps_available < required_voice_kbps:
            findings.append(
                _finding(
                    "VOICE_CAPACITY_SHORTFALL",
                    "CRITICAL",
                    cname,
                    (
                        f"Circuit '{cname}' provides {voice_kbps_available:.1f} kbps effective LLQ, "
                        f"below {required_voice_kbps:.1f} kbps required for {concurrent_calls} concurrent calls."
                    ),
                )
            )

        circuit_plans.append(
            {
                "name": cname,
                "encaps": encaps,
                "raw_bandwidth_mbps": raw_mbps,
                "shaper_pct": shaper_pct,
                "overhead_pct": overhead_pct,
                "shaped_kbps": round(shaped_kbps, 2),
                "effective_kbps": round(effective_kbps, 2),
                "required_voice_kbps": round(required_voice_kbps, 2),
                "available_voice_kbps": round(voice_kbps_available, 2),
                "queues": q_allocations,
            }
        )

    severity_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for f in findings:
        severity_counts[f["severity"]] = severity_counts.get(f["severity"], 0) + 1
    blocking = severity_counts["CRITICAL"] > 0 or severity_counts["HIGH"] > 0

    return {
        "tool": "sdwan-qos-planner",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "FAIL" if blocking else "PASS",
        "summary": {
            "circuits_planned": len(circuit_plans),
            "total_queue_pct": round(total_pct, 2),
            "llq_priority_pct": round(pq_pct, 2),
            "total_findings": len(findings),
            "severity_counts": severity_counts,
        },
        "circuit_plans": circuit_plans,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN QoS Planner (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON QoS input fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = plan_qos(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
