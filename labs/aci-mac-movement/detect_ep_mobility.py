#!/usr/bin/env python3
"""Offline Cisco ACI Endpoint Mobility, Duplicate-IP & Rogue-EP Detector.

Tracks ACI Endpoint Manager (EPM) mobility events across leaves and vPC pairs to
separate legitimate VMM vMotion events from:
- Duplicate-IP flapping (multiple MACs claiming the same IP in a VRF/BD)
- Endpoint loop protection triggers (epLoopProtectPol)
- Rogue endpoint detection triggers (rogueEpContPol)
- Contradictory events (e.g., static endpoint moving across nodes, vMotion without VMM)
- Non-monotonic or missing timestamps

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

MAC_COLON_RE = re.compile(r"^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$")
MAC_DASH_RE = re.compile(r"^[0-9a-fA-F]{2}(-[0-9a-fA-F]{2}){5}$")
MAC_DOT_RE = re.compile(r"^[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}$")

VALID_MOVE_TYPES = {"learn", "vmotion", "bounce", "garp", "static"}


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


def normalize_mac(raw_mac: Any) -> str:
    """Normalize colon, dash, or Cisco dot-notation MAC to lowercase colon format."""
    if not isinstance(raw_mac, str) or not raw_mac.strip():
        raise ValueError(f"Invalid MAC address: {raw_mac!r}")
    s = raw_mac.strip()
    if MAC_COLON_RE.match(s) or MAC_DASH_RE.match(s):
        hex_only = re.sub(r"[:-]", "", s).lower()
    elif MAC_DOT_RE.match(s):
        hex_only = s.replace(".", "").lower()
    else:
        raise ValueError(f"Unsupported MAC format: {raw_mac!r}")
    return ":".join(hex_only[i : i + 2] for i in range(0, 12, 2))


def validate_ip(raw_ip: Any) -> str | None:
    """Validate optional IPv4/IPv6 endpoint address."""
    if raw_ip is None:
        return None
    if not isinstance(raw_ip, str) or not raw_ip.strip():
        raise ValueError(f"Invalid IP address: {raw_ip!r}")
    return str(ipaddress.ip_address(raw_ip.strip()))


def parse_timestamp(raw_ts: Any) -> datetime | None:
    """Parse ISO-8601 timestamp into UTC datetime, returning None if missing."""
    if raw_ts is None:
        return None
    if not isinstance(raw_ts, str) or not raw_ts.strip():
        raise ValueError(f"Invalid timestamp: {raw_ts!r}")
    text = raw_ts.strip()
    if text.endswith("Z"):
        text = text[:-1] + "+00:00"
    dt = datetime.fromisoformat(text)
    if dt.tzinfo is None:
        dt = dt.replace(tzinfo=timezone.utc)
    return dt.astimezone(timezone.utc)


def _parse_policy(policy_raw: Any) -> dict[str, Any]:
    if policy_raw is None:
        policy_raw = {}
    if not isinstance(policy_raw, dict):
        raise ValueError("'policy' must be a JSON object.")

    loop_raw = policy_raw.get("epLoopProtectPol", {})
    rogue_raw = policy_raw.get("rogueEpContPol", {})
    if not isinstance(loop_raw, dict) or not isinstance(rogue_raw, dict):
        raise ValueError("'epLoopProtectPol' and 'rogueEpContPol' must be JSON objects.")

    loop_enabled = loop_raw.get("enabled", True)
    loop_mult = loop_raw.get("loop_detect_mult", 4)
    loop_intvl = loop_raw.get("loop_detect_intvl_sec", 60)
    loop_action = str(loop_raw.get("action", "bd-learn-disable")).strip()

    rogue_enabled = rogue_raw.get("enabled", True)
    rogue_mult = rogue_raw.get("rogue_ep_detect_mult", 4)
    rogue_intvl = rogue_raw.get("rogue_ep_detect_intvl_sec", 60)
    rogue_hold = rogue_raw.get("hold_interval_sec", 1800)

    req_mono = policy_raw.get("require_monotonic_timestamps", True)

    if not all(_is_bool(x) for x in (loop_enabled, rogue_enabled, req_mono)):
        raise ValueError("Policy boolean flags must be booleans.")
    for name, val in (
        ("loop_detect_mult", loop_mult),
        ("loop_detect_intvl_sec", loop_intvl),
        ("rogue_ep_detect_mult", rogue_mult),
        ("rogue_ep_detect_intvl_sec", rogue_intvl),
        ("hold_interval_sec", rogue_hold),
    ):
        if not _is_int(val) or val < 1:
            raise ValueError(f"Policy '{name}' must be a positive integer (got {val!r}).")

    if loop_action not in {"port-disable", "bd-learn-disable"}:
        raise ValueError(f"Unsupported epLoopProtectPol.action: {loop_action!r}")

    return {
        "epLoopProtectPol": {
            "enabled": loop_enabled,
            "loop_detect_mult": loop_mult,
            "loop_detect_intvl_sec": loop_intvl,
            "action": loop_action,
        },
        "rogueEpContPol": {
            "enabled": rogue_enabled,
            "rogue_ep_detect_mult": rogue_mult,
            "rogue_ep_detect_intvl_sec": rogue_intvl,
            "hold_interval_sec": rogue_hold,
        },
        "require_monotonic_timestamps": req_mono,
    }


def detect_ep_mobility(data: dict[str, Any]) -> dict[str, Any]:
    """Analyze ACI EPM events and classify mobility, dup-IP, loop, and rogue conditions."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "DC-ALPHA-ACI")).strip() or "DC-ALPHA-ACI"
    policy = _parse_policy(data.get("policy"))
    events = data.get("events")
    if not isinstance(events, list) or not events:
        raise ValueError("'events' must be a non-empty array.")

    loop_pol = policy["epLoopProtectPol"]
    rogue_pol = policy["rogueEpContPol"]

    # Track state per (vrf, mac) and per (vrf, bd, ip)
    mac_state: dict[tuple[str, str], dict[str, Any]] = {}
    ip_owners: dict[tuple[str, str, str], list[dict[str, Any]]] = defaultdict(list)

    last_ts: datetime | None = None
    event_results: list[dict[str, Any]] = []
    timestamp_anomalies: list[dict[str, Any]] = []
    duplicate_ips_detected: dict[tuple[str, str, str], set[str]] = defaultdict(set)
    policy_warnings: list[str] = []

    if not loop_pol["enabled"]:
        policy_warnings.append("epLoopProtectPol is disabled; fabric cannot auto-suppress L2 endpoint loops.")
    if not rogue_pol["enabled"]:
        policy_warnings.append("rogueEpContPol is disabled; fabric cannot quarantine rogue flapping endpoints.")

    counts: dict[str, int] = defaultdict(int)

    for idx, raw in enumerate(events):
        if not isinstance(raw, dict):
            raise ValueError(f"events[{idx}] must be a JSON object.")

        event_id = str(raw.get("event_id") or f"EVT-{idx + 1:03d}").strip()
        tenant = str(raw.get("tenant", "")).strip()
        vrf = str(raw.get("vrf", "")).strip()
        bd = str(raw.get("bd", "")).strip()
        epg = str(raw.get("epg", "")).strip()
        if not tenant or not vrf or not bd or not epg:
            raise ValueError(f"{event_id}: 'tenant', 'vrf', 'bd', and 'epg' are required.")

        mac = normalize_mac(raw.get("mac"))
        ip = validate_ip(raw.get("ip"))
        node_id = str(raw.get("node_id", "")).strip()
        interface = str(raw.get("interface", "")).strip()
        encap = str(raw.get("encap", "")).strip()
        if not node_id or not interface or not encap:
            raise ValueError(f"{event_id}: 'node_id', 'interface', and 'encap' are required.")

        move_type = str(raw.get("move_type", "learn")).strip().lower()
        if move_type not in VALID_MOVE_TYPES:
            raise ValueError(f"{event_id}: unsupported move_type {move_type!r}.")

        vmm_domain = raw.get("vmm_domain")
        if vmm_domain is not None:
            vmm_domain = str(vmm_domain).strip() or None

        ep_flags_raw = raw.get("ep_flags", [])
        if not isinstance(ep_flags_raw, list) or not all(isinstance(f, str) for f in ep_flags_raw):
            raise ValueError(f"{event_id}: 'ep_flags' must be a list of strings.")
        ep_flags = {f.strip().lower() for f in ep_flags_raw if f.strip()}

        ts_err: str | None = None
        try:
            dt = parse_timestamp(raw.get("timestamp"))
        except ValueError as exc:
            dt = None
            ts_err = f"Invalid timestamp format: {exc}"

        if dt is None and ts_err is None:
            ts_err = "Missing timestamp (null)."
        elif dt is not None and last_ts is not None and dt < last_ts:
            ts_err = (
                f"Non-monotonic timestamp regression: {dt.isoformat()} precedes previous {last_ts.isoformat()}."
            )
        if dt is not None and (last_ts is None or dt > last_ts):
            last_ts = dt

        if ts_err:
            timestamp_anomalies.append({"event_id": event_id, "mac": mac, "reason": ts_err})

        location = f"node-{node_id}:{interface}:{encap}"
        key = (vrf, mac)
        st = mac_state.get(key)
        reasons: list[str] = []
        classification = "INITIAL_LEARN"
        action_triggered: str | None = None

        # Check IP ownership conflicts within (vrf, bd, ip)
        ip_conflict = False
        if ip is not None:
            ip_key = (vrf, bd, ip)
            seen_macs = {entry["mac"] for entry in ip_owners[ip_key]}
            if seen_macs and mac not in seen_macs:
                ip_conflict = True
                duplicate_ips_detected[ip_key].update(seen_macs | {mac})
                reasons.append(
                    f"IP {ip} in {vrf}/{bd} previously owned by {sorted(seen_macs)} now claimed by {mac}."
                )
            elif len(seen_macs) > 1:
                ip_conflict = True
                duplicate_ips_detected[ip_key].add(mac)
                reasons.append(f"IP {ip} in {vrf}/{bd} actively contested across MACs {sorted(seen_macs)}.")
            ip_owners[ip_key].append({"event_id": event_id, "mac": mac, "location": location, "ts": dt})

        if st is None:
            st = {
                "first_location": location,
                "current_location": location,
                "is_static": move_type == "static" or "static" in ep_flags,
                "moves": [],  # list of (datetime | None, from_loc, to_loc)
                "history": [location],
            }
            mac_state[key] = st
            if ip_conflict:
                classification = "DUPLICATE_IP_FLAP"
            elif ts_err and policy["require_monotonic_timestamps"]:
                classification = "TIMESTAMP_ANOMALY"
                reasons.append(ts_err)
            elif move_type == "vmotion" and not vmm_domain:
                classification = "CONTRADICTORY_EVENT"
                reasons.append("move_type='vmotion' reported without a vmm_domain attachment.")
            else:
                classification = "INITIAL_LEARN"
                reasons.append(f"Initial ACI EPM learn on {location}.")
        else:
            prev_loc = st["current_location"]
            moved = location != prev_loc
            if moved:
                st["moves"].append((dt, prev_loc, location))
                st["current_location"] = location
                st["history"].append(location)

            # Evaluate sliding-window move counts for epLoopProtectPol and rogueEpContPol
            loop_moves = _count_moves_in_window(st["moves"], dt, loop_pol["loop_detect_intvl_sec"])
            rogue_moves = _count_moves_in_window(st["moves"], dt, rogue_pol["rogue_ep_detect_intvl_sec"])

            contradictory_reasons: list[str] = []
            if moved and st["is_static"]:
                contradictory_reasons.append(
                    f"Static endpoint {mac} moved from {prev_loc} to {location} without policy de-staticization."
                )
            if move_type == "vmotion" and not vmm_domain:
                contradictory_reasons.append("move_type='vmotion' reported without vmm_domain.")
            if "loop" in ep_flags and not loop_pol["enabled"]:
                contradictory_reasons.append("Event carries 'loop' flag while epLoopProtectPol is disabled.")

            if contradictory_reasons:
                classification = "CONTRADICTORY_EVENT"
                reasons.extend(contradictory_reasons)
            elif ip_conflict:
                classification = "DUPLICATE_IP_FLAP"
            elif "rogue" in ep_flags or (rogue_pol["enabled"] and rogue_moves >= rogue_pol["rogue_ep_detect_mult"]):
                classification = "ROGUE_EP_DETECTED"
                action_triggered = f"quarantine-hold-{rogue_pol['hold_interval_sec']}s"
                reasons.append(
                    f"Rogue EP threshold triggered ({rogue_moves} moves in {rogue_pol['rogue_ep_detect_intvl_sec']}s "
                    f">= {rogue_pol['rogue_ep_detect_mult']}); action={action_triggered}."
                )
            elif "loop" in ep_flags or (loop_pol["enabled"] and loop_moves >= loop_pol["loop_detect_mult"]):
                classification = "EP_LOOP_DETECTED"
                action_triggered = loop_pol["action"]
                reasons.append(
                    f"EP loop protection triggered ({loop_moves} moves in {loop_pol['loop_detect_intvl_sec']}s "
                    f">= {loop_pol['loop_detect_mult']}); action={action_triggered}."
                )
            elif ts_err and policy["require_monotonic_timestamps"]:
                classification = "TIMESTAMP_ANOMALY"
                reasons.append(ts_err)
            elif not moved:
                classification = "REFRESH_OR_GARP"
                reasons.append(f"Endpoint refreshed on existing attachment {location}.")
            elif move_type in {"vmotion", "garp"} or vmm_domain:
                classification = "CLEAN_VMOTION"
                reasons.append(
                    f"Clean VMM/GARP mobility from {prev_loc} to {location} "
                    f"({loop_moves}/{loop_pol['loop_detect_mult']} window moves)."
                )
            else:
                classification = "UNEXPECTED_PHYSICAL_MOVE"
                reasons.append(f"Non-VMM physical endpoint move from {prev_loc} to {location}.")

        if ts_err and ts_err not in reasons:
            reasons.append(ts_err)

        counts[classification] += 1
        event_results.append(
            {
                "event_id": event_id,
                "tenant": tenant,
                "vrf": vrf,
                "bd": bd,
                "epg": epg,
                "mac": mac,
                "ip": ip,
                "location": location,
                "timestamp": dt.isoformat().replace("+00:00", "Z") if dt else None,
                "classification": classification,
                "action_triggered": action_triggered,
                "reasons": reasons,
            }
        )

    critical_classes = {
        "DUPLICATE_IP_FLAP",
        "EP_LOOP_DETECTED",
        "ROGUE_EP_DETECTED",
        "CONTRADICTORY_EVENT",
    }
    has_critical = any(counts[c] > 0 for c in critical_classes)
    has_warn = (
        bool(timestamp_anomalies)
        or counts["UNEXPECTED_PHYSICAL_MOVE"] > 0
        or bool(policy_warnings)
    )

    if has_critical:
        status = "FAIL"
    elif has_warn:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-mac-movement",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "policy": policy,
        "summary": {
            "events_evaluated": len(event_results),
            "unique_endpoints_tracked": len(mac_state),
            "classifications": dict(sorted(counts.items())),
            "duplicate_ip_conflicts": [
                {"vrf": k[0], "bd": k[1], "ip": k[2], "macs": sorted(v)}
                for k, v in sorted(duplicate_ips_detected.items())
            ],
            "timestamp_anomalies_count": len(timestamp_anomalies),
            "policy_warnings": policy_warnings,
        },
        "timestamp_anomalies": timestamp_anomalies,
        "events": event_results,
    }


def _count_moves_in_window(
    moves: list[tuple[datetime | None, str, str]],
    current_dt: datetime | None,
    window_sec: int,
) -> int:
    if not moves:
        return 0
    if current_dt is None:
        return len(moves)
    count = 0
    for m_dt, _, _ in moves:
        if m_dt is None:
            continue
        delta = (current_dt - m_dt).total_seconds()
        if 0 <= delta <= window_sec:
            count += 1
    return count


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI Endpoint Mobility & Rogue EP Detector")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON EPM event fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = detect_ep_mobility(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
