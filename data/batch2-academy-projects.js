// Enterprise Architecture Assignments (3), Multi-Wave Migration Projects (3),
// and Advanced Flawed Configuration Review Exercises (5), plus EN/UK/PL Academy localization.
// 100% offline file:// compatible; zero fetch() or ES module imports.
(() => {
  'use strict';

  window.ARCHITECTURE_ASSIGNMENTS = [
    {
      id: 'arch-global-manufacturing-wan-campus',
      title: '50-Site Global Manufacturing WAN & Campus Refresh',
      roleFocus: 'Principal Network Architect · Global Infrastructure Modernization',
      businessDrivers:
        'Unify 50 manufacturing plants and regional offices across EMEA, AMER, and APAC onto standardized dual-transport SD-WAN + zero-trust campus switching, cutting MPLS spend by 45% while improving ERP/MES availability to 99.99% and eliminating manual CLI snowflake configurations.',
      requirements: [
        'Dual-carrier WAN edge at every plant (DIA Fiber + LTE/5G or MPLS) terminating encrypted IPsec overlays to dual regional Hubs (Frankfurt, Ashburn, Singapore) with sub-3-second brownout failover.',
        'Standardized collapsed-core/distribution (Cisco C9500 SVL or Aruba CX 8360 VSX) and PoE++ access stacks (C9300/CX 6300) supporting 802.1X EAP-TLS + dynamic VLAN/role enforcement.',
        'Deterministic IPAM summarization plan (contiguous /16 per region, uniform /24 VLAN offsets per plant ID) enabling single-line regional summary routes across BGP/OSPF.',
        'Zero-Touch Provisioning (ZTP) and Git-backed declarative templates (Catalyst Center / Aruba Central / FortiManager + NetBox SoT) preventing configuration drift.',
        'Full observability pipeline: SNMPv3/gNMI streaming telemetry, Syslog/SIEM forwarding, and synthetic SLA probes targeting actual regional ERP VIPs rather than local ISP gateways.'
      ],
      constraints: [
        'Each plant operates 24x5 or 24x7 shifts; per-site cutover downtime cannot exceed a pre-approved 4-hour Sunday window with deterministic 30-minute rollback.',
        'Legacy manufacturing PLCs and handheld barcode scanners lack modern supplicants and require MAB/passive profiling until hardware refresh.',
        'Regional security compliance mandates centralized East-West/Internet inspection for Tier-2 offices while allowing local DIA breakout only for authenticated M365/SaaS traffic.'
      ],
      deliverables: [
        'High-Level Design (HLD) depicting Global Dual-Hub WAN topology, Regional Interconnects, Internet Breakout Policy, and Failure Domain Matrix.',
        'Low-Level Design (LLD) IPAM & VLAN schema (`10.<Region>.<SiteID>.0/16`) + standard BGP ASNs (4-byte private `4200xxxxxx`) and SD-WAN SLA thresholds.',
        'Standardized Golden Config Jinja2/Terraform templates + pre-deployment validation checklist (Batfish / Python schema linter).',
        'Pilot Plant Acceptance Test Plan covering single-ISP cut, 5% packet-loss brownout, core switch reload, and NAC PSN failover.'
      ],
      gradingRubric: [
        { criterion: 'IPAM & Routing Summarization', weight: '25%', expectation: 'Clean hierarchical /16 regional and /20 site blocks with zero overlapping RFC 1918 ranges and explicit eBGP export filters preventing transit leaks.' },
        { criterion: 'Resilience & Failure Domains', weight: '25%', expectation: 'Independent carrier handoffs, dual hub termination, non-local SD-WAN SLA responders, and explicit SVL/VSX split-brain prevention (DAD/Keepalive).' },
        { criterion: 'Security & Zero-Trust NAC', weight: '25%', expectation: 'Strict segmentation between Corporate, Guest, Voice, and OT VLANs; CoA/accounting readiness on every access switch; fail-closed vs critical-auth behavior.' },
        { criterion: 'Automation & Operational Readiness', weight: '25%', expectation: 'Idempotent ZTP/NetBox workflow, named snapshots, pre/post verification gates, and realistic 4-hour maintenance window runbook.' }
      ],
      referenceSolution: {
        hldSummary:
          'Deploy a 3-region Dual-Hub SD-WAN backbone (EMEA: FRA-HUB1/AMS-HUB2; AMER: IAD-HUB1/ORD-HUB2; APAC: SIN-HUB1/TYO-HUB2) interconnected via redundant encrypted 10G cloud/colo circuits. Each plant runs an Active/Passive firewall/SD-WAN edge pair with dual diverse transports (Fiber DIA + 5G/MPLS). Local campus switching terminates L3 at dual-chassis SVL/VSX cores connected to the SD-WAN edge via redundant LACP + OSPF/eBGP.',
        addressingMatrix: [
          'EMEA Plants: 10.100.0.0/14 | Site N (/20): 10.(100 + N/16).((N%16)*16).0/20',
          'AMER Plants: 10.104.0.0/14 | APAC Plants: 10.108.0.0/14 | Hub Services: 10.250.0.0/16',
          'Per-Site Standard Offsets: +0.0/24 Mgmt/OOB, +1.0/24 Corp-Users, +2.0/24 Voice, +3.0/24 Wi-Fi, +4.0/24 Printers/MAB, +8.0/23 OT-Cell (firewalled)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. NetBox CI gate: 0 overlapping site /20 prefixes; 100% unique BGP ASNs & loopback router-IDs.\n' +
          '2. Brownout test: Inject 5% packet loss on WAN1 -> SD-WAN steers ERP to WAN2 in <3s without dropping active TCP sessions.\n' +
          '3. Core failure test: Shut SVL/VSX Primary -> LACP retains 50% capacity with <1s convergence and 0 DAD split-brain.'
      }
    },
    {
      id: 'arch-multiregion-cloud-inspection-hub',
      title: 'Multi-Region AWS/Azure Transit + Centralized Inspection Hub',
      roleFocus: 'Lead Cloud & Security Network Architect · Hybrid Multicloud',
      businessDrivers:
        'Replace ad-hoc VPC/VNet peering mesh and uninspected direct Internet egress across 40+ AWS accounts and 15 Azure subscriptions with an auditable, zero-trust hub-and-spoke architecture supporting cross-cloud SaaS, PCI/SOX inspection, and predictable FinOps data-transfer costs.',
      requirements: [
        'AWS Primary (`eu-central-1`) + DR (`eu-west-1`) using Transit Gateway (TGW) + Gateway Load Balancer (GWLB) + Auto-Scaling Palo Alto VM-Series / AWS Network Firewall Inspection VPC.',
        'Azure Primary (`westeurope`) + DR (`northeurope`) using Hub-and-Spoke / Virtual WAN Secured Hub with Azure Firewall Premium / NVA inspection and ExpressRoute + VPN failover.',
        'Cross-cloud low-latency interconnect (Megaport/Equinix Fabric or Direct Connect + ExpressRoute) connecting AWS DXGW and Azure ErGW via redundant BGP colocation routers.',
        'Strict North-South, East-West (Spoke-to-Spoke), and Hybrid (Cloud-to-On-Prem) stateful inspection with 100% L3/L4 flow symmetry across Availability Zones.',
        'Unified Private Split-DNS architecture: Route 53 Resolver Inbound/Outbound Endpoints integrated with Azure DNS Private Resolver and on-prem Infoblox NIOS.'
      ],
      constraints: [
        'Zero cross-AZ stateful drops on TGW or Azure Hub NVAs under normal operation or single-AZ degradation.',
        'Eliminate unnecessary cross-AZ / cross-region data hairpins for S3/Azure Storage traffic (mandatory Gateway/Private Endpoints inside Spokes).',
        '100% infrastructure codified in Terraform with automated OPA/Checkov guardrails blocking uninspected `0.0.0.0/0 -> IGW` routes in Spoke VPCs.'
      ],
      deliverables: [
        'Multicloud Packet-Flow Blueprint tracing: (1) Spoke-to-Spoke same/cross-AZ, (2) Hybrid Cloud-to-OnPrem, (3) Inbound WAF -> GWLB -> App, and (4) DNS resolution loops.',
        'Terraform Policy Contract specifying TGW `appliance_mode_support = "enable"`, Azure `disable_bgp_route_propagation = true`, and GWLB GENEVE encapsulation MTU awareness.',
        'FinOps Egress Optimization Matrix comparing VPC Gateway Endpoints, PrivateLink, NAT Gateway AZ affinity, and cross-region TGW peering charges.'
      ],
      gradingRubric: [
        { criterion: 'Flow Symmetry & Inspection Integrity', weight: '35%', expectation: 'Explicitly configures TGW Appliance Mode, GWLB stickiness, and Azure BGP propagation suppression to guarantee zero asymmetric firewall drops.' },
        { criterion: 'Multicloud DNS & Identity', weight: '25%', expectation: 'Solves forwarding loops between Route 53, Azure Private Resolver, and Infoblox using conditional forwarding rules and non-overlapping private zones.' },
        { criterion: 'FinOps & Performance Engineering', weight: '20%', expectation: 'Uses S3/DynamoDB Gateway Endpoints and AZ-local NAT/PrivateLink to prevent paying $0.02/GB TGW/NVA processing fees on bulk object storage.' },
        { criterion: 'IaC Governance & DR', weight: '20%', expectation: 'Cross-region automated BGP/Route failover, OPA policy gates, and zero manual Console drift.' }
      ],
      referenceSolution: {
        hldSummary:
          'AWS side pairs TGW (`eu-central-1`) with a dedicated Inspection VPC using GWLB + GENEVE (`UDP/6081`) endpoints distributed across AZ-a/b/c and `ApplianceModeSupport = enable` on the TGW attachment. Azure side enforces `disable_bgp_route_propagation = true` on every Spoke subnet route table and routes `0.0.0.0/0` + on-prem `10.0.0.0/8` via an Internal Load Balancer frontend (`10.80.1.4`) fronting NVA/Azure Firewall, paired with ExpressRoute UDR-compliant non-FastPath inspection paths (or Virtual WAN Routing Intent).',
        addressingMatrix: [
          'AWS eu-central-1 TGW Supernet: 10.120.0.0/14 | Inspection VPC: 10.250.0.0/20',
          'Azure westeurope Hub Supernet: 10.80.0.0/14 | Hub Firewall Subnet: 10.80.1.0/24 (ILB VIP: 10.80.1.4)',
          'Cloud Interconnect Colo BGP Transit: 169.254.240.0/24 (eBGP BFD 300ms x 3)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. AWS cross-AZ probe: Spoke AZ-a -> Inspection ENI AZ-a -> Spoke AZ-b returns cleanly through same Inspection ENI AZ-a (0 out-of-state TCP drops).\n' +
          '2. Azure Effective Routes check: `sap-vm-nic` shows `0.0.0.0/0` and `10.0.0.0/8 -> VirtualAppliance 10.80.1.4` with zero `VirtualNetworkGateway` BGP override.\n' +
          '3. Split-DNS check: AWS EC2 resolves `storage.corp.internal` and Azure Private Link FQDNs without forwarding loops.'
      }
    },
    {
      id: 'arch-purdue-ot-autonomous-warehouse',
      title: 'Purdue IEC 62443 OT & Autonomous Warehouse Wi-Fi/NAC Modernization',
      roleFocus: 'Principal OT/Campus Security & Wireless Architect',
      businessDrivers:
        'Modernize an automated European distribution hub featuring 180 autonomous mobile robots (AMRs), Zebra handheld scanners, Siemens PROFINET PLC conveyor lines, and cold-storage high-rack aisles—achieving IEC 62443 SL-2/SL-3 segmentation without halting 24x6 logistics fulfillment.',
      requirements: [
        'Strict Purdue / ISA-95 and IEC 62443 Zone & Conduit architecture separating Level 0-2 Cell/Area PLCs, Level 3 Manufacturing Operations (SCADA/WMS local), Level 3.5 Industrial DMZ (Jump Brokers/Patching/Historian Relay), and Level 4 Enterprise IT.',
        'Deterministic Wi-Fi 6E/6 (6 GHz + 5 GHz) coverage for AMRs and handheld scanners across 14-meter metal racking aisles with `<50 ms` roaming handoff (`802.11k/v` + `OKC` / validated `802.11r`).',
        'Dual-mode NAC (ClearPass / Cisco ISE): EAP-TLS machine certificates for AMRs/laptops + passive brownfield OT profiling (Claroty/Nozomi integration + static MAC/port binding) for legacy PLCs.',
        'Full local cell survivability: conveyor PLCs and local WMS edge controllers must keep operating for 72+ hours if HQ WAN or corporate RADIUS/AD links sever.',
        'Zero direct vendor VPN into Level 1/2 PLC subnets; all OEM remote support must terminate via MFA-authenticated bastion/broker in the Level 3.5 IDMZ with session recording.'
      ],
      constraints: [
        'Zero unauthorized active vulnerability scanning (Nmap/Nessus) permitted inside Level 1/2 PROFINET/EtherNet/IP zones due to fragile PLC TCP stacks.',
        'No flat L2 VLAN stretching between IT Enterprise switches and OT Cell cabinets.',
        'Cold-storage (-20°C) enclosures require NEMA/IP67 directional external antennas and bounded EIRP to avoid co-channel interference.'
      ],
      deliverables: [
        'Purdue Zone & Conduit Matrix documenting exact allowed protocols, ports, directionality, and inspection profiles for every boundary.',
        'Wireless RF Predictive & Roaming Design (5/6 GHz channel plan, aisle directional antennas, ARM power limits, `802.11k/v/r` supplicant compatibility policy).',
        'Local Survivability & Brownfield NAC Onboarding Runbook detailing Monitor-Mode -> Low-Impact -> Closed-Mode transitions and Critical-Auth fallback.'
      ],
      gradingRubric: [
        { criterion: 'IEC 62443 / Purdue Boundary Discipline', weight: '30%', expectation: 'Enforces Level 3.5 IDMZ data-diode/broker termination (zero Level 4 -> Level 2 direct routing) and separates PROFINET cyclic traffic locally.' },
        { criterion: 'Deterministic AGV/Scanner Wi-Fi Design', weight: '25%', expectation: 'Addresses metal-rack multipath/attenuation with directional aisle antennas, raised basic rates (12/24 Mbps), bounded Tx power, and fast roaming without sticky clients.' },
        { criterion: 'Local Survivability & Safety', weight: '25%', expectation: 'Proves local DHCP, local DNS/WMS cache, Critical-Auth ACLs, and L2 cell control keep running indefinitely if WAN or central ISE/ClearPass fails.' },
        { criterion: 'Brownfield OT NAC & Vendor Access', weight: '20%', expectation: 'Passive SPAN/NetFlow discovery instead of active scanning, plus time-bound operator-approved OEM jump sessions inside IDMZ.' }
      ],
      referenceSolution: {
        hldSummary:
          'Industrial firewalls (FortiGate/PA-NGFW HA) enforce Layer 3 Zone/Conduit boundaries between Enterprise IT (L4), IDMZ (L3.5), Plant Operations/WMS (L3), and segregated Cell/Line VLANs (L2/L1) equipped with industrial ruggedized switches (Catalyst IE3400 / Aruba CX 4100i). A dedicated local Survivability ClearPass/ISE Policy Node + local DHCP pair sits inside L3 so wireless AGVs and local wired ports survive total WAN isolation. OEM engineers connect via ZTNA/MFA to an IDMZ RDP/SSH broker with operator-controlled second-hop activation.',
        addressingMatrix: [
          'L4 Enterprise Campus: 10.60.0.0/16 | L3.5 IDMZ (Brokers/Relay): 10.61.30.0/24',
          'L3 Plant WMS / Local ClearPass PSN: 10.61.40.0/24 | AGV Wi-Fi 6E SSID: 10.61.50.0/23',
          'L2/L1 Cell A (Conveyors/PLCs): 10.62.10.0/24 | Cell B (Palletizers): 10.62.20.0/24 (Zero inter-cell L2)'
        ],
        validationChecklist:
          '# (Simulated evidence)\n' +
          '1. WAN isolation drill: Disconnect HQ uplinks for 60m -> Local PLCs, AGV roaming, and local ClearPass PSN continue operating with 0 dropped pallets.\n' +
          '2. Conduit audit: Direct packet from L4 User VLAN -> L2 PLC VLAN 10.62.10.15 hits explicit Deny + SIEM critical alert.\n' +
          '3. AGV roaming walk: 100 consecutive aisle transitions complete in 22-41 ms with 0 missed PROFINET/MQTT keepalives.'
      }
    }
  ];

  window.MIGRATION_PROJECTS = [
    {
      id: 'mig-catalyst-3850-4500-to-c9k-svl',
      title: 'Cisco Catalyst 3850/4500 -> Catalyst 9300/9500 StackWise Virtual (SVL)',
      sourcePlatform: 'Cisco Catalyst 4500X/4507R+E VSS (IOS-XE 3.x) & Catalyst 3850 Access Stacks',
      targetPlatform: 'Cisco Catalyst 9500-48Y4C StackWise Virtual (IOS-XE 17.12 LTS) & Catalyst 9300 Stacks',
      scopeAndRisk:
        'Replace end-of-support 4500 VSS distribution pairs and 3850 access closets serving 1,800 campus endpoints, VoIP phones, and IP security cameras across 6 building risers. Primary operational risks: LACP Partner System-ID collisions during parallel VSS-to-SVL transition, hidden STP root bridge flips, legacy UDLD/optical compatibility mismatches, and dual-active split-brain if SVL+DAD links are mispatched.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Pre-Migration Discovery, Optical Audit & Lab Staging',
          scope: 'Inventory, Config Normalization, Bench Burn-In',
          steps: [
            'Collect baseline `show tech`, `show etherchannel summary`, `show spanning-tree root`, `show ip bgp/ospf neighbor`, `show interfaces transceiver`, and MAC/ARP tables across all 4500/3850 closets.',
            'Audit legacy SFP/SFP+ optics against Cisco TMG matrix; replace unsupported 3rd-party/legacy 10G optics with DOM-capable 25G/10G SFP28/SFP+ spares.',
            'Stage new C9500-SVL pair on bench: burn in IOS-XE 17.12.x Golden Image, configure `stackwise-virtual domain 10`, dedicate dual `100G` SVL links (`Hu1/0/49-50`) + separate dedicated `10G` DAD fast-hello link (`Te1/0/48`), and test deliberate SVL fiber pull recovery.'
          ],
          exitCriteria: 'C9500-SVL bench pair demonstrates <1s failover and clean DAD recovery; 100% of VLANs, ACLs, DHCP relay (`ip helper-address`), and 802.1X RADIUS templates validated.'
        },
        {
          wave: 'Wave 1',
          name: 'Parallel Core/Distribution Staging & L3 Transit Cutover',
          scope: 'New C9500-SVL Pair Inserted Alongside 4500 VSS',
          steps: [
            'Rack and stack C9500-SVL pair; establish routed L3 P2P transit (`OSPF Area 0` / `BGP`) with higher initial OSPF cost (`1000`) to upstream firewall/WAN core so zero production traffic shifts prematurely.',
            'Configure HSRP/SVI staging in shutdown state or isolated test VRF; verify LACP port-channel templates and `spanning-tree vlan 1-4094 priority 4096` (planned new primary root, staged inactive).',
            'Execute controlled L3 gateway migration during Sunday 02:00 window: shut legacy 4500 SVIs, `no shut` C9500-SVL SVIs, lower OSPF cost to `10`, clear upstream ARP where needed, and verify east-west + WAN reachability.'
          ],
          exitCriteria: 'All building L3 SVIs served by C9500-SVL; 100% OSPF/BGP Full adjacencies; zero packet loss across canary ping monitors.'
        },
        {
          wave: 'Wave 2',
          name: 'Access Closet Refresh (3850 -> C9300) Per-Riser Waves',
          scope: '2 Closets per Maintenance Night',
          steps: [
            'Pre-stage new C9300 stacks in staging room with exact port-to-VLAN/802.1X mapping exported from legacy 3850 configs via Python audit script (verifying `aaa server radius dynamic-author` includes all ISE PSNs).',
            'During window, swing fiber uplinks from 4500 VSS onto C9500-SVL `mode active` LACP port-channels (`Tw1/1/1` -> SVL-SW1, `Tw2/1/1` -> SVL-SW2), verify `show lacp neighbor` shows `P (Bundled)` on both chassis.',
            'Cut over copper RJ45 patch panels onto pre-cabled C9300 stack; confirm PoE+ power draw for APs/phones, DHCP snooping/DAI bindings, and ISE EAP-TLS + CoA transitions.'
          ],
          exitCriteria: '100% of closet ports live; `Po1(SU)` bundled symmetrically across SVL-SW1 & SW2; zero STP TCN storms or `%SW_MATM-4-MACFLAP_NOTIF` alerts.'
        },
        {
          wave: 'Wave 3',
          name: 'Legacy 4500 VSS Decommissioning & Hardening',
          scope: 'Final Cleanup & Operational Handover',
          steps: [
            'Verify zero MAC addresses and zero active OSPF/ARP entries remain on legacy 4500 VSS.',
            'Lower STP priority on C9500-SVL to deterministic root (`4096`), enable `bpduguard` / `loopguard` defaults, and remove temporary L2 inter-switch bridge trunks between 4500 and C9500.',
            'Archive golden configurations in Git/Catalyst Center and update NetBox + monitoring dashboards.'
          ],
          exitCriteria: 'Legacy 4500 VSS safely powered down; full resilience test (shutting SVL-SW1 uplinks) passes with <1s recovery.'
        }
      ],
      verificationGates: [
        'Gate 1 (Control Plane): `show stackwise-virtual link` & `dual-active-detection` BOTH `Up/Ready` before connecting any access closet.',
        'Gate 2 (LACP Symmetry): Every downstream C9300 reports all uplinks `(P)` bundled under a single Partner System-ID.',
        'Gate 3 (Zero Loops): `show spanning-tree detail` shows zero unexpected Topology Change Notifications (TCNs) over 15 minutes post-cutover.'
      ],
      rollbackPlan:
        'Maintain legacy 4500 VSS powered on with temporary inter-distribution trunk active during Wave 1/2: if critical L3/STP instability occurs within 60 minutes, shut C9500-SVL SVIs, unshut 4500 VSS SVIs, and swing closet uplinks back to marked 4500 ports (documented 1-to-1 physical patch sheet).',
      commonFailureTraps: [
        'Configuring `channel-group mode on` instead of `lacp active` across SVL members, causing silent blackholes or loops if DAD fails.',
        'Forgetting `udld aggressive` / fiber polarity verification on new 25G/100G BiDi or SR4 optics.',
        'Leaving legacy 4500 as STP Root Bridge across an L2 migration trunk, sending all C9300 traffic hairpinning back through the old 4500 over a 10G link.'
      ]
    },
    {
      id: 'mig-fortigate-asa-to-panos-post-expedition',
      title: 'FortiGate / Cisco ASA -> Palo Alto PAN-OS Post-Expedition EOL Migration',
      sourcePlatform: 'Cisco ASA 9.x (Policy Crypto-Maps & Object-Group ACLs) / Fortinet FortiGate 6.x-7.x',
      targetPlatform: 'Palo Alto PA-3420/5410 HA Pair (PAN-OS 11.1) managed by Panorama',
      scopeAndRisk:
        'Migrate perimeter edge firewalls, 45 site-to-site IPsec VPNs, 18 published DMZ VIPs, and ~1,400 legacy L4 ACL rules onto PAN-OS 11.1. CRITICAL 2025/2026 CONTEXT: Palo Alto Expedition reached End-of-Life (EOL) in early 2025 and is unsupported—blindly importing legacy XML or relying on deprecated Expedition converters creates bloated shadow rules, broken Pre-NAT security logic, and missing App-ID controls.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'Post-Expedition Clean-Room Inventory & Automated Python Translation',
          scope: 'Hit-Count Pruning, Deterministic Schema Conversion (No Expedition)',
          steps: [
            'Export sanitized ASA/FortiGate configs and 90-day hit counts; retire dead rules (0 hits in 90 days) and redundant overlapping object-groups (~35-45% rule reduction before translation).',
            'Use deterministic Python/YAML parser + `pan-os-python` / Terraform (`panos` provider) to translate objects and clean L4 rules into Panorama Device Group staging—explicitly converting ASA NAT0 / FortiGate VIPs into PAN-OS separate NAT + Pre-NAT Security Policy pairs.',
            'Run automated CI policy lint: check every DNAT VIP (`203.0.113.x`) has a matching Pre-NAT Security rule (`destination 203.0.113.x`, `to-zone DMZ`), and map every ASA crypto-map ACL into explicit PAN-OS IKEv2 Proxy-IDs or scheduled VTI conversion.'
          ],
          exitCriteria: '100% of active rules, VIPs, and VPN tunnels represented cleanly in Panorama commit-validated candidate config with zero shadow/orphan objects.'
        },
        {
          wave: 'Wave 1',
          name: 'HA Burn-In, Zone Telemetry & Non-Disruptive VPN/VIP Pilot',
          scope: 'Lab & Pilot Tunnel / Canary VIP Validation',
          steps: [
            'Stand up PA-3420 Active/Passive HA with dedicated HA1 + HA1-Backup (MGT) + HA2 + HA2-Keepalive; test deliberate failover.',
            'Migrate 2 non-critical partner IPsec tunnels first (`tunnel.x` MTU `1400`, TCP MSS `1350`), verifying Phase 2 Proxy-IDs and large-payload DF pings.',
            'Stage a canary DMZ VIP on unused public IP and verify `test nat-policy-match` + `test security-policy-match` + hairpin SNAT / Split-DNS symmetry.'
          ],
          exitCriteria: 'HA failover completes in <2s with 0 session loss; canary VPN and DNAT VIP pass external and internal campus connectivity tests.'
        },
        {
          wave: 'Wave 2',
          name: 'Perimeter L3 Cutover (Initial L4 Port-Based Parity)',
          scope: 'Weekend Cutover Window — Deterministic L4 Parity First',
          steps: [
            'Keep initial cutover Security Policy in strict scoped L4 TCP/UDP ports (`application any` + explicit `service` objects + logging + Threat Profiles) for 7 days so App-ID classification differences never surprise critical business apps during L3 cutover.',
            'Shut upstream/downstream ASA/FortiGate transit ports, clear upstream ARP/BGP if peering, and bring up PAN-OS HA interfaces + BGP/OSPF adjacencies.',
            'Verify all 18 DMZ VIPs, outbound Internet NAT DIPP pools, GlobalProtect/VPN tunnels, and SIEM Syslog ingestion.'
          ],
          exitCriteria: '100% production applications verified; zero unexpected `interzone-default` drops in Panorama Traffic Logs.'
        },
        {
          wave: 'Wave 3',
          name: 'Phased App-ID Enforcement, Policy Optimizer & Legacy Decommission',
          scope: 'Days 7-30 Post-Cutover Zero-Trust Tightening',
          steps: [
            'Use Panorama Policy Optimizer (`Apps Seen` telemetry over 14-30 days) to convert broad L4 rules iteratively into strict App-ID + `application-default` rules.',
            'Enable SSL Forward Proxy / Inbound Inspection on approved non-pinned categories and tune Threat/WildFire/URL Filtering profiles.',
            'Archive legacy ASA/FortiGate configs securely under retention policy and power down legacy hardware.'
          ],
          exitCriteria: '>95% of permitted rules enforced via strict App-ID + `application-default`; legacy appliances decommissioned.'
        }
      ],
      verificationGates: [
        'Gate 1 (Pre-Cutover Simulation): Every DNAT rule validated with `test security-policy-match` matching Pre-NAT IP + Post-NAT Zone.',
        'Gate 2 (VPN Parity): 100% of migrated Phase 2 Proxy-IDs show active encap/decap bytes without `TS_UNACCEPTABLE` or PMTUD fragmentation drops.',
        'Gate 3 (HA Readiness): `show high-availability all` confirms `Synchronized` config and `Complete` HA2 state sync before Wave 2 cutover.'
      ],
      rollbackPlan:
        'Keep legacy ASA/FortiGate pair powered on with interfaces `shutdown` (cables intact on adjacent switch ports) for 72 hours post-Wave 2: rollback requires shutting PAN-OS L3 ports, unshutting legacy firewall interfaces, and clearing core/ISP ARP (`<15 min` RTO).',
      commonFailureTraps: [
        'Attempting to run unsupported Palo Alto Expedition tools instead of clean Python/Panorama object refactoring, importing thousands of broken/unused legacy rules.',
        'Translating FortiGate non-central NAT VIP rules directly into PAN-OS Security rules using the internal `192.168.x.x` post-NAT server IP instead of the Pre-NAT public VIP.',
        'Enabling strict App-ID (`application-default`) simultaneously with the Day-0 hardware L3 swap, creating an unmanageable dual-variable troubleshooting nightmare.'
      ]
    },
    {
      id: 'mig-cisco-wlc-ise-to-aruba-aos10-cppm',
      title: 'Cisco AireOS/9800 WLC & ISE -> HPE Aruba AOS-10 / ClearPass Migration',
      sourcePlatform: 'Cisco 9800-CL / AireOS 5520 WLC + Cisco AP-2802/9120 + Cisco ISE 3.1',
      targetPlatform: 'Aruba AP-635/655 (AOS-10.6 managed by Aruba Central) + HPE Aruba ClearPass 6.11 Cluster',
      scopeAndRisk:
        'Transition 12 regional offices and 4 warehouses (~650 APs, 8,000 corporate laptops/tablets/scanners) from Cisco wireless + ISE to Aruba AOS-10 + ClearPass while maintaining uninterrupted 802.1X EAP-TLS machine certificate trust and avoiding simultaneous wired/wireless outage.',
      waves: [
        {
          wave: 'Wave 0',
          name: 'PKI Trust Alignment, ClearPass Cluster & Switch CoA Prep',
          scope: 'Zero-User-Impact Identity & Switch Foundation',
          steps: [
            'Deploy ClearPass Publisher/Subscriber cluster; import identical Enterprise Root/Intermediate CA chains and deploy RADIUS Server certificates trusted by existing Windows/macOS/Android GPO Wi-Fi profiles (matching expected RADIUS SAN/CN trust!).',
            'Replicate ISE authorization policies into ClearPass Enforcement Profiles/Policies; validate RADIUS CoA (`UDP/3799` vs `1700`) compatibility on existing Catalyst & Aruba CX switches.',
            'Configure Cisco 9800 WLC or ClearPass RADIUS proxy coexistence so both Cisco and Aruba APs can authenticate against ClearPass cleanly during phased site cutovers.'
          ],
          exitCriteria: 'Pilot laptops authenticate via EAP-TLS against ClearPass using existing AD CS machine certs without any GPO supplicant popups or certificate warnings.'
        },
        {
          wave: 'Wave 1',
          name: 'AOS-10 Central RF Calibration & Pilot Floor Deployment',
          scope: 'Single Floor / Pilot Warehouse Aisle',
          steps: [
            'Import Ekahau floorplans into Aruba Central; configure AOS-10 Bridge/Mixed mode SSIDs matching legacy names (`Corp-Secure`, `Guest-Portal`, `WH-Corp`), setting 5/6 GHz min basic rate `12/24 Mbps`, bounded ARM Tx power (`9-15 dBm`), `802.11k`, `802.11v`, and `OKC` (and test `802.11r FT-over-Air` explicitly with Zebra/legacy endpoints).',
            'Verify switch port PoE+ / 802.3bt budget and trunk VLANs (`native mgmt`, `tagged corp/guest`) for new AP-635 units; swap pilot floor APs outside core shift.',
            'Run active roaming walk tests and verify ClearPass Access Tracker `EAP-TLS` + `CoA` transitions.'
          ],
          exitCriteria: 'Clients roam cleanly at `-67 dBm` in `<50 ms`; zero certificate prompts; 100% ClearPass Access Tracker `ACCEPT` + CoA success.'
        },
        {
          wave: 'Wave 2',
          name: 'Regional Site-by-Site AP Cutover Waves',
          scope: '1-2 Offices or 1 Warehouse per Weekend Wave',
          steps: [
            'Pre-stage replacement Aruba APs in Central site groups with pre-assigned hostnames, static/reserved management DHCP, and verified floor RF profiles.',
            'Physical mount swap per floor zone (avoiding adjacent Cisco & Aruba APs broadcasting the identical SSID on overlapping channels for extended multi-day periods where roaming mismatch occurs—complete whole floor/building per wave!).',
            'Verify 100% AP online status in Aruba Central, ClearPass session counts, DHCP scope utilization, and scanner/VoIP voice quality.'
          ],
          exitCriteria: 'Site 100% migrated to Aruba APs + ClearPass RADIUS; zero legacy Cisco APs active in site RF.'
        },
        {
          wave: 'Wave 3',
          name: 'Wired Switch NAC Cutover (ISE -> ClearPass) & Decommission',
          scope: 'Transition Wired 802.1X/MAB Switches & Retire ISE/9800',
          steps: [
            'Switch wired Catalyst/Aruba CX RADIUS server groups per building from ISE IP to ClearPass VIP/nodes (`radius-dyn-authorization`, `port 3799` / CoA key verified).',
            'Monitor ClearPass Access Tracker for any MAB printers/cameras lacking profiling rules; tune ClearPass Profiler.',
            'Decommission Cisco 9800 WLC and ISE PSNs once 30 days of zero-hit RADIUS telemetry is confirmed.'
          ],
          exitCriteria: 'All wired + wireless NAC consolidated on ClearPass; legacy Cisco WLC/ISE cleanly retired.'
        }
      ],
      verificationGates: [
        'Gate 1 (Certificate Continuity): Existing endpoints connect to ClearPass without modifying client trusted root CAs or triggering user credential prompts.',
        'Gate 2 (RF Coexistence): No floor remains split 50/50 between Cisco and Aruba APs on the same 802.1X SSID across shift hours.',
        'Gate 3 (CoA Lifecycle): Quarantine-to-Production CoA port bounce passes on both wired switches and Aruba AOS-10 APs/Gateways.'
      ],
      rollbackPlan:
        'During Wave 2 per-building swap, keep legacy Cisco APs labeled by port/location and Cisco 9800 WLC config intact: if severe client driver incompatibility emerges (e.g., broken legacy scanners), power off new Aruba AP ports (`shut` on PoE port) and re-patch marked Cisco APs back to legacy WLC VLAN (`<60 min` recovery).',
      commonFailureTraps: [
        'Using a different RADIUS server certificate CN/SAN on ClearPass than what Windows/macOS GPO `Validate Server Certificate` rules expect—causing 100% silent supplicant rejections at cutover.',
        'Running Cisco and Aruba APs side-by-side broadcasting the exact same SSID in the same room (clients refuse fast roam across mismatched PMKID/FT key hierarchies between WLC and AOS-10).',
        'Enabling `802.11r FT-over-DS` blindly for legacy warehouse barcode scanners without firmware verification.'
      ]
    }
  ];

  window.CONFIG_REVIEWS = [
    {
      id: 'cfg-rev-panos-prenat-ha',
      title: 'PAN-OS 11.1 Pre-NAT Security Policy, Hairpin Symmetry & HA Split-Brain Review',
      vendorPlatform: 'Palo Alto PAN-OS 11.1 (PA-3220 / PA-5410)',
      businessContext:
        'Pre-change peer review of a proposed PAN-OS firewall cutover publishing `https://erp.corp.example.test` (VIP `203.0.113.50` -> DMZ `192.168.50.20`), internal hairpin access, partner VPN `tunnel.12`, and Active/Passive HA configuration.',
      flawedConfig:
        `# Proposed PAN-OS CLI set snippet (CONTAINS 5 HIDDEN PRODUCTION DEFECTS)\n` +
        `set deviceconfig high-availability group 1 mode active-passive\n` +
        `set deviceconfig high-availability group 1 election-option preemptive yes\n` +
        `set deviceconfig high-availability group 1 election-option timers promotion-hold-time 0\n` +
        `set deviceconfig high-availability interface ha1 port ethernet1/21\n` +
        `set deviceconfig high-availability interface ha2 port ethernet1/22\n\n` +
        `set network interface tunnel units tunnel.12 ip 169.254.12.1/30\n` +
        `# (Default MTU 1500 retained on tunnel.12; no TCP MSS adjustment on zone-protection)\n\n` +
        `set rulebase nat rules Hairpin-ERP-DNAT from Trust to Untrust source 10.20.0.0/16 destination 203.0.113.50 service service-https destination-translation translated-address 192.168.50.20\n\n` +
        `set rulebase security rules Allow-Campus-To-ERP from Trust to DMZ source 10.20.0.0/16 destination 192.168.50.20 application ssl service application-default action allow\n` +
        `set rulebase security rules Allow-External-ERP from Untrust to DMZ source any destination 203.0.113.50 application any service any action allow log-start yes`,
      hiddenDefectsCount: 5,
      defectsAnalysis: [
        {
          defect: 'Defect 1 (Pre-NAT vs Post-NAT IP in Security Policy)',
          impact: 'Rule `Allow-Campus-To-ERP` matches post-NAT IP `192.168.50.20` instead of pre-NAT VIP `203.0.113.50`. PAN-OS evaluates Security Policy with Pre-NAT IP + Post-NAT Zone, so 100% of internal hairpin connections drop at `interzone-default` (`flow_policy_deny`).'
        },
        {
          defect: 'Defect 2 (Missing Hairpin Source NAT / Symmetry)',
          impact: '`Hairpin-ERP-DNAT` performs destination translation without DIPP source translation (`source-translation dynamic-ip-and-port`). DMZ server `192.168.50.20` replies directly via core switch to `10.20.x.x` bypassing the firewall, breaking TCP state.'
        },
        {
          defect: 'Defect 3 (HA Split-Brain & Preemption Flapping Risk)',
          impact: 'Missing `ha1-backup` (e.g., on `management`) combined with `preemptive yes` and `promotion-hold-time 0` allows a transient HA1 link blip to trigger immediate split-brain dual-active or ping-pong failovers without `ha2-keep-alive` protection.'
        },
        {
          defect: 'Defect 4 (Tunnel Interface MTU 1500 / Missing TCP MSS Clamping)',
          impact: 'Leaving `tunnel.12` at MTU 1500 without `tcp-mss-adjustment` causes ESP/NAT-T encapsulated TLS frames (>1420B inner payload) to exceed 1500B and silently blackhole over ISP paths dropping ICMP Frag Needed.'
        },
        {
          defect: 'Defect 5 (Over-Permissive External DMZ Rule & Missing Threat Profiles / End Logging)',
          impact: '`Allow-External-ERP` specifies `application any` + `service any`, lacks a `profile-setting` (Vulnerability/Threat/WildFire), and logs only `log-start yes` (missing session byte/end forensics in `log-end yes`).'
        }
      ],
      correctedConfig:
        `# Corrected PAN-OS 11.1 Configuration (GUI: Device > High Availability, Policies > NAT/Security, Network > Interfaces)\n` +
        `set deviceconfig high-availability group 1 mode active-passive\n` +
        `set deviceconfig high-availability group 1 election-option preemptive no\n` +
        `set deviceconfig high-availability interface ha1 port ethernet1/21\n` +
        `set deviceconfig high-availability interface ha1-backup port management\n` +
        `set deviceconfig high-availability interface ha2 port ethernet1/22\n` +
        `set deviceconfig high-availability group 1 state-synchronization enabled yes\n` +
        `set deviceconfig high-availability group 1 state-synchronization ha2-keep-alive enabled yes action split-datapath\n\n` +
        `set network interface tunnel units tunnel.12 ip 169.254.12.1/30 mtu 1400\n` +
        `set network profiles zone-protection-profile ZPP-VPN tcp-mss-adjustment enable yes max-segment-size 1350\n\n` +
        `set rulebase nat rules Hairpin-ERP-DNAT from Trust to Untrust source 10.20.0.0/16 destination 203.0.113.50 service service-https destination-translation translated-address 192.168.50.20 source-translation dynamic-ip-and-port interface-address interface ethernet1/3\n\n` +
        `set rulebase security rules Allow-Campus-To-ERP from Trust to DMZ source 10.20.0.0/16 destination 203.0.113.50 application ssl service application-default action allow log-end yes\n` +
        `set rulebase security rules Allow-External-ERP from Untrust to DMZ source any destination 203.0.113.50 application [ssl web-browsing] service application-default profile-setting group Corp-DMZ-Strict action allow log-end yes`,
      rollbackCommand:
        `# Deterministic rollback via saved named snapshot before commit:\n` +
        `load config partial from pre-change-snapshot.xml mode merge\ncommit force`
    },
    {
      id: 'cfg-rev-iosxe-svl-evpn-bgp',
      title: 'Cisco IOS-XE 17.12 SVL, LACP & EVPN/eBGP Border Config Review',
      vendorPlatform: 'Cisco Catalyst 9500 IOS-XE 17.12',
      businessContext:
        'Pre-cutover audit of a Catalyst 9500 StackWise Virtual border/distribution pair connecting a downstream C9300 access stack (`Po1`), dual ISPs (`ISP-Primary` AS 65100, `ISP-Backup` AS 65200), and internal EVPN BGP Route Reflector (`10.255.0.2`).',
      flawedConfig:
        `! Proposed Cisco IOS-XE 17.12 Config (CONTAINS 5 HIDDEN PRODUCTION DEFECTS)\n` +
        `stackwise-virtual\n` +
        ` domain 10\n` +
        `! (Missing dual-active-detection link config!)\n\n` +
        `interface Port-channel1\n` +
        ` switchport mode trunk\n` +
        ` switchport trunk allowed vlan 10,20,30\n` +
        `interface range TwentyFiveGigE1/0/1, TwentyFiveGigE2/0/1\n` +
        ` channel-group 1 mode on\n\n` +
        `router bgp 65010\n` +
        ` bgp router-id 10.255.0.1\n` +
        ` neighbor 10.255.0.2 remote-as 65010\n` +
        ` neighbor 203.0.113.2 remote-as 65200\n` +
        ` !\n` +
        ` address-family ipv4 unicast\n` +
        `  network 198.51.100.0 mask 255.255.255.0\n` +
        `  neighbor 203.0.113.2 route-map ISP-BACKUP-IN in\n` +
        `  neighbor 203.0.113.2 route-map ISP-BACKUP-OUT out\n` +
        ` !\n` +
        ` address-family l2vpn evpn\n` +
        `  neighbor 10.255.0.2 activate\n\n` +
        `route-map ISP-BACKUP-IN permit 10\n` +
        ` set local-preference 300\n` +
        `route-map ISP-BACKUP-OUT permit 10\n` +
        ` ! (No match clauses!)`,
      hiddenDefectsCount: 5,
      defectsAnalysis: [
        {
          defect: 'Defect 1 (Missing StackWise Virtual Dual-Active Detection)',
          impact: 'Omitting `stackwise-virtual dual-active-detection` (or `interface ... stackwise-virtual dual-active-detection`) leaves the C9500 pair blind to SVL control link loss, guaranteeing dual-active split-brain IP/MAC collisions.'
        },
        {
          defect: 'Defect 2 (Static EtherChannel `mode on` Instead of LACP `mode active`)',
          impact: 'Using `channel-group 1 mode on` disables LACP Partner System-ID verification, preventing automatic member suspension if SVL splits or a cable is mispatched—causing instant L2 loops.'
        },
        {
          defect: 'Defect 3 (Inbound Local-Preference 300 Pulls All Traffic to Backup ISP)',
          impact: '`ISP-BACKUP-IN` sets `local-preference 300` (higher than default `100` / Primary `150`), shifting 100% of enterprise Internet traffic onto the secondary ISP.'
        },
        {
          defect: 'Defect 4 (Unfiltered `ISP-BACKUP-OUT` Creates BGP Transit Leak)',
          impact: 'An empty `route-map ISP-BACKUP-OUT permit 10` matches everything, advertising Primary ISP routes learned via iBGP out to `ISP-Backup` AS 65200 and turning AS 65010 into an unauthorized transit provider.'
        },
        {
          defect: 'Defect 5 (iBGP/EVPN Missing `update-source Loopback0`, `next-hop-self` & `send-community extended`)',
          impact: 'iBGP EVPN peer `10.255.0.2` uses outgoing physical IP instead of `Loopback0` (flapping on link events), omits `next-hop-self`, and fails to transmit mandatory EVPN Extended Communities (`Route Target` / `Encapsulation`) across `l2vpn evpn`.'
        }
      ],
      correctedConfig:
        `! Corrected Cisco IOS-XE 17.12 Configuration\n` +
        `stackwise-virtual\n` +
        ` domain 10\n` +
        `interface TenGigabitEthernet1/0/48\n` +
        ` stackwise-virtual dual-active-detection\n` +
        `interface TenGigabitEthernet2/0/48\n` +
        ` stackwise-virtual dual-active-detection\n\n` +
        `interface Port-channel1\n` +
        ` switchport mode trunk\n` +
        ` switchport trunk allowed vlan 10,20,30\n` +
        `interface range TwentyFiveGigE1/0/1, TwentyFiveGigE2/0/1\n` +
        ` channel-group 1 mode active\n\n` +
        `ip prefix-list OWN-PI-PREFIX seq 10 permit 198.51.100.0/24\n` +
        `ip as-path access-list 10 permit ^$\n` +
        `route-map ISP-BACKUP-IN permit 10\n` +
        ` set local-preference 80\n` +
        `route-map ISP-BACKUP-OUT permit 10\n` +
        ` match ip address prefix-list OWN-PI-PREFIX\n` +
        ` match as-path 10\n` +
        ` set as-path prepend 65010 65010\n\n` +
        `router bgp 65010\n` +
        ` bgp router-id 10.255.0.1\n` +
        ` neighbor 10.255.0.2 remote-as 65010\n` +
        ` neighbor 10.255.0.2 update-source Loopback0\n` +
        ` neighbor 203.0.113.2 remote-as 65200\n` +
        ` address-family ipv4 unicast\n` +
        `  network 198.51.100.0 mask 255.255.255.0\n` +
        `  neighbor 10.255.0.2 next-hop-self\n` +
        `  neighbor 203.0.113.2 maximum-prefix 50000 80\n` +
        `  neighbor 203.0.113.2 route-map ISP-BACKUP-IN in\n` +
        `  neighbor 203.0.113.2 route-map ISP-BACKUP-OUT out\n` +
        ` address-family l2vpn evpn\n` +
        `  neighbor 10.255.0.2 activate\n` +
        `  neighbor 10.255.0.2 send-community extended`,
      rollbackCommand:
        `! Deterministic IOS-XE rollback to archived baseline:\n` +
        `configure replace flash:pre-svl-bgp-baseline.cfg force`
    },
    {
      id: 'cfg-rev-aruba-cx-vsx-lacp',
      title: 'HPE Aruba AOS-CX 10.13 VSX, Multi-Chassis LACP & ClearPass CoA Review',
      vendorPlatform: 'HPE Aruba AOS-CX 10.13 (CX 8360 VSX Core + CX 6300M)',
      businessContext:
        'Audit of a new Aruba CX 8360 VSX core pair (Primary shown below) + ClearPass CoA integration before migrating campus access closets.',
      flawedConfig:
        `! Proposed Aruba AOS-CX 10.13 VSX Primary Config (CONTAINS 5 HIDDEN PRODUCTION DEFECTS)\n` +
        `vsx\n` +
        `   role primary\n` +
        `   keepalive peer 10.255.254.2 source 10.255.254.1\n` +
        `   inter-switch-link lag 256\n` +
        `   ! (Missing system-mac and dedicated vrf mgmt on keepalive!)\n\n` +
        `interface lag 256\n` +
        `   no shutdown\n` +
        `   no routing\n` +
        `   vlan trunk native 1\n` +
        `   vlan trunk allowed 10\n` +
        `   ! (Missing VLAN 20,30 & lacp mode active on ISL!)\n\n` +
        `interface lag 10\n` +
        `   no shutdown\n` +
        `   no routing\n` +
        `   vlan trunk allowed 10,20,30\n` +
        `   lacp mode passive\n\n` +
        `interface vlan 20\n` +
        `   ip address 10.20.20.2/24\n` +
        `   active-gateway ip 10.20.20.1\n` +
        `   active-gateway mac 02:00:00:00:00:20\n` +
        `   ! (Secondary was configured with active-gateway mac 02:00:00:00:00:21!)\n\n` +
        `radius-server host 198.51.100.11 key plaintext Secret123!\n` +
        `radius-server host 198.51.100.12 key plaintext Secret123!`,
      hiddenDefectsCount: 5,
      defectsAnalysis: [
        {
          defect: 'Defect 1 (VSX Missing Shared `system-mac` & OOB `vrf mgmt` Keepalive)',
          impact: 'Without a shared `system-mac` inside `vsx`, Primary and Secondary present differing VSX system IDs if ISL drops; running keepalive in `default` VRF instead of isolated `vrf mgmt` risks false split-brain when ISL/data paths saturate.'
        },
        {
          defect: 'Defect 2 (ISL `lag 256` Drops VLANs 20 & 30 + Passive/Missing LACP)',
          impact: 'VSX Inter-Switch Link (`lag 256`) only allows VLAN `10`, blackholing east-west failover traffic for VLANs `20` and `30` whenever one VSX uplink drops.'
        },
        {
          defect: 'Defect 3 (Downstream `lag 10` Missing `multi-chassis` Keyword & `lacp mode passive`)',
          impact: 'Omitting `multi-chassis` makes `lag 10` a local standalone LAG rather than a VSX MC-LAG (access switches reject dual-peer LACP); `passive` also fails to negotiate if the peer is passive.'
        },
        {
          defect: 'Defect 4 (`active-gateway mac` Mismatch Between VSX Peers)',
          impact: 'Primary uses `02:00:00:00:00:20` while Secondary uses `:21`. Both switches answer ARP for `10.20.20.1` with conflicting virtual MACs, causing severe gateway MAC flapping.'
        },
        {
          defect: 'Defect 5 (Missing `radius-dyn-authorization enable`, Per-Server `dyn-authorization` & Accounting)',
          impact: 'ClearPass CoA (UDP/3799) packets are silently dropped by AOS-CX and `Acct-Session-Id` is omitted, trapping quarantined endpoints permanently in onboarding VLANs.'
        }
      ],
      correctedConfig:
        `! Corrected Aruba AOS-CX 10.13 VSX Configuration (ensure identical system-mac & active-gateway mac on Secondary)\n` +
        `vsx\n` +
        `   system-mac 02:01:00:00:01:00\n` +
        `   role primary\n` +
        `   keepalive peer 10.255.254.2 source 10.255.254.1 vrf mgmt\n` +
        `   inter-switch-link lag 256\n\n` +
        `interface lag 256\n` +
        `   no shutdown\n` +
        `   no routing\n` +
        `   vlan trunk native 1\n` +
        `   vlan trunk allowed 10,20,30\n` +
        `   lacp mode active\n\n` +
        `interface lag 10 multi-chassis\n` +
        `   no shutdown\n` +
        `   no routing\n` +
        `   vlan trunk allowed 10,20,30\n` +
        `   lacp mode active\n\n` +
        `interface vlan 20\n` +
        `   ip address 10.20.20.2/24\n` +
        `   active-gateway ip 10.20.20.1\n` +
        `   active-gateway mac 02:00:00:00:00:20\n\n` +
        `radius-dyn-authorization enable\n` +
        `radius-server host 198.51.100.11 key plaintext <VERIFIED_SECRET> dyn-authorization vrf mgmt\n` +
        `radius-server host 198.51.100.12 key plaintext <VERIFIED_SECRET> dyn-authorization vrf mgmt\n` +
        `aaa group server radius CLEARPASS-GRP\n` +
        `   server 198.51.100.11 vrf mgmt\n` +
        `   server 198.51.100.12 vrf mgmt\n` +
        `aaa accounting port-access start-stop interim group CLEARPASS-GRP`,
      rollbackCommand:
        `! Deterministic AOS-CX checkpoint rollback:\n` +
        `checkpoint rollback pre-vsx-coa-review`
    },
    {
      id: 'cfg-rev-cloud-tgw-azure-udr',
      title: 'AWS TGW & Azure Hub/Spoke Terraform Asymmetric Routing Review',
      vendorPlatform: 'Terraform (AWS Transit Gateway + Microsoft Azure Networking)',
      businessContext:
        'IaC Pull-Request security review for hybrid cloud connectivity uniting AWS Inspection VPC + Azure Hub NVA (`10.80.1.4`) + ExpressRoute (`ErGW-Ultra`).',
      flawedConfig:
        `# Proposed Terraform HCL Snippet (CONTAINS 5 HIDDEN PRODUCTION DEFECTS)\n` +
        `resource "aws_ec2_transit_gateway_vpc_attachment" "inspection_vpc" {\n` +
        `  subnet_ids             = [aws_subnet.insp_az_a.id, aws_subnet.insp_az_b.id]\n` +
        `  transit_gateway_id     = aws_ec2_transit_gateway.main.id\n` +
        `  vpc_id                 = aws_vpc.inspection.id\n` +
        `  appliance_mode_support = "disable"\n` +
        `}\n\n` +
        `resource "aws_ec2_transit_gateway_route_table_propagation" "spoke_to_hybrid" {\n` +
        `  transit_gateway_attachment_id  = aws_ec2_transit_gateway_vpc_attachment.spoke_prod.id\n` +
        `  transit_gateway_route_table_id = aws_ec2_transit_gateway_route_table.hybrid_dx.id\n` +
        `}\n\n` +
        `resource "aws_network_acl" "spoke_nacl" {\n` +
        `  vpc_id = aws_vpc.spoke_prod.id\n` +
        `  ingress { protocol = "tcp", rule_no = 100, action = "allow", cidr_block = "10.50.0.0/16", from_port = 443, to_port = 443 }\n` +
        `  egress  { protocol = "tcp", rule_no = 100, action = "allow", cidr_block = "10.50.0.0/16", from_port = 443, to_port = 443 }\n` +
        `}\n\n` +
        `resource "azurerm_route_table" "rt_spoke_sap" {\n` +
        `  name                          = "rt-spoke-sap"\n` +
        `  resource_group_name           = azurerm_resource_group.sap.name\n` +
        `  location                      = azurerm_resource_group.sap.location\n` +
        `  bgp_route_propagation_enabled = true\n` +
        `  route {\n` +
        `    name                   = "default-via-nva"\n` +
        `    address_prefix         = "0.0.0.0/0"\n` +
        `    next_hop_type          = "VirtualAppliance"\n` +
        `    next_hop_in_ip_address = "10.80.1.4"\n` +
        `  }\n` +
        `}\n\n` +
        `resource "azurerm_virtual_network_gateway_connection" "er_conn" {\n` +
        `  name                       = "conn-er-hub"\n` +
        `  type                       = "ExpressRoute"\n` +
        `  virtual_network_gateway_id = azurerm_virtual_network_gateway.er_gw.id\n` +
        `  express_route_circuit_id   = azurerm_express_route_circuit.main.id\n` +
        `  express_route_gateway_bypass = true\n` +
        `}`,
      hiddenDefectsCount: 5,
      defectsAnalysis: [
        {
          defect: 'Defect 1 (AWS TGW `appliance_mode_support = "disable"`)',
          impact: 'Without Appliance Mode enabled on the Inspection VPC TGW attachment, cross-AZ forward/return flows traverse different AZ firewall ENIs and drop out-of-state.'
        },
        {
          defect: 'Defect 2 (Direct Spoke Propagation into Hybrid TGW Route Table)',
          impact: 'Propagating `spoke_prod` directly into `hybrid_dx` creates a direct route bypassing `inspection_vpc`, violating mandatory stateful inspection.'
        },
        {
          defect: 'Defect 3 (Stateless AWS NACL Missing Ephemeral Return Ports `1024-65535`)',
          impact: 'Stateless NACLs only allow port `443` outbound; TCP SYN-ACK / data replies destined to ephemeral ports (`1024-65535`) on `10.50.0.0/16` are silently dropped.'
        },
        {
          defect: 'Defect 4 (Azure `bgp_route_propagation_enabled = true` Overrides `0.0.0.0/0 -> NVA`)',
          impact: 'ExpressRoute `/16` BGP routes beat `0.0.0.0/0 -> 10.80.1.4` via Longest Prefix Match, letting Spoke outbound packets bypass the NVA while `GatewaySubnet` UDR sends return packets back to NVA out-of-state.'
        },
        {
          defect: 'Defect 5 (Azure `express_route_gateway_bypass = true` FastPath UDR Bypass)',
          impact: 'FastPath bypasses `GatewaySubnet` UDRs to the Hub NVA on supported VNet paths, re-introducing asymmetric inspection bypass.'
        }
      ],
      correctedConfig:
        `# Corrected Terraform HCL Snippet\n` +
        `resource "aws_ec2_transit_gateway_vpc_attachment" "inspection_vpc" {\n` +
        `  subnet_ids             = [aws_subnet.insp_az_a.id, aws_subnet.insp_az_b.id]\n` +
        `  transit_gateway_id     = aws_ec2_transit_gateway.main.id\n` +
        `  vpc_id                 = aws_vpc.inspection.id\n` +
        `  appliance_mode_support = "enable"\n` +
        `}\n\n` +
        `resource "aws_ec2_transit_gateway_route" "hybrid_to_inspection" {\n` +
        `  destination_cidr_block         = "10.120.0.0/16"\n` +
        `  transit_gateway_attachment_id  = aws_ec2_transit_gateway_vpc_attachment.inspection_vpc.id\n` +
        `  transit_gateway_route_table_id = aws_ec2_transit_gateway_route_table.hybrid_dx.id\n` +
        `}\n\n` +
        `resource "aws_network_acl" "spoke_nacl" {\n` +
        `  vpc_id = aws_vpc.spoke_prod.id\n` +
        `  ingress { protocol = "tcp", rule_no = 100, action = "allow", cidr_block = "10.50.0.0/16", from_port = 443, to_port = 443 }\n` +
        `  egress  { protocol = "tcp", rule_no = 100, action = "allow", cidr_block = "10.50.0.0/16", from_port = 1024, to_port = 65535 }\n` +
        `}\n\n` +
        `resource "azurerm_route_table" "rt_spoke_sap" {\n` +
        `  name                          = "rt-spoke-sap"\n` +
        `  resource_group_name           = azurerm_resource_group.sap.name\n` +
        `  location                      = azurerm_resource_group.sap.location\n` +
        `  bgp_route_propagation_enabled = false\n` +
        `  route {\n` +
        `    name                   = "default-via-nva"\n` +
        `    address_prefix         = "0.0.0.0/0"\n` +
        `    next_hop_type          = "VirtualAppliance"\n` +
        `    next_hop_in_ip_address = "10.80.1.4"\n` +
        `  }\n` +
        `}\n\n` +
        `resource "azurerm_virtual_network_gateway_connection" "er_conn" {\n` +
        `  name                         = "conn-er-hub"\n` +
        `  type                         = "ExpressRoute"\n` +
        `  virtual_network_gateway_id   = azurerm_virtual_network_gateway.er_gw.id\n` +
        `  express_route_circuit_id     = azurerm_express_route_circuit.main.id\n` +
        `  express_route_gateway_bypass = false\n` +
        `}`,
      rollbackCommand:
        `# Deterministic GitOps / Terraform rollback:\n` +
        `git revert HEAD --no-edit && terraform plan -out=rollback.tfplan && terraform apply rollback.tfplan`
    },
    {
      id: 'cfg-rev-fortios-ikev2-sdwan',
      title: 'FortiOS 7.6 IKEv2 IPsec, SD-WAN SLA & OT Policy Config Review',
      vendorPlatform: 'Fortinet FortiOS 7.6 (FortiGate 200F)',
      businessContext:
        'Pre-production audit of a branch plant FortiGate 200F configuration covering HQ IPsec VPN, dual-WAN SD-WAN SLA steering (`wan1` MPLS + `HQ-IPsec2` DIA), and OT sensor zone rules.',
      flawedConfig:
        `# Proposed FortiOS 7.6 Configuration (CONTAINS 5 HIDDEN PRODUCTION DEFECTS)\n` +
        `config vpn ipsec phase1-interface\n` +
        `  edit "HQ-IPsec2"\n` +
        `    set interface "wan2"\n` +
        `    set ike-version 1\n` +
        `    set mode aggressive\n` +
        `    set proposal 3des-sha1\n` +
        `  next\n` +
        `end\n` +
        `config system sdwan\n` +
        `  config health-check\n` +
        `    edit "SLA_HQ_ERP"\n` +
        `      set server "192.0.2.1"\n` +
        `      set members 1 2\n` +
        `    next\n` +
        `  end\n` +
        `  config service\n` +
        `    edit 1\n` +
        `      set name "ERP-Rule"\n` +
        `      set mode manual\n` +
        `      set priority-members 1\n` +
        `    next\n` +
        `  end\n` +
        `end\n` +
        `config firewall policy\n` +
        `  edit 10\n` +
        `    set name "Plant-to-HQ-ERP"\n` +
        `    set srcintf "lan"\n` +
        `    set dstintf "virtual-wan-link"\n` +
        `    set srcaddr "Plant-LAN"\n` +
        `    set dstaddr "HQ-ERP"\n` +
        `    set action accept\n` +
        `    set nat enable\n` +
        `  next\n` +
        `  edit 20\n` +
        `    set name "OT-Temp-Rule"\n` +
        `    set srcintf "port5"\n` +
        `    set dstintf "port6"\n` +
        `    set srcaddr "all"\n` +
        `    set dstaddr "all"\n` +
        `    set service "ALL"\n` +
        `    set action accept\n` +
        `  next\n` +
        `end`,
      hiddenDefectsCount: 5,
      defectsAnalysis: [
        {
          defect: 'Defect 1 (Weak Legacy `ike-version 1` Aggressive Mode + `3des-sha1`)',
          impact: 'IKEv1 Aggressive Mode exposes PSK hashes to offline cracking and `3DES/SHA1` fails 2026 cryptographic compliance; modern IKEv2 + AES256-GCM/SHA256 must be enforced.'
        },
        {
          defect: 'Defect 2 (SD-WAN Health-Check Targets Local Gateway `192.0.2.1` Without `config sla`)',
          impact: 'Pinging the local MPLS CE `192.0.2.1` never detects core MPLS brownouts or measures remote HQ reachability over `HQ-IPsec2`, and missing `config sla` provides zero packet-loss/latency triggers.'
        },
        {
          defect: 'Defect 3 (`ERP-Rule` Pinned to `mode manual` Instead of `mode sla`)',
          impact: 'Even if health-check fails, `set mode manual` forces ERP traffic permanently onto member `1` (`wan1`) rather than failing over to `HQ-IPsec2`.'
        },
        {
          defect: 'Defect 4 (`set nat enable` on Internal Site-to-Site SD-WAN/IPsec Policy)',
          impact: 'Enabling SNAT on `Plant-to-HQ-ERP` obscures true plant client IPs behind FortiGate egress/tunnel IPs, breaking HQ ERP audit trails and granular firewall policies.'
        },
        {
          defect: 'Defect 5 (Unrestricted `all -> all` Service `ALL` Between OT `port5` and `port6`)',
          impact: 'Violates Purdue / IEC 62443 Zone & Conduit isolation by allowing unrestricted lateral protocols and unlogged traffic between OT Sensors and Control Room networks.'
        }
      ],
      correctedConfig:
        `# Corrected FortiOS 7.6 Configuration (GUI: Network > SD-WAN, VPN > IPsec Tunnels, Policy & Objects)\n` +
        `config vpn ipsec phase1-interface\n` +
        `  edit "HQ-IPsec2"\n` +
        `    set interface "wan2"\n` +
        `    set ike-version 2\n` +
        `    set peertype any\n` +
        `    set proposal aes256gcm-prfsha256\n` +
        `    set dhgrp 19 14\n` +
        `  next\n` +
        `end\n` +
        `config system sdwan\n` +
        `  config health-check\n` +
        `    edit "SLA_HQ_ERP"\n` +
        `      set server "10.255.0.1"\n` +
        `      set interval 1000\n` +
        `      set failtime 5\n` +
        `      set recoverytime 10\n` +
        `      set members 1 2\n` +
        `      config sla\n` +
        `        edit 1\n` +
        `          set link-cost-factor latency packet-loss\n` +
        `          set latency-threshold 100\n` +
        `          set packetloss-threshold 2\n` +
        `        next\n` +
        `      end\n` +
        `    next\n` +
        `  end\n` +
        `  config service\n` +
        `    edit 1\n` +
        `      set name "ERP-Rule"\n` +
        `      set mode sla\n` +
        `      config sla\n` +
        `        edit "SLA_HQ_ERP"\n` +
        `          set id 1\n` +
        `        next\n` +
        `      end\n` +
        `      set priority-members 1 2\n` +
        `    next\n` +
        `  end\n` +
        `end\n` +
        `config firewall policy\n` +
        `  edit 10\n` +
        `    set name "Plant-to-HQ-ERP"\n` +
        `    set srcintf "lan"\n` +
        `    set dstintf "virtual-wan-link"\n` +
        `    set srcaddr "Plant-LAN"\n` +
        `    set dstaddr "HQ-ERP"\n` +
        `    set service "HTTPS"\n` +
        `    set action accept\n` +
        `    set nat disable\n` +
        `    set logtraffic all\n` +
        `  next\n` +
        `  edit 20\n` +
        `    set name "OT-SCADA-Scoped"\n` +
        `    set srcintf "port5"\n` +
        `    set dstintf "port6"\n` +
        `    set srcaddr "OT-Sensors-10.61.5.0/24"\n` +
        `    set dstaddr "Control-HMI-10.61.6.10/32"\n` +
        `    set service "OPC-UA-4840"\n` +
        `    set action accept\n` +
        `    set logtraffic all\n` +
        `  next\n` +
        `end`,
      rollbackCommand:
        `# Deterministic FortiOS rollback via flash configuration revision:\n` +
        `execute restore config flash pre-sdwan-review.cfg`
    }
  ];

  // Attach localized EN/UK/PL headers, guidance, and concise summaries for Academy Projects
  const i18nRoot = (window.LEARNING_I18N ??= {
    ui: {},
    uk: { vendors: {}, roadmap: null },
    pl: { vendors: {}, roadmap: null }
  });
  i18nRoot.uk ??= { vendors: {}, roadmap: null };
  i18nRoot.pl ??= { vendors: {}, roadmap: null };

  i18nRoot.uk.academyProjects = {
    sections: {
      architecture: 'Проєктні завдання з корпоративної архітектури (Architecture Assignments)',
      architectureHint:
        'Опрацюйте HLD/LLD, матриці відмов і таблиці адресації; звірте власне рішення з еталонним чеклістом і рубрикою оцінювання.',
      migrations: 'Багатохвильові міграційні проєкти (Multi-Wave Migration Projects)',
      migrationsHint:
        'Проаналізуйте розбиття на хвилі Wave 0–3, контрольні ворота верифікації, детермінований відкат і типові пастки cutover.',
      configReviews: 'Аудит дефектних конфігурацій (Advanced Configuration Reviews)',
      configReviewsHint:
        'Знайдіть усі приховані продакшн-дефекти у фрагменті конфігурації перед тим, як відкривати розбір і виправлений шаблон (CLI/HCL збережено англійською).'
    },
    architectureAssignments: {
      'arch-global-manufacturing-wan-campus': {
        title: 'Оновлення глобального WAN і кампусу для 50 виробничих обʼєктів',
        roleFocus: 'Principal Network Architect · Глобальна модернізація інфраструктури',
        businessDrivers:
          'Уніфікувати 50 заводів та регіональних офісів у EMEA, AMER і APAC на базі двоканального SD-WAN і zero-trust кампусної комутації, зменшивши витрати на MPLS на 45% при доступності ERP/MES 99.99%.'
      },
      'arch-multiregion-cloud-inspection-hub': {
        title: 'Мультирегіональний транзит AWS/Azure та централізований хаб інспекції',
        roleFocus: 'Lead Cloud & Security Network Architect · Гібридний мультиклауд',
        businessDrivers:
          'Замінити хаотичний mesh-піринг на контрольовану hub-and-spoke архітектуру з інспекцією East-West/North-South, гарантованою симетрією потоків між AZ, єдиним Split-DNS та оптимізацією FinOps.'
      },
      'arch-purdue-ot-autonomous-warehouse': {
        title: 'OT-сегментація Purdue / IEC 62443 та модернізація Wi-Fi/NAC автономного складу',
        roleFocus: 'Principal OT/Campus Security & Wireless Architect',
        businessDrivers:
          'Модернізувати європейський хаб із 180 автономними роботами (AMR), сканерами Zebra та лініями PLC PROFINET, забезпечивши зони/канали IEC 62443, роумінг <50 мс і локальне виживання без WAN.'
      }
    },
    migrationProjects: {
      'mig-catalyst-3850-4500-to-c9k-svl': {
        title: 'Міграція Cisco Catalyst 3850/4500 -> Catalyst 9300/9500 StackWise Virtual (SVL)',
        scopeAndRisk:
          'Заміна EOL пар дистрибуції 4500 VSS і стеків доступу 3850 (1800 кінцевих точок) без переривання змін; головні ризики — конфлікт LACP Partner System-ID, зміщення кореня STP, оптична сумісність і split-brain без DAD.'
      },
      'mig-fortigate-asa-to-panos-post-expedition': {
        title: 'Міграція FortiGate / Cisco ASA -> Palo Alto PAN-OS після завершення підтримки Expedition (EOL)',
        scopeAndRisk:
          'Перенесення периметрових firewall, 45 VPN, 18 VIP і ~1400 правил після припинення підтримки Palo Alto Expedition (EOL 2025) через чисту автоматизовану трансляцію Python/Panorama з етапним переходом на App-ID.'
      },
      'mig-cisco-wlc-ise-to-aruba-aos10-cppm': {
        title: 'Міграція Cisco AireOS/9800 WLC & ISE -> HPE Aruba AOS-10 / ClearPass',
        scopeAndRisk:
          'Переведення ~650 точок доступу й 8000 корпоративних пристроїв/сканерів зі збереженням неперервної довіри до сертифікатів EAP-TLS, прозорим CoA і безконфліктним RF-роумінгом по поверхах.'
      }
    },
    configReviews: {
      'cfg-rev-panos-prenat-ha': {
        title: 'Аудит конфігурації PAN-OS 11.1: Pre-NAT політики, hairpin симетрія та HA split-brain',
        businessContext:
          'Передпродакшн-ревʼю cutover для публікації VIP `203.0.113.50` -> DMZ `192.168.50.20`, внутрішнього hairpin, VPN `tunnel.12` та пари HA.'
      },
      'cfg-rev-iosxe-svl-evpn-bgp': {
        title: 'Аудит конфігурації Cisco IOS-XE 17.12: SVL, LACP та EVPN/eBGP кордон',
        businessContext:
          'Перевірка конфігурації пари Catalyst 9500 SVL перед підключенням стеку доступу, резервного ISP і внутрішнього EVPN Route Reflector.'
      },
      'cfg-rev-aruba-cx-vsx-lacp': {
        title: 'Аудит конфігурації HPE Aruba AOS-CX 10.13: VSX, MC-LAG LACP та ClearPass CoA',
        businessContext:
          'Аудит нового ядра Aruba CX 8360 VSX та інтеграції ClearPass CoA перед міграцією поверхів доступу.'
      },
      'cfg-rev-cloud-tgw-azure-udr': {
        title: 'Аудит Terraform HCL для AWS TGW та Azure Hub/Spoke (асиметричний роутинг)',
        businessContext:
          'Code review Pull Request для гібридної мережі AWS Inspection VPC + Azure Hub NVA + ExpressRoute.'
      },
      'cfg-rev-fortios-ikev2-sdwan': {
        title: 'Аудит конфігурації FortiOS 7.6: IKEv2 IPsec, SD-WAN SLA та OT-політики',
        businessContext:
          'Передрелізна перевірка FortiGate 200F на виробничому заводі для VPN до HQ, SD-WAN SLA і правил між OT-зонами.'
      }
    }
  };

  i18nRoot.pl.academyProjects = {
    sections: {
      architecture: 'Zadania z architektury korporacyjnej (Architecture Assignments)',
      architectureHint:
        'Opracuj projekt HLD/LLD, matrycę awarii i schemat adresacji; porównaj swoje rozwiązanie ze wzorcem oraz rubryką oceny.',
      migrations: 'Wieloetapowe projekty migracyjne (Multi-Wave Migration Projects)',
      migrationsHint:
        'Przeanalizuj podział na fale Wave 0–3, bramki weryfikacyjne, deterministyczny rollback oraz typowe pułapki przełączenia.',
      configReviews: 'Przeglądy wadliwych konfiguracji (Advanced Configuration Reviews)',
      configReviewsHint:
        'Zidentyfikuj wszystkie ukryte błędy produkcyjne w fragmencie konfiguracji przed odsłonięciem analizy i poprawionego wzorca (CLI/HCL po angielsku).'
    },
    architectureAssignments: {
      'arch-global-manufacturing-wan-campus': {
        title: 'Modernizacja globalnego WAN i sieci kampusowej w 50 zakładach produkcyjnych',
        roleFocus: 'Principal Network Architect · Globalna modernizacja infrastruktury',
        businessDrivers:
          'Ujednolicenie 50 fabryk i biur w EMEA, AMER i APAC na bazie dwutorowego SD-WAN oraz przełączania kampusowego zero-trust, redukcja kosztów MPLS o 45% i dostępność ERP/MES 99.99%.'
      },
      'arch-multiregion-cloud-inspection-hub': {
        title: 'Wieloregionowy tranzyt AWS/Azure oraz scentralizowany Inspection Hub',
        roleFocus: 'Lead Cloud & Security Network Architect · Hybrydowy multicloud',
        businessDrivers:
          'Zastąpienie siatki peeringów spójną architekturą hub-and-spoke z inspekcją East-West/North-South, gwarantowaną symetrią ruchu między AZ, jednolitym Split-DNS i optymalizacją FinOps.'
      },
      'arch-purdue-ot-autonomous-warehouse': {
        title: 'Segmentacja OT Purdue / IEC 62443 i modernizacja Wi-Fi/NAC autonomicznego magazynu',
        roleFocus: 'Principal OT/Campus Security & Wireless Architect',
        businessDrivers:
          'Modernizacja europejskiego centrum ze 180 robotami AMR, skanerami Zebra i liniami PLC PROFINET — wdrożenie stref/kanałów IEC 62443, roamingu <50 ms oraz lokalnej autonomii przy utracie WAN.'
      }
    },
    migrationProjects: {
      'mig-catalyst-3850-4500-to-c9k-svl': {
        title: 'Migracja Cisco Catalyst 3850/4500 -> Catalyst 9300/9500 StackWise Virtual (SVL)',
        scopeAndRisk:
          'Wymiana wycofywanych par dystrybucyjnych 4500 VSS i stosów dostępowych 3850 (1800 urządzeń końcowych) bez przestoju zmian; główne ryzyka to kolizje LACP Partner System-ID, zmiana root bridge STP, wkładki optyczne i split-brain bez DAD.'
      },
      'mig-fortigate-asa-to-panos-post-expedition': {
        title: 'Migracja FortiGate / Cisco ASA -> Palo Alto PAN-OS po zakończeniu wsparcia Expedition (EOL)',
        scopeAndRisk:
          'Migracja brzegowych zapór, 45 tuneli VPN, 18 VIP i ~1400 reguł po wycofaniu Palo Alto Expedition (EOL 2025) poprzez deterministyczną translację Python/Panorama oraz etapowe włączenie App-ID.'
      },
      'mig-cisco-wlc-ise-to-aruba-aos10-cppm': {
        title: 'Migracja Cisco AireOS/9800 WLC & ISE -> HPE Aruba AOS-10 / ClearPass',
        scopeAndRisk:
          'Przeniesienie ~650 punktów dostępowych i 8000 stacji/skanerów z zachowaniem ciągłości zaufania certyfikatów EAP-TLS, działającym CoA i bezkonfliktowym roamingiem RF na każdym piętrze.'
      }
    },
    configReviews: {
      'cfg-rev-panos-prenat-ha': {
        title: 'Przegląd konfiguracji PAN-OS 11.1: reguły Pre-NAT, symetria hairpin i split-brain HA',
        businessContext:
          'Przegląd przedwdrożeniowy publikacji VIP `203.0.113.50` -> DMZ `192.168.50.20`, dostępu wewnętrznego hairpin, tunelu `tunnel.12` oraz klastra HA.'
      },
      'cfg-rev-iosxe-svl-evpn-bgp': {
        title: 'Przegląd konfiguracji Cisco IOS-XE 17.12: SVL, LACP oraz brzeg EVPN/eBGP',
        businessContext:
          'Audyt pary Catalyst 9500 SVL przed podpięciem stosu dostępowego, zapasowego operatora ISP i wewnętrznego Route Reflectora EVPN.'
      },
      'cfg-rev-aruba-cx-vsx-lacp': {
        title: 'Przegląd konfiguracji HPE Aruba AOS-CX 10.13: VSX, MC-LAG LACP i ClearPass CoA',
        businessContext:
          'Weryfikacja nowego rdzenia Aruba CX 8360 VSX oraz integracji ClearPass CoA przed migracją przełączników dostępowych.'
      },
      'cfg-rev-cloud-tgw-azure-udr': {
        title: 'Przegląd kodu Terraform HCL dla AWS TGW i Azure Hub/Spoke (asymetryczny routing)',
        businessContext:
          'Code review Pull Requesta łączącego AWS Inspection VPC, Azure Hub NVA oraz łącze ExpressRoute.'
      },
      'cfg-rev-fortios-ikev2-sdwan': {
        title: 'Przegląd konfiguracji FortiOS 7.6: IKEv2 IPsec, SD-WAN SLA i polityki OT',
        businessContext:
          'Przedprodukcyjny audyt bramy FortiGate 200F w zakładzie produkcyjnym dla VPN do centrali, SD-WAN SLA oraz stref OT.'
      }
    }
  };
})();
