#!/usr/bin/env python3
"""Cisco ISE MnT RADIUS Failure Trend & Burst Anomaly Analyzer (stdlib only).

Aggregates simulated MnT RADIUS authentication logs across distributed PSNs and sites:
- Clusters burst causes: AD join/RPC down, CRL/OCSP timeout, wrong shared secret,
  unknown NAD IP, and Windows Credential Guard MSCHAPv2 incompatibility
- Computes per-site failure rates and baseline anomaly multiples
- Isolates single-PSN outages vs site-wide / cluster-wide authentication bursts
"""

from __future__ import annotations

import argparse
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
import ipaddress
import json
import logging
from pathlib import Path
from statistics import median
import sys
from typing import Any

sys.dont_write_bytecode = True

LOGGER = logging.getLogger("nac_ise_auth_trend_analyzer")

SEVERITY_ORDER = {"INFO": 1, "WARN": 2, "CRITICAL": 3}
VALID_STATUS = frozenset({"PASS", "FAIL"})
SYSTEMIC_CRITICAL_CLUSTERS = frozenset({
    "AD_JOIN_OR_RPC_DOWN",
    "CRL_OR_OCSP_TIMEOUT",
    "WRONG_SHARED_SECRET",
    "UNKNOWN_NAD_IP",
})


class IseAuthTrendInputError(ValueError):
    """Raised when MnT auth log JSON fails file or schema validation."""


@dataclass(frozen=True)
class AuthTrendFinding:
    """Single MnT failure cluster or anomaly finding."""

    severity: str
    category: str
    scope: str
    subject: str
    observed: Any
    expected: Any
    message: str
    remediation: str


@dataclass(frozen=True)
class SiteAuthSummary:
    """Per-site authentication success/failure trend summary."""

    site: str
    status: str
    total_events: int
    pass_count: int
    fail_count: int
    failure_rate_pct: float
    anomaly_vs_baseline_x: float
    dominant_cluster: str
    affected_psns: list[str]


@dataclass(frozen=True)
class PsnAuthSummary:
    """Per-PSN failure distribution summary."""

    psn_node: str
    status: str
    total_events: int
    fail_count: int
    failure_rate_pct: float
    top_cluster: str


@dataclass(frozen=True)
class IseAuthTrendReport:
    """Aggregated MnT RADIUS auth trend analysis report."""

    deployment: str
    collected_utc: str
    window_minutes: int
    simulated_evidence: bool
    status: str
    exit_code: int
    total_events: int
    total_failures: int
    overall_failure_rate_pct: float
    counts_by_severity: dict[str, int]
    counts_by_category: dict[str, int]
    failure_clusters: dict[str, int]
    site_summaries: list[SiteAuthSummary]
    psn_summaries: list[PsnAuthSummary]
    findings: list[AuthTrendFinding]


def configure_logging(level: str) -> None:
    """Configure structured stderr logging."""
    numeric = getattr(logging, level.upper(), logging.WARNING)
    handler = logging.StreamHandler(sys.stderr)
    handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(name)s: %(message)s"))
    root = logging.getLogger()
    root.handlers.clear()
    root.setLevel(numeric)
    root.addHandler(handler)


