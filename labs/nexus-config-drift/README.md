# NX-OS Golden Baseline vs Candidate Configuration Drift Detector Lab

> **Simulated evidence (`device_tested=0`):** All golden baselines and switch snapshots in `sample_input.json` are synthetic offline NX-OS fixtures with `<REDACTED>` credential placeholders. Zero SSH/SNMP/NX-API calls are executed.

## Objective

Compare an intended golden NX-OS configuration baseline against candidate Nexus 9000 switch snapshots across 7 operational domains, separating `CRITICAL` vs `WARNING` drift and emitting deterministic NX-OS CLI rollback commands:

1. **`features`**: Required features (`vpc`, `lacp`, `bgp`, `bfd`), forbidden insecure features (`telnetServer`, `http-server`), and unapproved extras.
2. **`vpc_domain`**: Domain ID, `peer-gateway`, `peer-keepalive` VRF, `auto-recovery`, and `delay restore`.
3. **`ntp_servers`**: Golden NTP server parity, `prefer` flag, and unauthorized rogue NTP servers.
4. **`syslog_servers`**: Collector parity, rogue destinations, logging severity downgrades, and `source-interface`.
5. **`snmp_rbac`**: Forbidden SNMPv1/v2c communities, SNMPv3 `auth`/`priv` downgrades, and unauthorized local `network-admin` users.
6. **`interfaces`**: `admin_state`, `mtu`, `mode`, `native_vlan`, `allowed_vlans`, `vpc_id`, and `description`.
7. **`vlans`**: Missing VLANs, `state` (`active` vs `suspend`), VXLAN `vn-segment`, VLAN names, and unexpected VLANs.

## File Manifest

| File | Purpose |
| --- | --- |
| `detect_nxos_drift.py` | Offline NX-OS golden vs candidate drift detector (`json` and `md` outputs). |
| `sample_input.json` | Synthetic golden baseline + 3 switches (`dc1-leaf-01` compliant, `dc1-leaf-02-warn` warning drift, `dc1-leaf-03-crit` critical drift). |
| `test_nxos_drift.py` | 6 `unittest` tests covering positive, negative, contradictory, missing-data, boundary, and CLI cases. |
| `README.md` | Schema guide, CLI instructions, expected output, and engineering interpretation. |

## Input Schema

Top-level JSON object:

- `audit_id` (`string`, optional)
- `golden_baseline` (`object`, required): contains `features`, `vpc_domain`, `ntp_servers`, `syslog_servers`, `snmp_rbac`, `interfaces`, `vlans`.
- `switches` (`list[object]`, required): each switch object has `hostname`, `platform`, and candidate snapshots for the 7 sections.

## Run Commands

### Windows PowerShell

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-config-drift -v
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-config-drift/detect_nxos_drift.py --input labs/nexus-config-drift/sample_input.json --format json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-config-drift -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-config-drift/detect_nxos_drift.py --input labs/nexus-config-drift/sample_input.json --format json
```

## Expected / Documented Output (`Simulated evidence`)

Running against `sample_input.json` returns exit code `2` (`overall_status: "CRITICAL_DRIFT"`):

- `dc1-leaf-01`: `COMPLIANT` (`100.00%`, `0` critical, `0` warning).
- `dc1-leaf-02-warn`: `WARNING` (`0` critical, `5` warning: unapproved `bash-shell`, `delay_restore=180`, missing secondary NTP, interface description drift, VLAN 100 name drift).
- `dc1-leaf-03-crit`: `CRITICAL_DRIFT` (missing `feature bfd`, enabled `telnetServer`, `peer_gateway=false`, rogue NTP, lowered syslog level, legacy `public` SNMP community, downgraded SNMPv3, rogue `network-admin`, MTU `1500` vs `9216`, suspended VLAN `100`, missing VLAN `200`).

Exit codes: `0` (compliant or below `--fail-on`), `1` (input/schema error), `2` (drift meets `--fail-on`, default `critical`).

## Practical Engineering Interpretation

1. **Critical vs Warning Triage**: Security regressions (`telnetServer`, SNMPv1/v2c communities, rogue `network-admin`) and forwarding regressions (`peer-gateway` off, MTU `1500`, suspended VLANs) require immediate remediation; cosmetic description or VLAN-name drift can be scheduled in normal hygiene windows.
2. **Preconditions & Deterministic Rollback**: Before applying remediation commands, create an NX-OS checkpoint (`checkpoint pre_drift_fix_<hostname>`). If traffic or control-plane health degrades after remediation, revert atomically with `rollback running-config checkpoint pre_drift_fix_<hostname>`.
