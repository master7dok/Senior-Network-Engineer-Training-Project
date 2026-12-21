# EVPN ARP Suppression, L2RIB & Type-2 Consistency Auditor Lab

> **Simulated evidence (Device tested: 0):** Local MAC tables, ARP suppression caches, L2RIB entries, Type-2 routes, and SVI Anycast Gateway configs are synthetic offline fixtures.

## Objective

Cross-check all four EVPN MAC/IP control-plane and data-plane tables plus SVI Anycast Gateway parity per L2VNI:

- **Tables Audited:** `local_mac_table`, `arp_suppression_cache` (`suppress-arp`), `l2rib_mac_ip` (`l2route mac-ip`), `remote_bgp_type2`, and `svi_anycast_gateways`.
- **Findings Classified:**
  - `MAC_ONLY_NO_IP` (`WARN`): Remote Type-2 or L2RIB entry carries a MAC without an IP binding, preventing local ARP suppression.
  - `SILENT_HOST_NO_CACHE` (`WARN`): Locally learned host MAC has no ARP suppression cache or L2RIB MAC+IP entry.
  - `STALE_SUPPRESSION_ENTRY` (`FAIL`): ARP suppression cache entry has no backing local MAC or remote Type-2 route (ghost proxy-ARP blackhole).
  - `MAC_IP_MISMATCH` (`FAIL`): Same IP maps to conflicting MACs (or same MAC maps to conflicting same-family IPs) across tables.
  - `ANYCAST_GW_MISMATCH` (`FAIL`): SVI `anycast_gw_mac` or `svi_ip` differs across VTEPs hosting the same VNI.

## Files

- `audit_arp_consistency.py` — Offline EVPN ARP/L2RIB/Type-2 consistency auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 2-VNI fixture exercising all five finding categories alongside clean Cisco/IEEE MAC normalization
- `test_arp_consistency.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EVPN-FABRIC"`) |
| `vnis` | `object[]` | Yes | Non-empty array of per-VNI table snapshots |

Each object in `vnis[]`:

| Field | Type | Description |
| --- | --- | --- |
| `vni` | `integer (1..16777215)` | Unique Layer-2 VNI |
| `local_mac_table` | `object[]` | Local L2 MACs (`{mac, interface?}`) |
| `arp_suppression_cache` | `object[]` | Local ARP suppression cache (`{ip, mac}`) |
| `l2rib_mac_ip` | `object[]` | L2RIB MAC-IP entries (`{mac, ip?}`) |
| `remote_bgp_type2` | `object[]` | Remote BGP EVPN Type-2 routes (`{mac, ip?, next_hop?}`) |
| `svi_anycast_gateways` | `object[]` | Per-VTEP Anycast GW settings (`{vtep, anycast_gw_mac, svi_ip}`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-arp-consistency -v
python -B labs/evpn-arp-consistency/audit_arp_consistency.py --input labs/evpn-arp-consistency/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-arp-consistency -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-arp-consistency/audit_arp_consistency.py --input labs/evpn-arp-consistency/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `audit_arp_consistency.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `VNI 10010`:
  - `SILENT_HOST_NO_CACHE`: `02:00:00:10:00:02` on `Eth1/2` missing from ARP suppression cache and L2RIB
  - `STALE_SUPPRESSION_ENTRY`: `10.10.10.99->02:00:00:10:00:99` has no backing local MAC or remote Type-2 route
  - `MAC_ONLY_NO_IP`: `02:00:00:10:00:33` advertised in remote Type-2 without an IP
  - (Anycast GW MAC `0200.0000.0001` vs `02:00:00:00:00:01` normalizes cleanly with zero false positives)
- `VNI 10020`:
  - `MAC_IP_MISMATCH`: `10.20.20.11` bound to both `02:00:00:20:00:01` and `02:00:00:20:00:55`
  - `ANYCAST_GW_MISMATCH` (`2`): `anycast_gw_mac` and `svi_ip` differ between `192.0.2.11` and `192.0.2.14`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — Full 4-table parity and Anycast GW parity across all VNIs |
| `1` | `WARN` — `MAC_ONLY_NO_IP` or `SILENT_HOST_NO_CACHE` only |
| `2` | `FAIL` or `ERROR` — Any `STALE_SUPPRESSION_ENTRY`, `MAC_IP_MISMATCH`, `ANYCAST_GW_MISMATCH`, or malformed input |

## Practical Engineering Interpretation

1. **ARP Suppression Relies on Type-2 MAC+IP + L2RIB Parity:** If remote leaves only advertise Type-2 MAC-only routes (`MAC_ONLY_NO_IP`) or a local host stays silent (`SILENT_HOST_NO_CACHE`), `suppress-arp` falls back to BUM flooding—and worse, a `STALE_SUPPRESSION_ENTRY` actively answers ARP locally with a dead MAC.
2. **Anycast Gateway Drift Causes Intermittent East-West Drops:** Even a single VTEP with a mismatched `fabric forwarding anycast-gateway-mac` or SVI mask causes hosts behind that leaf to blackhole routed traffic after L2/L3 migration.