def _require_str(value: Any, field_name: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise IseAuthTrendInputError(f"Field '{field_name}' must be a non-empty string.")
    return value.strip()


def _require_number(value: Any, field_name: str, minimum: float | None = None) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise IseAuthTrendInputError(f"Field '{field_name}' must be numeric.")
    val = float(value)
    if minimum is not None and val < minimum:
        raise IseAuthTrendInputError(f"Field '{field_name}' must be >= {minimum}, got {val}.")
    return val


def classify_failure_cluster(reason_code: str, reason_text: str, auth_method: str) -> str:
    """Classify an MnT failure event into a deterministic root-cause cluster."""
    code = reason_code.strip()
    txt = f"{reason_text} {auth_method}".lower()
    if code in {"24408", "24412", "24322", "24313"} or any(k in txt for k in ("rpc", "active directory", "netlogon", "not joined", "ad domain", "ad join")):
        return "AD_JOIN_OR_RPC_DOWN"
    if code in {"12516", "12517", "22061"} or any(k in txt for k in ("crl", "ocsp", "revocation")):
        return "CRL_OR_OCSP_TIMEOUT"
    if code in {"11011", "11013"} or any(k in txt for k in ("shared secret", "message-authenticator", "invalid radius")):
        return "WRONG_SHARED_SECRET"
    if code in {"11007"} or any(k in txt for k in ("unknown nad", "not configured in ise", "network device not found")):
        return "UNKNOWN_NAD_IP"
    if code in {"24416", "24209", "12508"} or any(k in txt for k in ("credential guard", "mschapv2", "ntlmv2")):
        return "CREDENTIAL_GUARD_MSCHAPV2"
    return "EAP_OR_CERT_OTHER"


def load_input(path: Path) -> dict[str, Any]:
    """Load and validate simulated MnT RADIUS auth log JSON."""
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        raise IseAuthTrendInputError(f"Unable to read input file '{path}': {exc}") from exc
    try:
        doc = json.loads(text)
    except json.JSONDecodeError as exc:
        raise IseAuthTrendInputError(f"Invalid JSON in '{path}': {exc}") from exc

    if not isinstance(doc, dict):
        raise IseAuthTrendInputError("Root JSON payload must be an object.")
    events = doc.get("events")
    if not isinstance(events, list) or not events:
        raise IseAuthTrendInputError("Field 'events' must be a non-empty list.")

    for idx, ev in enumerate(events):
        if not isinstance(ev, dict):
            raise IseAuthTrendInputError(f"events[{idx}] must be an object.")
        _require_str(ev.get("event_id"), f"events[{idx}].event_id")
        _require_str(ev.get("psn_node"), f"events[{idx}].psn_node")
        _require_str(ev.get("site"), f"events[{idx}].site")
        nad_ip = _require_str(ev.get("nad_ip"), f"events[{idx}].nad_ip")
        try:
            ipaddress.ip_address(nad_ip)
        except ValueError as exc:
            raise IseAuthTrendInputError(f"events[{idx}].nad_ip invalid '{nad_ip}': {exc}") from exc
        status = _require_str(ev.get("status"), f"events[{idx}].status").upper()
        if status not in VALID_STATUS:
            raise IseAuthTrendInputError(f"events[{idx}].status must be PASS or FAIL, got '{status}'.")
        if status == "FAIL":
            _require_str(str(ev.get("failure_reason_code") or ""), f"events[{idx}].failure_reason_code")
            _require_str(ev.get("failure_reason_text"), f"events[{idx}].failure_reason_text")

    return doc


def analyze_ise_auth_trends(doc: dict[str, Any]) -> IseAuthTrendReport:
    """Aggregate MnT failure bursts by PSN, site, and root-cause cluster."""
    meta = doc.get("metadata") or {}
    thresholds = doc.get("thresholds") or {}
    warn_pct = _require_number(thresholds.get("site_failure_rate_warn_pct", 10.0), "thresholds.site_failure_rate_warn_pct", minimum=0.1)
    crit_pct = _require_number(thresholds.get("site_failure_rate_critical_pct", 25.0), "thresholds.site_failure_rate_critical_pct", minimum=0.1)
    cluster_spike_cnt = int(_require_number(thresholds.get("cluster_spike_count", 5), "thresholds.cluster_spike_count", minimum=2))
    min_site_events = int(_require_number(thresholds.get("min_site_events", 5), "thresholds.min_site_events", minimum=1))
    baseline_pct = _require_number(thresholds.get("baseline_failure_rate_pct", 3.0), "thresholds.baseline_failure_rate_pct", minimum=0.1)

    events = doc["events"]
    site_events: dict[str, list[dict[str, Any]]] = defaultdict(list)
    psn_events: dict[str, list[dict[str, Any]]] = defaultdict(list)
    cluster_counts: Counter[str] = Counter()
    cluster_sites: dict[str, set[str]] = defaultdict(set)
    cluster_psns: dict[str, set[str]] = defaultdict(set)
    cluster_nads: dict[str, set[str]] = defaultdict(set)

    total_fail = 0
    for ev in events:
        site = str(ev["site"]).strip()
        psn = str(ev["psn_node"]).strip()
        site_events[site].append(ev)
        psn_events[psn].append(ev)
        if str(ev["status"]).upper() == "FAIL":
            total_fail += 1
            cluster = classify_failure_cluster(
                str(ev.get("failure_reason_code", "")),
                str(ev.get("failure_reason_text", "")),
                str(ev.get("auth_method", "")),
            )
            cluster_counts[cluster] += 1
            cluster_sites[cluster].add(site)
            cluster_psns[cluster].add(psn)
            cluster_nads[cluster].add(str(ev["nad_ip"]).strip())

    findings: list[AuthTrendFinding] = []
    site_worst: dict[str, str] = {}
    psn_worst: dict[str, str] = {}
    rank_map = {"HEALTHY": 0, "INFO": 1, "WARN": 2, "CRITICAL": 3}

    def bump_site(s: str, sev: str) -> None:
        if rank_map[sev] > rank_map.get(site_worst.get(s, "HEALTHY"), 0):
            site_worst[s] = sev

    def bump_psn(p: str, sev: str) -> None:
        if rank_map[sev] > rank_map.get(psn_worst.get(p, "HEALTHY"), 0):
            psn_worst[p] = sev

    remediation_map = {
        "AD_JOIN_OR_RPC_DOWN": "Verify ISE PSN AD domain join, DNS SRV lookups, and TCP/445+135+ephemeral RPC reachability to Domain Controllers.",
        "CRL_OR_OCSP_TIMEOUT": "Check HTTP CRL/OCSP responder reachability from PSN and enable cached CRL grace window in ISE CAP.",
        "WRONG_SHARED_SECRET": "Align RADIUS shared secret on NAD ('radius server ... key') and ISE Network Device configuration.",
        "UNKNOWN_NAD_IP": "Add NAD loopback IP ('ip radius source-interface') to ISE Network Devices or Network Device Group.",
        "CREDENTIAL_GUARD_MSCHAPV2": "Migrate Windows 11 Credential Guard SSO endpoints from PEAP-MSCHAPv2 to EAP-TLS or TEAP (RFC 9930 / RFC 7170) rather than disabling Credential Guard.",
        "EAP_OR_CERT_OTHER": "Inspect EAP-TLS client certificate chain, CAP identity extraction, and supplicant logs.",
    }

    # Evaluate root-cause clusters
    for cluster, count in sorted(cluster_counts.items()):
        sites = sorted(cluster_sites[cluster])
        psns = sorted(cluster_psns[cluster])
        nads = sorted(cluster_nads[cluster])
        if count >= cluster_spike_cnt and (cluster in SYSTEMIC_CRITICAL_CLUSTERS or cluster == "CREDENTIAL_GUARD_MSCHAPV2"):
            sev = "CRITICAL" if cluster in SYSTEMIC_CRITICAL_CLUSTERS else "WARN"
            cat = "SYSTEMIC_AUTH_FAILURE_CLUSTER" if sev == "CRITICAL" else "CLUSTERED_AUTH_FAILURE_WARNING"
            findings.append(
                AuthTrendFinding(
                    severity=sev,
                    category=cat,
                    scope="FAILURE_CLUSTER",
                    subject=cluster,
                    observed={"count": count, "sites": sites, "psns": psns, "nads": nads},
                    expected=f"< {cluster_spike_cnt} clustered failures",
                    message=f"Burst of {count} '{cluster}' failures clustered across PSNs {psns} and sites {sites}.",
                    remediation=remediation_map[cluster],
                )
            )
            for s in sites:
                bump_site(s, sev)
            for p in psns:
                bump_psn(p, sev)
        elif count >= 2 and cluster in SYSTEMIC_CRITICAL_CLUSTERS:
            findings.append(
                AuthTrendFinding(
                    severity="WARN",
                    category="CLUSTERED_AUTH_FAILURE_WARNING",
                    scope="FAILURE_CLUSTER",
                    subject=cluster,
                    observed={"count": count, "sites": sites, "nads": nads},
                    expected="0 infrastructure auth errors",
                    message=f"Detected {count} '{cluster}' failures targeting NADs {nads} at sites {sites}.",
                    remediation=remediation_map[cluster],
                )
            )
            for s in sites:
                bump_site(s, "WARN")
            for p in psns:
                bump_psn(p, "WARN")

    # Per-site anomaly evaluation
    site_summaries: list[SiteAuthSummary] = []
    for site, evs in sorted(site_events.items()):
        total = len(evs)
        fails = [e for e in evs if str(e["status"]).upper() == "FAIL"]
        fail_cnt = len(fails)
        pass_cnt = total - fail_cnt
        rate = (fail_cnt / total) * 100.0
        anom_x = rate / baseline_pct
        site_clusters = Counter(
            classify_failure_cluster(str(e.get("failure_reason_code", "")), str(e.get("failure_reason_text", "")), str(e.get("auth_method", "")))
            for e in fails
        )
        dom = site_clusters.most_common(1)[0][0] if site_clusters else "None"
        psns_here = sorted({str(e["psn_node"]).strip() for e in evs})

        if total >= min_site_events:
            if rate >= crit_pct:
                bump_site(site, "CRITICAL")
                findings.append(
                    AuthTrendFinding(
                        severity="CRITICAL",
                        category="SITE_AUTH_OUTAGE_BURST",
                        scope="SITE",
                        subject=site,
                        observed=f"{fail_cnt}/{total} ({rate:.1f}%, {anom_x:.1f}x baseline)",
                        expected=f"< {warn_pct:g}% failure rate",
                        message=f"Site '{site}' authentication failure rate spiked to {rate:.1f}% ({anom_x:.1f}x baseline), led by '{dom}'.",
                        remediation=remediation_map.get(dom, "Investigate site WAN, NADs, and PSN telemetry."),
                    )
                )
            elif rate >= warn_pct:
                bump_site(site, "WARN")
                findings.append(
                    AuthTrendFinding(
                        severity="WARN",
                        category="SITE_FAILURE_RATE_ELEVATED",
                        scope="SITE",
                        subject=site,
                        observed=f"{fail_cnt}/{total} ({rate:.1f}%, {anom_x:.1f}x baseline)",
                        expected=f"< {warn_pct:g}% failure rate",
                        message=f"Site '{site}' shows elevated failure rate {rate:.1f}% ({anom_x:.1f}x baseline), led by '{dom}'.",
                        remediation=remediation_map.get(dom, "Review MnT Live Logs for top failing NADs."),
                    )
                )

        site_summaries.append(
            SiteAuthSummary(
                site=site,
                status=site_worst.get(site, "HEALTHY"),
                total_events=total,
                pass_count=pass_cnt,
                fail_count=fail_cnt,
                failure_rate_pct=round(rate, 1),
                anomaly_vs_baseline_x=round(anom_x, 2),
                dominant_cluster=dom,
                affected_psns=psns_here,
            )
        )

    # Per-PSN isolated failure spike detection
    psn_rates: dict[str, float] = {}
    psn_summaries: list[PsnAuthSummary] = []
    for psn, evs in sorted(psn_events.items()):
        fails = [e for e in evs if str(e["status"]).upper() == "FAIL"]
        rate = (len(fails) / len(evs)) * 100.0
        psn_rates[psn] = rate

    median_psn_rate = median(psn_rates.values()) if psn_rates else 0.0
    for psn, evs in sorted(psn_events.items()):
        fails = [e for e in evs if str(e["status"]).upper() == "FAIL"]
        rate = psn_rates[psn]
        p_clusters = Counter(
            classify_failure_cluster(str(e.get("failure_reason_code", "")), str(e.get("failure_reason_text", "")), str(e.get("auth_method", "")))
            for e in fails
        )
        top_c = p_clusters.most_common(1)[0][0] if p_clusters else "None"
        if len(psn_events) >= 2 and len(fails) >= cluster_spike_cnt and rate >= max(25.0, median_psn_rate * 3.0):
            bump_psn(psn, "CRITICAL")
            findings.append(
                AuthTrendFinding(
                    severity="CRITICAL",
                    category="PSN_ISOLATED_FAILURE_SPIKE",
                    scope="PSN",
                    subject=psn,
                    observed=f"{len(fails)}/{len(evs)} ({rate:.1f}% vs peer median {median_psn_rate:.1f}%)",
                    expected="balanced failure rate across PSN pool",
                    message=f"PSN '{psn}' shows an isolated {rate:.1f}% failure spike vs {median_psn_rate:.1f}% peer median (top cause '{top_c}').",
                    remediation=f"Check '{psn}' AD join, local CRL/OCSP cache, and RADIUS service health; remove from NAD server-group if degraded.",
                )
            )
        psn_summaries.append(
            PsnAuthSummary(
                psn_node=psn,
                status=psn_worst.get(psn, "HEALTHY"),
                total_events=len(evs),
                fail_count=len(fails),
                failure_rate_pct=round(rate, 1),
                top_cluster=top_c,
            )
        )

    findings.sort(key=lambda f: (-SEVERITY_ORDER.get(f.severity, 0), f.scope, f.category, f.subject))
    sev_counts = Counter(f.severity for f in findings)
    cat_counts = Counter(f.category for f in findings)
    if sev_counts.get("CRITICAL", 0) > 0:
        status, exit_code = "CRITICAL", 2
    elif sev_counts.get("WARN", 0) > 0:
        status, exit_code = "WARN", 1
    else:
        status, exit_code = "HEALTHY", 0

    overall_rate = (total_fail / len(events)) * 100.0 if events else 0.0
    return IseAuthTrendReport(
        deployment=str(meta.get("deployment", "unknown")),
        collected_utc=str(meta.get("collected_utc", "unknown")),
        window_minutes=int(meta.get("window_minutes", 15)),
        simulated_evidence=True,
        status=status,
        exit_code=exit_code,
        total_events=len(events),
        total_failures=total_fail,
        overall_failure_rate_pct=round(overall_rate, 1),
        counts_by_severity={k: sev_counts[k] for k in ("CRITICAL", "WARN", "INFO") if sev_counts.get(k, 0) > 0},
        counts_by_category=dict(sorted(cat_counts.items())),
        failure_clusters=dict(sorted(cluster_counts.items())),
        site_summaries=site_summaries,
        psn_summaries=psn_summaries,
        findings=findings,
    )


def render_json(report: IseAuthTrendReport) -> str:
    """Render deterministic JSON report."""
    return json.dumps(asdict(report), indent=2)


def render_markdown(report: IseAuthTrendReport) -> str:
    """Render Markdown ISE MnT failure trend report."""
    lines = [
        f"# Cisco ISE MnT Auth Failure Trend Report (`{report.deployment}`)",
        "",
        f"- **Status:** `{report.status}` (exit `{report.exit_code}`)",
        f"- **Collected UTC:** `{report.collected_utc}` (Window: {report.window_minutes}m)",
        "- **Evidence Mode:** `Simulated evidence (Offline synthetic fixtures; Device tested: 0)`",
        f"- **Events:** {report.total_events} | **Failures:** {report.total_failures} ({report.overall_failure_rate_pct:g}%)",
        "",
        "## Per-Site Summary",
        "",
        "| Site | Status | Total | Pass / Fail | Fail Rate | Baseline Multiple | Dominant Cluster |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ]
    for s in report.site_summaries:
        lines.append(
            f"| `{s.site}` | `{s.status}` | {s.total_events} | {s.pass_count} / {s.fail_count} | "
            f"{s.failure_rate_pct:g}% | {s.anomaly_vs_baseline_x:g}x | `{s.dominant_cluster}` |"
        )
    lines.extend([
        "",
        "## Per-PSN Summary",
        "",
        "| PSN Node | Status | Total | Failures | Fail Rate | Top Cluster |",
        "| --- | --- | --- | --- | --- | --- |",
    ])
    for p in report.psn_summaries:
        lines.append(f"| `{p.psn_node}` | `{p.status}` | {p.total_events} | {p.fail_count} | {p.failure_rate_pct:g}% | `{p.top_cluster}` |")

    if not report.findings:
        lines.extend(["", "No systemic MnT authentication failure bursts or per-site anomalies detected."])
        return "\n".join(lines)
    lines.extend([
        "",
        "## Findings",
        "",
        "| Severity | Scope | Subject | Category | Observed | Expected | Message |",
        "| --- | --- | --- | --- | --- | --- | --- |",
    ])
    for f in report.findings:
        lines.append(f"| `{f.severity}` | `{f.scope}` | `{f.subject}` | `{f.category}` | `{f.observed}` | `{f.expected}` | {f.message} |")
    return "\n".join(lines)


def render_cli(report: IseAuthTrendReport) -> str:
    """Render concise terminal CLI summary."""
    lines = [
        f"ISE MnT Auth Trend Analyzer | Deployment: {report.deployment} | Status: {report.status} (exit {report.exit_code})",
        f"Simulated evidence (Device tested: 0) | Events={report.total_events} Failures={report.total_failures} ({report.overall_failure_rate_pct:g}%)",
        "-" * 96,
    ]
    for s in report.site_summaries:
        lines.append(
            f"  [{s.status:<8}] SITE {s.site:<16} fail={s.fail_count}/{s.total_events} ({s.failure_rate_pct:g}%, {s.anomaly_vs_baseline_x:g}x) top={s.dominant_cluster}"
        )
    for p in report.psn_summaries:
        lines.append(f"  [{p.status:<8}] PSN  {p.psn_node:<16} fail={p.fail_count}/{p.total_events} ({p.failure_rate_pct:g}%) top={p.top_cluster}")
    if report.findings:
        lines.append("-" * 96)
        for f in report.findings:
            lines.append(f"  [{f.severity:<8}] {f.scope} | {f.subject} | {f.category}: {f.message}")
            lines.append(f"             Remediation: {f.remediation}")
    else:
        lines.append("All PSN and site authentication trends within baseline.")
    return "\n".join(lines)


def parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    """Parse CLI options."""
    base_dir = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser(description="Aggregate simulated ISE MnT RADIUS failure logs across PSNs and detect per-site anomaly bursts.")
    parser.add_argument("input_pos", nargs="?", type=Path, help="Optional positional JSON input path.")
    parser.add_argument("-i", "--input", dest="input_opt", type=Path, help=f"Path to JSON fixture (default: {base_dir / 'sample_input.json'}).")
    parser.add_argument("--format", choices=("cli", "md", "json"), default="cli", help="Stdout output format (default: cli).")
    parser.add_argument("--out", "--output", dest="out", type=Path, help="Optional primary output file path.")
    parser.add_argument("--json-out", dest="json_out", type=Path, help="Optional JSON report output file path.")
    parser.add_argument("--md-out", dest="md_out", type=Path, help="Optional Markdown report output file path.")
    parser.add_argument("--log-level", choices=("DEBUG", "INFO", "WARNING", "ERROR"), default="WARNING", help="Stderr log level.")
    return parser.parse_args(argv)


def main(argv: list[str] | None = None) -> int:
    """CLI entry point."""
    args = parse_args(argv)
    configure_logging(args.log_level)
    target = args.input_opt or args.input_pos or (Path(__file__).resolve().parent / "sample_input.json")

    try:
        doc = load_input(target)
    except IseAuthTrendInputError as exc:
        LOGGER.error("Input validation error: %s", exc)
        return 2

    report = analyze_ise_auth_trends(doc)
    json_text = render_json(report)
    md_text = render_markdown(report)
    primary = json_text if args.format == "json" else (md_text if args.format == "md" else render_cli(report))

    try:
        if args.out:
            args.out.parent.mkdir(parents=True, exist_ok=True)
            args.out.write_text(primary + "\n", encoding="utf-8")
        else:
            print(primary)
        if args.json_out:
            args.json_out.parent.mkdir(parents=True, exist_ok=True)
            args.json_out.write_text(json_text + "\n", encoding="utf-8")
        if args.md_out:
            args.md_out.parent.mkdir(parents=True, exist_ok=True)
            args.md_out.write_text(md_text + "\n", encoding="utf-8")
    except OSError as exc:
        LOGGER.error("Failed writing output: %s", exc)
        return 2

    return report.exit_code


if __name__ == "__main__":
    raise SystemExit(main())
