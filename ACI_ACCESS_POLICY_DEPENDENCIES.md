# Cisco ACI Fabric Access Policy Dependency & Connection Workflow Guide (`ACI_ACCESS_POLICY_DEPENDENCIES.md`)

> **Date:** 2026-12-21 · **Workflows Indexed:** `15` (`ACI Connection Workflow #01` through `ACI Connection Workflow #15`) · **Evidence Posture:** `Simulated evidence · Device tested: 0`
> **Companion Sources:** [`batch5d3-aci-access.js`](data/batch5d3-aci-access.js) (`14` topics `aci5d3-acc-*`) and [`ACI_REFERENCE_ENVIRONMENT.md`](ACI_REFERENCE_ENVIRONMENT.md).

---

## 1. Complete ACI Fabric Access Policy MIT Dependency Chain

In Cisco ACI (APIC `5.2(x)` / `6.0(x)` on Nexus 9000 CloudScale leaves), a physical switch interface never accepts VLAN assignments directly under `interface Ethernet1/10` as in standalone NX-OS. APIC decouples **Fabric Access Policies (`uni/infra`)**—which govern physical nodes, ports, L1/L2 protocols, and legal VLAN ranges—from **Tenant Policies (`uni/tn-*`)**—which declare which EPG consumes a specific encapsulation. Neither side programs leaf ASIC hardware until both halves intersect at the **AEP (`infraAttEntityP`)** and **Domain (`physDomP` / `vmmDomP` / `l3extDomP` / `l2extDomP`)**.

### 1.1 End-to-End MIT Resolution Graph (`DC-ALPHA` Pod 1 Canonical Objects)

```text
  [FABRIC ACCESS POLICIES: uni/infra]                        [TENANT POLICY: uni/tn-TEN-PRODUCTION]
  SWP-LEAF-111-112 (infraNodeP: Nodes 111,112)               AP-ERP-3TIER -> EPG-DB (fvAEPg)
         | (infraRsAccPortP)                                        |                |
  IFP-LEAF-111-112 (infraAccPortP)                                  | (fvRsDomAtt)   | (fvRsPathAtt)
         | (infraHPortS: IFS-SRV-VPC-10 + infraPortBlk Eth1/10)     v                |
  IPG-VPC-SRV-LACP (infraAccBndlGrp, lagT=node)                PHYS-DOM-PROD         |
         | (infraRsAttEntP)                                         ^                |
  AEP-PROD-SERVERS (infraAttEntityP) -------------------------------+                |
         | (infraRsDomP)                                                             |
  PHYS-DOM-PROD (physDomP) --(infraRsVlanNs)--> VP-PHYS-STATIC (vlan 101-120 static) |
                                                                    |                |
         +================== HARDWARE INTERSECTION =================+================+
         v  (Node 111/112 Eth1/10 programs encap vlan-103 -> PI/PD VLAN + VXLAN fabEncap)
```

### 1.2 MIT Object-by-Object Contract

