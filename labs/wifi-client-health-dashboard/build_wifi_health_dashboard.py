#!/usr/bin/env python3
"""Offline Wi-Fi Client Health & Experience KPI Dashboard Builder.

Aggregates synthetic wired-vs-wireless telemetry, onboarding success/latency,
roaming success/latency, and RF retry rate KPIs across sites and APs, ranking
the top degraded sites and APs with deterministic composite health scores.
Thresholds are configurable planning baselines, not universal SLA guarantees.
Pure Python stdlib only; zero network calls.
"""

from __future__ import annotations

import argparse
from collections import defaultdict
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")

DEFAULT_THRESHOLDS = {
    "onboarding_success_warn_pct": 97.0,
    "roam_success_warn_pct": 98.0,
    "retry_rate_warn_pct": 20.0,
    "wired_uplink_health_warn_pct": 99.0,
}


@dataclass(frozen=True)
class ApHealth:
    ap_name: str
    site_id: str
    client_count: int
    onboarding_success_pct: float
    onboarding_avg_ms: float
    roam_success_pct: float
    roam_avg_ms: float
    retry_rate_pct: float
    channel_util_pct: float
    wired_uplink_health_pct: float
    health_score: float
    domain_hint: str
    status: str


@dataclass(frozen=True)
class SiteHealth:
    site_id: str
    ap_count: int
    client_count: int
    onboarding_success_pct: float
    onboarding_avg_ms: float
    roam_success_pct: float
    roam_avg_ms: float
    retry_rate_pct: float
    channel_util_pct: float
    wired_uplink_health_pct: float
    health_score: float
    status: str


def _num(val: Any, ctx: str, lo: float, hi: float) -> float:
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"{ctx} must be numeric")
    f = float(val)
    if not (lo <= f <= hi):
        raise ValueError(f"{ctx} must be in [{lo}, {hi}], got {f}")
    return f


def _weighted_avg(pairs: list[tuple[float, float]]) -> float:
    total_w = sum(w for _, w in pairs)
    if total_w <= 0:
        return round(sum(v for v, _ in pairs) / len(pairs), 2) if pairs else 0.0
    return round(sum(v * w for v, w in pairs) / total_w, 2)


def _score_metrics(
    onb_pct: float,
    roam_pct: float,
    retry_pct: float,
    wired_pct: float,
    thresholds: dict[str, float],
) -> tuple[float, str, str]:
    # Composite 0..100 score weighted across onboarding, roaming, retries, and wired uplink
    retry_component = max(0.0, 100.0 - retry_pct * 2.0)
    score = round(
        onb_pct * 0.30 + roam_pct * 0.25 + retry_component * 0.25 + wired_pct * 0.20,
        2,
    )

    issues: list[str] = []
    if wired_pct < thresholds["wired_uplink_health_warn_pct"]:
        issues.append("WIRED_UPLINK")
    if onb_pct < thresholds["onboarding_success_warn_pct"]:
        issues.append("ONBOARDING_AUTH_DHCP")
    if roam_pct < thresholds["roam_success_warn_pct"]:
        issues.append("ROAMING")
    if retry_pct > thresholds["retry_rate_warn_pct"]:
        issues.append("RF_CONTENTION_RETRIES")

    if score < 80.0 or len(issues) >= 3:
        status = "CRITICAL"
    elif issues or score < 92.0:
        status = "DEGRADED"
    else:
        status = "HEALTHY"

    hint = "+".join(issues) if issues else "NONE"
    return score, status, hint


