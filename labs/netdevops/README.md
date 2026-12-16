# NetDevOps CI/CD Gate, Drift Detection & NETCONF Confirmed-Commit Lab

**Automation laboratory · 30 minutes · Offline Python validation verified**

Validate a NetBox-style Source of Truth (`inventory.json`) against an intended policy (`intended_policy.yml`), detect BGP and VLAN configuration drift, and simulate RFC 6241 NETCONF `confirmed-commit` with automatic rollback.

## Execution Status

- **Offline Validation & Unit Tests (`validate_change.py`, `test_netdevops.py`)**: Verified passing on Python 3.15.3 (stdlib only, zero external packages).
- **Live NETCONF Target Execution**: Simulated in-memory via `NetconfConfirmedCommitSimulator`; no live router or NetBox instance is required.

## Resource & Licensing Requirements

- **Software**: Python `3.11+` standard library only (no `PyYAML`, `ncclient`, or Docker required).
- **License**: Pure Python educational lab; no paid appliance license required.

## Pipeline Architecture

```text
  inventory.json (SoT) ──┐
                         ├──> validate_change.py ──> [Schema + Drift Gate]
  intended_policy.yml ───┘                                  │
                                                            v
  NETCONF <commit confirmed="true" confirm-timeout="120"/> ─┴─> Health Check
                                                                   │
                                          ┌── Pass ──> <confirm-commit/>
                                          └── Fail ──> Automatic Rollback
```

## Files

- [inventory.json](file:///f:/Learning_Network_Engineer/labs/netdevops/inventory.json): NetBox-style Source of Truth (`dc-east-01` with `spine-01`, `leaf-01`, `leaf-02` and VLANs `100`, `200`, `300`).
- [intended_policy.yml](file:///f:/Learning_Network_Engineer/labs/netdevops/intended_policy.yml): Declarative BGP session and VLAN policy with `netconf_confirmed_timeout_sec: 120`.
- [validate_change.py](file:///f:/Learning_Network_Engineer/labs/netdevops/validate_change.py): Standalone validator, drift detector, and NETCONF confirmed-commit rollback simulator.
- [test_netdevops.py](file:///f:/Learning_Network_Engineer/labs/netdevops/test_netdevops.py): Unit test suite covering schema errors, BGP/VLAN drift, and rollback.

## Usage & Verification

Run the validator and unit tests:
```sh
python3 validate_change.py --simulate-rollback
python3 test_netdevops.py -v
```

### Expected Output
- `validate_change.py --simulate-rollback` reports `PASS: SoT schema valid (3 devices) and zero BGP/VLAN drift.` followed by the NETCONF rollback audit log restoring `{'vlans': [100, 200]}`.
- `test_netdevops.py -v` passes all 5 unit tests.

## Rollback Procedure

In production NETCONF deployments, always pair `<edit-config>` with `<commit confirmed="true" confirm-timeout="120"/>`. If post-commit BGP or VLAN telemetry fails, omit `<confirm-commit/>` (or issue `<cancel-commit/>`) so the device deterministically reverts to `backup_running`.
