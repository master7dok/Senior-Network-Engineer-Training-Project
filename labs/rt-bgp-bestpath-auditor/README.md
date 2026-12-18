# BGP Policy Hygiene & Cisco Steps 0–13 Best-Path Auditor Lab

**Enterprise Edge & Core Routing Lab · 40 minutes · Offline Python 3.11+ validation**

## Business Objective

Audit enterprise BGP neighbor policies and simulate Cisco IOS-XE **Steps 0–13 Best-Path selection** before production policy rollouts or transit failovers. `audit_bgp_bestpath.py` validates `next-hop-self` hygiene (including the `next-hop-self all` out-of-band RR traffic-tromboning trap), `maximum-prefix` saturation/action modes, GTSM (`ttl-security hops`) vs `ebgp-multihop` mutual exclusion, TCP-AO vs legacy MD5, RFC 8212 inbound/outbound filters, RPKI ROV invalid rejection, next-hop unreachability gates, `RIB-Failure` (`suppress-inactive`), and `always-compare-med` vs `deterministic-med` arrival-order flip hazards.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All router IDs, prefixes, and ASNs in `sample_input.json` use synthetic documentation/private ranges (`192.0.2.x`, `198.51.100.x`, `203.0.113.x`, ASNs `64496–64510`, `65010`).

## File Manifest

| File | Purpose |
| --- | --- |
| `audit_bgp_bestpath.py` | BGP neighbor policy hygiene auditor and Cisco Steps 0–13 best-path engine with CLI/JSON/Markdown output. |
| `sample_input.json` | 3-router snapshot containing `edge-rtr-01` (healthy), `edge-rtr-02` (warnings), and `core-br-03` (critical defects). |
| `test_bgp_bestpath_auditor.py` | `unittest` suite (7 tests) verifying baseline compliance, Steps 0–13 tie-breakers, MED order-inversion flips, hygiene faults, malformed JSON handling, and CLI exit codes. |
| `README.md` | Lab documentation, commands, expected evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the terminal CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py`.)

2. Render structured JSON or export a Markdown report:
   ```sh
   python3 -B labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py --format json
   python3 -B labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py --format md --out /tmp/bgp_bestpath_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-bgp-bestpath-auditor/test_bgp_bestpath_auditor.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `edge-rtr-01`: `HEALTHY` (`next-hop-self`, GTSM `ttl-security hops 1`, TCP-AO, bounded `maximum-prefix`, RFC 8212 filters, RPKI ROV invalid-drop, `deterministic-med` enabled; `203.0.113.0/24` selects `p1` at Step 2 `Highest Local Preference`).
- `edge-rtr-02`: `WARN` (missing GTSM on direct eBGP, legacy MD5 instead of TCP-AO, `warning-only` `maximum-prefix` at `85.0%` threshold, `p_unreach` skipped due to unreachable next-hop, and `RIB-Failure` suppressed via `bgp suppress-inactive`).
- `core-br-03`: `CRITICAL` (missing `next-hop-self` on iBGP edge peer, simultaneous `ebgp-multihop` + `ttl-security` conflict, missing `maximum-prefix`, missing RFC 8212 filters, `RPKI_INVALID_ROUTE_ACCEPTED`, `BGP_NONDETERMINISTIC_MED_ORDER` order flip across `[p_a, p_b, p_c]`, and `BGP_RIB_FAILURE_ADVERTISED_UNINSTALLED`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): all peers meet RFC 8212/GTSM/RPKI hygiene and best-path selection is deterministic without RIB-Failure leaks. |
| `1` | Warning / Degraded (`WARN`): legacy MD5, missing GTSM, near-threshold or `warning-only` `maximum-prefix`, or suppressed `RIB-Failure`. |
| `2` | Critical / Invalid (`CRITICAL`): missing RFC 8212 filters, missing `next-hop-self`, GTSM/multihop conflict, RPKI-invalid acceptance, non-deterministic MED flip, or malformed/unreadable input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Enabling `bgp deterministic-med` or Changing GTSM/TCP-AO Triggers Policy Re-evaluation or Session Reset:** Changing `ttl-security` or TCP-AO parameters immediately tears down the TCP BGP session; enabling `bgp deterministic-med` recomputes the entire BGP table and can shift transit traffic flows.

1. **Preconditions before remediating live IOS-XE BGP peers:**
   - Capture `show ip bgp summary`, `show ip bgp <prefix>`, `show ip bgp neighbors <peer_ip>`, and `copy running-config flash:pre-bgp-audit.cfg`.
   - Confirm active received prefix count (`show ip bgp summary`) is `< 75%` of the target `maximum-prefix` cap before lowering limits.
   - Coordinate TCP-AO keychain names, key IDs, and GTSM `ttl-security hops` values synchronously with the remote peer operator during a maintenance window.
2. **Deterministic Rollback Procedure:**
   - Stage all IOS-XE policy changes under `configure terminal revert timer 5` so loss of management access auto-rolls back within 5 minutes.
   - On unexpected traffic shift after enabling `bgp deterministic-med` or `bgp suppress-inactive`, issue `no bgp deterministic-med` / `no bgp suppress-inactive` followed by `clear ip bgp * soft` (never hard-reset all peers unless recovery stalls).
   - If an eBGP session fails to establish after adding `ttl-security` or TCP-AO, run `configure confirm` abort / rollback `replace flash:pre-bgp-audit.cfg`.

## Practical Assignment (Step-by-Step)

1. Run `audit_bgp_bestpath.py --format json` and inspect `bestpath_decisions` for `core-br-03` (`nondeterministic_med_risk: true`).
2. Copy `sample_input.json`, fix all `CRITICAL` findings on `core-br-03` (`deterministic_med: true`, `rpki_rov_drop_invalid: true`, `suppress_inactive: true`, `ebgp_multihop: false`, `next_hop_self: true`, explicit filters and `maximum_prefix`), and confirm exit code drops from `2` to `1`.
3. Remediate the remaining warnings on `edge-rtr-02` and `core-br-03` to reach `HEALTHY` (exit `0`).

## Extension Exercises

1. **IPv6 Address-Family Extension:** Extend `bestpath_evaluations` validation and neighbor hygiene checks to audit `ipv6 unicast` sessions separately from `ipv4 unicast`.
2. **BGP Add-Path Verification:** Model `additional-paths send/receive` on Route Reflectors to verify that secondary ECMP backup paths remain advertised even when Step 10/11 breaks ties on a single best-path.
