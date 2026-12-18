# IS-IS ISO NET, Wide-Metric, P2P/DIS, Overload-Bit & L2->L1 Leak Checker Lab

**Core IGP & Area Architecture Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent catastrophic IS-IS LSP thrashing, silent blackholes from narrow/wide metric mismatches, stuck adjacencies caused by point-to-point vs broadcast DIS or padded CLNS MTU mismatches, permanent transit blackholing from sticky `set-overload-bit`, and multi-ABR routing loops during L2->L1 route leaking. `check_isis_area_leak.py` audits ISO 10589 NET syntax, System-ID uniqueness, `metric-style wide`, interface network/MTU/level symmetry, overload-bit lifecycle, and RFC 5302 `Up/Down` bit loop prevention.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Offline Synthetic Data**: All IS-IS routers (`p-core-01`, `abr-area10-01`, `l1-edge-faulty`), NETs, and leaked prefixes in `sample_input.json` are synthetic offline lab state.

## File Manifest

| File | Purpose |
| --- | --- |
| `check_isis_area_leak.py` | IS-IS NET/System-ID, wide-metric, P2P/DIS, overload-bit, and L2->L1 Up/Down bit auditor with CLI/JSON/Markdown output. |
| `sample_input.json` | 3-router snapshot exhibiting healthy backbone (`p-core-01`), startup overload + unfiltered leak warnings (`abr-area10-01`), and critical faults (`l1-edge-faulty`). |
| `test_isis_area_leak_checker.py` | `unittest` suite (7 tests) verifying NET/NSEL validation, duplicate System-IDs, P2P vs broadcast DIS, sticky overload, Up/Down loops, and CLI formats. |
| `README.md` | Lab guide, simulated evidence, exit codes, preconditions, and deterministic rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-isis-area-leak-checker/check_isis_area_leak.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-isis-area-leak-checker/check_isis_area_leak.py`.)

2. Export machine-readable JSON or Markdown reports:
   ```sh
   python3 -B labs/rt-isis-area-leak-checker/check_isis_area_leak.py --format json
   python3 -B labs/rt-isis-area-leak-checker/check_isis_area_leak.py --format md --out /tmp/isis_audit.md
   ```

3. Run the unit test suite cleanly:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-isis-area-leak-checker/test_isis_area_leak_checker.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `domain-wide`: `CRITICAL` (`ISIS_METRIC_STYLE_MISMATCH` mixed `['narrow', 'wide']`).
- `abr-area10-01,l1-edge-faulty`: `CRITICAL` (`ISIS_DUPLICATE_SYSTEM_ID` `1002.5500.0011`).
- `l1-edge-faulty`: `CRITICAL` (`ISIS_STICKY_OVERLOAD_BIT_ACTIVE`, `ISIS_P2P_VS_BROADCAST_DIS_MISMATCH`, `ISIS_CLNS_MTU_MISMATCH` `9000` vs `1500`, `ISIS_ADJACENCY_DOWN` `Init`, `ISIS_L2_TO_L1_MISSING_UP_DOWN_BIT`, `ISIS_L2_L1_REDISTRIBUTION_LOOP_DETECTED`, `ISIS_WIDE_METRICS_REQUIRED_FOR_LEAKING`).
- `abr-area10-01`: `WARN` (`ISIS_STARTUP_OVERLOAD_WAIT_ACTIVE`, `ISIS_UNFILTERED_L2_TO_L1_LEAK`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): valid `.00` NETs, unique System-IDs, `metric-style wide`, matching P2P/MTU/levels, no sticky overload, Up/Down bit enforced. |
| `1` | Warning (`WARN`): active `metric-style transition`, transient startup overload timer, non-49 AFI, or unfiltered L2->L1 leak. |
| `2` | Critical / Invalid (`CRITICAL`): malformed NET or NSEL!=`00`, duplicate System-ID, narrow metrics, P2P vs broadcast DIS, CLNS MTU mismatch or `<1497`, sticky overload, missing L2->L1 Up/Down bit, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Change an IS-IS Router's `net` System-ID or Switch `narrow` -> `wide` Directly in One Step:** Modifying a live System-ID tears down every IS-IS adjacency instantly; switching straight from `narrow` to `wide` without an interim `metric-style transition` phase causes immediate route blackholing between migrated and unmigrated peers.

1. **Preconditions before IS-IS remediation:**
   - Capture `show isis neighbors`, `show isis database`, `show clns interface`, `show isis route`, and save `copy running-config flash:pre-isis-baseline.cfg`.
   - When migrating from narrow to wide metrics, deploy `metric-style transition` across ALL routers first, verify dual-TLV propagation, then move to `metric-style wide`.
2. **Deterministic Rollback Procedure:**
   - Restore `metric-style transition` (not abrupt `narrow` alone) if legacy routers lose reachability during wide migration.
   - Remove accidental `set-overload-bit` with `no set-overload-bit` and confirm `OL` flag clears in `show isis database`.
   - Withdraw faulty L2->L1 leaking with `no redistribute isis ip level-2 into level-1` on the offending ABR before re-applying filtered `route-map` policies.

## Practical Assignment

1. Run `check_isis_area_leak.py --format json` and review `router_summaries` and `findings`.
2. Copy `sample_input.json`, remediate `l1-edge-faulty` (`unique System-ID`, `metric-style wide`, `point-to-point`, `clns_mtu: 9000`, `overload_bit_set: false`, `up_down_bit_set: true`, `leaked_back_to_l2: false`, `adjacency_state: Up`) to move from exit `2` to exit `1`.
3. Add a `filter_policy_name` on `abr-area10-01` and finish startup overload wait to reach exit `0`.

## References

- [IOS-XE 17 Configuring IS-IS Routing on Catalyst 9500](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_is_is_routing.html)
- [IOS-XE 17 IS-IS Wide Metrics & Routing Guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html)
- [FRRouting IS-IS (`isisd`) Documentation](https://docs.frrouting.org/en/latest/isisd.html)
- [RFC 5120 — M-ISIS: Multi Topology Routing in IS-IS](https://www.rfc-editor.org/info/rfc5120/)
