#!/usr/bin/env python3
"""Wi-Fi Client Roaming Analyzer (Roam Delta, Sticky, Ping-Pong, VoIP/AGV SLAs).

Offline stdlib-only analyzer evaluating wireless client roaming events.
Note: Default SLA and sticky/ping-pong thresholds are configurable lab
assumptions and MUST be validated against actual endpoint drivers and vendor
requirements in production.
"""
from __future__ import annotations

import argparse
import json
import math
import re
import statistics
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

MAC_HEX_RE = re.compile(r"^[0-9a-f]{12}$")
VALID_STATUSES = {"SUCCESS", "FAILED", "DEAUTH"}

DEFAULT_CONFIG: dict[str, Any] = {
    "sla_max_roam_ms": {
        "voip": 150.0,
        "agv": 100.0,
        "standard": 500.0,
    },
    "sticky_from_rssi_max_dbm": -78.0,
    "sticky_rssi_delta_min_db": 12.0,
    "ping_pong_window_ms": 10000,
}


def _normalize_mac(raw: Any) -> str:
    if not isinstance(raw, str):
        raise ValueError(f"invalid client_mac '{raw}'")
    cleaned = re.sub(r"[^0-9a-fA-F]", "", raw.strip()).lower()
    if not MAC_HEX_RE.match(cleaned):
        raise ValueError(f"invalid client_mac '{raw}'")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def _require_finite_num(record: dict[str, Any], key: str) -> float:
    val = record.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"'{key}' must be numeric")
    fval = float(val)
    if not math.isfinite(fval):
        raise ValueError(f"'{key}' must be finite, got {val}")
    return fval


def _percentile_nearest_rank(values: list[float], pct: float) -> float:
    if not values:
        return 0.0
    ordered = sorted(values)
    idx = max(0, min(len(ordered) - 1, math.ceil((pct / 100.0) * len(ordered)) - 1))
    return round(ordered[idx], 2)


