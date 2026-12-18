#!/usr/bin/env python3
"""Multicast PIM RPF, Anycast-RP MSDP, IGMP Querier & SSM Range Auditor (stdlib only).

Validates:
- PIM RPF interface and neighbor parity against unicast / MBGP RIB
- Anycast-RP MSDP peer update-source IP uniqueness (rejects shared Anycast loopback)
- IGMP lowest-IP querier determinism and snooping querier presence
- SSM 232.0.0.0/8 range compliance, IGMPv3 readiness, and ASM-in-SSM detection
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_mcast_rpf_auditor")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
SSM_STANDARD_NET = ipaddress.IPv4Network("232.0.0.0/8")
MCAST_IPV4_NET = ipaddress.IPv4Network("224.0.0.0/4")


class McastRpfInputError(ValueError):
    """Raised when multicast audit snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class McastFinding:
    """Single multicast RPF, MSDP, IGMP, or SSM compliance finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class RouterAuditSummary:
    """Evaluated summary for one multicast router."""

    router_name: str
    platform: str
    status: str
    rpf_checks_total: int
    rpf_mismatches: int
    msdp_peers_total: int
    ssm_compliant: bool


@dataclass(frozen=True)
class IgmpSegmentSummary:
    """Evaluated summary for one L2/L3 IGMP VLAN segment."""

    vlan_id: int
    subnet: str
    status: str
    igmp_version: int
    expected_lowest_querier_ip: str | None
    observed_active_querier_ip: str | None


@dataclass(frozen=True)
class McastAuditReport:
    """Aggregated multicast RPF, MSDP, IGMP, and SSM audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    routers_evaluated: int
    segments_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    router_summaries: list[RouterAuditSummary]
    segment_summaries: list[IgmpSegmentSummary]
    findings: list[McastFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_ipv4(value: Any, field_name: str) -> ipaddress.IPv4Address:
    if not isinstance(value, str) or not value.strip():
        raise McastRpfInputError(f"Field '{field_name}' must be a non-empty IPv4 address string.")
    try:
        return ipaddress.IPv4Address(value.strip())
    except ipaddress.AddressValueError as exc:
        raise McastRpfInputError(f"Field '{field_name}' has invalid IPv4 address '{value}': {exc}") from exc


def _require_ipv4_net(value: Any, field_name: str) -> ipaddress.IPv4Network:
    if not isinstance(value, str) or not value.strip():
        raise McastRpfInputError(f"Field '{field_name}' must be a non-empty IPv4 CIDR/address string.")
    try:
        return ipaddress.IPv4Network(value.strip(), strict=False)
    except (ipaddress.AddressValueError, ipaddress.NetmaskValueError) as exc:
        raise McastRpfInputError(f"Field '{field_name}' has invalid IPv4 prefix '{value}': {exc}") from exc


def _require_int(value: Any, field_name: str, minimum: int | None = None, maximum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise McastRpfInputError(f"Field '{field_name}' must be an integer, got {type(value).__name__}.")
    if minimum is not None and value < minimum:
        raise McastRpfInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    if maximum is not None and value > maximum:
        raise McastRpfInputError(f"Field '{field_name}' must be <= {maximum}, got {value}.")
    return value


def _validate_router(rtr: Any, idx: int) -> dict[str, Any]:
    if not isinstance(rtr, dict):
        raise McastRpfInputError(f"Router entry at index {idx} must be a JSON object.")
    name = str(rtr.get("router_name", "")).strip()
    if not name:
        raise McastRpfInputError(f"Router entry at index {idx} missing non-empty 'router_name'.")

    rpf_entries = rtr.get("rpf_entries", [])
    if not isinstance(rpf_entries, list):
        raise McastRpfInputError(f"Router '{name}' field 'rpf_entries' must be a list.")
    for r_idx, entry in enumerate(rpf_entries):
        if not isinstance(entry, dict):
            raise McastRpfInputError(f"Router '{name}' rpf_entries[{r_idx}] must be an object.")
        _require_ipv4(entry.get("source_ip"), f"{name}.rpf_entries[{r_idx}].source_ip")
        _require_ipv4(entry.get("group_ip"), f"{name}.rpf_entries[{r_idx}].group_ip")
        if not str(entry.get("pim_rpf_intf", "")).strip():
            raise McastRpfInputError(f"Router '{name}' rpf_entries[{r_idx}] missing 'pim_rpf_intf'.")
        if not str(entry.get("unicast_rib_intf", "")).strip():
            raise McastRpfInputError(f"Router '{name}' rpf_entries[{r_idx}] missing 'unicast_rib_intf'.")

    anycast = rtr.get("anycast_rp")
    if anycast is not None:
        if not isinstance(anycast, dict):
            raise McastRpfInputError(f"Router '{name}' field 'anycast_rp' must be an object or null.")
        if anycast.get("rp_ip") is not None:
            _require_ipv4(anycast["rp_ip"], f"{name}.anycast_rp.rp_ip")
        peers = anycast.get("msdp_peers", [])
        if not isinstance(peers, list):
            raise McastRpfInputError(f"Router '{name}' anycast_rp.msdp_peers must be a list.")
        for p_idx, peer in enumerate(peers):
            if not isinstance(peer, dict):
                raise McastRpfInputError(f"Router '{name}' msdp_peers[{p_idx}] must be an object.")
            _require_ipv4(peer.get("peer_ip"), f"{name}.msdp_peers[{p_idx}].peer_ip")
            _require_ipv4(peer.get("update_source_ip"), f"{name}.msdp_peers[{p_idx}].update_source_ip")

    ssm = rtr.get("ssm_policy")
    if ssm is not None:
        if not isinstance(ssm, dict):
            raise McastRpfInputError(f"Router '{name}' field 'ssm_policy' must be an object.")
        if ssm.get("ssm_range") is not None:
            _require_ipv4_net(ssm["ssm_range"], f"{name}.ssm_policy.ssm_range")
        for g_idx, grp in enumerate(ssm.get("configured_ssm_groups", [])):
            _require_ipv4_net(grp, f"{name}.ssm_policy.configured_ssm_groups[{g_idx}]")
        for a_idx, grp in enumerate(ssm.get("asm_groups_in_ssm_range", [])):
            _require_ipv4_net(grp, f"{name}.ssm_policy.asm_groups_in_ssm_range[{a_idx}]")

    return rtr


def _validate_segment(seg: Any, idx: int) -> dict[str, Any]:
    if not isinstance(seg, dict):
        raise McastRpfInputError(f"IGMP segment at index {idx} must be a JSON object.")
    vlan_id = _require_int(seg.get("vlan_id"), f"igmp_segments[{idx}].vlan_id", minimum=1, maximum=4094)
    _require_ipv4_net(seg.get("subnet"), f"igmp_segments[{idx}].subnet")
    _require_int(seg.get("igmp_version", 3), f"igmp_segments[{idx}].igmp_version", minimum=1, maximum=3)
    svis = seg.get("igmp_querier_enabled_svis", [])
    if not isinstance(svis, list):
        raise McastRpfInputError(f"VLAN {vlan_id} 'igmp_querier_enabled_svis' must be a list.")
    for s_idx, svi in enumerate(svis):
        if not isinstance(svi, dict):
            raise McastRpfInputError(f"VLAN {vlan_id} svi[{s_idx}] must be an object.")
        _require_ipv4(svi.get("ip"), f"vlan_{vlan_id}.svis[{s_idx}].ip")
    if seg.get("observed_active_querier_ip") is not None:
        _require_ipv4(seg["observed_active_querier_ip"], f"vlan_{vlan_id}.observed_active_querier_ip")
    if seg.get("expected_primary_querier_ip") is not None:
        _require_ipv4(seg["expected_primary_querier_ip"], f"vlan_{vlan_id}.expected_primary_querier_ip")
    return seg


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate multicast audit JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise McastRpfInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise McastRpfInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise McastRpfInputError("Snapshot root must be a JSON object.")

    routers = doc.get("routers")
    segments = doc.get("igmp_segments", [])
    if not isinstance(routers, list) or not routers:
        raise McastRpfInputError("Snapshot must include a non-empty 'routers' list.")
    if not isinstance(segments, list):
        raise McastRpfInputError("Field 'igmp_segments' must be a list.")

    return {
        "metadata": doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {},
        "routers": [_validate_router(r, i) for i, r in enumerate(routers)],
        "igmp_segments": [_validate_segment(s, i) for i, s in enumerate(segments)],
    }


def _evaluate_router(
    rtr: dict[str, Any],
    anycast_rp_groups: dict[str, list[tuple[str, str]]],
) -> tuple[RouterAuditSummary, list[McastFinding]]:
    findings: list[McastFinding] = []
    name = str(rtr["router_name"])
    platform = str(rtr.get("platform", "IOS-XE"))

    rpf_entries: list[dict[str, Any]] = rtr.get("rpf_entries", [])
    rpf_mismatches = 0

    for entry in rpf_entries:
        src = str(entry["source_ip"])
        grp = str(entry["group_ip"])
        subj = f"{src}->{grp}"
        pim_intf = str(entry["pim_rpf_intf"]).strip()
        pim_nbr = entry.get("pim_rpf_nbr")
        unicast_intf = str(entry["unicast_rib_intf"]).strip()
        unicast_nbr = entry.get("unicast_rib_nbr")
        mbgp_intf = entry.get("mbgp_rib_intf")
        mbgp_nbr = entry.get("mbgp_rib_nbr")
        preferred_rib = str(entry.get("expected_rpf_rib", "auto")).lower()

        if preferred_rib == "mbgp" or (preferred_rib == "auto" and mbgp_intf):
            exp_intf = str(mbgp_intf).strip()
            exp_nbr = mbgp_nbr
            rib_source = "MBGP SAFI-2"
        else:
            exp_intf = unicast_intf
            exp_nbr = unicast_nbr
            rib_source = "Unicast RIB"

        if pim_intf != exp_intf or (exp_nbr is not None and pim_nbr != exp_nbr):
            rpf_mismatches += 1
            findings.append(
                McastFinding(
                    severity="CRITICAL",
                    category="PIM_RPF_INTERFACE_MISMATCH",
                    scope=name,
                    subject=subj,
                    observed=f"{pim_intf} (nbr={pim_nbr})",
                    expected=f"{exp_intf} (nbr={exp_nbr}) via {rib_source}",
                    message=f"PIM RPF interface/neighbor ({pim_intf}) diverges from {rib_source} ({exp_intf}); RPF drops expected.",
                    remediation="Align unicast/MBGP RIB or configure an explicit `ip mroute` only for intentional topology split; verify `show ip rpf`.",
                )
            )

        if entry.get("pim_neighbor_up_on_rpf_intf") is False:
            rpf_mismatches += 1
            findings.append(
                McastFinding(
                    severity="CRITICAL",
                    category="PIM_MISSING_ON_RPF_INTERFACE",
                    scope=name,
                    subject=subj,
                    observed=f"{pim_intf}: pim_up=False",
                    expected=f"{pim_intf}: pim_up=True",
                    message=f"RPF winning interface {pim_intf} lacks an active PIM neighbor; (*,G)/(S,G) Joins cannot propagate upstream.",
                    remediation=f"Enable `ip pim sparse-mode` on {pim_intf} on both ends and confirm `show ip pim neighbor`.",
                )
            )

        if str(entry.get("rpf_protocol", "")).lower() == "static_mroute" and not entry.get("static_mroute_justified", False):
            findings.append(
                McastFinding(
                    severity="WARN",
                    category="STATIC_MROUTE_RPF_OVERRIDE",
                    scope=name,
                    subject=subj,
                    observed="static_mroute (unjustified)",
                    expected="IGP/MBGP-derived RPF or documented static mroute",
                    message="PIM RPF relies on an undocumented static `ip mroute` override that masks underlying RIB/MBGP asymmetry.",
                    remediation="Document the static mroute exception or redistribute/align MBGP SAFI-2 and unicast IGP metrics.",
                )
            )

        ecmp_paths = int(entry.get("ecmp_paths_count", 1))
        if ecmp_paths > 1 and entry.get("ecmp_multipath_enabled") is False:
            findings.append(
                McastFinding(
                    severity="WARN",
                    category="PIM_ECMP_MULTIPATH_DISABLED",
                    scope=name,
                    subject=subj,
                    observed=f"ecmp_paths={ecmp_paths}, multipath=False",
                    expected="ip multicast multipath enabled",
                    message="Multiple ECMP paths exist toward source, but `ip multicast multipath` is disabled, pinning RPF to highest-IP neighbor.",
                    remediation="Configure `ip multicast multipath` (and `s-g-hash next-hop-based` if needed) to balance (S,G) Joins.",
                )
            )

    anycast = rtr.get("anycast_rp") or {}
    msdp_peers: list[dict[str, Any]] = anycast.get("msdp_peers", [])
    rp_ip_str = anycast.get("rp_ip")
    if rp_ip_str:
        rp_ip = str(ipaddress.IPv4Address(str(rp_ip_str).strip()))
        use_rfc4610 = bool(anycast.get("anycast_rp_rfc4610", False))

        if not msdp_peers and not use_rfc4610:
            findings.append(
                McastFinding(
                    severity="CRITICAL",
                    category="ANYCAST_RP_MISSING_SA_SYNC",
                    scope=name,
                    subject=f"RP-{rp_ip}",
                    observed="msdp_peers=0, rfc4610=False",
                    expected="MSDP mesh or RFC 4610 Anycast-RP local RP-set",
                    message=f"Anycast-RP {rp_ip} has neither MSDP SA sync nor RFC 4610 PIM Anycast-RP; sources registering on peer RPs stay invisible.",
                    remediation="Establish MSDP peering between unique RP loopbacks (`ip msdp peer <peer> connect-source Loopback1`) or configure RFC 4610 `ip pim anycast-rp`.",
                )
            )

        for peer in msdp_peers:
            p_ip = str(ipaddress.IPv4Address(str(peer["peer_ip"]).strip()))
            src_ip = str(ipaddress.IPv4Address(str(peer["update_source_ip"]).strip()))
            anycast_rp_groups[rp_ip].append((name, src_ip))

            if src_ip == rp_ip:
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="MSDP_SOURCE_USES_SHARED_ANYCAST_RP",
                        scope=name,
                        subject=f"msdp-peer-{p_ip}",
                        observed=f"update_source={src_ip} == rp_ip={rp_ip}",
                        expected="Unique per-RP router loopback IP (!= shared Anycast RP IP)",
                        message=f"MSDP peer {p_ip} sources TCP/639 from shared Anycast RP IP {rp_ip}; TCP session collides with itself and breaks SA state.",
                        remediation="Create a dedicated unique Loopback1 `/32` per RP and set `ip msdp peer <peer> connect-source Loopback1`.",
                    )
                )

            if str(peer.get("state", "established")).lower() != "established":
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="MSDP_PEER_NOT_ESTABLISHED",
                        scope=name,
                        subject=f"msdp-peer-{p_ip}",
                        observed=peer.get("state"),
                        expected="established",
                        message=f"MSDP session to {p_ip} is not Established; active source (S,G) SA advertisements are missing.",
                        remediation="Verify TCP port 639 reachability, `ip msdp originator-id`, and `connect-source` loopback routing.",
                    )
                )

            if len(msdp_peers) >= 2 and not str(peer.get("mesh_group", "")).strip():
                findings.append(
                    McastFinding(
                        severity="WARN",
                        category="MSDP_MESH_GROUP_MISSING",
                        scope=name,
                        subject=f"msdp-peer-{p_ip}",
                        observed="mesh_group=none",
                        expected="named mesh-group across Anycast RPs",
                        message="Multiple MSDP peers exist without `ip msdp mesh-group`; redundant SA flooding and RPF checks increase CPU load.",
                        remediation="Assign all Anycast-RP MSDP peers to a shared `ip msdp mesh-group <name>`.",
                    )
                )

    ssm_ok = True
    ssm = rtr.get("ssm_policy") or {}
    if ssm.get("ssm_enabled", False):
        ssm_range = _require_ipv4_net(ssm.get("ssm_range", "232.0.0.0/8"), f"{name}.ssm_policy.ssm_range")
        override_ok = bool(ssm.get("nonstandard_ssm_override_approved", False))

        if not ssm_range.subnet_of(SSM_STANDARD_NET):
            ssm_ok = False
            if not ssm_range.subnet_of(MCAST_IPV4_NET):
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="INVALID_MULTICAST_GROUP_ADDRESS",
                        scope=name,
                        subject="ssm_range",
                        observed=str(ssm_range),
                        expected="232.0.0.0/8 (inside 224.0.0.0/4)",
                        message=f"Configured SSM range {ssm_range} is outside IPv4 multicast space 224.0.0.0/4.",
                        remediation="Correct `ip pim ssm default` (232.0.0.0/8).",
                    )
                )
            elif override_ok:
                findings.append(
                    McastFinding(
                        severity="WARN",
                        category="SSM_NONSTANDARD_RANGE_RISK",
                        scope=name,
                        subject="ssm_range",
                        observed=str(ssm_range),
                        expected="232.0.0.0/8",
                        message=f"SSM uses approved non-IANA-standard prefix {ssm_range}; receiver IGMPv3/ACL drift risks ASM overlap.",
                        remediation="Ensure every L3 router and host OS aligns on the custom SSM ACL or migrate to 232.0.0.0/8.",
                    )
                )
            else:
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="SSM_RANGE_OUTSIDE_232_8",
                        scope=name,
                        subject="ssm_range",
                        observed=str(ssm_range),
                        expected="232.0.0.0/8",
                        message=f"SSM range {ssm_range} falls outside RFC 4607 232.0.0.0/8 without an approved nonstandard range policy.",
                        remediation="Set `ip pim ssm default` so SSM stays strictly inside 232.0.0.0/8.",
                    )
                )

        for grp_str in ssm.get("configured_ssm_groups", []):
            grp_net = _require_ipv4_net(grp_str, f"{name}.configured_ssm_groups")
            if not grp_net.subnet_of(MCAST_IPV4_NET):
                ssm_ok = False
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="INVALID_MULTICAST_GROUP_ADDRESS",
                        scope=name,
                        subject=f"ssm-group-{grp_net}",
                        observed=str(grp_net),
                        expected="232.0.0.0/8",
                        message=f"Configured SSM group {grp_net} is not a valid IPv4 multicast address.",
                        remediation="Replace invalid address with a 232.0.0.0/8 SSM channel.",
                    )
                )
            elif not grp_net.subnet_of(SSM_STANDARD_NET) and not override_ok:
                ssm_ok = False
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="SSM_GROUP_OUTSIDE_232_8",
                        scope=name,
                        subject=f"ssm-group-{grp_net}",
                        observed=str(grp_net),
                        expected="232.0.0.0/8",
                        message=f"SSM application group {grp_net} is outside 232.0.0.0/8 and will trigger ASM (*,G) RP dependency.",
                        remediation="Move SSM channel into 232.0.0.0/8 or define a consistent SSM range ACL.",
                    )
                )

        for asm_str in ssm.get("asm_groups_in_ssm_range", []):
            asm_net = _require_ipv4_net(asm_str, f"{name}.asm_groups_in_ssm_range")
            if asm_net.subnet_of(SSM_STANDARD_NET):
                ssm_ok = False
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="ASM_TREE_INSIDE_SSM_RANGE",
                        scope=name,
                        subject=f"asm-in-ssm-{asm_net}",
                        observed=str(asm_net),
                        expected="Zero (*,G) ASM state inside 232.0.0.0/8",
                        message=f"Shared (*,G) ASM group or RP mapping {asm_net} detected inside reserved SSM 232.0.0.0/8 range.",
                        remediation="Remove RP mappings covering 232.0.0.0/8 and enable `ip pim ssm default`.",
                    )
                )

        if ssm.get("igmpv3_enabled_on_receivers") is False:
            if ssm.get("ssm_mapping_configured", False):
                findings.append(
                    McastFinding(
                        severity="WARN",
                        category="SSM_RELYING_ON_STATIC_MAPPING",
                        scope=name,
                        subject="igmpv3-receivers",
                        observed="igmpv3=False, ssm_mapping=True",
                        expected="Native IGMPv3 on receiver VLANs",
                        message="Receivers lack IGMPv3 and depend on static IGMP SSM mapping; source changes require router reconfiguration.",
                        remediation="Upgrade host stacks and SVIs to `ip igmp version 3`.",
                    )
                )
            else:
                ssm_ok = False
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="SSM_REQUIRES_IGMPV3_OR_SSM_MAP",
                        scope=name,
                        subject="igmpv3-receivers",
                        observed="igmpv3=False, ssm_mapping=False",
                        expected="ip igmp version 3 on receiver SVIs",
                        message="SSM is enabled without IGMPv3 or SSM-mapping; IGMPv2 (*,G) reports cannot subscribe to (S,G) channels.",
                        remediation="Configure `ip igmp version 3` on all receiver-facing L3 interfaces.",
                    )
                )

    sev_counts = Counter(f.severity for f in findings)
    status = "CRITICAL" if sev_counts.get("CRITICAL", 0) > 0 else ("WARN" if sev_counts.get("WARN", 0) > 0 else "HEALTHY")
    summary = RouterAuditSummary(
        router_name=name,
        platform=platform,
        status=status,
        rpf_checks_total=len(rpf_entries),
        rpf_mismatches=rpf_mismatches,
        msdp_peers_total=len(msdp_peers),
        ssm_compliant=ssm_ok,
    )
    return summary, findings


