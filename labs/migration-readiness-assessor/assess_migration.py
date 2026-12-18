#!/usr/bin/env python3
"""Enterprise network migration readiness, risk-gate scorer, and GO/NO_GO tool (stdlib only).

Evaluates multi-vendor cutover waves across five migration tracks:
  - catalyst_to_ex (Cisco Catalyst IOS-XE -> Juniper EX)
  - nexus_to_arista (Cisco Nexus NX-OS -> Arista EOS)
  - vlan_to_fabric_connect (Legacy VLAN/STP -> Extreme Fabric Connect SPBM)
  - fortios_sslvpn_to_ikev2_ztna (FortiOS SSL-VPN -> IKEv2 / ZTNA)
  - ingress_to_gateway_api (Kubernetes Ingress -> Gateway API)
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

LOGGER = logging.getLogger("migration_readiness_assessor")

SUPPORTED_TRACKS = frozenset({
    "catalyst_to_ex",
    "nexus_to_arista",
    "vlan_to_fabric_connect",
    "fortios_sslvpn_to_ikev2_ztna",
    "ingress_to_gateway_api",
})

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VERDICT_ORDER = {"GO": 1, "CONDITIONAL": 2, "NO_GO": 3}


class MigrationPlanInputError(ValueError):
    """Raised when migration_plan.json fails schema or value validation."""


@dataclass(frozen=True)
class RiskGateFinding:
    """Single cutover readiness risk gate violation or warning."""

    wave_id: str
    track: str
    severity: str
    gate: str
    observed: Any
    threshold: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class WaveAssessment:
    """Readiness score, verdict, and findings for one migration wave."""

    wave_id: str
    track: str
    site: str
    score: int
    verdict: str
    critical_count: int
    warn_count: int
    findings: list[RiskGateFinding]


@dataclass(frozen=True)
class MigrationReadinessReport:
    """Aggregated enterprise migration cutover readiness assessment."""

    plan_id: str
    overall_verdict: str
    overall_score: int
    waves_evaluated: int
    verdict_counts: dict[str, int]
    counts_by_severity: dict[str, int]
    waves: list[WaveAssessment]
    remediation_checklist: list[dict[str, str]]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout stays clean JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def load_migration_plan(path: Path) -> dict[str, Any]:
    """Load and validate migration_plan.json."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise MigrationPlanInputError(f"Unable to read migration plan '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise MigrationPlanInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise MigrationPlanInputError("Migration plan root must be a JSON object.")
    if "waves" not in data or not isinstance(data["waves"], list) or not data["waves"]:
        raise MigrationPlanInputError("Migration plan must contain a non-empty 'waves' list.")

    seen_waves: set[str] = set()
    for idx, wave in enumerate(data["waves"]):
        if not isinstance(wave, dict):
            raise MigrationPlanInputError(f"Wave entry at index {idx} must be an object.")
        for req in ("wave_id", "track", "site", "maintenance_window_min", "estimated_cutover_min", "rollback_duration_min"):
            if req not in wave:
                raise MigrationPlanInputError(
                    f"Wave '{wave.get('wave_id', idx)}' missing required key '{req}'."
                )
        wid = str(wave["wave_id"]).strip()
        if not wid or wid in seen_waves:
            raise MigrationPlanInputError(f"Empty or duplicate wave_id '{wid}'.")
        seen_waves.add(wid)
        if wave["track"] not in SUPPORTED_TRACKS:
            raise MigrationPlanInputError(
                f"Wave '{wid}' has unsupported track '{wave['track']}'. Supported: {sorted(SUPPORTED_TRACKS)}."
            )
    return data


