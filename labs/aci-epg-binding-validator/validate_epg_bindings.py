#!/usr/bin/env python3
"""Offline Cisco ACI EPG Static Binding (fvRsPathAtt) Validator.

Validates EPG static path bindings across access, port-channel (PC), and vPC
leaf attachments:
  - Verifies path topology (node existence, vPC peer-group alignment, path type)
  - Checks fabric access policy chain (AEP -> Domain -> Static VLAN Pool)
  - Detects Fault F0467 conditions (missing domain association, out-of-pool
    encapsulation, dynamic pool used for static binding, invalid tDn)
  - Detects overlapping VLAN encapsulations on the same path or same leaf
  - Detects multiple untagged/native bindings on a single path and asymmetric
    vPC vs single-leg bindings
  - Distinguishes concrete conflicts/faults from INSUFFICIENT_EVIDENCE

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
RESERVED_INFRA_VLANS = {3967, 4095}
VALID_MODES = {"regular", "native", "untagged"}
VALID_IMMEDIACY = {"immediate", "lazy"}
VALID_PATH_TYPES = {"vpc", "pc", "access"}
ENCAP_RE = re.compile(r"^vlan-(\d+)$", re.IGNORECASE)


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


def _parse_vlan_encap(value: Any, context: str) -> int:
    if isinstance(value, int) and not isinstance(value, bool):
        vlan = value
    elif isinstance(value, str):
        text = value.strip()
        match = ENCAP_RE.match(text)
        if not match:
            raise ValueError(f"Invalid VLAN encap '{value}' in {context}; expected 'vlan-<1..4094>'.")
        vlan = int(match.group(1))
    else:
        raise ValueError(f"Invalid VLAN encap '{value}' in {context}; expected 'vlan-<1..4094>'.")
    if not (1 <= vlan <= 4094):
        raise ValueError(f"Out-of-range VLAN {vlan} in {context}; expected 1..4094.")
    return vlan


def _parse_vlan_ranges(raw_ranges: Any, context: str) -> list[tuple[int, int]] | None:
    if raw_ranges is None:
        return None
    if not isinstance(raw_ranges, list):
        raise ValueError(f"Field '{context}' must be a JSON array or null.")
    ranges: list[tuple[int, int]] = []
    for idx, item in enumerate(raw_ranges):
        text = _require_non_empty_str(item, f"{context}[{idx}]")
        if "-" in text:
            parts = text.split("-")
            if len(parts) != 2 or not parts[0].strip().isdigit() or not parts[1].strip().isdigit():
                raise ValueError(f"Invalid VLAN range '{item}' in {context}[{idx}].")
            start, end = int(parts[0].strip()), int(parts[1].strip())
        elif text.isdigit():
            start = end = int(text)
        else:
            raise ValueError(f"Invalid VLAN range '{item}' in {context}[{idx}].")
        if not (1 <= start <= end <= 4094):
            raise ValueError(f"Invalid VLAN bounds {start}-{end} in {context}[{idx}].")
        ranges.append((start, end))
    return ranges


def _vlan_in_ranges(vlan: int, ranges: list[tuple[int, int]]) -> bool:
    return any(start <= vlan <= end for start, end in ranges)


def _parse_nodes(raw_nodes: Any) -> dict[int, dict[str, Any]]:
    if not isinstance(raw_nodes, list) or not raw_nodes:
        raise ValueError("'nodes' must be a non-empty JSON array.")
    nodes: dict[int, dict[str, Any]] = {}
    for idx, item in enumerate(raw_nodes):
        if not isinstance(item, dict):
            raise ValueError(f"nodes[{idx}] must be a JSON object.")
        node_id = item.get("node_id")
        if isinstance(node_id, bool) or not isinstance(node_id, int) or node_id <= 0:
            raise ValueError(f"nodes[{idx}].node_id must be a positive integer.")
        if node_id in nodes:
            raise ValueError(f"Duplicate node_id {node_id} in nodes[].")
        role = _require_non_empty_str(item.get("role", "leaf"), f"nodes[{node_id}].role").lower()
        vpc_pg = _optional_str(item.get("vpc_peer_group"), f"nodes[{node_id}].vpc_peer_group")
        port_local_vlan = _optional_bool(item.get("port_local_vlan"), f"nodes[{node_id}].port_local_vlan")
        nodes[node_id] = {
            "node_id": node_id,
            "role": role,
            "vpc_peer_group": vpc_pg,
            "port_local_vlan": bool(port_local_vlan) if port_local_vlan is not None else False,
        }
    return nodes


def _parse_vlan_pools(raw_pools: Any) -> dict[str, dict[str, Any]]:
    if raw_pools is None:
        return {}
    if not isinstance(raw_pools, list):
        raise ValueError("'vlan_pools' must be a JSON array.")
    pools: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(raw_pools):
        if not isinstance(item, dict):
            raise ValueError(f"vlan_pools[{idx}] must be a JSON object.")
        pool_id = _require_non_empty_str(item.get("pool_id"), f"vlan_pools[{idx}].pool_id")
        if pool_id in pools:
            raise ValueError(f"Duplicate pool_id '{pool_id}' in vlan_pools[].")
        alloc_mode = _require_non_empty_str(item.get("allocation_mode", "static"), f"vlan_pools[{pool_id}].allocation_mode").lower()
        if alloc_mode not in {"static", "dynamic"}:
            raise ValueError(f"vlan_pools[{pool_id}].allocation_mode must be 'static' or 'dynamic'.")
        ranges = _parse_vlan_ranges(item.get("ranges"), f"vlan_pools[{pool_id}].ranges")
        pools[pool_id] = {
            "pool_id": pool_id,
            "allocation_mode": alloc_mode,
            "ranges": ranges,
        }
    return pools


def _parse_domains(raw_domains: Any, pools: dict[str, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    if raw_domains is None:
        return {}
    if not isinstance(raw_domains, list):
        raise ValueError("'domains' must be a JSON array.")
    domains: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(raw_domains):
        if not isinstance(item, dict):
            raise ValueError(f"domains[{idx}] must be a JSON object.")
        domain_id = _require_non_empty_str(item.get("domain_id"), f"domains[{idx}].domain_id")
        if domain_id in domains:
            raise ValueError(f"Duplicate domain_id '{domain_id}' in domains[].")
        domain_type = _require_non_empty_str(item.get("domain_type", "phys"), f"domains[{domain_id}].domain_type").lower()
        pool_id = _optional_str(item.get("vlan_pool"), f"domains[{domain_id}].vlan_pool")
        if pool_id is not None and pools and pool_id not in pools:
            raise ValueError(f"domains[{domain_id}].vlan_pool '{pool_id}' not found in vlan_pools[].")
        raw_aeps = item.get("aeps")
        aeps: list[str] | None = None
        if raw_aeps is not None:
            if not isinstance(raw_aeps, list):
                raise ValueError(f"domains[{domain_id}].aeps must be a JSON array or null.")
            aeps = [_require_non_empty_str(a, f"domains[{domain_id}].aeps[{i}]") for i, a in enumerate(raw_aeps)]
        domains[domain_id] = {
            "domain_id": domain_id,
            "domain_type": domain_type,
            "vlan_pool": pool_id,
            "aeps": aeps,
        }
    return domains


def _parse_paths(raw_paths: Any, nodes: dict[int, dict[str, Any]]) -> dict[str, dict[str, Any]]:
    if not isinstance(raw_paths, list) or not raw_paths:
        raise ValueError("'paths' must be a non-empty JSON array.")
    paths: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(raw_paths):
        if not isinstance(item, dict):
            raise ValueError(f"paths[{idx}] must be a JSON object.")
        tdn = _require_non_empty_str(item.get("tDn"), f"paths[{idx}].tDn")
        if tdn in paths:
            raise ValueError(f"Duplicate path tDn '{tdn}' in paths[].")
        path_type = _require_non_empty_str(item.get("path_type"), f"paths[{tdn}].path_type").lower()
        if path_type not in VALID_PATH_TYPES:
            raise ValueError(f"paths[{tdn}].path_type must be one of {sorted(VALID_PATH_TYPES)}.")
        raw_path_nodes = item.get("nodes")
        if not isinstance(raw_path_nodes, list) or not raw_path_nodes:
            raise ValueError(f"paths[{tdn}].nodes must be a non-empty JSON array of node IDs.")
        path_nodes: list[int] = []
        for n_idx, nid in enumerate(raw_path_nodes):
            if isinstance(nid, bool) or not isinstance(nid, int) or nid not in nodes:
                raise ValueError(f"paths[{tdn}].nodes[{n_idx}] '{nid}' is not a defined node_id.")
            if nid not in path_nodes:
                path_nodes.append(nid)
        aep = _optional_str(item.get("aep"), f"paths[{tdn}].aep")
        interface = _require_non_empty_str(item.get("interface", tdn), f"paths[{tdn}].interface")
        port_local_vlan = _optional_bool(item.get("port_local_vlan"), f"paths[{tdn}].port_local_vlan")
        paths[tdn] = {
            "tDn": tdn,
            "path_type": path_type,
            "nodes": path_nodes,
            "interface": interface,
            "aep": aep,
            "port_local_vlan": port_local_vlan,
        }
    return paths


def _check_binding_chain(
    binding: dict[str, Any],
    nodes: dict[int, dict[str, Any]],
    paths: dict[str, dict[str, Any]],
    domains: dict[str, dict[str, Any]],
    pools: dict[str, dict[str, Any]],
) -> tuple[list[str], list[str], list[str], list[str]]:
    """Return (fault_reasons, missing_reasons, contradiction_reasons, warnings) for one binding."""
    faults: list[str] = []
    missing: list[str] = []
    contradictions: list[str] = []
    warnings: list[str] = []

    tdn = binding["tDn"]
    vlan = binding["vlan"]
    reported_fault = binding["reported_fault"]

    if vlan in RESERVED_INFRA_VLANS:
        faults.append(f"VLAN {vlan} is reserved/invalid in ACI fabric (infra/reserved range).")

    path = paths.get(tdn)
    if path is None:
        faults.append(f"Fault F0467 (invalid-path): tDn '{tdn}' does not exist in fabric paths[].")
        return faults, missing, contradictions, warnings

    path_nodes = path["nodes"]
    path_type = path["path_type"]

    if path_type == "vpc":
        if len(path_nodes) != 2:
            faults.append(f"vPC path '{tdn}' must span exactly 2 leaf nodes (got {path_nodes}).")
        else:
            pg0 = nodes[path_nodes[0]]["vpc_peer_group"]
            pg1 = nodes[path_nodes[1]]["vpc_peer_group"]
            if pg0 is None or pg1 is None:
                missing.append(f"Missing vPC peer-group telemetry for nodes {path_nodes} on '{tdn}'.")
            elif pg0 != pg1:
                faults.append(
                    f"vPC peer mismatch on '{tdn}': node {path_nodes[0]} ({pg0}) != node {path_nodes[1]} ({pg1})."
                )
    elif path_type in {"access", "pc"} and len(path_nodes) != 1:
        faults.append(f"Non-vPC path '{tdn}' ({path_type}) must target exactly 1 leaf node (got {path_nodes}).")

    for nid in path_nodes:
        if nodes[nid]["role"] == "spine":
            faults.append(f"EPG static binding cannot terminate on spine node {nid} ('{tdn}').")

    aep = path["aep"]
    epg_domains = binding["epg_domains"]

    if aep is None:
        missing.append(f"Missing path AEP telemetry for '{tdn}' (cannot verify Fault F0467).")
    if epg_domains is None:
        missing.append(f"Missing EPG domain association telemetry (fvRsDomAtt=null) for '{binding['epg_dn']}'.")

    if aep is not None and epg_domains is not None:
        if not epg_domains:
            faults.append(
                f"Fault F0467 (missing-domain): EPG '{binding['epg_dn']}' has no Domain associated (fvRsDomAtt empty)."
            )
        elif not domains:
            missing.append("No fabric domains[] inventory provided to verify AEP-to-Domain chain.")
        else:
            matched_domains: list[dict[str, Any]] = []
            aep_missing_telemetry = False
            for dom_id in epg_domains:
                dom = domains.get(dom_id)
                if dom is None:
                    faults.append(f"Fault F0467: EPG references unknown domain '{dom_id}'.")
                    continue
                if dom["aeps"] is None:
                    aep_missing_telemetry = True
                elif aep in dom["aeps"]:
                    matched_domains.append(dom)

            if aep_missing_telemetry and not matched_domains:
                missing.append(f"Domain AEP mapping telemetry is null for EPG domains {epg_domains}.")
            elif not matched_domains and not aep_missing_telemetry:
                faults.append(
                    f"Fault F0467 (aep-domain-mismatch): Path AEP '{aep}' on '{tdn}' is not linked to EPG domains {epg_domains}."
                )
            elif matched_domains:
                pool_ok = False
                pool_missing = False
                dynamic_only_hit = False
                for dom in matched_domains:
                    pool_id = dom["vlan_pool"]
                    if pool_id is None:
                        pool_missing = True
                        continue
                    pool = pools.get(pool_id)
                    if pool is None or pool["ranges"] is None:
                        pool_missing = True
                        continue
                    if _vlan_in_ranges(vlan, pool["ranges"]):
                        if pool["allocation_mode"] == "static":
                            pool_ok = True
                        else:
                            dynamic_only_hit = True
                if not pool_ok:
                    if pool_missing:
                        missing.append(f"Missing VLAN pool range telemetry for domains {[d['domain_id'] for d in matched_domains]}.")
                    elif dynamic_only_hit:
                        faults.append(
                            f"Fault F0467 (dynamic-pool-static-binding): VLAN {vlan} is in a dynamic VLAN pool, "
                            "but static fvRsPathAtt requires static pool allocation."
                        )
                    else:
                        faults.append(
                            f"Fault F0467 (encap-out-of-pool): VLAN {vlan} is outside static VLAN pool ranges "
                            f"for path '{tdn}'."
                        )

    if binding["mode"] in {"native", "untagged"} and binding["instrImedcy"] == "lazy":
        warnings.append(
            f"Untagged/native binding '{binding['binding_id']}' uses lazy deployment immediacy (recommended immediate)."
        )

    if reported_fault == "F0467" and not faults and not missing:
        contradictions.append(
            f"Contradictory telemetry: APIC reports Fault F0467 on '{binding['binding_id']}' while all chain checks pass."
        )

    return faults, missing, contradictions, warnings


def validate_epg_bindings(data: dict[str, Any]) -> dict[str, Any]:
    """Validate all EPG static bindings and detect Fabric/Leaf/Path conflicts."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")
    nodes = _parse_nodes(data.get("nodes"))
    pools = _parse_vlan_pools(data.get("vlan_pools"))
    domains = _parse_domains(data.get("domains"), pools)
    paths = _parse_paths(data.get("paths"), nodes)

    raw_bindings = data.get("epg_bindings")
    if not isinstance(raw_bindings, list) or not raw_bindings:
        raise ValueError("'epg_bindings' must be a non-empty JSON array.")

    bindings: list[dict[str, Any]] = []
    seen_ids: set[str] = set()
    for idx, item in enumerate(raw_bindings):
        if not isinstance(item, dict):
            raise ValueError(f"epg_bindings[{idx}] must be a JSON object.")
        binding_id = _require_non_empty_str(item.get("binding_id", f"BIND-{idx + 1}"), f"epg_bindings[{idx}].binding_id")
        if binding_id in seen_ids:
            raise ValueError(f"Duplicate binding_id '{binding_id}'.")
        seen_ids.add(binding_id)

        tenant = _require_non_empty_str(item.get("tenant"), f"epg_bindings[{binding_id}].tenant")
        ap = _require_non_empty_str(item.get("ap"), f"epg_bindings[{binding_id}].ap")
        epg = _require_non_empty_str(item.get("epg"), f"epg_bindings[{binding_id}].epg")
        tdn = _require_non_empty_str(item.get("tDn"), f"epg_bindings[{binding_id}].tDn")
        vlan = _parse_vlan_encap(item.get("encap"), f"epg_bindings[{binding_id}].encap")
        mode = _require_non_empty_str(item.get("mode", "regular"), f"epg_bindings[{binding_id}].mode").lower()
        if mode not in VALID_MODES:
            raise ValueError(f"epg_bindings[{binding_id}].mode must be one of {sorted(VALID_MODES)}.")
        immediacy = _require_non_empty_str(item.get("instrImedcy", "immediate"), f"epg_bindings[{binding_id}].instrImedcy").lower()
        if immediacy not in VALID_IMMEDIACY:
            raise ValueError(f"epg_bindings[{binding_id}].instrImedcy must be one of {sorted(VALID_IMMEDIACY)}.")

        raw_doms = item.get("epg_domains")
        epg_domains: list[str] | None = None
        if raw_doms is not None:
            if not isinstance(raw_doms, list):
                raise ValueError(f"epg_bindings[{binding_id}].epg_domains must be a JSON array or null.")
            epg_domains = [_require_non_empty_str(d, f"epg_bindings[{binding_id}].epg_domains[{i}]") for i, d in enumerate(raw_doms)]

        reported_fault = _optional_str(item.get("fault_code"), f"epg_bindings[{binding_id}].fault_code")
        bindings.append(
            {
                "binding_id": binding_id,
                "tenant": tenant,
                "ap": ap,
                "epg": epg,
                "epg_dn": f"{tenant}/{ap}/{epg}",
                "tDn": tdn,
                "encap": f"vlan-{vlan}",
                "vlan": vlan,
                "mode": mode,
                "instrImedcy": immediacy,
                "epg_domains": epg_domains,
                "reported_fault": reported_fault.upper() if reported_fault else None,
            }
        )

    # Cross-binding conflict indexes
    by_path_vlan: dict[tuple[str, int], list[dict[str, Any]]] = defaultdict(list)
    by_leaf_vlan: dict[tuple[int, int], list[dict[str, Any]]] = defaultdict(list)
    untagged_by_path: dict[str, list[dict[str, Any]]] = defaultdict(list)
    by_epg_vlan_paths: dict[tuple[str, int], list[dict[str, Any]]] = defaultdict(list)

    for b in bindings:
        by_path_vlan[(b["tDn"], b["vlan"])].append(b)
        by_epg_vlan_paths[(b["epg_dn"], b["vlan"])].append(b)
        if b["mode"] in {"native", "untagged"}:
            untagged_by_path[b["tDn"]].append(b)
        path = paths.get(b["tDn"])
        if path is not None:
            for nid in path["nodes"]:
                by_leaf_vlan[(nid, b["vlan"])].append(b)

    binding_conflicts: dict[str, list[str]] = defaultdict(list)
    fabric_conflicts: list[dict[str, Any]] = []

    for (tdn, vlan), group in sorted(by_path_vlan.items()):
        epgs = sorted({b["epg_dn"] for b in group})
        if len(epgs) > 1:
            msg = f"SAME_PATH_ENCAP_CONFLICT: Path '{tdn}' binds vlan-{vlan} to multiple EPGs {epgs}."
            fabric_conflicts.append({"type": "SAME_PATH_ENCAP_CONFLICT", "tDn": tdn, "vlan": vlan, "epgs": epgs, "message": msg})
            for b in group:
                binding_conflicts[b["binding_id"]].append(msg)
        elif len(group) > 1:
            msg = f"DUPLICATE_PATH_BINDING: Path '{tdn}' has {len(group)} duplicate bindings for '{epgs[0]}' vlan-{vlan}."
            fabric_conflicts.append({"type": "DUPLICATE_PATH_BINDING", "tDn": tdn, "vlan": vlan, "epgs": epgs, "message": msg})
            for b in group:
                binding_conflicts[b["binding_id"]].append(msg)

    for (nid, vlan), group in sorted(by_leaf_vlan.items()):
        epgs = sorted({b["epg_dn"] for b in group})
        if len(epgs) <= 1:
            continue
        node_port_local = nodes[nid]["port_local_vlan"]
        all_paths_port_local = all(bool(paths[b["tDn"]]["port_local_vlan"]) for b in group)
        if not (node_port_local or all_paths_port_local):
            msg = (
                f"SAME_LEAF_ENCAP_CONFLICT: Leaf node {nid} maps vlan-{vlan} to multiple EPGs {epgs} "
                "without per-port VLAN scope (Fault F0467 / encap-already-in-use)."
            )
            fabric_conflicts.append({"type": "SAME_LEAF_ENCAP_CONFLICT", "node_id": nid, "vlan": vlan, "epgs": epgs, "message": msg})
            for b in group:
                binding_conflicts[b["binding_id"]].append(msg)

    for tdn, group in sorted(untagged_by_path.items()):
        if len(group) > 1:
            ids = [b["binding_id"] for b in group]
            msg = f"MULTIPLE_UNTAGGED_ON_PATH: Path '{tdn}' has multiple native/untagged bindings {ids}."
            fabric_conflicts.append({"type": "MULTIPLE_UNTAGGED_ON_PATH", "tDn": tdn, "bindings": ids, "message": msg})
            for b in group:
                binding_conflicts[b["binding_id"]].append(msg)

    # Detect asymmetric vPC vs single-leg binding for the same EPG+VLAN on overlapping vPC nodes
    for (epg_dn, vlan), group in sorted(by_epg_vlan_paths.items()):
        vpc_nodes: set[int] = set()
        for b in group:
            p = paths.get(b["tDn"])
            if p and p["path_type"] == "vpc":
                vpc_nodes.update(p["nodes"])
        for b in group:
            p = paths.get(b["tDn"])
            if p and p["path_type"] in {"access", "pc"} and set(p["nodes"]) & vpc_nodes:
                msg = (
                    f"VPC_ASYMMETRIC_BINDING: EPG '{epg_dn}' vlan-{vlan} mixes single-leaf '{b['tDn']}' "
                    f"with vPC peer nodes {sorted(vpc_nodes)}."
                )
                fabric_conflicts.append({"type": "VPC_ASYMMETRIC_BINDING", "epg": epg_dn, "vlan": vlan, "message": msg})
                binding_conflicts[b["binding_id"]].append(msg)

    results: list[dict[str, Any]] = []
    verdict_counts = {
        "VALID": 0,
        "FAULT_F0467": 0,
        "CONFLICT": 0,
        "INSUFFICIENT_EVIDENCE": 0,
    }
    contradiction_count = 0

    for b in bindings:
        faults, missing, contradictions, warnings = _check_binding_chain(b, nodes, paths, domains, pools)
        conflicts = binding_conflicts.get(b["binding_id"], [])

        if contradictions:
            verdict = "INSUFFICIENT_EVIDENCE"
            contradiction_count += 1
        elif faults:
            verdict = "FAULT_F0467"
        elif conflicts:
            verdict = "CONFLICT"
        elif missing:
            verdict = "INSUFFICIENT_EVIDENCE"
        else:
            verdict = "VALID"

        verdict_counts[verdict] += 1
        results.append(
            {
                "binding_id": b["binding_id"],
                "epg_dn": b["epg_dn"],
                "tDn": b["tDn"],
                "encap": b["encap"],
                "mode": b["mode"],
                "verdict": verdict,
                "faults": faults,
                "conflicts": conflicts,
                "missing_evidence": missing,
                "contradictions": contradictions,
                "warnings": warnings,
            }
        )

    if verdict_counts["FAULT_F0467"] > 0 or verdict_counts["CONFLICT"] > 0 or contradiction_count > 0:
        status = "FAIL"
    elif verdict_counts["INSUFFICIENT_EVIDENCE"] > 0 or any(r["warnings"] for r in results):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-epg-binding-validator",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "status": status,
        "summary": {
            "bindings_evaluated": len(results),
            "verdict_counts": verdict_counts,
            "fabric_conflict_count": len(fabric_conflicts),
            "contradiction_count": contradiction_count,
        },
        "fabric_conflicts": fabric_conflicts,
        "bindings": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI EPG Static Binding Validator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON binding fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = validate_epg_bindings(data)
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
