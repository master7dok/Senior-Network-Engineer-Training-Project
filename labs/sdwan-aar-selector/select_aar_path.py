#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN Application-Aware Routing (AAR) path selector.

Simulated evidence (Device tested: 0). Uses Python stdlib only.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
from typing import Any


def _meets_sla(tunnel: dict[str, Any], sla: dict[str, Any]) -> bool:
    return (
        float(tunnel["latency_ms"]) <= float(sla["max_latency_ms"])
        and float(tunnel["jitter_ms"]) <= float(sla["max_jitter_ms"])
        and float(tunnel["loss_pct"]) <= float(sla["max_loss_pct"])
    )


def _degradation_score(tunnel: dict[str, Any], sla: dict[str, Any]) -> float:
    lat_ratio = float(tunnel["latency_ms"]) / max(float(sla["max_latency_ms"]), 1e-6)
    jit_ratio = float(tunnel["jitter_ms"]) / max(float(sla["max_jitter_ms"]), 1e-6)
    loss_ratio = float(tunnel["loss_pct"]) / max(float(sla["max_loss_pct"]), 1e-6)
    return round(lat_ratio + jit_ratio + loss_ratio, 4)


def select_aar_paths(payload: dict[str, Any]) -> dict[str, Any]:
    """Select the optimal SD-WAN tunnel for each flow based on AAR SLA policy."""
    if not isinstance(payload, dict):
        raise ValueError("Payload must be a JSON object.")

    sla_classes = payload.get("sla_classes")
    tunnels = payload.get("tunnels")
    flows = payload.get("flows")
    if not isinstance(sla_classes, dict) or not isinstance(tunnels, list) or not isinstance(flows, list):
        raise ValueError("Fields 'sla_classes' (dict), 'tunnels' (list), and 'flows' (list) are required.")

    up_tunnels = [t for t in tunnels if isinstance(t, dict) and str(t.get("state", "")).lower() == "up"]
    decisions: list[dict[str, Any]] = []

    for flow in flows:
        if not isinstance(flow, dict):
            decisions.append({"flow": "unknown", "action": "error", "reason": "Flow must be an object."})
            continue

        flow_name = str(flow.get("name", "unnamed"))
        sla_name = str(flow.get("sla_class", ""))
        preferred = [str(c).lower() for c in flow.get("preferred_colors", [])]
        backup = [str(c).lower() for c in flow.get("backup_colors", [])]
        fallback_action = str(flow.get("fallback_action", "last-resort")).lower()

        if sla_name not in sla_classes:
            decisions.append({
                "flow": flow_name,
                "action": "error",
                "selected_tunnel": None,
                "reason": f"Unknown SLA class '{sla_name}'.",
            })
            continue

        sla = sla_classes[sla_name]
        selected: dict[str, Any] | None = None
        tier = ""

        for color in preferred:
            candidates = [t for t in up_tunnels if str(t.get("color", "")).lower() == color and _meets_sla(t, sla)]
            if candidates:
                selected = min(candidates, key=lambda t: float(t["latency_ms"]))
                tier = "preferred"
                break

        if selected is None:
            for color in backup:
                candidates = [t for t in up_tunnels if str(t.get("color", "")).lower() == color and _meets_sla(t, sla)]
                if candidates:
                    selected = min(candidates, key=lambda t: float(t["latency_ms"]))
                    tier = "backup"
                    break

        if selected is not None:
            decisions.append({
                "flow": flow_name,
                "sla_class": sla_name,
                "action": f"forward-{tier}",
                "selected_tunnel": selected.get("tunnel_id"),
                "selected_color": str(selected.get("color", "")).lower(),
                "sla_met": True,
                "reason": f"Selected {tier} color '{selected.get('color')}' meeting SLA '{sla_name}'.",
            })
            continue

        if not up_tunnels:
            decisions.append({
                "flow": flow_name,
                "sla_class": sla_name,
                "action": "drop",
                "selected_tunnel": None,
                "sla_met": False,
                "reason": "No UP tunnels available.",
            })
        elif fallback_action == "strict-drop":
            decisions.append({
                "flow": flow_name,
                "sla_class": sla_name,
                "action": "drop",
                "selected_tunnel": None,
                "sla_met": False,
                "reason": f"No preferred/backup tunnel meets SLA '{sla_name}' and fallback_action is strict-drop.",
            })
        elif fallback_action == "best-of-worst":
            chosen = min(up_tunnels, key=lambda t: _degradation_score(t, sla))
            decisions.append({
                "flow": flow_name,
                "sla_class": sla_name,
                "action": "forward-degraded",
                "selected_tunnel": chosen.get("tunnel_id"),
                "selected_color": str(chosen.get("color", "")).lower(),
                "sla_met": False,
                "reason": f"No tunnel meets SLA '{sla_name}'; selected best-of-worst tunnel.",
            })
        else:
            chosen = min(up_tunnels, key=lambda t: float(t["latency_ms"]))
            decisions.append({
                "flow": flow_name,
                "sla_class": sla_name,
                "action": "forward-last-resort",
                "selected_tunnel": chosen.get("tunnel_id"),
                "selected_color": str(chosen.get("color", "")).lower(),
                "sla_met": False,
                "reason": f"No tunnel meets SLA '{sla_name}'; selected lowest-latency last-resort tunnel.",
            })

    degraded_or_dropped = sum(1 for d in decisions if d.get("action") in {"drop", "forward-degraded", "forward-last-resort", "error"})
    return {
        "evidence": "Simulated evidence (Device tested: 0)",
        "summary": {
            "total_flows": len(flows),
            "sla_met_flows": sum(1 for d in decisions if d.get("sla_met") is True),
            "degraded_or_dropped": degraded_or_dropped,
        },
        "decisions": decisions,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Simulate Catalyst SD-WAN AAR path selection.")
    parser.add_argument("--input", required=True, help="Path to AAR scenario JSON file.")
    parser.add_argument("--fail-on-degraded", action="store_true", help="Exit 2 if any flow is degraded or dropped.")
    args = parser.parse_args(argv)

    input_path = Path(args.input)
    if not input_path.is_file():
        print(f"ERROR: input file not found: {input_path}", file=sys.stderr)
        return 1

    try:
        with input_path.open("r", encoding="utf-8") as handle:
            payload = json.load(handle)
        report = select_aar_paths(payload)
    except (ValueError, json.JSONDecodeError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(json.dumps(report, indent=2))
    if args.fail_on_degraded and report["summary"]["degraded_or_dropped"] > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