def build_dashboard(
    payload: Any,
    top_n: int = 5,
    thresholds: dict[str, float] | None = None,
) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")
    if isinstance(top_n, bool) or not isinstance(top_n, int) or top_n <= 0:
        raise ValueError("top_n must be a positive integer")
    raw_aps = payload.get("ap_metrics")
    if not isinstance(raw_aps, list) or not raw_aps:
        raise ValueError("'ap_metrics' must be a non-empty list")

    thr = dict(DEFAULT_THRESHOLDS)
    if thresholds:
        thr.update(thresholds)

    ap_rows: list[ApHealth] = []
    by_site: dict[str, list[ApHealth]] = defaultdict(list)

    for idx, item in enumerate(raw_aps):
        if not isinstance(item, dict):
            raise ValueError(f"ap_metrics[{idx}] must be an object")
        ap_name = str(item.get("ap_name") or "").strip()
        site_id = str(item.get("site_id") or "").strip()
        if not ap_name or not site_id:
            raise ValueError(f"ap_metrics[{idx}] requires non-empty ap_name and site_id")

        clients = item.get("client_count")
        if isinstance(clients, bool) or not isinstance(clients, int) or clients < 0:
            raise ValueError(f"ap_metrics[{idx}].client_count must be an integer >= 0")

        onb_pct = _num(item.get("onboarding_success_pct"), f"ap_metrics[{idx}].onboarding_success_pct", 0.0, 100.0)
        onb_ms = _num(item.get("onboarding_avg_ms"), f"ap_metrics[{idx}].onboarding_avg_ms", 0.0, 60000.0)
        roam_pct = _num(item.get("roam_success_pct"), f"ap_metrics[{idx}].roam_success_pct", 0.0, 100.0)
        roam_ms = _num(item.get("roam_avg_ms"), f"ap_metrics[{idx}].roam_avg_ms", 0.0, 30000.0)
        retry_pct = _num(item.get("retry_rate_pct"), f"ap_metrics[{idx}].retry_rate_pct", 0.0, 100.0)
        ch_util = _num(item.get("channel_util_pct"), f"ap_metrics[{idx}].channel_util_pct", 0.0, 100.0)
        wired_pct = _num(item.get("wired_uplink_health_pct"), f"ap_metrics[{idx}].wired_uplink_health_pct", 0.0, 100.0)

        score, status, hint = _score_metrics(onb_pct, roam_pct, retry_pct, wired_pct, thr)
        ap = ApHealth(
            ap_name=ap_name,
            site_id=site_id,
            client_count=clients,
            onboarding_success_pct=round(onb_pct, 2),
            onboarding_avg_ms=round(onb_ms, 1),
            roam_success_pct=round(roam_pct, 2),
            roam_avg_ms=round(roam_ms, 1),
            retry_rate_pct=round(retry_pct, 2),
            channel_util_pct=round(ch_util, 2),
            wired_uplink_health_pct=round(wired_pct, 2),
            health_score=score,
            domain_hint=hint,
            status=status,
        )
        ap_rows.append(ap)
        by_site[site_id].append(ap)

    site_rows: list[SiteHealth] = []
    for site_id, aps in sorted(by_site.items()):
        weights = [max(a.client_count, 1) for a in aps]
        onb_pct = _weighted_avg([(a.onboarding_success_pct, w) for a, w in zip(aps, weights)])
        onb_ms = _weighted_avg([(a.onboarding_avg_ms, w) for a, w in zip(aps, weights)])
        roam_pct = _weighted_avg([(a.roam_success_pct, w) for a, w in zip(aps, weights)])
        roam_ms = _weighted_avg([(a.roam_avg_ms, w) for a, w in zip(aps, weights)])
        retry_pct = _weighted_avg([(a.retry_rate_pct, w) for a, w in zip(aps, weights)])
        ch_util = _weighted_avg([(a.channel_util_pct, w) for a, w in zip(aps, weights)])
        wired_pct = _weighted_avg([(a.wired_uplink_health_pct, w) for a, w in zip(aps, weights)])
        score, status, _ = _score_metrics(onb_pct, roam_pct, retry_pct, wired_pct, thr)
        site_rows.append(
            SiteHealth(
                site_id=site_id,
                ap_count=len(aps),
                client_count=sum(a.client_count for a in aps),
                onboarding_success_pct=onb_pct,
                onboarding_avg_ms=onb_ms,
                roam_success_pct=roam_pct,
                roam_avg_ms=roam_ms,
                retry_rate_pct=retry_pct,
                channel_util_pct=ch_util,
                wired_uplink_health_pct=wired_pct,
                health_score=score,
                status=status,
            )
        )

    all_weights = [max(a.client_count, 1) for a in ap_rows]
    global_onb = _weighted_avg([(a.onboarding_success_pct, w) for a, w in zip(ap_rows, all_weights)])
    global_roam = _weighted_avg([(a.roam_success_pct, w) for a, w in zip(ap_rows, all_weights)])
    global_retry = _weighted_avg([(a.retry_rate_pct, w) for a, w in zip(ap_rows, all_weights)])
    global_wired = _weighted_avg([(a.wired_uplink_health_pct, w) for a, w in zip(ap_rows, all_weights)])
    global_score, global_status, _ = _score_metrics(global_onb, global_roam, global_retry, global_wired, thr)

    top_degraded_aps = sorted(ap_rows, key=lambda a: (a.health_score, -a.client_count, a.ap_name))[:top_n]
    top_degraded_sites = sorted(site_rows, key=lambda s: (s.health_score, -s.client_count, s.site_id))[:top_n]

    return {
        "evidence_label": "Simulated evidence (baseline KPI assumptions; Device tested: 0)",
        "window": str(payload.get("window") or "UNSPECIFIED"),
        "thresholds": thr,
        "global_kpis": {
            "total_sites": len(site_rows),
            "total_aps": len(ap_rows),
            "total_clients": sum(a.client_count for a in ap_rows),
            "onboarding_success_pct": global_onb,
            "roam_success_pct": global_roam,
            "retry_rate_pct": global_retry,
            "wired_uplink_health_pct": global_wired,
            "composite_health_score": global_score,
            "status": global_status,
        },
        "top_degraded_sites": [asdict(s) for s in top_degraded_sites],
        "top_degraded_aps": [asdict(a) for a in top_degraded_aps],
        "sites": [asdict(s) for s in site_rows],
    }