| Layer | APIC MIT Class | EuroForge Pod 1 Synthetic Example | Purpose & Critical Guardrail |
|---|---|---|---|
| **Switch Profile** | `infraNodeP` -> `infraLeafS` -> `infraNodeBlk` | `SWP-LEAF-111-112` (`111..112`), `SWP-LEAF-113` (`113`), `SWP-BL-115-116` (`115..116`) | Selects leaf node IDs. Keep vPC-pair profiles (`111-112`) and single-leaf profiles (`111`, `112`, `113`) strictly disjoint on port numbers. |
| **Interface Profile** | `infraAccPortP` -> `infraHPortS` -> `infraPortBlk` / `infraSubPortBlk` | `IFP-LEAF-111-112` (`IFS-SRV-VPC-10`: `Eth1/10`), `IFP-LEAF-113` (`IFS-APP-ACC-05`: `Eth1/5`) | Maps physical port blocks (or `infraSubPortBlk` for `4x25G` breakouts with `infraBrkoutPortGrp`) to an IPG via `infraRsAccBaseGrp`. Never use blanket `1/1-48` wildcards. |
| **Interface Policy Group (IPG)** | `infraAccPortGrp` (Access) / `infraAccBndlGrp` (`lagT=link` Direct PC or `lagT=node` vPC) | `IPG-ACC-SINGLE`, `IPG-VPC-SRV-LACP`, `IPG-VPC-ESX-LACP`, `IPG-L3OUT-WAN` | Bundles L1/L2 sub-policies (`fabricHIfPol` Speed/FEC, `cdpIfPol`, `lldpIfPol`, `lacpLagPol`, `stpIfPol`, `mcpIfPol`, `stormctrlIfPol`, `l2IfPol`). **Golden Rule:** `infraAccPortGrp` is reusable across hosts; **PC/vPC `infraAccBndlGrp` must be 1:1 unique per bundle**. |
| **AEP** | `infraAttEntityP` (`infraRsDomP`) | `AEP-PROD-SERVERS`, `AEP-VMWARE-ESX`, `AEP-BORDER-WAN` | Role-based glue linking IPGs (`infraRsAttEntP`) to Domains (`infraRsDomP`). Keep bare-metal, ESXi, and L3Out AEPs isolated. |
| **Domain** | `physDomP` / `vmmDomP` / `l3extDomP` / `l2extDomP` | `PHYS-DOM-PROD`, `VMM-DOM-VMWARE`, `L3DOM-WAN-BGP` | Authorization boundary. Must match attachment type (`physDomP` for static EPGs, `vmmDomP` for vCenter DVS, `l3extDomP` for L3Out). |
| **VLAN Pool** | `fvnsVlanInstP` -> `fvnsEncapBlk` | `VP-PHYS-STATIC` (`101-120 static`), `VP-VMM-DYN` (`1100-1199 dynamic`), `VP-L3OUT-STATIC` (`3901-3910 static`) | Defines legal encap ranges (`static` vs `dynamic`). Keep ranges strictly disjoint and **never overlap Infra VLAN `3967` or reserved `3968-4094`**. |
| **EPG Domain + Static Path** | `fvAEPg` -> `fvRsDomAtt` + `fvRsPathAtt` | `EPG-DB` -> `PHYS-DOM-PROD` + `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` (`vlan-103`) | `fvRsDomAtt` authorizes the pool; `fvRsPathAtt` deploys the encap onto the port (`paths-<node>/pathep-[eth1/5]` for access ports, `protpaths-<n1>-<n2>/pathep-[<IPG>]` for vPCs). |

### 1.3 Hardware Realization & Encapsulation Rules

- **PI vs PD VLANs:** When `vlan-103` resolves on `Node 111/112`, the leaf Policy Element allocates a leaf-local **Platform-Independent (`PI`)** internal VLAN, a **Platform-Dependent (`PD`)** hardware ASIC VLAN (`bdVlan` / `fdVlan`), and a fabric VXLAN `fabEncap` (`VNI`).
- **Static Binding `mode` (`fvRsPathAtt`):**
  - `regular` (Trunk): Expects `802.1Q` tagged ingress frames and transmits `802.1Q` tagged egress frames; multiple `regular` EPGs can share one port.
  - `native` (`802.1P`): Accepts untagged or `802.1P` (VLAN `0`) ingress frames and strips tags on egress; coexists with `regular` tagged EPGs (**maximum 1 `native`/`untagged` EPG per port**).
  - `untagged` (Access): Pure single-EPG untagged access port (`Node 113 Eth1/5`, `EPG-WEB` `vlan-101`).
