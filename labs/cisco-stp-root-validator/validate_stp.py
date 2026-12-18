#!/usr/bin/env python3
"""Catalyst Spanning Tree (CST/RSTP/PVST) Root & Hardening Validator (stdlib only).

Deterministically computes CST/RSTP/PVST Root Bridge and Secondary Root using
802.1t extended-system-id priorities and MAC tie-breakers, computes shortest-path
Root Path Costs (802.1D short vs 802.1t long), verifies Root remains at Core/
Distribution (never Access), checks Edge PortFast + BPDU Guard, downlink Root
Guard, Loop Guard vs UDLD Aggressive coverage, and asymmetric path-cost drift.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import heapq
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("cisco_stp_root_validator")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_ROLE_INTENTS = frozenset({"primary", "secondary", "core", "distribution", "access"})
EDGE_TYPES = frozenset({"access_edge", "edge", "host", "server"})
CORE_ROLES = frozenset({"primary", "secondary", "core", "distribution"})


class StpInputError(ValueError):
    """Raised when STP topology JSON fails schema, MAC, VLAN, or priority validation."""


@dataclass(frozen=True)
class StpFinding:
    """Single STP root placement, guard compliance, or path-cost finding."""

    severity: str
    category: str
    bridge: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class BridgeElectionState:
    """Computed STP Bridge ID and shortest-path Root calculation per bridge."""

    name: str
    role_intent: str
    mac_address: str
    base_priority: int
    vlan_id: int
    effective_priority: int
    bridge_id: str
    stp_mode: str
    pathcost_method: str
    computed_role: str
    root_path_cost: int
    root_port: str | None


@dataclass(frozen=True)
class StpValidationReport:
    """Aggregated STP topology validation report."""

    site: str
    vlan_id: int
    status: str
    exit_code: int
    bridges_evaluated: int
    links_evaluated: int
    elected_root: str
    elected_secondary_root: str | None
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    bridge_states: list[BridgeElectionState]
    findings: list[StpFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def normalize_mac(mac_str: str) -> tuple[str, int]:
    """Normalize MAC address to Cisco dotted xxxx.xxxx.xxxx and 48-bit integer."""
    cleaned = re.sub(r"[.:\-]", "", str(mac_str).strip().lower())
    if not re.fullmatch(r"[0-9a-f]{12}", cleaned):
        raise StpInputError(f"Invalid MAC address '{mac_str}'.")
    dotted = f"{cleaned[0:4]}.{cleaned[4:8]}.{cleaned[8:12]}"
    return dotted, int(cleaned, 16)


def standard_stp_cost(bandwidth_mbps: int | float, method: str) -> int:
    """Compute IEEE 802.1D ('short') or 802.1t ('long') path cost from bandwidth Mbps."""
    bw = float(bandwidth_mbps)
    if bw <= 0:
        raise StpInputError(f"Link bandwidth_mbps must be positive, got {bandwidth_mbps}.")
    if method == "short":
        if bw >= 10000:
            return 2
        if bw >= 1000:
            return 4
        if bw >= 100:
            return 19
        return 100
    # IEEE 802.1t long (32-bit): 20,000,000 / bandwidth_mbps (floor 1)
    return max(1, round(20_000_000 / bw))


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate STP topology JSON fixture."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise StpInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise StpInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise StpInputError("STP topology root must be a JSON object.")

    vlan_id = int(doc.get("vlan_id", 1))
    if vlan_id < 1 or vlan_id > 4094:
        raise StpInputError(f"Invalid vlan_id {vlan_id}; must be 1..4094.")

    bridges = doc.get("bridges")
    if not isinstance(bridges, list) or not bridges:
        raise StpInputError("STP topology must include a non-empty 'bridges' list.")

    seen_names: set[str] = set()
    for idx, b in enumerate(bridges):
        if not isinstance(b, dict):
            raise StpInputError(f"Bridge at index {idx} must be an object.")
        name = str(b.get("name", "")).strip()
        if not name or name in seen_names:
            raise StpInputError(f"Empty or duplicate bridge name '{name}'.")
        seen_names.add(name)
        if "mac" not in b or "priority" not in b:
            raise StpInputError(f"Bridge '{name}' missing 'mac' or 'priority'.")
        normalize_mac(str(b["mac"]))
        try:
            prio = int(b["priority"])
        except (TypeError, ValueError) as exc:
            raise StpInputError(f"Bridge '{name}' priority must be an integer.") from exc
        if prio < 0 or prio > 61440 or prio % 4096 != 0:
            raise StpInputError(f"Bridge '{name}' priority {prio} invalid (must be 0..61440 in steps of 4096).")
        role_intent = str(b.get("role_intent", "access")).lower()
        if role_intent not in VALID_ROLE_INTENTS:
            raise StpInputError(f"Bridge '{name}' invalid role_intent '{role_intent}'.")
        pcm = str(b.get("pathcost_method", "long")).lower()
        if pcm not in {"short", "long"}:
            raise StpInputError(f"Bridge '{name}' invalid pathcost_method '{pcm}' (expected 'short' or 'long').")

    links = doc.get("links", [])
    if not isinstance(links, list):
        raise StpInputError("Field 'links' must be a list.")
    for idx, lnk in enumerate(links):
        if not isinstance(lnk, dict) or "src_bridge" not in lnk or "src_port" not in lnk:
            raise StpInputError(f"Link at index {idx} missing 'src_bridge' or 'src_port'.")
        if str(lnk["src_bridge"]) not in seen_names:
            raise StpInputError(f"Link {idx} references unknown src_bridge '{lnk['src_bridge']}'.")
        dst_b = lnk.get("dst_bridge")
        if dst_b is not None and str(dst_b) not in seen_names:
            raise StpInputError(f"Link {idx} references unknown dst_bridge '{dst_b}'.")
        bw = lnk.get("bandwidth_mbps", 1000)
        try:
            if float(bw) <= 0:
                raise ValueError("non-positive")
        except (TypeError, ValueError) as exc:
            raise StpInputError(f"Link {idx} invalid bandwidth_mbps '{bw}'.") from exc

    return doc


def validate_stp_topology(doc: dict[str, Any]) -> StpValidationReport:
    """Calculate Root/Secondary Root, Root Path Costs, and audit STP hardening compliance."""
    findings: list[StpFinding] = []
    vlan_id = int(doc.get("vlan_id", 1))
    meta = doc.get("metadata") or {}
    bridges_raw: list[dict[str, Any]] = doc["bridges"]
    links_raw: list[dict[str, Any]] = doc.get("links", [])

    # 1. Build bridge election records
    bridge_meta: dict[str, dict[str, Any]] = {}
    election_tuples: list[tuple[int, int, str]] = []
    modes: set[str] = set()
    pc_methods: set[str] = set()

    for b in bridges_raw:
        name = str(b["name"]).strip()
        mac_str, mac_int = normalize_mac(str(b["mac"]))
        base_prio = int(b["priority"])
        ext_sys_id = bool(b.get("extend_system_id", True))
        eff_prio = base_prio + vlan_id if ext_sys_id else base_prio
        role_intent = str(b.get("role_intent", "access")).lower()
        stp_mode = str(b.get("stp_mode", "rapid-pvst")).lower()
        pcm = str(b.get("pathcost_method", "long")).lower()

        modes.add(stp_mode)
        pc_methods.add(pcm)
        if not ext_sys_id:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="EXTENDED_SYS_ID_DISABLED",
                    bridge=name,
                    subject="spanning-tree extend system-id",
                    observed=False,
                    expected=True,
                    message=f"Bridge '{name}' has extended system-id disabled; per-VLAN BID uniqueness relies purely on legacy MAC pool.",
                    remediation="Enable `spanning-tree extend system-id` globally.",
                )
            )
        if stp_mode in {"pvst", "802.1d", "stp"}:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="LEGACY_SLOW_STP_MODE",
                    bridge=name,
                    subject="spanning-tree mode",
                    observed=stp_mode,
                    expected="rapid-pvst or mst",
                    message=f"Bridge '{name}' runs slow legacy '{stp_mode}' (30-50s blocking timers) instead of Rapid PVST+/MSTP.",
                    remediation="Migrate to `spanning-tree mode rapid-pvst` or `mst`.",
                )
            )

        if role_intent in {"primary", "secondary"} and base_prio == 32768:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="DEFAULT_STP_PRIORITY_RISK",
                    bridge=name,
                    subject="bridge-priority",
                    observed=base_prio,
                    expected="4096 (primary) / 8192 (secondary)",
                    message=f"Intended {role_intent} bridge '{name}' still uses default STP priority 32768.",
                    remediation=f"Configure explicit `spanning-tree vlan {vlan_id} priority {'4096' if role_intent == 'primary' else '8192'}`.",
                )
            )

        bridge_meta[name] = {
            **b,
            "name": name,
            "mac_str": mac_str,
            "mac_int": mac_int,
            "base_priority": base_prio,
            "effective_priority": eff_prio,
            "role_intent": role_intent,
            "stp_mode": stp_mode,
            "pathcost_method": pcm,
        }
        election_tuples.append((eff_prio, mac_int, name))

    if len(modes) > 1:
        findings.append(
            StpFinding(
                severity="CRITICAL",
                category="STP_MODE_MISMATCH",
                bridge="topology",
                subject="spanning-tree mode",
                observed=sorted(modes),
                expected="consistent rapid-pvst or mst",
                message=f"Switches run mixed STP modes across the L2 domain: {sorted(modes)}.",
                remediation="Standardize all switches on `rapid-pvst` (or consistent `mst` region).",
            )
        )

    if len(pc_methods) > 1:
        findings.append(
            StpFinding(
                severity="CRITICAL",
                category="PATHCOST_METHOD_MISMATCH",
                bridge="topology",
                subject="spanning-tree pathcost method",
                observed=sorted(pc_methods),
                expected="consistent 'long' (802.1t)",
                message=f"Mixed STP pathcost methods detected ({sorted(pc_methods)}); 'short' (cost 2) vs 'long' (cost 2000) creates distorted asymmetric root paths.",
                remediation="Configure `spanning-tree pathcost method long` identically across all switches.",
            )
        )

    # 2. Deterministic Root & Secondary Root Election
    election_tuples.sort()
    root_name = election_tuples[0][2]
    secondary_name = election_tuples[1][2] if len(election_tuples) >= 2 else None

    intended_primaries = [b["name"] for b in bridge_meta.values() if b["role_intent"] == "primary"]
    intended_secondaries = [b["name"] for b in bridge_meta.values() if b["role_intent"] == "secondary"]

    root_info = bridge_meta[root_name]
    if root_info["role_intent"] == "access":
        findings.append(
            StpFinding(
                severity="CRITICAL",
                category="STP_ROOT_ON_ACCESS_SWITCH",
                bridge=root_name,
                subject="root-election",
                observed=f"{root_name} (prio={root_info['effective_priority']}, mac={root_info['mac_str']})",
                expected=f"Core/Distribution primary ({intended_primaries or 'core/dist'})",
                message=f"Access switch '{root_name}' won STP Root Bridge election! Campus traffic will hairpin through access closets.",
                remediation=f"Lower Core/Distribution Root priority to 4096, set access switches to 32768+, and enable Root Guard on downlinks.",
            )
        )
    elif intended_primaries and root_name not in intended_primaries:
        findings.append(
            StpFinding(
                severity="CRITICAL",
                category="STP_ROOT_INTENT_MISMATCH",
                bridge=root_name,
                subject="root-election",
                observed=root_name,
                expected=intended_primaries[0],
                message=f"Elected STP Root '{root_name}' does not match intended Primary Root '{intended_primaries[0]}'.",
                remediation=f"Set `spanning-tree vlan {vlan_id} priority 4096` on '{intended_primaries[0]}' and 8192 on secondary.",
            )
        )

    if secondary_name:
        sec_info = bridge_meta[secondary_name]
        if sec_info["role_intent"] == "access":
            findings.append(
                StpFinding(
                    severity="CRITICAL",
                    category="STP_SECONDARY_ROOT_ON_ACCESS",
                    bridge=secondary_name,
                    subject="secondary-root-election",
                    observed=secondary_name,
                    expected=intended_secondaries or "core/distribution",
                    message=f"Access switch '{secondary_name}' is Second-Lowest Bridge ID; primary root failure will shift Root to Access!",
                    remediation="Ensure Secondary Core/Distribution bridge holds priority 8192 while access remains >= 32768.",
                )
            )
        elif intended_secondaries and secondary_name not in intended_secondaries:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="STP_SECONDARY_ROOT_INTENT_MISMATCH",
                    bridge=secondary_name,
                    subject="secondary-root-election",
                    observed=secondary_name,
                    expected=intended_secondaries[0],
                    message=f"Calculated Secondary Root '{secondary_name}' differs from intended '{intended_secondaries[0]}'.",
                    remediation=f"Configure `spanning-tree vlan {vlan_id} priority 8192` on '{intended_secondaries[0]}'.",
                )
            )

    if intended_primaries and intended_secondaries:
        p0 = bridge_meta[intended_primaries[0]]["effective_priority"]
        s0 = bridge_meta[intended_secondaries[0]]["effective_priority"]
        if p0 == s0:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="STP_TIED_CORE_PRIORITY",
                    bridge=intended_primaries[0],
                    subject="root-priority",
                    observed=f"{p0} == {s0}",
                    expected="Primary < Secondary (e.g. 4096 < 8192)",
                    message="Intended Primary and Secondary Root bridges share identical STP priority; tie-breaker depends on MAC address.",
                    remediation="Pin Primary to 4096 and Secondary to 8192.",
                )
            )

    # 3. Evaluate Links, Path Costs, and Guard Compliance
    adj: dict[str, list[tuple[str, int, str, tuple[int, int, str]]]] = defaultdict(list)
    high_speeds_seen: set[float] = set()

    for idx, lnk in enumerate(links_raw):
        src_name = str(lnk["src_bridge"])
        src_port = str(lnk["src_port"])
        dst_name = str(lnk["dst_bridge"]) if lnk.get("dst_bridge") is not None else None
        dst_port = str(lnk.get("dst_port", "remote"))
        uplink_type = str(lnk.get("uplink_type", "access_edge" if dst_name is None else "trunk_uplink")).lower()
        bw = float(lnk.get("bandwidth_mbps", 1000))
        media = str(lnk.get("media", "fiber" if bw >= 10000 else "copper")).lower()
        src_b = bridge_meta[src_name]
        dst_b = bridge_meta[dst_name] if dst_name else None
        link_label = f"{src_name}:{src_port}" + (f"<->{dst_name}:{dst_port}" if dst_name else "")

        if bw >= 10000:
            high_speeds_seen.add(bw)

        # Effective guard flags (port override -> bridge default)
        if "portfast" in lnk and lnk["portfast"] is not None:
            eff_portfast = bool(lnk["portfast"])
        else:
            eff_portfast = bool(src_b.get("portfast_default", False)) and uplink_type in EDGE_TYPES

        if "bpduguard" in lnk and lnk["bpduguard"] is not None:
            eff_bpduguard = bool(lnk["bpduguard"])
        else:
            eff_bpduguard = bool(src_b.get("bpduguard_default", False)) and eff_portfast

        eff_rootguard = bool(lnk.get("rootguard", False))

        if "loopguard" in lnk and lnk["loopguard"] is not None:
            eff_loopguard = bool(lnk["loopguard"])
        else:
            eff_loopguard = bool(src_b.get("loopguard_default", False)) and (uplink_type not in EDGE_TYPES) and not eff_rootguard

        eff_udld = str(lnk.get("udld", src_b.get("udld_default", "none"))).lower()

        # Edge port checks
        if uplink_type in EDGE_TYPES or dst_name is None:
            if not eff_portfast:
                findings.append(
                    StpFinding(
                        severity="WARN",
                        category="EDGE_MISSING_PORTFAST",
                        bridge=src_name,
                        subject=src_port,
                        observed="portfast=false",
                        expected="portfast=true",
                        message=f"Access edge port {link_label} lacks PortFast (causes 30s DHCP/PXE forwarding delay on link-up).",
                        remediation="Enable `spanning-tree portfast edge` (or global `spanning-tree portfast edge default`).",
                    )
                )
            if not eff_bpduguard:
                findings.append(
                    StpFinding(
                        severity="CRITICAL",
                        category="EDGE_MISSING_BPDU_GUARD",
                        bridge=src_name,
                        subject=src_port,
                        observed="bpduguard=false",
                        expected="bpduguard=true",
                        message=f"Access edge port {link_label} lacks BPDU Guard; a rogue user switch can trigger TCN storms or steal STP Root.",
                        remediation="Enable `spanning-tree portfast edge bpduguard default` or per-port `spanning-tree bpduguard enable`.",
                    )
                )
            continue

        # Non-edge inter-switch trunk checks
        if eff_portfast:
            findings.append(
                StpFinding(
                    severity="CRITICAL",
                    category="PORTFAST_ON_INTERSWITCH_TRUNK",
                    bridge=src_name,
                    subject=link_label,
                    observed="portfast=true",
                    expected="portfast=false",
                    message=f"Inter-switch trunk {link_label} has PortFast enabled, bypassing Listening/Learning and risking transient L2 loops.",
                    remediation="Remove `spanning-tree portfast` from inter-switch trunk interfaces.",
                )
            )

        if eff_rootguard and eff_loopguard:
            findings.append(
                StpFinding(
                    severity="CRITICAL",
                    category="ROOTGUARD_LOOPGUARD_CONFLICT",
                    bridge=src_name,
                    subject=link_label,
                    observed="rootguard=true & loopguard=true",
                    expected="mutually exclusive",
                    message=f"Port {link_label} sets both Root Guard and Loop Guard (mutually exclusive on Cisco IOS-XE).",
                    remediation="Use Root Guard on Core/Distribution downlinks and Loop Guard on Access/Distribution uplinks.",
                )
            )

        # Downlink Root Guard check
        is_downlink = uplink_type == "downlink" or (
            src_b["role_intent"] in CORE_ROLES and dst_b is not None and dst_b["role_intent"] == "access"
        )
        if is_downlink and not eff_rootguard:
            findings.append(
                StpFinding(
                    severity="CRITICAL",
                    category="DOWNLINK_MISSING_ROOT_GUARD",
                    bridge=src_name,
                    subject=link_label,
                    observed="rootguard=false",
                    expected="rootguard=true",
                    message=f"Core/Distribution downlink {link_label} toward access lacks Root Guard; downstream switch could advertise superior BPDU.",
                    remediation="Configure `spanning-tree guard root` on distribution/core downlink ports.",
                )
            )
        elif is_downlink and media == "fiber" and eff_udld != "aggressive":
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="UDLD_AGGRESSIVE_GAP",
                    bridge=src_name,
                    subject=link_label,
                    observed=f"udld={eff_udld}",
                    expected="udld=aggressive",
                    message=f"Fiber downlink {link_label} runs `udld={eff_udld}` instead of `aggressive` to isolate unidirectional fiber faults.",
                    remediation="Enable `udld aggressive` globally for fiber trunks.",
                )
            )

        # Uplink / Core Peer Loop Guard + UDLD check
        if not is_downlink and uplink_type in {"uplink", "trunk_uplink", "core_peer", "inter_switch"}:
            if not eff_loopguard and eff_udld == "none":
                findings.append(
                    StpFinding(
                        severity="CRITICAL",
                        category="UNIDIRECTIONAL_LINK_PROTECTION_MISSING",
                        bridge=src_name,
                        subject=link_label,
                        observed="loopguard=false, udld=none",
                        expected="loopguard=true + udld=aggressive",
                        message=f"Inter-switch trunk {link_label} lacks both Loop Guard and UDLD; unidirectional failure will cause an STP loop.",
                        remediation="Configure `spanning-tree loopguard default` and `udld aggressive`.",
                    )
                )
            elif eff_loopguard and eff_udld != "aggressive" and media == "fiber":
                findings.append(
                    StpFinding(
                        severity="WARN",
                        category="UDLD_AGGRESSIVE_GAP",
                        bridge=src_name,
                        subject=link_label,
                        observed=f"loopguard=true, udld={eff_udld}",
                        expected="udld=aggressive",
                        message=f"Fiber uplink {link_label} has Loop Guard but lacks `udld aggressive` for physical unidirectional fiber isolation.",
                        remediation="Enable `udld aggressive` on fiber uplinks.",
                    )
                )
            elif not eff_loopguard and eff_udld != "none" and not eff_rootguard:
                findings.append(
                    StpFinding(
                        severity="WARN",
                        category="LOOP_GUARD_GAP",
                        bridge=src_name,
                        subject=link_label,
                        observed=f"loopguard=false, udld={eff_udld}",
                        expected="loopguard=true",
                        message=f"Uplink {link_label} has UDLD '{eff_udld}' but lacks STP Loop Guard against remote STP process stalls.",
                        remediation="Configure `spanning-tree guard loop` (or `spanning-tree loopguard default`).",
                    )
                )

        # Cost & asymmetric path cost analysis
        std_src = standard_stp_cost(bw, src_b["pathcost_method"])
        std_dst = standard_stp_cost(bw, dst_b["pathcost_method"]) if dst_b else std_src

        raw_cost = lnk.get("cost")
        src_cost = int(lnk.get("src_cost", raw_cost if raw_cost is not None else std_src))
        dst_cost = int(lnk.get("dst_cost", raw_cost if raw_cost is not None else std_dst))

        if src_cost != dst_cost:
            findings.append(
                StpFinding(
                    severity="CRITICAL",
                    category="ASYMMETRIC_LINK_COST_MISMATCH",
                    bridge=src_name,
                    subject=link_label,
                    observed=f"{src_name}={src_cost} vs {dst_name}={dst_cost}",
                    expected=f"matching cost ({std_src})",
                    message=f"Asymmetric STP path cost across {link_label} ({src_cost} vs {dst_cost}) skews Root/Designated port math.",
                    remediation="Align `spanning-tree pathcost method long` and clear manual asymmetric `spanning-tree cost` overrides.",
                )
            )
        elif raw_cost is not None and int(raw_cost) != std_src:
            findings.append(
                StpFinding(
                    severity="WARN",
                    category="NON_STANDARD_STP_PATH_COST",
                    bridge=src_name,
                    subject=link_label,
                    observed=f"cost={src_cost} (method={src_b['pathcost_method']}, bw={bw:g}M)",
                    expected=std_src,
                    message=f"Port {link_label} cost {src_cost} diverges from IEEE {src_b['pathcost_method']} cost {std_src} for {bw:g} Mbps.",
                    remediation="Verify whether manual `spanning-tree cost` override is intentional.",
                )
            )

        if dst_b is not None:
            # Build directed STP BPDU propagation edges: cur (sender) -> nxt (receiver)
            # Receiver `nxt` adds its own ingress port cost and records its own local port as Root Port.
            src_tie = (src_b["effective_priority"], src_b["mac_int"], src_port)
            dst_tie = (dst_b["effective_priority"], dst_b["mac_int"], dst_port)
            adj[src_name].append((dst_name, dst_cost, dst_port, src_tie))
            adj[dst_name].append((src_name, src_cost, src_port, dst_tie))

    # Warn if all switches use short cost despite multi-speed >=10G links
    if pc_methods == {"short"} and len(high_speeds_seen) >= 2:
        findings.append(
            StpFinding(
                severity="WARN",
                category="SHORT_PATHCOST_HIGH_SPEED_COLLISION",
                bridge="topology",
                subject="spanning-tree pathcost method",
                observed=f"short with speeds {sorted(high_speeds_seen)} Mbps",
                expected="spanning-tree pathcost method long",
                message="802.1D 'short' pathcost maps 10G/25G/40G/100G identically to cost 2; STP cannot prefer 100G over 10G uplinks.",
                remediation="Configure `spanning-tree pathcost method long` across all campus switches.",
            )
        )

    # 4. Dijkstra Shortest-Path Root Cost & Root Port from Elected Root
    dist: dict[str, int] = {root_name: 0}
    best_tie: dict[str, tuple[int, int, str] | None] = {root_name: None}
    root_port_map: dict[str, str | None] = {root_name: None}
    pq: list[tuple[int, tuple[int, int, str], str]] = [(0, (0, 0, ""), root_name)]

    while pq:
        cur_cost, _, cur = heapq.heappop(pq)
        if cur_cost > dist.get(cur, 10**12):
            continue
        for nxt, edge_cost, local_port, nbr_tie in adj.get(cur, []):
            cand_cost = cur_cost + edge_cost
            old_cost = dist.get(nxt)
            if old_cost is None or cand_cost < old_cost or (
                cand_cost == old_cost and best_tie.get(nxt) is not None and nbr_tie < best_tie[nxt]  # type: ignore[operator]
            ):
                dist[nxt] = cand_cost
                best_tie[nxt] = nbr_tie
                root_port_map[nxt] = local_port
                heapq.heappush(pq, (cand_cost, nbr_tie, nxt))

    bridge_states: list[BridgeElectionState] = []
    for eff_prio, mac_int, name in election_tuples:
        info = bridge_meta[name]
        if name == root_name:
            comp_role = "ROOT"
        elif name == secondary_name:
            comp_role = "SECONDARY_ROOT"
        else:
            comp_role = "NON_ROOT"

        bridge_states.append(
            BridgeElectionState(
                name=name,
                role_intent=info["role_intent"],
                mac_address=info["mac_str"],
                base_priority=info["base_priority"],
                vlan_id=vlan_id,
                effective_priority=eff_prio,
                bridge_id=f"{eff_prio}.{info['mac_str']}",
                stp_mode=info["stp_mode"],
                pathcost_method=info["pathcost_method"],
                computed_role=comp_role,
                root_path_cost=dist.get(name, -1),
                root_port=root_port_map.get(name),
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.bridge, f.category, f.subject))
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

    return StpValidationReport(
        site=str(meta.get("site", "unknown")),
        vlan_id=vlan_id,
        status=status,
        exit_code=exit_code,
        bridges_evaluated=len(bridge_states),
        links_evaluated=len(links_raw),
        elected_root=root_name,
        elected_secondary_root=secondary_name,
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        bridge_states=bridge_states,
        findings=findings,
    )


def render_json(report: StpValidationReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: StpValidationReport) -> str:
    """Render Markdown STP Root & Guard validation report."""
    lines = [
        f"# Catalyst Spanning Tree Root & Hardening Report (`{report.site}`, VLAN {report.vlan_id})",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Elected Root:** `{report.elected_root}` | **Secondary Root:** `{report.elected_secondary_root}`",
        f"- **Bridges:** {report.bridges_evaluated} | **Links:** {report.links_evaluated}",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}"
        ),
        "",
        "## Bridge Election & Root Path Summary",
        "",
        "| Bridge | Intent | Computed Role | Bridge ID | Mode | Pathcost | Root Cost | Root Port |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for b in report.bridge_states:
        lines.append(
            f"| `{b.name}` | `{b.role_intent}` | `{b.computed_role}` | `{b.bridge_id}` | "
            f"`{b.stp_mode}` | `{b.pathcost_method}` | {b.root_path_cost} | `{b.root_port or '-'}` |"
        )

    if not report.findings:
        lines.extend(["", "STP Root placement, PortFast/BPDU Guard, Root Guard, Loop Guard/UDLD, and 802.1t path costs are compliant."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Bridge | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.bridge}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: StpValidationReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"Catalyst STP Root & Guard Validator | Site: {report.site} | VLAN {report.vlan_id} | Status: {report.status} (exit {report.exit_code})",
        f"Elected Root: {report.elected_root} | Secondary Root: {report.elected_secondary_root} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for b in report.bridge_states:
        lines.append(
            f"  [{b.computed_role:<14}] {b.name:<16} intent={b.role_intent:<12} BID={b.bridge_id:<21} "
            f"mode={b.stp_mode:<10} cost={b.pathcost_method:<5} root_cost={b.root_path_cost:<5} rp={b.root_port or '-'}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.bridge} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All STP bridges, edge guards, Root/Loop/UDLD protections, and 802.1t path costs are compliant.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Validate STP Root/Secondary placement, Edge PortFast+BPDU Guard, Root/Loop/UDLD, and 802.1t costs."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to STP topology JSON.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to STP topology JSON (default: {base_dir / 'sample_input.json'}).",
    )
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional output file path.")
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
    except StpInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = validate_stp_topology(doc)
    LOGGER.info(
        "Evaluated %d bridges -> root=%s status=%s exit=%d",
        report.bridges_evaluated,
        report.elected_root,
        report.status,
        report.exit_code,
    )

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
