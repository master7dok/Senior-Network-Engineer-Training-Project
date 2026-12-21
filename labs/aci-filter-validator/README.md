# Cisco ACI Filter & Entry Validator Lab

> **Simulated evidence (Device tested: 0):** `vzFilter`, `vzEntry`, and subject binding definitions are synthetic offline fixtures modeling `DC-ALPHA-EUROFORGE`.

## Objective

Audit Cisco ACI contract filters (`vzFilter` / `vzEntry`) and subject filter bindings (`vzSubj`) for common L4 security and connectivity traps:

1. **`INVERTED_PORT_TRAP`:** Detect well-known server ports placed in `sFromPort`/`sToPort` while leaving `dFromPort`/`dToPort` `unspecified`, which blocks client-initiated sessions.
2. **`STATEFUL_UDP_TRAP` & `UNSTATEFUL_REVERSE_TCP_RISK`:** Reject TCP `established` (`tcpRules: ["est"]` / `stateful: true`) on stateless protocols (`udp`, `icmp`, `unspecified`), and warn when bidirectional TCP filters omit `est` on reverse traffic.
3. **`OVERLY_BROAD_ENTRY`:** Warn on `etherT="unspecified"`, `prot="unspecified"`, or TCP/UDP rules leaving both source and destination ports unrestricted.
4. **`MISSING_REVERSE_RULE`:** Flag unidirectional subjects (`apply_both_directions=false`) missing matching reverse filter entries, or bidirectional subjects with `reverse_filter_ports=false` on asymmetric port entries.
5. **Fail-Closed Validation:** Reject inverted port bounds (`from > to`) and flag `null` protocol/port fields as `INSUFFICIENT_EVIDENCE`.

## Files

- `validate_filters.py` — Offline `vzFilter` / `vzEntry` & subject validator (Python 3.11+ stdlib only)
- `sample_input.json` — EuroForge `DC-ALPHA` synthetic fixture (6 filters, 2 subject bindings)
- `test_filters.py` — Unit tests (`unittest`, 9 test cases)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Top-level JSON object:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fabric` | `string` | No | Fabric name (default `"DC-ALPHA-EUROFORGE"`) |
| `filters` | `object[]` | Yes | Array of `vzFilter` objects (`name`, `entries[]` with `etherT`, `prot`, `sFromPort`, `sToPort`, `dFromPort`, `dToPort`, `tcpRules`, `stateful`) |
| `subject_bindings` | `object[]` | No | Optional `vzSubj` bindings (`subject`, `apply_both_directions`, `reverse_filter_ports`, `filters`, `consumer_to_provider_filters`, `provider_to_consumer_filters`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/aci-filter-validator -v
python -B labs/aci-filter-validator/validate_filters.py --input labs/aci-filter-validator/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/aci-filter-validator -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/aci-filter-validator/validate_filters.py --input labs/aci-filter-validator/sample_input.json
```

## Expected / Documented Output (`Simulated evidence · Device tested: 0`)

Running `validate_filters.py` against `sample_input.json` returns `"status": "FAIL"` (exit code `2`):

- `filters_validated`: `6` (`FLT-WEB-TO-APP-8443`: `PASS`, `FLT-INVERTED-HTTPS-TRAP`: `FAIL`, `FLT-DNS-UDP-EST-TRAP`: `FAIL`, `FLT-BROAD-ANY-ANY`: `WARN`, `FLT-POSTGRES-5432`: `PASS`, `FLT-MISSING-TELEMETRY`: `INSUFFICIENT_EVIDENCE`)
- `subjects_validated`: `2` (`SUBJ-WEB-APP-CLEAN`: `PASS`, `SUBJ-APP-DB-UNIDIR-MISSING-REV`: `FAIL`)
- `fail_findings`: `3` (`INVERTED_PORT_TRAP`, `STATEFUL_UDP_TRAP`, `MISSING_REVERSE_RULE`)
- `warn_findings`: `2` (`OVERLY_BROAD_ENTRY`, `INSUFFICIENT_EVIDENCE`)

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All filters and subjects pass with complete telemetry |
| `1` | `WARN` — Overly broad entries, unstateful reverse TCP warnings, or `INSUFFICIENT_EVIDENCE` |
| `2` | `FAIL` or `ERROR` — Any `INVERTED_PORT_TRAP`, `STATEFUL_UDP_TRAP`, `MISSING_REVERSE_RULE`, or malformed input |

## Practical Engineering Interpretation

1. **Client-to-Server Port Direction:** Because clients originate from ephemeral ports (`1024-65535`) to fixed server ports (`443`, `5432`, `8443`), consumer-to-provider filters belong in `dFromPort`/`dToPort` with `sFromPort`/`sToPort` set to `unspecified`.
2. **Stateful TCP vs Stateless UDP:** `established` matches TCP `ACK`/`RST` flags in hardware TCAM; applying it to UDP (e.g. DNS `udp/53`) breaks stateless return traffic.
3. **Asymmetric Unidirectional Filters:** Switching `apply_both_directions=false` requires explicit swapped reverse entries in `provider_to_consumer_filters`.
