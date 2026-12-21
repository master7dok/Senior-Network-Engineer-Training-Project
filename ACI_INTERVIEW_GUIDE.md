# Cisco ACI Senior Interview Preparation Guide (`ACI_INTERVIEW_GUIDE.md`)

> **Date:** 2026-12-21 · **Panels:** `15` (`aci-panel-123` through `aci-panel-137` in [`data/batch5d3-aci-projects.js`](data/batch5d3-aci-projects.js)) · **Languages:** EN, UK, PL\
> **Evidence Honesty Status:** **`Simulated evidence · Device tested: 0 · Emulator tested: 0`**\
> **Coaching Rule:** All panel model answers pair plain `B1–B2` conversational structure with `Senior Detail` protocol defense and read-only CLI/API evidence (`acidiag`, `moquery`, `show endpoint`, `show zoning-rule`, `show bgp`, `show coop`) against the synthetic EuroForge ACI reference topology (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA`). Never fabricate live hardware or production deployment claims.

---

## 1. ACI Interview Panel Map (`aci-panel-123` .. `aci-panel-137`)

All `15` panels reside in [`data/batch5d3-aci-projects.js`](data/batch5d3-aci-projects.js) with full English (`en`), Ukrainian (`uk`), and Polish (`pl`) overlays (CLI commands and technical acronyms preserved in English). Each panel links **4** unique `aci5d3-*` curriculum topics and uses a **4-part interview arc** (**Opening Question → Practical Scenario → Follow-up → Challenging Objection**) scored on a **4-point rubric (1 pt per criterion)**.

| Panel ID | Title | Target Role | Duration | Linked `aci5d3-*` Topics (4) |
|---|---|---|---:|---|
| `aci-panel-123` | Panel 123 · ACI Architecture, Clos Underlay & Headless Data-Plane Resilience | Senior Data Center Network Engineer | 12 min | `aci5d3-arch-principles-traditional-vs-aci`, `aci5d3-arch-leaf-spine-clos`, `aci5d3-arch-control-plane-isis-coop-bgp`, `aci5d3-arch-apic-outage-resilience` |
| `aci-panel-124` | Panel 124 · APIC Cluster Quorum, OOB vs In-Band Mgmt, Certificates & Rollback Reality | Senior ACI Operations & Infrastructure Engineer | 12 min | `aci5d3-apic-cluster-architecture-quorum`, `aci5d3-apic-oob-vs-inband-mgmt`, `aci5d3-apic-certificates-apic-leaf-trust`, `aci5d3-apic-rollback-limitations-atomic` |
| `aci-panel-125` | Panel 125 · ACI MIT Object Model (`DN`/`RN`), Visore & REST API Automation | ACI Automation & NetDevOps Engineer | 12 min | `aci5d3-apic-mit-mo-dn-rn-tree`, `aci5d3-apic-core-mo-classes-hierarchy`, `aci5d3-apic-gui-to-api-visore`, `aci5d3-apic-rest-api-fundamentals` |
| `aci-panel-126` | Panel 126 · Access Policy Chain, AEP/Domain/VLAN Pools, vPC & Infra VLAN Trap | Senior Data Center Network Engineer | 12 min | `aci5d3-acc-dependency-chain-overview`, `aci5d3-acc-aep-domains-vlan-pools`, `aci5d3-acc-lacp-vpc-domain-protection`, `aci5d3-acc-aep-infrastructure-vlan-trap` |
| `aci-panel-127` | Panel 127 · Tenants, VRFs, Shared Services (`TEN-SHARED` vs `common`) & OT Isolation | ACI Multi-Tenant & Security Architect | 12 min | `aci5d3-ten-tenant-architecture-common-mgmt-infra`, `aci5d3-ten-vrf-context-isolation-enforced`, `aci5d3-ten-worked-shared-services-dns-ad`, `aci5d3-ten-worked-dev-prod-ot-isolation` |
| `aci-panel-128` | Panel 128 · Bridge Domains, L2 Unknown Unicast (`proxy` vs `flood`), ARP Flooding & Subnet Scopes | Senior Data Center Network Engineer | 12 min | `aci5d3-ten-bridge-domain-architecture`, `aci5d3-ten-bd-unicast-routing-unk-ucast`, `aci5d3-ten-arp-flooding-garp-ep-retention`, `aci5d3-ten-subnet-scope-private-public-shared` |
| `aci-panel-129` | Panel 129 · EPG Classification, VLAN-vs-EPG Myth & ESG Evolution | ACI Policy & Segmentation Architect | 12 min | `aci5d3-ten-application-profile-epg-classification`, `aci5d3-ten-epg-vs-vlan-encap-myth`, `aci5d3-ten-esg-endpoint-security-groups`, `aci5d3-ten-worked-vlan-centric-vs-app-centric` |
| `aci-panel-130` | Panel 130 · Contracts, Stateless TCAM Reality, `vzAny` Blast Radius & Hardware Zoning | Senior ACI Security & Hardware Engineer | 12 min | `aci5d3-con-policy-enforcement-model`, `aci5d3-con-stateless-vs-stateful-reality`, `aci5d3-con-vzany-and-contract-scope`, `aci5d3-con-hardware-zoning-tcam-programming` |
| `aci-panel-131` | Panel 131 · Endpoint Learning, Spine COOP, Rogue EP Loops & Anycast Gateway Hardware | Senior Data Center Network Engineer | 12 min | `aci5d3-ep-local-learning-dataplane-vs-arp`, `aci5d3-ep-remote-learning-coop-spines`, `aci5d3-ep-movement-rogue-duplicate-ip`, `aci5d3-ep-anycast-gw-sclass-hardware` |
| `aci-panel-132` | Panel 132 · L3Out Architecture, ExtEPG Scopes, eBGP/BFD & Anti-Transit Route Control | ACI Edge & Routing Specialist | 12 min | `aci5d3-l3out-architecture-border-leaves`, `aci5d3-l3out-extepg-classification-scopes`, `aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd`, `aci5d3-l3out-default-route-transit-prevention` |
| `aci-panel-133` | Panel 133 · Stateful Firewall Integration, Service Graph PBR Symmetry & Health Tracking | ACI Security & Services Architect | 12 min | `aci5d3-svc-firewall-routed-vs-service-graph`, `aci5d3-svc-service-graph-pbr-mechanics`, `aci5d3-svc-stateful-symmetry-pbr-clusters`, `aci5d3-svc-palo-alto-fortinet-aci-patterns` |
| `aci-panel-134` | Panel 134 · VMware VMM Integration, Port-Group Immediacy, Teaming & vMotion | ACI Compute & Virtualization Engineer | 12 min | `aci5d3-svc-vmware-vmm-domain-integration`, `aci5d3-svc-vmm-vlan-portgroup-resolution`, `aci5d3-svc-esxi-uplinks-teaming-mobility`, `aci5d3-svc-phys-vs-vmm-domain-tradeoffs` |
| `aci-panel-135` | Panel 135 · ACI Multi-Pod (`IPN`/`PIM BiDir`) vs Multi-Site (`ISN`/`NDO`) & DR Sequencing | Principal ACI Multi-Site Architect | 13 min | `aci5d3-ms-singlepod-vs-multipod-vs-multisite`, `aci5d3-ms-multipod-architecture-ipn`, `aci5d3-ms-multisite-architecture-isn-ndo`, `aci5d3-ms-disaster-recovery-failover-sequencing` |
| `aci-panel-136` | Panel 136 · ACI Fault Lifecycle, Hardware/TCAM Triage, Routing/EP Triage & APIC Recovery | Senior ACI Incident Commander | 13 min | `aci5d3-ops-fault-lifecycle-interpretation`, `aci5d3-ops-interface-hardware-tcam-tshoot`, `aci5d3-ops-endpoint-policy-routing-triage`, `aci5d3-ops-apic-cluster-health-acidbg-recovery` |
| `aci-panel-137` | Panel 137 · Senior ACI Architect Final Board: Fabric Choice, Silent Drops, L3Out Asymmetry & Honest Defense | Principal / Senior Cisco ACI Architect | 14 min | `aci5d3-arch-aci-vs-nxos-sda-catc`, `aci5d3-con-troubleshooting-silent-drops`, `aci5d3-l3out-tshoot-classification-asymmetry`, `aci5d3-ops-change-control-tac-escalation` |

---

## 2. Detailed Panel Breakdowns & Scoring Criteria

### `aci-panel-123` · ACI Architecture, Clos Underlay & Headless Data-Plane Resilience
- **Target Role:** Senior Data Center Network Engineer (`12 min`)
- **Linked Topics:** `aci5d3-arch-principles-traditional-vs-aci`, `aci5d3-arch-leaf-spine-clos`, `aci5d3-arch-control-plane-isis-coop-bgp`, `aci5d3-arch-apic-outage-resilience`
- **4-Stage Structure:**
  - **Opening:** Contrast traditional STP/vPC switching with Cisco ACI Clos forwarding (`IS-IS`, `COOP`, `MP-BGP`, `iVXLAN`).
  - **Practical Scenario:** Two of three APICs (`APIC-ALPHA-02/03`) go offline in `DC-ALPHA` leaving `APIC-ALPHA-01` isolated; determine whether ERP data-plane traffic stops.
  - **Follow-up:** Why `TEP` pool (`10.0.0.0/16`) and `Infra VLAN 3967` cannot be changed casually post-bootstrap.
  - **Challenge:** *"If two APICs are down and existing traffic keeps working, why don't we just run a 1-node APIC cluster?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** APIC sits out of the data path—`APIC-01` enters minority read-only mode (`dataLayer` locks writes), while Leaf/Spine ASICs keep forwarding `IS-IS`/`COOP`/`iVXLAN`. Verify with `acidiag avread`, `acidiag fnvread`, `show isis adjacency vrf overlay-1`, `show coop internal info repo ep`.
- **Scoring Criteria (4 pts):** `1 pt` `IS-IS`/`COOP`/`MP-BGP`/`iVXLAN` separation · `1 pt` 2-of-3 APIC outage behavior · `1 pt` bootstrap immutability (`TEP`/`Infra VLAN`) · `1 pt` rejecting 1-node/2-node APIC quorum.

### `aci-panel-124` · APIC Cluster Quorum, OOB vs In-Band Mgmt, Certificates & Rollback Reality
- **Target Role:** Senior ACI Operations & Infrastructure Engineer (`12 min`)
- **Linked Topics:** `aci5d3-apic-cluster-architecture-quorum`, `aci5d3-apic-oob-vs-inband-mgmt`, `aci5d3-apic-certificates-apic-leaf-trust`, `aci5d3-apic-rollback-limitations-atomic`
- **4-Stage Structure:**
  - **Opening:** Explain mTLS X.509 certificate trust + `NTP` dependency and `OOB` vs `In-Band` management roles.
  - **Practical Scenario:** A spare leaf (`Node 114`) with a `2021` firmware/manufacturing cert fails TLS handshake with `APIC-ALPHA-01` and stays `Inactive`.
  - **Follow-up:** Whether `configSnapshot` rollback is truly atomic and hitless for active forwarding.
  - **Challenge:** *"Why configure `In-Band` management on `Node 111–116` if every switch has an `OOB` cable?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Verify `NTP` sync and CA/manufacturing cert validity (`DOC_RELEASE_DEPENDENT` remediation without bypassing security); combine `mgmt:oob` (survives `overlay-1` outage) with `In-Band` (`100G` fabric redundancy). `configSnapshot` reverts `MIT` intent—recreating `L3Out`/`VRF` still resets active sessions and cannot downgrade firmware. Verify `acidiag fnvread`, `pki` cert status, `show ntp peer-status`, `configRollback` dry-run diff.
- **Scoring Criteria (4 pts):** `1 pt` `mTLS`/`NTP`/expired-cert diagnosis · `1 pt` `OOB` vs `In-Band` complementarity · `1 pt` `configSnapshot` `MIT` vs data-plane/firmware limits · `1 pt` safe recovery discipline.

### `aci-panel-125` · ACI MIT Object Model (`DN`/`RN`), Visore & REST API Automation
- **Target Role:** ACI Automation & NetDevOps Engineer (`12 min`)
- **Linked Topics:** `aci5d3-apic-mit-mo-dn-rn-tree`, `aci5d3-apic-core-mo-classes-hierarchy`, `aci5d3-apic-gui-to-api-visore`, `aci5d3-apic-rest-api-fundamentals`
- **4-Stage Structure:**
  - **Opening:** Explain `MIT`, `MO`, `DN`, `RN`, and relationship objects (`fvRs*`).
  - **Practical Scenario:** A script posts `BD-WEB-101.json` with `"status": "deleted"`, omits `"status": "modified"`, or drops `fvRsCtx`.
  - **Follow-up:** Finding the exact APIC REST JSON payload for an unfamiliar GUI checkbox in 60 seconds.
  - **Challenge:** *"Why learn `MIT` `DN`s and `moquery` when Terraform/Ansible ACI modules abstract all the XML/JSON?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** `status="deleted"` wipes the subtree; missing/misspelled `fvRsCtx` (`tnFvCtxName`) leaves `fvBD` unformed so child `EPG`s lack a VRF `sclass`. Use `API Inspector` + `Visore` (`visore.html`) + `moquery -c fvRsCtx -f 'fv.RsCtx.tDn==""'` and `GET /api/class/fvBD.json?rsp-subtree=children`.
- **Scoring Criteria (4 pts):** `1 pt` `MO`/`DN`/`RN`/`fvRs*` mastery · `1 pt` REST `status` / missing `fvRsCtx` impact · `1 pt` `API Inspector` + `Visore` workflow · `1 pt` defending `MIT` literacy under IaC.

### `aci-panel-126` · Access Policy Chain, AEP/Domain/VLAN Pools, vPC & Infra VLAN Trap
- **Target Role:** Senior Data Center Network Engineer (`12 min`)
- **Linked Topics:** `aci5d3-acc-dependency-chain-overview`, `aci5d3-acc-aep-domains-vlan-pools`, `aci5d3-acc-lacp-vpc-domain-protection`, `aci5d3-acc-aep-infrastructure-vlan-trap`
- **4-Stage Structure:**
  - **Opening:** Trace `Switch Profile -> Interface Profile -> IPG -> AEP -> Domain -> VLAN Pool` and EPG attachment.
  - **Practical Scenario:** `Node 111/112` `Eth1/10` is `UP`, `LACP` bundles `(SA)`, `vlan-103` is bound on `EPG-DB`, yet zero traffic passes and `Fault F0467` fires.
  - **Follow-up:** Impact of checking *"Enable Infrastructure VLAN"* on server-facing `AEP-PROD-SERVERS`.
  - **Challenge:** *"Why not attach one giant VLAN Pool `1-4094` to one global `AEP` and one `Physical Domain` everywhere?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** `F0467` indicates a broken chain (`fvRsDomAtt` missing on `EPG-DB`, `103` missing from `VP-PHYS-STATIC`, or missing `Domain` on `AEP-PROD-SERVERS`). Enabling `Infra VLAN` leaks `VLAN 3967` onto server ports; a `1-4094` pool breaks RBAC isolation and triggers cross-tenant VLAN collisions. Verify `moquery -c faultInst -f 'fault.Inst.code=="F0467"'`, `show vlan extended`, `show vpc extended`.
- **Scoring Criteria (4 pts):** `1 pt` 6-link chain + EPG `Domain` · `1 pt` `F0467` triage · `1 pt` `Infra VLAN` AEP trap · `1 pt` rejecting `1-4094` global pool.

### `aci-panel-127` · Tenants, VRFs, Shared Services (`TEN-SHARED` vs `common`) & OT Isolation
- **Target Role:** ACI Multi-Tenant & Security Architect (`12 min`)
- **Linked Topics:** `aci5d3-ten-tenant-architecture-common-mgmt-infra`, `aci5d3-ten-vrf-context-isolation-enforced`, `aci5d3-ten-worked-shared-services-dns-ad`, `aci5d3-ten-worked-dev-prod-ot-isolation`
- **4-Stage Structure:**
  - **Opening:** Roles of `common`, `mgmt`, `infra` vs user tenants (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED`) and `VRF` (`fvCtx`) isolation.
  - **Practical Scenario:** `CON-SHARED-DNS-AD` (`global`) is exported from `TEN-SHARED` (`BD-SHARED-DNS-AD` `10.90.0.1/24` `shared + public`) to `TEN-DEVELOPMENT`, yet `VRF-DEV` lacks `10.90.0.0/24`.
  - **Follow-up:** Guaranteeing `VRF-DEV` and `VRF-PROD` never transitively reach each other through `VRF-SHARED`.
  - **Challenge:** *"Why create `TEN-SHARED` instead of putting DNS/AD, `L3Out`, and all contracts into `common/default`?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Inter-VRF leaking requires `shared` on **both** provider (`10.90.0.1/24`) and consumer (`10.201.1.1/24`) subnets plus `global` contract export (`vzCPIf`/`vzRsConsIf`). Leaking is non-transitive (provider ↔ each consumer only). Dumping objects in `common/default` exposes every tenant to silent policy/route inheritance. Verify `show ip route vrf TEN-DEVELOPMENT:VRF-DEV`, `show ip route vrf TEN-SHARED:VRF-SHARED`, `moquery -c fvSubnet`.
