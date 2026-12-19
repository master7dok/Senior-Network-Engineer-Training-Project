# Cisco C9800 & Aruba Central Wireless Inventory Normalizer

**Offline Python 3.11+ stdlib-only multi-vendor normalizer (`Simulated evidence`)**

## Business Problem

Multi-vendor wireless environments expose incompatible schemas: Cisco Catalyst 9800 uses `wtp_name`, dotted MACs (`0200.5e00.1001`), `dot11a`/`dot11-6g`, and `Registered`, while Aruba Central uses `name`, hyphenated MACs (`02-00-5E-00-20-01`), numeric band enums (`0`/`1`/`2`), and `Up`. Downstream CMDBs, KPI dashboards, and migration gates break unless normalized into a single canonical schema.

## Input Schema

JSON object containing `cisco_c9800` and/or `aruba_central`:
- `cisco_c9800`: `access_points[]` (`wtp_name`, `radio_mac`, `site_tag`, `model`, `ap_state`, `radios[]`) and `clients[]` (`client_mac`, `wtp_name`, `wlan_ssid`, `radio_type`, `rssi`, `snr`, `ip_addr`, `vlan`).
- `aruba_central`: `aps[]` (`name`, `macaddr`, `site`, `model`, `status`, `radios[]`) and `clients[]` (`macaddr`, `associated_device_name`, `network`, `band`, `signal_db`, `snr`, `ip_address`, `vlan`).

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-cisco-aruba-normalizer/normalize_cisco_aruba_wifi.py --format json
python3.15 -B labs/wifi-cisco-aruba-normalizer/normalize_cisco_aruba_wifi.py --format md --fail-on-duplicates
python3.15 -B -m unittest discover -s labs/wifi-cisco-aruba-normalizer -v
```

Bundled `sample_input.json` (`Device tested: 0`):
- Outputs schema `v1.0` with **3 APs** (`2` Cisco, `1` Aruba), **6 radios**, **4 clients** (`2.4GHz: 1`, `5GHz: 1`, `6GHz: 2`), `0` duplicate AP MACs.
- Flags duplicate AP MACs across controllers when `--fail-on-duplicates` is set (exit code `2`).

Exit codes: `0` (normalized cleanly), `1` (bad file/schema/invalid MAC), `2` (duplicate AP MAC with `--fail-on-duplicates`).

## Engineering Decisions

- **Canonical formatters**: Standardizes MACs to lowercase colon-delimited (`aa:bb:cc:dd:ee:ff`), bands to `2.4GHz` / `5GHz` / `6GHz` / `UNKNOWN`, and status to `ONLINE` / `OFFLINE` / `UNKNOWN`.
- **Single- or dual-vendor support**: Accepts Cisco-only, Aruba-only, or combined payloads seamlessly during phased migrations.
- **Duplicate detection**: Catches APs accidentally active or double-inventoried on both Cisco and Aruba controllers.

## Known Limitations

- Models core AP/radio/client fields; does not yet normalize mesh neighbors, BLE/IoT radios, or RRM neighbor tables.
- Operates on offline JSON exports (no live RESTCONF or Aruba Central OAuth API calls).

## Portfolio Presentation Guidance

Pair this normalizer with `wifi-client-health-dashboard` and `wifi-ssid-policy-comparator` as the **data-plane ingestion layer** of a vendor-neutral wireless observability and migration pipeline.
