#!/usr/bin/env python3
"""Wi-Fi AP Inventory Reconciler (WLC/Catalyst Center vs NetBox/CMDB).

Offline stdlib-only reconciler performing exact serial and base-MAC matching,
duplicate detection, drift auditing, and strict zero auto-delete enforcement.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

MAC_HEX_RE = re.compile(r"^[0-9a-f]{12}$")


def normalize_mac(raw: Any) -> str | None:
    """Normalize a MAC address to lowercase colon-delimited format, or None."""
    if not isinstance(raw, str):
        return None
    cleaned = re.sub(r"[^0-9a-fA-F]", "", raw.strip()).lower()
    if not MAC_HEX_RE.match(cleaned):
        return None
    return ":".join(cleaned[i : i + 2] for i in range(0, 12, 2))


def normalize_serial(raw: Any) -> str | None:
    """Normalize a hardware serial number to stripped uppercase, or None."""
    if not isinstance(raw, str):
        return None
    val = raw.strip().upper()
    return val if val else None


def _parse_records(records: Any, source_name: str) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    if not isinstance(records, list):
        raise ValueError(f"{source_name} must be a list")

    parsed: list[dict[str, Any]] = []
    anomalies: list[dict[str, Any]] = []

    for idx, rec in enumerate(records):
        if not isinstance(rec, dict):
            anomalies.append({
                "type": "INVALID_RECORD",
                "source": source_name,
                "index": idx,
                "reason": "record must be a JSON object",
                "action": "MANUAL_REVIEW",
            })
            continue

        serial = normalize_serial(rec.get("serial"))
        raw_mac = rec.get("base_mac")
        mac = normalize_mac(raw_mac)
        mac_invalid = raw_mac not in (None, "") and mac is None

        if mac_invalid:
            anomalies.append({
                "type": "INVALID_MAC",
                "source": source_name,
                "index": idx,
                "ap_name": rec.get("ap_name"),
                "raw_mac": raw_mac,
                "action": "MANUAL_REVIEW",
            })

        if serial is None and mac is None:
            anomalies.append({
                "type": "INVALID_RECORD",
                "source": source_name,
                "index": idx,
                "reason": "missing both serial and valid base_mac",
                "action": "MANUAL_REVIEW",
            })
            continue

        parsed.append({
            "source": source_name,
            "index": idx,
            "ap_name": str(rec.get("ap_name") or "").strip() or None,
            "serial": serial,
            "base_mac": mac,
            "model": str(rec.get("model") or "").strip().upper() or None,
            "site": str(rec.get("site") or "").strip().upper() or None,
            "mgmt_ip": str(rec.get("mgmt_ip") or "").strip() or None,
        })

    return parsed, anomalies


def _find_duplicates(records: list[dict[str, Any]], source_name: str, anom_prefix: str) -> tuple[dict[str, list[dict[str, Any]]], dict[str, list[dict[str, Any]]], list[dict[str, Any]]]:
    by_serial: dict[str, list[dict[str, Any]]] = defaultdict(list)
    by_mac: dict[str, list[dict[str, Any]]] = defaultdict(list)
    anomalies: list[dict[str, Any]] = []

    for rec in records:
        if rec["serial"] is not None:
            by_serial[rec["serial"]].append(rec)
        if rec["base_mac"] is not None:
            by_mac[rec["base_mac"]].append(rec)

    for sn, items in sorted(by_serial.items()):
        if len(items) > 1:
            anomalies.append({
                "type": f"DUPLICATE_SERIAL_{anom_prefix}",
                "source": source_name,
                "serial": sn,
                "ap_names": [i["ap_name"] for i in items],
                "count": len(items),
                "action": "MANUAL_REVIEW_NO_AUTO_DELETE",
            })

    for mac, items in sorted(by_mac.items()):
        if len(items) > 1:
            anomalies.append({
                "type": f"DUPLICATE_MAC_{anom_prefix}",
                "source": source_name,
                "base_mac": mac,
                "ap_names": [i["ap_name"] for i in items],
                "count": len(items),
                "action": "MANUAL_REVIEW_NO_AUTO_DELETE",
            })

    return by_serial, by_mac, anomalies


def reconcile_ap_inventory(payload: dict[str, Any]) -> dict[str, Any]:
    """Reconcile expected CMDB/NetBox AP records against observed WLC AP records.

    Guarantees zero auto-deletes: missing CMDB records are emitted for review only.
    """
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")
    if "expected_aps" not in payload or "observed_aps" not in payload:
        raise ValueError("payload must contain 'expected_aps' and 'observed_aps' lists")

    expected, exp_anoms = _parse_records(payload["expected_aps"], "expected_aps")
    observed, obs_anoms = _parse_records(payload["observed_aps"], "observed_aps")

    exp_by_sn, exp_by_mac, exp_dups = _find_duplicates(expected, "expected_aps", "IN_EXPECTED")
    obs_by_sn, obs_by_mac, obs_dups = _find_duplicates(observed, "observed_aps", "IN_OBSERVED")

    anomalies: list[dict[str, Any]] = []
    anomalies.extend(exp_anoms)
    anomalies.extend(obs_anoms)
    anomalies.extend(exp_dups)
    anomalies.extend(obs_dups)

    matched_exp_idx: set[int] = set()
    matched_obs_idx: set[int] = set()
    matches: list[dict[str, Any]] = []
    drift_count = 0

    def record_drift(exp: dict[str, Any], obs: dict[str, Any]) -> list[str]:
        diffs: list[str] = []
        for field in ("ap_name", "model", "site"):
            if exp[field] and obs[field] and exp[field] != obs[field]:
                diffs.append(field)
        return diffs

    # Pass 1: exact serial match (unique only to avoid ambiguous auto-pairing).
    for obs in observed:
        sn = obs["serial"]
        if not sn:
            continue
        if len(obs_by_sn[sn]) > 1:
            continue
        exp_candidates = exp_by_sn.get(sn, [])
        if len(exp_candidates) != 1:
            continue
        exp = exp_candidates[0]
        if exp["index"] in matched_exp_idx:
            continue

        matched_exp_idx.add(exp["index"])
        matched_obs_idx.add(obs["index"])

        mac_mismatch = (
            exp["base_mac"] is not None
            and obs["base_mac"] is not None
            and exp["base_mac"] != obs["base_mac"]
        )
        diffs = record_drift(exp, obs)

        if mac_mismatch:
            status = "SERIAL_MATCH_MAC_MISMATCH"
            anomalies.append({
                "type": status,
                "serial": sn,
                "expected_mac": exp["base_mac"],
                "observed_mac": obs["base_mac"],
                "ap_name_expected": exp["ap_name"],
                "ap_name_observed": obs["ap_name"],
                "action": "VERIFY_RMA_OR_CMDB_MAC",
            })
        elif diffs:
            status = "ATTRIBUTE_DRIFT"
            drift_count += 1
            anomalies.append({
                "type": status,
                "serial": sn,
                "base_mac": obs["base_mac"],
                "changed_fields": diffs,
                "expected": {f: exp[f] for f in diffs},
                "observed": {f: obs[f] for f in diffs},
                "action": "UPDATE_CMDB_AFTER_REVIEW",
            })
        else:
            status = "EXACT_MATCH"

        matches.append({
            "status": status,
            "match_key": "serial",
            "serial": sn,
            "base_mac": obs["base_mac"] or exp["base_mac"],
            "ap_name": obs["ap_name"] or exp["ap_name"],
            "drift_fields": diffs,
        })

    # Pass 2: exact base-MAC match for remaining unmatched unique records.
    for obs in observed:
        if obs["index"] in matched_obs_idx:
            continue
        mac = obs["base_mac"]
        if not mac or len(obs_by_mac[mac]) > 1:
            continue
        exp_candidates = [e for e in exp_by_mac.get(mac, []) if e["index"] not in matched_exp_idx]
        if len(exp_candidates) != 1 or len(exp_by_mac[mac]) > 1:
            continue
        exp = exp_candidates[0]
        matched_exp_idx.add(exp["index"])
        matched_obs_idx.add(obs["index"])

        status = "MAC_MATCH_SERIAL_MISMATCH" if (exp["serial"] and obs["serial"] and exp["serial"] != obs["serial"]) else "MAC_MATCH_PARTIAL"
        anomalies.append({
            "type": status,
            "base_mac": mac,
            "expected_serial": exp["serial"],
            "observed_serial": obs["serial"],
            "ap_name_expected": exp["ap_name"],
            "ap_name_observed": obs["ap_name"],
            "action": "VERIFY_CHASSIS_SWAP_OR_SERIAL",
        })
        matches.append({
            "status": status,
            "match_key": "base_mac",
            "serial": obs["serial"] or exp["serial"],
            "base_mac": mac,
            "ap_name": obs["ap_name"] or exp["ap_name"],
            "drift_fields": record_drift(exp, obs),
        })

    missing_from_observed: list[dict[str, Any]] = []
    for exp in expected:
        if exp["index"] in matched_exp_idx:
            continue
        if (exp["serial"] and len(exp_by_sn[exp["serial"]]) > 1) or (
            exp["base_mac"] and len(exp_by_mac[exp["base_mac"]]) > 1
        ):
            continue
        entry = {
            "type": "MISSING_FROM_OBSERVED",
            "ap_name": exp["ap_name"],
            "serial": exp["serial"],
            "base_mac": exp["base_mac"],
            "site": exp["site"],
            "action": "REVIEW_ONLY_NO_AUTO_DELETE",
        }
        missing_from_observed.append(entry)
        anomalies.append(entry)

    unregistered_observed: list[dict[str, Any]] = []
    for obs in observed:
        if obs["index"] in matched_obs_idx:
            continue
        if (obs["serial"] and len(obs_by_sn[obs["serial"]]) > 1) or (
            obs["base_mac"] and len(obs_by_mac[obs["base_mac"]]) > 1
        ):
            continue
        entry = {
            "type": "UNREGISTERED_OBSERVED",
            "ap_name": obs["ap_name"],
            "serial": obs["serial"],
            "base_mac": obs["base_mac"],
            "site": obs["site"],
            "action": "ONBOARD_TO_CMDB_AFTER_REVIEW",
        }
        unregistered_observed.append(entry)
        anomalies.append(entry)

    exact_match_count = sum(1 for m in matches if m["status"] == "EXACT_MATCH")
    denom = len(expected)
    reconciliation_rate_pct = round((exact_match_count / denom) * 100.0, 2) if denom > 0 else (100.0 if not observed and not anomalies else 0.0)

    return {
        "policy": {
            "auto_delete_enabled": False,
            "deleted_count": 0,
            "matching_order": ["exact_serial", "exact_base_mac"],
        },
        "summary": {
            "expected_count": len(expected),
            "observed_count": len(observed),
            "exact_match_count": exact_match_count,
            "attribute_drift_count": drift_count,
            "missing_from_observed_count": len(missing_from_observed),
            "unregistered_observed_count": len(unregistered_observed),
            "anomaly_count": len(anomalies),
            "reconciliation_rate_pct": reconciliation_rate_pct,
        },
        "matches": matches,
        "missing_from_observed": missing_from_observed,
        "unregistered_observed": unregistered_observed,
        "anomalies": anomalies,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Wi-Fi AP Inventory Reconciler (zero auto-delete)")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        raw_text = Path(args.input).read_text(encoding="utf-8")
        payload = json.loads(raw_text)
        report = reconcile_ap_inventory(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["anomaly_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
