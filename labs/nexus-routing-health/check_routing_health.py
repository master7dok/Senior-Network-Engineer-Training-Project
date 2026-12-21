#!/usr/bin/env python3
"""Offline NX-OS L3 underlay, SVI, and VRF routing health auditor (stdlib only).

Audits synthetic Nexus 9000 routing telemetry across VRFs:
1. RIB vs FIB prefix installation parity and hardware programming errors.
2. OSPF neighbor states (FULL vs non-FULL / stuck states; 2WAY DROTHER rule).
3. BGP neighbor states (Established vs degraded, zero-prefix warnings).
4. HSRP active/standby + vPC peer-gateway alignment and dual-active split-brain.
5. ECMP path symmetry (expected vs RIB vs FIB paths, link speed asymmetry).
6. BFD session state and control-plane correlation (OSPF/BGP up with BFD Down).
"""

from __future__ import annotations

import sys

sys.dont_write_bytecode = True

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger("nexus_routing_health")

SEVERITY_ORDER = {"INFO": 1, "WARNING": 2, "CRITICAL": 3}


class RoutingHealthInputError(ValueError):
    """Raised when synthetic NX-OS routing telemetry fails schema validation."""


@dataclass(frozen=True)
class RoutingFinding:
    """Single NX-OS routing health finding."""

    severity: str
    category: str
    device: str
    vrf: str
    subject: str
    expected: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class DeviceHealthSummary:
    """Per-switch NX-OS routing health summary."""

    device: str
    platform: str
    role: str
    vpc_enabled: bool
    peer_gateway: bool | None
    status: str  # HEALTHY, WARNING, CRITICAL
    critical_count: int
    warning_count: int
    vrfs_checked: int
    ospf_neighbors_checked: int
    bgp_neighbors_checked: int
    hsrp_groups_checked: int
    ecmp_groups_checked: int
    bfd_sessions_checked: int
    findings: list[RoutingFinding]


