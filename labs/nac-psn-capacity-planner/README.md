# ISE PSN Capacity & Failover Planner (`labs/nac-psn-capacity-planner`)

Deterministic **Python 3.11+ standard-library-only** engineering planner that calculates Cisco ISE distributed PSN sizing, normal vs campus-reboot storm authentication TPS, MnT logging EPS, WAN RTT thresholds (`<100 ms` local vs `>=300 ms` remote PAN replication limits), and `N+1` failover headroom across large enterprise deployments (50 sites / 2,000 switches / 40,000+ endpoints).

> **Operational Honesty:** All fixtures (`sample_input.json`) and persona profiles (`Small VM`/`Medium VM`/`Large VM`/`SNS-3715`/`3755`/`3795`) are synthetic offline capacity calculations (**Device tested: 0**). Always cross-check actual RADIUS/TEAP/posture/pxGrid concurrency against the current *Cisco ISE Performance, Scalability, and Best Practices* guide before procurement.

## Exit Codes
- `0` (`HEALTHY`): Normal and N+1 failover utilization stay within recommended headroom, WAN RTT to PAN is compliant, and burst storm queues remain below threshold.
- `1` (`WARN`): Normal load passes, but peak reboot storm or N+1 PSN failover pushes utilization above warning margin (`>75%`) or WAN RTT sits in `100–299 ms` caution zone.
- `2` (`CRITICAL` / Input Error): Active/N+1 session or TPS capacity exceeded (`>=100%`), PSN PAN-to-PSN latency violates `>=300 ms` limit, insufficient PSNs for `N+1`, or malformed JSON input.

## Usage
```bash
python3 -B plan_psn_capacity.py --input sample_input.json --json-out report.json --md-out report.md
python3 -B -m unittest test_psn_capacity_planner.py
```
