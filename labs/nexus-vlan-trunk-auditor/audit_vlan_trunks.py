#!/usr/bin/env python3
"""Offline Cisco NX-OS VLAN, Trunk, STP Port Type & MTU Auditor (stdlib only).

Audits Nexus switch trunk allowed VLAN lists, native VLAN consistency across
peer/uplink pairs, missing VLAN definitions in the local VLAN database,
spanning-tree port types (edge/network/normal), and L2 MTU consistency.
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger("nexus_vlan_trunk_auditor")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_STP_TYPES = {"edge", "network", "normal"}
INTERSWITCH_ROLES = {"uplink", "isl", "vpc_peer_link", "peer_link", "trunk_uplink"}
HOST_ROLES = {"host", "server", "hypervisor", "access_trunk"}
MIN_VLAN_ID = 1
MAX_VLAN_ID = 4094
MIN_MTU = 1500
MAX_MTU = 9216


class VlanTrunkAuditInputError(ValueError):
    """Raised when input JSON fails NX-OS trunk audit schema validation."""


@dataclass(frozen=True)
class TrunkFinding:
    """Single NX-OS trunk, VLAN DB, STP port type, or MTU diagnostic finding."""

    severity: str
    category: str
    scope: str
    target: str
    expected: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class InterfaceSummary:
    """Normalized summary for one audited Nexus switch trunk interface."""

    switch: str
    interface: str
    role: str
    native_vlan: int
    allowed_vlans_count: int
    unpruned_all: bool
    missing_local_vlans: list[int]
    suspended_allowed_vlans: list[int]
    stp_port_type: str
    mtu: int
    status: str


@dataclass(frozen=True)
class LinkAuditSummary:
    """Peer-to-peer link audit summary comparing two Nexus trunk endpoints."""

    link_id: str
    role: str
    a_endpoint: str
    b_endpoint: str
    native_vlan_match: bool
    allowed_vlans_match: bool
    stp_port_type_compatible: bool
    mtu_match: bool
    status: str


@dataclass(frozen=True)
class VlanTrunkAuditReport:
    """Top-level NX-OS VLAN trunk audit report."""

    audit_id: str
    status: str
    switches_audited: int
    interfaces_audited: int
    links_audited: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    interfaces: list[InterfaceSummary]
    links: list[LinkAuditSummary]
    findings: list[TrunkFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _validate_vlan_id(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise VlanTrunkAuditInputError(f"VLAN ID in {context} must be an integer (got {value!r}).")
    if value < MIN_VLAN_ID or value > MAX_VLAN_ID:
        raise VlanTrunkAuditInputError(
            f"VLAN ID in {context} must be between {MIN_VLAN_ID} and {MAX_VLAN_ID} (got {value})."
        )
    return value


def parse_vlan_list(spec: Any, context: str) -> tuple[set[int], bool]:
    """Parse an NX-OS VLAN specification (range string, int list, or 'all'/'none').

    Returns (vlan_set, unpruned_all).
    """
    if isinstance(spec, list):
        vlans: set[int] = set()
        for idx, item in enumerate(spec):
            vlans.add(_validate_vlan_id(item, f"{context}[{idx}]"))
        unpruned = len(vlans) == MAX_VLAN_ID
        return vlans, unpruned

    if isinstance(spec, str):
        raw = spec.strip().lower()
        if not raw:
            raise VlanTrunkAuditInputError(f"Empty VLAN specification string in {context}.")
        if raw == "none":
            return set(), False
        if raw == "all":
            return set(range(MIN_VLAN_ID, MAX_VLAN_ID + 1)), True

        vlans = set()
        for token in raw.split(","):
            part = token.strip()
            if not part:
                raise VlanTrunkAuditInputError(f"Empty token in VLAN list '{spec}' in {context}.")
            if "-" in part:
                bounds = part.split("-")
                if len(bounds) != 2 or not bounds[0].isdigit() or not bounds[1].isdigit():
                    raise VlanTrunkAuditInputError(f"Malformed VLAN range '{part}' in {context}.")
                start = _validate_vlan_id(int(bounds[0]), f"{context} range '{part}'")
                end = _validate_vlan_id(int(bounds[1]), f"{context} range '{part}'")
                if start > end:
                    raise VlanTrunkAuditInputError(
                        f"Reversed VLAN range '{part}' in {context}: start > end."
                    )
                vlans.update(range(start, end + 1))
            else:
                if not part.isdigit():
                    raise VlanTrunkAuditInputError(f"Invalid VLAN token '{part}' in {context}.")
                vlans.add(_validate_vlan_id(int(part), f"{context} token '{part}'"))

        unpruned = len(vlans) == MAX_VLAN_ID
        return vlans, unpruned

    raise VlanTrunkAuditInputError(
        f"VLAN specification in {context} must be a list of ints or NX-OS string (got {type(spec).__name__})."
    )


def format_vlan_set(vlans: set[int]) -> str:
    """Compress a set of VLAN IDs into compact NX-OS range notation."""
    if not vlans:
        return "none"
    sorted_ids = sorted(vlans)
    ranges: list[str] = []
    start = prev = sorted_ids[0]
    for vid in sorted_ids[1:]:
        if vid == prev + 1:
            prev = vid
        else:
            ranges.append(f"{start}-{prev}" if start != prev else str(start))
            start = prev = vid
    ranges.append(f"{start}-{prev}" if start != prev else str(start))
    return ",".join(ranges)


def _require_non_empty_str(value: Any, field: str, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise VlanTrunkAuditInputError(f"Field '{field}' in {context} must be a non-empty string.")
    return value.strip()


def _validate_mtu(value: Any, context: str) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise VlanTrunkAuditInputError(f"Field 'mtu' in {context} must be an integer.")
    if value < MIN_MTU or value > MAX_MTU:
        raise VlanTrunkAuditInputError(
            f"Field 'mtu' in {context} must be between {MIN_MTU} and {MAX_MTU} (got {value})."
        )
    return value


def load_trunk_input(path: Path) -> dict[str, Any]:
    """Load and validate NX-OS trunk audit JSON input."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise VlanTrunkAuditInputError(f"Unable to read input '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise VlanTrunkAuditInputError(f"Malformed JSON in '{path}': {exc}") from exc

    return validate_trunk_doc(doc)