@dataclass(frozen=True)
class RoutingHealthReport:
    """Fleet-wide NX-OS L3 routing health report."""

    audit_id: str
    simulated_evidence: bool
    device_tested: int
    overall_status: str  # HEALTHY, WARNING, CRITICAL
    devices_evaluated: int
    healthy_devices: int
    warning_devices: int
    critical_devices: int
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    devices: list[DeviceHealthSummary]
    findings: list[RoutingFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_dict(obj: Any, ctx: str) -> dict[str, Any]:
    if not isinstance(obj, dict):
        raise RoutingHealthInputError(f"Expected JSON object at '{ctx}'.")
    return obj


def _require_list(obj: Any, ctx: str) -> list[Any]:
    if not isinstance(obj, list):
        raise RoutingHealthInputError(f"Expected JSON list at '{ctx}'.")
    return obj


def _require_non_neg_int(val: Any, ctx: str) -> int:
    if isinstance(val, bool) or not isinstance(val, int) or val < 0:
        raise RoutingHealthInputError(f"Expected non-negative integer at '{ctx}', got {val!r}.")
    return val


def _require_str(val: Any, ctx: str) -> str:
    if not isinstance(val, str) or not val.strip():
        raise RoutingHealthInputError(f"Expected non-empty string at '{ctx}'.")
    return val.strip()


def load_routing_input(path: Path) -> dict[str, Any]:
    """Load and validate synthetic NX-OS routing health JSON."""
    if not path.is_file():
        raise RoutingHealthInputError(f"Input file not found: '{path}'.")
    try:
        raw = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise RoutingHealthInputError(f"Failed to parse JSON '{path}': {exc}") from exc

    doc = _require_dict(raw, "root")
    devices = _require_list(doc.get("devices"), "devices")
    if not devices:
        raise RoutingHealthInputError("'devices' list must not be empty.")

    seen_hosts: set[str] = set()
    for idx, dev in enumerate(devices):
        d = _require_dict(dev, f"devices[{idx}]")
        hostname = _require_str(d.get("hostname"), f"devices[{idx}].hostname")
        if hostname in seen_hosts:
            raise RoutingHealthInputError(f"Duplicate device hostname '{hostname}'.")
        seen_hosts.add(hostname)

        for key in ("vrfs", "ospf_neighbors", "bgp_neighbors", "hsrp_groups", "ecmp_groups", "bfd_sessions"):
            if key in d and d[key] is not None:
                _require_list(d[key], f"devices[{idx}].{key}")

        for v_idx, vrf in enumerate(d.get("vrfs") or []):
            vd = _require_dict(vrf, f"devices[{idx}].vrfs[{v_idx}]")
            _require_str(vd.get("name"), f"devices[{idx}].vrfs[{v_idx}].name")
            _require_non_neg_int(vd.get("rib_prefixes"), f"devices[{idx}].vrfs[{v_idx}].rib_prefixes")
            _require_non_neg_int(vd.get("fib_prefixes"), f"devices[{idx}].vrfs[{v_idx}].fib_prefixes")
            if "hw_programming_errors" in vd:
                _require_non_neg_int(
                    vd["hw_programming_errors"],
                    f"devices[{idx}].vrfs[{v_idx}].hw_programming_errors",
                )

    return doc


def _audit_vrfs_and_svis(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> tuple[int, set[str]]:
    vrfs = dev.get("vrfs") or []
    known_vrfs: set[str] = set()
    if not vrfs:
        findings.append(
            RoutingFinding(
                severity="CRITICAL",
                category="VRF_TELEMETRY_MISSING",
                device=device_name,
                vrf="default",
                subject="vrfs",
                expected=">= 1 VRF RIB/FIB record",
                observed=0,
                message="No VRF RIB/FIB telemetry supplied; unable to verify forwarding parity.",
                remediation="Collect `show ip route summary vrf all` and `show forwarding route summary vrf all`.",
            )
        )
        return 0, known_vrfs

    for vrf in vrfs:
        vrf_name = str(vrf["name"]).strip()
        known_vrfs.add(vrf_name)
        rib = int(vrf["rib_prefixes"])
        fib = int(vrf["fib_prefixes"])
        hw_err = int(vrf.get("hw_programming_errors", 0))

        if hw_err > 0:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="FIB_HW_PROGRAMMING_ERROR",
                    device=device_name,
                    vrf=vrf_name,
                    subject=f"vrf:{vrf_name}",
                    expected=0,
                    observed=hw_err,
                    message=f"VRF '{vrf_name}' reports {hw_err} hardware FIB programming error(s).",
                    remediation=f"Inspect `show forwarding consistency l3 vrf {vrf_name}` and `show system internal forwarding route`.",
                )
            )

        if fib < rib:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="RIB_FIB_PARITY_MISMATCH",
                    device=device_name,
                    vrf=vrf_name,
                    subject=f"vrf:{vrf_name}",
                    expected=f"fib_prefixes == rib_prefixes ({rib})",
                    observed=f"rib={rib}, fib={fib}",
                    message=f"VRF '{vrf_name}' has {rib - fib} RIB prefix(es) missing from hardware FIB.",
                    remediation=f"Check TCAM/LPM exhaustion (`show hardware access-list resource utilization` and `show routing vrf {vrf_name}`).",
                )
            )
        elif fib > rib:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="RIB_FIB_CONTRADICTORY_STALE",
                    device=device_name,
                    vrf=vrf_name,
                    subject=f"vrf:{vrf_name}",
                    expected=f"fib_prefixes <= rib_prefixes ({rib})",
                    observed=f"rib={rib}, fib={fib}",
                    message=f"VRF '{vrf_name}' reports FIB ({fib}) > RIB ({rib}), indicating stale/orphaned FIB entries or telemetry desync.",
                    remediation=f"Run `show forwarding route vrf {vrf_name}` vs `show ip route vrf {vrf_name}` and verify `show forwarding inconsistency`.",
                )
            )
        elif rib == 0:
            findings.append(
                RoutingFinding(
                    severity="WARNING",
                    category="VRF_ZERO_ROUTES",
                    device=device_name,
                    vrf=vrf_name,
                    subject=f"vrf:{vrf_name}",
                    expected=">= 1 active prefix",
                    observed=0,
                    message=f"VRF '{vrf_name}' has 0 RIB and 0 FIB prefixes.",
                    remediation=f"Verify SVI/uplink interfaces and routing neighbors in VRF '{vrf_name}'.",
                )
            )

    for svi in dev.get("svis") or []:
        svi_dict = _require_dict(svi, f"{device_name}.svis")
        svi_name = _require_str(svi_dict.get("interface"), f"{device_name}.svis.interface")
        vrf_name = str(svi_dict.get("vrf", "default")).strip()
        admin_up = bool(svi_dict.get("admin_up", True))
        oper_up = bool(svi_dict.get("oper_up", False))
        if vrf_name not in known_vrfs:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="SVI_UNKNOWN_VRF",
                    device=device_name,
                    vrf=vrf_name,
                    subject=svi_name,
                    expected=f"VRF '{vrf_name}' defined in device vrfs",
                    observed=sorted(known_vrfs),
                    message=f"{svi_name} references VRF '{vrf_name}' which is missing from VRF telemetry.",
                    remediation=f"Verify `vrf context {vrf_name}` and `show interface {svi_name}`.",
                )
            )
        if admin_up and not oper_up:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="SVI_OPER_DOWN",
                    device=device_name,
                    vrf=vrf_name,
                    subject=svi_name,
                    expected="oper_up=True",
                    observed="admin_up=True, oper_up=False",
                    message=f"{svi_name} in VRF '{vrf_name}' is admin up but operationally down (check VLAN existence / autostate / active ports).",
                    remediation=f"Check `show interface {svi_name}` and `show vlan id <vlan>`.",
                )
            )
    return len(vrfs), known_vrfs


