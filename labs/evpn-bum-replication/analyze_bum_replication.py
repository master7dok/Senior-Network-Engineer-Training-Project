#!/usr/bin/env python3
"""Offline EVPN BUM Replication & Fan-Out Analyzer.

Models Ingress Replication (BGP EVPN Type-3 IMET peer list) vs Underlay Multicast
(mcast-group + PIM OIF tree), comparing packet fan-out against NVE peer VNI membership:
- Flags SILENT_BUM_BLACKHOLE (missing Type-3 IMET peers, missing mcast-group, or 0 PIM OIFs)
- Flags ORPHAN_PEER_MISS (stale/extra peers in IMET or multicast receiver list not in NVE VNI membership)
- Flags MCAST_GROUP_MISMATCH (peers on the same L2VNI configured with conflicting mcast-groups)
- Rejects unsupported negative counts (bum_pps, pim_oif_count, observed_headend_fanout_packets)
  and non-multicast group IPs.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_MODES = {"ingress-replication", "underlay-multicast"}


def _validate_ip(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid IP address '{raw}' in {context}.")
    try:
        return str(ipaddress.ip_address(raw.strip()))
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{raw}' in {context}: {exc}") from exc


def _validate_mcast_ip(raw: Any, context: str) -> str:
    ip_str = _validate_ip(raw, context)
    addr = ipaddress.ip_address(ip_str)
    if not addr.is_multicast:
        raise ValueError(f"IP '{ip_str}' in {context} is not a multicast address (expected 224.0.0.0/4 or ff00::/8).")
    return ip_str


def _validate_ip_list(raw: Any, context: str) -> list[str]:
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array of IP addresses.")
    seen: list[str] = []
    for idx, item in enumerate(raw):
        ip_str = _validate_ip(item, f"{context}[{idx}]")
        if ip_str not in seen:
            seen.append(ip_str)
    return seen


def _validate_non_negative_int(raw: Any, context: str) -> int:
    if isinstance(raw, bool) or not isinstance(raw, int) or raw < 0:
        raise ValueError(f"Unsupported negative or non-integer count '{raw}' in {context}; must be integer >= 0.")
    return raw


def _validate_non_negative_number(raw: Any, context: str) -> float:
    if isinstance(raw, bool) or not isinstance(raw, (int, float)) or raw < 0:
        raise ValueError(f"Unsupported negative or invalid rate '{raw}' in {context}; must be >= 0.")
    return float(raw)


def analyze_bum_replication(data: dict[str, Any]) -> dict[str, Any]:
    """Model EVPN BUM replication fan-out and audit against NVE peer VNI membership."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    raw_vnis = data.get("l2vnis")
    if not isinstance(raw_vnis, list) or not raw_vnis:
        raise ValueError("'l2vnis' must be a non-empty JSON array.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"
    source_vtep = _validate_ip(data.get("source_vtep", "192.0.2.11"), "source_vtep")

    seen_vnis: set[int] = set()
    vni_reports: list[dict[str, Any]] = []
    findings: list[dict[str, Any]] = []

    def add_finding(category: str, severity: str, vni: int, detail: str, peers: list[str] | None = None) -> None:
        findings.append({
            "category": category,
            "severity": severity,
            "vni": vni,
            "affected_peers": peers or [],
            "detail": detail,
        })

    for idx, entry in enumerate(raw_vnis):
        if not isinstance(entry, dict):
            raise ValueError(f"l2vnis[{idx}] must be a JSON object.")
        vni = entry.get("vni")
        if isinstance(vni, bool) or not isinstance(vni, int) or not (1 <= vni <= 16777215):
            raise ValueError(f"l2vnis[{idx}].vni must be an integer 1..16777215.")
        if vni in seen_vnis:
            raise ValueError(f"Duplicate L2VNI {vni} in l2vnis[].")
        seen_vnis.add(vni)

        mode_raw = entry.get("mode")
        if not isinstance(mode_raw, str) or mode_raw.strip().lower() not in VALID_MODES:
            raise ValueError(f"l2vnis[{vni}].mode must be one of {sorted(VALID_MODES)}.")
        mode = mode_raw.strip().lower()

        expected_peers = _validate_ip_list(entry.get("expected_nve_peers", []), f"l2vnis[{vni}].expected_nve_peers")
        expected_set = set(expected_peers)
        bum_pps = _validate_non_negative_number(entry.get("bum_pps", 0), f"l2vnis[{vni}].bum_pps")

        obs_fanout_raw = entry.get("observed_headend_fanout_packets")
        obs_fanout = (
            _validate_non_negative_int(obs_fanout_raw, f"l2vnis[{vni}].observed_headend_fanout_packets")
            if obs_fanout_raw is not None
            else None
        )

        missing_peers: list[str] = []
        orphan_peers: list[str] = []
        mcast_group: str | None = None
        pim_oif_count: int | None = None

        if mode == "ingress-replication":
            imet_peers = _validate_ip_list(entry.get("imet_peers", []), f"l2vnis[{vni}].imet_peers")
            imet_set = set(imet_peers)
            missing_peers = sorted(expected_set - imet_set)
            orphan_peers = sorted(imet_set - expected_set)

            headend_tx_per_bum = obs_fanout if obs_fanout is not None else len(imet_peers)

            if missing_peers:
                add_finding(
                    "SILENT_BUM_BLACKHOLE",
                    "FAIL",
                    vni,
                    (
                        f"L2VNI {vni} (ingress-replication) is missing BGP EVPN Type-3 IMET entries for "
                        f"expected NVE peers {missing_peers}; ARP/BUM traffic is silently blackholed."
                    ),
                    missing_peers,
                )
            elif expected_peers and headend_tx_per_bum < len(expected_peers):
                add_finding(
                    "SILENT_BUM_BLACKHOLE",
                    "FAIL",
                    vni,
                    (
                        f"L2VNI {vni} head-end fan-out ({headend_tx_per_bum}) is lower than expected "
                        f"NVE peer count ({len(expected_peers)})."
                    ),
                )

            if orphan_peers:
                add_finding(
                    "ORPHAN_PEER_MISS",
                    "WARN",
                    vni,
                    (
                        f"L2VNI {vni} Type-3 IMET list contains orphan peers {orphan_peers} not in "
                        "active NVE VNI membership; causes unnecessary head-end replication."
                    ),
                    orphan_peers,
                )
            elif obs_fanout is not None and obs_fanout > len(expected_peers):
                add_finding(
                    "ORPHAN_PEER_MISS",
                    "WARN",
                    vni,
                    (
                        f"L2VNI {vni} head-end fan-out ({obs_fanout}) exceeds expected NVE peer count "
                        f"({len(expected_peers)})."
                    ),
                )
        else:
            # underlay-multicast
            raw_group = entry.get("mcast_group")
            if raw_group is not None and raw_group != "":
                mcast_group = _validate_mcast_ip(raw_group, f"l2vnis[{vni}].mcast_group")
            pim_oif_raw = entry.get("pim_oif_count", 0)
            pim_oif_count = _validate_non_negative_int(pim_oif_raw, f"l2vnis[{vni}].pim_oif_count")

            receivers_present = "multicast_receivers" in entry and entry["multicast_receivers"] is not None
            receivers = (
                _validate_ip_list(entry["multicast_receivers"], f"l2vnis[{vni}].multicast_receivers")
                if receivers_present
                else None
            )

            if mcast_group is None:
                add_finding(
                    "SILENT_BUM_BLACKHOLE",
                    "FAIL",
                    vni,
                    f"L2VNI {vni} uses underlay-multicast mode without a configured 'mcast_group'.",
                )
            if expected_peers and pim_oif_count == 0:
                add_finding(
                    "SILENT_BUM_BLACKHOLE",
                    "FAIL",
                    vni,
                    f"L2VNI {vni} ({mcast_group}) has pim_oif_count=0 despite {len(expected_peers)} expected NVE peers.",
                    expected_peers,
                )

            if receivers is not None:
                recv_set = set(receivers)
                missing_peers = sorted(expected_set - recv_set)
                orphan_peers = sorted(recv_set - expected_set)
                if missing_peers:
                    add_finding(
                        "SILENT_BUM_BLACKHOLE",
                        "FAIL",
                        vni,
                        (
                            f"L2VNI {vni} multicast group {mcast_group} is missing PIM receiver VTEPs "
                            f"{missing_peers}; BUM frames are dropped."
                        ),
                        missing_peers,
                    )
                if orphan_peers:
                    add_finding(
                        "ORPHAN_PEER_MISS",
                        "WARN",
                        vni,
                        (
                            f"L2VNI {vni} multicast group {mcast_group} has orphan receiver VTEPs "
                            f"{orphan_peers} not in NVE VNI membership."
                        ),
                        orphan_peers,
                    )

            peer_groups = entry.get("peer_mcast_groups", {})
            if peer_groups is not None:
                if not isinstance(peer_groups, dict):
                    raise ValueError(f"l2vnis[{vni}].peer_mcast_groups must be a JSON object.")
                mismatched_peers: list[str] = []
                for p_ip, p_grp in sorted(peer_groups.items()):
                    norm_ip = _validate_ip(p_ip, f"l2vnis[{vni}].peer_mcast_groups key")
                    norm_grp = _validate_mcast_ip(p_grp, f"l2vnis[{vni}].peer_mcast_groups[{norm_ip}]")
                    if mcast_group is not None and norm_grp != mcast_group:
                        mismatched_peers.append(f"{norm_ip}={norm_grp}")
                if mismatched_peers:
                    add_finding(
                        "MCAST_GROUP_MISMATCH",
                        "FAIL",
                        vni,
                        (
                            f"L2VNI {vni} mcast_group mismatch: local={mcast_group}, "
                            f"remote peers={mismatched_peers}."
                        ),
                        mismatched_peers,
                    )

            if obs_fanout is not None:
                headend_tx_per_bum = obs_fanout
                if expected_peers and obs_fanout == 0:
                    add_finding(
                        "SILENT_BUM_BLACKHOLE",
                        "FAIL",
                        vni,
                        f"L2VNI {vni} observed_headend_fanout_packets=0; BUM packets are not leaving source VTEP.",
                    )
                elif obs_fanout > 1:
                    add_finding(
                        "ORPHAN_PEER_MISS",
                        "WARN",
                        vni,
                        (
                            f"L2VNI {vni} underlay-multicast head-end fan-out is {obs_fanout} (expected 1 "
                            "encapsulated copy per BUM frame)."
                        ),
                    )
            else:
                headend_tx_per_bum = 1 if (mcast_group is not None and pim_oif_count > 0) else 0

        expected_count = len(expected_peers)
        ir_baseline_pps = round(bum_pps * expected_count, 2)
        actual_headend_pps = round(bum_pps * headend_tx_per_bum, 2)
        savings_pct = (
            round((1.0 - (headend_tx_per_bum / expected_count)) * 100.0, 2)
            if expected_count > 0
            else 0.0
        )

        vni_reports.append({
            "vni": vni,
            "mode": mode,
            "mcast_group": mcast_group,
            "pim_oif_count": pim_oif_count,
            "expected_nve_peer_count": expected_count,
            "headend_packets_per_bum": headend_tx_per_bum,
            "bum_pps": bum_pps,
            "ir_baseline_headend_pps": ir_baseline_pps,
            "actual_headend_pps": actual_headend_pps,
            "headend_bandwidth_savings_pct": savings_pct,
            "missing_peers": missing_peers,
            "orphan_peers": orphan_peers,
        })

    counts = {
        "SILENT_BUM_BLACKHOLE": 0,
        "ORPHAN_PEER_MISS": 0,
        "MCAST_GROUP_MISMATCH": 0,
    }
    for f in findings:
        counts[f["category"]] += 1

    fail_count = sum(1 for f in findings if f["severity"] == "FAIL")
    warn_count = sum(1 for f in findings if f["severity"] == "WARN")
    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "evpn-bum-replication",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "source_vtep": source_vtep,
        "status": status,
        "summary": {
            "l2vnis_evaluated": len(vni_reports),
            "total_findings": len(findings),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
            "category_counts": counts,
        },
        "vni_models": vni_reports,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN BUM Replication & Fan-Out Analyzer (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON L2VNI BUM replication snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = analyze_bum_replication(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["status"] == "PASS":
        return 0
    if report["status"] == "WARN":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
