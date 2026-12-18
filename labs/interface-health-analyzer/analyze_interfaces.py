#!/usr/bin/env python3
"""Multi-vendor interface health, optical DOM, error-delta, and LACP analyzer (stdlib only).

Evaluates operational interface snapshots across Cisco IOS-XE, Juniper Junos,
Arista EOS, Extreme Switch Engine (EXOS), and HPE Aruba AOS-CX. Supports both
normalized JSON telemetry and vendor-specific raw CLI counter/optics parsing.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

LOGGER = logging.getLogger("interface_health_analyzer")

SUPPORTED_VENDORS = frozenset({
    "cisco_iosxe",
    "juniper_junos",
    "arista_eos",
    "extreme_exos",
    "aruba_aoscx",
})

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

DEFAULT_DOM_THRESHOLDS: dict[str, float] = {
    "rx_crit_low": -14.0,
    "rx_warn_low": -10.5,
    "rx_warn_high": 2.0,
    "rx_crit_high": 4.5,
    "tx_crit_low": -9.5,
    "tx_warn_low": -7.5,
    "tx_warn_high": 3.0,
    "tx_crit_high": 5.5,
    "lane_imbalance_warn_db": 2.0,
    "lane_imbalance_crit_db": 4.0,
}


class InterfaceInputError(ValueError):
    """Raised when interface snapshot inputs fail schema or file checks."""


@dataclass(frozen=True)
class InterfaceFinding:
    """Single classified interface health finding."""

    severity: str
    category: str
    hostname: str
    vendor: str
    site: str
    interface: str
    metric: str
    observed: Any
    threshold: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class InterfaceHealthReport:
    """Aggregated multi-vendor interface health assessment."""

    snapshot_id: str
    collected_utc: str
    status: str
    devices_evaluated: int
    interfaces_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_vendor: dict[str, dict[str, int]]
    counts_by_category: dict[str, int]
    findings: list[InterfaceFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def parse_raw_cli_counters(vendor: str, raw_cli: str) -> dict[str, Any]:
    """Extract normalized interface telemetry from authentic multi-vendor CLI snippets."""
    parsed: dict[str, Any] = {}
    text = raw_cli.strip()
    if not text:
        return parsed

    # Link admin/oper state across vendors
    if m := re.search(r"line protocol is (up|down)", text, re.IGNORECASE):
        parsed["oper_state"] = m.group(1).lower()
    elif m := re.search(r"Physical link is (Up|Down)", text, re.IGNORECASE):
        parsed["oper_state"] = m.group(1).lower()
    elif m := re.search(r"Interface\s+\S+\s+is\s+(up|down)", text, re.IGNORECASE):
        parsed["oper_state"] = m.group(1).lower()

    if re.search(r"administratively down|Admin state:\s*Disabled", text, re.IGNORECASE):
        parsed["admin_state"] = "down"
        parsed["oper_state"] = "down"

    # Speed and duplex
    if m := re.search(r"(Full|Half)-duplex,\s*(\d+)\s*(Mb/s|Gb/s)", text, re.IGNORECASE):
        parsed["duplex"] = m.group(1).lower()
        val = int(m.group(2))
        parsed["actual_speed_mbps"] = val * 1000 if m.group(3).lower().startswith("g") else val
    elif m := re.search(r"Speed:\s*(\d+)\s*(Gbps|Mbps),\s*Duplex:\s*(Full|Half)", text, re.IGNORECASE):
        val = int(m.group(1))
        parsed["actual_speed_mbps"] = val * 1000 if m.group(2).lower().startswith("g") else val
        parsed["duplex"] = m.group(3).lower()

    # Counters
    counters: dict[str, int] = {}
    if m := re.search(r"(\d+)\s+CRC", text, re.IGNORECASE):
        counters["crc_errors"] = int(m.group(1))
    if m := re.search(r"(\d+)\s+input errors", text, re.IGNORECASE):
        counters["input_errors"] = int(m.group(1))
    if m := re.search(r"(\d+)\s+output errors", text, re.IGNORECASE):
        counters["output_errors"] = int(m.group(1))
    if m := re.search(r"(\d+)\s+total output drops|Output drops:\s*(\d+)", text, re.IGNORECASE):
        counters["out_discards"] = int(m.group(1) or m.group(2))
    if counters:
        parsed["curr_counters"] = counters

    # Optical Rx / Tx dBm (supports single-lane or multi-lane DOM lines)
    rx_vals = [float(x) for x in re.findall(r"Rx(?:\s+Power)?\s*[:=]\s*([-+]?\d+(?:\.\d+)?)\s*dBm", text, re.IGNORECASE)]
    tx_vals = [float(x) for x in re.findall(r"Tx(?:\s+Power)?\s*[:=]\s*([-+]?\d+(?:\.\d+)?)\s*dBm", text, re.IGNORECASE)]
    if rx_vals or tx_vals:
        count = max(len(rx_vals), len(tx_vals))
        lanes = []
        for idx in range(count):
            lane: dict[str, Any] = {"lane": idx}
            if idx < len(rx_vals):
                lane["rx_dbm"] = rx_vals[idx]
            if idx < len(tx_vals):
                lane["tx_dbm"] = tx_vals[idx]
            lanes.append(lane)
        parsed["dom"] = {"lanes": lanes}

    LOGGER.debug("Parsed raw CLI for vendor=%s -> keys=%s", vendor, sorted(parsed.keys()))
    return parsed


def _load_json_object(path: Path) -> dict[str, Any]:
    """Read and validate JSON root object."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise InterfaceInputError(f"Unable to read snapshot file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise InterfaceInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise InterfaceInputError("Snapshot root must be a JSON object.")
    return data