def _evaluate_segment(seg: dict[str, Any]) -> tuple[IgmpSegmentSummary, list[McastFinding]]:
    findings: list[McastFinding] = []
    vlan_id = int(seg["vlan_id"])
    subnet = str(seg["subnet"])
    igmp_ver = int(seg.get("igmp_version", 3))
    snooping = bool(seg.get("snooping_enabled", True))
    svis: list[dict[str, Any]] = seg.get("igmp_querier_enabled_svis", [])
    obs_raw = seg.get("observed_active_querier_ip")
    exp_raw = seg.get("expected_primary_querier_ip")
    obs_ip = str(ipaddress.IPv4Address(str(obs_raw).strip())) if obs_raw else None
    exp_ip = str(ipaddress.IPv4Address(str(exp_raw).strip())) if exp_raw else None

    lowest_ip: str | None = None
    if svis:
        ip_objs = sorted(ipaddress.IPv4Address(str(s["ip"]).strip()) for s in svis)
        lowest_ip = str(ip_objs[0])
    elif snooping:
        findings.append(
            McastFinding(
                severity="CRITICAL",
                category="IGMP_SNOOPING_WITHOUT_QUERIER",
                scope=f"VLAN-{vlan_id}",
                subject="igmp-querier",
                observed="snooping=True, queriers=0",
                expected=">= 1 active PIM/IGMP querier SVI",
                message=f"VLAN {vlan_id} ({subnet}) enables IGMP snooping without any active IGMP querier; multicast forwarding ages out after ~260s.",
                remediation="Enable `ip pim sparse-mode` on the VLAN SVI or configure an L2 `ip igmp snooping querier`.",
            )
        )

    if lowest_ip and obs_ip and obs_ip != lowest_ip:
        findings.append(
            McastFinding(
                severity="CRITICAL",
                category="IGMP_QUERIER_NOT_LOWEST_IP",
                scope=f"VLAN-{vlan_id}",
                subject="igmp-querier-election",
                observed=f"observed={obs_ip}",
                expected=f"lowest_ip={lowest_ip}",
                message=f"Active IGMP querier on VLAN {vlan_id} is {obs_ip}, contradicting lowest-IP deterministic election ({lowest_ip}); check for rogue L2 snooping querier.",
                remediation="Locate and disable unauthorized `ip igmp snooping querier` switches or verify L2 VLAN isolation.",
            )
        )

    if lowest_ip and exp_ip and exp_ip != lowest_ip:
        findings.append(
            McastFinding(
                severity="WARN",
                category="IGMP_QUERIER_NON_DETERMINISTIC_ASSIGNMENT",
                scope=f"VLAN-{vlan_id}",
                subject="igmp-querier-design",
                observed=f"expected_primary={exp_ip}, lowest_ip={lowest_ip}",
                expected=f"expected_primary == lowest_ip ({lowest_ip})",
                message=f"Design expects {exp_ip} as primary IGMP querier on VLAN {vlan_id}, but RFC 2236/3376 elects lowest IP ({lowest_ip}).",
                remediation="Assign the lowest SVI IP in the VLAN to the designated primary router or update runbooks to match lowest-IP determinism.",
            )
        )

    if seg.get("querier_election_stable") is False:
        findings.append(
            McastFinding(
                severity="WARN",
                category="IGMP_QUERIER_FLAPPING",
                scope=f"VLAN-{vlan_id}",
                subject="igmp-querier-stability",
                observed="stable=False",
                expected="stable=True",
                message=f"IGMP querier election on VLAN {vlan_id} is oscillating, indicating query-interval mismatch or L2 packet loss.",
                remediation="Standardize `ip igmp query-interval` across redundant SVIs and inspect spanning-tree/storm-control drops.",
            )
        )

    if seg.get("ssm_used_on_vlan", False) and igmp_ver < 3:
        findings.append(
            McastFinding(
                severity="WARN",
                category="IGMP_VERSION_BELOW_V3",
                scope=f"VLAN-{vlan_id}",
                subject="igmp-version",
                observed=f"IGMPv{igmp_ver}",
                expected="IGMPv3",
                message=f"VLAN {vlan_id} carries SSM traffic while configured for IGMPv{igmp_ver}.",
                remediation="Upgrade SVI and snooping to IGMPv3 (`ip igmp version 3`).",
            )
        )

    sev_counts = Counter(f.severity for f in findings)
    status = "CRITICAL" if sev_counts.get("CRITICAL", 0) > 0 else ("WARN" if sev_counts.get("WARN", 0) > 0 else "HEALTHY")
    summary = IgmpSegmentSummary(
        vlan_id=vlan_id,
        subnet=subnet,
        status=status,
        igmp_version=igmp_ver,
        expected_lowest_querier_ip=lowest_ip,
        observed_active_querier_ip=obs_ip,
    )
    return summary, findings


