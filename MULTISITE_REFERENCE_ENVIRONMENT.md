# Enterprise Multi-Site Reference Environment (`MULTISITE_REFERENCE_ENVIRONMENT.md`)

> **Organization (Fictional):** EuroForge Precision Manufacturing GmbH (`48` European industrial & office locations, `2` primary data centers + `1` dedicated disaster recovery site)
> **Scope Notice:** All hostnames, ASNs, RFC 1918 / RFC 5737 / RFC 6598 IP subnets, VLANs, VNIs, RTs, and carrier SRLGs in this reference model are synthetic educational fixtures (`Device tested: 0`, `Emulator tested: 0`). Never substitute employer production data or real credentials.

## 1. Site & Fabric Inventory (`ND-CLUSTER-01` / `MSD-EUROFORGE`)

| Site Name | Fabric Name | Site ID (`ms-id`) | BGP ASN | Underlay Subnets | Primary Role | Spines | Leaves | Border Gateways (BGWs) |
|---|---|---:|---:|---|---|---|---|---|
| `DC-ALPHA` | `FAB-ALPHA` | `100` | `65100` | `10.100.0.0/16` | Primary ERP / MES Hub | `ALPHA-SPINE-01/02` | `ALPHA-LEAF-101..104` | `ALPHA-BGW-01/02` |
| `DC-BETA` | `FAB-BETA` | `200` | `65200` | `10.200.0.0/16` | Active Co-Primary / WMS | `BETA-SPINE-01/02` | `BETA-LEAF-201..204` | `BETA-BGW-01/02` |
| `DR-GAMMA` | `FAB-GAMMA` | `300` | `65300` | `10.230.0.0/16` | Dedicated DR Facility | `GAMMA-SPINE-01/02` | `GAMMA-LEAF-301/302` | `GAMMA-BGW-01/02` |
| `ISN-CORE` | External ISN | — | `65099` | `172.31.0.0/16` | Routed DCI & EVPN RS | `ISN-RS-01/02` (Route Servers) | — | — |

## 2. Border Gateway Loopback & Interface Addressing

| Device | Role | `Loopback0` (IGP/BGP ID) | `Loopback1` (NVE PIP) | `Loopback100` (Anycast Multi-Site VIP) | Fabric-Tracked Links (`fabric-tracking`) | DCI-Tracked Links (`dci-tracking`) |
|---|---|---|---|---|---|---|
| `ALPHA-BGW-01` | Anycast BGW | `10.100.0.201/32` | `10.100.1.201/32` | `10.100.100.1/32` | `Eth1/49` (`10.100.10.1/31`), `Eth1/50` (`10.100.10.3/31`) | `Eth1/1` -> `DCI-CARRIER-A` |
| `ALPHA-BGW-02` | Anycast BGW | `10.100.0.202/32` | `10.100.1.202/32` | `10.100.100.1/32` | `Eth1/49` (`10.100.10.5/31`), `Eth1/50` (`10.100.10.7/31`) | `Eth1/2` -> `DCI-CARRIER-B` |
| `BETA-BGW-01` | Anycast BGW | `10.200.0.201/32` | `10.200.1.201/32` | `10.200.100.1/32` | `Eth1/49` (`10.200.10.1/31`), `Eth1/50` (`10.200.10.3/31`) | `Eth1/1` -> `DCI-CARRIER-A` |
| `BETA-BGW-02` | Anycast BGW | `10.200.0.202/32` | `10.200.1.202/32` | `10.200.100.1/32` | `Eth1/49` (`10.200.10.5/31`), `Eth1/50` (`10.200.10.7/31`) | `Eth1/2` -> `DCI-CARRIER-B` |
| `GAMMA-BGW-01` | Anycast BGW | `10.230.0.201/32` | `10.230.1.201/32` | `10.230.100.1/32` | `Eth1/49` (`10.230.10.1/31`) | `Eth1/1` -> `DCI-CARRIER-A` |
| `GAMMA-BGW-02` | Anycast BGW | `10.230.0.202/32` | `10.230.1.202/32` | `10.230.100.1/32` | `Eth1/49` (`10.230.10.3/31`) | `Eth1/2` -> `DCI-CARRIER-B` |