def load_snapshots(path: Path) -> dict[str, Any]:
    """Load and validate multi-vendor interface snapshots JSON."""
    data = _load_json_object(path)
    if "devices" not in data or not isinstance(data["devices"], list) or not data["devices"]:
        raise InterfaceInputError("Snapshot JSON must contain a non-empty 'devices' list.")

    seen_hosts: set[str] = set()
    for idx, dev in enumerate(data["devices"]):
        if not isinstance(dev, dict):
            raise InterfaceInputError(f"Device entry at index {idx} must be an object.")
        for req in ("hostname", "vendor", "site", "interfaces"):
            if req not in dev:
                raise InterfaceInputError(
                    f"Device '{dev.get('hostname', f'index:{idx}')}' missing required key '{req}'."
                )
        host = str(dev["hostname"]).strip()
        if not host:
            raise InterfaceInputError(f"Device at index {idx} has empty 'hostname'.")
        if host in seen_hosts:
            raise InterfaceInputError(f"Duplicate hostname '{host}' in snapshot.")
        seen_hosts.add(host)

        vendor = str(dev["vendor"]).strip()
        if vendor not in SUPPORTED_VENDORS:
            raise InterfaceInputError(
                f"Device '{host}' has unsupported vendor '{vendor}'. Expected one of {sorted(SUPPORTED_VENDORS)}."
            )
        if not isinstance(dev["interfaces"], list) or not dev["interfaces"]:
            raise InterfaceInputError(f"Device '{host}' must have a non-empty 'interfaces' list.")

        seen_ifaces: set[str] = set()
        for iface_idx, iface in enumerate(dev["interfaces"]):
            if not isinstance(iface, dict):
                raise InterfaceInputError(f"Device '{host}' interface at index {iface_idx} must be an object.")
            name = str(iface.get("name", "")).strip()
            if not name:
                raise InterfaceInputError(f"Device '{host}' interface at index {iface_idx} missing 'name'.")
            if name in seen_ifaces:
                raise InterfaceInputError(f"Device '{host}' contains duplicate interface '{name}'.")
            seen_ifaces.add(name)
            if "raw_cli" not in iface and ("admin_state" not in iface or "oper_state" not in iface):
                raise InterfaceInputError(
                    f"Device '{host}' interface '{name}' requires 'admin_state'/'oper_state' or 'raw_cli'."
                )
    return data


def _merge_raw_cli(vendor: str, iface: dict[str, Any]) -> dict[str, Any]:
    """Merge optional raw_cli parsed values beneath explicit structured fields."""
    if "raw_cli" not in iface or not isinstance(iface["raw_cli"], str):
        return iface
    parsed = parse_raw_cli_counters(vendor, iface["raw_cli"])
    merged = {**parsed, **iface}
    if "curr_counters" in parsed and "curr_counters" in iface:
        merged["curr_counters"] = {**parsed["curr_counters"], **iface["curr_counters"]}
    return merged


