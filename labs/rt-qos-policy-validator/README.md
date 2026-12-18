# MQC QoS LLQ 33%, 2P6Q3T/HQoS Alignment, Serialization & WRED/ECN Validator Lab

**Enterprise Campus & WAN Edge QoS Engineering Lab · 35 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent voice jitter, strict-priority starvation, carrier policing drops, and WRED tail-drop inversions across Cisco Catalyst 9000 (`2P6Q3T` hardware queuing) and Catalyst 8000/ASR1000 (`HQoS` WAN shaping) interfaces. `validate_qos_policy.py` enforces the Cisco `<= 33%` strict-priority LLQ ceiling and `<= 100%` bandwidth reservation bounds, verifies DSCP-to-queue separation (`EF` in P1 isolated from bursty `AF41`/`CS4` video in P2, `CS3`/`CS6` protected from `class-default`/`CS1`), validates `HQoS` parent `shape average` alignment against carrier CIR (`Tc <= 10 ms`), computes packet serialization delay (`bits / link_bps`), and audits `WRED` / `ECN` threshold ordering (`AFx1 > AFx2 > AFx3`).

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Synthetic Data**: All policy templates, link rates, and CIR figures in `sample_input.json` are offline engineering models.

## File Manifest

| File | Purpose |
| --- | --- |
| `validate_qos_policy.py` | MQC QoS validator for LLQ `<= 33%`, `2P6Q3T`/`HQoS` queue alignment, serialization delay, and WRED/ECN rules. |
| `sample_input.json` | 3-policy snapshot (`cat9300-2p6q3t-clean`, `cat8300-hqos-wan-warn`, `branch-wan-broken-critical`). |
| `test_qos_policy_validator.py` | `unittest` suite (7 tests) verifying `33.0%` vs `>33%` boundary, `2P6Q3T` queue limits, `HQoS` shaping/Tc, serialization math, WRED inversions, and CLI exit codes. |
| `README.md` | Lab guide, usage commands, expected evidence, exit codes, preconditions, and rollback procedures. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the terminal CLI summary against `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/rt-qos-policy-validator/validate_qos_policy.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/rt-qos-policy-validator/validate_qos_policy.py`.)

2. Render structured JSON or export a Markdown report:
   ```sh
   python3 -B labs/rt-qos-policy-validator/validate_qos_policy.py --format json
   python3 -B labs/rt-qos-policy-validator/validate_qos_policy.py --format md --out /tmp/qos_report.md
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/rt-qos-policy-validator/test_qos_policy_validator.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `cat9300-2p6q3t-clean`: `HEALTHY` (`EF` P1 `15%` + `AF41/CS4` P2 `18%` = `33%` LLQ, `CS6/CS3` in dedicated `10%` control queue, `AF21 > AF22 > AF23` WRED+ECN ordered, `0.0012 ms` `1500B` serialization delay).
- `cat8300-hqos-wan-warn`: `WARN` (parent shaper `95M <= 100M CIR`, yet `Bc=1.9M bits` creates `Tc = 20.0 ms > 10 ms` voice target and `BULK-AF2` disables `ECN`).
- `branch-wan-broken-critical`: `CRITICAL` (`45%` LLQ `> 33%`, `110%` total allocation `> 100%`, `EF` and `AF41` mixed in P1, `CS3`/`CS6` trapped in `class-default` with `CS1`, missing parent shaper on `256k` sub-rate link, `23.4375 ms` `1500B` serialization delay at `512k`, WRED attached to LLQ, and inverted `AF21` vs `AF23` WRED thresholds).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): LLQ `<= 33%`, total bandwidth `<= 100%`, clean DSCP/hardware queue mapping, valid HQoS shaper, and ordered WRED+ECN. |
| `1` | Warning / Degraded (`WARN`): HQoS `Tc > 10 ms`, serialization delay `10–15 ms`, WRED missing ECN, or `< 5%` headroom for `class-default`. |
| `2` | Critical / Invalid (`CRITICAL`): LLQ `> 33%`, bandwidth `> 100%`, `EF` mixed with video or non-priority, `CS3`/`CS6` in default/scavenger, missing HQoS shaper, WRED on LLQ or inverted drop precedence, or invalid JSON. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Attaching or Replacing `service-policy output` on Live WAN/Core Interfaces Can Instantly Drop All Traffic if Class Reservations Exceed Hardware/IOS-XE Budgets:** Always validate policy syntax and verify `show policy-map interface` queue drops BEFORE modifying production WAN links.

1. **Preconditions before applying live MQC QoS edits:**
   - Capture `show policy-map interface <intf>`, `show class-map`, `show platform hardware fed switch active qos queue stats` (on Catalyst 9K), and `copy running-config flash:pre-qos-change.cfg`.
   - Confirm carrier CIR and overhead encapsulation before sizing `shape average` and `Bc` (`Bc = CIR * 0.004` to `0.010` for `4–10 ms` `Tc`).
2. **Deterministic Rollback Procedure:**
   - Apply `service-policy` and `policy-map` modifications inside `configure terminal revert timer 5`.
   - If high-priority `EF` voice drops spike or BGP/OSPF control-plane flaps occur, immediately detach the edited policy (`no service-policy output <name>`) and re-attach the prior policy, or trigger rollback to `flash:pre-qos-change.cfg`.

## Practical Assignment (Step-by-Step)

1. Run `validate_qos_policy.py --format json` and inspect `policy_summaries` (`llq_total_pct`, `mtu_serialization_ms`, `shaper_tc_ms`).
2. Copy `sample_input.json`, remediate `branch-wan-broken-critical` (split `EF` P1 `15%` from `AF41` `15%` bandwidth/P2, move `CS3`/`CS6` out of `class-default`, add parent shaper `240000` with `bc_bits: 2400`, upgrade link speed or lower MTU to satisfy serialization `< 10 ms`, fix WRED thresholds, and trim allocation `<= 100%`).
3. Re-run `validate_qos_policy.py --input <copy.json>` and verify `branch-wan-broken-critical` becomes `HEALTHY` while the overall report drops from exit `2` to `1`.

## Extension Exercises

1. **L2 Overhead Accounting:** Adjust effective HQoS CIR calculation by subtracting Ethernet/VLAN/MPLS/IPsec encapsulation overhead (`18–68` bytes per packet) when computing true `shape average` throughput.
2. **AutoQoS Macro Exporter:** Add a CLI flag (`--emit-iosxe`) that generates clean Catalyst `2P6Q3T` `class-map` and `policy-map` IOS-XE syntax from any validated `HEALTHY` JSON profile.