- **Immediacy (`instrImedcy`):** Bare-metal, firewall, and storage static bindings should use `immediate` so `PI/PD` VLANs and TCAM rules program before the first PXE/ARP frame arrives; `lazy` (`on-demand`) delays programming until LLDP/CDP/link resolution and can blackhole silent PXE servers.
- **Peer-Link-Less vPC (`fabricProtPol` / `fabricExplicitGEp`):** Pairs two same-Pod leaves (`Node 111` + `Node 112`) using a shared Anycast **vPC Virtual IP (`VPC-VIP`)** in TEP pool `10.0.0.0/16` and ZMQ/CFS control sync across spines. If `Node 111 Eth1/10` fails while `Node 112 Eth1/10` stays up, `Node 111` bounces inbound spine frames over VXLAN to `Node 112` PTEP.
- **`l2IfPol` VLAN Scope:** Default `vlanScope=global` maps `vlan-103` to one BD/EPG per leaf across all ports. `vlanScope=portlocal` allows per-port VLAN reuse at the cost of much higher internal `PD` VLAN consumption (`DOC_RELEASE_DEPENDENT` scale limits).
- **AEP `infraGeneric` (`infraRsFuncToEpg`) & `Enable Infrastructure VLAN` Hazards:** `infraGeneric` pushes an EPG to **every** port using **every** IPG on that AEP (prohibited on shared `AEP-PROD-SERVERS`). Checking **Enable Infrastructure VLAN** exposes Pod 1 overlay VLAN `3967` externally—reserved strictly for AVE, Virtual Pod, or UCS FI.
- **Edge Protection Stack:** External L2 switch trunks (`Workflow #08`) disable `BPDU Guard` so ACI floods external BPDUs inside the Bridge Domain; server/ESXi ports enable `POL-STP-BPDU-GUARD`. All L2 ports enable `mcpInstPol` (`ctrl="pdu-per-vlan"`, `DOC_RELEASE_DEPENDENT` per-leaf scale caveat) + `mcpIfPol` (`POL-MCP-ON`) and `stormctrlIfPol` (`5%`, `stormCtrlAction="drop"`).

---

## 2. Failure Symptoms, Fault Codes & Verification

### 2.1 "Link-Up With Zero Connectivity" Diagnostic Pipeline

Physical L1/LACP bring-up (`up/up`) proves **only** that `SWP -> IFP -> IPG` reached the port—it does **not** prove the VLAN entered leaf ASIC hardware. Execute this 5-step leaf-first pipeline on `Node 111` / `Node 113`:

1. `show interface Ethernet1/10 status` + `show lldp neighbors interface Ethernet1/10` (verify L1, FEC, optics, cabling).
2. `show vlan extended | grep -E "VLAN|103|Eth1/10|Po1"` (**ultimate ground-truth check:** if `vlan-103` is missing here, the fault is 100% in Access Policies, Domain, VLAN Pool, or `fvRsPathAtt`).
3. `show interface Ethernet1/10 switchport` (verify `regular` trunk vs `untagged`/`native` matches host NIC framing).
4. `show endpoint vlan 103` + `show interface Ethernet1/10 counters errors` (verify learning and check `input discard` / `err-disabled`).
5. `show zoning-rule scope <vrf-vnid>` (only after `show vlan extended` and `show endpoint` pass, pivot to Contracts/BD routing).

### 2.2 Fault Code & Symptom Matrix

