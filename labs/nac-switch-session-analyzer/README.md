# Catalyst IOS-XE IBNS 2.0 Access-Session Details Analyzer Lab

**Switch-Level NAC Triage Lab · 25 minutes · Offline Python 3.11+ validation**

## Business Objective

Accelerate port-level troubleshooting on Cisco Catalyst 9300/9400/9200 switches running IBNS 2.0 (`C3PL`). `analyze_switch_sessions.py` parses both raw `show access-session interface details` text captures and structured JSON fixtures to isolate `Authc Failed` endpoints, `multi-domain` DATA/VOICE collisions, IP phones trapped in DATA domain, missing `ACS ACL` (`dACL`) enforcement, inactive assigned VLANs, and orphaned sessions lacking IPv4/Accounting state.

## Execution Status & Offline Notice

- **Runtime:** Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `re`, `sys`, `unittest`).
- **Synthetic Data Notice (`Device tested: 0`):** All CLI captures and JSON session fixtures in `sample_input.json` are offline synthetic snapshots (`Simulated evidence`).

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_switch_sessions.py` | Offline IOS-XE `show access-session` text + JSON parser and IBNS 2.0 diagnostic auditor (`--input`, `--json-out`, `--md-out`). |
| `sample_input.json` | Combined raw CLI capture + JSON fixture covering `HEALTHY`, `WARN`, and `CRITICAL` IBNS 2.0 port states. |
| `test_nac_switch_session_analyzer.py` | `unittest` suite (7 tests) verifying text parsing, `multi-domain` collisions, missing dACLs, orphan sessions, and raw `.txt` CLI input. |
| `README.md` | Lab guide, simulated evidence summary, exit codes, risk warnings, and deterministic rollback. |

## Usage Commands

```sh
python3.15 -B labs/nac-switch-session-analyzer/analyze_switch_sessions.py --input labs/nac-switch-session-analyzer/sample_input.json
python3.15 -B labs/nac-switch-session-analyzer/analyze_switch_sessions.py --input labs/nac-switch-session-analyzer/sample_input.json --json-out /tmp/sessions.json --md-out /tmp/sessions.md
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest labs/nac-switch-session-analyzer/test_nac_switch_session_analyzer.py -v
```

### Expected Output Summary (`Simulated evidence`)

- `GigabitEthernet1/0/1` (`0050.5610.0001`): `HEALTHY` (parsed from raw CLI block; `Authc Success`, `VLAN 100`, `ACS ACL`, `SGT 000a-01`).
- `GigabitEthernet1/0/2` (`0050.5610.0002`): `WARN` (`ORPHANED_OR_UNTRACKED_SESSION` — `IPv4 Address: Unknown`).
- `GigabitEthernet1/0/10`: `CRITICAL` (`MISSING_APPLIED_DACL` on authorized DATA session).
- `GigabitEthernet1/0/11`: `CRITICAL` (`IBNS2_AUTHC_FAILED`, `INACTIVE_SESSION_DOMAIN_VLAN` VLAN `999`).
- `GigabitEthernet1/0/12`: `CRITICAL` (`VOICE_DEVICE_IN_DATA_DOMAIN`, `MULTI_DOMAIN_HOST_CONFLICT` with 2 MACs in DATA).

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — All sessions authorized cleanly with valid domain, dACL, VLAN, and accounting tracking. |
| `1` | `WARN` — Orphaned/untracked sessions (`IPv4 Unknown`, `Acct-Session-Id 0x0`) or stale pending timers. |
| `2` | `CRITICAL` / Error — `Authc Failed`, `multi-domain`/`single-host` violation, Voice-in-DATA, missing dACL, inactive VLAN, or unparseable input. |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Bulk Session Clearing Risk:** Running `clear access-session` globally without specifying an interface or MAC address forces simultaneous reauthentication across an entire switch stack, risking a burst storm or voice drop.

1. **Preconditions:** Capture `show access-session interface <if> details` and `show running-config interface <if>` before clearing or changing `host-mode`.
2. **Deterministic Rollback:** Revert any port host-mode change (`authentication host-mode multi-domain`) or re-apply `authentication open` on the specific affected interface and run `clear access-session interface <if>`.

## References

- [Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html)
- [IETF RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)](https://www.rfc-editor.org/info/rfc5176/)