def audit_mcast_rpf(doc: dict[str, Any]) -> McastAuditReport:
    """Execute full multicast RPF, Anycast-RP MSDP, IGMP querier, and SSM audit."""
    findings: list[McastFinding] = []
    router_summaries: list[RouterAuditSummary] = []
    segment_summaries: list[IgmpSegmentSummary] = []
    anycast_rp_groups: dict[str, list[tuple[str, str]]] = defaultdict(list)

    for rtr in doc["routers"]:
        summary, r_findings = _evaluate_router(rtr, anycast_rp_groups)
        router_summaries.append(summary)
        findings.extend(r_findings)

    for rp_ip, entries in sorted(anycast_rp_groups.items()):
        by_src: dict[str, set[str]] = defaultdict(set)
        for rtr_name, src_ip in entries:
            by_src[src_ip].add(rtr_name)
        for src_ip, rtr_names in sorted(by_src.items()):
            if len(rtr_names) > 1:
                findings.append(
                    McastFinding(
                        severity="CRITICAL",
                        category="MSDP_DUPLICATE_SOURCE_IP",
                        scope=f"AnycastRP-{rp_ip}",
                        subject=f"msdp-source-{src_ip}",
                        observed=sorted(rtr_names),
                        expected="1 unique MSDP source loopback IP per RP",
                        message=f"Routers {sorted(rtr_names)} share MSDP update-source IP {src_ip} for Anycast-RP {rp_ip}; SA synchronization breaks.",
                        remediation="Assign globally unique `/32` MSDP connect-source loopbacks to each Anycast-RP router.",
                    )
                )

    for seg in doc["igmp_segments"]:
        seg_summary, s_findings = _evaluate_segment(seg)
        segment_summaries.append(seg_summary)
        findings.extend(s_findings)

    # Refresh router status if cross-router AnycastRP findings touched it? Keep router_summaries per-router and global findings sorted.
    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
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

    meta = doc.get("metadata") or {}
    return McastAuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        routers_evaluated=len(router_summaries),
        segments_evaluated=len(segment_summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        router_summaries=router_summaries,
        segment_summaries=segment_summaries,
        findings=findings,
    )


