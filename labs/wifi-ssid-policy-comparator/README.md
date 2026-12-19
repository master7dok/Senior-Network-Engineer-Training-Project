# Cisco C9800 vs Aruba AOS 10 SSID / Policy Parity Comparator

**Offline Python 3.11+ stdlib-only wireless policy diff engine (`Simulated evidence`)**

## Business Problem

During Cisco-to-Aruba migrations (or multi-vendor enterprise operations), subtle terminology differences (`Mandatory` vs `Required`, `Enhanced-Open` vs `OWE`, WLAN/Policy Profile vs SSID/Role) obscure real security regressions: downgraded WPA3/PMF, missing VLAN alignment, dropped ACL rules, or 6 GHz enabled without mandatory PMF.

## Input Schema

JSON object containing two arrays:
- `cisco_c9800_wlans`
- `aruba_aos10_ssids`

Each entry specifies: `ssid`, `profile_name` / `role_name`, `security`, `pmf`, `vlan_id` (`1..4094`), `ft_11r` (bool), `aaa_override` (bool), `client_isolation` (bool), `bands` (`["2.4", "5", "6"]`), `acl_rules` (list of rule names).

## Usage & Expected Output (`Simulated evidence`)

```powershell
python3.15 -B labs/wifi-ssid-policy-comparator/compare_ssid_policies.py --format md
python3.15 -B labs/wifi-ssid-policy-comparator/compare_ssid_policies.py --format json --fail-on none
python3.15 -B -m unittest discover -s labs/wifi-ssid-policy-comparator -v
```

Bundled `sample_input.json` (`Device tested: 0`):
- `GUEST-OPEN`: **full parity** (normalizes Cisco `Enhanced-Open` == Aruba `OWE`).
- `CORP-ENT`: **CRITICAL drift** (WPA3-Ent -> WPA2-Ent downgrade, PMF downgrade, 6 GHz non-compliance, missing `DENY-RFC1918-MGMT` ACL, `ft_11r` mismatch).
- `IOT-MPSK`: **CRITICAL drift** (VLAN `250` vs `251`, client isolation disabled on Aruba, extra `ALLOW-NTP` rule).

Exit codes: `0` (in parity / `--fail-on none`), `1` (invalid file/schema/duplicate SSID), `2` (drift threshold hit).

## Engineering Decisions

- **Vendor alias normalization**: Maps equivalent terms (`Mandatory`/`Required`, `Capable`/`Optional`, `Enhanced-Open`/`OWE`) before diffing so reports surface **real** drift, not naming noise.
- **6 GHz compliance guard**: Automatically flags any SSID broadcasting on 6 GHz without WPA3/OWE + PMF `REQUIRED`.
- **Asymmetric severity**: Downgrades (e.g., PMF Required -> Optional, client isolation True -> False) are `CRITICAL`; upgrades are `WARN` for intentional change awareness.

## Known Limitations

- Compares ACL rule names/sets rather than parsing full L3/L4 ACE IP/port expansions.
- Does not parse native IOS XE CLI text or Aruba Central JSON directly; expects extracted normalized records (see sibling lab `wifi-cisco-aruba-normalizer` for vendor ingestion patterns).

## Portfolio Presentation Guidance

Present this as a **migration security-parity gate**: proves zero accidental downgrade of encryption, PMF, VLAN segmentation, or guest isolation when cutting over SSIDs between Cisco and Aruba controllers.
