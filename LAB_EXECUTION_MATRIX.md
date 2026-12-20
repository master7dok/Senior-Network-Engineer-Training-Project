# Lab Execution Matrix (`LAB_EXECUTION_MATRIX.md`)

Maps every curriculum domain to its honest current execution capability and future optional target. All vendor hardware/VM sizing specs must be verified directly against official vendor release documentation before deploying on Proxmox.

| Domain / Track | Current Working Modes (`AVAILABLE NOW`) | Local Setup / Future Target | Emulation Fidelity Note |
|---|---|---|---|
| **Cisco Campus & Hardware** | `#/academy/cisco` (`15` tests), `labs/cisco-*` | CML (`Cat9000v`) / Physical hardware for UADP/PoE/Optics | ASIC/TCAM/PoE/thermal behavior requires physical hardware. |
| **Enterprise Routing (BGP/OSPF/MPLS)** | `#/academy/routing` (`38` tests), `labs/rt-*`, `4`+ Python labs | Containerlab (FRR/cRPD) / CML IOSv/IOS-XE | Control-plane BGP/OSPF fidelity is high in Containerlab/CML. |
| **Cisco ISE, NAC & TrustSec** | `#/academy/nac` (`33` tests), `labs/nac-*` | Licensed Cisco ISE VM + virtual supplicant + CML | Verify current ISE eval sizing & licensing before provisioning. |
| **Catalyst Center & Automation** | `#/academy/catalyst-center` (`65` tests), `labs/catc-*` | DevNet Always-On Sandbox / Dedicated `DN-SW-APL` | `DN-SW-APL` requires strict enterprise compute/RAM/SSD (verify Cisco specs). |
| **Enterprise Wireless & RF** | `#/academy/wireless` (`110` tests), `labs/wifi-*` (`12` labs, `79` tests) | Physical RF rig for surveys/PoE/scanners; C9800-CL for control plane only | **RF physics cannot be emulated** in Proxmox/CML/EVE-NG. |
| **Cisco SD-Access Fabric** | `#/academy/sda` (`8` tools incl. Border/Fusion Analyzer, `64` tests), `labs/sda-*` (`10` labs, `75` tests) | Licensed Cisco CML / Sandbox (`Cat9000v` + ISE + Catalyst Center) | Full fabric requires control + policy + orchestration licensing. |
| **Lab Center 2.0 & Practical Path** | `#/academy/lab-center` (`141` individual entries, `13` capability filters), `#/academy/practical-path` (`12` weeks, `32` tests) | Optional future Proxmox orchestrator (`FUTURE_LAB_API_CONTRACT.md`) | Zero fake execution buttons; `deviceTested: false`. |
| **Palo Alto Networks** | `#/academy/pan`, `#/academy/tshoot`, Python labs | Licensed VM-Series HA on Proxmox VE | SP3 hardware offload not identical to VM-Series dataplane. |
| **Fortinet (FortiOS 7.6 / FMG / FAZ)** | `#/academy/fortinet`, `fortinet-test.cjs`, Python fixtures | Licensed FortiGate-VM / FortiManager-VM on Proxmox VE | FortiASIC NP7/CP9 offload is hardware-only. |
| **HPE Aruba (AOS-CX / AOS-10 / ClearPass)** | Topics, sims, Python normalizers | EVE-NG + authorized Aruba AOS-CX / ClearPass images | Central SaaS & physical Wi-Fi AP RF remain external/physical. |
| **Juniper / Arista / Extreme** | Topics, sims, `labs/evpn-vxlan-consistency` | Containerlab (`cEOS`, `SR Linux`, `FRR`) / EVE-NG | Verify image licensing & nested-virt requirements per vendor. |
| **Cloud-Native / K8s / Cilium** | Topics, sims, `labs/k8s-connectivity-evidence` | Local Linux / kind / k3s / Cilium VM on Proxmox | High fidelity in lightweight Linux VMs without vendor licenses. |
| **Cross-Vendor Architecture & Careers** | `#/academy/projects` (`36` capstones), `#/academy/panels`, `#/academy/career` | Self-paced design reviews & timed mock panels | Zero emulator required. |

## QA2 SD-WAN topology guides

[Fourteen topology guides](SDWAN_LAB_MATRIX.md) are searchable individually by sdwan-topo-01 through sdwan-topo-14. Download README.md and topology.json from each card. All are documentation only. Implementation requires a licensed emulator environment and compatible vendor images. Device behavior, resource requirements and cloud integration remain unverified. The Lab Center test suite passed 33/33 checks including guide discovery, metadata consistency and non-executable status.
