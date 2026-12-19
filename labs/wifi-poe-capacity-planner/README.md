# Wi-Fi 6E / Wi-Fi 7 PoE Capacity Planner (`CW9166` / `CW9176` / `CW9178`)

**Offline Python 3.11+ stdlib-only PoE & N+1 failover planning calculator (`Simulated evidence`)**

## Business Problem

Wi-Fi 6E and Wi-Fi 7 APs (`CW9166`, `CW9176`, `CW9178`) draw significantly more power than legacy 802.11ac APs. Deploying them onto `802.3at`-only closets, `115V`-derated PSUs, or hot IDF closets silently triggers radio fallback (reduced MIMO / disabled 6 GHz / disabled USB) or causes cascading AP drops during a single PSU failure.

## Input Schema

JSON object with `site` (optional string) and `switches` (required non-empty array):
- `switch_id` *(string)*, `poe_port_class` (`802.3af` | `802.3at` | `802.3bt_60w` | `802.3bt_90w`)
- `input_voltage_v` (`115` | `230`, default `230`), `ambient_temp_c` (default `25.0`)
- `chassis_overhead_w`, `max_poe_budget_w`, `non_ap_load_w`
- `psus`: list of `{"watts_230v": number, "watts_115v": optional number}`
- `ap_groups`: list of `{"model": "CW9166*"|"CW9176*"|"CW9178*", "count": int, "usb_enabled": bool}`

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-poe-capacity-planner/plan_wifi_poe.py --format md
python3.15 -B labs/wifi-poe-capacity-planner/plan_wifi_poe.py --format json --fail-on none
python3.15 -B -m unittest discover -s labs/wifi-poe-capacity-planner -v
```

Bundled `sample_input.json` (`Device tested: 0`):
- `sw-fl1-bt-ok`: `PASS` (`802.3bt_60w`, `230V`, clean N+1 reserve)
- `sw-fl2-115v-warn`: `WARN` (`115V` derating + `44C` thermal derating + `CW9178` `802.3at` radio fallback)
- `sw-fl3-n1-fail`: `CRITICAL` (`N_PLUS_1_FAILOVER_DEFICIT` on 24x `CW9178I`)
- `sw-idf-af-bad`: `CRITICAL` (`802.3af` critical AP underpower + single PSU)

Exit codes: `0` (clean / below `--fail-on`), `1` (invalid file/schema), `2` (finding threshold reached).

## Engineering Decisions

- **Conservative planning assumptions**: AP wattages (`45W`/`51W`/`60W` base + USB add-on) are explicitly modeled as planning defaults and documented for datasheet confirmation per exact SKU (`I`/`D1`/`E`) and regulatory domain.
- **Layered derating**: Applies both `115V` PSU derating (default `0.79x` when `watts_115v` omitted) and thermal derating above `40°C` (`-1.5%/°C`, floor `0.70x`).
- **Dual failure check**: Evaluates nominal budget **and** worst-case single-PSU loss (`N+1`).

## Known Limitations

- Does not compute IEEE 802.3 cable-length DC resistance loss per run (users should add site-specific margin for >75m Cat6/Cat6A runs).
- Assumes all APs request full class allocation; does not model LLDP dynamic power negotiation savings.
- Datasheet wattages evolve across firmware/hardware revisions — treat tool output as design pre-check, not final electrical sign-off.

## Portfolio Presentation Guidance

Highlight this lab as a **pre-procurement cost-avoidance gate**: prevents multi-thousand-dollar closet retrofits by catching `115V` derating, `802.3at` Wi-Fi 7 radio fallback, and single-PSU brownout risks in CI before BoM approval.