def _evaluate_link_speed_duplex(
    host: str,
    vendor: str,
    site: str,
    iface: dict[str, Any],
) -> list[InterfaceFinding]:
    """Evaluate admin/oper link status, duplex mismatch, and speed downshift."""
    findings: list[InterfaceFinding] = []
    name = str(iface["name"])
    admin_state = str(iface.get("admin_state", "up")).lower()
    oper_state = str(iface.get("oper_state", "up")).lower()
    expected_speed = iface.get("expected_speed_mbps")
    actual_speed = iface.get("actual_speed_mbps")
    duplex = str(iface.get("duplex", "full")).lower()

    if admin_state == "down":
        findings.append(
            InterfaceFinding(
                severity="INFO",
                category="LINK_STATE",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=name,
                metric="admin_state/oper_state",
                observed=f"{admin_state}/{oper_state}",
                threshold="up/up",
                message=f"Interface {name} is administratively shut down (operational state: {oper_state}).",
                remediation="Verify change ticket if port should remain decommissioned or run 'no shutdown'.",
            )
        )
        return findings

    if oper_state != "up":
        findings.append(
            InterfaceFinding(
                severity="CRITICAL",
                category="LINK_STATE",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=name,
                metric="oper_state",
                observed=oper_state,
                threshold="up",
                message=f"Interface {name} is admin-up but operationally {oper_state}.",
                remediation="Inspect physical patch, SFP/QSFP seating, peer port status, and DOM Rx power.",
            )
        )
        return findings

    if duplex == "half":
        findings.append(
            InterfaceFinding(
                severity="CRITICAL",
                category="DUPLEX_MISMATCH",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=name,
                metric="duplex",
                observed=duplex,
                threshold="full",
                message=f"Interface {name} negotiated half-duplex, risking late collisions and severe packet loss.",
                remediation="Align auto-negotiation or hardcode speed/duplex identically on both link peers.",
            )
        )

    if isinstance(expected_speed, (int, float)) and isinstance(actual_speed, (int, float)):
        if actual_speed < expected_speed:
            ratio = actual_speed / expected_speed if expected_speed > 0 else 0.0
            severity = "CRITICAL" if actual_speed <= 100 or ratio <= 0.25 else "WARN"
            findings.append(
                InterfaceFinding(
                    severity=severity,
                    category="SPEED_DOWNSHIFT",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric="actual_speed_mbps",
                    observed=actual_speed,
                    threshold=expected_speed,
                    message=(
                        f"Interface {name} downshifted to {actual_speed} Mbps "
                        f"(expected {expected_speed} Mbps)."
                    ),
                    remediation="Inspect Cat6A/fiber pairs, FEC mode, and transceiver speed capabilities.",
                )
            )
    return findings


def _evaluate_counters(
    host: str,
    vendor: str,
    site: str,
    iface: dict[str, Any],
) -> list[InterfaceFinding]:
    """Evaluate CRC, input/output error, discard, and carrier-flap deltas."""
    findings: list[InterfaceFinding] = []
    name = str(iface["name"])
    prev = iface.get("prev_counters") or {}
    curr = iface.get("curr_counters") or {}
    if not isinstance(curr, dict) or not curr:
        return findings

    counter_specs = [
        ("crc_errors", "CRC_ERRORS", 1, 10, "Inspect dirty fiber end-faces, bad patch cords, or failing optic."),
        ("input_errors", "INPUT_ERRORS", 1, 50, "Check physical L1 integrity, runt/giant MTU mismatches, and PCS errors."),
        ("output_errors", "OUTPUT_ERRORS", 1, 50, "Investigate egress PHY faults, underruns, or queue hardware drops."),
        ("out_discards", "EGRESS_DISCARDS", 100, 5000, "Inspect egress QoS buffer microbursts and oversubscription."),
        ("carrier_transitions", "LINK_FLAPS", 2, 10, "Stabilize flapping L1 link; verify debounce/hold-time and LACP timers."),
    ]

    for key, category, warn_delta, crit_delta, remediation in counter_specs:
        if key not in curr:
            continue
        c_val = int(curr[key])
        p_val = int(prev.get(key, c_val)) if isinstance(prev, dict) else c_val
        if c_val < p_val:
            findings.append(
                InterfaceFinding(
                    severity="INFO",
                    category="COUNTER_RESET",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric=key,
                    observed={"prev": p_val, "curr": c_val},
                    threshold="monotonic_increase",
                    message=f"Counter '{key}' on {name} decreased ({p_val} -> {c_val}); counters likely cleared.",
                    remediation="Re-baseline snapshot after scheduled counter clear.",
                )
            )
            continue

        delta = c_val - p_val
        if delta >= crit_delta:
            findings.append(
                InterfaceFinding(
                    severity="CRITICAL",
                    category=category,
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric=f"{key}_delta",
                    observed=delta,
                    threshold=crit_delta,
                    message=f"Interface {name} experienced critical {key} burst (+{delta} in interval; total {c_val}).",
                    remediation=remediation,
                )
            )
        elif delta >= warn_delta:
            findings.append(
                InterfaceFinding(
                    severity="WARN",
                    category=category,
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric=f"{key}_delta",
                    observed=delta,
                    threshold=warn_delta,
                    message=f"Interface {name} recorded incrementing {key} (+{delta} in interval; total {c_val}).",
                    remediation=remediation,
                )
            )
        elif key == "crc_errors" and delta == 0 and c_val > 0:
            findings.append(
                InterfaceFinding(
                    severity="INFO",
                    category="HISTORICAL_ERRORS",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric=key,
                    observed={"total": c_val, "delta": 0},
                    threshold=0,
                    message=f"Interface {name} holds {c_val} historical CRC errors with zero new increments.",
                    remediation="Monitor over next interval; clear counters during maintenance if desired.",
                )
            )
    return findings