def validate_trunk_doc(doc: Any) -> dict[str, Any]:
    """Validate an already-parsed NX-OS trunk audit dictionary."""
    if not isinstance(doc, dict):
        raise VlanTrunkAuditInputError("Root JSON payload must be an object.")

    switches = doc.get("switches")
    if not isinstance(switches, list) or not switches:
        raise VlanTrunkAuditInputError("Input must contain a non-empty 'switches' list.")

    iface_index: dict[tuple[str, str], dict[str, Any]] = {}
    seen_switches: set[str] = set()

    for s_idx, sw in enumerate(switches):
        if not isinstance(sw, dict):
            raise VlanTrunkAuditInputError(f"Switch entry at index {s_idx} must be an object.")
        sw_name = _require_non_empty_str(sw.get("name"), "name", f"switches[{s_idx}]")
        if sw_name in seen_switches:
            raise VlanTrunkAuditInputError(f"Duplicate switch name '{sw_name}'.")
        seen_switches.add(sw_name)

        if "local_vlans" not in sw:
            raise VlanTrunkAuditInputError(f"Switch '{sw_name}' is missing required 'local_vlans' database.")
        parse_vlan_list(sw["local_vlans"], f"{sw_name}.local_vlans")
        if "suspended_vlans" in sw:
            parse_vlan_list(sw["suspended_vlans"], f"{sw_name}.suspended_vlans")

        interfaces = sw.get("interfaces")
        if not isinstance(interfaces, list) or not interfaces:
            raise VlanTrunkAuditInputError(f"Switch '{sw_name}' must contain a non-empty 'interfaces' list.")

        seen_ifaces: set[str] = set()
        for i_idx, iface in enumerate(interfaces):
            if not isinstance(iface, dict):
                raise VlanTrunkAuditInputError(f"Interface {i_idx} on '{sw_name}' must be an object.")
            if_name = _require_non_empty_str(iface.get("name"), "name", f"{sw_name}.interfaces[{i_idx}]")
            if if_name in seen_ifaces:
                raise VlanTrunkAuditInputError(f"Duplicate interface '{if_name}' on switch '{sw_name}'.")
            seen_ifaces.add(if_name)

            ctx = f"{sw_name}:{if_name}"
            if "native_vlan" not in iface:
                raise VlanTrunkAuditInputError(f"Interface {ctx} missing required 'native_vlan'.")
            _validate_vlan_id(iface["native_vlan"], f"{ctx}.native_vlan")

            if "allowed_vlans" not in iface:
                raise VlanTrunkAuditInputError(f"Interface {ctx} missing required 'allowed_vlans'.")
            parse_vlan_list(iface["allowed_vlans"], f"{ctx}.allowed_vlans")

            stp_type = _require_non_empty_str(iface.get("stp_port_type"), "stp_port_type", ctx).lower()
            if stp_type not in VALID_STP_TYPES:
                raise VlanTrunkAuditInputError(
                    f"Interface {ctx} invalid stp_port_type '{stp_type}'. Valid: {sorted(VALID_STP_TYPES)}."
                )

            if "mtu" not in iface:
                raise VlanTrunkAuditInputError(f"Interface {ctx} missing required 'mtu'.")
            _validate_mtu(iface["mtu"], ctx)

            iface_index[(sw_name, if_name)] = iface

    links = doc.get("links", [])
    if not isinstance(links, list):
        raise VlanTrunkAuditInputError("Field 'links' must be a list when provided.")
    seen_links: set[str] = set()
    for l_idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise VlanTrunkAuditInputError(f"Link entry at index {l_idx} must be an object.")
        link_id = _require_non_empty_str(link.get("link_id"), "link_id", f"links[{l_idx}]")
        if link_id in seen_links:
            raise VlanTrunkAuditInputError(f"Duplicate link_id '{link_id}'.")
        seen_links.add(link_id)

        a_sw = _require_non_empty_str(link.get("a_switch"), "a_switch", link_id)
        a_if = _require_non_empty_str(link.get("a_interface"), "a_interface", link_id)
        b_sw = _require_non_empty_str(link.get("b_switch"), "b_switch", link_id)
        b_if = _require_non_empty_str(link.get("b_interface"), "b_interface", link_id)

        if (a_sw, a_if) not in iface_index:
            raise VlanTrunkAuditInputError(f"Link '{link_id}' references unknown endpoint {a_sw}:{a_if}.")
        if (b_sw, b_if) not in iface_index:
            raise VlanTrunkAuditInputError(f"Link '{link_id}' references unknown endpoint {b_sw}:{b_if}.")
        if (a_sw, a_if) == (b_sw, b_if):
            raise VlanTrunkAuditInputError(f"Link '{link_id}' connects {a_sw}:{a_if} to itself.")

    return doc


