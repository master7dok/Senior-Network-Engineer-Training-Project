# Cisco ACI L3Out Engineering & Troubleshooting Guide (`ACI_L3OUT_TROUBLESHOOTING.md`)

> **Date:** 2026-12-21 · **Blueprints Indexed:** `10` (`ACI L3Out Blueprint #01` through `ACI L3Out Blueprint #10`) · **Evidence Posture:** `Simulated evidence · Device tested: 0`
> **Companion Sources:** [`batch5d3-aci-l3out.js`](data/batch5d3-aci-l3out.js) (`15` topics `aci5d3-l3out-*`) and [`ACI_REFERENCE_ENVIRONMENT.md`](ACI_REFERENCE_ENVIRONMENT.md).

---

## 1. Border Leaf Architecture & Six-Stage L3Out Separation

In Cisco ACI (`DC-ALPHA` Pod 1), **Border Leaves** (`ALPHA-BL-105/106`, `Node 115/116`) terminate external L3 adjacencies (`WAN-RTR-01/02` `AS 65500` <-> ACI `AS 65100`, `FW-ALPHA-HA` `10.10.250.10`), redistribute accepted external routes into fabric **MP-BGP VPNv4/VPNv6** via **Spine Route Reflectors (`ALPHA-SPINE-101/102`, `bgpRRNodePEp`)** so compute leaves (`Node 111..114`) learn external paths, and bind Access Policies (`SWP-BL-115-116 -> IFP-BL-WAN -> IPG-L3OUT-WAN -> AEP-BORDER-WAN -> L3DOM-WAN-BGP [l3extDomP] -> VP-L3OUT-STATIC [3901-3910]`).

Engineers must never conflate the six independent stages of L3Out traffic flow:

1. **Route Advertisement:** External peer sends `172.16.0.0/12` (or ACI advertises `BD-WEB-101` `10.101.1.0/24` **only when** `fvSubnet` is `public` + `BD` links `fvRsBDToOut` + `unicastRoute=yes` + BD instantiated on a leaf).
2. **Route Acceptance:** Border Leaf protocol/inbound policy checks (`rtctrlProfile`, `allowas-in`, and **`Import Route Control Enforcement`** `enforceRtctrl: export,import`).
3. **Route Installation:** Accepted routes enter `Node 115/116` VRF RIB (`VRF-PROD`), redistribute into MP-BGP VPNv4, and install on `Node 111..114` via Spine Route Reflectors (`bgpRRNodePEp`).
4. **External EPG Classification (`l3extInstP` / `actrlPfxEntry`):** Separate from routing! Programs prefix-to-`pcTag` TCAM entries via VRF-wide **Longest Prefix Match (LPM)**.
5. **Security Policy (`zoning-rule`):** Enforces contracts (`CON-WAN-TO-WEB`, `TCP/443`) between `EXTEPG-CORP-WAN` (`pcTag 49154`) and `EPG-WEB` (`pcTag 16386`) when VRF `pcEnfPref=enforced`.
6. **Forwarding:** L3 lookup, ARP resolution, iVXLAN encapsulation (`VRF VNID 2818049`), and egress delivery.

---

## 2. `l3extInstP` Subnet Scopes, `pcTag 15` / `0.0.0.0/0` Precedence & Transit Control

### 2.1 `l3extSubnet` Scope Flags Functional Matrix

| `l3extSubnet.scope` Flag | Plane Affected | Exact Operational Behavior & Common Trap |
|---|---|---|
| **`import-security`** *(External Subnets for External EPG)* | Security Classification (`actrlPfxEntry` `pcTag`) | Assigns `pcTag` via VRF-wide **LPM**. **Never** advertises or filters BGP/OSPF routes. |
| **`export-rtctrl`** *(Export Route Control Subnet)* | Outbound Route Advertisement | Controls transit export or explicit export maps (internal BDs use `fvSubnet public` + `fvRsBDToOut`). |
| **`import-rtctrl`** *(Import Route Control Subnet)* | Inbound Route Acceptance -> RIB | **Dormant** until `enforceRtctrl` includes `import` on `l3extOut`! Once enabled, unpermitted prefixes drop from RIB. |
| **`shared-rtctrl`** *(Shared Route Control Subnet)* | Inter-VRF RIB Leaking | Leaks external prefix into consumer VRFs (e.g., `VRF-SHARED` -> `VRF-PROD`). |
| **`shared-security`** *(Shared Security Import Subnet)* | Inter-VRF `pcTag` Classification | Exports `l3extInstP` prefix-to-`pcTag` mapping into consumer VRFs. **Both `shared-rtctrl` and `shared-security` + `global` contract (`vzCPIf`) + BD `public,shared` are required** for Shared L3Out! |
| **`aggregate-export` / `aggregate-import` / `aggregate-shared`** | `0.0.0.0/0` Wildcard Expansion | Converts `0.0.0.0/0` from literal default route into **`0.0.0.0/0 le 32` permit-all**! |

