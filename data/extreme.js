/**
 * Extreme Networks (Switch Engine / Fabric Engine / XIQ / Universal ZTNA) Module (2026-2027)
 * Loaded directly via <script defer src="data/extreme.js"> for zero-CORS file:// compatibility.
 */
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'extreme',
  name: 'Extreme Networks',
  shortCode: 'EXTREME',
  icon: '🟣',
  accentColor: '#7c3aed',
  tagline: 'Universal Hardware Dual-Persona (Switch Engine & Fabric Engine), SPB 802.1aq, XIQ & Universal ZTNA',
  versionFocus: 'Switch Engine 32.7 / 33.x · Fabric Engine 9.0 / 9.1 · ExtremeCloud IQ & Universal ZTNA (2026–2027)',
  estimatedHours: 28,
  officialDocs: [
    {
      label: 'Extreme Networks Documentation Portal',
      url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1'
    },
    {
      label: 'Extreme Switch Engine (formerly EXOS) Documentation',
      url: 'https://www.extremenetworks.com/support/documentation/switch-engine'
    },
    {
      label: 'Extreme Fabric Engine (formerly VOSS) Documentation',
      url: 'https://www.extremenetworks.com/support/documentation/fabric-engine'
    },
    {
      label: 'ExtremeCloud IQ (XIQ) & Universal ZTNA Docs',
      url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq'
    }
  ],
  categories: [
    {
      id: 'extreme-universal-hardware',
      name: 'Universal Hardware & Dual-Persona NOS Architecture',
      icon: '🔄',
      summary: 'One unified Universal Switching portfolio (5320/5420/5520/5720/7520/7720) capable of running either Switch Engine (EXOS) or Fabric Engine (VOSS).',
      subcategories: [
        {
          id: 'extreme-dual-persona-nos',
          name: 'Switch Engine vs. Fabric Engine Persona Selection',
          summary: 'Understand hardware abstraction, persona switching during Day-0/XIQ onboarding, and architectural positioning.',
          topics: [
            {
              id: 'extreme-universal-dual-persona',
              title: 'Universal Hardware & Dual-Persona Architecture (Switch Engine vs. Fabric Engine)',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['Universal-Hardware', 'Switch-Engine', 'Fabric-Engine', 'Dual-Persona', '5520', '7520'],
              overview: 'Extreme Networks eliminated legacy siloed hardware lines by unifying its campus and data center switching portfolio (5320, 5420, 5520, 5720, 7520, 7720) onto **Universal Hardware**. Every Universal switch ships with a dual-persona capability: operators choose either **Switch Engine** (evolved from EXOS) for traditional campus/MLAG/EAPS switching or **Fabric Engine** (evolved from VOSS) for automated Shortest Path Bridging (SPB / Fabric Connect) fabrics—and can even re-purpose hardware between personas via ExtremeCloud IQ or CLI.',
              keyConcepts: [
                {
                  term: 'Universal Hardware Platform Model',
                  detail: 'Decouples physical ASIC/chassis procurement from NOS choice. Enterprises standardize spares across 5320/5420/5520 access and 5720/7520/7720 aggregation/core models while migrating incrementally from traditional STP/MLAG (Switch Engine) to SPB Fabric Connect (Fabric Engine).'
                },
                {
                  term: 'Switch Engine (formerly EXOS)',
                  detail: 'Linux-based modular OS (trains 32.7 / 33.x) built for campus access, SummitStack stacking, MLAG, EAPS/ERPS metro/industrial rings, and Fabric Attach (FA) edge clients.'
                },
                {
                  term: 'Fabric Engine (formerly VOSS)',
                  detail: 'Carrier-grade fabric NOS (trains 9.0 / 9.1) implementing IEEE 802.1aq Shortest Path Bridging (SPB) with IS-IS control plane, MAC-in-MAC (802.1ah) encapsulation, L2/L3 VSNs, and zero-STP loop-free multipath forwarding.'
                },
                {
                  term: 'Universal ZTNA Baseline Versions',
                  detail: 'To run native ExtremeCloud Universal ZTNA Instant Secure Port enforcement, Extreme requires Switch Engine 32.7.1+ or Fabric Engine 9.0.2+.'
                }
              ],
              architectureDetails: [
                'Persona selection happens at Zero-Touch Onboarding (via ExtremeCloud IQ device profile) or locally via `configure system-type` / boot loader persona selection (a clean reboot + config reset is required when converting between Switch Engine and Fabric Engine because the configuration schemas are completely different).',
                'A common brownfield migration strategy deploys Fabric Engine at the Campus Core / Distribution (`5720`/`7520`) while keeping existing `5420`/`5520` access closets in Switch Engine mode acting as **Fabric Attach (FA)** clients that dynamically learn I-SIDs and VLANs over LLDP!'
              ],
              comparisonTable: {
                title: 'Extreme Switch Engine vs. Fabric Engine Persona Comparison',
                headers: ['Dimension', 'Switch Engine (EXOS Heritage)', 'Fabric Engine (VOSS Heritage)'],
                rows: [
                  ['Primary Architecture', 'Modular POSIX Campus/Edge Switching', 'IEEE 802.1aq Shortest Path Bridging (SPB) Fabric'],
                  ['Control Plane Protocols', 'STP/MSTP, EAPS/ERPS, OSPF/BGP, MLAG, SummitStack', 'Single unified IS-IS link-state control plane (no STP in fabric)'],
                  ['Data Plane Encapsulation', 'Native IEEE 802.1Q VLAN / Q-in-Q / VXLAN', 'IEEE 802.1ah MAC-in-MAC (B-MAC / B-VLAN / 24-bit I-SID)'],
                  ['Multi-Tenancy & Routing', 'Virtual Routers (VR) & VLANs', 'L2 VSN & L3 VSN (VRF mapped to 24-bit I-SIDs)'],
                  ['Current 2026 Release Focus', '32.7.x / 33.x (Universal ZTNA ready at 32.7.1+)', '9.0.x / 9.1.x (Universal ZTNA ready at 9.0.2+)'],
                  ['Ideal Deployment Role', 'Edge Access, Industrial EAPS Rings, Fabric Attach Edge', 'Automated Campus Core/Dist, Healthcare/Gov Zero-Touch Fabrics']
                ]
              },
              cliConfigs: [
                {
                  title: 'Verify Hardware Platform, Active NOS Persona & Licensing',
                  platform: 'Switch Engine 32.7+ / Fabric Engine 9.0+',
                  code: `# On Switch Engine (EXOS):
show version
show switch
show licenses
# Switch persona (wipes config & reboots into Fabric Engine):
# download image <fabric-engine.xos> vr VR-Default
# or via bootrom / XIQ Zero-Touch Persona Profile

# On Fabric Engine (VOSS):
show sys-info
show software
show boot config flags`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Universal 5520 switch onboarded to XIQ fails to push Fabric Connect template',
                  causes: [
                    'Switch shipped or booted into Switch Engine persona while the XIQ network policy contains Fabric Engine (VOSS) SPB commands.'
                  ],
                  resolution: [
                    'Check active NOS in XIQ Device Monitor or `show version` via console; assign the Fabric Engine persona in XIQ onboarding policy or re-image/convert NOS before pushing templates.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What problem does Extreme Universal Hardware Dual-Persona solve for enterprise architects?',
                  a: 'It eliminates hardware lock-in between operating models. An enterprise can purchase one standardized fleet of 5420/5520/5720 switches—using Switch Engine (EXOS) today for familiar VLAN/MLAG/EAPS operations, and later converting the exact same physical hardware to Fabric Engine (VOSS) for end-to-end SPB Fabric Connect without a forklift hardware refresh.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Compare Switch Engine vs. Fabric Engine System State',
                objectives: ['Inspect NOS persona details', 'Map Universal ZTNA minimum OS baselines'],
                steps: [
                  'Verify `show version` (Switch Engine) vs `show sys-info` (Fabric Engine) to confirm active software train and feature licensing.',
                  'Document how Switch Engine access switches integrate with Fabric Engine core switches via LLDP Fabric Attach.'
                ]
              },
              references: [
                { label: 'Extreme Universal Switching & Dual-Persona Overview', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'extreme-switch-engine',
      name: 'Switch Engine (EXOS) Campus & Ring Switching',
      icon: '🔌',
      summary: 'Modular POSIX processes, VLAN/port tagging semantics, MLAG ISC resilience, EAPS/ERPS sub-50ms ring protection, and Extreme Policy.',
      subcategories: [
        {
          id: 'exos-modular-vlans-mlag-eaps',
          name: 'Modular OS, VLANs, MLAG & EAPS/ERPS Rings',
          summary: 'Master Switch Engine CLI semantics, multi-chassis LAG, and deterministic ring protection.',
          topics: [
            {
              id: 'switch-engine-vlans-mlag-eaps',
              title: 'Switch Engine (EXOS): Modular OS, VLANs, MLAG & EAPS / ERPS Ring Protection',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['Switch-Engine', 'EXOS', 'MLAG', 'EAPS', 'ERPS', 'ELRP', 'VLANs'],
              overview: 'Extreme **Switch Engine** (formerly EXOS) runs a true modular POSIX architecture where each protocol (`vlan`, `rtmgr`, `ospf`, `bgp`, `eaps`, `epm`) executes in protected memory space. Unlike Cisco IOS syntax where ports carry VLANs, Switch Engine thinks in **VLAN objects** that own ports (`configure vlan <name> add ports <list> tagged|untagged`), and provides unmatched industrial/campus ring resilience via **EAPS** and **ERPS (G.8032)** alongside **MLAG**.',
              keyConcepts: [
                {
                  term: 'Modular Process Isolation (`epm`)',
                  detail: 'The Extreme Process Manager (`epm`) monitors independent processes (`show process`). If `snmpd` or `lldp` faults, `epm` restarts that single process without dropping L2/L3 forwarding.'
                },
                {
                  term: 'VLAN-Centric Port Assignment',
                  detail: 'Every port belongs to a Virtual Router (`VR-Default` or `VR-Mgmt`). A port can only be untagged in ONE VLAN at a time (removing it from `Default` automatically or explicitly when assigning untagged access VLANs), while carrying multiple tagged VLANs.'
                },
                {
                  term: 'Switch Engine MLAG (ISC Inter-Switch Connection)',
                  detail: 'Two Switch Engine peers connect via an **ISC (Inter-Switch Connection)** LACP LAG and exchange checkpoint state (`create mlag peer <name>` + `configure mlag peer <name> ipaddress <isc-ip> vr VR-Default`). Each shared downlink uses `enable sharing <master> grouping ... lacp` + `configure mlag port <master> peer <peer> id <mlag-id>`.'
                },
                {
                  term: 'EAPS (RFC 3619) & ERPS (ITU-T G.8032) Ring Protection',
                  detail: 'For campus fiber rings, manufacturing plants, and transit campuses where STP convergence is too slow, EAPS designates one **Master** node that blocks its secondary ring port during normal operation and unblocks within **<50ms** upon Link-Down traps or health-check loss. ERPS (G.8032) offers the standards-based multi-vendor equivalent.'
                },
                {
                  term: 'ELRP (Extreme Loop Recovery Protocol)',
                  detail: 'Lightweight active loop detection sending periodic ELRP PDUs inside a VLAN; if a switch receives its own ELRP frame back on another port (even through an unmanaged dumb switch!), it immediately disables the offending edge port.'
                }
              ],
              architectureDetails: [
                'Always configure `configure mlag peer <name> alternate-ipaddress <mgmt-ip> vr VR-Mgmt` on Switch Engine MLAG pairs! Just like Arista MLAG heartbeat, this prevents dual-primary split-brain if the ISC fiber fails while both switches remain powered.',
                'When deploying EAPS on Switch Engine, remember that the **Control VLAN** (carrying EAPS health frames) MUST be separate from **Protected Data VLANs**, and all ring ports on both Master and Transit nodes must be tagged members of both.'
              ],
              cliConfigs: [
                {
                  title: 'Switch Engine MLAG + Alternate IP + ELRP + EAPS Ring Master',
                  platform: 'Extreme Switch Engine 32.7 / 33.x',
                  code: `# 1. VLANs & ISC Link
create vlan CORP_DATA tag 100
create vlan ISC_CTRL tag 4090
configure vlan ISC_CTRL ipaddress 10.255.254.1/30
enable sharing 49 grouping 49-50 algorithm address-based L3_L4 lacp
configure vlan ISC_CTRL add ports 49 tagged
configure vlan CORP_DATA add ports 49 tagged

# 2. MLAG Peer with Out-of-Band Alternate-IP Split-Brain Check
create mlag peer LEAF2
configure mlag peer LEAF2 ipaddress 10.255.254.2 vr VR-Default
configure mlag peer LEAF2 alternate-ipaddress 192.168.100.12 vr VR-Mgmt

# Downlink LACP + MLAG Binding
enable sharing 1 grouping 1 algorithm address-based L3_L4 lacp
configure vlan CORP_DATA add ports 1 tagged
enable mlag port 1 peer LEAF2 id 101

# 3. ELRP Loop Protection on Edge Ports
enable elrp-client
configure elrp-client periodic CORP_DATA ports all interval 1 log-and-trap disable-port duration 300

# 4. EAPS Ring Master Example
create vlan EAPS_CTRL tag 4000
configure vlan EAPS_CTRL add ports 25-26 tagged
create eaps RING1
configure eaps RING1 mode master
configure eaps RING1 primary port 25
configure eaps RING1 secondary port 26
configure eaps RING1 add control vlan EAPS_CTRL
configure eaps RING1 add protected vlan CORP_DATA
enable eaps RING1`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Switch Engine MLAG peer goes into `Rx-Only` or fails to sync after ISC flap',
                  causes: [
                    'ISC VLAN 4090 missing `ipaddress` or blocked by STP on the ISC trunk.',
                    'Mismatched `mlag port id` or LACP system-id mismatch.'
                  ],
                  resolution: [
                    'Run `show mlag peer`, `show mlag ports`, and `show sharing` to confirm `Checkpoint Status: Up` and matching MLAG IDs on both switches.'
                  ]
                },
                {
                  symptom: 'EAPS ring creates a temporary broadcast storm during configuration',
                  causes: [
                    'Both ring ports were added to Protected Data VLANs BEFORE `enable eaps RING1` was executed (or Control VLAN wasn\'t tagged on both ring ports).'
                  ],
                  resolution: [
                    'Always configure EAPS mode, primary/secondary ports, and `enable eaps <name>` BEFORE enabling/unshutting the physical ring ports or adding protected VLANs.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Extreme EAPS achieve <50ms ring failover compared to RSTP/MSTP, and what happens if the Control VLAN isn\'t configured properly?',
                  a: 'EAPS uses a dedicated Master node that logically blocks its secondary port and sends periodic Hello frames around the ring over a dedicated Control VLAN (plus immediate Link-Down trap signaling from Transit nodes). When a break occurs, Transit nodes flush FDBs and send a Link-Down trap so the Master unblocks its secondary port in <50ms without running distributed BPDU state machines. If the Control VLAN is blocked or untagged inconsistently, the Master thinks the ring broke and unblocks its secondary port while the physical ring is still intact—causing a severe L2 loop.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does Switch Engine use `alternate-ipaddress` in MLAG configurations?',
                  a: 'The `alternate-ipaddress` (typically via `VR-Mgmt`) acts as an out-of-band split-brain heartbeat check. If the ISC link drops, both switches verify via the management network whether the peer is truly dead or if only the ISC failed, preventing dual-active MLAG forwarding conflicts.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Configure Switch Engine MLAG + ELRP Loop Detection',
                objectives: ['Verify MLAG ISC Checkpoint sync', 'Trigger and observe ELRP port disablement'],
                steps: [
                  'Configure ISC VLAN 4090, `create mlag peer`, and `alternate-ipaddress` across two Switch Engine nodes.',
                  'Verify `show mlag peer` reports `Checkpoint Status: Up`.',
                  'Enable `elrp-client` on a test VLAN and verify `show elrp-client` counters increment.'
                ]
              },
              references: [
                { label: 'Extreme Switch Engine User Guide (MLAG & EAPS)', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' }
              ]
            },
            {
              id: 'switch-engine-policy-security',
              title: 'Extreme Policy, Dynamic Roles & Access Control on Switch Engine',
              level: 'Senior',
              studyTime: '1.5 hours',
              tags: ['Policy', 'RADIUS', '802.1X', 'Dynamic-VLAN', 'ACLs'],
              overview: 'Extreme **Policy** decouples switch port security from static VLAN/ACL plumbing. Switches authenticate users or IoT devices via 802.1X or MAC Authentication (NetLogin), receive a dynamic Policy Profile ID (or Filter-ID / Tunnel-Private-Group-ID) from ExtremeCloud IQ Cloud NAC or ClearPass/ISE, and apply per-user VLAN, QoS, and L2/L3/L4 ACL rules directly in ASIC hardware.',
              keyConcepts: [
                {
                  term: 'NetLogin (802.1X, MAC Auth & Web-Based)',
                  detail: 'Switch Engine\'s unified network login engine supporting multi-auth (`dot1x` + `mac`) on a single port (e.g., IP phone + PC behind it) with dynamic RADIUS CoA.'
                },
                {
                  term: 'Policy Profiles & Precedence',
                  detail: 'Each Policy Profile binds a default PVID/VLAN, CoS rate-limit, and ordered traffic rules (deny lateral SMB/RDP, permit DNS/DHCP) into switch TCAM without needing dynamic downloadable ACL parsing.'
                }
              ],
              architectureDetails: [
                'Always pair NetLogin ports with `configure policy maptable response both` when authenticating against RADIUS servers returning `Filter-ID` (Policy Profile name) or `Tunnel-Private-Group-ID` (RFC 3580 VLAN).'
              ],
              cliConfigs: [
                {
                  title: 'Switch Engine NetLogin (802.1X + MAC) & Policy Profile',
                  platform: 'Extreme Switch Engine 32.7+',
                  code: `enable policy
configure policy profile 10 name CORP_USER pvid-status enable pvid 100
configure policy rule 10 ipproto udp dstport 67 mask 16 forward

configure radius netlogin primary server 10.10.50.10 1812 client-ip 10.10.1.5 vr VR-Default
configure radius netlogin primary shared-secret "Secret123!"
enable netlogin dot1x mac
enable netlogin ports 1-24 dot1x mac`
                }
              ],
              troubleshooting: [
                {
                  symptom: '802.1X endpoint authenticates in RADIUS logs, but gets no VLAN/Policy applied on Switch Engine',
                  causes: [
                    'Global `enable policy` is disabled, or RADIUS `Filter-ID` string does not match the exact `policy profile` name.'
                  ],
                  resolution: [
                    'Run `show netlogin session` and `show policy state` to check whether the profile applied and inspect RADIUS attribute return values.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Extreme Policy simplify large-scale NAC deployments compared to traditional per-port static ACLs?',
                  a: 'Instead of maintaining massive interface ACLs or parsing complex dACLs on every port, engineers pre-define reusable Policy Profiles (combining VLAN, QoS, and micro-segmentation rules) across the switch fleet and let RADIUS/XIQ assign the matching profile dynamically upon 802.1X/MAC login.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Inspect NetLogin Multi-Auth & Policy Profile Mapping',
                objectives: ['Configure a Policy Profile', 'Verify NetLogin port authentication order'],
                steps: [
                  'Create Policy Profile 10 (`CORP_USER`) with PVID 100 and enable `policy`.',
                  'Enable `netlogin dot1x mac` on edge ports and inspect `show netlogin`.'
                ]
              },
              references: [
                { label: 'Switch Engine Policy & NetLogin Configuration Guide', url: 'https://www.extremenetworks.com/support/documentation/switch-engine' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'extreme-fabric-engine-spb',
      name: 'Fabric Engine (VOSS) & Shortest Path Bridging (SPB)',
      icon: '🕸️',
      summary: 'IEEE 802.1aq Shortest Path Bridging (SPB), single IS-IS control plane, MAC-in-MAC 802.1ah, I-SID L2/L3 VSNs, and Fabric Connect vs. EVPN-VXLAN.',
      subcategories: [
        {
          id: 'spb-isis-control-plane',
          name: 'SPB (IEEE 802.1aq) & IS-IS Control Plane',
          summary: 'Replace STP, OSPF, PIM, and BGP inside the campus core with one unified IS-IS shortest-path link-state fabric.',
          topics: [
            {
              id: 'fabric-engine-spb-isis',
              title: 'Fabric Engine: Shortest Path Bridging (SPB 802.1aq) & IS-IS Control Plane',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['Fabric-Engine', 'VOSS', 'SPB', '802.1aq', 'IS-IS', 'MAC-in-MAC', 'B-VLAN'],
              overview: 'Extreme **Fabric Connect**—running on **Fabric Engine** (formerly VOSS)—implements **IEEE 802.1aq Shortest Path Bridging (SPB)** combined with **IEEE 802.1ah Provider Backbone Bridging (MAC-in-MAC)**. Its defining architectural advantage is radical simplicity: instead of stacking STP + OSPF + PIM + BGP + MPLS/VXLAN just to deliver L2, L3, and Multicast services, SPB uses **one single IS-IS control plane** across the entire fabric.',
              keyConcepts: [
                {
                  term: 'Single IS-IS Link-State Control Plane',
                  detail: 'IS-IS runs directly over Layer 2 Ethernet (no underlay IP addressing needed between fabric nodes!). IS-IS computes deterministic symmetric shortest-path trees (ECMP up to 16 paths) between every Backbone Edge Bridge (BEB) and Backbone Core Bridge (BCB).'
                },
                {
                  term: 'MAC-in-MAC (802.1ah) Encapsulation',
                  detail: 'Ingress BEBs wrap customer Ethernet frames inside an outer header containing **B-MAC** (Backbone Source/Dest MAC identifying the edge switches), **B-VLAN** (Backbone VLAN—typically two odd/even B-VLANs like 4051/4052 for ECMP tie-breaking), and a 24-bit **I-SID** (Service Identifier). Core BCB switches ONLY learn B-MACs—zero customer MACs ever pollute the core!'
                },
                {
                  term: 'Reverse Path Forwarding Check (RPFC) & Zero STP',
                  detail: 'Because IS-IS builds loop-free shortest-path trees per B-VLAN and ASICs enforce hardware RPFC on B-MAC ingress ports, SPB cannot loop—eliminating Spanning Tree across all fabric inter-switch links (`NNI` ports).'
                },
                {
                  term: 'NNI vs. UNI Ports',
                  detail: '**NNI (Network-to-Network Interface)** connects SPB fabric switches running IS-IS. **UNI (User-to-Network Interface)** connects endpoints, servers, or non-SPB access switches where customer frames enter/exit an I-SID.'
                }
              ],
              architectureDetails: [
                'Notice the crucial operational difference from IP fabrics: SPB core links (`NNI`) need **ZERO IP addresses**—IS-IS runs natively at Layer 2 using Ethernet multicast frames and B-MAC System IDs (`sys-id`), making new switch insertion virtually plug-and-play.',
                'Always configure TWO Backbone VLANs (e.g., B-VLAN `4051` Primary and `4052` Secondary) with distinct Equal-Cost Tree (ECT) algorithms so IS-IS hashes odd/even I-SIDs across redundant paths simultaneously for active-active fabric load balancing.'
              ],
              cliConfigs: [
                {
                  title: 'Fabric Engine (VOSS): Enable SPB, IS-IS, B-VLANs & NNI Links',
                  platform: 'Extreme Fabric Engine 9.0 / 9.1',
                  code: `configure terminal
spbm
spbm ethertype 0x8100

# Create Primary & Secondary B-VLANs
vlan create 4051 type spbm-bvlan
vlan create 4052 type spbm-bvlan

# Configure IS-IS SPBM Instance
router isis
  spbm 1
  spbm 1 b-vid 4051,4052 primary 4051
  spbm 1 nick-name 1.00.11
  manual-area 49.0001
  sys-name BEB-CORE-01
  exit
router isis enable

# Configure NNI Fabric Uplink Port
interface GigabitEthernet 1/49
  isis
  isis spbm 1
  isis enable
  no shutdown
exit

# Verification:
# show isis adjacencies
# show isis spbm b-mac
# show isis spbm unicast-fib`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'IS-IS SPB adjacency stays `INIT` or fails to form on an NNI link',
                  causes: [
                    'Mismatched `manual-area` (e.g., `49.0001` vs `49.0002`), mismatched B-VLAN IDs (`4051,4052`), or duplicate `spbm 1 nick-name` / `system-id`.',
                    'MTU mismatch or jumbo frames not permitted across an intermediate transport circuit (MAC-in-MAC adds 22–26 bytes).'
                  ],
                  resolution: [
                    'Run `show isis adjacencies` and `show isis interface` to inspect L1 hello timers and area IDs.',
                    'Verify `show isis spbm` confirms identical `b-vid` list and unique `nick-name` on every fabric node.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Shortest Path Bridging (SPB 802.1aq) prevent Layer 2 loops without running Spanning Tree Protocol?',
                  a: 'SPB replaces Spanning Tree with an IS-IS link-state control plane. Every switch knows the full fabric topology and computes deterministic shortest-path forwarding trees per B-MAC and B-VLAN, enforcing a hardware Reverse Path Forwarding Check (RPFC) on every ingress NNI frame. If a frame arrives from a B-MAC on an interface that does not match the shortest path back to that B-MAC, it is dropped instantly—making loops mathematically impossible while utilizing 100% of redundant links via ECMP.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why does Extreme Fabric Engine configure two B-VLANs (e.g., 4051 and 4052) in SPBM?',
                  a: 'Each B-VLAN uses a different IS-IS Equal-Cost Tree (ECT) tie-breaking algorithm across symmetric equal-cost paths. Assigning odd I-SIDs to the Primary B-VLAN and even I-SIDs to the Secondary B-VLAN spreads traffic cleanly across all redundant core/spine paths without manual STP root tuning.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Bring Up a 3-Node SPB Fabric Core & Inspect IS-IS B-MAC Tables',
                objectives: ['Configure SPBM with dual B-VLANs', 'Verify zero-IP NNI adjacency and B-MAC FIB'],
                steps: [
                  'Configure `spbm`, B-VLANs `4051,4052`, and unique `nick-name` values on 3 Fabric Engine nodes.',
                  'Enable `isis spbm 1` on NNI ports and confirm `show isis adjacencies` is `UP` with Level 1.',
                  'Inspect `show isis spbm unicast-fib` to confirm every node\'s System-ID B-MAC is reachable via shortest-path ECMP.'
                ]
              },
              references: [
                { label: 'Extreme Fabric Engine SPB Configuration Guide', url: 'https://www.extremenetworks.com/support/documentation/fabric-engine' }
              ]
            }
          ]
        },
        {
          id: 'spb-isid-vsn-vs-vxlan',
          name: 'I-SID Services (L2/L3 VSNs) & Fabric Connect vs. EVPN-VXLAN',
          summary: 'Provision edge-only L2 VSNs, L3 VSNs, Fabric Attach, and compare SPB directly against BGP EVPN-VXLAN.',
          topics: [
            {
              id: 'fabric-isid-l2-l3-vsn-comparison',
              title: 'I-SID L2/L3 VSNs, Fabric Attach & Fabric Connect vs. EVPN-VXLAN',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['I-SID', 'L2-VSN', 'L3-VSN', 'Fabric-Attach', 'SPB-vs-VXLAN', 'Stealth-Networking'],
              overview: 'Once the SPB IS-IS underlay is up, **service provisioning happens strictly at the network edge (BEB switches)**—core BCB switches are never touched when adding VLANs, VRFs, or multicast streams. Services are identified by a 24-bit **I-SID (0–16,777,215)** supporting **L2 VSNs** (stretched L2 domains), **L3 VSNs** (multi-tenant VRF routing over IS-IS), and **IP Multicast over SPB** without PIM.',
              keyConcepts: [
                {
                  term: 'L2 VSN (C-VLAN to I-SID Mapping)',
                  detail: 'Maps a local VLAN (e.g., VLAN 100) at edge BEBs to a global I-SID (e.g., `10100`). Because core switches only inspect outer B-MAC/B-VLAN headers, tenant VLAN IDs can even differ across sites while bridging over the same I-SID—and topology is invisible to traceroute ("stealth networking").'
                },
                {
                  term: 'L3 VSN (VRF to I-SID Mapping)',
                  detail: 'Maps an IP VRF (`ip vrf CORP`) to an L3 I-SID (`isid 50001`), redistributing local/OSPF/BGP routes directly into IS-IS TLVs. Eliminates iBGP route reflectors, Route Distinguishers, and MPLS LDP inside the campus fabric.'
                },
                {
                  term: 'IP Multicast over SPB (No PIM Required)',
                  detail: 'IGMP snooping at edge BEBs advertises `(S,G)` interest via IS-IS directly into a dynamically derived multicast B-MAC/I-SID—delivering sub-second multicast trees (ideal for CCTV video surveillance and hospital imaging) without configuring PIM-SM or Rendezvous Points.'
                },
                {
                  term: 'Fabric Attach (FA) Zero-Touch Edge',
                  detail: 'Switch Engine edge switches, Extreme APs, and IP cameras advertise VLAN/I-SID bindings over **LLDP Fabric Attach** TLVs to an upstream Fabric Engine BEB—automatically creating VLANs and mapping them to the right I-SID on the fly.'
                }
              ],
              architectureDetails: [
                'Senior Architects love Fabric Connect in Healthcare, Higher-Ed, Utilities, and Distributed Campuses because troubleshooting an outage requires checking ONE protocol (IS-IS) rather than correlating OSPF underlay + BGP EVPN overlay + PIM multicast + STP edge.',
                'Conversely, Hyperscale Data Centers and Multi-Vendor Cloud interconnects generally standardize on **BGP EVPN-VXLAN** because Arista, Cisco, and Juniper all interoperate natively with EVPN-VXLAN, whereas SPB is largely single-vendor (Extreme) in enterprise deployments today.'
              ],
              comparisonTable: {
                title: 'Extreme Fabric Connect (SPB 802.1aq) vs. BGP EVPN-VXLAN',
                headers: ['Architectural Factor', 'Extreme Fabric Connect (SPB 802.1aq)', 'BGP EVPN-VXLAN (RFC 7432 / 8365)'],
                rows: [
                  ['Control Plane Stack', 'Single protocol: IS-IS only (handles L2, L3, and Multicast)', 'Multi-protocol: IGP or eBGP Underlay + MP-BGP EVPN Overlay (+ PIM if multicast underlay)'],
                  ['Data Plane Encapsulation', 'IEEE 802.1ah MAC-in-MAC (22B overhead, B-MAC/B-VLAN/I-SID)', 'IP/UDP/VXLAN (50B overhead, outer IP + UDP 4789 + 24-bit VNI)'],
                  ['Underlay IP Addressing', 'Zero IP addresses needed on core NNI fabric links', 'Requires /30 or /31 P2P IPs (or RFC 5549 IPv6 link-local) + Loopback VTEPs'],
                  ['Multicast Routing', 'Native inside IS-IS (no PIM, no RP needed)', 'PIM-SM Anycast RP underlay or Ingress Replication (Type-3 IMET)'],
                  ['Multi-Vendor Ecosystem', 'Mostly Extreme Networks (Fabric Engine)', 'Universal multi-vendor standard (Cisco, Arista, Juniper, Dell, SONiC)'],
                  ['Core Visibility / Security', 'Stealth core: zero tenant IPs/MACs in core; invisible to L3 traceroute', 'Underlay IP core visible unless strict CoPP/ACLs applied'],
                  ['Best 2026–2027 Fit', 'Campuses, Hospitals, Manufacturing, Airports, Operational Simplicity', 'Multi-Vendor Data Centers, Leaf-Spine Cloud Pods, AI/GPU Clusters']
                ]
              },
              cliConfigs: [
                {
                  title: 'Fabric Engine: Provision Edge L2 VSN, L3 VSN & Fabric Attach',
                  platform: 'Extreme Fabric Engine 9.0 / 9.1',
                  code: `# 1. L2 VSN (Map local VLAN 100 to global I-SID 10100 at edge BEB only)
vlan create 100 type port-mstprstp 0
vlan i-sid 100 10100
vlan members add 100 1/10

# 2. L3 VSN (Multi-tenant VRF routing over IS-IS)
ip vrf CORP-PROD
router vrf CORP-PROD
  ipvpn
  i-sid 50001
  isis redistribute direct
  isis redistribute direct enable
  ipvpn enable
exit
router isis
  redistribute direct vrf CORP-PROD
exit

# Enable Fabric Attach on access uplink port
interface GigabitEthernet 1/10
  fa
  fa message-authentication
exit

# Verification:
# show vlan i-sid
# show isis spbm i-sid all
# show ip route vrf CORP-PROD
# show fa elements`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Hosts on VLAN 100 at BEB-1 cannot reach VLAN 100 at BEB-2 over SPB',
                  causes: [
                    'Mismatched I-SID between BEB-1 (`10100`) and BEB-2 (`10200`) even though both used VLAN 100.',
                    'I-SID not advertised in IS-IS because the VLAN has zero active up ports on BEB-2.'
                  ],
                  resolution: [
                    'Run `show isis spbm i-sid all` on both BEBs to confirm both switches advertise the identical I-SID (`10100`) and check `show vlan members 100`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Compare Extreme Fabric Connect (SPB) with BGP EVPN-VXLAN. When would you recommend each to a CIO or VP of Infrastructure?',
                  a: 'Recommend **Fabric Connect (SPB)** for enterprise campuses, hospitals, utilities, and distributed branches that prioritize operational simplicity, rapid sub-second convergence, native multicast without PIM, and zero-IP core stealth security using a single IS-IS protocol. Recommend **BGP EVPN-VXLAN** for multi-vendor data centers, cloud-native pods, and high-scale Leaf-Spine fabrics where multi-vendor interoperability (Arista/Cisco/Juniper), large BGP policy control, and native ECMP IP routing tools are mandatory.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What is Fabric Attach (FA) in an Extreme campus network, and how does it streamline edge switch/AP provisioning?',
                  a: 'Fabric Attach uses LLDP TLVs between an edge device (Switch Engine switch, Wi-Fi AP, or camera) and an upstream Fabric Engine BEB. When an authenticated user or AP triggers a VLAN/I-SID requirement at the edge, FA automatically signals the BEB to attach that VLAN to the corresponding I-SID across the SPB fabric—avoiding manual trunk/VLAN edits on distribution switches.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Provision Edge L2 VSN & L3 VSN Across Two Fabric Engine BEBs',
                objectives: ['Verify VLAN-to-I-SID independence', 'Verify VRF route exchange via IS-IS without BGP'],
                steps: [
                  'Map VLAN 100 on BEB-1 and VLAN 200 on BEB-2 to the SAME I-SID `10999` and verify L2 reachability.',
                  'Configure `ip vrf CORP-PROD` with `i-sid 50001` on both BEBs and inspect `show ip route vrf CORP-PROD` to confirm IS-IS L3 VSN route injection.'
                ]
              },
              references: [
                { label: 'Extreme Fabric Connect & L2/L3 VSN Design Guide', url: 'https://www.extremenetworks.com/support/documentation/fabric-engine' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'extreme-xiq-ztna-ops',
      name: 'ExtremeCloud IQ (XIQ), Universal ZTNA & Troubleshooting',
      icon: '☁️',
      summary: 'Cloud-native management, CoPilot AIOps, Cloud NAC, ExtremeCloud Universal ZTNA, and Senior operational troubleshooting.',
      subcategories: [
        {
          id: 'xiq-copilot-nac-ztna',
          name: 'ExtremeCloud IQ, Cloud NAC & Universal ZTNA',
          summary: 'Manage wired, wireless, and remote identity-driven access from one unified cloud control plane.',
          topics: [
            {
              id: 'extreme-xiq-cloud-nac-ztna',
              title: 'ExtremeCloud IQ (XIQ), CoPilot AIOps, Cloud NAC & Universal ZTNA',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['ExtremeCloud-IQ', 'XIQ', 'CoPilot', 'Cloud-NAC', 'Universal-ZTNA', 'Instant-Secure-Port'],
              overview: '**ExtremeCloud IQ (XIQ)** is Extreme\'s 4th-generation microservices cloud management platform unifying Switch Engine, Fabric Engine, Extreme Wi-Fi 6E/7 APs, and Cloud NAC. In 2026-2027 architectures, **ExtremeCloud Universal ZTNA** unifies Cloud NAC (wired/wireless campus access) and ZTNA (remote/hybrid application access) into a single identity-and-device-posture policy engine with **CoPilot** AIOps anomaly detection.',
              keyConcepts: [
                {
                  term: 'XIQ Cloud Onboarding (CAPWAP / IQAgent)',
                  detail: 'Extreme switches (running IQAgent on Switch Engine / Fabric Engine) and APs connect outbound over HTTPS/TLS (`TCP 443`) or CAPWAP (`UDP 12222/12223` / TCP fallback) to ExtremeCloud IQ regional data centers (hosted across AWS/GCP/Azure or on-prem XIQ Controller).'
                },
                {
                  term: 'XIQ CoPilot (Explainable AIOps)',
                  detail: 'Continuously baselines Wi-Fi RF health, PoE power anomalies, uplink saturation, DHCP/DNS latency, and DFS radar events across all sites, presenting high-confidence anomalies with root-cause evidence rather than noisy threshold alerts.'
                },
                {
                  term: 'XIQ Cloud NAC vs. On-Prem ExtremeControl',
                  detail: 'Cloud NAC eliminates on-prem RADIUS appliance scaling for distributed sites using cloud-hosted RADIUS (or RadSec TLS over TCP 2083) integrated with Entra ID / Okta / Google Workspace; ExtremeControl remains available for air-gapped or deep multi-vendor campuses.'
                },
                {
                  term: 'ExtremeCloud Universal ZTNA & Instant Secure Port',
                  detail: 'Applies identical user+device posture policies whether an employee connects remotely via ZTNA agent or plugs into a Switch Engine (32.7.1+) / Fabric Engine (9.0.2+) switch port. **Instant Secure Port** automates zero-touch switch port 802.1X/ZTNA provisioning directly from XIQ without manual CLI templates.'
                }
              ],
              architectureDetails: [
                'Always check **RadSec (RADIUS over TLS, TCP 2083)** when integrating Switch Engine or Fabric Engine switches with XIQ Cloud NAC—RadSec eliminates legacy UDP 1812/1813 NAT traversal issues and encrypts all RADIUS attributes across the WAN.',
                'Universal ZTNA enforces least-privilege application access (per-app micro-tunnels for remote users + identity-mapped VLAN/Policy/I-SID assignment on campus ports) under one unified policy table in XIQ.'
              ],
              cliConfigs: [
                {
                  title: 'Verify XIQ IQAgent Cloud Connectivity on Switch Engine & Fabric Engine',
                  platform: 'Switch Engine 32.7+ / Fabric Engine 9.0+',
                  code: `# Switch Engine (EXOS) IQAgent Diagnostics:
show iqagent
show process iqagent
configure iqagent server-address <xiq-redirector-or-cloud>
enable iqagent

# Fabric Engine (VOSS) IQAgent Diagnostics:
show application iqagent
show virtual-service status`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Switch shows Offline / Onboarding Failed in ExtremeCloud IQ',
                  causes: [
                    'Outdated clock/NTP causing TLS certificate rejection against XIQ cloud.',
                    'Firewall blocks outbound TCP 443 (`iqagent` / redirector) or DNS fails on `VR-Mgmt` / `VR-Default`.',
                    'Switch serial number was not claimed or assigned to the correct XIQ Location/Network Policy.'
                  ],
                  resolution: [
                    'Verify `show ntp` / `show time` and test DNS resolution (`nslookup hac.extremecloudiq.com`) from the active VR.',
                    'Run `show iqagent` to read the exact state (`CONNECTED_TO_CLOUD` vs `CONNECTION_ERROR`) and TLS error message.'
                  ]
                },
                {
                  symptom: 'Fabric Attach or Universal ZTNA Instant Secure Port fails to assign dynamic I-SID / Policy',
                  causes: [
                    'Switch OS version is older than baseline Switch Engine 32.7.1 or Fabric Engine 9.0.2.',
                    'LLDP / Fabric Attach is disabled on the uplink trunk or RadSec TCP 2083 is blocked.'
                  ],
                  resolution: [
                    'Verify OS version (`show version` / `show sys-info`), confirm `show fa elements` sees the upstream BEB, and validate RadSec/RADIUS connectivity in XIQ.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does ExtremeCloud Universal ZTNA unify campus NAC and remote ZTNA, and what switch OS versions are required?',
                  a: 'Universal ZTNA eliminates split policy management between on-campus 802.1X NAC (Switch/Fabric ports + Wi-Fi) and off-campus VPN/ZTNA. One unified identity and device-posture policy in ExtremeCloud IQ governs access both remotely and on-prem via Instant Secure Port + Cloud NAC/RadSec. Native support requires **Switch Engine 32.7.1+** or **Fabric Engine 9.0.2+**.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why is RadSec (TCP 2083) strongly preferred over classic UDP RADIUS when authenticating campus switches against XIQ Cloud NAC?',
                  a: 'Traditional UDP 1812/1813 RADIUS transmits attributes using weak MD5/shared-secret hashing and struggles with NAT timeouts and fragmented EAP-TLS certificates across WAN firewalls. RadSec encapsulates RADIUS inside an encrypted, stateful TLS tunnel (TCP 2083), surviving enterprise NAT/firewalls reliably and securing identity traffic end-to-end.',
                  difficulty: 'Senior'
                },
                {
                  q: 'An enterprise is migrating a hospital campus from legacy STP + OSPF switches to Extreme Fabric Engine with XIQ. Walk through your phased zero-downtime migration plan.',
                  a: '1) Upgrade Universal Hardware core/distribution switches to Fabric Engine 9.0+ and establish the IS-IS SPBM core (`B-VLANs 4051/4052`) in parallel with existing core; 2) Keep edge switches on Switch Engine 32.7+ enabled with Fabric Attach (FA) so they auto-map VLANs to core I-SIDs via LLDP; 3) Cut over gateways subnet-by-subnet to Fabric Engine L3 VSNs (`VRF + I-SID`) with VRRP/Anycast migration; 4) Onboard to XIQ CoPilot & Universal ZTNA for continuous telemetry and automated NAC.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Validate IQAgent, RadSec Readiness & CoPilot Fault Triage',
                objectives: ['Audit `show iqagent` states', 'Verify Universal ZTNA OS prerequisites'],
                steps: [
                  'Check `show iqagent` and `show ntp` on a lab Switch Engine / Fabric Engine switch.',
                  'Verify `VR-Default` vs `VR-Mgmt` outbound DNS and TCP 443 / TCP 2083 firewall rules.',
                  'Map out an Instant Secure Port policy mapping Entra ID groups to Switch Engine Policy Profiles and Fabric Engine I-SIDs.'
                ]
              },
              references: [
                { label: 'ExtremeCloud IQ (XIQ) Administration & CoPilot Guide', url: 'https://www.extremenetworks.com/support/documentation/extremecloud-iq' },
                { label: 'ExtremeCloud Universal ZTNA Documentation Portal', url: 'https://www.extremenetworks.com/support/documentation/switch-engine-32-7-1' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
