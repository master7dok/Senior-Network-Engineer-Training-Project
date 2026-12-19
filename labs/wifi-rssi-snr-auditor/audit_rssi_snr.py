#!/usr/bin/env python3
"""Wi-Fi RSSI / SNR & Asymmetric Link Margin Auditor.

Offline stdlib-only auditor validating survey/telemetry points for primary
coverage, secondary roaming redundancy, SNR margin, and uplink/downlink link
symmetry.

Note: Default thresholds are example enterprise design targets, NOT universal
RSSI/SNR guarantees; adjust for endpoint antenna gain, floor attenuation, and
application requirements.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from collections import defaultdict
from pathlib import Path
from typing import Any

DEFAULT_PROFILE: dict[str, float] = {
    "primary_min_rssi_dbm": -67.0,
    "secondary_min_rssi_dbm": -70.0,
    "min_snr_db": 25.0,
    "max_link_asymmetry_db": 6.0,
    "min_uplink_rssi_dbm": -72.0,
    "default_noise_floor_dbm": -95.0,
}


def _require_dbm(record: dict[str, Any], key: str, allow_positive: bool = False) -> float:
    val = record.get(key)
    if isinstance(val, bool) or not isinstance(val, (int, float)):
        raise ValueError(f"'{key}' must be numeric")
    fval = float(val)
    if not math.isfinite(fval):
        raise ValueError(f"'{key}' must be finite, got {val}")
    if not allow_positive and fval > 0.0:
        raise ValueError(f"'{key}' must be <= 0 dBm, got {val}")
    return fval


def audit_rssi_snr(payload: dict[str, Any]) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("input payload must be a JSON object")
    measurements = payload.get("measurements")
    if not isinstance(measurements, list):
        raise ValueError("payload must contain a 'measurements' list")

    profile = dict(DEFAULT_PROFILE)
    user_prof = payload.get("profile")
    if user_prof is not None:
        if not isinstance(user_prof, dict):
            raise ValueError("'profile' must be a JSON object")
        for k, v in user_prof.items():
            if k in profile:
                if isinstance(v, bool) or not isinstance(v, (int, float)) or not math.isfinite(float(v)):
                    raise ValueError(f"profile.{k} must be a finite number")
                profile[k] = float(v)

    point_results: list[dict[str, Any]] = []
    zone_agg: dict[str, dict[str, int]] = defaultdict(lambda: defaultdict(int))
    finding_counts: dict[str, int] = defaultdict(int)
    total_findings = 0

    for idx, m in enumerate(measurements):
        if not isinstance(m, dict):
            raise ValueError(f"measurements[{idx}] must be a JSON object")
        point_id = str(m.get("point_id") or "").strip()
        zone = str(m.get("zone") or "UNASSIGNED").strip()
        band = str(m.get("band") or "5GHz").strip()
        if not point_id:
            raise ValueError(f"measurements[{idx}] missing 'point_id'")

        readings = m.get("ap_readings")
        if not isinstance(readings, list) or len(readings) == 0:
            raise ValueError(f"measurements[{idx}] 'ap_readings' must be a non-empty list")

        parsed_readings: list[dict[str, Any]] = []
        for r_idx, r in enumerate(readings):
            if not isinstance(r, dict):
                raise ValueError(f"measurements[{idx}].ap_readings[{r_idx}] must be a JSON object")
            ap_name = str(r.get("ap_name") or "").strip()
            if not ap_name:
                raise ValueError(f"measurements[{idx}].ap_readings[{r_idx}] missing 'ap_name'")
            dl_rssi = _require_dbm(r, "dl_rssi_dbm")
            noise_raw = r.get("noise_floor_dbm", profile["default_noise_floor_dbm"])
            if isinstance(noise_raw, bool) or not isinstance(noise_raw, (int, float)) or not math.isfinite(float(noise_raw)):
                raise ValueError(f"invalid noise_floor_dbm '{noise_raw}'")
            noise_floor = float(noise_raw)
            if noise_floor > 0.0:
                raise ValueError(f"noise_floor_dbm must be <= 0 dBm, got {noise_floor}")

            ul_rssi: float | None = None
            if r.get("ul_rssi_dbm") is not None:
                ul_rssi = _require_dbm(r, "ul_rssi_dbm")

            ap_tx: float | None = None
            client_tx: float | None = None
            if r.get("ap_tx_dbm") is not None:
                ap_tx = _require_dbm(r, "ap_tx_dbm", allow_positive=True)
            if r.get("client_tx_dbm") is not None:
                client_tx = _require_dbm(r, "client_tx_dbm", allow_positive=True)

            parsed_readings.append({
                "ap_name": ap_name,
                "dl_rssi_dbm": dl_rssi,
                "ul_rssi_dbm": ul_rssi,
                "noise_floor_dbm": noise_floor,
                "dl_snr_db": round(dl_rssi - noise_floor, 2),
                "ul_snr_db": round(ul_rssi - noise_floor, 2) if ul_rssi is not None else None,
                "ap_tx_dbm": ap_tx,
                "client_tx_dbm": client_tx,
            })

        parsed_readings.sort(key=lambda x: x["dl_rssi_dbm"], reverse=True)
        primary = parsed_readings[0]
        secondary = parsed_readings[1] if len(parsed_readings) > 1 else None

        flags: list[str] = []
        primary_pass = primary["dl_rssi_dbm"] >= profile["primary_min_rssi_dbm"]
        if not primary_pass:
            flags.append("PRIMARY_COVERAGE_GAP")

        snr_pass = primary["dl_snr_db"] >= profile["min_snr_db"]
        if not snr_pass:
            flags.append("LOW_SNR")

        if secondary is None:
            secondary_pass = False
            flags.append("SECONDARY_COVERAGE_MISSING")
        else:
            secondary_pass = secondary["dl_rssi_dbm"] >= profile["secondary_min_rssi_dbm"]
            if not secondary_pass:
                flags.append("SECONDARY_COVERAGE_GAP")

        link_asymmetry_db: float | None = None
        tx_delta_db: float | None = None
        symmetry_pass = True
        if primary["ul_rssi_dbm"] is not None:
            link_asymmetry_db = round(primary["dl_rssi_dbm"] - primary["ul_rssi_dbm"], 2)
            if primary["ap_tx_dbm"] is not None and primary["client_tx_dbm"] is not None:
                tx_delta_db = round(primary["ap_tx_dbm"] - primary["client_tx_dbm"], 2)
            if abs(link_asymmetry_db) > profile["max_link_asymmetry_db"]:
                flags.append("ASYMMETRIC_LINK_MARGIN")
                symmetry_pass = False
            if primary["ul_rssi_dbm"] < profile["min_uplink_rssi_dbm"] and primary_pass:
                flags.append("UPLINK_STARVED")
                symmetry_pass = False

        for fl in flags:
            finding_counts[fl] += 1
        total_findings += len(flags)

        z = zone_agg[zone]
        z["total"] += 1
        z["primary_pass"] += int(primary_pass)
        z["secondary_pass"] += int(secondary_pass)
        z["snr_pass"] += int(snr_pass)
        z["symmetry_pass"] += int(symmetry_pass)
        z["all_pass"] += int(len(flags) == 0)

        point_results.append({
            "point_id": point_id,
            "zone": zone,
            "band": band,
            "primary": {
                "ap_name": primary["ap_name"],
                "dl_rssi_dbm": primary["dl_rssi_dbm"],
                "ul_rssi_dbm": primary["ul_rssi_dbm"],
                "dl_snr_db": primary["dl_snr_db"],
                "ul_snr_db": primary["ul_snr_db"],
                "link_asymmetry_db": link_asymmetry_db,
                "tx_power_delta_db": tx_delta_db,
            },
            "secondary": (
                {
                    "ap_name": secondary["ap_name"],
                    "dl_rssi_dbm": secondary["dl_rssi_dbm"],
                    "dl_snr_db": secondary["dl_snr_db"],
                }
                if secondary is not None
                else None
            ),
            "status": "PASS" if not flags else "FAIL",
            "flags": flags,
        })

    zone_summary = {
        zone: {
            "point_count": counts["total"],
            "all_pass_pct": round((counts["all_pass"] / counts["total"]) * 100.0, 2),
            "primary_pass_pct": round((counts["primary_pass"] / counts["total"]) * 100.0, 2),
            "secondary_pass_pct": round((counts["secondary_pass"] / counts["total"]) * 100.0, 2),
            "snr_pass_pct": round((counts["snr_pass"] / counts["total"]) * 100.0, 2),
            "symmetry_pass_pct": round((counts["symmetry_pass"] / counts["total"]) * 100.0, 2),
        }
        for zone, counts in sorted(zone_agg.items())
    }

    fail_count = sum(1 for p in point_results if p["status"] == "FAIL")
    return {
        "assumptions": {
            "note": "Thresholds are configurable lab targets; actual cell-edge requirements depend on client device sensitivity and RF environment.",
            "profile": profile,
        },
        "summary": {
            "point_count": len(point_results),
            "pass_count": len(point_results) - fail_count,
            "fail_count": fail_count,
            "total_flags_count": total_findings,
            "flags_breakdown": dict(sorted(finding_counts.items())),
        },
        "zone_summary": zone_summary,
        "points": point_results,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Offline Wi-Fi RSSI/SNR & Asymmetric Link Auditor")
    parser.add_argument("--input", default="sample_input.json", help="Path to input JSON")
    parser.add_argument("--json-out", help="Optional path to write full JSON report")
    args = parser.parse_args(argv)

    try:
        payload = json.loads(Path(args.input).read_text(encoding="utf-8"))
        report = audit_rssi_snr(payload)
        output = json.dumps(report, indent=2)
        if args.json_out:
            Path(args.json_out).write_text(output + "\n", encoding="utf-8")
        print(output)
        return 1 if report["summary"]["fail_count"] > 0 else 0
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    raise SystemExit(main())
