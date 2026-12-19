# SD-Access 15-Gate Brownfield-to-SD-Access Migration Readiness Engine

**Cisco SD-Access Migration Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — synthetic multi-site migration readiness fixtures.

## Objective

Evaluate multi-site Brownfield-to-SD-Access cutover readiness using **strict fail-closed semantics** across **15 gates**, **6 gate statuses**, and **7 site decisions** with automatic wave sizing (`PILOT`, `WAVE_1`, `WAVE_2`, `WAVE_3`, `HOLD`).

### 6 Gate Statuses
- `NOT_CHECKED` — missing, null, empty, or `PASS` lacking `evidence_timestamp` (zero hardcoded `PASS`).
- `PASS` — verified within `max_evidence_age_days`.
- `FAIL` — failed check (forces `NO_GO`).
- `NOT_APPLICABLE` — allowed **only** on optional gates (`G11`, `G12`) when the corresponding site capability flag is `false`.
- `STALE` — evidence older than `max_evidence_age_days`.
- `REQUIRES_REVIEW` — unrecognized status, future-skewed timestamp, disallowed `NOT_APPLICABLE`, or explicit review flag.

### 7 Site Decisions
1. `GO_PILOT` — pilot-sized site with all applicable gates `PASS`.
2. `GO_WAVE` — standard production wave site with all applicable gates `PASS`.
3. `CONDITIONAL_GO` — zero `FAIL`/`NOT_CHECKED`/`STALE`; non-mandatory `REQUIRES_REVIEW` with `waiver_approved: true`.
4. `HOLD_STALE_EVIDENCE` — at least one `STALE` gate.
5. `HOLD_PENDING_EVIDENCE` — at least one `NOT_CHECKED` gate.
6. `HOLD_REVIEW` — `REQUIRES_REVIEW` on a mandatory gate or without approved waiver.
7. `NO_GO` — at least one `FAIL` gate.

## File Manifest

| File | Purpose |
| --- | --- |
| `assess_sda_migration.py` | Pure stdlib 15-gate fail-safe readiness engine & wave sizer CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | 7-site synthetic program fixture exercising all 6 statuses and all 7 decisions. |
| `test_sda_migration.py` | `unittest` suite (8 tests): full matrix, `GO_PILOT`, empty fail-closed, missing timestamp, `STALE`, disallowed `NOT_APPLICABLE`, malformed JSON/missing file, CLI exit code & wave sizing. |
| `README.md` | Lab guide, gate catalog, exit codes, and references. |

## Usage

```sh
python3.15 -B labs/sda-migration-readiness-engine/assess_sda_migration.py --input labs/sda-migration-readiness-engine/sample_input.json
python3.15 -B labs/sda-migration-readiness-engine/assess_sda_migration.py --input labs/sda-migration-readiness-engine/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-migration-readiness-engine -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `GO` — all evaluated sites are `GO_PILOT` or `GO_WAVE`. |
| `1` | `HOLD_OR_CONDITIONAL` — no `NO_GO`, but at least one `CONDITIONAL_GO` or `HOLD_*`. |
| `2` | `NO_GO` — at least one `NO_GO` site, missing file, malformed JSON, or invalid schema. |

## References

- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
- [Cisco SD-Access Brownfield Migration Guide](https://www.cisco.com/c/en/us/solutions/enterprise-networks/software-defined-access/index.html)