### 2.2 `0.0.0.0/0`, `pcTag 15`, and VRF-Wide LPM Hazards

- **`pcTag 15` (`0.0.0.0/0`) Classification Precedence:** Reserved system `pcTag 15` represents a `0.0.0.0/0` External EPG default match (`1–15` system range). If `EXTEPG-CORP-WAN` omits `172.16.0.0/12` from `import-security` while a `0.0.0.0/0` External EPG exists in `VRF-PROD`, `172.16.40.10` receives **`sclass 15`** instead of `16401`/`49154` and drops at `CON-WAN-TO-WEB`.
- **VRF-Wide LPM Shadowing:** Because `import-security` evaluates across **all** `l3extOut`s in `VRF-PROD` by LPM regardless of ingress interface: (a) two External EPGs in `VRF-PROD` **cannot** both hold `0.0.0.0/0` (`import-security`, triggers overlap fault `F1426`), (b) adding a narrower `/24` (`EXTEPG-PARTNER` `172.16.50.0/24`) steals traffic from `/12` (`EXTEPG-CORP-WAN`) and drops `TCP/443` unless `CON-WAN-TO-WEB` is bound to both, and (c) `172.16.50.10` arriving on `L3OUT-INET` still classifies as `EXTEPG-CORP-WAN` (`/12 > /0`) unless anti-spoofing runs on `FW-ALPHA-HA`.
- **Two-L3Out Accidental Transit Prevention:** ACI blocks L3Out-to-L3Out transit by default (`fvRsBDToOut` exports BD `public` subnets only, and `enforced` VRFs require an explicit contract between two External EPGs). **Never** check `aggregate-export` on `0.0.0.0/0` on `L3OUT-WAN-BGP`, or `Node 115` will leak `L3OUT-FW-INET`'s `0.0.0.0/0` (and every external route) into `WAN-RTR-01`. To import `0.0.0.0/0` safely under `enforceRtctrl: import`, check `import-rtctrl` **without** `aggregate-import`.

---

## 3. Protocol Mechanics, Node/Interface Profiles & vPC SVI Caveats

### 3.1 `l3extLNodeP` (`rtrId`) & `l3extLIfP` Interface Selection

| Interface Mode | VLAN Tag | vPC Support? | BFD Support (`APIC 6.0(x)`) | Key Caveat |
|---|---|---|---|---|
| **`l3-port`** (Routed Port/PC) | Untagged | **No** | **Yes** | Locks entire port to 1 VRF (cannot share tenants). |
| **`sub-interface`** | `802.1Q` (`vlan-3901`) | **No** (blocked on vPC!) | **Yes** | Best practice for multi-tenant `100G` trunks (`vlan-3901` vs `3902`). |
| **`ext-svi`** | `802.1Q` SVI | **Yes** (only standard type on vPC) | Non-vPC ok; **vPC SVI caveated / release-dependent** | Requires unique Side A / Side B IPs on `Node 115` & `116`. |
| **`Floating SVI` (`l3extVirtualLIfP`)** | `802.1Q` Dynamic | Dynamic / VMM Anchor | **No** | For virtual routers (`NSX`/`CSR1000v`); tune BGP/OSPF timers instead. |

- **`rtrIdLoopBack` (`yes` vs `no`):** `rtrIdLoopBack=yes` instantiates a concrete `loopback` inside `VRF-PROD`. If a second L3Out in the same VRF reuses `10.255.115.1` with `rtrIdLoopBack=yes`, APIC raises a duplicate-IP collision fault (`F1426`). Use unique `/32`s (`l3extLoopBackIfP`) or set `rtrIdLoopBack=no` on secondary L3Outs.

### 3.2 Static/IP SLA, OSPF, BGP/BFD & vPC SVI Firewall Caveats

