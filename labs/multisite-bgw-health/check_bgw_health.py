#!/usr/bin/env python3
"""Offline Multi-Site EVPN Border Gateway (BGW) Health Auditor.

Evaluates EuroForge BGW nodes (ALPHA-BGW-01/02, BETA-BGW-01/02, GAMMA-BGW-01/02)
across operational gates: NVE multisite interface state, fabric/DCI tracking
links, fabric and DCI BGP EVPN sessions, Anycast Multi-Site VIP parity,
per-site VNI extension symmetry, BUM replication mode consistency, and
delay-restore timer safety.

Missing, null, or "unknown" operational evidence fails closed with
INSUFFICIENT_EVIDENCE (exit code 2). Contradictory inputs raise ValueError.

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
VALID_BUM_MODES = {"ingress-replication", "multicast"}
VALID_BGP_STATES = {"established", "idle", "connect", "active", "opensent", "openconfirm"}


def _is_missing_evidence(val: Any) -> bool:
    if val is None:
        return True
    if isinstance(val, str) and (not val.strip() or val.strip().lower() == "unknown"):
        return True
    return False


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    return val.strip()


def _require_ipv4(data: dict[str, Any], key: str, bgw_name: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"BGW '{bgw_name}' field '{key}' must be an IPv4 address string.")
    try:
        addr = ipaddress.IPv4Address(val.strip())
    except ipaddress.AddressValueError as exc:
        raise ValueError(f"BGW '{bgw_name}' field '{key}' is not a valid IPv4 address: '{val}'.") from exc
    return str(addr)


def _require_int_range(data: dict[str, Any], key: str, minimum: int, bgw_name: str) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise ValueError(f"BGW '{bgw_name}' field '{key}' must be an integer >= {minimum}.")
    return val


def _require_vni_list(data: dict[str, Any], key: str, bgw_name: str) -> list[int]:
    val = data.get(key)
    if not isinstance(val, list):
        raise ValueError(f"BGW '{bgw_name}' field '{key}' must be a list of integer VNIs.")
    vnis: list[int] = []
    for v in val:
        if isinstance(v, bool) or not isinstance(v, int) or v < 1 or v > 16777215:
            raise ValueError(f"BGW '{bgw_name}' field '{key}' contains invalid VNI '{v}' (must be 1..16777215).")
        vnis.append(v)
    return sorted(set(vnis))


def check_bgw_health(data: dict[str, Any]) -> dict[str, Any]:
    """Run fail-closed health and consistency checks across Multi-Site BGWs."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "EUROFORGE-EVPN-MULTISITE")).strip() or "EUROFORGE-EVPN-MULTISITE"
    raw_bgws = data.get("bgws")
    if not isinstance(raw_bgws, list) or not raw_bgws:
        raise ValueError("Field 'bgws' must be a non-empty list of BGW objects.")

    findings: list[dict[str, Any]] = []
    bgw_reports: list[dict[str, Any]] = []
    recommended_commands: list[str] = []

    def _add_cmd(cmd: str) -> None:
        if cmd not in recommended_commands:
            recommended_commands.append(cmd)

    seen_bgws: set[str] = set()
    seen_pips: dict[str, str] = {}
    parsed_bgws: list[dict[str, Any]] = []
    insufficient_evidence = False

    for idx, entry in enumerate(raw_bgws):
        if not isinstance(entry, dict):
            raise ValueError(f"bgws[{idx}] must be an object.")
        bgw_name = _require_nonempty_str(entry, "bgw_name")
        if bgw_name in seen_bgws:
            raise ValueError(f"Contradictory topology: duplicate bgw_name '{bgw_name}'.")
        seen_bgws.add(bgw_name)

        site_name = _require_nonempty_str(entry, "site_name")
        site_id = _require_int_range(entry, "site_id", 1, bgw_name)

        # Check for missing/unknown operational evidence fields first
        evidence_fields = (
            "multisite_loopback_ip",
            "pip_ip",
            "nve_multisite_interface_up",
            "fabric_evpn_peers_up",
            "fabric_evpn_peers_expected",
            "dci_tracking_links_up",
            "dci_tracking_links_total",
            "fabric_tracking_links_up",
            "fabric_tracking_links_total",
            "delay_restore_timer_sec",
            "bum_replication_mode",
            "extended_l2vnis",
            "extended_l3vnis",
            "dci_evpn_sessions",
        )
        missing_here = [f for f in evidence_fields if _is_missing_evidence(entry.get(f))]
        if missing_here:
            insufficient_evidence = True
            findings.append(
                {
                    "severity": "INSUFFICIENT_EVIDENCE",
                    "bgw_name": bgw_name,
                    "code": "MISSING_OR_UNKNOWN_EVIDENCE",
                    "detail": f"BGW '{bgw_name}' is missing or has 'unknown' evidence for: {missing_here}.",
                }
            )
            bgw_reports.append(
                {
                    "bgw_name": bgw_name,
                    "site_name": site_name,
                    "site_id": site_id,
                    "node_status": "INSUFFICIENT_EVIDENCE",
                    "missing_fields": missing_here,
                }
            )
            _add_cmd(f"show nve multisite dci-links  ! verify on {bgw_name}")
            _add_cmd(f"show bgp l2vpn evpn summary  ! verify on {bgw_name}")
            continue

        vip_ip = _require_ipv4(entry, "multisite_loopback_ip", bgw_name)
        pip_ip = _require_ipv4(entry, "pip_ip", bgw_name)
        if pip_ip == vip_ip:
            raise ValueError(f"Contradictory config on '{bgw_name}': pip_ip ({pip_ip}) cannot equal multisite_loopback_ip.")
        if pip_ip in seen_pips:
            raise ValueError(
                f"Contradictory config: duplicate pip_ip '{pip_ip}' shared by '{seen_pips[pip_ip]}' and '{bgw_name}'."
            )
        seen_pips[pip_ip] = bgw_name

        nve_up = entry["nve_multisite_interface_up"]
        if not isinstance(nve_up, bool):
            raise ValueError(f"BGW '{bgw_name}' field 'nve_multisite_interface_up' must be boolean or 'unknown'.")

        fab_up = _require_int_range(entry, "fabric_evpn_peers_up", 0, bgw_name)
        fab_exp = _require_int_range(entry, "fabric_evpn_peers_expected", 1, bgw_name)
        if fab_up > fab_exp:
            raise ValueError(
                f"Contradictory metrics on '{bgw_name}': fabric_evpn_peers_up ({fab_up}) > fabric_evpn_peers_expected ({fab_exp})."
            )

        dci_trk_up = _require_int_range(entry, "dci_tracking_links_up", 0, bgw_name)
        dci_trk_tot = _require_int_range(entry, "dci_tracking_links_total", 1, bgw_name)
        if dci_trk_up > dci_trk_tot:
            raise ValueError(
                f"Contradictory metrics on '{bgw_name}': dci_tracking_links_up ({dci_trk_up}) > total ({dci_trk_tot})."
            )

        fab_trk_up = _require_int_range(entry, "fabric_tracking_links_up", 0, bgw_name)
        fab_trk_tot = _require_int_range(entry, "fabric_tracking_links_total", 1, bgw_name)
        if fab_trk_up > fab_trk_tot:
            raise ValueError(
                f"Contradictory metrics on '{bgw_name}': fabric_tracking_links_up ({fab_trk_up}) > total ({fab_trk_tot})."
            )

        delay_restore = _require_int_range(entry, "delay_restore_timer_sec", 0, bgw_name)

        bum_mode = str(entry["bum_replication_mode"]).strip().lower()
        if bum_mode not in VALID_BUM_MODES:
            raise ValueError(
                f"BGW '{bgw_name}' field 'bum_replication_mode' must be one of {sorted(VALID_BUM_MODES)}."
            )

        l2vnis = _require_vni_list(entry, "extended_l2vnis", bgw_name)
        l3vnis = _require_vni_list(entry, "extended_l3vnis", bgw_name)

        raw_sessions = entry["dci_evpn_sessions"]
        if not isinstance(raw_sessions, list) or not raw_sessions:
            raise ValueError(f"BGW '{bgw_name}' field 'dci_evpn_sessions' must be a non-empty list.")

        sessions: list[dict[str, Any]] = []
        session_unknown = False
        for s_idx, sess in enumerate(raw_sessions):
            if not isinstance(sess, dict):
                raise ValueError(f"BGW '{bgw_name}' dci_evpn_sessions[{s_idx}] must be an object.")
            peer_bgw = _require_nonempty_str(sess, "peer_bgw")
            peer_site_id = _require_int_range(sess, "peer_site_id", 1, bgw_name)
            if peer_site_id == site_id:
                raise ValueError(
                    f"Contradictory DCI EVPN session on '{bgw_name}': peer_site_id ({peer_site_id}) equals local site_id."
                )
            raw_state = sess.get("state")
            if _is_missing_evidence(raw_state):
                session_unknown = True
                sessions.append(
                    {
                        "peer_bgw": peer_bgw,
                        "peer_site_id": peer_site_id,
                        "state": "unknown",
                    }
                )
                continue
            state_norm = str(raw_state).strip().lower()
            if state_norm not in VALID_BGP_STATES:
                raise ValueError(f"BGW '{bgw_name}' session '{peer_bgw}' has invalid BGP state '{raw_state}'.")
            rx_pfx = _require_int_range(sess, "prefixes_received", 0, bgw_name)
            tx_pfx = _require_int_range(sess, "prefixes_advertised", 0, bgw_name)
            sessions.append(
                {
                    "peer_bgw": peer_bgw,
                    "peer_site_id": peer_site_id,
                    "state": state_norm.capitalize(),
                    "prefixes_received": rx_pfx,
                    "prefixes_advertised": tx_pfx,
                }
            )

        node_findings: list[dict[str, Any]] = []
        if session_unknown:
            insufficient_evidence = True
            node_findings.append(
                {
                    "severity": "INSUFFICIENT_EVIDENCE",
                    "bgw_name": bgw_name,
                    "code": "DCI_EVPN_SESSION_STATE_UNKNOWN",
                    "detail": f"BGW '{bgw_name}' has DCI EVPN session(s) in 'unknown' state.",
                }
            )
            _add_cmd(f"show bgp l2vpn evpn summary  ! inspect DCI peers on {bgw_name}")

        if not nve_up:
            node_findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": bgw_name,
                    "code": "NVE_MULTISITE_INTERFACE_DOWN",
                    "detail": f"BGW '{bgw_name}' NVE multisite border-gateway interface is down.",
                }
            )
            _add_cmd(f"show nve interface nve 1 detail  ! check multisite state on {bgw_name}")

        if fab_up == 0:
            node_findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": bgw_name,
                    "code": "FABRIC_EVPN_ALL_PEERS_DOWN",
                    "detail": f"BGW '{bgw_name}' has 0/{fab_exp} fabric-side EVPN peers up.",
                }
            )
            _add_cmd(f"show bgp l2vpn evpn summary  ! check fabric RR sessions on {bgw_name}")
        elif fab_up < fab_exp:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "FABRIC_EVPN_PARTIAL_DEGRADATION",
                    "detail": f"BGW '{bgw_name}' has {fab_up}/{fab_exp} fabric-side EVPN peers up.",
                }
            )

        if dci_trk_up == 0:
            node_findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": bgw_name,
                    "code": "DCI_TRACKING_ALL_LINKS_DOWN",
                    "detail": f"BGW '{bgw_name}' has 0/{dci_trk_tot} DCI tracking links up.",
                }
            )
            _add_cmd(f"show nve multisite dci-links  ! verify DCI tracking on {bgw_name}")
        elif dci_trk_up < dci_trk_tot:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "DCI_TRACKING_PARTIAL_DEGRADATION",
                    "detail": f"BGW '{bgw_name}' has {dci_trk_up}/{dci_trk_tot} DCI tracking links up.",
                }
            )
            _add_cmd(f"show nve multisite dci-links  ! inspect degraded link on {bgw_name}")

        if fab_trk_up == 0:
            node_findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": bgw_name,
                    "code": "FABRIC_TRACKING_ALL_LINKS_DOWN",
                    "detail": f"BGW '{bgw_name}' has 0/{fab_trk_tot} fabric tracking links up.",
                }
            )
            _add_cmd(f"show nve multisite fabric-links  ! verify fabric tracking on {bgw_name}")
        elif fab_trk_up < fab_trk_tot:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "FABRIC_TRACKING_PARTIAL_DEGRADATION",
                    "detail": f"BGW '{bgw_name}' has {fab_trk_up}/{fab_trk_tot} fabric tracking links up.",
                }
            )

        for sess in sessions:
            if sess["state"] == "unknown":
                continue
            if sess["state"] != "Established":
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "DCI_EVPN_SESSION_NOT_ESTABLISHED",
                        "detail": (
                            f"BGW '{bgw_name}' DCI EVPN session to '{sess['peer_bgw']}' (Site {sess['peer_site_id']}) "
                            f"is in state '{sess['state']}'."
                        ),
                    }
                )
                _add_cmd(f"show bgp l2vpn evpn neighbors  ! check {sess['peer_bgw']} on {bgw_name}")
            elif sess["prefixes_received"] == 0:
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "DCI_EVPN_ZERO_PREFIXES_RECEIVED",
                        "detail": (
                            f"BGW '{bgw_name}' receives 0 EVPN prefixes from Established DCI peer '{sess['peer_bgw']}'."
                        ),
                    }
                )
                _add_cmd(f"show bgp l2vpn evpn summary  ! inspect route-target/policy with {sess['peer_bgw']}")

        if delay_restore < 60:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "DELAY_RESTORE_TIMER_AGGRESSIVE",
                    "detail": (
                        f"BGW '{bgw_name}' delay-restore timer is {delay_restore}s (< 60s), risking premature Anycast VIP "
                        "advertisement before BGP EVPN table convergence on reload."
                    ),
                }
            )

        findings.extend(node_findings)
        node_status = "PASS"
        if any(f["severity"] == "INSUFFICIENT_EVIDENCE" for f in node_findings):
            node_status = "INSUFFICIENT_EVIDENCE"
        elif any(f["severity"] == "FAIL" for f in node_findings):
            node_status = "FAIL"
        elif any(f["severity"] == "WARN" for f in node_findings):
            node_status = "WARN"

        parsed_obj = {
            "bgw_name": bgw_name,
            "site_name": site_name,
            "site_id": site_id,
            "multisite_loopback_ip": vip_ip,
            "pip_ip": pip_ip,
            "bum_replication_mode": bum_mode,
            "extended_l2vnis": l2vnis,
            "extended_l3vnis": l3vnis,
        }
        parsed_bgws.append(parsed_obj)
        bgw_reports.append(
            {
                "bgw_name": bgw_name,
                "site_name": site_name,
                "site_id": site_id,
                "multisite_loopback_ip": vip_ip,
                "pip_ip": pip_ip,
                "nve_multisite_interface_up": nve_up,
                "fabric_evpn_peers": f"{fab_up}/{fab_exp}",
                "dci_tracking_links": f"{dci_trk_up}/{dci_trk_tot}",
                "fabric_tracking_links": f"{fab_trk_up}/{fab_trk_tot}",
                "delay_restore_timer_sec": delay_restore,
                "bum_replication_mode": bum_mode,
                "dci_evpn_sessions": sessions,
                "node_status": node_status,
            }
        )

    # Cross-BGW consistency checks across parsed BGWs
    by_site: dict[str, list[dict[str, Any]]] = {}
    site_name_by_id: dict[int, set[str]] = {}
    for b in parsed_bgws:
        by_site.setdefault(b["site_name"], []).append(b)
        site_name_by_id.setdefault(b["site_id"], set()).add(b["site_name"])

    for sid, snames in sorted(site_name_by_id.items()):
        if len(snames) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": "FABRIC-WIDE",
                    "code": "DUPLICATE_SITE_ID_ACROSS_SITES",
                    "detail": f"EVPN site_id {sid} is reused across distinct sites {sorted(snames)}.",
                }
            )

    for sname, group in sorted(by_site.items()):
        sids = sorted({b["site_id"] for b in group})
        if len(sids) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": sname,
                    "code": "SITE_ID_MISMATCH_IN_SITE",
                    "detail": f"Site '{sname}' BGWs disagree on evpn multisite site-id: {sids}.",
                }
            )
        vips = sorted({b["multisite_loopback_ip"] for b in group})
        if len(vips) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": sname,
                    "code": "ANYCAST_VIP_MISMATCH",
                    "detail": f"Site '{sname}' BGWs disagree on Anycast Multi-Site VIP: {vips}.",
                }
            )
            _add_cmd(f"show nve interface nve 1 detail  ! verify Anycast VIP parity in {sname}")
        l2_sets = {tuple(b["extended_l2vnis"]) for b in group}
        l3_sets = {tuple(b["extended_l3vnis"]) for b in group}
        if len(l2_sets) > 1 or len(l3_sets) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": sname,
                    "code": "SITE_VNI_EXTENSION_ASYMMETRY",
                    "detail": f"BGWs in site '{sname}' do not extend identical multisite L2/L3 VNIs.",
                }
            )
            _add_cmd(f"show nve vni  ! compare multisite VNI extensions across {sname} BGWs")

    bum_modes = sorted({b["bum_replication_mode"] for b in parsed_bgws})
    if len(bum_modes) > 1:
        findings.append(
            {
                "severity": "FAIL",
                "bgw_name": "FABRIC-WIDE",
                "code": "BUM_REPLICATION_MODE_MISMATCH",
                "detail": f"BGWs use mismatched BUM replication modes across sites: {bum_modes}.",
            }
        )

    if insufficient_evidence:
        status = "INSUFFICIENT_EVIDENCE"
    elif any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-bgw-health",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "bgw_count": len(raw_bgws),
        "bgws": bgw_reports,
        "findings": findings,
        "recommended_commands": recommended_commands,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site EVPN Border Gateway (BGW) Health Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON BGW health snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_bgw_health(data)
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
