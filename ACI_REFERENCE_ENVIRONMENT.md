# EuroForge Cisco ACI Reference Environment (`ACI_REFERENCE_ENVIRONMENT.md`)

> **Purpose:** Single synthetic source of truth for all Batch 5D.3 Cisco ACI curriculum modules (`130` topics), `#/academy/aci` interactive tools (`12` tools), offline Python 3.11+ labs (`18` suites), 4-stage troubleshooting scenarios (`50`), architecture/migration projects (`12` + `8`), and interview panels (`15`).
> **Consistency Rule:** Extends the EuroForge `DC-ALPHA` / `DC-BETA` / `DR-GAMMA` campus/DC enterprise topology (`48` manufacturing/enterprise sites, VMware + physical Linux/storage, Catalyst 9200/9300/9500 + ISE + Aruba Wi-Fi bridging into Nexus 9000 ACI Mode). **Zero** real employer data, zero real APIC credentials, zero real device connections (`Device tested: 0`, `Emulator tested: 0`).

## 1. Physical Fabric, Pods & Management Plane

| Site / Role | Pod ID | Nodes / Models (Simulated Reference) | TEP Pool | OOB / In-Band Management |
|---|---:|---|---|---|
| **DC-ALPHA (Primary Production Pod)** | `Pod 1` | `APIC-ALPHA-01/02/03` (Cluster Quorum `3`), `ALPHA-SPINE-101/102` (`N9K-C9508`/`9332C`), `ALPHA-LEAF-101..104` (`Node 111..114`, `N9K-C93180YC-FX3`), Border Leaves `ALPHA-BL-105/106` (`Node 115/116`) | `10.0.0.0/16` (Infra VLAN `3967`, GIPo `225.0.0.0/15`) | OOB `10.250.0.11/.12/.13/24` (GW `10.250.0.1`), `NDO-CLUSTER-01` `10.250.0.50` |
| **DC-BETA (Secondary Active Pod / Site)** | `Pod 2` | `BETA-SPINE-201/202`, `BETA-LEAF-201..204` (`Node 211..214`), `BETA-BL-205/206` (`Node 215/216`) | `10.1.0.0/16` | Multi-Pod IPN (`Site 1`) OR Multi-Site ISN (`Site 2`, `10.250.1.11..13` under independent APIC cluster) |
| **DR-GAMMA (DR Site via NDO Multi-Site)** | `Site 3` | `GAMMA-SPINE-301/302`, `GAMMA-BL-305/306` (`Node 315/316`), `GAMMA-LEAF-301/302` (`Node 311/312`) | `10.2.0.0/16` | `NDO-CLUSTER-01` orchestrates stretched vs site-local policies |

- **External Systems Interconnected at `ALPHA-BL-105/106`:**
  - Corporate WAN Routers `WAN-RTR-01/02` (`AS 65500` peering eBGP to ACI `AS 65100`)
  - Perimeter / East-West Stateful Firewall Cluster `FW-ALPHA-HA` (Un-managed / Service Graph PBR `10.10.250.10` active VIP / `00:50:56:fa:01:10`)
  - Hypervisor Infrastructure `VCENTER-ALPHA-01` (`10.250.10.20`, ESXi hosts dual-homed vPC across `Node 111/112` and `113/114`)

## 2. Fabric Access Policy Dependency Chain (Canonical Synthetic Objects)

| Workload / Attachment | Switch & Interface Profiles | IPG (Link/CDP/LLDP/LACP/MCP) | AEP | Domain | VLAN Pool | Encapsulation |
|---|---|---|---|---|---|---|
| Bare-metal / Linux LACP ERP DB & Storage (`Node 111/112`, `Eth1/10`) | `SWP-LEAF-111-112` -> `IFP-LEAF-111-112` -> `IFS-SRV-VPC-10` | `IPG-VPC-SRV-LACP` (`LACP Active`, `LLDP On`, `MCP Enabled`) | `AEP-PROD-SERVERS` | `PHYS-DOM-PROD` | `VP-PHYS-STATIC` (`vlan 101-120 static`) | `vlan-103` (DB), `vlan-104` (ERP-MFG) |
| Tagged / Untagged Single Host (`Node 113`, `Eth1/5`) | `SWP-LEAF-113` -> `IFP-LEAF-113` -> `IFS-APP-ACC-05` | `IPG-ACC-SINGLE` (`CDP On`, `LLDP On`, `BPDU Guard`) | `AEP-PROD-SERVERS` | `PHYS-DOM-PROD` | `VP-PHYS-STATIC` (`vlan 101-120 static`) | `vlan-101` (`regular` vs `untagged`) |
| VMware ESXi Hosts (`Node 111/112`, `Eth1/20-21`) | `SWP-LEAF-111-112` -> `IFP-ESX-111-112` -> `IFS-ESX-VPC` | `IPG-VPC-ESX-LACP` (`LACP Active` or `mac-pinning`) | `AEP-VMWARE-ESX` | `VMM-DOM-VMWARE` | `VP-VMM-DYN` (`vlan 1100-1199 dynamic`) | Dynamic DVS port-group VLANs |
| L3Out Border Uplinks (`Node 115/116`, `Eth1/47-48`) | `SWP-BL-115-116` -> `IFP-BL-WAN` -> `IFS-BL-WAN-47-48` | `IPG-L3OUT-WAN` (`MTU 9000`, `LLDP On`, `Link 25G/100G`) | `AEP-BORDER-WAN` | `L3DOM-WAN-BGP` | `VP-L3OUT-STATIC` (`vlan 3901-3910 static`) | Routed subinterface / SVI `vlan-3901/3902` |

