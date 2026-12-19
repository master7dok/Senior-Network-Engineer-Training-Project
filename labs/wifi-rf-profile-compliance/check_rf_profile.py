#!/usr/bin/env python3
"""EU / ETSI Wi-Fi RF Profile Compliance Auditor.

Offline stdlib-only auditor checking 2.4 GHz, 5 GHz (UNII-1/2/2e/SRD), and
6 GHz LPI enterprise RF profiles against baseline EU/ETSI-inspired limits.

IMPORTANT: Regulatory baselines are simplified educational models based on
ETSI EN 300 328 / EN 301 893 / EN 303 687 concepts. Always verify current
national regulator rules (e.g., BNetzA, UKE, Ofcom, ECC decisions) before
deploying production wireless hardware.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path
from typing import Any

VALID_BANDS = {"2.4GHz", "5GHz", "6GHz"}
CHANNELS_24_NON_OVERLAP = {1, 6, 11}
CHANNELS_5_UNII1 = {36, 40, 44, 48}
CHANNELS_5_UNII2 = {52, 56, 60, 64}
CHANNELS_5_UNII2E = {100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140}
CHANNELS_5_WEATHER = {120, 124, 128}
CHANNELS_5_SRD = {149, 153, 157, 161, 165}
CHANNELS_6_LPI = set(range(1, 94, 4))
CHANNELS_6_PSC = {5, 21, 37, 53, 69, 85}


def _require_num(obj: dict[str, Any], key: str) -> float:
    val = obj.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"'{key}' must be numeric")
    fval = float(val)
    if not math.isfinite(fval):
        raise ValueError(f"'{key}' must be finite, got {val}")
    return fval


def _add_finding(
    findings: list[dict[str, Any]],
    rule_id: str,
    severity: str,
    category: str,
    actual: Any,
    limit: Any,
    message: str,
    remediation: str,
) -> None:
    findings.append({
        "rule_id": rule_id,
        "severity": severity,
        "category": category,
        "actual": actual,
        "limit": limit,
        "message": message,
        "remediation": remediation,
    })


def _audit_profile(profile: dict[str, Any], policy: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(profile, dict):
        raise ValueError("each profile must be a JSON object")

    name = str(profile.get("profile_name") or "").strip()
    if not name:
        raise ValueError("profile missing 'profile_name'")

    band = str(profile.get("band") or "").strip()
    if band not in VALID_BANDS:
        raise ValueError(f"invalid band '{band}' (expected {sorted(VALID_BANDS)})")

    width = profile.get("channel_width_mhz")
    if isinstance(width, bool) or not isinstance(width, int) or width not in {20, 40, 80, 160, 320}:
        raise ValueError(f"invalid channel_width_mhz '{width}'")

    eirp = _require_num(profile, "max_tx_eirp_dbm")
    min_rate = _require_num(profile, "min_mandatory_rate_mbps")
    if min_rate <= 0:
        raise ValueError(f"min_mandatory_rate_mbps must be > 0, got {min_rate}")

    channels = profile.get("channels")
    if not isinstance(channels, list) or not channels or not all(
        isinstance(c, int) and not isinstance(c, bool) and c > 0 for c in channels
    ):
        raise ValueError("'channels' must be a non-empty list of positive integers")

    dfs_enabled = bool(profile.get("dfs_enabled", False))
    tpc_enabled = bool(profile.get("tpc_enabled", False))
    deployment = str(profile.get("deployment") or "indoor").strip().lower()
    device_class = str(profile.get("device_class_6ghz") or "LPI").strip().upper()

    findings: list[dict[str, Any]] = []

    if band == "2.4GHz":
        if eirp > 20.0:
            _add_finding(
                findings, "ETSI-24-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                eirp, 20.0,
                "2.4 GHz EIRP exceeds ETSI EN 300 328 baseline of 20 dBm (100 mW).",
                "Reduce max TX EIRP to <= 20 dBm (typical enterprise design uses lower power).",
            )
        if width > 20:
            _add_finding(
                findings, "ENT-24-WIDTH", "HIGH", "POLICY_VIOLATION",
                width, 20,
                "2.4 GHz channel width > 20 MHz causes severe overlapping channel interference.",
                "Lock 2.4 GHz channel width to 20 MHz.",
            )
        bad_ch = sorted(set(channels) - CHANNELS_24_NON_OVERLAP)
        if bad_ch:
            _add_finding(
                findings, "ENT-24-CHAN", "HIGH", "POLICY_VIOLATION",
                bad_ch, sorted(CHANNELS_24_NON_OVERLAP),
                "Overlapping 2.4 GHz channel(s) configured instead of 1/6/11 plan.",
                "Restrict 2.4 GHz DCA list to channels [1, 6, 11].",
            )
        min_req = float(policy["min_rate_24_mbps"])
        if min_rate < min_req:
            _add_finding(
                findings, "ENT-24-MINRATE", "MEDIUM", "POLICY_VIOLATION",
                min_rate, min_req,
                "Legacy 802.11b / low mandatory rate wastes airtime on management frames.",
                f"Disable rates below {min_req} Mbps and set minimum mandatory rate >= {min_req} Mbps.",
            )

    elif band == "5GHz":
        max_ent_width = int(policy["max_5ghz_width_mhz"])
        if width > max_ent_width:
            _add_finding(
                findings, "ENT-5-WIDTH", "MEDIUM", "POLICY_VIOLATION",
                width, max_ent_width,
                f"5 GHz channel width ({width} MHz) exceeds enterprise policy cap ({max_ent_width} MHz).",
                f"Set 5 GHz channel width <= {max_ent_width} MHz to preserve channel reuse.",
            )

        min_req = float(policy["min_rate_5_mbps"])
        if min_rate < min_req:
            _add_finding(
                findings, "ENT-5-MINRATE", "MEDIUM", "POLICY_VIOLATION",
                min_rate, min_req,
                f"5 GHz minimum mandatory rate ({min_rate} Mbps) is below policy ({min_req} Mbps).",
                f"Raise minimum mandatory rate to >= {min_req} Mbps.",
            )

        allowed_5 = CHANNELS_5_UNII1 | CHANNELS_5_UNII2 | CHANNELS_5_UNII2E | CHANNELS_5_SRD
        unknown_ch = sorted(set(channels) - allowed_5)
        if unknown_ch:
            _add_finding(
                findings, "ETSI-5-CHAN-UNKNOWN", "CRITICAL", "REGULATORY_VIOLATION",
                unknown_ch, "valid 5 GHz EU channels",
                "Unrecognized 5 GHz channel(s) configured for EU ETSI profile.",
                "Remove unsupported channels from the RF profile DCA list.",
            )

        ch_set = set(channels)
        uses_dfs = bool(ch_set & (CHANNELS_5_UNII2 | CHANNELS_5_UNII2E))
        uses_weather = sorted(ch_set & CHANNELS_5_WEATHER)
        uses_srd = bool(ch_set & CHANNELS_5_SRD)
        uses_unii1 = bool(ch_set & CHANNELS_5_UNII1)
        uses_unii2 = bool(ch_set & CHANNELS_5_UNII2)
        uses_unii2e = bool(ch_set & CHANNELS_5_UNII2E)

        if uses_dfs and not dfs_enabled:
            _add_finding(
                findings, "ETSI-5-DFS", "CRITICAL", "REGULATORY_VIOLATION",
                False, True,
                "DFS channels (52-64 / 100-140) are configured with dfs_enabled=false.",
                "Enable DFS or remove channels 52-140 from the profile.",
            )

        if (uses_unii1 or uses_unii2) and deployment == "outdoor":
            _add_finding(
                findings, "ETSI-5-INDOOR", "CRITICAL", "REGULATORY_VIOLATION",
                deployment, "indoor",
                "UNII-1/2 (5150-5350 MHz) baseline ETSI rules restrict deployment to indoor use.",
                "Use indoor-only mounting or restrict outdoor APs to permitted bands.",
            )

        # Evaluate most restrictive EIRP limit across configured sub-bands.
        if uses_srd and eirp > 14.0:
            _add_finding(
                findings, "ETSI-5-SRD-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                eirp, 14.0,
                "EU SRD channels (149-165) exceed 14 dBm (25 mW) EIRP baseline.",
                "Cap TX EIRP to <= 14 dBm or exclude channels 149-165 in EU profiles.",
            )
        if uses_unii1 and eirp > 23.0:
            _add_finding(
                findings, "ETSI-5-UNII1-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                eirp, 23.0,
                "UNII-1 (36-48) exceeds ETSI 23 dBm (200 mW) EIRP baseline.",
                "Lower max TX EIRP to <= 23 dBm.",
            )
        if uses_unii2:
            lim = 23.0 if tpc_enabled else 20.0
            if eirp > lim:
                _add_finding(
                    findings, "ETSI-5-UNII2-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                    eirp, lim,
                    f"UNII-2 (52-64) exceeds ETSI EIRP limit ({lim} dBm with tpc_enabled={tpc_enabled}).",
                    "Enable TPC or reduce max TX EIRP accordingly.",
                )
        if uses_unii2e:
            lim = 30.0 if tpc_enabled else 27.0
            if eirp > lim:
                _add_finding(
                    findings, "ETSI-5-UNII2E-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                    eirp, lim,
                    f"UNII-2e (100-140) exceeds ETSI EIRP limit ({lim} dBm with tpc_enabled={tpc_enabled}).",
                    "Enable TPC or reduce max TX EIRP accordingly.",
                )

        if uses_weather:
            _add_finding(
                findings, "ETSI-5-WEATHER-CAC", "INFO", "ADVISORY",
                uses_weather, "10-minute CAC awareness",
                "Weather-radar channels (120-128) require extended 10-minute CAC in ETSI regions.",
                "Exclude 120-128 if fast AP recovery is required (e.g., VoIP/warehouse floors).",
            )

    else:  # 6GHz LPI
        if device_class != "LPI":
            _add_finding(
                findings, "ETSI-6-CLASS", "CRITICAL", "REGULATORY_VIOLATION",
                device_class, "LPI",
                "This EU baseline profile permits Low Power Indoor (LPI) operation only.",
                "Set 6 GHz device class to LPI or audit under national AFC/SP/VLP rules.",
            )
        if deployment != "indoor":
            _add_finding(
                findings, "ETSI-6-OUTDOOR", "CRITICAL", "REGULATORY_VIOLATION",
                deployment, "indoor",
                "6 GHz LPI mode is prohibited for outdoor deployments under EU ETSI EN 303 687.",
                "Switch AP deployment to indoor or use approved VLP/national outdoor mode.",
            )
        bad_6 = sorted(set(channels) - CHANNELS_6_LPI)
        if bad_6:
            _add_finding(
                findings, "ETSI-6-CHAN", "CRITICAL", "REGULATORY_VIOLATION",
                bad_6, "5945-6425 MHz LPI channels (1..93 step 4)",
                "Configured 6 GHz channel(s) outside EU LPI 480 MHz lower-6GHz allocation.",
                "Restrict 6 GHz DCA list to EU lower-band channels (1-93).",
            )
        # ETSI 6 GHz LPI: max 23 dBm total EIRP and max 10 dBm/MHz PSD.
        psd_capped_eirp = round(min(23.0, 10.0 + 10.0 * math.log10(width)), 2)
        if eirp > psd_capped_eirp:
            _add_finding(
                findings, "ETSI-6-LPI-EIRP", "CRITICAL", "REGULATORY_VIOLATION",
                eirp, psd_capped_eirp,
                f"6 GHz LPI EIRP ({eirp} dBm) exceeds 23 dBm / 10 dBm/MHz PSD cap ({psd_capped_eirp} dBm at {width} MHz).",
                f"Lower 6 GHz LPI max TX EIRP to <= {psd_capped_eirp} dBm.",
            )
        non_psc = sorted(set(channels) - CHANNELS_6_PSC)
        if non_psc:
            _add_finding(
                findings, "ENT-6-PSC", "INFO", "ADVISORY",
                non_psc, sorted(CHANNELS_6_PSC),
                "Non-PSC 6 GHz primary channels configured; client discovery latency may increase.",
                "Prefer PSC channels [5, 21, 37, 53, 69, 85] for faster scanning.",
            )
        min_req = float(policy["min_rate_6_mbps"])
        if min_rate < min_req:
            _add_finding(
                findings, "ENT-6-MINRATE", "MEDIUM", "POLICY_VIOLATION",
                min_rate, min_req,
                f"6 GHz minimum mandatory rate ({min_rate} Mbps) is below policy ({min_req} Mbps).",
                f"Set 6 GHz minimum mandatory rate >= {min_req} Mbps.",
            )

    has_violation = any(f["category"] in {"REGULATORY_VIOLATION", "POLICY_VIOLATION"} for f in findings)
    has_advisory = any(f["category"] == "ADVISORY" for f in findings)
    status = "NON_COMPLIANT" if has_violation else ("COMPLIANT_WITH_ADVISORIES" if has_advisory else "COMPLIANT")

    return {
        "profile_name": name,
        "band": band,
        "status": status,
        "regulatory_violations": sum(1 for f in findings if f["category"] == "REGULATORY_VIOLATION"),
        "policy_violations": sum(1 for f in findings if f["category"] == "POLICY_VIOLATION"),
        "advisories": sum(1 for f in findings if f["category"] == "ADVISORY"),
        "findings": findings,
    }


def check_rf_profiles(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")
    profiles = payload.get("profiles")
    if not isinstance(profiles, list):
        raise ValueError("payload must contain a 'profiles' list")

    policy = {
        "region": "ETSI_EU",
        "max_5ghz_width_mhz": 40,
        "min_rate_24_mbps": 12.0,
        "min_rate_5_mbps": 12.0,
        "min_rate_6_mbps": 12.0,
    }
    user_pol = payload.get("policy")
    if user_pol is not None:
        if not isinstance(user_pol, dict):
            raise ValueError("'policy' must be a JSON object")
        policy.update(user_pol)

    results = [_audit_profile(p, policy) for p in profiles]
    reg_total = sum(r["regulatory_violations"] for r in results)
    pol_total = sum(r["policy_violations"] for r in results)
    adv_total = sum(r["advisories"] for r in results)
    non_compliant = sum(1 for r in results if r["status"] == "NON_COMPLIANT")

    return {
        "disclaimer": "Educational EU/ETSI baseline model; verify active rules with national telecom regulators before production changes.",
        "policy": policy,
        "summary": {
            "profile_count": len(results),
            "compliant_count": len(results) - non_compliant,
            "non_compliant_count": non_compliant,
            "regulatory_violation_count": reg_total,
            "policy_violation_count": pol_total,
            "advisory_count": adv_total,
        },
        "profiles": results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline EU/ETSI Wi-Fi RF Profile Compliance Auditor")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = check_rf_profiles(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["non_compliant_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
