# EU/ETSI Wi-Fi RF Profile Compliance Auditor (`labs/wifi-rf-profile-compliance`)

Deterministic **Python 3.11+ stdlib-only** policy auditor evaluating 2.4 GHz, 5 GHz (UNII-1/2/2e/SRD), and 6 GHz LPI RF profiles against EU/ETSI-inspired regulatory and enterprise best-practice rules.

> **Disclaimer:** Uses simplified educational rules inspired by ETSI EN 300 328 / EN 301 893 / EN 303 687. Always verify current national regulator requirements before deploying production RF profiles.

## Business Problem
Copying US/FCC RF templates into European sites silently causes illegal transmit power (especially on 5 GHz SRD channels 149–165 where EU baseline is `14 dBm` vs FCC `30 dBm`), missing DFS/TPC controls, or outdoor use of 6 GHz Low Power Indoor (LPI) channels.

## Input Schema
- `profiles[]`: `{profile_name, band ("2.4GHz"|"5GHz"|"6GHz"), channel_width_mhz, max_tx_eirp_dbm, min_mandatory_rate_mbps, channels[], dfs_enabled?, tpc_enabled?, deployment ("indoor"|"outdoor"), device_class_6ghz?}`
- `policy` (optional): override enterprise caps (`max_5ghz_width_mhz`, `min_rate_24_mbps`, `min_rate_5_mbps`, `min_rate_6_mbps`).

## Expected Output
- `disclaimer`, `policy`
- `summary`: `profile_count`, `compliant_count`, `non_compliant_count`, `regulatory_violation_count`, `policy_violation_count`, `advisory_count`.
- `profiles[]`: status (`COMPLIANT`, `COMPLIANT_WITH_ADVISORIES`, `NON_COMPLIANT`) and itemized findings with `rule_id`, `severity`, `category`, `actual`, `limit`, `message`, `remediation`.

### Exit Codes
- `0`: All profiles compliant (advisories allowed).
- `1`: One or more `REGULATORY_VIOLATION` or `POLICY_VIOLATION` findings.
- `2`: Malformed JSON or invalid profile parameters.

## Engineering Decisions
- **TPC 3 dB Step-Down Modeling:** Automatically lowers permitted UNII-2 / UNII-2e limits by `3 dB` (`23 -> 20 dBm`, `30 -> 27 dBm`) when `tpc_enabled=false`.
- **6 GHz PSD + Total EIRP Cap:** Evaluates `min(23 dBm, 10 + 10*log10(width_mhz))` for LPI profiles and emits non-blocking advisories for non-PSC channels.
- **Weather-Radar CAC Awareness:** Separates informational advisories (ch 120–128 10-min CAC) from hard violations.

## Known Limitations
- Does not model national exceptions (e.g., country-specific AFC/SP/VLP 6 GHz allowances).
- Evaluates profile definitions rather than per-AP dynamic TPC/RRM runtime power states.

## Portfolio Presentation Guidance
Emphasize catching cross-region template mistakes in CI/CD before pushing profiles to a C9800 or Catalyst Center — highlight the EU SRD 14 dBm trap, TPC step-down math, and 6 GHz LPI outdoor check.

## Usage
```bash
python3.15 -B check_rf_profile.py --input sample_input.json
python3.15 -B -m unittest discover -s . -v
```