- **Scoring Criteria (4 pts):** `1 pt` built-in vs user tenants · `1 pt` missing consumer `shared` diagnosis · `1 pt` non-transitive spoke-to-hub proof · `1 pt` rejecting `common/default` sprawl.

### `aci-panel-128` · Bridge Domains, L2 Unknown Unicast (`proxy` vs `flood`), ARP Flooding & Subnet Scopes
- **Target Role:** Senior Data Center Network Engineer (`12 min`)
- **Linked Topics:** `aci5d3-ten-bridge-domain-architecture`, `aci5d3-ten-bd-unicast-routing-unk-ucast`, `aci5d3-ten-arp-flooding-garp-ep-retention`, `aci5d3-ten-subnet-scope-private-public-shared`
- **4-Stage Structure:**
  - **Opening:** How `fvBD` decouples L2 flood domains from L3 subnets; `unk-ucast=proxy` vs `flood` and `arp-flood=off` vs `on`.
  - **Practical Scenario:** Active/standby DB VIP in `BD-DB-103` (`unicast-routing=on`, `unk-ucast=proxy`, `arp-flood=off`) loses reachability after failover or 15 min of idle silence.
  - **Follow-up:** Impact of running `unicast-routing=off` (L2-only BD) while leaving `arp-flood=off`.
  - **Challenge:** *"Why not leave `arp-flood=on` and `unk-ucast=flood` enabled permanently on every Bridge Domain?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Silent VIPs age out (`fvEpRetPol`) or miss `COOP` updates without `GARP based EP Move Detection` / active probes; L2-only BDs (`unicast-routing=off`) **require** `arp-flood=on` because leaves do not glean IP->MAC without an SVI. Permanent flooding wastes `GIPo` BUM bandwidth and weakens storm containment. Verify `moquery -c fvBD`, `show endpoint ip 10.103.1.20`, `show coop internal info repo ep`.