def _worst_severity(findings: list[TrunkFinding]) -> str:
    if not findings:
        return "PASS"
    highest = max(SEVERITY_ORDER[f.severity] for f in findings)
    return next(k for k, v in SEVERITY_ORDER.items() if v == highest)


def audit_vlan_trunks(doc: dict[str, Any]) -> VlanTrunkAuditReport:
    """Run all NX-OS trunk, VLAN DB, STP port-type, and MTU checks."""
    validate_trunk_doc(doc)
    audit_id = str(doc.get("audit_id", "nexus-vlan-trunk-audit"))
    findings: list[TrunkFinding] = []
    iface_summaries: list[InterfaceSummary] = []
    link_summaries: list[LinkAuditSummary] = []

    parsed_ifaces: dict[tuple[str, str], dict[str, Any]] = {}
    iface_findings_map: dict[tuple[str, str], list[TrunkFinding]] = {}

    for sw in doc["switches"]:
        sw_name = sw["name"].strip()
        local_vlans, _ = parse_vlan_list(sw["local_vlans"], f"{sw_name}.local_vlans")
        suspended_vlans: set[int] = set()
        if "suspended_vlans" in sw:
            suspended_vlans, _ = parse_vlan_list(sw["suspended_vlans"], f"{sw_name}.suspended_vlans")

        overlap = local_vlans & suspended_vlans
        if overlap:
            findings.append(
                TrunkFinding(
                    severity="WARN",
                    category="VLAN_DB_ACTIVE_SUSPEND_CONFLICT",
                    scope="SWITCH",
                    target=sw_name,
                    expected="Disjoint active and suspended VLAN sets",
                    observed=format_vlan_set(overlap),
                    message=(
                        f"Switch {sw_name} lists VLAN(s) {format_vlan_set(overlap)} in both active "
                        "local_vlans and suspended_vlans; treating as suspended."
                    ),
                    remediation="Verify `show vlan brief` and reconcile active vs suspended VLAN state.",
                )
            )
            local_vlans = local_vlans - overlap

        known_vlans = local_vlans | suspended_vlans

        for iface in sw["interfaces"]:
            if_name = iface["name"].strip()
            target = f"{sw_name}:{if_name}"
            role = str(iface.get("role", "unspecified")).strip().lower()
            native_vlan = int(iface["native_vlan"])
            allowed_set, unpruned_all = parse_vlan_list(iface["allowed_vlans"], f"{target}.allowed_vlans")
            stp_type = iface["stp_port_type"].strip().lower()
            mtu = int(iface["mtu"])

            local_findings: list[TrunkFinding] = []

            if unpruned_all:
                local_findings.append(
                    TrunkFinding(
                        severity="WARN",
                        category="TRUNK_ALLOWS_ALL_UNPRUNED",
                        scope="INTERFACE",
                        target=target,
                        expected="Explicit pruned switchport trunk allowed vlan list",
                        observed="all (1-4094)",
                        message=(
                            f"{target} allows all 4094 VLANs without pruning, expanding STP/broadcast "
                            "failure domain and risking unintended VLAN propagation."
                        ),
                        remediation="Prune trunk with `switchport trunk allowed vlan <explicit-list>`.",
                    )
                )
                missing_local: list[int] = []
                suspended_allowed: list[int] = sorted(suspended_vlans)
            else:
                missing_local = sorted(allowed_set - known_vlans)
                suspended_allowed = sorted(allowed_set & suspended_vlans)

                if missing_local:
                    local_findings.append(
                        TrunkFinding(
                            severity="CRITICAL",
                            category="MISSING_VLAN_IN_LOCAL_DB",
                            scope="INTERFACE",
                            target=target,
                            expected="All allowed trunk VLANs defined in local VLAN database",
                            observed=format_vlan_set(set(missing_local)),
                            message=(
                                f"{target} allows VLAN(s) {format_vlan_set(set(missing_local))} that do not "
                                f"exist in {sw_name}'s local VLAN database (traffic will be blackholed)."
                            ),
                            remediation=(
                                f"Create missing VLAN(s) in {sw_name} `vlan <id>` database or remove from "
                                "`switchport trunk allowed vlan`."
                            ),
                        )
                    )

            if suspended_allowed and not unpruned_all:
                local_findings.append(
                    TrunkFinding(
                        severity="WARN",
                        category="SUSPENDED_VLAN_ON_TRUNK",
                        scope="INTERFACE",
                        target=target,
                        expected="Active state for all trunk-permitted VLANs",
                        observed=format_vlan_set(set(suspended_allowed)),
                        message=(
                            f"{target} permits suspended VLAN(s) {format_vlan_set(set(suspended_allowed))} "
                            f"on {sw_name}."
                        ),
                        remediation="Resume VLAN (`state active`) or prune unused VLANs from the trunk.",
                    )
                )

            if native_vlan == 1:
                local_findings.append(
                    TrunkFinding(
                        severity="WARN",
                        category="DEFAULT_NATIVE_VLAN_1",
                        scope="INTERFACE",
                        target=target,
                        expected="Dedicated unused native VLAN (e.g., 999)",
                        observed=1,
                        message=f"{target} uses default VLAN 1 as trunk native VLAN.",
                        remediation="Configure a dedicated unused native VLAN (`switchport trunk native vlan 999`).",
                    )
                )

            if native_vlan not in known_vlans:
                local_findings.append(
                    TrunkFinding(
                        severity="WARN",
                        category="NATIVE_VLAN_NOT_IN_LOCAL_DB",
                        scope="INTERFACE",
                        target=target,
                        expected=f"Native VLAN {native_vlan} defined in {sw_name} VLAN DB",
                        observed=f"VLAN {native_vlan} undefined",
                        message=f"{target} native VLAN {native_vlan} is not defined in {sw_name} local VLAN DB.",
                        remediation=f"Define `vlan {native_vlan}` on {sw_name} (`name NATIVE_UNUSED`).",
                    )
                )

            if role in INTERSWITCH_ROLES and stp_type == "edge":
                local_findings.append(
                    TrunkFinding(
                        severity="CRITICAL",
                        category="STP_EDGE_ON_INTERSWITCH_LINK",
                        scope="INTERFACE",
                        target=target,
                        expected="stp_port_type=network (or normal)",
                        observed="edge",
                        message=(
                            f"{target} is an inter-switch {role} configured with `spanning-tree port type edge`, "
                            "risking transient L2 forwarding loops on link bring-up."
                        ),
                        remediation="Set `spanning-tree port type network` on both ends of the NX-OS uplink.",
                    )
                )
            elif role in HOST_ROLES and stp_type == "network":
                local_findings.append(
                    TrunkFinding(
                        severity="CRITICAL",
                        category="STP_NETWORK_ON_HOST_PORT",
                        scope="INTERFACE",
                        target=target,
                        expected="stp_port_type=edge",
                        observed="network",
                        message=(
                            f"{target} faces a {role} endpoint with `spanning-tree port type network` "
                            "(Bridge Assurance); port will block (`BA_Inc`) when host sends no BPDUs."
                        ),
                        remediation="Configure `spanning-tree port type edge trunk` on host-facing trunk ports.",
                    )
                )
            elif role in HOST_ROLES and stp_type == "normal":
                local_findings.append(
                    TrunkFinding(
                        severity="WARN",
                        category="STP_EDGE_MISSING_ON_HOST_TRUNK",
                        scope="INTERFACE",
                        target=target,
                        expected="stp_port_type=edge",
                        observed="normal",
                        message=(
                            f"{target} faces a {role} endpoint with STP port type `normal`, causing 30s "
                            "listening/learning delay and TCNs on host link flaps."
                        ),
                        remediation="Configure `spanning-tree port type edge trunk` + `bpduguard enable`.",
                    )
                )

            parsed_ifaces[(sw_name, if_name)] = {
                "switch": sw_name,
                "interface": if_name,
                "role": role,
                "native_vlan": native_vlan,
                "allowed_set": allowed_set,
                "unpruned_all": unpruned_all,
                "stp_port_type": stp_type,
                "mtu": mtu,
                "missing_local": missing_local,
                "suspended_allowed": suspended_allowed,
            }
            iface_findings_map[(sw_name, if_name)] = local_findings
            findings.extend(local_findings)

    for link in doc.get("links", []):
        link_id = link["link_id"].strip()
        link_role = str(link.get("role", "uplink")).strip().lower()
        a_key = (link["a_switch"].strip(), link["a_interface"].strip())
        b_key = (link["b_switch"].strip(), link["b_interface"].strip())
        a_ep = f"{a_key[0]}:{a_key[1]}"
        b_ep = f"{b_key[0]}:{b_key[1]}"
        a = parsed_ifaces[a_key]
        b = parsed_ifaces[b_key]

        link_findings: list[TrunkFinding] = []
        native_match = a["native_vlan"] == b["native_vlan"]
        if not native_match:
            link_findings.append(
                TrunkFinding(
                    severity="CRITICAL",
                    category="NATIVE_VLAN_MISMATCH",
                    scope="LINK",
                    target=link_id,
                    expected=f"Matching native VLAN across {a_ep} <-> {b_ep}",
                    observed=f"{a_ep}=VLAN {a['native_vlan']} vs {b_ep}=VLAN {b['native_vlan']}",
                    message=(
                        f"Native VLAN mismatch on {link_id}: {a_ep} uses VLAN {a['native_vlan']} while "
                        f"{b_ep} uses VLAN {b['native_vlan']} (causes STP PVID_Inc and cross-VLAN leaks)."
                    ),
                    remediation="Align `switchport trunk native vlan` identically on both peer interfaces.",
                )
            )

        allowed_match = (a["allowed_set"] == b["allowed_set"]) and (a["unpruned_all"] == b["unpruned_all"])
        if not allowed_match:
            only_a = sorted(a["allowed_set"] - b["allowed_set"])
            only_b = sorted(b["allowed_set"] - a["allowed_set"])
            detail_parts = []
            if only_a:
                detail_parts.append(f"only on {a_ep}: {format_vlan_set(set(only_a))}")
            if only_b:
                detail_parts.append(f"only on {b_ep}: {format_vlan_set(set(only_b))}")
            if not detail_parts:
                detail_parts.append("one side uses unpruned 'all' vs explicit list")
            link_findings.append(
                TrunkFinding(
                    severity="CRITICAL",
                    category="TRUNK_ALLOWED_VLAN_ASYMMETRY",
                    scope="LINK",
                    target=link_id,
                    expected="Symmetric trunk allowed VLAN lists on both peer interfaces",
                    observed="; ".join(detail_parts),
                    message=(
                        f"Allowed VLAN asymmetry on {link_id} ({'; '.join(detail_parts)}), causing "
                        "partial VLAN blackholes or asymmetric L2 forwarding."
                    ),
                    remediation="Synchronize `switchport trunk allowed vlan` across both peer interfaces.",
                )
            )

        stp_compatible = True
        if (a["stp_port_type"] == "network") != (b["stp_port_type"] == "network"):
            stp_compatible = False
            link_findings.append(
                TrunkFinding(
                    severity="CRITICAL",
                    category="STP_BRIDGE_ASSURANCE_ASYMMETRY",
                    scope="LINK",
                    target=link_id,
                    expected="Both peers configured as `network` (or neither as `network`)",
                    observed=f"{a_ep}={a['stp_port_type']} vs {b_ep}={b['stp_port_type']}",
                    message=(
                        f"NX-OS Bridge Assurance mismatch on {link_id}: {a_ep} is '{a['stp_port_type']}' "
                        f"while {b_ep} is '{b['stp_port_type']}', causing BA_Inc blocking."
                    ),
                    remediation="Configure `spanning-tree port type network` symmetrically on both ends.",
                )
            )
        elif a["stp_port_type"] != b["stp_port_type"]:
            stp_compatible = False
            link_findings.append(
                TrunkFinding(
                    severity="WARN",
                    category="STP_PORT_TYPE_MISMATCH",
                    scope="LINK",
                    target=link_id,
                    expected="Consistent STP port type across peer link",
                    observed=f"{a_ep}={a['stp_port_type']} vs {b_ep}={b['stp_port_type']}",
                    message=(
                        f"STP port type differs on {link_id}: {a_ep}={a['stp_port_type']} vs "
                        f"{b_ep}={b['stp_port_type']}."
                    ),
                    remediation="Standardize STP port type on both peers (`network` for ISL/uplinks).",
                )
            )

        mtu_match = a["mtu"] == b["mtu"]
        if not mtu_match:
            link_findings.append(
                TrunkFinding(
                    severity="CRITICAL",
                    category="MTU_MISMATCH",
                    scope="LINK",
                    target=link_id,
                    expected=f"Symmetric L2 MTU across {a_ep} <-> {b_ep}",
                    observed=f"{a_ep}={a['mtu']} vs {b_ep}={b['mtu']}",
                    message=(
                        f"L2 MTU mismatch on {link_id}: {a_ep}={a['mtu']}B vs {b_ep}={b['mtu']}B "
                        "(jumbo/VXLAN/storage frames will silently drop)."
                    ),
                    remediation="Align `mtu` (typically 9216 on Nexus fabric uplinks) on both interfaces.",
                )
            )

        findings.extend(link_findings)
        link_summaries.append(
            LinkAuditSummary(
                link_id=link_id,
                role=link_role,
                a_endpoint=a_ep,
                b_endpoint=b_ep,
                native_vlan_match=native_match,
                allowed_vlans_match=allowed_match,
                stp_port_type_compatible=stp_compatible,
                mtu_match=mtu_match,
                status=_worst_severity(link_findings),
            )
        )

    for key, info in parsed_ifaces.items():
        local_f = iface_findings_map[key]
        iface_summaries.append(
            InterfaceSummary(
                switch=info["switch"],
                interface=info["interface"],
                role=info["role"],
                native_vlan=info["native_vlan"],
                allowed_vlans_count=len(info["allowed_set"]),
                unpruned_all=info["unpruned_all"],
                missing_local_vlans=info["missing_local"],
                suspended_allowed_vlans=info["suspended_allowed"],
                stp_port_type=info["stp_port_type"],
                mtu=info["mtu"],
                status=_worst_severity(local_f),
            )
        )

    sev_counts = dict(Counter(f.severity for f in findings))
    cat_counts = dict(Counter(f.category for f in findings))
    overall = _worst_severity(findings)

    return VlanTrunkAuditReport(
        audit_id=audit_id,
        status=overall,
        switches_audited=len(doc["switches"]),
        interfaces_audited=len(iface_summaries),
        links_audited=len(link_summaries),
        counts_by_severity=sev_counts,
        counts_by_category=cat_counts,
        interfaces=iface_summaries,
        links=link_summaries,
        findings=findings,
    )