## 3. Tenants, VRFs, Bridge Domains, EPGs, Contracts & L3Outs

| Tenant (`fvTenant`) | VRF (`fvCtx`, Enforcement) | Bridge Domain (`fvBD` + Subnets + Flags) | Application Profile / EPG (`fvAp` / `fvAEPg`) | Contracts (`vzBrCP` / `vzSubj` / `vzFilter`) & Scope |
|---|---|---|---|---|
| `TEN-PRODUCTION` | `VRF-PROD` (`Policy Control: Enforced`, `PrefGrp: Excluded` unless noted) | `BD-WEB-101` (`10.101.1.1/24`, public, unicast routing=on, unk-ucast=`proxy`, arp-flood=off)<br>`BD-APP-102` (`10.102.1.1/24`, private)<br>`BD-DB-103` (`10.103.1.1/24`, private)<br>`BD-ERP-104` (`10.104.1.1/24`, public) | `AP-ERP-3TIER`:<br>- `EPG-WEB` (`encap vlan-101`)<br>- `EPG-APP` (`encap vlan-102`, VMM)<br>- `EPG-DB` (`encap vlan-103`)<br>- `EPG-ERP-MFG` (`encap vlan-104`) | `CON-WEB-TO-APP` (`TCP/8443`, bidirectional, `context` scope; `EPG-WEB` consumer -> `EPG-APP` provider)<br>`CON-APP-TO-DB` (`TCP/5432`, `context` scope; `EPG-APP` consumer -> `EPG-DB` provider) |
| `TEN-DEVELOPMENT` | `VRF-DEV` (`Enforced`) | `BD-DEV-201` (`10.201.1.1/24`, private) | `AP-DEV-SANDBOX`: `EPG-DEV-APP` (`vlan-201`) | Isolated from `VRF-PROD`; consumes `CON-SHARED-DNS-AD` (`global`) |
| `TEN-SHARED` (and `common` model) | `VRF-SHARED` (`Enforced`) | `BD-SHARED-DNS-AD` (`10.90.0.1/24`, `shared + advertised externally/public`) | `AP-CORE-SERVICES`: `EPG-SHARED-DNS-AD` (`10.90.0.53` DNS, `10.90.0.88` AD) | `CON-SHARED-DNS-AD` (`UDP/53`, `TCP/53`, `TCP/389`, `TCP/636`, scope `global`) |
| `TEN-PRODUCTION` (`L3Out`) | `VRF-PROD` | Links `BD-WEB-101` & `BD-ERP-104` (subnet `public`) to `L3OUT-WAN-BGP` | `L3OUT-WAN-BGP` (`Node 115/116`, BGP AS `65100` <-> `65500`), `EXTEPG-CORP-WAN` (`172.16.0.0/12`, `0.0.0.0/0` External Subnets scope carefully scoped) | `CON-WAN-TO-WEB` (`TCP/443`, `EXTEPG-CORP-WAN` consumer -> `EPG-WEB` provider) |

## 4. APIC Release Context & Simulation Labeling
- Primary target reference: **Cisco Nexus 9000 Series ACI Mode (FX3/GX/EX CloudScale leaves), APIC `6.0(x)` / `5.2(x)`**, plus **Nexus Dashboard Orchestrator (NDO `4.x`)** for Multi-Site.
- Release-sensitive features (e.g., Endpoint Security Groups `ESG`, ESG-to-EPG compatibility limits, FEX support deprecation matrices, Multi-Pod QoS/GIPo nuances, Policy-Based Redirect `vPC` / hashing limits) are explicitly marked with release/hardware caveats and `DOC_RELEASE_DEPENDENT` in `ACI_TECHNICAL_REFERENCE.md`.
- All APIC `moquery`, `show endpoint`, `show zoning-rule`, `acidiag fnvread`, REST API JSON payloads, and CLI outputs in this project are **Simulated evidence (Device tested: 0, Emulator tested: 0)**.