- **Scoring Criteria (4 pts):** `1 pt` `proxy`/`arp-flood` mechanics · `1 pt` silent-VIP / `GARP` diagnosis · `1 pt` L2-only BD `arp-flood=off` trap · `1 pt` rejecting blanket permanent flooding.

### `aci-panel-129` · EPG Classification, VLAN-vs-EPG Myth & ESG Evolution
- **Target Role:** ACI Policy & Segmentation Architect (`12 min`)
- **Linked Topics:** `aci5d3-ten-application-profile-epg-classification`, `aci5d3-ten-epg-vs-vlan-encap-myth`, `aci5d3-ten-esg-endpoint-security-groups`, `aci5d3-ten-worked-vlan-centric-vs-app-centric`
- **4-Stage Structure:**
  - **Opening:** Why `EPG != VLAN`, and how `EPG`, `uSeg EPG`, and `ESG` (`fvESg`) classify endpoints.
  - **Practical Scenario:** `Eth1/1` and `Eth1/2` on `Node 111` both carry `vlan-101`, or one trunk maps `vlan-101` + `vlan-102` into `EPG-WEB`.
  - **Follow-up:** When `ESG` solves scale limits of `EPG`s and what release/coexistence rules apply.
  - **Challenge:** *"We migrated 50 VLANs as 50 `1:1` VLAN-centric EPGs—why spend months refactoring into app-centric EPGs or ESGs?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** `sclass` (`pcTag`) derives from `(port, encap)`—per-port VLAN scope can map `vlan-101` to different EPGs on different ports, or combine multiple VLANs in one EPG. `ESG` decouples security selectors (`IP`/`Tag`) from `BD`s (`DOC_RELEASE_DEPENDENT` coexistence limits with EPG/PBR). App-centric refactoring reduces TCAM bloat and enforces real lateral zero-trust. Verify `show vlan extended`, `moquery -c fvRsPathAtt`, `show zoning-rule`.
