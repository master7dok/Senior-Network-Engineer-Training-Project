#!/usr/bin/env python3
"""Offline Multi-Site Anycast/vPC BGW Fabric & DCI Tracking Evaluator.

Models EuroForge Anycast/vPC Border Gateways (e.g., ALPHA-BGW-01/02 at
DC-ALPHA Site 100) using `fabric_tracking_up`, `dci_tracking_up`,
`peer_bgw_up`, `dci_advertise_pip`, and optional configuration flags
(`fabric_tracking_configured`, `dci_tracking_configured`, `vpc_enabled`,
`vpc_peer_link_up`, `delay_restore_sec`).

Distinguishes clean route withdrawal from split-brain / silent blackhole
risks and applies explicit conditional behavior when optional config fields
are omitted or unverified.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")


def _is_unknown(val: Any) -> bool:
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


def _require_int(data: dict[str, Any], key: str, minimum: int) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int) or val < minimum:
        raise ValueError(f"Field '{key}' must be an integer >= {minimum}.")
    return val


def _parse_required_bool_or_unknown(data: dict[str, Any], key: str, bgw_name: str) -> bool | None:
    if key not in data or _is_unknown(data.get(key)):
        return None
    val = data[key]
    if not isinstance(val, bool):
        raise ValueError(f"BGW '{bgw_name}' field '{key}' must be a boolean or 'unknown'.")
    return val


def _parse_optional_bool(data: dict[str, Any], key: str, bgw_name: str) -> bool | None:
    if key not in data or _is_unknown(data.get(key)):
        return None
    val = data[key]
    if not isinstance(val, bool):
        raise ValueError(f"BGW '{bgw_name}' optional field '{key}' must be a boolean when provided.")
    return val


def evaluate_bgw_tracking(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate Anycast/vPC BGW tracking state, route withdrawal, and blackhole risk."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    site_name = _require_nonempty_str(data, "site_name")
    site_id = _require_int(data, "site_id", 1)
    remote_sites = data.get("remote_sites", ["DC-BETA (Site 200)", "DR-GAMMA (Site 300)"])
    if not isinstance(remote_sites, list) or any(not isinstance(s, str) or not s.strip() for s in remote_sites):
        raise ValueError("Field 'remote_sites' must be a list of non-empty site strings.")

    raw_bgws = data.get("bgws")
    if not isinstance(raw_bgws, list) or not raw_bgws:
        raise ValueError("Field 'bgws' must be a non-empty list of BGW tracking objects.")

    seen_names: set[str] = set()
    findings: list[dict[str, Any]] = []
    bgw_results: list[dict[str, Any]] = []
    insufficient_evidence = False
    parsed_nodes: list[dict[str, Any]] = []

    for idx, entry in enumerate(raw_bgws):
        if not isinstance(entry, dict):
            raise ValueError(f"bgws[{idx}] must be an object.")
        bgw_name = _require_nonempty_str(entry, "bgw_name")
        if bgw_name in seen_names:
            raise ValueError(f"Contradictory topology: duplicate bgw_name '{bgw_name}'.")
        seen_names.add(bgw_name)

        fab_up = _parse_required_bool_or_unknown(entry, "fabric_tracking_up", bgw_name)
        dci_up = _parse_required_bool_or_unknown(entry, "dci_tracking_up", bgw_name)
        peer_up = _parse_required_bool_or_unknown(entry, "peer_bgw_up", bgw_name)
        adv_pip = _parse_required_bool_or_unknown(entry, "dci_advertise_pip", bgw_name)

        missing_core = [
            k
            for k, v in (
                ("fabric_tracking_up", fab_up),
                ("dci_tracking_up", dci_up),
                ("peer_bgw_up", peer_up),
                ("dci_advertise_pip", adv_pip),
            )
            if v is None
        ]
        if missing_core:
            insufficient_evidence = True
            findings.append(
                {
                    "severity": "INSUFFICIENT_EVIDENCE",
                    "bgw_name": bgw_name,
                    "code": "MISSING_CORE_TRACKING_TELEMETRY",
                    "detail": f"BGW '{bgw_name}' lacks deterministic core state for: {missing_core}.",
                }
            )
            bgw_results.append(
                {
                    "bgw_name": bgw_name,
                    "node_status": "INSUFFICIENT_EVIDENCE",
                    "missing_core_fields": missing_core,
                    "route_withdrawal_state": "INDETERMINATE",
                    "blackhole_risk": "INDETERMINATE",
                }
            )
            continue

        fab_cfg = _parse_optional_bool(entry, "fabric_tracking_configured", bgw_name)
        dci_cfg = _parse_optional_bool(entry, "dci_tracking_configured", bgw_name)
        vpc_enabled = _parse_optional_bool(entry, "vpc_enabled", bgw_name)
        vpc_peer_link_up = _parse_optional_bool(entry, "vpc_peer_link_up", bgw_name)

        if vpc_enabled is False and vpc_peer_link_up is not None:
            raise ValueError(
                f"Contradictory config on '{bgw_name}': 'vpc_peer_link_up' cannot be set when 'vpc_enabled' is false."
            )

        delay_restore: int | None = None
        if "delay_restore_sec" in entry and not _is_unknown(entry.get("delay_restore_sec")):
            delay_restore = _require_int(entry, "delay_restore_sec", 0)

        missing_optional: list[str] = []
        node_findings: list[dict[str, Any]] = []
        withdrawal_actions: list[str] = []
        blackhole_risk = "NONE"

        def _escalate_risk(level: str) -> None:
            nonlocal blackhole_risk
            order = {"NONE": 0, "LOW": 1, "MEDIUM": 2, "HIGH": 3, "CRITICAL": 4}
            if order[level] > order[blackhole_risk]:
                blackhole_risk = level

        # Conditional behavior for missing config fields
        if fab_cfg is None:
            missing_optional.append("fabric_tracking_configured")
            if fab_up:
                _escalate_risk("MEDIUM")
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "CONDITIONAL_FABRIC_TRACKING_UNVERIFIED",
                        "detail": (
                            f"BGW '{bgw_name}' omits 'fabric_tracking_configured'; while fabric_tracking_up=true now, "
                            "withdrawal on future fabric-link loss cannot be guaranteed."
                        ),
                    }
                )
            else:
                _escalate_risk("HIGH")
                withdrawal_actions.append("FABRIC_WITHDRAWAL_INDETERMINATE")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "CONDITIONAL_FABRIC_TRACKING_UNVERIFIED",
                        "detail": (
                            f"BGW '{bgw_name}' has fabric_tracking_up=false and 'fabric_tracking_configured' is missing; "
                            "cannot verify Anycast VIP withdrawal -> treat as active blackhole risk."
                        ),
                    }
                )
        elif not fab_up:
            if fab_cfg:
                withdrawal_actions.append("ANYCAST_VIP_WITHDRAWN_BY_FABRIC_TRACKING")
                _escalate_risk("LOW")
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "CLEAN_FABRIC_TRACKING_WITHDRAWAL",
                        "detail": (
                            f"BGW '{bgw_name}' lost fabric tracking and cleanly withdrew Anycast Multi-Site VIP; "
                            "redundancy degraded."
                        ),
                    }
                )
            else:
                withdrawal_actions.append("FAILED_TO_WITHDRAW_ANYCAST_VIP")
                _escalate_risk("CRITICAL")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "FABRIC_ISOLATION_ANYCAST_BLACKHOLE",
                        "detail": (
                            f"BGW '{bgw_name}' has fabric_tracking_up=false with fabric_tracking_configured=false; "
                            "BGW continues advertising Anycast VIP to DCI despite zero local fabric reachability."
                        ),
                    }
                )

        if dci_cfg is None:
            missing_optional.append("dci_tracking_configured")
            if dci_up:
                _escalate_risk("MEDIUM")
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "CONDITIONAL_DCI_TRACKING_UNVERIFIED",
                        "detail": (
                            f"BGW '{bgw_name}' omits 'dci_tracking_configured'; while dci_tracking_up=true now, "
                            "egress blackhole prevention on DCI loss is unverified."
                        ),
                    }
                )
            else:
                _escalate_risk("HIGH")
                withdrawal_actions.append("DCI_WITHDRAWAL_INDETERMINATE")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "CONDITIONAL_DCI_TRACKING_UNVERIFIED",
                        "detail": (
                            f"BGW '{bgw_name}' has dci_tracking_up=false and 'dci_tracking_configured' is missing; "
                            "cannot confirm local fabric route withdrawal -> egress blackhole risk."
                        ),
                    }
                )
        elif not dci_up:
            if dci_cfg:
                withdrawal_actions.append("MULTISITE_DISABLED_BY_DCI_TRACKING")
                _escalate_risk("LOW")
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "CLEAN_DCI_TRACKING_WITHDRAWAL",
                        "detail": (
                            f"BGW '{bgw_name}' lost DCI tracking and cleanly disabled NVE multisite forwarding; "
                            "redundancy degraded."
                        ),
                    }
                )
            else:
                withdrawal_actions.append("FAILED_TO_WITHDRAW_DCI_ROUTES")
                _escalate_risk("CRITICAL")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "DCI_ISOLATION_EGRESS_BLACKHOLE",
                        "detail": (
                            f"BGW '{bgw_name}' has dci_tracking_up=false with dci_tracking_configured=false; "
                            "local spines continue hashing cross-site traffic to a DCI-isolated BGW."
                        ),
                    }
                )

        # vPC conditional checks
        if vpc_enabled is None:
            missing_optional.append("vpc_enabled")
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "CONDITIONAL_VPC_ROLE_UNVERIFIED",
                    "detail": f"BGW '{bgw_name}' omits 'vpc_enabled'; cannot verify vPC peer-link split-brain safeguards.",
                }
            )
        elif vpc_enabled:
            if vpc_peer_link_up is None:
                missing_optional.append("vpc_peer_link_up")
                _escalate_risk("HIGH")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "CONDITIONAL_VPC_PEER_LINK_UNVERIFIED",
                        "detail": f"BGW '{bgw_name}' has vpc_enabled=true but 'vpc_peer_link_up' is missing/unknown.",
                    }
                )
            elif not vpc_peer_link_up:
                _escalate_risk("CRITICAL")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "VPC_PEER_LINK_DOWN_SPLIT_BRAIN",
                        "detail": (
                            f"BGW '{bgw_name}' reports vPC peer-link down while operating as an Anycast BGW, "
                            "causing split-brain orphan-port/ARP/MAC blackholing."
                        ),
                    }
                )

        if delay_restore is None:
            missing_optional.append("delay_restore_sec")
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "CONDITIONAL_DELAY_RESTORE_UNVERIFIED",
                    "detail": f"BGW '{bgw_name}' omits 'delay_restore_sec'; reload VIP convergence delay is unverified.",
                }
            )
        elif delay_restore < 60:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "AGGRESSIVE_DELAY_RESTORE",
                    "detail": f"BGW '{bgw_name}' delay_restore_sec={delay_restore}s (<60s) risks transient blackhole on boot.",
                }
            )

        # dci_advertise_pip risk
        if not adv_pip:
            if not fab_up or not dci_up or (vpc_enabled and vpc_peer_link_up is False):
                _escalate_risk("HIGH")
                node_findings.append(
                    {
                        "severity": "FAIL",
                        "bgw_name": bgw_name,
                        "code": "TYPE5_ANYCAST_RETURN_BLACKHOLE_RISK",
                        "detail": (
                            f"BGW '{bgw_name}' has dci_advertise_pip=false during degraded tracking/vPC state; "
                            "L3 Type-5 routes share Anycast VIP instead of per-BGW PIP, risking asymmetric blackholing."
                        ),
                    }
                )
            else:
                _escalate_risk("LOW")
                node_findings.append(
                    {
                        "severity": "WARN",
                        "bgw_name": bgw_name,
                        "code": "DCI_ADVERTISE_PIP_DISABLED",
                        "detail": (
                            f"BGW '{bgw_name}' has dci_advertise_pip=false; Type-5 routes share Anycast VIP rather "
                            "than unique PIPs, reducing L3 isolation granularity."
                        ),
                    }
                )

        if not peer_up and fab_up and dci_up:
            node_findings.append(
                {
                    "severity": "WARN",
                    "bgw_name": bgw_name,
                    "code": "PEER_BGW_DOWN_SINGLE_HOMED",
                    "detail": f"BGW '{bgw_name}' reports peer_bgw_up=false; site operates on a single BGW without N-1 redundancy.",
                }
            )
        elif not peer_up and (not fab_up or not dci_up):
            _escalate_risk("CRITICAL")
            node_findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": bgw_name,
                    "code": "TOTAL_SITE_CONNECTIVITY_LOSS",
                    "detail": f"BGW '{bgw_name}' has lost tracking while peer_bgw_up=false -> complete site isolation.",
                }
            )

        if not withdrawal_actions:
            withdrawal_state = "ACTIVE_ADVERTISING"
        else:
            withdrawal_state = ",".join(withdrawal_actions)

        node_status = "PASS"
        if any(f["severity"] == "FAIL" for f in node_findings):
            node_status = "FAIL"
        elif any(f["severity"] == "WARN" for f in node_findings):
            node_status = "WARN"

        findings.extend(node_findings)
        parsed_nodes.append(
            {
                "bgw_name": bgw_name,
                "fab_up": fab_up,
                "dci_up": dci_up,
                "peer_up": peer_up,
                "adv_pip": adv_pip,
            }
        )
        bgw_results.append(
            {
                "bgw_name": bgw_name,
                "fabric_tracking_up": fab_up,
                "dci_tracking_up": dci_up,
                "peer_bgw_up": peer_up,
                "dci_advertise_pip": adv_pip,
                "config_completeness": "COMPLETE" if not missing_optional else "PARTIAL",
                "missing_optional_config_fields": missing_optional,
                "route_withdrawal_state": withdrawal_state,
                "blackhole_risk": blackhole_risk,
                "node_status": node_status,
            }
        )

    # Site-pair interaction checks (only when >= 2 deterministic nodes are evaluated)
    if len(parsed_nodes) >= 2:
        if all(not n["fab_up"] for n in parsed_nodes):
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": site_name,
                    "code": "SITE_TOTAL_FABRIC_ISOLATION",
                    "detail": f"All BGWs in {site_name} (Site {site_id}) lost fabric tracking.",
                }
            )
        if all(not n["dci_up"] for n in parsed_nodes):
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": site_name,
                    "code": "SITE_TOTAL_DCI_ISOLATION",
                    "detail": f"All BGWs in {site_name} (Site {site_id}) lost DCI tracking.",
                }
            )
        has_fab_only = any(n["fab_up"] and not n["dci_up"] for n in parsed_nodes)
        has_dci_only = any(not n["fab_up"] and n["dci_up"] for n in parsed_nodes)
        has_healthy_bridge = any(n["fab_up"] and n["dci_up"] for n in parsed_nodes)
        if has_fab_only and has_dci_only and not has_healthy_bridge:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": site_name,
                    "code": "SPLIT_BRAIN_CROSS_ISOLATION",
                    "detail": (
                        f"Split-brain cross-isolation in {site_name}: one BGW reaches only local fabric while the "
                        "partner reaches only DCI, leaving zero end-to-end transit paths."
                    ),
                }
            )
        if len({n["adv_pip"] for n in parsed_nodes}) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": site_name,
                    "code": "DCI_ADVERTISE_PIP_ASYMMETRY",
                    "detail": f"BGWs in {site_name} disagree on 'dci_advertise_pip' setting.",
                }
            )
        if len({n["peer_up"] for n in parsed_nodes}) > 1:
            findings.append(
                {
                    "severity": "FAIL",
                    "bgw_name": site_name,
                    "code": "ASYMMETRIC_PEER_BGW_VISIBILITY",
                    "detail": f"BGWs in {site_name} report asymmetric 'peer_bgw_up' visibility (split-brain indicator).",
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
        "tool": "multisite-fabric-tracking",
        "simulated_evidence": True,
        "device_tested": 0,
        "site_name": site_name,
        "site_id": site_id,
        "remote_sites": remote_sites,
        "status": status,
        "bgws": bgw_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site Anycast/vPC BGW Tracking & Split-Brain Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON BGW tracking input")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_bgw_tracking(data)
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
