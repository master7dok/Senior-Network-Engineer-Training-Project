> **Environment Notice:** Requires Linux VM / Proxmox Containerlab (Not Executed on Windows Host)

# Scenario 1 — Multi-Area OSPFv2: Area 0 Backbone, Area 10 NSSA & Area 20 Totally Stubby

## Topology & Addressing

| Node | Role | Loopback (`lo`) | Area 10 (`eth1`) | Area 20 (`eth2`/`eth1`) | External Prefix |
| --- | --- | --- | --- | --- | --- |
| `r1-abr` | ABR (Areas 0, 10, 20) | `10.255.0.1/32` (Area 0) | `10.0.12.1/30` (NSSA) | `10.0.13.1/30` (Totally Stubby) | Translates Type-7 -> Type-5 |
| `r2-asbr-nssa` | NSSA ASBR | `10.255.0.2/32` (Area 10) | `10.0.12.2/30` (NSSA) | — | `198.51.100.1/24` (Type-7 `N2`) |
| `r3-stub` | Totally Stubby Router | `10.255.0.3/32` (Area 20) | — | `10.0.13.2/30` (Stub) | Receives only `O*IA 0.0.0.0/0` |

## Deployment

```sh
cd labs/frr-proxmox-routing-labs/ospf-multiarea-nssa
sudo containerlab deploy -t ospf-multiarea-nssa.clab.yml
```

## Verification Commands

1. Confirm both OSPF adjacencies reach `Full` on `r1-abr`:
   ```sh
   docker exec clab-ospf-multiarea-nssa-r1-abr vtysh -c "show ip ospf neighbor"
   ```
2. Verify Type-7 LSA origination on `r2-asbr-nssa` and Type-7 -> Type-5 translation on `r1-abr`:
   ```sh
   docker exec clab-ospf-multiarea-nssa-r2-asbr-nssa vtysh -c "show ip ospf database nssa-external"
   docker exec clab-ospf-multiarea-nssa-r1-abr vtysh -c "show ip ospf database external"
   ```
   Confirm `198.51.100.0/24` appears as Type-7 (`NSSA-External`) in Area 10 and is translated to Type-5 (`AS-External`) in Area 0 by `r1-abr` (`10.255.0.1`).
3. Verify Area 20 Totally Stubby isolation on `r3-stub`:
   ```sh
   docker exec clab-ospf-multiarea-nssa-r3-stub vtysh -c "show ip route ospf"
   ```
   Expect **zero** Type-5 external LSAs (`198.51.100.0/24` is suppressed) and **zero** inter-area specifics beyond `O*IA 0.0.0.0/0` pointing to `10.0.13.1`.
4. Confirm end-to-end reachability from `r3-stub` to `198.51.100.1` via the ABR default route:
   ```sh
   docker exec clab-ospf-multiarea-nssa-r3-stub ping -I 10.255.0.3 -c 3 198.51.100.1
   ```

## Failure-Injection Experiments

1. **Stub Flag Mismatch (Adjacency Drop):**
   - On `r3-stub`, remove `area 0.0.0.20 stub` (`vtysh -c "conf t" -c "router ospf" -c "no area 0.0.0.20 stub"`).
   - Observe `show ip ospf neighbor` drops because OSPF Hellos carry mismatched `E-bit` (External Routing Capability) flags (`0` vs `1`).
   - Restore `area 0.0.0.20 stub` and confirm adjacency returns to `Full`.
2. **NSSA `no-summary` vs Default Origination:**
   - On `r1-abr`, remove `default-information-originate` from `area 0.0.0.10 nssa`. Notice `r2-asbr-nssa` loses its default `O*N2 0.0.0.0/0` toward `r3-stub` (`10.255.0.3/32`), even though `r1-abr` still knows `10.255.0.3/32`, unless `area 0.0.0.10 nssa no-summary` or `default-information-originate` is present.

## Deterministic Rollback & Teardown

```sh
sudo containerlab destroy -t ospf-multiarea-nssa.clab.yml --cleanup
```

## References

- [FRRouting OSPFv2 (`ospfd`) Documentation](https://docs.frrouting.org/en/latest/ospfd.html)
- [RFC 2328 — OSPF Version 2](https://www.rfc-editor.org/info/rfc2328/)
- [RFC 3101 — The OSPF Not-So-Stubby Area (NSSA) Option](https://www.rfc-editor.org/info/rfc3101/)
