#!/usr/bin/env python3
"""Offline Cisco ACI Bridge Domain & Subnet Scope Auditor.

Audits Cisco ACI fvBD forwarding flags and fvSubnet scopes:
  - BD flags: unicastRouting, unkMacUcastAct (proxy/flood), arpFlood, limitIpLearnToSubnet
  - fvSubnet scopes: private, public, shared (including mutual exclusion of private+public)
  - Detects overlapping CIDRs within the same VRF and across shared-service VRFs
  - Detects disabled unicastRouting when fvSubnet gateways are configured
  - Detects proxy unknown-unicast without unicastRouting
  - Detects L3Out-attached BDs whose subnets lack 'public' scope
  - Detects shared-service leak gaps (expected cross-VRF shared subnets missing 'shared')
  - Flags unbounded IP learning (limitIpLearnToSubnet=false) and null telemetry

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_SCOPES = {"private", "public", "shared"}
VALID_UNK_UCAST = {"proxy", "flood"}


def _require_non_empty_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _optional_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _optional_str(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _require_non_empty_str(value, context)


def _parse_subnet(raw: Any, context: str) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raise ValueError(f"{context} must be a JSON object.")
    ip_text = _require_non_empty_str(raw.get("ip"), f"{context}.ip")
    try:
        iface = ipaddress.ip_interface(ip_text)
    except ValueError as exc:
        raise ValueError(f"Invalid fvSubnet '{ip_text}' in {context}: {exc}") from exc
    if iface.network.prefixlen < 31 and (iface.ip == iface.network.network_address or iface.ip == iface.network.broadcast_address):
        raise ValueError(f"fvSubnet '{ip_text}' in {context} must use a host/gateway IP, not network/broadcast.")

    raw_scope = raw.get("scope")
    if raw_scope is None:
        scopes: list[str] | None = None
    elif isinstance(raw_scope, str):
        scopes = sorted({s.strip().lower() for s in raw_scope.split(",") if s.strip()})
    elif isinstance(raw_scope, list):
        scopes = sorted({_require_non_empty_str(s, f"{context}.scope").lower() for s in raw_scope})
    else:
        raise ValueError(f"{context}.scope must be an array, string, or null.")

    if scopes is not None:
        if not scopes or any(s not in VALID_SCOPES for s in scopes):
            raise ValueError(f"{context}.scope has invalid values {scopes}; expected subset of {sorted(VALID_SCOPES)}.")

    return {
        "ip": str(iface),
        "network": iface.network,
        "cidr": str(iface.network),
        "scope": scopes,
    }


def audit_bd_subnets(data: dict[str, Any]) -> dict[str, Any]:
    """Audit all Bridge Domains, subnets, forwarding flags, overlaps, and shared-service leaks."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")
    raw_bds = data.get("bridge_domains")
    if not isinstance(raw_bds, list) or not raw_bds:
        raise ValueError("'bridge_domains' must be a non-empty JSON array.")

    bds: list[dict[str, Any]] = []
    seen_bd_keys: set[tuple[str, str]] = set()
    for idx, raw in enumerate(raw_bds):
        if not isinstance(raw, dict):
            raise ValueError(f"bridge_domains[{idx}] must be a JSON object.")
        tenant = _require_non_empty_str(raw.get("tenant"), f"bridge_domains[{idx}].tenant")
        name = _require_non_empty_str(raw.get("name"), f"bridge_domains[{idx}].name")
        if (tenant, name) in seen_bd_keys:
            raise ValueError(f"Duplicate Bridge Domain '{tenant}/{name}'.")
        seen_bd_keys.add((tenant, name))

        vrf = _require_non_empty_str(raw.get("vrf"), f"bridge_domains[{tenant}/{name}].vrf")
        unicast_routing = _optional_bool(raw.get("unicastRouting"), f"bridge_domains[{tenant}/{name}].unicastRouting")
        unk_mac = _optional_str(raw.get("unkMacUcastAct"), f"bridge_domains[{tenant}/{name}].unkMacUcastAct")
        if unk_mac is not None:
            unk_mac = unk_mac.lower()
            if unk_mac not in VALID_UNK_UCAST:
                raise ValueError(f"bridge_domains[{tenant}/{name}].unkMacUcastAct must be 'proxy', 'flood', or null.")
        arp_flood = _optional_bool(raw.get("arpFlood"), f"bridge_domains[{tenant}/{name}].arpFlood")
        limit_ip = _optional_bool(raw.get("limitIpLearnToSubnet"), f"bridge_domains[{tenant}/{name}].limitIpLearnToSubnet")

        raw_l3outs = raw.get("associated_l3outs", [])
        if not isinstance(raw_l3outs, list):
            raise ValueError(f"bridge_domains[{tenant}/{name}].associated_l3outs must be a JSON array.")
        l3outs = [_require_non_empty_str(l3, f"{name}.associated_l3outs[{i}]") for i, l3 in enumerate(raw_l3outs)]

        raw_subs = raw.get("subnets", [])
        if raw_subs is None:
            subnets: list[dict[str, Any]] | None = None
        elif isinstance(raw_subs, list):
            subnets = [_parse_subnet(s, f"{tenant}/{name}.subnets[{s_idx}]") for s_idx, s in enumerate(raw_subs)]
        else:
            raise ValueError(f"bridge_domains[{tenant}/{name}].subnets must be a JSON array or null.")

        bds.append(
            {
                "tenant": tenant,
                "name": name,
                "bd_dn": f"{tenant}/{name}",
                "vrf": vrf,
                "unicastRouting": unicast_routing,
                "unkMacUcastAct": unk_mac,
                "arpFlood": arp_flood,
                "limitIpLearnToSubnet": limit_ip,
                "associated_l3outs": l3outs,
                "subnets": subnets,
            }
        )

    raw_expectations = data.get("shared_service_expectations", [])
    if not isinstance(raw_expectations, list):
        raise ValueError("'shared_service_expectations' must be a JSON array.")

    bd_index = {bd["bd_dn"]: bd for bd in bds}
    findings: list[dict[str, Any]] = []
    bd_results: list[dict[str, Any]] = []

    # Group subnets by VRF for overlap checking
    subnets_by_vrf: dict[str, list[tuple[dict[str, Any], dict[str, Any]]]] = defaultdict(list)
    shared_subnets: list[tuple[dict[str, Any], dict[str, Any]]] = []

    for bd in bds:
        bd_dn = bd["bd_dn"]
        bd_fails: list[str] = []
        bd_warns: list[str] = []
        bd_missing: list[str] = []

        if bd["unicastRouting"] is None:
            bd_missing.append("unicastRouting is null.")
        if bd["unkMacUcastAct"] is None:
            bd_missing.append("unkMacUcastAct is null.")
        if bd["arpFlood"] is None:
            bd_missing.append("arpFlood is null.")
        if bd["limitIpLearnToSubnet"] is None:
            bd_missing.append("limitIpLearnToSubnet is null.")
        if bd["subnets"] is None:
            bd_missing.append("subnets telemetry is null.")

        if bd["unicastRouting"] is False and bd["unkMacUcastAct"] == "proxy":
            msg = f"BD '{bd_dn}' sets unkMacUcastAct='proxy' while unicastRouting=false (proxy requires L3 routing/COOP awareness)."
            bd_fails.append(msg)
            findings.append({"severity": "FAIL", "type": "PROXY_WITHOUT_UNICAST_ROUTING", "bd": bd_dn, "message": msg})

        if bd["limitIpLearnToSubnet"] is False:
            msg = f"BD '{bd_dn}' has limitIpLearnToSubnet=false (risk of out-of-subnet / rogue IP endpoint learning)."
            bd_warns.append(msg)
            findings.append({"severity": "WARN", "type": "UNBOUNDED_IP_LEARNING", "bd": bd_dn, "message": msg})

        if bd["unicastRouting"] is True and bd["arpFlood"] is True:
            msg = f"BD '{bd_dn}' enables arpFlood=true on a routed BD (increases BUM traffic; disable unless silent/clustered hosts require it)."
            bd_warns.append(msg)
            findings.append({"severity": "WARN", "type": "ARP_FLOOD_ON_ROUTED_BD", "bd": bd_dn, "message": msg})

        if bd["subnets"] is not None:
            if bd["unicastRouting"] is False and len(bd["subnets"]) > 0:
                msg = (
                    f"BD '{bd_dn}' has unicastRouting=false while {len(bd['subnets'])} fvSubnet gateway(s) "
                    "are configured (gateways are inactive/not programmed)."
                )
                bd_fails.append(msg)
                findings.append({"severity": "FAIL", "type": "UNICAST_ROUTING_DISABLED_WITH_GATEWAY", "bd": bd_dn, "message": msg})

            has_public = False
            for sub in bd["subnets"]:
                subnets_by_vrf[bd["vrf"]].append((bd, sub))
                scopes = sub["scope"]
                if scopes is None:
                    bd_missing.append(f"Subnet '{sub['ip']}' scope is null.")
                    continue
                if "private" in scopes and "public" in scopes:
                    msg = f"Subnet '{sub['ip']}' in '{bd_dn}' combines mutually exclusive scopes 'private' and 'public'."
                    bd_fails.append(msg)
                    findings.append({"severity": "FAIL", "type": "CONTRADICTORY_SUBNET_SCOPE", "bd": bd_dn, "message": msg})
                if "public" in scopes:
                    has_public = True
                if "shared" in scopes:
                    shared_subnets.append((bd, sub))
                    if bd["unicastRouting"] is False:
                        msg = f"Shared subnet '{sub['ip']}' in '{bd_dn}' cannot leak across VRFs with unicastRouting=false."
                        bd_fails.append(msg)
                        findings.append({"severity": "FAIL", "type": "SHARED_SERVICE_LEAK_GAP", "bd": bd_dn, "message": msg})

            if bd["associated_l3outs"] and not has_public:
                msg = (
                    f"BD '{bd_dn}' is associated with L3Out(s) {bd['associated_l3outs']} "
                    "but has no subnet with 'public' scope (prefixes will not be advertised externally)."
                )
                bd_fails.append(msg)
                findings.append({"severity": "FAIL", "type": "L3OUT_WITH_PRIVATE_ONLY_SUBNET", "bd": bd_dn, "message": msg})

        if bd_fails:
            verdict = "FAIL"
        elif bd_missing:
            verdict = "INSUFFICIENT_EVIDENCE"
        elif bd_warns:
            verdict = "WARN"
        else:
            verdict = "PASS"

        bd_results.append(
            {
                "bd_dn": bd_dn,
                "vrf": bd["vrf"],
                "verdict": verdict,
                "failures": bd_fails,
                "warnings": bd_warns,
                "missing_evidence": bd_missing,
            }
        )

    # Check intra-VRF overlapping CIDRs
    overlap_count = 0
    for vrf_name, entries in sorted(subnets_by_vrf.items()):
        for i in range(len(entries)):
            bd_a, sub_a = entries[i]
            for j in range(i + 1, len(entries)):
                bd_b, sub_b = entries[j]
                if sub_a["network"].overlaps(sub_b["network"]):
                    overlap_count += 1
                    findings.append(
                        {
                            "severity": "FAIL",
                            "type": "OVERLAPPING_SUBNET_IN_VRF",
                            "vrf": vrf_name,
                            "message": (
                                f"Overlapping CIDRs in VRF '{vrf_name}': '{bd_a['bd_dn']}' ({sub_a['ip']}) "
                                f"overlaps '{bd_b['bd_dn']}' ({sub_b['ip']})."
                            ),
                        }
                    )

    # Check shared-subnet overlaps across distinct VRFs
    for i in range(len(shared_subnets)):
        bd_a, sub_a = shared_subnets[i]
        for j in range(i + 1, len(shared_subnets)):
            bd_b, sub_b = shared_subnets[j]
            if bd_a["vrf"] != bd_b["vrf"] and sub_a["network"].overlaps(sub_b["network"]):
                overlap_count += 1
                findings.append(
                    {
                        "severity": "FAIL",
                        "type": "SHARED_SUBNET_OVERLAP",
                        "message": (
                            f"Shared-service CIDR overlap across VRFs: '{bd_a['bd_dn']}' ({bd_a['vrf']}: {sub_a['ip']}) "
                            f"overlaps '{bd_b['bd_dn']}' ({bd_b['vrf']}: {sub_b['ip']})."
                        ),
                    }
                )

    # Check declared shared-service leak expectations
    shared_gap_count = 0
    for idx, exp in enumerate(raw_expectations):
        if not isinstance(exp, dict):
            raise ValueError(f"shared_service_expectations[{idx}] must be a JSON object.")
        provider_bd_dn = _require_non_empty_str(exp.get("provider_bd"), f"shared_service_expectations[{idx}].provider_bd")
        consumer_vrf = _require_non_empty_str(exp.get("consumer_vrf"), f"shared_service_expectations[{idx}].consumer_vrf")
        expected_cidr = _require_non_empty_str(exp.get("provider_cidr"), f"shared_service_expectations[{idx}].provider_cidr")
        try:
            exp_net = ipaddress.ip_network(expected_cidr, strict=True)
        except ValueError as exc:
            raise ValueError(f"Invalid provider_cidr '{expected_cidr}' in shared_service_expectations[{idx}]: {exc}") from exc

        prov_bd = bd_index.get(provider_bd_dn)
        if prov_bd is None:
            shared_gap_count += 1
            findings.append(
                {
                    "severity": "FAIL",
                    "type": "SHARED_SERVICE_LEAK_GAP",
                    "message": f"Shared-service expectation for consumer VRF '{consumer_vrf}' references missing BD '{provider_bd_dn}'.",
                }
            )
            continue
        if prov_bd["subnets"] is None:
            findings.append(
                {
                    "severity": "WARN",
                    "type": "INSUFFICIENT_EVIDENCE",
                    "message": f"Cannot verify shared-service leak from '{provider_bd_dn}' to '{consumer_vrf}': subnets=null.",
                }
            )
            continue
        matched = [s for s in prov_bd["subnets"] if s["network"] == exp_net]
        if not matched:
            shared_gap_count += 1
            findings.append(
                {
                    "severity": "FAIL",
                    "type": "SHARED_SERVICE_LEAK_GAP",
                    "message": f"Provider BD '{provider_bd_dn}' lacks expected shared subnet '{exp_net}' for consumer VRF '{consumer_vrf}'.",
                }
            )
        else:
            sub = matched[0]
            if sub["scope"] is None:
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "INSUFFICIENT_EVIDENCE",
                        "message": f"Provider subnet '{sub['ip']}' on '{provider_bd_dn}' has scope=null.",
                    }
                )
            elif "shared" not in sub["scope"]:
                shared_gap_count += 1
                findings.append(
                    {
                        "severity": "FAIL",
                        "type": "SHARED_SERVICE_LEAK_GAP",
                        "message": (
                            f"Shared-service leak gap: '{provider_bd_dn}' subnet '{sub['ip']}' has scope {sub['scope']} "
                            f"and is missing 'shared' needed to leak into '{consumer_vrf}'."
                        ),
                    }
                )

    has_fail = any(f["severity"] == "FAIL" for f in findings)
    has_warn = any(f["severity"] == "WARN" for f in findings) or any(r["verdict"] == "INSUFFICIENT_EVIDENCE" for r in bd_results)
    status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    return {
        "tool": "aci-bd-subnet-auditor",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "status": status,
        "summary": {
            "bridge_domains_audited": len(bd_results),
            "fail_findings": sum(1 for f in findings if f["severity"] == "FAIL"),
            "warn_findings": sum(1 for f in findings if f["severity"] == "WARN"),
            "overlapping_subnet_count": overlap_count,
            "shared_service_leak_gap_count": shared_gap_count,
            "insufficient_evidence_bds": sum(1 for r in bd_results if r["verdict"] == "INSUFFICIENT_EVIDENCE"),
        },
        "bridge_domains": bd_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI Bridge Domain & Subnet Scope Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON BD/subnet fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_bd_subnets(data)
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
