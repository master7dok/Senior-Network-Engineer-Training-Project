#!/usr/bin/env python3
"""Offline Cisco C9800 WLAN/Policy vs Aruba AOS 10 SSID/Role Policy Comparator.

Normalizes and diffs Cisco Catalyst 9800 WLAN + Policy Profile exports against
HPE Aruba AOS 10 SSID + Role definitions for security/AKM, PMF, VLAN, 802.11r,
band, client isolation, AAA override/CoA, and ACL parity. Pure Python stdlib.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")

SECURITY_ALIASES = {
    "WPA3-ENTERPRISE": "WPA3_ENT",
    "WPA3_ENTERPRISE": "WPA3_ENT",
    "WPA3-ENT": "WPA3_ENT",
    "WPA3_ENT": "WPA3_ENT",
    "WPA3-SAE": "WPA3_SAE",
    "WPA3_SAE": "WPA3_SAE",
    "WPA2-WPA3-TRANSITION": "WPA2_WPA3_TRANSITION",
    "WPA2_WPA3_TRANSITION": "WPA2_WPA3_TRANSITION",
    "WPA2-ENTERPRISE": "WPA2_ENT",
    "WPA2_ENTERPRISE": "WPA2_ENT",
    "WPA2-DOT1X": "WPA2_ENT",
    "WPA2_DOT1X": "WPA2_ENT",
    "WPA2-ENT": "WPA2_ENT",
    "WPA2_ENT": "WPA2_ENT",
    "WPA2-PSK": "WPA2_PSK",
    "WPA2_PSK": "WPA2_PSK",
    "OPEN": "OPEN",
    "OWE": "OWE",
    "ENHANCED-OPEN": "OWE",
    "MPSK": "MPSK",
}

SECURITY_RANK = {
    "OPEN": 0,
    "WPA2_PSK": 1,
    "MPSK": 2,
    "OWE": 3,
    "WPA2_ENT": 4,
    "WPA2_WPA3_TRANSITION": 4,
    "WPA3_SAE": 5,
    "WPA3_ENT": 6,
}

PMF_ALIASES = {
    "REQUIRED": "REQUIRED",
    "MANDATORY": "REQUIRED",
    "ENABLED-REQUIRED": "REQUIRED",
    "OPTIONAL": "OPTIONAL",
    "CAPABLE": "OPTIONAL",
    "DISABLED": "DISABLED",
    "NONE": "DISABLED",
}

PMF_RANK = {"DISABLED": 0, "OPTIONAL": 1, "REQUIRED": 2}


@dataclass(frozen=True)
class PolicyDiffItem:
    ssid: str
    field: str
    severity: str  # CRITICAL | WARN | INFO
    cisco_value: Any
    aruba_value: Any
    message: str


def _norm_security(raw: Any, ctx: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{ctx}.security must be a non-empty string")
    key = raw.strip().upper().replace(" ", "_")
    if key not in SECURITY_ALIASES:
        raise ValueError(f"{ctx}.security {raw!r} is unsupported")
    return SECURITY_ALIASES[key]


def _norm_pmf(raw: Any, ctx: str) -> str:
    if not isinstance(raw, str) or not raw.strip():
        raise ValueError(f"{ctx}.pmf must be a non-empty string")
    key = raw.strip().upper().replace(" ", "-")
    if key not in PMF_ALIASES:
        raise ValueError(f"{ctx}.pmf {raw!r} is unsupported")
    return PMF_ALIASES[key]


def _norm_policy(item: Any, vendor: str, idx: int) -> dict[str, Any]:
    ctx = f"{vendor}[{idx}]"
    if not isinstance(item, dict):
        raise ValueError(f"{ctx} must be an object")
    ssid = str(item.get("ssid") or "").strip()
    if not ssid:
        raise ValueError(f"{ctx}.ssid is required")
    vlan = item.get("vlan_id")
    if isinstance(vlan, bool) or not isinstance(vlan, int) or not (1 <= vlan <= 4094):
        raise ValueError(f"{ctx}.vlan_id must be an integer 1..4094")

    bands_raw = item.get("bands", ["5"])
    if not isinstance(bands_raw, list) or not bands_raw:
        raise ValueError(f"{ctx}.bands must be a non-empty list")
    bands = sorted({str(b).strip().lower().replace("ghz", "") for b in bands_raw})

    acls_raw = item.get("acl_rules", [])
    if not isinstance(acls_raw, list):
        raise ValueError(f"{ctx}.acl_rules must be a list")
    acls = sorted({str(r).strip().lower() for r in acls_raw if str(r).strip()})

    return {
        "ssid": ssid,
        "profile_or_role": str(item.get("profile_name") or item.get("role_name") or "DEFAULT").strip(),
        "security": _norm_security(item.get("security"), ctx),
        "pmf": _norm_pmf(item.get("pmf"), ctx),
        "vlan_id": vlan,
        "ft_11r": bool(item.get("ft_11r", False)),
        "aaa_override": bool(item.get("aaa_override", False)),
        "client_isolation": bool(item.get("client_isolation", False)),
        "bands": bands,
        "acl_rules": acls,
    }


def compare_policies(payload: Any) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")
    cisco_raw = payload.get("cisco_c9800_wlans")
    aruba_raw = payload.get("aruba_aos10_ssids")
    if not isinstance(cisco_raw, list) or not isinstance(aruba_raw, list):
        raise ValueError("Both 'cisco_c9800_wlans' and 'aruba_aos10_ssids' must be lists")
    if not cisco_raw and not aruba_raw:
        raise ValueError("At least one SSID policy must be provided")

    cisco_map: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(cisco_raw):
        norm = _norm_policy(item, "cisco_c9800_wlans", idx)
        if norm["ssid"] in cisco_map:
            raise ValueError(f"Duplicate Cisco SSID: {norm['ssid']}")
        cisco_map[norm["ssid"]] = norm

    aruba_map: dict[str, dict[str, Any]] = {}
    for idx, item in enumerate(aruba_raw):
        norm = _norm_policy(item, "aruba_aos10_ssids", idx)
        if norm["ssid"] in aruba_map:
            raise ValueError(f"Duplicate Aruba SSID: {norm['ssid']}")
        aruba_map[norm["ssid"]] = norm

    all_ssids = sorted(set(cisco_map) | set(aruba_map))
    diffs: list[PolicyDiffItem] = []

    for ssid in all_ssids:
        c = cisco_map.get(ssid)
        a = aruba_map.get(ssid)
        if c is None:
            diffs.append(PolicyDiffItem(ssid, "presence", "CRITICAL", None, a["profile_or_role"], "SSID exists only in Aruba AOS 10"))
            continue
        if a is None:
            diffs.append(PolicyDiffItem(ssid, "presence", "CRITICAL", c["profile_or_role"], None, "SSID exists only in Cisco C9800"))
            continue

        # Security check
        if c["security"] != a["security"]:
            downgrade = SECURITY_RANK[a["security"]] < SECURITY_RANK[c["security"]]
            msg = "Aruba security downgrade vs Cisco C9800" if downgrade else "Security/AKM mismatch between Cisco and Aruba"
            diffs.append(PolicyDiffItem(ssid, "security", "CRITICAL", c["security"], a["security"], msg))

        # PMF check
        if c["pmf"] != a["pmf"]:
            sev = "CRITICAL" if PMF_RANK[a["pmf"]] < PMF_RANK[c["pmf"]] else "WARN"
            diffs.append(PolicyDiffItem(ssid, "pmf", sev, c["pmf"], a["pmf"], "PMF posture differs between platforms"))

        # 6 GHz guard (requires WPA3/OWE + PMF REQUIRED)
        for vendor, pol in (("Cisco", c), ("Aruba", a)):
            if "6" in pol["bands"] and (
                pol["pmf"] != "REQUIRED" or pol["security"] not in ("WPA3_ENT", "WPA3_SAE", "OWE")
            ):
                diffs.append(
                    PolicyDiffItem(
                        ssid,
                        f"6ghz_compliance_{vendor.lower()}",
                        "CRITICAL",
                        pol["security"] if vendor == "Cisco" else None,
                        pol["security"] if vendor == "Aruba" else None,
                        f"{vendor} enables 6 GHz without mandatory WPA3/OWE + PMF REQUIRED",
                    )
                )

        # VLAN parity
        if c["vlan_id"] != a["vlan_id"]:
            diffs.append(PolicyDiffItem(ssid, "vlan_id", "CRITICAL", c["vlan_id"], a["vlan_id"], "VLAN ID mismatch breaks L2/DHCP parity"))

        # 802.11r FT parity
        if c["ft_11r"] != a["ft_11r"]:
            diffs.append(PolicyDiffItem(ssid, "ft_11r", "WARN", c["ft_11r"], a["ft_11r"], "802.11r Fast Transition setting mismatch"))

        # AAA override / CoA
        if c["aaa_override"] != a["aaa_override"]:
            diffs.append(PolicyDiffItem(ssid, "aaa_override", "WARN", c["aaa_override"], a["aaa_override"], "AAA override / dynamic role parity mismatch"))

        # Client isolation
        if c["client_isolation"] != a["client_isolation"]:
            sev = "CRITICAL" if (c["client_isolation"] and not a["client_isolation"]) else "WARN"
            diffs.append(PolicyDiffItem(ssid, "client_isolation", sev, c["client_isolation"], a["client_isolation"], "Client isolation / P2P blocking differs"))

        # Band parity
        if c["bands"] != a["bands"]:
            diffs.append(PolicyDiffItem(ssid, "bands", "WARN", c["bands"], a["bands"], "Radio band enablement differs"))

        # ACL parity
        c_acls = set(c["acl_rules"])
        a_acls = set(a["acl_rules"])
        missing_in_aruba = sorted(c_acls - a_acls)
        extra_in_aruba = sorted(a_acls - c_acls)
        if missing_in_aruba:
            diffs.append(PolicyDiffItem(ssid, "acl_missing_on_aruba", "CRITICAL", missing_in_aruba, [], "ACL rules missing in Aruba role"))
        if extra_in_aruba:
            diffs.append(PolicyDiffItem(ssid, "acl_extra_on_aruba", "WARN", [], extra_in_aruba, "Additional ACL rules present only in Aruba role"))

    sev_counts = Counter(d.severity for d in diffs)
    parity_status = "CRITICAL_DRIFT" if sev_counts.get("CRITICAL", 0) > 0 else ("WARN_DRIFT" if sev_counts.get("WARN", 0) > 0 else "IN_PARITY")

    return {
        "evidence_label": "Simulated evidence (offline policy export diff; Device tested: 0)",
        "summary": {
            "total_ssids": len(all_ssids),
            "parity_status": parity_status,
            "diff_counts": {
                "CRITICAL": sev_counts.get("CRITICAL", 0),
                "WARN": sev_counts.get("WARN", 0),
                "INFO": sev_counts.get("INFO", 0),
            },
        },
        "diffs": [asdict(d) for d in diffs],
    }


def render_markdown(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        "# Cisco C9800 vs Aruba AOS 10 SSID / Policy Parity Report",
        "",
        f"> **{report['evidence_label']}** | Status: **{s['parity_status']}** | SSIDs compared: `{s['total_ssids']}`",
        "",
        f"- Diff counts: `{json.dumps(s['diff_counts'])}`",
        "",
        "| SSID | Field | Severity | Cisco C9800 | Aruba AOS 10 | Detail |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for d in report["diffs"]:
        lines.append(
            f"| `{d['ssid']}` | `{d['field']}` | **{d['severity']}** | `{d['cisco_value']}` | `{d['aruba_value']}` | {d['message']} |"
        )
    if not report["diffs"]:
        lines.append("| ALL | - | **OK** | MATCH | MATCH | Full policy parity verified |")
    return "\n".join(lines) + "\n"


def _exit_code(report: dict[str, Any], fail_on: str) -> int:
    dc = report["summary"]["diff_counts"]
    if fail_on == "none":
        return 0
    if fail_on == "warn" and (dc["WARN"] > 0 or dc["CRITICAL"] > 0):
        return 2
    if fail_on == "critical" and dc["CRITICAL"] > 0:
        return 2
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Compare Cisco C9800 WLAN/Policy vs Aruba AOS 10 SSID/Role exports.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE)
    parser.add_argument("--format", choices=("json", "md"), default="md")
    parser.add_argument("--fail-on", choices=("none", "critical", "warn"), default="critical")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = compare_policies(payload)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(report, indent=2) + "\n" if args.format == "json" else render_markdown(report)
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")
    return _exit_code(report, args.fail_on)


if __name__ == "__main__":
    raise SystemExit(main())
