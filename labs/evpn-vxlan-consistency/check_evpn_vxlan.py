#!/usr/bin/env python3
"""Multi-vendor EVPN-VXLAN fabric consistency checker (stdlib only).

Validates Arista EOS, Juniper Junos, and Cisco NX-OS EVPN-VXLAN spine/leaf/border
fabrics for VTEP reachability, L2VNI/L3VNI mapping parity, RD uniqueness, RT
symmetry, Anycast Gateway virtual-MAC alignment, underlay-vs-overlay MTU headroom,
and MLAG/ESI dual-primary and orphan-port hygiene.
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import re
import sys
from typing import Any

LOGGER = logging.getLogger("evpn_vxlan_consistency")

SUPPORTED_VENDORS = frozenset({"arista_eos", "juniper_junos", "cisco_nxos"})
SUPPORTED_ROLES = frozenset({"spine", "leaf", "border"})
SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

MAC_RE = re.compile(r"^[0-9a-fA-F]{2}([:.-]?[0-9a-fA-F]{2}){5}$")


class EvpnFabricInputError(ValueError):
    """Raised when fabric_state.json fails schema or structural validation."""


@dataclass(frozen=True)
class EvpnFinding:
    """Single EVPN-VXLAN consistency or underlay/overlay fault."""

    severity: str
    category: str
    scope: str
    nodes: list[str]
    field: str
    expected: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class EvpnConsistencyReport:
    """Aggregated EVPN-VXLAN fabric consistency report."""

    fabric_id: str
    status: str
    nodes_evaluated: int
    vteps_evaluated: int
    underlay_links_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    findings: list[EvpnFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def normalize_mac(raw_mac: str) -> str:
    """Normalize MAC addresses (aa:bb:cc:dd:ee:ff or aabb.ccdd.eeff) to aa:bb:cc:dd:ee:ff."""
    cleaned = re.sub(r"[:.-]", "", raw_mac.strip().lower())
    if len(cleaned) != 12 or not re.fullmatch(r"[0-9a-f]{12}", cleaned):
        raise EvpnFabricInputError(f"Invalid MAC address format: '{raw_mac}'")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def is_multicast_mac(norm_mac: str) -> bool:
    """Return True if the I/G least-significant bit of the first octet is 1."""
    first_octet = int(norm_mac.split(":")[0], 16)
    return bool(first_octet & 0x01)


def load_fabric_state(path: Path) -> dict[str, Any]:
    """Load and validate fabric_state.json."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise EvpnFabricInputError(f"Unable to read fabric file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise EvpnFabricInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise EvpnFabricInputError("Fabric state root must be a JSON object.")
    if "nodes" not in data or not isinstance(data["nodes"], list) or not data["nodes"]:
        raise EvpnFabricInputError("Fabric state must contain a non-empty 'nodes' list.")

    seen_hosts: set[str] = set()
    for idx, node in enumerate(data["nodes"]):
        if not isinstance(node, dict):
            raise EvpnFabricInputError(f"Node at index {idx} must be an object.")
        for req in ("hostname", "vendor", "role"):
            if req not in node:
                raise EvpnFabricInputError(f"Node '{node.get('hostname', idx)}' missing required key '{req}'.")
        host = str(node["hostname"]).strip()
        if not host or host in seen_hosts:
            raise EvpnFabricInputError(f"Empty or duplicate node hostname '{host}'.")
        seen_hosts.add(host)
        if node["vendor"] not in SUPPORTED_VENDORS:
            raise EvpnFabricInputError(f"Node '{host}' has unsupported vendor '{node['vendor']}'.")
        if node["role"] not in SUPPORTED_ROLES:
            raise EvpnFabricInputError(f"Node '{host}' has unsupported role '{node['role']}'.")
        if node.get("vtep_ip"):
            try:
                ipaddress.ip_interface(str(node["vtep_ip"]))
            except ValueError as exc:
                raise EvpnFabricInputError(f"Node '{host}' invalid vtep_ip '{node['vtep_ip']}': {exc}") from exc

    links = data.get("underlay_links", [])
    if not isinstance(links, list):
        raise EvpnFabricInputError("'underlay_links' must be a list.")
    for idx, link in enumerate(links):
        if not isinstance(link, dict):
            raise EvpnFabricInputError(f"Underlay link at index {idx} must be an object.")
        for req in ("a_node", "a_iface", "a_mtu", "b_node", "b_iface", "b_mtu"):
            if req not in link:
                raise EvpnFabricInputError(f"Underlay link index {idx} missing key '{req}'.")
    return data


