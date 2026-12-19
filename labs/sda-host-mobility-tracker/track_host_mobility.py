#!/usr/bin/env python3
"""Offline SD-Access Host Mobility & Roam Event Tracker.

Pure Python 3.11+ standard library only. Zero network calls.
All fixtures and CLI examples represent Simulated evidence (Device tested: 0).

Exit codes:
    0: HEALTHY (no WARN or CRITICAL findings)
    1: WARN (warning findings only, no CRITICAL findings)
    2: CRITICAL (critical findings, missing file, malformed JSON, or invalid schema)
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from collections import defaultdict, deque
from dataclasses import asdict, dataclass
from pathlib import Path
from typing import Any

MAC_HEX_RE = re.compile(r"^[0-9a-f]{12}$")
VALID_EVENTS = frozenset({"attach", "roam", "deregister", "cache_update"})


@dataclass(frozen=True)
class Finding:
    severity: str  # CRITICAL | WARN
    code: str
    instance_id: int
    mac: str
    ip: str
    rloc: str
    message: str


def _norm_mac(raw: str) -> str:
    cleaned = re.sub(r"[^0-9a-fA-F]", "", raw).lower()
    if not MAC_HEX_RE.match(cleaned):
        raise ValueError(f"Invalid MAC address: '{raw}'")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def _norm_ip(raw: str) -> str:
    return str(ipaddress.ip_address(raw))


def _load_json(path: Path) -> dict[str, Any]:
    if not path.is_file():
        raise FileNotFoundError(f"Input file not found: {path}")
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        raise ValueError(f"Malformed JSON in {path}: {exc}") from exc
    if not isinstance(data, dict):
        raise ValueError("Root JSON payload must be an object.")
    return data


def track_host_mobility(data: dict[str, Any]) -> dict[str, Any]:
    """Replay host roam events across Fabric Edge nodes and flag flaps/stale caches/missing dereg."""
    events_raw = data.get("events")
    if not isinstance(events_raw, list):
        raise ValueError("Missing or invalid list field: 'events'")

    cache_snapshots_raw = data.get("map_cache_snapshots", [])
    if not isinstance(cache_snapshots_raw, list):
        raise ValueError("Field 'map_cache_snapshots' must be a list when present.")

    thresholds = data.get("thresholds", {})
    if not isinstance(thresholds, dict):
        raise ValueError("Field 'thresholds' must be an object when present.")
    flap_threshold = int(thresholds.get("flap_roam_threshold", 3))
    flap_window_sec = int(thresholds.get("flap_window_sec", 60))
    dereg_grace_sec = int(thresholds.get("dereg_grace_sec", 15))
    stale_cache_grace_sec = int(thresholds.get("stale_cache_grace_sec", 30))

    # Normalize & sort events chronologically
    events: list[dict[str, Any]] = []
    for idx, ev in enumerate(events_raw):
        if not isinstance(ev, dict):
            raise ValueError(f"events[{idx}] must be an object.")
        try:
            ts = int(ev["timestamp_epoch"])
            if isinstance(ev["timestamp_epoch"], bool):
                raise ValueError("timestamp_epoch cannot be boolean")
            iid = int(ev["instance_id"])
            mac = _norm_mac(str(ev["mac"]))
            ip = _norm_ip(str(ev["ip"]))
            event_type = str(ev["event_type"]).strip().lower()
            if event_type not in VALID_EVENTS:
                raise ValueError(f"Unsupported event_type '{event_type}'")
            node = str(ev.get("node", "unknown-edge")).strip()
            rloc = _norm_ip(str(ev["rloc"]))
            prev_rloc_raw = ev.get("prev_rloc")
            prev_rloc = _norm_ip(str(prev_rloc_raw)) if prev_rloc_raw else ""
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid events[{idx}]: {exc}") from exc

        events.append(
            {
                "timestamp_epoch": ts,
                "instance_id": iid,
                "mac": mac,
                "ip": ip,
                "event_type": event_type,
                "node": node,
                "rloc": rloc,
                "prev_rloc": prev_rloc,
                "seq": idx,
            }
        )

    events.sort(key=lambda e: (e["timestamp_epoch"], e["seq"]))

    findings: list[Finding] = []
    host_current_rloc: dict[tuple[int, str], tuple[str, int, str]] = {}  # (rloc, ts, ip)
    host_roam_times: dict[tuple[int, str], deque[int]] = defaultdict(deque)
    host_flap_flagged: set[tuple[int, str]] = set()
    pending_deregs: dict[tuple[int, str, str], int] = {}  # (iid, mac, old_rloc) -> roam_ts
    host_stats: dict[tuple[int, str], dict[str, Any]] = {}

    for ev in events:
        key = (ev["instance_id"], ev["mac"])
        ts = ev["timestamp_epoch"]
        ip = ev["ip"]
        rloc = ev["rloc"]
        etype = ev["event_type"]

        st = host_stats.setdefault(
            key,
            {
                "instance_id": ev["instance_id"],
                "mac": ev["mac"],
                "ip": ip,
                "roam_count": 0,
                "deregistrations_seen": 0,
                "missing_deregistrations": 0,
                "unique_rlocs": set(),
                "authoritative_rloc": rloc,
                "last_event_epoch": ts,
            },
        )
        st["ip"] = ip
        st["last_event_epoch"] = max(st["last_event_epoch"], ts)

        if etype == "attach":
            prev = host_current_rloc.get(key)
            if prev and prev[0] != rloc:
                pending_deregs[(key[0], key[1], prev[0])] = ts
            host_current_rloc[key] = (rloc, ts, ip)
            st["unique_rlocs"].add(rloc)
            st["authoritative_rloc"] = rloc

        elif etype == "roam":
            prev = host_current_rloc.get(key)
            if prev and ev["prev_rloc"] and ev["prev_rloc"] != prev[0]:
                findings.append(
                    Finding(
                        severity="WARN",
                        code="ROAM_SEQUENCE_RLOC_MISMATCH",
                        instance_id=key[0],
                        mac=key[1],
                        ip=ip,
                        rloc=rloc,
                        message=(
                            f"Host {key[1]} ({ip}) roam on {ev['node']} claims prev_rloc "
                            f"{ev['prev_rloc']}, but last tracked RLOC was {prev[0]}."
                        ),
                    )
                )
            old_rloc = prev[0] if prev else ev["prev_rloc"]
            if old_rloc and old_rloc != rloc:
                pending_deregs[(key[0], key[1], old_rloc)] = ts
            host_current_rloc[key] = (rloc, ts, ip)
            st["unique_rlocs"].add(rloc)
            if old_rloc:
                st["unique_rlocs"].add(old_rloc)
            st["authoritative_rloc"] = rloc
            st["roam_count"] += 1

            # Sliding window flap detection: > flap_threshold roams within flap_window_sec
            dq = host_roam_times[key]
            dq.append(ts)
            while dq and (ts - dq[0]) > flap_window_sec:
                dq.popleft()
            if len(dq) > flap_threshold and key not in host_flap_flagged:
                host_flap_flagged.add(key)
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="HOST_FLAPPING",
                        instance_id=key[0],
                        mac=key[1],
                        ip=ip,
                        rloc=rloc,
                        message=(
                            f"Host {key[1]} ({ip}, IID {key[0]}) performed {len(dq)} roams within "
                            f"{flap_window_sec}s (threshold > {flap_threshold})."
                        ),
                    )
                )

        elif etype == "deregister":
            st["deregistrations_seen"] += 1
            pending_deregs.pop((key[0], key[1], rloc), None)

        elif etype == "cache_update":
            auth = host_current_rloc.get(key)
            if auth and rloc != auth[0] and (ts - auth[1]) > stale_cache_grace_sec:
                findings.append(
                    Finding(
                        severity="CRITICAL",
                        code="STALE_PREV_RLOC_CACHE",
                        instance_id=key[0],
                        mac=key[1],
                        ip=ip,
                        rloc=rloc,
                        message=(
                            f"Node {ev['node']} still caches previous RLOC {rloc} for {key[1]} "
                            f"({ip}) {ts - auth[1]}s after roam to {auth[0]}."
                        ),
                    )
                )

    # Check unresolved deregistration notices past grace window relative to final replay epoch
    max_event_ts = max((e["timestamp_epoch"] for e in events), default=0)
    missing_dereg_count = 0
    for (iid, mac, old_rloc), roam_ts in sorted(pending_deregs.items()):
        age = max_event_ts - roam_ts
        if age > dereg_grace_sec:
            st = host_stats[(iid, mac)]
            st["missing_deregistrations"] += 1
            missing_dereg_count += 1
            findings.append(
                Finding(
                    severity="WARN",
                    code="MISSING_DEREGISTRATION",
                    instance_id=iid,
                    mac=mac,
                    ip=st["ip"],
                    rloc=old_rloc,
                    message=(
                        f"Host {mac} ({st['ip']}, IID {iid}) roamed away from {old_rloc} "
                        f"without deregistration notice for {age}s (grace {dereg_grace_sec}s)."
                    ),
                )
            )

    # Inspect explicit map-cache snapshots for stale previous-RLOC entries
    stale_cache_count = sum(1 for f in findings if f.code == "STALE_PREV_RLOC_CACHE")
    for idx, snap in enumerate(cache_snapshots_raw):
        if not isinstance(snap, dict):
            raise ValueError(f"map_cache_snapshots[{idx}] must be an object.")
        try:
            iid = int(snap["instance_id"])
            mac = _norm_mac(str(snap["mac"]))
            node = str(snap.get("node", "unknown-itr")).strip()
            cached_rloc = _norm_ip(str(snap["cached_rloc"]))
            snap_ts = int(snap["timestamp_epoch"])
        except (KeyError, TypeError, ValueError) as exc:
            raise ValueError(f"Invalid map_cache_snapshots[{idx}]: {exc}") from exc

        auth = host_current_rloc.get((iid, mac))
        if auth and cached_rloc != auth[0] and (snap_ts - auth[1]) > stale_cache_grace_sec:
            stale_cache_count += 1
            findings.append(
                Finding(
                    severity="CRITICAL",
                    code="STALE_PREV_RLOC_CACHE",
                    instance_id=iid,
                    mac=mac,
                    ip=auth[2],
                    rloc=cached_rloc,
                    message=(
                        f"Snapshot on {node} shows stale previous RLOC {cached_rloc} for {mac} "
                        f"({auth[2]}) {snap_ts - auth[1]}s after roam to {auth[0]}."
                    ),
                )
            )

    timelines = [
        {
            "instance_id": st["instance_id"],
            "mac": st["mac"],
            "ip": st["ip"],
            "roam_count": st["roam_count"],
            "unique_rlocs": sorted(st["unique_rlocs"]),
            "authoritative_rloc": st["authoritative_rloc"],
            "deregistrations_seen": st["deregistrations_seen"],
            "missing_deregistrations": st["missing_deregistrations"],
            "flapping": (st["instance_id"], st["mac"]) in host_flap_flagged,
        }
        for _, st in sorted(host_stats.items())
    ]

    critical_count = sum(1 for f in findings if f.severity == "CRITICAL")
    warn_count = sum(1 for f in findings if f.severity == "WARN")
    status = "CRITICAL" if critical_count else ("WARN" if warn_count else "HEALTHY")

    return {
        "evidence_status": "Simulated evidence (Device tested: 0)",
        "fabric_name": str(data.get("fabric_name", "unnamed-sda-fabric")),
        "status": status,
        "summary": {
            "events_replayed": len(events),
            "hosts_tracked": len(timelines),
            "flapping_hosts": len(host_flap_flagged),
            "stale_cache_entries": stale_cache_count,
            "missing_deregistrations": missing_dereg_count,
            "critical_findings": critical_count,
            "warn_findings": warn_count,
        },
        "host_timelines": timelines,
        "findings": [asdict(f) for f in findings],
    }


def _exit_code_for_status(status: str) -> int:
    if status == "CRITICAL":
        return 2
    if status == "WARN":
        return 1
    return 0


def _format_text(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        f"SD-Access Host Mobility Audit: {report['fabric_name']} [{report['status']}]",
        f"Evidence: {report['evidence_status']}",
        (
            f"Replayed: {s['events_replayed']} events across {s['hosts_tracked']} hosts | "
            f"flapping={s['flapping_hosts']} stale_cache={s['stale_cache_entries']} "
            f"missing_dereg={s['missing_deregistrations']} | "
            f"CRITICAL={s['critical_findings']} WARN={s['warn_findings']}"
        ),
    ]
    for item in report["findings"]:
        lines.append(
            f"  [{item['severity']}] {item['code']} (IID {item['instance_id']}, {item['mac']}, "
            f"RLOC {item['rloc']}): {item['message']}"
        )
    if not report["findings"]:
        lines.append("  No host mobility anomalies detected.")
    return "\n".join(lines)


def build_parser() -> argparse.ArgumentParser:
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Replay synthetic SD-Access host roam logs and detect mobility anomalies."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help="Path to input JSON file (default: sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("text", "json"),
        default="text",
        help="Output format (default: text).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    args = build_parser().parse_args(argv)
    try:
        payload = _load_json(args.input)
        report = track_host_mobility(payload)
    except (FileNotFoundError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2

    if args.format == "json":
        print(json.dumps(report, indent=2))
    else:
        print(_format_text(report))
    return _exit_code_for_status(report["status"])


if __name__ == "__main__":
    raise SystemExit(main())
