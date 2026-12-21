#!/usr/bin/env python3
"""Offline Cisco ACI VLAN Pool & Encapsulation Auditor.

Audits synthetic EuroForge ACI VLAN pools (`fvnsVlanInstP` / `fvnsEncapBlk`) and
EPG encapsulations for:
- Static vs dynamic allocation mode correctness (pool, block, and EPG binding)
- Intra-pool and cross-pool overlapping VLAN ranges across shared/distinct domains
- Infra VLAN (`3967` default) collision detection
- Out-of-range VLANs (`< 1` or `> 4094`) and inverted ranges (`from_vlan > to_vlan`)
- Missing EPG encapsulation inside the domain's bound VLAN pool

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
DEFAULT_INFRA_VLAN = 3967
VALID_ALLOC_MODES = {"static", "dynamic"}
VALID_BLOCK_MODES = {"inherit", "static", "dynamic"}
MIN_VLAN = 1
MAX_VLAN = 4094


def _require_nonempty_str(data: dict[str, Any], key: str) -> str:
    val = data.get(key)
    if not isinstance(val, str) or not val.strip():
        raise ValueError(f"Field '{key}' must be a non-empty string.")
    if val.strip().lower() == "unknown":
        raise ValueError(f"Field '{key}' cannot be 'unknown' (insufficient evidence).")
    return val.strip()


def _require_int(data: dict[str, Any], key: str) -> int:
    val = data.get(key)
    if isinstance(val, bool) or not isinstance(val, int):
        raise ValueError(f"Field '{key}' must be an integer (got {type(val).__name__}).")
    return val


def _add_finding(
    findings: list[dict[str, Any]],
    severity: str,
    code: str,
    detail: str,
    target: str | None = None,
) -> None:
    entry: dict[str, Any] = {"severity": severity, "code": code, "detail": detail}
    if target:
        entry["target"] = target
    findings.append(entry)


def _overlap(a_start: int, a_end: int, b_start: int, b_end: int) -> tuple[int, int] | None:
    lo = max(a_start, b_start)
    hi = min(a_end, b_end)
    return (lo, hi) if lo <= hi else None


def audit_vlan_pools(data: dict[str, Any]) -> dict[str, Any]:
    """Audit ACI VLAN pools, domain overlaps, infra VLAN collisions, and EPG encapsulations."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    infra_vlan = data.get("infra_vlan", DEFAULT_INFRA_VLAN)
    if isinstance(infra_vlan, bool) or not isinstance(infra_vlan, int) or not (MIN_VLAN <= infra_vlan <= MAX_VLAN):
        raise ValueError("Field 'infra_vlan' must be an integer between 1 and 4094.")

    disallow_cross_domain_overlap = data.get("disallow_cross_domain_overlap", False)
    if not isinstance(disallow_cross_domain_overlap, bool):
        raise ValueError("Field 'disallow_cross_domain_overlap' must be a boolean.")

    raw_pools = data.get("vlan_pools")
    if not isinstance(raw_pools, list) or not raw_pools:
        raise ValueError("Field 'vlan_pools' must be a non-empty list.")

    raw_encaps = data.get("epg_encaps", [])
    if not isinstance(raw_encaps, list):
        raise ValueError("Field 'epg_encaps' must be a list when provided.")

    findings: list[dict[str, Any]] = []
    seen_pool_names: set[str] = set()
    domain_to_pools: dict[str, list[dict[str, Any]]] = {}
    normalized_blocks: list[dict[str, Any]] = []
    pool_summaries: list[dict[str, Any]] = []

    for idx, pool in enumerate(raw_pools):
        if not isinstance(pool, dict):
            raise ValueError(f"vlan_pools[{idx}] must be an object.")
        pool_name = _require_nonempty_str(pool, "pool_name")
        if pool_name in seen_pool_names:
            raise ValueError(f"Duplicate pool_name '{pool_name}'.")
        seen_pool_names.add(pool_name)

        alloc_mode = _require_nonempty_str(pool, "alloc_mode").lower()
        if alloc_mode not in VALID_ALLOC_MODES:
            raise ValueError(f"vlan_pools[{idx}].alloc_mode must be 'static' or 'dynamic'.")

        domains = pool.get("domains")
        if not isinstance(domains, list) or not domains or any(not isinstance(d, str) or not d.strip() for d in domains):
            raise ValueError(f"vlan_pools[{idx}].domains must be a non-empty list of domain strings.")
        clean_domains = sorted({d.strip() for d in domains})

        ranges = pool.get("ranges")
        if not isinstance(ranges, list) or not ranges:
            raise ValueError(f"vlan_pools[{idx}].ranges must be a non-empty list of VLAN blocks.")

        valid_pool_ranges: list[dict[str, Any]] = []
        for r_idx, blk in enumerate(ranges):
            if not isinstance(blk, dict):
                raise ValueError(f"vlan_pools[{idx}].ranges[{r_idx}] must be an object.")
            from_v = _require_int(blk, "from_vlan")
            to_v = _require_int(blk, "to_vlan")
            blk_mode = str(blk.get("alloc_mode", "inherit")).strip().lower()
            if blk_mode not in VALID_BLOCK_MODES:
                raise ValueError(f"Block alloc_mode must be one of {sorted(VALID_BLOCK_MODES)}.")
            effective_mode = alloc_mode if blk_mode == "inherit" else blk_mode

            if effective_mode != alloc_mode:
                _add_finding(
                    findings,
                    "WARN",
                    "BLOCK_POOL_ALLOC_MODE_MIXED",
                    f"Pool '{pool_name}' ({alloc_mode}) contains {from_v}-{to_v} block overridden to '{effective_mode}'.",
                    pool_name,
                )

            if from_v < MIN_VLAN or to_v > MAX_VLAN or to_v < MIN_VLAN or from_v > MAX_VLAN:
                _add_finding(
                    findings,
                    "FAIL",
                    "VLAN_OUT_OF_RANGE",
                    f"Pool '{pool_name}' range {from_v}-{to_v} is outside valid IEEE 802.1Q range 1..4094.",
                    pool_name,
                )
                continue
            if from_v > to_v:
                _add_finding(
                    findings,
                    "FAIL",
                    "INVERTED_VLAN_RANGE",
                    f"Pool '{pool_name}' has inverted range from_vlan={from_v} > to_vlan={to_v}.",
                    pool_name,
                )
                continue

            if from_v <= infra_vlan <= to_v:
                _add_finding(
                    findings,
                    "FAIL",
                    "INFRA_VLAN_POOL_COLLISION",
                    f"Pool '{pool_name}' block {from_v}-{to_v} includes fabric Infra VLAN {infra_vlan}.",
                    pool_name,
                )

            if from_v == 1 or to_v == 4094:
                _add_finding(
                    findings,
                    "WARN",
                    "RESERVED_EDGE_VLAN_INCLUDED",
                    f"Pool '{pool_name}' block {from_v}-{to_v} includes edge VLAN 1 or 4094; verify leaf reservation.",
                    pool_name,
                )

            # Intra-pool overlap check
            for prev in valid_pool_ranges:
                ov = _overlap(from_v, to_v, prev["from_vlan"], prev["to_vlan"])
                if ov:
                    _add_finding(
                        findings,
                        "FAIL",
                        "INTRA_POOL_OVERLAP",
                        f"Pool '{pool_name}' has overlapping internal blocks covering VLAN {ov[0]}-{ov[1]}.",
                        pool_name,
                    )

            blk_record = {
                "pool_name": pool_name,
                "pool_alloc_mode": alloc_mode,
                "effective_mode": effective_mode,
                "domains": clean_domains,
                "from_vlan": from_v,
                "to_vlan": to_v,
            }
            valid_pool_ranges.append(blk_record)
            normalized_blocks.append(blk_record)

        pool_obj = {
            "pool_name": pool_name,
            "alloc_mode": alloc_mode,
            "domains": clean_domains,
            "ranges": [{"from_vlan": b["from_vlan"], "to_vlan": b["to_vlan"], "effective_mode": b["effective_mode"]} for b in valid_pool_ranges],
        }
        pool_summaries.append(pool_obj)
        for dom in clean_domains:
            domain_to_pools.setdefault(dom, []).append(pool_obj)

    # Cross-pool overlap checks
    for i in range(len(normalized_blocks)):
        for j in range(i + 1, len(normalized_blocks)):
            b1 = normalized_blocks[i]
            b2 = normalized_blocks[j]
            if b1["pool_name"] == b2["pool_name"]:
                continue
            ov = _overlap(b1["from_vlan"], b1["to_vlan"], b2["from_vlan"], b2["to_vlan"])
            if not ov:
                continue
            shared_domains = sorted(set(b1["domains"]) & set(b2["domains"]))
            if shared_domains:
                _add_finding(
                    findings,
                    "FAIL",
                    "CROSS_POOL_SHARED_DOMAIN_OVERLAP",
                    (
                        f"Pools '{b1['pool_name']}' and '{b2['pool_name']}' overlap on VLAN {ov[0]}-{ov[1]} "
                        f"while sharing domain(s) {shared_domains}."
                    ),
                    f"{b1['pool_name']}<->{b2['pool_name']}",
                )
            else:
                sev = "FAIL" if disallow_cross_domain_overlap else "WARN"
                _add_finding(
                    findings,
                    sev,
                    "CROSS_POOL_DISTINCT_DOMAIN_OVERLAP",
                    (
                        f"Pools '{b1['pool_name']}' and '{b2['pool_name']}' overlap on VLAN {ov[0]}-{ov[1]} "
                        "across distinct domains; avoid attaching both domains to the same leaf/AEP."
                    ),
                    f"{b1['pool_name']}<->{b2['pool_name']}",
                )

    # EPG encapsulation membership & allocation mode checks
    encap_results: list[dict[str, Any]] = []
    for idx, enc in enumerate(raw_encaps):
        if not isinstance(enc, dict):
            raise ValueError(f"epg_encaps[{idx}] must be an object.")
        epg = _require_nonempty_str(enc, "epg")
        dom = _require_nonempty_str(enc, "domain")
        vlan = _require_int(enc, "vlan")
        binding_mode = _require_nonempty_str(enc, "binding_mode").lower()
        if binding_mode not in VALID_ALLOC_MODES:
            raise ValueError(f"epg_encaps[{idx}].binding_mode must be 'static' or 'dynamic'.")

        if not (MIN_VLAN <= vlan <= MAX_VLAN):
            _add_finding(
                findings,
                "FAIL",
                "VLAN_OUT_OF_RANGE",
                f"EPG '{epg}' requests out-of-range VLAN {vlan} (valid 1..4094).",
                epg,
            )
            encap_results.append({"epg": epg, "domain": dom, "vlan": vlan, "binding_mode": binding_mode, "in_pool": False})
            continue

        if vlan == infra_vlan:
            _add_finding(
                findings,
                "FAIL",
                "INFRA_VLAN_ENCAP_COLLISION",
                f"EPG '{epg}' attempts to use fabric Infra VLAN {infra_vlan} as workload encap.",
                epg,
            )

        bound_pools = domain_to_pools.get(dom, [])
        if not bound_pools:
            _add_finding(
                findings,
                "FAIL",
                "DOMAIN_MISSING_VLAN_POOL",
                f"EPG '{epg}' binds to domain '{dom}' which has no associated VLAN pool.",
                epg,
            )
            encap_results.append({"epg": epg, "domain": dom, "vlan": vlan, "binding_mode": binding_mode, "in_pool": False})
            continue

        matching_blocks = [
            (pool["pool_name"], rng["effective_mode"])
            for pool in bound_pools
            for rng in pool["ranges"]
            if rng["from_vlan"] <= vlan <= rng["to_vlan"]
        ]

        if not matching_blocks:
            _add_finding(
                findings,
                "FAIL",
                "ENCAP_NOT_IN_DOMAIN_POOL",
                f"EPG '{epg}' VLAN {vlan} is missing from any VLAN pool bound to domain '{dom}'.",
                epg,
            )
            encap_results.append({"epg": epg, "domain": dom, "vlan": vlan, "binding_mode": binding_mode, "in_pool": False})
            continue

        mode_match = any(eff_mode == binding_mode for _, eff_mode in matching_blocks)
        if not mode_match:
            _add_finding(
                findings,
                "FAIL",
                "ENCAP_ALLOC_MODE_MISMATCH",
                (
                    f"EPG '{epg}' requires '{binding_mode}' allocation for VLAN {vlan} in domain '{dom}', "
                    f"but matching pool block(s) use {[m for _, m in matching_blocks]}."
                ),
                epg,
            )

        encap_results.append(
            {
                "epg": epg,
                "domain": dom,
                "vlan": vlan,
                "binding_mode": binding_mode,
                "in_pool": True,
                "mode_match": mode_match,
                "matched_pools": sorted({p for p, _ in matching_blocks}),
            }
        )

    if any(f["severity"] == "FAIL" for f in findings):
        status = "FAIL"
    elif any(f["severity"] == "WARN" for f in findings):
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-vlan-pool-auditor",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": status,
        "summary": {
            "infra_vlan": infra_vlan,
            "pool_count": len(pool_summaries),
            "domain_count": len(domain_to_pools),
            "encaps_checked": len(encap_results),
            "encaps_valid": sum(1 for e in encap_results if e.get("in_pool") and e.get("mode_match")),
        },
        "pools": pool_summaries,
        "epg_encap_results": encap_results,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="ACI VLAN Pool & Encapsulation Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON VLAN pool snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_vlan_pools(data)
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
