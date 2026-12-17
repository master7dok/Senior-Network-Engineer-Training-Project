#!/usr/bin/env python3
"""Multi-vendor campus switch compliance & topology drift auditor (stdlib only).

Detects:
1. Trunk native-VLAN mismatches (policy deviation, link-pair mismatch, CDP/LLDP peer mismatch).
2. Unauthorized VLAN drift (switch VLAN database and trunk allowed-VLAN list).
3. End-of-Support / End-of-Life (EOS/EOL) firmware flags across IOS-XE and AOS-CX.
4. Asymmetric CDP/LLDP neighbor discrepancies across inventoried switch links.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any


@dataclass(frozen=True)
class Finding:
    """Single compliance or topology discrepancy finding."""

    category: str
    severity: str
    device: str
    interface: str
    message: str
    remediation: str


@dataclass(frozen=True)
class AuditReport:
    """Aggregated inventory compliance audit result."""

    status: str
    switches_audited: int
    total_findings: int
    counts_by_category: dict[str, int]
    counts_by_severity: dict[str, int]
    findings: list[Finding]


def load_inventory(path: Path) -> dict[str, Any]:
    """Load and validate the switch inventory JSON fixture."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise ValueError(f"Unable to read inventory file {path}: {exc}") from exc
    except json.JSONDecodeError as exc:
        raise ValueError(f"Invalid JSON in {path}: {exc}") from exc

    if not isinstance(data, dict):
        raise ValueError("Inventory root must be a JSON object.")
    if "policy" not in data or not isinstance(data["policy"], dict):
        raise ValueError("Inventory must define a 'policy' object.")
    if "switches" not in data or not isinstance(data["switches"], list):
        raise ValueError("Inventory must define a 'switches' list.")

    seen_hosts: set[str] = set()
    for sw in data["switches"]:
        if not isinstance(sw, dict):
            raise ValueError("Each switch entry must be a JSON object.")
        for req in ("hostname", "os", "firmware", "configured_vlans", "trunks", "neighbors"):
            if req not in sw:
                raise ValueError(f"Switch {sw.get('hostname', '<unknown>')} missing required key '{req}'.")
        host = str(sw["hostname"]).strip()
        if not host:
            raise ValueError("Switch hostname must be a non-empty string.")
        if host in seen_hosts:
            raise ValueError(f"Duplicate switch hostname '{host}' in inventory.")
        seen_hosts.add(host)
    return data


def _trunk_map(switches: list[dict[str, Any]]) -> dict[tuple[str, str], dict[str, Any]]:
    """Index switch trunk configurations by (hostname, interface)."""
    index: dict[tuple[str, str], dict[str, Any]] = {}
    for sw in switches:
        host = sw["hostname"]
        for trunk in sw.get("trunks", []):
            index[(host, trunk["interface"])] = trunk
    return index


def _neighbor_lookup(switches: list[dict[str, Any]]) -> dict[str, list[dict[str, Any]]]:
    """Map hostname -> list of neighbor records."""
    return {sw["hostname"]: list(sw.get("neighbors", [])) for sw in switches}


