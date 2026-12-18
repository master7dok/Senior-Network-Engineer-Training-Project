# Dual/Multi-ASBR Mutual Redistribution Loop & AD Inversion Detector Lab

**Enterprise Core & WAN Redistribution Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent catastrophic routing feedback loops and suboptimal Administrative Distance (AD) detours across multi-ASBR mutual redistribution boundaries (`EIGRP 90/170 <-> OSPF 110`, `BGP 20/200`). `detect_redist_loops.py` builds a directional redistribution graph, detects protocol cycles, simulates both steady-state and `N-1` primary-ASBR failover scenarios, verifies closed cross-ASBR `route-map` tag-deny barriers, audits `distance ospf external` and `summary-metric` overrides, and catches IOS-XE `subnets` / `default-metric` omissions and `bgp redistribute-internal` traps.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All ASBR router IDs and prefixes in `sample_input.json` use synthetic RFC 5737 / RFC 1918 ranges (`192.0.2.x`, `198.51.100.x`, `10.x`).

## File Manifest

| File | Purpose |
| --- | --- |
| `detect_redist_loops.py` | Redistribution cycle analyzer, AD inversion simulator (steady-state & N-1 failure), and tag-barrier validator. |
| `sample_input.json` | 3-topology snapshot (`dual-asbr-clean-tagged`, `dual-asbr-suboptimal-ad-warn`, `dual-asbr-loop-critical`). |
| `test_redist_loop_detector.py` | `unittest` suite (7 tests) verifying loop detection, N-1 AD inversions, iBGP/OSPF traps, tag mismatches, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the terminal CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-redist-loop-detector/detect_redist_loops.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-redist-loop-detector/detect_redist_loops.py`.)

2. Render structured JSON or export a Markdown report:
   ```sh
   python3 -B labs/rt-redist-loop-detector/detect_redist_loops.py --format json
   python3 -B labs/rt-redist-loop-detector/detect_redist_loops.py --format md --out /tmp/redist_loop_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-redist-loop-detector/test_redist_loop_detector.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `dual-asbr-clean-tagged`: `HEALTHY` (bidirectional tags `90`/`110` denied consistently on both ASBRs; `distance ospf external 175` exceeds `EIGRP External 170`, guaranteeing `LOOP_FREE` steady-state and `N-1` failover).
- `dual-asbr-suboptimal-ad-warn`: `WARN` (tag-deny barrier blocks re-injection loop, yet default `OSPF 110 < EIGRP External 170` causes `SUBOPTIMAL_AD_DETOUR` for `10.20.50.0/24`).
- `dual-asbr-loop-critical`: `CRITICAL` (missing `route-map` on `dc-asbr-21`, tag mismatch `999` vs `90` on `dc-asbr-22`, `REDIST_AD_INVERSION_LOOP_ON_FAILURE` and `REDIST_STEADY_STATE_AD_INVERSION_LOOP`, missing `default-metric` in EIGRP, missing `subnets` in OSPF, and `bgp redistribute-internal` enabled).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): closed tag-deny barriers across all ASBR cycles and loop-free AD precedence. |
| `1` | Warning / Degraded (`WARN`): suboptimal AD inversion mitigated by tags, asymmetric AD overrides, or `null0_ad: 255`. |
| `2` | Critical / Invalid (`CRITICAL`): missing route-map/tag-deny, tag mismatch across ASBRs, AD inversion loop, missing `subnets`/`default-metric`, `bgp redistribute-internal`, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Modifying Mutual Redistribution `route-map` Rules or `distance` Overrides Can Trigger Transient Routing Blackholes or Feedback Loops:** Never remove an existing tag-deny clause on one ASBR while the peer ASBR is actively redistributing routes; apply defensive tags BEFORE activating mutual redistribution.

1. **Preconditions before altering live IOS-XE redistribution:**
   - Capture `show ip route`, `show ip ospf database external`, `show ip eigrp topology`, `show route-map`, and `copy running-config flash:pre-redist-change.cfg`.
   - Apply outbound `set tag` and inbound `deny` tag-matching route-maps first, then validate `show ip route <prefix>` tag stamps on peer ASBRs before raising/lowering `distance ospf external`.
   - Apply `distance ospf external 175` symmetrically on ALL ASBRs in the redistribution boundary.
2. **Deterministic Rollback Procedure:**
   - Stage changes with `configure terminal revert timer 5`.
   - If feedback oscillation (`%ROUTING-` / high CPU / traceroute TTL-expiration loop) appears after change, issue `no redistribute <protocol>` on the secondary ASBR first to break the cycle immediately, or let `revert timer` restore the pre-change baseline (`configure replace flash:pre-redist-change.cfg`).

## Practical Assignment (Step-by-Step)

1. Run `detect_redist_loops.py --format json` and examine `prefix_simulations` across all three topologies.
2. Copy `sample_input.json`, attach symmetric `RM-O2E` / `RM-E2O` route-maps (`90`/`110`), enable `subnets_keyword: true` and `seed_metric_configured: true`, disable `bgp_redistribute_internal`, and set `ad_overrides: {"ospf_external": 175}` on `dc-asbr-21` and `dc-asbr-22`.
3. Re-run `detect_redist_loops.py --input <copy.json>` and verify `dual-asbr-loop-critical` becomes `HEALTHY` (overall exit drops to `1` due to `dual-asbr-suboptimal-ad-warn`).

## Extension Exercises

1. **Tri-Protocol Transit Triangle:** Add a third protocol (`isis`, AD `115`) between two ASBRs (`EIGRP <-> OSPF <-> ISIS <-> EIGRP`) and verify multi-hop tag-list propagation (`deny_tags` listing both upstream domain tags).
2. **Redistribute Metric Type (`E1` vs `E2`):** Model OSPF `metric-type 1` vs `metric-type 2` external route preference when an ASBR learns identical tagged routes across dual redistribution points.
