#!/usr/bin/env python3
"""Offline Cisco ACI Contract Policy Matrix Evaluator.

Evaluates consumer -> provider ACI contract policy (vzBrCP) across:
  - VRF policy enforcement (enforced, unenforced, Preferred Group prefGrp)
  - Contract scopes (context, tenant, global, app-profile)
  - Subject directionality (apply_both_directions, reverse_filter_ports)
  - Filter entries (etherType, proto, sFromPort/sToPort, dFromPort/dToPort, tcp_rules/est)

Verdicts per query:
  - POLICY_PERMITTED: Policy rules allow the evaluated flow (with explicit warning
    that policy permission does NOT guarantee end-to-end reachability).
  - POLICY_DENIED: Policy/VRF enforcement/scope/filter rules deny the evaluated flow.
  - UNSUPPORTED_COMBINATION: Policy combination is unsupported or invalid in ACI
    (e.g., extEPg->extEPg transit without transit support, extEPg in Preferred Group,
     apply_both_directions=false with reverse_filter_ports=true, TCP 'est' on UDP/ICMP).
  - INSUFFICIENT_EVIDENCE: Required VRF, contract, subject, or filter telemetry is null.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

POLICY_REACHABILITY_WARNING = (
    "POLICY_PERMITTED reflects contract/zoning-rule authorization only and does NOT guarantee "
    "end-to-end reachability (underlay, BD unicastRouting, endpoint learning, L3Out routes, "
    "and shared-subnet leaking must also be verified independently)."
)

WELL_KNOWN_PORTS = {
    "http": 80,
    "https": 443,
    "ssh": 22,
    "dns": 53,
    "smtp": 25,
    "ftp-data": 20,
    "ftp": 21,
    "ldap": 389,
    "ldaps": 636,
}

PROTO_ALIASES = {
    "6": "tcp",
    "tcp": "tcp",
    "17": "udp",
    "udp": "udp",
    "1": "icmp",
    "icmp": "icmp",
    "unspecified": "unspecified",
    "any": "unspecified",
}

VALID_SCOPES = {"context", "tenant", "global", "app-profile"}


def _require_non_empty_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _optional_str(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _require_non_empty_str(value, context)


def _optional_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _parse_port_bound(value: Any, context: str) -> int | str | None:
    if value is None:
        return None
    if isinstance(value, int) and not isinstance(value, bool):
        port = value
    elif isinstance(value, str):
        text = value.strip().lower()
        if text in {"unspecified", "any"}:
            return "unspecified"
        if text in WELL_KNOWN_PORTS:
            return WELL_KNOWN_PORTS[text]
        if text.isdigit():
            port = int(text)
        else:
            raise ValueError(f"Invalid port '{value}' in {context}.")
    else:
        raise ValueError(f"Invalid port '{value}' in {context}.")
    if not (0 <= port <= 65535):
        raise ValueError(f"Out-of-range port {port} in {context}; expected 0..65535.")
    return port


def _parse_query_port(value: Any, context: str) -> int | None:
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int) or not (0 <= value <= 65535):
        raise ValueError(f"Query port '{value}' in {context} must be an integer 0..65535 or null.")
    return value


def _normalize_proto(value: Any, context: str) -> str | None:
    if value is None:
        return None
    text = _require_non_empty_str(value, context).lower()
    if text not in PROTO_ALIASES:
        raise ValueError(f"Unsupported protocol '{value}' in {context}.")
    return PROTO_ALIASES[text]


def _port_range_matches(port: int, p_from: int | str, p_to: int | str) -> bool:
    if p_from == "unspecified" and p_to == "unspecified":
        return True
    lo = 0 if p_from == "unspecified" else int(p_from)
    hi = 65535 if p_to == "unspecified" else int(p_to)
    return lo <= port <= hi


def _parse_vrfs(raw: Any) -> dict[str, dict[str, Any]]:
    if not isinstance(raw, dict) or not raw:
        raise ValueError("'vrfs' must be a non-empty JSON object.")
    vrfs: dict[str, dict[str, Any]] = {}
    for vrf_id, obj in raw.items():
        if not isinstance(obj, dict):
            raise ValueError(f"vrfs['{vrf_id}'] must be a JSON object.")
        tenant = _require_non_empty_str(obj.get("tenant"), f"vrfs['{vrf_id}'].tenant")
        enf = _optional_str(obj.get("enforcement"), f"vrfs['{vrf_id}'].enforcement")
        if enf is not None:
            enf = enf.lower()
            if enf not in {"enforced", "unenforced"}:
                raise ValueError(f"vrfs['{vrf_id}'].enforcement must be 'enforced', 'unenforced', or null.")
        pref_grp = _optional_bool(obj.get("pref_grp_enabled"), f"vrfs['{vrf_id}'].pref_grp_enabled")
        vrfs[vrf_id] = {"vrf_id": vrf_id, "tenant": tenant, "enforcement": enf, "pref_grp_enabled": pref_grp}
    return vrfs


def _parse_epgs(raw: Any, vrfs: dict[str, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    if not isinstance(raw, dict) or not raw:
        raise ValueError("'epgs' must be a non-empty JSON object.")
    epgs: dict[str, dict[str, Any]] = {}
    for epg_id, obj in raw.items():
        if not isinstance(obj, dict):
            raise ValueError(f"epgs['{epg_id}'] must be a JSON object.")
        tenant = _require_non_empty_str(obj.get("tenant"), f"epgs['{epg_id}'].tenant")
        ap = _optional_str(obj.get("app_profile"), f"epgs['{epg_id}'].app_profile")
        vrf = _require_non_empty_str(obj.get("vrf"), f"epgs['{epg_id}'].vrf")
        if vrf not in vrfs:
            raise ValueError(f"epgs['{epg_id}'].vrf '{vrf}' is not defined in vrfs.")
        pref_member = _optional_str(obj.get("pref_grp_member", "exclude"), f"epgs['{epg_id}'].pref_grp_member")
        if pref_member is not None:
            pref_member = pref_member.lower()
            if pref_member not in {"include", "exclude"}:
                raise ValueError(f"epgs['{epg_id}'].pref_grp_member must be 'include', 'exclude', or null.")
        is_ext = bool(_optional_bool(obj.get("is_l3out_extepg", False), f"epgs['{epg_id}'].is_l3out_extepg"))
        consumes = obj.get("consumes", [])
        provides = obj.get("provides", [])
        if not isinstance(consumes, list) or not isinstance(provides, list):
            raise ValueError(f"epgs['{epg_id}'].consumes/provides must be JSON arrays.")
        epgs[epg_id] = {
            "epg_id": epg_id,
            "tenant": tenant,
            "app_profile": ap,
            "vrf": vrf,
            "pref_grp_member": pref_member,
            "is_l3out_extepg": is_ext,
            "consumes": [_require_non_empty_str(c, f"{epg_id}.consumes") for c in consumes],
            "provides": [_require_non_empty_str(p, f"{epg_id}.provides") for p in provides],
        }
    return epgs


def _parse_filters(raw: Any) -> dict[str, list[dict[str, Any]]]:
    if not isinstance(raw, dict):
        raise ValueError("'filters' must be a JSON object.")
    filters: dict[str, list[dict[str, Any]]] = {}
    for fname, obj in raw.items():
        if not isinstance(obj, dict):
            raise ValueError(f"filters['{fname}'] must be a JSON object.")
        raw_entries = obj.get("entries")
        if not isinstance(raw_entries, list) or not raw_entries:
            raise ValueError(f"filters['{fname}'].entries must be a non-empty JSON array.")
        parsed_entries: list[dict[str, Any]] = []
        for idx, ent in enumerate(raw_entries):
            if not isinstance(ent, dict):
                raise ValueError(f"filters['{fname}'].entries[{idx}] must be a JSON object.")
            ename = _require_non_empty_str(ent.get("name", f"entry-{idx + 1}"), f"{fname}.entries[{idx}].name")
            proto = _normalize_proto(ent.get("proto"), f"{fname}.{ename}.proto")
            s_from = _parse_port_bound(ent.get("s_from_port", "unspecified"), f"{fname}.{ename}.s_from_port")
            s_to = _parse_port_bound(ent.get("s_to_port", s_from), f"{fname}.{ename}.s_to_port")
            d_from = _parse_port_bound(ent.get("d_from_port", "unspecified"), f"{fname}.{ename}.d_from_port")
            d_to = _parse_port_bound(ent.get("d_to_port", d_from), f"{fname}.{ename}.d_to_port")
            raw_rules = ent.get("tcp_rules", [])
            if raw_rules is None:
                tcp_rules: list[str] | None = None
            elif isinstance(raw_rules, list):
                tcp_rules = [_require_non_empty_str(r, f"{fname}.{ename}.tcp_rules").lower() for r in raw_rules]
            else:
                raise ValueError(f"{fname}.{ename}.tcp_rules must be a JSON array or null.")
            stateful = _optional_bool(ent.get("stateful"), f"{fname}.{ename}.stateful")
            parsed_entries.append(
                {
                    "name": ename,
                    "proto": proto,
                    "s_from": s_from,
                    "s_to": s_to,
                    "d_from": d_from,
                    "d_to": d_to,
                    "tcp_rules": tcp_rules,
                    "stateful": stateful,
                }
            )
        filters[fname] = parsed_entries
    return filters


def _parse_contracts(raw: Any, filters: dict[str, list[dict[str, Any]]]) -> dict[str, dict[str, Any]]:
    if not isinstance(raw, dict):
        raise ValueError("'contracts' must be a JSON object.")
    contracts: dict[str, dict[str, Any]] = {}
    for cname, obj in raw.items():
        if not isinstance(obj, dict):
            raise ValueError(f"contracts['{cname}'] must be a JSON object.")
        tenant = _require_non_empty_str(obj.get("tenant"), f"contracts['{cname}'].tenant")
        scope = _optional_str(obj.get("scope"), f"contracts['{cname}'].scope")
        if scope is not None:
            scope = scope.lower()
            if scope not in VALID_SCOPES:
                raise ValueError(f"contracts['{cname}'].scope must be one of {sorted(VALID_SCOPES)} or null.")
        raw_subjects = obj.get("subjects")
        if not isinstance(raw_subjects, list) or not raw_subjects:
            raise ValueError(f"contracts['{cname}'].subjects must be a non-empty JSON array.")
        subjects: list[dict[str, Any]] = []
        for idx, sub in enumerate(raw_subjects):
            if not isinstance(sub, dict):
                raise ValueError(f"contracts['{cname}'].subjects[{idx}] must be a JSON object.")
            sname = _require_non_empty_str(sub.get("name", f"subj-{idx + 1}"), f"{cname}.subjects[{idx}].name")
            both = _optional_bool(sub.get("apply_both_directions", True), f"{cname}.{sname}.apply_both_directions")
            rev_ports = _optional_bool(sub.get("reverse_filter_ports", True), f"{cname}.{sname}.reverse_filter_ports")
            raw_flts = sub.get("filters")
            if not isinstance(raw_flts, list) or not raw_flts:
                raise ValueError(f"{cname}.{sname}.filters must be a non-empty JSON array.")
            flt_names = [_require_non_empty_str(f, f"{cname}.{sname}.filters[{i}]") for i, f in enumerate(raw_flts)]
            for fn in flt_names:
                if fn not in filters:
                    raise ValueError(f"{cname}.{sname} references undefined filter '{fn}'.")
            subjects.append(
                {
                    "name": sname,
                    "apply_both_directions": both,
                    "reverse_filter_ports": rev_ports,
                    "filters": flt_names,
                }
            )
        contracts[cname] = {"name": cname, "tenant": tenant, "scope": scope, "subjects": subjects}
    return contracts


def _entry_matches_flow(
    entry: dict[str, Any],
    q_proto: str,
    q_src_port: int | None,
    q_dst_port: int | None,
    q_tcp_flags: list[str] | None,
    direction: str,
    reverse_ports: bool,
) -> tuple[str, str]:
    """Return ('MATCH' | 'NO_MATCH' | 'UNSUPPORTED' | 'INSUFFICIENT', detail)."""
    e_proto = entry["proto"]
    if e_proto is None or entry["s_from"] is None or entry["s_to"] is None or entry["d_from"] is None or entry["d_to"] is None:
        return ("INSUFFICIENT", f"Filter entry '{entry['name']}' has null protocol or port telemetry.")

    tcp_rules = entry["tcp_rules"] or []
    is_est = "est" in tcp_rules or entry["stateful"] is True
    if is_est and e_proto != "tcp":
        return (
            "UNSUPPORTED",
            f"Filter entry '{entry['name']}' sets TCP 'established'/stateful on non-TCP protocol '{e_proto}'.",
        )

    if e_proto != "unspecified" and e_proto != q_proto:
        return ("NO_MATCH", "protocol mismatch")

    if e_proto in {"tcp", "udp"} and (q_src_port is None or q_dst_port is None):
        return ("INSUFFICIENT", "Query is missing src_port or dst_port for L4 filter matching.")

    if direction == "reverse" and reverse_ports:
        expected_src_lo, expected_src_hi = entry["d_from"], entry["d_to"]
        expected_dst_lo, expected_dst_hi = entry["s_from"], entry["s_to"]
    else:
        expected_src_lo, expected_src_hi = entry["s_from"], entry["s_to"]
        expected_dst_lo, expected_dst_hi = entry["d_from"], entry["d_to"]

    if e_proto in {"tcp", "udp"}:
        assert q_src_port is not None and q_dst_port is not None
        if not _port_range_matches(q_src_port, expected_src_lo, expected_src_hi):
            return ("NO_MATCH", "source port mismatch")
        if not _port_range_matches(q_dst_port, expected_dst_lo, expected_dst_hi):
            return ("NO_MATCH", "destination port mismatch")

    if direction == "reverse" and "est" in tcp_rules:
        if q_tcp_flags is not None and not ({"ack", "rst"} & set(q_tcp_flags)):
            return ("NO_MATCH", "TCP established rule requires ACK or RST flag on reverse traffic")

    return ("MATCH", f"Matched filter entry '{entry['name']}'")


def _evaluate_query(
    query: dict[str, Any],
    idx: int,
    vrfs: dict[str, dict[str, Any]],
    epgs: dict[str, dict[str, Any]],
    contracts: dict[str, dict[str, Any]],
    filters: dict[str, list[dict[str, Any]]],
) -> dict[str, Any]:
    if not isinstance(query, dict):
        raise ValueError(f"queries[{idx}] must be a JSON object.")
    qid = _require_non_empty_str(query.get("query_id", f"Q-{idx + 1}"), f"queries[{idx}].query_id")
    cons_id = _require_non_empty_str(query.get("consumer_epg"), f"{qid}.consumer_epg")
    prov_id = _require_non_empty_str(query.get("provider_epg"), f"{qid}.provider_epg")
    if cons_id not in epgs:
        raise ValueError(f"{qid}.consumer_epg '{cons_id}' is not defined in epgs.")
    if prov_id not in epgs:
        raise ValueError(f"{qid}.provider_epg '{prov_id}' is not defined in epgs.")

    q_proto = _normalize_proto(query.get("proto"), f"{qid}.proto")
    if q_proto is None or q_proto == "unspecified":
        raise ValueError(f"{qid}.proto must be a concrete protocol ('tcp', 'udp', 'icmp').")
    q_src_port = _parse_query_port(query.get("src_port"), f"{qid}.src_port")
    q_dst_port = _parse_query_port(query.get("dst_port"), f"{qid}.dst_port")
    direction = _require_non_empty_str(query.get("direction", "forward"), f"{qid}.direction").lower()
    if direction not in {"forward", "reverse"}:
        raise ValueError(f"{qid}.direction must be 'forward' or 'reverse'.")
    raw_flags = query.get("tcp_flags")
    q_tcp_flags: list[str] | None = None
    if raw_flags is not None:
        if not isinstance(raw_flags, list):
            raise ValueError(f"{qid}.tcp_flags must be a JSON array or null.")
        q_tcp_flags = [_require_non_empty_str(f, f"{qid}.tcp_flags").lower() for f in raw_flags]

    cons = epgs[cons_id]
    prov = epgs[prov_id]
    cons_vrf = vrfs[cons["vrf"]]
    prov_vrf = vrfs[prov["vrf"]]
    same_vrf = cons["vrf"] == prov["vrf"]

    # Check unsupported L3Out-to-L3Out or Preferred Group combinations first
    if cons["is_l3out_extepg"] and prov["is_l3out_extepg"]:
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "UNSUPPORTED_COMBINATION",
            "matched_contract": None,
            "policy_note": None,
            "reason": "Direct L3Out ExtEPg-to-ExtEPg transit contract evaluation is unsupported without explicit transit routing model.",
        }

    if (cons["is_l3out_extepg"] and cons["pref_grp_member"] == "include") or (
        prov["is_l3out_extepg"] and prov["pref_grp_member"] == "include"
    ):
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "UNSUPPORTED_COMBINATION",
            "matched_contract": None,
            "policy_note": None,
            "reason": "L3Out ExtEPg (l3extInstP) cannot be included in VRF Preferred Group.",
        }

    if cons_vrf["enforcement"] == "unenforced" and cons_vrf["pref_grp_enabled"] is True:
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "UNSUPPORTED_COMBINATION",
            "matched_contract": None,
            "policy_note": None,
            "reason": f"VRF '{cons_vrf['vrf_id']}' combines enforcement='unenforced' with pref_grp_enabled=true.",
        }

    # Check VRF enforcement / Preferred Group for intra-VRF
    if same_vrf:
        if cons_vrf["enforcement"] is None:
            return {
                "query_id": qid,
                "consumer_epg": cons_id,
                "provider_epg": prov_id,
                "direction": direction,
                "verdict": "INSUFFICIENT_EVIDENCE",
                "matched_contract": None,
                "policy_note": None,
                "reason": f"VRF '{cons_vrf['vrf_id']}' enforcement policy (enforced/unenforced) is null.",
            }
        if cons_vrf["enforcement"] == "unenforced":
            return {
                "query_id": qid,
                "consumer_epg": cons_id,
                "provider_epg": prov_id,
                "direction": direction,
                "verdict": "POLICY_PERMITTED",
                "matched_contract": "VRF_UNENFORCED",
                "policy_note": POLICY_REACHABILITY_WARNING,
                "reason": f"Intra-VRF '{cons_vrf['vrf_id']}' has Policy Control Enforcement Unenforced.",
            }
        if cons["pref_grp_member"] == "include" and prov["pref_grp_member"] == "include":
            if cons_vrf["pref_grp_enabled"] is True:
                return {
                    "query_id": qid,
                    "consumer_epg": cons_id,
                    "provider_epg": prov_id,
                    "direction": direction,
                    "verdict": "POLICY_PERMITTED",
                    "matched_contract": "VRF_PREFERRED_GROUP",
                    "policy_note": POLICY_REACHABILITY_WARNING,
                    "reason": f"Both EPGs belong to enabled Preferred Group in VRF '{cons_vrf['vrf_id']}'.",
                }
            if cons_vrf["pref_grp_enabled"] is None:
                return {
                    "query_id": qid,
                    "consumer_epg": cons_id,
                    "provider_epg": prov_id,
                    "direction": direction,
                    "verdict": "INSUFFICIENT_EVIDENCE",
                    "matched_contract": None,
                    "policy_note": None,
                    "reason": f"Both EPGs are Preferred Group members, but VRF '{cons_vrf['vrf_id']}'.pref_grp_enabled is null.",
                }

    # Evaluate explicit shared contracts (consumer consumes, provider provides)
    shared_contracts = [c for c in cons["consumes"] if c in set(prov["provides"])]
    if not shared_contracts:
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "POLICY_DENIED",
            "matched_contract": None,
            "policy_note": None,
            "reason": f"No common consumed/provided contract between '{cons_id}' and '{prov_id}'.",
        }

    denial_reasons: list[str] = []
    insufficient_reasons: list[str] = []
    unsupported_reasons: list[str] = []

    for cname in shared_contracts:
        contract = contracts.get(cname)
        if contract is None:
            insufficient_reasons.append(f"Contract '{cname}' definition is missing from contracts[].")
            continue
        scope = contract["scope"]
        if scope is None:
            insufficient_reasons.append(f"Contract '{cname}' scope is null.")
            continue

        # Scope check
        if scope == "app-profile":
            if cons["app_profile"] is None or prov["app_profile"] is None:
                insufficient_reasons.append(f"Contract '{cname}' has scope='app-profile' but EPG app_profile is null.")
                continue
            if cons["tenant"] != prov["tenant"] or cons["app_profile"] != prov["app_profile"] or not same_vrf:
                denial_reasons.append(
                    f"Contract '{cname}' scope='app-profile' does not span '{cons_id}' -> '{prov_id}'."
                )
                continue
        elif scope == "context":
            if not same_vrf:
                denial_reasons.append(
                    f"Contract '{cname}' scope='context' does not span cross-VRF '{cons['vrf']}' -> '{prov['vrf']}'."
                )
                continue
        elif scope == "tenant":
            if cons["tenant"] != prov["tenant"]:
                denial_reasons.append(
                    f"Contract '{cname}' scope='tenant' does not span cross-tenant '{cons['tenant']}' -> '{prov['tenant']}'."
                )
                continue

        for subj in contract["subjects"]:
            both = subj["apply_both_directions"]
            rev_ports = subj["reverse_filter_ports"]
            if both is None or (direction == "reverse" and rev_ports is None):
                insufficient_reasons.append(f"Subject '{cname}/{subj['name']}' direction/reverseFilterPorts is null.")
                continue
            if both is False and rev_ports is True:
                unsupported_reasons.append(
                    f"Subject '{cname}/{subj['name']}' sets reverse_filter_ports=true with apply_both_directions=false."
                )
                continue
            if direction == "reverse" and both is False:
                denial_reasons.append(
                    f"Subject '{cname}/{subj['name']}' is unidirectional (apply_both_directions=false); reverse traffic denied."
                )
                continue

            for fname in subj["filters"]:
                for entry in filters[fname]:
                    res, detail = _entry_matches_flow(
                        entry,
                        q_proto=q_proto,
                        q_src_port=q_src_port,
                        q_dst_port=q_dst_port,
                        q_tcp_flags=q_tcp_flags,
                        direction=direction,
                        reverse_ports=bool(rev_ports),
                    )
                    if res == "MATCH":
                        return {
                            "query_id": qid,
                            "consumer_epg": cons_id,
                            "provider_epg": prov_id,
                            "direction": direction,
                            "verdict": "POLICY_PERMITTED",
                            "matched_contract": f"{cname}/{subj['name']}/{fname}/{entry['name']}",
                            "policy_note": POLICY_REACHABILITY_WARNING,
                            "reason": f"Permitted by '{cname}' ({scope} scope): {detail}.",
                        }
                    if res == "UNSUPPORTED":
                        unsupported_reasons.append(detail)
                    elif res == "INSUFFICIENT":
                        insufficient_reasons.append(detail)
                    else:
                        denial_reasons.append(f"{cname}/{subj['name']}/{fname}: {detail}")

    if unsupported_reasons:
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "UNSUPPORTED_COMBINATION",
            "matched_contract": None,
            "policy_note": None,
            "reason": "; ".join(unsupported_reasons),
        }
    if insufficient_reasons:
        return {
            "query_id": qid,
            "consumer_epg": cons_id,
            "provider_epg": prov_id,
            "direction": direction,
            "verdict": "INSUFFICIENT_EVIDENCE",
            "matched_contract": None,
            "policy_note": None,
            "reason": "; ".join(insufficient_reasons),
        }
    return {
        "query_id": qid,
        "consumer_epg": cons_id,
        "provider_epg": prov_id,
        "direction": direction,
        "verdict": "POLICY_DENIED",
        "matched_contract": None,
        "policy_note": None,
        "reason": "; ".join(denial_reasons) if denial_reasons else "No matching contract filter entry.",
    }


def evaluate_contract_matrix(data: dict[str, Any]) -> dict[str, Any]:
    """Evaluate all consumer -> provider ACI contract queries."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")
    vrfs = _parse_vrfs(data.get("vrfs"))
    epgs = _parse_epgs(data.get("epgs"), vrfs)
    filters = _parse_filters(data.get("filters"))
    contracts = _parse_contracts(data.get("contracts"), filters)

    raw_queries = data.get("queries")
    if not isinstance(raw_queries, list) or not raw_queries:
        raise ValueError("'queries' must be a non-empty JSON array.")

    results = [_evaluate_query(q, idx, vrfs, epgs, contracts, filters) for idx, q in enumerate(raw_queries)]
    verdict_counts = {
        "POLICY_PERMITTED": 0,
        "POLICY_DENIED": 0,
        "INSUFFICIENT_EVIDENCE": 0,
        "UNSUPPORTED_COMBINATION": 0,
    }
    for res in results:
        verdict_counts[res["verdict"]] += 1

    if verdict_counts["UNSUPPORTED_COMBINATION"] > 0:
        status = "FAIL"
    elif verdict_counts["INSUFFICIENT_EVIDENCE"] > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-contract-matrix",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "policy_reachability_warning": POLICY_REACHABILITY_WARNING,
        "status": status,
        "summary": {
            "queries_evaluated": len(results),
            "verdict_counts": verdict_counts,
        },
        "evaluations": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI Contract Policy Matrix Evaluator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON contract matrix fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = evaluate_contract_matrix(data)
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