- **Static + IP SLA / BFD:** Untracked `ipRouteP` static routes blackhole traffic if `FW-ALPHA-HA` hangs behind an L2 switch. Pair static `ipNexthopP` with **`fvTrackList` (IP SLA ICMP/TCP)** on vPC `ext-svi`, or **Static BFD** (`50 ms x 3`) on `l3-port`/`sub-interface`. Use unequal `pref` (`1` vs `10`) when pointing to active/standby firewalls; use equal `pref` only for symmetric ECMP.
- **OSPF (`ospfExtP` / `ospfIfPol`):** **Stub / Totally Stubby** areas block Type-5 LSAs, preventing ACI Border Leaves from advertising internal BD subnets! Use **Regular** (`Type-5`) or **NSSA** (`Type-7`) with `Point-to-Point` (`p2p`) on `sub-interface` links. Match **`MTU 9000`** end-to-end (mismatch stalls neighbors in **`EXSTART/EXCHANGE`**). Avoid OSPF over vPC `ext-svi` due to DR/peer-link transit complexity and BFD restrictions.
- **BGP (`bgpPeerP`, `bgpAsP`, `bgpPeerPfxPol`):** Prefer **eBGP** (`AS 65100` <-> `65500`) over iBGP (iBGP collides with internal Spine RR split-horizon and next-hop semantics). When `DC-ALPHA` and `DC-BETA` share `AS 65100` across an MPLS WAN, enable `as-override` on `WAN-RTR-01/02` or `allowas-in` (`1`) paired with strict inbound deny route-maps on ACI. Use **`Route Refresh`** in production (use `Soft Reconfiguration Inbound` cautiously on RAM-constrained Border Leaves for `received-routes` visibility), enforce `bgpPeerPfxPol` (`maxPfx: 5000`), and attach `bfdIfPol` (`50 ms x 3` = `150 ms`). Coordinate BFD + Graceful Restart (`GR`) carefully so BFD doesn't tear down NSF switchovers prematurely.
- **Route Profiles (`rtctrlProfile`):** Use **`route-map`** mode for BGP neighbor `Set` policies (`Local-Pref 200` vs `100`, `MED`, `AS-Path Prepend`, `Community`) and **`Interleak`** mode for VRF/protocol redistribution (`default-export`/`default-import`). Enable `aggregate: yes` (`fromPfxLen: 12, toPfxLen: 32`) in `rtctrlMatchRtDest` when matching summary ranges.
- **vPC `ext-svi` & Firewall HA (`FW-ALPHA-HA`):** Because `sub-interface` is unsupported on vPC and BFD/dynamic routing over vPC `ext-svi` carries release-qualified restrictions (`DOC_RELEASE_DEPENDENT`), use **`ext-svi` vPC (`vlan-3905`) + Static + IP SLA** toward HA VIP `10.10.250.10` (`00:50:56:fa:01:10`), OR use **non-vPC `sub-interface` links + eBGP/BFD** with `LP` bias (`200` vs `100`), OR deploy a **Dual-VRF Sandwich (`VRF-UNTRUST` <-> `FW-ALPHA-HA` <-> `VRF-PROD`)** to prevent firewall bypass.

---

## 4. Three-Bucket L3Out Troubleshooting & 6-Stage Evidence Matrix

When `show bgp ipv4 unicast summary` shows **`Established`** (or OSPF **`FULL`**) yet traffic fails:

1. **Bucket 1 — BGP/OSPF Up, Zero Prefixes Received/Advertised:** Check `BD` `public` + `fvRsBDToOut` + `unicastRoute=yes` + active deployed EPG (`advertised-routes` empty), or `allowas-in` (`received-routes` missing sibling DC).
2. **Bucket 2 — Received on Border Leaf, Missing in BL or Compute RIB:** `received-routes` has `172.16.0.0/12`, `show ip route` on `Node 115` omits it -> **`enforceRtctrl: import`** blocking prefix (or unreachable multihop next-hop). If `Node 115` RIB has it and `Node 111` RIB omits it -> **Spine MP-BGP RR (`bgpRRNodePEp`)** missing/down.
3. **Bucket 3 — Installed on Both Leaves, Dropped in TCAM or L1/L2 Encap:** Check `show ip arp` (`Incomplete` = wrong `vlan-3901` tag / missing `L3DOM-WAN-BGP`), `show system internal actrl prefix` (missing `import-security` or LPM `/24` shadowing), `show zoning-rule scope <vnid>`, and `packet-log deny` / `ftriage route`.