def _audit_ospf(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> int:
    neighbors = dev.get("ospf_neighbors") or []
    for nbr in neighbors:
        nd = _require_dict(nbr, f"{device_name}.ospf_neighbors")
        vrf = str(nd.get("vrf", "default")).strip()
        peer_id = _require_str(nd.get("neighbor_id"), f"{device_name}.ospf.neighbor_id")
        intf = _require_str(nd.get("interface"), f"{device_name}.ospf.interface")
        state = _require_str(nd.get("state"), f"{device_name}.ospf.state").upper()
        local_role = str(nd.get("local_role", "P2P")).upper()
        peer_role = str(nd.get("peer_role", "P2P")).upper()

        is_valid_2way = state == "2WAY" and local_role == "DROTHER" and peer_role == "DROTHER"
        if state != "FULL" and not is_valid_2way:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="OSPF_NEIGHBOR_NOT_FULL",
                    device=device_name,
                    vrf=vrf,
                    subject=f"ospf:{peer_id}@{intf}",
                    expected="FULL (or 2WAY between DROTHERs)",
                    observed=f"{state} (local={local_role}, peer={peer_role})",
                    message=f"OSPF neighbor {peer_id} on {intf} (VRF {vrf}) is in '{state}' instead of FULL.",
                    remediation=f"Check MTU parity, area/auth mismatch, and `show ip ospf neighbors detail vrf {vrf}`.",
                )
            )
    return len(neighbors)


def _audit_bgp(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> int:
    peers = dev.get("bgp_neighbors") or []
    for peer in peers:
        pd = _require_dict(peer, f"{device_name}.bgp_neighbors")
        vrf = str(pd.get("vrf", "default")).strip()
        peer_ip = _require_str(pd.get("neighbor_ip"), f"{device_name}.bgp.neighbor_ip")
        state = _require_str(pd.get("state"), f"{device_name}.bgp.state")
        prefixes_rx = _require_non_neg_int(pd.get("prefixes_received", 0), f"{device_name}.bgp.prefixes_received")
        expect_prefixes = bool(pd.get("expect_prefixes", True))

        if state.lower() != "established":
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="BGP_NEIGHBOR_NOT_ESTABLISHED",
                    device=device_name,
                    vrf=vrf,
                    subject=f"bgp:{peer_ip}",
                    expected="Established",
                    observed=state,
                    message=f"BGP peer {peer_ip} (VRF {vrf}) is in state '{state}'.",
                    remediation=f"Inspect `show bgp vrf {vrf} neighbors {peer_ip}` for TCP/ASN/route-map/BFD errors.",
                )
            )
        elif expect_prefixes and prefixes_rx == 0:
            findings.append(
                RoutingFinding(
                    severity="WARNING",
                    category="BGP_ZERO_PREFIXES_RECEIVED",
                    device=device_name,
                    vrf=vrf,
                    subject=f"bgp:{peer_ip}",
                    expected="prefixes_received > 0",
                    observed=0,
                    message=f"BGP peer {peer_ip} (VRF {vrf}) is Established but received 0 prefixes.",
                    remediation=f"Verify inbound route-map / prefix-list via `show bgp vrf {vrf} neighbors {peer_ip} routes`.",
                )
            )
    return len(peers)


