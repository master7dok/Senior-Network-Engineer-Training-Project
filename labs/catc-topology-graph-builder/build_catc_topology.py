#!/usr/bin/env python3
"""CDP/LLDP Topology Graph Builder & Redundancy Anomaly Auditor."""
from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any


def build_and_audit_topology(data: dict[str, Any]) -> dict[str, Any]:
    nodes = data.get("nodes")
    links = data.get("links")
    if not isinstance(nodes, list) or not isinstance(links, list):
        raise ValueError("Input requires list 'nodes' and list 'links'")

    host_counts: dict[str, int] = defaultdict(int)
    node_map = {}
    for n in nodes:
        if isinstance(n, dict) and n.get("id"):
            node_map[n["id"]] = n
            host_counts[n.get("hostname", n["id"])] += 1

    duplicate_hostnames = [h for h, cnt in host_counts.items() if cnt > 1]
    adj: dict[str, set[str]] = defaultdict(set)
    anomalies: list[dict[str, Any]] = []

    for l in links:
        a, b = l.get("a"), l.get("b")
        if a not in node_map or b not in node_map:
            anomalies.append({"type": "ORPHAN_LINK_UNKNOWN_NODE", "link": l.get("id")})
            continue
        if l.get("status") == "up":
            adj[a].add(b)
            adj[b].add(a)
        else:
            anomalies.append({"type": "LINK_DOWN", "link": l.get("id"), "a": a, "b": b})
        if l.get("actual_mbps") and l.get("expected_mbps") and l["actual_mbps"] < l["expected_mbps"]:
            anomalies.append({"type": "SPEED_DEGRADED", "link": l.get("id"), "actual": l["actual_mbps"], "expected": l["expected_mbps"]})
        if l.get("stale_cache"):
            anomalies.append({"type": "STALE_CDP_LLDP", "link": l.get("id")})
        if l.get("one_sided"):
            anomalies.append({"type": "ONE_SIDED_NEIGHBOR", "link": l.get("id")})

    single_homed_access = [
        nid for nid, n in node_map.items()
        if n.get("role") in ("ACCESS", "OT-ACCESS") and len(adj[nid]) < 2
    ]

    for h in duplicate_hostnames:
        anomalies.append({"type": "DUPLICATE_HOSTNAME", "hostname": h})
    for nid in single_homed_access:
        anomalies.append({"type": "SINGLE_UPLINK_SPOF", "node": nid})

    return {
        "node_count": len(node_map),
        "link_count": len(links),
        "anomaly_count": len(anomalies),
        "anomalies": anomalies,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Build & Audit CDP/LLDP Topology Graph")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = build_and_audit_topology(data)
        print(json.dumps(res, indent=2))
        return 1 if res["anomaly_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