def check_native_vlan_mismatches(
    switches: list[dict[str, Any]],
    policy: dict[str, Any],
) -> list[Finding]:
    """Detect policy native-VLAN drift, CDP/LLDP mismatch, and peer trunk mismatches."""
    findings: list[Finding] = []
    required_native = policy.get("required_native_vlan")
    forbidden_native = set(policy.get("forbidden_native_vlans", []))
    trunks_by_port = _trunk_map(switches)
    hosts_in_inventory = {sw["hostname"] for sw in switches}

    for sw in switches:
        host = sw["hostname"]
        for trunk in sw.get("trunks", []):
            intf = trunk["interface"]
            native_vlan = trunk.get("native_vlan")
            if native_vlan in forbidden_native or (
                required_native is not None and native_vlan != required_native
            ):
                findings.append(
                    Finding(
                        category="NATIVE_VLAN_MISMATCH",
                        severity="HIGH",
                        device=host,
                        interface=intf,
                        message=(
                            f"Trunk native VLAN is {native_vlan}, violating baseline policy "
                            f"(required={required_native}, forbidden={sorted(forbidden_native)})."
                        ),
                        remediation=(
                            f"Schedule change window to align {host} {intf} native VLAN to "
                            f"{required_native} simultaneously with peer link."
                        ),
                    )
                )

        for nbr in sw.get("neighbors", []):
            local_port = nbr["local_port"]
            local_trunk = trunks_by_port.get((host, local_port))
            if not local_trunk:
                continue
            local_native = local_trunk.get("native_vlan")
            remote_native = nbr.get("remote_native_vlan")
            remote_dev = nbr["remote_device"]
            remote_port = nbr["remote_port"]

            if remote_native is not None and remote_native != local_native:
                findings.append(
                    Finding(
                        category="NATIVE_VLAN_MISMATCH",
                        severity="CRITICAL",
                        device=host,
                        interface=local_port,
                        message=(
                            f"{nbr.get('protocol', 'LLDP')} reports native VLAN mismatch with "
                            f"{remote_dev} ({remote_port}): local={local_native}, remote={remote_native}."
                        ),
                        remediation=(
                            f"Verify STP PVID/VLAN consistency and align native VLAN on "
                            f"{host} {local_port} <-> {remote_dev} {remote_port}."
                        ),
                    )
                )
            elif remote_dev in hosts_in_inventory:
                peer_trunk = trunks_by_port.get((remote_dev, remote_port))
                if peer_trunk and peer_trunk.get("native_vlan") != local_native:
                    findings.append(
                        Finding(
                            category="NATIVE_VLAN_MISMATCH",
                            severity="CRITICAL",
                            device=host,
                            interface=local_port,
                            message=(
                                f"Configured trunk native VLAN mismatch between {host} ({local_port}="
                                f"{local_native}) and peer {remote_dev} ({remote_port}="
                                f"{peer_trunk.get('native_vlan')})."
                            ),
                            remediation=(
                                f"Align both trunk ends ({host} {local_port} and {remote_dev} "
                                f"{remote_port}) to native VLAN {required_native}."
                            ),
                        )
                    )
    return findings


def check_vlan_drift(
    switches: list[dict[str, Any]],
    policy: dict[str, Any],
) -> list[Finding]:
    """Detect unauthorized VLANs in switch databases and trunk allowed lists."""
    findings: list[Finding] = []
    approved = set(policy.get("approved_vlans", []))
    if not approved:
        return findings

    for sw in switches:
        host = sw["hostname"]
        configured = set(sw.get("configured_vlans", []))
        unauthorized_local = sorted(configured - approved)
        if unauthorized_local:
            findings.append(
                Finding(
                    category="UNAUTHORIZED_VLAN_DRIFT",
                    severity="MEDIUM",
                    device=host,
                    interface="vlan-database",
                    message=f"Unauthorized local VLAN(s) present: {unauthorized_local}.",
                    remediation=(
                        f"Confirm no active access ports use VLAN(s) {unauthorized_local}, "
                        f"then prune and remove from {host}."
                    ),
                )
            )

        for trunk in sw.get("trunks", []):
            allowed = set(trunk.get("allowed_vlans", []))
            unauthorized_trunk = sorted(allowed - approved)
            if unauthorized_trunk:
                findings.append(
                    Finding(
                        category="UNAUTHORIZED_VLAN_DRIFT",
                        severity="HIGH",
                        device=host,
                        interface=trunk["interface"],
                        message=(
                            f"Trunk {trunk['interface']} permits unauthorized VLAN(s): "
                            f"{unauthorized_trunk}."
                        ),
                        remediation=(
                            f"Prune VLAN(s) {unauthorized_trunk} from trunk allowed list on "
                            f"{host} {trunk['interface']} after verifying traffic counters."
                        ),
                    )
                )
    return findings


