#!/usr/bin/env python3
"""Catalyst 9500/9600 StackWise Virtual (SVL) Redundancy & DAD Validator (stdlib only).

Evaluates SVL link count, slot/ASIC/conduit diversity, unsupported media
(1G, SFP-10G-T-X, breakout), Fast Hello / ePAgP DAD presence, rejection of
unsupported Cat 9K BFD DAD and indirect L2 DAD claims, Recovery Reload policy,
software/license/SDM parity, and orphan-port east-west bandwidth ratios.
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

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("cisco_svl_redundancy_validator")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
SUPPORTED_SVL_SPEEDS_GBPS = frozenset({10, 25, 40, 100, 400})
UNSUPPORTED_SVL_OPTICS = ("SFP-10G-T-X", "10GBASE-T", "GLC-T", "SFP-GE-T")


class SvlInputError(ValueError):
    """Raised when SVL snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class SvlFinding:
    """Single Catalyst SVL redundancy or compliance finding."""

    severity: str
    category: str
    pair_name: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SvlPairSummary:
    """Aggregated evaluation summary for one Catalyst 9500/9600 SVL pair."""

    pair_name: str
    platform_family: str
    status: str
    svl_links_up: int
    svl_links_total: int
    svl_active_gbps: float
    orphan_port_gbps: float
    orphan_to_svl_ratio: float | None
    svl_to_uplink_ratio: float | None
    dad_mechanisms: list[str]
    recovery_reload_mode: str


