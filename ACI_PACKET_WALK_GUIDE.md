# Cisco ACI Annotated Packet Walk & Endpoint Forwarding Guide (`ACI_PACKET_WALK_GUIDE.md`)

> **Date:** 2026-12-21 · **Annotated Walks Included:** `30` (`ACI Packet Walk #01` through `ACI Packet Walk #30`) · **Evidence Posture:** `Simulated evidence · Device tested: 0`
> **Companion Sources:** [`batch5d3-aci-endpoints.js`](data/batch5d3-aci-endpoints.js) (`14` topics `aci5d3-ep-*`) and [`ACI_REFERENCE_ENVIRONMENT.md`](ACI_REFERENCE_ENVIRONMENT.md).

---

## 1. ACI Forwarding Architecture Comparative Summary

| Forwarding Class | Spine Traversed? | Outer iVXLAN Dst / VNID | Policy Applied (`PA`) Bit & Enforcement Point |
|---|---|---|---|
| **Local Same-Leaf (L2 / L3)** (`#01`, `#03`, `#05`) | **No** (Local CloudScale ASIC only) | **None** (zero iVXLAN encapsulation) | `zoning-rule` evaluated locally inside ingress leaf (`sclass == dclass` permit unless `isolated`) |
| **Cross-Leaf Known EP (Spine-Proxy-Bypass)** (`#02`, `#04`, `#06`) | Yes (Underlay `overlay-1` IS-IS ECMP only) | Direct Dest Leaf PTEP (`10.0.16.x`); **BD VNID** (L2) or **VRF VNID** `2818049` (L3) | **`PA=1`** at ingress leaf (`dclass` cached locally); egress leaf skips TCAM |
| **Cross-Leaf Cold Miss (COOP Spine Proxy)** (`#13`) | Yes (Spine hardware COOP lookup) | Spine Proxy MAC TEP (`10.0.0.32`) or IPv4 TEP (`10.0.0.33`) | **`PA=0`** (`dclass` unknown at ingress); **egress leaf** derives `dclass` and enforces `zoning-rule`! |
| **Inter-VRF Shared Services** (`#07`, `#08`) | Yes (unless same leaf) | Dest Leaf PTEP / Spine Proxy; **Target VRF VNID** (`2883585` or `2818049`) | Global `pcTag` (`10900`) + `global` contract + bidirectional `shared` `fvSubnet` route leaks |
| **L3Out North-South (Border Leaf)** (`#09`, `#10`, `#12`) | Yes (`Node 115/116 <-> Node 111..114`) | Border/Compute PTEP (`VRF VNID 2818049`) | `EXTEPG-CORP-WAN` LPM (`pcTag 49154`); Compute leaves learn external prefixes via Spine MP-BGP RR |
| **Service Graph PBR** (`#11`) | Yes (Leg 1; Leg 2 local if on same leaf) | `Node 113 -> Node 111/112` vPC VIP (`10.0.16.211`) | `redir` rewrites inner L2 `dst MAC` to `FW-ALPHA-HA` (`00:50:56:fa:01:10`), preserves `dst IP`, symmetric hash |
| **Multi-Pod (`1` APIC / `2` Pods)** (`#27`, `#28`) | Yes (Leaf -> Spine -> **IPN** -> Spine -> Leaf) | **Single end-to-end iVXLAN** (`10.0.16.113 -> 10.1.16.211`) or GIPo (`225.1.101.1` via IPN **PIM BiDir**) | Identical `pcTag` across Pods; IPN requires `OSPF`, `PIM BiDir`, and **`MTU >= 9150`** |
| **Multi-Site (`2` APICs / `NDO`)** (`#29`, `#30`) | Yes (Leaf -> **BGW** -> **ISN** -> **BGW** -> Leaf) | **Stitched 3-segment iVXLAN** via `O-UTEP` (`10.0.255.1` <-> `10.1.255.1`); BUM via **HER** (no PIM) | BGW spines translate Site-local VNID & `pcTag` (`policy-mgr trans`); EVPN Type-2 seq# mobility |

### 1.1 Endpoint Learning, Retention, Discovery & Failure Guardrails