## 3. DCI Transport & Shared Risk Link Groups (SRLGs)

| Carrier / Circuit | Technology | Capacity | SRLG ID | Underlay MTU | Typical One-Way Latency (`ALPHA <-> BETA`) |
|---|---|---|---|---:|---:|
| `DCI-CARRIER-A` | Coherent DWDM Dark Fiber Wavelength | `2 × 100 Gbps` (`200 Gbps`) | `SRLG-FIBER-NORTH` | `9216 B` | `1.8 ms` (~280 km optical path) |
| `DCI-CARRIER-B` | Carrier Routed IP/MPLS Transport | `2 × 100 Gbps` (`200 Gbps`) | `SRLG-FIBER-SOUTH` | `9216 B` | `3.4 ms` (~420 km southern duct) |

```
[DC-ALPHA: FAB-ALPHA (site-id 100)]          [ISN / DCI]          [DC-BETA: FAB-BETA (site-id 200)]
 ALPHA-LEAF-101..104                          ISN-RS-01/02          BETA-LEAF-201..204
       |                                       (ASN 65099)                 |
 ALPHA-SPINE-01/02                             /         \          BETA-SPINE-01/02
       | (fabric-tracking)                    /           \                | (fabric-tracking)
 ALPHA-BGW-01/02 ===== DCI-CARRIER-A (SRLG-NORTH) =====+===== BETA-BGW-01/02
   (VIP 10.100.100.1) == DCI-CARRIER-B (SRLG-SOUTH) ===+=====   (VIP 10.200.100.1)
       |                                               |
       +---------------> FW-ALPHA-HA                   +----> DR-GAMMA (site-id 300, VIP 10.230.100.1)
```

## 4. Tenant VRFs, VLANs, VNIs & Route Targets

| Tenant VRF | L3VNI | Multi-Site RT (`import`/`export`) | VLAN / L2VNI | Subnet(s) | Multi-Site Scope |
|---|---:|---|---:|---|---|
| `TENANT-ERP` | `50100` | `65000:50100` | `VLAN 110 / 10110` | `10.110.0.0/24` | Stretched L2VNI + L3VNI across `ALPHA`/`BETA`/`GAMMA` |
| `TENANT-ERP` | `50100` | `65000:50100` | `VLAN 111 / 10111` (ALPHA), `VLAN 211 / 10211` (BETA) | `10.111.0.0/24`, `10.211.0.0/24` | Site-local L2, L3 Type-5 across sites |
| `TENANT-OT-WMS` | `50200` | `65000:50200` | `VLAN 120 / 10120` (ALPHA), `VLAN 220 / 10220` (BETA) | `10.120.0.0/24`, `10.220.0.0/24` | Strictly L3-only inter-site (no L2 stretch across plants) |
| `TENANT-SHARED` | `50900` | `65000:50900` | `VLAN 190 / 10190` (ALPHA), `VLAN 290 / 10290` (BETA) | `10.250.10.0/24`, `10.250.20.0/24` | Shared DNS/AD/NTP with explicit route-map leaking |

## 5. Controller & Security Dependencies

- **Controller Cluster:** `ND-CLUSTER-01` (3 physical/virtual nodes in OOB mgmt `10.99.0.11–.13`, Multi-Site Domain `MSD-EUROFORGE`, NDFC 12.x / unified Nexus Dashboard 4.1+ terminology clearly cross-referenced).
- **Stateful Firewalls:** `FW-ALPHA-HA` (`10.100.250.0/30` VRF-Lite transit) and `FW-BETA-HA` (`10.200.250.0/30` VRF-Lite transit); active/passive state tables are NOT synchronized across sites unless explicitly deployed in an active/active multi-site security cluster.
