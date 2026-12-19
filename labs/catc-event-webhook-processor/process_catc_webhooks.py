#!/usr/bin/env python3
"""Catalyst Center Event Webhook Deduplicator & Parent-Child Suppressor."""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any


def process_webhooks(events: list[Any]) -> dict[str, Any]:
    if not isinstance(events, list):
        raise ValueError("events must be a list")

    unreachable_switches = {
        e.get("deviceName") for e in events
        if isinstance(e, dict) and e.get("eventId") == "DEVICE_UNREACHABLE" and e.get("deviceName")
    }

    seen_dedup: set[tuple[str, str]] = set()
    routed: list[dict[str, Any]] = []
    suppressed = 0
    deduplicated = 0

    for e in events:
        if not isinstance(e, dict) or not e.get("eventId"):
            continue
        eid = str(e["eventId"])
        dev = str(e.get("deviceName") or "UNKNOWN")
        sev = int(e.get("severity") or 5)

        # Parent-child suppression: skip AP alarms if parent PoE switch just went offline
        if eid == "AP_DISCONNECTED" and e.get("parentSwitch") in unreachable_switches:
            suppressed += 1
            continue

        key = (eid, dev)
        if key in seen_dedup:
            deduplicated += 1
            continue
        seen_dedup.add(key)

        target = "SERVICENOW_TEAMS" if sev <= 2 else ("SPLUNK_AUDIT" if sev <= 4 else "DROP_INFO")
        routed.append({"eventId": eid, "device": dev, "severity": sev, "route": target})

    return {
        "input_events": len(events),
        "routed_count": len(routed),
        "suppressed_child_count": suppressed,
        "deduplicated_count": deduplicated,
        "routed": routed,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Process Catalyst Center Webhooks")
    ap.add_argument("--input", default="sample_input.json")
    args = ap.parse_args()
    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        res = process_webhooks(data.get("events"))
        print(json.dumps(res, indent=2))
        return 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