def _evaluate_dom(
    host: str,
    vendor: str,
    site: str,
    iface: dict[str, Any],
) -> list[InterfaceFinding]:
    """Evaluate optical DOM Rx/Tx dBm thresholds and multi-lane imbalance."""
    findings: list[InterfaceFinding] = []
    name = str(iface["name"])
    dom = iface.get("dom")
    if not isinstance(dom, dict):
        return findings

    thresh = {**DEFAULT_DOM_THRESHOLDS, **(dom.get("thresholds") or {})}
    lanes = dom.get("lanes")
    if not lanes and ("rx_dbm" in dom or "tx_dbm" in dom):
        lanes = [{"lane": 0, "rx_dbm": dom.get("rx_dbm"), "tx_dbm": dom.get("tx_dbm")}]
    if not isinstance(lanes, list) or not lanes:
        return findings

    rx_values: list[float] = []
    tx_values: list[float] = []

    for lane in lanes:
        lane_id = lane.get("lane", 0)
        if lane.get("rx_dbm") is not None:
            rx = float(lane["rx_dbm"])
            rx_values.append(rx)
            if rx <= thresh["rx_crit_low"] or rx >= thresh["rx_crit_high"]:
                findings.append(
                    InterfaceFinding(
                        severity="CRITICAL",
                        category="DOM_RX_POWER",
                        hostname=host,
                        vendor=vendor,
                        site=site,
                        interface=name,
                        metric=f"lane_{lane_id}_rx_dbm",
                        observed=rx,
                        threshold=f"[{thresh['rx_crit_low']}, {thresh['rx_crit_high']}]",
                        message=f"Interface {name} lane {lane_id} Rx power {rx:.2f} dBm breached CRITICAL threshold.",
                        remediation="Clean/test fiber path, inspect patch attenuation, or swap transceiver.",
                    )
                )
            elif rx <= thresh["rx_warn_low"] or rx >= thresh["rx_warn_high"]:
                findings.append(
                    InterfaceFinding(
                        severity="WARN",
                        category="DOM_RX_POWER",
                        hostname=host,
                        vendor=vendor,
                        site=site,
                        interface=name,
                        metric=f"lane_{lane_id}_rx_dbm",
                        observed=rx,
                        threshold=f"[{thresh['rx_warn_low']}, {thresh['rx_warn_high']}]",
                        message=f"Interface {name} lane {lane_id} Rx power {rx:.2f} dBm entered WARN margin.",
                        remediation="Measure optical link budget with OTDR/light meter before degradation escalates.",
                    )
                )

        if lane.get("tx_dbm") is not None:
            tx = float(lane["tx_dbm"])
            tx_values.append(tx)
            if tx <= thresh["tx_crit_low"] or tx >= thresh["tx_crit_high"]:
                findings.append(
                    InterfaceFinding(
                        severity="CRITICAL",
                        category="DOM_TX_POWER",
                        hostname=host,
                        vendor=vendor,
                        site=site,
                        interface=name,
                        metric=f"lane_{lane_id}_tx_dbm",
                        observed=tx,
                        threshold=f"[{thresh['tx_crit_low']}, {thresh['tx_crit_high']}]",
                        message=f"Interface {name} lane {lane_id} Tx laser {tx:.2f} dBm breached CRITICAL threshold.",
                        remediation="Schedule optic RMA/replacement; laser bias degradation is imminent.",
                    )
                )
            elif tx <= thresh["tx_warn_low"] or tx >= thresh["tx_warn_high"]:
                findings.append(
                    InterfaceFinding(
                        severity="WARN",
                        category="DOM_TX_POWER",
                        hostname=host,
                        vendor=vendor,
                        site=site,
                        interface=name,
                        metric=f"lane_{lane_id}_tx_dbm",
                        observed=tx,
                        threshold=f"[{thresh['tx_warn_low']}, {thresh['tx_warn_high']}]",
                        message=f"Interface {name} lane {lane_id} Tx power {tx:.2f} dBm is in WARN range.",
                        remediation="Check transceiver temperature and laser bias current; keep spare optic ready.",
                    )
                )

    if len(rx_values) >= 2:
        rx_spread = round(max(rx_values) - min(rx_values), 2)
        if rx_spread >= thresh["lane_imbalance_crit_db"]:
            findings.append(
                InterfaceFinding(
                    severity="CRITICAL",
                    category="DOM_LANE_IMBALANCE",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric="rx_lane_spread_db",
                    observed=rx_spread,
                    threshold=thresh["lane_imbalance_crit_db"],
                    message=f"Interface {name} multi-lane Rx optical imbalance is {rx_spread:.2f} dB across {len(rx_values)} lanes.",
                    remediation="Inspect MPO/MTP trunk polarity, WDM mux lanes, or damaged multi-lane QSFP28 fiber strand.",
                )
            )
        elif rx_spread >= thresh["lane_imbalance_warn_db"]:
            findings.append(
                InterfaceFinding(
                    severity="WARN",
                    category="DOM_LANE_IMBALANCE",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    interface=name,
                    metric="rx_lane_spread_db",
                    observed=rx_spread,
                    threshold=thresh["lane_imbalance_warn_db"],
                    message=f"Interface {name} multi-lane Rx optical spread is {rx_spread:.2f} dB.",
                    remediation="Clean MPO connector or inspect individual mux channel attenuation.",
                )
            )
    return findings