- **Local Learning (`epmc` -> `epm`) & Anycast Gateway (`00:22:BD:F8:19:FF`):** Leaves learn MAC + `/32` (or `/128`) IP from data-plane (`ipLearning=yes`, `unicastRoute=yes`) and ARP/GARP/ND (`limitIpLearnToIpSubnet=yes`). Disable `ipLearning` on BDs hosting NLB/DSR VIPs to prevent false IP moves.
- **Retention Timers (`fvEpRetPol`):** `localEpAgeIntvl` = **`900s`** (with 3 ARP/ND verification probes at **75% = `675s`**), `remoteEpAgeIntvl` = **`300s`**, `bounceAgeIntvl` = **`630s`**, `holdIntvl` = **`6s`**. **Rule:** Keep `remoteEpAgeIntvl` (`300s`) strictly shorter than `bounceAgeIntvl` (`630s`) so remote caches expire before bounce entries (`Walk #20`).
- **ARP & Unknown Unicast (`BD-WEB-101`):** Under `arpFlood=no` + `unkMacUcastAct=proxy`, known-target ARPs unicast via Spine Proxy (`10.0.0.33`), L2 unknown-unicast COOP misses drop at the spine (`10.0.0.32`), and L3 misses trigger a CoPP-protected **ARP Glean** over GIPo (`225.1.101.1`). Silent L2 appliances/NLB require `unkMacUcastAct=flood` / `arpFlood=yes`.
- **Hardware Forensics Stack:** Correlate (1) `show endpoint vrf ... detail` (`L`/`V`/`B`/`H`/`static`), (2) `show system internal epm endpoint` (`rogue`, move history) + `vsh_lc -c "show system internal epmc endpoint ..."`, (3) `show coop internal info repo ep key <vnid> <ip|mac>` on **both** `ALPHA-SPINE-101` and `ALPHA-SPINE-102`, and (4) CloudScale ELAM (`vsh_lc` -> `debug platform internal tah elam`, `in-select 6` front-panel vs `in-select 7` fabric iVXLAN) or APIC `ftriage route`. Never run `clear system internal epm endpoint all` in production—scope clears to a single `vrf` + `ip`/`mac`.

---

## 2. All 30 Annotated ACI Packet Walks (`#01`–`#30`)

### 2.1 Intra-VRF Forwarding (`#01`–`#06` — [`aci5d3-ep-walks-01-to-06-intravrf`](data/batch5d3-aci-endpoints.js))

#### 1. ACI Packet Walk #01 — Same EPG, Same Leaf (L2 Local Bridging, Zero Spine)
- **Endpoints & Access:** `Web-01` (`10.101.1.11`, `00:50:56:81:01:11`, `Node 113 Eth1/5`) -> `Web-03` (`10.101.1.13`, `00:50:56:81:01:13`, `Node 113 Eth1/6`), `vlan-101` (`BD-WEB-101` VNID `16056421`). | **Class & Policy:** `sclass 16386` -> `dclass 16386`; intra-EPG permit (unless `isolated`). | **Lookup & Fabric Path:** Pure L2 lookup in `BD-WEB-101` -> `Eth1/6`. **iVXLAN bypassed; zero Spine traversal.** | **Return & Evidence:** Symmetric local bridging `Eth1/6 -> Eth1/5`; `show endpoint vrf TEN-PRODUCTION:VRF-PROD mac 0050.5681.0113 detail`.

#### 2. ACI Packet Walk #02 — Same EPG, Different Leaves (Direct Leaf-to-Leaf vs Spine-Proxy-Bypass)
- **Endpoints & Access:** `Web-01` (`Node 113 Eth1/5`) -> `Web-02` (`10.101.1.12`, `00:50:56:81:01:12`, `Node 114 Eth1/5`), `vlan-101`. | **Class & Policy:** `sclass 16386` -> `dclass 16386` (cached) or cold unknown; intra-EPG permit. | **Lookup & Fabric Path:** **Spine-Proxy-Bypass** direct iVXLAN `10.0.16.113 -> 10.0.16.114` (`BD VNID 16056421`, `PA=1`) when cached (spines route underlay IS-IS ECMP only); falls back to Spine Proxy MAC TEP `10.0.0.32` on cold miss. | **Return & Evidence:** Direct `10.0.16.114 -> 10.0.16.113`; `show endpoint mac 0050.5681.0112 detail` (`Node 113`) + `show coop internal info repo ep key 16056421 0050.5681.0112` (`Spine 101`).