| Fault / Symptom | MIT / Leaf Trigger | Root Cause Variants | Definitive Check & Fix |
|---|---|---|---|
| **`F0467`** (`invalid-path`, `missing-target`) | `fvRsPathAtt` (`state="unformed"`) | Wrong `tDn` (e.g., targeting `pathep-[IPG-ACC-SINGLE]` on access port instead of `pathep-[eth1/5]`, or deleting an IPG before removing `fvRsPathAtt`). | `moquery -c faultInst -f 'fault.Inst.code=="F0467"'` & `moquery -c fvNwIssues`; align `tDn` or remove stale `fvRsPathAtt`. |
| **`F0467`** (`vlan-comp-not-deployed` / `invalid-vlan`) | `fvRsPathAtt` / `fvAEPg` | `vlan-103` missing from `VP-PHYS-STATIC`, pool `allocMode` mismatch (`dynamic` vs `static`), or overlap with Infra VLAN `3967`. | `moquery -c fvnsEncapBlk`; add an additive non-overlapping `fvnsEncapBlk`. |
| **`F0467`** (`encap-already-in-use` / `multiple-untagged-epg`) | `fvAEPg` on leaf | Another EPG already uses `vlan-103` on the same leaf (`vlanScope=global`), or two EPGs use `native`/`untagged` on the same port. | `moquery -c fvRsPathAtt -f 'fv.RsPathAtt.tDn*"<path>"'`; keep unique VLANs and max 1 `native`/`untagged` EPG per port. |
| **`F0469`** (`domain-not-configured`) | `fvAEPg` / `fvRsPathAtt` | `EPG` lacks `fvRsDomAtt` -> `PHYS-DOM-PROD`, or AEP lacks `infraRsDomP` -> `PHYS-DOM-PROD` (e.g., `physDomP` vs `l3extDomP` mismatch). | `moquery -c fvRsDomAtt` and `moquery -c infraRsDomP`; bind matching Domain on both EPG and AEP. |
| **`F1426`** (and `F1296` / `F0471`) | `vpcIf` / `pcAggrIf` / `eqpt` | vPC policy mismatch across `Node 111` & `112` (overlapping `infraPortBlk` on `IFP-LEAF-111` overriding `IFP-LEAF-111-112`, or `lagT=link` vs `lagT=node`, or breakout `infraPortBlk` vs `infraSubPortBlk`). | `moquery -c infraPortBlk` + `show vpc consistency-parameters vpc <id>` + `vsh_lc -c "show platform internal hal l2 port-vlan"`. |
| **Port `err-disabled`** (`bpduguard` / `mcp-loop-errdisable`) | Leaf edge port | External switch sent STP BPDU into `BPDU Guard` port, or external non-STP cabling loop reflected an MCP probe. | `show mcp internal interface eth1/12` + `show interface eth1/12 status`; use `IPG-VPC-EXT-SW` (`BPDU Guard OFF`) for switches or fix external loop. |

### 2.3 Preconditions, Blast-Radius Audit & Rollback Discipline

- **Pre-Change Consumer Audit (`Rt*` queries):** Before editing any shared `uni/infra` object, quantify blast radius via `moquery -c infraRtAccBaseGrp` (ports using an IPG), `moquery -c infraRtLacpPol`, `moquery -c infraRtAttEntP`, and `moquery -c fvRtDomAtt`.
- **Clone-and-Migrate Pattern:** Never edit shared sub-policies (`POL-LACP-ACTIVE`, `fabricHIfPol` FEC) or shared `IPG-ACC-SINGLE` in place; clone `-V2`, test one canary port (`Node 113 Eth1/5`), then migrate in batches.
- **Snapshot Rollback:** Trigger `configExportP` (`snapshot="true"`) before refactoring so `configRollback` can restore `uni/infra` + Tenant bindings atomically.

---

## 3. Index of All 15 `ACI Connection Workflow #01..#15` Scenarios

All 15 workflows originate in [`batch5d3-aci-access.js`](data/batch5d3-aci-access.js) across three topic modules (`aci5d3-acc-workflows-01-to-05-servers`, `aci5d3-acc-workflows-06-to-10-ha-fw`, `aci5d3-acc-workflows-11-to-15-ops`).

### 3.1 Workflows #01–#05: Bare-Metal Servers & Linux Bonding (`aci5d3-acc-workflows-01-to-05-servers`)

