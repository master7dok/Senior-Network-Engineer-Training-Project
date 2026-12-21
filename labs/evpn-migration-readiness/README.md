# Brownfield-to-EVPN Migration Readiness Lab

> **Simulated evidence (Device tested: 0):** All prechecks, checkpoint backups, MTU audits, BGP/NVE control-plane flags, and change window records are synthetic offline fixtures.

## Objective

Enforce a fail-closed **9-gate single-fabric brownfield-to-EVPN migration readiness audit** and compute deterministic **abort gates**:

1. `prechecks` — Clean baseline (zero critical alarms, STP disputes, or vPC suspended ports)
2. `checkpoint_backup` — Verified configuration checkpoint/archive on every fabric node
3. `underlay_mtu_9216` — End-to-end underlay MTU >= `9216` bytes
4. `retain_route_target_all` — `retain route-target all` enabled on all Spine route-reflectors
5. `bum_mode_match` — Fabric-wide BUM replication mode parity (`ingress-replication` or `multicast`)
6. `anycast_gw_mac_parity` — Identical `fabric forwarding anycast-gateway-mac` across all leaves
7. `advertise_pip_vpc_borders` — `advertise-pip` enabled on all vPC border leaves
8. `rollback_window` — Approved change window >= minimum duration with tested rollback faster than window
9. `pilot_wave` — Bounded pilot VLAN/leaf blast radius with canary validation defined

Any **missing**, **stale**, **contradictory**, or **failed** gate forces `decision: "NO_GO"` (exit code `2`).

## Files

- `check_evpn_migration.py` — Offline 9-gate migration readiness & abort-gate CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic Wave-1 fixture demonstrating contradictory RR/border flags, BUM mismatch, and stale rollback evidence
- `test_evpn_migration.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric_name` | `string` | No | Fabric/wave identifier |
| `policy` | `object` | No | `max_evidence_age_minutes` (default `60`), `min_rollback_window_minutes` (default `45`), `max_pilot_vlans` (default `5`) |
| `gates` | `object` | Yes | Object containing all 9 readiness gates, each including `evidence_age_minutes` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-migration-readiness -v
python -B labs/evpn-migration-readiness/check_evpn_migration.py --input labs/evpn-migration-readiness/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-migration-readiness -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-migration-readiness/check_evpn_migration.py --input labs/evpn-migration-readiness/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `check_evpn_migration.py` against `sample_input.json` returns `"decision": "NO_GO"` (`"status": "FAIL"`, exit code `2`) with 4 blocking gates:

- `retain_route_target_all`: `CONTRADICTORY_EVIDENCE` (`enabled_on_all_spines=true` contradicts `spine-02: false`)
- `bum_mode_match`: `FAILED_GATE` (`leaf-02a` set to `multicast` instead of `ingress-replication`)
- `advertise_pip_vpc_borders`: `CONTRADICTORY_EVIDENCE` (`border-01b` missing `advertise-pip`)
- `rollback_window`: `STALE_EVIDENCE` (`evidence_age_minutes=95` > `60m` max age)

Also outputs `pre_cutover_blockers` and 4 `runtime_abort_triggers` (`ABORT-RT-01` .. `ABORT-RT-04`).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` (`GO`) — All 9 gates verified with fresh, non-contradictory evidence |
| `2` | `FAIL` (`NO_GO`) or `ERROR` — Any missing, stale, contradictory, or failed gate, or invalid input |

## Practical Engineering Interpretation

1. **Why Contradiction Detection Matters:** Change checklists often tick summary boxes (`enabled_on_all_spines: true`) while raw per-device evidence shows one RR (`spine-02`) or one vPC border (`border-01b`) omitted. Cross-checking summary flags against per-node state catches silent EVPN route-reflector drops and border hair-pinning before cutover.
2. **Enforce Abort Gates Before Touching Traffic:** Pairing `rollback_window` reserve thresholds with deterministic pilot canary abort triggers guarantees engineers roll back cleanly instead of debugging past the point of no return.
