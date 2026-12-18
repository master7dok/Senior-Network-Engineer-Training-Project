#!/usr/bin/env python3
"""IPv6 ICMPv6 ACL, RA Guard, /127 vs /64 Mask & ULA Leakage Auditor (stdlib only).

Evaluates ordered IPv6 ACLs for blocked critical ICMPv6 types (Type 2 PTB,
128/129 Echo, 133-136 RS/RA/NS/NA) and shadowed rules, audits Catalyst/IOS-XE
interface ipv6 nd raguard roles on access vs uplink trunk ports, enforces RFC
4862 /64 SLAAC vs RFC 6164 /127 P2P prefix masks, and detects fc00::/7 ULA or
link-local leakage toward eBGP peers.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_ipv6_ndp_acl_auditor")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
ULA_NETWORK = ipaddress.IPv6Network("fc00::/7")
BOGON_V6_NETWORKS = (
    ("link_local", ipaddress.IPv6Network("fe80::/10")),
    ("loopback", ipaddress.IPv6Network("::1/128")),
    ("unspecified", ipaddress.IPv6Network("::/128")),
    ("multicast", ipaddress.IPv6Network("ff00::/8")),
    ("deprecated_sitelocal", ipaddress.IPv6Network("fec0::/10")),
    ("ipv4_mapped", ipaddress.IPv6Network("::ffff:0:0/96")),
)
VALID_INTF_ROLES = frozenset({"p2p_link", "lan_gateway", "access", "uplink_trunk"})
VALID_RAGUARD_ROLES = frozenset({"none", "host", "router"})
VALID_ACL_SCOPES = frozenset({"edge_transit", "lan_svi", "firewall"})
VALID_PEER_TYPES = frozenset({"ebgp_internet", "ebgp_partner", "ibgp"})
VALID_PROTOCOLS = frozenset({"ipv6", "icmpv6", "tcp", "udp"})


class Ipv6AuditInputError(ValueError):
    """Raised when IPv6 audit snapshot fails file or schema validation."""


@dataclass(frozen=True)
class Ipv6Finding:
    """Single IPv6 ACL, NDP/RA Guard, prefix mask, or ULA leak finding."""

    severity: str
    category: str
    device: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class DeviceSummary:
    """Aggregated evaluation summary for one router or switch."""

    hostname: str
    role: str
    status: str
    acls_audited: int
    interfaces_audited: int
    ebgp_peers_audited: int
    critical_count: int
    warn_count: int


@dataclass(frozen=True)
class Ipv6AuditReport:
    """Complete IPv6 NDP, ACL, prefix mask, and eBGP ULA audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    devices_audited: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    device_summaries: list[DeviceSummary]
    findings: list[Ipv6Finding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_bool(val: Any, field: str, ctx: str) -> bool:
    if not isinstance(val, bool):
        raise Ipv6AuditInputError(f"{ctx}: field '{field}' must be a boolean.")
    return val


def _require_int(val: Any, field: str, ctx: str, minimum: int = 0, maximum: int = 65535) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise Ipv6AuditInputError(f"{ctx}: field '{field}' must be an integer.")
    if val < minimum or val > maximum:
        raise Ipv6AuditInputError(f"{ctx}: field '{field}'={val} out of range [{minimum}..{maximum}].")
    return val


def _parse_v6_net(val: Any, field: str, ctx: str) -> ipaddress.IPv6Network:
    if not isinstance(val, str) or not val.strip():
        raise Ipv6AuditInputError(f"{ctx}: field '{field}' must be a valid IPv6 CIDR string.")
    try:
        return ipaddress.IPv6Network(val.strip(), strict=False)
    except ValueError as exc:
        raise Ipv6AuditInputError(f"{ctx}: invalid IPv6 prefix '{val}' in '{field}'.") from exc


def _validate_device(dev: Any, idx: int) -> dict[str, Any]:
    ctx = f"device[{idx}]"
    if not isinstance(dev, dict):
        raise Ipv6AuditInputError(f"{ctx} must be a JSON object.")
    host = str(dev.get("hostname", "")).strip()
    if not host:
        raise Ipv6AuditInputError(f"{ctx}: missing non-empty 'hostname'.")

    for a_i, acl in enumerate(dev.get("acls", [])):
        actx = f"device '{host}' acls[{a_i}]"
        if not isinstance(acl, dict) or not str(acl.get("name", "")).strip():
            raise Ipv6AuditInputError(f"{actx}: missing ACL object or 'name'.")
        scope = str(acl.get("scope", "edge_transit")).strip().lower()
        if scope not in VALID_ACL_SCOPES:
            raise Ipv6AuditInputError(f"{actx}: invalid scope '{scope}'.")
        _require_bool(acl.get("check_echo", True), "check_echo", actx)
        rules = acl.get("rules")
        if not isinstance(rules, list):
            raise Ipv6AuditInputError(f"{actx}: 'rules' must be a list.")
        for r_i, rule in enumerate(rules):
            rctx = f"{actx} rule[{r_i}]"
            if not isinstance(rule, dict):
                raise Ipv6AuditInputError(f"{rctx} must be an object.")
            _require_int(rule.get("seq", (r_i + 1) * 10), "seq", rctx, minimum=1, maximum=2147483647)
            action = str(rule.get("action", "")).strip().lower()
            if action not in {"permit", "deny"}:
                raise Ipv6AuditInputError(f"{rctx}: action '{action}' must be 'permit' or 'deny'.")
            proto = str(rule.get("protocol", "")).strip().lower()
            if proto not in VALID_PROTOCOLS:
                raise Ipv6AuditInputError(f"{rctx}: protocol '{proto}' not in {sorted(VALID_PROTOCOLS)}.")
            _parse_v6_net(rule.get("src", "::/0"), "src", rctx)
            _parse_v6_net(rule.get("dst", "::/0"), "dst", rctx)
            itypes = rule.get("icmp_types", [])
            if not isinstance(itypes, list):
                raise Ipv6AuditInputError(f"{rctx}: 'icmp_types' must be a list.")
            for it in itypes:
                _require_int(it, "icmp_types[]", rctx, minimum=0, maximum=255)

    for i_idx, intf in enumerate(dev.get("interfaces", [])):
        ictx = f"device '{host}' interfaces[{i_idx}]"
        if not isinstance(intf, dict) or not str(intf.get("name", "")).strip():
            raise Ipv6AuditInputError(f"{ictx}: missing interface 'name'.")
        irole = str(intf.get("role", "")).strip().lower()
        if irole not in VALID_INTF_ROLES:
            raise Ipv6AuditInputError(f"{ictx}: invalid interface role '{irole}'.")
        rg_role = str(intf.get("raguard_role", "none")).strip().lower()
        if rg_role not in VALID_RAGUARD_ROLES:
            raise Ipv6AuditInputError(f"{ictx}: invalid raguard_role '{rg_role}'.")
        _require_bool(intf.get("slaac_enabled", False), "slaac_enabled", ictx)
        _require_bool(intf.get("ra_suppress_all", False), "ra_suppress_all", ictx)
        _require_bool(intf.get("raguard_enabled", False), "raguard_enabled", ictx)
        pfxs = intf.get("ipv6_prefixes", [])
        if not isinstance(pfxs, list):
            raise Ipv6AuditInputError(f"{ictx}: 'ipv6_prefixes' must be a list.")
        for p in pfxs:
            _parse_v6_net(p, "ipv6_prefixes[]", ictx)

    for b_idx, peer in enumerate(dev.get("bgp_advertisements", [])):
        bctx = f"device '{host}' bgp_advertisements[{b_idx}]"
        if not isinstance(peer, dict) or not str(peer.get("peer_name", "")).strip():
            raise Ipv6AuditInputError(f"{bctx}: missing 'peer_name'.")
        ptype = str(peer.get("peer_type", "")).strip().lower()
        if ptype not in VALID_PEER_TYPES:
            raise Ipv6AuditInputError(f"{bctx}: invalid peer_type '{ptype}'.")
        _require_bool(peer.get("private_ula_allowed", False), "private_ula_allowed", bctx)
        _require_bool(peer.get("outbound_ula_filter_present", True), "outbound_ula_filter_present", bctx)
        advs = peer.get("advertised_prefixes", [])
        if not isinstance(advs, list):
            raise Ipv6AuditInputError(f"{bctx}: 'advertised_prefixes' must be a list.")
        for p in advs:
            _parse_v6_net(p, "advertised_prefixes[]", bctx)

    return dev


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate IPv6 audit JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise Ipv6AuditInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise Ipv6AuditInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise Ipv6AuditInputError("IPv6 audit snapshot root must be a JSON object.")
    if not isinstance(doc.get("devices"), list) or not doc["devices"]:
        raise Ipv6AuditInputError("Field 'devices' must be a non-empty list.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    devices = [_validate_device(d, i) for i, d in enumerate(doc["devices"])]
    return {"metadata": meta, "devices": devices}


def _rule_matches_packet(
    rule: dict[str, Any],
    protocol: str,
    src_ip: ipaddress.IPv6Address,
    dst_ip: ipaddress.IPv6Address,
    icmp_type: int | None = None,
) -> bool:
    r_proto = str(rule["protocol"]).lower()
    if r_proto != "ipv6" and r_proto != protocol:
        return False
    src_net = ipaddress.IPv6Network(str(rule.get("src", "::/0")), strict=False)
    dst_net = ipaddress.IPv6Network(str(rule.get("dst", "::/0")), strict=False)
    if src_ip not in src_net or dst_ip not in dst_net:
        return False
    itypes = rule.get("icmp_types", [])
    if r_proto == "icmpv6" and itypes:
        return icmp_type in itypes
    return True


def _eval_acl_packet(
    sorted_rules: list[dict[str, Any]],
    protocol: str,
    src: str,
    dst: str,
    icmp_type: int | None = None,
) -> str:
    src_ip = ipaddress.IPv6Address(src)
    dst_ip = ipaddress.IPv6Address(dst)
    for rule in sorted_rules:
        if _rule_matches_packet(rule, protocol, src_ip, dst_ip, icmp_type):
            return str(rule["action"]).lower()
    return "deny"  # IPv6 ACL implicit deny ipv6 any any


def _rule_covers(earlier: dict[str, Any], later: dict[str, Any]) -> bool:
    """Return True if earlier rule strictly covers later rule's traffic slice."""
    ep, lp = str(earlier["protocol"]).lower(), str(later["protocol"]).lower()
    if ep != "ipv6" and ep != lp:
        return False
    es = ipaddress.IPv6Network(str(earlier.get("src", "::/0")), strict=False)
    ls = ipaddress.IPv6Network(str(later.get("src", "::/0")), strict=False)
    ed = ipaddress.IPv6Network(str(earlier.get("dst", "::/0")), strict=False)
    ld = ipaddress.IPv6Network(str(later.get("dst", "::/0")), strict=False)
    if not (ls.subnet_of(es) and ld.subnet_of(ed)):
        return False
    if ep == "icmpv6":
        et = set(earlier.get("icmp_types", []))
        lt = set(later.get("icmp_types", []))
        if not et:
            return True
        return bool(lt) and lt.issubset(et)
    return True


def _audit_acls(dev: dict[str, Any]) -> list[Ipv6Finding]:
    findings: list[Ipv6Finding] = []
    host = str(dev["hostname"])

    for acl in dev.get("acls", []):
        aname = str(acl["name"])
        check_echo = bool(acl.get("check_echo", True))
        rules = sorted(acl["rules"], key=lambda r: int(r.get("seq", 0)))

        # Shadowed permit check (deny before permit covering same/narrower ICMPv6/traffic)
        for idx, later in enumerate(rules):
            if str(later["action"]).lower() != "permit":
                continue
            for earlier in rules[:idx]:
                if str(earlier["action"]).lower() == "deny" and _rule_covers(earlier, later):
                    findings.append(
                        Ipv6Finding(
                            severity="CRITICAL",
                            category="IPV6_ACL_RULE_SHADOWED",
                            device=host,
                            subject=f"{aname} seq {later.get('seq')}",
                            observed=f"deny seq {earlier.get('seq')} shadows permit seq {later.get('seq')}",
                            expected="specific permit entries ordered before broader deny entries",
                            message=f"ACL '{aname}' seq {later.get('seq')} permit rule is shadowed by earlier deny seq {earlier.get('seq')}.",
                            remediation=f"Reorder ACL '{aname}' so the permit entry has a lower sequence number than seq {earlier.get('seq')}.",
                        )
                    )
                    break

        # 1. ICMPv6 Type 2 Packet Too Big (PMTUD)
        if _eval_acl_packet(rules, "icmpv6", "2001:db8:ffff::1", "2001:db8:100::10", 2) != "permit":
            findings.append(
                Ipv6Finding(
                    severity="CRITICAL",
                    category="IPV6_ICMPV6_PTB_BLOCKED",
                    device=host,
                    subject=aname,
                    observed="ICMPv6 Type 2 (Packet Too Big) denied",
                    expected="permit icmp any any packet-too-big (RFC 4890)",
                    message=f"ACL '{aname}' drops ICMPv6 Type 2 (Packet Too Big), breaking IPv6 Path MTU Discovery and causing silent TCP stalls.",
                    remediation=f"Add 'permit icmp any any packet-too-big' above deny rules in '{aname}'.",
                )
            )

        # 2. ICMPv6 Types 133-136 (RS/RA/NS/NA)
        ndp_probes = [
            (133, "RS", "fe80::1", "ff02::2"),
            (134, "RA", "fe80::1", "ff02::1"),
            (135, "NS", "fe80::1", "ff02::1:ff00:1"),
            (136, "NA", "fe80::1", "fe80::2"),
        ]
        blocked_ndp = [
            f"{t}({lbl})"
            for t, lbl, src, dst in ndp_probes
            if _eval_acl_packet(rules, "icmpv6", src, dst, t) != "permit"
        ]
        if blocked_ndp:
            findings.append(
                Ipv6Finding(
                    severity="CRITICAL",
                    category="IPV6_ICMPV6_NDP_BLOCKED",
                    device=host,
                    subject=aname,
                    observed=f"blocked_types={blocked_ndp}",
                    expected="ICMPv6 types 133-136 (RS/RA/NS/NA) permitted",
                    message=f"ACL '{aname}' blocks critical Neighbor Discovery ICMPv6 message(s) {blocked_ndp}, breaking SLAAC/NDP/L2 resolution.",
                    remediation=f"Permit router-solicitation, router-advertisement, nd-ns, and nd-na (types 133-136) in '{aname}'.",
                )
            )

        # 3. ICMPv6 Types 128/129 (Echo Request/Reply)
        if check_echo:
            blocked_echo = [
                t for t in (128, 129)
                if _eval_acl_packet(rules, "icmpv6", "2001:db8:ffff::1", "2001:db8:100::10", t) != "permit"
            ]
            if blocked_echo:
                findings.append(
                    Ipv6Finding(
                        severity="WARN",
                        category="IPV6_ICMPV6_ECHO_BLOCKED",
                        device=host,
                        subject=aname,
                        observed=f"blocked_echo_types={blocked_echo}",
                        expected="ICMPv6 Echo 128/129 permitted (or rate-limited per RFC 4890)",
                        message=f"ACL '{aname}' drops ICMPv6 Echo types {blocked_echo}, impairing IPv6 diagnostic reachability.",
                        remediation=f"Permit 'echo-request' / 'echo-reply' (with CoPP rate-limit) in '{aname}' per RFC 4890.",
                    )
                )

    return findings


def _audit_interfaces(dev: dict[str, Any]) -> list[Ipv6Finding]:
    findings: list[Ipv6Finding] = []
    host = str(dev["hostname"])

    for intf in dev.get("interfaces", []):
        iname = str(intf["name"])
        role = str(intf["role"]).lower()
        slaac = bool(intf.get("slaac_enabled", False))
        ra_supp = bool(intf.get("ra_suppress_all", False))
        rg_en = bool(intf.get("raguard_enabled", False))
        rg_role = str(intf.get("raguard_role", "none")).lower()
        dhcp_guard = bool(intf.get("dhcpv6_guard_enabled", False))
        pfxs = [ipaddress.IPv6Network(p, strict=False) for p in intf.get("ipv6_prefixes", [])]

        # 1. RA Guard validation (RFC 6105)
        if role == "access":
            if not rg_en:
                findings.append(
                    Ipv6Finding(
                        severity="CRITICAL",
                        category="IPV6_RAGUARD_MISSING_ACCESS_PORT",
                        device=host,
                        subject=iname,
                        observed="raguard_enabled=False on access port",
                        expected="ipv6 nd raguard attach-policy HOST-POLICY (role=host)",
                        message=f"Untrusted access port '{iname}' lacks IPv6 RA Guard, leaving host VLAN exposed to rogue RA MITM hijacking.",
                        remediation=f"Attach 'ipv6 nd raguard attach-policy POL-RA-HOST' on access port '{iname}'.",
                    )
                )
            elif rg_role == "router":
                findings.append(
                    Ipv6Finding(
                        severity="CRITICAL",
                        category="IPV6_RAGUARD_HOST_PORT_TRUSTED_AS_ROUTER",
                        device=host,
                        subject=iname,
                        observed="raguard_role=router on access port",
                        expected="raguard_role=host on access port",
                        message=f"Access port '{iname}' configures RA Guard 'device-role router', permitting rogue hosts to inject RAs.",
                        remediation=f"Switch '{iname}' to a host-mode RA Guard policy ('device-role host').",
                    )
                )
            if not dhcp_guard:
                findings.append(
                    Ipv6Finding(
                        severity="WARN",
                        category="IPV6_DHCPV6_GUARD_MISSING",
                        device=host,
                        subject=iname,
                        observed="dhcpv6_guard_enabled=False",
                        expected="ipv6 dhcp guard attach-policy enabled on access port",
                        message=f"Access port '{iname}' lacks DHCPv6 Guard against rogue DHCPv6 server spoofing.",
                        remediation=f"Apply 'ipv6 dhcp guard attach-policy POL-DHCPV6-CLIENT' on '{iname}'.",
                    )
                )

        if role == "uplink_trunk":
            if not rg_en or rg_role != "router":
                findings.append(
                    Ipv6Finding(
                        severity="CRITICAL",
                        category="IPV6_RAGUARD_TRUNK_MISSING_ROUTER_ROLE",
                        device=host,
                        subject=iname,
                        observed=f"raguard_enabled={rg_en}, raguard_role={rg_role}",
                        expected="raguard_enabled=True, raguard_role=router",
                        message=f"Uplink trunk '{iname}' lacks RA Guard 'device-role router'; switch will drop legitimate gateway RAs or fail policy consistency.",
                        remediation=f"Configure 'ipv6 nd raguard attach-policy POL-RA-ROUTER' ('device-role router') on uplink '{iname}'.",
                    )
                )

        # 2. /127 vs /64 Prefix Mask & SLAAC Validation
        for net in pfxs:
            if net.prefixlen != 64 and (role == "lan_gateway" or slaac):
                findings.append(
                    Ipv6Finding(
                        severity="CRITICAL",
                        category="IPV6_SLAAC_NON_64_MASK",
                        device=host,
                        subject=f"{iname} ({net})",
                        observed=f"prefixlen=/{net.prefixlen}, slaac={slaac}, role={role}",
                        expected="/64 prefix length for RFC 4862 SLAAC LAN",
                        message=f"Interface '{iname}' configures /{net.prefixlen} with SLAAC/LAN gateway; RFC 4862 SLAAC strictly requires /64.",
                        remediation=f"Re-subnet LAN '{iname}' to a /64 prefix (or disable SLAAC if infrastructure P2P).",
                    )
                )
            elif role == "p2p_link" and net.prefixlen == 64:
                findings.append(
                    Ipv6Finding(
                        severity="WARN",
                        category="IPV6_P2P_64_NDP_EXHAUSTION_RISK",
                        device=host,
                        subject=f"{iname} ({net})",
                        observed="prefixlen=/64 on p2p_link",
                        expected="/127 (RFC 6164) on point-to-point router links",
                        message=f"Point-to-point link '{iname}' uses /64 instead of RFC 6164 /127, exposing router NDP cache to remote scanning exhaustion.",
                        remediation=f"Renumber P2P link '{iname}' to a /127 subnet carved from a reserved /64.",
                    )
                )

        if role == "p2p_link" and slaac:
            findings.append(
                Ipv6Finding(
                    severity="CRITICAL",
                    category="IPV6_P2P_SLAAC_ENABLED",
                    device=host,
                    subject=iname,
                    observed="slaac_enabled=True on p2p_link",
                    expected="slaac_enabled=False",
                    message=f"Point-to-point router link '{iname}' has SLAAC enabled.",
                    remediation=f"Disable SLAAC and suppress RAs on P2P interface '{iname}'.",
                )
            )
        elif role == "p2p_link" and not ra_supp:
            findings.append(
                Ipv6Finding(
                    severity="WARN",
                    category="IPV6_P2P_RA_NOT_SUPPRESSED",
                    device=host,
                    subject=iname,
                    observed="ra_suppress_all=False",
                    expected="ipv6 nd ra suppress all",
                    message=f"Point-to-point link '{iname}' transmits unnecessary Router Advertisements.",
                    remediation=f"Configure 'ipv6 nd ra suppress all' on '{iname}'.",
                )
            )

    return findings


def _audit_bgp_ula_leaks(dev: dict[str, Any]) -> list[Ipv6Finding]:
    findings: list[Ipv6Finding] = []
    host = str(dev["hostname"])

    for peer in dev.get("bgp_advertisements", []):
        pname = str(peer["peer_name"])
        ptype = str(peer["peer_type"]).lower()
        if ptype == "ibgp":
            continue

        ula_ok = ptype == "ebgp_partner" and bool(peer.get("private_ula_allowed", False))
        subj = f"{pname} ({ptype}, AS{peer.get('peer_asn', '?')})"

        if ptype == "ebgp_internet" and not bool(peer.get("outbound_ula_filter_present", True)):
            findings.append(
                Ipv6Finding(
                    severity="WARN",
                    category="IPV6_EBGP_MISSING_ULA_OUTBOUND_FILTER",
                    device=host,
                    subject=subj,
                    observed="outbound_ula_filter_present=False",
                    expected="explicit outbound prefix-list denying fc00::/7 le 128",
                    message=f"Internet eBGP neighbor '{pname}' lacks explicit fc00::/7 ULA deny filter in outbound policy.",
                    remediation=f"Add 'deny fc00::/7 le 128' to outbound IPv6 prefix-list toward '{pname}'.",
                )
            )

        for raw_pfx in peer.get("advertised_prefixes", []):
            net = ipaddress.IPv6Network(str(raw_pfx), strict=False)
            if net.overlaps(ULA_NETWORK) and not ula_ok:
                findings.append(
                    Ipv6Finding(
                        severity="CRITICAL",
                        category="IPV6_ULA_LEAK_TO_EBGP",
                        device=host,
                        subject=f"{subj} -> {net}",
                        observed=f"advertising ULA {net} to {ptype}",
                        expected="fc00::/7 ULA blocked from external eBGP export",
                        message=f"RFC 4193 Unique Local Address prefix {net} is advertised to eBGP peer '{pname}'.",
                        remediation=f"Filter '{net}' (fc00::/7 le 128) in outbound eBGP policy for '{pname}'.",
                    )
                )
            for bogon_name, bnet in BOGON_V6_NETWORKS:
                if net.overlaps(bnet):
                    findings.append(
                        Ipv6Finding(
                            severity="CRITICAL",
                            category="IPV6_BOGON_LEAK_TO_EBGP",
                            device=host,
                            subject=f"{subj} -> {net}",
                            observed=f"advertising {bogon_name} prefix {net}",
                            expected="non-routable IPv6 bogon suppressed",
                            message=f"Non-globally-routable IPv6 {bogon_name} prefix {net} leaked toward eBGP peer '{pname}'.",
                            remediation=f"Deny {bnet} in outbound IPv6 prefix-list toward '{pname}'.",
                        )
                    )

    return findings


def audit_ipv6_ndp_acl(doc: dict[str, Any]) -> Ipv6AuditReport:
    """Audit all devices for ICMPv6 ACLs, RA Guard, /127 vs /64 masks, and ULA leaks."""
    summaries: list[DeviceSummary] = []
    findings_all: list[Ipv6Finding] = []

    for dev in doc["devices"]:
        df = _audit_acls(dev) + _audit_interfaces(dev) + _audit_bgp_ula_leaks(dev)
        findings_all.extend(df)
        sev_cnt = Counter(f.severity for f in df)
        crit, warn = sev_cnt.get("CRITICAL", 0), sev_cnt.get("WARN", 0)
        d_status = "CRITICAL" if crit > 0 else ("WARN" if warn > 0 else "HEALTHY")
        ebgp_cnt = sum(1 for p in dev.get("bgp_advertisements", []) if str(p["peer_type"]).lower() != "ibgp")
        summaries.append(
            DeviceSummary(
                hostname=str(dev["hostname"]),
                role=str(dev.get("role", "edge_router")),
                status=d_status,
                acls_audited=len(dev.get("acls", [])),
                interfaces_audited=len(dev.get("interfaces", [])),
                ebgp_peers_audited=ebgp_cnt,
                critical_count=crit,
                warn_count=warn,
            )
        )

    findings_all.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.device, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings_all)
    cat_counts = Counter(f.category for f in findings_all)

    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    meta = doc.get("metadata") or {}
    return Ipv6AuditReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        devices_audited=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        device_summaries=summaries,
        findings=findings_all,
    )


