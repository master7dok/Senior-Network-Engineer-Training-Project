# Enterprise Migration Readiness & Risk Assessment Lab

**Architecture & Cutover Governance Lab · 40 minutes · Offline Python 3.11+ validation**

## Business Objective

Eliminate avoidable cutover outages during multi-vendor network modernization waves (**Catalyst -> Juniper EX**, **Nexus -> Arista EOS**, **Legacy VLAN/STP -> Extreme Fabric Connect SPBM**, **FortiOS SSL-VPN -> IKEv2/ZTNA**, and **Kubernetes Ingress -> Gateway API**) by enforcing deterministic pre-flight risk gates across snapshot freshness, rollback duration headroom, `< 2.0 dB` optical margins, change freezes, DNS TTLs, and STP/MLAG split-brain safeguards (`migration_plan.json`).

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`). Zero pip dependencies and zero remote calls.
- **Offline Synthetic Data**: `migration_plan.json` contains 5 synthetic enterprise waves across fictional sites (`pl-waw-campus1`, `pl-waw-dc1`, `de-ber-campus1`, `de-fra-edge1`, `nl-ams-k8s1`).

## File Manifest

| File | Purpose |
| --- | --- |
| `assess_migration.py` | Multi-track cutover risk-gate scorer producing `GO`/`CONDITIONAL`/`NO_GO` verdicts, prioritized remediation checklist, and JSON/Markdown CAB reports. |
| `migration_plan.json` | Synthetic 5-wave migration schedule covering all 5 tracks (`GO`, `CONDITIONAL`, and `NO_GO` scenarios). |
| `test_migration_readiness.py` | `unittest` suite testing `GO`/`CONDITIONAL`/`NO_GO` thresholds, optical/DNS/STP/rollback gates, malformed inputs, and CLI subprocess exit codes. |
| `README.md` | Lab documentation, usage commands, expected output summary, exit codes, CAB rollback safety, and exercises. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run the Markdown CAB readiness report against `migration_plan.json` (exits `2` due to `NO_GO` gates):
   ```sh
   python3 labs/migration-readiness-assessor/assess_migration.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/migration-readiness-assessor/assess_migration.py`.)

2. Export JSON or save Markdown report via `--out`:
   ```sh
   python3 labs/migration-readiness-assessor/assess_migration.py --format json
   python3 labs/migration-readiness-assessor/assess_migration.py --format md --fail-on none --out /tmp/cab_readiness.md
   ```

3. Run unit tests:
   ```sh
   python3 labs/migration-readiness-assessor/test_migration_readiness.py -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `wave-01-campus-cat-to-ex` (`catalyst_to_ex`): `100/100` -> `GO` (all snapshot, rollback, optical margin `5.4 dB`, STP Root/BPDU Guard, and native VLAN checks passed).
- `wave-02-dc-nexus-to-arista` (`nexus_to_arista`): `NO_GO` (`PRE_SNAPSHOT_MISSING`, `OPTICAL_MARGIN_BELOW_2DB` `1.2 dB`, `MLAG_SPLIT_BRAIN_HAZARD`).
- `wave-03-core-vlan-to-spbm` (`vlan_to_fabric_connect`): `NO_GO` (`INSUFFICIENT_MAINTENANCE_WINDOW` `90+50 > 120m`, `CHANGE_FREEZE_CONFLICT`, `MAINTENANCE_WINDOW_CONFLICT`, `STP_SPLIT_BRAIN_HAZARD`, and `2` SPBM I-SID collisions).
- `wave-04-vpn-ssl-to-ztna` (`fortios_sslvpn_to_ikev2_ztna`): `CONDITIONAL` (`WARN` only: `DNS_TTL_ELEVATED` `180s > 60s`, `IKEV2_ZTNA_CERT_EXPIRY` `25 days < 30d`).
- `wave-05-k8s-ingress-to-gwapi` (`ingress_to_gateway_api`): `NO_GO` (`ROLLBACK_UNVERIFIED`, `DNS_TTL_TOO_HIGH` `3600s`, `GATEWAY_REFERENCE_GRANT` missing).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `GO` verdict (or `CONDITIONAL` under `--fail-on critical`, or any verdict under `--fail-on none`). |
| `1` | Missing file, unreadable path, malformed JSON, unsupported migration track, or missing schema fields. |
| `2` | `NO_GO` verdict under `--fail-on critical`, or `CONDITIONAL`/`NO_GO` under `--fail-on warn`. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Start a Cutover Wave With `NO_GO` Risk Gates Active:** Proceeding without a pre-cutover snapshot, verified rollback checkpoint, `< 2 dB` optical margin, or out-of-band console turns minor routing hiccups into extended multi-hour outages.

1. **Preconditions before CAB sign-off:**
   - Capture pre-cutover routing, ARP/MAC, STP, and firewall session baselines (`pre_snapshot_captured: true`) inside `T-4h`.
   - Lower cutover DNS TTLs to `<= 60s` at least `2x` the previous TTL window prior to maintenance.
   - Confirm out-of-band serial console connectivity on every core/edge node in the wave.
2. **Deterministic Rollback Procedure:**
   - **Catalyst -> EX / Nexus -> Arista:** Keep legacy trunks admin-ready until LACP/ARP/BGP convergence checks pass; roll back via `configure replace` / `checkpoint rollback` / `rollback 1`.
   - **VLAN -> Fabric Connect:** Revert edge VLAN tagging back to legacy STP root bridge ports while SPBM BEBs remain isolated (`isid` disabled).
   - **FortiOS SSL-VPN -> IKEv2/ZTNA & Ingress -> Gateway API:** Flip DNS weighted record (`TTL 60s`) back to legacy VIP or restore `Ingress` class ownership immediately (`kubectl apply -f pre-ingress-backup.yaml`).

## Practical Assignment (Step-by-Step)

1. Run `assess_migration.py --format json` and examine `remediation_checklist`.
2. Copy `migration_plan.json` to a temporary file and resolve all `CRITICAL` blockers in waves 2, 3, and 5.
3. Re-run with `--plan <your_copy.json>` and observe `overall_verdict` improve to `CONDITIONAL` (exit code `0` under `--fail-on critical`, exit code `2` under `--fail-on warn`).
4. Lower `wave-04` `dns_ttl_seconds` to `60` and renew `ikev2_cert_days_remaining` to `90` to achieve `overall_verdict == "GO"` (`100/100`).

## Extension Exercises

1. **Track-Specific Dependency Graph:** Add a `depends_on` list per wave in `migration_plan.json` and fail any wave whose upstream dependency wave has `NO_GO`.
2. **Weighted Risk Budget Override:** Add `--min-score` (default `80`) so waves scoring below threshold fail even if warnings alone triggered `CONDITIONAL`.