#### 3. ACI Packet Walk #03 — Different EPGs, Same BD, Same Leaf (L2 Inter-EPG Contract, Zero Spine)
- **Endpoints & Access:** `App-01` (`10.102.1.21`, `00:50:56:81:02:21`, `Node 113 Eth1/20`, `vlan-1102`) -> `Batch-01` (`10.102.1.31`, `00:50:56:81:02:31`, `Node 113 Eth1/7`, `vlan-1103`), both in `BD-APP-102` (`16056422`). | **Class & Policy:** `sclass 16387` (`EPG-APP`) -> `dclass 16391` (`EPG-APP-BATCH`); **contract TCAM enforced even at L2** (`zoning-rule scope 2818049`) because `sclass != dclass`. | **Lookup & Fabric Path:** Local L2 lookup -> `Eth1/7`, tag rewritten `vlan-1102 -> vlan-1103`. **Zero Spine, zero iVXLAN.** | **Return & Evidence:** Local L2 reverse check `16391 -> 16387`; `show zoning-rule scope 2818049 | egrep "16387|16391"`.

#### 4. ACI Packet Walk #04 — Different EPGs, Same BD, Remote Leaves (L2 Cross-Leaf With Contract)
- **Endpoints & Access:** `App-01` (`Node 111 Po10`, `vlan-1102`) -> `Batch-01` (`Node 114 Eth1/7`, `vlan-1103`), shared `BD-APP-102` (`16056422`). | **Class & Policy:** `sclass 16387` -> `dclass 16391`; `16387 -> 16391` enforced at `Node 111` (`PA=1`) if cached, or at `Node 114` (`PA=0`) if cold Spine Proxy. | **Lookup & Fabric Path:** iVXLAN `10.0.16.111 -> 10.0.16.114` (or `10.0.0.32`), **`BD VNID 16056422`**, `sclass 16387`. | **Return & Evidence:** `Node 114` caches `10.0.16.111` (`PA=1`) and replies directly; `show endpoint mac 0050.5681.0231 detail` + `show zoning-rule` on both leaves.

#### 5. ACI Packet Walk #05 — Different BDs, Same VRF, Same Leaf (L3 Anycast Routing, Zero Spine)
- **Endpoints & Access:** `Web-01` (`Node 113 Eth1/5`, `vlan-101`, `BD-WEB-101`) -> `App-01` (`Node 113 Eth1/20`, `vlan-1102`, `BD-APP-102`). | **Class & Policy:** `sclass 16386` -> `dclass 16387`; `CON-WEB-TO-APP` (`TCP/8443` in `VRF-PROD` `2818049`). | **Lookup & Fabric Path:** `dst MAC == 00:22:BD:F8:19:FF` triggers `VRF-PROD` L3 lookup (`TTL - 1`), local adjacency `Eth1/20`, rewrites `src MAC=00:22:BD:F8:19:FF, dst MAC=00:50:56:81:02:21`. **Zero Spine, zero iVXLAN.** | **Return & Evidence:** Local L3 Anycast return on `Node 113`; `show ip route 10.102.1.21 vrf TEN-PRODUCTION:VRF-PROD`.

#### 6. ACI Packet Walk #06 — Different BDs, Same VRF, Remote Leaves (L3 Cross-Leaf iVXLAN Routing)
- **Endpoints & Access:** `Web-01` (`Node 113 Eth1/5`, `vlan-101`) -> `App-02` (`10.102.1.22`, `00:50:56:81:02:22`, `Node 114 Eth1/20`, `vlan-1102`). | **Class & Policy:** `sclass 16386` -> `dclass 16387`; `CON-WEB-TO-APP` (`PA=1` on `Node 113` if cached, else `PA=0` on `Node 114`). | **Lookup & Fabric Path:** `Node 113` routes in `VRF-PROD` (`TTL - 1`), encapsulates iVXLAN `10.0.16.113 -> 10.0.16.114` (or Spine IPv4 Proxy `10.0.0.33`) with **VRF VNID `2818049`**; `Node 114` rewrites Anycast MAC + `vlan-1102`. | **Return & Evidence:** Direct `10.0.16.114 -> 10.0.16.113` (`VNID 2818049`, `PA=1`); `show endpoint ... ip 10.102.1.22 detail`.

---

### 2.2 Inter-VRF, L3Out North-South, Service Graph PBR & Border Deny (`#07`–`#12` — [`aci5d3-ep-walks-07-to-12-intervrf-ext`](data/batch5d3-aci-endpoints.js))

