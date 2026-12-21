# Nexus Optical Link Budget Calculator Lab

**Physical Layer Optical Engineering Lab · Offline Python 3.11+ standard-library validation**

## Objective

Compute rigorous optical link budgets in dBm/dB for Cisco Nexus transceivers (`10GBASE-LR`, `25GBASE-LR`, `100GBASE-LR4`, `10GBASE-ER`, `10GBASE-ZR`, custom optics) before fiber turn-ups. Handles negative dBm arithmetic cleanly, validates optical parameter boundaries (`tx_min_dbm <= tx_max_dbm`, `rx_sensitivity_dbm < rx_overload_dbm`, non-negative distances/counts), and flags:
- `FAIL_OVERLOAD`: Best-case Rx power exceeds `rx_overload_dbm` (photodiode saturation risk).
- `FAIL_ATTENUATION`: Worst-case Rx power falls below `rx_sensitivity_dbm` (link-down / high-BER deficit).
- `WARN_LOW_MARGIN`: Link meets raw sensitivity but falls short of the required aging/safety `margin_db`.
- `PASS`: Both overload and safety-margin budgets are satisfied.

Zero external packages, zero SSH/SNMP/API calls, and zero credentials are used.

## Input Schema (`sample_input.json`)

Top-level JSON object:
- `project_id` *(string, optional)*: Report identifier.
- `links` *(non-empty list of objects, required)*:
  - `link_id` *(non-empty string, unique, required)*
  - `description` *(string, optional)*
  - `optic_type` *(string, optional)*: Informational label (e.g., `100GBASE-LR4`).
  - `tx_min_dbm`, `tx_max_dbm` *(finite numbers, required)*: Must satisfy `tx_min_dbm <= tx_max_dbm`.
  - `rx_sensitivity_dbm`, `rx_overload_dbm` *(finite numbers, required)*: Must satisfy `rx_sensitivity_dbm < rx_overload_dbm`.
  - `distance_km` *(number >= 0, required)*
  - `attenuation_db_per_km` *(number >= 0, required)*
  - `connectors` *(integer >= 0, required)*: Connector pair count (default `0.5 dB` each, overridable via `connector_loss_db`).
  - `splices` *(integer >= 0, required)*: Splice count (default `0.1 dB` each, overridable via `splice_loss_db`).
  - `margin_db` *(number >= 0, required)*: Aging/safety margin requirement in dB.
  - `inline_attenuator_db`, `patch_panel_loss_db` *(number >= 0, optional, default `0.0`)*.

## Usage Instructions

### Windows PowerShell
```powershell
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-optical-budget/calc_optical_budget.py
$env:PYTHONDONTWRITEBYTECODE='1'; python -B labs/nexus-optical-budget/calc_optical_budget.py --format json
$env:PYTHONDONTWRITEBYTECODE='1'; python -B -m unittest discover -s labs/nexus-optical-budget -v
```

### Linux / macOS
```sh
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-optical-budget/calc_optical_budget.py
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/nexus-optical-budget/calc_optical_budget.py --format json
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/nexus-optical-budget -v
```

## Expected / Documented Output (`Simulated evidence`)

Running against bundled `sample_input.json` exits `2` (`CRITICAL`) with:
- `spine01-leaf01-100g-lr4`: `PASS` (`total_loss=3.08 dB`, `worst_rx=-7.38 dBm`, `net_margin=+0.23 dB`).
- `dci-short-patch-zr-overload`: `FAIL_OVERLOAD` (`best_rx=+2.99 dBm` vs `-7.00 dBm` overload; recommends `>= 10.0 dB` inline attenuator).
- `campus-bldg-c-25g-lr-low-margin`: `WARN_LOW_MARGIN` (`worst_rx=-12.20 dBm` clears `-13.30 dBm` sensitivity by `+1.10 dB`, short of `3.00 dB` margin by `1.90 dB`).
- `remote-pod-10g-lr-excess-loss`: `FAIL_ATTENUATION` (`total_loss=7.60 dB`, `worst_rx=-15.80 dBm` is `1.40 dB` below `-14.40 dBm` sensitivity).
- `dci-zr-with-12db-attenuator`: `PASS` (`12.0 dB` attenuator keeps `best_rx=-9.03 dBm` safely below `-7.00 dBm` overload with `+7.97 dB` net margin).

| Exit Code | Meaning |
| --- | --- |
| `0` | All links `PASS` (or below `--fail-on` threshold). |
| `1` | Input validation error (`tx_min > tx_max`, `rx_sensitivity >= rx_overload`, negative distance/counts, malformed JSON). |
| `2` | One or more links trigger `FAIL_*` (`--fail-on critical`, default) or `WARN_LOW_MARGIN` (`--fail-on warn`). |

## Practical Engineering Interpretation

- **Negative dBm Rigor**: Power levels in dBm subtract linear passive loss in dB (`-4.3 dBm - 3.08 dB = -7.38 dBm`). Safety margin is `worst_case_rx_dbm - rx_sensitivity_dbm - margin_db`.
- **Short-Patch Overload**: High-power `1550 nm` (`ER`/`ZR`) optics plugged into short intra-DC patch cables saturate receiver photodiodes (`FAIL_OVERLOAD`), causing bit errors or permanent damage unless attenuated.
- **Preconditions & Deterministic Rollback**: Verify live DOM (`show interface EthernetX/Y transceiver details`) and clean ferrules before inserting attenuators. Record original patch routing and attenuator dB labels; if insertion drops Rx near sensitivity, revert immediately to the pre-change attenuator/patch baseline.