def render_json(report: Ipv6AuditReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: Ipv6AuditReport) -> str:
    """Render Markdown IPv6 NDP, ACL & ULA Leakage report."""
    lines = [
        f"# IPv6 ICMPv6 ACL, RA Guard & Prefix Audit (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Devices Audited:** {report.devices_audited}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Device Summary",
        "",
        "| Device | Role | Status | ACLs | Interfaces | eBGP Peers | Critical | Warn |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for d in report.device_summaries:
        lines.append(
            f"| `{d.hostname}` | `{d.role}` | `{d.status}` | {d.acls_audited} | "
            f"{d.interfaces_audited} | {d.ebgp_peers_audited} | {d.critical_count} | {d.warn_count} |"
        )

    if not report.findings:
        lines.extend(["", "All IPv6 ACLs, RA Guard policies, interface prefix masks, and eBGP export filters passed."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Device | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.device}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: Ipv6AuditReport) -> str:
    """Render concise terminal summary."""
    lines = [
        f"IPv6 NDP, ACL & ULA Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Devices: {report.devices_audited} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for d in report.device_summaries:
        lines.append(
            f"  [{d.status:<8}] {d.hostname:<18} role={d.role:<16} acls={d.acls_audited} "
            f"intfs={d.interfaces_audited} ebgp={d.ebgp_peers_audited}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.device} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All IPv6 ACL, RA Guard, /127 vs /64 mask, and ULA checks passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Audit IPv6 ACLs for ICMPv6 drops, RA Guard trunk roles, /127 vs /64 masks, and fc00::/7 ULA leaks."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to IPv6 audit JSON.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to IPv6 audit JSON (default: {base_dir / 'sample_input.json'}).",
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
    except Ipv6AuditInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_ipv6_ndp_acl(doc)
    LOGGER.info("Audited %d IPv6 devices -> status=%s exit=%d", report.devices_audited, report.status, report.exit_code)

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