- **Scoring Criteria (4 pts):** `1 pt` debunking `EPG == VLAN` · `1 pt` multi-VLAN/per-port mechanics · `1 pt` `ESG` benefits + `DOC_RELEASE_DEPENDENT` caution · `1 pt` app-centric TCAM/security rationale.

### `aci-panel-130` · Contracts, Stateless TCAM Reality, `vzAny` Blast Radius & Hardware Zoning
- **Target Role:** Senior ACI Security & Hardware Engineer (`12 min`)
- **Linked Topics:** `aci5d3-con-policy-enforcement-model`, `aci5d3-con-stateless-vs-stateful-reality`, `aci5d3-con-vzany-and-contract-scope`, `aci5d3-con-hardware-zoning-tcam-programming`
- **4-Stage Structure:**
  - **Opening:** Why `vzFilter` rules are stateless TCAM (`actrlRule`), and `Apply Both Directions` vs reverse `tcpRules=est`.
  - **Practical Scenario:** `CON-APP-TO-DB` has only forward `TCP dst-port 5432` with `Apply Both Directions` disabled; all PostgreSQL queries hang.
  - **Follow-up:** How `vzAny` both saves TCAM and creates a security blast risk if misconfigured.
  - **Challenge:** *"Why worry about `zoning-rule` TCAM on `FX3` leaves—can't we permit every pairwise port explicitly between 40 EPGs?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Leaf TCAM is stateless—disabling `Apply Both Directions` without a reverse `src-port 5432` + `tcpRules=est` drops return packets (`ACK/RST`). `vzAny` compresses shared-service rules (`C × 1`), but `permit-ip-any` on `vzAny` compromises the entire `Enforced` VRF. Rule scale follows `C × P × F × Dir`. Verify `show zoning-rule scope <vrf-vni>`, `show system internal policy-mgr stats`, `actrlRule` hit counters.
- **Scoring Criteria (4 pts):** `1 pt` stateless `actrlRule` + `est` explanation · `1 pt` diagnosing hung `5432` return flow · `1 pt` `vzAny` TCAM saving vs blast risk · `1 pt` TCAM `C × P × F` scaling math.

### `aci-panel-131` · Endpoint Learning, Spine COOP, Rogue EP Loops & Anycast Gateway Hardware
- **Target Role:** Senior Data Center Network Engineer (`12 min`)
- **Linked Topics:** `aci5d3-ep-local-learning-dataplane-vs-arp`, `aci5d3-ep-remote-learning-coop-spines`, `aci5d3-ep-movement-rogue-duplicate-ip`, `aci5d3-ep-anycast-gw-sclass-hardware`
- **4-Stage Structure:**
  - **Opening:** Local `EPM` learning vs Spine `COOP` (`Citizen -> Oracle`), and why `iVXLAN` carries `sclass` (`pcTag`).
  - **Practical Scenario:** Duplicate IP `10.101.1.50` on `Node 111` & `Node 114` (or L2 loop) triggers `Rogue Endpoint` / `EP Move` alerts and drops sessions.
  - **Follow-up:** `EPG-WEB` (`Node 111`) -> `EPG-APP` (`Node 114`) via `Pervasive Anycast Gateway`—which switch routes and which enforces the contract?
  - **Challenge:** *"Why did Cisco create `COOP` on Spines instead of advertising every `/32` host MAC+IP in BGP EVPN to every leaf?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Ingress `Node 111` performs L3 lookup (`Pervasive SVI`); if `Node 111` knows remote `sclass`, it enforces the contract at ingress (`Policy Applied` bit set in `iVXLAN`); otherwise it sends to Spine `Anycast Proxy TEP` (`COOP` lookup -> `Node 114` enforces). `rogueEpContPol` quarantines flapping MAC/IPs to protect `COOP` stability; `COOP` avoids pushing all fabric `/32` host routes into every leaf's hardware table. Verify `show endpoint ip 10.101.1.50`, `show coop internal info repo ep`, `show system internal epm counters`, `show zoning-rule`.
