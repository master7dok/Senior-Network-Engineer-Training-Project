#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN SLA monitor evaluator.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Any


def evaluate_sla(payload: dict[str, Any]) -> dict[str, Any]:
    """Evaluate simulated tunnel probe metrics against named SLA classes."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    sla_classes = payload.get("sla_classes")
    tunnels = payload.get("tunnels")
    if not isinstance(sla_classes, dict) or not isinstance(tunnels, list):
        raise ValueError("Fields 'sla_classes' (object) and 'tunnels' (list) are required.")

    evaluations: list[dict[str, Any]] = []
    breached_count = 0
    error_count = 0

    for idx, tunnel in enumerate(tunnels):
        if not isinstance(tunnel, dict):
            error_count += 1
            evaluations.append({"tunnel_id": f"index:{idx}", "status": "error", "breaches": ["Invalid tunnel object"]})
            continue

        tunnel_id = str(tunnel.get("tunnel_id") or f"index:{idx}")
        sla_name = str(tunnel.get("sla_class") or "")
        if sla_name not in sla_classes or not isinstance(sla_classes[sla_name], dict):
            error_count += 1
            evaluations.append({
                "tunnel_id": tunnel_id,
                "sla_class": sla_name,
                "status": "error",
                "breaches": [f"Unknown SLA class '{sla_name}'"],
            })
            continue

        sla = sla_classes[sla_name]
        try:
            latency = float(tunnel["latency_ms"])
            jitter = float(tunnel["jitter_ms"])
            loss = float(tunnel["loss_pct"])
            max_lat = float(sla["max_latency_ms"])
            max_jit = float(sla["max_jitter_ms"])
            max_loss = float(sla["max_loss_pct"])
        except (KeyError, TypeError, ValueError) as exc:
            error_count += 1
            evaluations.append({
                "tunnel_id": tunnel_id,
                "sla_class": sla_name,
                "status": "error",
                "breaches": [f"Invalid or missing metric: {exc}"],
            })
            continue

        if latency < 0 or jitter < 0 or not (0.0 <= loss <= 100.0):
            error_count += 1
            evaluations.append({
                "tunnel_id": tunnel_id,
                "sla_class": sla_name,
                "status": "error",
                "breaches": ["Out-of-range metric (latency/jitter >= 0, 0 <= loss_pct <= 100)."],
            })
            continue

        breaches: list[str] = []
        if latency > max_lat:
            breaches.append(f"latency_ms {latency} > {max_lat}")
        if jitter > max_jit:
            breaches.append(f"jitter_ms {jitter} > {max_jit}")
        if loss > max_loss:
            breaches.append(f"loss_pct {loss} > {max_loss}")

        if breaches:
            breached_count += 1
            status = "violated"
        else:
            status = "compliant"

        evaluations.append({
            "tunnel_id": tunnel_id,
            "color": str(tunnel.get("color", "unknown")),
            "sla_class": sla_name,
            "status": status,
            "metrics": {"latency_ms": latency, "jitter_ms": jitter, "loss_pct": loss},
            "breaches": breaches,
        })

    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_tunnels": len(tunnels),
            "compliant": sum(1 for e in evaluations if e["status"] == "compliant"),
            "violated": breached_count,
            "errors": error_count,
        },
        "evaluations": evaluations,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Evaluate simulated Catalyst SD-WAN SLA compliance.")
    parser.add_argument("--input", required=True, help="Path to SLA fixture JSON.")
    parser.add_argument("--no-fail-on-breach", action="store_true", help="Exit 0 even if SLA breaches occur.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = evaluate_sla(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if not args.no_fail_on_breach and (report["summary"]["violated"] > 0 or report["summary"]["errors"] > 0):
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