def _evaluate_track_specific(wave: dict[str, Any]) -> list[RiskGateFinding]:
    """Evaluate protocol gates specific to each of the 5 migration tracks."""
    findings: list[RiskGateFinding] = []
    wid = str(wave["wave_id"])
    track = str(wave["track"])
    tc = wave.get("track_checks") or {}
    if not isinstance(tc, dict) or not tc:
        return findings

    if track == "catalyst_to_ex":
        if tc.get("native_vlan_aligned") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="CATALYST_EX_NATIVE_VLAN_PARITY",
                    observed=False,
                    threshold=True,
                    message="Trunk native VLAN / untagged member mapping diverges between Catalyst IOS-XE and Juniper EX.",
                    remediation="Align 'native-vlan-id' and tagged VLAN trunk lists on both uplink ends before cutover.",
                )
            )
        if tc.get("radius_coa_parity") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="WARN",
                    gate="CATALYST_EX_NAC_RADIUS_PARITY",
                    observed=False,
                    threshold=True,
                    message="802.1X/MAB RADIUS CoA/DAC attributes unverified on Juniper EX target template.",
                    remediation="Validate CoA test client authentication against ISE/NAC on staging EX port.",
                )
            )

    elif track == "nexus_to_arista":
        if tc.get("vpc_to_mlag_system_mac_planned") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="VPC_TO_MLAG_SYSTEM_ID",
                    observed=False,
                    threshold=True,
                    message="Nexus vPC-to-Arista MLAG LACP system-ID transition sequence is missing.",
                    remediation="Document deterministic LACP port-channel swing sequence or temporary single-chassis drain.",
                )
            )
        if tc.get("evpn_rt_rd_mapped") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="EVPN_RT_RD_PARITY",
                    observed=False,
                    threshold=True,
                    message="NX-OS to Arista EOS EVPN RD/RT mapping not reconciled across spine route-reflectors.",
                    remediation="Verify symmetric L2VNI/L3VNI Route Targets in lab before shifting border leaf.",
                )
            )

    elif track == "vlan_to_fabric_connect":
        conflicts = int(tc.get("isid_conflicts", 0))
        if conflicts > 0:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="SPBM_ISID_COLLISION",
                    observed=conflicts,
                    threshold=0,
                    message=f"{conflicts} I-SID allocation conflict(s) detected in VLAN-to-Fabric Connect mapping.",
                    remediation="Resolve duplicate VLAN-to-I-SID assignments across SPBM BCB/BEB nodes.",
                )
            )
        if tc.get("bvlan_parity") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="SPBM_BVLAN_PARITY",
                    observed=False,
                    threshold=True,
                    message="Primary/secondary B-VLAN IDs (4051/4052) do not match across Fabric Connect SPBM nodes.",
                    remediation="Standardize B-VLAN pair and ISIS sys-id across all BEB/BCB switches.",
                )
            )

    elif track == "fortios_sslvpn_to_ikev2_ztna":
        cert_days = tc.get("ikev2_cert_days_remaining")
        if cert_days is not None:
            days = int(cert_days)
            if days < 14:
                findings.append(
                    RiskGateFinding(
                        wave_id=wid,
                        track=track,
                        severity="CRITICAL",
                        gate="IKEV2_ZTNA_CERT_EXPIRY",
                        observed=days,
                        threshold=">= 30 days",
                        message=f"IKEv2/ZTNA gateway certificate expires in {days} days.",
                        remediation="Renew and distribute gateway certificate before migrating SSL-VPN users.",
                    )
                )
            elif days < 30:
                findings.append(
                    RiskGateFinding(
                        wave_id=wid,
                        track=track,
                        severity="WARN",
                        gate="IKEV2_ZTNA_CERT_EXPIRY",
                        observed=days,
                        threshold=">= 30 days",
                        message=f"IKEv2/ZTNA gateway certificate expires in {days} days (below 30-day target).",
                        remediation="Schedule certificate renewal before or immediately after wave cutover.",
                    )
                )
        if tc.get("split_tunnel_dns_conflict") is True:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="VPN_SPLIT_DNS_CONFLICT",
                    observed=True,
                    threshold=False,
                    message="ZTNA/IKEv2 split-tunnel DNS suffix overlaps legacy SSL-VPN client routes.",
                    remediation="Deconflict internal DNS forwarder suffixes and client route-push tables.",
                )
            )

    elif track == "ingress_to_gateway_api":
        if tc.get("gateway_class_accepted") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="GATEWAY_CLASS_ACCEPTED",
                    observed=False,
                    threshold=True,
                    message="Target GatewayClass is not Accepted=True by controller.",
                    remediation="Verify Gateway API CRD version and Envoy/Cilium controller readiness.",
                )
            )
        if tc.get("reference_grant_verified") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="GATEWAY_REFERENCE_GRANT",
                    observed=False,
                    threshold=True,
                    message="Cross-namespace ReferenceGrant missing for TLS Certificate/BackendRef targets.",
                    remediation="Deploy ReferenceGrant permitting Gateway/HTTPRoute cross-namespace secret/service refs.",
                )
            )
        if tc.get("tls_secret_parity") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="GATEWAY_TLS_PARITY",
                    observed=False,
                    threshold=True,
                    message="TLS SAN/secret parity between Ingress and Gateway listeners is unverified.",
                    remediation="Validate all Ingress TLS hostnames exist in Gateway listener certificates.",
                )
            )
    return findings


