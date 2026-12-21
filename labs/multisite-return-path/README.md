# Multi-Site Asymmetric Return-Path & Firewall Verifier Lab

> **Simulated evidence (Device tested: 0):** Site Type-5 RIB/FIB entries, firewall HA state-sync definitions, and test flows are synthetic offline fixtures modeling `MSD-EUROFORGE` (`ND-CLUSTER-01`).

## Objective

Verify bidirectional EVPN Type-5 forwarding and stateful firewall path symmetry across `FAB-ALPHA`, `FAB-BETA`, `FAB-GAMMA`, `FW-ALPHA-HA`, and `FW-BETA-HA`:

- **Forward & Reverse LPM Resolution:** Selects the longest-prefix-match (LPM) and BGP best-path (`local_pref`, `as_path_len`, `med`) Type-5 route in both source and destination site VRFs.
- **Asymmetric Stateful Firewall Drop Detection:** Flags flows where forward traffic traverses `ALPHA-BGW` / `FW-ALPHA-HA` while return traffic from `FAB-BETA` exits via `FW-BETA-HA` without cross-site session state sync (`ASYMMETRIC_FIREWALL_DROP`).
- **Missing Reverse Type-5 & Unusable FIB Detection:** Detects absent return Type-5 routes (`MISSING_REVERSE_TYPE5`), non-installed/unreachable reverse FIB entries (`RETURN_PATH_UNUSABLE`), suboptimal symmetric tromboning (`SYMMETRIC_TROMBONE`), and missing or contradictory evidence (`INSUFFICIENT_EVIDENCE`).

## Files

- `verify_return_path.py` — Offline multi-site return-path and stateful firewall symmetry verifier CLI (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge fixture exercising `ASYMMETRIC_FIREWALL_DROP`, `MISSING_REVERSE_TYPE5`, `SYMMETRIC_OK`, and `SYMMETRIC_TROMBONE`
- `test_return_path.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `msd_fabric` | `string` | No | MSD fabric name (default `"MSD-EUROFORGE"`) |
| `ndfc_cluster` | `string` | No | Nexus Dashboard cluster ID (default `"ND-CLUSTER-01"`) |
| `firewalls` | `object[]` | No | Firewall HA clusters (`fw_id`, `site`, `stateful`, `state_sync_peers`) |
| `sites` | `object[]` | Yes | Non-empty array of site objects (`site_id`, `bgw_node`, `bgw_vip`, `vrf_type5_routes`) |
| `flows` | `object[]` | Yes | Non-empty array of bidirectional flow checks |

Each route in `sites[].vrf_type5_routes.<VRF>[]`:

| Field | Type | Description |
| --- | --- | --- |
| `prefix` | `string` | Strict CIDR prefix |
| `next_hop` | `string` | Next-hop IP (BGW VIP or firewall transit IP) |
| `egress_bgw` | `string \| null` | Egress BGW node name |
| `via_firewall` | `string \| null` | Stateful firewall traversed, if any |
| `fib_installed` | `boolean \| null` | Whether route is programmed in FIB |
| `next_hop_reachable` | `boolean \| null` | Whether underlay next-hop is reachable |
| `local_pref` / `as_path_len` / `med` | `integer` | BGP best-path tie-breakers |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-return-path -v
python -B labs/multisite-return-path/verify_return_path.py --input labs/multisite-return-path/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-return-path -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-return-path/verify_return_path.py --input labs/multisite-return-path/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `verify_return_path.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `flows_verified`: `4`
- `FLOW-ERP-SHARED-ASYM-FW`: `ASYMMETRIC_FIREWALL_DROP` (forward via `ALPHA-BGW` -> `FW-ALPHA-HA`, return via `BETA-BGW` -> `FW-BETA-HA` because `10.10.10.0/24` has higher LPM/preference on `FAB-BETA`)
- `FLOW-OTWMS-MISSING-REV-T5`: `MISSING_REVERSE_TYPE5` (`FAB-GAMMA` has no reverse Type-5 route for `10.20.10.10/32`)
- `FLOW-ERP-INTRA-VRF-SYMMETRIC`: `SYMMETRIC_OK`
- `FLOW-SHARED-TROMBONE-WARN`: `SYMMETRIC_TROMBONE` (`WARN`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All flows are `SYMMETRIC_OK` |
| `1` | `WARN` — One or more `SYMMETRIC_TROMBONE` or missing-telemetry `INSUFFICIENT_EVIDENCE` flows without hard drops |
| `2` | `FAIL` or `ERROR` — Any `ASYMMETRIC_FIREWALL_DROP`, `MISSING_REVERSE_TYPE5`, unusable path, contradiction, or malformed input |

## Practical Engineering Interpretation

1. **Longest-Prefix-Match Beats Local-Pref:** Even if `FAB-BETA` receives an aggregate `/16` pointing symmetrically to `FW-ALPHA-HA`, a more-specific `/24` advertised by `FW-BETA-HA` hijacks return traffic and triggers stateful TCP drops.
2. **Always Audit Reverse Type-5 Reachability:** Forward reachability between sites does not prove reverse Type-5 advertisement or FIB installation on the destination BGW/leaf.