#### 7. ACI Packet Walk #07 — Inter-VRF Production to Shared DNS (`TEN-PRODUCTION` -> `TEN-SHARED`)
- **Endpoints & Access:** `App-01` (`10.102.1.21`, `Node 111 Po10`, `vlan-1102`) -> `DNS-01` (`10.90.0.53`, `00:50:56:90:00:53`, `Node 114 Eth1/12`, `vlan-90`, `BD-SHARED-DNS-AD`). | **Class & Policy:** `sclass 16387` -> global `pcTag 10900` (`EPG-SHARED-DNS-AD`); `CON-SHARED-DNS-AD` (`scope=global`, `UDP/TCP 53`) in `VRF-PROD`. | **Lookup & Fabric Path:** `VRF-PROD` LPM hits leaked `10.90.0.0/24`; iVXLAN `10.0.16.111 -> 10.0.16.114` carries **Dest VRF VNID `2883585`** (`VRF-SHARED`), `sclass 16387`, `PA=1`. | **Return & Evidence:** Walk `#08`; `show ip route 10.90.0.0/24 vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 10900`.

#### 8. ACI Packet Walk #08 — Inter-VRF App Reverse Reply (`TEN-SHARED` -> `TEN-PRODUCTION`)
- **Endpoints & Access:** `DNS-01` (`10.90.0.53`, `Node 114 Eth1/12`, `vlan-90`) -> `App-01` (`10.102.1.21`, `Node 111 Po10`, `vlan-1102`). | **Class & Policy:** `sclass 10900` -> `dclass 16387`; reverse `CON-SHARED-DNS-AD` (`sPort=53`). | **Lookup & Fabric Path:** `Node 114` routes in `VRF-SHARED` (`2883585`) via **leaked `10.102.1.0/24`** (present **only** if `BD-APP-102` or `EPG-APP` `fvSubnet` has `shared` enabled!) -> iVXLAN **Dest VRF VNID `2818049`** -> `Node 111`. | **Return & Evidence:** Completes DNS exchange; `show ip route 10.102.1.0/24 vrf TEN-SHARED:VRF-SHARED`.

#### 9. ACI Packet Walk #09 — North-South External WAN to Web (Border Leaf -> Compute Leaf)
- **Endpoints & Access:** `172.16.10.50` (`WAN-RTR-01` `AS 65500` -> `ALPHA-BL-105` `Node 115 Eth1/47`, `vlan-3901` `L3OUT-WAN-BGP`) -> `Web-01` (`10.101.1.11`, `Node 113 Eth1/5`, `vlan-101`). | **Class & Policy:** `Node 115` LPM assigns `sclass 49154` (`EXTEPG-CORP-WAN` `172.16.0.0/12` `import-security`) -> `dclass 16386`; `CON-WAN-TO-WEB` (`TCP/443`). | **Lookup & Fabric Path:** `Node 115` routes in `VRF-PROD` (`2818049`) via iVXLAN `10.0.16.115 -> 10.0.16.113` (or Spine Proxy `10.0.0.33` `PA=0`). | **Return & Evidence:** Walk `#10`; `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD` + `show zoning-rule scope 2818049 | grep 49154`.

#### 10. ACI Packet Walk #10 — South-North Web to External WAN (Compute Leaf -> Border Leaf)
- **Endpoints & Access:** `Web-01` (`Node 113 Eth1/5`, `vlan-101`) -> `172.16.10.50` (via `ALPHA-BL-105/106` `vlan-3901`). | **Class & Policy:** `sclass 16386` -> `dclass 49154` (`Node 113` derives `49154` from Spine RR MP-BGP route `172.16.0.0/12`); reverse `CON-WAN-TO-WEB` (`PA=1` on `Node 113`). | **Lookup & Fabric Path:** `Node 113` ECMP-forwards iVXLAN (`VNID 2818049`) to `10.0.16.115`/`116` -> `Node 115` routes out `Eth1/47.3901`. | **Return & Evidence:** Requires `BD-WEB-101` `public` + `fvRsBDToOut` + Spine RR; `show ip route 172.16.0.0/12` (`Node 113`) + `advertised-routes` (`Node 115`).