def _audit_hsrp_and_vpc(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> tuple[int, bool, bool | None]:
    vpc_enabled = bool(dev.get("vpc_enabled", False))
    raw_pg = dev.get("vpc_peer_gateway")
    peer_gateway: bool | None = None if raw_pg is None else bool(raw_pg)
    vpc_peer_link_up = bool(dev.get("vpc_peer_link_up", True))
    hsrp_groups = dev.get("hsrp_groups") or []

    if vpc_enabled:
        if peer_gateway is False or peer_gateway is None:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="VPC_PEER_GATEWAY_DISABLED",
                    device=device_name,
                    vrf="default",
                    subject="vpc:peer-gateway",
                    expected="peer-gateway enabled (True)",
                    observed=peer_gateway,
                    message="vPC is enabled without `peer-gateway`; servers routing to peer physical/HSRP MAC risk packet drops or peer-link hairpinning.",
                    remediation="Enable `peer-gateway` under `vpc domain <id>` on both vPC peers.",
                )
            )
        if not vpc_peer_link_up:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="VPC_PEER_LINK_DOWN",
                    device=device_name,
                    vrf="default",
                    subject="vpc:peer-link",
                    expected="up",
                    observed="down",
                    message="vPC peer-link is down while HSRP/L3 SVI services are hosted.",
                    remediation="Inspect `show vpc` and restore peer-link port-channel before FHRP/routing changes.",
                )
            )

    for grp in hsrp_groups:
        gd = _require_dict(grp, f"{device_name}.hsrp_groups")
        intf = _require_str(gd.get("interface"), f"{device_name}.hsrp.interface")
        vrf = str(gd.get("vrf", "default")).strip()
        group_id = _require_non_neg_int(gd.get("group"), f"{device_name}.hsrp.group")
        local_state = _require_str(gd.get("local_state"), f"{device_name}.hsrp.local_state").upper()
        peer_state = str(gd.get("peer_state", "UNKNOWN")).strip().upper()
        preempt = bool(gd.get("preempt", True))
        vip = str(gd.get("virtual_ip", "")).strip()
        peer_vip = str(gd.get("peer_virtual_ip", vip)).strip()

        subj = f"hsrp:{intf}#grp{group_id}"
        if not vip:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="HSRP_MISSING_VIP",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected="non-empty virtual_ip",
                    observed="",
                    message=f"HSRP group {group_id} on {intf} has no virtual IP configured.",
                    remediation=f"Configure `ip <vip>` under `hsrp {group_id}` on `interface {intf}`.",
                )
            )
        elif peer_vip and vip != peer_vip:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="HSRP_VIP_MISMATCH",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected=vip,
                    observed=peer_vip,
                    message=f"HSRP group {group_id} on {intf} has VIP mismatch between local ({vip}) and peer ({peer_vip}).",
                    remediation=f"Align `hsrp {group_id}` virtual IP across both distribution/leaf peers.",
                )
            )

        if local_state == "ACTIVE" and peer_state == "ACTIVE":
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="HSRP_DUAL_ACTIVE",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected="One ACTIVE and one STANDBY",
                    observed=f"local={local_state}, peer={peer_state}",
                    message=f"Dual-ACTIVE HSRP split-brain detected on {intf} group {group_id}.",
                    remediation="Verify VLAN reachability over vPC peer-link (`show hsrp detail`, `show vpc consistency-parameters global`).",
                )
            )
        elif local_state not in {"ACTIVE", "STANDBY"}:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="HSRP_STATE_DEGRADED",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected="ACTIVE or STANDBY",
                    observed=local_state,
                    message=f"HSRP group {group_id} on {intf} is in degraded state '{local_state}'.",
                    remediation=f"Check SVI state and HSRP hello reachability (`show hsrp interface {intf}`).",
                )
            )
        elif peer_state not in {"ACTIVE", "STANDBY"} or peer_state == local_state:
            findings.append(
                RoutingFinding(
                    severity="WARNING" if peer_state == "UNKNOWN" else "CRITICAL",
                    category="HSRP_PEER_ALIGNMENT_FAULT",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected="Complementary ACTIVE/STANDBY peer",
                    observed=f"local={local_state}, peer={peer_state}",
                    message=f"HSRP group {group_id} on {intf} lacks a valid complementary peer state (local={local_state}, peer={peer_state}).",
                    remediation=f"Verify peer SVI and HSRP adjacency on {intf}.",
                )
            )

        if not preempt:
            findings.append(
                RoutingFinding(
                    severity="WARNING",
                    category="HSRP_PREEMPT_DISABLED",
                    device=device_name,
                    vrf=vrf,
                    subject=subj,
                    expected="preempt=True",
                    observed="preempt=False",
                    message=f"HSRP group {group_id} on {intf} has preempt disabled.",
                    remediation=f"Enable `preempt delay minimum <sec>` under `hsrp {group_id}`.",
                )
            )

    return len(hsrp_groups), vpc_enabled, peer_gateway


