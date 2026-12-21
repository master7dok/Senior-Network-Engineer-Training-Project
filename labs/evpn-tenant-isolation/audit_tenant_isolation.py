#!/usr/bin/env python3
"""Offline EVPN Multi-Tenant VRF Isolation Auditor.

Audits multi-tenant VRF segmentation across an EVPN fabric:
- Verifies per-VRF L3VNI (`vni <L3VNI>`) presence and uniqueness (`1..16777215`).
- Verifies distinct Route Distinguishers (RDs) across all VRFs.
- Verifies non-overlapping export/import Route Targets across isolated tenants.
- Evaluates authorized shared-service leak policies (`provider_vrf` -> `consumer_vrf`).
- Flags accidental cross-tenant RT overlap, duplicate L3VNI reuse, duplicate RD,
  missing L3VNI, missing RTs, and drifted shared-service policies.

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


def _validate_rd(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid RD '{raw}' in {context}; expected 'ASN:NN' or 'IPv4:NN'.")
    text = raw.strip()
    if text.lower().startswith("target:"):
        raise ValueError(f"Invalid RD '{raw}' in {context}; RD must not have 'target:' prefix.")
    parts = text.split(":")
    if len(parts) != 2:
        raise ValueError(f"Invalid RD '{raw}' in {context}.")
    admin, nn_str = parts[0].strip(), parts[1].strip()
    if not nn_str.isdigit():
        raise ValueError(f"Invalid RD assigned number '{nn_str}' in {context}.")
    nn = int(nn_str)

    if admin.isdigit():
        asn = int(admin)
        if not (1 <= asn <= 4294967295):
            raise ValueError(f"Out-of-range ASN '{asn}' in RD ({context}).")
        max_nn = 4294967295 if asn <= 65535 else 65535
        if not (0 <= nn <= max_nn):
            raise ValueError(f"Out-of-range RD assigned number '{nn}' in {context}.")
        return f"{asn}:{nn}"

    try:
        ipv4 = ipaddress.IPv4Address(admin)
    except ValueError as exc:
        raise ValueError(f"Invalid RD administrator '{admin}' in {context}.") from exc
    if not (0 <= nn <= 65535):
        raise ValueError(f"Out-of-range IPv4 RD assigned number '{nn}' in {context}.")
    return f"{ipv4}:{nn}"


def _normalize_rt(raw: Any, context: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Invalid RT '{raw}' in {context}.")
    text = raw.strip()
    if text.lower().startswith("target:"):
        text = text[7:].strip()
    return _validate_rd(text, context)


def _validate_rt_list(raw: Any, context: str) -> list[str]:
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array.")
    result: list[str] = []
    for idx, item in enumerate(raw):
        rt = _normalize_rt(item, f"{context}[{idx}]")
        if rt not in result:
            result.append(rt)
    return result


def _validate_l3vni(raw: Any, context: str) -> int | None:
    if raw is None:
        return None
    if isinstance(raw, bool) or not isinstance(raw, int) or not (1 <= raw <= 16777215):
        raise ValueError(f"Invalid L3VNI '{raw}' in {context}; must be integer 1..16777215 or null.")
    return raw


def audit_tenant_isolation(data: dict[str, Any]) -> dict[str, Any]:
    """Audit EVPN multi-tenant VRF isolation and authorized shared-service leak policies."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    raw_vrfs = data.get("vrfs")
    if not isinstance(raw_vrfs, list) or not raw_vrfs:
        raise ValueError("'vrfs' must be a non-empty JSON array.")

    fabric_name = str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC"
    raw_policies = data.get("shared_service_policies", [])
    if not isinstance(raw_policies, list):
        raise ValueError("'shared_service_policies' must be a JSON array.")

    vrfs: dict[str, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_vrfs):
        if not isinstance(entry, dict):
            raise ValueError(f"vrfs[{idx}] must be a JSON object.")
        vrf_name = entry.get("vrf_name")
        if not isinstance(vrf_name, str) or not vrf_name.strip():
            raise ValueError(f"vrfs[{idx}].vrf_name must be a non-empty string.")
        vrf_name = vrf_name.strip()
        if vrf_name in vrfs:
            raise ValueError(f"Duplicate VRF name '{vrf_name}' in vrfs[].")

        tenant = str(entry.get("tenant", vrf_name)).strip() or vrf_name
        is_shared = entry.get("is_shared_service", False)
        if not isinstance(is_shared, bool):
            raise ValueError(f"vrfs[{vrf_name}].is_shared_service must be a boolean.")
        rd = _validate_rd(entry.get("rd"), f"vrfs[{vrf_name}].rd")
        l3vni = _validate_l3vni(entry.get("l3vni"), f"vrfs[{vrf_name}].l3vni")
        export_rts = _validate_rt_list(entry.get("export_rts", []), f"vrfs[{vrf_name}].export_rts")
        import_rts = _validate_rt_list(entry.get("import_rts", []), f"vrfs[{vrf_name}].import_rts")

        vrfs[vrf_name] = {
            "vrf_name": vrf_name,
            "tenant": tenant,
            "is_shared_service": is_shared,
            "rd": rd,
            "l3vni": l3vni,
            "export_rts": export_rts,
            "import_rts": import_rts,
        }

    # Parse authorized shared-service leak edges: (exporter_vrf, importer_vrf, rt)
    authorized_edges: dict[tuple[str, str, str], str] = {}
    authorized_shared_import_rts: dict[tuple[str, str], str] = {}
    parsed_policies: list[dict[str, Any]] = []
    for idx, pol in enumerate(raw_policies):
        if not isinstance(pol, dict):
            raise ValueError(f"shared_service_policies[{idx}] must be a JSON object.")
        policy_id = str(pol.get("policy_id", f"POLICY-{idx + 1}")).strip() or f"POLICY-{idx + 1}"
        provider = str(pol.get("provider_vrf", "")).strip()
        consumer = str(pol.get("consumer_vrf", "")).strip()
        if not provider or not consumer:
            raise ValueError(f"shared_service_policies[{policy_id}] requires 'provider_vrf' and 'consumer_vrf'.")
        rt = _normalize_rt(pol.get("rt"), f"shared_service_policies[{policy_id}].rt")
        return_rt_raw = pol.get("return_rt")
        return_rt = (
            _normalize_rt(return_rt_raw, f"shared_service_policies[{policy_id}].return_rt")
            if return_rt_raw is not None
            else None
        )
        authorized_edges[(provider, consumer, rt)] = policy_id
        authorized_shared_import_rts[(consumer, rt)] = policy_id
        if return_rt is not None:
            authorized_edges[(consumer, provider, return_rt)] = policy_id
            authorized_shared_import_rts[(provider, return_rt)] = policy_id
        parsed_policies.append({
            "policy_id": policy_id,
            "provider_vrf": provider,
            "consumer_vrf": consumer,
            "rt": rt,
            "return_rt": return_rt,
        })

    findings: list[dict[str, Any]] = []
    authorized_leaks: list[dict[str, Any]] = []

    def add_finding(category: str, severity: str, vrfs_involved: list[str], value: Any, detail: str) -> None:
        findings.append({
            "category": category,
            "severity": severity,
            "vrfs": vrfs_involved,
            "value": value,
            "detail": detail,
        })

    # 1. Per-VRF L3VNI and RT completeness
    by_rd: dict[str, list[str]] = {}
    by_l3vni: dict[int, list[str]] = {}

    for vrf_name, vrf in sorted(vrfs.items()):
        by_rd.setdefault(vrf["rd"], []).append(vrf_name)
        if vrf["l3vni"] is None:
            add_finding(
                "MISSING_L3VNI",
                "FAIL",
                [vrf_name],
                None,
                f"VRF '{vrf_name}' has no L3VNI configured; symmetric IRB L3 routing is non-functional.",
            )
        else:
            by_l3vni.setdefault(vrf["l3vni"], []).append(vrf_name)

        if not vrf["export_rts"]:
            add_finding(
                "MISSING_RT",
                "FAIL",
                [vrf_name],
                "export_rts",
                f"VRF '{vrf_name}' has empty export_rts; EVPN Type-5/Type-2 routes will not propagate.",
            )
        if not vrf["import_rts"]:
            add_finding(
                "MISSING_RT",
                "FAIL",
                [vrf_name],
                "import_rts",
                f"VRF '{vrf_name}' has empty import_rts; VRF cannot import remote EVPN routes.",
            )

    # 2. Duplicate RD & Duplicate L3VNI across VRFs
    for rd, names in sorted(by_rd.items()):
        if len(names) > 1:
            add_finding(
                "DUPLICATE_RD",
                "FAIL",
                names,
                rd,
                f"Route Distinguisher '{rd}' is duplicated across VRFs {names}; causes BGP EVPN route collisions.",
            )

    for l3vni, names in sorted(by_l3vni.items()):
        if len(names) > 1:
            add_finding(
                "DUPLICATE_L3VNI",
                "FAIL",
                names,
                l3vni,
                f"L3VNI {l3vni} is reused across multiple VRFs {names}; violates tenant data-plane isolation.",
            )

    # 3. Cross-tenant export -> import RT matrix
    vrf_names_sorted = sorted(vrfs)
    for exp_name in vrf_names_sorted:
        exp_vrf = vrfs[exp_name]
        exp_set = set(exp_vrf["export_rts"])
        for imp_name in vrf_names_sorted:
            if exp_name == imp_name:
                continue
            imp_vrf = vrfs[imp_name]
            if exp_vrf["tenant"] == imp_vrf["tenant"]:
                continue

            overlap_rts = sorted(exp_set & set(imp_vrf["import_rts"]))
            for rt in overlap_rts:
                policy_id = authorized_edges.get((exp_name, imp_name, rt))
                if policy_id is not None:
                    authorized_leaks.append({
                        "policy_id": policy_id,
                        "exporter_vrf": exp_name,
                        "importer_vrf": imp_name,
                        "rt": rt,
                        "status": "AUTHORIZED_SHARED_SERVICE",
                    })
                else:
                    add_finding(
                        "CROSS_TENANT_RT_OVERLAP",
                        "FAIL",
                        [exp_name, imp_name],
                        rt,
                        (
                            f"Unauthorized cross-tenant route leak: '{exp_name}' (tenant '{exp_vrf['tenant']}') "
                            f"exports RT '{rt}' imported by '{imp_name}' (tenant '{imp_vrf['tenant']}')."
                        ),
                    )

    # 4. Cross-tenant shared export RT collision (two tenants exporting identical RT)
    by_export_rt: dict[str, list[dict[str, str]]] = {}
    for vrf_name, vrf in sorted(vrfs.items()):
        for rt in vrf["export_rts"]:
            by_export_rt.setdefault(rt, []).append({"vrf": vrf_name, "tenant": vrf["tenant"]})

    for rt, owners in sorted(by_export_rt.items()):
        tenants = sorted({o["tenant"] for o in owners})
        if len(tenants) > 1:
            owner_vrfs = [o["vrf"] for o in owners]
            # Check if every pairwise export reuse is explicitly part of shared-service return policy
            all_authorized = all(
                any(
                    (o["vrf"], other["vrf"], rt) in authorized_edges
                    or (other["vrf"], o["vrf"], rt) in authorized_edges
                    for other in owners
                    if other["vrf"] != o["vrf"]
                )
                for o in owners
            )
            if not all_authorized:
                add_finding(
                    "CROSS_TENANT_RT_OVERLAP",
                    "FAIL",
                    owner_vrfs,
                    rt,
                    f"Export RT '{rt}' is reused across distinct tenants {tenants} ({owner_vrfs}).",
                )

    # 5. Validate shared-service policies against actual VRF RT configuration
    for pol in parsed_policies:
        pid = pol["policy_id"]
        prov = pol["provider_vrf"]
        cons = pol["consumer_vrf"]
        rt = pol["rt"]
        if prov not in vrfs or cons not in vrfs:
            add_finding(
                "POLICY_WARNING",
                "WARN",
                [prov, cons],
                rt,
                f"Shared-service policy '{pid}' references unknown VRF(s) ({prov} -> {cons}).",
            )
            continue
        if rt not in vrfs[prov]["export_rts"] or rt not in vrfs[cons]["import_rts"]:
            add_finding(
                "POLICY_WARNING",
                "WARN",
                [prov, cons],
                rt,
                (
                    f"Shared-service policy '{pid}' ({prov} -> {cons}, RT {rt}) is not active in "
                    "VRF export_rts/import_rts."
                ),
            )
        if pol["return_rt"] is not None:
            rrt = pol["return_rt"]
            if rrt not in vrfs[cons]["export_rts"] or rrt not in vrfs[prov]["import_rts"]:
                add_finding(
                    "POLICY_WARNING",
                    "WARN",
                    [cons, prov],
                    rrt,
                    f"Shared-service policy '{pid}' return_rt '{rrt}' is missing from VRF export/import RTs.",
                )

    counts = {
        "MISSING_L3VNI": 0,
        "DUPLICATE_L3VNI": 0,
        "DUPLICATE_RD": 0,
        "MISSING_RT": 0,
        "CROSS_TENANT_RT_OVERLAP": 0,
        "POLICY_WARNING": 0,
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
        "tool": "evpn-tenant-isolation",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "vrfs_evaluated": len(vrfs),
            "policies_evaluated": len(parsed_policies),
            "authorized_shared_leaks": len(authorized_leaks),
            "total_findings": len(findings),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
            "category_counts": counts,
        },
        "authorized_leaks": authorized_leaks,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN Multi-Tenant VRF Isolation Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VRF & shared-service policy file")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_tenant_isolation(data)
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
