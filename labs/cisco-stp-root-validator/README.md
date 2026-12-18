# Catalyst Spanning Tree Root & Guard Validator Lab

**Campus L2 Loop Prevention & Topology Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent campus-wide Spanning Tree root hijacks, unidirectional L2 bridging loops, and asymmetric traffic hairpins across **Cisco Catalyst Rapid PVST+ / MST** topologies. `validate_stp.py` deterministically computes IEEE 802.1t Bridge IDs (`priority + vlan_id`, MAC tie-breaking), Root Bridge and Secondary Root placement, shortest-path Root Path Costs (`short` 802.1D vs `long` 802.1t), Edge `PortFast + BPDU Guard` compliance, Core/Distribution downlink `Root Guard`, uplink `Loop Guard + UDLD Aggressive`, and cross-switch path-cost asymmetry.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `heapq`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Offline Synthetic Data**: All bridge names (`core-dist-01`, `core-dist-02`, `idf-acc-01`, `idf-acc-02`) and locally-administered MAC addresses (`0200.*`) in `sample_input.json` are synthetic offline lab fixtures.

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_stp.py` | STP Root Bridge & Secondary calculator, Dijkstra cost engine, and PortFast/BPDU Guard/Root Guard/Loop Guard/UDLD/802.1t auditor. |
| `sample_input.json` | 4-bridge VLAN 110 campus STP topology containing tied default priorities (`32768`), rogue access Root takeover, missing guards, and `short`/`long` cost asymmetry. |
| `test_stp_root.py` | `unittest` suite (7 tests) verifying Root/Secondary calculations, access-root detection, 802.1D vs 802.1t mismatches, guard conflicts, invalid priorities, and CLI exit codes. |
| `README.md` | Lab documentation, commands, expected findings, exit codes, deterministic rollback, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the default CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/cisco-stp-root-validator/validate_stp.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/cisco-stp-root-validator/validate_stp.py`.)

2. Output pure JSON or export a Markdown report:
   ```sh
   python3 -B labs/cisco-stp-root-validator/validate_stp.py --format json
   python3 -B labs/cisco-stp-root-validator/validate_stp.py --format md --out /tmp/stp_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/cisco-stp-root-validator/test_stp_root.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- **Elected Root**: `idf-acc-01` (`32878.0200.0000.0099`) — **`CRITICAL` `STP_ROOT_ON_ACCESS_SWITCH`** because all bridges share priority `32768` and `idf-acc-01` holds the lowest MAC!
- **Path-Cost Drift**: `idf-acc-01` uses `short` (`cost=2` on 25G) while `core-dist-01` uses `long` (`cost=800`) -> `PATHCOST_METHOD_MISMATCH` and `ASYMMETRIC_LINK_COST_MISMATCH`.
- **Guard Failures**: `core-dist-01:Po11` missing Root Guard (`DOWNLINK_MISSING_ROOT_GUARD`), `idf-acc-01:Gi1/0/10` missing BPDU Guard (`EDGE_MISSING_BPDU_GUARD`), `idf-acc-02:Gi1/0/12` missing PortFast (`EDGE_MISSING_PORTFAST`), and `idf-acc-02:Po1` running `udld=normal` instead of `aggressive`.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): Root at intended Core/Distribution primary, Secondary at backup core, full Edge/Downlink/Uplink guards, consistent 802.1t `long` costs. |
| `1` | Warning / Degraded (`WARN`): default `32768` priority on intended core, missing edge PortFast, `udld=normal` gap on fiber, or `short` 10G/25G/100G cost collision. |
| `2` | Critical / Invalid (`CRITICAL`): STP Root on Access switch, missing BPDU Guard / Root Guard, `PortFast` on inter-switch trunk, `short`/`long` mismatch, asymmetric link cost, or malformed input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Lower STP Priority or Toggle `pathcost method long` Mid-Day Without Change Window:** Changing STP Root Bridge priority or switching `pathcost method short -> long` triggers global topology reconvergence (TCNs and brief port blocking transitions).

1. **Preconditions before STP remediation:**
   - Capture `show spanning-tree root`, `show spanning-tree summary`, and `show udld` across Core/Distribution and Access switches.
   - Align `spanning-tree pathcost method long` during a scheduled maintenance window before adjusting link weights.
2. **Deterministic Rollback Procedure:**
   - Stage STP priority or guard updates inside `configure terminal revert timer 5` (`confirm` once `show spanning-tree root` verifies deterministic Root `core-dist-01` and zero unintended `root-inconsistent` blocks).

## Practical Assignment (Step-by-Step)

1. Run `validate_stp.py --format json` and verify `bridge_states` (`effective_priority = priority + 110`).
2. Copy `sample_input.json` to a temporary file, set `core-dist-01` `priority: 4096`, `core-dist-02` `priority: 8192`, `idf-acc-01` `pathcost_method: "long"`, `dst_cost: 800`, and enable `rootguard: true` on `core-dist-01:Po11` + `bpduguard: true` on `idf-acc-01:Gi1/0/10`.
3. Re-run `validate_stp.py` to confirm exit code drops to `1` (`WARN` only for `idf-acc-02` PortFast/UDLD), then fix those warnings to reach `HEALTHY` (exit `0`).

## Extension Exercises

1. **Multi-VLAN PVST+ Consistency Audit:** Extend `validate_stp.py` to accept a list of `vlans` (`[10, 20, 110, 120]`) and audit per-VLAN load-sharing Root alignment (even VLANs on `core-02`, odd VLANs on `core-01`) alongside FHRP active gateway placement.
2. **MSTP Region Digest Validator:** Add checks verifying identical `mst_region_name`, `mst_revision`, and `vlan_instance_map` across MSTP peers.
