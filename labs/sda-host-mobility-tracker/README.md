# SD-Access Host Mobility & Roam Event Tracker

**Cisco SD-Access Mobility Lab · Offline Python 3.11+ stdlib only**

> **Evidence Status**: `Simulated evidence (Device tested: 0)` — all IP addresses use RFC 1918 (`10.0.0.0/8`) synthetic fixtures.

## Objective

Replay chronological (including out-of-order ingested) synthetic host roam event logs across Fabric Edge nodes to detect:
- Flapping hosts (`HOST_FLAPPING`): `> flap_roam_threshold` roams inside `flap_window_sec` (sliding window).
- Stale previous-RLOC caches (`STALE_PREV_RLOC_CACHE`): `cache_update` events or `map_cache_snapshots` referencing an old RLOC past `stale_cache_grace_sec`.
- Missing deregistration notices (`MISSING_DEREGISTRATION`): no `deregister` event from the old RLOC within `dereg_grace_sec`.
- Roam sequence RLOC mismatches (`ROAM_SEQUENCE_RLOC_MISMATCH`): reported `prev_rloc` differs from the tracked authoritative RLOC.

## File Manifest

| File | Purpose |
| --- | --- |
| `track_host_mobility.py` | Pure stdlib host mobility replay & anomaly detector CLI (`--input`, `--format text\|json`). |
| `sample_input.json` | Synthetic roam log triggering flapping, stale previous-RLOC cache, and missing deregistration. |
| `test_host_mobility.py` | `unittest` suite (8 tests): clean roam, sample detections, threshold boundary, out-of-order replay, missing-dereg WARN exit 1, malformed JSON, missing file, CLI exit code. |
| `README.md` | Lab guide, usage, exit codes, and references. |

## Usage

```sh
python3.15 -B labs/sda-host-mobility-tracker/track_host_mobility.py --input labs/sda-host-mobility-tracker/sample_input.json
python3.15 -B labs/sda-host-mobility-tracker/track_host_mobility.py --input labs/sda-host-mobility-tracker/sample_input.json --format json
PYTHONDONTWRITEBYTECODE=1 python3.15 -B -m unittest discover -s labs/sda-host-mobility-tracker -p "test_*.py" -v
```

## Exit Codes

| Exit Code | Meaning |
| --- | --- |
| `0` | `HEALTHY` — no warnings or critical findings. |
| `1` | `WARN` — warning findings only (missing deregistration / sequence mismatch). |
| `2` | `CRITICAL` — flapping host, stale previous-RLOC cache, missing file, malformed JSON, or invalid schema. |

## References

- [RFC 9300 — Locator/ID Separation Protocol (LISP)](https://www.rfc-editor.org/rfc/rfc9300)
- [RFC 9301 — LISP Control Plane](https://www.rfc-editor.org/rfc/rfc9301)
- [Cisco SD-Access Solution Design Guide](https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html)