def render_markdown(report: VlanTrunkAuditReport) -> str:
    """Render human-readable Markdown audit summary."""
    lines = [
        f"# NX-OS VLAN Trunk Audit Report (`{report.audit_id}`)",
        "",
        f"- **Overall Status**: `{report.status}`",
        (
            f"- **Scope**: {report.switches_audited} switches, "
            f"{report.interfaces_audited} interfaces, {report.links_audited} peer links"
        ),
        f"- **Findings**: {len(report.findings)} ({report.counts_by_severity or {'NONE': 0}})",
        "",
        "## Peer Link Summary",
        "",
        "| Link ID | Endpoints | Native Match | Allowed Match | STP Compat | MTU Match | Status |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for lk in report.links:
        lines.append(
            f"| `{lk.link_id}` | `{lk.a_endpoint}` <-> `{lk.b_endpoint}` | "
            f"{'YES' if lk.native_vlan_match else 'NO'} | "
            f"{'YES' if lk.allowed_vlans_match else 'NO'} | "
            f"{'YES' if lk.stp_port_type_compatible else 'NO'} | "
            f"{'YES' if lk.mtu_match else 'NO'} | `{lk.status}` |"
        )

    lines.extend(
        [
            "",
            "## Interface Inventory",
            "",
            "| Switch:Interface | Role | Native VLAN | Allowed Count | Missing Local | STP Type | MTU | Status |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ]
    )
    for iface in report.interfaces:
        missing_str = format_vlan_set(set(iface.missing_local_vlans)) if iface.missing_local_vlans else "none"
        lines.append(
            f"| `{iface.switch}:{iface.interface}` | `{iface.role}` | `{iface.native_vlan}` | "
            f"{iface.allowed_vlans_count} | `{missing_str}` | `{iface.stp_port_type}` | "
            f"{iface.mtu} | `{iface.status}` |"
        )

    if report.findings:
        lines.extend(["", "## Findings", ""])
        for idx, f in enumerate(report.findings, start=1):
            lines.append(
                f"{idx}. **[{f.severity}] `{f.category}`** (`{f.target}`): {f.message} "
                f"*Remediation*: {f.remediation}"
            )
    return "\n".join(lines) + "\n"


def determine_exit_code(report: VlanTrunkAuditReport, fail_on: str) -> int:
    """Compute CLI exit code based on findings severity and --fail-on threshold."""
    if fail_on == "none" or not report.findings:
        return 0
    threshold = SEVERITY_ORDER[fail_on.upper()]
    max_seen = max(SEVERITY_ORDER[f.severity] for f in report.findings)
    return 2 if max_seen >= threshold else 0


def build_parser() -> argparse.ArgumentParser:
    """Create CLI argument parser."""
    default_input = Path(__file__).resolve().parent / "sample_input.json"
    parser = argparse.ArgumentParser(
        description="Offline Cisco NX-OS VLAN trunk, STP port type, and MTU auditor."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=default_input,
        help=f"Path to NX-OS trunk snapshot JSON (default: {default_input.name}).",
    )
    parser.add_argument(
        "--format",
        choices=("md", "json"),
        default="md",
        help="Output format on stdout (default: md).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "info", "none"),
        default="critical",
        help="Minimum severity returning exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=None,
        help="Optional output file path to write the rendered report.",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging verbosity (default: WARNING).",
    )
    return parser


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = build_parser().parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_trunk_input(args.input)
        report = audit_vlan_trunks(doc)
    except VlanTrunkAuditInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    rendered = (
        json.dumps(asdict(report), indent=2) + "\n"
        if args.format == "json"
        else render_markdown(report)
    )
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    sys.stdout.write(rendered)
    return determine_exit_code(report, args.fail_on)


if __name__ == "__main__":
    raise SystemExit(main())