| Workflow | Target & Topology | IPG / Domain / Pool | `fvRsPathAtt` Mode & Target | Primary Failure Point & Rollback |
|---|---|---|---|---|
| **ACI Connection Workflow #01: Single Physical Server (Base Access Port Lifecycle)** | `Node 113 Eth1/5` (`EPG-WEB`, `10.101.1.15`) | `IPG-ACC-SINGLE` (`infraAccPortGrp`) -> `AEP-PROD-SERVERS` -> `PHYS-DOM-PROD` (`VP-PHYS-STATIC`) | `paths-113/pathep-[eth1/5]` (`vlan-101`, `immediate`) | Missing `fvRsDomAtt` (`F0469`), `Eth1/5` selector overlap, `25G` FEC mismatch. Rollback: delete `fvRsPathAtt` + `IFS-APP-ACC-05`. |
| **ACI Connection Workflow #02: Tagged Server Port (802.1Q Trunk Single Host)** | `Node 113 Eth1/5` (`eth0.102`, `eth0.103`) | `IPG-ACC-SINGLE` -> `PHYS-DOM-PROD` (`101-120`) | `mode="regular"` for `EPG-APP` (`vlan-102`) & `EPG-DB` (`vlan-103`) | Host lacks `8021q` subinterface or sends untagged frames (`input discard`). Rollback: remove new `fvRsPathAtt` or revert `mode`. |
| **ACI Connection Workflow #03: Untagged Server Port (Single Access EPG)** | `Node 113 Eth1/5` (`eth0` untagged / PXE) | `IPG-ACC-SINGLE` -> `PHYS-DOM-PROD` (`101-120`) | `mode="untagged"` (`vlan-101`, `instrImedcy="immediate"`) | Second `untagged`/`native` EPG on port (`F0467`) or `lazy` immediacy breaking PXE. Rollback: PATCH `mode="untagged"`. |
| **ACI Connection Workflow #04: Linux Active-Backup Bonding (mode=1) Across Two Leaves** | `Node 111 Eth1/6` + `Node 112 Eth1/6` (`bond0` `mode=1`) | **2x `IPG-ACC-SINGLE`** (`infraAccPortGrp`, **NO vPC/LACP**) | Both `paths-111/pathep-[eth1/6]` and `paths-112/pathep-[eth1/6]` (`vlan-102`) | Using `vPC`/`LACP Active` (suspends ports!) or omitting `Node 112` `fvRsPathAtt`. Rollback: force `eno1` active, fix `Node 112` binding. |
| **ACI Connection Workflow #05: Linux LACP (802.3ad / mode=4) Server to ACI vPC** | `Node 111/112 Eth1/10` (`bond0.103/104` `802.3ad`) | Unique `IPG-VPC-SRV-LACP` (`lagT=node`, `LACP Active`) + `fabricExplicitGEp` (`111-112`) | `protpaths-111-112/pathep-[IPG-VPC-SRV-LACP]` (`vlan-103/104`, `regular`) | Sharing vPC IPG across 2 hosts, `lagT=link` (splits Linux `Aggregator ID`), LACP rate mismatch. Rollback: remove `fvRsPathAtt` + `IFS-SRV-VPC-10`. |

### 3.2 Workflows #06–#10: Dual-Homed vPC, VMware ESXi, External Switch & Firewalls (`aci5d3-acc-workflows-06-to-10-ha-fw`)