#### 11. ACI Packet Walk #11 — Service Graph PBR Firewall Insertion (Leaf -> `FW-ALPHA-HA` -> Leaf)
- **Endpoints & Access:** `Web-01` (`Node 113 Eth1/5`) -> `FW-ALPHA-HA` (`10.10.250.10` / `00:50:56:fa:01:10` on `Node 111/112` `BD-PBR-SVC` `vlan-250`) -> `App-01` (`Node 111 Po10`, `vlan-1102`). | **Class & Policy:** `16386 -> 16387` (`TCP/8443`) matches `zoning-rule` **`action: redir`** (PBR health-tracked via IP SLA). | **Lookup & Fabric Path:** Leg 1: `Node 113` iVXLAN `10.0.16.113 -> 10.0.16.211` (`Node 111/112` rewrites inner **`dst MAC = 00:50:56:fa:01:10`** while preserving `dst IP = 10.102.1.21`). Leg 2: `FW-ALPHA-HA` returns to `00:22:BD:F8:19:FF` -> `Node 111` delivers locally to `App-01`. | **Return & Evidence:** Symmetric PBR hashing returns `App-01 -> Web-01` via same active FW VIP; `show service redir info` + `show zoning-rule ... | grep redir`.

#### 12. ACI Packet Walk #12 — Direct L3 Out-of-Policy Deny at Border Leaf vs Ingress Leaf
- **Endpoints & Access:** `172.16.10.50` (`49154`, `Node 115`) -> `DB-01` (`10.103.1.41`, `16388`, `Node 111`) on unauthorized `TCP/22` (or `Web-01` -> WAN `TCP/22`). | **Class & Policy:** Valid `VRF-PROD` LPM route exists, but no contract allows `TCP/22`; hits `implicit deny` (`policyDrop`). | **Lookup & Fabric Path:** Dropped at **Border/Ingress Leaf (`Node 115`/`113`) before iVXLAN** if `dclass` cached (`PA=1`); or traverses fabric (`PA=0`) and drops at **Destination Leaf (`Node 111`)** if cold! | **Return & Evidence:** None; `show logging ip access-list internal packet-log deny` + `show system internal policy-mgr stats` / ELAM on **both** leaves.

---

### 2.3 Host Discovery, ARP/ND, Silent-Host Drops & Mobility (`#13`–`#18` — [`aci5d3-ep-walks-13-to-18-discovery-fail`](data/batch5d3-aci-endpoints.js))

#### 13. ACI Packet Walk #13 — Missing Destination EP With Hardware Proxy (Spine Hit vs Miss Drop)
- **Endpoints & Access:** `App-01` (`Node 111`) -> cold `Web-02` (`10.101.1.12`, in COOP on `Node 114`) vs unlearned `10.101.1.99` (absent in COOP). | **Class & Policy:** `sclass 16387`, `dclass` unknown at `Node 111` -> **`PA=0`**. | **Lookup & Fabric Path:** `Node 111` LPM `10.101.1.0/24` -> Spine IPv4 Proxy TEP `10.0.0.33`. **Hit (`10.101.1.12`):** Spine rewrites `Outer Dst` to `10.0.16.114`; `Node 114` enforces `16387 -> 16386` (`PA=0`). **Miss (`10.101.1.99`):** Spine drops packet (or triggers L3 ARP Glean across BD leaves). | **Return & Evidence:** `Web-02` replies `10.0.16.114 -> 10.0.16.111` (`PA=1`); `show coop internal info repo ep key 2818049 10.101.1.12` (`Spine 101`).

#### 14. ACI Packet Walk #14 — ARP Request/Reply Under ARP Flooding Off (`arpFlood=no`)
- **Endpoints & Access:** `Web-01` (`Node 113`) ARPing for `10.101.1.12` (`Web-02` on `Node 114`) inside `BD-WEB-101` (`arpFlood=no`). | **Class & Policy:** `sclass 16386` -> `16386`. | **Lookup & Fabric Path:** `Node 113` traps broadcast ARP (`FF:FF:FF:FF:FF:FF`), encapsulates **unicast** iVXLAN to Spine Proxy `10.0.0.33` -> `Node 114` `Eth1/5` (zero GIPo flooding to `Node 111/112`!). If `Web-02` was absent in COOP + `unkMacUcastAct=proxy`, L2 ARP Request drops at spine. | **Return & Evidence:** `Web-02` unicast ARP Reply `10.0.16.114 -> 10.0.16.113`; `show ip arp inspection statistics vlan 22`.

#### 15. ACI Packet Walk #15 — Unknown Unicast Flood vs Hardware Proxy Drop on Silent Host
- **Endpoints & Access:** `Web-01` (`Node 113`) -> silent L2 appliance `00:50:56:81:01:99` (`Node 112 Eth1/9`, absent everywhere). | **Class & Policy:** `sclass 16386`, `dclass` unknown. | **Lookup & Fabric Path:** Under **`unkMacUcastAct=proxy`**, `Node 113` sends to Spine Proxy MAC TEP `10.0.0.32` -> **dropped at Spine** (never reaches `Node 112`). Under **`unkMacUcastAct=flood`**, `Node 113` floods GIPo `225.1.101.1` -> `Node 112 Eth1/9` delivers to silent host. | **Return & Evidence:** Host reply under `flood` populates COOP; `moquery -c fvBD` (`unkMacUcastAct`) + `show coop internal info repo ep`.

