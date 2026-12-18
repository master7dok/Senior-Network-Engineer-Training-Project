> **Environment Notice:** Requires Linux VM / Proxmox Containerlab (Not Executed on Windows Host)

# Scenario 2 — Dual-Homed Enterprise BGP (`AS 65100`), Route Reflector, Communities & RFC 8326 Graceful Shutdown

## Topology & Addressing

| Node | AS | Loopback (`lo`) | Transit Links | Policy Role |
| --- | --- | --- | --- | --- |
| `rr1` | `65100` | `10.255.100.10/32`, `192.0.2.1/24` | `eth1: 10.100.1.2/30`, `eth2: 10.100.2.2/30` | iBGP Route Reflector (`cluster-id 10.255.100.10`), originates `192.0.2.0/24` |
| `edge1` | `65100` | `10.255.100.1/32` | `eth1: 10.0.11.1/30` (`isp1`), `eth2: 10.100.1.1/30`, `eth3: 10.100.12.1/30` | Primary egress (`LP 200`, tags `65100:10`), `next-hop-self`, BFD `100ms x 3` |
| `edge2` | `65100` | `10.255.100.2/32` | `eth1: 10.0.22.1/30` (`isp2`), `eth2: 10.100.2.1/30`, `eth3: 10.100.12.2/30` | Backup egress (`LP 100`, tags `65100:20`), outbound prepend `65100 65100` + `65022:70` |
| `isp1` | `65011` | `10.255.11.1/32`, `198.51.100.1/24`, `203.0.113.1/24` | `eth1: 10.0.11.2/30`, `eth2: 10.0.99.1/30` (`isp2`) | Primary upstream ISP; honors `65535:0` (`GRACEFUL_SHUTDOWN`) |
| `isp2` | `65022` | `10.255.22.1/32`, `198.51.100.1/24`, `203.0.113.1/24` | `eth1: 10.0.22.2/30`, `eth2: 10.0.99.2/30` (`isp1`) | Backup upstream ISP; maps community `65022:70` to `local-preference 70` |

## Deployment

```sh
cd labs/frr-proxmox-routing-labs/bgp-dual-isp-rr-communities
sudo containerlab deploy -t bgp-dual-isp-rr-communities.clab.yml
```

## Verification Commands

1. Confirm OSPFv2 internal reachability and BFD sessions are `Up`:
   ```sh
   docker exec clab-bgp-dual-isp-rr-communities-rr1 vtysh -c "show ip ospf neighbor"
   docker exec clab-bgp-dual-isp-rr-communities-edge1 vtysh -c "show bfd peers"
   ```
2. Verify iBGP RR reflection, communities (`65100:10`, `65100:20`), and best-path selection on `rr1` and `edge2`:
   ```sh
   docker exec clab-bgp-dual-isp-rr-communities-rr1 vtysh -c "show bgp ipv4 unicast 198.51.100.0/24"
   docker exec clab-bgp-dual-isp-rr-communities-edge2 vtysh -c "show bgp ipv4 unicast 198.51.100.0/24"
   ```
   Confirm `edge2` prefers `198.51.100.0/24` via `edge1` (`10.255.100.1`, `LP 200`, community `65100:10`) reflected by `rr1` (`Originator: 10.255.100.1, Cluster list: 10.255.100.10`).
3. Verify inbound traffic engineering on `isp2` (`65022:70` + `as-path prepend`):
   ```sh
   docker exec clab-bgp-dual-isp-rr-communities-isp2 vtysh -c "show bgp ipv4 unicast 192.0.2.0/24"
   ```
   Confirm `isp2` selects the transit path via `isp1 -> edge1` (`LP 100`) instead of its direct customer link (`LP 70` triggered by `65022:70`).
4. Verify end-to-end synthetic reachability from `rr1` (`192.0.2.1`) to `198.51.100.1`:
   ```sh
   docker exec clab-bgp-dual-isp-rr-communities-rr1 ping -I 192.0.2.1 -c 3 198.51.100.1
   ```

## Failure-Injection & Maintenance Experiments

1. **RFC 8326 Graceful Shutdown (`bgp graceful-shutdown`) on `edge1`:**
   - Put `edge1` into maintenance without hard-clearing BGP:
     ```sh
     docker exec clab-bgp-dual-isp-rr-communities-edge1 vtysh -c "conf t" -c "router bgp 65100" -c "bgp graceful-shutdown"
     ```
   - Inspect `isp1` and `rr1` (`show bgp ipv4 unicast 192.0.2.0/24` / `198.51.100.0/24`): routes via `edge1` now carry `65535:0` (`GRACEFUL_SHUTDOWN`) and drop to `LP 0`, cleanly draining outbound & inbound flows onto `edge2 -> isp2` before `edge1` is taken offline.
   - Roll back with `no bgp graceful-shutdown`.
2. **Broken `send-community` Reflection Trap:**
   - Temporarily remove `neighbor IBGP-CLIENTS send-community both` on `rr1`. Observe `edge2` stops seeing `65100:10` and `65535:0` on reflected prefixes. Restore immediately.

## Deterministic Rollback & Teardown

```sh
sudo containerlab destroy -t bgp-dual-isp-rr-communities.clab.yml --cleanup
```

## References

- [FRRouting BGP (`bgpd`) Documentation](https://docs.frrouting.org/en/latest/bgp.html)
- [FRRouting BFD (`bfdd`) Documentation](https://docs.frrouting.org/en/latest/bfd.html)
- [RFC 4271 — Border Gateway Protocol 4 (BGP-4)](https://www.rfc-editor.org/info/rfc4271/)
- [RFC 4456 — BGP Route Reflection](https://www.rfc-editor.org/info/rfc4456/)
- [RFC 8326 — Graceful BGP Session Shutdown](https://www.rfc-editor.org/info/rfc8326/)