def analyze_roaming(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")
    events = payload.get("events")
    if not isinstance(events, list):
        raise ValueError("payload must contain an 'events' list")

    cfg = {
        "sla_max_roam_ms": dict(DEFAULT_CONFIG["sla_max_roam_ms"]),
        "sticky_from_rssi_max_dbm": DEFAULT_CONFIG["sticky_from_rssi_max_dbm"],
        "sticky_rssi_delta_min_db": DEFAULT_CONFIG["sticky_rssi_delta_min_db"],
        "ping_pong_window_ms": DEFAULT_CONFIG["ping_pong_window_ms"],
    }
    user_cfg = payload.get("config")
    if user_cfg is not None:
        if not isinstance(user_cfg, dict):
            raise ValueError("'config' must be a JSON object")
        for k, v in user_cfg.items():
            if k == "sla_max_roam_ms" and isinstance(v, dict):
                cfg["sla_max_roam_ms"].update({str(ck).lower(): float(cv) for ck, cv in v.items()})
            elif k in cfg:
                cfg[k] = v

    grouped: dict[str, list[dict[str, Any]]] = defaultdict(list)

    for idx, ev in enumerate(events):
        if not isinstance(ev, dict):
            raise ValueError(f"event[{idx}] must be a JSON object")
        mac = _normalize_mac(ev.get("client_mac"))
        dev_class = str(ev.get("device_class") or "standard").strip().lower()
        ts = _require_finite_num(ev, "timestamp_ms")
        if ts < 0:
            raise ValueError(f"event[{idx}] timestamp_ms must be >= 0")

        from_ap = str(ev.get("from_ap") or "").strip()
        to_ap = str(ev.get("to_ap") or "").strip()
        if not from_ap or not to_ap:
            raise ValueError(f"event[{idx}] must specify 'from_ap' and 'to_ap'")

        from_rssi = _require_finite_num(ev, "from_rssi_dbm")
        to_rssi = _require_finite_num(ev, "to_rssi_dbm")
        if from_rssi > 0 or to_rssi > 0:
            raise ValueError(f"event[{idx}] RSSI values must be <= 0 dBm")

        duration = _require_finite_num(ev, "roam_duration_ms")
        if duration < 0:
            raise ValueError(f"event[{idx}] roam_duration_ms must be >= 0")

        status = str(ev.get("status") or "SUCCESS").strip().upper()
        if status not in VALID_STATUSES:
            raise ValueError(f"event[{idx}] invalid status '{status}'")

        grouped[mac].append({
            "client_mac": mac,
            "device_class": dev_class,
            "timestamp_ms": ts,
            "from_ap": from_ap,
            "to_ap": to_ap,
            "from_rssi_dbm": from_rssi,
            "to_rssi_dbm": to_rssi,
            "roam_duration_ms": duration,
            "auth_method": str(ev.get("auth_method") or "UNKNOWN").strip().upper(),
            "ft_80211r": bool(ev.get("ft_80211r", False)),
            "status": status,
        })

    findings: list[dict[str, Any]] = []
    client_reports: list[dict[str, Any]] = []
    total_sla_breaches = 0
    total_sticky = 0
    total_ping_pong = 0
    total_failed = 0

    for mac, evs in sorted(grouped.items()):
        ordered = sorted(evs, key=lambda x: x["timestamp_ms"])
        dev_class = ordered[0]["device_class"]
        sla_limit = float(cfg["sla_max_roam_ms"].get(dev_class, cfg["sla_max_roam_ms"]["standard"]))

        durations = [e["roam_duration_ms"] for e in ordered]
        c_sla = 0
        c_sticky = 0
        c_ping_pong = 0
        c_failed = 0

        for e in ordered:
            delta_db = round(e["to_rssi_dbm"] - e["from_rssi_dbm"], 2)
            if e["status"] != "SUCCESS":
                c_failed += 1
                total_failed += 1
                findings.append({
                    "type": "ROAM_FAILURE",
                    "severity": "HIGH" if dev_class in {"voip", "agv"} else "MEDIUM",
                    "client_mac": mac,
                    "device_class": dev_class,
                    "timestamp_ms": e["timestamp_ms"],
                    "from_ap": e["from_ap"],
                    "to_ap": e["to_ap"],
                    "status": e["status"],
                })

            if e["roam_duration_ms"] > sla_limit:
                c_sla += 1
                total_sla_breaches += 1
                note = "non-FT 802.11r roam may trigger full EAP handshake" if (dev_class in {"voip", "agv"} and not e["ft_80211r"]) else None
                finding: dict[str, Any] = {
                    "type": "SLA_BREACH",
                    "severity": "HIGH" if dev_class in {"voip", "agv"} else "MEDIUM",
                    "client_mac": mac,
                    "device_class": dev_class,
                    "timestamp_ms": e["timestamp_ms"],
                    "roam_duration_ms": e["roam_duration_ms"],
                    "sla_limit_ms": sla_limit,
                    "ft_80211r": e["ft_80211r"],
                }
                if note:
                    finding["note"] = note
                findings.append(finding)

            if (
                e["from_ap"] != e["to_ap"]
                and e["from_rssi_dbm"] <= cfg["sticky_from_rssi_max_dbm"]
                and delta_db >= cfg["sticky_rssi_delta_min_db"]
            ):
                c_sticky += 1
                total_sticky += 1
                findings.append({
                    "type": "STICKY_CLIENT",
                    "severity": "MEDIUM",
                    "client_mac": mac,
                    "device_class": dev_class,
                    "timestamp_ms": e["timestamp_ms"],
                    "from_ap": e["from_ap"],
                    "to_ap": e["to_ap"],
                    "from_rssi_dbm": e["from_rssi_dbm"],
                    "to_rssi_dbm": e["to_rssi_dbm"],
                    "rssi_delta_db": delta_db,
                })

        for i in range(1, len(ordered)):
            prev_ev = ordered[i - 1]
            curr_ev = ordered[i]
            dt = curr_ev["timestamp_ms"] - prev_ev["timestamp_ms"]
            if (
                prev_ev["from_ap"] != prev_ev["to_ap"]
                and curr_ev["from_ap"] == prev_ev["to_ap"]
                and curr_ev["to_ap"] == prev_ev["from_ap"]
                and dt <= cfg["ping_pong_window_ms"]
            ):
                c_ping_pong += 1
                total_ping_pong += 1
                findings.append({
                    "type": "PING_PONG",
                    "severity": "HIGH" if dev_class in {"voip", "agv"} else "MEDIUM",
                    "client_mac": mac,
                    "device_class": dev_class,
                    "ap_pair": [prev_ev["from_ap"], prev_ev["to_ap"]],
                    "delta_time_ms": dt,
                    "window_ms": cfg["ping_pong_window_ms"],
                })

        client_reports.append({
            "client_mac": mac,
            "device_class": dev_class,
            "sla_limit_ms": sla_limit,
            "roam_count": len(ordered),
            "roam_ms_stats": {
                "min": round(min(durations), 2),
                "avg": round(statistics.fmean(durations), 2),
                "median": round(statistics.median(durations), 2),
                "p95_nearest_rank": _percentile_nearest_rank(durations, 95.0),
                "max": round(max(durations), 2),
            },
            "sla_breaches": c_sla,
            "sticky_events": c_sticky,
            "ping_pong_events": c_ping_pong,
            "failed_roams": c_failed,
        })

    return {
        "assumptions": {
            "note": "Thresholds are configurable lab defaults, not universal vendor mandates. p95 uses nearest-rank.",
            "config": cfg,
        },
        "summary": {
            "client_count": len(client_reports),
            "event_count": len(events),
            "sla_breach_count": total_sla_breaches,
            "sticky_event_count": total_sticky,
            "ping_pong_count": total_ping_pong,
            "failed_roam_count": total_failed,
            "total_findings_count": len(findings),
        },
        "clients": client_reports,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Wi-Fi Client Roaming Analyzer")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_roaming(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["total_findings_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
