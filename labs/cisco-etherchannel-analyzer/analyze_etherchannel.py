#!/usr/bin/env python3
"""Multi-Vendor & Catalyst EtherChannel / LACP Health Analyzer (stdlib only).

Evaluates JSON EtherChannel/LAG topologies OR raw Cisco IOS-XE
`show etherchannel summary` and `show lacp neighbor` CLI captures.
Detects static `mode on` danger, `(s)` suspended / `(I)` standalone / `(D)` down
flags, conflicting Partner System IDs (SVL/vPC/MLAG split-brain indicator),
asymmetric SW1/SW2 MEC member counts, insufficient `lacp min-links`,
cross-tier `src-dst-ip` hash polarization, non-power-of-2 RBH skew, and
active vs maximum bundle capacity.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import json
import logging
import math
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("cisco_etherchannel_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
COARSE_HASH_ALGOS = frozenset({"src-dst-ip", "src-ip", "dst-ip", "src-mac", "dst-mac", "src-dst-mac"})

SUMMARY_ROW_RE = re.compile(
    r"^\s*(\d+)\s+(Po\d+)\(([A-Za-z]+)\)\s+(LACP|PAgP|-)\s*(.*?)\s*$",
    re.IGNORECASE,
)
PORT_TOKEN_RE = re.compile(r"([A-Za-z0-9/.\-:]+)\(([A-Za-z])\)")
LACP_GROUP_RE = re.compile(r"^\s*Channel\s+group\s+(\d+)\s+neighbors", re.IGNORECASE)
LACP_NEIGHBOR_RE = re.compile(
    r"^\s*([A-Za-z0-9/.\-:]+)\s+([SPFA]{1,4})\s+(\d+)\s+"
    r"([0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4})\s+"
    r"(\S+)\s+(0x[0-9a-fA-F]+)\s+(0x[0-9a-fA-F]+)\s+(0x[0-9a-fA-F]+)\s+(0x[0-9a-fA-F]+)\s*$",
    re.IGNORECASE,
)
LB_CONFIG_RE = re.compile(
    r"(src-dst-mixed-ip-port|src-dst-ip-l4port|src-dst-ip|src-dst-mac|src-ip|dst-ip|src-mac|dst-mac)",
    re.IGNORECASE,
)


class EtherChannelInputError(ValueError):
    """Raised when EtherChannel input file, JSON schema, or raw CLI text is invalid."""


@dataclass(frozen=True)
class EtherChannelFinding:
    """Single EtherChannel / LACP health or design finding."""

    severity: str
    category: str
    device: str
    port_channel: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class BundleSummary:
    """Per-Port-Channel capacity and health summary."""

    device: str
    vendor: str
    tier: str
    port_channel: str
    protocol: str
    status: str
    active_members: int
    configured_members: int
    active_capacity_gbps: float
    max_capacity_gbps: float
    capacity_pct: float
    partner_system_ids: list[str]
    mec_leg_counts: dict[str, int]


@dataclass(frozen=True)
class EtherChannelReport:
    """Aggregated EtherChannel health report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    devices_evaluated: int
    bundles_evaluated: int
    total_active_gbps: float
    total_max_gbps: float
    overall_capacity_pct: float
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    bundle_summaries: list[BundleSummary]
    findings: list[EtherChannelFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _infer_speed_gbps(iface: str, default: float = 10.0) -> float:
    upper = iface.upper()
    if upper.startswith(("FHG", "FOURHUNDRED")):
        return 400.0
    if upper.startswith(("HU", "HUNDRED")):
        return 100.0
    if upper.startswith(("FO", "FORTY")):
        return 40.0
    if upper.startswith(("TWE", "TWENTYFIVE")):
        return 25.0
    if upper.startswith(("TE", "TEN")):
        return 10.0
    if upper.startswith(("GI", "GIGABIT")):
        return 1.0
    return default


def _infer_chassis_id(iface: str) -> str | None:
    m = re.match(r"^[A-Za-z\-]+(\d+)/\d+/", iface)
    if m:
        return f"SW{m.group(1)}"
    return None


def parse_iosxe_etherchannel_cli(
    raw_text: str,
    hostname: str = "cli-switch",
    tier: str = "distribution",
) -> dict[str, Any]:
    """Parse raw IOS-XE `show etherchannel summary`, `show lacp neighbor`, and load-balance output."""
    if not raw_text.strip():
        raise EtherChannelInputError("Raw IOS-XE EtherChannel CLI text is empty.")

    bundles: dict[int, dict[str, Any]] = {}
    current_group_summary: int | None = None
    current_lacp_group: int | None = None
    lacp_neighbors: dict[int, dict[str, dict[str, Any]]] = defaultdict(dict)
    load_balance: str | None = None
    detected_host = hostname

    lines = raw_text.splitlines()
    for line in lines:
        if hm := re.match(r"^\s*([A-Za-z0-9_.\-]+)#show\s+", line):
            detected_host = hm.group(1)

        if "load-balancing" in line.lower() or "load-balance" in line.lower():
            if lbm := LB_CONFIG_RE.search(line):
                load_balance = lbm.group(1).lower()
            continue
        if load_balance is None and line.strip().lower() in COARSE_HASH_ALGOS | {"src-dst-mixed-ip-port", "src-dst-ip-l4port"}:
            load_balance = line.strip().lower()
            continue

        if gm := LACP_GROUP_RE.match(line):
            current_lacp_group = int(gm.group(1))
            current_group_summary = None
            continue

        if nm := LACP_NEIGHBOR_RE.match(line):
            if current_lacp_group is None:
                continue
            port, flags, prio, dev_id, age, admin_k, oper_k, pnum, pstate = nm.groups()
            lacp_neighbors[current_lacp_group][port] = {
                "flags": flags.upper(),
                "partner_priority": int(prio),
                "partner_system_id": dev_id.lower(),
                "partner_oper_key": oper_k.lower(),
                "port_state": pstate.lower(),
            }
            continue

        if sm := SUMMARY_ROW_RE.match(line):
            grp_id = int(sm.group(1))
            po_name = sm.group(2)
            po_flags = sm.group(3).upper()
            proto_raw = sm.group(4).strip().upper()
            ports_str = sm.group(5)
            proto = "on" if proto_raw == "-" else proto_raw.lower()

            members = []
            for p_name, p_flag in PORT_TOKEN_RE.findall(ports_str):
                members.append({
                    "interface": p_name,
                    "flag": p_flag,
                    "speed_gbps": _infer_speed_gbps(p_name),
                    "chassis_id": _infer_chassis_id(p_name),
                })

            bundles[grp_id] = {
                "group_id": grp_id,
                "port_channel": po_name,
                "po_flags": po_flags,
                "protocol": proto,
                "members": members,
            }
            current_group_summary = grp_id
            continue

        # Handle wrapped continuation lines in `show etherchannel summary`
        if current_group_summary is not None and line.startswith((" ", "\t")) and "(" in line:
            tokens = PORT_TOKEN_RE.findall(line)
            if tokens and all(f in {"P", "s", "I", "D", "H", "w", "u", "f", "M", "d"} for _, f in tokens):
                for p_name, p_flag in tokens:
                    bundles[current_group_summary]["members"].append({
                        "interface": p_name,
                        "flag": p_flag,
                        "speed_gbps": _infer_speed_gbps(p_name),
                        "chassis_id": _infer_chassis_id(p_name),
                    })
                continue
        if not line.strip():
            current_group_summary = None

    if not bundles:
        raise EtherChannelInputError(
            "Unrecognized IOS-XE EtherChannel CLI text; expected `show etherchannel summary` rows."
        )

    # Merge LACP neighbor metadata onto members
    for grp_id, b in bundles.items():
        nbr_map = lacp_neighbors.get(grp_id, {})
        for m in b["members"]:
            nbr = nbr_map.get(m["interface"])
            if nbr:
                m.update(nbr)

    return {
        "hostname": detected_host,
        "vendor": "cisco_iosxe",
        "tier": tier,
        "source_format": "raw_cli",
        "load_balance": load_balance or "src-dst-mixed-ip-port",
        "port_channels": [bundles[k] for k in sorted(bundles)],
    }


def _validate_device(dev: dict[str, Any], idx: int) -> dict[str, Any]:
    if not isinstance(dev, dict):
        raise EtherChannelInputError(f"Device at index {idx} must be a JSON object.")
    host = str(dev.get("hostname", "")).strip()
    if not host:
        raise EtherChannelInputError(f"Device at index {idx} missing non-empty 'hostname'.")

    if "raw_cli" in dev:
        if not isinstance(dev["raw_cli"], str):
            raise EtherChannelInputError(f"Device '{host}' field 'raw_cli' must be a string.")
        parsed = parse_iosxe_etherchannel_cli(
            dev["raw_cli"],
            hostname=host,
            tier=str(dev.get("tier", "distribution")),
        )
        if dev.get("load_balance"):
            parsed["load_balance"] = str(dev["load_balance"]).lower()
        return parsed

    pcs = dev.get("port_channels")
    if not isinstance(pcs, list) or not pcs:
        raise EtherChannelInputError(f"Device '{host}' must contain a non-empty 'port_channels' list.")

    for pc in pcs:
        if not isinstance(pc, dict) or not str(pc.get("port_channel", "")).strip():
            raise EtherChannelInputError(f"Device '{host}' Port-Channel missing 'port_channel' name.")
        if not isinstance(pc.get("members"), list) or not pc["members"]:
            raise EtherChannelInputError(f"Device '{host}/{pc['port_channel']}' missing non-empty 'members' list.")
        for m in pc["members"]:
            if not isinstance(m, dict) or "interface" not in m or "flag" not in m:
                raise EtherChannelInputError(
                    f"Device '{host}/{pc['port_channel']}' member missing 'interface' or 'flag'."
                )
            try:
                float(m.get("speed_gbps", 10.0))
            except (TypeError, ValueError) as exc:
                raise EtherChannelInputError(
                    f"Device '{host}/{pc['port_channel']}' member '{m['interface']}' has non-numeric speed_gbps."
                ) from exc

    normalized = dict(dev)
    normalized.setdefault("vendor", "cisco_iosxe")
    normalized.setdefault("tier", "distribution")
    normalized.setdefault("source_format", "json")
    return normalized


def load_input(path: Path) -> dict[str, Any]:
    """Load JSON inventory or raw IOS-XE EtherChannel CLI text fixture."""
    try:
        raw_text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise EtherChannelInputError(f"Unable to read '{path}': {exc}") from exc

    stripped = raw_text.lstrip()
    if not stripped:
        raise EtherChannelInputError(f"Input file '{path}' is empty.")

    if stripped.startswith("{") or stripped.startswith("["):
        try:
            doc = json.loads(raw_text)
        except json.JSONDecodeError as exc:
            raise EtherChannelInputError(f"Malformed JSON in '{path}': {exc}") from exc

        if isinstance(doc, list):
            devs_raw = doc
            meta: dict[str, Any] = {}
        elif isinstance(doc, dict):
            meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
            if "devices" in doc:
                if not isinstance(doc["devices"], list) or not doc["devices"]:
                    raise EtherChannelInputError("JSON key 'devices' must be a non-empty list.")
                devs_raw = doc["devices"]
            elif "port_channels" in doc or "raw_cli" in doc:
                devs_raw = [doc]
            else:
                raise EtherChannelInputError("JSON root must contain 'devices', 'port_channels', or 'raw_cli'.")
        else:
            raise EtherChannelInputError("JSON root must be an object or array.")

        devices = [_validate_device(d, idx) for idx, d in enumerate(devs_raw)]
        return {"metadata": meta, "devices": devices}

    parsed = parse_iosxe_etherchannel_cli(raw_text, hostname=path.stem)
    return {
        "metadata": {"site": "cli-capture", "collected_utc": "offline-fixture"},
        "devices": [parsed],
    }


def _evaluate_bundle(dev: dict[str, Any], pc: dict[str, Any]) -> tuple[BundleSummary, list[EtherChannelFinding]]:
    findings: list[EtherChannelFinding] = []
    host = str(dev["hostname"])
    vendor = str(dev.get("vendor", "cisco_iosxe"))
    tier = str(dev.get("tier", "distribution"))
    po_name = str(pc["port_channel"])
    po_flags = str(pc.get("po_flags", "SU")).upper()
    protocol = str(pc.get("protocol", "lacp")).lower()
    members: list[dict[str, Any]] = pc["members"]
    min_links = pc.get("lacp_min_links")

    # 1. Static mode on danger
    if protocol in {"on", "static", "-"}:
        findings.append(
            EtherChannelFinding(
                severity="CRITICAL",
                category="STATIC_MODE_ON_DANGER",
                device=host,
                port_channel=po_name,
                subject="protocol",
                observed="mode on (static)",
                expected="LACP (active/passive)",
                message=f"{po_name} runs static EtherChannel `mode on` with zero peer negotiation; miswiring causes silent blackholes or L2 loops.",
                remediation="Migrate both sides to LACP (`channel-group <id> mode active`).",
            )
        )

    # 2. Member flags & capacity
    active_members = 0
    active_gbps = 0.0
    max_gbps = 0.0
    partner_ids: set[str] = set()
    partner_keys: set[str] = set()
    mec_active_by_leg: dict[str, int] = defaultdict(int)
    mec_total_by_leg: dict[str, int] = defaultdict(int)

    for m in members:
        iface = str(m["interface"])
        flag = str(m["flag"]).strip()
        speed = float(m.get("speed_gbps", _infer_speed_gbps(iface)))
        max_gbps += speed
        chassis = str(m.get("chassis_id") or _infer_chassis_id(iface) or "").strip()
        if chassis:
            mec_total_by_leg[chassis] += 1

        if flag == "P":
            active_members += 1
            active_gbps += speed
            if chassis:
                mec_active_by_leg[chassis] += 1
        elif flag == "s":
            findings.append(
                EtherChannelFinding(
                    severity="CRITICAL",
                    category="MEMBER_SUSPENDED",
                    device=host,
                    port_channel=po_name,
                    subject=iface,
                    observed="(s) suspended",
                    expected="(P) bundled",
                    message=f"Member {iface} in {po_name} is `(s)` suspended (missing LACP PDUs or attribute mismatch).",
                    remediation="Run `show lacp neighbor` and verify peer runs LACP with matching speed/duplex/VLANs.",
                )
            )
        elif flag == "I":
            findings.append(
                EtherChannelFinding(
                    severity="CRITICAL",
                    category="MEMBER_STANDALONE",
                    device=host,
                    port_channel=po_name,
                    subject=iface,
                    observed="(I) stand-alone",
                    expected="(P) bundled",
                    message=f"Member {iface} in {po_name} reverted to `(I)` stand-alone (peer likely misconfigured as `mode on` or unbundled).",
                    remediation="Verify remote peer LACP configuration; do not leave `(I)` trunks forwarding independently.",
                )
            )
        elif flag in {"M", "u", "f"}:
            findings.append(
                EtherChannelFinding(
                    severity="CRITICAL",
                    category="MEMBER_AGGREGATION_FAULT",
                    device=host,
                    port_channel=po_name,
                    subject=iface,
                    observed=f"({flag})",
                    expected="(P) bundled",
                    message=f"Member {iface} in {po_name} failed aggregation with flag `({flag})`.",
                    remediation="Inspect `show etherchannel detail` for min-links, MTU, or trunk attribute mismatch.",
                )
            )
        elif flag == "D":
            # Severity upgraded below if Po is down or min-links violated
            findings.append(
                EtherChannelFinding(
                    severity="WARN",
                    category="MEMBER_PORT_DOWN",
                    device=host,
                    port_channel=po_name,
                    subject=iface,
                    observed="(D) down",
                    expected="(P) bundled",
                    message=f"Member {iface} in {po_name} is `(D)` down, reducing bundle capacity.",
                    remediation="Check physical link, DOM Rx/Tx power, and peer transceiver state.",
                )
            )
        elif flag == "w":
            findings.append(
                EtherChannelFinding(
                    severity="WARN",
                    category="MEMBER_WAITING",
                    device=host,
                    port_channel=po_name,
                    subject=iface,
                    observed="(w) waiting",
                    expected="(P) bundled",
                    message=f"Member {iface} in {po_name} is stuck in `(w)` waiting state.",
                    remediation="Inspect LACP negotiation state via `show lacp internal`.",
                )
            )
        elif flag == "H":
            if len(members) <= 8:
                findings.append(
                    EtherChannelFinding(
                        severity="WARN",
                        category="UNEXPECTED_HOT_STANDBY",
                        device=host,
                        port_channel=po_name,
                        subject=iface,
                        observed="(H) hot-standby",
                        expected="(P) bundled",
                        message=f"Member {iface} is `(H)` hot-standby despite <= 8 configured members (check `lacp max-bundle` or peer priority).",
                        remediation="Check `lacp max-bundle` and `show lacp internal`.",
                    )
                )

        pid = str(m.get("partner_system_id", "")).strip().lower()
        if pid and pid not in {"0000.0000.0000", "none"}:
            partner_ids.add(pid)
        pkey = str(m.get("partner_oper_key", "")).strip().lower()
        if pkey and pkey not in {"0x0", "0"}:
            partner_keys.add(pkey)

    if "D" in po_flags or active_members == 0:
        findings.append(
            EtherChannelFinding(
                severity="CRITICAL",
                category="PORT_CHANNEL_DOWN",
                device=host,
                port_channel=po_name,
                subject=po_name,
                observed=f"flags=({po_flags}), active={active_members}",
                expected="In Use (U) with >= 1 active member",
                message=f"Port-Channel {po_name} is DOWN (0 bundled members / flags `{po_flags}`).",
                remediation="Investigate physical ports, LACP partner state, and min-links thresholds.",
            )
        )

    # 3. Conflicting Partner System IDs (split-brain SVL / vPC / MLAG indicator)
    if len(partner_ids) > 1:
        findings.append(
            EtherChannelFinding(
                severity="CRITICAL",
                category="CONFLICTING_PARTNER_SYSTEM_ID",
                device=host,
                port_channel=po_name,
                subject="lacp-partner-dev-id",
                observed=sorted(partner_ids),
                expected="1 identical Partner System ID",
                message=(
                    f"{po_name} receives conflicting LACP Partner System IDs {sorted(partner_ids)} — "
                    f"classic indicator of SVL/vPC/MLAG split-brain or miswired links to independent switches!"
                ),
                remediation="Immediately verify upstream SVL/vPC/MLAG control plane and physical port cabling.",
            )
        )

    if len(partner_keys) > 1:
        findings.append(
            EtherChannelFinding(
                severity="CRITICAL",
                category="PARTNER_OPER_KEY_MISMATCH",
                device=host,
                port_channel=po_name,
                subject="lacp-partner-oper-key",
                observed=sorted(partner_keys),
                expected="1 identical Partner Oper Key",
                message=f"{po_name} sees differing LACP Partner Oper Keys {sorted(partner_keys)} across members.",
                remediation="Verify all remote ports belong to the same Port-Channel/LAG.",
            )
        )

    # 4. Asymmetrical member count across SW1/SW2 MEC legs
    is_mec = bool(pc.get("is_mec", len(mec_total_by_leg) >= 2))
    if is_mec and len(mec_total_by_leg) >= 2:
        legs = sorted(mec_total_by_leg.keys())
        leg_active = {leg: mec_active_by_leg.get(leg, 0) for leg in legs}
        counts = list(leg_active.values())
        if any(c == 0 for c in counts) and any(c > 0 for c in counts):
            findings.append(
                EtherChannelFinding(
                    severity="CRITICAL",
                    category="MEC_SINGLE_LEG_ACTIVE",
                    device=host,
                    port_channel=po_name,
                    subject="mec-symmetry",
                    observed=leg_active,
                    expected="Active members on both chassis legs",
                    message=f"MEC bundle {po_name} lost all active members on one chassis leg ({leg_active}), forcing 100% traffic across SVL/ISL.",
                    remediation="Restore down/suspended leg members to re-establish local chassis forwarding.",
                )
            )
        elif len(set(counts)) > 1:
            findings.append(
                EtherChannelFinding(
                    severity="WARN",
                    category="ASYMMETRIC_MEC_MEMBERS",
                    device=host,
                    port_channel=po_name,
                    subject="mec-symmetry",
                    observed=leg_active,
                    expected="Equal active counts per chassis leg",
                    message=f"MEC bundle {po_name} has asymmetrical active member counts across legs ({leg_active}).",
                    remediation="Verify per-chassis member health so local forwarding stays balanced.",
                )
            )

    # 5. Insufficient lacp min-links
    if protocol == "lacp" and len(members) >= 2:
        if min_links is not None:
            min_links_int = int(min_links)
            if active_members < min_links_int:
                findings.append(
                    EtherChannelFinding(
                        severity="CRITICAL",
                        category="BELOW_LACP_MIN_LINKS",
                        device=host,
                        port_channel=po_name,
                        subject="lacp-min-links",
                        observed=f"active={active_members} < min-links={min_links_int}",
                        expected=f">= {min_links_int} active",
                        message=f"{po_name} active members ({active_members}) fell below `lacp min-links {min_links_int}`.",
                        remediation="Restore failed members or evaluate traffic rerouting over alternate ECMP/STP paths.",
                    )
                )
            recommended_min = max(2, math.ceil(len(members) / 2)) if len(members) >= 3 else 1
            if min_links_int < recommended_min:
                findings.append(
                    EtherChannelFinding(
                        severity="WARN",
                        category="INSUFFICIENT_LACP_MIN_LINKS",
                        device=host,
                        port_channel=po_name,
                        subject="lacp-min-links",
                        observed=min_links_int,
                        expected=f">= {recommended_min} for {len(members)}-member bundle",
                        message=f"{po_name} `lacp min-links {min_links_int}` is too low for a {len(members)}-link bundle; single surviving link risks saturation.",
                        remediation=f"Configure `port-channel min-links {recommended_min}` on {po_name}.",
                    )
                )
        elif len(members) >= 3:
            recommended_min = max(2, math.ceil(len(members) / 2))
            findings.append(
                EtherChannelFinding(
                    severity="WARN",
                    category="INSUFFICIENT_LACP_MIN_LINKS",
                    device=host,
                    port_channel=po_name,
                    subject="lacp-min-links",
                    observed="unset (default 1)",
                    expected=f">= {recommended_min}",
                    message=f"{po_name} ({len(members)} links) lacks explicit `lacp min-links` >= {recommended_min}.",
                    remediation=f"Configure `port-channel min-links {recommended_min}` so degraded bundles trigger clean reroute.",
                )
            )

    # 6. Non-power-of-2 active members (Cisco RBH bucket skew)
    if active_members in {3, 5, 6, 7}:
        findings.append(
            EtherChannelFinding(
                severity="WARN",
                category="NON_POWER_OF_TWO_RBH_SKEW",
                device=host,
                port_channel=po_name,
                subject="bundle-size",
                observed=f"{active_members} active members",
                expected="Power of 2 (1, 2, 4, 8)",
                message=f"{po_name} has {active_members} active links; Catalyst 8-slot RBH table distributes flows unevenly across non-power-of-2 counts.",
                remediation="Prefer 2, 4, or 8 active bundle members for symmetric hash distribution.",
            )
        )

    cap_pct = round((active_gbps / max_gbps) * 100.0, 1) if max_gbps > 0 else 0.0
    sev_counts = Counter(f.severity for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        b_status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        b_status = "WARN"
    else:
        b_status = "HEALTHY"

    summary = BundleSummary(
        device=host,
        vendor=vendor,
        tier=tier,
        port_channel=po_name,
        protocol=protocol,
        status=b_status,
        active_members=active_members,
        configured_members=len(members),
        active_capacity_gbps=active_gbps,
        max_capacity_gbps=max_gbps,
        capacity_pct=cap_pct,
        partner_system_ids=sorted(partner_ids),
        mec_leg_counts=dict(sorted(mec_active_by_leg.items())),
    )
    return summary, findings


def analyze_etherchannels(doc: dict[str, Any]) -> EtherChannelReport:
    """Analyze all devices and Port-Channels including cross-tier hash polarization."""
    summaries: list[BundleSummary] = []
    findings: list[EtherChannelFinding] = []
    tier_algos: dict[str, set[str]] = defaultdict(set)

    for dev in doc["devices"]:
        host = str(dev["hostname"])
        tier = str(dev.get("tier", "distribution")).lower()
        lb = str(dev.get("load_balance", "")).strip().lower()
        if lb:
            tier_algos[lb].add(tier)
            if lb in COARSE_HASH_ALGOS:
                findings.append(
                    EtherChannelFinding(
                        severity="WARN",
                        category="COARSE_HASH_ALGORITHM",
                        device=host,
                        port_channel="global",
                        subject="port-channel load-balance",
                        observed=lb,
                        expected="src-dst-mixed-ip-port",
                        message=f"{host} ({tier}) uses '{lb}' without L4 ports; NAT/firewall gateway traffic risks single-link polarization.",
                        remediation="Configure `port-channel load-balance src-dst-mixed-ip-port` where supported.",
                    )
                )

        for pc in dev["port_channels"]:
            summary, b_findings = _evaluate_bundle(dev, pc)
            summaries.append(summary)
            findings.extend(b_findings)

    # Cross-tier duplicate `src-dst-ip` hash polarization check
    for algo, tiers in sorted(tier_algos.items()):
        if algo in COARSE_HASH_ALGOS and len(tiers) >= 2:
            findings.append(
                EtherChannelFinding(
                    severity="WARN",
                    category="HASH_POLARIZATION_RISK",
                    device="campus-fabric",
                    port_channel="multi-tier",
                    subject="port-channel load-balance",
                    observed=f"{algo} across tiers {sorted(tiers)}",
                    expected="L4 mixed hash or diverse tier hashes",
                    message=(
                        f"Identical coarse hash '{algo}' deployed across multiple tiers ({sorted(tiers)}); "
                        f"downstream hash polarization can leave upstream Port-Channel members severely underutilized."
                    ),
                    remediation="Enable `src-dst-mixed-ip-port` or vary hash algorithms between Core/Distribution and Access tiers.",
                )
            )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.device, f.port_channel, f.category))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
        exit_code = 2
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
        exit_code = 1
    else:
        status = "HEALTHY"
        exit_code = 0

    total_active = sum(s.active_capacity_gbps for s in summaries)
    total_max = sum(s.max_capacity_gbps for s in summaries)
    overall_pct = round((total_active / total_max) * 100.0, 1) if total_max > 0 else 0.0
    meta = doc.get("metadata") or {}

    return EtherChannelReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        devices_evaluated=len(doc["devices"]),
        bundles_evaluated=len(summaries),
        total_active_gbps=total_active,
        total_max_gbps=total_max,
        overall_capacity_pct=overall_pct,
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        bundle_summaries=summaries,
        findings=findings,
    )