def _check_vtep_reachability(nodes: list[dict[str, Any]]) -> list[EvpnFinding]:
    """Verify VTEP loopback masks, uniqueness, and full-mesh underlay reachability."""
    findings: list[EvpnFinding] = []
    vteps: list[tuple[str, ipaddress.IPv4Interface | ipaddress.IPv6Interface, str | None]] = []
    ip_owners: dict[str, list[tuple[str, str | None]]] = defaultdict(list)

    for node in nodes:
        host = str(node["hostname"])
        raw_vtep = node.get("vtep_ip")
        if not raw_vtep:
            if node["role"] in {"leaf", "border"}:
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="VTEP_MISSING",
                        scope=host,
                        nodes=[host],
                        field="vtep_ip",
                        expected="valid /32 loopback",
                        observed=None,
                        message=f"{node['role'].title()} node {host} lacks a configured NVE/VTEP loopback.",
                        remediation="Configure Loopback VTEP source interface and advertise via underlay IGP/eBGP.",
                    )
                )
            continue

        iface = ipaddress.ip_interface(str(raw_vtep))
        max_len = 32 if iface.version == 4 else 128
        if iface.network.prefixlen != max_len:
            findings.append(
                EvpnFinding(
                    severity="WARN",
                    category="VTEP_MASK_INVALID",
                    scope=host,
                    nodes=[host],
                    field="vtep_ip",
                    expected=f"/{max_len}",
                    observed=str(raw_vtep),
                    message=f"VTEP loopback {raw_vtep} on {host} should use a host /{max_len} prefix.",
                    remediation=f"Configure VTEP loopback with /{max_len} mask.",
                )
            )
        pair_id = node.get("vtep_pair_id")
        vteps.append((host, iface, pair_id))
        ip_owners[str(iface.ip)].append((host, pair_id))

    for ip_str, owners in sorted(ip_owners.items()):
        if len(owners) > 1:
            pair_ids = {p for _, p in owners}
            if None in pair_ids or len(pair_ids) > 1:
                hosts = [h for h, _ in owners]
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="DUPLICATE_VTEP_IP",
                        scope=ip_str,
                        nodes=hosts,
                        field="vtep_ip",
                        expected="unique per non-paired VTEP",
                        observed=ip_str,
                        message=f"Duplicate VTEP IP {ip_str} configured across unpaired nodes {hosts}.",
                        remediation="Assign distinct VTEP loopback IPs or align explicit anycast vtep_pair_id.",
                    )
                )

    # Check underlay RIB reachability to every VTEP loopback
    for node in nodes:
        host = str(node["hostname"])
        rib = node.get("underlay_rib_prefixes")
        if rib is None:
            continue
        rib_nets = [ipaddress.ip_network(str(p), strict=False) for p in rib]
        for target_host, target_iface, _ in vteps:
            if target_host == host:
                continue
            if not any(target_iface.ip in net for net in rib_nets):
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="VTEP_UNREACHABLE",
                        scope=f"{host}->{target_host}",
                        nodes=[host, target_host],
                        field="underlay_rib_prefixes",
                        expected=str(target_iface),
                        observed="not in underlay RIB",
                        message=f"Node {host} lacks underlay route to VTEP {target_iface.ip} ({target_host}); VXLAN tunnel blackholed.",
                        remediation="Verify underlay IGP/BGP loopback advertisement and spine route reflection.",
                    )
                )
    return findings


