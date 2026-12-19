#!/usr/bin/env python3
"""Offline Cisco Catalyst 9800 & Aruba Central Wireless Normalizer.

Normalizes synthetic Cisco C9800 and HPE Aruba Central AP, radio, and client
JSON payloads into one unified canonical schema with normalized MACs, canonical
band labels (2.4GHz/5GHz/6GHz), status normalization, and duplicate AP MAC
protection. Pure Python stdlib only; zero network calls.
"""

from __future__ import annotations

import argparse
from collections import Counter
from dataclasses import asdict, dataclass
import json
from pathlib import Path
import re
import sys
from typing import Any

DEFAULT_SAMPLE = Path(__file__).with_name("sample_input.json")
MAC_RE = re.compile(r"^[0-9a-fA-F]{2}([:\-.]?[0-9a-fA-F]{2}){5}$|^[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}$")


@dataclass(frozen=True)
class CanonicalRadio:
    band: str  # 2.4GHz | 5GHz | 6GHz | UNKNOWN
    channel: int | None
    width_mhz: int | None
    tx_power_dbm: float | None
    utilization_pct: float | None
    state: str  # UP | DOWN | UNKNOWN


@dataclass(frozen=True)
class CanonicalClient:
    client_mac: str
    ap_name: str
    site_id: str
    vendor: str
    ssid: str
    band: str
    rssi_dbm: int | None
    snr_db: int | None
    ip_address: str | None
    vlan_id: int | None


@dataclass(frozen=True)
class CanonicalAp:
    vendor: str
    platform: str
    ap_name: str
    ap_mac: str
    serial: str
    model: str
    site_id: str
    ip_address: str | None
    software_version: str
    status: str  # ONLINE | OFFLINE | UNKNOWN
    radios: list[CanonicalRadio]


def normalize_mac(value: Any, ctx: str) -> str:
    if not isinstance(value, str) or not MAC_RE.match(value.strip()):
        raise ValueError(f"{ctx}: invalid MAC address {value!r}")
    hex_only = re.sub(r"[^0-9a-fA-F]", "", value).lower()
    return ":".join(hex_only[i : i + 2] for i in range(0, 12, 2))


def normalize_band(value: Any) -> str:
    if value is None:
        return "UNKNOWN"
    s = str(value).strip().lower()
    if any(tok in s for tok in ("2.4", "24", "802.11b", "802.11g", "dot11bg", "band-2-4")):
        return "2.4GHz"
    if any(tok in s for tok in ("6ghz", "6g", "6.0", "dot11-6g", "6", "band-6")):
        if "2.4" not in s and "5" not in s:
            return "6GHz"
    if any(tok in s for tok in ("5ghz", "5g", "802.11a", "dot11a", "5", "band-5")):
        return "5GHz"
    return "UNKNOWN"


def normalize_status(value: Any) -> str:
    if value is None:
        return "UNKNOWN"
    s = str(value).strip().lower()
    if s in ("registered", "up", "online", "connected", "active"):
        return "ONLINE"
    if s in ("unregistered", "down", "offline", "disconnected", "inactive"):
        return "OFFLINE"
    return "UNKNOWN"


def _opt_float(val: Any) -> float | None:
    if val is None or isinstance(val, bool):
        return None
    if isinstance(val, (int, float)):
        return round(float(val), 2)
    return None


def _opt_int(val: Any) -> int | None:
    if val is None or isinstance(val, bool):
        return None
    if isinstance(val, int):
        return val
    if isinstance(val, float) and val.is_integer():
        return int(val)
    return None


