# Nexus MAC Movement & L2 Loop / NIC Teaming Detector Lab

**Data Center Switching & L2 Troubleshooting Lab · Offline Python 3.11+ standard-library validation**

## Objective

Correlate synthetic Cisco NX-OS `L2FM` `mac-move` notifications with `show mac address-table` snapshots to separate benign mobility from severe L2 control-plane faults:
- **`L2_SWITCHING_LOOP`**: 3 or more distinct MAC addresses simultaneously oscillating (`reversals >= 1`) across the same VLAN and port pair.
- **`ROGUE_NIC_TEAMING_NO_LACP`**: 1–2 host MACs rapidly alternating (`reversals >= 2` or `>= 4` moves) between two unbundled non-LACP server ports (classic active-active teaming without `port-channel` / LACP).
- **`FLAPPING_HOST`**: Sustained MAC oscillation involving port-channels, >2 ports, or snapshot mismatches.
- **`VM_VMOTION`**: Clean unidirectional move (`reversals == 0`, `<= 2` moves) settled on the final destination port in the MAC table.
- **`STABLE`**: No movement recorded.

Zero external packages, zero SSH/SNMP/API calls, and zero credentials are used.

## Input Schema (`sample_input.json`)

Top-level JSON object:
- `snapshot_id`, `switch` *(strings, optional)*
- `port_metadata` *(object mapping port name -> `{role, lacp_enabled, port_channel}`, optional)*
- `mac_table` *(list of objects, required)*:
  - `vlan` *(int `1..4094`, required)*
  - `mac` *(string in `aaaa.bbbb.cccc`, `aa:bb:cc:dd:ee:ff`, or `aa-bb-cc-dd-ee-ff`, required)*
  - `port` *(non-empty string, required)*
- `mac_move_events` *(list of objects, required)*:
  - `timestamp_sec` *(number >= 0, required)*
  - `vlan` *(int `1..4094`, required)*
  - `mac` *(valid MAC string, required)*
  - `from_port`, `to_port` *(non-empty distinct strings, required)*
  - `move_count` *(int >= 1, optional, default `1`)*

## Usage Instructions

### Windows PowerShell
```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-mac-movement/detect_mac_movement.py
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-mac-movement/detect_mac_movement.py --format json
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-mac-movement -v
```

### Linux / macOS
```sh
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-mac-movement/detect_mac_movement.py
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-mac-movement/detect_mac_movement.py --format json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-mac-movement -v
```

## Expected / Documented Output (`Simulated evidence`)

Running against bundled `sample_input.json` exits `2` (`CRITICAL`) with:
- VLAN `10` `00:50:56:81:00:01` (`Ethernet1/10 -> Ethernet1/11`): `VM_VMOTION` (`INFO`).
- VLAN `10` `00:50:56:81:99:99` (`Ethernet1/10`): `STABLE` (`OK`).
- VLAN `20` `3c:fd:fe:9e:10:02` (`Ethernet1/1 <-> Ethernet1/2`, 5 moves): `ROGUE_NIC_TEAMING_NO_LACP` (`CRITICAL`).
- VLAN `30` (`aa:bb:cc:00:30:01`, `00:30:02`, `00:30:03` oscillating `Ethernet1/21 <-> Ethernet1/22`): `L2_SWITCHING_LOOP` (`CRITICAL`, 3 MACs).
- VLAN `40` `00:1b:21:44:55:66` (`port-channel10 <-> Ethernet1/10`, 4 moves): `FLAPPING_HOST` (`WARN`).

| Exit Code | Meaning |
| --- | --- |
| `0` | Only `STABLE` / `VM_VMOTION` (or findings below `--fail-on`). |
| `1` | Input validation error (malformed MAC, invalid VLAN, `from_port == to_port`, negative timestamp). |
| `2` | Findings meet or exceed `--fail-on` (`critical` default, `warn`, `info`, or `none`). |

## Practical Engineering Interpretation

- **vMotion vs Loop**: Multiple VMs migrating concurrently in a maintenance window share the same source/destination ports with `reversals == 0`; requiring reversals across `>= 3` MACs prevents false L2-loop alarms during DRS/vMotion sweeps.
- **Unbundled Active-Active Server NICs**: Linux `balance-rr`/`balance-alb` or ESXi IP-hash without switch-side `channel-group <id> mode active` emits identical source MACs across two switch ports, exhausting L2FM CPU and causing intermittent packet loss.
- **Preconditions & Deterministic Rollback**: Before shutting a suspect loop port or converting ports to LACP, capture `show mac address-table notification mac-move`, `show spanning-tree detail`, and `checkpoint pre-l2-remediation`. To roll back immediately, issue `no shutdown` on the isolated port or `rollback running-config checkpoint pre-l2-remediation`.