#### 16. ACI Packet Walk #16 — IPv6 Neighbor Solicitation (NS) & Advertisement (NA) Resolution
- **Endpoints & Access:** `Web-01` (`2001:db8:101::11/64`, `Node 113`) -> `Web-02` (`2001:db8:101::12/64`, `Node 114`), `BD-WEB-101` dual-stack. | **Class & Policy:** `sclass 16386` -> `16386`. | **Lookup & Fabric Path:** Solicited-node multicast NS (`FF02::1:FF00:12` / `33:33:ff:00:00:12`) trapped under `arpFlood=no` -> Spine IPv6 Proxy TEP -> `Node 114` (or GIPo `225.1.101.1` if `arpFlood=yes`). Requires an IPv6 `fvSubnet` on `BD-WEB-101` when `limitIpLearnToIpSubnet=yes`. | **Return & Evidence:** Unicast NA updates `/128` EP + COOP; `show ipv6 neighbors vrf TEN-PRODUCTION:VRF-PROD`.

#### 17. ACI Packet Walk #17 — Endpoint Move (VMware vMotion With GARP & Bounce Entry)
- **Endpoints & Access:** `Web-01` (`Node 113`) -> `App-01` (`10.102.1.21`, vMotioning `Node 111 Po10` -> `Node 114 Eth1/20`, `vlan-1102`). | **Class & Policy:** `sclass 16386` -> `dclass 16387` (`Node 113` temporarily caches stale PTEP `10.0.16.111`). | **Lookup & Fabric Path:** ESXi emits RARP/GARP on `Node 114` -> `Node 114` learns `L`, updates COOP -> **`Node 111` installs Bounce Entry (`B` flag -> `10.0.16.114`, `630s`)** and re-encapsulates in-flight packets `10.0.16.111 -> 10.0.16.114`. | **Return & Evidence:** `App-01` reply from `Node 114` updates `Node 113` cache to `10.0.16.114`; `show endpoint ip 10.102.1.21 detail` (`B` on `111`, `L` on `114`).

#### 18. ACI Packet Walk #18 — GARP-Disabled Silent Migration Failure (Post-Move Blackhole)
- **Endpoints & Access:** `Web-01` (`Node 113`) -> silent `App-01` moved `Node 111 Eth1/20` -> `Node 114 Eth1/20` with **RARP/GARP suppressed**. | **Class & Policy:** `CON-WEB-TO-APP` permits `16386 -> 16387` (`PA=1`). | **Lookup & Fabric Path:** Because `Eth1/20` ESXi trunk stays UP on `Node 111`, `Node 111` retains stale **`L`** entry and COOP still points to `10.0.16.111`. Packets exit old `Node 111 Eth1/20` into empty hypervisor -> **blackhole for up to `900s`** until 75% retention probes (`675s`) fail! | **Return & Evidence:** `show endpoint ip 10.102.1.21 detail` (`L` stuck on `Node 111`); fix via DVS `Notify Switches = Yes` or `clear system internal epm endpoint` + `iping`.

---

### 2.4 Broken Flows & Pathology Walks (`#19`–`#24` — [`aci5d3-ep-walks-19-to-24-broken-flows`](data/batch5d3-aci-endpoints.js))

#### 19. ACI Packet Walk #19 — Stale Local IP After Migration Without Delete (IP Reassignment / Sticky IP)
- **Failure Signature:** `Web-01` (`Node 111 Eth1/5`) -> reassigned `10.102.1.25` (now on `Node 114` `00:50:56:81:02:95`), while old VM MAC `00:50:56:81:02:25` stays alive on `Node 111 Po10` with `ipAgingPol` OFF. | **Where It Drops:** `Node 111` local `/32` `L` entry overrides remote COOP and switches packets locally out `Po10` to the wrong VM (**zero spine traversal!**). | **Evidence & Fix:** `show endpoint ... ip 10.102.1.25 detail` (`Node 111` vs `114`); enable `ipAgingPol` + clear stale `/32` on `Node 111`.