def render_markdown(report: dict[str, Any]) -> str:
    g = report["global_kpis"]
    lines = [
        "# Wireless Client Health & Wired-vs-Wireless KPI Dashboard",
        "",
        f"> **{report['evidence_label']}** | Window: `{report['window']}`",
        "",
        "## Global KPIs",
        "",
        f"- Sites: **{g['total_sites']}** | APs: **{g['total_aps']}** | Clients: **{g['total_clients']}**",
        f"- Composite Score: **{g['composite_health_score']}** (`{g['status']}`)",
        f"- Onboarding Success: **{g['onboarding_success_pct']}%** | Roam Success: **{g['roam_success_pct']}%**",
        f"- RF Retry Rate: **{g['retry_rate_pct']}%** | Wired Uplink Health: **{g['wired_uplink_health_pct']}%**",
        "",
        "## Top Degraded Sites",
        "",
        "| Site | Clients | Score | Status | Onb % | Roam % | Retry % | Wired % |",
        "| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: |",
    ]
    for s in report["top_degraded_sites"]:
        lines.append(
            f"| `{s['site_id']}` | {s['client_count']} | **{s['health_score']}** | `{s['status']}` "
            f"| {s['onboarding_success_pct']} | {s['roam_success_pct']} | {s['retry_rate_pct']} | {s['wired_uplink_health_pct']} |"
        )
    lines.extend(
        [
            "",
            "## Top Degraded APs",
            "",
            "| AP | Site | Clients | Score | Status | Onb ms | Roam ms | Retry % | Domain Hint |",
            "| --- | --- | ---: | ---: | --- | ---: | ---: | ---: | --- |",
        ]
    )
    for a in report["top_degraded_aps"]:
        lines.append(
            f"| `{a['ap_name']}` | `{a['site_id']}` | {a['client_count']} | **{a['health_score']}** | `{a['status']}` "
            f"| {a['onboarding_avg_ms']} | {a['roam_avg_ms']} | {a['retry_rate_pct']} | `{a['domain_hint']}` |"
        )
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build Wi-Fi client health dashboard from synthetic KPI JSON.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE)
    parser.add_argument("--format", choices=("json", "md"), default="md")
    parser.add_argument("--top-n", type=int, default=5)
    parser.add_argument("--fail-on-critical", action="store_true", help="Exit 2 if any site or AP is CRITICAL.")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = build_dashboard(payload, top_n=args.top_n)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(report, indent=2) + "\n" if args.format == "json" else render_markdown(report)
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")

    if args.fail_on_critical and (
        any(s["status"] == "CRITICAL" for s in report["sites"])
        or any(a["status"] == "CRITICAL" for a in report["top_degraded_aps"])
    ):
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
