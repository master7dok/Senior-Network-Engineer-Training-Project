# Cisco Catalyst 9300 / 9300X PoE & StackPower Budget Planner Lab

**Access Layer Power Resilience Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent mid-deployment PoE port shedding, unexpected 115V PSU derating (`1900W -> 1500W`), incompatible `C9300LM` PSU orders (`PWR-C1` vs `PWR-C6`), unsupported `C9300L`/`C9300LM` StackPower topologies, single-UPS circuit exposure, and Perpetual/Fast PoE startup brownouts across Catalyst `9300` / `9300X` access closets.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `pathlib`, `sys`, `unittest`). Zero pip packages and zero network calls.
- **Verified Catalyst Datasheet Rules**:
  - `PWR-C1-350WAC` (`350W`), `715WAC-P` (`715W`), `1100WAC-P` (`1100W`), `1900WAC-P` (`1900W @ 230V` / `1500W @ 115V`).
  - `C9300-48P` (`278W` overhead, `437W` w/ 1x715W, `1440W` max), `C9300-48U` (`278W` overhead, `822W` w/ 1x1100W, `1800W` max), `C9300-48H` (`278W` overhead, `2880W` max), `C9300X-48HX` (`510W` overhead, `1390W` w/ 1x1900W@230V, `3290W` max).
  - `C9300LM` requires `PWR-C6-*` (`PWR-C6-600WAC` / `PWR-C6-1KWAC`), never `PWR-C1-*`; neither `C9300L` nor `C9300LM` supports StackPower.
  - PoE classes: `802.3af` (`15.4W`), `802.3at` (`30W`), `UPOE` (`60W`), `802.3bt Class 8` (`90W`).

## File Manifest

| File | Purpose |
| --- | --- |
| `plan_poe_budget.py` | Per-switch & StackPower N+1 PoE planner with 115V/230V derating, UPS circuit loss simulation, and Perpetual/Fast PoE surge checks. |
| `sample_input.json` | 7 synthetic Catalyst switches covering clean `C9300-48U` StackPower, `115V`-derated `C9300X-48HX`, `C9300-48P` N+1 shedding, `C9300LM` PSU mismatch, and `C9300L` StackPower error. |
| `test_poe_budget.py` | `unittest` suite verifying datasheet base budgets, 115V derating, StackPower N+1 & 4-member cap, hardware incompatibilities, bad inputs, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected results, failure modes, and operational rollback safety. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run Markdown report against bundled `sample_input.json` (exits `2` on `CRITICAL` findings):
   ```sh
   python3 -B labs/cisco-poe-budget-planner/plan_poe_budget.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/cisco-poe-budget-planner/plan_poe_budget.py`.)

2. Output JSON or export Markdown to a file:
   ```sh
   python3 -B labs/cisco-poe-budget-planner/plan_poe_budget.py --format json
   python3 -B labs/cisco-poe-budget-planner/plan_poe_budget.py --format md --fail-on none --out /tmp/poe_report.md
   ```

3. Run unit tests:
   ```sh
   python3 -B -m unittest discover -s labs/cisco-poe-budget-planner -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `sp-floor1` (`fl1-acc-01`, `fl1-acc-02`): `PASS` (`3844W` nominal, `2744W` N+1, `1644W` single-UPS survival vs `1431.0W` load).
- `sp-floor2-115v` (`fl2-hx-01`, `fl2-hx-02`): `CRITICAL` (`PSU_115V_DERATING` `1900W -> 1500W`, `STACKPOWER_N_PLUS_1_DEFICIT`, `CIRCUIT_FAILOVER_POE_DEFICIT`, `PERPETUAL_FAST_POE_SURGE_RISK`).
- `idf-48p-shed`: `CRITICAL` (`N_PLUS_1_REDUNDANCY_DEFICIT` — 1 PSU loss reduces budget `1152W -> 437W` vs `900.0W` demand).
- `wh-c9300lm-bad`: `CRITICAL` (`INCOMPATIBLE_PSU_FAMILY` + `STACKPOWER_UNSUPPORTED_PLATFORM`).
- `branch-c9300l-sp`: `CRITICAL` (`STACKPOWER_UNSUPPORTED_PLATFORM`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | All switches and StackPower pools meet N+1 and compatibility checks, or findings fall below `--fail-on`. |
| `1` | Unreadable file, malformed JSON, unsupported model/PSU/PoE class, or `> 2` PSUs in one chassis. |
| `2` | Detected PoE budget or hardware compatibility violation meets `--fail-on` (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Enable `fast-poe` or `poe-ha` Without Verified N+1 Reserve:** Instantaneous PD power-up during cold start or reload can exceed single-PSU capacity and trip upstream PDU breakers if port priorities are unconfigured.

1. **Preconditions before activating StackPower or Perpetual/Fast PoE:**
   - Run `show power inline`, `show env power all`, and `show stack-power` on the stack to confirm every PSU status is `OK` and input line voltage matches design (`208V/230V` for `1900WAC-P`).
   - Apply `power inline port priority high` on critical wireless APs, badge readers, and IP phones prior to increasing `802.3bt` density.
2. **Deterministic Rollback Procedure:**
   - Disable fast/perpetual inline power (`no power inline port poe-ha` / `no power inline port fast-poe`) or reduce `power inline consumption` limits on non-critical ports if `show stack-power` shows `power-budget-exceeded` alarms.
