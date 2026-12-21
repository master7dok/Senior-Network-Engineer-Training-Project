# Nexus VLAN Trunk, STP Port Type & MTU Auditor Lab

**Data Center L2 Switching Lab · Offline Python 3.11+ standard-library validation**

## Objective

Audit Cisco NX-OS switch trunk configurations across peer/uplink pairs and host-facing trunks to catch the most destructive L2 outage triggers before or during change windows:
- **Allowed VLAN mismatches** across peer links (`TRUNK_ALLOWED_VLAN_ASYMMETRY`) and unpruned `all` (`1-4094`) trunks (`TRUNK_ALLOWS_ALL_UNPRUNED`).
- **Missing or suspended VLAN definitions** in the switch's local VLAN database (`MISSING_VLAN_IN_LOCAL_DB`, `SUSPENDED_VLAN_ON_TRUNK`).
- **Native VLAN mismatches** (`NATIVE_VLAN_MISMATCH`) and default VLAN 1 exposure (`DEFAULT_NATIVE_VLAN_1`).
- **Spanning-Tree port-type hazards** (`edge` / `network` / `normal`), specifically NX-OS Bridge Assurance asymmetry (`BA_Inc` blocking when only one side runs `network`) and `network` applied toward non-BPDU servers.
- **L2 MTU mismatches** (`MTU_MISMATCH`, e.g., `9216` vs `1500` on Nexus fabric uplinks).

Zero external packages, zero SSH/SNMP/API calls, and zero credentials are used.

## Input Schema (`sample_input.json`)

Top-level JSON object:
- `audit_id` *(string, optional)*: Identifier for the audit run.
- `switches` *(non-empty list of objects, required)*:
  - `name` *(non-empty string, unique)*: Switch hostname.
  - `local_vlans` *(list of ints `1..4094` or NX-OS range string e.g. `"1,10,20-30,999"`, required)*: Locally defined active VLANs.
  - `suspended_vlans` *(list of ints or range string, optional)*: Locally defined VLANs in `suspend` state.
  - `interfaces` *(non-empty list of objects, required)*:
    - `name` *(non-empty string, unique per switch)*: Interface name (e.g., `Ethernet1/49`).
    - `role` *(string, optional)*: e.g., `uplink`, `isl`, `vpc_peer_link`, `server`, `hypervisor`.
    - `native_vlan` *(int `1..4094`, required)*: Configured `switchport trunk native vlan`.
    - `allowed_vlans` *(list of ints, range string, `"all"`, or `"none"`, required)*: Configured `switchport trunk allowed vlan`.
    - `stp_port_type` *(one of `"edge"`, `"network"`, `"normal"`, required)*: NX-OS `spanning-tree port type`.
    - `mtu` *(int `1500..9216`, required)*: L2 interface MTU in bytes.
- `links` *(list of objects, optional)*:
  - `link_id` *(non-empty string, unique)*: Link identifier.
  - `role` *(string, optional)*: Link role (`uplink`, `isl`, etc.).
  - `a_switch`, `a_interface`, `b_switch`, `b_interface` *(strings, required)*: Both endpoints must exist in `switches` and must not self-loop.

## Usage Instructions

### Windows PowerShell
```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-vlan-trunk-auditor/audit_vlan_trunks.py
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-vlan-trunk-auditor/audit_vlan_trunks.py --format json
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-vlan-trunk-auditor -v
```

### Linux / macOS
```sh
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-vlan-trunk-auditor/audit_vlan_trunks.py
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-vlan-trunk-auditor/audit_vlan_trunks.py --format json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-vlan-trunk-auditor -v
```

## Expected / Documented Output (`Simulated evidence`)

Running against bundled `sample_input.json` returns exit code `2` (`CRITICAL`) with:
- `spine01-to-leaf01` (`n9k-spine-01:Ethernet1/49` <-> `n9k-leaf-01:Ethernet1/49`): `PASS` (native `999`, allowed `10,20,30,999`, `network`/`network`, MTU `9216`).
- `n9k-leaf-01:Ethernet1/10` (`hypervisor`): `PASS` (`edge`, native `999`, allowed `10,20`, MTU `9216`).
- `spine01-to-leaf02` (`n9k-spine-01:Ethernet1/50` <-> `n9k-leaf-02:Ethernet1/49`): `CRITICAL`:
  - `NATIVE_VLAN_MISMATCH` (`999` vs `1`), `DEFAULT_NATIVE_VLAN_1` on `n9k-leaf-02:Ethernet1/49`.
  - `TRUNK_ALLOWED_VLAN_ASYMMETRY` (VLANs `30,40` only on `n9k-spine-01:Ethernet1/50`).
  - `MISSING_VLAN_IN_LOCAL_DB` (VLAN `40` missing in `n9k-spine-01` local VLAN DB).
  - `STP_BRIDGE_ASSURANCE_ASYMMETRY` (`network` vs `normal`).
  - `MTU_MISMATCH` (`9216` vs `1500`).
- `n9k-leaf-02:Ethernet1/12` (`server`): `CRITICAL`:
  - `MISSING_VLAN_IN_LOCAL_DB` (VLAN `99` missing), `SUSPENDED_VLAN_ON_TRUNK` (VLAN `60` suspended), and `STP_NETWORK_ON_HOST_PORT` (`network` toward server).

| Exit Code | Meaning |
| --- | --- |
| `0` | Clean (`PASS`) or all findings strictly below `--fail-on` (`--fail-on none` suppresses failure exit). |
| `1` | Input/schema validation error (malformed JSON, invalid VLAN range, unknown link endpoint, invalid STP type or MTU). |
| `2` | Findings meet or exceed `--fail-on` threshold (`critical` default, `warn`, or `info`). |

## Practical Engineering Interpretation

- **Bridge Assurance (`spanning-tree port type network`)**: On NX-OS, `network` requires bidirectional BPDUs. Enabling `network` on only one side of an ISL or on a server-facing port forces the `network` port into `BA_Inc` (blocking) immediately.
- **Missing Local VLANs vs Allowed Lists**: Adding a VLAN to `switchport trunk allowed vlan` without creating `vlan <id>` locally causes NX-OS to silently omit that VLAN from the active STP forwarding state (`show interface trunk` shows it pruned/not forwarding).
- **Preconditions & Deterministic Rollback**: Before altering trunk VLANs, native VLANs, or STP port types, save `show running-config interface <if>` and `checkpoint pre-trunk-change`. If traffic drops or STP blocks, execute `rollback running-config checkpoint pre-trunk-change` (or revert `switchport trunk ...` / `spanning-tree port type ...` on the out-of-band console).
