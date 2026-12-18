# Cisco Optical Fiber Link Budget & DOM Analyzer Lab

**Physical Layer Optical Engineering Lab · 30 minutes · Offline Python 3.11+ validation**

## Business Objective

Prevent receiver photodiode saturation (`RX Overload` on short `10GBASE-ER`/`10GBASE-ZR` patches), link-down attenuation deficits, modal/chromatic reach violations, and asymmetric simplex strand faults before cutovers by modeling multi-hop passive optical fiber spans and comparing modeled loss against live DOM (`show interfaces transceiver detail`) telemetry.

## Execution Status & Prerequisites

- **Runtime**: Python `3.11+` standard library only (`argparse`, `collections`, `dataclasses`, `json`, `logging`, `math`, `pathlib`, `sys`, `unittest`). Zero pip packages and zero network calls.
- **Supported Optical Presets**: `10GBASE-SR`, `10GBASE-LR`, `10GBASE-ER`, `10GBASE-ZR`, `25GBASE-SR`, `25GBASE-LR`, `100GBASE-SR4`, `100GBASE-LR4`, plus `CUSTOM` optic profiles.
- **Standard Fiber Attenuation Defaults**: `SMF_1310` (`0.35 dB/km`), `SMF_1550` (`0.25 dB/km`), `MMF_OM3` (`3.5 dB/km`), `MMF_OM4` (`3.0 dB/km`), `MMF_OM5` (`3.0 dB/km`), connector pairs (`0.5 dB`), fusion splices (`0.1 dB`), patch panels (`0.5 dB`), and safety/aging margin (`3.0 dB`).

## File Manifest

| File | Purpose |
| --- | --- |
| `calc_optical_budget.py` | Multi-hop fiber optical link budget calculator, attenuator advisor, and DOM asymmetry detector with JSON/Markdown output. |
| `sample_input.json` | 6 synthetic enterprise optical links covering clean `10GBASE-LR`/`100GBASE-LR4` trunks, short `ZR` overload, `OM3` budget deficit, dirty-strand DOM asymmetry, and attenuated `ER`. |
| `test_optical_budget.py` | `unittest` suite verifying span loss math, RX overload & attenuator calculation, low-Rx/margin alerts, DOM asymmetry, bad inputs, and CLI exit codes. |
| `README.md` | Lab documentation, usage commands, expected results, failure modes, and operational rollback safety. |

## Usage Commands & Expected Output (`Simulated evidence`)

1. Run Markdown audit against bundled `sample_input.json` (exits `2` on `CRITICAL` violations):
   ```sh
   python3 -B labs/cisco-optical-budget-calc/calc_optical_budget.py
   ```
   (On Windows with multiple Python installs, invoke `python3.15 -B labs/cisco-optical-budget-calc/calc_optical_budget.py`.)

2. Output pure JSON or export a Markdown report with `--out`:
   ```sh
   python3 -B labs/cisco-optical-budget-calc/calc_optical_budget.py --format json
   python3 -B labs/cisco-optical-budget-calc/calc_optical_budget.py --format md --fail-on none --out /tmp/optical_report.md
   ```

3. Run unit tests:
   ```sh
   python3 -B -m unittest discover -s labs/cisco-optical-budget-calc -v
   ```

### Expected Output Summary (`Simulated evidence`)

- `campus-core-to-dc-lr` (`10GBASE-LR`), `spine-100g-lr4-healthy` (`100GBASE-LR4`), `er-with-attenuator-fixed` (`10GBASE-ER` + `7.0 dB` attenuator): `PASS`.
- `metro-short-patch-zr-overload`: `CRITICAL` (`RX_OVERLOAD_SATURATION` — `+2.99 dBm` best-case Rx vs `-7.0 dBm` overload limit; recommends `>= 10.0 dB` inline attenuator).
- `warehouse-om3-sr-excess-loss`: `CRITICAL` (`LOW_RX_POWER_BUDGET_DEFICIT` and `REACH_LIMIT_EXCEEDED`).
- `campus-east-lr-dirty-strand`: `CRITICAL` (`DOM_ASYMMETRIC_LOSS` — `2.90 dB` `A->B` vs `8.10 dB` `B->A` bidirectional delta `5.20 dB`).

## Failure Handling & Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | All evaluated links pass, or findings fall below `--fail-on` threshold (or `--fail-on none`). |
| `1` | Unreadable file, malformed JSON, negative distance/count, or unknown transceiver/fiber preset. |
| `2` | Detected optical budget or DOM violation meets or exceeds `--fail-on` (`critical` default, `warn`, or `info`). |

## Preconditions, Operational Risks & Deterministic Rollback

> **Warning — Never Loop or Direct-Patch `10GBASE-ER`/`ZR` Optics Without Attenuation:** Connecting high-launch `1550nm` optics across short patch leads can saturate or permanently degrade receiver photodiodes.

1. **Preconditions before inserting/swapping optics or attenuators:**
   - Capture live transceiver metrics via `show interfaces <intf> transceiver detail` (`IOS-XE`) and verify Tx/Rx thresholds before shutting down ports.
   - Inspect and wet-to-dry clean LC/UPC/APC fiber end-faces with an optical inspection scope prior to reseating jumpers.
2. **Deterministic Rollback Procedure:**
   - Preserve original patch path labeling (`A/B` strand polarity) before moving leads.
   - If insertion of an attenuator drops Rx power near sensitivity (`< -12 dBm` on `LR`/`ER`), immediately revert to the recorded attenuator step or previous validated patch pair and re-verify `show interfaces <intf> transceiver`.