def _audit_ecmp(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> int:
    ecmp_groups = dev.get("ecmp_groups") or []
    for grp in ecmp_groups:
        gd = _require_dict(grp, f"{device_name}.ecmp_groups")
        vrf = str(gd.get("vrf", "default")).strip()
        prefix = _require_str(gd.get("prefix"), f"{device_name}.ecmp.prefix")
        expected = _require_non_neg_int(gd.get("expected_paths"), f"{device_name}.ecmp.expected_paths")
        rib_paths = _require_non_neg_int(gd.get("installed_rib_paths"), f"{device_name}.ecmp.installed_rib_paths")
        fib_paths = _require_non_neg_int(gd.get("installed_fib_paths"), f"{device_name}.ecmp.installed_fib_paths")
        speeds = gd.get("link_speeds_gbps") or []

        if expected == 0:
            raise RoutingHealthInputError(f"{device_name}.ecmp({prefix}).expected_paths must be >= 1.")

        if fib_paths > rib_paths:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="ECMP_CONTRADICTORY_FIB_PATHS",
                    device=device_name,
                    vrf=vrf,
                    subject=f"ecmp:{prefix}",
                    expected=f"fib_paths <= rib_paths ({rib_paths})",
                    observed=f"rib={rib_paths}, fib={fib_paths}",
                    message=f"ECMP group {prefix} reports more FIB paths ({fib_paths}) than RIB paths ({rib_paths}).",
                    remediation=f"Verify `show ip route {prefix} vrf {vrf}` vs `show forwarding route {prefix} vrf {vrf}`.",
                )
            )
        elif expected >= 2 and fib_paths <= 1:
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="ECMP_SINGLE_PATH_DEGRADED",
                    device=device_name,
                    vrf=vrf,
                    subject=f"ecmp:{prefix}",
                    expected=f"{expected} symmetric ECMP paths",
                    observed=f"rib={rib_paths}, fib={fib_paths}",
                    message=f"ECMP redundancy lost for {prefix} (VRF {vrf}): only {fib_paths}/{expected} path(s) active in FIB.",
                    remediation="Check spine/leaf link flaps, IGP cost parity, and `maximum-paths` config.",
                )
            )
        elif rib_paths != expected or fib_paths != expected:
            findings.append(
                RoutingFinding(
                    severity="WARNING",
                    category="ECMP_PATH_ASYMMETRY",
                    device=device_name,
                    vrf=vrf,
                    subject=f"ecmp:{prefix}",
                    expected=f"{expected} paths in RIB and FIB",
                    observed=f"rib={rib_paths}, fib={fib_paths}",
                    message=f"ECMP path count asymmetry on {prefix} (VRF {vrf}): expected {expected}, RIB={rib_paths}, FIB={fib_paths}.",
                    remediation="Verify `maximum-paths`, ECMP hardware hash capacity, and IGP metric symmetry.",
                )
            )

        if speeds:
            unique_speeds = sorted({float(s) for s in speeds})
            if len(unique_speeds) > 1:
                findings.append(
                    RoutingFinding(
                        severity="WARNING",
                        category="ECMP_BANDWIDTH_ASYMMETRY",
                        device=device_name,
                        vrf=vrf,
                        subject=f"ecmp:{prefix}",
                        expected="uniform link_speeds_gbps across ECMP paths",
                        observed=speeds,
                        message=f"ECMP group {prefix} hashes equally across mixed link speeds ({speeds} Gbps), risking microburst polarization.",
                        remediation="Normalize port speeds or apply BGP `dmzlink-bw` / IGP metric adjustments.",
                    )
                )

    return len(ecmp_groups)