def check_eos_eol_firmware(
    switches: list[dict[str, Any]],
    policy: dict[str, Any],
) -> list[Finding]:
    """Flag switches running End-of-Support or End-of-Life software versions."""
    findings: list[Finding] = []
    eos_catalog = policy.get("eos_firmware", {})

    for sw in switches:
        os_family = sw["os"]
        fw = sw["firmware"]
        fw_entry = eos_catalog.get(os_family, {}).get(fw)
        if fw_entry:
            findings.append(
                Finding(
                    category="EOS_EOL_FIRMWARE",
                    severity=fw_entry.get("severity", "HIGH"),
                    device=sw["hostname"],
                    interface="system",
                    message=(
                        f"{os_family} {fw} ({sw.get('model', 'unknown')}) flagged EOS="
                        f"{fw_entry.get('eos_date', 'unknown')} / EOL={fw_entry.get('eol_date', 'unknown')}: "
                        f"{fw_entry.get('advisory', 'Upgrade required.')}"
                    ),
                    remediation=(
                        f"Stage maintenance upgrade to validated release "
                        f"{fw_entry.get('recommended', 'latest LTS/LSR')} with config backup and "
                        f"rollback image preserved."
                    ),
                )
            )
    return findings


def check_neighbor_asymmetry(switches: list[dict[str, Any]]) -> list[Finding]:
    """Detect missing reciprocal CDP/LLDP neighbor entries and port mapping mismatches."""
    findings: list[Finding] = []
    neighbors_by_host = _neighbor_lookup(switches)
    hosts_in_inventory = set(neighbors_by_host.keys())

    for sw in switches:
        host = sw["hostname"]
        for nbr in sw.get("neighbors", []):
            remote_dev = nbr["remote_device"]
            if remote_dev not in hosts_in_inventory:
                continue

            local_port = nbr["local_port"]
            remote_port = nbr["remote_port"]
            proto = nbr.get("protocol", "LLDP")
            peer_records = neighbors_by_host[remote_dev]

            exact_reciprocal = [
                p
                for p in peer_records
                if p["remote_device"] == host
                and p["local_port"] == remote_port
                and p["remote_port"] == local_port
            ]
            if exact_reciprocal:
                continue

            device_level_matches = [
                p for p in peer_records if p["remote_device"] == host
            ]
            if device_level_matches:
                observed = ", ".join(
                    f"{p['local_port']}->{p['remote_port']}" for p in device_level_matches
                )
                findings.append(
                    Finding(
                        category="ASYMMETRIC_NEIGHBOR",
                        severity="HIGH",
                        device=host,
                        interface=local_port,
                        message=(
                            f"{proto} port mapping discrepancy: {host} ({local_port}) sees "
                            f"{remote_dev} ({remote_port}), but {remote_dev} reports [{observed}]."
                        ),
                        remediation=(
                            f"Verify physical fiber patch mapping and stale CDP/LLDP cache between "
                            f"{host} and {remote_dev}."
                        ),
                    )
                )
            else:
                findings.append(
                    Finding(
                        category="ASYMMETRIC_NEIGHBOR",
                        severity="HIGH",
                        device=host,
                        interface=local_port,
                        message=(
                            f"One-way {proto} neighbor discrepancy: {host} ({local_port}) detects "
                            f"{remote_dev} ({remote_port}), but {remote_dev} has no reciprocal "
                            f"neighbor record for {host}."
                        ),
                        remediation=(
                            f"Check {proto} transmit/receive state, unidirectional optical failure, "
                            f"or control-plane filtering on {remote_dev} {remote_port}."
                        ),
                    )
                )
    return findings


