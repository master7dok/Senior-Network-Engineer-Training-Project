# Cisco ACI Contract Decision Matrix & Policy Guide (`ACI_CONTRACT_DECISION_MATRIX.md`)

> **Date:** 2026-12-21 · **Exercises Indexed:** `25` (`ACI Contract Policy Exercise #01` through `ACI Contract Policy Exercise #25`) · **Evidence Posture:** `Simulated evidence · Device tested: 0`
> **Companion Sources:** [`batch5d3-aci-contracts.js`](data/batch5d3-aci-contracts.js) (`15` topics `aci5d3-con-*`) and [`ACI_REFERENCE_ENVIRONMENT.md`](ACI_REFERENCE_ENVIRONMENT.md).

---

## 1. ACI Contracts vs Stateful NGFWs (`FW-ALPHA-HA`)

Cisco ACI uses a **whitelist security model** inside Enforced VRFs (`VRF-PROD` VNID `2818049`): every EPG, External EPG (`l3extInstP`), or Endpoint Security Group (`fvESg`) receives a 16-bit **`pcTag`** (carried in iVXLAN as `sclass` and evaluated in CloudScale leaf TCAM `zoning-rule` against `dclass`). Checking the **`Stateful`** flag on an ACI `vzEntry` does **not** turn Nexus 9000 leaf switches into stateful firewalls.

| Dimension | ACI Leaf TCAM (`stateful="yes"`) | Stateful NGFW (`FW-ALPHA-HA` via PBR `10.10.250.10`) |
|---|---|---|
| **Session State Table** | **None.** Stateless per-packet hardware TCAM match (`actrlRule`). | Full 5-tuple dynamic connection state table + sequence validation. |
| **TCP Forward Rule (`Cons -> Prov`)** | Permits any TCP flags (`SYN`, `ACK`, `FIN`, `NULL`) matching `dPort`. | Validates initial `SYN` handshake before creating session. |
| **TCP Reverse Rule (`Prov -> Cons`)** | Checks only **`tcpFlags: est`** (`ACK=1` or `RST=1`) on `sPort`. | Matches active 5-tuple session state & TCP window/sequence numbers. |
| **Forged Reverse TCP `ACK` (`Exercise #17`)** | **PERMITTED!** Compromised provider sending `sPort=8443, ACK=1` with zero prior `SYN` bypasses `est`. | **DROPPED!** Rejected immediately (no matching handshake session). |
| **UDP & ICMP (`stateful="yes"`)** | **Completely stateless** in both directions (no `ACK`/`RST` bits; `sPort=53` open). | Tracks pseudo-session state & timers; drops unsolicited replies. |
| **L7 App-ID / IPS / TLS Inspection (`Exercise #25`)** | Not supported (L2–L4 headers only). | Full L7 DPI, IPS signatures (SQLi), and TLS inspection. |
| **When to Use in EuroForge** | Wire-speed east-west tiering (`EPG-WEB` -> `EPG-APP` -> `EPG-DB`). | Untrusted boundaries (`EXTEPG-CORP-WAN`, IT/OT, PCI L7 inspection) via Service Graph PBR (`vzRsSubjGraphAtt`). |

---

## 2. Contract Decision Dimensions & Configuration Pitfalls

### 2.1 Provider (`fvRsProv`) vs Consumer (`fvRsCons`) Semantics

- **Consumer (`fvRsCons`):** The **connection initiator / client** opening ephemeral source ports (`sPort=unspecified`) toward a service listening port.
- **Provider (`fvRsProv`):** The **server / listener** owning the destination listening port (`dPort`, e.g., `TCP/8443` on `EPG-APP` or `TCP/5432` on `EPG-DB`).
- **Dual-Role EPGs:** A single EPG commonly holds both simultaneously (`EPG-APP` provides `CON-WEB-TO-APP` to `EPG-WEB` while consuming `CON-APP-TO-DB` from `EPG-DB`).
- **Role-Inversion Pitfall (`Exercise #08`):** Swapping `fvRsProv` and `fvRsCons` compiles cleanly with **100% APIC health and zero faults**, yet programs `16387 -> 16386 dPort=8443` instead of `16386 -> 16387 dPort=8443`—dropping real client `SYN`s in hardware TCAM. Always verify connection initiation (`Exercise #04` poller vs `Exercise #05` DB backup push).

### 2.2 Subject Flags: `Apply Both Directions`, `Reverse Filter Ports`, and TCP `est`