def _normalize_cisco(block: dict[str, Any]) -> tuple[list[CanonicalAp], list[CanonicalClient]]:
    aps: list[CanonicalAp] = []
    clients: list[CanonicalClient] = []
    ap_site_lookup: dict[str, str] = {}

    raw_aps = block.get("access_points", [])
    if not isinstance(raw_aps, list):
        raise ValueError("cisco_c9800.access_points must be a list")
    for idx, item in enumerate(raw_aps):
        if not isinstance(item, dict):
            raise ValueError(f"cisco_c9800.access_points[{idx}] must be an object")
        name = str(item.get("wtp_name") or "").strip()
        if not name:
            raise ValueError(f"cisco_c9800.access_points[{idx}].wtp_name is required")
        mac = normalize_mac(item.get("radio_mac") or item.get("eth_mac"), f"cisco_c9800.access_points[{idx}].radio_mac")
        site_id = str(item.get("site_tag") or "UNASSIGNED").strip().upper()
        ap_site_lookup[name] = site_id

        radios: list[CanonicalRadio] = []
        for r in item.get("radios", []):
            if not isinstance(r, dict):
                continue
            radios.append(
                CanonicalRadio(
                    band=normalize_band(r.get("radio_type")),
                    channel=_opt_int(r.get("channel_num")),
                    width_mhz=_opt_int(r.get("channel_width_mhz")),
                    tx_power_dbm=_opt_float(r.get("tx_power_dbm")),
                    utilization_pct=_opt_float(r.get("channel_util_pct")),
                    state="UP" if str(r.get("oper_state", "")).lower() in ("up", "enabled", "active") else ("DOWN" if str(r.get("oper_state", "")).lower() in ("down", "disabled") else "UNKNOWN"),
                )
            )
        aps.append(
            CanonicalAp(
                vendor="cisco",
                platform="catalyst-9800",
                ap_name=name,
                ap_mac=mac,
                serial=str(item.get("serial_number") or "UNKNOWN").strip(),
                model=str(item.get("model") or "UNKNOWN").strip(),
                site_id=site_id,
                ip_address=str(item["capwap_ip"]).strip() if item.get("capwap_ip") else None,
                software_version=str(item.get("iosxe_version") or "UNKNOWN").strip(),
                status=normalize_status(item.get("ap_state")),
                radios=radios,
            )
        )

    raw_clients = block.get("clients", [])
    if not isinstance(raw_clients, list):
        raise ValueError("cisco_c9800.clients must be a list")
    for idx, c in enumerate(raw_clients):
        if not isinstance(c, dict):
            raise ValueError(f"cisco_c9800.clients[{idx}] must be an object")
        ap_name = str(c.get("wtp_name") or "UNKNOWN").strip()
        clients.append(
            CanonicalClient(
                client_mac=normalize_mac(c.get("client_mac"), f"cisco_c9800.clients[{idx}].client_mac"),
                ap_name=ap_name,
                site_id=str(c.get("site_tag") or ap_site_lookup.get(ap_name, "UNASSIGNED")).strip().upper(),
                vendor="cisco",
                ssid=str(c.get("wlan_ssid") or "UNKNOWN").strip(),
                band=normalize_band(c.get("radio_type")),
                rssi_dbm=_opt_int(c.get("rssi")),
                snr_db=_opt_int(c.get("snr")),
                ip_address=str(c["ip_addr"]).strip() if c.get("ip_addr") else None,
                vlan_id=_opt_int(c.get("vlan")),
            )
        )
    return aps, clients


def _normalize_aruba(block: dict[str, Any]) -> tuple[list[CanonicalAp], list[CanonicalClient]]:
    aps: list[CanonicalAp] = []
    clients: list[CanonicalClient] = []
    ap_site_lookup: dict[str, str] = {}

    raw_aps = block.get("aps", [])
    if not isinstance(raw_aps, list):
        raise ValueError("aruba_central.aps must be a list")
    for idx, item in enumerate(raw_aps):
        if not isinstance(item, dict):
            raise ValueError(f"aruba_central.aps[{idx}] must be an object")
        name = str(item.get("name") or "").strip()
        if not name:
            raise ValueError(f"aruba_central.aps[{idx}].name is required")
        mac = normalize_mac(item.get("macaddr"), f"aruba_central.aps[{idx}].macaddr")
        site_id = str(item.get("site") or "UNASSIGNED").strip().upper()
        ap_site_lookup[name] = site_id

        radios: list[CanonicalRadio] = []
        for r in item.get("radios", []):
            if not isinstance(r, dict):
                continue
            raw_band = r.get("band")
            band = "2.4GHz" if raw_band == 0 else ("5GHz" if raw_band == 1 else ("6GHz" if raw_band == 2 else normalize_band(raw_band)))
            radios.append(
                CanonicalRadio(
                    band=band,
                    channel=_opt_int(r.get("channel")),
                    width_mhz=_opt_int(r.get("radio_width")),
                    tx_power_dbm=_opt_float(r.get("tx_power")),
                    utilization_pct=_opt_float(r.get("utilization")),
                    state="UP" if str(r.get("status", "")).lower() in ("up", "active", "enabled") else ("DOWN" if str(r.get("status", "")).lower() in ("down", "disabled") else "UNKNOWN"),
                )
            )
        aps.append(
            CanonicalAp(
                vendor="aruba",
                platform="aruba-central-aos10",
                ap_name=name,
                ap_mac=mac,
                serial=str(item.get("serial") or "UNKNOWN").strip(),
                model=str(item.get("model") or "UNKNOWN").strip(),
                site_id=site_id,
                ip_address=str(item["ip_address"]).strip() if item.get("ip_address") else None,
                software_version=str(item.get("firmware_version") or "UNKNOWN").strip(),
                status=normalize_status(item.get("status")),
                radios=radios,
            )
        )

    raw_clients = block.get("clients", [])
    if not isinstance(raw_clients, list):
        raise ValueError("aruba_central.clients must be a list")
    for idx, c in enumerate(raw_clients):
        if not isinstance(c, dict):
            raise ValueError(f"aruba_central.clients[{idx}] must be an object")
        ap_name = str(c.get("associated_device_name") or "UNKNOWN").strip()
        clients.append(
            CanonicalClient(
                client_mac=normalize_mac(c.get("macaddr"), f"aruba_central.clients[{idx}].macaddr"),
                ap_name=ap_name,
                site_id=str(c.get("site") or ap_site_lookup.get(ap_name, "UNASSIGNED")).strip().upper(),
                vendor="aruba",
                ssid=str(c.get("network") or "UNKNOWN").strip(),
                band=normalize_band(c.get("band")),
                rssi_dbm=_opt_int(c.get("signal_db")),
                snr_db=_opt_int(c.get("snr")),
                ip_address=str(c["ip_address"]).strip() if c.get("ip_address") else None,
                vlan_id=_opt_int(c.get("vlan")),
            )
        )
    return aps, clients


