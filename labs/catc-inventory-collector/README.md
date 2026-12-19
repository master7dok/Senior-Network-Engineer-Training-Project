# Catalyst Center Inventory Collector (`labs/catc-inventory-collector`)

Offline **Python 3.11+ stdlib-only** Catalyst Center inventory collector demonstrating safe `/network-device/count` reconciliation, 1-based pagination (`offset=1, limit<=500`), proactive `X-Auth-Token` refresh, `429 Retry-After` jitter backoff, and quarantine of `Partial Collection Failure` / schema-broken records.

> **Offline Simulation Only:** Connects strictly to injected mock HTTP transports (`MockTransport`) or `sample_input.json` (zero real controller calls, zero hardcoded credentials, TLS strictly verified in client design).

## Learning Objectives
1. Implement 1-based `offset`/`limit<=500` pagination loops without silently dropping devices at page boundaries.
2. Recover safely from simulated HTTP `401` token expiration and HTTP `429 Retry-After` rate limiting without DoSing API gateways.
3. Quarantine `Partial Collection Failure`, missing required fields, and `null` hardware strings before exporting CMDB inventory.

## Important Functions
- `MockTransport.request()`: Reproduces offline `200`, `401`, `429`, `504`, partial pages, and schema changes deterministically.
- `CatCCollector.collect_all()`: Authenticates cleanly, queries `/network-device/count`, iterates pages, handles backoff, deduplicates UUIDs, and validates completeness.
- `audit_collected_records()`: Separates `trusted` (`Reachable + Managed`) vs `quarantined` (`Partial Collection Failure` / stale / incomplete).

## Expected Output & Exit Codes
- `0`: All expected devices collected (`collected == /count`) with `0` partial/corrupt failures.
- `1`: Full fleet collected yet one or more switches sit in `Partial Collection Failure` / `Unreachable` quarantine.
- `2`: Fatal count truncation mismatch, exhausted retries (`429`/`503`), auth failure, or malformed JSON.

## Production Limitations & Extension Exercises
- Simulated HTTP mocks do not verify real live cluster Kong TLS certificates or enterprise DNS availability.
- **Extension 1:** Add optional `family=Switches and Hubs` filter comparison against unfiltered `/count`.
- **Extension 2:** Add per-page latency tracking and dynamic `limit` down-scaling (`500 -> 200`) on `504` timeouts.

## Usage
```bash
python3 -B collect_catc_inventory.py --input sample_input.json
python3 -B -m unittest test_catc_inventory_collector.py
```
