# ACI Access Policy Dependency Chain Verifier Lab

> **Simulated evidence · Device tested: 0:** All Switch Profiles, Interface Profiles, IPGs, AEPs, Domains, VLAN Pools, and EPG bindings are synthetic offline fixtures based on EuroForge ACI policies.

## Objective

Verify the complete Cisco ACI Access Policy dependency chain end-to-end before declaring a server, ESXi host, or L3Out port operational:

```text
SwitchProfile -> InterfaceProfile (+ Selector) -> IPG -> AEP -> Domain -> VLAN Pool -> EPG (fvRsDomAtt) -> Static Path (fvRsPathAtt)
```

Key guarantees:

- **Structured Verdicts (`pass` / `blocked` / `missing_evidence`)**: Clearly distinguishes complete verified chains (`pass`) from broken policy chains (`blocked`) and incomplete snapshots (`missing_evidence`)
- **Zero False-Pass on Link-Up**: A physical `link_state: "up"` without valid `fvRsDomAtt`, `fvRsPathAtt`, or in-pool `encap_vlan` is **always** `"blocked"` (flagged with `false_pass_prevented: true`)
- **vPC vs Single-Leaf IPG Consistency**: Rejects `leaf_access` IPGs on dual-node attachments and `vpc` IPGs on single-node attachments
- **VLAN Pool & Infra VLAN Guardrails**: Confirms `encap_vlan` sits within the Domain's VLAN Pool, matches static/dynamic allocation mode, and avoids Infra VLAN `3967`

## Files

- `check_access_policies.py` — Offline ACI Access Policy dependency chain verifier CLI (Python 3.11+ stdlib only)
- `sample_input.json` — Synthetic EuroForge attachments (`ERP-DB-VPC`, `WEB-SINGLE-HOST`, `ESX-VMM-VPC`)
- `test_access_policies.py` — Unit tests (`unittest`)
- `README.md` — Lab documentation, input schema, run commands, expected output, and engineering notes

## Input Schema

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `infra_vlan` | `integer (1..4094)` | No | Fabric Infra VLAN (default `3967`) |
| `switch_profiles` | `array[object]` | Recommended | `[{name, node_ids, interface_profiles}]` |
| `interface_profiles` | `array[object]` | Recommended | `[{name, selectors: [{name, ports, ipg}]}]` |
| `interface_policy_groups` | `array[object]` | Recommended | `[{name, type: "leaf_access"\|"pc"\|"vpc", aep}]` |
| `aeps` | `array[object]` | Recommended | `[{name, domains}]` |
| `domains` | `array[object]` | Recommended | `[{name, type: "phys"\|"vmm"\|"l3ext", vlan_pool}]` |
| `vlan_pools` | `array[object]` | Recommended | `[{name, alloc_mode: "static"\|"dynamic", ranges: [{from_vlan, to_vlan}]}]` |
| `epgs` | `array[object]` | Recommended | `[{name, fvRsDomAtt: [...], fvRsPathAtt: [{node_ids, port, encap_vlan}]}]` |
| `target_attachments` | `array[object]` | Yes | Non-empty list of `{attachment_id, epg, node_ids, port, encap_vlan, link_state, requires_path_att?}` |

## Run Commands

### PowerShell (Windows)

```powershell
$env:PYTHONDONTWRITEBYTECODE='1'
python -m unittest discover -s labs/aci-access-policy-checker -v
python labs/aci-access-policy-checker/check_access_policies.py --input labs/aci-access-policy-checker/sample_input.json
```

### Linux / macOS

```bash
PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s labs/aci-access-policy-checker -v
PYTHONDONTWRITEBYTECODE=1 python3 labs/aci-access-policy-checker/check_access_policies.py --input labs/aci-access-policy-checker/sample_input.json
```

## Expected Output (`Simulated evidence · Device tested: 0`)

Running `check_access_policies.py` against `sample_input.json` returns `"verdict": "pass"`, `"status": "PASS"` (exit code `0`):

- `attachments_checked: 3`, `pass_count: 3`, `blocked_count: 0`, `missing_evidence_count: 0`
- `false_pass_prevented_count: 0`

### Exit Codes

| Exit Code | Condition |
| --- | --- |
| `0` | `verdict: "pass"` (`PASS`) — Every attachment's full dependency chain verified end-to-end |
| `1` | `verdict: "missing_evidence"` (`WARN`) — No hard policy block found, but required policy/link evidence is missing or `unknown` |
| `2` | `verdict: "blocked"` (`FAIL`) or `ERROR` — Broken dependency chain, missing encap/domain/path, or invalid input |

## Practical Engineering Interpretation

1. **Physical Link Up (`link_state: "up"`) Means Nothing Without Policy:** In ACI, leaf interfaces come up via CDP/LLDP/LACP before an EPG `fvRsDomAtt` or `fvRsPathAtt` is bound; without a matching domain + VLAN pool + encapsulation, traffic is silently dropped at ingress.
2. **AEP Is the Bridge Between Access Policies and Tenants:** Even if an EPG has `fvRsDomAtt` and `fvRsPathAtt`, omitting the Domain from the IPG's AEP prevents the leaf from instantiating the VLAN on that port.