def _check_vni_rd_rt_and_anycast(
    nodes: list[dict[str, Any]],
    expected_anycast_mac: str | None,
) -> list[EvpnFinding]:
    """Verify L2VNI/L3VNI mapping, RD uniqueness, RT symmetry, and Anycast GW alignment."""
    findings: list[EvpnFinding] = []

    vlan_to_vnis: dict[int, set[int]] = defaultdict(set)
    vni_to_vlans: dict[int, set[int]] = defaultdict(set)
    vrf_to_l3vnis: dict[str, set[int]] = defaultdict(set)
    l3vni_to_vrfs: dict[int, set[str]] = defaultdict(set)

    # RD uniqueness tracking: rd -> list of (host, service_label, pair_id)
    rd_owners: dict[str, list[tuple[str, str, str | None]]] = defaultdict(list)

    # L2VNI RT & Anycast tracking: vni -> list of entries
    l2_entries: dict[int, list[tuple[str, dict[str, Any]]]] = defaultdict(list)
    l3_entries: dict[int, list[tuple[str, dict[str, Any]]]] = defaultdict(list)

    norm_expected_mac = normalize_mac(expected_anycast_mac) if expected_anycast_mac else None

    for node in nodes:
        host = str(node["hostname"])
        pair_id = node.get("vtep_pair_id")

        for l2 in node.get("l2vnis", []):
            vlan_id = int(l2["vlan_id"])
            vni = int(l2["vni"])
            vlan_to_vnis[vlan_id].add(vni)
            vni_to_vlans[vni].add(vlan_id)
            l2_entries[vni].append((host, l2))
            if l2.get("rd"):
                rd_owners[str(l2["rd"])].append((host, f"L2VNI-{vni}", pair_id))

        for l3 in node.get("l3vnis", []):
            vrf = str(l3["vrf"])
            vni = int(l3["vni"])
            vrf_to_l3vnis[vrf].add(vni)
            l3vni_to_vrfs[vni].add(vrf)
            l3_entries[vni].append((host, l3))
            if l3.get("rd"):
                rd_owners[str(l3["rd"])].append((host, f"L3VNI-{vni}", pair_id))

    # L2VNI vs VLAN consistency
    for vlan_id, vnis in sorted(vlan_to_vnis.items()):
        if len(vnis) > 1:
            affected = sorted({h for v in vnis for h, _ in l2_entries[v]})
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="L2VNI_VLAN_MISMATCH",
                    scope=f"VLAN-{vlan_id}",
                    nodes=affected,
                    field="l2vni",
                    expected=f"single VNI for VLAN {vlan_id}",
                    observed=sorted(vnis),
                    message=f"VLAN {vlan_id} maps to conflicting L2VNIs {sorted(vnis)} across fabric nodes.",
                    remediation="Standardize VLAN-to-VN-segment mapping across all participating leaves.",
                )
            )
    for vni, vlans in sorted(vni_to_vlans.items()):
        if len(vlans) > 1:
            affected = sorted({h for h, _ in l2_entries[vni]})
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="L2VNI_COLLISION",
                    scope=f"L2VNI-{vni}",
                    nodes=affected,
                    field="vlan_id",
                    expected=f"single VLAN for L2VNI {vni}",
                    observed=sorted(vlans),
                    message=f"L2VNI {vni} maps to distinct VLAN IDs {sorted(vlans)} across fabric nodes.",
                    remediation="Assign globally unique VLAN IDs per L2VNI or explicit VLAN-aware bundle mapping.",
                )
            )

    # L3VNI vs VRF consistency & L2/L3 VNI collision
    for vrf, vnis in sorted(vrf_to_l3vnis.items()):
        if len(vnis) > 1:
            affected = sorted({h for v in vnis for h, _ in l3_entries[v]})
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="L3VNI_VRF_MISMATCH",
                    scope=f"VRF-{vrf}",
                    nodes=affected,
                    field="l3vni",
                    expected=f"single L3VNI for VRF {vrf}",
                    observed=sorted(vnis),
                    message=f"Tenant VRF '{vrf}' maps to inconsistent L3VNIs {sorted(vnis)} across VTEPs.",
                    remediation="Align VRF-to-L3VNI mapping identically across all leaf and border switches.",
                )
            )
    for vni, vrfs in sorted(l3vni_to_vrfs.items()):
        if len(vrfs) > 1:
            affected = sorted({h for h, _ in l3_entries[vni]})
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="L3VNI_COLLISION",
                    scope=f"L3VNI-{vni}",
                    nodes=affected,
                    field="vrf",
                    expected=f"unique VRF for L3VNI {vni}",
                    observed=sorted(vrfs),
                    message=f"L3VNI {vni} collides across multiple tenant VRFs {sorted(vrfs)}.",
                    remediation="Assign distinct L3VNI IDs per tenant VRF.",
                )
            )
    for shared_vni in sorted(set(vni_to_vlans.keys()) & set(l3vni_to_vrfs.keys())):
        affected = sorted({h for h, _ in l2_entries[shared_vni]} | {h for h, _ in l3_entries[shared_vni]})
        findings.append(
            EvpnFinding(
                severity="CRITICAL",
                category="VNI_L2_L3_COLLISION",
                scope=f"VNI-{shared_vni}",
                nodes=affected,
                field="vni",
                expected="disjoint L2VNI and L3VNI ranges",
                observed=shared_vni,
                message=f"VNI {shared_vni} is simultaneously configured as both an L2VNI and an L3VNI.",
                remediation="Segregate L2VNI and L3VNI allocation blocks.",
            )
        )

    # RD uniqueness across distinct VTEPs
    for rd_val, owners in sorted(rd_owners.items()):
        if len(owners) > 1:
            distinct_hosts = sorted({h for h, _, _ in owners})
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="DUPLICATE_RD_ACROSS_VTEPS",
                    scope=f"RD-{rd_val}",
                    nodes=distinct_hosts,
                    field="rd",
                    expected="unique <VTEP_IP>:<ID> per VTEP/service",
                    observed=rd_val,
                    message=f"Route Distinguisher {rd_val} is duplicated across {[f'{h}({svc})' for h, svc, _ in owners]}; EVPN Type-2/5 paths will be suppressed by RRs.",
                    remediation="Use 'rd auto' or '<loopback_ip>:<evi/vrf_id>' so every VTEP maintains a unique RD.",
                )
            )

    # RT symmetry across L2VNI and L3VNI
    for kind, grouped in (("L2VNI", l2_entries), ("L3VNI", l3_entries)):
        for vni, items in sorted(grouped.items()):
            export_sets = [frozenset(str(x) for x in entry.get("export_rts", [])) for _, entry in items]
            import_sets = [frozenset(str(x) for x in entry.get("import_rts", [])) for _, entry in items]
            hosts = [h for h, _ in items]

            # Per-node asymmetry or cross-node mismatch
            unique_exports = set(export_sets)
            unique_imports = set(import_sets)
            if len(unique_exports) > 1 or len(unique_imports) > 1 or unique_exports != unique_imports:
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="RT_ASYMMETRY_BLACKHOLE",
                        scope=f"{kind}-{vni}",
                        nodes=hosts,
                        field="import_rts/export_rts",
                        expected="symmetric identical RT sets across participating VTEPs",
                        observed={
                            h: {"export": sorted(e.get("export_rts", [])), "import": sorted(e.get("import_rts", []))}
                            for h, e in items
                        },
                        message=f"{kind} {vni} has asymmetric or mismatched import/export Route Targets across {hosts}.",
                        remediation="Align 'route-target both' (import/export) consistently on all participating VTEPs.",
                    )
                )

    # Anycast Gateway Virtual-MAC & SVI IP alignment (L2VNIs)
    for vni, items in sorted(l2_entries.items()):
        macs_by_host: dict[str, str] = {}
        svis_by_host: dict[str, str] = {}
        for host, entry in items:
            if entry.get("anycast_mac"):
                norm = normalize_mac(str(entry["anycast_mac"]))
                macs_by_host[host] = norm
                if is_multicast_mac(norm):
                    findings.append(
                        EvpnFinding(
                            severity="CRITICAL",
                            category="INVALID_MULTICAST_ANYCAST_MAC",
                            scope=f"L2VNI-{vni}",
                            nodes=[host],
                            field="anycast_mac",
                            expected="unicast locally-administered MAC",
                            observed=norm,
                            message=f"Anycast gateway MAC {norm} on {host} (L2VNI {vni}) has multicast bit set.",
                            remediation="Configure a unicast locally-administered MAC (e.g., 02:00:00:00:01:00).",
                        )
                    )
            if entry.get("svi_ip"):
                svis_by_host[host] = str(entry["svi_ip"])

        if len(set(macs_by_host.values())) > 1 or (
            norm_expected_mac and any(m != norm_expected_mac for m in macs_by_host.values())
        ):
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="ANYCAST_MAC_MISMATCH",
                    scope=f"L2VNI-{vni}",
                    nodes=sorted(macs_by_host.keys()),
                    field="anycast_mac",
                    expected=norm_expected_mac or sorted(set(macs_by_host.values()))[0],
                    observed=macs_by_host,
                    message=f"Distributed Anycast Gateway virtual-MAC diverges across leaves for L2VNI {vni}, causing ARP/roaming blackholes.",
                    remediation="Align virtual-router / anycast-gateway MAC identically across all fabric leaves.",
                )
            )
        if len(set(svis_by_host.values())) > 1:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="ANYCAST_GW_IP_MISMATCH",
                    scope=f"L2VNI-{vni}",
                    nodes=sorted(svis_by_host.keys()),
                    field="svi_ip",
                    expected=sorted(set(svis_by_host.values()))[0],
                    observed=svis_by_host,
                    message=f"Distributed SVI gateway IP diverges across leaves for L2VNI {vni}.",
                    remediation="Align SVI IP/mask identically on every leaf hosting L2VNI.",
                )
            )
    return findings