def _evaluate_lacp(
    host: str,
    vendor: str,
    site: str,
    iface: dict[str, Any],
) -> list[InterfaceFinding]:
    """Evaluate LACP bundle member count, partner sync, and timer consistency."""
    findings: list[InterfaceFinding] = []
    name = str(iface["name"])
    lacp = iface.get("lacp")
    if not isinstance(lacp, dict):
        return findings

    bundle = str(lacp.get("bundle", name))
    expected = int(lacp.get("expected_members", 0))
    active = int(lacp.get("active_members", expected))
    min_links = int(lacp.get("min_links", 1))
    partner_sync = bool(lacp.get("partner_sync", True))
    member_states = lacp.get("member_states") or {}
    expected_rate = lacp.get("expected_rate")
    actual_rate = lacp.get("lacp_rate")

    if not partner_sync or any(str(st).lower() in {"suspended", "individual", "down", "standby-mismatch"} for st in member_states.values()):
        findings.append(
            InterfaceFinding(
                severity="CRITICAL",
                category="LACP_MISMATCH",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=bundle,
                metric="partner_sync/member_states",
                observed={"partner_sync": partner_sync, "member_states": member_states},
                threshold="partner_sync=True, all bundled/active",
                message=f"LACP bundle {bundle} has partner sync loss or suspended/individual member ports.",
                remediation="Verify peer LACP active mode, matching system-ID/MLAG configuration, and VLAN/MTU parity.",
            )
        )

    if expected > 0 and active < expected:
        severity = "CRITICAL" if active < min_links or active == 0 or active <= expected / 2 else "WARN"
        findings.append(
            InterfaceFinding(
                severity=severity,
                category="LACP_DEGRADED",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=bundle,
                metric="active_members",
                observed=active,
                threshold=expected,
                message=f"LACP bundle {bundle} operates at {active}/{expected} active members (min-links={min_links}).",
                remediation="Restore failed LAG member interface or validate peer port-channel membership.",
            )
        )

    if expected_rate and actual_rate and str(expected_rate).lower() != str(actual_rate).lower():
        findings.append(
            InterfaceFinding(
                severity="WARN",
                category="LACP_TIMER_MISMATCH",
                hostname=host,
                vendor=vendor,
                site=site,
                interface=bundle,
                metric="lacp_rate",
                observed=actual_rate,
                threshold=expected_rate,
                message=f"LACP bundle {bundle} uses timer rate '{actual_rate}' instead of policy '{expected_rate}'.",
                remediation="Align LACP fast/slow timers across both ends to ensure predictable sub-second failover.",
            )
        )
    return findings


