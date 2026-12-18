> **Environment Notice:** Requires Linux VM / Proxmox Containerlab (Not Executed on Windows Host)

# Scenario 3 — Dual-ASBR Two-Way Redistribution Loop & Route-Tag + AD Fix (`OSPFv2` <-> `IS-IS`)

## Topology & Addressing

| Node | Domain / Protocol | Loopback / Prefix | `eth1` | `eth2` | Protection Applied |
| --- | --- | --- | --- | --- | --- |
| `domain-a` | OSPFv2 Area 0 (AD 110) | `10.255.1.10/32`, `192.0.2.1/24` | `10.0.1.2/30` (`asbr1`) | `10.0.2.2/30` (`asbr2`) | Pure OSPF Area 0 core |
| `domain-b` | IS-IS L2 Wide (AD 115) | `10.255.2.20/32`, `198.51.100.1/24` (`49.0002...0020.00`) | `10.0.11.2/30` (`asbr1`) | `10.0.12.2/30` (`asbr2`) | Pure IS-IS Level-2 core |
| `asbr1` | Primary Dual-Domain ASBR | `10.255.1.1/32` (`49.0002...0001.00`) | `10.0.1.1/30` (OSPF) | `10.0.11.1/30` (IS-IS) | Tags `115`/`110` deny+stamp, `distance ospf external 150` |
| `asbr2` | Backup Dual-Domain ASBR | `10.255.1.2/32` (`49.0002...0002.00`) | `10.0.2.1/30` (OSPF) | `10.0.12.1/30` (IS-IS) | Tags `115`/`110` deny+stamp, `distance ospf external 150` |

## Why Two-Way Redistribution Loops Without Tags & AD Tuning

OSPF carries a default Administrative Distance of `110` (both internal and external Type-5 routes), whereas IS-IS carries AD `115`. When `asbr1` redistributes `198.51.100.0/24` from IS-IS into OSPF, `asbr2` receives the same prefix via OSPF External (AD `110`) and IS-IS L2 (AD `115`). Without protection:
1. `asbr2` installs the OSPF External route pointing back through `domain-a -> asbr1` (AD `110 < 115`) instead of its direct link to `domain-b`.
2. `asbr2` re-redistributes that OSPF-learned prefix back into IS-IS, creating sub-optimal hairpinning and transient routing loops whenever `asbr1` or a domain link flaps.

**Baseline Fix Implemented Here:**
- `RM-ISIS-TO-OSPF` stamps `tag 115` on IS-IS prefixes entering OSPF and denies `match tag 110` first.
- `RM-OSPF-TO-ISIS` stamps `tag 110` on OSPF prefixes entering IS-IS and denies `match tag 115` first.
- `distance ospf intra-area 110 inter-area 110 external 150` raises OSPF External AD above IS-IS (`150 > 115`) so `asbr1` and `asbr2` always prefer native IS-IS L2 paths to `domain-b` prefixes.

## Deployment

```sh
cd labs/frr-proxmox-routing-labs/redist-two-way-tag-fix
sudo containerlab deploy -t redist-two-way-tag-fix.clab.yml
```

## Verification Commands

1. Confirm OSPF and IS-IS adjacencies on both ASBRs:
   ```sh
   docker exec clab-redist-two-way-tag-fix-asbr1 vtysh -c "show ip ospf neighbor" -c "show isis neighbor"
   docker exec clab-redist-two-way-tag-fix-asbr2 vtysh -c "show ip ospf neighbor" -c "show isis neighbor"
   ```
2. Verify tag propagation and clean single-domain preference on `asbr2`:
   ```sh
   docker exec clab-redist-two-way-tag-fix-asbr2 vtysh -c "show ip route 198.51.100.0/24" -c "show ip ospf database external 198.51.100.0"
   ```
   Expect `asbr2` to install `198.51.100.0/24` via **IS-IS (`I L2`)** directly to `10.0.12.2` (not OSPF via `domain-a`), while OSPF Type-5 LSAs carry `Route Tag: 115`.
3. Verify end-to-end synthetic reachability between `domain-a` and `domain-b`:
   ```sh
   docker exec clab-redist-two-way-tag-fix-domain-a ping -I 192.0.2.1 -c 3 198.51.100.1
   ```

## Failure-Injection Experiment (Observe AD 110 < 115 Feedback Loop)

1. **Inject Unfiltered Two-Way Redistribution on `asbr2`:**
   ```sh
   docker exec clab-redist-two-way-tag-fix-asbr2 vtysh -c "conf t" \
     -c "router ospf" -c "no distance ospf" -c "redistribute isis" \
     -c "router isis DOMAIN-B" -c "redistribute ipv4 ospf level-2"
   ```
   Run `show ip route 198.51.100.0/24` on `asbr2`: notice `asbr2` immediately switches its active route from direct IS-IS (`10.0.12.2`, AD 115) to **OSPF External (`10.0.2.2`, AD 110)** via `domain-a` and feeds the route back into IS-IS!
2. **Restore Tag & AD Protection (Rollback):**
   ```sh
   docker exec clab-redist-two-way-tag-fix-asbr2 vtysh -c "conf t" \
     -c "router ospf" -c "distance ospf intra-area 110 inter-area 110 external 150" -c "redistribute isis route-map RM-ISIS-TO-OSPF" \
     -c "router isis DOMAIN-B" -c "redistribute ipv4 ospf level-2 route-map RM-OSPF-TO-ISIS"
   ```
   Confirm `show ip route 198.51.100.0/24` returns immediately to direct IS-IS (`10.0.12.2`).

## Deterministic Rollback & Teardown

```sh
sudo containerlab destroy -t redist-two-way-tag-fix.clab.yml --cleanup
```

## References

- [FRRouting OSPFv2 (`ospfd`) Documentation](https://docs.frrouting.org/en/latest/ospfd.html)
- [FRRouting IS-IS (`isisd`) Documentation](https://docs.frrouting.org/en/latest/isisd.html)
- [RFC 2328 — OSPF Version 2](https://www.rfc-editor.org/info/rfc2328/)
