#!/usr/bin/env python3
"""Offline Cisco ACI 3-Layer Configuration Drift & Fault-Override Detector.

Diffs three distinct ACI state planes per Managed Object (DN):
1. Intended MIT JSON model (GitOps / NDO / Terraform source of truth)
2. APIC MIT snapshot (uni/tn-... current controller policy)
3. Leaf concrete operational state (deployed status, encap, oper_state, hardware attrs)
4. Active faultInst objects (e.g., F0467 invalid-path, F1543 deploy-failed)

Detects manual APIC edits, missing MOs, unmanaged APIC objects, undeployed EPGs on
expected leaves, concrete operational drift, and active faultInst overrides.

Simulated evidence (Device tested: 0). Python 3.11+ stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import json
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_INPUT = Path(__file__).with_name("sample_input.json")

CRITICAL_FAULT_SEVERITIES = {"critical", "major"}
VALID_OPER_STATES = {"up", "down", "failed"}


def _is_bool(val: Any) -> bool:
    return isinstance(val, bool)


def _is_int(val: Any) -> bool:
    return isinstance(val, int) and not isinstance(val, bool)


def _index_mos(items: Any, label: str) -> dict[str, dict[str, Any]]:
    if not isinstance(items, list):
        raise ValueError(f"'{label}' must be an array.")
    indexed: dict[str, dict[str, Any]] = {}
    for idx, raw in enumerate(items):
        if not isinstance(raw, dict):
            raise ValueError(f"{label}[{idx}] must be an object.")
        dn = str(raw.get("dn", "")).strip()
        mo_class = str(raw.get("mo_class", "")).strip()
        attrs = raw.get("attributes", {})
        if not dn or not mo_class:
            raise ValueError(f"{label}[{idx}] requires non-empty 'dn' and 'mo_class'.")
        if not isinstance(attrs, dict):
            raise ValueError(f"{label}[{idx}].attributes must be an object.")
        if dn in indexed:
            raise ValueError(f"Duplicate DN in {label}: {dn}")
        indexed[dn] = {
            "dn": dn,
            "mo_class": mo_class,
            "attributes": attrs,
            "expected_nodes": raw.get("expected_nodes", []),
            "mod_ts": raw.get("mod_ts"),
            "uid": raw.get("uid"),
        }
    return indexed


def _matching_faults(dn: str, faults: list[dict[str, Any]]) -> list[dict[str, Any]]:
    matched: list[dict[str, Any]] = []
    prefix = f"{dn}/"
    for f in faults:
        fdn = f["dn"]
        if fdn == dn or fdn.startswith(prefix):
            matched.append(f)
    return matched


def detect_aci_drift(data: dict[str, Any]) -> dict[str, Any]:
    """Compare intended MIT, APIC snapshot, leaf concrete state, and active faultInsts."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    fabric_name = str(data.get("fabric_name", "DC-ALPHA-ACI")).strip() or "DC-ALPHA-ACI"
    intended = _index_mos(data.get("intended_mit"), "intended_mit")
    if not intended:
        raise ValueError("'intended_mit' must contain at least one Managed Object.")
    apic = _index_mos(data.get("apic_snapshot"), "apic_snapshot")

    leaf_raw = data.get("leaf_concrete_state")
    if not isinstance(leaf_raw, list):
        raise ValueError("'leaf_concrete_state' must be an array.")

    leaf_by_dn: dict[str, dict[int, dict[str, Any]]] = defaultdict(dict)
    for idx, entry in enumerate(leaf_raw):
        if not isinstance(entry, dict):
            raise ValueError(f"leaf_concrete_state[{idx}] must be an object.")
        dn = str(entry.get("dn", "")).strip()
        nid = entry.get("node_id")
        deployed = entry.get("deployed")
        oper_state = str(entry.get("oper_state", "")).strip().lower()
        attrs = entry.get("attributes", {})
        if not dn or not _is_int(nid) or not _is_bool(deployed) or oper_state not in VALID_OPER_STATES:
            raise ValueError(
                f"leaf_concrete_state[{idx}] requires dn, int node_id, bool deployed, and oper_state in {sorted(VALID_OPER_STATES)}."
            )
        if not isinstance(attrs, dict):
            raise ValueError(f"leaf_concrete_state[{idx}].attributes must be an object.")
        leaf_by_dn[dn][nid] = {
            "node_id": nid,
            "deployed": deployed,
            "oper_state": oper_state,
            "encap": entry.get("encap"),
            "attributes": attrs,
        }

    faults_raw = data.get("faults", [])
    if not isinstance(faults_raw, list):
        raise ValueError("'faults' must be an array if provided.")
    faults: list[dict[str, Any]] = []
    for idx, f in enumerate(faults_raw):
        if not isinstance(f, dict):
            raise ValueError(f"faults[{idx}] must be an object.")
        code = str(f.get("code", "")).strip()
        dn = str(f.get("dn", "")).strip()
        sev = str(f.get("severity", "")).strip().lower()
        ack = f.get("ack", False)
        if not code or not dn or not sev or not _is_bool(ack):
            raise ValueError(f"faults[{idx}] requires 'code', 'dn', 'severity', and boolean 'ack'.")
        faults.append(
            {
                "code": code,
                "dn": dn,
                "severity": sev,
                "cause": str(f.get("cause", "")).strip(),
                "descr": str(f.get("descr", "")).strip(),
                "ack": ack,
            }
        )

    object_reports: list[dict[str, Any]] = []
    drift_counts: dict[str, int] = defaultdict(int)

    for dn, exp_mo in intended.items():
        exp_nodes = exp_mo["expected_nodes"]
        if not isinstance(exp_nodes, list) or not all(_is_int(n) for n in exp_nodes):
            raise ValueError(f"{dn}: 'expected_nodes' must be a list of integers.")

        apic_mo = apic.get(dn)
        leaf_nodes = leaf_by_dn.get(dn, {})
        dn_faults = _matching_faults(dn, faults)

        categories: list[str] = []
        diffs: list[str] = []

        if apic_mo is None:
            categories.append("MISSING_FROM_APIC")
            diffs.append(f"DN {dn} ({exp_mo['mo_class']}) is missing from apic_snapshot.")
        else:
            if apic_mo["mo_class"] != exp_mo["mo_class"]:
                categories.append("MANUAL_APIC_EDIT")
                diffs.append(
                    f"MO class mismatch: intended='{exp_mo['mo_class']}' vs apic='{apic_mo['mo_class']}'."
                )
            for k, exp_v in exp_mo["attributes"].items():
                if k not in apic_mo["attributes"]:
                    categories.append("MANUAL_APIC_EDIT")
                    diffs.append(f"Attribute '{k}' missing in APIC snapshot (intended={exp_v!r}).")
                elif apic_mo["attributes"][k] != exp_v:
                    categories.append("MANUAL_APIC_EDIT")
                    diffs.append(
                        f"Attribute '{k}' drifted in APIC: intended={exp_v!r} vs apic={apic_mo['attributes'][k]!r} (uid={apic_mo.get('uid')})."
                    )
            for extra_k, extra_v in apic_mo["attributes"].items():
                if extra_k not in exp_mo["attributes"]:
                    categories.append("MANUAL_APIC_EDIT")
                    diffs.append(f"Extra unmanaged attribute '{extra_k}={extra_v!r}' present in APIC snapshot.")

        # Evaluate leaf concrete deployment and operational state
        for nid in exp_nodes:
            lstate = leaf_nodes.get(nid)
            if lstate is None:
                categories.append("UNDEPLOYED_ON_LEAF")
                diffs.append(f"Expected Node {nid} has no concrete state entry for {dn}.")
                continue
            if not lstate["deployed"]:
                categories.append("UNDEPLOYED_ON_LEAF")
                diffs.append(f"Node {nid} reports deployed=false for {dn}.")
            if lstate["oper_state"] != "up":
                categories.append("CONCRETE_OPER_DRIFT")
                diffs.append(f"Node {nid} reports oper_state='{lstate['oper_state']}' for {dn}.")
            exp_encap = exp_mo["attributes"].get("encap")
            if exp_encap is not None and lstate.get("encap") != exp_encap:
                categories.append("CONCRETE_OPER_DRIFT")
                diffs.append(
                    f"Node {nid} concrete encap '{lstate.get('encap')}' != intended '{exp_encap}'."
                )
            for k, lval in lstate["attributes"].items():
                if k in exp_mo["attributes"] and exp_mo["attributes"][k] != lval:
                    categories.append("CONCRETE_OPER_DRIFT")
                    diffs.append(
                        f"Node {nid} concrete attribute '{k}'={lval!r} != intended {exp_mo['attributes'][k]!r}."
                    )

        # Evaluate active faultInst overrides
        active_crit_faults = [
            f for f in dn_faults if f["severity"] in CRITICAL_FAULT_SEVERITIES and not f["ack"]
        ]
        minor_or_ack_faults = [
            f for f in dn_faults if f not in active_crit_faults
        ]
        if active_crit_faults:
            categories.append("FAULT_INST_OVERRIDE")
            for f in active_crit_faults:
                diffs.append(
                    f"Active {f['severity']} fault {f['code']} ({f['cause']}) on {f['dn']}: {f['descr']}"
                )
        elif minor_or_ack_faults:
            categories.append("MINOR_OR_ACK_FAULT")
            for f in minor_or_ack_faults:
                diffs.append(
                    f"Non-blocking fault {f['code']} (severity={f['severity']}, ack={f['ack']}) on {f['dn']}."
                )

        # Deduplicate preserving order
        ordered_cats = list(dict.fromkeys(categories))
        if not ordered_cats:
            primary_state = "CLEAN_ALIGNED"
        else:
            primary_state = ordered_cats[0]

        drift_counts[primary_state] += 1
        object_reports.append(
            {
                "dn": dn,
                "mo_class": exp_mo["mo_class"],
                "primary_state": primary_state,
                "classifications": ordered_cats or ["CLEAN_ALIGNED"],
                "expected_nodes": exp_nodes,
                "active_fault_codes": [f["code"] for f in dn_faults],
                "diffs": diffs,
            }
        )

    unmanaged_apic_mos: list[dict[str, Any]] = []
    for dn, apic_mo in sorted(apic.items()):
        if dn not in intended:
            unmanaged_apic_mos.append(
                {
                    "dn": dn,
                    "mo_class": apic_mo["mo_class"],
                    "uid": apic_mo.get("uid"),
                    "mod_ts": apic_mo.get("mod_ts"),
                    "classification": "UNMANAGED_APIC_OBJECT",
                }
            )

    hard_drift_states = {
        "MISSING_FROM_APIC",
        "MANUAL_APIC_EDIT",
        "UNDEPLOYED_ON_LEAF",
        "CONCRETE_OPER_DRIFT",
        "FAULT_INST_OVERRIDE",
    }
    has_hard_drift = any(
        any(c in hard_drift_states for c in obj["classifications"]) for obj in object_reports
    ) or bool(unmanaged_apic_mos)
    has_warn = any("MINOR_OR_ACK_FAULT" in obj["classifications"] for obj in object_reports)

    if has_hard_drift:
        status = "FAIL"
    elif has_warn:
        status = "WARN"
    else:
        status = "PASS"

    return {
        "tool": "aci-config-drift",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": fabric_name,
        "status": status,
        "summary": {
            "intended_objects": len(intended),
            "apic_objects": len(apic),
            "unmanaged_apic_objects": len(unmanaged_apic_mos),
            "clean_aligned_count": drift_counts.get("CLEAN_ALIGNED", 0),
            "apic_aligned_but_leaf_broken_count": sum(
                1
                for obj in object_reports
                if "MANUAL_APIC_EDIT" not in obj["classifications"]
                and "MISSING_FROM_APIC" not in obj["classifications"]
                and any(
                    c in {"UNDEPLOYED_ON_LEAF", "CONCRETE_OPER_DRIFT", "FAULT_INST_OVERRIDE"}
                    for c in obj["classifications"]
                )
            ),
            "classification_counts": dict(sorted(drift_counts.items())),
        },
        "objects": object_reports,
        "unmanaged_apic_objects": unmanaged_apic_mos,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Cisco ACI 3-Layer MIT/APIC/Leaf Drift Detector")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON ACI drift snapshot")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = detect_aci_drift(data)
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
