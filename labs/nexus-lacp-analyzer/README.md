# Nexus LACP Port-Channel & Host Bonding Analyzer Lab

> **Simulated evidence (Device tested: 0):** All NX-OS port-channel member flags, host bonding modes, and flow hash distributions are synthetic offline examples.

## Objective

Diagnose L2/L3 port-channel aggregation failures and host-to-Nexus NIC teaming mismatches before they cause silent traffic blackholes or STP loops:

- Interpret NX-OS `show port-channel summary` member flags (`P` bundled, `D` down, `H` hot-standby, `s` suspended, `I` individual fallback, `r` module removed, `w` waiting)
- Detect LACP mode negotiation failures (`active`/`passive`/`on`, `passive`/`passive` deadlock, static `on` vs LACP, and Linux `active-backup` `mode=1` mismatch)
- Enforce `lacp min-links` cutoffs and catch dangerous `(I)` individual fallback (`no lacp suspend-individual`) vs `(s)` suspension
- Highlight non-power-of-2 RBH skew and compute deterministic **illustrative** flow distribution across active `(P)` members

## Files

- `analyze_lacp_bundles.py` — Offline LACP bundle analyzer CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic 4-bundle snapshot (`Po10` healthy, `Po20` 3-link + `src-dst-ip` polarization warning, `Po30` Linux `active-backup` + `(I)` fallback, `Po40` `passive`/`passive` + `(s)` suspended)
- `test_lacp_analyzer.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `device_name` | `string` | No | Switch identifier (default `"NEXUS-SWITCH"`) |
| `port_channels` | `array` | Yes | Non-empty list of port-channel objects |

Each object in `port_channels[]`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `port_channel` | `string` | Yes | Unique port-channel name (e.g. `"Po10"`) |
| `reported_oper_state` | `"UP"` \| `"DOWN"` | No | Optional reported operational state checked against `min_links` |
| `local_mode` | `"active"` \| `"passive"` \| `"on"` | Yes | Nexus channel-group mode |
| `partner_mode` | `"active"` \| `"passive"` \| `"on"` \| `"active-backup"` \| `"802.3ad"` | Yes | Remote switch or host NIC bonding mode |
| `min_links` | `integer >= 1` | No | Configured `lacp min-links` threshold (default `1`) |
| `suspend_individual` | `boolean` | No | NX-OS `lacp suspend-individual` state (default `true`; must be `false` if `(I)` occurs) |
| `hash_algorithm` | `"src-dst-ip-l4port"` \| `"src-dst-ip"` \| `"src-dst-mac"` | No | Illustrative hash tuple selector (default `"src-dst-ip-l4port"`) |
| `members` | `array` | Yes | Non-empty list of `{ "interface", "flag", "speed_gbps" }` |
| `sample_flows` | `array` | No | Optional list of synthetic flows (`src_ip`, `dst_ip`, `proto`, `src_port`, `dst_port`, `mbps`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/nexus-lacp-analyzer -v
python -B labs/nexus-lacp-analyzer/analyze_lacp_bundles.py --input labs/nexus-lacp-analyzer/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-lacp-analyzer -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-lacp-analyzer/analyze_lacp_bundles.py --input labs/nexus-lacp-analyzer/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `analyze_lacp_bundles.py` against `sample_input.json` returns `"status": "CRITICAL"` (exit code `2`) across 4 bundles (`1` healthy, `1` warn, `2` critical):

- `Po10`: `HEALTHY` (`4/4` `(P)` = `100.0 Gbps`, `active`/`active`, L4-aware `src-dst-ip-l4port` hashing spreads 4 flows across active members).
- `Po20`: `WARN` (`3/4` `(P)` = `75.0 Gbps` with `Eth1/8` `(D)`, `NON_POWER_OF_2_RBH_SKEW`, and `ILLUSTRATIVE_FLOW_POLARIZATION` because `src-dst-ip` hashes two flows between the same two IPs onto 1 member).
- `Po30`: `CRITICAL` (`LINUX_ACTIVE_BACKUP_MISMATCH` + `INDIVIDUAL_FALLBACK_I` on `Eth1/9` due to `suspend_individual: false`).
- `Po40`: `CRITICAL` (`PASSIVE_PASSIVE_DEADLOCK`, `BELOW_MIN_LINKS_CUTOFF` `0 < 2`, `MEMBER_SUSPENDED_S`).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `HEALTHY` — All bundles `UP`, LACP negotiated, power-of-2 `(P)` members, `suspend_individual: true`, unpolarized flows |
| `1` | `WARN` — Bundle `UP` above `min_links`, but `(D)` member loss, static `mode on`, non-power-of-2 skew, or flow polarization |
| `2` | `CRITICAL` or `ERROR` — Below `min_links`, `(s)` suspended, `(I)` individual fallback, mode mismatch (`passive`/`passive`, `on`/LACP, Linux `active-backup`), or invalid input |

## Practical Engineering Interpretation

1. **Linux `active-backup` (`mode=1`) vs. Nexus `port-channel`:** Linux `active-backup` does not speak 802.3ad LACP. Configuring `channel-group ... mode active` on the Nexus side with `no lacp suspend-individual` drops one NIC into `(I)` standalone mode; the correct host configuration for LACP is Linux `mode=4` (`802.3ad`), or else remove the Nexus port-channel entirely and use independent `spanning-tree port type edge` access/trunk ports.
2. **Leave `lacp suspend-individual` Enabled in Production:** Only disable `lacp suspend-individual` temporarily on single-switch PXE-boot ports; in multi-switch vPC topologies, `(I)` fallback bypasses vPC loop-prevention invariants.