def render_json(report: McastAuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: McastAuditReport) -> str:
    """Render Markdown multicast audit report."""
    lines = [
        f"# Multicast RPF, Anycast-RP MSDP, IGMP & SSM Audit Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Routers Evaluated:** {report.routers_evaluated} | **IGMP Segments:** {report.segments_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Router Audit Summary",
        "",
        "| Router | Platform | Status | RPF Checks | RPF Mismatches | MSDP Peers | SSM Compliant |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for rs in report.router_summaries:
        lines.append(
            f"| `{rs.router_name}` | `{rs.platform}` | `{rs.status}` | {rs.rpf_checks_total} | "
            f"{rs.rpf_mismatches} | {rs.msdp_peers_total} | `{rs.ssm_compliant}` |"
        )

    if report.segment_summaries:
        lines.extend([
            "",
            "## IGMP Segment Summary",
            "",
            "| VLAN | Subnet | Status | IGMPv | Expected Lowest Querier | Observed Querier |",
            "| --- | --- | --- | --- | --- | --- |",
        ])
        for ss in report.segment_summaries:
            lines.append(
                f"| {ss.vlan_id} | `{ss.subnet}` | `{ss.status}` | v{ss.igmp_version} | "
                f"`{ss.expected_lowest_querier_ip}` | `{ss.observed_active_querier_ip}` |"
            )

    if not report.findings:
        lines.extend(["", "All multicast RPF, MSDP Anycast-RP, IGMP querier, and SSM checks passed."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: McastAuditReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"Multicast RPF/MSDP/IGMP/SSM Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Routers: {report.routers_evaluated} | Segments: {report.segments_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for rs in report.router_summaries:
        lines.append(
            f"  [{rs.status:<8}] {rs.router_name:<18} ({rs.platform}) rpf={rs.rpf_checks_total} "
            f"mismatches={rs.rpf_mismatches} msdp_peers={rs.msdp_peers_total} ssm_ok={rs.ssm_compliant}"
        )
    for ss in report.segment_summaries:
        lines.append(
            f"  [{ss.status:<8}] VLAN-{ss.vlan_id:<13} ({ss.subnet}) IGMPv{ss.igmp_version} "
            f"lowest={ss.expected_lowest_querier_ip} observed={ss.observed_active_querier_ip}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All multicast RPF, MSDP Anycast-RP, IGMP querier, and SSM baselines passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Audit PIM RPF parity, Anycast-RP MSDP uniqueness, IGMP lowest-IP querier determinism, and SSM 232.0.0.0/8 compliance."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to multicast JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except McastRpfInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_mcast_rpf(doc)
    LOGGER.info("Audited %d routers and %d segments -> status=%s exit=%d", report.routers_evaluated, report.segments_evaluated, report.status, report.exit_code)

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
