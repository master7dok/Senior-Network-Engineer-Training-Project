#!/usr/bin/env python3
"""Multi-site network health telemetry & CIS/NIS2 compliance aggregator (stdlib only).

Aggregates operational telemetry (packet drops, CPU/memory utilization, TLS certificate
days remaining, BGP flaps, and error-budget burn rate) alongside CIS Benchmark and
EU NIS2 Article 21 baseline controls across 12+ enterprise sites into Executive &
Engineering Markdown and JSON reports with failure-threshold exit codes.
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

LOGGER = logging.getLogger("health_compliance_reporting")

REQUIRED_TELEMETRY_KEYS = (
    "packet_drop_pct",
    "cpu_pct",
    "memory_pct",
    "tls_cert_days_remaining",
    "bgp_flaps_24h",
    "error_budget_burn_rate",
)


class ComplianceInputError(ValueError):
    """Raised when telemetry_feed.json, cis_policy.json, or thresholds are invalid."""


@dataclass(frozen=True)
class SiteAssessment:
    """Evaluated telemetry, SLO burn status, and CIS/NIS2 score for one site."""

    site_id: str
    region: str
    primary_vendor: str
    health_status: str  # HEALTHY, DEGRADED, CRITICAL
    cis_nis2_compliance_pct: float
    passed_controls: int
    total_controls: int
    failed_controls: list[dict[str, str]]
    telemetry_alerts: list[dict[str, Any]]
    telemetry: dict[str, Any]


@dataclass(frozen=True)
class FleetComplianceReport:
    """Aggregated executive and engineering health/compliance report."""

    policy_id: str
    snapshot_utc: str
    gate_status: str  # PASS or FAIL
    gate_breach_reasons: list[str]
    total_sites: int
    healthy_sites: int
    degraded_sites: int
    critical_sites: int
    fleet_compliance_pct: float
    min_compliance_threshold_pct: float
    max_critical_sites_threshold: int
    max_burn_rate: float
    avg_burn_rate: float
    control_failure_counts: dict[str, int]
    sites: list[SiteAssessment]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.INFO)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _load_json_dict(path: Path, label: str) -> dict[str, Any]:
    try:
        raw = path.read_text(encoding="utf-8")
        data = json.loads(raw)
    except OSError as exc:
        raise ComplianceInputError(f"Unable to read {label} '{path}': {exc}") from exc
    except json.JSONDecodeError as exc:
        raise ComplianceInputError(f"Malformed JSON in {label} '{path}': {exc}") from exc
    if not isinstance(data, dict):
        raise ComplianceInputError(f"{label} root must be a JSON object.")
    return data


def load_policy(path: Path) -> dict[str, Any]:
    """Load and validate cis_policy.json."""
    doc = _load_json_dict(path, "cis_policy")
    for req in ("telemetry_thresholds", "baseline_controls"):
        if req not in doc:
            raise ComplianceInputError(f"cis_policy missing required key '{req}'.")
    if not isinstance(doc["telemetry_thresholds"], dict):
        raise ComplianceInputError("cis_policy 'telemetry_thresholds' must be an object.")
    for k in REQUIRED_TELEMETRY_KEYS:
        if k not in doc["telemetry_thresholds"] or not isinstance(doc["telemetry_thresholds"][k], dict):
            raise ComplianceInputError(f"cis_policy 'telemetry_thresholds' missing object '{k}'.")
    if not isinstance(doc["baseline_controls"], list) or not doc["baseline_controls"]:
        raise ComplianceInputError("cis_policy 'baseline_controls' must be a non-empty list.")
    for idx, ctrl in enumerate(doc["baseline_controls"]):
        if not isinstance(ctrl, dict) or "control_id" not in ctrl or "severity" not in ctrl:
            raise ComplianceInputError(f"cis_policy control at index {idx} missing 'control_id' or 'severity'.")
    return doc


def load_telemetry_feed(path: Path) -> dict[str, Any]:
    """Load and validate telemetry_feed.json."""
    doc = _load_json_dict(path, "telemetry_feed")
    if "sites" not in doc or not isinstance(doc["sites"], list) or not doc["sites"]:
        raise ComplianceInputError("telemetry_feed must define a non-empty 'sites' list.")

    seen: set[str] = set()
    for idx, site in enumerate(doc["sites"]):
        if not isinstance(site, dict):
            raise ComplianceInputError(f"Site entry index {idx} must be an object.")
        for req in ("site_id", "region", "primary_vendor", "telemetry", "controls"):
            if req not in site:
                raise ComplianceInputError(
                    f"Site '{site.get('site_id', idx)}' missing required key '{req}'."
                )
        sid = str(site["site_id"]).strip()
        if not sid:
            raise ComplianceInputError(f"Site index {idx} has empty 'site_id'.")
        if sid in seen:
            raise ComplianceInputError(f"Duplicate site_id '{sid}' in telemetry_feed.")
        seen.add(sid)

        tel = site["telemetry"]
        if not isinstance(tel, dict):
            raise ComplianceInputError(f"Site '{sid}' telemetry must be an object.")
        for tkey in REQUIRED_TELEMETRY_KEYS:
            if tkey not in tel:
                raise ComplianceInputError(f"Site '{sid}' telemetry missing '{tkey}'.")
            val = tel[tkey]
            if isinstance(val, bool) or not isinstance(val, (int, float)):
                raise ComplianceInputError(f"Site '{sid}' telemetry '{tkey}' must be numeric.")
            if tkey in ("cpu_pct", "memory_pct", "packet_drop_pct") and (val < 0 or val > 100):
                raise ComplianceInputError(f"Site '{sid}' telemetry '{tkey}'={val} out of [0, 100] range.")
            if tkey in ("bgp_flaps_24h", "error_budget_burn_rate") and val < 0:
                raise ComplianceInputError(f"Site '{sid}' telemetry '{tkey}'={val} cannot be negative.")
        if not isinstance(site["controls"], dict):
            raise ComplianceInputError(f"Site '{sid}' controls must be an object.")
    return doc


def _evaluate_metric(metric: str, value: float, rule: dict[str, Any]) -> str | None:
    """Return 'CRITICAL', 'WARN', or None based on high-breach or low-remaining thresholds."""
    if "critical_lt" in rule or "warn_lt" in rule:
        if "critical_lt" in rule and value < float(rule["critical_lt"]):
            return "CRITICAL"
        if "warn_lt" in rule and value < float(rule["warn_lt"]):
            return "WARN"
        return None

    if "critical" in rule and value >= float(rule["critical"]):
        return "CRITICAL"
    if "warn" in rule and value >= float(rule["warn"]):
        return "WARN"
    return None


def evaluate_fleet_compliance(
    telemetry_doc: dict[str, Any],
    policy_doc: dict[str, Any],
    min_compliance_pct: float | None = None,
    max_critical_sites: int | None = None,
) -> FleetComplianceReport:
    """Aggregate site telemetry and CIS/NIS2 controls into executive & engineering metrics."""
    fleet_gate = policy_doc.get("fleet_gate", {})
    min_comp = float(
        min_compliance_pct if min_compliance_pct is not None else fleet_gate.get("min_compliance_pct", 85.0)
    )
    max_crit = int(
        max_critical_sites if max_critical_sites is not None else fleet_gate.get("max_critical_sites", 0)
    )
    if min_comp < 0.0 or min_comp > 100.0:
        raise ComplianceInputError(f"min_compliance_pct ({min_comp}) must be in [0, 100].")
    if max_crit < 0:
        raise ComplianceInputError(f"max_critical_sites ({max_crit}) must be >= 0.")

    thresholds = policy_doc["telemetry_thresholds"]
    controls_def = policy_doc["baseline_controls"]

    site_results: list[SiteAssessment] = []
    control_failures: Counter[str] = Counter()

    for site in telemetry_doc["sites"]:
        sid = str(site["site_id"]).strip()
        tel = site["telemetry"]
        tel_alerts: list[dict[str, Any]] = []

        for metric in REQUIRED_TELEMETRY_KEYS:
            val = float(tel[metric])
            sev = _evaluate_metric(metric, val, thresholds[metric])
            if sev:
                tel_alerts.append(
                    {
                        "metric": metric,
                        "severity": sev,
                        "observed": val,
                        "threshold": thresholds[metric],
                    }
                )

        passed_ctrl = 0
        failed_ctrl: list[dict[str, str]] = []
        for cdef in controls_def:
            cid = cdef["control_id"]
            if cid not in site["controls"]:
                raise ComplianceInputError(f"Site '{sid}' controls missing policy control '{cid}'.")
            passed = bool(site["controls"][cid])
            if passed:
                passed_ctrl += 1
            else:
                control_failures[cid] += 1
                failed_ctrl.append(
                    {
                        "control_id": cid,
                        "nis2_ref": str(cdef.get("nis2_ref", "N/A")),
                        "severity": str(cdef["severity"]),
                        "title": str(cdef.get("title", "")),
                        "remediation": str(cdef.get("remediation", "")),
                    }
                )

        total_ctrl = len(controls_def)
        site_pct = round((passed_ctrl / total_ctrl) * 100.0, 2)

        has_crit_tel = any(a["severity"] == "CRITICAL" for a in tel_alerts)
        has_crit_ctrl = any(c["severity"] == "CRITICAL" for c in failed_ctrl)
        has_warn_tel = any(a["severity"] == "WARN" for a in tel_alerts)
        has_high_ctrl = bool(failed_ctrl)

        if has_crit_tel or has_crit_ctrl:
            health = "CRITICAL"
        elif has_warn_tel or has_high_ctrl:
            health = "DEGRADED"
        else:
            health = "HEALTHY"

        site_results.append(
            SiteAssessment(
                site_id=sid,
                region=str(site["region"]),
                primary_vendor=str(site["primary_vendor"]),
                health_status=health,
                cis_nis2_compliance_pct=site_pct,
                passed_controls=passed_ctrl,
                total_controls=total_ctrl,
                failed_controls=failed_ctrl,
                telemetry_alerts=tel_alerts,
                telemetry=dict(tel),
            )
        )

    health_rank = {"CRITICAL": 0, "DEGRADED": 1, "HEALTHY": 2}
    site_results.sort(key=lambda s: (health_rank.get(s.health_status, 9), s.cis_nis2_compliance_pct, s.site_id))

    total_sites = len(site_results)
    healthy_cnt = sum(1 for s in site_results if s.health_status == "HEALTHY")
    degraded_cnt = sum(1 for s in site_results if s.health_status == "DEGRADED")
    critical_cnt = sum(1 for s in site_results if s.health_status == "CRITICAL")

    fleet_pct = round(sum(s.cis_nis2_compliance_pct for s in site_results) / total_sites, 2)
    burn_rates = [float(s.telemetry["error_budget_burn_rate"]) for s in site_results]
    max_burn = round(max(burn_rates), 2)
    avg_burn = round(sum(burn_rates) / total_sites, 2)

    breaches: list[str] = []
    if critical_cnt > max_crit:
        breaches.append(f"Critical sites count {critical_cnt} exceeds max threshold {max_crit}.")
    if fleet_pct < min_comp:
        breaches.append(f"Fleet CIS/NIS2 compliance {fleet_pct}% is below minimum threshold {min_comp}%.")

    gate_status = "FAIL" if breaches else "PASS"
    policy_id = str(policy_doc.get("metadata", {}).get("policy_id", "unknown-policy"))
    snap_utc = str(telemetry_doc.get("metadata", {}).get("snapshot_utc", "unknown"))

    if gate_status == "FAIL":
        LOGGER.warning("Compliance gate FAILED: %s", "; ".join(breaches))
    else:
        LOGGER.info("Compliance gate PASSED: fleet=%.2f%% critical_sites=%d", fleet_pct, critical_cnt)

    return FleetComplianceReport(
        policy_id=policy_id,
        snapshot_utc=snap_utc,
        gate_status=gate_status,
        gate_breach_reasons=breaches,
        total_sites=total_sites,
        healthy_sites=healthy_cnt,
        degraded_sites=degraded_cnt,
        critical_sites=critical_cnt,
        fleet_compliance_pct=fleet_pct,
        min_compliance_threshold_pct=min_comp,
        max_critical_sites_threshold=max_crit,
        max_burn_rate=max_burn,
        avg_burn_rate=avg_burn,
        control_failure_counts=dict(sorted(control_failures.items())),
        sites=site_results,
    )


def render_json(report: FleetComplianceReport) -> str:
    """Serialize FleetComplianceReport as JSON."""
    payload = {
        "policy_id": report.policy_id,
        "snapshot_utc": report.snapshot_utc,
        "gate_status": report.gate_status,
        "gate_breach_reasons": report.gate_breach_reasons,
        "executive_summary": {
            "total_sites": report.total_sites,
            "healthy_sites": report.healthy_sites,
            "degraded_sites": report.degraded_sites,
            "critical_sites": report.critical_sites,
            "fleet_compliance_pct": report.fleet_compliance_pct,
            "min_compliance_threshold_pct": report.min_compliance_threshold_pct,
            "max_critical_sites_threshold": report.max_critical_sites_threshold,
            "max_error_budget_burn_rate": report.max_burn_rate,
            "avg_error_budget_burn_rate": report.avg_burn_rate,
            "control_failure_counts": report.control_failure_counts,
        },
        "engineering_sites": [asdict(s) for s in report.sites],
    }
    return json.dumps(payload, indent=2)


def render_markdown(report: FleetComplianceReport, audience: str = "all") -> str:
    """Render Executive and/or Engineering Markdown compliance report."""
    lines = [
        "# Network Health Telemetry & CIS/NIS2 Compliance Report",
        "",
        f"- **Policy Baseline**: `{report.policy_id}` | **Snapshot UTC**: `{report.snapshot_utc}`",
        f"- **Release / Audit Gate Status**: **`{report.gate_status}`**",
        "",
    ]

    if audience in ("all", "executive"):
        lines.extend([
            "## Executive Summary",
            "",
            "| KPI | Observed | Policy Threshold |",
            "| --- | --- | --- |",
            f"| Fleet CIS / NIS2 Compliance | `{report.fleet_compliance_pct}%` | `>= {report.min_compliance_threshold_pct}%` |",
            f"| Sites Audited | `{report.total_sites}` (`HEALTHY={report.healthy_sites}`, `DEGRADED={report.degraded_sites}`, `CRITICAL={report.critical_sites}`) | `CRITICAL <= {report.max_critical_sites_threshold}` |",
            f"| Error Budget Burn Rate (Avg / Max) | `{report.avg_burn_rate}x` / `{report.max_burn_rate}x` | `< 2.0x` normal / `>= 6.0x` critical |",
            "",
        ])
        if report.gate_breach_reasons:
            lines.append("**Gate Breach Reasons:**")
            for b in report.gate_breach_reasons:
                lines.append(f"- **BREACH**: {b}")
            lines.append("")
        if report.control_failure_counts:
            lines.append(f"- **Failed Control Histogram**: `{json.dumps(report.control_failure_counts)}`")
            lines.append("")

    if audience in ("all", "engineering"):
        lines.extend([
            "## Engineering Site-Level Telemetry & CIS/NIS2 Matrix",
            "",
            "| Health | Site | Region | Vendor | CIS/NIS2 | Drop% | CPU/Mem% | TLS Days | BGP Flaps | Burn | Alerts & Failed Controls |",
            "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
        ])
        for s in report.sites:
            t = s.telemetry
            alert_items = [f"{a['metric']}={a['observed']}({a['severity']})" for a in s.telemetry_alerts]
            ctrl_items = [f"{c['control_id']}/{c['nis2_ref']}" for c in s.failed_controls]
            notes = "; ".join(alert_items + ctrl_items) if (alert_items or ctrl_items) else "none"
            notes = notes.replace("|", "\\|")
            lines.append(
                f"| `{s.health_status}` | `{s.site_id}` | `{s.region}` | `{s.primary_vendor}` | "
                f"`{s.cis_nis2_compliance_pct}%` | `{t['packet_drop_pct']}%` | `{t['cpu_pct']}/{t['memory_pct']}%` | "
                f"`{t['tls_cert_days_remaining']}d` | `{t['bgp_flaps_24h']}` | `{t['error_budget_burn_rate']}x` | {notes} |"
            )
        lines.append("")

    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI arguments."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(
        description="Aggregate multi-site network telemetry and CIS/NIS2 compliance baselines."
    )
    parser.add_argument(
        "--telemetry",
        type=Path,
        default=base_dir / "telemetry_feed.json",
        help="Path to telemetry_feed.json (default: bundled 14-site fixture).",
    )
    parser.add_argument(
        "--policy",
        type=Path,
        default=base_dir / "cis_policy.json",
        help="Path to cis_policy.json (default: bundled policy).",
    )
    parser.add_argument(
        "--min-compliance-pct",
        type=float,
        help="Override minimum fleet CIS/NIS2 compliance %% threshold (default from policy: 85.0).",
    )
    parser.add_argument(
        "--max-critical-sites",
        type=int,
        help="Override maximum allowed CRITICAL sites threshold (default from policy: 0).",
    )
    parser.add_argument(
        "--audience",
        choices=("all", "executive", "engineering"),
        default="all",
        help="Markdown report audience scope (default: all).",
    )
    parser.add_argument(
        "--format",
        choices=("markdown", "json"),
        default="markdown",
        help="Stdout / --output format (default: markdown).",
    )
    parser.add_argument("--output", type=Path, help="Optional output file path.")
    parser.add_argument("--json-out", type=Path, help="Optional JSON output file path.")
    parser.add_argument("--md-out", type=Path, help="Optional Markdown output file path.")
    parser.add_argument(
        "--audit-only",
        action="store_true",
        help="Exit 0 even when compliance/health thresholds are breached.",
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
        policy_doc = load_policy(args.policy)
        tel_doc = load_telemetry_feed(args.telemetry)
        report = evaluate_fleet_compliance(
            tel_doc,
            policy_doc,
            min_compliance_pct=args.min_compliance_pct,
            max_critical_sites=args.max_critical_sites,
        )
    except ComplianceInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 1

    json_txt = render_json(report)
    md_txt = render_markdown(report, audience=args.audience)
    primary = json_txt if args.format == "json" else md_txt

    try:
        if args.output:
            args.output.parent.mkdir(parents=True, exist_ok=True)
            args.output.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_txt + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_txt + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Unable to write report output: %s", exc)
        return 1

    if report.gate_status == "FAIL" and not args.audit_only:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
