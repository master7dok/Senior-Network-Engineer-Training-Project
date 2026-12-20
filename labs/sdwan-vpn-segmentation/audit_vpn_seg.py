#!/usr/bin/env python3
"""Offline Cisco Catalyst SD-WAN Service VPN segmentation auditor.

Simulated evidence (Device tested: 0). Stdlib only; no network calls.
"""

from __future__ import annotations

import argparse
import ipaddress
import json
import sys
from pathlib import Path
from typing import Any


def _finding(code: str, severity: str, detail: str, remediation: str) -> dict[str, Any]:
    return {
        "code": code,
        "severity": severity,
        "detail": detail,
        "remediation": remediation,
    }


def _parse_network(cidr: str) -> ipaddress.IPv4Network | ipaddress.IPv6Network:
    return ipaddress.ip_network(cidr, strict=False)


def audit_vpn_segmentation(data: dict[str, Any]) -> dict[str, Any]:
    """Audit SD-WAN VPN definitions, route leaks, and CIDR overlap."""
    if not isinstance(data, dict):
        raise ValueError("Top-level JSON must be an object.")
    for key in ("vpns", "leak_matrix", "route_leaks"):
        if key not in data:
            raise ValueError(f"Missing required key: '{key}'.")

    vpns_raw: list[dict[str, Any]] = data["vpns"]
    leak_matrix: dict[str, Any] = data["leak_matrix"]
    route_leaks: list[dict[str, Any]] = data["route_leaks"]

    findings: list[dict[str, Any]] = []
    vpn_by_id: dict[int, dict[str, Any]] = {}

    for vpn in vpns_raw:
        vid = int(vpn["id"])
        if vid < 0 or vid > 65530:
            findings.append(
                _finding(
                    "INVALID_VPN_ID",
                    "CRITICAL",
                    f"VPN ID {vid} is outside the valid SD-WAN range 0..65530.",
                    "Assign a valid VPN ID within 1..65530 for service VPNs (0=transport, 512=mgmt).",
                )
            )
            continue
        vpn_by_id[vid] = vpn

    allowed_pairs = {(int(pair[0]), int(pair[1])) for pair in leak_matrix.get("allowed_pairs", [])}
    shared_service_vpns = {int(v) for v in leak_matrix.get("shared_service_vpns", [])}

    # Check route leaks
    leaked_pairs: set[tuple[int, int]] = set()
    for leak in route_leaks:
        src = int(leak["src_vpn"])
        dst = int(leak["dst_vpn"])
        prefix = str(leak["prefix"])
        net = _parse_network(prefix)
        fw_inspected = bool(leak.get("firewall_inspected", False))
        leaked_pairs.add((src, dst))

        src_role = str(vpn_by_id.get(src, {}).get("role", "service")).lower()
        dst_role = str(vpn_by_id.get(dst, {}).get("role", "service")).lower()

        if src in (0, 512) or dst in (0, 512) or src_role in ("transport", "mgmt") or dst_role in ("transport", "mgmt"):
            findings.append(
                _finding(
                    "TRANSPORT_OR_MGMT_VPN_LEAK",
                    "CRITICAL",
                    f"Forbidden leak of {prefix} between VPN {src} ({src_role}) and VPN {dst} ({dst_role}).",
                    "Remove any route leak touching VPN 0 (transport) or VPN 512 (management); use DIA/NAT or dedicated FW if required.",
                )
            )
            continue

        if net.prefixlen == 0:
            findings.append(
                _finding(
                    "OVERBROAD_DEFAULT_LEAK",
                    "CRITICAL",
                    f"Default route {prefix} leaked from VPN {src} to VPN {dst}.",
                    "Restrict inter-VPN route leaking to explicit /24-/32 prefixes using prefix-lists.",
                )
            )

        if (src, dst) not in allowed_pairs:
            findings.append(
                _finding(
                    "UNAUTHORIZED_INTER_VPN_LEAK",
                    "CRITICAL",
                    f"Route leak {prefix} from VPN {src} to VPN {dst} is not permitted by leak_matrix.",
                    "Remove the unauthorized route-leak policy or obtain security approval to update leak_matrix.",
                )
            )
        elif (src in shared_service_vpns or dst in shared_service_vpns) and not fw_inspected:
            findings.append(
                _finding(
                    "UNINSPECTED_SHARED_SERVICE_LEAK",
                    "HIGH",
                    f"Leak {prefix} between VPN {src} and VPN {dst} touches a shared-service VPN without firewall inspection.",
                    "Service-chain inter-VPN shared-service traffic through a centralized firewall or ZBFW.",
                )
            )

    # Check overlapping prefixes across distinct service VPNs
    vpn_ids = sorted(v for v, info in vpn_by_id.items() if str(info.get("role", "service")).lower() == "service")
    for i, vid_a in enumerate(vpn_ids):
        nets_a = [_parse_network(p) for p in vpn_by_id[vid_a].get("prefixes", [])]
        for vid_b in vpn_ids[i + 1 :]:
            nets_b = [_parse_network(p) for p in vpn_by_id[vid_b].get("prefixes", [])]
            is_leaked = (vid_a, vid_b) in leaked_pairs or (vid_b, vid_a) in leaked_pairs
            for na in nets_a:
                for nb in nets_b:
                    if na.version == nb.version and na.overlaps(nb):
                        sev = "HIGH" if is_leaked else "MEDIUM"
                        findings.append(
                            _finding(
                                "OVERLAPPING_SERVICE_VPN_PREFIX",
                                sev,
                                f"Overlapping prefixes {na} (VPN {vid_a}) and {nb} (VPN {vid_b}); leaked={is_leaked}.",
                                "Re-address overlapping subnets or apply explicit NAT before any inter-VPN leaking.",
                            )
                        )

    severity_counts = {"CRITICAL": 0, "HIGH": 0, "MEDIUM": 0, "LOW": 0}
    for f in findings:
        severity_counts[f["severity"]] = severity_counts.get(f["severity"], 0) + 1

    blocking = severity_counts["CRITICAL"] > 0 or severity_counts["HIGH"] > 0
    return {
        "tool": "sdwan-vpn-segmentation",
        "simulated_evidence": True,
        "device_tested": 0,
        "status": "FAIL" if blocking else "PASS",
        "summary": {
            "vpns_audited": len(vpns_raw),
            "route_leaks_checked": len(route_leaks),
            "total_findings": len(findings),
            "severity_counts": severity_counts,
        },
        "findings": findings,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="SD-WAN VPN Segmentation Auditor (offline)")
    parser.add_argument("--input", required=True, help="Path to JSON VPN segmentation fixture")
    args = parser.parse_args(argv)

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_vpn_segmentation(data)
    except (OSError, json.JSONDecodeError, ValueError, KeyError) as exc:
        print(json.dumps({"status": "ERROR", "error": str(exc)}, indent=2), file=sys.stderr)
        return 2

    print(json.dumps(report, indent=2))
    return 0 if report["status"] == "PASS" else 1


if __name__ == "__main__":
    raise SystemExit(main())
