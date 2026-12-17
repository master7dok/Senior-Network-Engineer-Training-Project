#!/usr/bin/env python3
"""GitOps multi-vendor configuration drift detector (stdlib only).

Compares intended GitOps baseline configuration sections (NTP, AAA, Syslog,
ACL, BGP ASN & export filter) against live multi-vendor device snapshots across
Cisco IOS-XE, HPE Aruba AOS-CX, Palo Alto PAN-OS, and Fortinet FortiOS.

Classifies security/routing policy drift as CRITICAL and cosmetic/logging drift
as WARN, while handling missing or failed device snapshots deterministically.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
import logging
from pathlib import Path
import sys
from typing import Any

LOGGER = logging.getLogger("config_drift_gitops")

REQUIRED_SECTIONS = ("ntp", "syslog", "aaa", "acl", "bgp")

# Security and routing policy sections trigger CRITICAL; operational/logging sections trigger WARN
# unless a security-control flag inside NTP (auth_enabled downgrade) is violated.
SECTION_DEFAULT_SEVERITY: dict[str, str] = {
    "aaa": "CRITICAL",
    "acl": "CRITICAL",
    "bgp": "CRITICAL",
    "ntp": "WARN",
    "syslog": "WARN",
}


class ValidationError(ValueError):
    """Raised when input JSON files fail schema or structural validation."""


@dataclass(frozen=True)
class DriftFinding:
    """Single configuration drift or snapshot coverage finding."""

    severity: str
    category: str
    hostname: str
    vendor: str
    site: str
    section: str
    field: str
    intended: Any
    observed: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class DriftReport:
    """Aggregated GitOps drift comparison result."""

    baseline_id: str
    status: str
    devices_intended: int
    devices_evaluated: int
    missing_snapshots: list[str]
    unmanaged_snapshots: list[str]
    counts_by_severity: dict[str, int]
    counts_by_section: dict[str, int]
    findings: list[DriftFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging so stdout remains pure JSON/Markdown."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _load_json_object(path: Path, label: str) -> dict[str, Any]:
    """Read and parse a JSON file, validating that its root is an object."""
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise ValidationError(f"Unable to read {label} file '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise ValidationError(f"Malformed JSON in {label} file '{path}': {exc}") from exc

    if not isinstance(data, dict):
        raise ValidationError(f"{label} root must be a JSON object.")
    return data


def load_baseline(path: Path) -> dict[str, Any]:
    """Load and validate intended_baseline.json."""
    data = _load_json_object(path, "baseline")
    if "devices" not in data or not isinstance(data["devices"], list) or not data["devices"]:
        raise ValidationError("Baseline must contain a non-empty 'devices' list.")

    seen: set[str] = set()
    for idx, dev in enumerate(data["devices"]):
        if not isinstance(dev, dict):
            raise ValidationError(f"Baseline device entry at index {idx} must be an object.")
        for key in ("hostname", "vendor", "site", "intended"):
            if key not in dev:
                raise ValidationError(
                    f"Baseline device '{dev.get('hostname', f'index:{idx}')}' missing key '{key}'."
                )
        host = str(dev["hostname"]).strip()
        if not host:
            raise ValidationError(f"Baseline device at index {idx} has empty 'hostname'.")
        if host in seen:
            raise ValidationError(f"Duplicate hostname '{host}' in baseline.")
        seen.add(host)

        intended = dev["intended"]
        if not isinstance(intended, dict):
            raise ValidationError(f"Device '{host}' field 'intended' must be an object.")
        for section in REQUIRED_SECTIONS:
            if section not in intended or not isinstance(intended[section], dict):
                raise ValidationError(
                    f"Device '{host}' intended baseline missing object section '{section}'."
                )
    return data


def load_snapshots(path: Path) -> dict[str, Any]:
    """Load and validate live_snapshots.json."""
    data = _load_json_object(path, "snapshots")
    if "snapshots" not in data or not isinstance(data["snapshots"], list):
        raise ValidationError("Snapshots file must contain a 'snapshots' list.")

    seen: set[str] = set()
    for idx, snap in enumerate(data["snapshots"]):
        if not isinstance(snap, dict):
            raise ValidationError(f"Snapshot entry at index {idx} must be an object.")
        if "hostname" not in snap or not str(snap["hostname"]).strip():
            raise ValidationError(f"Snapshot entry at index {idx} missing non-empty 'hostname'.")
        host = str(snap["hostname"]).strip()
        if host in seen:
            raise ValidationError(f"Duplicate snapshot entry for hostname '{host}'.")
        seen.add(host)
        status = snap.get("collection_status", "ok")
        if status == "ok" and not isinstance(snap.get("config"), dict):
            raise ValidationError(f"Snapshot for '{host}' has status 'ok' but missing 'config' object.")
    return data


def _normalize_value(value: Any) -> Any:
    """Normalize list fields where order is not semantically significant vs ordered fields."""
    return value


def _field_severity(section: str, field: str, intended: Any, observed: Any) -> str:
    """Determine drift severity (CRITICAL security/routing vs WARN cosmetic/logging)."""
    if section == "ntp" and field == "auth_enabled" and intended is True and observed is not True:
        return "CRITICAL"
    return SECTION_DEFAULT_SEVERITY.get(section, "WARN")


def _compare_section(
    hostname: str,
    vendor: str,
    site: str,
    section: str,
    intended_sec: dict[str, Any],
    observed_sec: dict[str, Any] | None,
) -> list[DriftFinding]:
    """Compare one intended config section against a live device snapshot section."""
    findings: list[DriftFinding] = []
    if observed_sec is None or not isinstance(observed_sec, dict):
        sev = SECTION_DEFAULT_SEVERITY.get(section, "WARN")
        findings.append(
            DriftFinding(
                severity=sev,
                category="SECTION_MISSING",
                hostname=hostname,
                vendor=vendor,
                site=site,
                section=section,
                field="*",
                intended=intended_sec,
                observed=None,
                message=f"Live snapshot missing entire '{section}' configuration section.",
                remediation=f"Collect full '{section}' stanza from {hostname} ({vendor}) and reconcile via GitOps pipeline.",
            )
        )
        return findings

    # Ordered list fields vs set-semantic list fields
    set_like_fields = {"servers", "tacacs_servers", "permitted_subnets", "export_prefixes"}

    for field, exp_val in sorted(intended_sec.items()):
        obs_val = observed_sec.get(field)
        is_different = False
        if field in set_like_fields and isinstance(exp_val, list) and isinstance(obs_val, list):
            is_different = set(exp_val) != set(obs_val)
        else:
            is_different = _normalize_value(exp_val) != _normalize_value(obs_val)

        if not is_different:
            continue

        sev = _field_severity(section, field, exp_val, obs_val)
        category = "SECURITY_ROUTING_DRIFT" if sev == "CRITICAL" else "LOGGING_COSMETIC_DRIFT"
        if section == "bgp" and field in ("local_asn", "export_filter", "export_prefixes"):
            category = "ROUTING_POLICY_DRIFT"
        elif section in ("aaa", "acl") or (section == "ntp" and field == "auth_enabled"):
            category = "SECURITY_POLICY_DRIFT"

        remediation_hint = {
            "aaa": f"Restore AAA policy ({field}) on {hostname} via NetOps GitOps template before next audit.",
            "acl": f"Remove unauthorized management-plane entries and enforce '{field}' ACL baseline on {hostname}.",
            "bgp": f"Validate BGP routing impact, then restore '{field}' to intended GitOps policy on {hostname}.",
            "ntp": f"Align NTP '{field}' on {hostname} to GitOps baseline.",
            "syslog": f"Align Syslog '{field}' on {hostname} so SIEM telemetry matches baseline.",
        }.get(section, f"Reconcile {section}.{field} on {hostname}.")

        findings.append(
            DriftFinding(
                severity=sev,
                category=category,
                hostname=hostname,
                vendor=vendor,
                site=site,
                section=section,
                field=field,
                intended=exp_val,
                observed=obs_val,
                message=(
                    f"{section.upper()}.{field} drift on {hostname} ({vendor}): "
                    f"intended={json.dumps(exp_val)} vs live={json.dumps(obs_val)}."
                ),
                remediation=remediation_hint,
            )
        )
    return findings


def evaluate_drift(baseline: dict[str, Any], snapshots_doc: dict[str, Any]) -> DriftReport:
    """Compare all baseline devices against live snapshots and classify drift."""
    snapshot_by_host: dict[str, dict[str, Any]] = {
        str(s["hostname"]).strip(): s for s in snapshots_doc["snapshots"]
    }
    intended_hosts = {str(d["hostname"]).strip() for d in baseline["devices"]}
    unmanaged = sorted(set(snapshot_by_host.keys()) - intended_hosts)

    findings: list[DriftFinding] = []
    missing_snapshots: list[str] = []
    evaluated_count = 0

    for dev in baseline["devices"]:
        host = str(dev["hostname"]).strip()
        vendor = str(dev["vendor"])
        site = str(dev["site"])
        snap = snapshot_by_host.get(host)

        if snap is None:
            missing_snapshots.append(host)
            LOGGER.warning("Missing live snapshot for baseline device '%s' (%s).", host, vendor)
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    category="MISSING_SNAPSHOT",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    section="collection",
                    field="snapshot",
                    intended="collection_status == 'ok'",
                    observed="MISSING",
                    message=f"No live snapshot found for inventoried device '{host}' ({vendor}); drift state unknown.",
                    remediation=f"Verify SSH/RESTAPI reachability and out-of-band console for {host}, then re-run snapshot collector.",
                )
            )
            continue

        col_status = snap.get("collection_status", "ok")
        if col_status != "ok":
            missing_snapshots.append(host)
            err_detail = snap.get("error", col_status)
            LOGGER.warning("Snapshot collection failed for '%s': %s", host, err_detail)
            findings.append(
                DriftFinding(
                    severity="CRITICAL",
                    category="SNAPSHOT_COLLECTION_ERROR",
                    hostname=host,
                    vendor=vendor,
                    site=site,
                    section="collection",
                    field="collection_status",
                    intended="ok",
                    observed=err_detail,
                    message=f"Snapshot collection incomplete for '{host}' ({vendor}): {err_detail}.",
                    remediation=f"Resolve collector failure ({err_detail}) on {host} before approving GitOps drift gate.",
                )
            )
            continue

        evaluated_count += 1
        live_cfg = snap.get("config", {})
        for section in REQUIRED_SECTIONS:
            intended_sec = dev["intended"][section]
            observed_sec = live_cfg.get(section)
            findings.extend(_compare_section(host, vendor, site, section, intended_sec, observed_sec))

    for host in unmanaged:
        LOGGER.warning("Snapshot '%s' is not declared in intended_baseline.json.", host)
        findings.append(
            DriftFinding(
                severity="WARN",
                category="UNMANAGED_DEVICE",
                hostname=host,
                vendor="unknown",
                site="unknown",
                section="inventory",
                field="hostname",
                intended="declared in GitOps baseline",
                observed="present only in live snapshots",
                message=f"Live snapshot '{host}' exists outside intended GitOps baseline.",
                remediation=f"Onboard '{host}' into intended_baseline.json or decommission rogue device.",
            )
        )

    sev_rank = {"CRITICAL": 0, "WARN": 1}
    findings.sort(
        key=lambda f: (sev_rank.get(f.severity, 99), f.hostname, f.section, f.field)
    )
    sev_counts = dict(sorted(Counter(f.severity for f in findings).items()))
    sec_counts = dict(sorted(Counter(f.section for f in findings).items()))

    if sev_counts.get("CRITICAL", 0) > 0:
        status = "CRITICAL_DRIFT"
    elif sev_counts.get("WARN", 0) > 0:
        status = "WARN_DRIFT"
    else:
        status = "COMPLIANT"

    baseline_id = str(baseline.get("metadata", {}).get("baseline_id", "unknown-baseline"))
    LOGGER.info(
        "Evaluated %d/%d baseline devices; findings=%s status=%s",
        evaluated_count,
        len(baseline["devices"]),
        sev_counts,
        status,
    )
    return DriftReport(
        baseline_id=baseline_id,
        status=status,
        devices_intended=len(baseline["devices"]),
        devices_evaluated=evaluated_count,
        missing_snapshots=sorted(missing_snapshots),
        unmanaged_snapshots=unmanaged,
        counts_by_severity=sev_counts,
        counts_by_section=sec_counts,
        findings=findings,
    )


def render_json(report: DriftReport) -> str:
    """Serialize DriftReport as formatted JSON."""
    payload = {
        "baseline_id": report.baseline_id,
        "status": report.status,
        "devices_intended": report.devices_intended,
        "devices_evaluated": report.devices_evaluated,
        "missing_snapshots": report.missing_snapshots,
        "unmanaged_snapshots": report.unmanaged_snapshots,
        "counts_by_severity": report.counts_by_severity,
        "counts_by_section": report.counts_by_section,
        "findings": [asdict(f) for f in report.findings],
    }
    return json.dumps(payload, indent=2)


def render_markdown(report: DriftReport) -> str:
    """Render DriftReport as a Markdown audit report."""
    lines = [
        "# GitOps Configuration Drift Report",
        "",
        f"- **Baseline ID**: `{report.baseline_id}`",
        f"- **Overall Status**: `{report.status}`",
        f"- **Devices Evaluated**: `{report.devices_evaluated}/{report.devices_intended}`",
        f"- **Missing/Failed Snapshots**: `{len(report.missing_snapshots)}` ({', '.join(report.missing_snapshots) if report.missing_snapshots else 'none'})",
        f"- **Severity Summary**: `{json.dumps(report.counts_by_severity)}`",
        f"- **Section Summary**: `{json.dumps(report.counts_by_section)}`",
        "",
    ]
    if not report.findings:
        lines.append("All inventoried devices match the intended GitOps baseline across NTP, AAA, Syslog, ACL, and BGP.")
        return "\n".join(lines)

    lines.extend([
        "## Drift Findings",
        "",
        "| Severity | Category | Hostname | Vendor | Section.Field | Intended | Live Observed |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        exp_txt = json.dumps(f.intended).replace("|", "\\|")
        obs_txt = json.dumps(f.observed).replace("|", "\\|")
        lines.append(
            f"| `{f.severity}` | `{f.category}` | `{f.hostname}` | `{f.vendor}` | `{f.section}.{f.field}` | `{exp_txt}` | `{obs_txt}` |"
        )
    lines.extend([
        "",
        "> **Pre-Remediation Guardrail:** Never push automated ACL or BGP export-policy remediation outside an approved change window with out-of-band console verified and pre-change config checkpoints saved.",
    ])
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Compare multi-vendor GitOps intended baseline against live device snapshots."
    )
    parser.add_argument(
        "--baseline",
        type=Path,
        default=base_dir / "intended_baseline.json",
        help="Path to intended_baseline.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--snapshots",
        type=Path,
        default=base_dir / "live_snapshots.json",
        help="Path to live_snapshots.json (default: bundled fixture).",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Output format for stdout / --output (default: markdown).",
    )
    parser.add_argument(
        "--output",
        type=Path,
        help="Optional output file path for selected --format.",
    )
    parser.add_argument(
        "--json-out",
        type=Path,
        help="Optional extra file path to write JSON report simultaneously.",
    )
    parser.add_argument(
        "--md-out",
        type=Path,
        help="Optional extra file path to write Markdown report simultaneously.",
    )
    parser.add_argument(
        "--fail-on",
        choices=("critical", "warn", "none"),
        default="critical",
        help="Minimum severity triggering non-zero exit code 2 (default: critical).",
    )
    parser.add_argument(
        "--log-level",
        choices=("DEBUG", "INFO", "WARNING", "ERROR"),
        default="INFO",
        help="Structured logging level on stderr (default: INFO).",
    )
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)

    try:
        baseline = load_baseline(args.baseline)
        snapshots = load_snapshots(args.snapshots)
    except ValidationError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    report = evaluate_drift(baseline, snapshots)
    json_text = render_json(report)
    md_text = render_markdown(report)
    primary = json_text if args.format == "json" else md_text

    try:
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)

        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_text + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_text + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing report output: %s", exc)
        return 1

    crit_count = report.counts_by_severity.get("CRITICAL", 0)
    warn_count = report.counts_by_severity.get("WARN", 0)
    if args.fail_on == "critical" and crit_count > 0:
        return 2
    if args.fail_on == "warn" and (crit_count > 0 or warn_count > 0):
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
