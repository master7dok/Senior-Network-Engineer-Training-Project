# Multi-Site EVPN Border Gateway (BGW) Health Auditor Lab

> **Simulated evidence (Device tested: 0):** All BGW interface states, tracking counters, BGP EVPN sessions, and VNI lists are synthetic offline snapshots.

## Objective

Run a fail-closed operational health and consistency audit across EuroForge Multi-Site Border Gateways (`ALPHA-BGW-01/02`, `BETA-BGW-01`, `GAMMA-BGW-01`):

- **NVE & Tracking Gates**: Checks `nve_multisite_interface_up`, `dci_tracking_links_up`, and `fabric_tracking_links_up`
- **Control-Plane Parity**: Audits fabric-side and DCI-side BGP EVPN session states and received prefix counts
- **Site Symmetry**: Verifies shared `multisite_loopback_ip` (Anycast VIP), `site_id`, `extended_l2vnis`, `extended_l3vnis`, and `bum_replication_mode`
- **Reload Safety**: Flags aggressive `delay_restore_timer_sec < 60s` that risks premature VIP hijacking
- **Fail-Closed Evidence**: Missing, `null`, or `"unknown"` telemetry emits `INSUFFICIENT_EVIDENCE` (exit code `2`)

## Files

- `check_bgw_health.py` — Offline Multi-Site BGW health auditor CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge snapshot showing a down DCI EVPN session (`ALPHA-BGW-01 <-> GAMMA-BGW-01` in `Active`) and partial DCI tracking link loss
- `test_bgw_health.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric identifier (default `"EUROFORGE-EVPN-MULTISITE"`) |
| `bgws` | `array[object]` | Yes | Non-empty list of BGW snapshots (`bgw_name`, `site_name`, `site_id`, `multisite_loopback_ip`, `pip_ip`, `nve_multisite_interface_up`, `fabric_evpn_peers_*`, `dci_tracking_links_*`, `fabric_tracking_links_*`, `delay_restore_timer_sec`, `bum_replication_mode`, `extended_l2vnis`, `extended_l3vnis`, `dci_evpn_sessions`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-bgw-health -v
python -B labs/multisite-bgw-health/check_bgw_health.py --input labs/multisite-bgw-health/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-bgw-health -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-bgw-health/check_bgw_health.py --input labs/multisite-bgw-health/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `check_bgw_health.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `ALPHA-BGW-01` and `GAMMA-BGW-01`: `DCI_EVPN_SESSION_NOT_ESTABLISHED` (`state: "Active"`) and `DCI_TRACKING_PARTIAL_DEGRADATION` (`1/2` links up)
- `ALPHA-BGW-02` and `BETA-BGW-01`: `PASS`
- Emits targeted NX-OS verification commands (`show nve multisite dci-links`, `show bgp l2vpn evpn neighbors`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All BGW operational gates and cross-site symmetries pass |
| `1` | `WARN` — Partial link/session degradation, zero prefixes on Established session, or low delay-restore timer |
| `2` | `FAIL`, `INSUFFICIENT_EVIDENCE`, or `ERROR` — Down NVE/EVPN/tracking, VIP/VNI/BUM mismatch, missing/`"unknown"` evidence, or contradictory input |

## Practical Engineering Interpretation

1. **Anycast VIP & VNI Asymmetry Causes Silent L2/L3 Drops:** If `ALPHA-BGW-01` extends L2VNI `20020` while `ALPHA-BGW-02` omits it, remote VTEPs still ECMP-hash BUM and unicast traffic to the shared Anycast VIP—dropping 50% of flows at `ALPHA-BGW-02`.
2. **Never Trust `Active` DCI Peers Even If `nve1` Looks Up:** An `Established` underlay/DCI link without an `Established` `l2vpn evpn` peering prevents MAC/IP Type-2 and Type-5 route exchange toward `DR-GAMMA`.