Inside `vzBrCP` -> `vzSubj` -> `vzRsSubjFiltAtt` -> `vzFilter` -> `vzEntry` (`sPort=any, dPort=8443, prot=tcp, stateful=yes`):

| Subject Setting Combination | Forward Rule (`Cons -> Prov`) | Reverse Rule (`Prov -> Cons`) | Production Impact |
|---|---|---|---|
| `applyBoth=yes`, `revFltPorts=yes` **(Standard)** | `16386 -> 16387` `tcp dPort=8443` | `16387 -> 16386` `tcp sPort=8443, tcpFlags=est` | Works cleanly for standard client-server TCP apps. |
| `applyBoth=yes`, `revFltPorts=no` **(Trap)** | `16386 -> 16387` `tcp dPort=8443` | `16387 -> 16386` `tcp dPort=8443` | **Breaks return traffic** to client ephemeral ports while allowing `Prov -> Cons:8443`. Valid only for symmetric fixed ports (e.g., IKE `500<->500`). |
| `applyBoth=no` (`vzInTerm` only, `vzOutTerm` empty) **(`#12`)** | `16386 -> 16387` `tcp dPort=8443` (`Dir: uni`) | **None** | `SYN` reaches server (`tcpdump` sees it!), **`SYN-ACK` drops silently** at server leaf TCAM. |

### 2.3 Contract Scopes (`vzBrCP.scope`) & Inter-VRF Route Leaking

| `vzBrCP.scope` | Resolution Boundary | Route Leaking Required? | EuroForge Example & Pitfall |
|---|---|---|---|
| `application-profile` | Only EPGs inside the same `fvAp` | No (same VRF) | Blocks cross-AP contracts inside `VRF-PROD` (`AP-INFRA-MGMT` -> `AP-ERP-3TIER`). |
| `context` **(Default)** | Any EPGs inside the same `fvCtx` (VRF) | No (same VRF) | `CON-WEB-TO-APP`, `CON-APP-TO-DB`. Fails across VRFs (`Exercise #11`). |
| `tenant` | Across different VRFs inside the same `fvTenant` | **Yes** (`shared` `fvSubnet`s) | Multi-VRF inside one tenant; blocks cross-tenant `TEN-SHARED` export. |
| `global` | Across **different `fvTenant` and `fvCtx`** boundaries | **Yes** (bidirectional `shared` `fvSubnet`s + `vzCPIf` export) | `CON-SHARED-DNS-AD` (`TEN-SHARED` -> `TEN-PRODUCTION`/`TEN-DEVELOPMENT`). Assigns provider global `pcTag` (`16–16383`, e.g., `16380`). |

> **Inter-VRF Route-Leak Coupling (`Exercise #16`):** Even with `scope=global`, `vzCPIf`, and `fvRsConsIf` healthy in TCAM, marking `scope=shared` **only** on the Provider subnet (`BD-SHARED-DNS-AD` `10.90.0.1/24`) leaks `10.90.0.0/24` into `VRF-PROD`/`VRF-DEV` while leaving `VRF-SHARED` with **zero return route** to `10.201.1.0/24`. Both Provider and Consumer `fvSubnet`s require `shared` (and consumer CIDRs leaking into `VRF-SHARED` must not overlap).

### 2.4 VRF Enforcement (`pcEnfPref`), `Preferred Group`, `vzAny`, `Intra-EPG Isolation`, Inheritance & `vzTaboo`

