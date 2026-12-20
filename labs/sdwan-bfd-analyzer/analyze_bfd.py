#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN BFD session analyzer.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
from collections import defaultdict
import json
from pathlib import Path
import sys
from typing import Any


def analyze_bfd(payload: dict[str, Any]) -> dict[str, Any]:
    """Analyze BFD session states, flap counts, timers, and per-color health."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    sessions = payload.get("sessions")
    if not isinstance(sessions, list):
        raise ValueError("Payload field 'sessions' must be a list.")

    thresholds = payload.get("thresholds") or {}
    max_transitions = int(thresholds.get("max_transitions", 3))
    min_healthy_pct = float(thresholds.get("min_healthy_pct", 90.0))

    findings: list[dict[str, str]] = []
    color_stats: dict[str, dict[str, int]] = defaultdict(lambda: {"total": 0, "up": 0, "flapping": 0})
    up_count = 0
    flapping_count = 0

    for idx, sess in enumerate(sessions):
        if not isinstance(sess, dict):
            findings.append({
                "severity": "critical",
                "category": "schema_error",
                "session": f"index:{idx}",
                "message": "BFD session entry must be a JSON object.",
            })
            continue

        src = str(sess.get("system_ip", "unknown"))
        dst = str(sess.get("remote_system_ip", "unknown"))
        local_color = str(sess.get("local_color", "unknown")).lower()
        remote_color = str(sess.get("remote_color", "unknown")).lower()
        state = str(sess.get("state", "unknown")).lower()
        transitions = int(sess.get("transitions", 0))
        label = f"{src}:{local_color}->{dst}:{remote_color}"

        color_key = f"{local_color}->{remote_color}"
        color_stats[color_key]["total"] += 1

        if state == "up":
            up_count += 1
            color_stats[color_key]["up"] += 1
        else:
            findings.append({
                "severity": "critical",
                "category": "session_down",
                "session": label,
                "message": f"BFD session state is '{state}'.",
            })

        if transitions > max_transitions:
            flapping_count += 1
            color_stats[color_key]["flapping"] += 1
            findings.append({
                "severity": "high",
                "category": "session_flapping",
                "session": label,
                "message": f"BFD session has {transitions} transitions (threshold {max_transitions}).",
            })

        hello_ms = sess.get("hello_interval_ms")
        multiplier = sess.get("detect_multiplier")
        if isinstance(hello_ms, int) and isinstance(multiplier, int):
            detect_ms = hello_ms * multiplier
            if detect_ms < 1000:
                findings.append({
                    "severity": "medium",
                    "category": "aggressive_timer",
                    "session": label,
                    "message": f"Detection timer {detect_ms} ms is below 1000 ms; risk of false flaps.",
                })

    total = len(sessions)
    healthy_pct = round((up_count / total) * 100.0, 2) if total > 0 else 100.0
    if total > 0 and healthy_pct < min_healthy_pct:
        findings.append({
            "severity": "critical",
            "category": "mesh_degraded",
            "session": "fabric",
            "message": f"Overall BFD availability {healthy_pct}% is below threshold {min_healthy_pct}%.",
        })

    by_color = {
        key: {
            "total": val["total"],
            "up": val["up"],
            "flapping": val["flapping"],
            "up_pct": round((val["up"] / val["total"]) * 100.0, 2) if val["total"] else 0.0,
        }
        for key, val in sorted(color_stats.items())
    }

    critical_count = sum(1 for item in findings if item["severity"] == "critical")
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_sessions": total,
            "up_sessions": up_count,
            "down_sessions": total - up_count,
            "flapping_sessions": flapping_count,
            "healthy_pct": healthy_pct,
            "critical_findings": critical_count,
        },
        "by_color": by_color,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Analyze simulated Catalyst SD-WAN BFD sessions.")
    parser.add_argument("--input", required=True, help="Path to BFD sessions JSON file.")
    parser.add_argument("--no-fail-on-findings", action="store_true", help="Exit 0 even if critical findings exist.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = analyze_bfd(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_findings and report["summary"]["critical_findings"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
