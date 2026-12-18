#!/usr/bin/env python3
"""Asymmetric RFC 5880 BFD & HSRPv2/VRRPv3 Convergence Auditor (stdlib only).

Validates:
- Exact asymmetric RFC 5880 BFD intervals & detection timers: max(tx, rx) * detect_mult
- Missing RFC 5880 C-bit (Control Plane Independent) breaking Graceful Restart / SSO / xFSU
- Aggressive <50ms BFD timers on software-punted or virtual CPU platforms
- HSRPv2 / VRRPv3 preempt delay minimum >= underlying IGP/BGP convergence time
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("rt_bfd_fhrp_convergence")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_OFFLOAD_MODES = frozenset({"hardware_offload", "software_punted", "virtual_cpu"})
VALID_FHRP_PROTOCOLS = frozenset({"HSRPv2", "HSRPv1", "VRRPv3", "VRRPv2"})


class BfdFhrpInputError(ValueError):
    """Raised when BFD/FHRP snapshot input fails file or schema validation."""


@dataclass(frozen=True)
class ConvergenceFinding:
    """Single BFD or FHRP convergence compliance finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class BfdSessionSummary:
    """Asymmetric RFC 5880 computed metrics for one BFD session."""

    session_name: str
    platform: str
    offload_mode: str
    status: str
    local_to_remote_interval_ms: float
    remote_to_local_interval_ms: float
    local_detect_ms: float
    remote_detect_ms: float
    c_bit_set: bool
    peer_c_bit_set: bool


@dataclass(frozen=True)
class FhrpGroupSummary:
    """Evaluated summary for one HSRPv2 / VRRPv3 gateway group."""

    group_key: str
    protocol: str
    role: str
    status: str
    preempt: bool
    preempt_delay_min_sec: float
    igp_bgp_convergence_sec: float
    hello_ms: float
    hold_ms: float


