# SD-Access LISP Map-Cache & Database Analyzer

**Cisco SD-Access Control-Plane Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — all IP addresses use RFC 1918 (`10.0.0.0/8`) and RFC 5737 (`198.51.100.0/24`) synthetic fixtures.

## Objective

Audit Cisco SD-Access LISP Map-Server registrations and ITR/Edge map-cache snapshots to detect:
- Silent hosts (`LISP_SILENT_HOST`): registered EIDs exceeding `silent_host_age_sec` with `0` inbound packets.
- Duplicate EIDs across RLOCs (`LISP_DUPLICATE_EID_MULTI_RLOC`): non-anycast EIDs registered simultaneously on multiple RLOCs (anycast gateways with `"anycast": true` are exempted).
- Missing registrations (`LISP_MISSING_REGISTRATION`) and roam registration mismatches (`LISP_ROAM_REGISTRATION_MISMATCH`).
- Stale roamed RLOC entries (`LISP_STALE_ROAMED_RLOC`) outside the configured `stale_roam_grace_sec` window.
- Negative map-reply drops (`LISP_NEGATIVE_REPLY_DROP`) with non-zero drop hits or `drop`/`negative-reply` actions.

## File Manifest

| File | Purpose |
| --- | --- |
| `analyze_lisp_mapcache.py` | Pure stdlib LISP map-cache/database auditor CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic campus snapshot triggering all detections (while exempting anycast gateway `10.10.20.254/32`). |
| `test_lisp_mapcache.py` | `unittest` suite (7 tests): clean, sample detections, boundary threshold, grace window, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, exit codes, and remediation notes. |

## Usage

```sh
python3.15 -B labs/sda-lisp-mapcache-analyzer/analyze_lisp_mapcache.py --input labs/sda-lisp-mapcache-analyzer/sample_input.json
python3.15 -B labs/sda-lisp-mapcache-analyzer/analyze_lisp_mapcache.py --input labs/sda-lisp-mapcache-analyzer/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-lisp-mapcache-analyzer -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — no warnings or critical findings. |
| `1` | `WARN` — silent host or warning findings only. |
| `2` | `CRITICAL` — critical LISP anomaly, missing file, malformed JSON, or invalid schema. |

## References

- [RFC 9300 — Locator/ID Separation Protocol (LISP)](https://www.rfc-editor.org/rfc/rfc9300)
- [RFC 9301 — LISP Control Plane](https://www.rfc-editor.org/rfc/rfc9301)
- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
