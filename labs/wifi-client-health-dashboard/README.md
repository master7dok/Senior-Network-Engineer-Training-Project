# Wireless Client Health & Experience KPI Dashboard Builder

**Offline Python 3.11+ stdlib-only KPI aggregator (`Simulated evidence`)**

## Business Problem

Executive dashboards often hide localized wireless pain behind global averages (e.g., 98% fleet onboarding hides one warehouse stuck at 82% due to uplink packet drops or RF retries). Operations teams need client-weighted rollups that separate **wired uplink faults** from **onboarding/RADIUS faults**, **roaming failures**, and **RF contention**.

## Input Schema

JSON object with `window` (optional string) and `ap_metrics` (non-empty array):
- `ap_name`, `site_id` *(non-empty strings)*
- `client_count` *(int >= 0)*
- `onboarding_success_pct`, `roam_success_pct`, `retry_rate_pct`, `channel_util_pct`, `wired_uplink_health_pct` *(float `0..100`)*
- `onboarding_avg_ms`, `roam_avg_ms` *(float >= 0)*

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-client-health-dashboard/build_wifi_health_dashboard.py --format md --top-n 5
python3.15 -B labs/wifi-client-health-dashboard/build_wifi_health_dashboard.py --format json --fail-on-critical
python3.15 -B -m unittest discover -s labs/wifi-client-health-dashboard -v
```

Bundled `sample_input.json` (`Device tested: 0`, 4 sites / 6 APs / 184 clients):
- Ranks `FRA-AP-01` worst (`ONBOARDING_AUTH_DHCP+ROAMING+RF_CONTENTION_RETRIES`).
- Flags `LON-AP-01` with `WIRED_UPLINK` degradation (`84.5%` wired health) so engineers check the switch port before chasing RF.

Exit codes: `0` (report generated), `1` (bad file/schema), `2` (`--fail-on-critical` hit).

## Engineering Decisions

- **Client-weighted aggregation**: Uses `max(client_count, 1)` so high-density APs dominate site health while idle APs never trigger division-by-zero errors.
- **Fault-domain hints**: Separates `WIRED_UPLINK`, `ONBOARDING_AUTH_DHCP`, `ROAMING`, and `RF_CONTENTION_RETRIES` for faster triage routing.
- **Explicit baseline thresholds**: Defaults (`97%` onboarding, `98%` roaming, `20%` retry, `99%` wired) are configurable assumptions, never hardcoded as universal RF standards.

## Known Limitations

- Composite health score formula (`30/25/25/20` weighting) is a tunable operational heuristic; tune weights for voice/warehouse vs guest-heavy environments.
- Expects pre-aggregated interval telemetry; does not query Catalyst Center or Aruba Central APIs directly.

## Portfolio Presentation Guidance

Showcase the **mean-vs-tail insight**: demonstrate how client-weighted aggregation plus wired-vs-wireless fault-domain tagging prevents unnecessary RF site surveys when the real root cause is a flapping switch uplink or saturated RADIUS server.
