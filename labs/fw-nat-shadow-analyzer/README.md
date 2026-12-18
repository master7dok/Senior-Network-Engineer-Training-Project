# Firewall NAT & Rule-Shadow Analyzer (`Python 3.11+` Stdlib Only)

Validates PAN-OS (`Pre-NAT IP / Post-NAT Zone`) and Check Point R82 (`Pre-NAT Policy / Manual NAT Proxy ARP`) rulebases offline.

## Checks Enforced
1. **PAN-OS DNAT Zone Semantics (`PANOS_DNAT_WRONG_DST_ZONE`):** Verifies security rules match the **Post-NAT destination zone**.
2. **Pre-NAT vs Post-NAT IP Match (`SECURITY_RULE_USED_POSTNAT_IP`):** Flags rules matching translated private IPs instead of Pre-NAT VIPs.
3. **Check Point Manual NAT Proxy ARP (`CP_MANUAL_NAT_MISSING_PROXY_ARP`):** Catches missing Gaia `local.arp` entries on manual NAT VIPs.
4. **Shadowing & Cleanup Auditing (`SHADOWED_SECURITY_RULE`, `CLEANUP_DROP_UNLOGGED`):** Detects broader earlier rules hiding narrower rules and unlogged cleanup drops.

## Usage
```bash
python3 -B labs/fw-nat-shadow-analyzer/analyze_nat_shadow.py --format json
python3 -B labs/fw-nat-shadow-analyzer/test_nat_shadow.py
```
