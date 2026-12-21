#!/usr/bin/env python3
"""Offline Cisco Nexus vPC Consistency Parameter Auditor.

Compares synthetic Peer-A and Peer-B vPC global and per-vPC parameters:
- Global: domain_id, stp_mode, stp_priority, lacp_system_priority, peer_switch, peer_gateway
- Interface: mtu, native_vlan, port_channel_mode, allowed_vlans

Classifies inconsistencies into:
- TYPE1_GLOBAL
- TYPE1_INTERFACE
- TYPE1_VLAN
- TYPE2_WARNING
- MISSING_CONFIG

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")
VALID_STP_MODES = {"rapid-pvst", "mst", "pvst"}
VALID_PO_MODES = {"active", "passive", "on"}
REQUIRED_GLOBAL_KEYS = (
    "domain_id",
    "stp_mode",
    "stp_priority",
    "lacp_system_priority",
    "peer_switch",
    "peer_gateway",
)
REQUIRED_VPC_KEYS = ("mtu", "native_vlan", "port_channel_mode", "allowed_vlans")


def _parse_vlan_list(raw: Any, context: str) -> list[int]:
    """Normalize VLAN list or Cisco range string ('10,20,30-32') to sorted unique VLAN IDs."""
    vlans: set[int] = set()
    if isinstance(raw, list):
        for item in raw:
            if isinstance(item, bool) or not isinstance(item, int) or not (1 <= item <= 4094):
                raise ValueError(f"Invalid VLAN ID '{item}' in {context}; must be integer 1..4094.")
            vlans.add(item)
    elif isinstance(raw, str):
        text = raw.strip()
        if not text:
            return []
        for token in text.split(","):
            part = token.strip()
            if not part:
                raise ValueError(f"Empty VLAN token in '{raw}' ({context}).")
            if "-" in part:
                bounds = part.split("-")
                if len(bounds) != 2 or not bounds[0].strip().isdigit() or not bounds[1].strip().isdigit():
                    raise ValueError(f"Invalid VLAN range '{part}' in {context}.")
                start, end = int(bounds[0].strip()), int(bounds[1].strip())
                if start > end or start < 1 or end > 4094:
                    raise ValueError(f"Out-of-bounds VLAN range '{part}' in {context}.")
                vlans.update(range(start, end + 1))
            else:
                if not part.isdigit():
                    raise ValueError(f"Invalid VLAN ID '{part}' in {context}.")
                vid = int(part)
                if not (1 <= vid <= 4094):
                    raise ValueError(f"Out-of-bounds VLAN ID '{vid}' in {context}.")
                vlans.add(vid)
    else:
        raise ValueError(f"Field 'allowed_vlans' in {context} must be a list or range string.")
    return sorted(vlans)


def _validate_global_field(key: str, value: Any, peer_label: str) -> Any:
    if value is None or value == "":
        return None
    ctx = f"{peer_label}.global.{key}"
    if key == "domain_id":
        if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 1000):
            raise ValueError(f"{ctx} must be an integer 1..1000.")
        return value
    if key == "stp_mode":
        mode = str(value).strip().lower()
        if mode not in VALID_STP_MODES:
            raise ValueError(f"{ctx} invalid '{mode}'; expected one of {sorted(VALID_STP_MODES)}.")
        return mode
    if key == "stp_priority":
        if isinstance(value, bool) or not isinstance(value, int) or value < 0 or value > 61440 or value % 4096 != 0:
            raise ValueError(f"{ctx} must be an IEEE 802.1D priority multiple of 4096 (0..61440).")
        return value
    if key == "lacp_system_priority":
        if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 65535):
            raise ValueError(f"{ctx} must be an integer 1..65535.")
        return value
    if key in ("peer_switch", "peer_gateway"):
        if not isinstance(value, bool):
            raise ValueError(f"{ctx} must be a JSON boolean.")
        return value
    return value


def _validate_vpc_field(key: str, value: Any, peer_label: str, vpc_id: int) -> Any:
    if value is None or value == "":
        return None
    ctx = f"{peer_label}.vpcs[{vpc_id}].{key}"
    if key == "mtu":
        if isinstance(value, bool) or not isinstance(value, int) or not (64 <= value <= 9216):
            raise ValueError(f"{ctx} must be an integer 64..9216.")
        return value
    if key == "native_vlan":
        if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 4094):
            raise ValueError(f"{ctx} must be an integer 1..4094.")
        return value
    if key == "port_channel_mode":
        mode = str(value).strip().lower()
        if mode not in VALID_PO_MODES:
            raise ValueError(f"{ctx} invalid '{mode}'; expected one of {sorted(VALID_PO_MODES)}.")
        return mode
    if key == "allowed_vlans":
        parsed = _parse_vlan_list(value, ctx)
        return parsed if parsed else None
    return value


def _index_vpcs(raw_vpcs: Any, peer_label: str) -> dict[int, dict[str, Any]]:
    if not isinstance(raw_vpcs, list):
        raise ValueError(f"{peer_label}.vpcs must be a list.")
    indexed: dict[int, dict[str, Any]] = {}
    for idx, entry in enumerate(raw_vpcs):
        if not isinstance(entry, dict):
            raise ValueError(f"{peer_label}.vpcs[{idx}] must be a JSON object.")
        if "vpc_id" not in entry:
            raise ValueError(f"{peer_label}.vpcs[{idx}] is missing 'vpc_id'.")
        vpc_id = entry["vpc_id"]
        if isinstance(vpc_id, bool) or not isinstance(vpc_id, int) or not (1 <= vpc_id <= 4096):
            raise ValueError(f"{peer_label}.vpcs[{idx}].vpc_id must be an integer 1..4096.")
        if vpc_id in indexed:
            raise ValueError(f"Duplicate vpc_id {vpc_id} in {peer_label}.")
        indexed[vpc_id] = entry
    return indexed


def audit_vpc_consistency(data: dict[str, Any]) -> dict[str, Any]:
    """Compare Peer-A and Peer-B vPC parameters and classify consistency findings."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for peer_key in ("peer_a", "peer_b"):
        if peer_key not in data or not isinstance(data[peer_key], dict):
            raise ValueError(f"Missing or invalid peer object: '{peer_key}'.")

    vpc_pair_name = str(data.get("vpc_pair_name", "VPC-PAIR")).strip() or "VPC-PAIR"
    peer_a = data["peer_a"]
    peer_b = data["peer_b"]
    peer_a_name = str(peer_a.get("hostname", "Peer-A"))
    peer_b_name = str(peer_b.get("hostname", "Peer-B"))

    global_a = peer_a.get("global")
    global_b = peer_b.get("global")
    if not isinstance(global_a, dict) or not isinstance(global_b, dict):
        raise ValueError("Both 'peer_a.global' and 'peer_b.global' must be JSON objects.")

    findings: list[dict[str, Any]] = []

    def add_finding(category: str, scope: str, parameter: str, val_a: Any, val_b: Any, detail: str) -> None:
        findings.append({
            "category": category,
            "scope": scope,
            "parameter": parameter,
            "peer_a_value": val_a,
            "peer_b_value": val_b,
            "detail": detail,
        })

    # 1. Global checks
    for key in REQUIRED_GLOBAL_KEYS:
        val_a = _validate_global_field(key, global_a.get(key), "peer_a")
        val_b = _validate_global_field(key, global_b.get(key), "peer_b")
        if val_a is None or val_b is None:
            missing_on = [p for p, v in ((peer_a_name, val_a), (peer_b_name, val_b)) if v is None]
            add_finding(
                "MISSING_CONFIG",
                "global",
                key,
                val_a,
                val_b,
                f"Global parameter '{key}' is missing on {', '.join(missing_on)}.",
            )
            continue

        if key in ("domain_id", "stp_mode", "stp_priority", "lacp_system_priority", "peer_switch"):
            if val_a != val_b:
                add_finding(
                    "TYPE1_GLOBAL",
                    "global",
                    key,
                    val_a,
                    val_b,
                    f"Global Type-1 mismatch on '{key}' ({val_a} vs {val_b}) suspends vPC domain or member ports.",
                )
        elif key == "peer_gateway":
            if val_a != val_b:
                add_finding(
                    "TYPE2_WARNING",
                    "global",
                    key,
                    val_a,
                    val_b,
                    "Asymmetric 'peer-gateway' configuration risks peer-link bounce drops for HSRP/L3 MAC traffic.",
                )
            elif val_a is False:
                add_finding(
                    "TYPE2_WARNING",
                    "global",
                    key,
                    val_a,
                    val_b,
                    "'peer-gateway' is disabled on both peers; enable in L3 vPC designs to prevent peer-link TTL/bounce drops.",
                )

    # 2. Per-vPC checks
    vpcs_a = _index_vpcs(peer_a.get("vpcs", []), "peer_a")
    vpcs_b = _index_vpcs(peer_b.get("vpcs", []), "peer_b")
    all_vpc_ids = sorted(set(vpcs_a) | set(vpcs_b))

    for vpc_id in all_vpc_ids:
        scope = f"vpc-{vpc_id}"
        if vpc_id not in vpcs_a or vpc_id not in vpcs_b:
            missing_peer = peer_a_name if vpc_id not in vpcs_a else peer_b_name
            add_finding(
                "MISSING_CONFIG",
                scope,
                "vpc_definition",
                vpcs_a.get(vpc_id, {}).get("port_channel"),
                vpcs_b.get(vpc_id, {}).get("port_channel"),
                f"vPC {vpc_id} is missing on {missing_peer}; unpaired vPC behaves as an orphan port.",
            )
            continue

        va = vpcs_a[vpc_id]
        vb = vpcs_b[vpc_id]
        for key in REQUIRED_VPC_KEYS:
            val_a = _validate_vpc_field(key, va.get(key), "peer_a", vpc_id)
            val_b = _validate_vpc_field(key, vb.get(key), "peer_b", vpc_id)
            if val_a is None or val_b is None:
                missing_on = [p for p, v in ((peer_a_name, val_a), (peer_b_name, val_b)) if v is None]
                add_finding(
                    "MISSING_CONFIG",
                    scope,
                    key,
                    val_a,
                    val_b,
                    f"vPC {vpc_id} parameter '{key}' is missing or empty on {', '.join(missing_on)}.",
                )
                continue

            if key in ("mtu", "native_vlan", "port_channel_mode"):
                if val_a != val_b:
                    add_finding(
                        "TYPE1_INTERFACE",
                        scope,
                        key,
                        val_a,
                        val_b,
                        f"Interface Type-1 mismatch on vPC {vpc_id} '{key}' ({val_a} vs {val_b}) suspends vPC port-channel.",
                    )
            elif key == "allowed_vlans":
                set_a, set_b = set(val_a), set(val_b)
                if set_a != set_b:
                    only_a = sorted(set_a - set_b)
                    only_b = sorted(set_b - set_a)
                    add_finding(
                        "TYPE1_VLAN",
                        scope,
                        key,
                        val_a,
                        val_b,
                        f"VLAN consistency mismatch on vPC {vpc_id}; only_peer_a={only_a}, only_peer_b={only_b}.",
                    )

    counts = {
        "TYPE1_GLOBAL": 0,
        "TYPE1_INTERFACE": 0,
        "TYPE1_VLAN": 0,
        "TYPE2_WARNING": 0,
        "MISSING_CONFIG": 0,
    }
    for f in findings:
        counts[f["category"]] += 1

    blocking_count = (
        counts["TYPE1_GLOBAL"]
        + counts["TYPE1_INTERFACE"]
        + counts["TYPE1_VLAN"]
        + counts["MISSING_CONFIG"]
    )
    if blocking_count > 0:
        status = "FAIL"
    elif counts["TYPE2_WARNING"] > 0:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "nexus-vpc-consistency",
        "simulated_evidence": True,
        "device_tested": 0,
        "vpc_pair_name": vpc_pair_name,
        "peers": {"peer_a": peer_a_name, "peer_b": peer_b_name},
        "status": status,
        "summary": {
            "vpcs_evaluated": len(all_vpc_ids),
            "total_findings": len(findings),
            "blocking_findings": blocking_count,
            "category_counts": counts,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Nexus vPC Consistency Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON vPC peer parameter snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_vpc_consistency(data)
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
