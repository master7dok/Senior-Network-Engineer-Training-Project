# OSPF LSDB Dijkstra SPF, Cost Compression & Forwarding Address Analyzer Lab

**Enterprise IGP Core Routing Lab · 40 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent OSPF forwarding inversions, stuck `EXSTART` adjacencies, hidden Area 0 splits, and silent Type-5/Type-7 external route blackholes across IOS-XE core networks. `analyze_ospf_lsdb.py` constructs the active OSPF adjacency graph, runs deterministic Dijkstra SPF against both configured and target `auto-cost reference-bandwidth` (`100000` Mbps) models, verifies Area 0 continuity and virtual-link transit rules, detects MTU/`mtu-ignore`, network-type (`broadcast` vs `point-to-point`), and timer/area-type mismatches, and resolves Type-5/Type-7 Forwarding Addresses (`FA`) against intra/inter-area OSPF LSDB prefixes.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `heapq`, `ipaddress`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All router IDs and prefixes in `sample_input.json` are synthetic RFC 5737 / RFC 1918 lab values (`192.0.2.x`, `198.51.100.x`, `203.0.113.x`, `10.x`).

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_ospf_lsdb.py` | OSPF LSDB validator, Dijkstra SPF solver, Area 0 partition detector, and FA reachability analyzer. |
| `sample_input.json` | 3-domain snapshot (`ospf-core-clean`, `ospf-campus-warn`, `ospf-broken-critical`). |
| `test_ospf_lsdb_analyzer.py` | `unittest` suite (7 tests) verifying SPF path math, cost-compression inversions, EXSTART/network-type faults, FA resolution, and CLI exit codes. |
| `README.md` | Lab guide, usage commands, expected output, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the terminal CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-ospf-lsdb-analyzer/analyze_ospf_lsdb.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-ospf-lsdb-analyzer/analyze_ospf_lsdb.py`.)

2. Render structured JSON or export a Markdown report:
   ```sh
   python3 -B labs/rt-ospf-lsdb-analyzer/analyze_ospf_lsdb.py --format json
   python3 -B labs/rt-ospf-lsdb-analyzer/analyze_ospf_lsdb.py --format md --out /tmp/ospf_lsdb_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-ospf-lsdb-analyzer/test_ospf_lsdb_analyzer.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `ospf-core-clean`: `HEALTHY` (`reference-bandwidth 100000`, `100G + 10G` path `192.0.2.1 -> 192.0.2.2 -> 192.0.2.3` cost `11` cleanly beats `1G` backup cost `100`; Type-7 FA `10.10.10.4` resolves via intra-area `10.10.10.0/24`).
- `ospf-campus-warn`: `WARN` (`ref-bw 100` cost compression warning, `ip ospf mtu-ignore` masking `1500` vs `9000` MTU mismatch, and P2P Ethernet interface running `broadcast` DR election).
- `ospf-broken-critical`: `CRITICAL` (`OSPF_COST_COMPRESSION_SUBOPTIMAL_PATH` choosing `1G` over `100G+10G`, `OSPF_MTU_MISMATCH_EXSTART` + `OSPF_NETWORK_TYPE_MISMATCH` isolating `192.0.2.24` and partitioning Area 0, `OSPF_VLINK_INVALID_TRANSIT_AREA` over stub area `0.0.0.20`, and `OSPF_UNREACHABLE_FORWARDING_ADDRESS` for Type-5 `203.0.113.0/24` FA `10.99.99.254`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): contiguous Area 0, aligned reference-bandwidth, clean MTU/network-types, and reachable FAs. |
| `1` | Warning / Degraded (`WARN`): `mtu-ignore` masking mismatched MTUs, `broadcast` on P2P subnets, or un-inverted cost compression. |
| `2` | Critical / Invalid (`CRITICAL`): Area 0 partition, EXSTART MTU or network-type mismatch, SPF path inversion, unreachable FA, or corrupt/invalid JSON input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Changing `auto-cost reference-bandwidth`, `ip ospf network`, or `ip mtu` Immediately Triggers SPF Recalculation or Drops Neighbor Adjacencies:** Changing `ip ospf network point-to-point` or `ip mtu` resets the OSPF neighbor to `DOWN` until both sides match; changing `reference-bandwidth` on only a subset of routers causes transient microloops.

1. **Preconditions before remediating live OSPF routers:**
   - Capture `show ip ospf neighbor`, `show ip ospf database router`, `show ip ospf database external`, and `copy running-config flash:pre-ospf-change.cfg`.
   - Confirm secondary/redundant paths exist before changing `ip ospf network` or `ip mtu` on live interfaces.
   - Stage `auto-cost reference-bandwidth 100000` across ALL routers in the OSPF domain within the same change window (starting from edge/leaf toward core or during traffic-drained window).
2. **Deterministic Rollback Procedure:**
   - Execute interface-level `ip mtu` or `ip ospf network` changes under `configure terminal revert timer 5`.
   - If adjacency fails to re-establish (`EXSTART` / `INIT`), revert immediately (`no ip ospf network point-to-point` or restore original `ip mtu`), or let the revert timer roll back automatically.
   - To undo `auto-cost reference-bandwidth`, re-apply the prior reference bandwidth (`default auto-cost reference-bandwidth` for `100` Mbps) identically across every modified router.

## Practical Assignment (Step-by-Step)

1. Run `analyze_ospf_lsdb.py --format json` and inspect `spf_results` for `ospf-broken-critical`.
2. Copy `sample_input.json`, fix the MTU (`9198`), network-type (`point-to-point`), `reference_bandwidth_mbps` (`100000`), remove the invalid stub virtual link, and add `10.99.99.0/24` as `intra_area` in `internal_prefixes`.
3. Re-run `analyze_ospf_lsdb.py --input <copy.json>` and observe `ospf-broken-critical` transition to `HEALTHY` while overall report status drops to `WARN` (exit `1`) from `ospf-campus-warn`.

## Extension Exercises

1. **Equal-Cost Multi-Path (ECMP) Tie Auditor:** Extend `_dijkstra()` to return all tied minimum-cost paths and flag unintended ECMP splits across unequal physical link speeds.
2. **LSA Age & MaxAge Storm Check:** Parse LSA `age_seconds` and `sequence_number` fields to alert on LSAs approaching `MaxAge` (`3600s`) or sequence-number wrap risk.