def evaluate_wave(wave: dict[str, Any]) -> WaveAssessment:
    """Evaluate all risk gates for a single cutover wave and score readiness."""
    wid = str(wave["wave_id"])
    track = str(wave["track"])
    site = str(wave["site"])
    findings: list[RiskGateFinding] = []

    # 1. Pre-cutover snapshot gate
    if not bool(wave.get("pre_snapshot_captured", False)):
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="PRE_SNAPSHOT_MISSING",
                observed=False,
                threshold=True,
                message="Pre-cutover baseline state snapshot (configs, RIB/FIB, ARP/MAC, BGP) has not been captured.",
                remediation="Run pre-check snapshot capture and archive deterministic config backups.",
            )
        )
    elif wave.get("snapshot_age_hours") is not None:
        age = float(wave["snapshot_age_hours"])
        if age > 24.0:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="PRE_SNAPSHOT_STALE",
                    observed=age,
                    threshold="<= 4 hours (hard limit 24h)",
                    message=f"Pre-cutover snapshot is {age:.1f}h old (> 24h).",
                    remediation="Refresh pre-cutover operational baseline right before the maintenance window.",
                )
            )
        elif age > 4.0:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="WARN",
                    gate="PRE_SNAPSHOT_AGING",
                    observed=age,
                    threshold="<= 4 hours",
                    message=f"Pre-cutover snapshot is {age:.1f}h old; recommend fresh capture inside T-4h.",
                    remediation="Refresh automated pre-snapshot within 4 hours of change start.",
                )
            )

    # 2. Rollback readiness & maintenance window budget gate
    mw_min = int(wave["maintenance_window_min"])
    cutover_min = int(wave["estimated_cutover_min"])
    rollback_min = int(wave["rollback_duration_min"])

    if not bool(wave.get("rollback_plan_tested", False)) or not bool(wave.get("checkpoint_verified", False)):
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="ROLLBACK_UNVERIFIED",
                observed={
                    "rollback_plan_tested": bool(wave.get("rollback_plan_tested", False)),
                    "checkpoint_verified": bool(wave.get("checkpoint_verified", False)),
                },
                threshold={"rollback_plan_tested": True, "checkpoint_verified": True},
                message="Deterministic rollback procedure or config checkpoint has not been verified.",
                remediation="Dry-run rollback commands in lab/staging and verify device checkpoint/commit-confirmed.",
            )
        )

    if cutover_min + rollback_min > mw_min:
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="INSUFFICIENT_MAINTENANCE_WINDOW",
                observed=f"{cutover_min}m cutover + {rollback_min}m rollback = {cutover_min + rollback_min}m",
                threshold=f"<= {mw_min}m",
                message=f"Cutover ({cutover_min}m) + rollback ({rollback_min}m) exceeds {mw_min}m maintenance window.",
                remediation="Extend approved maintenance window or split migration into smaller deterministic sub-waves.",
            )
        )
    elif rollback_min > mw_min * 0.4:
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="WARN",
                gate="ROLLBACK_MARGIN_TIGHT",
                observed=rollback_min,
                threshold=f"<= {int(mw_min * 0.4)}m (40% of window)",
                message=f"Rollback takes {rollback_min}m (>40% of {mw_min}m window), leaving narrow soak time.",
                remediation="Pre-stage rollback configs locally on devices to cut rollback execution time.",
            )
        )

    # 3. Maintenance freeze & peer conflict & OOB gate
    if bool(wave.get("change_freeze_active", False)):
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="CHANGE_FREEZE_CONFLICT",
                observed=True,
                threshold=False,
                message="Active business/network change freeze overlaps scheduled cutover window.",
                remediation="Reschedule wave outside freeze window or obtain written CAB emergency waiver.",
            )
        )
    conflicts = wave.get("concurrent_window_conflicts") or []
    if conflicts:
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="MAINTENANCE_WINDOW_CONFLICT",
                observed=conflicts,
                threshold=[],
                message=f"Conflicting overlapping maintenance activities detected: {conflicts}.",
                remediation="Deconflict overlapping carrier/core changes before starting cutover.",
            )
        )
    if wave.get("out_of_band_access_verified") is False:
        findings.append(
            RiskGateFinding(
                wave_id=wid,
                track=track,
                severity="CRITICAL",
                gate="OOB_ACCESS_UNVERIFIED",
                observed=False,
                threshold=True,
                message="Out-of-band console/management access not verified prior to L2/L3 cutover.",
                remediation="Confirm live serial/OOB console session before disconnecting primary uplinks.",
            )
        )

    # 4. Optical margin < 2.0 dB gate
    for link in wave.get("optical_links") or []:
        link_name = str(link.get("link", "unknown"))
        rx = float(link["rx_dbm"])
        sens = float(link["rx_sensitivity_dbm"])
        margin = round(rx - sens, 2)
        if margin < 2.0:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="OPTICAL_MARGIN_BELOW_2DB",
                    observed=margin,
                    threshold=">= 2.0 dB (recommended >= 3.0 dB)",
                    message=f"Target fiber link '{link_name}' optical margin is {margin:.2f} dB (< 2.0 dB floor).",
                    remediation="Clean/inspect fiber patch cords, replace marginal optic, or test alternate dark fiber.",
                )
            )
        elif margin < 3.0:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="WARN",
                    gate="OPTICAL_MARGIN_TIGHT",
                    observed=margin,
                    threshold=">= 3.0 dB",
                    message=f"Target fiber link '{link_name}' optical margin is {margin:.2f} dB (tight 2.0-3.0 dB margin).",
                    remediation="Verify connector cleanliness and keep spare optic/patch ready during cutover.",
                )
            )

    # 5. DNS TTL gate
    if wave.get("dns_ttl_seconds") is not None:
        ttl = int(wave["dns_ttl_seconds"])
        if ttl > 300:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="DNS_TTL_TOO_HIGH",
                    observed=ttl,
                    threshold="<= 60s (hard limit 300s)",
                    message=f"DNS TTL is {ttl}s, causing prolonged stale client routing during cutover/rollback.",
                    remediation="Lower DNS record TTL to 60s at least 2x prior TTL before maintenance window.",
                )
            )
        elif ttl > 60:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="WARN",
                    gate="DNS_TTL_ELEVATED",
                    observed=ttl,
                    threshold="<= 60s",
                    message=f"DNS TTL is {ttl}s (above optimal 60s cutover agility target).",
                    remediation="Lower DNS TTL to 60s ahead of cutover for rapid DNS-based traffic drain.",
                )
            )

    # 6. STP / MLAG split-brain hazard gate
    l2_safety = wave.get("l2_safety") or {}
    if isinstance(l2_safety, dict) and l2_safety:
        if l2_safety.get("stp_bpdu_guard_verified") is False or l2_safety.get("stp_root_guard_verified") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="STP_SPLIT_BRAIN_HAZARD",
                    observed={
                        "bpdu_guard": l2_safety.get("stp_bpdu_guard_verified"),
                        "root_guard": l2_safety.get("stp_root_guard_verified"),
                    },
                    threshold={"bpdu_guard": True, "root_guard": True},
                    message="STP Root Guard / BPDU Guard boundary protection missing for L2 migration.",
                    remediation="Enable BPDU Guard on edge ports and Root Guard on migration boundary trunks.",
                )
            )
        if l2_safety.get("mlag_dual_primary_configured") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="CRITICAL",
                    gate="MLAG_SPLIT_BRAIN_HAZARD",
                    observed=False,
                    threshold=True,
                    message="MLAG/vPC dual-primary detection is disabled on target switch pair.",
                    remediation="Configure OOB keepalive dual-primary detection and reload-delay before migration.",
                )
            )
        if l2_safety.get("vrrp_preempt_delay_verified") is False:
            findings.append(
                RiskGateFinding(
                    wave_id=wid,
                    track=track,
                    severity="WARN",
                    gate="FHRP_PREEMPT_RACE_RISK",
                    observed=False,
                    threshold=True,
                    message="VRRP/HSRP preempt delay not verified across legacy/target FHRP boundary.",
                    remediation="Set preempt delay (>= 120s) to avoid premature gateway takeover before IGP/L2 converges.",
                )
            )

    findings.extend(_evaluate_track_specific(wave))

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.gate))
    crit = sum(1 for f in findings if f.severity == "CRITICAL")
    warn = sum(1 for f in findings if f.severity == "WARN")
    score = max(0, 100 - crit * 30 - warn * 12)
    if crit > 0:
        verdict = "NO_GO"
    elif warn > 0:
        verdict = "CONDITIONAL"
    else:
        verdict = "GO"

    return WaveAssessment(
        wave_id=wid,
        track=track,
        site=site,
        score=score,
        verdict=verdict,
        critical_count=crit,
        warn_count=warn,
        findings=findings,
    )