| Stage | APIC MO Check (`Simulated evidence · Device tested: 0`) | Border / Compute Leaf CLI (`Node 115` / `Node 111`) | Pass Signature |
|---|---|---|---|
| **1. Route Advertisement** | `moquery -c fvSubnet` (`public`) + `fvRsBDToOut` | `show bgp ipv4 unicast neighbors 10.254.1.1 advertised-routes vrf TEN-PRODUCTION:VRF-PROD` | `10.101.1.0/24` advertised to `WAN-RTR-01` |
| **2. Route Acceptance** | `moquery -c l3extOut` (`enforceRtctrl`) + `rtctrlProfile` | `show bgp ... received-routes` + `show route-map` + `show ip prefix-list` | `172.16.0.0/12` permitted inbound |
| **3. Route Installation** | `moquery -c bgpRRNodePEp` + `bgpInstPol` | `show ip route 172.16.0.0/12 vrf TEN-PRODUCTION:VRF-PROD` (`115` & `111`) | Installed on both Border & Compute leaves |
| **4. ExtEPG Classification** | `moquery -c l3extSubnet` (`import-security`) | `show system internal actrl prefix vrf TEN-PRODUCTION:VRF-PROD` | `172.16.0.0/12` -> `pcTag 49154` |
| **5. Security Policy** | `moquery -c vzBrCP` + `fvRsCons`/`fvRsProv` | `show zoning-rule scope 2818049` (on **both** BL and Compute leaf) | `permit 49154 <-> 16386` (`TCP/443`) |
| **6. Forwarding / Drop** | `moquery -c faultInst -f 'fault.Inst.dn*"L3OUT"'` | `show ip arp vrf` + `show bfd neighbors` + `packet-log deny` + `ftriage route` | ARP `COMPLETE`, BFD `Up`, `ftriage` hits egress leaf |

---

## 5. Index of All 10 `ACI L3Out Blueprint #01..#10` Scenarios

All 10 blueprints originate in [`batch5d3-aci-l3out.js`](data/batch5d3-aci-l3out.js) across two topic modules (`aci5d3-l3out-blueprints-01-to-05-wan-edge` and `aci5d3-l3out-blueprints-06-to-10-enterprise`).

### 5.1 Blueprints #01–#05: Core Physical & Routing Edge (`aci5d3-l3out-blueprints-01-to-05-wan-edge`)

| Blueprint | Border Leaves & Interface | Protocol / Tracking | Key Configuration & Guardrails | Rollback & Failure Watchpoint |
|---|---|---|---|---|
| **ACI L3Out Blueprint #01: Single External Router (Lab / Edge Baseline)** | `ALPHA-BL-105` (`Node 115` `Eth1/47`, `sub-interface` `vlan-3901`) -> `WAN-RTR-01` | Static or single eBGP (`65100`<->`65500`) | Binds `L3DOM-WAN-BGP`, `VP-L3OUT-STATIC`, `EXTEPG-CORP-WAN` (`172.16.0.0/12`), `BD-WEB-101` `fvRsBDToOut`. | Carries single-node/single-link SPOF; unsuitable for Prod ERP. |
| **ACI L3Out Blueprint #02: Dual Border Leaves HA (Active-Active ECMP)** | `ALPHA-BL-105` (`115`) + `ALPHA-BL-106` (`116`), non-vPC `sub-interface` / `l3-port` | eBGP/OSPF + Spine MP-BGP RR (`ALPHA-SPINE-101/102`) | Unique `rtrId` (`10.255.115.1` / `.116.1`); compute leaves ECMP-hash across both BL TEPs. | Missing Spine `bgpRRNodePEp` strands routes on `115/116` (Compute `111` fails). |
| **ACI L3Out Blueprint #03: Redundant BGP to `WAN-RTR-01/02` (Cross-Connected)** | `ALPHA-BL-105/106` <-> `WAN-RTR-01/02` (`sub-interface` `vlan-3901/3902`) | 2x/4x eBGP + **BFD (`50 ms x 3`)** + `bgpPeerPfxPol` (`5000`) | Recommended EuroForge enterprise WAN standard; exports `BD-WEB-101` & `BD-ERP-104`, keeps `APP`/`DB` `private`. | Missing `BFD` causes 90–180s partial loss on BL failure; never use `sub-interface` on vPC. |
| **ACI L3Out Blueprint #04: OSPF Core Connectivity** | `Node 115/116` -> Catalyst 9500 core (`sub-interface` **`p2p`** `vlan-3903`) | OSPF `Regular` or **`NSSA`** Area `0.0.0.10` + BFD | `MTU 9000` matched; `p2p` avoids DR/BDR wait; `NSSA` emits `Type-7` LSAs for BD subnets. | `Stub` area blocks Type-5 BD export; `MTU` mismatch stalls in `EXSTART`. |
| **ACI L3Out Blueprint #05: Firewall Routed L3Out** | `Node 115/116` -> `FW-ALPHA-HA` (`10.10.250.10` VIP) | **`ext-svi` vPC (`vlan-3905`) + IP SLA** (or biased `sub-interface`) | `Side A` (`.2`) / `Side B` (`.3`) SVIs to HA VIP `.10`; bias `LP`/`pref` if using independent routed links. | Unsynchronized dual-BL ECMP across active/active firewalls causes stateful TCP drops. |