- **Scoring Criteria (4 pts):** `1 pt` `EPM` + `COOP` + `Spine Proxy` architecture · `1 pt` duplicate-IP/`Rogue EP` behavior · `1 pt` `Node 111` ingress routing + `sclass` (`Policy Applied` bit) walk · `1 pt` `COOP` scale efficiency.

### `aci-panel-132` · L3Out Architecture, ExtEPG Scopes, eBGP/BFD & Anti-Transit Route Control
- **Target Role:** ACI Edge & Routing Specialist (`12 min`)
- **Linked Topics:** `aci5d3-l3out-architecture-border-leaves`, `aci5d3-l3out-extepg-classification-scopes`, `aci5d3-l3out-bgp-ebgp-ibgp-timers-bfd`, `aci5d3-l3out-default-route-transit-prevention`
- **4-Stage Structure:**
  - **Opening:** End-to-end dependencies for `EPG-WEB` (`10.101.1.0/24`) <-> WAN (`172.16.0.0/12`) across `L3OUT-WAN-BGP`.
  - **Practical Scenario:** `eBGP` is `Established` on `ALPHA-BL-105`, `BD-WEB-101` is `public`, `CON-WAN-TO-WEB` is applied—yet `WAN-RTR-01` gets zero `10.101.1.0/24` routes and `Node 111` gets zero `172.16.0.0/12` routes.
  - **Follow-up:** Hazards of checking `Export Route Control` / `Shared Route Control` blindly on `0.0.0.0/0`.
  - **Challenge:** *"Why not just put `0.0.0.0/0` (`External Subnets for External EPG`) with `Permit Any` on `EXTEPG-CORP-WAN`?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Both missing links: (1) `BD-WEB-101` missing `fvRsBDToOut` -> `L3OUT-WAN-BGP`, and (2) `ALPHA-SPINE-101/102` missing `MP-BGP` Route Reflector (`bgpRRNodePEp`). `External Subnets` (`Import Security`) only sets `sclass`; blind `Export Route Control` on `0.0.0.0/0` turns ACI into an accidental transit core between external L3Outs and causes LPM `pcTag` conflicts. Verify `show bgp process vrf overlay-1`, `show bgp ipv4 unicast vrf TEN-PRODUCTION:VRF-PROD`, `moquery -c fvRsBDToOut`, `moquery -c l3extSubnet`.
- **Scoring Criteria (4 pts):** `1 pt` missing `fvRsBDToOut` · `1 pt` missing Spine `MP-BGP` RR · `1 pt` `Import Security` vs `Route Control` flags · `1 pt` anti-transit & LPM safety.

### `aci-panel-133` · Stateful Firewall Integration, Service Graph PBR Symmetry & Health Tracking
- **Target Role:** ACI Security & Services Architect (`12 min`)
- **Linked Topics:** `aci5d3-svc-firewall-routed-vs-service-graph`, `aci5d3-svc-service-graph-pbr-mechanics`, `aci5d3-svc-stateful-symmetry-pbr-clusters`, `aci5d3-svc-palo-alto-fortinet-aci-patterns`
- **4-Stage Structure:**
  - **Opening:** Un-Managed Service Graph PBR (`vnsSvcRedirectPol`) vs Routed `L3Out` VRF Sandwich, and why Un-Managed is preferred over Managed packages.
  - **Practical Scenario:** 1-Arm PBR to `FW-ALPHA-HA` (`10.10.250.10`) triggers `tcp-non-syn` drops or HA failover drops.
  - **Follow-up:** Why `IP Data-Plane Learning` MUST be disabled on `BD-FW-TRANSIT`.
  - **Challenge:** *"If `FW-ALPHA-HA` goes down, shouldn't PBR always fail-open (`bypass`) automatically?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Top causes of `tcp-non-syn` / HA drops: asymmetric `sip-dip-proto` hashing, missing `vnsRedirectHealthGroup` (`IP SLA`) or `ARP Flood`/`GARP`, and leaving `IP Data-Plane Learning` enabled on `BD-FW-TRANSIT` (causes leaf to re-learn workload IPs on the FW port). Fail-open vs fail-closed (`Drop`) is governed by security risk—never fail-open on untrusted WAN zones. Verify `show service redir info`, `show zoning-rule`, `moquery -c fvBD`, `FW-ALPHA-HA` `tcp-non-syn` counters.
- **Scoring Criteria (4 pts):** `1 pt` Un-Managed PBR vs Routed Sandwich · `1 pt` `IP Data-Plane Learning: disabled` · `1 pt` symmetry/`IP SLA`/`GARP` triage · `1 pt` Fail-Closed vs Fail-Open governance.

### `aci-panel-134` · VMware VMM Integration, Port-Group Immediacy, Teaming & vMotion
- **Target Role:** ACI Compute & Virtualization Engineer (`12 min`)
- **Linked Topics:** `aci5d3-svc-vmware-vmm-domain-integration`, `aci5d3-svc-vmm-vlan-portgroup-resolution`, `aci5d3-svc-esxi-uplinks-teaming-mobility`, `aci5d3-svc-phys-vs-vmm-domain-tradeoffs`
- **4-Stage Structure:**
  - **Opening:** APIC + `VCENTER-ALPHA-01` (`VMM-DOM-VMWARE`, `VP-VMM-DYN`) dynamic port-groups and `On-Demand` vs `Immediate` vs `Pre-Provision` immediacy.
  - **Practical Scenario:** `VMM-DOM-VMWARE` uses `Immediate` mode, port-group exists in vCenter, VM is powered on, yet `Node 111` `Eth1/20` lacks `vlan-110x` in `show vlan extended`.
  - **Follow-up:** What updates leaf `EPM` and Spine `COOP` immediately during `vMotion` (`Node 111/112` -> `113/114`).
  - **Challenge:** *"Why keep `VCENTER-ALPHA-01` and ESXi `vmk0` on `PHYS-DOM-PROD` instead of `VMM-DOM-VMWARE`?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Missing dynamic VLAN under `Immediate` points to broken `LLDP`/`CDP` adjacency (`IPG-VPC-ESX-LACP` vs DVS `Listen/Advertise`) or missing `AEP-VMWARE-ESX` link (`Pre-Provision` skips LLDP). `vMotion` sends `RARP`/GARP frames at destination leaf, triggering `COOP` bounce updates. Keeping vCenter/`vmk0` on `PHYS-DOM` prevents cold-boot circular dependency. Verify `show lldp neighbors`, `moquery -c compHv` / `compRsAdj`, `show vlan extended`, `show endpoint`.
