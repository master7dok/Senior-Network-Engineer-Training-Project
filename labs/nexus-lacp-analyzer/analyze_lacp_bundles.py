#!/usr/bin/env python3
"""Offline Cisco Nexus LACP Port-Channel & Host Bonding Analyzer.

Evaluates synthetic NX-OS LACP bundles for:
- Member flags: P (bundled), D (down), H (hot-standby), s (suspended),
  I (individual fallback), r (module removed), w (waiting)
- Mode negotiation mismatches: active / passive / on / Linux active-backup / 802.3ad
- lacp min-links cutoffs & active vs configured capacity
- Individual (I) fallback (`no lacp suspend-individual`) vs suspended (s)
- Non-power-of-2 RBH skew & deterministic illustrative flow distribution

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

VALID_FLAGS = {"P", "D", "H", "s", "I", "r", "w"}
VALID_LOCAL_MODES = {"active", "passive", "on"}
VALID_PARTNER_MODES = {"active", "passive", "on", "active-backup", "802.3ad"}
VALID_HASH_ALGOS = {"src-dst-ip-l4port", "src-dst-ip", "src-dst-mac"}


def _require_int(val: Any, field: str, ctx: str, *, min_val: int = 1) -> int:
    if isinstance(val, bool) or not isinstance(val, int):
        raise ValueError(f"Field '{field}' in {ctx} must be an integer, got {type(val).__name__}.")
    if val < min_val:
        raise ValueError(f"Field '{field}' in {ctx} must be >= {min_val}.")
    return val


def _require_pos_number(val: Any, field: str, ctx: str, *, allow_zero: bool = False) -> float:
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"Field '{field}' in {ctx} must be a number, got {type(val).__name__}.")
    num = float(val)
    if allow_zero and num < 0:
        raise ValueError(f"Field '{field}' in {ctx} must be >= 0.")
    if not allow_zero and num <= 0:
        raise ValueError(f"Field '{field}' in {ctx} must be > 0.")
    return num


def _is_power_of_two(n: int) -> bool:
    return n > 0 and (n & (n - 1)) == 0


def _evaluate_negotiation(local_mode: str, partner_mode: str) -> tuple[str, str | None, str]:
    """Return (negotiation_status, finding_severity_or_none, finding_code_or_note)."""
    if partner_mode == "active-backup":
        return (
            "MISMATCH",
            "CRITICAL",
            "LINUX_ACTIVE_BACKUP_MISMATCH",
        )
    if local_mode == "on" and partner_mode == "on":
        return ("STATIC_ON", "WARN", "STATIC_MODE_ON_NO_LACP")
    if local_mode == "on" or partner_mode == "on":
        return ("MISMATCH", "CRITICAL", "MODE_ON_LACP_MISMATCH")
    if local_mode == "passive" and partner_mode == "passive":
        return ("DEADLOCK", "CRITICAL", "PASSIVE_PASSIVE_DEADLOCK")
    # active+active, active+passive, passive+active, active/passive+802.3ad
    return ("NEGOTIATED", None, "LACP_NEGOTIATED")


def _compute_illustrative_flows(
    active_members: list[dict[str, Any]],
    sample_flows: list[dict[str, Any]],
    hash_algorithm: str,
) -> dict[str, Any]:
    """Deterministically distribute sample flows across active (P) members using SHA-256."""
    per_member: dict[str, dict[str, Any]] = {
        m["interface"]: {"interface": m["interface"], "flow_count": 0, "total_mbps": 0.0, "share_pct": 0.0}
        for m in active_members
    }
    if not sample_flows:
        return {
            "illustrative": True,
            "hash_algorithm": hash_algorithm,
            "total_flows": 0,
            "total_mbps": 0.0,
            "polarized": False,
            "per_member": list(per_member.values()),
            "note": "Illustrative software hash model across active (P) members; hardware ASIC RBH is platform specific.",
        }

    if not active_members:
        total_mbps = round(sum(_require_pos_number(f.get("mbps", 100.0), "mbps", "sample_flows", allow_zero=True) for f in sample_flows), 2)
        return {
            "illustrative": True,
            "hash_algorithm": hash_algorithm,
            "total_flows": len(sample_flows),
            "total_mbps": total_mbps,
            "polarized": False,
            "per_member": [],
            "unassigned_mbps": total_mbps,
            "note": "No active (P) members available; all flows are dropped/unassigned.",
        }

    total_mbps = 0.0
    for idx, flow in enumerate(sample_flows):
        if not isinstance(flow, dict):
            raise ValueError(f"Flow entry at index {idx} must be a JSON object.")
        mbps = _require_pos_number(flow.get("mbps", 100.0), "mbps", f"sample_flows[{idx}]", allow_zero=True)
        total_mbps += mbps

        if hash_algorithm == "src-dst-mac":
            key = f"{flow.get('src_mac', '00:00:00:00:00:01')}|{flow.get('dst_mac', '00:00:00:00:00:02')}"
        elif hash_algorithm == "src-dst-ip":
            key = f"{flow.get('src_ip', '10.0.0.1')}|{flow.get('dst_ip', '10.0.0.2')}"
        else:
            key = (
                f"{flow.get('src_ip', '10.0.0.1')}|{flow.get('dst_ip', '10.0.0.2')}|"
                f"{flow.get('proto', 'tcp')}|{flow.get('src_port', 10000 + idx)}|{flow.get('dst_port', 443)}"
            )

        digest = hashlib.sha256(key.encode("utf-8")).digest()
        bucket = int.from_bytes(digest[:8], "big") % len(active_members)
        chosen_iface = active_members[bucket]["interface"]
        per_member[chosen_iface]["flow_count"] += 1
        per_member[chosen_iface]["total_mbps"] = round(per_member[chosen_iface]["total_mbps"] + mbps, 2)

    for entry in per_member.values():
        entry["share_pct"] = round((entry["total_mbps"] / total_mbps) * 100.0, 2) if total_mbps > 0 else 0.0

    max_share = max((e["share_pct"] for e in per_member.values()), default=0.0)
    polarized = len(sample_flows) >= 2 and len(active_members) >= 2 and max_share > 75.0

    return {
        "illustrative": True,
        "hash_algorithm": hash_algorithm,
        "total_flows": len(sample_flows),
        "total_mbps": round(total_mbps, 2),
        "polarized": polarized,
        "per_member": list(per_member.values()),
        "note": "Illustrative software hash model across active (P) members; hardware ASIC RBH is platform specific.",
    }


def analyze_lacp_bundles(data: dict[str, Any]) -> dict[str, Any]:
    """Analyze LACP port-channel member flags, negotiation modes, min-links, and flow distribution."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    bundles = data.get("port_channels")
    if not isinstance(bundles, list) or len(bundles) == 0:
        raise ValueError("Field 'port_channels' must be a non-empty list.")

    device_name = str(data.get("device_name", "NEXUS-SWITCH")).strip() or "NEXUS-SWITCH"
    bundle_reports: list[dict[str, Any]] = []
    seen_pos: set[str] = set()

    for idx, po in enumerate(bundles):
        if not isinstance(po, dict):
            raise ValueError(f"port_channels[{idx}] must be a JSON object.")
        po_name = str(po.get("port_channel", "")).strip()
        if not po_name:
            raise ValueError(f"port_channels[{idx}] is missing non-empty 'port_channel'.")
        if po_name in seen_pos:
            raise ValueError(f"Duplicate port_channel '{po_name}'.")
        seen_pos.add(po_name)
        ctx = f"port-channel '{po_name}'"

        for req_key in ("local_mode", "partner_mode", "members"):
            if req_key not in po:
                raise ValueError(f"Missing required field '{req_key}' in {ctx}.")

        local_mode = str(po["local_mode"]).strip().lower()
        if local_mode not in VALID_LOCAL_MODES:
            raise ValueError(f"Invalid local_mode '{local_mode}' in {ctx}; expected {sorted(VALID_LOCAL_MODES)}.")

        partner_mode = str(po["partner_mode"]).strip().lower()
        if partner_mode not in VALID_PARTNER_MODES:
            raise ValueError(f"Invalid partner_mode '{partner_mode}' in {ctx}; expected {sorted(VALID_PARTNER_MODES)}.")

        min_links = _require_int(po.get("min_links", 1), "min_links", ctx, min_val=1)
        suspend_individual = po.get("suspend_individual", True)
        if not isinstance(suspend_individual, bool):
            raise ValueError(f"Field 'suspend_individual' in {ctx} must be a JSON boolean.")

        hash_algorithm = str(po.get("hash_algorithm", "src-dst-ip-l4port")).strip().lower()
        if hash_algorithm not in VALID_HASH_ALGOS:
            raise ValueError(f"Invalid hash_algorithm '{hash_algorithm}' in {ctx}; expected {sorted(VALID_HASH_ALGOS)}.")

        raw_members = po["members"]
        if not isinstance(raw_members, list) or len(raw_members) == 0:
            raise ValueError(f"Field 'members' in {ctx} must be a non-empty list.")

        members: list[dict[str, Any]] = []
        seen_ifaces: set[str] = set()
        flag_counts = {flag: 0 for flag in VALID_FLAGS}
        for m_idx, member in enumerate(raw_members):
            if not isinstance(member, dict):
                raise ValueError(f"Member at index {m_idx} in {ctx} must be a JSON object.")
            iface = str(member.get("interface", "")).strip()
            if not iface:
                raise ValueError(f"Member at index {m_idx} in {ctx} is missing 'interface'.")
            if iface in seen_ifaces:
                raise ValueError(f"Duplicate member interface '{iface}' in {ctx}.")
            seen_ifaces.add(iface)

            flag = str(member.get("flag", "")).strip()
            if flag not in VALID_FLAGS:
                raise ValueError(f"Invalid flag '{flag}' on {iface} in {ctx}; expected one of {sorted(VALID_FLAGS)}.")
            speed_gbps = _require_pos_number(member.get("speed_gbps", 25), "speed_gbps", f"{ctx}.{iface}")
            flag_counts[flag] += 1
            members.append({"interface": iface, "flag": flag, "speed_gbps": speed_gbps})

        if flag_counts["I"] > 0 and suspend_individual:
            raise ValueError(
                f"Contradictory state in {ctx}: member flag 'I' (individual) cannot occur when suspend_individual=true."
            )

        active_members = [m for m in members if m["flag"] == "P"]
        effective_oper_state = "UP" if (len(active_members) >= min_links and len(active_members) > 0) else "DOWN"

        reported_oper_state = po.get("reported_oper_state")
        if reported_oper_state is not None:
            rep = str(reported_oper_state).strip().upper()
            if rep not in ("UP", "DOWN"):
                raise ValueError(f"Invalid reported_oper_state '{rep}' in {ctx}; expected 'UP' or 'DOWN'.")
            if rep == "UP" and effective_oper_state == "DOWN":
                raise ValueError(
                    f"Contradictory state in {ctx}: reported_oper_state='UP' while only {len(active_members)} bundled (P) < min_links ({min_links})."
                )

        findings: list[dict[str, str]] = []
        neg_status, neg_sev, neg_code = _evaluate_negotiation(local_mode, partner_mode)
        if neg_sev is not None:
            findings.append({
                "severity": neg_sev,
                "code": neg_code,
                "message": f"Mode negotiation '{local_mode}' (local) vs '{partner_mode}' (partner) -> {neg_status}.",
            })

        if min_links > len(members):
            findings.append({
                "severity": "CRITICAL",
                "code": "MIN_LINKS_EXCEEDS_MEMBERS",
                "message": f"lacp min-links ({min_links}) exceeds configured member count ({len(members)}); bundle can never come UP.",
            })
        elif len(active_members) < min_links:
            findings.append({
                "severity": "CRITICAL",
                "code": "BELOW_MIN_LINKS_CUTOFF",
                "message": f"Only {len(active_members)} bundled (P) member(s) < min_links ({min_links}); Port-Channel forced DOWN.",
            })

        if flag_counts["s"] > 0:
            findings.append({
                "severity": "CRITICAL",
                "code": "MEMBER_SUSPENDED_S",
                "message": f"{flag_counts['s']} member(s) in '(s)' suspended state due to LACP/compatibility failure.",
            })

        if flag_counts["I"] > 0:
            findings.append({
                "severity": "CRITICAL",
                "code": "INDIVIDUAL_FALLBACK_I",
                "message": f"{flag_counts['I']} member(s) fell back to '(I)' individual standalone forwarding because suspend_individual=false.",
            })
        elif not suspend_individual:
            findings.append({
                "severity": "WARN",
                "code": "SUSPEND_INDIVIDUAL_DISABLED",
                "message": "no lacp suspend-individual configured; missing partner LACPDUs would trigger standalone (I) forwarding.",
            })

        degraded_count = flag_counts["D"] + flag_counts["r"] + flag_counts["w"]
        if degraded_count > 0 and len(active_members) >= min_links:
            findings.append({
                "severity": "WARN",
                "code": "DEGRADED_MEMBER_LINKS",
                "message": f"{degraded_count} member(s) non-bundled (D/r/w) while bundle stays UP above min_links.",
            })

        if len(active_members) > 1 and not _is_power_of_two(len(active_members)):
            findings.append({
                "severity": "WARN",
                "code": "NON_POWER_OF_2_RBH_SKEW",
                "message": f"{len(active_members)} active members is not a power of 2; hardware RBH hashing exhibits uneven bucket distribution.",
            })

        sample_flows = po.get("sample_flows", [])
        if not isinstance(sample_flows, list):
            raise ValueError(f"Field 'sample_flows' in {ctx} must be a list.")
        flow_dist = _compute_illustrative_flows(active_members, sample_flows, hash_algorithm)
        if flow_dist["polarized"]:
            findings.append({
                "severity": "WARN",
                "code": "ILLUSTRATIVE_FLOW_POLARIZATION",
                "message": f"Illustrative flow distribution under '{hash_algorithm}' places >75% of traffic on a single member.",
            })

        severities = {f["severity"] for f in findings}
        if "CRITICAL" in severities:
            bundle_status = "CRITICAL"
        elif "WARN" in severities:
            bundle_status = "WARN"
        else:
            bundle_status = "HEALTHY"

        active_gbps = round(sum(m["speed_gbps"] for m in active_members), 2)
        configured_gbps = round(sum(m["speed_gbps"] for m in members), 2)

        bundle_reports.append({
            "port_channel": po_name,
            "status": bundle_status,
            "effective_oper_state": effective_oper_state,
            "negotiation_status": neg_status,
            "local_mode": local_mode,
            "partner_mode": partner_mode,
            "min_links": min_links,
            "suspend_individual": suspend_individual,
            "bundled_count": len(active_members),
            "configured_count": len(members),
            "active_gbps": active_gbps,
            "configured_gbps": configured_gbps,
            "flag_counts": flag_counts,
            "findings": findings,
            "illustrative_flow_distribution": flow_dist,
        })

    all_statuses = {b["status"] for b in bundle_reports}
    if "CRITICAL" in all_statuses:
        overall_status = "CRITICAL"
    elif "WARN" in all_statuses:
        overall_status = "WARN"
    else:
        overall_status = "HEALTHY"

    return {
        "tool": "nexus-lacp-analyzer",
        "simulated_evidence": True,
        "device_tested": 0,
        "device_name": device_name,
        "status": overall_status,
        "summary": {
            "port_channel_count": len(bundle_reports),
            "healthy_count": sum(1 for b in bundle_reports if b["status"] == "HEALTHY"),
            "warn_count": sum(1 for b in bundle_reports if b["status"] == "WARN"),
            "critical_count": sum(1 for b in bundle_reports if b["status"] == "CRITICAL"),
        },
        "port_channels": bundle_reports,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Nexus LACP Bundle & Host Bonding Analyzer (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON port-channel snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_lacp_bundles(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "HEALTHY":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
