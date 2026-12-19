#!/usr/bin/env python3
"""Cisco Catalyst 9800 AP Join Failure Log Analyzer (Synthetic Triage Lab).

Offline stdlib-only parser categorizing synthetic C9800 / CAPWAP join failure
events (DHCP Option 43, DNS, CAPWAP UDP 5246/5247, DTLS, certificate/NTP trust,
image download, regulatory country mismatch, license/capacity, policy tags).

NOTE: All sample log signatures are synthetic/simulated for learning and are
NOT live hardware captures.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

# Ordered rules: specific upstream causes before generic downstream symptoms.
RULES: list[tuple[str, int, str, re.Pattern[str], list[str]]] = [
    (
        "CERTIFICATE_TRUST",
        10,
        "HIGH",
        re.compile(r"(cert(ificate)?\s+(expir|invalid|not\s+yet\s+valid|verify\s+fail|untrusted)|mic\s+cert|ssc\s+cert|x509|ntp\s+drift|clock\s+skew|trustpoint)", re.I),
        ["show crypto pki certificates", "show clock", "show wireless dtls connections"],
    ),
    (
        "DHCP_OPTION43",
        20,
        "HIGH",
        re.compile(r"(option\s*43|opt43|vendor[- ]specific\s+info|dhcp.*wlc\s+ip.*invalid|missing\s+controller\s+ip\s+from\s+dhcp)", re.I),
        ["show ip dhcp snooping binding", "verify DHCP scope Option 43 TLV (f104.<hex-ip> / f108...)"],
    ),
    (
        "DNS_DISCOVERY",
        30,
        "HIGH",
        re.compile(r"(cisco-capwap-controller|dns\s+resolv.*fail|could\s+not\s+resolve\s+controller|nxdomain)", re.I),
        ["verify A record for CISCO-CAPWAP-CONTROLLER.<domain>", "show ip dns view"],
    ),
    (
        "REGULATORY_COUNTRY",
        40,
        "HIGH",
        re.compile(r"(country\s+code\s+mismatch|regulatory\s+domain.*not\s+supported|unsupported\s+country|invalid\s+reg[- ]?domain)", re.I),
        ["show wireless country configured", "show ap summary"],
    ),
    (
        "LICENSE_OR_CAPACITY",
        50,
        "CRITICAL",
        re.compile(r"(max\s+ap\s+count|ap\s+limit\s+reached|license\s+(exhausted|insufficient)|controller\s+at\s+capacity)", re.I),
        ["show license summary", "show wireless summary"],
    ),
    (
        "IMAGE_DOWNLOAD",
        60,
        "HIGH",
        re.compile(r"(image\s+download\s+fail|capwap\s+image.*fail|tftp.*timeout|checksum\s+mismatch|hash\s+mismatch|insufficient\s+flash|version\s+mismatch)", re.I),
        ["show ap image", "show wireless fabric ap upgrade summary"],
    ),
    (
        "DTLS_HANDSHAKE",
        70,
        "HIGH",
        re.compile(r"(dtls\s+(handshake\s+fail|timeout|alert|abort|session\s+fail)|cipher\s+mismatch|tls\s+alert)", re.I),
        ["show wireless dtls connections", "show logging profile wireless filter mac <ap-mac>"],
    ),
    (
        "CAPWAP_REACHABILITY",
        80,
        "HIGH",
        re.compile(r"(capwap.*(timeout|unreachable|no\s+discovery\s+response|udp\s*524[67]|mtu\s+frag)|discovery\s+request\s+timed\s+out|join\s+request\s+retrans)", re.I),
        ["verify firewall permits UDP 5246/5247 & ICMP/PMTUD", "show wireless capwap statistics"],
    ),
    (
        "POLICY_TAG_UNASSIGNED",
        90,
        "MEDIUM",
        re.compile(r"(policy\s+tag.*(not\s+found|unassigned|default)|missing\s+site\s+tag|rf\s+tag.*default)", re.I),
        ["show ap tag summary", "show wireless tag policy summary"],
    ),
]

JOIN_SUCCESS_RE = re.compile(r"(ap\s+joined|capwap\s+state\s*:\s*run|state\s+transition.*->\s*run)", re.I)
RAW_LINE_RE = re.compile(
    r"^(?P<ts>\S+)\s+.*?(?:AP[:=]\s*(?P<ap>[\w.-]+))?\s*(?:MAC[:=]\s*(?P<mac>[0-9a-fA-F:.\-]{12,17}))?\s*[:\-]?\s*(?P<msg>.+)$"
)


def _classify_message(message: str) -> tuple[str, int, str, list[str]]:
    if JOIN_SUCCESS_RE.search(message):
        return "JOIN_RECOVERED", 999, "INFO", []
    for category, precedence, severity, pattern, checks in RULES:
        if pattern.search(message):
            return category, precedence, severity, checks
    return "UNKNOWN_UNCLASSIFIED", 500, "MEDIUM", ["inspect full AP console / C9800 RA trace for unrecognized signature"]


def _normalize_entries(payload: dict[str, Any]) -> list[dict[str, Any]]:
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")

    has_logs = "logs" in payload
    has_raw = "raw_lines" in payload
    if not has_logs and not has_raw:
        raise ValueError("payload must contain 'logs' or 'raw_lines'")

    entries: list[dict[str, Any]] = []

    if has_logs:
        logs = payload["logs"]
        if not isinstance(logs, list):
            raise ValueError("'logs' must be a list")
        for idx, item in enumerate(logs):
            if not isinstance(item, dict):
                raise ValueError(f"logs[{idx}] must be a JSON object")
            msg = item.get("message")
            if not isinstance(msg, str) or not msg.strip():
                raise ValueError(f"logs[{idx}] must contain non-empty string 'message'")
            ts = str(item.get("timestamp") or "").strip()
            if not ts:
                raise ValueError(f"logs[{idx}] missing 'timestamp'")
            ap_name = str(item.get("ap_name") or "").strip() or None
            ap_mac = str(item.get("ap_mac") or "").strip().lower() or None
            entries.append({
                "timestamp": ts,
                "ap_key": ap_name or ap_mac or "UNKNOWN-AP",
                "ap_name": ap_name,
                "ap_mac": ap_mac,
                "message": msg.strip(),
            })

    if has_raw:
        raw_lines = payload["raw_lines"]
        if not isinstance(raw_lines, list):
            raise ValueError("'raw_lines' must be a list")
        for idx, line in enumerate(raw_lines):
            if not isinstance(line, str) or not line.strip():
                raise ValueError(f"raw_lines[{idx}] must be a non-empty string")
            m = RAW_LINE_RE.match(line.strip())
            if m:
                ts = m.group("ts")
                ap_name = m.group("ap")
                ap_mac = m.group("mac").lower() if m.group("mac") else None
                msg = m.group("msg").strip()
            else:
                ts = f"line-{idx + 1}"
                ap_name = None
                ap_mac = None
                msg = line.strip()
            entries.append({
                "timestamp": ts,
                "ap_key": ap_name or ap_mac or "UNKNOWN-AP",
                "ap_name": ap_name,
                "ap_mac": ap_mac,
                "message": msg,
            })

    return entries


def analyze_ap_join_logs(payload: dict[str, Any]) -> dict[str, Any]:
    entries = _normalize_entries(payload)

    category_counts: dict[str, int] = defaultdict(int)
    per_ap: dict[str, list[dict[str, Any]]] = defaultdict(list)

    classified_events: list[dict[str, Any]] = []
    for entry in entries:
        category, precedence, severity, checks = _classify_message(entry["message"])
        category_counts[category] += 1
        rec = {
            **entry,
            "category": category,
            "precedence": precedence,
            "severity": severity,
            "recommended_checks": checks,
        }
        classified_events.append(rec)
        per_ap[entry["ap_key"]].append(rec)

    ap_summaries: list[dict[str, Any]] = []
    failing_aps = 0
    for ap_key, evs in sorted(per_ap.items()):
        ordered = sorted(evs, key=lambda x: x["timestamp"])
        non_info = [e for e in ordered if e["category"] != "JOIN_RECOVERED"]
        recovered = any(e["category"] == "JOIN_RECOVERED" for e in ordered)
        last_is_recovered = ordered[-1]["category"] == "JOIN_RECOVERED"

        if non_info:
            root = min(non_info, key=lambda x: x["precedence"])
            primary_cause = root["category"]
            primary_severity = root["severity"]
            checks = root["recommended_checks"]
            if not last_is_recovered:
                failing_aps += 1
        else:
            primary_cause = "NONE"
            primary_severity = "INFO"
            checks = []

        ap_summaries.append({
            "ap_key": ap_key,
            "event_count": len(ordered),
            "first_seen": ordered[0]["timestamp"],
            "last_seen": ordered[-1]["timestamp"],
            "primary_root_cause": primary_cause,
            "severity": primary_severity,
            "recovered": recovered and last_is_recovered,
            "observed_categories": sorted({e["category"] for e in ordered}),
            "recommended_checks": checks,
        })

    unclassified_count = category_counts.get("UNKNOWN_UNCLASSIFIED", 0)
    actionable_count = failing_aps + unclassified_count

    return {
        "disclaimer": "Synthetic C9800/CAPWAP log triage rules only; recommended commands are read-only operator checks.",
        "summary": {
            "total_events": len(classified_events),
            "ap_count": len(ap_summaries),
            "failing_ap_count": failing_aps,
            "unclassified_event_count": unclassified_count,
            "actionable_count": actionable_count,
            "category_counts": dict(sorted(category_counts.items())),
        },
        "ap_summaries": ap_summaries,
        "events": classified_events,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Synthetic C9800 AP Join Log Analyzer")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_ap_join_logs(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["actionable_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