| Workflow | Target & Topology | IPG / Domain / Pool | Critical Policy & Guardrail | Primary Failure Point & Rollback |
|---|---|---|---|---|
| **ACI Connection Workflow #06: Dual-Homed vPC Server (Two Independent 25G Leaves)** | `Node 111/112 Eth1/11` (`EPG-APP`, `10.102.1.50`) | Unique `IPG-VPC-APP06` (`lagT=node`, `LACP Active`, `BPDU Guard ON`, `MCP ON`) | Requires symmetric `fabricExplicitGEp` (`111-112`) + `VPC-VIP` CFS/ZMQ sync | Missing `fabricExplicitGEp`, asymmetric `25G` FEC (`ieee-rs-fec`), simultaneous leaf reload. Rollback: delete `fvRsPathAtt` + `IFS-SRV-VPC-11`. |
| **ACI Connection Workflow #07: VMware ESXi Host (LACP vs MAC-Pinning)** | `Node 111/112 Eth1/20-21` (`VCENTER-ALPHA-01` `10.250.10.20`) | `IPG-VPC-ESX-LACP` (`LACP Active` for DVS LAG **OR** `mac-pin` for DVS Originating Virtual Port) -> `AEP-VMWARE-ESX` -> `VMM-DOM-VMWARE` (`VP-VMM-DYN` `1100-1199`) | **`CDP` or `LLDP` mandatory** so APIC maps `vmnic` to DVS uplinks and pushes `vmmEpPD` | Running `LACP Active` against non-LACP DVS (ports suspend!) or disabling CDP+LLDP. Rollback: ESXi Maintenance Mode + revert `lacpLagPol`. |
| **ACI Connection Workflow #08: External L2 Switch (STP BPDUs & Trunk Uplinks)** | `Node 113/114` -> External Catalyst `Port-channel10` | `IPG-VPC-EXT-SW` (`lagT=node`, `LACP Active`, **`BPDU Guard OFF`**, `MCP ON`, `Storm Control 5%`) -> `PHYS-DOM-PROD` | ACI **floods external BPDUs inside the BD** per encap VLAN; MCP catches external loops | Leaving `BPDU Guard ON` (`bpduguard` `err-disable`), disabling `MCP`, or using `BPDU Filter`. Rollback: shut Catalyst `Po10`, remove `fvRsPathAtt`. |
| **ACI Connection Workflow #09: Firewall Routed/L2 Port (L3Out SVI vs Service Graph PBR/GoTo)** | `Node 115/116` -> `FW-ALPHA-HA` (`10.10.250.10` / `00:50:56:fa:01:10`) | Routed: `AEP-FW-L3` -> `l3extDomP` (`L3DOM-FW`) -> `VP-L3OUT-STATIC`; PBR/L2: `PHYS-DOM-PROD` (`BD-FW-SVC`) | Routed L3Out **must** use `l3extDomP` (never `physDomP`); PBR relies on `service redir` health probes | Binding L3Out to `PHYS-DOM-PROD` (`F0469`), L3Out SVI VLAN overlap (`F0467`), MTU mismatch. Rollback: drain PBR/BGP, remove path binding. |
| **ACI Connection Workflow #10: Firewall vPC Cluster Connection (FW-ALPHA-HA Active/Standby)** | `Node 115/116 Eth1/30` (`FW-ALPHA-01`) & `Eth1/31` (`FW-ALPHA-02`) | **2 SEPARATE vPC IPGs (`IPG-VPC-FW01` & `IPG-VPC-FW02`)** | Active/Standby units have distinct LACP System IDs; monitor `epControlP` (`Rogue EP`) for VIP `00:50:56:fa:01:10` | Sharing one vPC IPG across both firewall chassis (breaks LACP!) or Rogue EP freezing `00:50:56:fa:01:10`. Rollback: fail back to `FW-ALPHA-01`, clear rogue hold. |

### 3.3 Workflows #11–#15: Storage, Multi-EPG, Migration & Day-2 Lifecycle (`aci5d3-acc-workflows-11-to-15-ops`)