def assess_migration_plan(data: dict[str, Any]) -> MigrationReadinessReport:
    """Assess all cutover waves and produce overall verdict and remediation checklist."""
    wave_reports = [evaluate_wave(w) for w in data["waves"]]
    overall_verdict = max((w.verdict for w in wave_reports), key=lambda v: VERDICT_ORDER[v])
    overall_score = round(sum(w.score for w in wave_reports) / len(wave_reports))

    verdict_counts = Counter(w.verdict for w in wave_reports)
    sev_counts = Counter(f.severity for w in wave_reports for f in w.findings)

    all_findings = [f for w in wave_reports for f in w.findings]
    all_findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.wave_id, f.gate))
    checklist = [
        {
            "priority": f.severity,
            "wave_id": f.wave_id,
            "track": f.track,
            "gate": f.gate,
            "action": f.remediation,
        }
        for f in all_findings
    ]

    meta = data.get("metadata") or {}
    return MigrationReadinessReport(
        plan_id=str(meta.get("plan_id", "enterprise-migration-plan")),
        overall_verdict=overall_verdict,
        overall_score=overall_score,
        waves_evaluated=len(wave_reports),
        verdict_counts={k: verdict_counts.get(k, 0) for k in ("NO_GO", "CONDITIONAL", "GO") if verdict_counts.get(k, 0) > 0},
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        waves=wave_reports,
        remediation_checklist=checklist,
    )


