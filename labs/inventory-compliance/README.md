# Multi-Vendor Switch Inventory & Compliance Audit Lab

**Automation & Operations Laboratory · 30 minutes · Offline Python 3.11+ validation**

Audit a synthetic multi-site enterprise switching estate spanning Cisco Catalyst IOS-XE (`9200` / `9300` / `9500`) and HPE Aruba AOS-CX (`8325` / `6300M` / `6200F`) switches for trunk native-VLAN mismatches, unauthorized VLAN drift, End-of-Support/End-of-Life (`EOS`/`EOL`) firmware, and asymmetric `CDP`/`LLDP` neighbor records.

## Execution Status

- **Offline Audit & Unit Tests (`audit_inventory.py`, `test_compliance.py`)**: Verified on Python 3.15 (`stdlib` only; zero external dependencies).
- **Live Switch Access**: None required. All switch datasets in `sample_switches.json` are synthetic offline fixtures (`Simulated evidence`).

## Prerequisites & Licensing

- **Software**: Python `3.11+` standard library (`argparse`, `dataclasses`, `json`, `pathlib`, `unittest`).
- **License**: Educational Python script; no NetBox, Catalyst Center, Aruba Central, or live device SSH/REST licenses required.

## Topology & Fixture Design

`sample_switches.json` models two sites (`pl-krk-campus` and `de-ber-branch`) using RFC 5737 documentation management IPs (`192.0.2.0/24`, `198.51.100.0/24`):

```text
  [pl-krk-core-01 · C9500 IOS-XE 17.12.4]
        ├── Tw1/0/1 ──(CDP/Trunk NV 999)──> [pl-krk-dist-01 · C9300 IOS-XE 17.12.4]
        │                                          └── Te1/1/2 (NV 999) ──> [pl-krk-acc-01 · C9200L 16.12.4] (NV 1, VLAN 666, EOS)
        ├── Tw1/0/2 ──(LLDP/Trunk NV 999)─> [pl-krk-aruba-agg-01 · CX 8325 10.13.1040]
        │                                          └── 1/1/50 (NV 999) ──> [pl-krk-acc-02 · CX 6300M 10.13.1040] (NV 99)
        └── Tw1/0/3 ──(One-way LLDP)──────> [pl-krk-acc-02 · 1/1/50] (missing reciprocal LLDP record)

  [de-ber-acc-01 · CX 6200F 10.06.0110] (EOS/EOL, unauthorized local VLAN 888)
```

## Preconditions & Operational Risk Warnings

> **Warning — Read-Only Audit Before Remediation:** Never push automated VLAN pruning or native-VLAN modifications during business hours without inspecting active MAC tables, voice/IoT bindings, and Spanning Tree (`STP`) topology.

1. **Preconditions before remediating live drift:**
   - Capture out-of-band console reachability (`OOB` / terminal server) to both trunk ends.
   - Verify no active client ports or SVIs reside on unauthorized VLANs (`show mac address-table vlan <id>` / `show mac-address-table vlan <id>`).
   - Take a verified configuration archive (`archive` / `copy running-config startup-config` / checkpoint on AOS-CX).
2. **Operational risks:**
   - Changing a trunk `native_vlan` on only one side of an active uplink causes untagged control-plane (`CDP`/`LLDP`/`PVST+` BPDUs) or management leaks across VLANs and can trigger STP `PVID_Inconsistency` port blocking.
   - Upgrading `EOS`/`EOL` firmware on `C9200`/`C9300`/`C9500` or `AOS-CX` switches requires verified image checksums, dual-PSU health verification, and an approved maintenance outage window.

## Lab Tasks

1. Run the Markdown compliance report against the bundled multi-vendor fixture:
   ```sh
   python3.15 labs/inventory-compliance/audit_inventory.py labs/inventory-compliance/sample_switches.json
   ```
2. Export the machine-readable JSON compliance gate report and enforce CI failure exit code `2` on drift:
   ```sh
   python3.15 labs/inventory-compliance/audit_inventory.py labs/inventory-compliance/sample_switches.json --format json --fail-on-findings
   ```
3. Execute the unit test suite verifying clean baseline pass and isolated detection of each drift category:
   ```sh
   python3.15 labs/inventory-compliance/test_compliance.py -v
   ```

## Expected Output (`Simulated evidence`)

- Against `sample_switches.json`, `audit_inventory.py` outputs `Status: FAIL`, `Switches Audited: 6`, and flags:
  - `NATIVE_VLAN_MISMATCH`: `pl-krk-dist-01` <-> `pl-krk-acc-01` (`999` vs `1`) and `pl-krk-aruba-agg-01` <-> `pl-krk-acc-02` (`999` vs `99`).
  - `UNAUTHORIZED_VLAN_DRIFT`: `VLAN 666` on `pl-krk-acc-01` (local + trunk) and `VLAN 888` on `de-ber-acc-01`.
  - `EOS_EOL_FIRMWARE`: `pl-krk-acc-01` (`IOS-XE 16.12.4`) and `de-ber-acc-01` (`AOS-CX 10.06.0110`).
  - `ASYMMETRIC_NEIGHBOR`: `pl-krk-core-01` (`TwentyFiveGigE1/0/3`) missing reciprocal LLDP entry from `pl-krk-acc-02`.
- `test_compliance.py` passes all 7 unit tests with exit code `0`.

## Deterministic Rollback Procedure

If a subsequent change window applying remediations triggers unexpected STP blocking or management loss:
- **Cisco Catalyst IOS-XE:** Run `configure replace flash:pre-remediation-backup.cfg force` (or revert `switchport trunk native vlan` / `switchport trunk allowed vlan` within a `configure terminal revert timer 5` window).
- **HPE Aruba AOS-CX:** Restore the pre-change checkpoint immediately via `checkpoint rollback pre-remediation` (or `copy checkpoint pre-remediation running-config`).
