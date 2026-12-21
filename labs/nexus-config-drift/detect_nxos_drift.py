#!/usr/bin/env python3
"""Offline NX-OS golden baseline vs candidate configuration drift detector (stdlib only).

Compares intended golden NX-OS baseline against candidate switch snapshots across 7 domains:
1. features (required vs forbidden vs unapproved features)
2. vpc_domain (domain_id, peer-gateway, peer-keepalive VRF, auto-recovery, delay-restore)
3. ntp_servers (golden parity, rogue servers, prefer, authentication)
4. syslog_servers (golden parity, rogue destinations, logging severity, source-interface)
5. snmp_rbac (forbidden v1/v2c communities, SNMPv3 auth/priv parity, unauthorized RBAC admins)
6. interfaces (admin_state, MTU, mode, native_vlan, allowed_vlans, vpc_id, description)
7. vlans (existence, active state, VXLAN vn-segment, VLAN name, unexpected VLANs)

Categorizes CRITICAL vs WARNING drift and generates deterministic NX-OS rollback CLI guidance.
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

LOGGER = logging.getLogger("nexus_config_drift")

SEVERITY_ORDER = {"INFO": 1, "WARNING": 2, "CRITICAL": 3}


class ConfigDriftInputError(ValueError):
    """Raised when golden baseline or switch snapshot JSON fails validation."""


@dataclass(frozen=True)
class DriftFinding:
    """Single NX-OS configuration drift item with deterministic rollback CLI."""

    severity: str  # CRITICAL, WARNING
    section: str
    category: str
    device: str
    subject: str
    expected: Any
    observed: Any
    message: str
    rollback_commands: list[str]


@dataclass(frozen=True)
class DeviceDriftSummary:
    """Per-switch NX-OS drift summary and deterministic rollback plan."""

    device: str
    platform: str
    status: str  # COMPLIANT, WARNING, CRITICAL_DRIFT
    checks_evaluated: int
    checks_passed: int
    compliance_score_pct: float
    critical_count: int
    warning_count: int
    rollback_commands: list[str]
    findings: list[DriftFinding]


@dataclass(frozen=True)
class ConfigDriftReport:
    """Fleet-wide NX-OS configuration drift report."""

    audit_id: str
    simulated_evidence: bool
    device_tested: int
    overall_status: str  # COMPLIANT, WARNING, CRITICAL_DRIFT
    devices_evaluated: int
    compliant_devices: int
    warning_devices: int
    critical_drift_devices: int
    fleet_compliance_score_pct: float
    counts_by_severity: dict[str, int]
    counts_by_section: dict[str, int]
    devices: list[DeviceDriftSummary]
    findings: list[DriftFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_dict(obj: Any, ctx: str) -> dict[str, Any]:
    if not isinstance(obj, dict):
        raise ConfigDriftInputError(f"Expected JSON object at '{ctx}'.")
    return obj


def _require_list(obj: Any, ctx: str) -> list[Any]:
    if not isinstance(obj, list):
        raise ConfigDriftInputError(f"Expected JSON list at '{ctx}'.")
    return obj


def _require_str(val: Any, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise ConfigDriftInputError(f"Expected non-empty string at '{ctx}'.")
    return val.strip()


def load_drift_input(path: Path) -> dict[str, Any]:
    """Load and validate golden baseline + candidate switch snapshots JSON."""
    if not path.is_file():
        raise ConfigDriftInputError(f"Input file not found: '{path}'.")
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ConfigDriftInputError(f"Failed to parse JSON '{path}': {exc}") from exc

    doc = _require_dict(raw, "root")
    golden = _require_dict(doc.get("golden_baseline"), "golden_baseline")

    g_feat = _require_dict(golden.get("features") or {}, "golden_baseline.features")
    req_f = set(g_feat.get("required") or [])
    forb_f = set(g_feat.get("forbidden") or [])
    overlap = req_f & forb_f
    if overlap:
        raise ConfigDriftInputError(
            f"Contradictory golden baseline: features {sorted(overlap)} appear in both required and forbidden."
        )

    switches = _require_list(doc.get("switches"), "switches")
    if not switches:
        raise ConfigDriftInputError("'switches' list must not be empty.")

    seen_hosts: set[str] = set()
    for idx, sw in enumerate(switches):
        sd = _require_dict(sw, f"switches[{idx}]")
        hostname = _require_str(sd.get("hostname"), f"switches[{idx}].hostname")
        if hostname in seen_hosts:
            raise ConfigDriftInputError(f"Duplicate switch hostname '{hostname}'.")
        seen_hosts.add(hostname)

    return doc


def _add_missing_section(device: str, section: str, findings: list[DriftFinding]) -> None:
    findings.append(
        DriftFinding(
            severity="CRITICAL",
            section=section,
            category="TELEMETRY_SECTION_MISSING",
            device=device,
            subject=section,
            expected=f"Present '{section}' snapshot block",
            observed=None,
            message=f"Candidate snapshot is missing '{section}' section; unable to verify compliance.",
            rollback_commands=[f"! Collect `show running-config` section for {section} before remediation"],
        )
    )


def _compare_features(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_feat = golden.get("features")
    if g_feat is None:
        return 0, 0
    if "features" not in cand or cand["features"] is None:
        _add_missing_section(device, "features", findings)
        return 1, 0

    req = {str(x).strip() for x in (g_feat.get("required") or [])}
    forb = {str(x).strip() for x in (g_feat.get("forbidden") or [])}
    obs = {str(x).strip() for x in _require_list(cand["features"], f"{device}.features")}

    checks = max(len(req) + len(forb), 1)
    failures = 0

    for feat in sorted(req - obs):
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="features",
                category="FEATURE_MISSING",
                device=device,
                subject=f"feature:{feat}",
                expected="enabled",
                observed="disabled",
                message=f"Required NX-OS feature '{feat}' is disabled.",
                rollback_commands=[f"feature {feat}"],
            )
        )
    for feat in sorted(obs & forb):
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="features",
                category="FEATURE_FORBIDDEN",
                device=device,
                subject=f"feature:{feat}",
                expected="disabled (forbidden)",
                observed="enabled",
                message=f"Forbidden/insecure NX-OS feature '{feat}' is enabled.",
                rollback_commands=[f"no feature {feat}"],
            )
        )
    for feat in sorted(obs - req - forb):
        failures += 1
        findings.append(
            DriftFinding(
                severity="WARNING",
                section="features",
                category="FEATURE_UNAPPROVED",
                device=device,
                subject=f"feature:{feat}",
                expected="not enabled in golden baseline",
                observed="enabled",
                message=f"Unapproved NX-OS feature '{feat}' is enabled outside baseline.",
                rollback_commands=[f"no feature {feat}"],
            )
        )
    return checks, max(checks - failures, 0)


def _compare_vpc(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_vpc = golden.get("vpc_domain")
    if not g_vpc or not g_vpc.get("enabled", True):
        return 0, 0
    if "vpc_domain" not in cand or cand["vpc_domain"] is None:
        _add_missing_section(device, "vpc_domain", findings)
        return 1, 0

    c_vpc = _require_dict(cand["vpc_domain"], f"{device}.vpc_domain")
    g_dom = g_vpc.get("domain_id")
    c_dom = c_vpc.get("domain_id")
    checks = 4
    failures = 0
    target_dom = g_dom if g_dom is not None else c_dom

    if c_dom != g_dom:
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="vpc_domain",
                category="VPC_DOMAIN_ID_DRIFT",
                device=device,
                subject="vpc:domain_id",
                expected=g_dom,
                observed=c_dom,
                message=f"vPC domain ID drifted from golden {g_dom} to {c_dom}.",
                rollback_commands=[f"vpc domain {g_dom}"],
            )
        )
    if bool(c_vpc.get("peer_gateway", False)) != bool(g_vpc.get("peer_gateway", True)):
        failures += 1
        exp_pg = bool(g_vpc.get("peer_gateway", True))
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="vpc_domain",
                category="VPC_PEER_GATEWAY_DRIFT",
                device=device,
                subject="vpc:peer-gateway",
                expected=exp_pg,
                observed=bool(c_vpc.get("peer_gateway", False)),
                message="vPC `peer-gateway` setting drifted from golden baseline.",
                rollback_commands=[f"vpc domain {target_dom}", "  peer-gateway" if exp_pg else "  no peer-gateway"],
            )
        )
    if str(c_vpc.get("peer_keepalive_vrf", "")) != str(g_vpc.get("peer_keepalive_vrf", "")):
        failures += 1
        g_vrf = g_vpc.get("peer_keepalive_vrf")
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="vpc_domain",
                category="VPC_KEEPALIVE_VRF_DRIFT",
                device=device,
                subject="vpc:peer-keepalive-vrf",
                expected=g_vrf,
                observed=c_vpc.get("peer_keepalive_vrf"),
                message=f"vPC peer-keepalive VRF drifted to '{c_vpc.get('peer_keepalive_vrf')}'.",
                rollback_commands=[
                    f"vpc domain {target_dom}",
                    f"  peer-keepalive destination <peer_mgmt_ip> vrf {g_vrf}",
                ],
            )
        )
    if (
        bool(c_vpc.get("auto_recovery", True)) != bool(g_vpc.get("auto_recovery", True))
        or c_vpc.get("delay_restore") != g_vpc.get("delay_restore")
    ):
        failures += 1
        cmds = [f"vpc domain {target_dom}"]
        if g_vpc.get("auto_recovery", True):
            cmds.append("  auto-recovery")
        else:
            cmds.append("  no auto-recovery")
        if g_vpc.get("delay_restore") is not None:
            cmds.append(f"  delay restore {g_vpc['delay_restore']}")
        findings.append(
            DriftFinding(
                severity="WARNING",
                section="vpc_domain",
                category="VPC_TIMER_OR_RECOVERY_DRIFT",
                device=device,
                subject="vpc:timers",
                expected={"auto_recovery": g_vpc.get("auto_recovery"), "delay_restore": g_vpc.get("delay_restore")},
                observed={"auto_recovery": c_vpc.get("auto_recovery"), "delay_restore": c_vpc.get("delay_restore")},
                message="vPC auto-recovery or delay-restore timer drifted from golden baseline.",
                rollback_commands=cmds,
            )
        )

    return checks, max(checks - failures, 0)


def _compare_ntp(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_ntp = golden.get("ntp_servers")
    if g_ntp is None:
        return 0, 0
    if "ntp_servers" not in cand or cand["ntp_servers"] is None:
        _add_missing_section(device, "ntp_servers", findings)
        return 1, 0

    g_list = _require_list(g_ntp, "golden.ntp_servers")
    c_list = _require_list(cand["ntp_servers"], f"{device}.ntp_servers")

    g_map = {(str(x["ip"]), str(x.get("use_vrf", "default"))): x for x in g_list}
    c_map = {(str(x["ip"]), str(x.get("use_vrf", "default"))): x for x in c_list}
    checks = max(len(g_map), 1)
    failures = 0

    missing = sorted(set(g_map) - set(c_map))
    rogue = sorted(set(c_map) - set(g_map))

    if len(missing) == len(g_map) and g_map:
        failures += len(missing)
        cmds = [f"ntp server {ip} use-vrf {vrf}" + (" prefer" if g_map[(ip, vrf)].get("prefer") else "") for ip, vrf in sorted(g_map)]
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="ntp_servers",
                category="NTP_ALL_SERVERS_MISSING",
                device=device,
                subject="ntp:all",
                expected=sorted(ip for ip, _ in g_map),
                observed=[],
                message="All golden NTP servers are missing on switch.",
                rollback_commands=cmds,
            )
        )
    else:
        for ip, vrf in missing:
            failures += 1
            pref = " prefer" if g_map[(ip, vrf)].get("prefer") else ""
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="ntp_servers",
                    category="NTP_SERVER_MISSING",
                    device=device,
                    subject=f"ntp:{ip}",
                    expected=f"{ip} (vrf {vrf})",
                    observed="absent",
                    message=f"Golden NTP server {ip} (vrf {vrf}) is missing.",
                    rollback_commands=[f"ntp server {ip} use-vrf {vrf}{pref}"],
                )
            )

    for ip, vrf in rogue:
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="ntp_servers",
                category="NTP_ROGUE_SERVER",
                device=device,
                subject=f"ntp:{ip}",
                expected="not present",
                observed=f"{ip} (vrf {vrf})",
                message=f"Unauthorized NTP server {ip} (vrf {vrf}) configured.",
                rollback_commands=[f"no ntp server {ip} use-vrf {vrf}"],
            )
        )

    for key in sorted(set(g_map) & set(c_map)):
        if bool(g_map[key].get("prefer", False)) != bool(c_map[key].get("prefer", False)):
            failures += 1
            ip, vrf = key
            pref = " prefer" if g_map[key].get("prefer") else ""
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="ntp_servers",
                    category="NTP_PREFER_DRIFT",
                    device=device,
                    subject=f"ntp:{ip}",
                    expected=bool(g_map[key].get("prefer", False)),
                    observed=bool(c_map[key].get("prefer", False)),
                    message=f"NTP prefer flag drifted for {ip}.",
                    rollback_commands=[f"no ntp server {ip} use-vrf {vrf}", f"ntp server {ip} use-vrf {vrf}{pref}"],
                )
            )

    return checks, max(checks - failures, 0)


def _compare_syslog(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_sys = golden.get("syslog_servers")
    if g_sys is None:
        return 0, 0
    if "syslog_servers" not in cand or cand["syslog_servers"] is None:
        _add_missing_section(device, "syslog_servers", findings)
        return 1, 0

    g_dict = _require_dict(g_sys, "golden.syslog_servers")
    c_dict = _require_dict(cand["syslog_servers"], f"{device}.syslog_servers")

    g_srvs = {(str(s["ip"]), str(s.get("use_vrf", "default"))): s for s in (g_dict.get("servers") or [])}
    c_srvs = {(str(s["ip"]), str(s.get("use_vrf", "default"))): s for s in (c_dict.get("servers") or [])}
    checks = max(len(g_srvs) + 1, 1)
    failures = 0

    missing = sorted(set(g_srvs) - set(c_srvs))
    rogue = sorted(set(c_srvs) - set(g_srvs))

    if len(missing) == len(g_srvs) and g_srvs:
        failures += len(missing)
        cmds = [
            f"logging server {ip} {g_srvs[(ip, vrf)].get('level', 5)} use-vrf {vrf}"
            for ip, vrf in sorted(g_srvs)
        ]
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="syslog_servers",
                category="SYSLOG_ALL_SERVERS_MISSING",
                device=device,
                subject="syslog:all",
                expected=sorted(ip for ip, _ in g_srvs),
                observed=[],
                message="All golden syslog collectors are missing (telemetry blind spot).",
                rollback_commands=cmds,
            )
        )
    else:
        for ip, vrf in missing:
            failures += 1
            lvl = g_srvs[(ip, vrf)].get("level", 5)
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="syslog_servers",
                    category="SYSLOG_SERVER_MISSING",
                    device=device,
                    subject=f"syslog:{ip}",
                    expected=f"{ip} (level {lvl}, vrf {vrf})",
                    observed="absent",
                    message=f"Golden syslog collector {ip} is missing.",
                    rollback_commands=[f"logging server {ip} {lvl} use-vrf {vrf}"],
                )
            )

    for ip, vrf in rogue:
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="syslog_servers",
                category="SYSLOG_ROGUE_DESTINATION",
                device=device,
                subject=f"syslog:{ip}",
                expected="not present",
                observed=f"{ip} (vrf {vrf})",
                message=f"Unauthorized syslog destination {ip} (vrf {vrf}) configured.",
                rollback_commands=[f"no logging server {ip}"],
            )
        )

    for key in sorted(set(g_srvs) & set(c_srvs)):
        g_lvl = int(g_srvs[key].get("level", 5))
        c_lvl = int(c_srvs[key].get("level", 5))
        if c_lvl < g_lvl:
            failures += 1
            ip, vrf = key
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="syslog_servers",
                    category="SYSLOG_SEVERITY_REDUCED",
                    device=device,
                    subject=f"syslog:{ip}",
                    expected=f"level >= {g_lvl}",
                    observed=c_lvl,
                    message=f"Syslog level for {ip} lowered from {g_lvl} to {c_lvl}, dropping audit events.",
                    rollback_commands=[f"logging server {ip} {g_lvl} use-vrf {vrf}"],
                )
            )

    if g_dict.get("source_interface") and c_dict.get("source_interface") != g_dict.get("source_interface"):
        failures += 1
        findings.append(
            DriftFinding(
                severity="WARNING",
                section="syslog_servers",
                category="SYSLOG_SOURCE_INTF_DRIFT",
                device=device,
                subject="syslog:source-interface",
                expected=g_dict.get("source_interface"),
                observed=c_dict.get("source_interface"),
                message="Syslog source-interface drifted from golden baseline.",
                rollback_commands=[f"logging source-interface {g_dict['source_interface']}"],
            )
        )

    return checks, max(checks - failures, 0)


def _compare_snmp_rbac(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_sr = golden.get("snmp_rbac")
    if g_sr is None:
        return 0, 0
    if "snmp_rbac" not in cand or cand["snmp_rbac"] is None:
        _add_missing_section(device, "snmp_rbac", findings)
        return 1, 0

    gd = _require_dict(g_sr, "golden.snmp_rbac")
    cd = _require_dict(cand["snmp_rbac"], f"{device}.snmp_rbac")
    checks = 3
    failures = 0

    if not bool(gd.get("allow_v1_v2c_communities", False)):
        comms = cd.get("snmp_communities") or []
        if comms:
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="snmp_rbac",
                    category="SNMP_INSECURE_COMMUNITY",
                    device=device,
                    subject="snmp:communities",
                    expected=[],
                    observed=comms,
                    message=f"Legacy SNMPv1/v2c community string(s) {comms} enabled against baseline.",
                    rollback_commands=[f"no snmp-server community {c}" for c in comms],
                )
            )

    g_users = {str(u["username"]): u for u in (gd.get("snmpv3_users") or [])}
    c_users = {str(u["username"]): u for u in (cd.get("snmpv3_users") or [])}
    for uname, gu in sorted(g_users.items()):
        cu = c_users.get(uname)
        if not cu:
            failures += 1
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="snmp_rbac",
                    category="SNMPV3_USER_MISSING",
                    device=device,
                    subject=f"snmpv3:{uname}",
                    expected=gu,
                    observed="absent",
                    message=f"Golden SNMPv3 user '{uname}' is missing.",
                    rollback_commands=[
                        f"snmp-server user {uname} {gu.get('role', 'network-operator')} auth {gu.get('auth', 'sha')} <REDACTED_AUTH> priv {gu.get('priv', 'aes-128')} <REDACTED_PRIV>"
                    ],
                )
            )
        elif str(cu.get("auth", "")).lower() != str(gu.get("auth", "")).lower() or str(cu.get("priv", "")).lower() != str(gu.get("priv", "")).lower():
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="snmp_rbac",
                    category="SNMPV3_SECURITY_DOWNGRADE",
                    device=device,
                    subject=f"snmpv3:{uname}",
                    expected=f"auth={gu.get('auth')}, priv={gu.get('priv')}",
                    observed=f"auth={cu.get('auth')}, priv={cu.get('priv')}",
                    message=f"SNMPv3 user '{uname}' auth/priv encryption drifted from baseline.",
                    rollback_commands=[
                        f"no snmp-server user {uname}",
                        f"snmp-server user {uname} {gu.get('role', 'network-operator')} auth {gu.get('auth', 'sha')} <REDACTED_AUTH> priv {gu.get('priv', 'aes-128')} <REDACTED_PRIV>",
                    ],
                )
            )

    allowed_admins = {str(a) for a in (gd.get("allowed_network_admins") or [])}
    obs_admins = {str(a) for a in (cd.get("network_admins") or [])}
    for rogue_admin in sorted(obs_admins - allowed_admins):
        failures += 1
        findings.append(
            DriftFinding(
                severity="CRITICAL",
                section="snmp_rbac",
                category="RBAC_UNAUTHORIZED_ADMIN",
                device=device,
                subject=f"rbac:{rogue_admin}",
                expected=sorted(allowed_admins),
                observed=sorted(obs_admins),
                message=f"Unauthorized local network-admin user '{rogue_admin}' detected.",
                rollback_commands=[f"no username {rogue_admin}"],
            )
        )

    return checks, max(checks - failures, 0)


def _build_interface_rollback(name: str, g_int: dict[str, Any]) -> list[str]:
    cmds = [f"interface {name}"]
    if g_int.get("description") is not None:
        cmds.append(f"  description {g_int['description']}")
    if g_int.get("mode") == "trunk":
        cmds.append("  switchport")
        cmds.append("  switchport mode trunk")
        if g_int.get("native_vlan") is not None:
            cmds.append(f"  switchport trunk native vlan {g_int['native_vlan']}")
        if g_int.get("allowed_vlans") is not None:
            cmds.append(f"  switchport trunk allowed vlan {g_int['allowed_vlans']}")
    elif g_int.get("mode") == "access":
        cmds.append("  switchport")
        cmds.append("  switchport mode access")
        if g_int.get("native_vlan") is not None:
            cmds.append(f"  switchport access vlan {g_int['native_vlan']}")
    elif g_int.get("mode") == "routed":
        cmds.append("  no switchport")
    if g_int.get("mtu") is not None:
        cmds.append(f"  mtu {g_int['mtu']}")
    if g_int.get("vpc_id") is not None:
        cmds.append(f"  vpc {g_int['vpc_id']}")
    cmds.append("  no shutdown" if g_int.get("admin_state", "up") == "up" else "  shutdown")
    return cmds


def _compare_interfaces(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_ints = golden.get("interfaces")
    if g_ints is None:
        return 0, 0
    if "interfaces" not in cand or cand["interfaces"] is None:
        _add_missing_section(device, "interfaces", findings)
        return 1, 0

    g_map = {str(i["name"]): i for i in _require_list(g_ints, "golden.interfaces")}
    c_map = {str(i["name"]): i for i in _require_list(cand["interfaces"], f"{device}.interfaces")}
    checks = max(len(g_map), 1)
    failures = 0

    for name, gi in sorted(g_map.items()):
        ci = c_map.get(name)
        if not ci:
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="interfaces",
                    category="INTERFACE_MISSING",
                    device=device,
                    subject=f"intf:{name}",
                    expected="configured",
                    observed="absent",
                    message=f"Golden interface '{name}' is missing from candidate snapshot.",
                    rollback_commands=_build_interface_rollback(name, gi),
                )
            )
            continue

        # Contradictory check: access mode carrying trunk allowed_vlans
        if str(ci.get("mode", "")).lower() == "access" and ci.get("allowed_vlans"):
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="interfaces",
                    category="INTERFACE_CONTRADICTORY_CONFIG",
                    device=device,
                    subject=f"intf:{name}",
                    expected="consistent access or trunk attributes",
                    observed={"mode": ci.get("mode"), "allowed_vlans": ci.get("allowed_vlans")},
                    message=f"Interface '{name}' reports contradictory mode='access' with trunk allowed_vlans.",
                    rollback_commands=_build_interface_rollback(name, gi),
                )
            )

        crit_keys = ("admin_state", "mtu", "mode", "native_vlan", "allowed_vlans", "vpc_id")
        crit_diffs = {k: (gi.get(k), ci.get(k)) for k in crit_keys if k in gi and gi.get(k) != ci.get(k)}
        if crit_diffs:
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="interfaces",
                    category="INTERFACE_CRITICAL_DRIFT",
                    device=device,
                    subject=f"intf:{name}",
                    expected={k: v[0] for k, v in crit_diffs.items()},
                    observed={k: v[1] for k, v in crit_diffs.items()},
                    message=f"Interface '{name}' drifted on critical fields: {sorted(crit_diffs)}.",
                    rollback_commands=_build_interface_rollback(name, gi),
                )
            )
        elif "description" in gi and gi.get("description") != ci.get("description"):
            failures += 1
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="interfaces",
                    category="INTERFACE_DESCRIPTION_DRIFT",
                    device=device,
                    subject=f"intf:{name}",
                    expected=gi.get("description"),
                    observed=ci.get("description"),
                    message=f"Interface '{name}' description drifted.",
                    rollback_commands=[f"interface {name}", f"  description {gi['description']}"],
                )
            )

    for extra_name in sorted(set(c_map) - set(g_map)):
        failures += 1
        findings.append(
            DriftFinding(
                severity="WARNING",
                section="interfaces",
                category="INTERFACE_UNEXPECTED",
                device=device,
                subject=f"intf:{extra_name}",
                expected="not present in golden",
                observed="present",
                message=f"Unexpected interface '{extra_name}' configured outside golden baseline.",
                rollback_commands=[f"interface {extra_name}", "  shutdown", f"! Verify before removing {extra_name}"],
            )
        )

    return checks, max(checks - failures, 0)


def _compare_vlans(device: str, golden: dict[str, Any], cand: dict[str, Any], findings: list[DriftFinding]) -> tuple[int, int]:
    g_vlans = golden.get("vlans")
    if g_vlans is None:
        return 0, 0
    if "vlans" not in cand or cand["vlans"] is None:
        _add_missing_section(device, "vlans", findings)
        return 1, 0

    g_map = {int(v["id"]): v for v in _require_list(g_vlans, "golden.vlans")}
    c_map = {int(v["id"]): v for v in _require_list(cand["vlans"], f"{device}.vlans")}
    checks = max(len(g_map), 1)
    failures = 0

    for vid, gv in sorted(g_map.items()):
        cv = c_map.get(vid)
        cmds = [f"vlan {vid}"]
        if gv.get("name"):
            cmds.append(f"  name {gv['name']}")
        cmds.append(f"  state {gv.get('state', 'active')}")
        if gv.get("vn_segment") is not None:
            cmds.append(f"  vn-segment {gv['vn_segment']}")

        if not cv:
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="vlans",
                    category="VLAN_MISSING",
                    device=device,
                    subject=f"vlan:{vid}",
                    expected=gv,
                    observed="absent",
                    message=f"Golden VLAN {vid} ({gv.get('name', '')}) is missing.",
                    rollback_commands=cmds,
                )
            )
            continue

        if str(cv.get("state", "active")).lower() != str(gv.get("state", "active")).lower() or cv.get("vn_segment") != gv.get("vn_segment"):
            failures += 1
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    section="vlans",
                    category="VLAN_CRITICAL_DRIFT",
                    device=device,
                    subject=f"vlan:{vid}",
                    expected={"state": gv.get("state", "active"), "vn_segment": gv.get("vn_segment")},
                    observed={"state": cv.get("state"), "vn_segment": cv.get("vn_segment")},
                    message=f"VLAN {vid} state or VXLAN vn-segment drifted from golden baseline.",
                    rollback_commands=cmds,
                )
            )
        elif gv.get("name") and cv.get("name") != gv.get("name"):
            failures += 1
            findings.append(
                DriftFinding(
                    severity="WARNING",
                    section="vlans",
                    category="VLAN_NAME_DRIFT",
                    device=device,
                    subject=f"vlan:{vid}",
                    expected=gv.get("name"),
                    observed=cv.get("name"),
                    message=f"VLAN {vid} name drifted from '{gv.get('name')}' to '{cv.get('name')}'.",
                    rollback_commands=[f"vlan {vid}", f"  name {gv['name']}"],
                )
            )

    for extra_vid in sorted(set(c_map) - set(g_map)):
        failures += 1
        findings.append(
            DriftFinding(
                severity="WARNING",
                section="vlans",
                category="VLAN_UNEXPECTED",
                device=device,
                subject=f"vlan:{extra_vid}",
                expected="absent",
                observed=c_map[extra_vid],
                message=f"Unexpected VLAN {extra_vid} exists outside golden baseline.",
                rollback_commands=[f"! Confirm zero active ports/SVIs before running: no vlan {extra_vid}"],
            )
        )

    return checks, max(checks - failures, 0)


def detect_nxos_drift(doc: dict[str, Any]) -> ConfigDriftReport:
    """Compare golden NX-OS baseline against all candidate switches."""
    audit_id = str(doc.get("audit_id") or "nxos-config-drift")
    golden = doc["golden_baseline"]

    summaries: list[DeviceDriftSummary] = []
    all_findings: list[DriftFinding] = []

    for sw in doc["switches"]:
        hostname = str(sw["hostname"]).strip()
        platform = str(sw.get("platform", "N9K-Unknown")).strip()
        dev_findings: list[DriftFinding] = []

        total_checks = 0
        passed_checks = 0
        for cmp_fn in (
            _compare_features,
            _compare_vpc,
            _compare_ntp,
            _compare_syslog,
            _compare_snmp_rbac,
            _compare_interfaces,
            _compare_vlans,
        ):
            c_tot, c_pass = cmp_fn(hostname, golden, sw, dev_findings)
            total_checks += c_tot
            passed_checks += c_pass

        score_pct = round((passed_checks / total_checks) * 100.0, 2) if total_checks > 0 else 0.0
        crit_cnt = sum(1 for f in dev_findings if f.severity == "CRITICAL")
        warn_cnt = sum(1 for f in dev_findings if f.severity == "WARNING")
        status = "CRITICAL_DRIFT" if crit_cnt > 0 else ("WARNING" if warn_cnt > 0 else "COMPLIANT")

        rollback_cmds: list[str] = []
        if dev_findings:
            rollback_cmds.append(f"! Precondition: checkpoint pre_drift_fix_{hostname}")
            for f in dev_findings:
                rollback_cmds.extend(f.rollback_commands)
            rollback_cmds.append(f"! Safety rollback if needed: rollback running-config checkpoint pre_drift_fix_{hostname}")

        summaries.append(
            DeviceDriftSummary(
                device=hostname,
                platform=platform,
                status=status,
                checks_evaluated=total_checks,
                checks_passed=passed_checks,
                compliance_score_pct=score_pct,
                critical_count=crit_cnt,
                warning_count=warn_cnt,
                rollback_commands=rollback_cmds,
                findings=dev_findings,
            )
        )
        all_findings.extend(dev_findings)

    sev_counts = dict(Counter(f.severity for f in all_findings))
    sec_counts = dict(Counter(f.section for f in all_findings))
    comp_cnt = sum(1 for s in summaries if s.status == "COMPLIANT")
    warn_cnt_dev = sum(1 for s in summaries if s.status == "WARNING")
    crit_cnt_dev = sum(1 for s in summaries if s.status == "CRITICAL_DRIFT")
    fleet_score = round(sum(s.compliance_score_pct for s in summaries) / len(summaries), 2)
    overall = "CRITICAL_DRIFT" if crit_cnt_dev > 0 else ("WARNING" if warn_cnt_dev > 0 else "COMPLIANT")

    return ConfigDriftReport(
        audit_id=audit_id,
        simulated_evidence=True,
        device_tested=0,
        overall_status=overall,
        devices_evaluated=len(summaries),
        compliant_devices=comp_cnt,
        warning_devices=warn_cnt_dev,
        critical_drift_devices=crit_cnt_dev,
        fleet_compliance_score_pct=fleet_score,
        counts_by_severity=sev_counts,
        counts_by_section=sec_counts,
        devices=summaries,
        findings=all_findings,
    )


def render_json(report: ConfigDriftReport) -> str:
    """Render deterministic JSON drift report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: ConfigDriftReport) -> str:
    """Render Markdown drift report with deterministic rollback guidance."""
    lines = [
        f"# NX-OS Configuration Drift & Rollback Report (`{report.audit_id}`)",
        "",
        f"> **Simulated evidence (`device_tested={report.device_tested}`)**",
        "",
        f"- **Overall Status:** `{report.overall_status}` (Fleet Score: `{report.fleet_compliance_score_pct:.2f}%`)",
        f"- **Devices:** {report.devices_evaluated} (COMPLIANT={report.compliant_devices}, WARNING={report.warning_devices}, CRITICAL_DRIFT={report.critical_drift_devices})",
        "",
        "| Device | Platform | Score % | Status | Critical | Warning |",
        "| --- | --- | ---: | --- | ---: | ---: |",
    ]
    for d in report.devices:
        lines.append(
            f"| `{d.device}` | `{d.platform}` | {d.compliance_score_pct:.2f}% | `{d.status}` | {d.critical_count} | {d.warning_count} |"
        )
    if report.findings:
        lines.extend([
            "",
            "## Drift Findings",
            "",
            "| Severity | Device | Section | Category | Subject | Message |",
            "| --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.device}` | `{f.section}` | `{f.category}` | `{f.subject}` | {f.message} |"
            )
        lines.extend(["", "## Deterministic Rollback / Remediation Guidance", ""])
        for d in report.devices:
            if d.rollback_commands:
                lines.append(f"### `{d.device}`")
                lines.append("```text")
                lines.extend(d.rollback_commands)
                lines.append("```")
    return "\n".join(lines)


def should_fail(report: ConfigDriftReport, fail_on: str) -> bool:
    """Return True if drift findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    threshold = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= threshold for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Offline NX-OS golden baseline vs candidate configuration drift detector."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to golden baseline and switch snapshots JSON (default: bundled sample_input.json).",
    )
    parser.add_argument("--format", choices=("json", "md"), default="json", help="Output format (default: json).")
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warning", "none"),
        default="critical",
        help="Minimum finding severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument("--out", type=Path, help="Optional output file path.")
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_drift_input(args.input)
    except ConfigDriftInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = detect_nxos_drift(doc)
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