#### 20. ACI Packet Walk #20 — Stale Remote Leaf Cache / Bounce Timeout (630s Expiry)
- **Failure Signature:** Unidirectional UDP `Web-01` (`Node 113`) -> `App-01` (moved `Node 111 -> Node 114`). `Node 111`'s `630s` Bounce Entry (`B`) expires while `Node 113` still caches stale PTEP `10.0.16.111` (e.g., `remoteEpAgeIntvl` mis-tuned > `630s`). | **Where It Drops:** `Node 113` sends iVXLAN to `10.0.16.111`; `Node 111` has no `L` or `B` entry and drops as unknown local EP. | **Evidence & Fix:** Remote PTEP on `Node 113` != COOP (`10.0.16.114`); keep `remoteEpAgeIntvl` (`300s`) < `bounceAgeIntvl` (`630s`) + clear remote EP on `Node 113`.

#### 21. ACI Packet Walk #21 — Rogue Endpoint Quarantine (Frozen MAC/IP)
- **Failure Signature:** `10.102.1.50` stabilized on `Node 114` after prior flapping, but `rogueEpContPol` triggered quarantine (`1800s` hold). | **Where It Drops:** `Node 114` EPM ignores new learns/COOP updates for `10.102.1.50`; traffic freezes at quarantined location despite valid `16386 -> 16387` contract. | **Evidence & Fix:** `show system internal epm endpoint ip 10.102.1.50` (`rogue` flag) + fault `F3482`/`F2958`; fix underlying duplicate/loop, then clear Rogue Quarantine in APIC.

#### 22. ACI Packet Walk #22 — Duplicate IP Active on Two Leaves (`10.102.1.50` Flapping)
- **Failure Signature:** Server-A (`00:50:56:81:02:50`, `Node 111`) and Server-B (`00:50:56:81:02:51`, `Node 114`) both claim `10.102.1.50`. | **Where It Drops:** `Node 113` remote `/32` oscillates between `10.0.16.111` (`SYN`) and `10.0.16.114` (`ACK`), causing mid-session TCP `RST`s and poisoning COOP. | **Evidence & Fix:** `show system internal epm event-history endpoint | grep -A 5 10.102.1.50` reveals two competing MACs; shut/re-IP duplicate server.

#### 23. ACI Packet Walk #23 — Missing Return Route to Client Subnet (Asymmetric L3Out / Inter-VRF Drop)
- **Failure Signature:** `172.16.10.50` (`EXTEPG-CORP-WAN`, `Node 115`) reaches `ERP-01` (`10.104.1.41`, `Node 114`), yet `ERP-01` replies drop (`BD-ERP-104` set `private` or missing `fvRsBDToOut`, or `Node 114` lacks `172.16.0.0/12`). | **Where It Drops:** Return `SYN-ACK` drops on LPM miss at `Node 114` before iVXLAN (or on `WAN-RTR-01` missing `10.104.1.0/24`). | **Evidence & Fix:** `show ip route 172.16.10.50` (`Node 114`) + `show bgp ... advertised-routes` (`Node 115`).

#### 24. ACI Packet Walk #24 — Missing Contract (`policyDrop` Even When Both EPs Learned)
- **Failure Signature:** `App-01` (`16387`, `Node 111`) -> `DB-01` (`16388`, `Node 112`) on `ICMP` or `TCP/5433` (`CON-APP-TO-DB` permits only `TCP/5432`). Both endpoints 100% learned in EPM/COOP and `VRF-PROD` routing valid. | **Where It Drops:** Ingress `Node 111` (`PA=1`) or egress `Node 112` (`PA=0`) TCAM `implicit deny` (`policyDrop` / `SECURITY_GROUP_DENY`). | **Evidence & Fix:** `show zoning-rule scope 2818049` + `show system internal policy-mgr stats` + ELAM.

---

### 2.5 APIC Outage Autonomy, Multi-Pod & Multi-Site (`#25`–`#30` — [`aci5d3-ep-walks-25-to-30-multpod-apic`](data/batch5d3-aci-endpoints.js))

#### 25. ACI Packet Walk #25 — APIC Cluster Unavailable (Existing Known Flows Continue)
- **State:** `APIC-ALPHA-01/02/03` completely offline; `Web-01` (`Node 113`) -> `App-02` (`Node 114`). | **Forwarding:** Leaf concrete `policyelem`/TCAM, `overlay-1` IS-IS, and cached `10.0.16.114` continue forwarding uninterrupted (`PA=1`, `VNID 2818049`). | **Evidence:** `show endpoint ip 10.102.1.22 detail` + `show isis adjacency vrf overlay-1` directly via leaf SSH.

