#!/usr/bin/env python3
"""Offline Cisco ACI Endpoint Plane Reconciliation Tool (Leaf EPM vs Spine COOP vs APIC).

Cross-reconciles three ACI endpoint planes per endpoint record:
  1. Leaf EPM Table (show system internal epm endpoint / remote XR cache)
  2. Spine COOP Oracle (show coop internal info repo ep)
  3. APIC View (fvCEp / fvIp / BD learning policy)

Detects concrete endpoint failure modes:
  - SILENT_HOST: Expected/APIC-known host absent from both Leaf EPM and Spine COOP
  - STALE_REMOTE_CACHE: Remote leaf XR cache points to outdated TEP IP
  - MISSING_IP_GLEANING: MAC learned in Leaf EPM without expected IP gleaned
  - LIMIT_IP_LEARN_TO_SUBNET_DROP: Expected IP outside BD subnets dropped by
    limitIpLearnToSubnet=true
  - COOP_EPM_TEP_MISMATCH: Local Leaf EPM TEP disagrees with Spine COOP TEP
  - APIC_EPM_DRIFT: APIC fvCEp location or IP diverges from Leaf EPM / COOP
  - CONTRADICTORY_TELEMETRY / INSUFFICIENT_EVIDENCE: Impossible or null telemetry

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
MAC_RE = re.compile(r"^([0-9a-fA-F]{2}[:-]){5}[0-9a-fA-F]{2}$")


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


def _validate_mac(value: Any, context: str) -> str:
    text = _require_non_empty_str(value, context)
    if not MAC_RE.match(text):
        raise ValueError(f"Invalid MAC address '{value}' in {context}.")
    return text.replace("-", ":").upper()


def _validate_optional_ip(value: Any, context: str) -> str | None:
    if value is None:
        return None
    text = _require_non_empty_str(value, context)
    try:
        return str(ipaddress.ip_address(text))
    except ValueError as exc:
        raise ValueError(f"Invalid IP '{value}' in {context}: {exc}") from exc


def _parse_subnets(raw: Any, context: str) -> list[ipaddress.IPv4Network | ipaddress.IPv6Network] | None:
    if raw is None:
        return None
    if not isinstance(raw, list):
        raise ValueError(f"Field '{context}' must be a JSON array or null.")
    nets: list[ipaddress.IPv4Network | ipaddress.IPv6Network] = []
    for idx, item in enumerate(raw):
        text = _require_non_empty_str(item, f"{context}[{idx}]")
        try:
            nets.append(ipaddress.ip_network(text, strict=False))
        except ValueError as exc:
            raise ValueError(f"Invalid subnet CIDR '{item}' in {context}[{idx}]: {exc}") from exc
    return nets


def _reconcile_one(ep: dict[str, Any], idx: int, leaf_teps: dict[str, str]) -> dict[str, Any]:
    if not isinstance(ep, dict):
        raise ValueError(f"endpoints[{idx}] must be a JSON object.")
    ep_id = _require_non_empty_str(ep.get("endpoint_id", f"EP-{idx + 1}"), f"endpoints[{idx}].endpoint_id")
    mac = _validate_mac(ep.get("mac"), f"{ep_id}.mac")
    expected_ip = _validate_optional_ip(ep.get("expected_ip"), f"{ep_id}.expected_ip")
    tenant = _require_non_empty_str(ep.get("tenant"), f"{ep_id}.tenant")
    bd = _require_non_empty_str(ep.get("bd"), f"{ep_id}.bd")
    epg = _require_non_empty_str(ep.get("epg"), f"{ep_id}.epg")

    bd_cfg = ep.get("bd_config")
    leaf_epm = ep.get("leaf_epm")
    coop = ep.get("coop")
    apic = ep.get("apic")
    for pname, pobj in [("bd_config", bd_cfg), ("leaf_epm", leaf_epm), ("coop", coop), ("apic", apic)]:
        if not isinstance(pobj, dict):
            raise ValueError(f"{ep_id}.{pname} must be a JSON object.")

    limit_ip = _optional_bool(bd_cfg.get("limit_ip_learn_to_subnet"), f"{ep_id}.bd_config.limit_ip_learn_to_subnet")
    bd_subnets = _parse_subnets(bd_cfg.get("subnets"), f"{ep_id}.bd_config.subnets")
    unicast_routing = _optional_bool(bd_cfg.get("unicast_routing", True), f"{ep_id}.bd_config.unicast_routing")

    epm_local_present = _optional_bool(leaf_epm.get("local_present"), f"{ep_id}.leaf_epm.local_present")
    epm_leaf = _optional_str(leaf_epm.get("local_leaf"), f"{ep_id}.leaf_epm.local_leaf")
    epm_tep = _validate_optional_ip(leaf_epm.get("local_tep"), f"{ep_id}.leaf_epm.local_tep")
    if epm_tep is None and epm_leaf is not None and epm_leaf in leaf_teps:
        epm_tep = leaf_teps[epm_leaf]

    raw_epm_ips = leaf_epm.get("learned_ips")
    epm_ips: list[str] | None = None
    if raw_epm_ips is not None:
        if not isinstance(raw_epm_ips, list):
            raise ValueError(f"{ep_id}.leaf_epm.learned_ips must be a JSON array or null.")
        epm_ips = [str(ipaddress.ip_address(_require_non_empty_str(x, f"{ep_id}.learned_ips"))) for x in raw_epm_ips]

    drop_reason = _optional_str(leaf_epm.get("drop_reason"), f"{ep_id}.leaf_epm.drop_reason")
    raw_xr = leaf_epm.get("remote_xr_caches", [])
    if not isinstance(raw_xr, list):
        raise ValueError(f"{ep_id}.leaf_epm.remote_xr_caches must be a JSON array.")

    coop_present = _optional_bool(coop.get("present"), f"{ep_id}.coop.present")
    coop_tep = _validate_optional_ip(coop.get("coop_tep"), f"{ep_id}.coop.coop_tep")
    coop_ip = _validate_optional_ip(coop.get("coop_ip"), f"{ep_id}.coop.coop_ip")
    coop_status = _optional_str(coop.get("status", "active"), f"{ep_id}.coop.status")

    apic_known = _optional_bool(apic.get("known"), f"{ep_id}.apic.known")
    apic_leaf = _optional_str(apic.get("reported_leaf"), f"{ep_id}.apic.reported_leaf")
    apic_ip = _validate_optional_ip(apic.get("reported_ip"), f"{ep_id}.apic.reported_ip")
    apic_expected = _optional_bool(apic.get("expected_active", True), f"{ep_id}.apic.expected_active")

    findings: list[str] = []
    discrepancy_types: list[str] = []
    missing_reasons: list[str] = []
    contradictions: list[str] = []

    # Check missing critical telemetry
    if epm_local_present is None:
        missing_reasons.append("leaf_epm.local_present is null.")
    if epm_ips is None:
        missing_reasons.append("leaf_epm.learned_ips is null.")
    if coop_present is None:
        missing_reasons.append("coop.present is null.")
    if apic_known is None:
        missing_reasons.append("apic.known is null.")
    if limit_ip is None:
        missing_reasons.append("bd_config.limit_ip_learn_to_subnet is null.")

    # Contradiction checks
    if epm_local_present is False and epm_ips:
        contradictions.append(
            f"leaf_epm.local_present=false while leaf_epm.learned_ips={epm_ips} is non-empty."
        )
    if drop_reason == "limit-ip-learn-to-subnet" and limit_ip is False:
        contradictions.append(
            "leaf_epm.drop_reason='limit-ip-learn-to-subnet' while bd_config.limit_ip_learn_to_subnet=false."
        )
    if epm_leaf is not None and epm_leaf in leaf_teps and epm_tep is not None and epm_tep != leaf_teps[epm_leaf]:
        contradictions.append(
            f"leaf_epm.local_tep '{epm_tep}' disagrees with fabric leaf_teps['{epm_leaf}']='{leaf_teps[epm_leaf]}'."
        )

    # Determine expected IP and subnet containment
    ref_ip = expected_ip or apic_ip
    ip_in_bd_subnet: bool | None = None
    if ref_ip is not None and bd_subnets is not None:
        ip_obj = ipaddress.ip_address(ref_ip)
        ip_in_bd_subnet = any(ip_obj in net for net in bd_subnets)

    # 1. limitIpLearnToSubnet drop detection
    limit_drop_hit = False
    if drop_reason == "limit-ip-learn-to-subnet" and limit_ip is not False:
        limit_drop_hit = True
        discrepancy_types.append("LIMIT_IP_LEARN_TO_SUBNET_DROP")
        findings.append(
            f"Leaf EPM dropped IP learning for '{ref_ip or mac}' due to BD '{bd}' limitIpLearnToSubnet=true."
        )
    elif limit_ip is True and ref_ip is not None and ip_in_bd_subnet is False and (epm_ips is None or ref_ip not in epm_ips):
        limit_drop_hit = True
        discrepancy_types.append("LIMIT_IP_LEARN_TO_SUBNET_DROP")
        findings.append(
            f"Expected IP '{ref_ip}' is outside BD '{bd}' subnets {[str(n) for n in bd_subnets or []]} "
            "while limitIpLearnToSubnet=true (leaf drops IP learning)."
        )

    # 2. Silent host detection
    if epm_local_present is False and coop_present is False and (apic_expected is True or apic_known is True):
        discrepancy_types.append("SILENT_HOST")
        findings.append(
            f"Silent host '{mac}' ({ref_ip or 'no-IP'}): expected/known in APIC but absent from both Leaf EPM and Spine COOP."
        )

    # 3. Missing IP gleaning (MAC learned, IP absent, not due to limitIpLearnToSubnet)
    if epm_local_present is True and ref_ip is not None and epm_ips is not None and ref_ip not in epm_ips and not limit_drop_hit:
        discrepancy_types.append("MISSING_IP_GLEANING")
        note = " (note BD unicast_routing=false)" if unicast_routing is False else ""
        findings.append(
            f"Missing IP gleaning on '{epm_leaf or 'leaf'}': MAC '{mac}' is in Leaf EPM but expected IP '{ref_ip}' "
            f"is absent from learned_ips={epm_ips}{note}."
        )
    elif coop_present is True and ref_ip is not None and coop_ip is None and not limit_drop_hit:
        discrepancy_types.append("MISSING_IP_GLEANING")
        findings.append(
            f"Spine COOP holds MAC '{mac}' without IP '{ref_ip}' (coop_ip=null; IP gleaning incomplete)."
        )

    # 4. COOP vs Leaf EPM TEP reconciliation
    authoritative_tep = epm_tep if epm_local_present is True else None
    if epm_local_present is True and coop_present is False:
        discrepancy_types.append("COOP_MISSING_ENTRY")
        findings.append(f"MAC '{mac}' learned on Leaf EPM '{epm_leaf}' ({epm_tep}) is missing from Spine COOP oracle.")
    elif epm_local_present is True and coop_present is True:
        if coop_tep is None:
            missing_reasons.append("coop.coop_tep is null while coop.present=true.")
        elif authoritative_tep is not None and coop_tep != authoritative_tep:
            discrepancy_types.append("COOP_EPM_TEP_MISMATCH")
            findings.append(
                f"Spine COOP TEP '{coop_tep}' disagrees with local Leaf EPM '{epm_leaf}' TEP '{authoritative_tep}'."
            )
        if coop_status in {"dampened", "stale"}:
            discrepancy_types.append("COOP_EPM_TEP_MISMATCH")
            findings.append(f"Spine COOP entry for '{mac}' is '{coop_status}'.")
    elif epm_local_present is False and coop_present is True:
        discrepancy_types.append("STALE_COOP_ENTRY")
        findings.append(
            f"Stale Spine COOP entry: COOP still points to TEP '{coop_tep}' while Leaf EPM local_present=false."
        )

    # 5. Stale remote leaf XR cache detection
    target_tep = authoritative_tep or coop_tep
    for r_idx, xr in enumerate(raw_xr):
        if not isinstance(xr, dict):
            raise ValueError(f"{ep_id}.leaf_epm.remote_xr_caches[{r_idx}] must be a JSON object.")
        r_leaf = _require_non_empty_str(xr.get("leaf"), f"{ep_id}.remote_xr_caches[{r_idx}].leaf")
        r_tep = _validate_optional_ip(xr.get("learned_tep"), f"{ep_id}.remote_xr_caches[{r_idx}].learned_tep")
        r_stale = _optional_bool(xr.get("stale"), f"{ep_id}.remote_xr_caches[{r_idx}].stale")
        if r_stale is True or (target_tep is not None and r_tep is not None and r_tep != target_tep):
            discrepancy_types.append("STALE_REMOTE_CACHE")
            findings.append(
                f"Stale remote XR cache on '{r_leaf}': points to TEP '{r_tep}' instead of active TEP '{target_tep}'."
            )

    # 6. APIC vs Leaf EPM drift
    if apic_known is True:
        if apic_leaf is not None and epm_leaf is not None and epm_local_present is True and apic_leaf != epm_leaf:
            discrepancy_types.append("APIC_EPM_DRIFT")
            findings.append(
                f"APIC fvCEp reports hosting leaf '{apic_leaf}', but Leaf EPM learned endpoint on '{epm_leaf}'."
            )
        if apic_ip is not None and epm_ips is not None and epm_local_present is True and apic_ip not in epm_ips and not limit_drop_hit:
            discrepancy_types.append("APIC_EPM_DRIFT")
            findings.append(
                f"APIC fvIp reports '{apic_ip}', which is absent from Leaf EPM learned_ips={epm_ips}."
            )

    dedup_types = list(dict.fromkeys(discrepancy_types))
    if contradictions:
        verdict = "INSUFFICIENT_EVIDENCE"
    elif dedup_types:
        verdict = "DISCREPANCY"
    elif missing_reasons:
        verdict = "INSUFFICIENT_EVIDENCE"
    else:
        verdict = "RECONCILED"

    return {
        "endpoint_id": ep_id,
        "mac": mac,
        "expected_ip": expected_ip,
        "tenant": tenant,
        "bd": bd,
        "epg": epg,
        "verdict": verdict,
        "discrepancy_types": dedup_types,
        "findings": findings,
        "missing_evidence": missing_reasons,
        "contradictions": contradictions,
    }


def reconcile_endpoints(data: dict[str, Any]) -> dict[str, Any]:
    """Reconcile Leaf EPM, Spine COOP, and APIC endpoint views."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    fabric = _require_non_empty_str(data.get("fabric", "DC-ALPHA-EUROFORGE"), "fabric")

    raw_teps = data.get("leaf_teps", {})
    if not isinstance(raw_teps, dict):
        raise ValueError("'leaf_teps' must be a JSON object.")
    leaf_teps = {
        _require_non_empty_str(k, "leaf_teps.key"): str(ipaddress.ip_address(_require_non_empty_str(v, f"leaf_teps['{k}']")))
        for k, v in raw_teps.items()
    }

    raw_eps = data.get("endpoints")
    if not isinstance(raw_eps, list) or not raw_eps:
        raise ValueError("'endpoints' must be a non-empty JSON array.")

    results = [_reconcile_one(ep, idx, leaf_teps) for idx, ep in enumerate(raw_eps)]

    verdict_counts = {
        "RECONCILED": 0,
        "DISCREPANCY": 0,
        "INSUFFICIENT_EVIDENCE": 0,
    }
    discrepancy_counts: dict[str, int] = {}
    contradiction_count = 0

    for res in results:
        verdict_counts[res["verdict"]] += 1
        for dtype in res["discrepancy_types"]:
            discrepancy_counts[dtype] = discrepancy_counts.get(dtype, 0) + 1
        if res["contradictions"]:
            contradiction_count += 1

    if verdict_counts["DISCREPANCY"] > 0 or contradiction_count > 0:
        status = "FAIL"
    elif verdict_counts["INSUFFICIENT_EVIDENCE"] > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-endpoint-reconciliation",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric": fabric,
        "status": status,
        "summary": {
            "endpoints_reconciled": len(results),
            "verdict_counts": verdict_counts,
            "discrepancy_type_counts": discrepancy_counts,
            "contradiction_count": contradiction_count,
        },
        "endpoints": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Cisco ACI Endpoint Plane Reconciliation Tool (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON endpoint reconciliation fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = reconcile_endpoints(data)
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
