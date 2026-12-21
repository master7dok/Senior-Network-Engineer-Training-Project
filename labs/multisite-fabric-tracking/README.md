# Multi-Site Anycast/vPC BGW Fabric & DCI Tracking Evaluator Lab

> **Simulated evidence (Device tested: 0):** All tracking link states, vPC peer-link states, and route withdrawal evaluations are synthetic offline inputs.

## Objective

Evaluate route withdrawal vs split-brain blackhole risks on EuroForge Anycast/vPC Border Gateways (`ALPHA-BGW-01`, `ALPHA-BGW-02` at `DC-ALPHA` Site `100`):

- **Fabric & DCI Tracking State Machine**: Evaluates `fabric_tracking_up`, `dci_tracking_up`, `peer_bgw_up`, and `dci_advertise_pip`
- **Route Withdrawal vs Silent Blackhole**: Distinguishes clean tracking-triggered Anycast VIP / multisite withdrawal (`WARN`) from unconfigured tracking blackholes (`FAIL`)
- **Split-Brain Detection**: Flags cross-isolated BGW pairs (`BGW-01` fabric-down + `BGW-02` DCI-down), vPC peer-link down split-brain, and asymmetric `peer_bgw_up` / `dci_advertise_pip`
- **Conditional Missing-Config Behavior**: When optional config fields (`fabric_tracking_configured`, `dci_tracking_configured`, `vpc_enabled`, `vpc_peer_link_up`, `delay_restore_sec`) are omitted, escalates to `WARN` on healthy links or `FAIL` when tracking is already down
- **Fail-Closed Core Telemetry**: Missing/`null`/`"unknown"` core tracking booleans emit `INSUFFICIENT_EVIDENCE` (exit code `2`)

## Files

- `evaluate_bgw_tracking.py` — Offline Anycast/vPC BGW tracking evaluator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic `DC-ALPHA` pair demonstrating `ALPHA-BGW-01` fabric-link loss without `fabric_tracking_configured`, `dci_advertise_pip: false`, and missing `delay_restore_sec` on `ALPHA-BGW-02`
- `test_bgw_tracking.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `site_name` | `string` | Yes | Local site name (e.g., `"DC-ALPHA"`) |
| `site_id` | `integer >= 1` | Yes | EVPN Multi-Site site ID (e.g., `100`) |
| `remote_sites` | `array[string]` | No | Remote EuroForge sites (`DC-BETA`, `DR-GAMMA`) |
| `bgws` | `array[object]` | Yes | Non-empty list of BGW objects with required `bgw_name`, `fabric_tracking_up`, `dci_tracking_up`, `peer_bgw_up`, `dci_advertise_pip`, and optional `fabric_tracking_configured`, `dci_tracking_configured`, `vpc_enabled`, `vpc_peer_link_up`, `delay_restore_sec` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/multisite-fabric-tracking -v
python -B labs/multisite-fabric-tracking/evaluate_bgw_tracking.py --input labs/multisite-fabric-tracking/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/multisite-fabric-tracking -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/multisite-fabric-tracking/evaluate_bgw_tracking.py --input labs/multisite-fabric-tracking/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `evaluate_bgw_tracking.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `ALPHA-BGW-01`: `fabric_tracking_up: false` with `fabric_tracking_configured: false` -> `FAILED_TO_WITHDRAW_ANYCAST_VIP` (`FABRIC_ISOLATION_ANYCAST_BLACKHOLE`, `blackhole_risk: "CRITICAL"`) + `TYPE5_ANYCAST_RETURN_BLACKHOLE_RISK` (`dci_advertise_pip: false`)
- `ALPHA-BGW-02`: `config_completeness: "PARTIAL"` (missing `delay_restore_sec`) -> `CONDITIONAL_DELAY_RESTORE_UNVERIFIED` + `DCI_ADVERTISE_PIP_DISABLED`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All BGWs healthy with complete config and `dci_advertise_pip` verified |
| `1` | `WARN` — Clean tracking withdrawal on single-BGW failure, partial optional config on healthy links, or `dci_advertise_pip=false` while healthy |
| `2` | `FAIL`, `INSUFFICIENT_EVIDENCE`, or `ERROR` — Silent blackhole risk, split-brain isolation, unverified tracking during failure, missing core telemetry, or contradictory input |

## Practical Engineering Interpretation

1. **Anycast VIP Without Tracking Is Worse Than Single-BGW Design:** If `ALPHA-BGW-01` loses all internal spine uplinks without `evpn multisite fabric-tracking`, it keeps advertising the shared `DC-ALPHA` Anycast VIP over DCI—blackholing 50% of all ingress traffic from `DC-BETA` and `DR-GAMMA`.
2. **Always Enable `dci-advertise-pip` for Type-5 L3 Isolation:** Advertising per-BGW PIPs for EVPN Type-5 IP prefixes prevents asymmetric L3 return blackholes during partial tracking or vPC peer-link degradation.
