#!/usr/bin/env python3
"""Offline Cisco ACI Tenant Logical Dependency Graph Mapper.

Builds the ACI tenant logical dependency graph:
  fvTenant -> fvCtx (VRF) -> fvBD (Bridge Domain) -> fvSubnet -> fvAp -> fvAEPg

Detects structural gaps and misconfigurations:
  - MISSING_VRF_LINK: Bridge Domain references a missing or null VRF (fvRsCtx)
  - ORPHANED_EPG: EPG references a missing or null Bridge Domain (fvRsBd)
  - ORPHANED_BD: Bridge Domain has zero attached EPGs (unused L2/L3 domain)
  - MISSING_GATEWAY: Routed Bridge Domain with attached EPGs has zero fvSubnets
  - UNUSED_VRF / EMPTY_APP_PROFILE: Unreferenced VRFs or App Profiles without EPGs
  - INSUFFICIENT_EVIDENCE: Null telemetry on subnets, unicast_routing, or domains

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


def _validate_subnet_entry(raw: Any, context: str) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raise ValueError(f"{context} must be a JSON object.")
    ip_text = _require_non_empty_str(raw.get("ip"), f"{context}.ip")
    try:
        iface = ipaddress.ip_interface(ip_text)
    except ValueError as exc:
        raise ValueError(f"Invalid fvSubnet IP '{ip_text}' in {context}: {exc}") from exc
    if iface.network.prefixlen < 31 and (iface.ip == iface.network.network_address or iface.ip == iface.network.broadcast_address):
        raise ValueError(f"fvSubnet '{ip_text}' in {context} must use a host/SVI IP, not network/broadcast address.")
    raw_scope = raw.get("scope", ["private"])
    if isinstance(raw_scope, str):
        scopes = [s.strip().lower() for s in raw_scope.split(",") if s.strip()]
    elif isinstance(raw_scope, list):
        scopes = [_require_non_empty_str(s, f"{context}.scope").lower() for s in raw_scope]
    else:
        raise ValueError(f"{context}.scope must be a list or comma-separated string.")
    valid_scopes = {"private", "public", "shared"}
    if not scopes or any(s not in valid_scopes for s in scopes):
        raise ValueError(f"{context}.scope contains invalid values {scopes}; expected subset of {sorted(valid_scopes)}.")
    return {
        "ip": str(iface),
        "cidr": str(iface.network),
        "scope": sorted(set(scopes)),
    }


def _resolve_in_tenant_or_common(
    name: str,
    local_map: dict[str, Any],
    common_map: dict[str, Any],
) -> tuple[str | None, str | None]:
    """Return (resolved_tenant, resolved_name) checking local tenant first, then 'common'."""
    if name in local_map:
        return ("local", name)
    if name in common_map:
        return ("common", name)
    return (None, None)


def map_tenant_dependencies(data: dict[str, Any]) -> dict[str, Any]:
    """Build fvTenant -> fvCtx -> fvBD -> fvSubnet -> fvAp -> fvAEPg graph and audit gaps."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")
    raw_tenants = data.get("tenants")
    if not isinstance(raw_tenants, list) or not raw_tenants:
        raise ValueError("'tenants' must be a non-empty JSON array.")

    tenants_parsed: dict[str, dict[str, Any]] = {}
    for t_idx, raw_t in enumerate(raw_tenants):
        if not isinstance(raw_t, dict):
            raise ValueError(f"tenants[{t_idx}] must be a JSON object.")
        t_name = _require_non_empty_str(raw_t.get("name"), f"tenants[{t_idx}].name")
        if t_name in tenants_parsed:
            raise ValueError(f"Duplicate tenant '{t_name}'.")

        vrfs: dict[str, dict[str, Any]] = {}
        raw_vrfs = raw_t.get("vrfs", [])
        if not isinstance(raw_vrfs, list):
            raise ValueError(f"tenants[{t_name}].vrfs must be a JSON array.")
        for v_idx, raw_v in enumerate(raw_vrfs):
            if not isinstance(raw_v, dict):
                raise ValueError(f"tenants[{t_name}].vrfs[{v_idx}] must be an object.")
            v_name = _require_non_empty_str(raw_v.get("name"), f"tenants[{t_name}].vrfs[{v_idx}].name")
            if v_name in vrfs:
                raise ValueError(f"Duplicate VRF '{v_name}' in tenant '{t_name}'.")
            enf = _optional_str(raw_v.get("pcEnfPref", "enforced"), f"tenants[{t_name}].vrfs[{v_name}].pcEnfPref")
            if enf is not None and enf.lower() not in {"enforced", "unenforced"}:
                raise ValueError(f"VRF '{v_name}' pcEnfPref must be 'enforced' or 'unenforced'.")
            vrfs[v_name] = {"name": v_name, "pcEnfPref": enf.lower() if enf else None}

        bds: dict[str, dict[str, Any]] = {}
        raw_bds = raw_t.get("bridge_domains", [])
        if not isinstance(raw_bds, list):
            raise ValueError(f"tenants[{t_name}].bridge_domains must be a JSON array.")
        for b_idx, raw_b in enumerate(raw_bds):
            if not isinstance(raw_b, dict):
                raise ValueError(f"tenants[{t_name}].bridge_domains[{b_idx}] must be an object.")
            b_name = _require_non_empty_str(raw_b.get("name"), f"tenants[{t_name}].bridge_domains[{b_idx}].name")
            if b_name in bds:
                raise ValueError(f"Duplicate BD '{b_name}' in tenant '{t_name}'.")
            vrf_ref = _optional_str(raw_b.get("vrf"), f"tenants[{t_name}].bridge_domains[{b_name}].vrf")
            unicast = _optional_bool(raw_b.get("unicast_routing"), f"tenants[{t_name}].bridge_domains[{b_name}].unicast_routing")
            raw_subs = raw_b.get("subnets")
            subnets: list[dict[str, Any]] | None
            if raw_subs is None:
                subnets = None
            elif isinstance(raw_subs, list):
                subnets = [
                    _validate_subnet_entry(s, f"tenants[{t_name}].bridge_domains[{b_name}].subnets[{s_idx}]")
                    for s_idx, s in enumerate(raw_subs)
                ]
            else:
                raise ValueError(f"tenants[{t_name}].bridge_domains[{b_name}].subnets must be a JSON array or null.")
            bds[b_name] = {
                "name": b_name,
                "vrf": vrf_ref,
                "unicast_routing": unicast,
                "subnets": subnets,
            }

        aps: dict[str, dict[str, Any]] = {}
        raw_aps = raw_t.get("app_profiles", [])
        if not isinstance(raw_aps, list):
            raise ValueError(f"tenants[{t_name}].app_profiles must be a JSON array.")
        for a_idx, raw_a in enumerate(raw_aps):
            if not isinstance(raw_a, dict):
                raise ValueError(f"tenants[{t_name}].app_profiles[{a_idx}] must be an object.")
            a_name = _require_non_empty_str(raw_a.get("name"), f"tenants[{t_name}].app_profiles[{a_idx}].name")
            if a_name in aps:
                raise ValueError(f"Duplicate App Profile '{a_name}' in tenant '{t_name}'.")
            raw_epgs = raw_a.get("epgs", [])
            if not isinstance(raw_epgs, list):
                raise ValueError(f"tenants[{t_name}].app_profiles[{a_name}].epgs must be a JSON array.")
            epgs: dict[str, dict[str, Any]] = {}
            for e_idx, raw_e in enumerate(raw_epgs):
                if not isinstance(raw_e, dict):
                    raise ValueError(f"tenants[{t_name}].app_profiles[{a_name}].epgs[{e_idx}] must be an object.")
                e_name = _require_non_empty_str(raw_e.get("name"), f"tenants[{t_name}].app_profiles[{a_name}].epgs[{e_idx}].name")
                if e_name in epgs:
                    raise ValueError(f"Duplicate EPG '{e_name}' in App Profile '{t_name}/{a_name}'.")
                bd_ref = _optional_str(raw_e.get("bd"), f"tenants[{t_name}].app_profiles[{a_name}].epgs[{e_name}].bd")
                raw_doms = raw_e.get("domains")
                domains: list[str] | None = None
                if raw_doms is not None:
                    if not isinstance(raw_doms, list):
                        raise ValueError(f"EPG '{t_name}/{a_name}/{e_name}'.domains must be an array or null.")
                    domains = [_require_non_empty_str(d, f"{e_name}.domains[{i}]") for i, d in enumerate(raw_doms)]
                epgs[e_name] = {"name": e_name, "bd": bd_ref, "domains": domains}
            aps[a_name] = {"name": a_name, "epgs": epgs}

        tenants_parsed[t_name] = {
            "name": t_name,
            "vrfs": vrfs,
            "bridge_domains": bds,
            "app_profiles": aps,
        }

    common_tenant = tenants_parsed.get("common", {"vrfs": {}, "bridge_domains": {}})
    common_vrfs = common_tenant["vrfs"]
    common_bds = common_tenant["bridge_domains"]

    edges: list[dict[str, str]] = []
    findings: list[dict[str, Any]] = []
    tenant_summaries: list[dict[str, Any]] = []

    counts = {
        "tenants": len(tenants_parsed),
        "vrfs": 0,
        "bridge_domains": 0,
        "subnets": 0,
        "app_profiles": 0,
        "epgs": 0,
        "missing_vrf_links": 0,
        "orphaned_epgs": 0,
        "orphaned_bds": 0,
        "missing_gateways": 0,
        "insufficient_evidence": 0,
        "contradictions": 0,
    }

    # Precompute cross-tenant references to common objects as well
    vrf_bd_usage: dict[tuple[str, str], list[str]] = {}
    bd_epg_usage: dict[tuple[str, str], list[str]] = {}

    for t_name, t_obj in tenants_parsed.items():
        for v_name in t_obj["vrfs"]:
            vrf_bd_usage.setdefault((t_name, v_name), [])
        for b_name in t_obj["bridge_domains"]:
            bd_epg_usage.setdefault((t_name, b_name), [])

    for t_name, t_obj in tenants_parsed.items():
        t_node = f"fvTenant:{t_name}"
        counts["vrfs"] += len(t_obj["vrfs"])
        counts["bridge_domains"] += len(t_obj["bridge_domains"])
        counts["app_profiles"] += len(t_obj["app_profiles"])

        for v_name in t_obj["vrfs"]:
            edges.append({"from": t_node, "to": f"fvCtx:{t_name}/{v_name}", "relation": "contains"})

        for b_name, b_obj in t_obj["bridge_domains"].items():
            bd_node = f"fvBD:{t_name}/{b_name}"
            vrf_ref = b_obj["vrf"]
            if vrf_ref is None:
                counts["missing_vrf_links"] += 1
                findings.append(
                    {
                        "severity": "FAIL",
                        "type": "MISSING_VRF_LINK",
                        "tenant": t_name,
                        "object": b_name,
                        "message": f"Bridge Domain '{t_name}/{b_name}' has fvRsCtx=null (missing VRF link).",
                    }
                )
            else:
                scope, resolved_vrf = _resolve_in_tenant_or_common(vrf_ref, t_obj["vrfs"], common_vrfs)
                if resolved_vrf is None:
                    counts["missing_vrf_links"] += 1
                    findings.append(
                        {
                            "severity": "FAIL",
                            "type": "MISSING_VRF_LINK",
                            "tenant": t_name,
                            "object": b_name,
                            "message": f"Bridge Domain '{t_name}/{b_name}' references missing VRF '{vrf_ref}'.",
                        }
                    )
                else:
                    vrf_owner = t_name if scope == "local" else "common"
                    vrf_bd_usage.setdefault((vrf_owner, resolved_vrf), []).append(f"{t_name}/{b_name}")
                    edges.append({"from": f"fvCtx:{vrf_owner}/{resolved_vrf}", "to": bd_node, "relation": "fvRsCtx"})

            if b_obj["subnets"] is not None:
                counts["subnets"] += len(b_obj["subnets"])
                for sub in b_obj["subnets"]:
                    edges.append({"from": bd_node, "to": f"fvSubnet:{t_name}/{b_name}/{sub['ip']}", "relation": "contains"})
            else:
                counts["insufficient_evidence"] += 1
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "INSUFFICIENT_EVIDENCE",
                        "tenant": t_name,
                        "object": b_name,
                        "message": f"Bridge Domain '{t_name}/{b_name}' has subnets=null (missing fvSubnet telemetry).",
                    }
                )

            if b_obj["unicast_routing"] is None:
                counts["insufficient_evidence"] += 1
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "INSUFFICIENT_EVIDENCE",
                        "tenant": t_name,
                        "object": b_name,
                        "message": f"Bridge Domain '{t_name}/{b_name}' has unicast_routing=null.",
                    }
                )
            elif b_obj["unicast_routing"] is False and b_obj["subnets"]:
                if any("public" in s["scope"] or "shared" in s["scope"] for s in b_obj["subnets"]):
                    counts["contradictions"] += 1
                    findings.append(
                        {
                            "severity": "FAIL",
                            "type": "CONTRADICTORY_BD_ROUTING",
                            "tenant": t_name,
                            "object": b_name,
                            "message": (
                                f"Contradiction on '{t_name}/{b_name}': unicast_routing=false while "
                                "fvSubnet carries public/shared scope."
                            ),
                        }
                    )

        for a_name, a_obj in t_obj["app_profiles"].items():
            ap_node = f"fvAp:{t_name}/{a_name}"
            edges.append({"from": t_node, "to": ap_node, "relation": "contains"})
            if not a_obj["epgs"]:
                findings.append(
                    {
                        "severity": "WARN",
                        "type": "EMPTY_APP_PROFILE",
                        "tenant": t_name,
                        "object": a_name,
                        "message": f"Application Profile '{t_name}/{a_name}' contains zero EPGs.",
                    }
                )
            for e_name, e_obj in a_obj["epgs"].items():
                counts["epgs"] += 1
                epg_node = f"fvAEPg:{t_name}/{a_name}/{e_name}"
                edges.append({"from": ap_node, "to": epg_node, "relation": "contains"})
                bd_ref = e_obj["bd"]
                if bd_ref is None:
                    counts["orphaned_epgs"] += 1
                    findings.append(
                        {
                            "severity": "FAIL",
                            "type": "ORPHANED_EPG",
                            "tenant": t_name,
                            "object": f"{a_name}/{e_name}",
                            "message": f"EPG '{t_name}/{a_name}/{e_name}' has fvRsBd=null (no Bridge Domain linked).",
                        }
                    )
                else:
                    scope, resolved_bd = _resolve_in_tenant_or_common(bd_ref, t_obj["bridge_domains"], common_bds)
                    if resolved_bd is None:
                        counts["orphaned_epgs"] += 1
                        findings.append(
                            {
                                "severity": "FAIL",
                                "type": "ORPHANED_EPG",
                                "tenant": t_name,
                                "object": f"{a_name}/{e_name}",
                                "message": f"EPG '{t_name}/{a_name}/{e_name}' references missing Bridge Domain '{bd_ref}'.",
                            }
                        )
                    else:
                        bd_owner = t_name if scope == "local" else "common"
                        bd_epg_usage.setdefault((bd_owner, resolved_bd), []).append(f"{t_name}/{a_name}/{e_name}")
                        edges.append({"from": epg_node, "to": f"fvBD:{bd_owner}/{resolved_bd}", "relation": "fvRsBd"})

                if e_obj["domains"] is None:
                    counts["insufficient_evidence"] += 1
                    findings.append(
                        {
                            "severity": "WARN",
                            "type": "INSUFFICIENT_EVIDENCE",
                            "tenant": t_name,
                            "object": f"{a_name}/{e_name}",
                            "message": f"EPG '{t_name}/{a_name}/{e_name}' has domains=null (missing fvRsDomAtt telemetry).",
                        }
                    )

        tenant_summaries.append(
            {
                "tenant": t_name,
                "vrf_count": len(t_obj["vrfs"]),
                "bd_count": len(t_obj["bridge_domains"]),
                "app_profile_count": len(t_obj["app_profiles"]),
                "epg_count": sum(len(a["epgs"]) for a in t_obj["app_profiles"].values()),
            }
        )

    # Check orphaned BDs, missing gateways, and unused VRFs after full cross-reference pass
    for (t_name, b_name), attached_epgs in sorted(bd_epg_usage.items()):
        b_obj = tenants_parsed[t_name]["bridge_domains"][b_name]
        if not attached_epgs:
            counts["orphaned_bds"] += 1
            findings.append(
                {
                    "severity": "WARN",
                    "type": "ORPHANED_BD",
                    "tenant": t_name,
                    "object": b_name,
                    "message": f"Bridge Domain '{t_name}/{b_name}' is orphaned (zero EPGs attached).",
                }
            )
        if b_obj["unicast_routing"] is True and b_obj["subnets"] == [] and attached_epgs:
            counts["missing_gateways"] += 1
            findings.append(
                {
                    "severity": "FAIL",
                    "type": "MISSING_GATEWAY",
                    "tenant": t_name,
                    "object": b_name,
                    "message": (
                        f"Bridge Domain '{t_name}/{b_name}' has unicast_routing=true and active EPGs "
                        f"{attached_epgs} but zero fvSubnet gateways."
                    ),
                }
            )

    for (t_name, v_name), attached_bds in sorted(vrf_bd_usage.items()):
        if not attached_bds:
            findings.append(
                {
                    "severity": "WARN",
                    "type": "UNUSED_VRF",
                    "tenant": t_name,
                    "object": v_name,
                    "message": f"VRF '{t_name}/{v_name}' has zero Bridge Domains attached.",
                }
            )

    has_fail = any(f["severity"] == "FAIL" for f in findings)
    has_warn = any(f["severity"] == "WARN" for f in findings)
    status = "FAIL" if has_fail else ("WARN" if has_warn else "PASS")

    return {
        "tool": "aci-tenant-dependency-map",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "status": status,
        "summary": counts,
        "tenants": tenant_summaries,
        "dependency_graph": {
            "edge_count": len(edges),
            "edges": edges,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI Tenant Dependency Graph Mapper (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON tenant model fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = map_tenant_dependencies(data)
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
