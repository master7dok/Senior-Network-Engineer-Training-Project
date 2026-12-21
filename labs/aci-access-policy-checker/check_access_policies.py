#!/usr/bin/env python3
"""Offline Cisco ACI Access Policy End-to-End Dependency Chain Verifier.

Verifies the complete ACI attachment chain for EuroForge workloads:
  SwitchProfile -> InterfaceProfile (+ Selector) -> IPG -> AEP ->
  Domain -> VLAN Pool -> EPG (fvRsDomAtt) -> Static Path (fvRsPathAtt)

Returns a structured verdict per attachment and overall:
- `pass`: Full policy chain verified end-to-end
- `blocked`: Broken/missing link in chain (never false-passes on link-up without encap/domain)
- `missing_evidence`: Policy or operational telemetry omitted / 'unknown' / null

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
DEFAULT_INFRA_VLAN = 3967
PORT_TOKEN_RE = re.compile(r"^(?:eth)?(\d+)/(\d+)(?:-(\d+))?$", re.IGNORECASE)


def _norm_port_spec(spec: str) -> tuple[int, int, int]:
    cleaned = spec.strip()
    match = PORT_TOKEN_RE.match(cleaned)
    if not match:
        raise ValueError(f"Invalid port/range specifier {spec!r}; expected e.g. 'Eth1/10' or '1/20-21'.")
    slot = int(match.group(1))
    start_p = int(match.group(2))
    end_p = int(match.group(3)) if match.group(3) else start_p
    if start_p > end_p:
        raise ValueError(f"Inverted port range {spec!r}.")
    return slot, start_p, end_p


def _port_covered(target_port: str, selector_ports: list[str]) -> bool:
    t_slot, t_start, t_end = _norm_port_spec(target_port)
    for sel in selector_ports:
        s_slot, s_start, s_end = _norm_port_spec(sel)
        if t_slot == s_slot and s_start <= t_start and t_end <= s_end:
            return True
    return False


def _is_missing_token(val: Any) -> bool:
    return val is None or (isinstance(val, str) and val.strip().lower() in {"", "unknown"})


def _index_by_name(raw: Any, section: str) -> tuple[dict[str, dict[str, Any]], bool]:
    if raw is None:
        return {}, True
    if not isinstance(raw, list):
        raise ValueError(f"Field '{section}' must be a list when provided.")
    indexed: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(raw):
        if not isinstance(item, dict):
            raise ValueError(f"{section}[{idx}] must be an object.")
        name = item.get("name")
        if not isinstance(name, str) or not name.strip():
            raise ValueError(f"{section}[{idx}].name must be a non-empty string.")
        key = name.strip()
        if key in indexed:
            raise ValueError(f"Duplicate entry '{key}' in '{section}'.")
        indexed[key] = item
    return indexed, False


def _evaluate_attachment(
    att: dict[str, Any],
    idx: int,
    *,
    infra_vlan: int,
    switch_profiles: dict[str, dict[str, Any]],
    switch_profiles_missing: bool,
    interface_profiles: dict[str, dict[str, Any]],
    interface_profiles_missing: bool,
    ipgs: dict[str, dict[str, Any]],
    ipgs_missing: bool,
    aeps: dict[str, dict[str, Any]],
    aeps_missing: bool,
    domains: dict[str, dict[str, Any]],
    domains_missing: bool,
    vlan_pools: dict[str, dict[str, Any]],
    vlan_pools_missing: bool,
    epgs: dict[str, dict[str, Any]],
    epgs_missing: bool,
) -> dict[str, Any]:
    if not isinstance(att, dict):
        raise ValueError(f"target_attachments[{idx}] must be an object.")

    att_id = str(att.get("attachment_id", f"ATT-{idx + 1}")).strip() or f"ATT-{idx + 1}"
    epg_name = att.get("epg")
    if not isinstance(epg_name, str) or not epg_name.strip():
        raise ValueError(f"target_attachments[{idx}].epg must be a non-empty string.")
    epg_name = epg_name.strip()

    node_ids = att.get("node_ids")
    if not isinstance(node_ids, list) or not node_ids or any(isinstance(n, bool) or not isinstance(n, int) or n < 1 for n in node_ids):
        raise ValueError(f"target_attachments[{idx}].node_ids must be a non-empty list of positive integers.")
    target_nodes = sorted(set(node_ids))

    port = att.get("port")
    if not isinstance(port, str) or not port.strip():
        raise ValueError(f"target_attachments[{idx}].port must be a non-empty string.")
    port = port.strip()
    _norm_port_spec(port)

    link_state = att.get("link_state", "unknown")
    if link_state is not None and not isinstance(link_state, str):
        raise ValueError(f"target_attachments[{idx}].link_state must be a string or null.")
    link_state_norm = link_state.strip().lower() if isinstance(link_state, str) and link_state.strip() else "unknown"

    encap_vlan = att.get("encap_vlan")
    if encap_vlan is not None and (isinstance(encap_vlan, bool) or not isinstance(encap_vlan, int)):
        raise ValueError(f"target_attachments[{idx}].encap_vlan must be an integer or null.")

    blocked_reasons: list[str] = []
    missing_reasons: list[str] = []
    chain: dict[str, Any] = {
        "switch_profiles": [],
        "interface_profiles": [],
        "ipg": None,
        "aep": None,
        "matched_domain": None,
        "vlan_pool": None,
        "epg_fvRsDomAtt_ok": False,
        "epg_fvRsPathAtt_ok": False,
    }

    if link_state_norm == "unknown":
        missing_reasons.append("Physical interface link_state telemetry is 'unknown'.")
    elif link_state_norm == "down":
        blocked_reasons.append(f"Physical interface {port} on nodes {target_nodes} reports link_state='down'.")

    # 1. SwitchProfile -> InterfaceProfile
    matched_ifp_names: list[str] = []
    if switch_profiles_missing:
        missing_reasons.append("SwitchProfile inventory is missing from snapshot.")
    else:
        matching_swps = [
            name
            for name, swp in switch_profiles.items()
            if set(target_nodes).issubset(set(swp.get("node_ids", [])))
        ]
        chain["switch_profiles"] = sorted(matching_swps)
        if not matching_swps:
            blocked_reasons.append(f"No SwitchProfile selects all target node_ids {target_nodes}.")
        else:
            for swp_name in matching_swps:
                for ifp_name in switch_profiles[swp_name].get("interface_profiles", []):
                    if isinstance(ifp_name, str) and ifp_name.strip():
                        matched_ifp_names.append(ifp_name.strip())
            if not matched_ifp_names:
                blocked_reasons.append(f"SwitchProfile(s) {sorted(matching_swps)} reference zero InterfaceProfiles.")

    # 2. InterfaceProfile -> InterfaceSelector -> IPG
    matched_ipgs: set[str] = set()
    if interface_profiles_missing:
        missing_reasons.append("InterfaceProfile inventory is missing from snapshot.")
    elif matched_ifp_names:
        valid_ifps: list[str] = []
        for ifp_name in sorted(set(matched_ifp_names)):
            ifp = interface_profiles.get(ifp_name)
            if not ifp:
                blocked_reasons.append(f"SwitchProfile references missing InterfaceProfile '{ifp_name}'.")
                continue
            for sel in ifp.get("selectors", []):
                sel_ports = sel.get("ports", [])
                if _port_covered(port, sel_ports):
                    valid_ifps.append(ifp_name)
                    ipg_ref = sel.get("ipg")
                    if _is_missing_token(ipg_ref):
                        blocked_reasons.append(f"InterfaceSelector in '{ifp_name}' covering '{port}' has no IPG bound.")
                    else:
                        matched_ipgs.add(str(ipg_ref).strip())
        chain["interface_profiles"] = sorted(set(valid_ifps))
        if not valid_ifps:
            blocked_reasons.append(f"No InterfaceSelector in {sorted(set(matched_ifp_names))} matches port '{port}'.")

    # 3. IPG -> AEP
    ipg_name: str | None = None
    aep_name: str | None = None
    if ipgs_missing:
        missing_reasons.append("Interface Policy Group (IPG) inventory is missing from snapshot.")
    elif len(matched_ipgs) > 1:
        blocked_reasons.append(f"Ambiguous policy chain: port '{port}' matches multiple IPGs {sorted(matched_ipgs)}.")
    elif len(matched_ipgs) == 1:
        ipg_name = next(iter(matched_ipgs))
        chain["ipg"] = ipg_name
        ipg_obj = ipgs.get(ipg_name)
        if not ipg_obj:
            blocked_reasons.append(f"InterfaceSelector references missing IPG '{ipg_name}'.")
        else:
            ipg_type = str(ipg_obj.get("type", "")).strip().lower()
            if len(target_nodes) > 1 and ipg_type != "vpc":
                blocked_reasons.append(
                    f"Multi-node attachment {target_nodes} requires IPG type 'vpc', but '{ipg_name}' is '{ipg_type}'."
                )
            elif len(target_nodes) == 1 and ipg_type == "vpc":
                blocked_reasons.append(
                    f"Single-node attachment {target_nodes} cannot use vPC IPG '{ipg_name}'."
                )
            raw_aep = ipg_obj.get("aep")
            if raw_aep is None or (isinstance(raw_aep, str) and raw_aep.strip().lower() == "unknown"):
                missing_reasons.append(f"IPG '{ipg_name}' AEP binding is missing/unknown.")
            elif not str(raw_aep).strip():
                blocked_reasons.append(f"IPG '{ipg_name}' has no AEP attached.")
            else:
                aep_name = str(raw_aep).strip()
                chain["aep"] = aep_name

    # 4. AEP -> Domains
    aep_domains: list[str] = []
    if aeps_missing:
        missing_reasons.append("AEP inventory is missing from snapshot.")
    elif aep_name:
        aep_obj = aeps.get(aep_name)
        if not aep_obj:
            blocked_reasons.append(f"IPG '{ipg_name}' references missing AEP '{aep_name}'.")
        else:
            raw_doms = aep_obj.get("domains")
            if raw_doms is None:
                missing_reasons.append(f"AEP '{aep_name}' domain bindings are omitted (unknown).")
            elif not isinstance(raw_doms, list) or not raw_doms:
                blocked_reasons.append(f"AEP '{aep_name}' has zero Domains associated.")
            else:
                aep_domains = [str(d).strip() for d in raw_doms if isinstance(d, str) and d.strip()]

    # 5. EPG fvRsDomAtt & Domain intersection
    epg_domains: list[str] = []
    epg_obj: dict[str, Any] | None = None
    if epgs_missing:
        missing_reasons.append("EPG policy inventory is missing from snapshot.")
    else:
        epg_obj = epgs.get(epg_name)
        if not epg_obj:
            blocked_reasons.append(f"Target EPG '{epg_name}' is missing from snapshot.")
        else:
            raw_epg_doms = epg_obj.get("fvRsDomAtt")
            if raw_epg_doms is None:
                missing_reasons.append(f"EPG '{epg_name}' fvRsDomAtt bindings are omitted (unknown).")
            elif not isinstance(raw_epg_doms, list) or not raw_epg_doms:
                blocked_reasons.append(f"EPG '{epg_name}' has no fvRsDomAtt domain association (cannot deploy to leaf).")
            else:
                epg_domains = [str(d).strip() for d in raw_epg_doms if isinstance(d, str) and d.strip()]

    bridged_domain: str | None = None
    if aep_domains and epg_domains:
        common_domains = sorted(set(aep_domains) & set(epg_domains))
        if not common_domains:
            blocked_reasons.append(
                f"Domain mismatch: AEP '{aep_name}' allows {aep_domains}, while EPG '{epg_name}' fvRsDomAtt has {epg_domains}."
            )
        else:
            bridged_domain = common_domains[0]
            chain["matched_domain"] = bridged_domain
            chain["epg_fvRsDomAtt_ok"] = True

    # 6. Domain -> VLAN Pool -> Encapsulation check
    pool_name: str | None = None
    domain_type: str | None = None
    if domains_missing:
        missing_reasons.append("Domain inventory is missing from snapshot.")
    elif bridged_domain:
        dom_obj = domains.get(bridged_domain)
        if not dom_obj:
            blocked_reasons.append(f"Domain '{bridged_domain}' is missing from domain inventory.")
        else:
            domain_type = str(dom_obj.get("type", "phys")).strip().lower()
            raw_pool = dom_obj.get("vlan_pool")
            if _is_missing_token(raw_pool):
                blocked_reasons.append(f"Domain '{bridged_domain}' has no VLAN Pool assigned.")
            else:
                pool_name = str(raw_pool).strip()
                chain["vlan_pool"] = pool_name

    # Check encap_vlan presence & VLAN pool range membership
    if encap_vlan is None:
        if domain_type == "vmm":
            # VMM can allocate dynamically, though static path or explicit encap check still requires pool
            pass
        else:
            blocked_reasons.append(
                f"Missing encap_vlan for attachment '{att_id}' on '{epg_name}' (link-up without encap/domain is blocked)."
            )
    else:
        if not (1 <= encap_vlan <= 4094):
            blocked_reasons.append(f"Attachment '{att_id}' encap_vlan {encap_vlan} is out of range (1..4094).")
        elif encap_vlan == infra_vlan:
            blocked_reasons.append(f"Attachment '{att_id}' encap_vlan {encap_vlan} collides with Infra VLAN {infra_vlan}.")
        elif vlan_pools_missing:
            missing_reasons.append("VLAN Pool inventory is missing from snapshot.")
        elif pool_name:
            pool_obj = vlan_pools.get(pool_name)
            if not pool_obj:
                blocked_reasons.append(f"Domain '{bridged_domain}' references missing VLAN Pool '{pool_name}'.")
            else:
                in_pool = any(
                    r["from_vlan"] <= encap_vlan <= r["to_vlan"]
                    for r in pool_obj.get("ranges", [])
                )
                if not in_pool:
                    blocked_reasons.append(
                        f"Encap VLAN {encap_vlan} is not inside VLAN Pool '{pool_name}' for domain '{bridged_domain}'."
                    )
                pool_mode = str(pool_obj.get("alloc_mode", "")).strip().lower()
                expected_mode = "dynamic" if domain_type == "vmm" else "static"
                if pool_mode and pool_mode != expected_mode:
                    blocked_reasons.append(
                        f"VLAN Pool '{pool_name}' uses '{pool_mode}' mode, incompatible with '{domain_type}' domain '{bridged_domain}'."
                    )

    # 7. EPG fvRsPathAtt static path binding check (for physical / L3Out static attachments)
    if epg_obj is not None:
        requires_path_att = att.get("requires_path_att", domain_type != "vmm")
        if not isinstance(requires_path_att, bool):
            raise ValueError(f"target_attachments[{idx}].requires_path_att must be boolean.")
        if requires_path_att:
            raw_paths = epg_obj.get("fvRsPathAtt")
            if raw_paths is None:
                missing_reasons.append(f"EPG '{epg_name}' fvRsPathAtt static bindings are omitted (unknown).")
            elif not isinstance(raw_paths, list) or not raw_paths:
                blocked_reasons.append(
                    f"EPG '{epg_name}' has zero fvRsPathAtt static path bindings (link-up without fvRsPathAtt drops traffic)."
                )
            else:
                t_slot, t_start, t_end = _norm_port_spec(port)
                path_matched = False
                for p_entry in raw_paths:
                    p_nodes = sorted(set(p_entry.get("node_ids", [])))
                    p_port = str(p_entry.get("port", "")).strip()
                    p_vlan = p_entry.get("encap_vlan")
                    if p_nodes == target_nodes and p_port:
                        s_slot, s_start, s_end = _norm_port_spec(p_port)
                        if (s_slot, s_start, s_end) == (t_slot, t_start, t_end) and p_vlan == encap_vlan:
                            path_matched = True
                            break
                chain["epg_fvRsPathAtt_ok"] = path_matched
                if not path_matched:
                    blocked_reasons.append(
                        f"EPG '{epg_name}' lacks matching fvRsPathAtt for nodes={target_nodes}, port='{port}', encap_vlan={encap_vlan}."
                    )
        else:
            chain["epg_fvRsPathAtt_ok"] = True

    if blocked_reasons:
        verdict = "blocked"
    elif missing_reasons:
        verdict = "missing_evidence"
    else:
        verdict = "pass"

    return {
        "attachment_id": att_id,
        "epg": epg_name,
        "node_ids": target_nodes,
        "port": port,
        "encap_vlan": encap_vlan,
        "link_state": link_state_norm,
        "verdict": verdict,
        "false_pass_prevented": link_state_norm == "up" and verdict != "pass",
        "dependency_chain": chain,
        "blocked_reasons": blocked_reasons,
        "missing_evidence_reasons": missing_reasons,
    }


def check_access_policies(data: dict[str, Any]) -> dict[str, Any]:
    """Verify full ACI Access Policy dependency chain for all target attachments."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    infra_vlan = data.get("infra_vlan", DEFAULT_INFRA_VLAN)
    if isinstance(infra_vlan, bool) or not isinstance(infra_vlan, int) or not (1 <= infra_vlan <= 4094):
        raise ValueError("Field 'infra_vlan' must be an integer between 1 and 4094.")

    targets = data.get("target_attachments")
    if not isinstance(targets, list) or not targets:
        raise ValueError("Field 'target_attachments' must be a non-empty list.")

    switch_profiles, swp_missing = _index_by_name(data.get("switch_profiles"), "switch_profiles")
    interface_profiles, ifp_missing = _index_by_name(data.get("interface_profiles"), "interface_profiles")
    ipgs, ipgs_missing = _index_by_name(data.get("interface_policy_groups"), "interface_policy_groups")
    aeps, aeps_missing = _index_by_name(data.get("aeps"), "aeps")
    domains, domains_missing = _index_by_name(data.get("domains"), "domains")
    vlan_pools, pools_missing = _index_by_name(data.get("vlan_pools"), "vlan_pools")
    epgs, epgs_missing = _index_by_name(data.get("epgs"), "epgs")

    results = [
        _evaluate_attachment(
            att,
            idx,
            infra_vlan=infra_vlan,
            switch_profiles=switch_profiles,
            switch_profiles_missing=swp_missing,
            interface_profiles=interface_profiles,
            interface_profiles_missing=ifp_missing,
            ipgs=ipgs,
            ipgs_missing=ipgs_missing,
            aeps=aeps,
            aeps_missing=aeps_missing,
            domains=domains,
            domains_missing=domains_missing,
            vlan_pools=vlan_pools,
            vlan_pools_missing=pools_missing,
            epgs=epgs,
            epgs_missing=epgs_missing,
        )
        for idx, att in enumerate(targets)
    ]

    verdicts = {r["verdict"] for r in results}
    if "blocked" in verdicts:
        overall_verdict = "blocked"
        status = "FAIL"
    elif "missing_evidence" in verdicts:
        overall_verdict = "missing_evidence"
        status = "WARN"
    else:
        overall_verdict = "pass"
        status = "PASS"

    return {
        "tool": "aci-access-policy-checker",
        "simulated_evidence": True,
        "device_tested": 0,
        "verdict": overall_verdict,
        "status": status,
        "summary": {
            "attachments_checked": len(results),
            "pass_count": sum(1 for r in results if r["verdict"] == "pass"),
            "blocked_count": sum(1 for r in results if r["verdict"] == "blocked"),
            "missing_evidence_count": sum(1 for r in results if r["verdict"] == "missing_evidence"),
            "false_pass_prevented_count": sum(1 for r in results if r["false_pass_prevented"]),
        },
        "attachments": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI Access Policy Dependency Chain Verifier (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON access policy snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_access_policies(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "verdict": "error", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    if report["verdict"] == "pass":
        return 0
    if report["verdict"] == "missing_evidence":
        return 1
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