def render_json(report: MigrationReadinessReport) -> str:
    """Serialize assessment to deterministic JSON."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: MigrationReadinessReport) -> str:
    """Render Change Advisory Board (CAB) Markdown readiness report."""
    lines = [
        f"# Enterprise Migration Readiness Report (`{report.plan_id}`)",
        "",
        f"- **Overall Verdict:** `{report.overall_verdict}` | **Readiness Score:** `{report.overall_score}/100`",
        f"- **Waves Evaluated:** {report.waves_evaluated} | **Verdict Breakdown:** `{report.verdict_counts}`",
        "",
        "## Wave Summary",
        "",
        "| Wave ID | Track | Site | Score | Verdict | Critical | Warn |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for w in report.waves:
        lines.append(
            f"| `{w.wave_id}` | `{w.track}` | `{w.site}` | `{w.score}` | `{w.verdict}` | {w.critical_count} | {w.warn_count} |"
        )

    if report.remediation_checklist:
        lines.extend([
            "",
            "## Prioritized Remediation Checklist",
            "",
            "| Priority | Wave ID | Gate | Action Required |",
            "| --- | --- | --- | --- |",
        ])
        for item in report.remediation_checklist:
            lines.append(
                f"| `{item['priority']}` | `{item['wave_id']}` | `{item['gate']}` | {item['action']} |"
            )
    else:
        lines.extend(["", "All migration waves cleared all readiness risk gates (`GO`)."])

    lines.extend([
        "",
        "## CAB Cutover Guardrail",
        "",
        "> Do not waive `NO_GO` blockers (`PRE_SNAPSHOT_MISSING`, `ROLLBACK_UNVERIFIED`, `OPTICAL_MARGIN_BELOW_2DB`, or `STP_SPLIT_BRAIN_HAZARD`) without documented executive sign-off and tested out-of-band console fallback.",
    ])
    return "\n".join(lines)


def should_fail(report: MigrationReadinessReport, fail_on: str) -> bool:
    """Return True if verdict/findings meet --fail-on threshold."""
    if fail_on == "none":
        return False
    if fail_on == "critical":
        return report.overall_verdict == "NO_GO"
    if fail_on == "warn":
        return report.overall_verdict in {"NO_GO", "CONDITIONAL"}
    return any(len(w.findings) > 0 for w in report.waves)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Assess enterprise network migration cutover readiness and GO/CONDITIONAL/NO_GO gates."
    )
    parser.add_argument(
        "--plan",
        type=Path,
        default=base_dir / "migration_plan.json",
        help="Path to migration_plan.json (default: bundled 5-track fixture).",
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
        help="Gate level triggering exit code 2: critical=NO_GO, warn=CONDITIONAL|NO_GO (default: critical).",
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
        data = load_migration_plan(args.plan)
    except MigrationPlanInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = assess_migration_plan(data)
    LOGGER.info(
        "Assessed %d migration waves -> overall_verdict=%s score=%d/100",
        report.waves_evaluated,
        report.overall_verdict,
        report.overall_score,
    )

    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Unable to write report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