- **Scoring Criteria (4 pts):** `1 pt` `On-Demand`/`Immediate`/`Pre-Provision` · `1 pt` `LLDP`/`AEP` diagnosis · `1 pt` `RARP`/`GARP` `vMotion` `COOP` sequence · `1 pt` `VCENTER-ALPHA-01` bootstrap separation.

### `aci-panel-135` · ACI Multi-Pod (`IPN`/`PIM BiDir`) vs Multi-Site (`ISN`/`NDO`) & DR Sequencing
- **Target Role:** Principal ACI Multi-Site Architect (`13 min`)
- **Linked Topics:** `aci5d3-ms-singlepod-vs-multipod-vs-multisite`, `aci5d3-ms-multipod-architecture-ipn`, `aci5d3-ms-multisite-architecture-isn-ndo`, `aci5d3-ms-disaster-recovery-failover-sequencing`
- **4-Stage Structure:**
  - **Opening:** Contrast **Multi-Pod** vs **Multi-Site (`NDO`)** across APIC quorum, `IPN` vs `ISN`, BUM handling, and fault domains.
  - **Practical Scenario:** `DR-GAMMA` (`680 km`, `~11 ms` RTT) carrier WAN supports `OSPF` + `MTU 9216B` but blocks `PIM BiDir` multicast; explain `O-UTEP`, `M-TEP`, and `Shadow EPG`.
  - **Follow-up:** Strict ordering of storage replication promotion, DNS/BGP shifting, and contracts during `DC-ALPHA -> DR-GAMMA` DR drill.
  - **Challenge:** *"If `NDO` orchestrates all 3 sites, why not stretch every Bridge Domain L2 across `DC-ALPHA`, `DC-BETA`, and `DR-GAMMA`?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** Without `PIM BiDir`, Multi-Pod cannot deliver `GIPo` BUM—Multi-Site (`NDO-CLUSTER-01`) is mandatory, using unicast `ISN` (`OSPF` + `MP-BGP EVPN`), `M-TEP` head-end replication, `O-UTEP` unicast, and `Shadow EPG` `pcTag` translation across isolated APIC clusters. DR sequence: Storage promotion (`5-min RPO` honesty) -> `L3OUT` BGP/GSLB DNS shift (`anti-trombone`) -> `Shadow` contract/silent-host checks. Reject blanket `680 km` L2 stretch. Verify `df-bit 9150`, `show bgp l2vpn evpn`, `NDO` schema `Deploy`.
- **Scoring Criteria (4 pts):** `1 pt` Multi-Pod vs Multi-Site contrast · `1 pt` `O-UTEP`/`M-TEP`/`Shadow EPG` · `1 pt` Storage->BGP/DNS->Contract DR order · `1 pt` rejecting blanket `680 km` L2 stretch.

### `aci-panel-136` · ACI Fault Lifecycle, Hardware/TCAM Triage, Routing/EP Triage & APIC Recovery
- **Target Role:** Senior ACI Incident Commander (`13 min`)
- **Linked Topics:** `aci5d3-ops-fault-lifecycle-interpretation`, `aci5d3-ops-interface-hardware-tcam-tshoot`, `aci5d3-ops-endpoint-policy-routing-triage`, `aci5d3-ops-apic-cluster-health-acidbg-recovery`
- **4-Stage Structure:**
  - **Opening:** Fault lifecycle (`soaking` -> `raised` -> `retaining` -> `cleared`) and structured P1 outage triage.
  - **Practical Scenario:** Large `Terraform` contract push causes `EPG-WEB -> EPG-APP` silent drops, `APIC-ALPHA-02` `dataLayer` convergence issues, and `Node 111` `TCAM`/`policy-mgr` fault.
  - **Follow-up:** Separating physical drop, `EPM`/`COOP` miss, `MP-BGP` route miss, and `zoning-rule` drop on leaf CLI.
  - **Challenge:** *"Why inspect `leaf` ASIC/CLI state (`show zoning-rule`, `elam`, `ftriage`) if APIC GUI Health Scores show everything?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** First 10-min triage: (1) Control plane (`acidiag avread`, `aaaModLR`, `configSnapshot` diff/revert of bad Terraform PR), (2) Access/Ports (`F0467`/`F1426`, `show vlan extended`), (3) EP/RIB (`show endpoint`, `show ip route vrf`), (4) Policy/TCAM (`show zoning-rule`, `show system internal policy-mgr stats`, `ftriage`/`elam`). Escalate to Cisco TAC before destructive `acidiag` shard commands.
- **Scoring Criteria (4 pts):** `1 pt` fault lifecycle · `1 pt` 10-min `aaaModLR`+TCAM containment · `1 pt` 4-layer CLI isolation · `1 pt` safe `APIC` shard/TAC discipline.

### `aci-panel-137` · Senior ACI Architect Final Board: Fabric Choice, Silent Drops, L3Out Asymmetry & Honest Defense
- **Target Role:** Principal / Senior Cisco ACI Architect (`14 min`)
- **Linked Topics:** `aci5d3-arch-aci-vs-nxos-sda-catc`, `aci5d3-con-troubleshooting-silent-drops`, `aci5d3-l3out-tshoot-classification-asymmetry`, `aci5d3-ops-change-control-tac-escalation`
- **4-Stage Structure:**
  - **Opening:** Justify ACI vs NX-OS EVPN-VXLAN vs Catalyst Center/SD-Access, and diagnose `EXTEPG-CORP-WAN -> EPG-WEB` silent drop after an `L3OUT` + `PBR` change.
  - **Practical Scenario:** WAN traffic enters `ALPHA-BL-105`, misclassifies into `0.0.0.0/0` `EXTEPG-DEFAULT` instead of `172.16.0.0/12`, or returns asymmetrically via `ALPHA-BL-106` causing `FW-ALPHA-HA` `tcp-non-syn` drops—while asked if you personally led 100-leaf production ACI upgrades.
  - **Follow-up:** Deterministic change control (`maintMaintGrp`, `GIR`, `configSnapshot`, TAC `techsupport` bundles).
  - **Challenge:** *"If you haven't personally led a 100-leaf production ACI refresh, why should we trust you as our Senior ACI Architect?"*