@dataclass(frozen=True)
class SvlValidationReport:
    """Aggregated validation report across evaluated SVL pairs."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    pairs_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    pair_summaries: list[SvlPairSummary]
    findings: list[SvlFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _validate_pair(pair: dict[str, Any], idx: int) -> dict[str, Any]:
    if not isinstance(pair, dict):
        raise SvlInputError(f"SVL pair at index {idx} must be a JSON object.")
    name = str(pair.get("pair_name", "")).strip()
    if not name:
        raise SvlInputError(f"SVL pair at index {idx} missing non-empty 'pair_name'.")
    if not isinstance(pair.get("switches"), list) or not pair["switches"]:
        raise SvlInputError(f"SVL pair '{name}' must include a non-empty 'switches' list.")
    if not isinstance(pair.get("svl_links"), list):
        raise SvlInputError(f"SVL pair '{name}' must include an 'svl_links' list.")
    for sw in pair["switches"]:
        if not isinstance(sw, dict) or "switch_id" not in sw or "model" not in sw:
            raise SvlInputError(f"SVL pair '{name}' switch entry missing 'switch_id' or 'model'.")
        try:
            int(sw["switch_id"])
            int(sw.get("priority", 1))
        except (TypeError, ValueError) as exc:
            raise SvlInputError(f"SVL pair '{name}' has non-integer switch_id or priority.") from exc
    for lnk in pair["svl_links"]:
        if not isinstance(lnk, dict) or "speed_gbps" not in lnk:
            raise SvlInputError(f"SVL pair '{name}' link entry missing 'speed_gbps'.")
        try:
            float(lnk["speed_gbps"])
        except (TypeError, ValueError) as exc:
            raise SvlInputError(f"SVL pair '{name}' link has non-numeric speed_gbps.") from exc
    return pair


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate SVL JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise SvlInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise SvlInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise SvlInputError("SVL snapshot root must be a JSON object.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    if "svl_pairs" in doc:
        if not isinstance(doc["svl_pairs"], list) or not doc["svl_pairs"]:
            raise SvlInputError("Field 'svl_pairs' must be a non-empty list.")
        pairs = [_validate_pair(p, i) for i, p in enumerate(doc["svl_pairs"])]
    elif "switches" in doc:
        pairs = [_validate_pair(doc, 0)]
    else:
        raise SvlInputError("JSON root must contain 'svl_pairs' or a single pair with 'switches'.")

    return {"metadata": meta, "svl_pairs": pairs}


def _evaluate_pair(pair: dict[str, Any]) -> tuple[SvlPairSummary, list[SvlFinding]]:
    findings: list[SvlFinding] = []
    name = str(pair["pair_name"])
    switches: list[dict[str, Any]] = pair["switches"]
    svl_links: list[dict[str, Any]] = pair["svl_links"]
    dad: dict[str, Any] = pair.get("dad") or {}
    traffic: dict[str, Any] = pair.get("traffic_profile") or {}

    if len(switches) != 2:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_INVALID_MEMBER_COUNT",
                pair_name=name,
                subject="switches",
                observed=len(switches),
                expected=2,
                message=f"StackWise Virtual strictly supports 2 chassis, found {len(switches)}.",
                remediation="Configure exactly 2 identical Catalyst 9400/9500/9600 switches in SVL.",
            )
        )

    models = [str(s.get("model", "")).upper() for s in switches]
    platform_family = "C9500"
    if any(m.startswith("C9600") or m.startswith("C96") for m in models):
        platform_family = "C9600"
    elif any(m.startswith("C9400") or m.startswith("C94") for m in models):
        platform_family = "C9400"

    for s in switches:
        mod = str(s.get("model", "")).upper()
        if not (mod.startswith("C9500") or mod.startswith("C9600") or mod.startswith("C9400") or mod.startswith("C96")):
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="UNSUPPORTED_SVL_PLATFORM",
                    pair_name=name,
                    subject=f"Switch {s['switch_id']}",
                    observed=mod,
                    expected="C9400/C9500/C9600",
                    message=f"Switch {s['switch_id']} model '{mod}' is not a Catalyst 9400/9500/9600 SVL platform.",
                    remediation="Deploy SVL only on supported Catalyst 9400/9500/9600 hardware.",
                )
            )

    if len(set(models)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_MODEL_MISMATCH",
                pair_name=name,
                subject="chassis-models",
                observed=models,
                expected="identical hardware PIDs",
                message=f"SVL peer hardware PIDs do not match: {models}.",
                remediation="Match identical Catalyst chassis/supervisor models on Switch 1 and Switch 2.",
            )
        )

    versions = [str(s.get("ios_xe_version", "")).strip() for s in switches if s.get("ios_xe_version")]
    if len(set(versions)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_VERSION_MISMATCH",
                pair_name=name,
                subject="ios_xe_version",
                observed=versions,
                expected="identical IOS-XE versions",
                message=f"SVL members run mismatched IOS-XE versions: {versions}.",
                remediation="Align both chassis to identical IOS-XE Install mode image before forming SVL.",
            )
        )

    boot_modes = [str(s.get("boot_mode", "INSTALL")).upper() for s in switches]
    if len(set(boot_modes)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_BOOT_MODE_MISMATCH",
                pair_name=name,
                subject="boot_mode",
                observed=boot_modes,
                expected="INSTALL on both",
                message=f"Boot mode mismatch across SVL peers: {boot_modes}.",
                remediation="Convert both chassis to Install mode (`install add file ... activate commit`).",
            )
        )
    elif any(bm != "INSTALL" for bm in boot_modes):
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SVL_NON_INSTALL_BOOT_MODE",
                pair_name=name,
                subject="boot_mode",
                observed=boot_modes,
                expected="INSTALL",
                message="SVL running in BUNDLE mode instead of recommended IOS-XE INSTALL mode.",
                remediation="Migrate to Install mode for deterministic ISSU/SVL upgrades.",
            )
        )

    licenses = [str(s.get("license_level", "network-advantage")).lower() for s in switches]
    if len(set(licenses)) > 1 or any("advantage" not in lic for lic in licenses):
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_LICENSE_INCOMPATIBLE",
                pair_name=name,
                subject="license_level",
                observed=licenses,
                expected="network-advantage on both",
                message=f"SVL requires matching Network Advantage licensing on both peers (found {licenses}).",
                remediation="Configure `license boot level network-advantage` on both switches and reload.",
            )
        )

    sdms = [str(s.get("sdm_template", "core")).lower() for s in switches if s.get("sdm_template")]
    if len(set(sdms)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_SDM_TEMPLATE_MISMATCH",
                pair_name=name,
                subject="sdm_template",
                observed=sdms,
                expected="identical SDM templates",
                message=f"SDM template mismatch between SVL members: {sdms}.",
                remediation="Configure identical `sdm prefer` template on Switch 1 and Switch 2 and reload.",
            )
        )

    mtus = [int(s.get("system_mtu", 1500)) for s in switches]
    if len(set(mtus)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_MTU_MISMATCH",
                pair_name=name,
                subject="system_mtu",
                observed=mtus,
                expected="identical system mtu",
                message=f"System MTU mismatch between SVL peers: {mtus}.",
                remediation="Align `system mtu` identically on both SVL chassis.",
            )
        )

    domains = [int(s.get("svl_domain", 1)) for s in switches if "svl_domain" in s]
    if len(set(domains)) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_DOMAIN_MISMATCH",
                pair_name=name,
                subject="svl_domain",
                observed=domains,
                expected="identical domain 1..255",
                message=f"StackWise Virtual domain IDs differ across chassis: {domains}.",
                remediation="Configure matching `stackwise-virtual` -> `domain <id>` on both switches.",
            )
        )

    # Check VLAN 4094 IPC reservation on non-9500X/9600X models
    is_x_series = all("9500X" in m or "9600X" in m for m in models)
    user_vlans = {int(v) for v in pair.get("user_vlans", [])}
    if not is_x_series and 4094 in user_vlans:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_IPC_VLAN_4094_COLLISION",
                pair_name=name,
                subject="user_vlans",
                observed="VLAN 4094 in use",
                expected="VLAN 4094 reserved for SVL IPC",
                message="User VLAN 4094 collides with reserved internal SVL IPC VLAN on non-X Catalyst 9500/9600.",
                remediation="Migrate user workload off VLAN 4094 or configure non-colliding `vlan dot1q`.",
            )
        )

    # Priority readiness
    if len(switches) == 2:
        by_role = {str(s.get("role", "")).lower(): s for s in switches}
        p1 = int(switches[0].get("priority", 1))
        p2 = int(switches[1].get("priority", 1))
        if p1 == p2 or min(p1, p2) <= 1:
            findings.append(
                SvlFinding(
                    severity="WARN",
                    category="SVL_PRIORITY_SUBOPTIMAL",
                    pair_name=name,
                    subject="switch-priority",
                    observed=[p1, p2],
                    expected="[15, 14]",
                    message=f"SVL switch priorities {p1}/{p2} lack deterministic 15/14 Active/Standby pinning.",
                    remediation="Run in Privileged EXEC: `switch 1 priority 15` on Chassis A and `switch 1 priority 14` + `switch 1 renumber 2` on standalone Chassis B before reload (or `switch 2 priority 14` after merge).",
                )
            )
        elif "active" in by_role and "standby" in by_role:
            if int(by_role["active"].get("priority", 1)) <= int(by_role["standby"].get("priority", 1)):
                findings.append(
                    SvlFinding(
                        severity="WARN",
                        category="SVL_PRIORITY_ROLE_INVERSION",
                        pair_name=name,
                        subject="switch-priority",
                        observed=f"Active={by_role['active'].get('priority')}, Standby={by_role['standby'].get('priority')}",
                        expected="Active(15) > Standby(14)",
                        message="Active SVL chassis has lower/equal priority than Standby chassis.",
                        remediation="Align `switch <active> priority 15` and `switch <standby> priority 14`.",
                    )
                )

    # Recovery state and policy awareness
    if any(bool(s.get("in_dual_active_recovery", False)) for s in switches):
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="CHASSIS_IN_DUAL_ACTIVE_RECOVERY",
                pair_name=name,
                subject="dual-active-recovery",
                observed="Recovery Mode active",
                expected="SSO normal",
                message="SVL chassis is currently isolated in Dual-Active Recovery Mode (%STACKMGR-1-DUAL_ACTIVE_RECOVERY).",
                remediation="Restore physical SVL links first; reload ONLY the Recovery-Mode chassis (`redundancy reload peer`) if recovery-reload is disabled.",
            )
        )

    rec_reload_disabled = bool(pair.get("recovery_reload_disabled", False))
    rec_mode = "Disabled (Manual Reload)" if rec_reload_disabled else "Enabled (Auto-Reload)"
    if rec_reload_disabled and not bool(pair.get("recovery_runbook_acknowledged", False)):
        findings.append(
            SvlFinding(
                severity="WARN",
                category="RECOVERY_RELOAD_DISABLED_UNACKNOWLEDGED",
                pair_name=name,
                subject="recovery-reload",
                observed="dual-active recovery-reload-disable",
                expected="Enabled or acknowledged runbook",
                message="`dual-active recovery-reload-disable` is set without documented manual recovery runbook sign-off; chassis will remain isolated after SVL heals.",
                remediation="Remove `dual-active recovery-reload-disable` for auto-rejoin or record explicit NOC reload runbook.",
            )
        )

    # SVL Links Validation
    total_links = len(svl_links)
    if total_links < 2:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="INSUFFICIENT_SVL_LINKS",
                pair_name=name,
                subject="svl-bundle",
                observed=total_links,
                expected=">= 2 links",
                message=f"SVL bundle has only {total_links} link(s); a single SVL link makes any fiber/optic flap an immediate split-brain trigger.",
                remediation="Provision at least 2 physical SVL links (`stackwise-virtual link 1`) across diverse slots/ASICs.",
            )
        )
    elif total_links > 8:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_MAX_LINKS_EXCEEDED",
                pair_name=name,
                subject="svl-bundle",
                observed=total_links,
                expected="2..8 links",
                message=f"SVL bundle defines {total_links} links, exceeding the 8-member Catalyst 9500/9600 limit.",
                remediation="Reduce `stackwise-virtual link 1` membership to <= 8 ports.",
            )
        )

    up_links: list[dict[str, Any]] = []
    speeds: set[float] = set()
    sw1_hw_paths: set[tuple[Any, Any]] = set()
    sw2_hw_paths: set[tuple[Any, Any]] = set()
    conduits: set[str] = set()

    for idx, lnk in enumerate(svl_links, start=1):
        sw1_port = str(lnk.get("sw1_port", f"link{idx}-sw1"))
        sw2_port = str(lnk.get("sw2_port", f"link{idx}-sw2"))
        label = f"{sw1_port}<->{sw2_port}"
        speed = float(lnk["speed_gbps"])
        speeds.add(speed)
        optic = str(lnk.get("optic", "")).upper()
        status = str(lnk.get("status", "up")).lower()

        # Reject 1G SVL links (anchored so TenGigabitEthernet/TwentyFiveGigE are not matched)
        is_1g_iface = bool(
            re.match(r"^(GIGABITETHERNET|GI)\d", sw1_port, re.IGNORECASE)
            or re.match(r"^(GIGABITETHERNET|GI)\d", sw2_port, re.IGNORECASE)
        )
        if speed <= 1 or is_1g_iface:
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="UNSUPPORTED_1G_SVL_LINK",
                    pair_name=name,
                    subject=label,
                    observed=f"{speed:g}G ({sw1_port})",
                    expected="10G/25G/40G/100G/400G",
                    message=f"SVL link {label} uses unsupported 1G interface/speed; Catalyst SVL requires >= 10G.",
                    remediation="Move `stackwise-virtual link 1` to 10G/25G/40G/100G ports.",
                )
            )
        elif int(speed) not in SUPPORTED_SVL_SPEEDS_GBPS:
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="UNSUPPORTED_SVL_SPEED",
                    pair_name=name,
                    subject=label,
                    observed=f"{speed:g}G",
                    expected=sorted(SUPPORTED_SVL_SPEEDS_GBPS),
                    message=f"SVL link {label} speed {speed:g}G is unsupported.",
                    remediation="Use standard 10G, 25G, 40G, 100G, or 400G Ethernet SVL uplinks.",
                )
            )

        # Reject SFP-10G-T-X / 10GBASE-T copper optics
        if any(bad in optic for bad in UNSUPPORTED_SVL_OPTICS):
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="UNSUPPORTED_SFP_10G_T_X",
                    pair_name=name,
                    subject=label,
                    observed=optic,
                    expected="Supported Fiber/DAC SFP+/SFP28/QSFP28",
                    message=f"SVL link {label} uses unsupported copper optic '{optic}'.",
                    remediation="Replace SFP-10G-T-X/10GBASE-T with Cisco-supported SR/LR fiber or Twinax DAC.",
                )
            )

        # Reject breakout ports
        is_breakout = bool(lnk.get("is_breakout", False)) or bool(re.search(r":\d+$", sw1_port)) or bool(re.search(r":\d+$", sw2_port))
        if is_breakout:
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="UNSUPPORTED_BREAKOUT_SVL",
                    pair_name=name,
                    subject=label,
                    observed="breakout port",
                    expected="native non-breakout port",
                    message=f"SVL link {label} uses breakout port(s), which are unsupported for Catalyst SVL.",
                    remediation="Assign native non-breakout 10G/25G/40G/100G interfaces to `stackwise-virtual link 1`.",
                )
            )

        # Reject indirect intermediate switches on SVL
        if lnk.get("direct_link", True) is False:
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="INDIRECT_SVL_UNSUPPORTED",
                    pair_name=name,
                    subject=label,
                    observed="indirect L2 switch path",
                    expected="direct point-to-point fiber/DAC",
                    message=f"SVL link {label} claims an intermediate switch hop; SVL requires direct physical links.",
                    remediation="Cable SVL ports directly point-to-point (dark fiber/CWDM/DWDM mux passive only).",
                )
            )

        if status == "up":
            up_links.append(lnk)
        else:
            findings.append(
                SvlFinding(
                    severity="WARN",
                    category="SVL_MEMBER_LINK_DOWN",
                    pair_name=name,
                    subject=label,
                    observed=status,
                    expected="up",
                    message=f"SVL bundle member {label} is {status}.",
                    remediation="Inspect DOM levels (`show interfaces transceiver detail`) and fiber patching.",
                )
            )

        sw1_hw_paths.add((lnk.get("sw1_slot", "0"), lnk.get("sw1_asic", "0")))
        sw2_hw_paths.add((lnk.get("sw2_slot", "0"), lnk.get("sw2_asic", "0")))
        if lnk.get("fiber_path"):
            conduits.add(str(lnk["fiber_path"]))

    if total_links > 0 and not up_links:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_TOTAL_BUNDLE_DOWN",
                pair_name=name,
                subject="svl-bundle",
                observed="0 up",
                expected=f"{total_links} up",
                message="ALL SVL physical links are DOWN; chassis face immediate Standby promotion and Dual-Active Recovery.",
                remediation="Restore physical SVL links immediately before reloading isolated chassis.",
            )
        )
    elif len(up_links) == 1 and total_links >= 2:
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SVL_SINGLE_SURVIVING_LINK",
                pair_name=name,
                subject="svl-bundle",
                observed="1 up",
                expected=">= 2 up",
                message="Only 1 SVL physical link remains Up; bundle survives now, but a second flap triggers Dual-Active split.",
                remediation="Restore the failed SVL member link promptly.",
            )
        )

    if len(speeds) > 1:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="SVL_SPEED_MISMATCH",
                pair_name=name,
                subject="svl-bundle",
                observed=sorted(speeds),
                expected="uniform link speed",
                message=f"SVL bundle mixes incompatible link speeds: {sorted(speeds)} Gbps.",
                remediation="Ensure all `stackwise-virtual link 1` members run identical speed.",
            )
        )

    if total_links >= 2 and (len(sw1_hw_paths) < 2 or len(sw2_hw_paths) < 2):
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SVL_LACK_OF_SLOT_ASIC_DIVERSITY",
                pair_name=name,
                subject="svl-hardware-paths",
                observed=f"sw1_paths={len(sw1_hw_paths)}, sw2_paths={len(sw2_hw_paths)}",
                expected=">= 2 distinct slot/ASIC paths",
                message="SVL links terminate on the same line card/ASIC slice, creating a single-ASIC hardware SPOF.",
                remediation="Distribute SVL members across distinct line cards (C9600) or UADP ASIC cores (C9500).",
            )
        )

    if total_links >= 2 and len(conduits) == 1:
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SVL_SHARED_CONDUIT_RISK",
                pair_name=name,
                subject="fiber-diversity",
                observed=next(iter(conduits)),
                expected=">= 2 diverse fiber conduits",
                message=f"All SVL links share single fiber conduit '{next(iter(conduits))}'.",
                remediation="Route SVL pairs over physically diverse dark-fiber ducts/paths.",
            )
        )

    # Dual-Active Detection (DAD) Checks
    dad_mechanisms: list[str] = []
    if dad.get("bfd_dad_enabled", False) or any(str(m).lower() == "bfd" for m in dad.get("methods", [])):
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="UNSUPPORTED_BFD_DAD_CAT9K",
                pair_name=name,
                subject="dad-bfd",
                observed="BFD DAD claimed",
                expected="Fast Hello and/or ePAgP only",
                message="BFD Dual-Active Detection is NOT supported on Catalyst 9400/9500/9600 SVL (only Fast Hello and ePAgP exist).",
                remediation="Remove BFD DAD claims and deploy direct L2 Fast Hello DAD and/or ePAgP DAD.",
            )
        )

    fh_links: list[dict[str, Any]] = dad.get("fast_hello_links", []) or []
    fh_up = 0
    if len(fh_links) > 4:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="FAST_HELLO_MAX_EXCEEDED",
                pair_name=name,
                subject="fast-hello-dad",
                observed=len(fh_links),
                expected="<= 4 direct links",
                message=f"Configured {len(fh_links)} Fast Hello DAD links; Catalyst 9500/9600 allows maximum 4.",
                remediation="Limit `stackwise-virtual dual-active-detection` to 1-4 direct ports per switch.",
            )
        )
    if fh_links:
        dad_mechanisms.append("fast_hello")
    for idx, fh in enumerate(fh_links, start=1):
        flabel = f"{fh.get('sw1_port', f'fh{idx}-sw1')}<->{fh.get('sw2_port', f'fh{idx}-sw2')}"
        if fh.get("direct_l2", True) is False:
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="INDIRECT_FAST_HELLO_UNSUPPORTED",
                    pair_name=name,
                    subject=flabel,
                    observed="intermediate switch",
                    expected="direct L2 link",
                    message=f"Fast Hello DAD link {flabel} traverses an intermediate switch; Cisco IOS-XE mandates direct point-to-point L2 cabling.",
                    remediation="Cable Fast Hello DAD ports directly chassis-to-chassis without intermediate switches.",
                )
            )
        if bool(fh.get("carries_user_data", False)):
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="FAST_HELLO_USER_TRAFFIC_PROHIBITED",
                    pair_name=name,
                    subject=flabel,
                    observed="carries_user_data=true",
                    expected="dedicated non-data link",
                    message=f"Fast Hello DAD link {flabel} carries user traffic; Fast Hello ports allow DAD heartbeats only.",
                    remediation="Dedicate separate ports exclusively for `stackwise-virtual dual-active-detection`.",
                )
            )
        if str(fh.get("status", "up")).lower() == "up":
            fh_up += 1
        else:
            findings.append(
                SvlFinding(
                    severity="WARN",
                    category="FAST_HELLO_LINK_DOWN",
                    pair_name=name,
                    subject=flabel,
                    observed=fh.get("status"),
                    expected="up",
                    message=f"Fast Hello DAD link {flabel} is down.",
                    remediation="Verify physical optic/cable via `show stackwise-virtual dual-active-detection`.",
                )
            )

    epagp: dict[str, Any] = dad.get("epagp") or {}
    epagp_up = False
    if bool(epagp.get("enabled", False)):
        dad_mechanisms.append("epagp")
        valid_epagp = True
        if not bool(epagp.get("peer_pagp_capable", True)):
            valid_epagp = False
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="EPAGP_PEER_UNSUPPORTED",
                    pair_name=name,
                    subject="epagp-dad",
                    observed="non-PAgP peer",
                    expected="Cisco PAgP-capable downstream MEC",
                    message="ePAgP DAD enabled toward a peer that does not support Cisco PAgP TLVs.",
                    remediation="Use direct Fast Hello DAD when downstream peers are non-Cisco or LACP-only.",
                )
            )
        if str(epagp.get("channel_mode", "desirable")).lower() != "desirable" or not bool(epagp.get("pagp_trust_configured", True)):
            valid_epagp = False
            findings.append(
                SvlFinding(
                    severity="CRITICAL",
                    category="EPAGP_MISCONFIGURED",
                    pair_name=name,
                    subject="epagp-dad",
                    observed=f"mode={epagp.get('channel_mode')}, trust={epagp.get('pagp_trust_configured')}",
                    expected="mode desirable + pagp trust channel-group",
                    message="ePAgP DAD requires `channel-group <N> mode desirable` and `dual-active detection pagp trust channel-group <N>`.",
                    remediation="Configure PAgP desirable mode and trust the MEC channel-group.",
                )
            )
        if valid_epagp and str(epagp.get("status", "up")).lower() == "up":
            epagp_up = True

    if not fh_links and not bool(epagp.get("enabled", False)):
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="DAD_MISSING_SPLIT_BRAIN_RISK",
                pair_name=name,
                subject="dual-active-detection",
                observed="none",
                expected="Fast Hello and/or ePAgP",
                message="Zero Dual-Active Detection mechanisms configured; total SVL outage will cause undetected split-brain.",
                remediation="Configure >= 2 direct Fast Hello DAD links and/or ePAgP DAD.",
            )
        )
    elif fh_up == 0 and not epagp_up:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="ALL_DAD_PATHS_DOWN",
                pair_name=name,
                subject="dual-active-detection",
                observed="0 active DAD paths",
                expected=">= 1 active DAD path",
                message="Configured DAD paths are all down; split-brain protection is currently blind.",
                remediation="Restore Fast Hello DAD links or downstream ePAgP MEC immediately.",
            )
        )
    elif (fh_up == 1 and not epagp_up) or (fh_up == 0 and epagp_up):
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SINGLE_DAD_PATH_RISK",
                pair_name=name,
                subject="dual-active-detection",
                observed=f"fast_hello_up={fh_up}, epagp_up={epagp_up}",
                expected=">= 2 Fast Hello paths or Fast Hello + ePAgP",
                message="Only one DAD path is active; simultaneous SVL + single-DAD failure causes undetected split-brain.",
                remediation="Add a second diverse Fast Hello DAD link or pair Fast Hello with ePAgP DAD.",
            )
        )

    # Orphan-Port East-West & SVL Bandwidth Ratio
    svl_active_gbps = sum(float(lnk["speed_gbps"]) for lnk in up_links)
    orphan_gbps = float(traffic.get("orphan_port_gbps", 0.0))
    single_chassis_uplink_gbps = float(traffic.get("single_chassis_uplink_gbps", 0.0))
    orphan_ratio = round(orphan_gbps / svl_active_gbps, 3) if svl_active_gbps > 0 else None
    svl_uplink_ratio = (
        round(svl_active_gbps / single_chassis_uplink_gbps, 3)
        if single_chassis_uplink_gbps > 0
        else None
    )

    if svl_active_gbps > 0 and orphan_gbps > svl_active_gbps:
        findings.append(
            SvlFinding(
                severity="CRITICAL",
                category="ORPHAN_EAST_WEST_EXCEEDS_SVL",
                pair_name=name,
                subject="bandwidth-sizing",
                observed=f"orphan={orphan_gbps:g}G > svl_active={svl_active_gbps:g}G (ratio={orphan_ratio})",
                expected="orphan_port_gbps <= 0.5 * svl_active_gbps",
                message=f"Single-homed orphan-port demand ({orphan_gbps:g}G) exceeds active SVL capacity ({svl_active_gbps:g}G); cross-chassis flows risk SVL saturation.",
                remediation="Dual-home orphan servers/firewalls via MEC or expand SVL bundle bandwidth.",
            )
        )
    elif svl_active_gbps > 0 and (
        (orphan_ratio is not None and orphan_ratio > 0.5)
        or (svl_uplink_ratio is not None and svl_uplink_ratio < 0.5)
    ):
        findings.append(
            SvlFinding(
                severity="WARN",
                category="SVL_BANDWIDTH_UNDERSIZED",
                pair_name=name,
                subject="bandwidth-sizing",
                observed=f"svl={svl_active_gbps:g}G, orphan_ratio={orphan_ratio}, svl_to_uplink={svl_uplink_ratio}",
                expected="orphan_ratio <= 0.5 and svl_to_uplink >= 0.5",
                message="SVL bundle bandwidth is undersized relative to orphan east-west demand or >= 1:2 single-chassis uplink failover.",
                remediation="Add SVL links (`stackwise-virtual link 1`) or dual-home orphan attachments via MEC.",
            )
        )

    sev_counts = Counter(f.severity for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN"
    else:
        status = "HEALTHY"

    summary = SvlPairSummary(
        pair_name=name,
        platform_family=platform_family,
        status=status,
        svl_links_up=len(up_links),
        svl_links_total=total_links,
        svl_active_gbps=svl_active_gbps,
        orphan_port_gbps=orphan_gbps,
        orphan_to_svl_ratio=orphan_ratio,
        svl_to_uplink_ratio=svl_uplink_ratio,
        dad_mechanisms=dad_mechanisms,
        recovery_reload_mode=rec_mode,
    )
    return summary, findings


def validate_svl(doc: dict[str, Any]) -> SvlValidationReport:
    """Validate all SVL pairs in snapshot and build report."""
    summaries: list[SvlPairSummary] = []
    findings: list[SvlFinding] = []

    for pair in doc["svl_pairs"]:
        summary, pair_findings = _evaluate_pair(pair)
        summaries.append(summary)
        findings.extend(pair_findings)

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.pair_name, f.category, f.subject))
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
    return SvlValidationReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        pairs_evaluated=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        pair_summaries=summaries,
        findings=findings,
    )


def render_json(report: SvlValidationReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: SvlValidationReport) -> str:
    """Render Markdown SVL redundancy validation report."""
    lines = [
        f"# Catalyst 9500/9600 StackWise Virtual Redundancy Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **SVL Pairs Evaluated:** {report.pairs_evaluated}",
        (
            f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, "
            f"WARN={report.counts_by_severity.get('WARN', 0)}"
        ),
        "",
        "## SVL Pair Summary",
        "",
        "| SVL Pair | Platform | Status | SVL Up/Total | SVL Gbps | Orphan Gbps | Orphan/SVL | SVL/Uplink | DAD | Recovery Reload |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.pair_summaries:
        dad_str = ", ".join(s.dad_mechanisms) if s.dad_mechanisms else "none"
        lines.append(
            f"| `{s.pair_name}` | `{s.platform_family}` | `{s.status}` | {s.svl_links_up}/{s.svl_links_total} | "
            f"{s.svl_active_gbps:g}G | {s.orphan_port_gbps:g}G | {s.orphan_to_svl_ratio} | "
            f"{s.svl_to_uplink_ratio} | `{dad_str}` | {s.recovery_reload_mode} |"
        )

    if not report.findings:
        lines.extend(["", "All Catalyst SVL pairs passed link diversity, media, DAD, parity, and bandwidth checks."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | SVL Pair | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.pair_name}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: SvlValidationReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"Catalyst 9500/9600 SVL Redundancy Validator | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"SVL Pairs: {report.pairs_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for s in report.pair_summaries:
        dad_str = ",".join(s.dad_mechanisms) if s.dad_mechanisms else "none"
        lines.append(
            f"  [{s.status:<8}] {s.pair_name:<18} ({s.platform_family}) svl={s.svl_links_up}/{s.svl_links_total} "
            f"({s.svl_active_gbps:g}G) orphan={s.orphan_port_gbps:g}G (ratio={s.orphan_to_svl_ratio}) "
            f"dad=[{dad_str}] rec_reload={s.recovery_reload_mode}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.pair_name} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All SVL pairs meet Catalyst 9500/9600 redundancy, DAD, parity, and sizing baselines.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Validate Catalyst 9500/9600 StackWise Virtual link diversity, DAD, parity, and orphan bandwidth ratios."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to SVL JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to SVL JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except SvlInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = validate_svl(doc)
    LOGGER.info("Evaluated %d SVL pairs -> status=%s exit=%d", report.pairs_evaluated, report.status, report.exit_code)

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