def _check_underlay_mtu(data: dict[str, Any]) -> list[EvpnFinding]:
    """Verify underlay P2P MTUs accommodate VXLAN overhead and jumbo target."""
    findings: list[EvpnFinding] = []
    meta = data.get("metadata") or {}
    target_underlay_mtu = int(meta.get("target_underlay_mtu", 9000))
    overhead = int(meta.get("vxlan_overhead_bytes", 50))

    overlay_mtus = [1500]
    for node in data["nodes"]:
        for sec in list(node.get("l2vnis", [])) + list(node.get("l3vnis", [])):
            if sec.get("overlay_mtu"):
                overlay_mtus.append(int(sec["overlay_mtu"]))
    max_overlay = max(overlay_mtus)
    min_required_underlay = max_overlay + overhead

    for link in data.get("underlay_links", []):
        a_node = str(link["a_node"])
        b_node = str(link["b_node"])
        a_mtu = int(link["a_mtu"])
        b_mtu = int(link["b_mtu"])
        scope = f"{a_node}:{link['a_iface']}<->{b_node}:{link['b_iface']}"

        if a_mtu != b_mtu:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="LINK_MTU_MISMATCH",
                    scope=scope,
                    nodes=[a_node, b_node],
                    field="underlay_mtu",
                    expected=f"symmetric >= {target_underlay_mtu}",
                    observed={a_node: a_mtu, b_node: b_mtu},
                    message=f"Underlay link {scope} has asymmetric MTU ({a_mtu} vs {b_mtu}).",
                    remediation=f"Set MTU symmetrically to {target_underlay_mtu} on both ends of P2P underlay link.",
                )
            )

        min_end = min(a_mtu, b_mtu)
        if min_end < min_required_underlay:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="UNDERLAY_MTU_BLACKHOLE",
                    scope=scope,
                    nodes=[a_node, b_node],
                    field="underlay_mtu",
                    expected=f">= {min_required_underlay} (overlay {max_overlay} + {overhead}B VXLAN)",
                    observed=min_end,
                    message=f"Underlay link {scope} MTU {min_end} cannot carry {max_overlay}B overlay + {overhead}B VXLAN header.",
                    remediation="Raise underlay physical/L3 interface MTU to >= 9000 bytes (DF bit prevents fragmentation).",
                )
            )
        elif min_end < target_underlay_mtu:
            findings.append(
                EvpnFinding(
                    severity="WARN",
                    category="UNDERLAY_BELOW_JUMBO_TARGET",
                    scope=scope,
                    nodes=[a_node, b_node],
                    field="underlay_mtu",
                    expected=target_underlay_mtu,
                    observed=min_end,
                    message=f"Underlay link {scope} MTU {min_end} passes 1550B minimum but falls short of {target_underlay_mtu}B jumbo target.",
                    remediation=f"Standardize underlay fabric link MTU to {target_underlay_mtu} bytes.",
                )
            )
    return findings