def render_json(report: EtherChannelReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: EtherChannelReport) -> str:
    """Render Markdown EtherChannel health report."""
    lines = [
        f"# EtherChannel & LACP Health Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Devices:** {report.devices_evaluated} | **Port-Channels:** {report.bundles_evaluated} | **Capacity:** {report.total_active_gbps:g}/{report.total_max_gbps:g} Gbps ({report.overall_capacity_pct}%)",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}"
        ),
        "",
        "## Port-Channel Capacity Summary",
        "",
        "| Device | Tier | Port-Channel | Protocol | Status | Active/Total | Capacity Gbps | Partner System IDs | MEC Legs |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for b in report.bundle_summaries:
        pids = ", ".join(b.partner_system_ids) if b.partner_system_ids else "-"
        legs = json.dumps(b.mec_leg_counts) if b.mec_leg_counts else "-"
        lines.append(
            f"| `{b.device}` | `{b.tier}` | `{b.port_channel}` | `{b.protocol}` | `{b.status}` | "
            f"{b.active_members}/{b.configured_members} | {b.active_capacity_gbps:g}/{b.max_capacity_gbps:g}G ({b.capacity_pct}%) | "
            f"`{pids}` | `{legs}` |"
        )

    if not report.findings:
        lines.extend(["", "All evaluated EtherChannel bundles, LACP neighbors, MEC symmetry, and hashing baselines passed."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Device | Port-Channel | Subject | Category | Observed | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.device}` | `{f.port_channel}` | `{f.subject}` | `{f.category}` | `{f.observed}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: EtherChannelReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"EtherChannel / LACP Health Analyzer | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        (
            f"Devices: {report.devices_evaluated} | Bundles: {report.bundles_evaluated} | "
            f"Active Capacity: {report.total_active_gbps:g}/{report.total_max_gbps:g} Gbps ({report.overall_capacity_pct}%) | "
            f"CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} WARN={report.counts_by_severity.get('WARN', 0)}"
        ),
        "-" * 96,
    ]
    for b in report.bundle_summaries:
        lines.append(
            f"  [{b.status:<8}] {b.device:<16} {b.port_channel:<8} ({b.protocol:<4}) "
            f"members={b.active_members}/{b.configured_members} cap={b.active_capacity_gbps:g}/{b.max_capacity_gbps:g}G ({b.capacity_pct}%) "
            f"partners={b.partner_system_ids or ['-']}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.device}/{f.port_channel} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All EtherChannel / LACP bundles are operating at full capacity with consistent Partner System IDs.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Analyze multi-vendor & Catalyst EtherChannel/LACP health, MEC symmetry, and hash polarization."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON or raw IOS-XE CLI fixture.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to JSON or raw IOS-XE CLI fixture (default: {base_dir / 'sample_input.json'}).",
    )
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional file path to write report.")
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Structured stderr log level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except EtherChannelInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_etherchannels(doc)
    LOGGER.info("Evaluated %d bundles -> status=%s exit=%d", report.bundles_evaluated, report.status, report.exit_code)

    if args.format == "json":
        rendered = render_json(report)
    elif args.format == "md":
        rendered = render_markdown(report)
    else:
        rendered = render_cli(report)

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
