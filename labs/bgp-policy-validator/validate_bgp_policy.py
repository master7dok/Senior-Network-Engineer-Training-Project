#!/usr/bin/env python3
"""Multi-vendor BGP routing policy, prefix security, and RR cluster validator (stdlib only).

Validates live multi-vendor BGP peering state and route-map/policy-statement
attributes (Cisco IOS-XE, Juniper Junos, Arista EOS, FRR, Fortinet FortiOS)
against a declarative GitOps routing security contract.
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

LOGGER = logging.getLogger("bgp_policy_validator")

SUPPORTED_VENDORS = frozenset({
    "cisco_iosxe",
    "juniper_junos",
    "arista_eos",
    "frr",
    "fortios",
})

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}

# Bogon / RFC1918 / special-use IPv4 networks (intentionally excludes RFC 5737 TEST-NETs for lab synthesis)
IPV4_BOGONS = (
    ipaddress.ip_network("0.0.0.0/8"),
    ipaddress.ip_network("10.0.0.0/8"),
    ipaddress.ip_network("100.64.0.0/10"),
    ipaddress.ip_network("127.0.0.0/8"),
    ipaddress.ip_network("169.254.0.0/16"),
    ipaddress.ip_network("172.16.0.0/12"),
    ipaddress.ip_network("192.0.0.0/24"),
    ipaddress.ip_network("192.168.0.0/16"),
    ipaddress.ip_network("224.0.0.0/4"),
    ipaddress.ip_network("240.0.0.0/4"),
)

# Special-use IPv6 networks (intentionally excludes 2001:db8::/32 documentation space for lab synthesis)
IPV6_BOGONS = (
    ipaddress.ip_network("::/128"),
    ipaddress.ip_network("::1/128"),
    ipaddress.ip_network("fe80::/10"),
    ipaddress.ip_network("fc00::/7"),
    ipaddress.ip_network("ff00::/8"),
    ipaddress.ip_network("::ffff:0:0/96"),
)


class BgpValidationInputError(ValueError):
    """Raised when bgp_intended.json or bgp_live.json fails schema checks."""


@dataclass(frozen=True)
class BgpPolicyFinding:
    """Single BGP routing policy or security contract violation."""

    severity: str
    category: str
    hostname: str
    vendor: str
    peer_ip: str
    peer_asn: int
    peer_role: str
    field: str
    intended: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class BgpPolicyReport:
    """Aggregated BGP routing policy validation summary."""

    contract_id: str
    status: str
    devices_intended: int
    devices_evaluated: int
    peers_evaluated: int
    missing_devices: list[str]
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    findings: list[BgpPolicyFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _load_json_dict(path: Path, label: str) -> dict[str, Any]:
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise BgpValidationInputError(f"Unable to read {label} '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise BgpValidationInputError(f"Malformed JSON in {label} '{path}': {exc}") from exc
    if not isinstance(data, dict):
        raise BgpValidationInputError(f"{label} root must be a JSON object.")
    return data


def _validate_prefix(prefix_str: str, context: str) -> ipaddress.IPv4Network | ipaddress.IPv6Network:
    try:
        return ipaddress.ip_network(prefix_str, strict=False)
    except ValueError as exc:
        raise BgpValidationInputError(f"Invalid prefix '{prefix_str}' in {context}: {exc}") from exc


def load_intended(path: Path) -> dict[str, Any]:
    """Load and validate bgp_intended.json."""
    doc = _load_json_dict(path, "bgp_intended")
    if "devices" not in doc or not isinstance(doc["devices"], list) or not doc["devices"]:
        raise BgpValidationInputError("bgp_intended must contain a non-empty 'devices' list.")

    seen_hosts: set[str] = set()
    for idx, dev in enumerate(doc["devices"]):
        if not isinstance(dev, dict):
            raise BgpValidationInputError(f"Intended device at index {idx} must be an object.")
        for req in ("hostname", "vendor", "local_asn", "peers"):
            if req not in dev:
                raise BgpValidationInputError(
                    f"Intended device '{dev.get('hostname', f'index:{idx}')}' missing key '{req}'."
                )
        host = str(dev["hostname"]).strip()
        if not host or host in seen_hosts:
            raise BgpValidationInputError(f"Empty or duplicate hostname '{host}' in bgp_intended.")
        seen_hosts.add(host)
        if dev["vendor"] not in SUPPORTED_VENDORS:
            raise BgpValidationInputError(f"Device '{host}' has unsupported vendor '{dev['vendor']}'.")
        if not isinstance(dev["peers"], list):
            raise BgpValidationInputError(f"Device '{host}' field 'peers' must be a list.")
        for p in dev["peers"]:
            if not isinstance(p, dict) or "peer_ip" not in p or "peer_asn" not in p:
                raise BgpValidationInputError(f"Device '{host}' peer entry missing 'peer_ip' or 'peer_asn'.")
            try:
                ipaddress.ip_address(str(p["peer_ip"]))
            except ValueError as exc:
                raise BgpValidationInputError(f"Device '{host}' invalid peer_ip '{p['peer_ip']}': {exc}") from exc
            for pfx in p.get("allowed_export_prefixes", []):
                _validate_prefix(str(pfx), f"{host}/{p['peer_ip']} allowed_export_prefixes")
    return doc


def load_live(path: Path) -> dict[str, Any]:
    """Load and validate bgp_live.json."""
    doc = _load_json_dict(path, "bgp_live")
    if "devices" not in doc or not isinstance(doc["devices"], list):
        raise BgpValidationInputError("bgp_live must contain a 'devices' list.")
    seen_hosts: set[str] = set()
    for idx, dev in enumerate(doc["devices"]):
        if not isinstance(dev, dict) or not str(dev.get("hostname", "")).strip():
            raise BgpValidationInputError(f"Live device at index {idx} missing non-empty 'hostname'.")
        host = str(dev["hostname"]).strip()
        if host in seen_hosts:
            raise BgpValidationInputError(f"Duplicate live device hostname '{host}'.")
        seen_hosts.add(host)
        if not isinstance(dev.get("peers", []), list):
            raise BgpValidationInputError(f"Live device '{host}' field 'peers' must be a list.")
        for p in dev.get("peers", []):
            if not isinstance(p, dict) or "peer_ip" not in p:
                raise BgpValidationInputError(f"Live device '{host}' peer entry missing 'peer_ip'.")
            for pfx in p.get("advertised_prefixes", []):
                _validate_prefix(str(pfx), f"live {host}/{p['peer_ip']} advertised_prefixes")
            for pfx in p.get("export_prefix_list", []):
                _validate_prefix(str(pfx), f"live {host}/{p['peer_ip']} export_prefix_list")
    return doc


def is_bogon_network(net: ipaddress.IPv4Network | ipaddress.IPv6Network) -> bool:
    """Return True if prefix overlaps bogon/RFC1918/link-local/multicast space."""
    if net.prefixlen == 0:
        return False  # Default route is checked separately so it gets an explicit finding
    bogon_list = IPV4_BOGONS if net.version == 4 else IPV6_BOGONS
    return any(net.overlaps(b) for b in bogon_list)


def is_private_asn(asn: int) -> bool:
    """Return True for RFC 6996 16-bit and 32-bit private ASNs."""
    return (64512 <= asn <= 65534) or (4200000000 <= asn <= 4294967294)


def _is_policy_missing(policy_name: Any) -> bool:
    if policy_name is None:
        return True
    s = str(policy_name).strip().upper()
    return s in {"", "NONE", "NULL", "UNFILTERED"}


def _evaluate_peer(
    host: str,
    vendor: str,
    intended_dev: dict[str, Any],
    live_dev: dict[str, Any],
    intended_peer: dict[str, Any],
    live_peer: dict[str, Any] | None,
) -> list[BgpPolicyFinding]:
    findings: list[BgpPolicyFinding] = []
    peer_ip = str(intended_peer["peer_ip"])
    peer_asn = int(intended_peer["peer_asn"])
    peer_type = str(intended_peer.get("peer_type", "ebgp")).lower()
    peer_role = str(intended_peer.get("role", peer_type))

    if live_peer is None:
        findings.append(
            BgpPolicyFinding(
                severity="CRITICAL",
                category="PEER_MISSING_IN_LIVE",
                hostname=host,
                vendor=vendor,
                peer_ip=peer_ip,
                peer_asn=peer_asn,
                peer_role=peer_role,
                field="peer_session",
                intended="configured",
                observed="missing",
                message=f"Intended BGP peer {peer_ip} (AS {peer_asn}) is missing from live snapshot.",
                remediation="Verify BGP neighbor config and session state before traffic shifts.",
            )
        )
        return findings

    # 1. Local / Peer ASN validation
    if int(live_peer.get("peer_asn", peer_asn)) != peer_asn:
        findings.append(
            BgpPolicyFinding(
                severity="CRITICAL",
                category="PEER_ASN_MISMATCH",
                hostname=host,
                vendor=vendor,
                peer_ip=peer_ip,
                peer_asn=peer_asn,
                peer_role=peer_role,
                field="peer_asn",
                intended=peer_asn,
                observed=live_peer.get("peer_asn"),
                message=f"Peer {peer_ip} configured with remote ASN {live_peer.get('peer_asn')} instead of {peer_asn}.",
                remediation="Correct remote-as configuration under BGP neighbor stanza.",
            )
        )

    # 2. Inbound & Outbound Prefix-List / Route-Map / Policy-Statement
    exp_in = intended_peer.get("import_policy")
    exp_out = intended_peer.get("export_policy")
    obs_in = live_peer.get("import_policy")
    obs_out = live_peer.get("export_policy")

    if peer_type == "ebgp":
        if _is_policy_missing(obs_in):
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="MISSING_INBOUND_POLICY",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="import_policy",
                    intended=exp_in,
                    observed=obs_in,
                    message=f"eBGP peer {peer_ip} lacks an inbound route-map/policy-statement (RFC 8212 violation).",
                    remediation=f"Apply inbound filter '{exp_in}' rejecting bogons/default and validating origin.",
                )
            )
        elif exp_in and obs_in != exp_in:
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="POLICY_NAME_DRIFT",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="import_policy",
                    intended=exp_in,
                    observed=obs_in,
                    message=f"eBGP peer {peer_ip} inbound policy '{obs_in}' deviates from intended '{exp_in}'.",
                    remediation=f"Restore intended inbound policy '{exp_in}' and verify received routes.",
                )
            )

        if _is_policy_missing(obs_out):
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="MISSING_OUTBOUND_POLICY",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="export_policy",
                    intended=exp_out,
                    observed=obs_out,
                    message=f"eBGP peer {peer_ip} lacks an outbound export policy, risking full-table route leak.",
                    remediation=f"Immediately enforce outbound prefix filter '{exp_out}' allowing only owned CIDR blocks.",
                )
            )
        elif exp_out and obs_out != exp_out:
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="POLICY_NAME_DRIFT",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="export_policy",
                    intended=exp_out,
                    observed=obs_out,
                    message=f"eBGP peer {peer_ip} outbound policy '{obs_out}' deviates from intended '{exp_out}'.",
                    remediation=f"Restore intended outbound policy '{exp_out}' and verify advertised-routes.",
                )
            )
    else:
        if exp_in and _is_policy_missing(obs_in):
            findings.append(
                BgpPolicyFinding(
                    severity="WARN",
                    category="IBGP_POLICY_DRIFT",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="import_policy",
                    intended=exp_in,
                    observed=obs_in,
                    message=f"iBGP peer {peer_ip} missing expected import policy '{exp_in}'.",
                    remediation=f"Re-apply iBGP import policy '{exp_in}'.",
                )
            )

    # 3. Bogon / RFC1918 / Default / Unauthorized prefix leaks to eBGP
    allow_private = bool(intended_peer.get("allow_private_prefixes", False))
    allow_default_export = bool(intended_peer.get("default_originate_allowed", False))
    allowed_nets = [_validate_prefix(str(p), f"{host}/{peer_ip}") for p in intended_peer.get("allowed_export_prefixes", [])]
    live_exports = list(dict.fromkeys(list(live_peer.get("advertised_prefixes", [])) + list(live_peer.get("export_prefix_list", []))))

    if peer_type == "ebgp":
        for raw_pfx in live_exports:
            net = _validate_prefix(str(raw_pfx), f"live {host}/{peer_ip}")
            if net.prefixlen == 0 and not allow_default_export:
                findings.append(
                    BgpPolicyFinding(
                        severity="CRITICAL",
                        category="UNAUTHORIZED_DEFAULT_LEAK",
                        hostname=host,
                        vendor=vendor,
                        peer_ip=peer_ip,
                        peer_asn=peer_asn,
                        peer_role=peer_role,
                        field="advertised_prefixes",
                        intended="no default route",
                        observed=str(net),
                        message=f"Default route {net} present in eBGP export/advertised prefixes to {peer_ip}.",
                        remediation="Deny 0.0.0.0/0 and ::/0 explicitly in outbound prefix-list.",
                    )
                )
                continue

            if not allow_private and is_bogon_network(net):
                findings.append(
                    BgpPolicyFinding(
                        severity="CRITICAL",
                        category="BOGON_LEAK_EBGP",
                        hostname=host,
                        vendor=vendor,
                        peer_ip=peer_ip,
                        peer_asn=peer_asn,
                        peer_role=peer_role,
                        field="advertised_prefixes",
                        intended=intended_peer.get("allowed_export_prefixes", []),
                        observed=str(net),
                        message=f"Bogon/RFC1918 prefix {net} leaked or permitted outbound toward eBGP peer {peer_ip}.",
                        remediation="Block RFC1918/CGNAT/link-local space in outbound prefix-list and validate edge redistribution.",
                    )
                )
                continue

            if allowed_nets and not any(net.subnet_of(allowed) if net.version == allowed.version else False for allowed in allowed_nets):
                findings.append(
                    BgpPolicyFinding(
                        severity="CRITICAL",
                        category="UNAUTHORIZED_PREFIX_LEAK",
                        hostname=host,
                        vendor=vendor,
                        peer_ip=peer_ip,
                        peer_asn=peer_asn,
                        peer_role=peer_role,
                        field="advertised_prefixes",
                        intended=intended_peer.get("allowed_export_prefixes", []),
                        observed=str(net),
                        message=f"Unauthorized prefix {net} advertised to eBGP peer {peer_ip} outside contract aggregate.",
                        remediation="Restrict outbound export policy strictly to contracted aggregate prefixes.",
                    )
                )

    # 4. Unguarded default-originate
    live_def = bool(live_peer.get("default_originate", False))
    live_def_rm = live_peer.get("default_originate_route_map")
    if live_def:
        if not allow_default_export:
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="UNAUTHORIZED_DEFAULT_ORIGINATE",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="default_originate",
                    intended=False,
                    observed=True,
                    message=f"default-originate enabled toward {peer_ip} against security contract.",
                    remediation="Remove 'default-originate' from BGP neighbor configuration.",
                )
            )
        elif _is_policy_missing(live_def_rm):
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="UNGUARDED_DEFAULT_ORIGINATE",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="default_originate_route_map",
                    intended=intended_peer.get("default_originate_route_map", "RM-DEFAULT-CONDITIONAL"),
                    observed=live_def_rm,
                    message=f"default-originate toward {peer_ip} lacks conditional tracking route-map.",
                    remediation="Attach conditional route-map tracking upstream core reachability before originating default.",
                )
            )

    # 5. local_preference & as_path_prepend anomalies
    if "expected_local_pref" in intended_peer and live_peer.get("local_pref") is not None:
        exp_lp = int(intended_peer["expected_local_pref"])
        obs_lp = int(live_peer["local_pref"])
        if obs_lp != exp_lp:
            is_inversion = (
                (peer_role == "backup_transit" and obs_lp >= 200)
                or (peer_role == "primary_transit" and obs_lp <= 100)
                or abs(obs_lp - exp_lp) >= 50
            )
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL" if is_inversion else "WARN",
                    category="LOCAL_PREF_ANOMALY",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="local_pref",
                    intended=exp_lp,
                    observed=obs_lp,
                    message=f"Peer {peer_ip} ({peer_role}) applies local-pref {obs_lp} instead of {exp_lp}.",
                    remediation="Align inbound route-map/policy-statement local-preference to enforce intended primary/backup TE.",
                )
            )

    if "expected_as_path_prepend" in intended_peer and live_peer.get("as_path_prepend") is not None:
        exp_prep = int(intended_peer["expected_as_path_prepend"])
        obs_prep = int(live_peer["as_path_prepend"])
        if obs_prep != exp_prep:
            sev = "CRITICAL" if exp_prep == 0 and obs_prep >= 3 and peer_role == "primary_transit" else "WARN"
            findings.append(
                BgpPolicyFinding(
                    severity=sev,
                    category="AS_PATH_PREPEND_ANOMALY",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="as_path_prepend",
                    intended=exp_prep,
                    observed=obs_prep,
                    message=f"Peer {peer_ip} outbound AS-path prepend count is {obs_prep} (intended {exp_prep}).",
                    remediation="Correct outbound AS-path prepend count to match primary/backup ingress routing intent.",
                )
            )

    local_asn = int(intended_dev["local_asn"])
    if intended_peer.get("forbid_private_asn_in_path", False):
        for path in live_peer.get("received_as_paths", []):
            leaked = [
                int(a)
                for a in path
                if int(a) not in (peer_asn, local_asn) and is_private_asn(int(a))
            ]
            if leaked:
                findings.append(
                    BgpPolicyFinding(
                        severity="CRITICAL",
                        category="PRIVATE_ASN_PATH_LEAK",
                        hostname=host,
                        vendor=vendor,
                        peer_ip=peer_ip,
                        peer_asn=peer_asn,
                        peer_role=peer_role,
                        field="received_as_paths",
                        intended="public ASNs only",
                        observed=path,
                        message=f"Private ASN(s) {leaked} observed in AS-path {path} from public peer {peer_ip}.",
                        remediation="Enforce AS-path filter rejecting private ASNs on public eBGP transit peering.",
                    )
                )
                break

    if live_peer.get("rpki_invalid_accepted") is True:
        findings.append(
            BgpPolicyFinding(
                severity="CRITICAL",
                category="RPKI_INVALID_ACCEPTED",
                hostname=host,
                vendor=vendor,
                peer_ip=peer_ip,
                peer_asn=peer_asn,
                peer_role=peer_role,
                field="rpki_invalid_accepted",
                intended=False,
                observed=True,
                message=f"RPKI ROV invalid routes are accepted from peer {peer_ip}.",
                remediation="Drop RPKI validation-state 'invalid' prefixes in inbound BGP policy.",
            )
        )

    # 6. maximum-prefix enforcement
    if peer_type == "ebgp":
        exp_max = intended_peer.get("maximum_prefix")
        obs_max = live_peer.get("maximum_prefix")
        if obs_max is None or int(obs_max) <= 0:
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="MAX_PREFIX_MISSING",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="maximum_prefix",
                    intended=exp_max,
                    observed=obs_max,
                    message=f"eBGP peer {peer_ip} has no maximum-prefix ceiling configured.",
                    remediation=f"Configure maximum-prefix {exp_max or 1000} with teardown/restart threshold.",
                )
            )
        elif exp_max and int(obs_max) > int(exp_max) * 1.5:
            findings.append(
                BgpPolicyFinding(
                    severity="WARN",
                    category="MAX_PREFIX_OVERSIZED",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="maximum_prefix",
                    intended=exp_max,
                    observed=obs_max,
                    message=f"eBGP peer {peer_ip} maximum-prefix {obs_max} far exceeds contract limit {exp_max}.",
                    remediation=f"Tighten maximum-prefix to {exp_max} to limit route-table blast radius.",
                )
            )
        if intended_peer.get("maximum_prefix_action") == "teardown" and live_peer.get("maximum_prefix_action") == "warning_only":
            findings.append(
                BgpPolicyFinding(
                    severity="WARN",
                    category="MAX_PREFIX_WARNING_ONLY",
                    hostname=host,
                    vendor=vendor,
                    peer_ip=peer_ip,
                    peer_asn=peer_asn,
                    peer_role=peer_role,
                    field="maximum_prefix_action",
                    intended="teardown",
                    observed="warning_only",
                    message=f"eBGP peer {peer_ip} sets maximum-prefix action to warning-only instead of teardown.",
                    remediation="Remove 'warning-only' so runaway prefix floods automatically drop the session.",
                )
            )

    # 7. RR Client cluster-id check at peer level
    if bool(intended_peer.get("rr_client", False)) and not live_dev.get("rr_cluster_id"):
        findings.append(
            BgpPolicyFinding(
                severity="CRITICAL",
                category="RR_CLUSTER_ID_MISSING",
                hostname=host,
                vendor=vendor,
                peer_ip=peer_ip,
                peer_asn=peer_asn,
                peer_role=peer_role,
                field="rr_cluster_id",
                intended=intended_dev.get("rr_cluster_id"),
                observed=live_dev.get("rr_cluster_id"),
                message=f"Route-Reflector client {peer_ip} served without configured RR cluster-id on {host}.",
                remediation="Set deterministic cluster-id matching redundant cluster peers.",
            )
        )
    return findings


def _evaluate_rr_clusters(
    intended_devices: dict[str, dict[str, Any]],
    live_devices: dict[str, dict[str, Any]],
) -> list[BgpPolicyFinding]:
    """Validate per-node and cross-cluster Route-Reflector cluster-id consistency."""
    findings: list[BgpPolicyFinding] = []
    cluster_group_ids: dict[str, dict[str, str]] = defaultdict(dict)
    id_to_groups: dict[str, set[str]] = defaultdict(set)

    for host, int_dev in intended_devices.items():
        live_dev = live_devices.get(host)
        if not live_dev:
            continue
        is_rr = bool(int_dev.get("is_route_reflector", False))
        if not is_rr:
            continue

        exp_cid = int_dev.get("rr_cluster_id")
        obs_cid = live_dev.get("rr_cluster_id")
        group = str(int_dev.get("rr_cluster_group", "default"))
        vendor = str(int_dev["vendor"])
        local_asn = int(int_dev["local_asn"])

        if not obs_cid:
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="RR_CLUSTER_ID_MISSING",
                    hostname=host,
                    vendor=vendor,
                    peer_ip="0.0.0.0",
                    peer_asn=local_asn,
                    peer_role="route_reflector",
                    field="rr_cluster_id",
                    intended=exp_cid,
                    observed=obs_cid,
                    message=f"Route-Reflector {host} has no cluster-id configured.",
                    remediation=f"Configure BGP cluster-id '{exp_cid}'.",
                )
            )
            continue

        if exp_cid and str(obs_cid) != str(exp_cid):
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="RR_CLUSTER_ID_MISMATCH",
                    hostname=host,
                    vendor=vendor,
                    peer_ip="0.0.0.0",
                    peer_asn=local_asn,
                    peer_role="route_reflector",
                    field="rr_cluster_id",
                    intended=exp_cid,
                    observed=obs_cid,
                    message=f"Route-Reflector {host} (group '{group}') uses cluster-id {obs_cid} instead of {exp_cid}.",
                    remediation=f"Align cluster-id to '{exp_cid}' across redundant RRs in cluster '{group}'.",
                )
            )

        cluster_group_ids[group][host] = str(obs_cid)
        id_to_groups[str(obs_cid)].add(group)

    for group, host_map in cluster_group_ids.items():
        distinct = sorted(set(host_map.values()))
        if len(distinct) > 1:
            expected_group_ids = [
                str(intended_devices[h].get("rr_cluster_id"))
                for h in host_map
                if intended_devices[h].get("rr_cluster_id")
            ]
            reference_id = expected_group_ids[0] if expected_group_ids else distinct[0]
            for host, cid in sorted(host_map.items()):
                if cid == reference_id:
                    continue
                int_dev = intended_devices[host]
                findings.append(
                    BgpPolicyFinding(
                        severity="CRITICAL",
                        category="RR_REDUNDANCY_CLUSTER_MISMATCH",
                        hostname=host,
                        vendor=str(int_dev["vendor"]),
                        peer_ip="0.0.0.0",
                        peer_asn=int(int_dev["local_asn"]),
                        peer_role="route_reflector",
                        field="rr_cluster_id",
                        intended=reference_id,
                        observed=cid,
                        message=f"RR cluster group '{group}' has split cluster-ids {distinct}; redundant reflection fails.",
                        remediation=f"Standardize all RRs in group '{group}' on cluster-id '{reference_id}'.",
                    )
                )

    for cid, groups in id_to_groups.items():
        if len(groups) > 1:
            for group in sorted(groups):
                for host, h_cid in cluster_group_ids[group].items():
                    if h_cid == cid:
                        int_dev = intended_devices[host]
                        findings.append(
                            BgpPolicyFinding(
                                severity="CRITICAL",
                                category="RR_CLUSTER_ID_COLLISION",
                                hostname=host,
                                vendor=str(int_dev["vendor"]),
                                peer_ip="0.0.0.0",
                                peer_asn=int(int_dev["local_asn"]),
                                peer_role="route_reflector",
                                field="rr_cluster_id",
                                intended=f"unique per group (collision across {sorted(groups)})",
                                observed=cid,
                                message=f"Cluster-id {cid} reused across distinct RR clusters {sorted(groups)}, causing CLUSTER_LIST drops.",
                                remediation="Assign distinct cluster-ids per redundant RR cluster.",
                            )
                        )
    return findings


def validate_bgp_policies(intended: dict[str, Any], live: dict[str, Any]) -> BgpPolicyReport:
    """Compare declarative BGP contract against live multi-vendor BGP snapshots."""
    intended_map = {str(d["hostname"]): d for d in intended["devices"]}
    live_map = {str(d["hostname"]): d for d in live["devices"]}

    findings: list[BgpPolicyFinding] = []
    missing_devices: list[str] = []
    devices_evaluated = 0
    peers_evaluated = 0

    for host, int_dev in sorted(intended_map.items()):
        vendor = str(int_dev["vendor"])
        live_dev = live_map.get(host)
        if live_dev is None:
            missing_devices.append(host)
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="MISSING_DEVICE_SNAPSHOT",
                    hostname=host,
                    vendor=vendor,
                    peer_ip="0.0.0.0",
                    peer_asn=int(int_dev["local_asn"]),
                    peer_role="router",
                    field="snapshot",
                    intended="present",
                    observed="missing",
                    message=f"Intended BGP router '{host}' has no snapshot in bgp_live.json.",
                    remediation="Verify telemetry collector connectivity before approving policy gate.",
                )
            )
            continue

        devices_evaluated += 1
        if int(live_dev.get("local_asn", int_dev["local_asn"])) != int(int_dev["local_asn"]):
            findings.append(
                BgpPolicyFinding(
                    severity="CRITICAL",
                    category="LOCAL_ASN_MISMATCH",
                    hostname=host,
                    vendor=vendor,
                    peer_ip="0.0.0.0",
                    peer_asn=int(int_dev["local_asn"]),
                    peer_role="router",
                    field="local_asn",
                    intended=int_dev["local_asn"],
                    observed=live_dev.get("local_asn"),
                    message=f"Router {host} runs BGP local-AS {live_dev.get('local_asn')} instead of {int_dev['local_asn']}.",
                    remediation="Restore intended BGP local ASN.",
                )
            )

        live_peers = {str(p["peer_ip"]): p for p in live_dev.get("peers", [])}
        for int_peer in int_dev["peers"]:
            peers_evaluated += 1
            live_peer = live_peers.get(str(int_peer["peer_ip"]))
            findings.extend(_evaluate_peer(host, vendor, int_dev, live_dev, int_peer, live_peer))

    findings.extend(_evaluate_rr_clusters(intended_map, live_map))
    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.hostname, f.peer_ip, f.category))

    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    elif sev_counts.get("INFO", 0) > 0:
        status = "INFO_ONLY"
    else:
        status = "COMPLIANT"

    contract_id = str((intended.get("metadata") or {}).get("contract_id", "bgp-policy-contract"))
    return BgpPolicyReport(
        contract_id=contract_id,
        status=status,
        devices_intended=len(intended_map),
        devices_evaluated=devices_evaluated,
        peers_evaluated=peers_evaluated,
        missing_devices=missing_devices,
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        findings=findings,
    )


def render_json(report: BgpPolicyReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: BgpPolicyReport) -> str:
    """Render Markdown compliance report."""
    lines = [
        f"# BGP Policy & Prefix Security Validation Report (`{report.contract_id}`)",
        "",
        f"- **Status:** `{report.status}`",
        f"- **Devices:** {report.devices_evaluated}/{report.devices_intended} evaluated | **Peers:** {report.peers_evaluated}",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}, "
            f"INFO={report.counts_by_severity.get('INFO', 0)}"
        ),
        "",
    ]
    if not report.findings:
        lines.append("All evaluated BGP peerings, prefix-lists, and RR clusters satisfy the security contract.")
        return "\n".join(lines)

    lines.extend([
        "## Policy Violations",
        "",
        "| Severity | Host | Vendor | Peer IP (ASN) | Category | Intended | Observed | Message |",
        "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ])
    for item in report.findings:
        lines.append(
            f"| `{item.severity}` | `{item.hostname}` | `{item.vendor}` | "
            f"`{item.peer_ip}` (`AS{item.peer_asn}`) | `{item.category}` | "
            f"`{item.intended}` | `{item.observed}` | {item.message} |"
        )
    lines.extend([
        "",
        "## Pre-Change & Rollback Guardrail",
        "",
        "> Always verify `show bgp ipv4 unicast neighbors <ip> advertised-routes` (or `show route advertising-protocol bgp <ip>`) before applying route-map changes, and stage changes inside `configure terminal revert timer 5` / `commit confirmed 5`.",
    ])
    return "\n".join(lines)


def should_fail(report: BgpPolicyReport, fail_on: str) -> bool:
    """Return True if findings meet --fail-on severity threshold."""
    if fail_on == "none":
        return False
    min_level = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= min_level for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Validate multi-vendor BGP policies, bogon filters, max-prefix, and RR cluster IDs."
    )
    parser.add_argument(
        "--intended",
        type=Path,
        default=base_dir / "bgp_intended.json",
        help="Path to declarative bgp_intended.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--live",
        type=Path,
        default=base_dir / "bgp_live.json",
        help="Path to bgp_live.json operational snapshot (default: bundled fixture).",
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
        help="Optional file path to write report (writes stdout if omitted).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured stderr logging level (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        intended = load_intended(args.intended)
        live = load_live(args.live)
    except BgpValidationInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = validate_bgp_policies(intended, live)
    LOGGER.info(
        "Validated %d/%d BGP routers (%d peers) -> status=%s findings=%d",
        report.devices_evaluated,
        report.devices_intended,
        report.peers_evaluated,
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
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