| Feature / Mechanism | MIT Control | Security & TCAM Behavior | Key Operational Trap |
|---|---|---|---|
| **VRF `enforced` vs `unenforced`** | `fvCtx.pcEnfPref` (`pcEnfDir=ingress`) | `enforced`: `any -> any implicit deny`. `unenforced`: `any -> any permit` within that VRF (still obeys `vzTaboo`, `isolated`, and inter-VRF global contract boundaries). | Leaving `VRF-DEV` `unenforced` post-migration (`Exercise #15`) silently bypasses zero-trust audits. |
| **Preferred Group** | `vzAny.prefGrMemb=enabled` + `fvAEPg.prefGrMemb` (`include`/`exclude`) | Inside an `enforced` VRF, all `Included` EPGs communicate freely without contracts; `Excluded` EPGs require explicit contracts. | **`Excluded` cannot reach `Included`** (`Exercise #14`) without an explicit contract. |
| **`vzAny`** | `uni/tn-.../ctx-.../any` (`vzRsAnyToConsIf` vs `vzRsAnyToProv`) | Represents **all EPGs and L3Out External EPGs (`l3extInstP`)** in the VRF. Binding as **Consumer only** (`Exercise #20`) collapses `N` rules to `src=any -> 16380`. | Binding `vzAny` as **Provider** (`vzRsAnyToProv`) exposes internal EPGs and `EXTEPG-CORP-WAN` inside the VRF. `vzAny` never auto-leaks `shared` subnets. |
| **Intra-EPG Isolation** | `fvAEPg.pcEnfPref=isolated` | Installs `sclass -> sclass deny` (`16393 -> 16393 deny`, `Exercise #19`) and DVS PVLAN isolation while keeping gateway (`10.103.1.1`) and inter-EPG contracts working. | Breaks peer-to-peer cluster heartbeats inside the same EPG if enabled without splitting tiers. |
| **Contract Inheritance** | `fvRsSecInherited` (Master EPG) | Child EPG inherits all `Cons`/`Prov`/`Taboo` from Master EPG in the same `fvTenant`, compiled under child `pcTag` (no TCAM savings). | Edits to Master EPG hit all children simultaneously; deleting Master EPG triggers `F0467` `missing-target`. |
| **Taboo Contract (`vzTaboo`)** | `fvRsProtBy` on protected EPG | Programs **source-wildcard `src=any -> dst=<protected> deny`** at **highest TCAM priority** (`Taboo > Subjects [level1..default] > PrefGrp > Implicit Deny`, `Exercise #21`). | **Cannot permit one source while denying another** on the same port—blocks `EPG-BASTION` along with `EPG-WEB`. |

### 2.5 Microsegmentation (`uSeg EPG` vs `ESG`) & `pcTag` / TCAM Scaling Impact

- **`uSeg EPG` (`fvAEPg` `isAttrBasedEPg=yes`):** Stays anchored to **one Bridge Domain** (`BD-DB-103`) and relies on a deployed **Base EPG** (`EPG-DB` `vlan-103`). Reclassifies endpoints via `fvCrtrn` (`fvIpAttr`, `fvMacAttr`, or VMM-only `fvVmAttr` VM Name/Tag/OS—which auto-configures **PVLAN Isolated** on `VCENTER-ALPHA-01` DVS so same-host VMs hairpin up to leaf TCAM). Scoping `fvIpAttr` too broadly (`/24` instead of `/32`) pulls Base EPG servers into `uSeg-PCI` (`16393`).
- **Endpoint Security Group (`ESG`, `fvESg`):** APIC `5.0+`/`6.0(x)` (`DOC_RELEASE_DEPENDENT`); binds directly to a **VRF (`VRF-PROD`)** rather than a single BD, grouping workloads across `BD-APP-102` + `BD-ERP-104` via IP, MAC, EPG, or `fvTagSelector`. Once an endpoint matches an ESG selector, the **ESG `pcTag` (`16394`) overrides its legacy EPG `pcTag`**.
- **`pcTag` Space Partitioning:**
  - `1–15`: System reserved (`pcTag 15` = L3Out `0.0.0.0/0` default prefix match).
  - `16–16383`: Globally unique fabric tags for `global`-scope providers (`EPG-SHARED-DNS-AD` = `16380`).
  - `16384–65535`: VRF-local tags (`EPG-WEB` = `16386`, `EPG-APP` = `16387`, `EPG-DB` = `16388`, `EPG-ERP-MFG` = `16389`, `EPG-MONITORING` = `16390`, `EPG-BACKUP` = `16391`, `EPG-BASTION` = `16392`, `uSeg-PCI` = `16393`, `ESG-RND` = `16394`, `EXTEPG-CORP-WAN` = `16401`).
- **TCAM Capacity & Compression Impact:**
  - Uncompressed hardware rules expand as **`Consumers (C) × Providers (P) × Filter Entries (E) × Directions (Dir)`**.
  - Non-power-of-two L4 port ranges (e.g., `1024–49999`) split into multiple ternary bitmask TCAM entries.
  - Exhausting leaf Policy CAM (`eqptcapacityPolUsage5min`, fault `F1507`) leaves `actrlRule` `operSt: hw_err` / unprogrammed. Mitigate with **`vzAny` Consumer**, **Policy Compression (Indirection)** on CloudScale EX/FX3/GX leaves (`DOC_RELEASE_DEPENDENT`), aligned port ranges, and `on-demand` resolution immediacy (avoiding `Pre-Provision` everywhere).
