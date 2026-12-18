#!/usr/bin/env python3
"""MQC QoS LLQ 33%, 2P6Q3T/HQoS Alignment, Serialization Delay & WRED/ECN Validator (stdlib only).

Validates Cisco IOS-XE Catalyst 9000 (2P6Q3T) and WAN Edge (Cat8K/ASR1K HQoS)
MQC QoS policies: enforces strict-priority LLQ <= 33%, verifies DSCP-to-queue
hardware alignment (EF/AF41/CS3/CS6/CS1 separation and queue counts), checks
parent sub-rate HQoS shaping & Tc interval, computes packet serialization delay
(bits / link_bps), and verifies WRED/ECN threshold and AF drop-precedence ordering.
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

LOGGER = logging.getLogger("rt_qos_policy_validator")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_PROFILES = frozenset({"catalyst_2p6q3t", "hqos_wan"})
VALID_QUEUE_MODES = frozenset({"priority", "bandwidth", "bandwidth_remaining", "default"})

DSCP_TO_NAME: dict[str, str] = {
    "0": "DF", "BE": "DF", "DF": "DF", "DEFAULT": "DF",
    "8": "CS1", "CS1": "CS1",
    "10": "AF11", "AF11": "AF11", "12": "AF12", "AF12": "AF12", "14": "AF13", "AF13": "AF13",
    "16": "CS2", "CS2": "CS2",
    "18": "AF21", "AF21": "AF21", "20": "AF22", "AF22": "AF22", "22": "AF23", "AF23": "AF23",
    "24": "CS3", "CS3": "CS3",
    "26": "AF31", "AF31": "AF31", "28": "AF32", "AF32": "AF32", "30": "AF33", "AF33": "AF33",
    "32": "CS4", "CS4": "CS4",
    "34": "AF41", "AF41": "AF41", "36": "AF42", "AF42": "AF42", "38": "AF43", "AF43": "AF43",
    "40": "CS5", "CS5": "CS5",
    "46": "EF", "EF": "EF",
    "48": "CS6", "CS6": "CS6",
    "56": "CS7", "CS7": "CS7",
}

AF_FAMILIES = {
    "AF1": ("AF11", "AF12", "AF13"),
    "AF2": ("AF21", "AF22", "AF23"),
    "AF3": ("AF31", "AF32", "AF33"),
    "AF4": ("AF41", "AF42", "AF43"),
}


class QosInputError(ValueError):
    """Raised when QoS policy snapshot fails file or schema validation."""


@dataclass(frozen=True)
class QosFinding:
    """Single MQC QoS policy, shaping, serialization, or WRED/ECN finding."""

    severity: str
    category: str
    policy_id: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class PolicySummary:
    """Aggregated evaluation summary for one MQC QoS policy attachment."""

    policy_id: str
    platform_profile: str
    interface_name: str
    status: str
    effective_rate_bps: int
    llq_total_pct: float
    total_allocated_pct: float
    mtu_serialization_ms: float
    voice_serialization_ms: float
    shaper_tc_ms: float | None
    critical_count: int
    warn_count: int


@dataclass(frozen=True)
class QosValidationReport:
    """Complete MQC QoS policy validation report."""

    site: str
    collected_utc: str
    status: str
    exit_code: int
    policies_validated: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    policy_summaries: list[PolicySummary]
    findings: list[QosFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_num(val: Any, field: str, ctx: str, minimum: float = 0.0, strict_gt: bool = False) -> float:
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise QosInputError(f"{ctx}: field '{field}' must be numeric.")
    num = float(val)
    if strict_gt and num <= minimum:
        raise QosInputError(f"{ctx}: field '{field}'={num} must be > {minimum}.")
    if not strict_gt and num < minimum:
        raise QosInputError(f"{ctx}: field '{field}'={num} must be >= {minimum}.")
    return num


def _require_int(val: Any, field: str, ctx: str, minimum: int = 0) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise QosInputError(f"{ctx}: field '{field}' must be an integer.")
    if val < minimum:
        raise QosInputError(f"{ctx}: field '{field}'={val} must be >= {minimum}.")
    return val


def _require_bool(val: Any, field: str, ctx: str) -> bool:
    if not isinstance(val, bool):
        raise QosInputError(f"{ctx}: field '{field}' must be a boolean.")
    return val


def _norm_dscp(raw: Any, ctx: str) -> str:
    key = str(raw).strip().upper()
    if key not in DSCP_TO_NAME:
        raise QosInputError(f"{ctx}: unrecognized DSCP token '{raw}'.")
    return DSCP_TO_NAME[key]


def _validate_policy(pol: Any, idx: int) -> dict[str, Any]:
    ctx = f"policy[{idx}]"
    if not isinstance(pol, dict):
        raise QosInputError(f"{ctx} must be a JSON object.")
    pid = str(pol.get("policy_id", "")).strip()
    if not pid:
        raise QosInputError(f"{ctx}: missing non-empty 'policy_id'.")
    pctx = f"policy '{pid}'"

    prof = str(pol.get("platform_profile", "")).strip().lower()
    if prof not in VALID_PROFILES:
        raise QosInputError(f"{pctx}: platform_profile '{prof}' not in {sorted(VALID_PROFILES)}.")
    if not str(pol.get("interface_name", "")).strip():
        raise QosInputError(f"{pctx}: missing non-empty 'interface_name'.")

    _require_int(pol.get("physical_link_bps"), "physical_link_bps", pctx, minimum=1)
    if pol.get("carrier_cir_bps") is not None:
        _require_int(pol["carrier_cir_bps"], "carrier_cir_bps", pctx, minimum=1)
    _require_int(pol.get("mtu_bytes", 1500), "mtu_bytes", pctx, minimum=68)
    _require_int(pol.get("voice_packet_bytes", 218), "voice_packet_bytes", pctx, minimum=40)
    _require_bool(pol.get("require_ecn", True), "require_ecn", pctx)

    shaper = pol.get("parent_shaper")
    if shaper is not None:
        if not isinstance(shaper, dict):
            raise QosInputError(f"{pctx}: 'parent_shaper' must be an object or null.")
        _require_int(shaper.get("shape_average_bps"), "parent_shaper.shape_average_bps", pctx, minimum=1)
        if shaper.get("bc_bits") is not None:
            _require_int(shaper["bc_bits"], "parent_shaper.bc_bits", pctx, minimum=1)

    classes = pol.get("classes")
    if not isinstance(classes, list) or not classes:
        raise QosInputError(f"{pctx}: 'classes' must be a non-empty list.")

    seen_cls: set[str] = set()
    for c_i, cls in enumerate(classes):
        cctx = f"{pctx} class[{c_i}]"
        if not isinstance(cls, dict) or not str(cls.get("name", "")).strip():
            raise QosInputError(f"{cctx}: missing class object or 'name'.")
        cname = str(cls["name"]).strip()
        if cname in seen_cls:
            raise QosInputError(f"{cctx}: duplicate class name '{cname}'.")
        seen_cls.add(cname)

        mode = str(cls.get("queue_mode", "")).strip().lower()
        if mode not in VALID_QUEUE_MODES:
            raise QosInputError(f"{cctx}: invalid queue_mode '{mode}'.")
        if cls.get("percent") is not None:
            _require_num(cls["percent"], "percent", cctx, minimum=0.0)
        if cls.get("bandwidth_bps") is not None:
            _require_int(cls["bandwidth_bps"], "bandwidth_bps", cctx, minimum=1)
        if cls.get("priority_level") is not None:
            _require_int(cls["priority_level"], "priority_level", cctx, minimum=1)

        dscps = cls.get("dscps", [])
        if not isinstance(dscps, list):
            raise QosInputError(f"{cctx}: 'dscps' must be a list.")
        cls["dscps"] = [_norm_dscp(d, cctx) for d in dscps]

        wred = cls.get("wred")
        if wred is not None:
            if not isinstance(wred, dict):
                raise QosInputError(f"{cctx}: 'wred' must be an object or null.")
            _require_bool(wred.get("ecn", False), "wred.ecn", cctx)
            threshs = wred.get("thresholds", [])
            if not isinstance(threshs, list) or not threshs:
                raise QosInputError(f"{cctx}: 'wred.thresholds' must be a non-empty list.")
            for t_i, th in enumerate(threshs):
                tctx = f"{cctx} wred.thresholds[{t_i}]"
                if not isinstance(th, dict):
                    raise QosInputError(f"{tctx} must be an object.")
                th["dscp"] = _norm_dscp(th.get("dscp", "DF"), tctx)
                _require_int(th.get("min_threshold"), "min_threshold", tctx, minimum=1)
                _require_int(th.get("max_threshold"), "max_threshold", tctx, minimum=1)
                _require_int(th.get("mark_prob_denom", 10), "mark_prob_denom", tctx, minimum=1)

    return pol


def load_input(path: Path) -> dict[str, Any]:
    """Load and strictly validate QoS policy JSON snapshot."""
    try:
        raw = path.read_text(encoding="utf-8")
        doc = json.loads(raw)
    except OSError as exc:
        raise QosInputError(f"Unable to read '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise QosInputError(f"Malformed JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise QosInputError("QoS snapshot root must be a JSON object.")
    if not isinstance(doc.get("policies"), list) or not doc["policies"]:
        raise QosInputError("Field 'policies' must be a non-empty list.")

    meta = doc.get("metadata") if isinstance(doc.get("metadata"), dict) else {}
    policies = [_validate_policy(p, i) for i, p in enumerate(doc["policies"])]
    return {"metadata": meta, "policies": policies}


def _class_pct(cls: dict[str, Any], effective_rate_bps: int) -> float:
    if cls.get("percent") is not None:
        return float(cls["percent"])
    if cls.get("bandwidth_bps") is not None:
        return (int(cls["bandwidth_bps"]) / effective_rate_bps) * 100.0
    return 0.0


def _evaluate_policy(pol: dict[str, Any]) -> tuple[PolicySummary, list[QosFinding]]:
    findings: list[QosFinding] = []
    pid = str(pol["policy_id"])
    profile = str(pol["platform_profile"]).lower()
    intf = str(pol["interface_name"])
    phy_bps = int(pol["physical_link_bps"])
    cir_bps = int(pol["carrier_cir_bps"]) if pol.get("carrier_cir_bps") is not None else None
    shaper = pol.get("parent_shaper")
    require_ecn = bool(pol.get("require_ecn", True))
    mtu_bytes = int(pol.get("mtu_bytes", 1500))
    voice_bytes = int(pol.get("voice_packet_bytes", 218))
    classes: list[dict[str, Any]] = pol["classes"]

    # 1. Parent shaper & HQoS alignment
    shaper_bps = int(shaper["shape_average_bps"]) if shaper is not None else None
    effective_rate_bps = shaper_bps or cir_bps or phy_bps
    shaper_tc_ms: float | None = None

    if profile == "hqos_wan":
        if cir_bps is not None and cir_bps < phy_bps and shaper is None:
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_HQOS_MISSING_PARENT_SHAPER",
                    policy_id=pid,
                    subject=intf,
                    observed=f"phy={phy_bps} bps, cir={cir_bps} bps, parent_shaper=None",
                    expected=f"HQoS parent 'shape average {cir_bps}' with child queuing policy",
                    message="Sub-rate WAN interface lacks HQoS parent shaper; carrier policer will blindly tail-drop EF/AF packets before router queuing engages.",
                    remediation=f"Wrap child policy under a parent policy-map with 'shape average {cir_bps}'.",
                )
            )
    if shaper is not None:
        if shaper_bps > phy_bps:
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_SHAPER_EXCEEDS_PHY_RATE",
                    policy_id=pid,
                    subject="parent_shaper",
                    observed=f"shape={shaper_bps} > phy={phy_bps}",
                    expected=f"shape <= {phy_bps}",
                    message="Parent shaper rate exceeds physical interface line rate; child queuing never receives backpressure.",
                    remediation="Lower 'shape average' below physical link speed (and <= carrier CIR).",
                )
            )
        if cir_bps is not None and shaper_bps > cir_bps:
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_SHAPER_EXCEEDS_CARRIER_CIR",
                    policy_id=pid,
                    subject="parent_shaper",
                    observed=f"shape={shaper_bps} > carrier_cir={cir_bps}",
                    expected=f"shape <= {cir_bps}",
                    message="Parent shaper rate exceeds contracted carrier CIR, triggering upstream carrier policing drops.",
                    remediation=f"Set 'shape average {int(cir_bps * 0.95)}' (<= 95-100% CIR accounting for L2 overhead).",
                )
            )
        if shaper.get("bc_bits") is not None:
            shaper_tc_ms = round((int(shaper["bc_bits"]) / shaper_bps) * 1000.0, 4)

    # 2. Serialization delay calculation (bits / link_bps)
    mtu_ser_ms = round(((mtu_bytes * 8) / phy_bps) * 1000.0, 4)
    voice_ser_ms = round(((voice_bytes * 8) / phy_bps) * 1000.0, 4)
    has_ef = any("EF" in cls["dscps"] for cls in classes)

    if has_ef and mtu_ser_ms > 15.0:
        findings.append(
            QosFinding(
                severity="CRITICAL",
                category="QOS_SERIALIZATION_DELAY_CRITICAL",
                policy_id=pid,
                subject=intf,
                observed=f"mtu_serialization={mtu_ser_ms:.2f} ms ({mtu_bytes}B @ {phy_bps} bps)",
                expected="<= 10.0 ms serialization delay per hop for EF voice",
                message=f"Packet serialization delay ({mtu_ser_ms:.2f} ms for {mtu_bytes}B frame) exceeds 15 ms critical voice jitter budget.",
                remediation="Enable MLP Link Fragmentation & Interleaving (LFI), reduce interface MTU, or upgrade WAN circuit bandwidth.",
            )
        )
    elif has_ef and mtu_ser_ms > 10.0:
        findings.append(
            QosFinding(
                severity="WARN",
                category="QOS_SERIALIZATION_DELAY_HIGH",
                policy_id=pid,
                subject=intf,
                observed=f"mtu_serialization={mtu_ser_ms:.2f} ms ({mtu_bytes}B @ {phy_bps} bps)",
                expected="<= 10.0 ms serialization delay per hop for EF voice",
                message=f"Packet serialization delay ({mtu_ser_ms:.2f} ms) exceeds 10 ms Cisco voice design target.",
                remediation="Tune LFI fragment size or reduce MTU for voice-carrying low-speed links.",
            )
        )

    if has_ef and shaper_tc_ms is not None and shaper_tc_ms > 10.0:
        findings.append(
            QosFinding(
                severity="WARN",
                category="QOS_HQOS_SHAPER_TC_EXCEEDS_10MS",
                policy_id=pid,
                subject="parent_shaper",
                observed=f"Tc={shaper_tc_ms:.2f} ms",
                expected="Tc <= 10.0 ms (Bc <= shape_bps * 0.01) for low-jitter voice",
                message=f"HQoS parent shaper timing interval Tc={shaper_tc_ms:.2f} ms exceeds 10 ms, delaying EF frames during burst intervals.",
                remediation="Lower Bc ('shape average <cir> <bc>') so Tc = Bc / CIR <= 4-10 ms.",
            )
        )

    # 3. LLQ <= 33%, total bandwidth <= 100%, and class-default starvation checks
    llq_pct = 0.0
    total_pct = 0.0
    non_default_pct = 0.0
    prio_classes: list[dict[str, Any]] = []
    prio_levels: set[int] = set()

    for cls in classes:
        cname = str(cls["name"])
        mode = str(cls["queue_mode"]).lower()
        pct = _class_pct(cls, effective_rate_bps)
        total_pct += pct
        if mode != "default" and cname.lower() != "class-default":
            non_default_pct += pct

        if bool(cls.get("priority_and_bandwidth_conflict", False)):
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_PRIORITY_AND_BANDWIDTH_CONFLICT",
                    policy_id=pid,
                    subject=cname,
                    observed="both priority and bandwidth configured in same class",
                    expected="mutually exclusive MQC queuing action",
                    message=f"Class '{cname}' combines 'priority' and 'bandwidth' directives, which IOS-XE MQC rejects.",
                    remediation="Use 'priority percent' with optional policer OR 'bandwidth percent', never both.",
                )
            )

        if mode == "priority":
            llq_pct += pct
            prio_classes.append(cls)
            prio_levels.add(int(cls.get("priority_level") or 1))

    llq_pct = round(llq_pct, 4)
    total_pct = round(total_pct, 4)

    if llq_pct > 33.0:
        findings.append(
            QosFinding(
                severity="CRITICAL",
                category="QOS_LLQ_EXCEEDS_33_PCT",
                policy_id=pid,
                subject="strict-priority-llq",
                observed=f"llq_total={llq_pct:g}%",
                expected="<= 33.0% strict-priority LLQ allocation",
                message=f"Combined strict-priority LLQ allocation ({llq_pct:g}%) violates Cisco <= 33% ceiling, risking AF/control starvation.",
                remediation="Reduce strict-priority LLQ sum to <= 33% or move bursty video to weighted bandwidth/P2.",
            )
        )

    if total_pct > 100.0:
        findings.append(
            QosFinding(
                severity="CRITICAL",
                category="QOS_BANDWIDTH_EXCEEDS_100_PCT",
                policy_id=pid,
                subject="total-allocation",
                observed=f"total_allocated={total_pct:g}%",
                expected="<= 100.0% across all classes",
                message=f"Total QoS class bandwidth reservations ({total_pct:g}%) exceed 100%, causing service-policy attachment failure.",
                remediation="Scale down class bandwidth percentages so total <= 100%.",
            )
        )

    if non_default_pct > 95.0:
        findings.append(
            QosFinding(
                severity="WARN",
                category="QOS_CLASS_DEFAULT_STARVATION_RISK",
                policy_id=pid,
                subject="class-default",
                observed=f"non_default_reserved={non_default_pct:g}% (remaining={100.0 - non_default_pct:g}%)",
                expected=">= 5% unreserved / class-default headroom",
                message="Non-default classes reserve > 95% of link bandwidth, risking best-effort traffic starvation.",
                remediation="Leave >= 5-25% capacity for class-default (with fair-queue/WRED).",
            )
        )

    # 4. DSCP-to-Queue Hardware Alignment (2P6Q3T & HQoS)
    if profile == "catalyst_2p6q3t":
        if len(prio_levels) > 2 or len(prio_classes) > 2:
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_2P6Q3T_PRIORITY_QUEUE_EXCEEDED",
                    policy_id=pid,
                    subject="2P6Q3T-hardware-queues",
                    observed=f"priority_classes={len(prio_classes)}, levels={sorted(prio_levels)}",
                    expected="<= 2 strict-priority hardware queues (P1, P2)",
                    message="Policy exceeds Catalyst 2P6Q3T hardware limit of 2 priority queues.",
                    remediation="Consolidate into at most Priority Level 1 (Voice EF) and Priority Level 2 (Video AF41/CS4).",
                )
            )
        if len(classes) > 8:
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_2P6Q3T_TOTAL_QUEUE_EXCEEDED",
                    policy_id=pid,
                    subject="2P6Q3T-hardware-queues",
                    observed=f"classes={len(classes)}",
                    expected="<= 8 hardware queues (2P + 6Q)",
                    message=f"Policy defines {len(classes)} queues, exceeding Catalyst 2P6Q3T 8-queue ASIC hardware budget.",
                    remediation="Merge compatible DSCP classes to fit within 8 total queues.",
                )
            )

    dscp_map: dict[str, dict[str, Any]] = {}
    for cls in classes:
        for d in cls["dscps"]:
            dscp_map[d] = cls

    if "EF" in dscp_map:
        ef_cls = dscp_map["EF"]
        if str(ef_cls["queue_mode"]).lower() != "priority":
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_EF_NOT_IN_STRICT_PRIORITY",
                    policy_id=pid,
                    subject=str(ef_cls["name"]),
                    observed=f"EF mapped to queue_mode={ef_cls['queue_mode']}",
                    expected="EF (DSCP 46) mapped to strict priority queue",
                    message="Voice EF traffic is not assigned to a strict-priority LLQ, exposing voice to head-of-line queuing jitter.",
                    remediation="Configure 'priority percent' on the EF Voice class.",
                )
            )
        else:
            ef_lvl = int(ef_cls.get("priority_level") or 1)
            ef_dscps = set(ef_cls["dscps"])
            mixed_bursty = ef_dscps.intersection({"AF41", "AF42", "AF43", "CS4", "AF21", "AF31", "DF"})
            same_lvl_others = [
                c for c in prio_classes
                if c["name"] != ef_cls["name"] and int(c.get("priority_level") or 1) == ef_lvl
            ]
            if mixed_bursty or same_lvl_others:
                findings.append(
                    QosFinding(
                        severity="CRITICAL",
                        category="QOS_VOICE_VIDEO_SHARED_LLQ_JITTER",
                        policy_id=pid,
                        subject=str(ef_cls["name"]),
                        observed=f"EF shares P{ef_lvl} with {sorted(mixed_bursty) or [c['name'] for c in same_lvl_others]}",
                        expected="EF isolated in Priority Level 1; interactive video in Level 2 or bandwidth queue",
                        message="EF voice shares strict-priority queue level with bursty video/data traffic, causing voice packet jitter and drops.",
                        remediation="Isolate EF in 'priority level 1' and move AF41/CS4 video to 'priority level 2' or dedicated bandwidth queue.",
                    )
                )

    for ctrl_dscp in ("CS3", "CS6"):
        if ctrl_dscp in dscp_map:
            c_cls = dscp_map[ctrl_dscp]
            cname = str(c_cls["name"])
            if str(c_cls["queue_mode"]).lower() == "default" or cname.lower() == "class-default" or "CS1" in c_cls["dscps"]:
                findings.append(
                    QosFinding(
                        severity="CRITICAL",
                        category="QOS_CONTROL_SIGNALING_MISQUEUED",
                        policy_id=pid,
                        subject=f"{cname} ({ctrl_dscp})",
                        observed=f"{ctrl_dscp} placed in {cname} (mode={c_cls['queue_mode']}, dscps={c_cls['dscps']})",
                        expected=f"{ctrl_dscp} mapped to dedicated protected signaling/control bandwidth queue",
                        message=f"Critical {ctrl_dscp} traffic is mapped into class-default or scavenger (CS1), risking BGP/OSPF/SIP drops under congestion.",
                        remediation=f"Move {ctrl_dscp} to a dedicated bandwidth-guaranteed control/signaling queue.",
                    )
                )

    # 5. WRED / ECN threshold and AF drop-precedence validation
    for cls in classes:
        wred = cls.get("wred")
        if wred is None:
            continue
        cname = str(cls["name"])
        mode = str(cls["queue_mode"]).lower()
        if mode == "priority":
            findings.append(
                QosFinding(
                    severity="CRITICAL",
                    category="QOS_WRED_ON_LLQ_PROHIBITED",
                    policy_id=pid,
                    subject=cname,
                    observed="WRED enabled on strict-priority LLQ class",
                    expected="WRED disabled on priority queue",
                    message=f"Strict-priority LLQ class '{cname}' enables WRED; random early drop breaks real-time voice/video.",
                    remediation=f"Remove 'random-detect' from LLQ class '{cname}'.",
                )
            )
            continue

        thresh_by_dscp: dict[str, dict[str, Any]] = {}
        for th in wred.get("thresholds", []):
            d = th["dscp"]
            mn, mx = int(th["min_threshold"]), int(th["max_threshold"])
            thresh_by_dscp[d] = th
            if mn >= mx:
                findings.append(
                    QosFinding(
                        severity="CRITICAL",
                        category="QOS_WRED_INVALID_THRESHOLD_ORDER",
                        policy_id=pid,
                        subject=f"{cname} ({d})",
                        observed=f"min={mn}, max={mx}",
                        expected="min_threshold < max_threshold",
                        message=f"WRED threshold for {d} in '{cname}' has min_threshold ({mn}) >= max_threshold ({mx}).",
                        remediation=f"Set min_threshold strictly less than max_threshold for {d}.",
                    )
                )

        # Verify AFx1 > AFx2 > AFx3 threshold ordering (AFx3 drops earliest)
        for fam_name, (low_d, med_d, high_d) in AF_FAMILIES.items():
            pairs = [(low_d, med_d), (med_d, high_d), (low_d, high_d)]
            for cleaner, droppier in pairs:
                if cleaner in thresh_by_dscp and droppier in thresh_by_dscp:
                    t_clean = thresh_by_dscp[cleaner]
                    t_drop = thresh_by_dscp[droppier]
                    if int(t_clean["min_threshold"]) <= int(t_drop["min_threshold"]) or int(t_clean["max_threshold"]) <= int(t_drop["max_threshold"]):
                        findings.append(
                            QosFinding(
                                severity="CRITICAL",
                                category="QOS_WRED_DROP_PRECEDENCE_INVERSION",
                                policy_id=pid,
                                subject=f"{cname} ({fam_name})",
                                observed=f"{cleaner}=({t_clean['min_threshold']}/{t_clean['max_threshold']}) vs {droppier}=({t_drop['min_threshold']}/{t_drop['max_threshold']})",
                                expected=f"{cleaner} min/max strictly higher than {droppier} min/max",
                                message=f"WRED drop precedence inverted in '{cname}': {cleaner} drops before or equally to {droppier}.",
                                remediation=f"Ensure {cleaner} thresholds exceed {droppier} (e.g., AF21 60/90 > AF22 40/75 > AF23 20/60).",
                            )
                        )

        if require_ecn and not bool(wred.get("ecn", False)):
            findings.append(
                QosFinding(
                    severity="WARN",
                    category="QOS_WRED_ECN_DISABLED",
                    policy_id=pid,
                    subject=cname,
                    observed="wred.ecn=False",
                    expected="random-detect dscp-based + ecn enabled",
                    message=f"WRED on '{cname}' lacks ECN marking, forcing TCP slow-start drops instead of proactive congestion signaling.",
                    remediation=f"Append 'ecn' to 'random-detect' configuration in class '{cname}'.",
                )
            )

    sev_cnt = Counter(f.severity for f in findings)
    crit, warn = sev_cnt.get("CRITICAL", 0), sev_cnt.get("WARN", 0)
    status = "CRITICAL" if crit > 0 else ("WARN" if warn > 0 else "HEALTHY")
    summary = PolicySummary(
        policy_id=pid,
        platform_profile=profile,
        interface_name=intf,
        status=status,
        effective_rate_bps=effective_rate_bps,
        llq_total_pct=llq_pct,
        total_allocated_pct=total_pct,
        mtu_serialization_ms=mtu_ser_ms,
        voice_serialization_ms=voice_ser_ms,
        shaper_tc_ms=shaper_tc_ms,
        critical_count=crit,
        warn_count=warn,
    )
    return summary, findings


def validate_qos_policies(doc: dict[str, Any]) -> QosValidationReport:
    """Validate all MQC QoS policies in snapshot and return consolidated report."""
    summaries: list[PolicySummary] = []
    findings_all: list[QosFinding] = []

    for pol in doc["policies"]:
        s, fnds = _evaluate_policy(pol)
        summaries.append(s)
        findings_all.extend(fnds)

    findings_all.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.policy_id, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings_all)
    cat_counts = Counter(f.category for f in findings_all)

    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    meta = doc.get("metadata") or {}
    return QosValidationReport(
        site=str(meta.get("site", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        status=status,
        exit_code=exit_code,
        policies_validated=len(summaries),
        counts_by_severity={k: sev_counts.get(k, 0) for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        policy_summaries=summaries,
        findings=findings_all,
    )


def render_json(report: QosValidationReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: QosValidationReport) -> str:
    """Render Markdown MQC QoS validation report."""
    lines = [
        f"# MQC QoS Policy, Serialization & WRED/ECN Report (`{report.site}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}`",
        f"- **Policies Validated:** {report.policies_validated}",
        f"- **Severity Counts:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARN={report.counts_by_severity.get('WARN', 0)}",
        "",
        "## Policy Summary",
        "",
        "| Policy | Profile | Interface | Status | Eff Rate (bps) | LLQ % | Alloc % | MTU Ser (ms) | Shaper Tc (ms) |",
        "| --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.policy_summaries:
        lines.append(
            f"| `{s.policy_id}` | `{s.platform_profile}` | `{s.interface_name}` | `{s.status}` | "
            f"{s.effective_rate_bps} | {s.llq_total_pct:g}% | {s.total_allocated_pct:g}% | "
            f"{s.mtu_serialization_ms:.4f} | {s.shaper_tc_ms} |"
        )

    if not report.findings:
        lines.extend(["", "All QoS policies satisfy <=33% LLQ, hardware queue alignment, serialization, and WRED/ECN ordering."])
        return "\n".join(lines)

    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Policy | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(
            f"| `{f.severity}` | `{f.policy_id}` | `{f.subject}` | `{f.category}` | "
            f"`{f.observed}` | `{f.expected}` | {f.message} |"
        )
    return "\n".join(lines)


def render_cli(report: QosValidationReport) -> str:
    """Render concise terminal CLI report."""
    lines = [
        f"MQC QoS Policy Validator | Site: {report.site} | Status: {report.status} (exit {report.exit_code})",
        f"Policies: {report.policies_validated} | CRITICAL={report.counts_by_severity.get('CRITICAL', 0)} | WARN={report.counts_by_severity.get('WARN', 0)}",
        "-" * 96,
    ]
    for s in report.policy_summaries:
        lines.append(
            f"  [{s.status:<8}] {s.policy_id:<28} ({s.platform_profile}) llq={s.llq_total_pct:g}% "
            f"alloc={s.total_allocated_pct:g}% mtu_ser={s.mtu_serialization_ms:.4f}ms tc={s.shaper_tc_ms}"
        )
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.policy_id} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All MQC QoS policies passed LLQ, 2P6Q3T/HQoS, serialization, and WRED/ECN checks.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Validate MQC QoS LLQ <=33%, 2P6Q3T/HQoS alignment, serialization delay, and WRED/ECN thresholds."
    )
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional path to QoS JSON snapshot.")
    parser.add_argument(
        "-i",
        "--input",
        dest="input_opt",
        type=Path,
        help=f"Path to QoS JSON snapshot (default: {base_dir / 'sample_input.json'}).",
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
    except QosInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = validate_qos_policies(doc)
    LOGGER.info("Validated %d QoS policies -> status=%s exit=%d", report.policies_validated, report.status, report.exit_code)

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