| Workflow | Target & Scope | Critical Sequencing & Design Rules | Primary Failure Point & Rollback |
|---|---|---|---|
| **ACI Connection Workflow #11: Storage Appliance Multi-VLAN (iSCSI/NFS/Replication Separation)** | `Node 111/112 Eth1/14` (`EPG-STG-NFS` `106`, `EPG-STG-REPL` `107`, `EPG-STG-ISCSI-A/B` `108/109`) | NFS/NAS uses unique `IPG-VPC-STG01-NFS` (`LACP Active`); block **iSCSI MPIO** isolates Fabric A (`Node 111`) and Fabric B (`Node 112`) on `IPG-ACC-SINGLE` without LACP; end-to-end **MTU `9000`** (`9216` fabric). | Putting iSCSI MPIO into single LACP when vendor requires disjoint L2 paths, or MTU mismatch (`8972B` drops). Rollback: revert new storage `fvRsPathAtt`. |
| **ACI Connection Workflow #12: Multiple VLANs on Bare-Metal Host (Mixed Native + Tagged Subinterfaces)** | `Node 111/112 Eth1/10` (`IPG-VPC-SRV-LACP`) | `EPG-WEB` (`vlan-101`, **`mode="native"`**) for untagged PXE/MGMT + `EPG-APP` (`vlan-102`, `regular`) + `EPG-DB` (`vlan-103`, `regular`). | Binding a second `native`/`untagged` EPG (`F0467`), or Linux tagging `bond0.101` against `mode="native"`. Rollback: remove `regular` bindings or revert `untagged`. |
| **ACI Connection Workflow #13: Server Migration Between Leaves (Node 113 to Node 111/112 vPC)** | `Node 113 Eth1/5` -> `Node 111/112 Eth1/10` (`EPG-DB` `vlan-103`) | **Pre-stage** target `IFP/IPG/fvRsPathAtt` (`immediate`) and verify `show vlan extended` on `111/112` **before** unplugging `113`; swing cable + trigger `arping -U` GARP; delete `Node 113` `fvRsPathAtt` **last**. | Deleting `Node 113` binding before target verification, or silent host leaving stale state on `113`. Rollback: re-patch cable to `Node 113 Eth1/5`. |
| **ACI Connection Workflow #14: New VLAN Addition Without Dropping Existing Production Traffic** | Adding `EPG-ERP-MFG` (`vlan-104`, `regular`) to live `IPG-VPC-SRV-LACP` | **Zero edits** to `SWP`, `IFP`, `IPG`, `AEP`, or existing `EPG-DB` `fvRsPathAtt`; if pool expansion is needed, add an **additive** `fvnsEncapBlk` without touching `101-120`. | Shrinking/re-adding existing `fvnsEncapBlk`, editing shared IPG, or adding a second `native` VLAN (`F0467`). Rollback: delete only new `fvRsPathAtt` (`vlan-104`). |
| **ACI Connection Workflow #15: Safe Attachment Decommissioning (Zero Orphaned CAM / Stale Bindings)** | Retiring a server / vPC cleanly | Strict reverse order: (1) confirm host off & `show endpoint` empty -> (2) delete all `fvRsPathAtt` -> (3) verify `show vlan extended` clear -> (4) admin-shut/`OutOfService` port -> (5) delete `IFS-*` & unique `IPG-VPC-*` (**never delete shared `IPG-ACC-SINGLE` or `AEP-PROD-SERVERS`**). | Deleting `IPG-VPC-*` or `IFS-*` before `fvRsPathAtt` (orphaned `F0467`!), or deleting shared `IPG-ACC-SINGLE`. Rollback: restore pre-decommission `configSnapshot`. |

---

## 4. Quick Verification Command Reference (`Simulated evidence · Device tested: 0`)

```bash
# APIC MIT Chain & Blast-Radius Audit (Simulated evidence, Device tested: 0)
moquery -c infraNodeP -f 'infra.NodeP.name=="SWP-LEAF-111-112"'
moquery -c infraRtAccBaseGrp -f 'infra.RtAccBaseGrp.dn*"IPG-ACC-SINGLE"' | grep tDn
moquery -c fvRsPathAtt -f 'fv.RsPathAtt.tDn*"IPG-VPC-SRV-LACP"' | egrep "dn|encap|mode|state|stateQual"
moquery -c faultInst -f 'fault.Inst.code=="F0467" or fault.Inst.code=="F0469" or fault.Inst.code=="F1426"'
```

```text
! Leaf Hardware Realization Checks on Node 111 / Node 113 (Simulated evidence, Device tested: 0)
show interface Ethernet1/10 status
show lldp neighbors interface Ethernet1/10
show vlan extended | grep -E "VLAN|101|103|104"
show interface Ethernet1/10 switchport
show vpc extended
show mcp internal interface Ethernet1/10
vsh_lc -c "show platform internal hal l2 port-vlan"
```