- **4-Layer Policy Verification & Silent Drop Triage:** Separate **Layer 1 Logical Intent** (`moquery -c vzBrCP`/`vzEntry`/`fvRsCons`) -> **Layer 2 Concrete TCAM** (`show zoning-rule scope <vnid>`, `show zoning-filter`) -> **Layer 3 `pcTag` Classification** (`show endpoint ip`, `l3extSubnet`) -> **Layer 4 Forwarding** (`show ip route vrf`). Use CloudScale ELAM (`vsh_lc` -> `debug platform internal tah elam`, checking `DP=1` ingress vs `DP=0` egress leaf) for `SECURITY_GROUP_DENY` forensics.

---

## 3. Index of All 25 `ACI Contract Policy Exercise #01..#25` Scenarios

All 25 exercises originate in [`batch5d3-aci-contracts.js`](data/batch5d3-aci-contracts.js) across three topic modules (`aci5d3-con-exercises-01-to-08-3tier-infra`, `aci5d3-con-exercises-09-to-17-policy-bugs`, `aci5d3-con-exercises-18-to-25-defensive`).

### 3.1 Exercises #01–#08: 3-Tier ERP, Shared Infrastructure & Role Inversion (`aci5d3-con-exercises-01-to-08-3tier-infra`)

| Exercise | Consumer (`pcTag`) -> Provider (`pcTag`) | Filter / Flags / Scope / VRF | Outcome | Technical Reason & Evidence Command |
|---|---|---|---|---|
| **#01 — Web -> App (TCP/8443)** | `EPG-WEB (16386)` -> `EPG-APP (16387)` | `tcp / dPort=8443 / est-rev / bi`, `context`, `VRF-PROD (Enforced)` | `PERMITTED` | Forward `16386->16387 dPort=8443`; reverse `16387->16386 sPort=8443 est`. `show zoning-rule scope 2818049` |
| **#02 — App -> DB (TCP/5432)** | `EPG-APP (16387)` -> `EPG-DB (16388)` | `tcp / dPort=5432 / est-rev / bi`, `context`, `VRF-PROD (Enforced)` | `PERMITTED` | `EPG-APP` holds `fvRsProv` (Web) + `fvRsCons` (DB); `EPG-WEB->EPG-DB` stays `DENIED`. `show zoning-rule scope 2818049` |
| **#03 — Clients -> Shared DNS (UDP/TCP 53)** | `EPG-WEB (16386)` -> `EPG-SHARED-DNS-AD (16380)` | `udp+tcp / dPort=53`, `global`, `VRF-PROD <-> VRF-SHARED` | `PERMITTED` | `global` + `vzCPIf` + global `pcTag 16380` + bidirectional `shared` subnets (`10.90.0.1/24` & `10.101.1.1/24`). `show ip route` + `zoning-rule` |
| **#04 — SNMP & Telemetry Monitoring (`EPG-MONITORING` -> `EPG-DB`)** | `EPG-MONITORING (16390)` -> `EPG-DB (16388)` | `udp/161, tcp/9100 / bi`, `context`, `VRF-PROD` | `PERMITTED` | Poller initiates to DB metrics ports (`dPort=161,9100`). `show zoning-rule scope 2818049` |
| **#05 — Backup Data Push (`EPG-DB` -> `EPG-BACKUP` TCP/9000)** | `EPG-DB (16388)` -> `EPG-BACKUP (16391)` | `tcp / dPort=9000 / est-rev / bi`, `context`, `VRF-PROD` | `PERMITTED` | DB client initiates TCP `SYN` to `EPG-BACKUP:9000`, so `EPG-DB` is Consumer. `show zoning-rule scope 2818049` |
| **#06 — Bastion SSH/HTTPS Management (`EPG-BASTION` -> `EPG-APP`)** | `EPG-BASTION (16392)` -> `EPG-APP (16387)` | `tcp / dPort=22,443 / est-rev / bi`, `context`, `VRF-PROD` | `PERMITTED` | Admin jump hosts isolated to `16392`; `EPG-WEB (16386)` SSH remains `DENIED`. `show zoning-rule scope 2818049` |
| **#07 — Shared Active Directory LDAP/LDAPS (`EPG-ERP-MFG` -> `EPG-SHARED-DNS-AD`)** | `EPG-ERP-MFG (16389)` -> `EPG-SHARED-DNS-AD (16380)` | `tcp / dPort=389,636 / est-rev / bi`, `global`, `VRF-PROD <-> VRF-SHARED` | `PERMITTED` | Global `pcTag 16380` + `10.104.1.0/24` & `10.90.0.0/24` leaked via `shared`. `show ip route ... vrf TEN-SHARED:VRF-SHARED` |
| **#08 — Misconfigured Reverse Provider/Consumer (`CON-WEB-TO-APP` Swapped)** | `EPG-APP (16387)` (`Cons`) -> `EPG-WEB (16386)` (`Prov`) *(inverted!)* | `tcp / dPort=8443 / bi`, `context`, `VRF-PROD` | `DENIED` | Programs `16387->16386 dPort=8443`; real `EPG-WEB` client `SYN`s hit `implicit deny` with 0 APIC faults. `moquery -c fvRsProv` |

