window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'aruba',
  name: 'HPE Aruba Networking',
  shortCode: 'ARUBA',
  icon: '🟠',
  accentColor: '#ff8300',
  tagline: 'AOS-CX VSX/VSF, AOS-10 & AOS-8 Wireless, Aruba Central, AirWave & ClearPass NAC',
  versionFocus: 'AOS-CX 10.15 · AOS-10 / AOS-8.12 · ClearPass 6.12 · Aruba Central (2026–2027)',
  estimatedHours: 46,
  officialDocs: [
    {
      label: 'HPE Aruba Networking TechDocs Portal',
      url: 'https://arubanetworking.hpe.com/techdocs/'
    },
    {
      label: 'AOS-CX 10.15 Switch Software Documentation',
      url: 'https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf'
    },
    {
      label: 'AOS-10 Wireless & Gateway Documentation',
      url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/'
    },
    {
      label: 'ClearPass Policy Manager 6.12 Documentation',
      url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
    },
    {
      label: 'ArubaOS 8.x & Mobility Conductor Portal',
      url: 'https://www.arubanetworks.com/techdocs/'
    }
  ],
  categories: [
    // =========================================================================
    // CATEGORY 1: ARUBA SWITCHING (AOS-CX)
    // =========================================================================
    {
      id: 'aruba-switching',
      name: 'Aruba Switching (AOS-CX)',
      icon: '🔀',
      summary: 'Database-driven AOS-CX OS internals, NAE telemetry, VSX active-active core/aggregation vs VSF stacking, campus L2 resiliency, and Dynamic Segmentation (UBT).',
      subcategories: [
        {
          id: 'aos-cx-platform',
          name: 'AOS-CX Architecture & Automation',
          summary: 'OVSDB state architecture, REST API-first automation, Network Analytics Engine (NAE), checkpoints, and NetEdit.',
          topics: [
            {
              id: 'aos-cx-architecture-nae',
              title: 'AOS-CX Architecture, REST API-First OS, NAE, Checkpoints & NetEdit',
              level: 'Principal',
              studyTime: '3.5h',
              tags: ['AOS-CX', 'OVSDB', 'REST-API', 'NAE', 'Checkpoints', 'NetEdit', '10.15'],
              overview: 'Unlike legacy monolithic switch OSes (including legacy ArubaOS-Switch / ProCurve), HPE Aruba Networking AOS-CX (6000/6100/6200/6300/6400/8100/83xx/8400/9300/10000) is a cloud-native, microservices-based Linux OS built around an in-memory central state database (OVSDB). Every CLI command, Web UI action, REST API call, and Python NAE agent reads and writes the exact same database schema, eliminating configuration drift and enabling deterministic checkpoints, streaming analytics, and zero-touch NetEdit orchestration.',
              keyConcepts: [
                {
                  term: 'OVSDB (Central State Database)',
                  detail: 'Open vSwitch Database acts as the single source of truth for all operational and configuration state. Daemons (routing, LACP, VSX, port-access) subscribe to specific tables and columns rather than passing brittle IPC messages between processes.'
                },
                {
                  term: 'REST API-First Design',
                  detail: 'The AOS-CX REST API (v10.09+ / v10.15) is auto-generated directly from the OVSDB schema. 100% of switch features available in CLI are exposed via HTTPS REST endpoints (/rest/v10.15/system/...), enabling idempotent PUT/PATCH automation with Python (pyaoscx) or Ansible.'
                },
                {
                  term: 'NAE (Network Analytics Engine)',
                  detail: 'An embedded Python 3 monitoring framework running directly on the switch control plane alongside a local Time-Series Database (TSDB). NAE agents watch OVSDB state changes, trigger alerts, execute diagnostic CLI commands on anomaly detection, and visualize historical root-cause timelines.'
                },
                {
                  term: 'Checkpoints & Auto-Rollback',
                  detail: 'Because configuration and state are structured database snapshots, AOS-CX stores named checkpoints (startup-config + custom JSON snapshots). Running `checkpoint auto <minutes>` automatically reverts a risky remote change if the engineer does not confirm before the timer expires.'
                },
                {
                  term: 'Aruba NetEdit',
                  detail: 'On-prem OVA orchestration tool for AOS-CX fleets that performs network-wide config editing, pre/post change validation (checking VLAN/STP/VSX consistency), automated deployment plans, and hardware/topology visualization without replacing local CLI muscle memory.'
                }
              ],
              architectureDetails: [
                'Microservices Isolation: Control-plane daemons (bgpd, ospfd, lldpd, port-accessd) run as isolated Linux processes communicating solely via OVSDB. A single daemon crash restarts cleanly and re-hydrates state from OVSDB without rebooting the switch or dropping ASIC forwarding.',
                'CLI = REST Client: Under the hood, the vtysh/AOS-CX CLI translates interactive commands into OVSDB transactions. Note that AOS-CX uses `no routing` for Layer 2 switchports (83xx/6300/6400 default to L3 routed ports on some models or L2 depending on platform—always verify `show interface` / `routing` state!).',
                'NAE Workflow: Script (Python code defining OVSDB URIs, monitors, thresholds, and actions) -> Agent (instantiated script with customer-specific parameters like interface names or BGP peer IPs). NAE runs in a resource-sandboxed container so a buggy script cannot starve control-plane CPU.',
                'Checkpoint Internals: Checkpoints capture full JSON OVSDB configuration state. `checkpoint diff <cp1> <cp2>` displays exact line-by-line delta before rollback. Unlike Cisco `configure replace` edge cases with certain interface commands, OVSDB diffing deterministically computes minimal delta transactions.',
                'AOS-CX 10.14/10.15 Operational Lifecycle: HPE separates Long-Supported Releases (LSR) for conservative campus stability from Short-Supported Releases (SSR) for bleeding-edge features (e.g., enhanced EVPN/VXLAN, 100G/400G optics, UBT scale, and Central integration).'
              ],
              cliConfigs: [
                {
                  title: 'Checkpoints, Auto-Rollback & Diff Workflow',
                  platform: 'AOS-CX 10.15',
                  code: `! Save a pre-change checkpoint before modifying core routing or VSX
switch# checkpoint PRE_MAINT_2026
switch# show checkpoint

! Enable safety net: auto-rollback in 10 minutes if locked out
switch# checkpoint auto 10
switch(config)# interface vlan 100
switch(config-if-vlan)# ip address 10.100.0.1/24
switch(config-if-vlan)# exit

! Compare running-config against checkpoint before confirming
switch# checkpoint diff PRE_MAINT_2026 running-config

! Confirm change to cancel auto-rollback timer (or let timer expire to revert)
switch# checkpoint auto confirm
switch# write memory`
                },
                {
                  title: 'REST API Enablement & NAE Inspection',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  https-server vrf default
  https-server rest access-mode read-write
  ! Optional: enable SSH & NetEdit discovery via LLDP
  ssh server vrf default
  lldp
exit

! Verify NAE scripts, active agents, and time-series alerts
show nae-script
show nae-agent
show nae-agent <agent-name> status
show system resource-utilization`
                },
                {
                  title: 'REST API Call via curl (Querying Interfaces & Creating VLAN)',
                  platform: 'Bash / REST v10.15',
                  code: `# Authenticate and store session cookie
curl -k -c cookies.txt -X POST \\
  "https://10.10.1.10/rest/v10.15/login" \\
  -d "username=admin&password=StrongPassword!"

# Fetch all VLANs at depth=2
curl -k -b cookies.txt -X GET \\
  "https://10.10.1.10/rest/v10.15/system/vlans?depth=2"

# Logout cleanly to free REST session slots
curl -k -b cookies.txt -X POST "https://10.10.1.10/rest/v10.15/logout"`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'REST API / NetEdit returns 401/403 or connection refused on AOS-CX switch',
                  causes: [
                    'HTTPS server is only bound to `mgmt` VRF while NetEdit/script connects over `default` (in-band) VRF.',
                    'REST access-mode is set to `read-only` (default on hardened templates) instead of `read-write`.',
                    'Concurrent HTTPS/REST session limit reached because automation scripts did not call `/logout`.'
                  ],
                  resolution: [
                    'Run `show https-server` and configure `https-server vrf default` or `https-server vrf mgmt` matching the management path.',
                    'Set `https-server rest access-mode read-write` when pushing configs via NetEdit/Ansible.',
                    'Verify active sessions with `show user-sessions` and ensure scripts always execute `/rest/v10.15/logout` in a `finally` block.'
                  ]
                },
                {
                  symptom: 'NAE Agent enters Error/Disabled state or stops graphing telemetry',
                  causes: [
                    'Monitored OVSDB URI or column name changed between AOS-CX major releases.',
                    'NAE memory/CPU sandbox limit exceeded due to overly broad wildcard polling (`depth` too high on large BGP/MAC tables).'
                  ],
                  resolution: [
                    'Inspect `show nae-agent <name> details` and `show events -d hpe-nae` for exact Python traceback.',
                    'Update the NAE script from HPE Aruba Solution Exchange / GitHub matching the installed AOS-CX version.',
                    'Scope OVSDB monitors strictly to required keys instead of polling entire tables.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does AOS-CX differ architecturally from legacy IOS or ProCurve/AOS-Switch, and why does that matter in production?',
                  a: 'AOS-CX is built around an in-memory OVSDB database where every process (CLI, REST, routing, NAE) reads/writes structured schema state. This gives three production wins: (1) process crash isolation without rebooting the box, (2) 100% parity between CLI and REST APIs (auto-generated from OVSDB), and (3) deterministic configuration checkpoints with built-in time-series monitoring via NAE.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do you safely execute a risky BGP or management-VLAN change on a remote AOS-CX core switch 500 km away?',
                  a: 'First create a named baseline with `checkpoint PRE_CHANGE`. Then arm `checkpoint auto 10` before applying the change. If the change breaks SSH/routing reachability, AOS-CX automatically rolls back the entire OVSDB configuration state when the 10-minute timer expires. Once verified, run `checkpoint auto confirm` and `write memory`.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Explain the difference between an NAE Script and an NAE Agent, and give a real troubleshooting use case.',
                  a: 'An NAE Script is the reusable Python code defining what OVSDB URIs to watch, threshold conditions, and automated actions. An NAE Agent is a running instance of that script bound to specific parameters (e.g., interface 1/1/48 or OSPF area 0). Use case: an NAE agent monitors transceiver DOM RX power and CRC errors simultaneously—when RX drops below -12 dBm and CRCs spike, it automatically captures `show tech` / interface counters and pushes an alert before the link flaps.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Safe Change Control with Checkpoints & NAE Anomaly Monitoring',
                objectives: [
                  'Create and verify named OVSDB checkpoints and test `checkpoint auto` rollback.',
                  'Enable REST API read-write access on the appropriate VRF and query OVSDB via curl/Postman.',
                  'Deploy and inspect a built-in NAE agent for interface health / system resource monitoring.'
                ],
                steps: [
                  'Create a baseline checkpoint (`checkpoint BASELINE_LAB`) and inspect `show checkpoint`.',
                  'Arm `checkpoint auto 2`, shut down a loopback or test SVI, verify `show checkpoint` shows pending auto-rollback, and wait 2 minutes to observe automatic restoration.',
                  'Enable `https-server vrf mgmt` and `https-server rest access-mode read-write`, then authenticate to `/rest/v10.15/login` and GET `/rest/v10.15/system/interfaces`.',
                  'Deploy a System Resource or Interface Health NAE agent in the Web UI and inspect its status via `show nae-agent`.'
                ]
              },
              references: [
                {
                  label: 'AOS-CX 10.15 Fundamentals & Checkpoints Guide',
                  url: 'https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf'
                },
                {
                  label: 'Aruba Network Analytics Engine (NAE) & REST API Docs',
                  url: 'https://arubanetworking.hpe.com/techdocs/'
                }
              ]
            }
          ]
        },
        {
          id: 'vsx-vsf-resiliency',
          name: 'High Availability: VSX vs VSF',
          summary: 'Active-active dual control plane VSX architecture (ISL, Keepalive, Active Gateway, MC-LAG) vs single control plane VSF stacking and Cisco vPC/StackWise comparison.',
          topics: [
            {
              id: 'aruba-vsx-vs-vsf',
              title: 'Aruba VSX vs VSF & Comparison with Cisco vPC / StackWise',
              level: 'Principal',
              studyTime: '4h',
              tags: ['VSX', 'VSF', 'MC-LAG', 'ISL', 'Keepalive', 'Active-Gateway', 'vPC', 'StackWise'],
              overview: 'Selecting the right high-availability topology is one of the highest-impact design decisions in an Aruba campus or data center. Aruba provides two fundamentally distinct clustering technologies on AOS-CX: VSF (Virtual Switching Framework) for access-layer single-control-plane stacking (6200/6300), and VSX (Virtual Switching Extension) for core, aggregation, and data center dual-control-plane active-active resiliency (6400/8100/8325/8360/8400/10000).',
              keyConcepts: [
                {
                  term: 'VSX (Virtual Switching Extension)',
                  detail: 'A 2-node active-active high availability architecture with TWO independent control planes (OVSDB instances) and a synchronized data/forwarding state. Supports true hitless live software upgrades (`vsx update-software`) and eliminates single-control-plane split-brain risk.'
                },
                {
                  term: 'ISL (Inter-Switch Link)',
                  detail: 'A high-bandwidth LACP LAG connecting the two VSX peers (typically 2x 25G/40G/100G ports). Carries control-plane state synchronization (MAC, ARP/ND, IGMP, LACP system-ID), peer-keepalive fallback, and transit traffic for orphaned/single-homed endpoints.'
                },
                {
                  term: 'VSX Keepalive',
                  detail: 'Dedicated out-of-band UDP heartbeat (ideally via the OOB `mgmt` VRF or dedicated routed L3 link) used solely for split-brain detection. If the ISL fails while Keepalive stays up, the Secondary peer shuts down its MC-LAG interfaces (`vsx-shutdown`) to prevent duplicate forwarding.'
                },
                {
                  term: 'Active Gateway (Anycast L3 SVI)',
                  detail: 'Allows both VSX peers to actively route packets for the exact same default gateway IP and virtual MAC (`active-gateway ip` + `active-gateway mac`) simultaneously—replacing HSRP/VRRP active/standby bottlenecks with true dual active-active L3 routing.'
                },
                {
                  term: 'VSF (Virtual Switching Framework)',
                  detail: 'Front-plane stacking technology on Aruba 6200/6300 switches combining up to 8 (6200) or 10 (6300) physical switches into ONE logical switch with a single unified control plane (Conductor + Standby + Members). Simpler to manage at the access edge, but upgrades cause a stack-wide control reboot unless using standby/hitless features.'
                }
              ],
              architectureDetails: [
                'VSX Failure Matrix (Critical Interview Topic): (1) ISL Down + Keepalive UP -> Secondary detects peer is alive via Keepalive, isolates itself by bringing down all MC-LAG ports (not physical non-MC-LAG L3 uplinks unless configured) so Primary handles 100% traffic cleanly. (2) Keepalive Down + ISL UP -> Normal forwarding continues, warning raised ("Keepalive-Failed"). (3) Primary Switch Crashes -> Both ISL and Keepalive drop simultaneously -> Secondary promotes its MC-LAGs and Active Gateways seamlessly without traffic blackholing.',
                'VSX-Sync Selective Synchronization: Unlike VSF where 100% of config is one file, VSX lets you choose what Primary pushes to Secondary via `vsx-sync` (`vsx-global`, `mclag-interfaces`, `active-gateways`, `stp-global`, `bgp`, `ospf`, `vlans`). Remember: L3 routed transit IPs (e.g., OSPF/BGP P2P links to firewall/WAN) MUST remain unique per peer and NOT be synced.',
                'Active-Forwarding vs Active Gateway: `active-gateway` handles host-facing SVIs (ARP response + routing for virtual IP/MAC). `active-forwarding` enables a VSX switch to route packets destined for its peer’s physical SVI MAC across local uplinks without crossing the ISL, preventing suboptimal ISL trombone traffic.',
                'VSX Live Upgrade (`vsx update-software`): Upgrades Secondary first while Primary forwards traffic, then gracefully shifts traffic to Secondary and upgrades Primary. Total packet loss is typically sub-second (1-3 pings) across redundant MC-LAGs.',
                'VSF Split-Stack / MAD (Multi-Active Detection): Because VSF shares one control plane, a broken ring/chain causes two fragments claiming the same management IP and MACs. Configure VSF split-detection via `mgmt` interface (`vsf split-detect mgmt`) or LACP helper so the smaller fragment disables its front-plane ports.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX VSX Primary & Secondary Production Template',
                  platform: 'AOS-CX 10.15 (8360 / 6400)',
                  code: `! ================= PRIMARY SWITCH (CORE-SW1) =================
configure terminal
  hostname CORE-SW1
  interface mgmt
    no shutdown
    ip static 10.255.0.11/24
    exit

  ! 1. Dedicated 2x100G ISL LAG
  interface lag 256
    no routing
    description "VSX-ISL-LAG"
    vlan trunk allowed all
    lacp mode active
    exit
  interface 1/1/49-1/1/50
    no shutdown
    lag 256
    exit

  ! 2. VSX Core + Keepalive + Sync
  vsx
    role primary
    inter-switch-link lag 256
    keepalive peer 10.255.0.12 source 10.255.0.11 vrf mgmt
    vsx-sync vsx-global mclag-interfaces active-gateways stp-global vlans
    exit

  ! 3. Active Gateway SVI (Synced to Secondary automatically via vsx-sync)
  interface vlan 10
    description "CORP-DATA"
    ip address 10.10.10.2/24
    active-gateway ip 10.10.10.1
    active-gateway mac 02:02:00:00:00:10
    exit

  ! 4. Downstream Multi-Chassis LAG (MC-LAG) to Access Stack
  interface lag 10 multi-chassis
    no routing
    vlan trunk native 1
    vlan trunk allowed 10,20,30
    lacp mode active
    exit
  interface 1/1/1
    no shutdown
    lag 10
    exit

! ================= SECONDARY SWITCH (CORE-SW2) =================
configure terminal
  hostname CORE-SW2
  interface mgmt
    no shutdown
    ip static 10.255.0.12/24
    exit
  interface lag 256
    no routing
    vlan trunk allowed all
    lacp mode active
    exit
  interface 1/1/49-1/1/50
    no shutdown
    lag 256
    exit
  vsx
    role secondary
    inter-switch-link lag 256
    keepalive peer 10.255.0.11 source 10.255.0.12 vrf mgmt
    exit
  interface vlan 10
    ip address 10.10.10.3/24
    exit
  interface lag 10 multi-chassis
    no routing
    vlan trunk native 1
    vlan trunk allowed 10,20,30
    lacp mode active
    exit
  interface 1/1/1
    no shutdown
    lag 10
    exit`
                },
                {
                  title: 'AOS-CX VSF 2-Member Access Stack with MAD',
                  platform: 'AOS-CX 10.15 (6300M / 6200F)',
                  code: `! On Member 1 (Conductor)
configure terminal
  vsf member 1
    type jl661a
    link 1 1/1/51
    link 2 1/1/52
    exit
  vsf secondary-member 2
  vsf split-detect mgmt
exit
write memory

! Verification commands (VSX & VSF)
show vsx brief
show vsx status
show vsx configuration consistency
show vsf
show vsf link`
                }
              ],
              comparisonTable: {
                title: 'Aruba VSX vs Aruba VSF vs Cisco vPC vs Cisco StackWise',
                headers: ['Feature / Dimension', 'Aruba VSX (6400/8xxx)', 'Aruba VSF (6200/6300)', 'Cisco NX-OS vPC (Nexus 9k)', 'Cisco StackWise / SVL (Cat 9k)'],
                rows: [
                  ['Control Plane Model', 'Dual independent control planes (OVSDB sync)', 'Single unified control plane (Conductor/Standby)', 'Dual independent control planes (CFS sync)', 'Single unified control plane (Active/Standby)'],
                  ['Max Nodes', '2 peers strictly', 'Up to 8 (6200) or 10 (6300)', '2 peers strictly', 'Up to 8 (StackWise) or 2 (SVL)'],
                  ['Target Layer', 'Core / Aggregation / Data Center Spine-Leaf', 'Campus Access / Small Core', 'Data Center Leaf / Aggregation', 'Campus Access (StackWise) / Core (SVL)'],
                  ['Hitless Live Upgrade', 'Yes — native `vsx update-software` (sub-sec)', 'No — stack-wide reboot (except single-switch ISSU limits)', 'Yes — NX-OS ISSU / graceful reload', 'Partial — xFSU/ISSU on supported models only'],
                  ['L3 First-Hop Redundancy', 'Native `active-gateway` (True Active-Active SVI)', 'Single logical SVI (1 control plane)', 'Requires HSRP/VRRP + `peer-gateway` (or Anycast GW in EVPN)', 'Single logical SVI (1 control plane)'],
                  ['Split-Brain Mechanism', 'OOB Keepalive (`vrf mgmt`) shuts MC-LAG on Secondary', 'MAD (`vsf split-detect mgmt`) disables non-Conductor stack', 'vPC Peer-Keepalive suspends Secondary vPCs', 'DAD (Dual-Active Detection via ePAGP/BFD/Fast-Hello)'],
                  ['Config Sync', 'Selective `vsx-sync` (Primary -> Secondary)', 'Single shared config file across stack', 'Manual / Ansible / NDFC (must match Type-1/2)', 'Single shared config file across stack']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'VSX status shows `ISL State: Out-of-Sync` or `Configuration Sync: Out-of-Sync`',
                  causes: [
                    'Physical ISL ports down, speed/FEC mismatch, or `lag 256` LACP mismatch.',
                    'Mismatched AOS-CX software versions between Primary and Secondary outside upgrade window.',
                    'Manual conflicting edit applied on Secondary for a `vsx-sync` managed object (e.g., MC-LAG VLAN list).'
                  ],
                  resolution: [
                    'Check `show vsx brief` and `show lacp interfaces` on ISL ports.',
                    'Run `show vsx configuration consistency` to pinpoint the exact mismatched attribute.',
                    'Always make synced changes on the Primary peer and allow `vsx-sync` to push to Secondary.'
                  ]
                },
                {
                  symptom: 'Asymmetric traffic or dropped pings through VSX Active Gateway from L3 firewall/router',
                  causes: [
                    'L3 peer (firewall) sends traffic to VSX physical SVI IP instead of `active-gateway ip`, and `active-forwarding` is missing.',
                    'OOB Keepalive link is down AND ISL subsequently flapped, causing split-brain.'
                  ],
                  resolution: [
                    'Enable `active-forwarding` on SVIs where asymmetric routing with upstream L3 firewalls occurs, or route via dedicated P2P /30 transit interfaces.',
                    'Verify `show vsx status keepalive` shows `Keepalive-Established` over an out-of-band path independent of the ISL.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why should you NEVER use VSF at the enterprise campus core/data center instead of VSX?',
                  a: 'VSF merges two switches into a single shared control plane. A software bug, memory leak, or OS upgrade affecting the control plane impacts both switches simultaneously, causing a full core outage. VSX keeps two independent control planes with OVSDB state synchronization, allowing true hitless live software upgrades (`vsx update-software`) and isolating control-plane faults to a single peer.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Walk through exactly what happens in VSX if the ISL fails while the Keepalive link remains up.',
                  a: 'When the ISL drops, the Secondary peer polls the Primary over the out-of-band Keepalive link. Because the Primary responds, the Secondary knows the Primary is still healthy and forwarding. To prevent split-brain duplicate forwarding on downstream MC-LAGs, the Secondary immediately shuts down its MC-LAG interfaces (`vsx-shutdown` state) and forces all traffic through the Primary until the ISL recovers.',
                  difficulty: 'Principal'
                },
                {
                  q: 'How does Aruba VSX Active Gateway compare to Cisco vPC + HSRP?',
                  a: 'In classic Cisco vPC, you must still configure HSRP or VRRP and rely on vPC `peer-gateway` optimizations to avoid crossing the Peer-Link for packets addressed to the peer MAC. In Aruba VSX, `active-gateway ip` and `active-gateway mac` natively program the exact same anycast virtual IP and MAC on both switches in hardware, delivering zero-config active-active L3 forwarding without FHRP state machines.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Deploying VSX Pair with Active Gateway & Simulating ISL Split-Brain',
                objectives: [
                  'Configure a 2-node VSX pair with a 2-port LACP ISL and dedicated OOB management Keepalive.',
                  'Configure `active-gateway` SVIs and a downstream MC-LAG to a VSF access switch.',
                  'Test failure scenarios: Primary shutdown and ISL shutdown (with Keepalive intact).'
                ],
                steps: [
                  'Configure `mgmt` IPs on both VSX peers and verify ICMP reachability.',
                  'Build `lag 256` on both switches, bind ISL links, and configure `vsx` (`role primary/secondary`, `inter-switch-link`, `keepalive`, `vsx-sync`).',
                  'Configure `interface vlan 10` with `active-gateway ip 10.10.10.1` and `active-gateway mac 02:02:00:00:00:10`, plus `lag 10 multi-chassis`.',
                  'Verify `show vsx brief` displays `In-Sync` and `Keepalive-Established`, then shut ISL ports on Secondary and observe Secondary MC-LAG ports drop cleanly while client traffic continues uninterrupted.'
                ]
              },
              references: [
                {
                  label: 'AOS-CX 10.15 Virtual Switching Extension (VSX) Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.15/PDF/vsx.pdf'
                },
                {
                  label: 'AOS-CX 10.15 VSF Stacking Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.15/PDF/vsf.pdf'
                }
              ]
            }
          ]
        },
        {
          id: 'campus-switching-ubt',
          name: 'Campus Switching & Dynamic Segmentation',
          summary: 'AOS-CX VLANs, LACP, RSTP/MSTP hardening, and User-Based Tunneling (UBT) to Aruba Mobility Gateways.',
          topics: [
            {
              id: 'campus-vlans-lacp-stp-ubt',
              title: 'Campus VLANs, LACP, RSTP/MSTP & Dynamic Segmentation (UBT)',
              level: 'Senior',
              studyTime: '3.5h',
              tags: ['VLAN', 'LACP', 'RSTP', 'MSTP', 'Dynamic-Segmentation', 'UBT', 'DUR', 'Port-Access'],
              overview: 'Modern Aruba campuses combine rock-solid Layer 2 edge hygiene (RSTP/MSTP, BPDU Guard, LACP) with Dynamic Segmentation—specifically User-Based Tunneling (UBT). UBT allows an AOS-CX access switch to encapsulate wired user or IoT traffic inside GRE tunnels directly to an Aruba Gateway cluster, applying the exact same stateful PEF firewall policies, DPI AppRF visibility, and user roles used for wireless clients.',
              keyConcepts: [
                {
                  term: 'AOS-CX Port Mode (`no routing` vs `routing`)',
                  detail: 'On AOS-CX modular/core platforms (6400/8xxx), interfaces default to L3 (`routing`) or L2 (`no routing`) depending on switch series. You MUST explicitly declare `no routing` before assigning `vlan access` or `vlan trunk`.'
                },
                {
                  term: 'RSTP / MSTP Edge Hardening',
                  detail: 'Every user/AP port must use `spanning-tree port-type admin-edge` (PortFast equivalent) combined with `spanning-tree bpdu-guard` to prevent unauthorized switches from triggering TCN storms or hijacking the Root Bridge.'
                },
                {
                  term: 'User-Based Tunneling (UBT)',
                  detail: 'AOS-CX encapsulates wired client traffic from authenticated edge ports into PAPI-orchestrated GRE tunnels terminating on an Aruba Mobility Gateway (AOS-8 MC or AOS-10 Gateway), enforcing centralized PEF firewall inspection without stretching VLANs across the campus underlay.'
                },
                {
                  term: 'Port-Based vs Role-Based Dynamic Segmentation',
                  detail: 'With UBT + ClearPass, trusted devices (like Aruba APs or corporate laptops) can remain locally bridged at the switch (`local-user-role`), while untrusted IoT cameras, printers, or contractors on the exact same switch are dynamically tunneled via UBT (`gateway-zone`) to the Gateway firewall.'
                },
                {
                  term: 'Local-VLAN vs VLAN-Extend UBT Modes',
                  detail: 'In `local-vlan` mode (recommended), the switch terminates the client in a reserved `ubt-client-vlan` (e.g., 3999) before GRE encapsulation—keeping the Gateway L2 broadcast domain isolated. `vlan-extend` stretches the VLAN ID directly across the GRE tunnel.'
                }
              ],
              architectureDetails: [
                'UBT Control & Data Plane Flow: (1) Endpoint connects to AOS-CX port -> authenticated via 802.1X or MAC-Auth against ClearPass. (2) ClearPass returns a Role (either Local User Role name or Downloadable User Role). (3) If the Role maps to a `gateway-zone`, the switch signals the Primary Gateway over PAPI (UDP 8211) to bootstrap a GRE tunnel (IP Protocol 47) using `ip source-interface ubt`. (4) All client L2 frames traverse the GRE tunnel to the Gateway, which assigns the final gateway role, runs DHCP/ARP proxy, and enforces stateful PEF + DPI.',
                'UBT Gateway Redundancy: Configure `primary-controller` and `backup-controller` inside `ubt zone` (or cluster-aware SAC/UAC assignment). On Primary Gateway failure, AOS-CX switches automatically fail over UBT tunnels to the Backup Gateway.',
                'LACP & AP Uplinks: Aruba Wi-Fi 6E/7 APs (e.g., AP-655, AP-735, AP-755) with dual 5G/10G Ethernet ports support LACP (`lacp mode active` on switch) or active/standby failover. Note: Do NOT configure `vlan trunk` with UBT on normal user ports unless carrying AP management + bridged SSIDs.',
                'RSTP vs MSTP on AOS-CX: AOS-CX defaults to RPVST+ or MSTP depending on configuration (`spanning-tree mode rpvst` vs `mstp`). In multi-vendor environments (Cisco + Aruba), align MSTP region name, revision, and VLAN-to-instance mapping—or use `rpvst` if interoperating with Cisco Rapid-PVST+.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX Hardened Access Port + LACP Trunk + RSTP',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  spanning-tree
  spanning-tree mode rpvst
  spanning-tree priority 0   ! On Core Primary only

  vlan 10,20,30,99
    name CORP_USERS
  vlan 20
    name VOICE_VOIP
  vlan 99
    name AP_MGMT

  ! Uplink LACP Trunk to VSX Core
  interface lag 1
    no routing
    description "UPLINK-TO-CORE-VSX"
    vlan trunk native 1
    vlan trunk allowed 10,20,30,99
    lacp mode active
    exit
  interface 1/1/49-1/1/50
    no shutdown
    lag 1
    exit

  ! Hardened Access Port with Voice VLAN & BPDU Guard
  interface 1/1/1-1/1/24
    no shutdown
    no routing
    vlan access 10
    vlan trunk allowed 20
    spanning-tree port-type admin-edge
    spanning-tree bpdu-guard
    exit`
                },
                {
                  title: 'AOS-CX Dynamic Segmentation (UBT) Configuration',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  ! 1. Source interface for GRE UBT tunnels (Loopback or Mgmt SVI)
  interface loopback 0
    ip address 10.250.1.11/32
    ip source-interface ubt
    exit

  ! 2. Dedicated local UBT client VLAN (unrouted L2 placeholder)
  vlan 3999
    name UBT_CLIENT_VLAN
    exit
  ubt-client-vlan 3999

  ! 3. UBT Zone pointing to Aruba Mobility Gateway Cluster
  ubt zone CAMPUS-GW-ZONE vrf default
    primary-controller ip 10.20.4.21
    backup-controller ip 10.20.4.22
    enable
    exit

  ! 4. Port-Access Role mapped to UBT Zone (for IoT/Untrusted devices)
  port-access role UBT-IOT-CAMERAS
    gateway-zone zone CAMPUS-GW-ZONE gateway-role iot-camera-gw-role
    exit

  ! 5. Enable MAC-Auth + 802.1X on edge ports
  interface 1/1/1-1/1/24
    aaa authentication port-access auth-precedence mac-auth dot1x
    aaa authentication port-access mac-auth enable
    aaa authentication port-access dot1x authenticator enable
    exit

! Verification
show ubt
show ubt zone CAMPUS-GW-ZONE
show ubt users
show aaa authentication port-access interface all client-status`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'UBT authenticated user shows `Tunnel Status: Down` or client gets no DHCP IP',
                  causes: [
                    'Underlay firewall blocks UDP 8211 (PAPI) or IP Protocol 47 (GRE) between switch `ip source-interface ubt` and Gateway IP.',
                    'Gateway does not have the matching `gateway-role` name configured or `ubt-client-vlan` conflicts with an existing routed SVI.',
                    'MTU fragmentation on GRE packets when underlay switch path is strictly 1500 bytes.'
                  ],
                  resolution: [
                    'Verify reachability from `ip source-interface ubt` to primary/backup gateway and permit UDP 8211 + GRE (proto 47).',
                    'Run `show ubt users` on AOS-CX and `show user-table` on the Aruba Gateway to confirm PAPI handshake and role match.',
                    'Increase underlay MTU on campus core/distribution trunks to >= 1576–9000 bytes (jumbo) to accommodate GRE overhead.'
                  ]
                },
                {
                  symptom: 'Access port err-disabled with BPDU Guard violation after plugging in a conference-room mini-switch',
                  causes: [
                    'User plugged in an unmanaged or STP-enabled desktop switch/hub sending BPDUs into an `admin-edge` port with `bpdu-guard` enabled.'
                  ],
                  resolution: [
                    'Inspect `show spanning-tree detail` and `show events -d hpe-stp` to confirm BPDU Guard trigger.',
                    'Remove unauthorized switch or configure `bpdu-guard timeout` auto-recovery while remediating the physical drop.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What problem does Aruba Dynamic Segmentation (UBT) solve compared to traditional VLAN-per-department campus switching?',
                  a: 'In traditional campuses, supporting segmented IoT, guest, and contractor wired ports requires stretching dozens of VLANs across every IDF trunk, increasing STP/broadcast blast radius and firewall ACL sprawl. With UBT, the access switch keeps a minimal underlay and dynamically encapsulates untrusted wired traffic over GRE directly to an Aruba Gateway, applying centralized L4-L7 PEF firewall policies and DPI identical to Wi-Fi.',
                  difficulty: 'Senior'
                },
                {
                  q: 'When should a wired port stay locally switched (Colorless Ports / Local Role) vs tunneled via UBT?',
                  a: 'High-throughput trusted traffic (e.g., Aruba APs, servers, CAD workstations, or local east-west printers) should use local switching with ClearPass Downloadable User Roles (DUR) to avoid hairpinning traffic through a Gateway. Untrusted IoT devices, contractors, PCI terminals, or BYOD wired jacks benefit most from UBT because they get full stateful PEF + DPI inspection at the Gateway.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Campus Access Hardening & Dynamic Segmentation UBT Tunneling',
                objectives: [
                  'Configure RPVST+/MSTP hardening with `admin-edge` and `bpdu-guard`.',
                  'Configure a UBT Zone on AOS-CX pointing to an Aruba Gateway and map a `port-access role` to a gateway role.',
                  'Verify wired client encapsulation and stateful Gateway policy enforcement.'
                ],
                steps: [
                  'Configure VLANs, LACP uplink, and edge port hardening on an AOS-CX 6300.',
                  'Bind `loopback 0` as `ip source-interface ubt`, create `ubt-client-vlan 3999`, and define `ubt zone CAMPUS-GW-ZONE`.',
                  'Connect a test endpoint, authenticate via MAC-Auth/802.1X to receive `UBT-IOT-CAMERAS`, and verify `show ubt users` + Gateway `show user-table`.'
                ]
              },
              references: [
                {
                  label: 'AOS-CX 10.15 Dynamic Segmentation (UBT) Guide',
                  url: 'https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf'
                },
                {
                  label: 'AOS-CX 10.15 Layer 2 Bridging & STP Guide',
                  url: 'https://www.arubanetworks.com/techdocs/AOS-CX/10.13/PDF/vsx.pdf'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 2: ARUBA WIRELESS ARCHITECTURE (AOS-8, AOS-10 & RF DESIGN)
    // =========================================================================
    {
      id: 'aruba-wireless',
      name: 'Aruba Wireless Architecture (AOS-8, AOS-10 & RF Design)',
      icon: '📡',
      summary: 'AOS-8 MCR/MC vs AOS-10 Cloud-Native architecture, Wi-Fi 6E/7 6 GHz RF engineering, 802.11k/r/v & AirMatch/ClientMatch, PEF/DPI/CPSec, and migration playbooks.',
      subcategories: [
        {
          id: 'aos8-vs-aos10-central',
          name: 'AOS-8 vs AOS-10 & Control Plane Evolution',
          summary: 'Mobility Conductor / Controller hierarchy (AOS-8) vs Aruba Central cloud-native distributed APs and Gateways (AOS-10).',
          topics: [
            {
              id: 'central-airwave-aos8-aos10',
              title: 'Aruba Central vs AirWave vs Mobility Controller (AOS-8 MCR/MC vs AOS-10)',
              level: 'Principal',
              studyTime: '4h',
              tags: ['AOS-8', 'AOS-10', 'Aruba-Central', 'AirWave', 'MCR', 'Mobility-Controller', 'Migration'],
              overview: 'Distinguishing Aruba management, control, and data planes across AOS-8 and AOS-10 is the #1 senior Aruba wireless interview topic. AOS-8 uses an on-premises hierarchical control plane anchored by Mobility Conductor (MCR) and Mobility Controllers (MC), monitored optionally by AirWave. AOS-10 eliminates the Mobility Conductor entirely, moving the control plane onto the Access Points themselves while HPE Aruba Networking Central serves as the cloud-native management plane and Gateways act strictly as optional data/policy anchors.',
              keyConcepts: [
                {
                  term: 'AOS-8 Mobility Conductor (MCR)',
                  detail: 'On-premises virtual/hardware appliance hosting the hierarchical configuration tree (`/md` Managed Network > Group > Device), centralized license pools, AirMatch RF solver, and cluster orchestration for Mobility Controllers. Does NOT terminate user data tunnels.'
                },
                {
                  term: 'AOS-8 Mobility Controller (MC) & Clustering',
                  detail: 'Terminates Campus AP (CAP) GRE/IPsec tunnels, enforces PEF firewall/DPI, and holds centralized client/control state. In an AOS-8 Cluster, each AP gets an Active AP Anchor Controller (AAC) and Standby AAC, while each client gets a User Anchor Controller (UAC) for hitless L2/L3 failover.'
                },
                {
                  term: 'AOS-8 Named VLANs & VLAN Pooling',
                  detail: 'Allows defining an abstract VLAN name (e.g., `Corp-Users`) at the Managed Network level on MCR and mapping it to different physical VLAN IDs (or even VLAN hash pools like `101-104`) per MC/site—essential for multi-building campuses.'
                },
                {
                  term: 'AOS-10 Cloud-Native APs (Distributed Control Plane)',
                  detail: 'In AOS-10, APs run full wireless control plane locally (802.11 state machine, key caching, roaming, local bridging/firewalling) and connect via HTTPS/WebSocket to Aruba Central. APs operate autonomously even if cloud connectivity drops (survivability).'
                },
                {
                  term: 'AOS-10 Gateways (Data/Policy Anchor Only)',
                  detail: 'Physical 9004/9240/72xx appliances running AOS-10 function purely as Tunnel/SD-Branch Gateways for centralized guest/compliance tunneling or WAN routing—no longer burdened with per-AP 802.11 control plane overhead, roughly doubling effective tunnel capacity.'
                }
              ],
              architectureDetails: [
                'Answering the Classic Interview Question ("Difference between Aruba Central, AirWave, AOS-8 Controllers, and AOS-10"): (1) AirWave is a legacy on-prem NMS/monitoring tool (SNMP/AMON/VisualRF) that monitors AOS-8/Instant/switches—it is NOT an AOS-10 controller. (2) AOS-8 Mobility Conductor + Mobility Controllers form an on-prem centralized controller-based architecture where CAPs MUST terminate on an MC for control/config/data. (3) Aruba Central is the cloud-native SaaS management, AIOps, and orchestration platform. (4) AOS-10 is the unified OS running on APs and Gateways managed exclusively by Aruba Central, replacing both AOS-8 Controller-based and Instant (IAP) modes with one distributed control-plane architecture.',
                'Traffic Forwarding Flexibility in AOS-10: AOS-8 Campus APs traditionally tunnel all SSIDs back to the MC (unless using split-tunnel/bridge-mode VAPs with caveats). AOS-10 natively supports Bridge Mode (local L2 switching at AP, zero gateway needed), Tunnel Mode (AP-to-Gateway GRE/IPsec), and Mixed Mode (e.g., Corporate SSID locally bridged at AOS-CX edge + Guest SSID tunneled to DMZ Gateway) simultaneously on the same AP.',
                'AOS-8 Hierarchy Power & Pitfall: In AOS-8 MCR, configuration inherits top-down (`/` -> `/mm` -> `/md` -> `/md/SiteA` -> `MC-IP`). A junior mistake is editing VLANs or AAA profiles at the device level (`MC-IP`) when they belong at the Group level, creating hidden local overrides that break consistency across cluster members.',
                'Licensing Shift: AOS-8 uses perpetual controller-bound licenses pooled on MCR (AP, PEFNG, RFProtect). AOS-10 uses per-device Foundation or Advanced SaaS subscriptions in HPE GreenLake / Aruba Central (APs + Gateways each require an active Central subscription).',
                'Wi-Fi 7 (802.11be / EHT) Support Reality: HPE Aruba AP-700 series (AP-735, AP-755) require AOS-10.7+ managed via Aruba Central (or latest AOS-8.12+ releases) to unlock Extremely High Throughput (EHT), Multi-Link Operation (MLO), and 320 MHz 6 GHz channels alongside mandatory WPA3/OWE security.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-8 MCR Hierarchical Verification & Cluster / Named VLAN Check',
                  platform: 'AOS-8.12 (MCR CLI)',
                  code: `! Navigate MCR hierarchy and inspect inherited config vs local overrides
(MCR) # cd /md/HQ-Campus
(MCR) [/md/HQ-Campus] # show configuration effective
(MCR) [/md/HQ-Campus] # show configuration committed

! Inspect Named VLAN mapping & MC Cluster hitless failover state
(MCR) [/md/HQ-Campus] # show vlan-name
(MCR) [/md/HQ-Campus] # show lc-cluster group-membership
(MCR) [/md/HQ-Campus] # show switches
(MCR) [/md/HQ-Campus] # show license-usage`
                },
                {
                  title: 'AOS-10 AP & Gateway Operational Verification (via Central Remote Console / SSH)',
                  platform: 'AOS-10.6+ (AP / Gateway CLI)',
                  code: `! On AOS-10 Access Point (Cloud-managed by Aruba Central)
show ap active
show ap bss-table
show ap association
show ap debug cloud-server      ! Verifies Central WebSocket/HTTPS state
show ap tunnel-info             ! Verifies GRE/IPsec tunnels to AOS-10 Gateway Cluster

! On AOS-10 Gateway
show datapath tunnel
show lc-cluster group-membership
show user-table`
                }
              ],
              comparisonTable: {
                title: 'AOS-8 (MCR/MC + AirWave) vs AOS-10 (Aruba Central + Gateways)',
                headers: ['Architecture Layer', 'AOS-8 (Campus Controller Model)', 'AOS-10 (Cloud-Native Unified Model)'],
                rows: [
                  ['Management Plane', 'On-Prem Mobility Conductor (MCR) + AirWave (optional NMS)', 'HPE Aruba Networking Central (Cloud SaaS / On-Prem Central)'],
                  ['Control Plane Location', 'Centralized on Mobility Controllers (MC) & MCR', 'Distributed natively on Access Points (Edge)'],
                  ['AP Dependency on Controller', 'Mandatory for Campus APs (CAPs cannot run standalone)', 'Optional — APs run Bridge SSIDs with zero Gateways'],
                  ['Forwarding Modes', 'Primarily Centralized Tunnel (or Bridge/Split-Tunnel VAP)', 'Bridge, Tunnel, or Mixed Mode per-SSID cleanly'],
                  ['Cluster / HA Scaling', 'AAC + UAC per-client state sync inside MC Cluster', 'Central orchestrates Gateway clusters purely as data anchors'],
                  ['RF Optimization', 'AirMatch running on MCR (or Central if IAP)', 'AI-powered AirMatch + ClientMatch in Aruba Central'],
                  ['Licensing Model', 'Perpetual AP/PEF/RFProtect licenses pooled on MCR', 'HPE GreenLake / Aruba Central SaaS Subscriptions (Foundation/Adv)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'AOS-8 MCR config change does not take effect on Mobility Controllers',
                  causes: [
                    'Changes were made in `/md` node without running `write memory` (commit) or a device-level local override exists on the MC node.',
                    'MCR-to-MC IPsec/PAPI control link is down (`CONFIG_SYNC_FAILURE`).'
                  ],
                  resolution: [
                    'Run `show configuration pending` and `write memory` at the exact hierarchy node.',
                    'Use `show configuration node-hierarchy` and `show switches` to verify `Config Sync: COMPLETE` and remove unintended MC-level overrides.'
                  ]
                },
                {
                  symptom: 'AOS-10 AP loses connection to Aruba Central during WAN outage',
                  causes: [
                    'WAN uplink or upstream firewall dropped TCP 443 WebSocket/HTTPS to Aruba Central.'
                  ],
                  resolution: [
                    'Verify local Bridge-mode SSIDs continue authenticating via local ClearPass/PSK (AOS-10 survivability).',
                    'Check `show ap debug cloud-server` and `show log system` on the AP once WAN restores to confirm automatic Central re-sync.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In an interview, explain the exact difference between Aruba Central, AirWave, AOS-8 Mobility Controllers, and AOS-10 APs/Gateways.',
                  a: 'AOS-8 uses on-prem Mobility Conductors and Controllers where controllers handle both control plane (roaming, 802.1X state, AirMatch) and data-plane tunneling, while AirWave is a separate on-prem NMS for SNMP/AMON monitoring and VisualRF heatmaps. AOS-10 shifts to a cloud-native architecture managed by Aruba Central: the Mobility Conductor is gone, the wireless control plane runs distributed on the APs themselves, and AOS-10 Gateways are optional data/policy enforcement anchors used only when you want tunneled SSIDs, SD-Branch, or UBT.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why does AOS-8 use Named VLANs on the Mobility Conductor?',
                  a: 'Named VLANs decouple SSID configuration from site-specific VLAN numbering. You configure an SSID at the global Managed Network level pointing to named VLAN `Employee-WiFi`, and then map `Employee-WiFi` to VLAN 110 in Warsaw and VLAN 210 in Krakow (or to a hash-based VLAN pool `110-113` to shrink broadcast domains) at the local site/MC level.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Mapping an AOS-8 MCR Hierarchy Design to an AOS-10 Central Topology',
                objectives: [
                  'Audit an existing AOS-8 MCR node tree (`/md/Group/MC`) for Named VLANs, AP Groups, and PEF User Roles.',
                  'Design the equivalent Aruba Central Group + Site structure for AOS-10.',
                  'Determine which SSIDs move to AOS-10 Bridge Mode vs Tunnel Mode to an AOS-10 Gateway Cluster.'
                ],
                steps: [
                  'Export/inspect `show configuration effective` on an AOS-8 MCR group and list all VAPs, Named VLANs, and AAA profiles.',
                  'In Aruba Central, create an AOS-10 AP Group and Gateway Group under Organization -> Groups.',
                  'Configure Corporate 802.1X SSID in Bridge Mode (local VLAN/AOS-CX DUR) and Guest Captive Portal SSID in Tunnel Mode anchored to the AOS-10 Gateway cluster.'
                ]
              },
              references: [
                {
                  label: 'AOS-10 Architecture & Central Deployment Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/'
                },
                {
                  label: 'AOS-8 Mobility Conductor Fundamentals',
                  url: 'https://www.arubanetworks.com/techdocs/'
                }
              ]
            }
          ]
        },
        {
          id: 'enterprise-rf-design',
          name: 'Enterprise Large-Office RF Design (Wi-Fi 6E / 7)',
          summary: '6 GHz LPI vs AFC Standard Power, channel width planning (20/40/80 MHz), transmit power parity, AP density, and Co-Channel vs Adjacent-Channel interference.',
          topics: [
            {
              id: 'wifi6e-7-rf-design',
              title: 'Enterprise Large-Office Wireless Design: Wi-Fi 6E/7, 6 GHz LPI/AFC, Channel Planning & CCI vs ACI',
              level: 'Principal',
              studyTime: '4h',
              tags: ['Wi-Fi-6E', 'Wi-Fi-7', '802.11be', 'EHT', 'MLO', '320MHz', 'Preamble-Puncturing', '6GHz', 'LPI', 'AFC', 'CSMA-CA', 'OFDMA', 'MU-MIMO', 'BSS-Color', 'EDCA'],
              overview: 'Designing enterprise Wi-Fi for a 500–5,000+ user open-plan office is an RF capacity and airtime-efficiency exercise, not a raw range exercise. Modern HPE Aruba AP-635/655 (Wi-Fi 6E) and AP-700 series AP-735/755 (Wi-Fi 7 / 802.11be EHT) introduce clean 6 GHz spectrum, 320 MHz channels, Multi-Link Operation (MLO), Preamble Puncturing, and 4K-QAM—while fine-tuning Aruba HE/EHT profiles, BSS Coloring, CCA thresholds (`rx-sensitivity-threshold`), RTS/CTS, and EDCA parameters governs real-world CSMA/CA airtime fairness.',
              keyConcepts: [
                {
                  term: '6 GHz LPI (Low Power Indoor) vs Standard Power (SP) + AFC',
                  detail: 'Integrated-antenna indoor APs (AP-635, AP-655, AP-735, AP-755) operate as LPI devices: lower power limits scaled by Power Spectral Density (PSD), indoor-only, NO AFC query needed. Connectorized/outdoor APs (e.g., AP-634/734) running Standard Power MUST query an AFC (Automated Frequency Coordination) server via Aruba Central FCO daily to protect incumbent 6 GHz microwave links.'
                },
                {
                  term: '6 GHz PSC (Preferred Scanning Channels)',
                  detail: 'Because 6 GHz spans up to 1200 MHz (59x 20 MHz channels in US / 24x in ETSI 5945-6425 MHz), clients waste battery scanning every channel. Wi-Fi 6E/7 defines PSCs every 4th 20 MHz channel (5, 21, 37, 53, 69, 85...). Place 80 MHz primary control channels on PSCs for fast discovery!'
                },
                {
                  term: 'Wi-Fi 7 (802.11be / EHT) on Aruba AP-700 Series',
                  detail: 'AP-735 and AP-755 introduce Extremely High Throughput (EHT): Multi-Link Operation (MLO across 5+6 GHz for ultra-low latency and seamless link failover), 4096-QAM (requires >=35 dB SNR), Preamble Puncturing (carving around an interfered 20 MHz subchannel inside an 80/160/320 MHz block), and 320 MHz channels (use 80/160 MHz in dense enterprise offices; reserve 320 MHz for specialized low-density/P2P rooms).'
                },
                {
                  term: 'HE / EHT Airtime Mechanics (OFDMA, MU-MIMO, BSS Coloring)',
                  detail: 'Aruba `wlan he-ssid-profile` controls UL/DL OFDMA (splitting channels into Resource Units for small IoT/voice frames) and UL/DL MU-MIMO (spatial multiplexing). In dense offices, Senior Engineers keep `he-mu-ofdma` enabled and `bss-color` spatial reuse active while often disabling `he-mu-mimo` if sounding NDP overhead outweighs gains.'
                },
                {
                  term: 'CSMA/CA Spatial Reuse & EDCA Tuning',
                  detail: 'Tuning `channel-reuse-mode` + `rx-sensitivity-threshold` raises the Clear Channel Assessment (CCA) energy-detect floor to ignore distant OBSS traffic. `rts-threshold` mitigates hidden nodes via RTS/CTS NAV protection, while `wlan edca-parameters-profile` adjusts WMM contention windows (CWmin/CWmax/AIFSN/TXOP) for Voice/Video vs Best-Effort.'
                },
                {
                  term: 'CCI (Co-Channel) vs ACI (Adjacent-Channel) Interference',
                  detail: 'CCI occurs when neighboring radios share the exact same channel (politeness via CSMA/CA reduces throughput linearly). ACI occurs on overlapping/adjacent channels—radios cannot decode preambles, treating signals as raw RF noise floor and causing severe CRC errors and retries (far worse than CCI!).'
                }
              ],
              architectureDetails: [
                'Channel Width Planning by Band (2026–2027 Enterprise Standard): (1) 2.4 GHz: Strictly 20 MHz on channels 1, 6, 11 ONLY; turn off 2.4 GHz radios on 30–50% of APs in dense offices using Aruba Tri-Radio / Dual-5GHz or AirMatch Radio Disable to prevent catastrophic 2.4 GHz CCI. (2) 5 GHz: Use 20 MHz in high-density auditoriums/trading floors, or 40 MHz in standard large offices (never 80/160 MHz in dense multi-floor offices—there aren’t enough non-overlapping channels!). (3) 6 GHz: Use 80 MHz as the enterprise sweet spot (14 non-overlapping 80 MHz channels in FCC, or 6 in ETSI UNII-5; drop to 40 MHz in extreme ETSI high-density deployments; 160/320 MHz only in isolated low-density zones).',
                'Wi-Fi 7 MLO & Preamble Puncturing in Enterprise: MLO (STR Simultaneous Transmit/Receive on AP-735/755, or EMLSR on mobile devices) bonds 5 GHz + 6 GHz links into one logical MAC session so packets dynamically flow over whichever band is less congested. Preamble Puncturing rescues bonded 80/160/320 MHz channels when a single 20 MHz subchannel suffers interference instead of dropping the entire channel width back to 20 MHz.',
                'TX Power & AP-Client Asymmetry: A laptop/smartphone transmits at ~12–15 dBm EIRP. Setting an enterprise AP to max power (21–24 dBm) creates a "screaming AP, whispering client" asymmetry where the client sees 5 bars but its ACK/upstream frames fail. Target 5 GHz EIRP of 12–15 dBm (and matched 6 GHz LPI PSD so 6 GHz cell radius equals 5 GHz cell radius!).',
                'Practical CSMA/CA & Spatial Reuse Tuning on Aruba: Do NOT blindly crank `rx-sensitivity-threshold` too high (e.g., -65 dBm) or APs will go deaf to real edge clients (-67 to -72 dBm) and trigger hidden-node collisions! Start with `channel-reuse-mode dynamic` and `bss-color` enabled; only use `static` `-78` to `-82 dBm` in stadiums/auditoriums after Ekahau validation. Similarly, keep `rts-threshold 2347` (off) unless packet captures show hidden-node CTS/data collision bursts, where lowering to `512`–`1024` bytes protects large frames.',
                'AP Density & Management Frame Overhead Control: Design for -65 to -67 dBm cell edge (~1 AP per 1,200–1,800 sq ft / 25–35 active users). Disable legacy 802.11b rates (1–11 Mbps) and set minimum basic rate to 12/24 Mbps so beacons and broadcasts consume minimal airtime.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-8 / AOS-10 Enterprise Radio Profile & Basic Rate Hardening',
                  platform: 'AOS-8 / AOS-10 RF Profile',
                  code: `! 5 GHz High-Density Office Radio Profile (40 MHz max, 12-15 dBm EIRP)
rf dot11a-radio-profile CORP-5GHZ-OFFICE
  high-throughput-enable
  channel-width 40mhz
  tx-power 12
  min-tx-power 9
  max-tx-power 15
  beacon-interval 100
  exit

! Disable legacy slow rates on SSID profile
wlan ssid-profile CORP-ENTERPRISE-SSID
  a-basic-rates 12 24
  a-tx-rates 12 18 24 36 48 54
  g-basic-rates 12 24
  dtim-period 1
  exit

! 6 GHz LPI / Wi-Fi 7 (EHT) Profile (80 MHz enterprise standard; up to 320 MHz in isolated zones)
rf dot11-6ghz-radio-profile CORP-6GHZ-OFFICE
  channel-width 80mhz
  min-tx-power 12
  max-tx-power 18
  exit

! Verify AP-735 / AP-755 Wi-Fi 7 (EHT) Radio & MLO Operational State
show radio config
show ap bss-table`
                },
                {
                  title: 'Aruba CSMA/CA, OFDMA/MU-MIMO, BSS Coloring, CCA & EDCA Tuning',
                  platform: 'AOS-8 / AOS-10 (HE/EHT & RF Tuning)',
                  code: `! 1. High-Efficiency (802.11ax/be) Multi-User Airtime Profile
wlan he-ssid-profile CORP-HE-OPT
  he-mu-ofdma            ! Keep DL/UL OFDMA ON for dense multi-client RU efficiency
  no he-mu-mimo          ! Optional in ultra-dense 5 GHz to cut NDP sounding overhead
  no he-ul-mu-mimo       ! Disable UL MU-MIMO if client interoperability issues appear
  exit

! 2. Spatial Reuse, BSS Coloring & CCA Receive Sensitivity (5 GHz Radio Profile)
rf dot11a-radio-profile CORP-5GHZ-HD
  bss-color enable
  channel-reuse-mode static
  rx-sensitivity-threshold -80   ! Raise CCA threshold carefully (-82 default -> -80/-78 in HD)
  exit

! 3. Hidden-Node RTS/CTS Protection & EDCA Contention Window Tuning
wlan ssid-profile CORP-VOICE-WLAN
  rts-threshold 512      ! Trigger RTS/CTS NAV handshake on frames >512B (default 2347 = disabled)
  edca-parameters-profile-ap CORP-EDCA-AP
  edca-parameters-profile-station CORP-EDCA-STA
  exit

wlan edca-parameters-profile ap CORP-EDCA-AP
  best-effort ecw-min 4 ecw-max 10 aifsn 3
  voice ecw-min 2 ecw-max 3 aifsn 2 txop 47
  exit

wlan edca-parameters-profile station CORP-EDCA-STA
  best-effort ecw-min 4 ecw-max 10 aifsn 3
  exit`
                }
              ],
              comparisonTable: {
                title: 'Enterprise RF Band Design Matrix (2026–2027 Large Office)',
                headers: ['Band', 'Enterprise Channel Width', 'Non-Overlapping Channels (US / EU)', 'Target AP EIRP', 'Key Operational Rule'],
                rows: [
                  ['2.4 GHz', '20 MHz strictly', '3 (Ch 1, 6, 11)', '6–9 dBm', 'Disable 2.4 GHz on 30–50% of APs in dense floors'],
                  ['5 GHz', '20 MHz (HD) / 40 MHz (Std)', '25x 20MHz / 12x 40MHz (US, incl DFS)', '12–15 dBm', 'Exclude weather radar DFS channels (120-128) near airports'],
                  ['6 GHz (LPI)', '80 MHz (Std) / 40 MHz (ETSI HD)', '14x 80MHz (US) / 6x 80MHz (ETSI)', '15–18 dBm (PSD scaled)', 'Anchor primary channel on PSCs; OWE/WPA3 mandatory']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'High signal strength (-55 dBm) in open office yet terrible throughput (<20 Mbps) and Zoom audio jitter',
                  causes: [
                    'Excessive channel width (80/160 MHz in 5 GHz) causing severe CCI and ACI across floors.',
                    'APs transmitting at maximum power (21+ dBm) causing sticky clients and hidden-node collisions.',
                    '2.4 GHz or legacy 1/2/5.5 Mbps beacons eating >40% airtime utilization.'
                  ],
                  resolution: [
                    'Run `show ap debug radio-stats` / Central RF Health to check Channel Utilization (>60% is saturated) and retry rates.',
                    'Reduce 5 GHz width to 20/40 MHz, cap EIRP at 12–15 dBm, and set min basic rate to 12/24 Mbps.',
                    'Verify AirMatch / Central RRM has resolved channel collisions across adjacent floors.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the difference between Co-Channel Interference (CCI) and Adjacent-Channel Interference (ACI), and which is worse.',
                  a: 'CCI happens when two radios share the exact same channel; 802.11 radios decode each other’s preambles and wait their turn via CSMA/CA, which reduces throughput gracefully through contention. ACI happens when radios use overlapping or adjacent channels (like Ch 1 and Ch 3, or misaligned bonded channels); radios cannot decode the interfering preamble, treating it as raw RF noise floor and transmitting over each other—causing severe CRC errors, retries, and dropped frames. ACI is always worse.',
                  difficulty: 'Senior'
                },
                {
                  q: 'When deploying Aruba Wi-Fi 6E/7 APs indoors in 6 GHz, do you need AFC (Automated Frequency Coordination)?',
                  a: 'No for standard indoor integrated-antenna APs (like AP-635, AP-655, AP-735, AP-755) operating in Low Power Indoor (LPI) mode—LPI operates under lower PSD power caps specifically to avoid interfering with outdoor microwave incumbents without AFC. You only need AFC (via Aruba Central FCO) when deploying Standard Power (SP) connectorized or outdoor 6 GHz APs.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why would you deliberately set 5 GHz AP TX power to 12 dBm instead of 21 dBm in a large enterprise office?',
                  a: 'To preserve link-budget symmetry with client devices (laptops/phones transmit around 12–15 dBm) and shrink cell overlap. High AP power causes sticky clients (clients hold onto a far AP because they still hear its loud beacons while their weak upstream packets fail) and increases Co-Channel Interference across adjacent rooms and floors.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Large-Office Channel & Power Audit in Ekahau / Aruba Central',
                objectives: [
                  'Configure a multi-band RF profile for 2.4 / 5 / 6 GHz on an enterprise floorplan.',
                  'Verify basic rates, channel width boundaries, and PSC alignment.'
                ],
                steps: [
                  'Set 2.4 GHz to 20 MHz (1/6/11) at 6–9 dBm and enable AirMatch dynamic radio disable.',
                  'Set 5 GHz to 40 MHz (excluding local radar DFS channels if applicable) at 12–15 dBm EIRP.',
                  'Set 6 GHz LPI to 80 MHz using PSC primary channels and verify secondary coverage >= -67 dBm everywhere.'
                ]
              },
              references: [
                {
                  label: 'HPE Aruba Networking Wi-Fi 6E & Wi-Fi 7 Validated Solution Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/'
                },
                {
                  label: 'AOS-10 6 GHz LPI & AFC Design Documentation',
                  url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/'
                }
              ]
            }
          ]
        },
        {
          id: 'roaming-rrm',
          name: 'Client Roaming & Dynamic RF (AirMatch / ClientMatch)',
          summary: '802.11k, 802.11r, 802.11v fast roaming mechanics, ClientMatch band/sticky-client steering, and AirMatch vs legacy ARM.',
          topics: [
            {
              id: 'roaming-80211kvr-airmatch-arm',
              title: 'Client Roaming (802.11k/r/v), ClientMatch & AirMatch vs ARM',
              level: 'Senior',
              studyTime: '3h',
              tags: ['802.11k', '802.11r', '802.11v', 'ClientMatch', 'AirMatch', 'ARM', 'Roaming'],
              overview: 'Voice/video teams blame the Wi-Fi whenever calls drop down a hallway—usually caused by slow off-channel scanning, full 802.1X re-authentication on every roam, or sticky clients refusing to leave a -82 dBm AP. Aruba combines IEEE roaming amendments (802.11k/r/v), ClientMatch active steering, and centralized AirMatch RF optimization to deliver sub-50ms seamless roaming.',
              keyConcepts: [
                {
                  term: '802.11k (Radio Resource Measurement)',
                  detail: 'AP sends a Neighbor Report listing exact channels of surrounding APs on the same SSID. Instead of wasting 150–400ms blindly scanning 25+ 5 GHz channels (or 59 6 GHz channels), the client only probes listed neighbor channels.'
                },
                {
                  term: '802.11r (Fast BSS Transition - FT)',
                  detail: 'Pre-derives PMK-R0/R1 cryptographic keys across the AP cluster/controller so a roaming client completes the 4-way handshake inside the 802.11 Authentication/Reassociation frames—cutting 802.1X roam latency from ~300–800ms down to <30ms.'
                },
                {
                  term: '802.11v (BSS Transition Management - BTM)',
                  detail: 'Allows the AP/ClientMatch to send a polite "BTM Request" frame advising a sticky or overloaded client to roam to a specific better BSSID (with disassociation-imminent flag if ignored).'
                },
                {
                  term: 'ClientMatch',
                  detail: 'Aruba’s active client-steering engine that fingerprints client capabilities (HE/EHT/5GHz/6GHz), detects sticky clients or band imbalances, and issues 802.11v BTM steers (or legacy targeted probe suppression/deauth) to move clients to optimal APs.'
                },
                {
                  term: 'AirMatch vs ARM (Adaptive Radio Management)',
                  detail: 'Legacy ARM optimizes channels/power locally per-AP in real time (reactive, prone to ripple/oscillation). AirMatch replaces ARM’s channel/power solver with a centralized 24-hour global optimization algorithm (on AOS-8 MCR or Aruba Central) using all APs’ RF neighbor tables—plus immediate event-driven adjustments for radar/DFS.'
                }
              ],
              architectureDetails: [
                '802.11r Gotcha in Heterogeneous Enterprises: Legacy IoT devices, old barcode scanners, and certain Windows Wi-Fi drivers historically refused to associate if FT (`802.11r`) was advertised in the Beacon/Probe Response. Always test or enable Adaptive 802.11r (or separate legacy IoT SSID without 11r) while keeping OKC (Opportunistic Key Caching) enabled as fallback.',
                'Why 6 GHz Makes 802.11k/RNR Mandatory: Clients cannot efficiently discover 6 GHz SSIDs by active probing across 59 channels. Aruba APs advertise Reduced Neighbor Reports (RNR) inside their 2.4/5 GHz beacons + 802.11k Neighbor Reports pointing directly to the collocated 6 GHz BSSID.',
                'AirMatch Mechanics (From CAM-1 Lab 8 + AOS-10): Every AP reports path-loss measurements (`AMON` in AOS-8 MCR or gRPC telemetry in Central) to the AirMatch solver. Once every 24 hours (e.g., 04:00 AM), AirMatch computes an optimal campus-wide channel, bandwidth, and EIRP plan—and you can trigger `airmatch runnow` manually during maintenance.',
                'Wi-Fi 7 MLO & BSS Color Synergy for Roaming: With AP-735/755 Wi-Fi 7 Multi-Link Operation (MLO), a single client maintains simultaneous state across 5 GHz and 6 GHz links on the same AP—masking transient RF interference without an L2 roam, while AirMatch automatically assigns distinct `bss-color` IDs to neighboring co-channel APs so CSMA/CA spatial reuse prevents roaming stutter.'
              ],
              cliConfigs: [
                {
                  title: 'Enabling 802.11k/r/v, ClientMatch & Verifying AirMatch',
                  platform: 'AOS-8 MCR / AOS-10',
                  code: `! SSID Profile Fast Roaming Settings
wlan ssid-profile CORP-VOICE-WLAN
  dot11k
  dot11v
  dot11r
  okc
  exit

! Verify AirMatch Optimization & Neighbor Telemetry (AOS-8 MCR)
show airmatch debug optimization
show airmatch debug reporting-radios
show airmatch event-history
! Trigger immediate AirMatch calculation in lab/maintenance window
airmatch runnow

! Verify ClientMatch Steer History on AP / Controller
show ap client-match-summary
show ap client-match-history`
                }
              ],
              comparisonTable: {
                title: 'Legacy ARM vs AirMatch (AOS-8 MCR / AOS-10 Central)',
                headers: ['Capability', 'Legacy ARM', 'AirMatch (AOS-8 MCR & AOS-10 Central)'],
                rows: [
                  ['Scope of RF View', 'Local per-AP / immediate neighbors only', 'Global campus/site-wide RF matrix'],
                  ['Optimization Timing', 'Continuous reactive adjustments', 'Scheduled 24-hour global solver + immediate DFS/interference event reaction'],
                  ['Channel Oscillation Risk', 'Higher (domino/ripple effect across floors)', 'Minimal — solves whole-graph interference simultaneously'],
                  ['2.4 GHz Dual-Band / Radio Disable', 'Basic power reduction', 'Intelligently switches redundant 2.4 GHz radios to Monitor or 5/6 GHz'],
                  ['Channel Bandwidth Tuning', 'Static configured width', 'Dynamic 20/40/80 MHz allocation based on local RF density']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'VoIP/Teams calls drop for 1-2 seconds every time user walks between access points',
                  causes: [
                    '802.11r (FT) or OKC disabled, forcing full 802.1X EAP-TLS handshake with ClearPass on every roam.',
                    '802.11k disabled, forcing client to perform full slow off-channel scans across all DFS channels.',
                    'Excessive AP TX power causing client to cling until RSSI falls below -80 dBm.'
                  ],
                  resolution: [
                    'Verify `dot11k`, `dot11v`, `dot11r`, and `okc` are enabled on the SSID profile.',
                    'Check client roam events in Central Live Events / `show ap debug client-table` to confirm `FT` key exchange vs full `EAP`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Compare 802.11k, 802.11r, and 802.11v in one concise technical explanation.',
                  a: '802.11k tells the client WHERE to look (neighbor channel list to cut scan time); 802.11r accelerates HOW it authenticates (Fast BSS Transition pre-derives encryption keys so no full 802.1X handshake is needed); and 802.11v tells the client WHEN/WHERE to move (BSS Transition Management frames from the AP/ClientMatch steering sticky clients).',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why did Aruba replace ARM with AirMatch?',
                  a: 'ARM makes localized, reactive channel/power decisions on individual APs, which frequently triggers a ripple effect of channel changes across a building during busy workdays. AirMatch aggregates whole-campus neighbor telemetry and solves an optimal global RF graph once every 24 hours—stabilizing the RF environment while still reacting instantly to radar/DFS hits.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Fast Roaming & AirMatch Execution (CAM-1 Lab 8 Distilled)',
                objectives: [
                  'Enable 802.11k/r/v on a test 802.1X SSID and capture roam behavior.',
                  'Inspect AirMatch telemetry and run a manual AirMatch optimization cycle.'
                ],
                steps: [
                  'Configure `dot11k`, `dot11r`, `dot11v` on a test WLAN SSID.',
                  'Verify AMON/telemetry reporting between Controllers/APs and run `show airmatch debug reporting-radios`.',
                  'Walk a client between two APs and verify `FT-802.1X` fast roam and ClientMatch BTM logs.'
                ]
              },
              references: [
                {
                  label: 'Aruba AirMatch & ClientMatch Technical Reference',
                  url: 'https://arubanetworking.hpe.com/techdocs/'
                }
              ]
            }
          ]
        },
        {
          id: 'wireless-security-pef',
          name: 'Wireless Security, PEF Firewall & CPSec',
          summary: 'WPA2/WPA3-Enterprise, Enhanced Open (OWE), Role-Based Stateful Firewall (PEF), DPI AppRF, and Control Plane Security (CPSec).',
          topics: [
            {
              id: 'wireless-security-pef-dpi-cpsec',
              title: 'WPA2/WPA3-Enterprise, OWE, User Roles, PEF Firewall Policies, DPI AppRF & CPSec',
              level: 'Senior',
              studyTime: '3.5h',
              tags: ['WPA3', 'OWE', 'PEF', 'User-Roles', 'DPI', 'AppRF', 'CPSec'],
              overview: 'Aruba’s wireless security architecture goes far beyond L2 WPA2/WPA3 encryption. Every wireless (and UBT-tunneled wired) session is assigned a User Role evaluated by the Policy Enforcement Firewall (PEF)—a stateful L4–L7 firewall embedded inside the datapath of Aruba Gateways and APs—combined with Deep Packet Inspection (AppRF) and CPSec cryptographic AP-to-Gateway control-plane protection.',
              keyConcepts: [
                {
                  term: 'WPA3-Enterprise & WPA3-SAE vs WPA2',
                  detail: 'WPA3-Enterprise mandates Protected Management Frames (PMF / 802.11w) to block deauth spoofing and supports 192-bit CNSA cryptography. WPA3-Personal replaces PSK with SAE (Dragonfly handshake), eliminating offline dictionary attacks.'
                },
                {
                  term: 'Enhanced Open (OWE - RFC 8110)',
                  detail: 'Provides unauthenticated opportunistic Diffie-Hellman encryption on open Guest SSIDs—protecting guest traffic over the air against passive sniffing. Mandatory for open SSIDs on the 6 GHz band.'
                },
                {
                  term: 'PEF (Policy Enforcement Firewall) & User Roles',
                  detail: 'Stateful firewall evaluated top-down per User Role (`logon` -> `authenticated` -> ClearPass-derived role). Uses reusable NetDestinations (IP/FQDN aliases) and Service/App ACLs with an implicit `deny any` at the bottom.'
                },
                {
                  term: 'DPI (Deep Packet Inspection) / AppRF',
                  detail: 'Embedded classification engine inside PEF identifying 3,000+ applications (Teams, YouTube, BitTorrent, SMB) regardless of port, allowing granular permit/deny, QoS DSCP remarking, or per-user bandwidth contracts.'
                },
                {
                  term: 'CPSec (Control Plane Security)',
                  detail: 'Automatically provisions X.509 certificates to Campus APs and wraps all AP-to-Controller/Gateway PAPI control traffic inside IKEv2/IPsec tunnels, combined with an `ap-whitelist` database so unauthorized APs cannot join the fabric.'
                }
              ],
              architectureDetails: [
                'Role Derivation Order (Critical Concept): When a client associates, it enters the `initial-role` (typically `logon`, permitting DHCP/DNS/802.1X/Captive Portal only). Upon authentication, the Role can be assigned via: (1) Server-derived VSA (`Aruba-User-Role` from ClearPass—highest priority), (2) User Derivation Rules (UDR based on MAC/DHCP option), or (3) AAA Profile default role.',
                'PEF Evaluation Logic: Policies inside a User Role are evaluated strictly in the order listed in `user-role <name>`. Always put global `common-policy` (permitting DNS/DHCP/ICMP or blocking RFC1918 lateral movement on Guest) or high-priority `app` deny rules BEFORE broad `any any permit` statements.',
                '6 GHz Security Mandate: The Wi-Fi Alliance strictly prohibits WEP, TKIP, WPA2-PSK, and unencrypted Open SSIDs on 6 GHz. Only WPA3-SAE, WPA3-Enterprise, and Enhanced Open (OWE) are valid on 6 GHz radios. If running a single transition SSID across 5 + 6 GHz, use WPA3-Enterprise Transition Mode or OWE Transition Mode carefully (noting some older clients dislike transition IEs).'
              ],
              cliConfigs: [
                {
                  title: 'PEF NetDestination, DPI Application Policy & User Role',
                  platform: 'AOS-8 / AOS-10 Gateway CLI',
                  code: `! 1. Define reusable Network Destination Alias
netdestination CORP-INTERNAL-NETS
  network 10.0.0.0 255.0.0.0
  network 172.16.0.0 255.240.0.0
  exit

! 2. Enable DPI AppRF globally
firewall dpi

! 3. Build Application & L3/L4 ACLs
ip access-list session BLOCK-STREAMING-DPI
  any any app youtube deny
  any any app netflix deny
  any any appcategory peer-to-peer deny
  exit

ip access-list session EMPLOYEE-BASE-ACL
  user any svc-dhcp permit
  user any svc-dns permit
  user alias CORP-INTERNAL-NETS any permit
  user any any permit
  exit

! 4. Bind Policies into a User Role (Top-Down Order Matters!)
user-role EMPLOYEE-CORP
  session-acl BLOCK-STREAMING-DPI
  session-acl EMPLOYEE-BASE-ACL
  exit

! 5. Verify CPSec Whitelist & Active User Roles
show whitelist-db cpsec
show user-table
show datapath session table <client-ip>`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Authenticated employee gets IP address via DHCP but cannot browse internet or reach internal servers',
                  causes: [
                    'User was placed in `logon` role instead of derived `EMPLOYEE-CORP` role (ClearPass VSA mismatch or Role name typo).',
                    'ACL inside User Role hit an explicit or implicit `deny` before reaching permit rule, or DPI blocked legitimate traffic.'
                  ],
                  resolution: [
                    'Run `show user-table ip <client-ip>` to inspect the exact assigned Role and auth method.',
                    'Run `show datapath session table <client-ip>` and look for `D` (Deny) flags on sessions to see which ACL rule dropped the flow.'
                  ]
                },
                {
                  symptom: 'AP fails to connect after enabling CPSec on Mobility Controller/Gateway',
                  causes: [
                    'Controller/Gateway system clock is off (NTP missing), causing AP X.509 certificate validation to fail.',
                    'Auto-cert-provisioning is disabled and AP MAC is not in `whitelist-db cpsec`.'
                  ],
                  resolution: [
                    'Verify `show clock` and NTP synchronization on Controllers/Gateways.',
                    'Inspect `show whitelist-db cpsec` and `show crypto isakmp sa` for AP IPsec SA failures.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can’t you broadcast a standard unencrypted Open Guest SSID or WPA2-PSK SSID on 6 GHz?',
                  a: 'The 6 GHz specification strictly bans legacy ciphers and unencrypted frames. Open Guest networks on 6 GHz must use Enhanced Open (OWE) for opportunistic air encryption, and PSK networks must use WPA3-SAE. Enterprise networks must use WPA3-Enterprise (with mandatory PMF 802.11w).',
                  difficulty: 'Senior'
                },
                {
                  q: 'In Aruba PEF, what is the difference between `any` and `user` in a session ACL rule, and why does it matter?',
                  a: 'The keyword `user` dynamically substitutes the IP address of the specific wireless/UBT client assigned that role, whereas `any` matches any IP. Using `user` prevents IP spoofing and ensures rules apply cleanly to traffic sourced from or destined to that authenticated session.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Role-Based PEF Firewall with DPI & CPSec Verification (CAM-1 Lab 5 & 7 Distilled)',
                objectives: [
                  'Configure a NetDestination alias, a DPI AppRF blocking policy, and an ordered User Role.',
                  'Verify CPSec tunnel protection and inspect denied flows in the datapath session table.'
                ],
                steps: [
                  'Enable `firewall dpi`, create `CORP-INTERNAL-NETS`, and create a `BLOCK-STREAMING-DPI` policy.',
                  'Attach the policy ahead of `EMPLOYEE-BASE-ACL` in `user-role EMPLOYEE-CORP`.',
                  'Authenticate a client, verify `show user-table`, attempt to open YouTube, and verify hit counts in `show rights EMPLOYEE-CORP` and `D` flags in `show datapath session table`.'
                ]
              },
              references: [
                {
                  label: 'Aruba PEF Firewall & AppRF DPI Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/'
                }
              ]
            }
          ]
        },
        {
          id: 'wireless-tshoot-migration',
          name: 'Wireless Troubleshooting & AOS-10 Migration',
          summary: 'Root-cause playbook for offline APs, poor Wi-Fi diagnostics, and brownfield AOS-8 to AOS-10 / Aruba Central migrations.',
          topics: [
            {
              id: 'wireless-tshoot-aos10-migration',
              title: 'Offline AP Root-Cause, Poor Wi-Fi Diagnostics & Brownfield AOS-8 to AOS-10/Central Migration',
              level: 'Principal',
              studyTime: '4h',
              tags: ['Troubleshooting', 'Offline-AP', 'Migration', 'AOS-10', 'Central', 'DHCP', 'NTP', 'CPSec'],
              overview: 'Senior engineers are judged on how fast they isolate an offline AP or degraded floor—and how cleanly they migrate live brownfield AOS-8 campuses to AOS-10/Aruba Central without breaking 802.1X, guest portals, or roaming.',
              keyConcepts: [
                {
                  term: 'Offline AP 6-Layer Diagnostic Funnel',
                  detail: 'Never guess blindly: walk systematically through (1) PoE/L1 (802.3at/bt budget & LLDP-MED), (2) VLAN/DHCP (IP/GW + Option 43/60 for AOS-8), (3) DNS/NTP (Cloud endpoint resolution & valid clock for TLS/CPSec), (4) Firewall Ports (TCP 443 Central / UDP 4500+8211 AOS-8), (5) CPSec/Whitelist, and (6) Licensing/Subscription.'
                },
                {
                  term: 'PoE Negotiation Traps (Wi-Fi 6E/7)',
                  detail: 'AP-655 and AP-735/755 require 802.3bt (Class 5/6) for full tri-radio + USB/second-port power, falling back to degraded radio/port states on 802.3af or un-negotiated 802.3at switches lacking LLDP-MED power TLV.'
                },
                {
                  term: 'Brownfield AOS-8 -> AOS-10 Cutover Strategy',
                  detail: 'Never do a big-bang flash across 500 APs at once. Run parallel AOS-8 and AOS-10 AP Groups/Sites (or floor-by-floor maintenance waves) using identical SSIDs + ClearPass RADIUS policies, ensuring client roaming boundaries are physically separated during transition.'
                },
                {
                  term: 'Hardware & Firmware Eligibility Gate',
                  detail: 'AOS-10 requires modern APs (AP-3xx series select models, AP-5xx, AP-6xx, AP-7xx) and 9004/9240/72xx gateways converted to AOS-10 image. Legacy AP-2xx / 70xx controllers are EOS for AOS-10 and must be retired first.'
                }
              ],
              architectureDetails: [
                'Offline AP Exact Root Causes: (1) AOS-8 CAP: Fails if DHCP Option 43/60 (`ArubaAP`) or DNS `aruba-master` does not resolve to MC VIP, or if firewall drops UDP 4500/8211, or if switchport PoE lacks LLDP. (2) AOS-10 AP: Fails if switchport lacks internet/proxy path to `device.arubanetworks.com` / `*.central.arubanetworks.com` on TCP 443, if NTP is blocked (TLS handshake fails!), or if the AP lacks an assigned Aruba Central subscription in HPE GreenLake.',
                'Poor Wi-Fi Performance Triage Order: Check (1) RF Layer (Channel Utilization >50%, non-Wi-Fi noise/radar, TX power asymmetry), (2) Retries & MCS Index (low MCS + high retries = low SNR or ACI), (3) Wired Uplink / PoE (100M half-duplex cable fault, CRC errors, or power-throttled radio), (4) Control/AAA Latency (slow ClearPass RADIUS response >200ms causing 802.1X timeouts).',
                'AOS-8 to AOS-10 Migration Playbook (6 Phases): Phase 1: Inventory AP/Controller models + ClearPass NAC dependencies + Central SaaS licenses in GreenLake. Phase 2: Deploy & onboard AOS-10 Gateways in Central (if Tunnel/UBT/Guest Portal needed) and validate ClearPass RadSec/RADIUS connectivity. Phase 3: Replicate RF profiles, SSIDs, PEF Roles in Central Groups/Sites (no direct XML import—translate intentionally to Bridge vs Tunnel mode). Phase 4: Pilot conversion of 1 floor/branch APs to AOS-10 image via Central pre-staging. Phase 5: Wave migration by building/floor (avoid mixing AOS-8 and AOS-10 APs on the same floor so 802.11r/roaming stays intact). Phase 6: Decommission MCR/AirWave once cutover completes.'
              ],
              cliConfigs: [
                {
                  title: 'AP Console / SSH Diagnostics for Offline & Slow Wi-Fi',
                  platform: 'APBoot / AOS-8 / AOS-10 AP',
                  code: `! On AOS-CX Edge Switch: verify PoE budget, LLDP, and MAC/VLAN
show power-over-ethernet interface 1/1/10
show lldp neighbor-info 1/1/10
show interface 1/1/10

! On AOS-8 Controller: check why AP is down or flapping
show ap database inactive
show ap database flags
show datapath tunnel | include <ap-ip>

! Directly on AP (AOS-10 or AOS-8)
show ap debug system-status
show ap debug cloud-server
show ap debug radio-stats 0      ! Radio 0 (5GHz/6GHz) Utilization & Retries
show ap debug client-table       ! Check client RSSI, SNR, TX/RX MCS rates`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Newly unboxed AOS-10 AP powers on (amber/green blinking) but never appears Online in Aruba Central',
                  causes: [
                    'AP is not assigned a GreenLake Central Subscription or is still mapped to an old Activate/On-Prem folder.',
                    'Firewall blocks TCP 443 outbound to Aruba Activate (`device.arubanetworks.com`) or Central WebSocket endpoint.',
                    'Missing DNS or NTP on the AP management VLAN.'
                  ],
                  resolution: [
                    'Check HPE GreenLake Devices & Subscriptions to confirm AP serial number has an active Central Foundation/Advanced license assigned.',
                    'Connect serial console or SSH to AP and run `show ap debug cloud-server` and `ping`/`nslookup` against Central FQDN.',
                    'Verify DHCP hands out valid DNS and firewall allows NTP (UDP 123) + HTTPS (TCP 443).'
                  ]
                },
                {
                  symptom: 'Client connects to Wi-Fi, gets valid IP, but suffers 30% packet loss and drops every few minutes',
                  causes: [
                    'Bad Cat6/6A patch cable forcing AP Ethernet uplink down to 100 Mbps or generating physical FCS/CRC errors.',
                    'AP operating in degraded PoE (802.3af 15.4W) mode shutting down 6 GHz / spatial streams.'
                  ],
                  resolution: [
                    'Check `show interface <port>` on the AOS-CX switch for `1000Mb/s`/`2.5Gb/s`/`5Gb/s` speed and zero input/CRC errors.',
                    'Check `show power-over-ethernet` on switch and `show ap debug system-status` on AP for `IPM` (Intelligent Power Monitoring) throttling.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'An AP shows offline in Aruba Central / Mobility Conductor. Walk me through your exact troubleshooting sequence from L1 to L7.',
                  a: '1) L1/PoE: Verify switchport link up, speed/duplex, zero CRC errors, and sufficient PoE wattage (802.3at/bt with LLDP-MED). 2) L2/L3: Confirm AP management VLAN, IP via DHCP, default gateway, and Option 43/60 (AOS-8). 3) Services: Verify DNS resolution and NTP clock sync (critical for TLS/CPSec cert validation). 4) Firewall: Verify TCP 443 to Central/Activate (AOS-10) or UDP 4500/8211 to MC (AOS-8). 5) Identity/Licensing: Check CPSec whitelist (AOS-8) or GreenLake Central device subscription assignment (AOS-10).',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the single biggest roaming risk when migrating a campus from AOS-8 to AOS-10, and how do you avoid it?',
                  a: 'Mixing AOS-8 Campus APs and AOS-10 APs on the same floor broadcasting the same SSID. Because AOS-8 terminates control plane on the MC while AOS-10 handles control plane locally on the AP, 802.11r/OKC key caches are not shared across the two architectures—forcing hard disconnects/full 802.1X re-auths when users walk between them. Always migrate whole floors or buildings cleanly per wave.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Simulating & Resolving Offline AP Failure Modes + Migration Checklist',
                objectives: [
                  'Diagnose simulated DHCP/NTP/Firewall/PoE AP onboarding failures.',
                  'Produce a complete building-wave cutover checklist for AOS-8 -> AOS-10.'
                ],
                steps: [
                  'Check switchport PoE allocation and LLDP-MED negotiation with `show power-over-ethernet`.',
                  'Block UDP 123 (NTP) or TCP 443 temporarily in lab and inspect the resulting TLS/cert failure in `show ap debug cloud-server`.',
                  'Draft a wave plan separating Bridge vs Tunnel SSIDs and verifying ClearPass NAS IP / RadSec readiness.'
                ]
              },
              references: [
                {
                  label: 'AOS-8 to AOS-10 Migration Best Practices Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/design/forwarding/'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 3: ARUBA CLEARPASS POLICY MANAGER (6.11 / 6.12)
    // =========================================================================
    {
      id: 'aruba-clearpass',
      name: 'Aruba ClearPass Policy Manager (6.11 / 6.12)',
      icon: '🛡️',
      summary: 'Authentication vs Enforcement policy engine, Downloadable User Roles (DUR), Endpoint Profiling & OnGuard, 802.1X/MAB/EAP-TLS/RadSec/CoA, TACACS+, Guest, and Cisco ISE vs ClearPass.',
      subcategories: [
        {
          id: 'clearpass-policy-engine',
          name: 'Policy Engine, Enforcement & Device Profiling',
          summary: 'Service evaluation pipeline, Authentication vs Enforcement Policies/Profiles (DURs), and passive/active device profiling.',
          topics: [
            {
              id: 'clearpass-auth-vs-enforcement',
              title: 'ClearPass Service Pipeline: Authentication vs Role Mapping vs Enforcement Policies & Profiles (DURs)',
              level: 'Principal',
              studyTime: '3h',
              tags: ['ClearPass', '6.12', 'Enforcement-Policy', 'DUR', 'Role-Mapping', 'Service-Rules'],
              overview: 'ClearPass Policy Manager (CPPM 6.11/6.12) is widely regarded as the most flexible vendor-agnostic NAC engine in enterprise networking. Mastering ClearPass requires understanding its strict 5-stage Service Pipeline—especially the clean separation between Authentication (who are you?), Role Mapping (what context/groups apply to you?), and Enforcement (what exact network policy do we push back to the switch, AP, or firewall?).',
              keyConcepts: [
                {
                  term: 'Service Selection Rules',
                  detail: 'Ordered top-down list of Services matching incoming RADIUS/TACACS+/WebAuth requests by attributes like `Connection:SSID`, `NAS-IP-Address`, `Service-Type`, or `Radius:IETF:NAS-Port-Type` (Wireless vs Ethernet). Only the FIRST matching Service processes the request.'
                },
                {
                  term: 'Authentication Method & Sources',
                  detail: 'Defines HOW credentials are validated (EAP-TLS, PEAP, PAP, MAC-Auth) and WHERE identities live (Active Directory, Microsoft Entra ID via ClearPass Extension, LDAP, Local SQL, Onboard CA). Succeeding authentication ONLY means "valid credentials"—it does not grant network access by itself!'
                },
                {
                  term: 'Role Mapping Policy',
                  detail: 'Translates raw Authorization Source attributes (e.g., `AD:memberOf=CN=IT-Admins`, `Endpoint:Device-Category=IP-Camera`, `Posture:Healthy`) into clean internal ClearPass Roles (`[Employee]`, `[Corp-Device]`, `[IoT-Camera]`).'
                },
                {
                  term: 'Enforcement Policy (First-Match vs Evaluate-All)',
                  detail: 'The decision brain: evaluates ClearPass Roles, endpoint posture, time-of-day, and device profiling against ordered conditions to trigger one or more Enforcement Profiles. Default fallback profile (often `[Deny Access Profile]`) applies if no rules match.'
                },
                {
                  term: 'Enforcement Profiles & Downloadable User Roles (DUR)',
                  detail: 'The output actions sent to the NAD (Network Access Device): standard RADIUS VLAN/Filter-ID, `Aruba-User-Role` VSA (name only), or **Aruba Downloadable User Role (DUR)** where ClearPass dynamically pushes the entire L2/L3/L4 ACL + VLAN + UBT config over HTTPS/REST to AOS-CX switches on demand!'
                }
              ],
              architectureDetails: [
                'ClearPass Pipeline Step-by-Step: (1) NAD sends RADIUS Access-Request -> (2) Service Categorization matches first Service -> (3) Authentication checks Identity/Cert -> (4) Authorization Sources (AD, Endpoint DB, Intune MDM API) enrich context -> (5) Role Mapping assigns internal ClearPass Roles -> (6) Enforcement Policy selects Enforcement Profile(s) -> (7) RADIUS Access-Accept returns VSA/VLAN/DUR (or Post-Auth Session Log triggers CoA).',
                'Evaluate-All vs First-Applicable in Enforcement Policies: Use `First applicable` when assigning mutually exclusive network placements (e.g., Employee VLAN vs Guest VLAN vs Quarantine). Use `Evaluate all` when stacking independent actions—for example, returning a VLAN/DUR Enforcement Profile AND triggering a Palo Alto User-ID Syslog/API Enforcement Profile AND writing an Endpoint attribute simultaneously.',
                'Downloadable User Roles (DUR) Internals on AOS-CX: Instead of maintaining static ACLs across 200 switches, ClearPass sends `HPE-User-Role = "EMP_CORP-3011-1"` in the RADIUS Access-Accept. The AOS-CX switch checks its local cache; if missing or version changed, it connects to ClearPass over HTTPS (TCP 443) using a dedicated `CPPM_DUR` user credential to download and cache the role definition.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX Switch Configuration for ClearPass Downloadable User Roles (DUR)',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  ! Configure ClearPass HTTPS Downloadable Role Server & Credentials
  radius-server host 10.254.1.32 key ciphertext <secret>
  aaa group server radius CPPM_GROUP
    server 10.254.1.32
    exit

  aaa authentication port-access dot1x authenticator radius server-group CPPM_GROUP
  aaa authentication port-access mac-auth radius server-group CPPM_GROUP
  aaa authentication port-access client-role cppm-dur username dur_downloader password ciphertext <pass>

  ! Verify Downloaded Roles & Client Sessions on Switch
exit
show port-access role clearpass
show aaa authentication port-access interface all client-status`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'User authenticates successfully (green check in Access Tracker) yet receives Deny Access or wrong VLAN',
                  causes: [
                    'Request matched an unintended higher-ordered Service in Service Rules.',
                    'Role Mapping or Enforcement Policy condition used wrong case/regex for AD `memberOf` DN, hitting the default `[Deny Access Profile]`.',
                    'Using `First applicable` when multiple Enforcement Profiles were meant to apply.'
                  ],
                  resolution: [
                    'Open **Monitoring -> Live Monitoring -> Access Tracker** and inspect the exact request: check `Service Name`, `Computed Attributes`, `Roles`, and `Enforcement Profiles`.',
                    'Ensure Authorization Source (`AD`) is listed under the Service Authorization tab, not just Authentication.'
                  ]
                },
                {
                  symptom: 'AOS-CX fails to apply ClearPass Downloadable User Role (`DUR_DOWNLOAD_FAILED`)',
                  causes: [
                    'AOS-CX switch cannot reach ClearPass over HTTPS TCP 443 or trusts wrong ClearPass HTTPS certificate.',
                    'Mismatch in `cppm-dur` downloader username/password or syntax error in Advanced DUR text.'
                  ],
                  resolution: [
                    'Run `show port-access role clearpass` and `show events -d hpe-port-access` on AOS-CX.',
                    'Verify ClearPass HTTPS certificate is installed in AOS-CX truststore (`crypto pki ta-profile`) and test with Standard (syntax-validated) DUR mode first.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the difference between Role Mapping Policy and Enforcement Policy in ClearPass.',
                  a: 'Role Mapping translates identity and context attributes (like AD group membership, MDM compliance, or endpoint type) into abstract internal ClearPass Roles (e.g., `[Corporate-Laptop]`, `[Unhealthy]`). Enforcement Policy evaluates those Roles to decide the actual network output—selecting Enforcement Profiles such as returning a VLAN, a Downloadable User Role, a firewall tag, or a RADIUS Reject.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do Aruba Downloadable User Roles (DUR) work and why are they superior to static local roles or Cisco dACLs?',
                  a: 'With DUR, ClearPass acts as the central policy source of truth: the RADIUS Access-Accept returns only a versioned role pointer (`HPE-User-Role`), and the AOS-CX switch fetches the full role definition (ACL, VLAN, QoS, UBT gateway-zone) over HTTPS and caches it per version. Unlike Cisco dACLs (which only carry L3/L4 ACLs and must be re-sent in every RADIUS packet), DURs bundle VLAN, PoE, QoS, UBT tunnel targets, and ACLs together and cache cleanly per role version.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Building a ClearPass Service with Role Mapping & DUR Enforcement',
                objectives: [
                  'Configure a Service matching Wired 802.1X, bind AD + EndpointsDB authorization, and map Roles to DUR Profiles.',
                  'Verify live Access Tracker evaluation and DUR caching on AOS-CX.'
                ],
                steps: [
                  'Create a 802.1X Wired Service in ClearPass matching `Radius:IETF:NAS-Port-Type EQUALS Ethernet`.',
                  'Configure Role Mapping checking `Authorization:AD:memberOf` -> `[IT-Admin]` and `[Employee]`.',
                  'Create an Aruba Downloadable Role Enforcement Profile and verify `show port-access role clearpass` on the AOS-CX switch.'
                ]
              },
              references: [
                {
                  label: 'ClearPass 6.12 User Guide — Services & Enforcement',
                  url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
                }
              ]
            },
            {
              id: 'clearpass-device-profiling',
              title: 'ClearPass Device Profiling (DHCP, HTTP, MAC OUI, SNMP) & OnGuard Posture',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['ClearPass', 'Profiling', 'DHCP-Fingerprinting', 'OnGuard', 'SNMP', 'MAC-OUI'],
              overview: 'You cannot enforce NAC policies on headless IoT devices (printers, IP phones, badge readers, HVAC controllers) if you don’t know what they are. ClearPass Device Profiling collects passive and active network telemetry to fingerprint endpoints into Category/Family/Name—and pairs with ClearPass OnGuard (or MDM APIs like Intune) for continuous OS posture compliance.',
              keyConcepts: [
                {
                  term: 'DHCP Fingerprinting (IP Helper / Relay)',
                  detail: 'Most reliable passive profiling signal. Adding ClearPass as a secondary `ip helper-address` (DHCP relay) forwards DHCP Discover/Request packets so ClearPass inspects **Option 55** (Parameter Request List order) and **Option 60** (Vendor Class ID) to distinguish Windows 11 vs iOS vs Zebra printer.'
                },
                {
                  term: 'MAC OUI & RADIUS Profiling',
                  detail: 'Inspects the first 24 bits of the MAC address (IEEE vendor OUI) and RADIUS `Calling-Station-Id` / `Aruba-Device-Type`. Easy to spoof alone—always combine with DHCP/HTTP/SNMP rather than trusting MAC OUI by itself!'
                },
                {
                  term: 'HTTP User-Agent & mDNS/LLDP/SNMP',
                  detail: 'ClearPass collects HTTP User-Agent strings (via captive portal or SPAN/mirror), SNMP traps/linkUp/MAC-table polls from switches, and LLDP-MED chassis/system descriptions sent by IP phones and APs.'
                },
                {
                  term: 'ClearPass OnGuard (Posture Agent)',
                  detail: 'Persistent or dissolvable endpoint agent verifying OS patch level, CrowdStrike/Defender AV status, BitLocker disk encryption, and firewall state via HTTPS/WebAuth, updating ClearPass Posture status (`Healthy` / `Quarantine`).'
                },
                {
                  term: 'Profile Change Triggers CoA',
                  detail: 'When an unknown IoT device initially hits MAC-Auth, ClearPass grants a restricted profiling VLAN/Role so it can pull DHCP. Once DHCP Option 55 identifies it as a `Printer`, ClearPass fires a **RADIUS CoA** to move it immediately to the Printers role.'
                }
              ],
              architectureDetails: [
                'IP Helper Best Practice (Zero Extra Cost): Configure `ip helper-address <ClearPass-VIP>` on every user/IoT SVI on your VSX Core alongside your primary DHCP servers. The switch forwards a UDP 67 copy of every DHCP packet to ClearPass without touching DHCP server stability. Note: Enable ClearPass `Endpoint Profiler` + `Passive DHCP` on the cluster VIP.',
                'Don’t Authenticate on MAC OUI Alone: Attackers can spoof an Axis Camera MAC OUI on a Kali laptop in 2 seconds. Production rule: Allow MAB ONLY when `Endpoint:Device-Category` matches the expected profile AND `Endpoint:Conflict` is false—and if DHCP/HTTP fingerprint later indicates a Linux/Windows laptop using that camera MAC, ClearPass triggers CoA to quarantine the port!',
                'ClearPass Device Insight (CPDI) / AI Profiling: For modern 2026–2027 IoT visibility, ClearPass integrates with cloud ML telemetry (CPDI / Central Client Insights) to classify proprietary OT/medical devices where traditional DHCP Option 55 signatures overlap.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX VSX Core DHCP Relay to ClearPass for Profiling',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  ! On every User / IoT SVI on VSX Core
  interface vlan 30
    description "IOT-DEVICES"
    ip address 10.30.0.2/24
    active-gateway ip 10.30.0.1
    active-gateway mac 02:02:00:00:00:30
    ! Primary DHCP Server + ClearPass Passive Profiler VIP
    ip helper-address 10.254.1.10
    ip helper-address 10.254.1.32
    exit

  ! Enable SNMPv3 / LLDP / HTTP-Proxy telemetry if used
  lldp`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Endpoints appear in ClearPass with MAC address only—OS Family and Device Category remain `Unknown`',
                  causes: [
                    'Core/Distribution SVIs missing `ip helper-address <ClearPass-VIP>` for DHCP fingerprinting.',
                    'Devices have static IPs configured, so they never send DHCP Discover/Request packets.',
                    'ClearPass Profiling engine (`Policy Manager -> Administration -> Server Manager -> Server Configuration -> Service Parameters`) is disabled or UDP 67 blocked by firewall.'
                  ],
                  resolution: [
                    'Verify `ip helper-address` on SVIs and confirm UDP 67 reaches ClearPass using `tcpdump` / ClearPass Packet Capture.',
                    'For static-IP IoT devices, enable SNMP/Nmap active subnet scanning or LLDP/CDP RADIUS accounting attributes (`Aruba-Device-Type`).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How do you securely deploy MAB for headless IoT devices without letting someone spoof a printer’s MAC address on a laptop?',
                  a: 'First, collect multi-factor profiling (DHCP Option 55/60 via `ip helper-address`, LLDP/CDP, HTTP User-Agent, and SNMP) rather than trusting MAC OUI alone. Second, enable ClearPass Profile Conflict detection and enforce `Endpoint:OS-Family EQUALS Printer` in Enforcement Policy. Third, configure Profile-Change CoA: if a laptop spoofs the printer MAC and sends Windows/Linux DHCP options, ClearPass detects the OS fingerprint conflict and immediately fires a CoA to quarantine or drop the port.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Enabling DHCP Fingerprinting & Conflict-Aware MAB in ClearPass',
                objectives: [
                  'Add ClearPass as a secondary `ip helper-address` on an AOS-CX SVI.',
                  'Verify DHCP Option 55 classification in ClearPass Configuration -> Identity -> Endpoints and trigger CoA on profile update.'
                ],
                steps: [
                  'Configure `ip helper-address <CPPM-IP>` on the test VLAN SVI.',
                  'Connect a client via MAB, observe initial unknown role, then release/renew DHCP.',
                  'Verify ClearPass populates Category/Family/Name and check `Monitoring -> Live Monitoring -> Access Tracker` for the automatic CoA trigger.'
                ]
              },
              references: [
                {
                  label: 'ClearPass 6.12 Endpoint Profiling & OnGuard Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
                }
              ]
            }
          ]
        },
        {
          id: 'clearpass-dot1x-radsec-tacacs',
          name: '802.1X, RadSec, CoA, TACACS+ & Guest',
          summary: '802.1X/MAB/EAP-TLS workflows, encrypted RadSec (TCP 2083), RADIUS CoA (UDP 3799), TACACS+ device admin, and ClearPass Guest L3 Captive Portal.',
          topics: [
            {
              id: 'clearpass-dot1x-eaptls-radsec-coa',
              title: '802.1X, MAC Auth (MAB), EAP-TLS, RadSec (TCP 2083) & RADIUS CoA',
              level: 'Principal',
              studyTime: '3.5h',
              tags: ['802.1X', 'MAB', 'EAP-TLS', 'RadSec', 'CoA', 'RFC-5176', 'RFC-6614'],
              overview: 'Production 802.1X deployments in 2026–2027 have moved decisively away from password-based PEAP-MSCHAPv2 (whose SSO/cached NTLMv1 and MSCHAPv2 credentials are blocked by Windows Credential Guard, alongside legacy TLS deprecation) toward certificate-based **EAP-TLS** over encrypted **RadSec (TCP 2083)**, paired with dynamic **RADIUS CoA (UDP 3799)** for real-time quarantine and role transitions.',
              keyConcepts: [
                {
                  term: 'EAP-TLS (Mutual Certificate Authentication)',
                  detail: 'Both ClearPass (RADIUS server certificate) and the endpoint (client X.509 certificate pushed via Intune/ADCS/ClearPass Onboard) verify each other via PKI during the TLS handshake. Immune to password phishing, Credential Guard blocks, and AD password rotation outages.'
                },
                {
                  term: '802.1X + MAB Precedence & Timers',
                  detail: 'On wired AOS-CX ports, `auth-precedence dot1x mac-auth` tries EAPOL 802.1X first (~3-9s), falling back to MAB for non-supplicant printers/IoT. Using `mac-auth dot1x` prioritizes instant MAB connectivity then upgrades to 802.1X if EAPOL-Start arrives.'
                },
                {
                  term: 'RadSec (RADIUS over TLS — RFC 6614)',
                  detail: 'Wraps RADIUS auth + accounting inside a persistent mutual-TLS TCP 2083 tunnel—replacing cleartext-metadata UDP 1812/1813 and weak shared secrets. Essential for cloud-hosted ClearPass (AWS/Azure), Zero Trust WAN traversal, and PCI-DSS 4.0 compliance.'
                },
                {
                  term: 'RADIUS CoA (Change of Authorization — RFC 5176)',
                  detail: 'Unsolicited UDP 3799 packet sent FROM ClearPass TO the switch/AP/Gateway to modify an active session without waiting for re-auth: `Bounce-Port` (links down/up for DHCP renew), `Reauthenticate`, or `Terminate-Session` (disconnect).'
                }
              ],
              architectureDetails: [
                'EAP-TLS Certificate Validation Best Practices (ClearPass 6.12): Never enable `Disable Authorization` blindly without verifying that the certificate’s SAN/CN maps to an active AD/Intune device record—otherwise a revoked or stolen laptop cert remains valid until expiry! Configure OCSP / CRL distribution points in ClearPass Trust List and perform an AD/Intune `Authorization` lookup on `Certificate:Subject-CN` or `SAN-URI` (Intune Device ID).',
                'RadSec mTLS Handshake: Both ClearPass and the Network Access Device (AOS-CX switch or AOS-10 AP/Gateway) hold signed certificates from a mutually trusted CA. Once TCP 2083 is up, RADIUS requests and CoA messages can traverse the encrypted RadSec tunnel cleanly across NAT/WAN.',
                'CoA Port-Bounce vs Reauthenticate: If changing a user’s **VLAN** (e.g., Guest registration -> Employee VLAN, or Quarantine VLAN), you MUST send a CoA `Bounce-Port` (wired) or `Disconnect/Terminate` (wireless) so the client OS knows to run DHCP again on the new subnet! If only changing an ACL/User-Role on the SAME VLAN, CoA `Reauthenticate` or role-update suffices.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX RadSec (TCP 2083) + CoA (UDP 3799) + 802.1X Port Config',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  ! 1. RadSec Server Definition (TLS over TCP 2083, mTLS certs via PKI TA profile)
  radius-server host 10.254.1.32 tls
    exit
  aaa group server radius CPPM_RADSEC
    server 10.254.1.32 tls
    exit

  ! 2. Enable Dynamic Authorization (CoA) from ClearPass
  radius dyn-authorization enable
  radius dyn-authorization client 10.254.1.32 key ciphertext <coa-secret>

  ! 3. Global & Per-Interface Port-Access
  aaa authentication port-access dot1x authenticator radius server-group CPPM_RADSEC
  aaa authentication port-access mac-auth radius server-group CPPM_RADSEC

  interface 1/1/1-1/1/24
    aaa authentication port-access auth-mode multi-domain
    aaa authentication port-access auth-precedence dot1x mac-auth
    aaa authentication port-access dot1x authenticator enable
    aaa authentication port-access mac-auth enable
    exit

! Verify RadSec TLS Connection & CoA Statistics
show radius-server
show radius dyn-authorization`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Windows 11 corporate laptops fail PEAP or EAP-TLS immediately without reaching ClearPass Access Tracker',
                  causes: [
                    'Switch port missing `dot1x authenticator enable` or supplicant disabled in Windows Wired AutoConfig (`dot3svc`).',
                    'Endpoint rejects ClearPass RADIUS Server Certificate because issuing CA is missing from Windows Trusted Root store or SAN mismatches.'
                  ],
                  resolution: [
                    'Verify `show aaa authentication port-access interface 1/1/x client-status` shows EAPOL frames arriving.',
                    'Inspect Windows Event Viewer (`Microsoft-Windows-Wired-AutoConfig/Operational`) for exact TLS alert or Root CA trust error.'
                  ]
                },
                {
                  symptom: 'ClearPass sends CoA after Guest login or OnGuard posture change, but client stays stuck in old role',
                  causes: [
                    'Firewall blocks UDP 3799 from ClearPass to switch/controller IP.',
                    'NAD is missing `radius dyn-authorization client` or has a CoA shared-secret mismatch.',
                    'Calling-Station-Id / Acct-Session-Id mismatch because RADIUS Accounting is not enabled on the NAD.'
                  ],
                  resolution: [
                    'Enable RADIUS Accounting (`aaa accounting port-access`) so ClearPass learns exact `Acct-Session-Id` values.',
                    'Check `show radius dyn-authorization` on AOS-CX or `show aaa rfc-3576-server statistics` on Aruba Gateway for CoA NAK/dropped packets.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is PEAP-MSCHAPv2 being phased out in favor of EAP-TLS in 2026–2027?',
                  a: 'PEAP-MSCHAPv2 relies on NT-hash challenge/response which loses cached SSO and machine credentials under Windows Credential Guard (forcing interactive credential prompts or failed enterprise SSO; disabling Credential Guard violates OS hardening), breaks when cloud-only Entra ID users have no on-prem AD password, and exposes user logins to Evil-Twin phishing if clients skip server cert validation. EAP-TLS uses mutual X.509 certificates (pushed via Intune/SCEP/PKI), eliminating password dependency and enabling true cryptographic identity.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why is RADIUS Accounting mandatory for reliable ClearPass CoA?',
                  a: 'To build a valid RFC 5176 CoA packet, ClearPass must match the active session on the switch/controller using attributes like `Acct-Session-Id` and `Framed-IP-Address`, which are populated and kept fresh via RADIUS Accounting Start and Interim-Update packets.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Securing 802.1X with EAP-TLS, RadSec & CoA',
                objectives: [
                  'Configure RadSec (TCP 2083) between AOS-CX/AOS-10 and ClearPass 6.12.',
                  'Verify EAP-TLS mutual auth and test CoA port-bounce / session termination.'
                ],
                steps: [
                  'Import the internal Root/Issuing CA certificate into both AOS-CX PKI truststore and ClearPass Trust List.',
                  'Configure `radius-server host <CPPM> tls` and `radius dyn-authorization` on AOS-CX.',
                  'Authenticate a client via EAP-TLS, verify TCP 2083 ESTABLISHED, and trigger `Change Status -> Disconnect` from ClearPass Live Monitoring to observe CoA execution.'
                ]
              },
              references: [
                {
                  label: 'ClearPass 6.12 RadSec & EAP-TLS Deployment Guide',
                  url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
                }
              ]
            },
            {
              id: 'clearpass-tacacs-guest',
              title: 'TACACS+ Device Administration & ClearPass Guest (L3 Captive Portal)',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['TACACS+', 'ClearPass-Guest', 'Captive-Portal', 'L3-Auth', 'MAC-Caching', 'RBAC'],
              overview: 'ClearPass handles two additional mission-critical enterprise workloads beyond 802.1X: (1) TACACS+ (TCP 49) centralized network device administration with per-command authorization and audit logging across Aruba/Cisco/Juniper CLI, and (2) ClearPass Guest L3 Captive Portal workflows with Sponsor Approval, Self-Registration, and MAC Caching.',
              keyConcepts: [
                {
                  term: 'TACACS+ vs RADIUS for Device Admin',
                  detail: 'Classic TACACS+ (RFC 8907) uses TCP 49, leaves a 12-byte cleartext header, applies MD5 XOR body obfuscation (not modern cryptographic encryption; protect inside trusted management/IPsec paths or migrate to RFC 9887 TACACS+ over TLS 1.3), and separates Authentication, Authorization, and Accounting—allowing per-command CLI whitelisting/blacklisting (e.g., permitting `show` while blocking `write erase`).'
                },
                {
                  term: 'AOS-CX TACACS+ Privilege Levels & Groups',
                  detail: 'ClearPass TACACS+ Enforcement Profile returns `priv-lvl = 15` (maps to AOS-CX `administrators` group) or `priv-lvl = 1` (`operators`) or custom AOS-CX authorization groups, while logging every executed CLI command to ClearPass Accounting.'
                },
                {
                  term: 'ClearPass Guest L3 Captive Portal Flow',
                  detail: 'Client connects to Open/OWE Guest SSID -> Gateway places client in `guest-logon` pre-auth role (allowing ONLY DNS, DHCP, and HTTPS to ClearPass VIP) -> HTTP redirect sends browser to ClearPass Guest Web Login -> Upon login/sponsor approval, ClearPass triggers RADIUS CoA (`[Aruba Terminate Session]` or role change) to move client to `guest-authenticated` internet role.'
                },
                {
                  term: 'Guest MAC Caching',
                  detail: 'Avoids forcing guests to re-login to the captive portal every time their phone wakes from sleep. On first portal authentication, ClearPass writes a `MAC-Auth Expiry` timestamp to the Endpoint DB; subsequent associations match the `[MAC Caching]` rule and bypass the portal automatically until expiration.'
                }
              ],
              architectureDetails: [
                'L3 Captive Portal Critical Caveat (From CAM-1 Lab 9.2): The Aruba Gateway/Controller Captive Portal Profile MUST resolve the ClearPass Guest FQDN via a valid trusted SSL certificate (e.g., `guest.corp.com` signed by a public CA like DigiCert/Let’s Encrypt). Self-signed certificates on the Captive Portal VIP trigger iOS/Android CNA (Captive Network Assistant) failures and browser HSTS blocks!',
                'Pre-Auth Role Isolation: Your `guest-logon` role must allow UDP 53 (DNS), UDP 67/68 (DHCP), TCP 80/443 strictly to the ClearPass Guest VIP (and OCSP/CRL URLs if needed), and `deny` all other RFC1918 and Internet destinations so unauthenticated devices cannot bypass the portal.',
                'TACACS+ Fallback Survivability: Always configure `aaa authentication login default group TACACS_GROUP local` so engineers can log in with a break-glass local admin account if ClearPass is unreachable—never lock yourself out with TACACS-only.'
              ],
              cliConfigs: [
                {
                  title: 'AOS-CX TACACS+ Device Admin & Command Authorization',
                  platform: 'AOS-CX 10.15',
                  code: `configure terminal
  tacacs-server host 10.254.1.32 key ciphertext <tacacs-secret>
  aaa group server tacacs CPPM_TACACS
    server 10.254.1.32
    exit

  ! Authenticate SSH/Console via TACACS+, fallback to Local ONLY if unreachable
  aaa authentication login default group CPPM_TACACS local
  aaa authorization commands default group CPPM_TACACS local
  aaa accounting all-events default start-stop group CPPM_TACACS

! Verify TACACS+ Servers
show tacacs-server`
                },
                {
                  title: 'AOS-8 / AOS-10 Gateway L3 Captive Portal Profile (CAM-1 Lab 9.2)',
                  platform: 'AOS-8 / AOS-10 Gateway',
                  code: `aaa authentication captive-portal CPPM-GUEST-PORTAL
  default-role guest-authenticated
  login-page "https://guest.corp.com/guest/corp_guest_login.php"
  server-group CPPM-RADIUS-GRP
  redirect-pause 5
  exit

user-role guest-logon
  captive-portal CPPM-GUEST-PORTAL
  session-acl logon-control     ! Permits DHCP/DNS + HTTPS to ClearPass VIP only
  exit`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Guest joins Wi-Fi, sees "Sign in to network" popup, but page fails with SSL error or blank screen',
                  causes: [
                    'ClearPass Guest HTTPS certificate is self-signed or CN/SAN does not match `login-page` FQDN.',
                    '`guest-logon` role blocks DNS resolution or blocks TCP 443 to ClearPass VIP.',
                    'Guest browser tries DoH (DNS-over-HTTPS) bypassing Gateway captive portal DNS/HTTP intercept.'
                  ],
                  resolution: [
                    'Install a publicly trusted TLS certificate matching `guest.corp.com` on ClearPass HTTPS.',
                    'Verify `guest-logon` ACL permits DNS and TCP 80/443 to ClearPass VIP, and block UDP/TCP 443 to external DoH resolvers inside `guest-logon`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk through the exact packet/authentication sequence of an L3 ClearPass Guest Captive Portal + MAC Caching flow.',
                  a: '1) Client connects to Open/OWE Guest SSID; Gateway runs initial MAC-Auth to ClearPass, which fails or sees no valid MAC-Caching expiry, so ClearPass returns `guest-logon` role. 2) Client gets DHCP IP and tries HTTP; Gateway intercepts HTTP and redirects to `https://guest.corp.com/...`. 3) Guest authenticates via Self-Reg/Sponsor; ClearPass updates `Endpoints:MAC-Auth Expiry` and sends a RADIUS CoA to the Gateway. 4) Gateway moves the client to `guest-authenticated` internet role. 5) Later reconnects match the MAC-Caching timestamp in ClearPass and skip steps 2–3.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: TACACS+ Per-Command Control & ClearPass Guest Captive Portal',
                objectives: [
                  'Configure AOS-CX TACACS+ login, command authorization, and accounting against ClearPass.',
                  'Configure an L3 Captive Portal profile and test pre-auth -> CoA -> authenticated role transition.'
                ],
                steps: [
                  'Configure TACACS+ on AOS-CX and create ClearPass TACACS+ Services for NetOps (`priv-lvl 15`) vs Helpdesk (`show` commands only).',
                  'Test running `configure terminal` as Helpdesk and verify command denial + accounting audit log in ClearPass.',
                  'Verify `guest-logon` HTTP redirect to ClearPass Guest and inspect the CoA transition in Access Tracker.'
                ]
              },
              references: [
                {
                  label: 'ClearPass Guest 6.12 & TACACS+ Deployment Guides',
                  url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
                }
              ]
            }
          ]
        },
        {
          id: 'clearpass-vs-ise',
          name: 'Cisco ISE vs Aruba ClearPass',
          summary: 'Architectural, operational, licensing, and multi-vendor comparison between Cisco ISE 3.4 and HPE Aruba ClearPass 6.12.',
          topics: [
            {
              id: 'cisco-ise-vs-aruba-clearpass',
              title: 'Cisco ISE 3.4 vs Aruba ClearPass 6.12: Senior Architect Comparison',
              level: 'Principal',
              studyTime: '2h',
              tags: ['ClearPass', 'Cisco-ISE', 'NAC', 'Comparison', 'Architecture', 'Interview'],
              overview: 'Enterprise architects frequently evaluate Cisco Identity Services Engine (ISE 3.3/3.4) against HPE Aruba ClearPass Policy Manager (6.11/6.12). While both solve 802.1X, MAB, Profiling, TACACS+, and Guest NAC, their underlying database models, licensing structures, multi-vendor support, and authorization mechanisms differ sharply.',
              keyConcepts: [
                {
                  term: 'Multi-Vendor DNA',
                  detail: 'ClearPass was engineered from day one as vendor-agnostic (managing Aruba, Cisco IOS-XE, Juniper, Palo Alto, Fortinet, Mist equally cleanly). Cisco ISE works natively best on Catalyst/Meraki (via TrustSec SGTs/dACLs) and requires extra adaptation for non-Cisco switches.'
                },
                {
                  term: 'Licensing Simplicity vs Tiered Complexity',
                  detail: 'ClearPass uses concurrent active endpoint Access licenses (plus one-time Platform licenses) where Guest, Profiling, Onboard, and TACACS+ are largely bundled/straightforward. Cisco ISE 3.x uses Essentials / Advantage / Premier subscription tiers plus Device Admin licenses.'
                },
                {
                  term: 'Policy Structure (Service Pipeline vs Policy Sets)',
                  detail: 'ClearPass separates Services -> Role Mapping -> Enforcement Policies/Profiles (reusable objects). ISE uses Policy Sets -> Authentication Policy -> Authorization Policy (Conditions -> Results).'
                },
                {
                  term: 'Dynamic Enforcement Output',
                  detail: 'ClearPass excels at Aruba Downloadable User Roles (DUR) and standard RADIUS attributes/CoA; Cisco ISE excels at Downloadable ACLs (dACLs) and Cisco TrustSec Security Group Tags (SGTs / pxGrid).'
                }
              ],
              architectureDetails: [
                'Cluster & High Availability Model: ClearPass uses a Publisher / Subscriber database replication model (1 Publisher + N Subscribers; any node can act as RADIUS/TACACS+ PSN, making sizing very simple). Cisco ISE uses dedicated/persona-separated PAN (Policy Admin), MnT (Monitoring/Troubleshooting), and PSN (Policy Service Nodes).',
                'When to Choose ClearPass: Heterogeneous wired/wireless estates (e.g., Cisco switching + Aruba Wi-Fi, or Aruba AOS-CX + AOS-10), teams wanting simpler troubleshooting (Access Tracker single-screen trace), or organizations avoiding recurring per-seat ISE Premier/Advantage renewals.',
                'When to Choose Cisco ISE: All-Cisco SD-Access / Catalyst 9000 / Firepower / TrustSec SGT shops deeply invested in pxGrid ecosystem sharing.'
              ],
              cliConfigs: [
                {
                  title: 'Interoperability Check: ClearPass Authorizing a Cisco IOS-XE Switch (dACL) vs AOS-CX (DUR)',
                  platform: 'ClearPass Enforcement Comparison',
                  code: `# ClearPass Enforcement Profile targeting Cisco IOS-XE (IBNS 2.0):
#   Radius:Cisco:Cisco-AVPair = "ip:inacl#1=permit tcp any any eq 443"
#   Radius:IETF:Tunnel-Private-Group-ID = "10"

# ClearPass Enforcement Profile targeting Aruba AOS-CX:
#   Radius:HPE:HPE-User-Role = "CORP_EMPLOYEE_DUR"
#   (Switch downloads VLAN + ACL + QoS + UBT target over HTTPS)`
                }
              ],
              comparisonTable: {
                title: 'Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 — Architectural Matrix',
                headers: ['Dimension', 'Cisco ISE 3.3 / 3.4', 'HPE Aruba ClearPass 6.11 / 6.12'],
                rows: [
                  ['Authentication & Policy Model', 'Policy Sets -> AuthC Policy -> AuthZ Policy (top-down conditions)', 'Service Rules -> Auth Methods -> Role Mapping -> Enforcement Policy (First-match or Evaluate-All)'],
                  ['Authorization / Enforcement', 'VLAN, dACLs, Security Group Tags (SGT / TrustSec), Airespace ACLs', 'VLAN, `Aruba-User-Role`, Downloadable User Roles (DUR over HTTPS), Cisco dACLs, Firewall API tags'],
                  ['Endpoint Profiling', 'Probes (RADIUS, DHCP, HTTP, SNMP, Nmap, NetFlow, pxGrid, AI Endpoint Analytics)', 'Collectors (DHCP IP-Helper, HTTP, MAC OUI, SNMP, LLDP, OnGuard, CPDI ML integration)'],
                  ['TACACS+ Device Admin', 'Requires dedicated Device Admin license + persona activation', 'Built into base ClearPass Access/Platform architecture cleanly (full per-command RBAC)'],
                  ['Guest & Sponsor Portals', 'Sponsor/Self-Reg Portals (CWA Central Web Auth via PSN)', 'ClearPass Guest module (L3 Captive Portal, Sponsor, Self-Reg, SMS/Email, MAC Caching)'],
                  ['802.1X / MAB / RadSec', 'EAP-TLS, TEAP, PEAP, MAB; RadSec supported', 'EAP-TLS, TEAP, PEAP, MAB; native RadSec Server & RadSec Proxy (TCP 2083)'],
                  ['Cluster Architecture', 'PAN (Primary/Secondary) + MnT + PSNs (up to ~50+ nodes)', 'Publisher + Standby Publisher + Subscribers (unified node model, simple DB sync)'],
                  ['Multi-Vendor Flexibility', 'Best in Cisco ecosystems; weaker on third-party role abstraction', 'Industry benchmark for multi-vendor mixed networks (Cisco + Aruba + Juniper + Fortinet/PAN)'],
                  ['Troubleshooting UX', 'RADIUS Live Logs (solid, slightly slower multi-tab navigation)', 'Access Tracker (instant single-pane full pipeline trace: Input -> Computed -> Output)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Migrating from Cisco ISE to ClearPass breaks Cisco Catalyst switch IBNS 2.0 authorizations',
                  causes: [
                    'ClearPass Enforcement Profile sent Aruba VSAs instead of Cisco `Cisco-AVPair` (`ACS:CiscoSecure-Defined-ACL` or `ip:inacl`) to Cisco switches.'
                  ],
                  resolution: [
                    'Create a separate ClearPass Service (or NAD-Vendor condition) checking `NAD:Vendor EQUALS Cisco` and return standard Cisco dACL / `Tunnel-Private-Group-ID` profiles.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'If a company has Cisco Catalyst 9300 wired switches and Aruba AOS-10 Wi-Fi, would you recommend Cisco ISE or Aruba ClearPass, and why?',
                  a: 'Aruba ClearPass. ClearPass treats Cisco IOS-XE switches as first-class citizens (pushing Cisco dACLs, VLANs, and CoA via standard RADIUS/IBNS 2.0) while natively delivering Aruba User Roles and RadSec to AOS-10 APs/Gateways—plus unified TACACS+ without extra Device Admin licensing tiers. ISE can authenticate Aruba APs via standard RADIUS, but loses ClearPass’s native DUR/Guest/Access Tracker ergonomics.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Multi-Vendor NAC Design Exercise (ClearPass Serving AOS-CX & Catalyst 9300)',
                objectives: [
                  'Design Service Selection Rules separating Aruba AOS-CX NAS-IPs from Cisco Catalyst NAS-IPs.',
                  'Verify DUR delivery to AOS-CX and dACL delivery to IOS-XE from one ClearPass cluster.'
                ],
                steps: [
                  'Add both switches as Network Devices in ClearPass with accurate Vendor Tags (`Aruba` vs `Cisco`).',
                  'Clone the 802.1X Employee Enforcement Policy to branch on `Connection:NAD-Vendor` or maintain vendor-specific Services.',
                  'Validate `Access Tracker` outputs for both endpoints.'
                ]
              },
              references: [
                {
                  label: 'ClearPass Multi-Vendor Wired Policy Integration TechNote',
                  url: 'https://arubanetworking.hpe.com/techdocs/ClearPass/6.11/PolicyManager/Content/CPPM_UserGuide/Monitoring/session_details.htm'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 4: MONITORING & MANAGEMENT (ARUBA CENTRAL & AIRWAVE)
    // =========================================================================
    {
      id: 'aruba-monitoring',
      name: 'Monitoring & Management (Aruba Central & AirWave)',
      icon: '📊',
      summary: 'On-premises AirWave (SNMP/AMON/VisualRF) vs cloud-native HPE Aruba Networking Central (AIOps, Firmware Compliance, Live Troubleshooting & APIs).',
      subcategories: [
        {
          id: 'central-vs-airwave',
          name: 'Aruba Central vs AirWave Operations',
          summary: 'Telemetry protocols, VisualRF vs Central Floorplans, AIOps anomaly detection, firmware lifecycle, and live packet capture.',
          topics: [
            {
              id: 'aruba-central-vs-airwave-ops',
              title: 'AirWave (VisualRF/AMON) vs HPE Aruba Networking Central (AIOps, Firmware Compliance & Live Troubleshooting)',
              level: 'Senior',
              studyTime: '3h',
              tags: ['Aruba-Central', 'AirWave', 'AIOps', 'AMON', 'VisualRF', 'Firmware-Compliance', 'Telemetry'],
              overview: 'Operational visibility across an Aruba estate depends on choosing the right management/monitoring stack. **AirWave** (covered in CAM-1 Lab 2 & 10) is the classic on-premises NMS built for AOS-8/Instant/ProCurve environments using SNMP, AMON, and VisualRF heatmaps. **HPE Aruba Networking Central** is the modern 2026–2027 cloud-native (and Virtual Private Cloud/On-Prem) SaaS platform powering AOS-10, AOS-CX switches, and Gateways with continuous streaming telemetry, AIOps, automated firmware compliance, and live remote troubleshooting.',
              keyConcepts: [
                {
                  term: 'AMON (Aruba Management Protocol) vs Streaming Telemetry',
                  detail: 'In AOS-8, Controllers stream real-time client/RF/AppRF binary stats over UDP 8211 (AMON) to AirWave and MCR (avoiding slow SNMP polling). In AOS-10/AOS-CX, devices stream gRPC/WebSocket JSON/Protobuf telemetry over TLS TCP 443 directly to Aruba Central.'
                },
                {
                  term: 'VisualRF vs Aruba Central Floorplan Manager',
                  detail: 'AirWave VisualRF renders 2D/3D RF heatmaps, client location triangulation, and rogue AP triangulation using wall attenuation overlays. Central integrates interactive AI-assisted floorplans and client trail heatmaps natively inside the Site Topology view.'
                },
                {
                  term: 'Aruba Central AIOps (AI Insights & Peer Benchmarking)',
                  detail: 'Machine-learning analytics across millions of managed APs/switches: automatically surfaces root-cause insights like "DHCP server timeouts on VLAN 20 at Site B," "High 5 GHz outdoor bleed," or "PoE switch power spikes"—comparing your fleet against anonymized industry peers.'
                },
                {
                  term: 'Firmware Compliance & Auto-Upgrade Schedules',
                  detail: 'Central enforces golden software versions per Group/Device type (`AOS-10 AP`, `AOS-CX 6300`, `Gateway`), supports staggered maintenance-window scheduling, and integrates with VSX Live Upgrade so core switches upgrade without downtime.'
                },
                {
                  term: 'Central Live Troubleshooting Tools',
                  detail: 'Allows NOC engineers to launch live packet captures (`pcap` streamed directly to browser), run real-time AP/Switch CLI commands (`Remote Console`), execute cable diagnostics (TDR), and inspect per-client 802.11 + DHCP + RADIUS onboarding timelines without VPN/SSH into every IDF.'
                }
              ],
              architectureDetails: [
                'When AirWave Still Exists in 2026–2027: Strictly regulated air-gapped environments (defense, government, classified manufacturing) running on-prem AOS-8 Mobility Conductors/Controllers that cannot connect to HPE GreenLake cloud—though HPE Aruba Networking Central On-Premises also provides a private cloud alternative for large air-gapped enterprises.',
                'Central Multi-Switch Management Modes (UI Groups vs Template Groups): UI Groups offer guided forms for rapid AOS-10 AP & basic AOS-CX provisioning; Template Groups allow raw AOS-CX CLI Jinja-like templates with per-device CSV variables (`%hostname%`, `%vsx_peer_ip%`), ideal for standardized multi-site AOS-CX VSX deployments (note: New Central streamlines unified hierarchical/role-based config across both!).',
                'Alerting & ITSM Webhooks: Central streams alerts via Webhooks / REST APIs directly into ServiceNow, PagerDuty, Slack, or Microsoft Teams, eliminating legacy SNMP trap storms.'
              ],
              cliConfigs: [
                {
                  title: 'Verifying AOS-8 AMON to AirWave vs AOS-CX / AOS-10 Aruba Central Connectivity',
                  platform: 'AOS-8 MCR & AOS-CX 10.15',
                  code: `! --- AOS-8: Configure & Verify AMON Telemetry to AirWave ---
mgmt-server type amp primary-server 10.254.1.50 profile AMP-PROFILE
show mgmt-server profile AMP-PROFILE
show amon counters

! --- AOS-CX 10.15: Verify Aruba Central Cloud Connection & Telemetry ---
show aruba-central
show aruba-central debug log
! Force enable Central daemon if disabled locally
configure terminal
  aruba-central
    enable
    exit`
                }
              ],
              comparisonTable: {
                title: 'Aruba AirWave vs HPE Aruba Networking Central (2026–2027)',
                headers: ['Capability', 'Aruba AirWave (On-Prem NMS)', 'HPE Aruba Networking Central (Cloud / On-Prem)'],
                rows: [
                  ['Primary Target OS', 'AOS-8 (MCR/MC), legacy Instant (IAP), AOS-Switch, 3rd-party SNMP', 'AOS-10 (APs & Gateways), AOS-CX switches, SD-Branch (and AOS-8 monitoring)'],
                  ['Telemetry Protocol', 'SNMPv2c/v3 polling + AMON (UDP 8211) + Syslog', 'Persistent TLS WebSocket + gRPC streaming telemetry (TCP 443)'],
                  ['Configuration Management', 'Partial (Templates / IGC for legacy devices; mostly monitoring)', 'Full cloud-native single source of truth (UI Groups, Templates, Multi-Edit)'],
                  ['RF Heatmaps & Rogue Detection', 'VisualRF (mature, deep rogue triangulation)', 'Built-in Floorplan Manager + AI RF insights & Rogue/WIDS'],
                  ['AIOps & Anomaly Analytics', 'Basic threshold alerts & historical graphs', 'Full ML AI Insights (DHCP/DNS/RADIUS breakdown, Client Health, Peer Benchmarks)'],
                  ['Firmware Lifecycle', 'Manual / scheduled image pushes to AOS-8/switches', 'Group-level Firmware Compliance policies + automated rolling maintenance'],
                  ['Live Troubleshooting', 'Historical graphs + controller diagnostic links', 'Live Client Onboarding Waterfall, Remote Console, Live Cloud PCAP, TDR cable test']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'AOS-CX switch shows `Not Connected` in Aruba Central despite having internet access',
                  causes: [
                    'Switch `aruba-central` daemon is pointed to wrong VRF (e.g., `default` vs `mgmt`), or DNS is missing in that VRF.',
                    'NTP clock drift on switch (>5 minutes) breaks TLS validation to Central.',
                    'Switch serial number lacks an active Central Switch Foundation/Advanced subscription in GreenLake.'
                  ],
                  resolution: [
                    'Run `show aruba-central` to inspect `Connection Status`, `Central Location`, and error reason.',
                    'Configure `ip dns server-address` and `ntp server` in the exact VRF used to reach Central, and verify GreenLake device license assignment.'
                  ]
                },
                {
                  symptom: 'AirWave shows AOS-8 Controllers as Up, but client counts and VisualRF heatmaps are empty (CAM-1 Lab 2/10 issue)',
                  causes: [
                    'Controller is missing `mgmt-server type amp` AMON configuration or UDP 8211 is blocked between Controller and AirWave.',
                    'SNMPv3 credentials match for status, but AMON/PAPI shared secret or management profile flags (`stats`, `mon`, `rf`) are disabled.'
                  ],
                  resolution: [
                    'Verify `show mgmt-server` on MCR/MC has `stats` and `location` enabled in the AMP profile.',
                    'Permit UDP 8211 bidirectional/outbound from Controllers to AirWave and verify `show amon counters` increments.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is AMON (in AOS-8/AirWave) or streaming WebSocket/gRPC (in Central) vastly superior to classic SNMP polling for Wi-Fi monitoring?',
                  a: 'SNMP polling on 5-minute intervals misses transient 15-second Wi-Fi roaming drops, authentication spikes, and channel utilization bursts—and polling huge wireless client tables crushes controller CPU. AMON (UDP 8211) and Central streaming telemetry push real-time event-driven state directly as incidents happen, giving exact sub-minute client onboarding and RF timelines.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How does Aruba Central AIOps help a Senior Engineer resolve a "Wi-Fi is broken in Building 3" ticket in 2 minutes?',
                  a: 'Instead of manually SSHing into 40 APs and ClearPass, Central AI Insights pinpoints the exact failing stage across the onboarding waterfall—for example, showing that 802.11 association and ClearPass RADIUS succeeded in 40ms, while 68% of failures are DHCP NAK/timeouts on VLAN 120 in Building 3—immediately isolating the problem to a depleted DHCP scope or missing `ip helper-address`.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Diagnosing Client Onboarding Failures with Aruba Central Live Troubleshooting & AirWave AMON',
                objectives: [
                  'Verify `show aruba-central` telemetry status on AOS-CX and AOS-10.',
                  'Trace a failing wireless client across Association -> 802.1X/RADIUS -> DHCP -> DNS in Central Client Overview / AI Insights.'
                ],
                steps: [
                  'Inspect `show aruba-central` on an AOS-CX switch and verify `Connected` state.',
                  'Open Aruba Central -> Clients -> select a test client and inspect its Live Events timeline + RF SNR/MCS graph.',
                  'Trigger a Live Packet Capture (PCAP) on an AP radio/wired uplink from Central Tools and open it in Wireshark.'
                ]
              },
              references: [
                {
                  label: 'HPE Aruba Networking Central AIOps & Live Troubleshooting Docs',
                  url: 'https://arubanetworking.hpe.com/techdocs/'
                },
                {
                  label: 'AirWave Management Platform (AMP) User Guide',
                  url: 'https://www.arubanetworks.com/techdocs/'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});