def _audit_bfd(device_name: str, dev: dict[str, Any], findings: list[RoutingFinding]) -> int:
    sessions = dev.get("bfd_sessions") or []
    bgp_up = {
        (str(p.get("vrf", "default")).strip(), str(p.get("neighbor_ip", "")).strip())
        for p in (dev.get("bgp_neighbors") or [])
        if str(p.get("state", "")).strip().lower() == "established"
    }

    for sess in sessions:
        sd = _require_dict(sess, f"{device_name}.bfd_sessions")
        vrf = str(sd.get("vrf", "default")).strip()
        peer_ip = _require_str(sd.get("neighbor_ip"), f"{device_name}.bfd.neighbor_ip")
        intf = _require_str(sd.get("interface"), f"{device_name}.bfd.interface")
        state = _require_str(sd.get("state"), f"{device_name}.bfd.state").upper()
        client = str(sd.get("client", "bgp")).strip().lower()
        tx_ms = _require_non_neg_int(sd.get("tx_interval_ms", 50), f"{device_name}.bfd.tx_interval_ms")
        rx_ms = _require_non_neg_int(sd.get("rx_interval_ms", 50), f"{device_name}.bfd.rx_interval_ms")
        mult = _require_non_neg_int(sd.get("multiplier", 3), f"{device_name}.bfd.multiplier")

        if tx_ms == 0 or rx_ms == 0 or mult == 0:
            raise RoutingHealthInputError(f"{device_name}.bfd({peer_ip}) intervals and multiplier must be > 0.")

        if state != "UP":
            is_contradictory = client == "bgp" and (vrf, peer_ip) in bgp_up
            findings.append(
                RoutingFinding(
                    severity="CRITICAL",
                    category="BFD_CONTROL_PLANE_DESYNC" if is_contradictory else "BFD_SESSION_DOWN",
                    device=device_name,
                    vrf=vrf,
                    subject=f"bfd:{peer_ip}@{intf}",
                    expected="UP",
                    observed=state,
                    message=(
                        f"BFD session to {peer_ip} on {intf} is '{state}' while BGP remains Established (desync)."
                        if is_contradictory
                        else f"BFD session to {peer_ip} on {intf} (VRF {vrf}) is '{state}'."
                    ),
                    remediation=f"Run `show bfd neighbors vrf {vrf} details` and check CoPP/UDP-3784 reachability.",
                )
            )
    return len(sessions)


def audit_routing_health(doc: dict[str, Any]) -> RoutingHealthReport:
    """Evaluate all NX-OS switches and produce a consolidated RoutingHealthReport."""
    audit_id = str(doc.get("audit_id") or "nxos-routing-health-audit")
    device_summaries: list[DeviceHealthSummary] = []
    all_findings: list[RoutingFinding] = []

    for dev in doc["devices"]:
        hostname = str(dev["hostname"]).strip()
        platform = str(dev.get("platform", "N9K-Unknown")).strip()
        role = str(dev.get("role", "leaf")).strip()
        dev_findings: list[RoutingFinding] = []

        vrfs_cnt, _ = _audit_vrfs_and_svis(hostname, dev, dev_findings)
        ospf_cnt = _audit_ospf(hostname, dev, dev_findings)
        bgp_cnt = _audit_bgp(hostname, dev, dev_findings)
        hsrp_cnt, vpc_enabled, peer_gateway = _audit_hsrp_and_vpc(hostname, dev, dev_findings)
        ecmp_cnt = _audit_ecmp(hostname, dev, dev_findings)
        bfd_cnt = _audit_bfd(hostname, dev, dev_findings)

        crit_cnt = sum(1 for f in dev_findings if f.severity == "CRITICAL")
        warn_cnt = sum(1 for f in dev_findings if f.severity == "WARNING")
        if crit_cnt > 0:
            dev_status = "CRITICAL"
        elif warn_cnt > 0:
            dev_status = "WARNING"
        else:
            dev_status = "HEALTHY"

        device_summaries.append(
            DeviceHealthSummary(
                device=hostname,
                platform=platform,
                role=role,
                vpc_enabled=vpc_enabled,
                peer_gateway=peer_gateway,
                status=dev_status,
                critical_count=crit_cnt,
                warning_count=warn_cnt,
                vrfs_checked=vrfs_cnt,
                ospf_neighbors_checked=ospf_cnt,
                bgp_neighbors_checked=bgp_cnt,
                hsrp_groups_checked=hsrp_cnt,
                ecmp_groups_checked=ecmp_cnt,
                bfd_sessions_checked=bfd_cnt,
                findings=dev_findings,
            )
        )
        all_findings.extend(dev_findings)

    sev_counts = dict(Counter(f.severity for f in all_findings))
    cat_counts = dict(Counter(f.category for f in all_findings))
    healthy_cnt = sum(1 for d in device_summaries if d.status == "HEALTHY")
    warn_cnt_dev = sum(1 for d in device_summaries if d.status == "WARNING")
    crit_cnt_dev = sum(1 for d in device_summaries if d.status == "CRITICAL")

    if crit_cnt_dev > 0:
        overall_status = "CRITICAL"
    elif warn_cnt_dev > 0:
        overall_status = "WARNING"
    else:
        overall_status = "HEALTHY"

    return RoutingHealthReport(
        audit_id=audit_id,
        simulated_evidence=True,
        device_tested=0,
        overall_status=overall_status,
        devices_evaluated=len(device_summaries),
        healthy_devices=healthy_cnt,
        warning_devices=warn_cnt_dev,
        critical_devices=crit_cnt_dev,
        counts_by_severity=sev_counts,
        counts_by_category=cat_counts,
        devices=device_summaries,
        findings=all_findings,
    )