@dataclass(frozen=True)
class BfdFhrpReport:
    """Aggregated BFD & FHRP convergence audit report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    bfd_sessions_evaluated: int
    fhrp_groups_evaluated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    bfd_summaries: list[BfdSessionSummary]
    fhrp_summaries: list[FhrpGroupSummary]
    findings: list[ConvergenceFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_number(value: Any, field_name: str, minimum: float | None = None) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise BfdFhrpInputError(f"Field '{field_name}' must be numeric, got {type(value).__name__}.")
    val = float(value)
    if minimum is not None and val < minimum:
        raise BfdFhrpInputError(f"Field '{field_name}' must be >= {minimum}, got {val}.")
    return val


def _require_int(value: Any, field_name: str, minimum: int | None = None) -> int:
    if isinstance(value, bool) or not isinstance(value, int):
        raise BfdFhrpInputError(f"Field '{field_name}' must be an integer, got {type(value).__name__}.")
    if minimum is not None and value < minimum:
        raise BfdFhrpInputError(f"Field '{field_name}' must be >= {minimum}, got {value}.")
    return value


def _validate_bfd(sess: Any, idx: int) -> dict[str, Any]:
    if not isinstance(sess, dict):
        raise BfdFhrpInputError(f"bfd_sessions[{idx}] must be a JSON object.")
    name = str(sess.get("session_name", "")).strip()
    if not name:
        raise BfdFhrpInputError(f"bfd_sessions[{idx}] missing non-empty 'session_name'.")
    offload = str(sess.get("offload_mode", "")).strip()
    if offload not in VALID_OFFLOAD_MODES:
        raise BfdFhrpInputError(f"BFD session '{name}' invalid offload_mode '{offload}'; expected one of {sorted(VALID_OFFLOAD_MODES)}.")

    _require_number(sess.get("local_desired_min_tx_ms"), f"{name}.local_desired_min_tx_ms", minimum=1.0)
    _require_number(sess.get("local_required_min_rx_ms"), f"{name}.local_required_min_rx_ms", minimum=1.0)
    _require_int(sess.get("local_detect_mult"), f"{name}.local_detect_mult", minimum=1)
    _require_number(sess.get("remote_desired_min_tx_ms", sess["local_desired_min_tx_ms"]), f"{name}.remote_desired_min_tx_ms", minimum=1.0)
    _require_number(sess.get("remote_required_min_rx_ms", sess["local_required_min_rx_ms"]), f"{name}.remote_required_min_rx_ms", minimum=1.0)
    _require_int(sess.get("remote_detect_mult", sess["local_detect_mult"]), f"{name}.remote_detect_mult", minimum=1)
    if sess.get("igp_dead_timer_ms") is not None:
        _require_number(sess["igp_dead_timer_ms"], f"{name}.igp_dead_timer_ms", minimum=1.0)
    return sess


def _validate_fhrp(grp: Any, idx: int) -> dict[str, Any]:
    if not isinstance(grp, dict):
        raise BfdFhrpInputError(f"fhrp_groups[{idx}] must be a JSON object.")
    router = str(grp.get("router_name", "")).strip()
    intf = str(grp.get("interface", "")).strip()
    if not router or not intf:
        raise BfdFhrpInputError(f"fhrp_groups[{idx}] must include non-empty 'router_name' and 'interface'.")
    proto = str(grp.get("protocol", "")).strip()
    if proto not in VALID_FHRP_PROTOCOLS:
        raise BfdFhrpInputError(f"FHRP {router}:{intf} invalid protocol '{proto}'; expected one of {sorted(VALID_FHRP_PROTOCOLS)}.")
    _require_int(grp.get("group_id"), f"{router}:{intf}.group_id", minimum=0)
    _require_number(grp.get("preempt_delay_min_sec", 0), f"{router}:{intf}.preempt_delay_min_sec", minimum=0.0)
    _require_number(grp.get("igp_bgp_convergence_sec"), f"{router}:{intf}.igp_bgp_convergence_sec", minimum=0.0)
    _require_number(grp.get("hello_ms"), f"{router}:{intf}.hello_ms", minimum=1.0)
    _require_number(grp.get("hold_ms"), f"{router}:{intf}.hold_ms", minimum=1.0)
    return grp


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate BFD + FHRP convergence JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise BfdFhrpInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise BfdFhrpInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise BfdFhrpInputError("Snapshot root must be a JSON object.")

    bfds = doc.get("bfd_sessions", [])
    fhrps = doc.get("fhrp_groups", [])
    if not isinstance(bfds, list) or not isinstance(fhrps, list):
        raise BfdFhrpInputError("Fields 'bfd_sessions' and 'fhrp_groups' must be JSON arrays.")
    if not bfds and not fhrps:
        raise BfdFhrpInputError("Snapshot must include at least one entry in 'bfd_sessions' or 'fhrp_groups'.")

    return {
        "metadata": doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {},
        "bfd_sessions": [_validate_bfd(s, i) for i, s in enumerate(bfds)],
        "fhrp_groups": [_validate_fhrp(g, i) for i, g in enumerate(fhrps)],
    }


def _evaluate_bfd(sess: dict[str, Any]) -> tuple[BfdSessionSummary, list[ConvergenceFinding]]:
    findings: list[ConvergenceFinding] = []
    name = str(sess["session_name"])
    platform = str(sess.get("platform", "unknown"))
    offload = str(sess["offload_mode"])

    l_tx = float(sess["local_desired_min_tx_ms"])
    l_rx = float(sess["local_required_min_rx_ms"])
    l_mult = int(sess["local_detect_mult"])
    r_tx = float(sess.get("remote_desired_min_tx_ms", l_tx))
    r_rx = float(sess.get("remote_required_min_rx_ms", l_rx))
    r_mult = int(sess.get("remote_detect_mult", l_mult))

    # RFC 5880 Section 6.8.1 / 6.8.7 asymmetric interval & detection calculation:
    # A->B transmit rate = max(local.DesiredMinTX, remote.RequiredMinRX)
    # B->A transmit rate = max(remote.DesiredMinTX, local.RequiredMinRX)
    # Local Detection Time = remote.DetectMult * max(remote.DesiredMinTX, local.RequiredMinRX)
    # Remote Detection Time = local.DetectMult * max(local.DesiredMinTX, remote.RequiredMinRX)
    l2r_interval = max(l_tx, r_rx)
    r2l_interval = max(r_tx, l_rx)
    local_detect_ms = r_mult * r2l_interval
    remote_detect_ms = l_mult * l2r_interval
    min_negotiated_interval = min(l2r_interval, r2l_interval)
    max_detect_ms = max(local_detect_ms, remote_detect_ms)

    c_bit = bool(sess.get("c_bit_set", False))
    peer_c_bit = bool(sess.get("peer_c_bit_set", False))
    gr_or_xfsu = bool(sess.get("graceful_restart_or_xfsu_enabled", False))
    state = str(sess.get("state", "Up"))

    if state != "Up":
        findings.append(
            ConvergenceFinding(
                severity="CRITICAL",
                category="BFD_SESSION_NOT_UP",
                scope=name,
                subject="bfd-state",
                observed=state,
                expected="Up",
                message=f"BFD session '{name}' is in state '{state}'; fast failure detection is inactive.",
                remediation="Verify L3 reachability, UDP port 3784/4784 ACLs, and `show bfd neighbors details`.",
            )
        )

    if offload in ("software_punted", "virtual_cpu"):
        if min(l_tx, l_rx, r_tx, r_rx) < 50.0 or min_negotiated_interval < 50.0:
            findings.append(
                ConvergenceFinding(
                    severity="CRITICAL",
                    category="BFD_AGGRESSIVE_TIMER_ON_SOFTWARE_PUNT",
                    scope=name,
                    subject="bfd-timers",
                    observed=f"offload={offload}, l2r={l2r_interval:g}ms, r2l={r2l_interval:g}ms",
                    expected=">= 50ms tx/rx (recommended >= 100ms) on software-punted CPUs",
                    message=(
                        f"BFD session '{name}' runs <50ms timers on {offload} platform ({platform}); "
                        "control-plane CPU spikes or CoPP microbursts will cause false routing flaps."
                    ),
                    remediation="Raise `bfd interval` >= 100 min_rx 100 multiplier 3 (300ms detection) or migrate to hardware BFD offload.",
                )
            )
        elif min_negotiated_interval < 100.0:
            findings.append(
                ConvergenceFinding(
                    severity="WARN",
                    category="BFD_SUB_100MS_ON_SOFTWARE_PLATFORM",
                    scope=name,
                    subject="bfd-timers",
                    observed=f"offload={offload}, min_interval={min_negotiated_interval:g}ms",
                    expected=">= 100ms on software-punted control planes",
                    message=f"BFD interval {min_negotiated_interval:g}ms on {offload} carries elevated jitter sensitivity under BGP/SNMP churn.",
                    remediation="Increase BFD tx/rx to 100ms x 3 (300ms detect) and prioritize UDP 3784/4784 in CoPP.",
                )
            )

    if gr_or_xfsu and (not c_bit or not peer_c_bit):
        findings.append(
            ConvergenceFinding(
                severity="CRITICAL",
                category="BFD_MISSING_C_BIT_BREAKS_GR_XFSU",
                scope=name,
                subject="bfd-c-bit",
                observed=f"local_c_bit={c_bit}, peer_c_bit={peer_c_bit}, gr_xfsu=True",
                expected="c_bit=True on both ends for Graceful Restart / SSO / xFSU",
                message=(
                    f"BFD session '{name}' has Graceful Restart / xFSU enabled, but RFC 5880 C-bit is unset "
                    f"(local={c_bit}, peer={peer_c_bit}); RP switchover/reload immediately tears down routing adjacencies."
                ),
                remediation="Enable hardware-offloaded BFD with C-bit (`bfd-template` / platform BFD offload) or disable BFD during ISSU/xFSU.",
            )
        )
    elif offload == "hardware_offload" and not c_bit:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="BFD_C_BIT_DISABLED_ON_HW_OFFLOAD",
                scope=name,
                subject="bfd-c-bit",
                observed="offload=hardware_offload, c_bit=False",
                expected="c_bit=True",
                message="Hardware-offloaded BFD does not advertise C-bit=1, preventing future hitless control-plane SSO/NSF.",
                remediation="Verify hardware BFD offload profile sets Control Plane Independent (C) bit.",
            )
        )

    if min(l_mult, r_mult) < 3:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="BFD_LOW_DETECT_MULTIPLIER",
                scope=name,
                subject="detect-multiplier",
                observed=f"local_mult={l_mult}, remote_mult={r_mult}",
                expected=">= 3",
                message="BFD detection multiplier < 3 triggers session teardown on a single transient packet drop.",
                remediation="Set `detect_multiplier >= 3` on both peers.",
            )
        )

    min_detect_ms = min(local_detect_ms, remote_detect_ms)
    if min_detect_ms > 0 and (max_detect_ms / min_detect_ms) >= 3.0:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="BFD_ASYMMETRIC_DETECTION_SKEW",
                scope=name,
                subject="asymmetry",
                observed=f"local_detect={local_detect_ms:g}ms, remote_detect={remote_detect_ms:g}ms",
                expected="detection ratio < 3.0x",
                message=(
                    f"Asymmetric BFD timers cause one peer to detect failure in {min_detect_ms:g}ms while the other waits "
                    f"{max_detect_ms:g}ms, creating unidirectional blackholes during link faults."
                ),
                remediation="Harmonize tx/rx/multiplier values across both peers.",
            )
        )

    igp_dead = sess.get("igp_dead_timer_ms")
    if igp_dead is not None and max_detect_ms >= float(igp_dead):
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="BFD_SLOWER_THAN_IGP_DEAD_TIMER",
                scope=name,
                subject="timer-hierarchy",
                observed=f"bfd_max_detect={max_detect_ms:g}ms >= igp_dead={float(igp_dead):g}ms",
                expected="bfd_detect < igp_dead_timer",
                message="BFD detection time is slower than or equal to the IGP dead timer, defeating BFD fast convergence.",
                remediation="Tighten BFD detection below the IGP dead/hold timer.",
            )
        )

    if sess.get("echo_mode_enabled") and int(sess.get("peer_required_min_echo_rx_ms", 50)) == 0:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="BFD_ECHO_DISABLED_BY_PEER",
                scope=name,
                subject="echo-mode",
                observed="echo_enabled=True, peer_min_echo_rx=0",
                expected="peer_min_echo_rx > 0 or echo disabled",
                message="BFD Echo mode is enabled locally, but peer advertises Required Min Echo RX = 0; falling back to control packets.",
                remediation="Disable `bfd echo` locally or enable echo forwarding on peer.",
            )
        )

    sev_counts = Counter(f.severity for f in findings)
    status = "CRITICAL" if sev_counts.get("CRITICAL", 0) > 0 else ("WARN" if sev_counts.get("WARN", 0) > 0 else "HEALTHY")
    summary = BfdSessionSummary(
        session_name=name,
        platform=platform,
        offload_mode=offload,
        status=status,
        local_to_remote_interval_ms=l2r_interval,
        remote_to_local_interval_ms=r2l_interval,
        local_detect_ms=local_detect_ms,
        remote_detect_ms=remote_detect_ms,
        c_bit_set=c_bit,
        peer_c_bit_set=peer_c_bit,
    )
    return summary, findings


def _evaluate_fhrp(grp: dict[str, Any]) -> tuple[FhrpGroupSummary, list[ConvergenceFinding]]:
    findings: list[ConvergenceFinding] = []
    router = str(grp["router_name"])
    intf = str(grp["interface"])
    proto = str(grp["protocol"])
    gid = int(grp["group_id"])
    key = f"{router}:{intf}#{gid}"
    role = str(grp.get("role", "Active"))
    preempt = bool(grp.get("preempt", False))
    delay_sec = float(grp.get("preempt_delay_min_sec", 0.0))
    conv_sec = float(grp["igp_bgp_convergence_sec"])
    hello_ms = float(grp["hello_ms"])
    hold_ms = float(grp["hold_ms"])
    vip_ver = str(grp.get("vip_version", "ipv4")).lower()

    if vip_ver == "ipv6" and proto in ("HSRPv1", "VRRPv2"):
        findings.append(
            ConvergenceFinding(
                severity="CRITICAL",
                category="FHRP_LEGACY_VERSION_UNSUPPORTED_FOR_IPV6",
                scope=key,
                subject="fhrp-version",
                observed=f"{proto} on {vip_ver}",
                expected="HSRPv2 or VRRPv3 for IPv6",
                message=f"{proto} cannot carry IPv6 virtual gateway groups; migrate to HSRPv2 or VRRPv3.",
                remediation="Configure `standby version 2` (HSRPv2) or `fhrp version vrrp v3` (VRRPv3).",
            )
        )

    if hold_ms < (3.0 * hello_ms):
        findings.append(
            ConvergenceFinding(
                severity="CRITICAL",
                category="FHRP_HOLD_TIME_TOO_SHORT",
                scope=key,
                subject="fhrp-timers",
                observed=f"hello={hello_ms:g}ms, hold={hold_ms:g}ms",
                expected=f"hold >= {3.0 * hello_ms:g}ms (3x hello)",
                message=f"{proto} hold timer ({hold_ms:g}ms) is < 3x hello ({hello_ms:g}ms), causing dual-active VIP oscillation.",
                remediation="Ensure hold/master-down timer is at least 3x hello interval.",
            )
        )

    if preempt:
        if delay_sec < conv_sec:
            findings.append(
                ConvergenceFinding(
                    severity="CRITICAL",
                    category="FHRP_PREEMPT_DELAY_SHORTER_THAN_ROUTING_CONVERGENCE",
                    scope=key,
                    subject="preempt-delay-minimum",
                    observed=f"preempt_delay={delay_sec:g}s < igp_bgp_convergence={conv_sec:g}s",
                    expected=f"preempt_delay >= {conv_sec * 1.5:g}s (>= 1.5x convergence)",
                    message=(
                        f"{proto} preempt delay minimum ({delay_sec:g}s) is shorter than IGP/BGP convergence ({conv_sec:g}s); "
                        "reloading gateway reclaims VIP before RIB/CEF populates and blackholes LAN egress."
                    ),
                    remediation=f"Set `preempt delay minimum {int(round(conv_sec * 1.5))}` (>= 1.5x routing convergence).",
                )
            )
        elif delay_sec < (conv_sec * 1.5):
            findings.append(
                ConvergenceFinding(
                    severity="WARN",
                    category="FHRP_PREEMPT_DELAY_MARGIN_TIGHT",
                    scope=key,
                    subject="preempt-delay-minimum",
                    observed=f"preempt_delay={delay_sec:g}s (convergence={conv_sec:g}s)",
                    expected=f"preempt_delay >= {conv_sec * 1.5:g}s",
                    message=f"{proto} preempt delay ({delay_sec:g}s) leaves <50% safety margin above routing convergence ({conv_sec:g}s).",
                    remediation=f"Raise `preempt delay minimum` to at least {int(round(conv_sec * 1.5))}s.",
                )
            )
    elif str(grp.get("intended_primary", False)).lower() == "true" or grp.get("intended_primary") is True:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="FHRP_PREEMPT_DISABLED_ON_PRIMARY",
                scope=key,
                subject="preempt",
                observed="preempt=False on intended primary",
                expected="preempt=True with delayed minimum",
                message=f"Designated primary {proto} gateway lacks `preempt`, keeping traffic on secondary after recovery.",
                remediation=f"Enable `preempt delay minimum {int(round(max(conv_sec * 1.5, 30)))}`.",
            )
        )

    if grp.get("tracked_uplinks_configured") is False:
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="FHRP_NO_UPLINK_OBJECT_TRACKING",
                scope=key,
                subject="object-tracking",
                observed="tracked_uplinks=False",
                expected="tracked_uplinks=True (decrement priority on uplink loss)",
                message=f"{proto} group lacks uplink/BGP/BFD object tracking; isolated active router keeps VIP and drops north-south traffic.",
                remediation="Configure `track <id> interface ... line-protocol` or IP SLA reachability decrement.",
            )
        )

    if hello_ms < 250.0 and not grp.get("fhrp_offloaded", False):
        findings.append(
            ConvergenceFinding(
                severity="WARN",
                category="FHRP_AGGRESSIVE_HELLO_SOFTWARE_RISK",
                scope=key,
                subject="fhrp-hello",
                observed=f"hello={hello_ms:g}ms, offloaded=False",
                expected="hello >= 250ms or BFD-linked FHRP",
                message="Sub-250ms FHRP hellos without hardware/BFD linkage risk false VIP failovers during STP/ARP CPU bursts.",
                remediation="Use >=250ms/750ms timers or `standby bfd` / VRRP BFD tracking.",
            )
        )

    sev_counts = Counter(f.severity for f in findings)
    status = "CRITICAL" if sev_counts.get("CRITICAL", 0) > 0 else ("WARN" if sev_counts.get("WARN", 0) > 0 else "HEALTHY")
    summary = FhrpGroupSummary(
        group_key=key,
        protocol=proto,
        role=role,
        status=status,
        preempt=preempt,
        preempt_delay_min_sec=delay_sec,
        igp_bgp_convergence_sec=conv_sec,
        hello_ms=hello_ms,
        hold_ms=hold_ms,
    )
    return summary, findings


def audit_bfd_fhrp(doc: dict[str, Any]) -> BfdFhrpReport:
    """Evaluate all BFD sessions and FHRP groups in snapshot."""
    bfd_summaries: list[BfdSessionSummary] = []
    fhrp_summaries: list[FhrpGroupSummary] = []
    findings: list[ConvergenceFinding] = []

    for sess in doc["bfd_sessions"]:
        summary, s_findings = _evaluate_bfd(sess)
        bfd_summaries.append(summary)
        findings.extend(s_findings)

    for grp in doc["fhrp_groups"]:
        summary, g_findings = _evaluate_fhrp(grp)
        fhrp_summaries.append(summary)
        findings.extend(g_findings)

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
    return BfdFhrpReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        bfd_sessions_evaluated=len(bfd_summaries),
        fhrp_groups_evaluated=len(fhrp_summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        bfd_summaries=bfd_summaries,
        fhrp_summaries=fhrp_summaries,
        findings=findings,
    )


def render_json(report: BfdFhrpReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: BfdFhrpReport) -> str:
    """Render Markdown BFD & FHRP convergence audit report."""
    lines = [
        f"# BFD (RFC 5880) & FHRP Convergence Audit Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **BFD Sessions:** {report.bfd_sessions_evaluated} | **FHRP Groups:** {report.fhrp_groups_evaluated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
    ]

    if report.bfd_summaries:
        lines.extend([
            "",
            "## Asymmetric BFD Session Summary",
            "",
            "| Session | Platform | Offload | Status | L->R (ms) | R->L (ms) | Local Detect (ms) | Remote Detect (ms) | C-bit (L/R) |",
            "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for b in report.bfd_summaries:
            lines.append(
                f"| `{b.session_name}` | `{b.platform}` | `{b.offload_mode}` | `{b.status}` | "
                f"{b.local_to_remote_interval_ms:g} | {b.remote_to_local_interval_ms:g} | "
                f"{b.local_detect_ms:g} | {b.remote_detect_ms:g} | `{b.c_bit_set}/{b.peer_c_bit_set}` |"
            )

    if report.fhrp_summaries:
        lines.extend([
            "",
            "## FHRP Preempt & Timer Summary",
            "",
            "| Group | Protocol | Role | Status | Preempt | Delay Min (s) | IGP/BGP Conv (s) | Hello/Hold (ms) |",
            "| --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for g in report.fhrp_summaries:
            lines.append(
                f"| `{g.group_key}` | `{g.protocol}` | {g.role} | `{g.status}` | `{g.preempt}` | "
                f"{g.preempt_delay_min_sec:g} | {g.igp_bgp_convergence_sec:g} | {g.hello_ms:g}/{g.hold_ms:g} |"
            )

    if not report.findings:
        lines.extend(["", "All BFD sessions and FHRP groups passed asymmetric timer, C-bit, and convergence checks."])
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


def render_cli(report: BfdFhrpReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"BFD & FHRP Convergence Auditor | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"BFD Sessions: {report.bfd_sessions_evaluated} | FHRP Groups: {report.fhrp_groups_evaluated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for b in report.bfd_summaries:
        lines.append(
            f"  [{b.status:<8}] BFD {b.session_name:<18} ({b.offload_mode}) l_det={b.local_detect_ms:g}ms "
            f"r_det={b.remote_detect_ms:g}ms c_bit={b.c_bit_set}/{b.peer_c_bit_set}"
        )
    for g in report.fhrp_summaries:
        lines.append(
            f"  [{g.status:<8}] {g.protocol:<6} {g.group_key:<20} preempt={g.preempt} "
            f"delay={g.preempt_delay_min_sec:g}s conv={g.igp_bgp_convergence_sec:g}s"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All BFD and FHRP convergence baselines passed.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Compute RFC 5880 asymmetric BFD detection times, check hardware C-bit / GR safety, and validate HSRPv2/VRRPv3 preempt delays."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to BFD/FHRP JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except BfdFhrpInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = audit_bfd_fhrp(doc)
    LOGGER.info("Audited %d BFD sessions and %d FHRP groups -> status=%s exit=%d", report.bfd_sessions_evaluated, report.fhrp_groups_evaluated, report.status, report.exit_code)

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