- **Key Defense & Evidence (`Simulated evidence, Device tested: 0`):** (1) `SD-Access` is campus user mobility, `NX-OS EVPN` is CLI/multi-vendor open fabric, `ACI` is policy-driven DC tenancy + VMM/PBR. (2) Inspect `l3extSubnet` LPM overlaps (`0.0.0.0/0` vs `172.16.0.0/12`), `show zoning-rule scope <vrf-vni>`, `FW-ALPHA-HA` `tcp-non-syn` counters, and PBR return symmetry. (3) State lab-only validation honestly (`Device tested: 0`), grounding credibility in exact protocol physics, canary pilots, `Odd/Even` `GIR` abort gates, and TAC `techsupport` readiness.
- **Scoring Criteria (4 pts):** `1 pt` `ACI` vs `NX-OS EVPN` vs `SD-Access` clarity · `1 pt` `l3extSubnet`/silent-drop + PBR asymmetry triage · `1 pt` `configSnapshot`/`GIR`/TAC governance · `1 pt` zero-fabrication integrity.

---

## 3. Embedded Topic Q&A Bank (`520` Blocks Across `130` `aci5d3-*` Topics)

Every `aci5d3-*` topic across all `10` subcategories in `Cisco -> Cisco ACI Expert Masterclass` embeds **4** unique `interviewQA` pairs (`520` unique Q&As total, verified duplicate-free by [`aci-5d3.test.cjs`](aci-5d3.test.cjs)). Each answer includes `B1-B2` plain explanation, `Senior Detail` EuroForge mechanics, and `Follow-up` probing.

| Subcategory ID | Module Title | Topics | Q&A Blocks |
|---|---|---:|---:|
| `aci-architecture-fabric` | A. ACI Architecture and Fabric | 12 | 48 |
| `aci-apic-management` | B. APIC and Management | 12 | 48 |
| `aci-fabric-access-policies` | C. Fabric Access Policies | 14 | 56 |
| `aci-tenants-vrf-bd-epg` | D. Tenants, VRFs, Bridge Domains and EPGs | 15 | 60 |
| `aci-contracts-microseg` | E. Contracts and Microsegmentation | 15 | 60 |
| `aci-endpoints-forwarding` | F. Endpoint Learning and Forwarding | 14 | 56 |
| `aci-l3out-external` | G. L3Out and External Connectivity | 15 | 60 |
| `aci-vmm-firewalls-services` | H. VMM, Firewalls and Service Graphs | 10 | 40 |
| `aci-multipod-multisite` | I. Multi-Pod and Multi-Site | 10 | 40 |
| `aci-ops-automation-lifecycle` | J. Troubleshooting, Automation and Lifecycle | 13 | 52 |
| **Total** | **10 Modules** | **130** | **520** |

**Observed Difficulty / Tier Distribution (`520` Total):**
- **`Foundation`:** `85`
- **`Intermediate`:** `122`
- **`Senior`:** `171`
- **`Architecture Defense`:** `128`
- **`Expert`:** `14`

---

## 4. Architecture Capstones (`12` `arch-aci-*` Assignments)

All `12` ACI Architecture Capstones (`Capstone 73` through `Capstone 84` in [`data/batch5d3-aci-projects.js`](data/batch5d3-aci-projects.js)) require HLD/option trade-offs, MIT/addressing sheets, phased pilot + abort gates, rollback boundaries, and adversarial defense Q&As (`4 × 25%` rubric).

| # | Capstone ID | Title & Role Focus | Key Deliverables |
|---:|---|---|---|
| 73 | `arch-aci-small-fabric` | Small Enterprise Single-Pod Cisco ACI Fabric (`DC-ALPHA` Greenfield) · *Network Architect* | Single-Pod HLD + STP/NX-OS/ACI matrix; Bootstrap sheet (`Pod 1`, `TEP 10.0.0.0/16`, `Infra VLAN 3967`, `GIPo`); 4-phase commissioning + rollback scope |
| 74 | `arch-aci-mfg-datacenter` | EuroForge Manufacturing Data Center (`DC-ALPHA` OT/MES & ERP Fabric) · *Industrial & DC Network Architect* | OT/IT convergence HLD; Access Policy matrix (`SWP->IFP->IPG->AEP->PHYS-DOM-PROD->VP-PHYS-STATIC`); `MCP`/`BPDU Guard`/`Storm Control` test plan |
| 75 | `arch-aci-3tier-app` | Three-Tier Enterprise Application (`AP-ERP-3TIER` Web/App/DB Zero-Trust) · *ACI Security & Policy Architect* | `Multi-BD` vs `uSeg` vs `ESG` comparison; `vzBrCP->vzSubj->vzFilter->vzEntry` (`established` flags); `unenforced` -> `enforced` cutover + `zoning-rule` checks |
| 76 | `arch-aci-shared-services` | Shared Services Architecture (`TEN-SHARED` vs `common` for DNS/AD/NTP) · *ACI Multi-VRF Architect* | `TEN-SHARED` vs `common/default` risk memo; Inter-VRF `shared` subnet + `vzCPIf`/`vzRsConsIf` table; non-transitive spoke isolation checklist |
| 77 | `arch-aci-multi-tenant` | Multi-Tenant Segmentation (`TEN-PRODUCTION`, `TEN-DEVELOPMENT`, `TEN-SHARED` + RBAC) · *Enterprise ACI Governance Architect* | `Security Domains` + TACACS+ RBAC blueprint; Tenant/VRF/VLAN/IP isolation matrix; RBAC dry-run & overlapping-IP guardrails |
| 78 | `arch-aci-vmware-vmm` | VMware vCenter VMM Integration (`VMM-DOM-VMWARE` on `VCENTER-ALPHA-01`) · *Compute-Network Integration Architect* | Hybrid `VMM-DOM-VMWARE` + `PHYS-DOM` bootstrap HLD; ESXi `LACP Active` vs `mac-pinning`, `Immediacy`, `VP-VMM-DYN`; 2-host pilot & vMotion evidence |
| 79 | `arch-aci-baremetal-storage` | Bare-Metal Linux & Dual-Homed Storage (`IPG-VPC-SRV-LACP` & `MTU 9000`) · *Storage & Physical Compute ACI Architect* | Compute vPC LACP vs air-gapped iSCSI MPIO vs NFS `MTU 9000` matrix; `fvRsPathAtt` (`regular` vs `untagged`) + `fvEpRetPol`; `Node 111` failover acceptance |
| 80 | `arch-aci-firewall-services` | Firewall Insertion (`FW-ALPHA-HA` Service Graph PBR vs Conventional Routed) · *ACI Security Insertion Architect* | Managed vs Un-Managed PBR vs VRF Sandwich brief; 1-Arm/2-Arm PBR MIT map (`vnsSvcRedirectPol`, `vnsRedirectHealthGroup`, `BD-FW-TRANSIT`); symmetry + `DOC_RELEASE_DEPENDENT` vPC notes |
| 81 | `arch-aci-redundant-l3out` | Redundant Dual-Border-Leaf L3Out (`ALPHA-BL-105/106` eBGP + OSPF Hybrid) · *ACI Edge & Routing Architect* | Routed subinterface vs SVI-over-vPC matrix + Spine RR dependency; Border Leaf RID, `/31`, `ExtEPG` flags & route-maps; shadow-cutover + anti-transit checks |
| 82 | `arch-aci-multipod` | ACI Multi-Pod (`DC-ALPHA` Pod 1 ↔ `DC-BETA` Pod 2 across IPN PIM BiDir) · *Multi-Pod ACI Architect* | Multi-Pod vs Multi-Site decision matrix; IPN spec (`Pod 2 TEP 10.1.0.0/16`, `OSPF`, `DHCP Relay`, `PIM BiDir`, `MTU 9150+`); Pod 2 commissioning + split-brain matrix |
| 83 | `arch-aci-multisite-ndo` | ACI Multi-Site ISN & NDO (`DC-ALPHA`, `DC-BETA`, `DR-GAMMA`) · *Principal Multi-Site ACI Architect* | 3-Site HLD (`ISN`, `NDO-CLUSTER-01`); `Site-ID`/`TEP`/`O-UTEP`/`M-TEP` & Stretched vs Site-Local template table; DR runbook + `NDO` rollback limits |
| 84 | `arch-aci-principal-defense` | Principal ACI Architect Full Enterprise Defense (`DC-ALPHA` / `DC-BETA` / `DR-GAMMA`) · *Principal Enterprise Network Architect* | CTO-ready end-to-end architecture deck; `FX3` leaf scale & TCAM zoning worksheet; `Snapshot`/`GIR`/`maintMaintGrp` governance & adversarial board defense |