#### 26. ACI Packet Walk #26 — APIC Unavailable + Cold Unlearned Host Discovery
- **State:** All APICs offline; `App-01` (`Node 111`) -> newly booted `Web-03` (`10.101.1.13` on pre-deployed `Immediate` `Node 113 Eth1/6`). | **Forwarding:** `Node 111` (`PA=0`) sends to Spine Proxy `10.0.0.33`; COOP misses -> **autonomous ARP Glean** over GIPo `225.1.101.1` -> `Node 113` learns `Web-03`, updates Spine COOP, and enforces `16387 -> 16386` with zero APIC involvement (only *new* policy edits or *On-Demand* VMM pushes pause). | **Evidence:** `show coop internal info repo ep key 2818049 10.101.1.13`.

#### 27. ACI Packet Walk #27 — Multi-Pod: Pod-1 Leaf -> IPN -> Pod-2 Leaf (Known Endpoint)
- **Endpoints & Access:** `Web-01` (`Pod 1` `Node 113`, TEP `10.0.16.113`) -> `App-02` (`Pod 2` `Node 211`, TEP `10.1.16.211`), 1 APIC cluster, identical `pcTag` (`16386 -> 16387`, `VNID 2818049`, `PA=1`). | **Fabric Path:** **Single end-to-end iVXLAN tunnel** `10.0.16.113 -> 10.1.16.211` routed across `ALPHA-SPINE` -> **IPN (OSPF, `MTU >= 9150`)** -> `BETA-SPINE` -> `Node 211`. | **Evidence:** `show bgp l2vpn evpn` (`ALPHA-SPINE-101` COOP-to-EVPN sync) + `show ip route 10.1.16.211 vrf overlay-1`.

#### 28. ACI Packet Walk #28 — Multi-Pod Inter-Pod BUM Multicast via PIM BiDir
- **Endpoints & Access:** `Web-01` (`Pod 1` `Node 113`) BUM broadcast/multicast in stretched `BD-WEB-101` (`VNID 16056421`, GIPo `225.1.101.1`). | **Fabric Path:** `Node 113` sends multicast iVXLAN (`Outer Dst: 225.1.101.1`) -> Pod-1 FTAG tree + Pod-1 Designated Spine -> IPN **PIM BiDir RP (`225.0.0.0/15`)** -> Pod-2 Designated Spine -> `Node 211`. | **Evidence:** `show ip pim rp` + `show ip mroute 225.1.101.1 vrf overlay-1` (`ALPHA-SPINE-101` & IPN).

#### 29. ACI Packet Walk #29 — Multi-Site: Site-1 Leaf -> BGW -> ISN -> Site-2 Leaf (Cross-Site Known EP)
- **Endpoints & Access:** `Web-01` (`Site 1` `Node 113`, `10.0.16.113`) -> `App-02` (`Site 2` `Node 211`, `10.1.16.211`), independent APIC clusters orchestrated by `NDO-CLUSTER-01`. | **Fabric Path:** **Three-segment stitched iVXLAN:** `10.0.16.113 -> Site-1 Spine BGW (O-UTEP 10.0.255.1)` -> **ISN (`MTU >= 9150`)** -> `Site-2 Spine BGW (O-UTEP 10.1.255.1)` -> `10.1.16.211`. BGWs terminate iVXLAN and **translate Site-local VNID & `pcTag`**. | **Evidence:** `show bgp l2vpn evpn` + `show system internal policy-mgr trans` (`ALPHA-SPINE-101` BGW).

#### 30. ACI Packet Walk #30 — Multi-Site Stretched L2 EP Migration Across Sites (Site 1 -> Site 2)
- **Endpoints & Access:** `Web-02` (`10.101.1.12`) vMotions across NDO `L2 Stretch` `BD-WEB-101` from `Site 1` (`Node 114`) -> `Site 2` (`Node 211`). | **Fabric Path:** `Web-02` GARP on `Node 211` -> `Site 2` COOP -> `BETA-SPINE-201` advertises EVPN **Type-2 (`MAC+IP`) with incremented EVPN sequence number** over ISN -> `ALPHA-SPINE-101` updates Site-1 COOP toward `10.1.255.1` (BUM uses **Head-End Replication** over ISN; enable `Advertise Host Routes` `/32` on BD to prevent WAN ingress tromboning). | **Evidence:** `show bgp l2vpn evpn route-type 2` on both BGWs.
