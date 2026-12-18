# Multi-Vendor & Catalyst EtherChannel / LACP Health Analyzer Lab

**Campus & Data Center L2 Aggregation Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate silent bundle blackholes, split-brain Multi-Chassis EtherChannel (MEC) forwarding anomalies, and uneven L2/L3 hash polarization across **Cisco Catalyst IOS-XE** and **Arista EOS** switches. `analyze_etherchannel.py` parses structured JSON inventories or raw IOS-XE CLI output (`show etherchannel summary`, `show lacp neighbor`, `show etherchannel load-balance`) to catch static `mode on` danger, `(s)`/`(I)`/`(D)` member faults, conflicting LACP Partner System IDs, asymmetric SW1/SW2 MEC legs, weak `lacp min-links`, cross-tier `src-dst-ip` polarization, non-power-of-2 RBH skew, and active vs maximum bandwidth loss.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `math`, `pathlib`, `re`, `sys`, `unittest`).
- **Offline Synthetic Data**: Device names (`core-svl-01`, `dist-c9500-02`, `idf-c9300-04`, `dc-leaf-eos-01`) and synthetic Partner System IDs (`0200.*`) are offline lab fixtures.

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_etherchannel.py` | EtherChannel / LACP analyzer supporting JSON and raw IOS-XE CLI fixtures with CLI/JSON/Markdown output. |
| `sample_input.json` | 4-device multi-tier JSON inventory exercising healthy bundles, `(D)`/`min-links`/`src-dst-ip` warnings, and split-brain/`mode on`/`(s)`/`(I)` faults. |
| `sample_cli.txt` | Raw IOS-XE `show etherchannel summary`, `show lacp neighbor`, and `show etherchannel load-balance` capture fixture. |
| `test_etherchannel.py` | `unittest` suite (6+ tests) covering capacity calculations, partner ID conflicts, asymmetric MEC legs, raw CLI parsing, corrupt inputs, and exit codes. |
| `README.md` | Lab manual, commands, expected findings, exit codes, operational guardrails, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the default CLI summary against `sample_input.json` (exits `2` on `CRITICAL` faults):
   ```sh
   python3 -B labs/cisco-etherchannel-analyzer/analyze_etherchannel.py
   ```
   (On Windows with Python 3.15 installed side-by-side, invoke `python3.15 -B labs/cisco-etherchannel-analyzer/analyze_etherchannel.py`.)

2. Analyze raw IOS-XE CLI captures or output JSON/Markdown:
   ```sh
   python3 -B labs/cisco-etherchannel-analyzer/analyze_etherchannel.py labs/cisco-etherchannel-analyzer/sample_cli.txt --format md
   python3 -B labs/cisco-etherchannel-analyzer/analyze_etherchannel.py --format json --out /tmp/ec_report.json
   ```

3. Run the unit test suite:
   ```sh
   PYTHONDONTWRITEBYTECODE=1 python3 -B labs/cisco-etherchannel-analyzer/test_etherchannel.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `core-svl-01 / Po10`: `HEALTHY` (`4/4` 25G bundled = `100/100G`, matching Partner System ID `0200.0010.aaaa`, `src-dst-mixed-ip-port`).
- `dist-c9500-02 / Po20`: `WARN` (`Twe2/0/11` `(D)` down -> `75/100G`, asymmetric `2:1` MEC legs, `lacp min-links 1` on 4-link bundle, non-power-of-2 `3` active members, `src-dst-ip` polarization across distribution/access).
- `idf-c9300-04 / Po30`: `CRITICAL` (`CONFLICTING_PARTNER_SYSTEM_ID` `0200.0030.1111` vs `0200.0030.2222`, `Twe2/1/2` `(s)` suspended, `MEC_SINGLE_LEG_ACTIVE`).
- `idf-c9300-04 / Po40`: `CRITICAL` (`STATIC_MODE_ON_DANGER`, `Gi1/0/48` `(I)` stand-alone).
- `dc-leaf-eos-01 / Po100`: `HEALTHY` (`2/2` 100G bundled = `200/200G`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Healthy (`HEALTHY`): LACP negotiated, `100%` bundled capacity, consistent Partner System ID, symmetric MEC legs, L4-aware hashing. |
| `1` | Warning / Degraded (`WARN`): partial `(D)` member loss above min-links, asymmetric MEC legs, low `lacp min-links`, RBH non-power-of-2 skew, or `src-dst-ip` polarization. |
| `2` | Critical / Invalid (`CRITICAL`): static `mode on`, `(s)` suspended, `(I)` standalone, conflicting Partner System IDs, single-leg MEC outage, Port-Channel down, or invalid input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Flip `mode on` to `mode active` Simultaneously Without Out-of-Band Console or Staging:** Changing channel-group mode on one side while the remote stays `mode on` pushes ports into `(I)` stand-alone or `(s)` suspended, risking spanning-tree loops or trunk drops.

1. **Preconditions before modifying Port-Channels:**
   - Capture `show etherchannel summary`, `show lacp neighbor`, and `show lacp internal` on both peers.
   - Verify redundant uplink paths (`show spanning-tree` / `show ip route`) before removing/re-adding member ports.
2. **Deterministic Rollback Procedure:**
   - Stage changes using `configure terminal revert timer 5` (`confirm` once `show etherchannel summary` shows `(P)` on all members) so any unintended LACP timeout automatically restores pre-change config.

## Practical Assignment (Step-by-Step)

1. Run `analyze_etherchannel.py --format json` and inspect `total_active_gbps` vs `total_max_gbps` and `partner_system_ids`.
2. Resolve the conflicting Partner IDs, `(s)` suspended port, and `mode on` on `idf-c9300-04` in a copied JSON fixture and confirm exit code changes from `2` to `1`.
3. Restore `Twe2/0/11` to `(P)`, raise `Po20` `lacp min-links` to `2`, and switch `load_balance` to `src-dst-mixed-ip-port` to reach `HEALTHY` (exit `0`).

## Extension Exercises

1. **LACP Fast Timer (`lacp rate fast`) Audit:** Add a check warning when critical core/distribution MEC bundles run slow 30s LACP timers (`S`) instead of fast 1s timers (`F`).
2. **VLAN & Trunk Consistency Check:** Extend member attributes with `allowed_vlans` and `native_vlan` to detect per-member VLAN drift before LACP suspension occurs.
