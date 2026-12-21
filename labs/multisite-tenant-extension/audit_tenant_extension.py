#!/usr/bin/env python3
"""Offline Multi-Site Tenant L3VNI & Stretched L2VNI Extension Auditor.

Audits multi-site tenant consistency across MSD-EUROFORGE member fabrics
(FAB-ALPHA, FAB-BETA, FAB-GAMMA) for:
- L3VNI alignment, VRF presence, BGW deployment, and NVE L3VNI attachment
- Inter-site Route Target consistency and per-site RD uniqueness
- Stretched L2VNI extension boundaries, VRF bindings, VLAN mappings,
  distributed Anycast Gateway IP/MAC parity, and BGW multisite ingress-replication
- Cross-tenant L3VNI/L2VNI collisions and missing/incomplete site evidence

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import re
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

_HEX12_RE = re.compile(r"^[0-9a-f]{12}$")


def _require_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _validate_vni(value: Any, context: str, *, allow_none: bool = False) -> int | None:
    if value is None:
        if allow_none:
            return None
        raise ValueError(f"Field '{context}' must be an integer VNI (1..16777215).")
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 16777215):
        raise ValueError(f"Invalid VNI '{value}' in {context}; expected 1..16777215.")
    return value


def _validate_vlan(value: Any, context: str, *, allow_none: bool = False) -> int | None:
    if value is None:
        if allow_none:
            return None
        raise ValueError(f"Field '{context}' must be a VLAN integer (1..4094).")
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 4094):
        raise ValueError(f"Invalid VLAN '{value}' in {context}; expected 1..4094.")
    return value


def _validate_opt_bool(value: Any, context: str) -> bool | None:
    if value is None:
        return None
    if not isinstance(value, bool):
        raise ValueError(f"Field '{context}' must be a JSON boolean or null.")
    return value


def _normalize_mac(value: Any, context: str) -> str:
    raw = _require_str(value, context).lower()
    cleaned = raw.replace(":", "").replace("-", "").replace(".", "")
    if not _HEX12_RE.match(cleaned):
        raise ValueError(f"Invalid MAC address '{value}' in {context}.")
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def _validate_ip_if(value: Any, context: str) -> str:
    raw = _require_str(value, context)
    try:
        iface = ipaddress.ip_interface(raw)
    except ValueError as exc:
        raise ValueError(f"Invalid IP interface '{value}' in {context}: {exc}") from exc
    if iface.network.prefixlen in (0, 32, 128) and "/" not in raw:
        raise ValueError(f"Anycast gateway '{value}' in {context} must include prefix length (e.g. 10.10.11.1/24).")
    return str(iface)


def _normalize_rt(raw: Any, context: str) -> str:
    text = _require_str(raw, context)
    if text.lower().startswith("target:"):
        text = text[7:].strip()
    parts = text.split(":")
    if len(parts) != 2 or not parts[1].strip().isdigit():
        raise ValueError(f"Invalid RT '{raw}' in {context}; expected 'ASN:NN' or 'IPv4:NN'.")
    admin, nn_str = parts[0].strip(), parts[1].strip()
    nn = int(nn_str)
    if admin.isdigit():
        asn = int(admin)
        if not (1 <= asn <= 4294967295):
            raise ValueError(f"Out-of-range ASN in RT '{raw}' ({context}).")
        max_nn = 4294967295 if asn <= 65535 else 65535
        if not (0 <= nn <= max_nn):
            raise ValueError(f"Out-of-range NN in RT '{raw}' ({context}).")
        return f"{asn}:{nn}"
    try:
        ipv4 = ipaddress.IPv4Address(admin)
    except ValueError as exc:
        raise ValueError(f"Invalid IPv4 administrator in RT '{raw}' ({context}).") from exc
    if not (0 <= nn <= 65535):
        raise ValueError(f"Out-of-range NN in IPv4 RT '{raw}' ({context}).")
    return f"{ipv4}:{nn}"


def _validate_rt_list(raw: Any, context: str) -> list[str] | None:
    if raw is None:
        return None
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array or null.")
    seen: list[str] = []
    for idx, item in enumerate(raw):
        norm = _normalize_rt(item, f"{context}[{idx}]")
        if norm not in seen:
            seen.append(norm)
    return seen


def _add_finding(
    findings: list[dict[str, Any]],
    *,
    severity: str,
    category: str,
    tenant: str,
    site: str | None,
    detail: str,
    l2vni: int | None = None,
) -> None:
    findings.append({
        "severity": severity,
        "category": category,
        "tenant": tenant,
        "site": site,
        "l2vni": l2vni,
        "detail": detail,
    })


def audit_tenant_extension(data: dict[str, Any]) -> dict[str, Any]:
    """Audit multi-site tenant L3VNI and stretched L2VNI extension consistency."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    msd_fabric = _require_str(data.get("msd_fabric", "MSD-EUROFORGE"), "msd_fabric")
    ndfc_cluster = _require_str(data.get("ndfc_cluster", "ND-CLUSTER-01"), "ndfc_cluster")

    raw_sites = data.get("member_sites")
    if not isinstance(raw_sites, list) or not raw_sites:
        raise ValueError("'member_sites' must be a non-empty JSON array.")
    member_sites: list[str] = []
    for idx, s in enumerate(raw_sites):
        site_id = _require_str(s, f"member_sites[{idx}]")
        if site_id not in member_sites:
            member_sites.append(site_id)
    member_site_set = set(member_sites)

    raw_tenants = data.get("tenants")
    if not isinstance(raw_tenants, list) or not raw_tenants:
        raise ValueError("'tenants' must be a non-empty JSON array.")

    findings: list[dict[str, Any]] = []
    tenant_reports: list[dict[str, Any]] = []

    l3vni_owners: dict[int, list[str]] = {}
    l2vni_owners: dict[int, list[str]] = {}
    seen_tenants: set[str] = set()

    for t_idx, t_entry in enumerate(raw_tenants):
        if not isinstance(t_entry, dict):
            raise ValueError(f"tenants[{t_idx}] must be a JSON object.")
        tenant = _require_str(t_entry.get("tenant"), f"tenants[{t_idx}].tenant")
        if tenant in seen_tenants:
            raise ValueError(f"Duplicate tenant '{tenant}' in tenants[].")
        seen_tenants.add(tenant)

        vrf_name = _require_str(t_entry.get("vrf_name", tenant), f"tenants[{tenant}].vrf_name")
        expected_l3vni = _validate_vni(t_entry.get("expected_l3vni"), f"tenants[{tenant}].expected_l3vni")
        assert expected_l3vni is not None
        l3vni_owners.setdefault(expected_l3vni, []).append(tenant)

        raw_intended = t_entry.get("intended_sites")
        if not isinstance(raw_intended, list) or not raw_intended:
            raise ValueError(f"tenants[{tenant}].intended_sites must be a non-empty JSON array.")
        intended_sites: list[str] = []
        for i, s in enumerate(raw_intended):
            sid = _require_str(s, f"tenants[{tenant}].intended_sites[{i}]")
            if sid not in member_site_set:
                raise ValueError(f"tenants[{tenant}].intended_sites[{i}]='{sid}' is not in member_sites.")
            if sid not in intended_sites:
                intended_sites.append(sid)

        expected_rts = _validate_rt_list(
            t_entry.get("expected_inter_site_rts", []), f"tenants[{tenant}].expected_inter_site_rts"
        )
        assert expected_rts is not None

        raw_l2vnis = t_entry.get("stretched_l2vnis", [])
        if not isinstance(raw_l2vnis, list):
            raise ValueError(f"tenants[{tenant}].stretched_l2vnis must be a JSON array.")
        stretched_specs: dict[int, dict[str, Any]] = {}
        for l_idx, l_entry in enumerate(raw_l2vnis):
            if not isinstance(l_entry, dict):
                raise ValueError(f"tenants[{tenant}].stretched_l2vnis[{l_idx}] must be a JSON object.")
            l2vni = _validate_vni(l_entry.get("l2vni"), f"tenants[{tenant}].stretched_l2vnis[{l_idx}].l2vni")
            assert l2vni is not None
            if l2vni in stretched_specs:
                raise ValueError(f"Duplicate stretched L2VNI {l2vni} in tenant '{tenant}'.")
            l2vni_owners.setdefault(l2vni, []).append(tenant)

            vlan_id = _validate_vlan(l_entry.get("vlan_id"), f"tenants[{tenant}].stretched_l2vnis[{l2vni}].vlan_id")
            raw_l2_sites = l_entry.get("intended_sites")
            if not isinstance(raw_l2_sites, list) or not raw_l2_sites:
                raise ValueError(f"tenants[{tenant}].stretched_l2vnis[{l2vni}].intended_sites must be non-empty.")
            l2_intended: list[str] = []
            for i, s in enumerate(raw_l2_sites):
                sid = _require_str(s, f"tenants[{tenant}].stretched_l2vnis[{l2vni}].intended_sites[{i}]")
                if sid not in member_site_set:
                    raise ValueError(f"Site '{sid}' in L2VNI {l2vni} is not in member_sites.")
                if sid not in intended_sites:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="L2VNI_OUTSIDE_TENANT_SCOPE",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"Stretched L2VNI {l2vni} intended on '{sid}', which is not in tenant intended_sites.",
                    )
                if sid not in l2_intended:
                    l2_intended.append(sid)

            gw_ip = _validate_ip_if(
                l_entry.get("expected_anycast_gw_ip"),
                f"tenants[{tenant}].stretched_l2vnis[{l2vni}].expected_anycast_gw_ip",
            )
            gw_mac = _normalize_mac(
                l_entry.get("expected_anycast_gw_mac"),
                f"tenants[{tenant}].stretched_l2vnis[{l2vni}].expected_anycast_gw_mac",
            )
            req_ir = _validate_opt_bool(
                l_entry.get("require_multisite_ir", True),
                f"tenants[{tenant}].stretched_l2vnis[{l2vni}].require_multisite_ir",
            )
            stretched_specs[l2vni] = {
                "l2vni": l2vni,
                "vlan_id": vlan_id,
                "intended_sites": l2_intended,
                "expected_anycast_gw_ip": gw_ip,
                "expected_anycast_gw_mac": gw_mac,
                "require_multisite_ir": True if req_ir is None else req_ir,
            }

        site_deps_raw = t_entry.get("site_deployments")
        if not isinstance(site_deps_raw, dict):
            raise ValueError(f"tenants[{tenant}].site_deployments must be a JSON object.")
        for sid in site_deps_raw:
            if sid not in member_site_set:
                raise ValueError(f"tenants[{tenant}].site_deployments has unknown site '{sid}'.")

        tenant_findings_before = len(findings)
        seen_rds: dict[str, list[str]] = {}
        site_status: dict[str, str] = {}

        # Audit L3VNI & VRF deployment across all member sites
        for sid in member_sites:
            dep = site_deps_raw.get(sid)
            is_intended = sid in intended_sites

            if dep is None:
                if is_intended:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="MISSING_TENANT_SITE_EXTENSION",
                        tenant=tenant,
                        site=sid,
                        detail=f"Tenant '{tenant}' (L3VNI {expected_l3vni}) missing deployment record on intended site '{sid}'.",
                    )
                    site_status[sid] = "MISSING"
                else:
                    site_status[sid] = "NOT_EXTENDED"
                continue

            if not isinstance(dep, dict):
                raise ValueError(f"tenants[{tenant}].site_deployments[{sid}] must be a JSON object.")

            vrf_present = _validate_opt_bool(dep.get("vrf_present"), f"{tenant}.{sid}.vrf_present")
            bgw_deployed = _validate_opt_bool(dep.get("bgw_vrf_deployed"), f"{tenant}.{sid}.bgw_vrf_deployed")
            nve_attached = _validate_opt_bool(dep.get("nve_l3vni_attached"), f"{tenant}.{sid}.nve_l3vni_attached")
            obs_l3vni = _validate_vni(dep.get("l3vni"), f"{tenant}.{sid}.l3vni", allow_none=True)
            rd = dep.get("rd")
            if rd is not None:
                rd = _require_str(rd, f"{tenant}.{sid}.rd")
                if vrf_present is True:
                    seen_rds.setdefault(rd, []).append(sid)

            exp_rts = _validate_rt_list(dep.get("export_rts"), f"{tenant}.{sid}.export_rts")
            imp_rts = _validate_rt_list(dep.get("import_rts"), f"{tenant}.{sid}.import_rts")

            if not is_intended:
                if vrf_present is True or bgw_deployed is True:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="UNINTENDED_SITE_EXTENSION",
                        tenant=tenant,
                        site=sid,
                        detail=f"Tenant '{tenant}' is deployed on non-intended site '{sid}'; isolation boundary violated.",
                    )
                    site_status[sid] = "UNINTENDED"
                else:
                    site_status[sid] = "NOT_EXTENDED"
                continue

            # Intended site checks
            site_has_fail = False
            site_has_warn = False

            if vrf_present is False:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="MISSING_TENANT_SITE_EXTENSION",
                    tenant=tenant,
                    site=sid,
                    detail=f"VRF '{vrf_name}' is not present on intended site '{sid}'.",
                )
                site_has_fail = True
            elif vrf_present is None:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="INSUFFICIENT_EVIDENCE",
                    tenant=tenant,
                    site=sid,
                    detail=f"Missing vrf_present state for '{tenant}' on '{sid}'.",
                )
                site_has_warn = True

            if bgw_deployed is False:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="BGW_VRF_NOT_DEPLOYED",
                    tenant=tenant,
                    site=sid,
                    detail=f"BGW VRF/L3VNI {expected_l3vni} is not deployed on '{sid}'.",
                )
                site_has_fail = True
            elif bgw_deployed is None:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="INSUFFICIENT_EVIDENCE",
                    tenant=tenant,
                    site=sid,
                    detail=f"Missing bgw_vrf_deployed state for '{tenant}' on '{sid}'.",
                )
                site_has_warn = True

            if nve_attached is False:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="NVE_L3VNI_UNATTACHED",
                    tenant=tenant,
                    site=sid,
                    detail=f"NVE interface lacks L3VNI {expected_l3vni} associate-vrf on '{sid}'.",
                )
                site_has_fail = True
            elif nve_attached is None:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="INSUFFICIENT_EVIDENCE",
                    tenant=tenant,
                    site=sid,
                    detail=f"Missing nve_l3vni_attached state for '{tenant}' on '{sid}'.",
                )
                site_has_warn = True

            if obs_l3vni is None:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="MISSING_L3VNI",
                    tenant=tenant,
                    site=sid,
                    detail=f"Observed L3VNI is null on intended site '{sid}' (expected {expected_l3vni}).",
                )
                site_has_fail = True
            elif obs_l3vni != expected_l3vni:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="L3VNI_MISMATCH",
                    tenant=tenant,
                    site=sid,
                    detail=f"Site '{sid}' uses L3VNI {obs_l3vni}, expected {expected_l3vni} for '{tenant}'.",
                )
                site_has_fail = True

            if expected_rts:
                if exp_rts is None or imp_rts is None:
                    _add_finding(
                        findings,
                        severity="WARN",
                        category="INSUFFICIENT_EVIDENCE",
                        tenant=tenant,
                        site=sid,
                        detail=f"Missing export_rts or import_rts telemetry on '{sid}'.",
                    )
                    site_has_warn = True
                else:
                    missing_exp = sorted(set(expected_rts) - set(exp_rts))
                    missing_imp = sorted(set(expected_rts) - set(imp_rts))
                    if missing_exp or missing_imp:
                        _add_finding(
                            findings,
                            severity="FAIL",
                            category="RT_POLICY_DRIFT",
                            tenant=tenant,
                            site=sid,
                            detail=(
                                f"Site '{sid}' RT policy drift for '{tenant}': "
                                f"missing export={missing_exp}, missing import={missing_imp}."
                            ),
                        )
                        site_has_fail = True

            # Check observed L2VNIs on this site
            obs_l2_map = dep.get("l2vnis", {})
            if obs_l2_map is None:
                obs_l2_map = {}
            if not isinstance(obs_l2_map, dict):
                raise ValueError(f"{tenant}.{sid}.l2vnis must be a JSON object.")

            for raw_vni_key, l2_obs in obs_l2_map.items():
                if not str(raw_vni_key).isdigit():
                    raise ValueError(f"Invalid L2VNI key '{raw_vni_key}' in {tenant}.{sid}.l2vnis.")
                l2_num = _validate_vni(int(raw_vni_key), f"{tenant}.{sid}.l2vnis.{raw_vni_key}")
                assert l2_num is not None
                if l2_num not in stretched_specs:
                    if isinstance(l2_obs, dict) and l2_obs.get("multisite_ir_enabled") is True:
                        _add_finding(
                            findings,
                            severity="FAIL",
                            category="UNINTENDED_L2VNI_STRETCH",
                            tenant=tenant,
                            site=sid,
                            l2vni=l2_num,
                            detail=f"Non-stretched L2VNI {l2_num} has multisite_ir_enabled=true on '{sid}'.",
                        )
                        site_has_fail = True

            site_status[sid] = "FAIL" if site_has_fail else ("WARN" if site_has_warn else "ALIGNED")

        # Per-tenant duplicate RD across sites
        for rd_val, rd_sites in sorted(seen_rds.items()):
            if len(rd_sites) > 1:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="DUPLICATE_SITE_RD",
                    tenant=tenant,
                    site=",".join(rd_sites),
                    detail=f"Identical VRF RD '{rd_val}' configured across multiple sites {rd_sites}; auto-RD per VTEP/BGW recommended.",
                )

        # Audit each stretched L2VNI across member sites
        l2_audit_summaries: list[dict[str, Any]] = []
        for l2vni, spec in sorted(stretched_specs.items()):
            l2_intended_set = set(spec["intended_sites"])
            arp_values: dict[str, bool] = {}
            l2_fail = False
            l2_warn = False

            for sid in member_sites:
                dep = site_deps_raw.get(sid) or {}
                obs_l2_map = dep.get("l2vnis") or {}
                l2_obs = obs_l2_map.get(str(l2vni))
                is_l2_intended = sid in l2_intended_set

                if l2_obs is None:
                    if is_l2_intended:
                        _add_finding(
                            findings,
                            severity="FAIL",
                            category="STRETCHED_L2VNI_MISSING",
                            tenant=tenant,
                            site=sid,
                            l2vni=l2vni,
                            detail=f"Stretched L2VNI {l2vni} is missing on intended site '{sid}'.",
                        )
                        l2_fail = True
                    continue

                if not isinstance(l2_obs, dict):
                    raise ValueError(f"{tenant}.{sid}.l2vnis.{l2vni} must be a JSON object.")

                present = _validate_opt_bool(l2_obs.get("present"), f"{tenant}.{sid}.l2vnis.{l2vni}.present")
                if not is_l2_intended:
                    if present is True:
                        _add_finding(
                            findings,
                            severity="FAIL",
                            category="UNINTENDED_L2VNI_STRETCH",
                            tenant=tenant,
                            site=sid,
                            l2vni=l2vni,
                            detail=f"Stretched L2VNI {l2vni} is present on non-intended site '{sid}'.",
                        )
                        l2_fail = True
                    continue

                if present is False:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="STRETCHED_L2VNI_MISSING",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"Stretched L2VNI {l2vni} present=false on intended site '{sid}'.",
                    )
                    l2_fail = True
                    continue
                if present is None:
                    _add_finding(
                        findings,
                        severity="WARN",
                        category="INSUFFICIENT_EVIDENCE",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"Missing present state for stretched L2VNI {l2vni} on '{sid}'.",
                    )
                    l2_warn = True

                obs_vrf = l2_obs.get("vrf_name")
                if obs_vrf is not None and _require_str(obs_vrf, f"{tenant}.{sid}.l2vnis.{l2vni}.vrf_name") != vrf_name:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="L2VNI_VRF_MISMATCH",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"L2VNI {l2vni} bound to VRF '{obs_vrf}' on '{sid}', expected '{vrf_name}'.",
                    )
                    l2_fail = True

                obs_vlan = _validate_vlan(
                    l2_obs.get("vlan_id"), f"{tenant}.{sid}.l2vnis.{l2vni}.vlan_id", allow_none=True
                )
                if obs_vlan is not None and obs_vlan != spec["vlan_id"]:
                    _add_finding(
                        findings,
                        severity="WARN",
                        category="L2VNI_VLAN_DRIFT",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"L2VNI {l2vni} uses VLAN {obs_vlan} on '{sid}', expected VLAN {spec['vlan_id']}.",
                    )
                    l2_warn = True

                obs_gw_ip = l2_obs.get("anycast_gw_ip")
                if obs_gw_ip is None:
                    _add_finding(
                        findings,
                        severity="WARN",
                        category="INSUFFICIENT_EVIDENCE",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"Missing anycast_gw_ip for stretched L2VNI {l2vni} on '{sid}'.",
                    )
                    l2_warn = True
                elif _validate_ip_if(obs_gw_ip, f"{tenant}.{sid}.l2vnis.{l2vni}.anycast_gw_ip") != spec["expected_anycast_gw_ip"]:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="ANYCAST_GW_IP_MISMATCH",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=(
                            f"L2VNI {l2vni} Anycast GW IP '{obs_gw_ip}' on '{sid}' mismatches "
                            f"expected '{spec['expected_anycast_gw_ip']}'."
                        ),
                    )
                    l2_fail = True

                obs_gw_mac = l2_obs.get("anycast_gw_mac")
                if obs_gw_mac is None:
                    _add_finding(
                        findings,
                        severity="WARN",
                        category="INSUFFICIENT_EVIDENCE",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=f"Missing anycast_gw_mac for stretched L2VNI {l2vni} on '{sid}'.",
                    )
                    l2_warn = True
                elif _normalize_mac(obs_gw_mac, f"{tenant}.{sid}.l2vnis.{l2vni}.anycast_gw_mac") != spec["expected_anycast_gw_mac"]:
                    _add_finding(
                        findings,
                        severity="FAIL",
                        category="ANYCAST_GW_MAC_MISMATCH",
                        tenant=tenant,
                        site=sid,
                        l2vni=l2vni,
                        detail=(
                            f"L2VNI {l2vni} Anycast GW MAC '{obs_gw_mac}' on '{sid}' mismatches "
                            f"expected '{spec['expected_anycast_gw_mac']}'."
                        ),
                    )
                    l2_fail = True

                ir_enabled = _validate_opt_bool(
                    l2_obs.get("multisite_ir_enabled"), f"{tenant}.{sid}.l2vnis.{l2vni}.multisite_ir_enabled"
                )
                if spec["require_multisite_ir"]:
                    if ir_enabled is False:
                        _add_finding(
                            findings,
                            severity="FAIL",
                            category="MULTISITE_IR_DISABLED",
                            tenant=tenant,
                            site=sid,
                            l2vni=l2vni,
                            detail=f"Stretched L2VNI {l2vni} lacks multisite ingress-replication on '{sid}' BGW.",
                        )
                        l2_fail = True
                    elif ir_enabled is None:
                        _add_finding(
                            findings,
                            severity="WARN",
                            category="INSUFFICIENT_EVIDENCE",
                            tenant=tenant,
                            site=sid,
                            l2vni=l2vni,
                            detail=f"Missing multisite_ir_enabled state for L2VNI {l2vni} on '{sid}'.",
                        )
                        l2_warn = True

                arp_supp = _validate_opt_bool(
                    l2_obs.get("arp_suppression"), f"{tenant}.{sid}.l2vnis.{l2vni}.arp_suppression"
                )
                if arp_supp is not None:
                    arp_values[sid] = arp_supp

            if len(set(arp_values.values())) > 1:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="ARP_SUPPRESSION_DRIFT",
                    tenant=tenant,
                    site=",".join(sorted(arp_values)),
                    l2vni=l2vni,
                    detail=f"ARP suppression differs across stretched L2VNI {l2vni} sites: {arp_values}.",
                )
                l2_warn = True

            l2_audit_summaries.append({
                "l2vni": l2vni,
                "intended_sites": spec["intended_sites"],
                "status": "FAIL" if l2_fail else ("WARN" if l2_warn else "ALIGNED"),
            })

        new_findings = findings[tenant_findings_before:]
        if any(f["severity"] == "FAIL" for f in new_findings):
            t_status = "DRIFTED"
        elif new_findings:
            t_status = "WARN"
        else:
            t_status = "ALIGNED"

        tenant_reports.append({
            "tenant": tenant,
            "vrf_name": vrf_name,
            "expected_l3vni": expected_l3vni,
            "intended_sites": intended_sites,
            "site_status": site_status,
            "stretched_l2vnis": l2_audit_summaries,
            "status": t_status,
        })

    # Cross-tenant VNI collisions
    for vni, owners in sorted(l3vni_owners.items()):
        if len(owners) > 1:
            _add_finding(
                findings,
                severity="FAIL",
                category="L3VNI_COLLISION",
                tenant=",".join(owners),
                site=None,
                detail=f"L3VNI {vni} is assigned to multiple tenants {owners}.",
            )
    for vni, owners in sorted(l2vni_owners.items()):
        if len(owners) > 1:
            _add_finding(
                findings,
                severity="FAIL",
                category="L2VNI_COLLISION",
                tenant=",".join(owners),
                site=None,
                l2vni=vni,
                detail=f"L2VNI {vni} is assigned to multiple tenants {owners}.",
            )

    fail_count = sum(1 for f in findings if f["severity"] == "FAIL")
    warn_count = sum(1 for f in findings if f["severity"] == "WARN")
    if fail_count > 0:
        status = "FAIL"
    elif warn_count > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "multisite-tenant-extension",
        "simulated_evidence": True,
        "device_tested": 0,
        "msd_fabric": msd_fabric,
        "ndfc_cluster": ndfc_cluster,
        "status": status,
        "summary": {
            "member_sites": member_sites,
            "tenants_audited": len(tenant_reports),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
            "total_findings": len(findings),
        },
        "tenant_reports": tenant_reports,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site Tenant L3VNI & Stretched L2VNI Extension Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON tenant extension fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_tenant_extension(data)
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
