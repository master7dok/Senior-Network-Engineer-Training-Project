# EVPN VXLAN MTU & Encapsulation Overhead Calculator Lab

> **Simulated evidence (Device tested: 0):** All MTU, encapsulation overhead, PMTUD, and TCP MSS calculations run offline against synthetic profile inputs.

## Objective

Compute exact byte-level VXLAN encapsulation overhead and detect silent PMTUD blackholes before deploying EVPN overlays:

- Distinguish **IPv4 outer (`20B`)** vs **IPv6 outer (`40B`)** headers
- Account for **VXLAN (`8B`) + UDP (`8B`) + outer Ethernet (`14B`, optional `+4B` outer 802.1Q)**, **inner Ethernet (`14B`, optional `+4B` inner 802.1Q)**, optional **FCS (`4B`)**, and **extra tunnel overhead**
- Compute **minimum required underlay IP MTU**, **underlay L2 payload MTU**, and **full wire Ethernet MTU**
- Evaluate **DF-bit PMTUD blackhole risk** and compute safe **TCP MSS clamping** values
- Reject negative, zero, boolean-type, or out-of-bounds inputs fail-closed

## Files

- `calc_vxlan_mtu.py` — Offline VXLAN MTU & MSS calculator CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic multi-scenario fixture (jumbo IPv4 pass, 1500B DF-bit blackhole fail, and IPv6 jumbo pass)
- `test_vxlan_mtu.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering interpretation

## Input Schema

Supports either a single profile object or `{ "scenarios": [ <profile>, ... ] }`:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | No | Scenario identifier |
| `outer_ip_version` | `4` \| `6` | No | Outer VTEP IP version (default `4`) |
| `inner_ip_version` | `4` \| `6` | No | Inner tenant IP version (default `4`) |
| `inner_ip_mtu` | `integer (68..65535)` | No | Inner tenant IP MTU (default `1500`, `>=1280` for IPv6) |
| `configured_underlay_ip_mtu` | `integer (68..65535)` | Yes | Underlay routed IP MTU |
| `configured_underlay_eth_mtu` | `integer (68..65535)` | No | Optional underlay L2 frame ceiling |
| `outer_8021q` | `boolean` | No | Add 4B outer 802.1Q tag (default `false`) |
| `inner_8021q` | `boolean` | No | Add 4B inner 802.1Q tag (default `false`) |
| `include_fcs` | `boolean` | No | Include 4B Ethernet FCS in wire total (default `false`) |
| `extra_overhead_bytes` | `integer (0..1024)` | No | Additional tunnel bytes (default `0`) |
| `df_bit` | `boolean` | No | Outer/inner DF=1 enforcement (default `true`) |
| `pmtud_icmp_allowed` | `boolean` | No | Whether ICMP Frag-Needed / PTB reaches sender (default `false`) |
| `tcp_options_bytes` | `integer (0..40)` | No | Extra TCP options bytes subtracted from MSS (default `0`) |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -B -m unittest discover -s labs/evpn-mtu-calculator -v
python -B labs/evpn-mtu-calculator/calc_vxlan_mtu.py --input labs/evpn-mtu-calculator/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -B -m unittest discover -s labs/evpn-mtu-calculator -v
PYTHONDONTWRITEBYTECODE=1 python3 -B labs/evpn-mtu-calculator/calc_vxlan_mtu.py --input labs/evpn-mtu-calculator/sample_input.json
```

## Expected / Documented Output (`Simulated evidence`)

Running `calc_vxlan_mtu.py` against `sample_input.json` evaluates 3 scenarios (`status: "FAIL"`, exit code `2`):

1. `DC-JUMBO-IPV4-UNTAGGED`: `50B` IP encap overhead (`1550B` underlay IP MTU required <= `9216B`) -> `PASS`, `recommended_tcp_mss: 1460`.
2. `WAN-1500B-IPV4-DF-BLACKHOLE`: `54B` IP encap overhead (`inner_8021q=true`) on `1500B` underlay with `df_bit=true` -> `FAIL` (`HIGH` PMTUD blackhole risk, `max_safe_inner_ip_mtu: 1446`, `recommended_tcp_mss: 1406`).
3. `IPV6-UNDERLAY-9000B-JUMBO`: `70B` IP encap overhead (`1570B` underlay IP MTU required <= `9000B`) -> `PASS`, `recommended_tcp_mss: 1428` (accounting for IPv6 40B + TCP 20B + 12B options).

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `PASS` — All scenarios fit within configured underlay MTU |
| `1` | `WARN` — Underlay deficit mitigated only by IPv4 outer fragmentation (`df_bit=false`) |
| `2` | `FAIL` or `ERROR` — DF-bit / IPv6 PMTUD blackhole risk or invalid input |

## Practical Engineering Interpretation

1. **50B vs 54B vs 70B Rule of Thumb:** Standard IPv4 VXLAN adds `50B` inside the outer IP payload (`20 IP + 8 UDP + 8 VXLAN + 14 inner Eth`), rising to `54B` with inner 802.1Q or `70B` with IPv6 VTEPs. Always size underlay IP MTU to at least `1550B–1600B` (or `9216B` standard DC jumbo).
2. **When Underlay MTU Cannot Be Raised (e.g., 1500B WAN DCI):** Because VTEPs set `DF=1` on outer headers and ICMP Frag-Needed is often dropped or unactionable for L2-encapsulated hosts, clamp host/SVI TCP MSS (`1410B` for 50B overhead, `1406B` for 54B overhead) to prevent silent large-transfer hangs.
