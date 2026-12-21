#!/usr/bin/env python3
"""Offline EVPN Symmetric vs Asymmetric IRB Packet Walk Simulator.

Simulates an inter-subnet (or intra-subnet) packet walk across a synthetic
VXLAN EVPN leaf/tenant topology in Symmetric IRB, Asymmetric IRB, or both
modes side-by-side:
- Ingress interface, VLAN, source host MAC/IP, and ingress anycast gateway
- Encapsulation VNI (L3VNI for Symmetric IRB; destination L2VNI for Asymmetric IRB)
- Inner MAC/RMAC rewrites and outer VTEP src/dst encapsulation
- Egress leaf decapsulation, VRF/VLAN lookup, and egress interface path
- Return-path readiness validation
- Explicit failures when remote leaf lacks destination L2VNI in Asymmetric mode
  or lacks L3VNI / associate-vrf in Symmetric mode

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
VALID_MODES = {"symmetric", "asymmetric", "both"}
MAC_COLON_RE = re.compile(r"^[0-9a-fA-F]{2}(:[0-9a-fA-F]{2}){5}$")
MAC_DOT_RE = re.compile(r"^[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}$")
MAC_HYPHEN_RE = re.compile(r"^[0-9a-fA-F]{2}(-[0-9a-fA-F]{2}){5}$")


def _normalize_mac(raw: Any, context: str) -> str:
    """Validate and normalize MAC address to lowercase colon-separated aa:bb:cc:dd:ee:ff."""
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Missing or invalid MAC address in {context}.")
    text = raw.strip()
    if MAC_COLON_RE.match(text):
        hex_chars = text.replace(":", "").lower()
    elif MAC_DOT_RE.match(text):
        hex_chars = text.replace(".", "").lower()
    elif MAC_HYPHEN_RE.match(text):
        hex_chars = text.replace("-", "").lower()
    else:
        raise ValueError(f"Malformed MAC address '{raw}' in {context}.")
    return ":".join(hex_chars[i : i + 2] for i in range(0, 12, 2))


def _validate_ip(raw: Any, context: str) -> str:
    """Validate IPv4/IPv6 host address string."""
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"Missing or invalid IP address in {context}.")
    try:
        addr = ipaddress.ip_address(raw.strip())
    except ValueError as exc:
        raise ValueError(f"Invalid IP address '{raw}' in {context}: {exc}") from exc
    return str(addr)


def _validate_int(raw: Any, min_val: int, max_val: int, context: str) -> int:
    """Validate bounded non-boolean integer."""
    if isinstance(raw, bool) or not isinstance(raw, int) or not (min_val <= raw <= max_val):
        raise ValueError(f"{context} must be an integer in range {min_val}..{max_val}.")
    return raw


def _index_leaves(raw_leaves: Any) -> dict[str, dict[str, Any]]:
    """Validate and index leaves by hostname."""
    if not isinstance(raw_leaves, list) or len(raw_leaves) < 2:
        raise ValueError("'leaves' must be a list with at least 2 leaf objects.")
    leaves: dict[str, dict[str, Any]] = {}
    for idx, leaf in enumerate(raw_leaves):
        if not isinstance(leaf, dict):
            raise ValueError(f"leaves[{idx}] must be an object.")
        name = str(leaf.get("hostname", "")).strip()
        if not name:
            raise ValueError(f"leaves[{idx}].hostname is required.")
        if name in leaves:
            raise ValueError(f"Duplicate leaf hostname '{name}'.")

        vtep_ip = _validate_ip(leaf.get("vtep_ip"), f"leaves[{name}].vtep_ip")
        nve_up = leaf.get("nve_up", True)
        if not isinstance(nve_up, bool):
            raise ValueError(f"leaves[{name}].nve_up must be boolean.")

        rmac_raw = leaf.get("rmac")
        rmac = _normalize_mac(rmac_raw, f"leaves[{name}].rmac") if rmac_raw not in (None, "") else None

        l2vnis_raw = leaf.get("l2vnis", {})
        if not isinstance(l2vnis_raw, dict):
            raise ValueError(f"leaves[{name}].l2vnis must be an object keyed by VNI.")
        l2vnis: dict[int, dict[str, Any]] = {}
        for vni_key, cfg in l2vnis_raw.items():
            try:
                vni_id = int(vni_key)
            except (TypeError, ValueError) as exc:
                raise ValueError(f"Invalid L2VNI key '{vni_key}' on leaf '{name}'.") from exc
            _validate_int(vni_id, 1, 16777215, f"leaves[{name}].l2vnis[{vni_key}]")
            if not isinstance(cfg, dict):
                raise ValueError(f"leaves[{name}].l2vnis[{vni_key}] must be an object.")
            vlan = _validate_int(cfg.get("vlan"), 1, 4094, f"leaves[{name}].l2vnis[{vni_key}].vlan")
            gw_mac_raw = cfg.get("anycast_gw_mac")
            gw_mac = (
                _normalize_mac(gw_mac_raw, f"leaves[{name}].l2vnis[{vni_key}].anycast_gw_mac")
                if gw_mac_raw not in (None, "")
                else None
            )
            l2vnis[vni_id] = {
                "vlan": vlan,
                "vrf": cfg.get("vrf"),
                "anycast_gw_mac": gw_mac,
                "svi_up": bool(cfg.get("svi_up", True)),
            }

        l3vnis_raw = leaf.get("l3vnis", {})
        if not isinstance(l3vnis_raw, dict):
            raise ValueError(f"leaves[{name}].l3vnis must be an object keyed by L3VNI.")
        l3vnis: dict[int, dict[str, Any]] = {}
        for vni_key, cfg in l3vnis_raw.items():
            try:
                vni_id = int(vni_key)
            except (TypeError, ValueError) as exc:
                raise ValueError(f"Invalid L3VNI key '{vni_key}' on leaf '{name}'.") from exc
            _validate_int(vni_id, 1, 16777215, f"leaves[{name}].l3vnis[{vni_key}]")
            if not isinstance(cfg, dict):
                raise ValueError(f"leaves[{name}].l3vnis[{vni_key}] must be an object.")
            assoc = cfg.get("associate_vrf")
            if not isinstance(assoc, bool):
                raise ValueError(f"leaves[{name}].l3vnis[{vni_key}].associate_vrf must be boolean.")
            vrf_name = str(cfg.get("vrf", "")).strip()
            if not vrf_name:
                raise ValueError(f"leaves[{name}].l3vnis[{vni_key}].vrf is required.")
            l3vnis[vni_id] = {
                "vrf": vrf_name,
                "associate_vrf": assoc,
                "vrf_route_installed": bool(cfg.get("vrf_route_installed", True)),
            }

        leaves[name] = {
            "hostname": name,
            "vtep_ip": vtep_ip,
            "nve_up": nve_up,
            "rmac": rmac,
            "l2vnis": l2vnis,
            "l3vnis": l3vnis,
        }
    return leaves


def _validate_endpoint(raw: Any, role: str, leaves: dict[str, dict[str, Any]]) -> dict[str, Any]:
    if not isinstance(raw, dict):
        raise ValueError(f"'{role}' endpoint must be an object.")
    leaf_name = str(raw.get("leaf", "")).strip()
    if leaf_name not in leaves:
        raise ValueError(f"{role}.leaf '{leaf_name}' not found in 'leaves'.")
    interface = str(raw.get("interface", "")).strip()
    if not interface:
        raise ValueError(f"{role}.interface is required.")
    vlan = _validate_int(raw.get("vlan"), 1, 4094, f"{role}.vlan")
    l2vni = _validate_int(raw.get("l2vni"), 1, 16777215, f"{role}.l2vni")
    ip = _validate_ip(raw.get("ip"), f"{role}.ip")
    mac = _normalize_mac(raw.get("mac"), f"{role}.mac")
    return {
        "leaf": leaf_name,
        "interface": interface,
        "vlan": vlan,
        "l2vni": l2vni,
        "ip": ip,
        "mac": mac,
    }


def _simulate_single_mode(
    mode: str,
    tenant_vrf: str,
    l3vni: int,
    src: dict[str, Any],
    dst: dict[str, Any],
    leaves: dict[str, dict[str, Any]],
) -> dict[str, Any]:
    """Run either symmetric or asymmetric IRB walk on validated topology."""
    ing_leaf = leaves[src["leaf"]]
    egr_leaf = leaves[dst["leaf"]]
    same_leaf = src["leaf"] == dst["leaf"]
    intra_subnet = src["l2vni"] == dst["l2vni"] and src["vlan"] == dst["vlan"]

    failures: list[dict[str, str]] = []
    warnings: list[str] = []

    def add_failure(code: str, node: str, detail: str) -> None:
        failures.append({"code": code, "node": node, "detail": detail})

    # Common ingress checks
    if not ing_leaf["nve_up"] and not same_leaf:
        add_failure("NVE_DOWN", ing_leaf["hostname"], "Ingress leaf NVE interface is down.")
    if not egr_leaf["nve_up"] and not same_leaf:
        add_failure("NVE_DOWN", egr_leaf["hostname"], "Egress leaf NVE interface is down.")

    ing_src_l2 = ing_leaf["l2vnis"].get(src["l2vni"])
    if not ing_src_l2 or ing_src_l2["vlan"] != src["vlan"]:
        add_failure(
            "MISSING_INGRESS_L2VNI",
            ing_leaf["hostname"],
            f"Ingress leaf lacks source L2VNI {src['l2vni']} mapped to VLAN {src['vlan']}.",
        )
    elif not ing_src_l2["svi_up"] and not intra_subnet:
        add_failure(
            "INGRESS_SVI_DOWN",
            ing_leaf["hostname"],
            f"Ingress SVI for VLAN {src['vlan']} (L2VNI {src['l2vni']}) is down.",
        )

    egr_dst_l2 = egr_leaf["l2vnis"].get(dst["l2vni"])
    if not egr_dst_l2 or egr_dst_l2["vlan"] != dst["vlan"]:
        add_failure(
            "MISSING_REMOTE_L2VNI",
            egr_leaf["hostname"],
            f"Remote leaf '{egr_leaf['hostname']}' lacks destination L2VNI {dst['l2vni']} (VLAN {dst['vlan']}).",
        )
    elif not egr_dst_l2["svi_up"] and not intra_subnet:
        add_failure(
            "EGRESS_SVI_DOWN",
            egr_leaf["hostname"],
            f"Remote SVI for VLAN {dst['vlan']} (L2VNI {dst['l2vni']}) is down.",
        )

    ing_gw_mac = ing_src_l2["anycast_gw_mac"] if ing_src_l2 else None
    egr_gw_mac = egr_dst_l2["anycast_gw_mac"] if egr_dst_l2 else None

    if not intra_subnet and ing_gw_mac is None:
        add_failure(
            "MISSING_ANYCAST_GW_MAC",
            ing_leaf["hostname"],
            f"Ingress leaf lacks anycast gateway MAC on source L2VNI {src['l2vni']}.",
        )

    # Mode-specific forward path & return path checks
    encap_vni_type: str
    encap_vni: int | None
    inner_src_mac_in_vxlan: str | None = None
    inner_dst_mac_in_vxlan: str | None = None
    egress_src_mac: str | None = None
    egress_dst_mac: str = dst["mac"]
    rmac_rewrites: list[dict[str, Any]] = []
    return_issues: list[str] = []

    if intra_subnet:
        encap_vni_type = "L2VNI"
        encap_vni = src["l2vni"]
        inner_src_mac_in_vxlan = src["mac"]
        inner_dst_mac_in_vxlan = dst["mac"]
        egress_src_mac = src["mac"]
        rmac_rewrites.append({
            "stage": "bridging-only",
            "note": "Intra-subnet L2 VXLAN bridging; no L3 IRB MAC rewrite occurs.",
            "inner_src_mac": src["mac"],
            "inner_dst_mac": dst["mac"],
        })
        if not ing_src_l2:
            return_issues.append(f"Ingress leaf missing L2VNI {src['l2vni']} for return traffic.")
        if not egr_dst_l2:
            return_issues.append(f"Remote leaf missing L2VNI {dst['l2vni']} for return traffic.")
    elif mode == "asymmetric":
        encap_vni_type = "L2VNI"
        encap_vni = dst["l2vni"]

        # Asymmetric IRB routes on ingress leaf -> ingress leaf MUST also have destination L2VNI
        ing_dst_l2 = ing_leaf["l2vnis"].get(dst["l2vni"])
        if not ing_dst_l2 or ing_dst_l2["vlan"] != dst["vlan"]:
            add_failure(
                "MISSING_INGRESS_DST_L2VNI",
                ing_leaf["hostname"],
                (
                    f"Asymmetric IRB routes on ingress leaf '{ing_leaf['hostname']}', "
                    f"which lacks destination L2VNI {dst['l2vni']} (VLAN {dst['vlan']})."
                ),
            )
        elif not ing_dst_l2["svi_up"]:
            add_failure(
                "INGRESS_DST_SVI_DOWN",
                ing_leaf["hostname"],
                f"Ingress leaf destination SVI for L2VNI {dst['l2vni']} is down.",
            )

        dst_gw_mac = (ing_dst_l2 or {}).get("anycast_gw_mac") or egr_gw_mac
        if dst_gw_mac is None:
            add_failure(
                "MISSING_DST_GW_MAC",
                ing_leaf["hostname"],
                f"Missing destination subnet anycast gateway MAC for L2VNI {dst['l2vni']}.",
            )

        inner_src_mac_in_vxlan = dst_gw_mac
        inner_dst_mac_in_vxlan = dst["mac"]
        egress_src_mac = dst_gw_mac
        rmac_rewrites.append({
            "stage": "ingress-leaf-route-before-vxlan",
            "leaf": ing_leaf["hostname"],
            "original_src_mac": src["mac"],
            "original_dst_mac": ing_gw_mac,
            "rewritten_src_mac": dst_gw_mac,
            "rewritten_dst_mac": dst["mac"],
            "vni_used": dst["l2vni"],
            "note": "Asymmetric IRB routes into destination L2VNI at ingress; RMAC is not carried in VXLAN.",
        })
        rmac_rewrites.append({
            "stage": "egress-leaf-l2-bridge-only",
            "leaf": egr_leaf["hostname"],
            "rewritten_src_mac": dst_gw_mac,
            "rewritten_dst_mac": dst["mac"],
            "note": "Egress leaf performs L2 bridging only on destination L2VNI.",
        })

        # Return path in Asymmetric IRB requires remote leaf to also hold source L2VNI
        egr_src_l2 = egr_leaf["l2vnis"].get(src["l2vni"])
        if not egr_src_l2 or egr_src_l2["vlan"] != src["vlan"]:
            return_issues.append(
                f"Remote leaf '{egr_leaf['hostname']}' lacks source L2VNI {src['l2vni']} (VLAN {src['vlan']}) needed for asymmetric return routing."
            )
        elif not egr_src_l2["svi_up"]:
            return_issues.append(
                f"Remote leaf '{egr_leaf['hostname']}' SVI for source L2VNI {src['l2vni']} is down."
            )
        if not ing_src_l2:
            return_issues.append(f"Ingress leaf '{ing_leaf['hostname']}' lacks source L2VNI {src['l2vni']}.")

    else:  # symmetric IRB
        encap_vni_type = "L3VNI"
        encap_vni = l3vni

        ing_l3 = ing_leaf["l3vnis"].get(l3vni)
        egr_l3 = egr_leaf["l3vnis"].get(l3vni)

        if not ing_l3:
            add_failure(
                "MISSING_INGRESS_L3VNI",
                ing_leaf["hostname"],
                f"Ingress leaf '{ing_leaf['hostname']}' lacks L3VNI {l3vni} for VRF '{tenant_vrf}'.",
            )
        else:
            if ing_l3["vrf"] != tenant_vrf:
                add_failure(
                    "VRF_MISMATCH",
                    ing_leaf["hostname"],
                    f"Ingress leaf L3VNI {l3vni} is bound to VRF '{ing_l3['vrf']}', expected '{tenant_vrf}'.",
                )
            if not ing_l3["associate_vrf"]:
                add_failure(
                    "MISSING_ASSOCIATE_VRF",
                    ing_leaf["hostname"],
                    f"Ingress leaf L3VNI {l3vni} lacks 'associate-vrf' in VRF '{tenant_vrf}'.",
                )
            if not ing_l3["vrf_route_installed"]:
                add_failure(
                    "MISSING_VRF_ROUTE",
                    ing_leaf["hostname"],
                    f"Ingress leaf VRF '{tenant_vrf}' lacks EVPN route for destination {dst['ip']}.",
                )

        if not egr_l3:
            add_failure(
                "MISSING_REMOTE_L3VNI",
                egr_leaf["hostname"],
                f"Remote leaf '{egr_leaf['hostname']}' lacks L3VNI {l3vni} for VRF '{tenant_vrf}'.",
            )
        else:
            if egr_l3["vrf"] != tenant_vrf:
                add_failure(
                    "VRF_MISMATCH",
                    egr_leaf["hostname"],
                    f"Remote leaf L3VNI {l3vni} is bound to VRF '{egr_l3['vrf']}', expected '{tenant_vrf}'.",
                )
            if not egr_l3["associate_vrf"]:
                add_failure(
                    "MISSING_ASSOCIATE_VRF",
                    egr_leaf["hostname"],
                    f"Remote leaf L3VNI {l3vni} lacks 'associate-vrf' in VRF '{tenant_vrf}'.",
                )
            if not egr_l3["vrf_route_installed"]:
                return_issues.append(
                    f"Remote leaf '{egr_leaf['hostname']}' VRF '{tenant_vrf}' lacks EVPN return route for {src['ip']}."
                )

        if not ing_leaf["rmac"]:
            add_failure("MISSING_RMAC", ing_leaf["hostname"], "Ingress leaf is missing Router MAC (RMAC).")
        if not egr_leaf["rmac"]:
            add_failure("MISSING_RMAC", egr_leaf["hostname"], "Remote leaf is missing Router MAC (RMAC).")

        if egr_gw_mac is None:
            add_failure(
                "MISSING_ANYCAST_GW_MAC",
                egr_leaf["hostname"],
                f"Remote leaf lacks anycast gateway MAC on destination L2VNI {dst['l2vni']}.",
            )

        inner_src_mac_in_vxlan = ing_leaf["rmac"]
        inner_dst_mac_in_vxlan = egr_leaf["rmac"]
        egress_src_mac = egr_gw_mac

        rmac_rewrites.append({
            "stage": "ingress-leaf-l3-route-to-l3vni",
            "leaf": ing_leaf["hostname"],
            "original_src_mac": src["mac"],
            "original_dst_mac": ing_gw_mac,
            "rewritten_src_mac": ing_leaf["rmac"],
            "rewritten_dst_mac": egr_leaf["rmac"],
            "vni_used": l3vni,
            "note": "Ingress leaf routes into L3VNI and rewrites inner DMAC to remote leaf RMAC.",
        })
        rmac_rewrites.append({
            "stage": "egress-leaf-l3vni-decap-and-route",
            "leaf": egr_leaf["hostname"],
            "vxlan_inner_src_mac": ing_leaf["rmac"],
            "vxlan_inner_dst_mac": egr_leaf["rmac"],
            "rewritten_src_mac": egr_gw_mac,
            "rewritten_dst_mac": dst["mac"],
            "egress_l2vni": dst["l2vni"],
            "note": "Egress leaf matches own RMAC, looks up VRF, rewrites SMAC=anycast GW MAC and DMAC=host MAC.",
        })

        if not ing_src_l2:
            return_issues.append(f"Ingress leaf '{ing_leaf['hostname']}' missing source L2VNI {src['l2vni']} for return delivery.")
        if not (ing_l3 and ing_l3["associate_vrf"]):
            return_issues.append(f"Ingress leaf '{ing_leaf['hostname']}' lacks operational L3VNI {l3vni} associate-vrf for return path.")
        if not (egr_l3 and egr_l3["associate_vrf"]):
            return_issues.append(f"Remote leaf '{egr_leaf['hostname']}' lacks operational L3VNI {l3vni} associate-vrf for return path.")

    if same_leaf and not intra_subnet:
        warnings.append("Source and destination are on the same leaf; packet is locally routed without NVE VXLAN encapsulation.")

    forward_ok = len(failures) == 0
    return_ready = forward_ok and len(return_issues) == 0
    if not forward_ok:
        mode_status = "FAIL"
    elif not return_ready or warnings:
        mode_status = "WARN"
    else:
        mode_status = "PASS"

    return {
        "mode": mode,
        "status": mode_status,
        "forward_path_ok": forward_ok,
        "return_path_ready": return_ready,
        "ingress": {
            "leaf": ing_leaf["hostname"],
            "interface": src["interface"],
            "vlan": src["vlan"],
            "l2vni": src["l2vni"],
            "src_ip": src["ip"],
            "src_mac": src["mac"],
            "anycast_gw_mac": ing_gw_mac,
        },
        "encapsulation": {
            "encapsulated": not same_leaf,
            "vni_type": encap_vni_type,
            "vni": encap_vni,
            "l2vni_src": src["l2vni"],
            "l2vni_dst": dst["l2vni"],
            "l3vni": None if intra_subnet or mode == "asymmetric" else l3vni,
            "outer_vtep_src": None if same_leaf else ing_leaf["vtep_ip"],
            "outer_vtep_dst": None if same_leaf else egr_leaf["vtep_ip"],
            "inner_src_mac": inner_src_mac_in_vxlan,
            "inner_dst_mac": inner_dst_mac_in_vxlan,
        },
        "rmac_rewrites": rmac_rewrites,
        "egress": {
            "leaf": egr_leaf["hostname"],
            "interface": dst["interface"],
            "vlan": dst["vlan"],
            "l2vni": dst["l2vni"],
            "dst_ip": dst["ip"],
            "dst_mac": egress_dst_mac,
            "egress_src_mac": egress_src_mac,
            "egress_path": (
                f"{ing_leaf['hostname']}:{src['interface']}(VLAN {src['vlan']}) -> "
                + (
                    f"local-IRB -> {egr_leaf['hostname']}:{dst['interface']}(VLAN {dst['vlan']})"
                    if same_leaf
                    else (
                        f"VTEP {ing_leaf['vtep_ip']} -> [VXLAN {encap_vni_type} {encap_vni}] -> "
                        f"VTEP {egr_leaf['vtep_ip']} -> {egr_leaf['hostname']}:{dst['interface']}(VLAN {dst['vlan']})"
                    )
                )
            ),
        },
        "return_path": {
            "ready": return_ready,
            "reverse_vtep_src": None if same_leaf else egr_leaf["vtep_ip"],
            "reverse_vtep_dst": None if same_leaf else ing_leaf["vtep_ip"],
            "issues": return_issues,
        },
        "failures": failures,
        "warnings": warnings,
    }


def simulate_irb_walk(data: dict[str, Any]) -> dict[str, Any]:
    """Validate topology and simulate Symmetric and/or Asymmetric EVPN IRB packet walk."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")

    mode = str(data.get("mode", "both")).strip().lower()
    if mode not in VALID_MODES:
        raise ValueError(f"Invalid mode '{mode}'; expected one of {sorted(VALID_MODES)}.")

    tenant_vrf = str(data.get("tenant_vrf", "")).strip()
    if not tenant_vrf:
        raise ValueError("'tenant_vrf' is required.")

    l3vni = _validate_int(data.get("l3vni"), 1, 16777215, "l3vni")
    leaves = _index_leaves(data.get("leaves"))
    src = _validate_endpoint(data.get("source"), "source", leaves)
    dst = _validate_endpoint(data.get("destination"), "destination", leaves)

    modes_to_run = ["symmetric", "asymmetric"] if mode == "both" else [mode]
    walks: dict[str, dict[str, Any]] = {}
    for m in modes_to_run:
        walks[m] = _simulate_single_mode(m, tenant_vrf, l3vni, src, dst, leaves)

    statuses = [w["status"] for w in walks.values()]
    if "FAIL" in statuses:
        overall_status = "FAIL"
    elif "WARN" in statuses:
        overall_status = "WARN"
    else:
        overall_status = "PASS"

    return {
        "tool": "evpn-irb-packet-walk",
        "simulated_evidence": True,
        "device_tested": 0,
        "fabric_name": str(data.get("fabric_name", "EVPN-FABRIC")).strip() or "EVPN-FABRIC",
        "tenant_vrf": tenant_vrf,
        "l3vni": l3vni,
        "requested_mode": mode,
        "status": overall_status,
        "summary": {
            "modes_evaluated": modes_to_run,
            "passing_modes": [m for m, w in walks.items() if w["status"] == "PASS"],
            "warning_modes": [m for m, w in walks.items() if w["status"] == "WARN"],
            "failing_modes": [m for m, w in walks.items() if w["status"] == "FAIL"],
        },
        "walks": walks,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="EVPN Symmetric vs Asymmetric IRB Packet Walk Simulator (offline)")
    parser.add_argument("--input", default=str(DEFAULT_INPUT), help="Path to JSON leaf/tenant topology")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = simulate_irb_walk(data)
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