def analyze_snapshots(data: dict[str, Any]) -> InterfaceHealthReport:
    """Evaluate all devices and interfaces and return aggregated InterfaceHealthReport."""
    findings: list[InterfaceFinding] = []
    devices = data["devices"]
    iface_count = 0
    vendor_counts: dict[str, Counter[str]] = {}

    for dev in devices:
        host = str(dev["hostname"])
        vendor = str(dev["vendor"])
        site = str(dev["site"])
        vendor_counts.setdefault(vendor, Counter())

        for raw_iface in dev["interfaces"]:
            iface_count += 1
            iface = _merge_raw_cli(vendor, raw_iface)
            dev_findings: list[InterfaceFinding] = []
            dev_findings.extend(_evaluate_link_speed_duplex(host, vendor, site, iface))
            dev_findings.extend(_evaluate_counters(host, vendor, site, iface))
            dev_findings.extend(_evaluate_dom(host, vendor, site, iface))
            dev_findings.extend(_evaluate_lacp(host, vendor, site, iface))

            for item in dev_findings:
                vendor_counts[vendor][item.severity] += 1
            findings.extend(dev_findings)

    findings.sort(
        key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.hostname, f.interface, f.category)
    )
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    elif sev_counts.get("INFO", 0) > 0:
        status = "INFO_ONLY"
    else:
        status = "HEALTHY"

    meta = data.get("metadata") or {}
    return InterfaceHealthReport(
        snapshot_id=str(meta.get("snapshot_id", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        devices_evaluated=len(devices),
        interfaces_evaluated=iface_count,
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_vendor={v: dict(c) for v, c in sorted(vendor_counts.items())},
        counts_by_category=dict(sorted(cat_counts.items())),
        findings=findings,
    )


def render_json(report: InterfaceHealthReport) -> str:
    """Serialize report to deterministic JSON."""
    payload = asdict(report)
    return json.dumps(payload, indent=2)


def render_markdown(report: InterfaceHealthReport) -> str:
    """Render concise operator Markdown summary and findings table."""
    lines = [
        f"# Multi-Vendor Interface Health Report (`{report.snapshot_id}`)",
        "",
        f"- **Overall Status:** `{report.status}`",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Devices Evaluated:** {report.devices_evaluated} | **Interfaces Evaluated:** {report.interfaces_evaluated}",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
    ]
    if not report.findings:
        lines.append("All evaluated multi-vendor interfaces are healthy with zero anomalies.")
        return "\n".join(lines)

    lines.extend([
        "## Findings",
        "",
        "| Severity | Host | Vendor | Interface | Category | Observed | Threshold | Message |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ])
    for item in report.findings:
        obs = json.dumps(item.observed) if isinstance(item.observed, (dict, list)) else str(item.observed)
        thr = json.dumps(item.threshold) if isinstance(item.threshold, (dict, list)) else str(item.threshold)
        lines.append(
            f"| `{item.severity}` | `{item.hostname}` | `{item.vendor}` | `{item.interface}` | "
            f"`{item.category}` | `{obs}` | `{thr}` | {item.message} |"
        )
    lines.extend([
        "",
        "## Pre-Remediation Guardrail",
        "",
        "> Verify change control and LACP/IGP backup paths (`show lacp neighbor`, `show isis/ospf neighbor`) before bouncing optical transceivers or changing speed/duplex.",
    ])
    return "\n".join(lines)


def should_fail(report: InterfaceHealthReport, fail_on: str) -> bool:
    """Determine whether exit code 2 should trigger based on --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Analyze multi-vendor interface health, DOM optics, error deltas, and LACP status."
    )
    parser.add_argument(
        "--snapshots",
        type=Path,
        default=base_dir / "interface_snapshots.json",
        help="Path to interface_snapshots.json (default: bundled synthetic fixture).",
    )
    parser.add_argument(
        "--format",
        choices=("json", "md"),
        default="md",
        help="Output format (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
        default="critical",
        help="Minimum severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        "--output",
        dest="out",
        type=Path,
        help="Optional output file path (writes stdout if omitted).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured stderr log level (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        data = load_snapshots(args.snapshots)
    except InterfaceInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = analyze_snapshots(data)
    LOGGER.info(
        "Evaluated %d devices (%d interfaces) -> status=%s findings=%d",
        report.devices_evaluated,
        report.interfaces_evaluated,
        report.status,
        len(report.findings),
    )

    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Unable to write output '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
