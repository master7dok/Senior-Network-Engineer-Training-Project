#!/usr/bin/env python3
"""Offline Multi-Site NDFC Inventory Reconciliation Auditor.

Reconciles Nexus Dashboard Fabric Controller (ND-CLUSTER-01) inventory for
MSD-EUROFORGE (FAB-ALPHA, FAB-BETA, FAB-GAMMA, FW-ALPHA-HA, FW-BETA-HA)
against Source-of-Truth (SoT) topology expectations:
- Missing devices in NDFC and unexpected orphan devices
- Fabric membership, MSD inclusion, role (spine/leaf/border_gateway/firewall),
  serial number, management IP, BGP ASN, and BGW anycast VIP parity
- Duplicate serial numbers or management IPs across NDFC records
- Device reachability, NX-OS image version drift, stale sync telemetry, and
  missing or contradictory discovery evidence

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

VALID_ROLES = {"spine", "leaf", "border_gateway", "border_leaf", "firewall"}


def _require_str(value: Any, context: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"Field '{context}' must be a non-empty string.")
    return value.strip()


def _validate_opt_str(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _require_str(value, context)


def _validate_ip(value: Any, context: str) -> str:
    text = _require_str(value, context)
    try:
        return str(ipaddress.ip_address(text))
    except ValueError as exc:
        raise ValueError(f"Invalid IP '{value}' in {context}: {exc}") from exc


def _validate_opt_ip(value: Any, context: str) -> str | None:
    if value is None:
        return None
    return _validate_ip(value, context)


def _validate_asn(value: Any, context: str) -> int | None:
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int) or not (1 <= value <= 4294967295):
        raise ValueError(f"Invalid BGP ASN '{value}' in {context}; expected 1..4294967295.")
    return value


def _validate_non_neg_int(value: Any, context: str) -> int | None:
    if value is None:
        return None
    if isinstance(value, bool) or not isinstance(value, int) or value < 0:
        raise ValueError(f"Field '{context}' must be a non-negative integer or null.")
    return value


def _add_finding(
    findings: list[dict[str, Any]],
    *,
    severity: str,
    category: str,
    device_id: str | None,
    fabric: str | None,
    detail: str,
) -> None:
    findings.append({
        "severity": severity,
        "category": category,
        "device_id": device_id,
        "fabric": fabric,
        "detail": detail,
    })


def audit_ndfc_inventory(data: dict[str, Any]) -> dict[str, Any]:
    """Reconcile NDFC inventory records against expected MSD-EUROFORGE SoT."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    ndfc_cluster = _require_str(data.get("ndfc_cluster", "ND-CLUSTER-01"), "ndfc_cluster")
    msd_fabric = _require_str(data.get("msd_fabric", "MSD-EUROFORGE"), "msd_fabric")
    max_sync_age = _validate_non_neg_int(data.get("max_sync_age_minutes", 60), "max_sync_age_minutes")
    assert max_sync_age is not None

    raw_fabrics = data.get("fabrics")
    if not isinstance(raw_fabrics, list) or not raw_fabrics:
        raise ValueError("'fabrics' must be a non-empty JSON array.")
    fabrics: dict[str, dict[str, Any]] = {}
    for idx, f in enumerate(raw_fabrics):
        if not isinstance(f, dict):
            raise ValueError(f"fabrics[{idx}] must be a JSON object.")
        fname = _require_str(f.get("fabric_name"), f"fabrics[{idx}].fabric_name")
        if fname in fabrics:
            raise ValueError(f"Duplicate fabric '{fname}' in fabrics[].")
        msd_member = f.get("msd_member", True)
        if not isinstance(msd_member, bool):
            raise ValueError(f"fabrics[{fname}].msd_member must be a boolean.")
        fabrics[fname] = {
            "fabric_name": fname,
            "msd_member": msd_member,
            "expected_asn": _validate_asn(f.get("expected_asn"), f"fabrics[{fname}].expected_asn"),
            "target_nxos_version": _validate_opt_str(
                f.get("target_nxos_version"), f"fabrics[{fname}].target_nxos_version"
            ),
        }

    raw_expected = data.get("expected_devices")
    raw_ndfc = data.get("ndfc_inventory")
    if not isinstance(raw_expected, list) or not raw_expected:
        raise ValueError("'expected_devices' must be a non-empty JSON array.")
    if not isinstance(raw_ndfc, list):
        raise ValueError("'ndfc_inventory' must be a JSON array.")

    expected_by_id: dict[str, dict[str, Any]] = {}
    for idx, dev in enumerate(raw_expected):
        if not isinstance(dev, dict):
            raise ValueError(f"expected_devices[{idx}] must be a JSON object.")
        did = _require_str(dev.get("device_id"), f"expected_devices[{idx}].device_id")
        if did in expected_by_id:
            raise ValueError(f"Duplicate device_id '{did}' in expected_devices[].")
        fname = _require_str(dev.get("fabric_name"), f"expected_devices[{did}].fabric_name")
        if fname not in fabrics:
            raise ValueError(f"expected_devices[{did}].fabric_name '{fname}' is not in fabrics[].")
        role = _require_str(dev.get("role"), f"expected_devices[{did}].role").lower()
        if role not in VALID_ROLES:
            raise ValueError(f"Invalid role '{role}' in expected_devices[{did}].")
        serial = _require_str(dev.get("serial_number"), f"expected_devices[{did}].serial_number")
        mgmt_ip = _validate_ip(dev.get("mgmt_ip"), f"expected_devices[{did}].mgmt_ip")
        exp_asn = _validate_asn(dev.get("expected_asn", fabrics[fname]["expected_asn"]), f"expected_devices[{did}].expected_asn")
        bgw_vip = _validate_opt_ip(dev.get("bgw_vip"), f"expected_devices[{did}].bgw_vip")
        expected_by_id[did] = {
            "device_id": did,
            "fabric_name": fname,
            "role": role,
            "serial_number": serial,
            "mgmt_ip": mgmt_ip,
            "expected_asn": exp_asn,
            "bgw_vip": bgw_vip,
        }

    ndfc_by_id: dict[str, dict[str, Any]] = {}
    serial_index: dict[str, list[str]] = {}
    ip_index: dict[str, list[str]] = {}
    findings: list[dict[str, Any]] = []

    for idx, rec in enumerate(raw_ndfc):
        if not isinstance(rec, dict):
            raise ValueError(f"ndfc_inventory[{idx}] must be a JSON object.")
        did = _require_str(rec.get("device_id"), f"ndfc_inventory[{idx}].device_id")
        if did in ndfc_by_id:
            raise ValueError(f"Duplicate device_id '{did}' in ndfc_inventory[].")
        fname = _require_str(rec.get("fabric_name"), f"ndfc_inventory[{did}].fabric_name")
        role = _require_str(rec.get("role"), f"ndfc_inventory[{did}].role").lower()
        if role not in VALID_ROLES:
            raise ValueError(f"Invalid role '{role}' in ndfc_inventory[{did}].")
        serial = _validate_opt_str(rec.get("serial_number"), f"ndfc_inventory[{did}].serial_number")
        mgmt_ip = _validate_opt_ip(rec.get("mgmt_ip"), f"ndfc_inventory[{did}].mgmt_ip")
        msd_member = rec.get("msd_member")
        if msd_member is not None and not isinstance(msd_member, bool):
            raise ValueError(f"ndfc_inventory[{did}].msd_member must be a boolean or null.")
        asn = _validate_asn(rec.get("asn"), f"ndfc_inventory[{did}].asn")
        bgw_vip = _validate_opt_ip(rec.get("bgw_vip"), f"ndfc_inventory[{did}].bgw_vip")
        nxos_ver = _validate_opt_str(rec.get("nxos_version"), f"ndfc_inventory[{did}].nxos_version")
        reach = _validate_opt_str(rec.get("reachability"), f"ndfc_inventory[{did}].reachability")
        sync_age = _validate_non_neg_int(rec.get("sync_age_minutes"), f"ndfc_inventory[{did}].sync_age_minutes")
        disc_status = _validate_opt_str(rec.get("discovery_status"), f"ndfc_inventory[{did}].discovery_status")

        if serial is not None:
            serial_index.setdefault(serial, []).append(did)
        if mgmt_ip is not None:
            ip_index.setdefault(mgmt_ip, []).append(did)

        ndfc_by_id[did] = {
            "device_id": did,
            "fabric_name": fname,
            "msd_member": msd_member,
            "role": role,
            "serial_number": serial,
            "mgmt_ip": mgmt_ip,
            "asn": asn,
            "bgw_vip": bgw_vip,
            "nxos_version": nxos_ver,
            "reachability": reach,
            "sync_age_minutes": sync_age,
            "discovery_status": disc_status,
        }

    # Global duplicate checks in NDFC inventory
    for serial, devs in sorted(serial_index.items()):
        if len(devs) > 1:
            _add_finding(
                findings,
                severity="FAIL",
                category="DUPLICATE_SERIAL",
                device_id=",".join(devs),
                fabric=None,
                detail=f"Serial number '{serial}' appears on multiple NDFC records: {devs}.",
            )
    for ip, devs in sorted(ip_index.items()):
        if len(devs) > 1:
            _add_finding(
                findings,
                severity="FAIL",
                category="DUPLICATE_MGMT_IP",
                device_id=",".join(devs),
                fabric=None,
                detail=f"Management IP '{ip}' appears on multiple NDFC records: {devs}.",
            )

    device_results: list[dict[str, Any]] = []
    for did, exp in expected_by_id.items():
        obs = ndfc_by_id.get(did)
        if obs is None:
            _add_finding(
                findings,
                severity="FAIL",
                category="MISSING_IN_NDFC",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Expected device '{did}' ({exp['role']}, serial {exp['serial_number']}) is missing from NDFC inventory.",
            )
            device_results.append({
                "device_id": did,
                "expected_fabric": exp["fabric_name"],
                "reconciliation_status": "MISSING",
                "issues": ["MISSING_IN_NDFC"],
            })
            continue

        dev_issues: list[str] = []
        dev_fail = False
        dev_warn = False

        if obs["fabric_name"] != exp["fabric_name"]:
            _add_finding(
                findings,
                severity="FAIL",
                category="FABRIC_MEMBERSHIP_MISMATCH",
                device_id=did,
                fabric=obs["fabric_name"],
                detail=f"Device '{did}' is in fabric '{obs['fabric_name']}', expected '{exp['fabric_name']}'.",
            )
            dev_issues.append("FABRIC_MEMBERSHIP_MISMATCH")
            dev_fail = True

        exp_msd = fabrics[exp["fabric_name"]]["msd_member"]
        if obs["msd_member"] is None:
            _add_finding(
                findings,
                severity="WARN",
                category="INSUFFICIENT_EVIDENCE",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' lacks msd_member status.",
            )
            dev_issues.append("INSUFFICIENT_EVIDENCE")
            dev_warn = True
        elif obs["msd_member"] != exp_msd:
            _add_finding(
                findings,
                severity="FAIL",
                category="MSD_MEMBERSHIP_MISMATCH",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' msd_member={obs['msd_member']}, expected {exp_msd} for '{exp['fabric_name']}'.",
            )
            dev_issues.append("MSD_MEMBERSHIP_MISMATCH")
            dev_fail = True

        if obs["role"] != exp["role"]:
            _add_finding(
                findings,
                severity="FAIL",
                category="ROLE_MISMATCH",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' role is '{obs['role']}', expected '{exp['role']}'.",
            )
            dev_issues.append("ROLE_MISMATCH")
            dev_fail = True

        if obs["serial_number"] is None:
            _add_finding(
                findings,
                severity="WARN",
                category="INSUFFICIENT_EVIDENCE",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' lacks serial_number in NDFC.",
            )
            dev_issues.append("INSUFFICIENT_EVIDENCE")
            dev_warn = True
        elif obs["serial_number"] != exp["serial_number"]:
            _add_finding(
                findings,
                severity="FAIL",
                category="SERIAL_MISMATCH",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' serial '{obs['serial_number']}' mismatches SoT '{exp['serial_number']}'.",
            )
            dev_issues.append("SERIAL_MISMATCH")
            dev_fail = True

        if obs["mgmt_ip"] is None:
            _add_finding(
                findings,
                severity="WARN",
                category="INSUFFICIENT_EVIDENCE",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' lacks mgmt_ip in NDFC.",
            )
            dev_issues.append("INSUFFICIENT_EVIDENCE")
            dev_warn = True
        elif obs["mgmt_ip"] != exp["mgmt_ip"]:
            _add_finding(
                findings,
                severity="FAIL",
                category="MGMT_IP_MISMATCH",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' mgmt_ip '{obs['mgmt_ip']}' mismatches SoT '{exp['mgmt_ip']}'.",
            )
            dev_issues.append("MGMT_IP_MISMATCH")
            dev_fail = True

        if exp["expected_asn"] is not None:
            if obs["asn"] is None:
                _add_finding(
                    findings,
                    severity="WARN",
                    category="INSUFFICIENT_EVIDENCE",
                    device_id=did,
                    fabric=exp["fabric_name"],
                    detail=f"Device '{did}' lacks ASN telemetry (expected {exp['expected_asn']}).",
                )
                dev_issues.append("INSUFFICIENT_EVIDENCE")
                dev_warn = True
            elif obs["asn"] != exp["expected_asn"]:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="ASN_MISMATCH",
                    device_id=did,
                    fabric=exp["fabric_name"],
                    detail=f"Device '{did}' BGP ASN {obs['asn']} mismatches expected {exp['expected_asn']}.",
                )
                dev_issues.append("ASN_MISMATCH")
                dev_fail = True

        if exp["role"] == "border_gateway" and exp["bgw_vip"] is not None:
            if obs["bgw_vip"] is None or obs["bgw_vip"] != exp["bgw_vip"]:
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="BGW_VIP_MISMATCH",
                    device_id=did,
                    fabric=exp["fabric_name"],
                    detail=f"BGW '{did}' VIP '{obs['bgw_vip']}' mismatches expected '{exp['bgw_vip']}'.",
                )
                dev_issues.append("BGW_VIP_MISMATCH")
                dev_fail = True

        # Reachability & discovery contradiction checks
        if obs["reachability"] is None or obs["discovery_status"] is None:
            _add_finding(
                findings,
                severity="WARN",
                category="INSUFFICIENT_EVIDENCE",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' lacks reachability or discovery_status telemetry.",
            )
            dev_issues.append("INSUFFICIENT_EVIDENCE")
            dev_warn = True
        else:
            if obs["reachability"].lower() == "reachable" and obs["discovery_status"].lower() != "ok":
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="CONTRADICTORY_DISCOVERY_STATE",
                    device_id=did,
                    fabric=exp["fabric_name"],
                    detail=f"Contradictory NDFC telemetry on '{did}': reachability='Reachable' but discovery_status='{obs['discovery_status']}'.",
                )
                dev_issues.append("CONTRADICTORY_DISCOVERY_STATE")
                dev_fail = True
            elif obs["reachability"].lower() != "reachable":
                _add_finding(
                    findings,
                    severity="FAIL",
                    category="DEVICE_UNREACHABLE",
                    device_id=did,
                    fabric=exp["fabric_name"],
                    detail=f"Device '{did}' reachability is '{obs['reachability']}' (expected 'Reachable').",
                )
                dev_issues.append("DEVICE_UNREACHABLE")
                dev_fail = True

        if obs["sync_age_minutes"] is None:
            _add_finding(
                findings,
                severity="WARN",
                category="INSUFFICIENT_EVIDENCE",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' lacks sync_age_minutes telemetry.",
            )
            dev_issues.append("INSUFFICIENT_EVIDENCE")
            dev_warn = True
        elif obs["sync_age_minutes"] > max_sync_age:
            _add_finding(
                findings,
                severity="WARN",
                category="STALE_INVENTORY",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' NDFC inventory sync age is {obs['sync_age_minutes']}m (max {max_sync_age}m).",
            )
            dev_issues.append("STALE_INVENTORY")
            dev_warn = True

        target_ver = fabrics[exp["fabric_name"]]["target_nxos_version"]
        if target_ver is not None and obs["nxos_version"] is not None and obs["nxos_version"] != target_ver:
            _add_finding(
                findings,
                severity="WARN",
                category="IMAGE_VERSION_DRIFT",
                device_id=did,
                fabric=exp["fabric_name"],
                detail=f"Device '{did}' runs '{obs['nxos_version']}', target fabric baseline is '{target_ver}'.",
            )
            dev_issues.append("IMAGE_VERSION_DRIFT")
            dev_warn = True

        # Check duplicate serial/ip involvement
        if obs["serial_number"] and len(serial_index[obs["serial_number"]]) > 1:
            dev_issues.append("DUPLICATE_SERIAL")
            dev_fail = True
        if obs["mgmt_ip"] and len(ip_index[obs["mgmt_ip"]]) > 1:
            dev_issues.append("DUPLICATE_MGMT_IP")
            dev_fail = True

        rec_status = "DRIFTED" if dev_fail else ("WARN" if dev_warn else "RECONCILED")
        device_results.append({
            "device_id": did,
            "expected_fabric": exp["fabric_name"],
            "reconciliation_status": rec_status,
            "issues": sorted(set(dev_issues)),
        })

    # Unexpected orphan devices in NDFC not in SoT
    orphan_devices: list[str] = []
    for did, obs in ndfc_by_id.items():
        if did not in expected_by_id:
            orphan_devices.append(did)
            _add_finding(
                findings,
                severity="WARN",
                category="UNEXPECTED_ORPHAN_DEVICE",
                device_id=did,
                fabric=obs["fabric_name"],
                detail=f"Device '{did}' exists in NDFC inventory ({obs['fabric_name']}) but is absent from Source-of-Truth.",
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
        "tool": "multisite-ndfc-inventory",
        "simulated_evidence": True,
        "device_tested": 0,
        "ndfc_cluster": ndfc_cluster,
        "msd_fabric": msd_fabric,
        "status": status,
        "summary": {
            "expected_devices": len(expected_by_id),
            "ndfc_inventory_records": len(ndfc_by_id),
            "reconciled_clean": sum(1 for d in device_results if d["reconciliation_status"] == "RECONCILED"),
            "orphan_devices": len(orphan_devices),
            "fail_findings": fail_count,
            "warn_findings": warn_count,
        },
        "device_results": device_results,
        "orphan_devices": orphan_devices,
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Multi-Site NDFC Inventory Reconciliation Auditor (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON NDFC inventory fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_ndfc_inventory(data)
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