def _check_mlag_and_esi(nodes: list[dict[str, Any]]) -> list[EvpnFinding]:
    """Verify MLAG/vPC dual-primary hygiene, orphan ports, and EVPN ESI consistency."""
    findings: list[EvpnFinding] = []
    mlag_pairs: dict[str, list[tuple[str, dict[str, Any]]]] = defaultdict(list)
    esi_members: dict[str, list[tuple[str, dict[str, Any]]]] = defaultdict(list)

    for node in nodes:
        host = str(node["hostname"])
        mlag = node.get("mlag")
        if isinstance(mlag, dict):
            pair_id = str(mlag.get("pair_id", host))
            mlag_pairs[pair_id].append((host, mlag))

            pl_up = str(mlag.get("peer_link_state", "up")).lower() == "up"
            ka_up = str(mlag.get("keepalive_state", "up")).lower() == "up"
            if not pl_up and not ka_up:
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="MLAG_SPLIT_BRAIN_RISK",
                        scope=f"MLAG-{pair_id}",
                        nodes=[host],
                        field="peer_link/keepalive",
                        expected="up/up",
                        observed=f"{mlag.get('peer_link_state')}/{mlag.get('keepalive_state')}",
                        message=f"Node {host} lost both MLAG peer-link and keepalive, risking active/active split-brain.",
                        remediation="Restore peer-link and out-of-band keepalive before taking MLAG peer back into service.",
                    )
                )
            elif not pl_up or not ka_up:
                findings.append(
                    EvpnFinding(
                        severity="WARN",
                        category="MLAG_REDUNDANCY_DEGRADED",
                        scope=f"MLAG-{pair_id}",
                        nodes=[host],
                        field="peer_link/keepalive",
                        expected="up/up",
                        observed=f"{mlag.get('peer_link_state')}/{mlag.get('keepalive_state')}",
                        message=f"Node {host} MLAG peer-link or keepalive is down.",
                        remediation="Restore degraded MLAG control path immediately.",
                    )
                )

            if mlag.get("dual_primary_detection_enabled") is False:
                findings.append(
                    EvpnFinding(
                        severity="WARN",
                        category="MLAG_NO_DUAL_PRIMARY_DETECTION",
                        scope=f"MLAG-{pair_id}",
                        nodes=[host],
                        field="dual_primary_detection_enabled",
                        expected=True,
                        observed=False,
                        message=f"MLAG node {host} lacks dual-primary detection / reload-delay protection.",
                        remediation="Enable 'dual-primary detection' (Arista) or 'auto-recovery' (NX-OS vPC) over OOB keepalive.",
                    )
                )

            orphans = mlag.get("orphan_ports") or []
            if orphans:
                findings.append(
                    EvpnFinding(
                        severity="WARN",
                        category="MLAG_ORPHAN_PORT_EXPOSED",
                        scope=f"MLAG-{pair_id}",
                        nodes=[host],
                        field="orphan_ports",
                        expected=[],
                        observed=orphans,
                        message=f"Single-homed orphan port(s) {orphans} on {host} face outage during peer reload.",
                        remediation="Dual-home critical hosts via MLAG/ESI or apply 'mlag orphan-port suspend' where required.",
                    )
                )

        for link in node.get("esi_links", []):
            esi = str(link.get("esi", "")).strip().lower()
            if not esi or re.fullmatch(r"[0:.-]+", esi):
                continue
            esi_members[esi].append((host, link))
            if link.get("active") is False:
                findings.append(
                    EvpnFinding(
                        severity="WARN",
                        category="ESI_MEMBER_DOWN",
                        scope=f"ESI-{esi}",
                        nodes=[host],
                        field="active",
                        expected=True,
                        observed=False,
                        message=f"EVPN ESI {esi} member {link.get('interface')} on {host} is operationally down.",
                        remediation="Inspect access LACP member link and transceiver health.",
                    )
                )

    for pair_id, entries in sorted(mlag_pairs.items()):
        if len(entries) == 2:
            macs = {h: normalize_mac(str(m["system_mac"])) for h, m in entries if m.get("system_mac")}
            if len(set(macs.values())) > 1:
                findings.append(
                    EvpnFinding(
                        severity="CRITICAL",
                        category="MLAG_SYSTEM_MAC_MISMATCH",
                        scope=f"MLAG-{pair_id}",
                        nodes=sorted(macs.keys()),
                        field="system_mac",
                        expected="matching MLAG system-id",
                        observed=macs,
                        message=f"MLAG pair {pair_id} peers advertise mismatched LACP system MACs {macs}.",
                        remediation="Align MLAG/vPC system-mac identically on both peer switches.",
                    )
                )

    for esi, entries in sorted(esi_members.items()):
        distinct_hosts = sorted({h for h, _ in entries})
        if len(distinct_hosts) < 2:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="ESI_SINGLE_HOMED_ORPHAN",
                    scope=f"ESI-{esi}",
                    nodes=distinct_hosts,
                    field="esi_peers",
                    expected=">= 2 VTEPs sharing non-zero ESI",
                    observed=distinct_hosts,
                    message=f"Non-zero EVPN ESI {esi} is active on only one VTEP ({distinct_hosts}); peer missing or misconfigured.",
                    remediation="Configure identical Type-0/Type-3 ESI on redundant peer leaf or convert to single-homed port.",
                )
            )
            continue

        sys_ids = {h: str(e.get("lacp_system_id", "")).lower() for h, e in entries if e.get("lacp_system_id")}
        if len(set(sys_ids.values())) > 1:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="ESI_LACP_ID_MISMATCH",
                    scope=f"ESI-{esi}",
                    nodes=distinct_hosts,
                    field="lacp_system_id",
                    expected="identical LACP system-id across ESI peers",
                    observed=sys_ids,
                    message=f"EVPN ESI {esi} peers disagree on LACP system-id {sys_ids}.",
                    remediation="Match LACP system-id across all leaves participating in the ESI bundle.",
                )
            )

        df_modes = {h: str(e.get("df_election_mode", "")).lower() for h, e in entries if e.get("df_election_mode")}
        if len(set(df_modes.values())) > 1:
            findings.append(
                EvpnFinding(
                    severity="CRITICAL",
                    category="ESI_DF_MODE_MISMATCH",
                    scope=f"ESI-{esi}",
                    nodes=distinct_hosts,
                    field="df_election_mode",
                    expected="consistent DF election algorithm",
                    observed=df_modes,
                    message=f"EVPN ESI {esi} peers use conflicting Designated Forwarder election modes {df_modes}, risking BUM loops.",
                    remediation="Standardize DF election mode (e.g., modulus or preference-based) across all ESI peers.",
                )
            )
    return findings


