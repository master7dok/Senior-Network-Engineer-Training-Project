# BGP Route Leak & AS-Path / Prefix-List Filtering Lab

**Container laboratory · 45 minutes · Offline simulation verified; Containerlab live execution pending**

Diagnose and prevent a BGP route leak (RFC 7908 Type 1) where a dual-homed customer/peer (`r2`, AS 65002) accidentally re-advertises upstream and peer prefixes across eBGP boundaries.

## Execution Status

- **Offline Unit Tests (`test_bgp_leak.py`)**: Verified passing on Python 3.15.3 (stdlib only). Validates topology contract, FRR startup configurations, simulated AS-path/prefix-list leak detection, and deterministic rollback.
- **Containerlab Live Execution**: **Pending** (requires a Linux host with Docker Engine and Containerlab 0.81.1+). All `vtysh` outputs shown below are **Simulated evidence / expected predictions** until executed on a live Containerlab host.

## Resource & Licensing Requirements

- **Compute**: Disposable Linux VM (2 vCPUs, 2 GB RAM, 4 GB free disk).
- **Software**: Linux Docker Engine (`unix:///var/run/docker.sock`), Containerlab `0.81.1+`, Python `3.11+` (stdlib only).
- **Container Image**: `quay.io/frrouting/frr:10.7.1` (open-source FRRouting under GPLv2; no paid appliance license required).
- **Isolation**: Do not run on shared Docker hosts or production networks.

## Topology Diagram

```text
               +-----------------------------------+
               |      r3 (AS 65003 - Upstream)     |
               |   lo: 10.255.3.3/32               |
               |   prefix: 192.0.2.0/24            |
               +--------+-----------------+--------+
                 eth1   |                 | eth2
          172.16.23.3/30|                 |172.16.13.3/30
                        |                 |
          172.16.23.2/30|                 |172.16.13.1/30
                 eth2   |                 | eth2
               +--------+---+         +---+--------+
               | r2         |  eth1   | r1         |
               | (AS 65002) +---------+ (AS 65001) |
               | Leaker/Peer|172.16.  | Customer   |
               +------------+ 12.2/.1 +------------+
               lo: 10.255.2.2/32      lo: 10.255.1.1/32
               203.0.113.0/24         198.51.100.0/24
```

## Addressing Plan

| Router | Container Name | ASN | Loopback (`lo`) | `eth1` | `eth2` | Originated Prefix |
|---|---|---|---|---|---|---|
| `r1` | `clab-academy-bgp-leak-r1` | `65001` | `10.255.1.1/32` | `172.16.12.1/30` (to `r2`) | `172.16.13.1/30` (to `r3`) | `198.51.100.0/24` |
| `r2` | `clab-academy-bgp-leak-r2` | `65002` | `10.255.2.2/32` | `172.16.12.2/30` (to `r1`) | `172.16.23.2/30` (to `r3`) | `203.0.113.0/24` |
| `r3` | `clab-academy-bgp-leak-r3` | `65003` | `10.255.3.3/32` | `172.16.23.3/30` (to `r2`) | `172.16.13.3/30` (to `r1`) | `192.0.2.0/24` |

## Tasks

### 1. Run Offline Verification & Deploy Baseline
1. Run the standalone Python verification suite (no Docker required):
   ```sh
   python3 test_bgp_leak.py -v
   ```
2. Deploy the 3-router FRR topology on a disposable Linux Containerlab host:
   ```sh
   sudo containerlab deploy -t bgp-leak.clab.yml
   sudo containerlab inspect -t bgp-leak.clab.yml
   ```
3. Verify all three eBGP sessions are `Established` and each router receives only expected prefixes.

### 2. Inject Route Leak on `r2`
> [!WARNING]
> **Preconditions & Risk**: Only inject this fault inside the isolated `academy-bgp-leak` lab. Removing outbound route-maps on a production BGP border router causes immediate route leaks and potential traffic blackholing or session resets (`maximum-prefix` teardown).

Simulate an operator misconfiguration on `r2` by removing `RM_OUT_STRICT` toward `r1` and `r3`:
```sh
sudo docker exec clab-academy-bgp-leak-r2 vtysh -c "configure terminal" \
  -c "router bgp 65002" \
  -c "address-family ipv4 unicast" \
  -c "no neighbor 172.16.12.1 route-map RM_OUT_STRICT out" \
  -c "no neighbor 172.16.23.3 route-map RM_OUT_STRICT out" \
  -c "end" \
  -c "clear ip bgp * soft out"
```

### 3. Detect & Remediate (Deterministic Rollback)
Inspect advertised routes from `r2` and received/rejected routes on `r1` and `r3`. Observe that `r1`'s inbound `RM_FROM_R2` (`PL_R2_CUSTOMER` + `AS_R2_ONLY ^65002$`) and `r3`'s inbound `RM_FROM_R2` (`PL_R2_CUST` + `AS_R2_CUST ^65002$`) block the leaked prefixes (`192.0.2.0/24` and `198.51.100.0/24`).

**Deterministic Rollback on `r2`**:
```sh
sudo docker exec clab-academy-bgp-leak-r2 vtysh -c "configure terminal" \
  -c "router bgp 65002" \
  -c "address-family ipv4 unicast" \
  -c "neighbor 172.16.12.1 route-map RM_OUT_STRICT out" \
  -c "neighbor 172.16.23.3 route-map RM_OUT_STRICT out" \
  -c "end" \
  -c "clear ip bgp * soft out"
```

## Verification Commands & Expected Results

*(Simulated evidence — predicted FRR outputs for the baseline and fault states)*

```sh
sudo docker exec clab-academy-bgp-leak-r1 vtysh -c "show bgp ipv4 unicast summary"
sudo docker exec clab-academy-bgp-leak-r2 vtysh -c "show bgp ipv4 unicast neighbors 172.16.12.1 advertised-routes"
sudo docker exec clab-academy-bgp-leak-r3 vtysh -c "show bgp ipv4 unicast"
```

- **Baseline expected on `r2` (`advertised-routes` to `r1`)**: Only `203.0.113.0/24` with AS path `i` (originated locally).
- **During leak injection on `r2`**: `r2` attempts to advertise `192.0.2.0/24` (`65003 i`) to `r1` and `198.51.100.0/24` (`65001 i`) to `r3`.
- **Expected defense on `r1` and `r3`**: Inbound `route-map RM_FROM_R2` drops both leaked prefixes because neither matches the allowed prefix-list nor `^65002$`.

## Cleanup

Destroy only this lab topology and remove generated state:
```sh
sudo containerlab destroy -t bgp-leak.clab.yml --cleanup
sudo docker ps -a --filter name=clab-academy-bgp-leak
```