### 5.2 Blueprints #06–#10: Enterprise Overlays & Migration (`aci5d3-l3out-blueprints-06-to-10-enterprise`)

| Blueprint | Target Scope / Tenant | Mechanism & Route/Policy Flags | Critical Guardrail & Cutover Discipline |
|---|---|---|---|
| **ACI L3Out Blueprint #06: Internet Default Route + Fallback** | `VRF-PROD` (`L3OUT-FW-INET`) | Imports `0.0.0.0/0` (`import-rtctrl` **WITHOUT `aggregate-import`**) with primary `LP 200` (`Node 115`) and fallback `LP 100` / floating static `pref 220` (`Node 116`). | Never enable `aggregate-export` or export `0.0.0.0/0` out `L3OUT-WAN-BGP` (`Blueprint #07`). |
| **ACI L3Out Blueprint #07: Corporate WAN (`172.16.0.0/12`)** | `TEN-PRODUCTION` (`L3OUT-WAN-BGP`) | `EXTEPG-CORP-WAN` (`172.16.0.0/12` `import-security`) + `CON-WAN-TO-WEB` (`TCP/443`); exports `BD-WEB-101` & `BD-ERP-104` (`public` + `fvRsBDToOut`). | Keep `BD-APP-102` and `BD-DB-103` `private` (`no fvRsBDToOut`). |
| **ACI L3Out Blueprint #08: Shared Services L3Out (`TEN-SHARED`)** | `TEN-SHARED` (`VRF-SHARED`) -> `VRF-PROD`, `VRF-DEV` | `l3extSubnet` uses `import-security` + **`shared-rtctrl`** + **`shared-security`**; consumer BDs set `public + shared`; **`global`** contracts via `vzCPIf`. | Requires **zero overlapping IP CIDRs** across all consumer VRFs sharing `VRF-SHARED`. |
| **ACI L3Out Blueprint #09: Multi-Tenant VRF-Aware L3Out (Sub-Interface Trunking)** | `VRF-PROD` (`vlan-3901`) + `VRF-DEV` (`vlan-3902`) on shared `Eth1/47-48` | Separate `l3extOut` per tenant (`L3OUT-WAN-BGP`, `L3OUT-DEV-BGP`) sharing `L3DOM-WAN-BGP` & `VP-L3OUT-STATIC` (`3901-3910`). | Keeps RIBs, BGP AS/timers, and `pcTag` tables 100% isolated (supports overlapping dev CIDRs). |
| **ACI L3Out Blueprint #10: Zero-Downtime (Near-Hitless) DC Migration Into ACI L3Out** | Legacy Catalyst/Nexus -> `TEN-PRODUCTION` (`BD-WEB-101`) | (1) Pre-stage `L3OUT-WAN-BGP` & contracts; (2) L2 stretch `vlan-101` (`unicastRoute: off` on `BD-WEB-101`); (3) move hosts; (4) atomically `shut` legacy HSRP SVI + enable `BD-WEB-101` `unicastRoute: yes` + `fvRsBDToOut`. | **Never** run legacy HSRP (`10.101.1.1`) and ACI Anycast GW active simultaneously. Achieves sub-second/1–3s convergence (near-hitless, not literal zero-loss). Rollback: disable `unicastRoute`/`fvRsBDToOut`, `no shut` legacy SVI. |