def audit_inventory(data: dict[str, Any]) -> AuditReport:
    """Run all compliance checks against an inventory dataset."""
    policy = data["policy"]
    switches = data["switches"]

    findings: list[Finding] = []
    findings.extend(check_native_vlan_mismatches(switches, policy))
    findings.extend(check_vlan_drift(switches, policy))
    findings.extend(check_eos_eol_firmware(switches, policy))
    findings.extend(check_neighbor_asymmetry(switches))

    severity_rank = {"CRITICAL": 0, "HIGH": 1, "MEDIUM": 2, "LOW": 3}
    findings.sort(
        key=lambda f: (
            severity_rank.get(f.severity, 99),
            f.category,
            f.device,
            f.interface,
            f.message,
        )
    )

    cat_counts = dict(sorted(Counter(f.category for f in findings).items()))
    sev_counts = dict(sorted(Counter(f.severity for f in findings).items()))
    status = "PASS" if not findings else "FAIL"

    return AuditReport(
        status=status,
        switches_audited=len(switches),
        total_findings=len(findings),
        counts_by_category=cat_counts,
        counts_by_severity=sev_counts,
        findings=findings,
    )


def render_json(report: AuditReport) -> str:
    """Serialize AuditReport to formatted JSON."""
    payload = {
        "status": report.status,
        "switches_audited": report.switches_audited,
        "total_findings": report.total_findings,
        "counts_by_category": report.counts_by_category,
        "counts_by_severity": report.counts_by_severity,
        "findings": [asdict(f) for f in report.findings],
    }
    return json.dumps(payload, indent=2)


def render_markdown(report: AuditReport) -> str:
    """Render AuditReport as a readable Markdown compliance report."""
    lines = [
        "# Multi-Vendor Switch Inventory Compliance Report",
        "",
        f"- **Status**: `{report.status}`",
        f"- **Switches Audited**: `{report.switches_audited}`",
        f"- **Total Findings**: `{report.total_findings}`",
    ]
    if report.counts_by_category:
        cat_summary = ", ".join(f"{k}: {v}" for k, v in report.counts_by_category.items())
        lines.append(f"- **By Category**: {cat_summary}")
    if report.counts_by_severity:
        sev_summary = ", ".join(f"{k}: {v}" for k, v in report.counts_by_severity.items())
        lines.append(f"- **By Severity**: {sev_summary}")

    lines.append("")
    if not report.findings:
        lines.append("All switches match baseline VLAN, native VLAN, firmware, and neighbor symmetry policy.")
        return "\n".join(lines)

    lines.extend([
        "## Findings",
        "",
        "| Severity | Category | Device | Interface | Description | Remediation |",
        "| --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        msg = f.message.replace("|", "\\|")
        rem = f.remediation.replace("|", "\\|")
        lines.append(
            f"| `{f.severity}` | `{f.category}` | `{f.device}` | `{f.interface}` | {msg} | {rem} |"
        )
    lines.extend([
        "",
        "> **Operational Guardrail:** Verify active MAC tables and STP topology in a maintenance window before pruning VLANs or aligning native VLANs.",
    ])
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    parser = argparse.ArgumentParser(
        description="Audit multi-vendor switch inventory for VLAN, native VLAN, firmware, and neighbor drift."
    )
    parser.add_argument(
        "inventory",
        type=Path,
        nargs="?",
        default=Path(__file__).resolve().parent / "sample_switches.json",
        help="Path to switch inventory JSON file (default: sample_switches.json).",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Report output format (default: markdown).",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Optional output file path to write the rendered report.",
    )
    parser.add_argument(
        "--fail-on-findings",
        action="store_true",
        help="Exit with code 2 when any compliance findings are detected.",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    try:
        data = load_inventory(args.inventory)
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    report = audit_inventory(data)
    rendered = render_json(report) if args.format == "json" else render_markdown(report)

    if args.output:
        args.output.write_text(rendered + "\n", encoding="utf-8")
    else:
        print(rendered)

    if args.fail_on_findings and report.total_findings > 0:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
