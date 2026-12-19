# 50-Site Cisco-to-Aruba Wi-Fi Migration Readiness Gate

**Offline Python 3.11+ stdlib-only fail-closed cutover gate (`Simulated evidence`)**

## Business Problem

Large multi-site wireless migrations (e.g., Cisco Catalyst 9800 -> HPE Aruba AOS 10 / Central) fail when project trackers allow blank spreadsheet cells to default to "assumed ready." One unverified PoE closet, stale RF survey, or untested NAC shared secret turns a scheduled cutover into an unplanned business outage.

## Input Schema

JSON object with `as_of_date` (ISO-8601 UTC) and `sites` (non-empty array). Every site requires 11 evidence gates:
- Booleans: `rf_survey_signed`, `poe_budget_verified`, `vlan_dhcp_verified`, `nac_radius_verified`, `aruba_central_staged`, `rollback_plan_tested`, `change_window_approved`
- `firmware_parity_status`: must equal `"VERIFIED"`
- `cable_cert_pass_pct`: float `0..100` (must be `>= --min-cable-pct`, default `98.0%`)
- `active_p1_incidents`: non-negative integer (must be `0`)
- `evidence_timestamp`: ISO-8601 timestamp within `--max-evidence-age-days` (default `30` days)

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-site-migration-readiness/evaluate_wifi_migration.py --format md
python3.15 -B labs/wifi-site-migration-readiness/evaluate_wifi_migration.py --format json --fail-on none
python3.15 -B -m unittest discover -s labs/wifi-site-migration-readiness -v
```

Bundled `sample_input.json` contains **50 synthetic sites** (`Device tested: 0`):
- Clean sites are approved `GO` and assigned `WAVE_1` (`<= 40` APs) or `WAVE_2` (`> 40` APs).
- Sites with failed gates (`FALSE`, `PENDING`, `STALE`, `cable_cert_pass_pct < 98%`, `active_p1_incidents > 0`) are marked `NO_GO` / `HOLD`.
- Sites with missing, `null`, wrong-type, or future-skewed evidence are marked `BLOCKED_MISSING_EVIDENCE` / `HOLD`.

Exit codes: `0` (all passed / `--fail-on none`), `1` (bad file/schema/duplicate site ID), `2` (site blocked/no-go).

## Engineering Decisions

- **Fail-closed guarantee**: Missing, `null`, or wrong-type fields are treated explicitly as `BLOCKED_MISSING_EVIDENCE` — never coerced to `False` silently or defaulted to `True`.
- **Freshness enforcement**: Stale evidence older than `30` days triggers `NO_GO`, preventing sign-offs from last quarter's survey from passing cutover.
- **Duplicate protection**: Rejects duplicate `site_id` rows to prevent silent overwrites during portfolio rollups.

## Known Limitations

- Wave sizing threshold (`40` APs) and cable pass threshold (`98.0%`) are configurable program defaults, not universal standards.
- Does not verify cryptographic signatures of attached survey/CAB PDFs; validates structured gate exports.

## Portfolio Presentation Guidance

Present this as a **program-governance automation gate**: demonstrate how converting subjective Go/No-Go calls into a deterministic, CI-friendly exit-code gate eliminates "silent pass" risk across 50+ global sites.