---

## 5. Migration Plans (`8` `mig-aci-*` Runbooks)

All `8` ACI Migration Projects (`Migration 33` through `Migration 40` in [`data/batch5d3-aci-projects.js`](data/batch5d3-aci-projects.js)) enforce 3-wave cutover (`Wave 0` prechecks/staging → `Wave 1` pilot → `Wave 2` production & cleanup), explicit verification gates, rollback triggers, and common failure traps.

| # | Migration ID | Title | Source → Target Transition |
|---:|---|---|---|
| 33 | `mig-aci-campus-vlans-to-aci` | Catalyst VLANs → Cisco ACI Fabric | Catalyst 4500X/9500 (`HSRP`+`RSTP`, 24 VLANs) → `DC-ALPHA` `Pod 1` Network-Centric `BD`/`EPG` + `L3OUT-CAMPUS-OSPF` |
| 34 | `mig-aci-nexus-vpc-to-aci` | Legacy Nexus vPC → ACI Leaf vPC | Nexus 5K/9K standalone vPC (40 dual-homed servers) → ACI `Node 111/112` `IPG-VPC-SRV-LACP` |
| 35 | `mig-aci-nxos-vxlan-to-aci` | NX-OS VXLAN EVPN → Cisco ACI | Standalone NX-OS BGP EVPN (`L2VNI`/`L3VNI`) → `DC-ALPHA` `VRF-PROD` via clean L2/L3 handoffs (separate `iVXLAN`/`COOP`) |
| 36 | `mig-aci-vmware-brownfield` | VMware DVS Brownfield → ACI VMM | Brownfield vSphere 8 DVS → Hybrid `PHYS-DOM-PROD` (`vCenter/vmk0/vMotion`) + `VMM-DOM-VMWARE` (`VP-VMM-DYN`) |
| 37 | `mig-aci-firewall-pbr-cutover` | Inline Firewall → Service Graph PBR & L3Out | Core-sandwiched `FW-ALPHA-HA` SVI termination → ACI Anycast GW + selective 1-Arm PBR (`BD-FW-TRANSIT`) |
| 38 | `mig-aci-external-bgp-to-l3out` | WAN Core eBGP → ACI Border Leaf `L3Out` | Legacy Catalyst/ASR `eBGP` (`AS 65500`) → `ALPHA-BL-105/106` `L3OUT-WAN-BGP` (`AS 65100 <-> 65500`, `BFD`) |
| 39 | `mig-aci-vlancentric-to-appcentric` | VLAN-Centric `unenforced` → App-Centric `enforced` | Day-1 `1:1` VLAN EPGs (`VRF-PROD` `unenforced`) → `AP-ERP-3TIER` zero-trust (`enforced` + `PrefGrp` exit) |
| 40 | `mig-aci-hw-sw-lifecycle-refresh` | APIC & Leaf HW/SW Refresh (`maintMaintGrp`/GIR) | ACI `5.2(x)` + aging `Node 113/114` → ACI `6.0(x)` + `N9K-C93180YC-FX3` (`Odd/Even` `maintMaintGrp` / GIR) |

---

## 6. Evidence Integrity & Related References

- **Evidence Honesty Status:** **`Simulated evidence · Device tested: 0 · Emulator tested: 0`**. No live Cisco APIC controllers, Nexus 9000 ACI switches, or Cisco ACI Simulator VMs were accessed.
- **Related Documents:**
  - [`ACI_TECHNICAL_REFERENCE.md`](ACI_TECHNICAL_REFERENCE.md) — `130` `aci5d3-*` + `4` legacy topic source traceability (`74` `[VERIFIED ARCHITECTURE]`, `56` `[RELEASE-DEPENDENT]`).
  - [`ACI_LAB_MATRIX.md`](ACI_LAB_MATRIX.md) — `18` Python 3.11+ stdlib laboratories (`labs/aci-*`) and `#/academy/aci` (`12` interactive engineering tools in [`aci-tools.js`](aci-tools.js)).
  - [`LAB_VALIDATION.md`](LAB_VALIDATION.md) — Cumulative Python, workbench, and browser validation ledger.