### 3.2 Exercises #09–#17: Real-World Contract Bugs & Policy Failures (`aci5d3-con-exercises-09-to-17-policy-bugs`)

| Exercise | Root Bug / Mechanism | Consumer (`pcTag`) -> Provider (`pcTag`) | Outcome | Technical Why & Evidence Command |
|---|---|---|---|---|
| **#09 — Wrong Protocol (`UDP` vs `TCP` 5432)** | `prot: udp` instead of `tcp` | `EPG-APP (16387)` -> `EPG-DB (16388)` | `DENIED` | TCAM matches proto `17 (UDP)`, dropping PostgreSQL proto `6 (TCP)` `5432`. `show zoning-filter filter <id>` |
| **#10 — Inverted Source/Destination Port Range (`sPort=8443`)** | `sFromPort=8443` instead of `dFromPort=8443` | `EPG-WEB (16386)` -> `EPG-APP (16387)` | `DENIED` | Forward rule expects client `sPort=8443`; ephemeral client connections miss. `moquery -c vzEntry` |
| **#11 — Narrow `context` Scope Blocking Inter-VRF Shared Service** | `scope=context` across VRFs | `EPG-DEV-APP (16395, VRF-DEV)` -> `EPG-SHARED-DNS-AD (16380)` | `DENIED` | `context` restricts resolution to one VRF (`global` required). `moquery -c vzBrCP` (`scope`) |
| **#12 — Missing Subject `apply-both` (`vzInTerm` Only)** | `applyBoth=no`, `vzOutTerm` empty | `EPG-WEB (16386)` -> `EPG-APP (16387)` | `DENIED` *(return)* | Server receives `SYN`; `SYN-ACK` drops at leaf (`Dir: uni` only). `show zoning-rule scope 2818049` |
| **#13 — Correct Contract With Wrong EPG Classification** | Endpoint misclassified into `EPG-WEB` (`16386`) | Actual `16386` -> `EPG-DB (16388)` *(rule is `16387->16388`)* | `DENIED` | Contract healthy, but App server (`10.102.1.20`) landed on `vlan-101` (`sclass 16386`). `show endpoint ip 10.102.1.20` |
| **#14 — Preferred Group Exclusion Surprise** | `Excluded` -> `Included` with 0 contracts | `EPG-MONITORING (16390, exclude)` -> `EPG-ERP-MFG (16389, include)` | `DENIED` | Preferred Group permits traffic **only** between `Included` pairs. `moquery -c fvAEPg` (`prefGrMemb`) |
| **#15 — Unenforced VRF Audit Finding (Silent Bypass)** | `VRF-DEV` left `pcEnfPref: unenforced` | `EPG-DEV-APP (16395)` -> `EPG-DEV-DB (16399)` (0 contracts) | `PERMITTED` *(Audit fail)* | `unenforced` installs `any -> any permit` across VRF. `moquery -c fvCtx` (`pcEnfPref`) |
| **#16 — Policy Present Without Inter-VRF Routing (`shared` Missing)** | Consumer `BD-DEV-201` missing `shared` flag | `EPG-DEV-APP (16395)` -> `EPG-SHARED-DNS-AD (16380)` (`global`) | `DENIED` *(L3 return)* | Forward DNS reaches `10.90.0.53`, return drops at `VRF-SHARED` (no `10.201.1.0/24` route). `show ip route ... vrf TEN-SHARED:VRF-SHARED` |
| **#17 — Stateful TCP ACK-Bypass Exception (`est` Flag Abuse)** | Forged `sPort=8443, ACK=1` from provider | `EPG-APP (16387)` -> `EPG-WEB (16386)` (reverse `est`) | `PERMITTED` *(Bypass)* | `stateful=yes` checks only `ACK`/`RST` bits, not a 5-tuple handshake. `show zoning-filter filter 13` (`tcpFlags: est`) |