def render_json(report: RoutingHealthReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: RoutingHealthReport) -> str:
    """Render Markdown summary table and findings."""
    lines = [
        f"# NX-OS L3 Underlay, SVI & VRF Routing Health Report (`{report.audit_id}`)",
        "",
        f"> **Simulated evidence (`device_tested={report.device_tested}`)**",
        "",
        f"- **Overall Status:** `{report.overall_status}`",
        f"- **Devices Evaluated:** {report.devices_evaluated} (HEALTHY={report.healthy_devices}, WARNING={report.warning_devices}, CRITICAL={report.critical_devices})",
        f"- **Findings:** CRITICAL={report.counts_by_severity.get('CRITICAL', 0)}, WARNING={report.counts_by_severity.get('WARNING', 0)}",
        "",
        "## Per-Device Summary",
        "",
        "| Device | Platform | Role | vPC | peer-gateway | Status | Critical | Warning |",
        "| --- | --- | --- | --- | --- | --- | ---: | ---: |",
    ]
    for d in report.devices:
        pg = "N/A" if d.peer_gateway is None else str(d.peer_gateway)
        lines.append(
            f"| `{d.device}` | `{d.platform}` | `{d.role}` | `{d.vpc_enabled}` | `{pg}` | `{d.status}` | {d.critical_count} | {d.warning_count} |"
        )
    if report.findings:
        lines.extend([
            "",
            "## Detailed Findings",
            "",
            "| Severity | Device | VRF | Category | Subject | Observed | Message |",
            "| --- | --- | --- | --- | --- | --- | --- |",
        ])
        for f in report.findings:
            lines.append(
                f"| `{f.severity}` | `{f.device}` | `{f.vrf}` | `{f.category}` | `{f.subject}` | `{f.observed}` | {f.message} |"
            )
    return "\n".join(lines)


def should_fail(report: RoutingHealthReport, fail_on: str) -> bool:
    """Return True if any finding meets --fail-on threshold."""
    if fail_on == "none":
        return False
    threshold = SEVERITY_ORDER[fail_on.upper()]
    return any(SEVERITY_ORDER.get(f.severity, 0) >= threshold for f in report.findings)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Offline NX-OS L3 underlay, SVI, VRF, HSRP/vPC, ECMP, and BFD health auditor."
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=base_dir / "sample_input.json",
        help="Path to synthetic NX-OS routing JSON (default: bundled sample_input.json).",
    )
    parser.add_argument(
        "--format",
        choices=("json", "md"),
        default="json",
        help="Output format (default: json).",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warning", "none"),
        default="critical",
        help="Minimum finding severity triggering exit code 2 (default: critical).",
    )
    parser.add_argument("--out", type=Path, help="Optional output file path.")
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="WARNING",
        help="Stderr logging level (default: WARNING).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        doc = load_routing_input(args.input)
    except RoutingHealthInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = audit_routing_health(doc)
    rendered = render_json(report) if args.format == "json" else render_markdown(report)
    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(rendered + "\n", encoding="utf-8")
        else:
            print(rendered)
    except OSError as exc:
        LOGGER.error("Failed writing report '%s': %s", args.out, exc)
        return 1

    return 2 if should_fail(report, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