def check_fabric_consistency(data: dict[str, Any]) -> EvpnConsistencyReport:
    """Run all EVPN-VXLAN consistency checks across fabric nodes and underlay links."""
    nodes = data["nodes"]
    meta = data.get("metadata") or {}
    expected_mac = meta.get("expected_anycast_mac")

    findings: list[EvpnFinding] = []
    findings.extend(_check_vtep_reachability(nodes))
    findings.extend(_check_vni_rd_rt_and_anycast(nodes, expected_mac))
    findings.extend(_check_underlay_mtu(data))
    findings.extend(_check_mlag_and_esi(nodes))

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    elif sev_counts.get("INFO", 0) > 0:
        status = "INFO_ONLY"
    else:
        status = "CONSISTENT"

    vteps_count = sum(1 for n in nodes if n.get("vtep_ip"))
    return EvpnConsistencyReport(
        fabric_id=str(meta.get("fabric_id", "evpn-vxlan-fabric")),
        status=status,
        nodes_evaluated=len(nodes),
        vteps_evaluated=vteps_count,
        underlay_links_evaluated=len(data.get("underlay_links", [])),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        findings=findings,
    )


def render_json(report: EvpnConsistencyReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: EvpnConsistencyReport) -> str:
    """Render operator Markdown EVPN-VXLAN consistency report."""
    lines = [
        f"# EVPN-VXLAN Fabric Consistency Report (`{report.fabric_id}`)",
        "",
        f"- **Status:** `{report.status}`",
        (
            f"- **Nodes:** {report.nodes_evaluated} | **VTEPs:** {report.vteps_evaluated} | "
            f"**Underlay Links:** {report.underlay_links_evaluated}"
        ),
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
    ]
    if not report.findings:
        lines.append("Fabric underlay, VTEPs, VNIs, RDs/RTs, Anycast GW MACs, and MLAG/ESI state are fully consistent.")
        return "\n".join(lines)

    lines.extend([
        "## Fabric Consistency Findings",
        "",
        "| Severity | Scope | Nodes | Category | Expected | Observed | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for item in report.findings:
        exp_s = json.dumps(item.expected) if isinstance(item.expected, (dict, list)) else str(item.expected)
        obs_s = json.dumps(item.observed) if isinstance(item.observed, (dict, list)) else str(item.observed)
        lines.append(
            f"| `{item.severity}` | `{item.scope}` | `{', '.join(item.nodes)}` | "
            f"`{item.category}` | `{exp_s}` | `{obs_s}` | {item.message} |"
        )
    lines.extend([
        "",
        "## Pre-Remediation Guardrail",
        "",
        "> Changing an active L2VNI/L3VNI, Anycast Gateway MAC, or MLAG system-mac causes momentary forwarding/ARP blackholes; drain leaf traffic via BGP/EVPN maintenance mode (`bgp maintenance`) or schedule a change window with checkpoint rollback.",
    ])
    return "\n".join(lines)


def should_fail(report: EvpnConsistencyReport, fail_on: str) -> bool:
    """Determine if findings exceed --fail-on threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Verify Arista/Juniper/Cisco EVPN-VXLAN fabric consistency."
    )
    parser.add_argument(
        "--fabric",
        type=Path,
        default=base_dir / "fabric_state.json",
        help="Path to fabric_state.json (default: bundled synthetic fixture).",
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
        data = load_fabric_state(args.fabric)
    except EvpnFabricInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = check_fabric_consistency(data)
    LOGGER.info(
        "Evaluated %d nodes (%d VTEPs, %d underlay links) -> status=%s findings=%d",
        report.nodes_evaluated,
        report.vteps_evaluated,
        report.underlay_links_evaluated,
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
