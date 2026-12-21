#!/usr/bin/env python3
"""Offline Cisco ACI External EPG (l3extInstP) LPM Classifier & Shadow Auditor.

Models exact Cisco ACI External EPG (l3extInstP) packet classification semantics:
1. Security vs Route-Control Separation:
   Only l3extSubnet entries with 'import-security' ("External Subnets for the External EPG")
   participate in LPM pcTag classification. Subnets configured only with 'export-rtctrl' or
   'import-rtctrl' do NOT classify traffic!
2. Longest Prefix Match (LPM):
   Classifies inbound/outbound external IPs across all 'import-security' subnets.
3. Shadow Override & Ambiguous Prefix Detection:
   - Exact duplicate CIDRs across multiple l3extInstP with 'import-security' -> AMBIGUOUS_DUPLICATE_PREFIX
   - More-specific /25 in another l3extInstP shadowing a broader 0.0.0.0/0 External EPG -> SHADOW_OVERRIDE
   - More-specific /25 missing 'import-security' so 0.0.0.0/0 silently captures the flow -> ROUTE_CTRL_SHADOW_FALLBACK
4. Consumer / Provider Contract Verification:
   Ensures classified l3extInstP has a valid contract path to/from target_epg.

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

SECURITY_FLAG = "import-security"
ROUTE_CONTROL_FLAGS = {"export-rtctrl", "import-rtctrl", "shared-rtctrl", "shared-security"}
VALID_SCOPES = {SECURITY_FLAG} | ROUTE_CONTROL_FLAGS


def _parse_network(raw: Any, label: str) -> ipaddress.IPv4Network | ipaddress.IPv6Network:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{label}: CIDR must be a non-empty string.")
    return ipaddress.ip_network(raw.strip(), strict=False)


def _parse_ip(raw: Any, label: str) -> ipaddress.IPv4Address | ipaddress.IPv6Address:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{label}: IP must be a non-empty string.")
    return ipaddress.ip_address(raw.strip())


def _has_contract_between(
    ext_epg: dict[str, Any],
    target_epg: str,
    contracts_index: dict[str, dict[str, Any]],
) -> tuple[bool, list[str]]:
    ext_name = ext_epg["name"]
    ext_contracts = set(ext_epg["consumed_contracts"]) | set(ext_epg["provided_contracts"])
    if not ext_contracts:
        return False, []

    if not contracts_index:
        # When no global contract table is supplied, non-empty contract attachment on ext_epg is required,
        # unless target_epg relationships are modeled explicitly in contracts[].
        return True, sorted(ext_contracts)

    matched: list[str] = []
    for cname in sorted(ext_contracts):
        cobj = contracts_index.get(cname)
        if not cobj:
            continue
        cons = set(cobj.get("consumers", []))
        prov = set(cobj.get("providers", []))
        if (ext_name in cons and target_epg in prov) or (target_epg in cons and ext_name in prov):
            matched.append(cname)
    return bool(matched), matched


def classify_external_epg(data: dict[str, Any]) -> dict[str, Any]:
    """Classify test flows via ACI l3extInstP LPM rules and detect shadow/contract traps."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    tenant = str(data.get("tenant", "")).strip()
    vrf = str(data.get("vrf", "")).strip()
    l3out = str(data.get("l3out", "")).strip()
    if not tenant or not vrf or not l3out:
        raise ValueError("'tenant', 'vrf', and 'l3out' are required non-empty strings.")

    raw_ext_epgs = data.get("external_epgs")
    if not isinstance(raw_ext_epgs, list) or not raw_ext_epgs:
        raise ValueError("'external_epgs' must be a non-empty array.")

    raw_flows = data.get("test_flows")
    if not isinstance(raw_flows, list) or not raw_flows:
        raise ValueError("'test_flows' must be a non-empty array.")

    raw_contracts = data.get("contracts", [])
    if not isinstance(raw_contracts, list):
        raise ValueError("'contracts' must be an array if provided.")
    contracts_index: dict[str, dict[str, Any]] = {}
    for c in raw_contracts:
        if not isinstance(c, dict) or not str(c.get("name", "")).strip():
            raise ValueError("Each contract entry must be an object with 'name'.")
        contracts_index[str(c["name"]).strip()] = c

    ext_epgs: list[dict[str, Any]] = []
    ext_by_name: dict[str, dict[str, Any]] = {}
    security_entries: list[dict[str, Any]] = []
    rtctrl_only_entries: list[dict[str, Any]] = []
    findings: list[dict[str, Any]] = []

    cidr_to_security_owners: dict[str, list[str]] = defaultdict(list)

    for idx, raw in enumerate(raw_ext_epgs):
        if not isinstance(raw, dict):
            raise ValueError(f"external_epgs[{idx}] must be an object.")
        name = str(raw.get("name", "")).strip()
        if not name:
            raise ValueError(f"external_epgs[{idx}] requires 'name'.")
        if name in ext_by_name:
            raise ValueError(f"Duplicate External EPG name: {name}")

        subnets = raw.get("subnets")
        if not isinstance(subnets, list) or not subnets:
            raise ValueError(f"{name}: 'subnets' must be a non-empty array.")

        consumed = [str(c).strip() for c in raw.get("consumed_contracts", []) if str(c).strip()]
        provided = [str(c).strip() for c in raw.get("provided_contracts", []) if str(c).strip()]

        sec_count = 0
        parsed_subnets: list[dict[str, Any]] = []
        for s_idx, sub in enumerate(subnets):
            if not isinstance(sub, dict):
                raise ValueError(f"{name}.subnets[{s_idx}] must be an object.")
            net = _parse_network(sub.get("cidr"), f"{name}.subnets[{s_idx}]")
            scopes_raw = sub.get("scopes", [])
            if not isinstance(scopes_raw, list):
                raise ValueError(f"{name}.subnets[{s_idx}].scopes must be an array.")
            scopes = {str(s).strip().lower() for s in scopes_raw if str(s).strip()}
            unknown_scopes = scopes - VALID_SCOPES
            if unknown_scopes:
                raise ValueError(f"{name}.subnets[{s_idx}] invalid scopes: {sorted(unknown_scopes)}")

            has_security = SECURITY_FLAG in scopes
            entry = {
                "ext_epg": name,
                "network": net,
                "cidr": str(net),
                "prefixlen": net.prefixlen,
                "version": net.version,
                "scopes": sorted(scopes),
                "has_security": has_security,
            }
            parsed_subnets.append(entry)
            if has_security:
                sec_count += 1
                security_entries.append(entry)
                cidr_to_security_owners[str(net)].append(name)
            else:
                rtctrl_only_entries.append(entry)
                findings.append(
                    {
                        "severity": "WARNING",
                        "code": "ROUTE_CONTROL_ONLY_SUBNET",
                        "scope": f"{name}:{net}",
                        "message": (
                            f"Subnet {net} on {name} has scopes {sorted(scopes)} without 'import-security'; "
                            "it only affects route-control and will NOT classify traffic into this l3extInstP."
                        ),
                    }
                )

        if sec_count == 0:
            findings.append(
                {
                    "severity": "HIGH",
                    "code": "UNCLASSIFIABLE_EXTEPG",
                    "scope": name,
                    "message": f"External EPG {name} has zero 'import-security' subnets and can never match data-plane traffic.",
                }
            )

        if not consumed and not provided:
            findings.append(
                {
                    "severity": "WARNING",
                    "code": "EXTEPG_NO_CONTRACTS",
                    "scope": name,
                    "message": f"External EPG {name} has neither consumed nor provided contracts.",
                }
            )

        epg_obj = {
            "name": name,
            "pcTag": raw.get("pcTag"),
            "subnets": parsed_subnets,
            "consumed_contracts": consumed,
            "provided_contracts": provided,
        }
        ext_epgs.append(epg_obj)
        ext_by_name[name] = epg_obj

    # Detect exact duplicate 'import-security' CIDRs across different External EPGs
    duplicate_cidrs: dict[str, list[str]] = {}
    for cidr, owners in sorted(cidr_to_security_owners.items()):
        if len(owners) > 1:
            duplicate_cidrs[cidr] = owners
            findings.append(
                {
                    "severity": "CRITICAL",
                    "code": "AMBIGUOUS_DUPLICATE_PREFIX",
                    "scope": cidr,
                    "message": f"Duplicate 'import-security' subnet {cidr} configured across multiple External EPGs: {owners}.",
                }
            )

    # Detect static shadow relationships (e.g. 0.0.0.0/0 vs /25 across different External EPGs)
    shadow_pairs: list[dict[str, Any]] = []
    for i, a in enumerate(security_entries):
        for b in security_entries[i + 1 :]:
            if a["version"] != b["version"] or a["ext_epg"] == b["ext_epg"]:
                continue
            if a["network"] == b["network"]:
                continue
            if a["network"].supernet_of(b["network"]):
                broad, specific = a, b
            elif b["network"].supernet_of(a["network"]):
                broad, specific = b, a
            else:
                continue
            shadow_pairs.append(
                {
                    "broad_ext_epg": broad["ext_epg"],
                    "broad_cidr": broad["cidr"],
                    "specific_ext_epg": specific["ext_epg"],
                    "specific_cidr": specific["cidr"],
                }
            )
            findings.append(
                {
                    "severity": "WARNING",
                    "code": "SHADOW_OVERLAP_DETECTED",
                    "scope": f"{specific['cidr']}<{broad['cidr']}",
                    "message": (
                        f"LPM shadow overlap: {specific['ext_epg']} ({specific['cidr']}) overrides "
                        f"{broad['ext_epg']} ({broad['cidr']}) for matching IPs."
                    ),
                }
            )

    # Classify each test flow via LPM across 'import-security' subnets
    flow_results: list[dict[str, Any]] = []
    for f_idx, raw_flow in enumerate(raw_flows):
        if not isinstance(raw_flow, dict):
            raise ValueError(f"test_flows[{f_idx}] must be an object.")
        fid = str(raw_flow.get("flow_id") or f"FLOW-{f_idx + 1:03d}").strip()
        direction = str(raw_flow.get("direction", "")).strip().lower()
        target_epg = str(raw_flow.get("target_epg", "")).strip()
        expected_ext = raw_flow.get("expected_ext_epg")
        if expected_ext is not None:
            expected_ext = str(expected_ext).strip() or None

        if direction not in {"inbound", "outbound"} or not target_epg:
            raise ValueError(f"{fid}: 'direction' (inbound|outbound) and 'target_epg' are required.")

        src_ip = _parse_ip(raw_flow.get("src_ip"), f"{fid}.src_ip")
        dst_ip = _parse_ip(raw_flow.get("dst_ip"), f"{fid}.dst_ip")
        lookup_ip = src_ip if direction == "inbound" else dst_ip

        sec_matches = [
            e for e in security_entries if e["version"] == lookup_ip.version and lookup_ip in e["network"]
        ]
        rtctrl_only_matches = [
            e for e in rtctrl_only_entries if e["version"] == lookup_ip.version and lookup_ip in e["network"]
        ]

        if not sec_matches:
            findings.append(
                {
                    "severity": "CRITICAL",
                    "code": "UNCLASSIFIED_TRAFFIC",
                    "scope": fid,
                    "message": f"Flow {fid} ({lookup_ip}) matched zero 'import-security' subnets; dropped in enforced VRF.",
                }
            )
            flow_results.append(
                {
                    "flow_id": fid,
                    "lookup_ip": str(lookup_ip),
                    "direction": direction,
                    "target_epg": target_epg,
                    "classified_ext_epg": None,
                    "matched_cidr": None,
                    "contract_ok": False,
                    "matched_contracts": [],
                    "verdict": "UNCLASSIFIED_DROP",
                    "reasons": ["No 'import-security' subnet matched external IP."],
                }
            )
            continue

        max_plen = max(m["prefixlen"] for m in sec_matches)
        lpm_winners = [m for m in sec_matches if m["prefixlen"] == max_plen]
        broader_matches = [m for m in sec_matches if m["prefixlen"] < max_plen]

        reasons: list[str] = []
        if len({w["ext_epg"] for w in lpm_winners}) > 1:
            winners_names = sorted({w["ext_epg"] for w in lpm_winners})
            findings.append(
                {
                    "severity": "CRITICAL",
                    "code": "AMBIGUOUS_LPM_TIE",
                    "scope": fid,
                    "message": f"Flow {fid} ({lookup_ip}) ties at /{max_plen} across {winners_names}.",
                }
            )
            flow_results.append(
                {
                    "flow_id": fid,
                    "lookup_ip": str(lookup_ip),
                    "direction": direction,
                    "target_epg": target_epg,
                    "classified_ext_epg": winners_names,
                    "matched_cidr": lpm_winners[0]["cidr"],
                    "contract_ok": False,
                    "matched_contracts": [],
                    "verdict": "AMBIGUOUS_CONFLICT",
                    "reasons": [f"Multiple External EPGs own /{max_plen} prefix {lpm_winners[0]['cidr']}."],
                }
            )
            continue

        winner = lpm_winners[0]
        ext_name = winner["ext_epg"]
        ext_obj = ext_by_name[ext_name]
        contract_ok, matched_contracts = _has_contract_between(ext_obj, target_epg, contracts_index)

        # Check if a more-specific route-control-only subnet exists than the winning 'import-security' subnet
        more_spec_rtctrl = [r for r in rtctrl_only_matches if r["prefixlen"] > max_plen]
        if more_spec_rtctrl:
            reasons.append(
                f"More-specific subnet(s) {[r['cidr'] + '@' + r['ext_epg'] for r in more_spec_rtctrl]} lack 'import-security'; "
                f"traffic fell back to {ext_name} ({winner['cidr']})."
            )
            findings.append(
                {
                    "severity": "HIGH",
                    "code": "ROUTE_CTRL_SHADOW_FALLBACK",
                    "scope": fid,
                    "message": reasons[-1],
                }
            )

        if broader_matches:
            reasons.append(
                f"LPM {winner['cidr']} ({ext_name}) shadows broader match(es) "
                f"{[b['cidr'] + '@' + b['ext_epg'] for b in broader_matches]}."
            )

        verdict = "PERMIT"
        if not contract_ok:
            verdict = "DENY_MISSING_CONTRACT"
            msg = f"Classified {ext_name} ({winner['cidr']}) has no contract permitting traffic with {target_epg}."
            reasons.append(msg)
            findings.append({"severity": "CRITICAL", "code": "MISSING_CONTRACT", "scope": fid, "message": msg})

        if expected_ext and ext_name != expected_ext:
            verdict = "SHADOW_OVERRIDE_MISMATCH"
            msg = (
                f"Flow {fid} expected '{expected_ext}', but LPM classified it into '{ext_name}' ({winner['cidr']})."
            )
            reasons.append(msg)
            findings.append(
                {"severity": "CRITICAL", "code": "EXPECTED_EXTEPG_MISMATCH", "scope": fid, "message": msg}
            )

        flow_results.append(
            {
                "flow_id": fid,
                "lookup_ip": str(lookup_ip),
                "direction": direction,
                "target_epg": target_epg,
                "classified_ext_epg": ext_name,
                "matched_cidr": winner["cidr"],
                "contract_ok": contract_ok,
                "matched_contracts": matched_contracts,
                "verdict": verdict,
                "reasons": reasons,
            }
        )

    severities = {f["severity"] for f in findings}
    if "CRITICAL" in severities or "HIGH" in severities:
        status = "FAIL"
    elif "WARNING" in severities:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-external-epg-classifier",
        "simulated_evidence": True,
        "device_tested": 0,
        "tenant": tenant,
        "vrf": vrf,
        "l3out": l3out,
        "status": status,
        "summary": {
            "external_epgs_count": len(ext_epgs),
            "flows_evaluated": len(flow_results),
            "flows_permitted": sum(1 for r in flow_results if r["verdict"] == "PERMIT"),
            "duplicate_cidrs_count": len(duplicate_cidrs),
            "shadow_overlaps_count": len(shadow_pairs),
            "critical_or_high_findings": sum(1 for f in findings if f["severity"] in {"CRITICAL", "HIGH"}),
            "warning_findings": sum(1 for f in findings if f["severity"] == "WARNING"),
        },
        "shadow_overlaps": shadow_pairs,
        "flows": flow_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI External EPG LPM & Shadow Classifier")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON External EPG fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = classify_external_epg(data)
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
