# GitOps Multi-Vendor Configuration Drift Detection Lab

**NetDevOps & Security Governance Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent silent security posture degradation and BGP routing leaks across heterogeneous enterprise networks by comparing declarative GitOps baselines (`intended_baseline.json`) against multi-vendor live device snapshots (`live_snapshots.json`) covering **Cisco IOS-XE**, **HPE Aruba AOS-CX**, **Palo Alto PAN-OS**, and **Fortinet FortiOS**. The tool separates urgent **security/routing policy drift** (`CRITICAL`: AAA, management ACL, BGP ASN/export policy, NTP auth downgrade, missing snapshot) from **logging/cosmetic drift** (`WARN`: syslog severity/collector or NTP timezone), giving CI/CD pipelines an enforceable deterministic gate.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`).
- **Offline Lab Data**: Uses synthetic documentation IPs (`192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24`) and private RFC 6996 ASNs (`65101`–`65299`). No live device credentials or network reachability are required.

## File Manifest

| File | Purpose |
| --- | --- |
| `drift_checker.py` | CLI drift comparator with structured `stderr` logging, severity classification, missing-snapshot handling, and JSON/Markdown output. |
| `intended_baseline.json` | Synthetic GitOps Source of Truth for 6 multi-vendor devices across `pl-waw-dc1` and `de-fra-edge1`. |
| `live_snapshots.json` | Synthetic collected state containing 1 compliant device, 1 WARN-only device, 3 CRITICAL-drift devices, and 1 missing snapshot (`fra-oob-sw-01`). |
| `test_drift_gitops.py` | `unittest` suite validating clean pass, WARN vs CRITICAL classification, missing/failed snapshots, malformed inputs, and CLI exit codes. |
| `README.md` | Lab guide, usage commands, failure handling, rollback procedure, practical assignment, and extension exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown drift report against the bundled synthetic fixtures (returns exit code `2` due to `CRITICAL` drift and missing snapshot):
   ```sh
   python3 labs/config-drift-gitops/drift_checker.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 labs/config-drift-gitops/drift_checker.py`.)

2. Generate pure machine-readable JSON on stdout (logs remain isolated on `stderr`) and export both reports to disk:
   ```sh
   python3 labs/config-drift-gitops/drift_checker.py --format json --json-out /tmp/drift.json --md-out /tmp/drift.md
   ```

3. Run with `--fail-on warn` or `--fail-on none` for audit-only pipelines:
   ```sh
   python3 labs/config-drift-gitops/drift_checker.py --fail-on none
   ```

4. Execute the unit test suite:
   ```sh
   python3 labs/config-drift-gitops/test_drift_gitops.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `waw-core-rtr-01` (`cisco_iosxe`): `0` findings (clean baseline match).
- `waw-agg-sw-01` (`aruba_aoscx`): `WARN` drift in `ntp.servers`, `ntp.timezone`, `syslog.servers`, and `syslog.severity`.
- `waw-fw-01` (`pan_os`): `CRITICAL` drift in `aaa` (`local`-only auth order, accounting disabled) and `acl` (`0.0.0.0/0` permitted, `implicit_deny_log` disabled).
- `fra-edge-rtr-01` (`cisco_iosxe`): `CRITICAL` drift in `bgp` (`local_asn` `65299` vs `65201`, `RM-UNFILTERED-TEMP` exporting `10.0.0.0/8`) plus `WARN` syslog facility drift.
- `fra-fw-01` (`fortios`): `CRITICAL` drift in `bgp.export_filter` (`NONE`), `aaa.tacacs_servers`, and `ntp.auth_enabled` (`false`).
- `fra-oob-sw-01` (`aruba_aoscx`): `CRITICAL` `MISSING_SNAPSHOT` finding handled cleanly without crashing.

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | Compliant baseline (or only `WARN` findings when `--fail-on critical` is active, or any findings with `--fail-on none`). |
| `1` | File read/write error, malformed JSON, duplicate hostnames, or missing required baseline/snapshot schema keys. |
| `2` | Policy drift or missing snapshot meets/exceeds `--fail-on` severity threshold (`critical` default, or `warn`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Remediate ACL or BGP Export Drift Unchecked:** Pushing automated baseline overwrites during production hours can sever SSH/API management sessions or withdraw active internet/WAN prefixes.

1. **Preconditions before remediating drift:**
   - Confirm out-of-band serial console or rescue bastion access before touching `acl` or `aaa` policies.
   - Verify active BGP advertised routes (`show bgp ipv4 unicast neighbors <ip> advertised-routes` / `get router info bgp neighbors <ip> advertised-routes`) before restoring `export_filter`.
   - Take a configuration checkpoint (`archive` / `checkpoint` / Panorama snapshot / FortiGate revision).
2. **Deterministic Rollback Procedure:**
   - **Cisco IOS-XE:** Execute changes inside `configure terminal revert timer 5` or roll back via `configure replace flash:pre-drift-backup.cfg force`.
   - **HPE Aruba AOS-CX:** Restore via `checkpoint rollback pre-drift`.
   - **PAN-OS:** Revert via `load config version <prior-id>` followed by `commit`.
   - **FortiOS:** Restore prior config revision via `execute revision image/config` or `execute restore config`.

## Practical Assignment (Step-by-Step)

1. Run `python3 labs/config-drift-gitops/drift_checker.py --format json` and inspect `missing_snapshots` and `counts_by_severity`.
2. Copy `live_snapshots.json` to a temporary file, add a healthy snapshot for `fra-oob-sw-01`, and remediate the `CRITICAL` entries on `waw-fw-01`, `fra-edge-rtr-01`, and `fra-fw-01`.
3. Re-run `drift_checker.py --baseline labs/config-drift-gitops/intended_baseline.json --snapshots <your_copy.json>` and confirm status transitions from `CRITICAL_DRIFT` to `WARN_DRIFT` (exit code `0` under `--fail-on critical`, exit code `2` under `--fail-on warn`).
4. Align `waw-agg-sw-01` NTP/Syslog settings in your temporary snapshot and verify status becomes `COMPLIANT`.

## Extension Exercises

1. **BGP Peer-Group / Prefix-Limit Rule:** Extend `_compare_section()` and `intended_baseline.json` with an optional `bgp.maximum_prefix_limit` integer check classified as `CRITICAL` if live limits exceed policy or are unset.
2. **Auto-Remediation Diff Generator:** Add a `--emit-remediation-snippets` flag that renders vendor-specific CLI commands (IOS-XE `ip access-list`, AOS-CX `ntp server`, FortiOS `config system ntp`) as non-destructive change-ticket attachments without pushing to live devices.