### 3.3 Exercises #18–#25: Defensive Microsegmentation, Taboo, L3Out & NGFW Boundaries (`aci5d3-con-exercises-18-to-25-defensive`)

| Exercise | Scenario & Actors (`pcTag`) | Scope / Mechanism / VRF | Outcome | Technical Why & Evidence Command |
|---|---|---|---|---|
| **#18 — Production -> OT Denied Defensive Baseline** | `EPG-ERP-MFG (16389, VRF-PROD)` -> `EPG-OT-PLC (16396, VRF-OT)` | Separate VRFs, 0 `global` contracts, 0 `shared` subnets | `DENIED` | Complete L3 RIB + TCAM air-gap between IT and OT. `show ip route 10.30.1.0/24 vrf TEN-PRODUCTION:VRF-PROD` |
| **#19 — Intra-EPG Isolation for PCI/R&D (`uSeg-PCI`)** | `uSeg-PCI (16393)` -> `uSeg-PCI (16393)` | `pcEnfPref: isolated`, `context`, `VRF-PROD` | `DENIED` *(peers)* | `16393 -> 16393 deny` + DVS PVLAN stops peer lateral movement while keeping GW `10.103.1.1`. `show zoning-rule` |
| **#20 — `vzAny` Consuming Shared DNS Safely** | `VRF-PROD/vzAny (0)` -> `EPG-SHARED-DNS-AD (16380)` | `vzRsAnyToConsIf` (`CON-SHARED-DNS-AD-IF`), `global` | `PERMITTED` *(DNS only)* | Compiles `any -> 16380` without opening east-west `EPG-WEB -> EPG-DB`. `moquery -c vzRsAnyToProv` (empty) |
| **#21 — Taboo Explicit Deny Interaction (`TABOO-DENY-HTTP-8080`)** | `EPG-WEB (16386)` -> `EPG-APP (16387, fvRsProtBy)` | Broad `TCP/8000-8999` vs `vzTaboo` `TCP/8080 deny` | `DENIED` (`8080`) | `vzTaboo` installs `src=any -> dst=16387 8080 deny` above standard permits (`8443` stays `PERMITTED`). `show zoning-rule` |
| **#22 — Multi-Provider `CON` Priority Ordering (`CON-BASTION-MGMT` vs `CON-APP-LOG`)** | `EPG-BASTION (16392)` -> `EPG-APP (16387)` / `EPG-DB (16388)` | Subject `prio=level1` (`TCP/22`) vs `level2` (`log`/`redir`) | `PERMITTED` (`22`) | Hardware evaluates `level1 > level2 > level3 > default` deterministically. `moquery -c vzSubj` (`prio`) |
| **#23 — L3Out `EXTEPG` Consumer Contract Failure (`pcTag 15` vs `16401`)** | `172.16.40.10` (`pcTag 15` instead of `16401`) -> `EPG-WEB (16386)` | `CON-WAN-TO-WEB` (`TCP/443`) bound to `16401 -> 16386` | `DENIED` | `172.16.0.0/12` omitted from `import-security`; `0.0.0.0/0` (`pcTag 15`) captured traffic. `moquery -c l3extSubnet` |
| **#24 — Asymmetric Policy Redirect (PBR) Impact (`FW-ALPHA-HA`)** | `EPG-WEB (16386)` -> `EPG-APP (16387)` via `10.10.250.10` | Forward `redir` without symmetric reverse PBR | `DENIED` *(by FW)* | Leaf redirects `SYN` to `FW-ALPHA-HA`, return `SYN-ACK` bypasses FW -> stateful drop. `show zoning-rule \| grep redir` |
| **#25 — NGFW Inspection Boundary Comparison (`EPG-APP` -> `EPG-DB` L4 vs L7 SQLi)** | `EPG-APP (16387)` -> `EPG-DB (16388)` | Pure leaf `TCP/5432` vs PBR to `FW-ALPHA-HA` | `PERMITTED` (L4) / `DENIED` (L7) | Leaf TCAM inspects L2–L4 only; L7 IPS/SQLi/TLS requires PBR to `FW-ALPHA-HA`. `show zoning-rule` |