def normalize_inventory(payload: Any) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValueError("Input JSON root must be an object")

    has_cisco = "cisco_c9800" in payload
    has_aruba = "aruba_central" in payload
    if not has_cisco and not has_aruba:
        raise ValueError("Input must include 'cisco_c9800' and/or 'aruba_central' sections")

    all_aps: list[CanonicalAp] = []
    all_clients: list[CanonicalClient] = []

    if has_cisco:
        if not isinstance(payload["cisco_c9800"], dict):
            raise ValueError("'cisco_c9800' must be an object")
        c_aps, c_clients = _normalize_cisco(payload["cisco_c9800"])
        all_aps.extend(c_aps)
        all_clients.extend(c_clients)

    if has_aruba:
        if not isinstance(payload["aruba_central"], dict):
            raise ValueError("'aruba_central' must be an object")
        a_aps, a_clients = _normalize_aruba(payload["aruba_central"])
        all_aps.extend(a_aps)
        all_clients.extend(a_clients)

    if not all_aps:
        raise ValueError("No AP records found in input")

    # Duplicate AP MAC check across vendors
    mac_counts = Counter(ap.ap_mac for ap in all_aps)
    duplicate_macs = sorted(mac for mac, cnt in mac_counts.items() if cnt > 1)

    vendor_ap_counts = Counter(ap.vendor for ap in all_aps)
    site_ap_counts = Counter(ap.site_id for ap in all_aps)
    status_counts = Counter(ap.status for ap in all_aps)
    band_client_counts = Counter(c.band for c in all_clients)

    return {
        "schema_version": "1.0",
        "evidence_label": "Simulated evidence (synthetic multi-vendor export; Device tested: 0)",
        "summary": {
            "total_aps": len(all_aps),
            "total_radios": sum(len(ap.radios) for ap in all_aps),
            "total_clients": len(all_clients),
            "aps_by_vendor": dict(sorted(vendor_ap_counts.items())),
            "aps_by_site": dict(sorted(site_ap_counts.items())),
            "aps_by_status": dict(sorted(status_counts.items())),
            "clients_by_band": dict(sorted(band_client_counts.items())),
            "duplicate_ap_macs": duplicate_macs,
        },
        "access_points": [asdict(ap) for ap in sorted(all_aps, key=lambda a: (a.site_id, a.vendor, a.ap_name))],
        "clients": [asdict(c) for c in sorted(all_clients, key=lambda c: (c.site_id, c.vendor, c.client_mac))],
    }


def render_markdown(report: dict[str, Any]) -> str:
    s = report["summary"]
    lines = [
        "# Normalized Multi-Vendor Wi-Fi Inventory (Cisco C9800 + Aruba Central)",
        "",
        f"> **{report['evidence_label']}** | Schema: `{report['schema_version']}`",
        "",
        f"- Total APs: **{s['total_aps']}** | Radios: **{s['total_radios']}** | Clients: **{s['total_clients']}**",
        f"- By vendor: `{json.dumps(s['aps_by_vendor'])}`",
        f"- By status: `{json.dumps(s['aps_by_status'])}`",
        f"- Clients by band: `{json.dumps(s['clients_by_band'])}`",
        f"- Duplicate AP MACs: `{s['duplicate_ap_macs']}`",
        "",
        "| Site | Vendor | AP Name | AP MAC | Model | Status | Radios |",
        "| --- | --- | --- | --- | --- | --- | ---: |",
    ]
    for ap in report["access_points"]:
        lines.append(
            f"| `{ap['site_id']}` | `{ap['vendor']}` | `{ap['ap_name']}` | `{ap['ap_mac']}` "
            f"| `{ap['model']}` | **{ap['status']}** | {len(ap['radios'])} |"
        )
    return "\n".join(lines) + "\n"


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Normalize Cisco C9800 & Aruba Central Wi-Fi JSON payloads.")
    parser.add_argument("--input", type=Path, default=DEFAULT_SAMPLE)
    parser.add_argument("--format", choices=("json", "md"), default="json")
    parser.add_argument("--fail-on-duplicates", action="store_true")
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args(argv)

    try:
        payload = json.loads(args.input.read_text(encoding="utf-8"))
        report = normalize_inventory(payload)
    except (OSError, json.JSONDecodeError, ValueError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    rendered = json.dumps(report, indent=2) + "\n" if args.format == "json" else render_markdown(report)
    if args.out is not None:
        args.out.write_text(rendered, encoding="utf-8")
    else:
        print(rendered, end="")

    if args.fail_on_duplicates and report["summary"]["duplicate_ap_macs"]:
        return 2
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
