/**
 * Arista Networks (EOS 4.32/4.33 & CloudVision) Senior Network Engineer Module (2026-2027)
 * Loaded directly via <script defer src="data/arista.js"> for zero-CORS file:// compatibility.
 */
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'arista',
  name: 'Arista Networks',
  shortCode: 'ARISTA',
  icon: '⚡',
  accentColor: '#1d4ed8',
  tagline: 'EOS 4.32/4.33 Sysdb Architecture, MLAG & VARP, EVPN-VXLAN, CloudVision Studios & AVD',
  versionFocus: 'Arista EOS 4.32 / 4.33 · CloudVision (CVP / CVaaS) · TerminAttr gNMI · Arista AVD (2026–2027)',
  estimatedHours: 36,
  officialDocs: [
    {
      label: 'Arista Product Documentation Library (EOS 4.32/4.33)',
      url: 'https://www.arista.com/en/support/product-documentation'
    },
    {
      label: 'Arista EOS User Manual',
      url: 'https://www.arista.com/en/um-eos'
    },
    {
      label: 'Arista CloudVision & CVaaS Help Center',
      url: 'https://www.arista.io/help/'
    },
    {
      label: 'Arista Validated Designs (AVD) & PyAVD Docs',
      url: 'https://avd.arista.com/5.0/index.html'
    },
    {
      label: 'Arista Data Center & EVPN Solutions',
      url: 'https://www.arista.com/en/solutions/data-center'
    }
  ],
  categories: [
    {
      id: 'arista-eos-architecture',
      name: 'Arista EOS Architecture & Operational Excellence',
      icon: '🧠',
      summary: 'State-driven Sysdb publish/subscribe internals, unmodified Linux kernel, single binary image, atomic upgrades, and Config Sessions.',
      subcategories: [
        {
          id: 'eos-sysdb-linux-kernel',
          name: 'Sysdb, Single Binary & Native Linux Access',
          summary: 'Understand why EOS separates process state from agent execution and exposes unmodified Linux tooling.',
          topics: [
            {
              id: 'eos-sysdb-single-binary',
              title: 'Sysdb State-Driven Architecture, Single Binary & Linux Kernel Access',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['Sysdb', 'EOS-4.33', 'Single-Binary', 'Linux-Bash', 'Agent-Restart'],
              overview: 'Arista EOS (Extensible Operating System) is built on an unmodified Linux kernel where every switch function—BGP, MLAG, LLDP, hardware ASIC SDK (`Sand`/`Broadcom`/`Jericho`), CLI (`FastCli`), and telemetry (`TerminAttr`)—runs as an isolated user-space process communicating asynchronously via **Sysdb**, an in-memory publish/subscribe state database. The exact same single binary image (`EOS.swi`) runs across 1G campus switches up to 800G spine platforms.',
              keyConcepts: [
                {
                  term: 'Sysdb (Publish/Subscribe State Database)',
                  detail: 'Agents never directly call each other via brittle IPC messages. Instead, agents write desired/operational state to Sysdb and subscribe to state paths they care about. If `Bgp` or `Mlag` crashes or is restarted, Sysdb preserves the last known RIB/FIB state in memory while the agent restarts and resynchronizes seamlessly.'
                },
                {
                  term: 'Single Binary Image (EOS.swi) & Extensions',
                  detail: 'One unified `.swi` image runs across Arista 7050X, 7060X, 7280R, 7500R, and 720XP campus switches (with 64-bit EOS64 standard on modern 4.32/4.33 trains). Optional RPMs/SWIX extensions (like TerminAttr or custom Python scripts) install cleanly via `extension`.'
                },
                {
                  term: 'Unmodified Linux Kernel & Native Bash',
                  detail: 'Dropping into `bash` gives full Linux visibility: `ip netns`, `tcpdump`, `ss`, `top`, `python3`, and Docker/container hosting natively on the switch without wrapping or hiding kernel network namespaces (each EOS VRF maps to a Linux network namespace!).'
                },
                {
                  term: 'Multi-Agent Routing Model (`service routing protocols model multi-agent`)',
                  detail: 'Legacy EOS used a single `Rib` process (`ribd`); modern EVPN-VXLAN and large-scale BGP deployments MUST enable `service routing protocols model multi-agent`, activating dedicated `Bgp`, `Ospf`, `Isis`, and `Arp` agents for multi-core scale and EVPN support.'
                }
              ],
              architectureDetails: [
                'Because EOS VRFs map directly to Linux network namespaces (`ns-<VRF>`), you can execute Linux tools (`sudo ip netns exec ns-PROD ping ...` or `tcpdump`) inside any tenant VRF directly from `bash`.',
                'Memory and process isolation mean a software fault in an SNMP or LLDP agent does not reboot the switch or drop transit ASIC traffic; `ProcMgr` automatically restarts the failed process in milliseconds.'
              ],
              cliConfigs: [
                {
                  title: 'Inspect Sysdb Agents, Multi-Agent Mode & VRF Namespaces',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `! Enable multi-agent routing (required for BGP EVPN)
service routing protocols model multi-agent

! Inspect running EOS agents and restart counts
show processes top once
show agent logs | last 30

! Drop into bash and inspect Linux VRF namespaces
bash
ip netns list
sudo ip netns exec ns-MGMT ss -tulnp
exit`
                }
              ],
              troubleshooting: [
                {
                  symptom: '`router bgp` rejects `address-family evpn` commands on a freshly provisioned leaf',
                  causes: [
                    'Switch is still running the default legacy `ribd` single-process routing model instead of `multi-agent`.'
                  ],
                  resolution: [
                    'Configure `service routing protocols model multi-agent`, save config (`write memory`), and reload the switch (`reload now`) during provisioning so BGP starts under the multi-agent model.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Arista Sysdb protect data-plane forwarding if a control-plane agent like `Bgp` or `Mlag` crashes?',
                  a: 'Sysdb decouples process memory from system state. Control-plane and hardware-programming state lives inside Sysdb rather than solely inside individual agent heaps. When an agent fails, `ProcMgr` restarts it while the ASIC agent keeps forwarding using the preserved FIB/MAC tables; upon restart, the agent reads current state from Sysdb and reconciles cleanly without tearing down the switch.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why is `service routing protocols model multi-agent` required for Arista EVPN-VXLAN deployments?',
                  a: 'The legacy `ribd` monolith does not support BGP EVPN address-families or modern multi-core routing protocol isolation. Switching to `multi-agent` launches dedicated `Bgp`, `Isis`, `Ospf`, and `Rib` processes on top of Sysdb, enabling EVPN Type-2/3/5 signaling and faster convergence.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Explore EOS Sysdb, ProcMgr & Linux Network Namespaces',
                objectives: ['Inspect `multi-agent` state', 'Trace VRF-to-Linux namespace mapping in `bash`'],
                steps: [
                  'Verify `show ip route summary` confirms `Operating mode: multi-agent`.',
                  'Create a test VRF `VRF-LAB`, enter `bash`, and run `ip netns list` to observe `ns-VRF-LAB`.',
                  'Inspect `/var/log/agents/` to see per-agent logging isolation.'
                ]
              },
              references: [
                { label: 'Arista EOS Architecture Whitepaper & User Manual', url: 'https://www.arista.com/en/um-eos' }
              ]
            },
            {
              id: 'eos-atomic-upgrades-config-sessions',
              title: 'Config Sessions, Commit Timers, Rollback & Atomic Upgrades (SSU)',
              level: 'Senior',
              studyTime: '1.5 hours',
              tags: ['Config-Session', 'Commit-Timer', 'Configure-Replace', 'SSU', 'ZTP'],
              overview: 'EOS matches Junos-grade operational safety via **Config Sessions** (`configure session`), allowing engineers to stage complex ACL/BGP edits, inspect unified diffs, apply with a dead-man rollback `commit timer`, or perform atomic `configure replace`. For software maintenance, Smart System Upgrade (SSU) minimizes or eliminates forwarding disruption.',
              keyConcepts: [
                {
                  term: 'Config Sessions & `commit timer`',
                  detail: '`configure session <name>` isolates pending edits from `running-config`. `show session-config diffs` previews exact changes, and `commit timer 00:05:00` activates the session with automatic rollback unless `configure session <name> commit` is confirmed before expiry.'
                },
                {
                  term: 'Atomic `configure replace`',
                  detail: 'Replaces `running-config` with a target file (`flash:golden.cfg`) by computing the minimal delta and applying it atomically, avoiding line-by-line interface flaps.'
                },
                {
                  term: 'Smart System Upgrade (SSU) & Hitless Reload',
                  detail: 'Maintains ASIC hardware forwarding tables across software upgrades or gracefully drains MLAG/BGP traffic (using `bgp maintenance` / `unit` profiles) before reloading one leaf of an MLAG or ESI-LAG pair.'
                }
              ],
              architectureDetails: [
                'EOS Maintenance Mode (`maintenance` profiles) automates BGP graceful shutdown (`GSHUT` well-known community `65535:0`), interface cost-out, and link-down sequencing so traffic shifts cleanly to the peer leaf before SSU/reload.'
              ],
              cliConfigs: [
                {
                  title: 'Safe EOS Config Session Workflow with Auto-Rollback Timer',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `configure session CHG-9912
   ip prefix-list PERMIT-CORP seq 10 permit 10.20.0.0/16 le 24
   show session-config diffs
commit timer 00:05:00

! Verify SSH/BGP health, then make permanent:
configure session CHG-9912 commit

! Or abort immediately before commit:
! configure session CHG-9912 abort`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Config session fails to commit with validation error after partial edit',
                  causes: [
                    'Stale unclosed config session left by an earlier aborted SSH session.'
                  ],
                  resolution: [
                    'Run `show configuration sessions` to list pending/abandoned sessions and clean them with `configure session <name> abort`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How do you prevent accidentally locking yourself out of a remote Arista leaf when editing management ACLs or BGP filters?',
                  a: 'Stage edits inside `configure session <name>`, inspect `show session-config diffs`, and apply using `commit timer 00:05:00`. If connectivity drops and you cannot issue a final `commit`, EOS automatically reverts the entire session delta back to the previous running config when the timer expires.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Staged Config Session & Timed Rollback Test',
                objectives: ['Use `configure session`', 'Verify `commit timer` auto-reversion'],
                steps: [
                  'Create a config session adding a loopback IP and apply with `commit timer 00:01:00`.',
                  'Wait 60 seconds without confirming and verify `show ip interface brief` reverts automatically.'
                ]
              },
              references: [
                { label: 'Arista EOS Configuration Sessions Guide', url: 'https://www.arista.com/en/um-eos/eos-configuration-sessions' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'arista-dc-mlag-varp',
      name: 'Leaf-Spine Data Center & MLAG / VARP',
      icon: '🔗',
      summary: 'High-availability dual-homing with Arista MLAG, Peer-Link, out-of-band Heartbeat, Reload-Delay, and active-active VARP gateways.',
      subcategories: [
        {
          id: 'arista-mlag-architecture',
          name: 'MLAG Architecture & Split-Brain Prevention',
          summary: 'Configure resilient two-switch MLAG domains with deterministic reload-delay and dual-primary detection.',
          topics: [
            {
              id: 'arista-mlag-deep-dive',
              title: 'Arista MLAG Deep Dive: Peer-Link, Keepalive Heartbeat & Reload-Delay',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['MLAG', 'Peer-Link', 'Heartbeat', 'Reload-Delay', 'Split-Brain'],
              overview: 'Arista Multi-Chassis Link Aggregation (MLAG) pairs two physical leaf switches so downstream servers and access switches see a single logical LACP partner. Unlike rigid chassis stacks, each MLAG peer maintains an independent EOS control plane and upgrades independently—provided the Peer-Link, Heartbeat Keepalive, and Reload-Delay timers are engineered correctly to prevent split-brain.',
              keyConcepts: [
                {
                  term: 'MLAG Peer-Link & Dedicated Control SVI',
                  detail: 'A multi-member LACP Port-Channel (usually 2x 40G/100G/400G) carrying MLAG control traffic, flooded BUM traffic, and orphan-port transit. Must NEVER carry `spanning-tree` blocking (`no spanning-tree vlan 4094` on the dedicated control VLAN 4094 trunkgroup `MLAGPEER`).'
                },
                {
                  term: 'Primary Keepalive (`peer-address`) vs. Out-of-Band Heartbeat',
                  detail: 'If ONLY `peer-address` (over VLAN 4094 across the Peer-Link) is configured, a Peer-Link cut causes BOTH switches to think the peer died (dual-primary split-brain, causing duplicate IPs and MAC flaps!). Adding `peer-address heartbeat <mgmt-ip> vrf MGMT` over the out-of-band management network enables deterministic dual-primary detection (`dual-primary detection delay`).'
                },
                {
                  term: 'Reload-Delay (`reload-delay mlag` & `reload-delay non-mlag`)',
                  detail: 'When a reloaded MLAG peer boots, its physical ports come up BEFORE BGP/OSPF/MLAG state has converged, which would blackhole traffic. `reload-delay mlag 300` holds MLAG ports down (errdisabled) until the peer-link and routing tables stabilize (or until MLAG finishes syncing early).'
                },
                {
                  term: 'MLAG Config-Sanity',
                  detail: 'EOS continuously audits global and per-interface consistency (VLANs, STP mode, MTU, LACP) between peers via `show mlag config-sanity`.'
                }
              ],
              architectureDetails: [
                'Always assign `trunk group MLAGPEER` on VLAN 4094 and on the Peer-Link Port-Channel so VLAN 4094 ONLY traverses the Peer-Link and never leaks onto server or spine ports.',
                'Configure `dual-primary detection delay <sec> action errdisable all-interfaces` on the Secondary peer (or lower system-mac) so if the Peer-Link fails while the out-of-band Management Heartbeat remains alive, the secondary cleanly suspends its MLAG/downlink ports instead of corrupting the fabric.'
              ],
              cliConfigs: [
                {
                  title: 'Production Arista MLAG Configuration (Peer-1)',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `vlan 4094
   name MLAG_PEER_CTRL
   trunk group MLAGPEER
!
no spanning-tree vlan-id 4094
!
interface Port-Channel1000
   description MLAG-PEER-LINK
   switchport mode trunk
   switchport trunk group MLAGPEER
!
interface Ethernet49-50
   channel-group 1000 mode active
!
interface Vlan4094
   description MLAG_CONTROL_SVI
   mtu 9214
   ip address 10.255.254.1/30
!
mlag configuration
   domain-id DC1-LEAF-PAIR-01
   local-interface Vlan4094
   peer-address 10.255.254.2
   peer-address heartbeat 192.168.100.12 vrf MGMT
   dual-primary detection delay 5 action errdisable all-interfaces
   peer-link Port-Channel1000
   reload-delay mlag 300
   reload-delay non-mlag 330
!
! Server-facing MLAG port-channel
interface Port-Channel10
   switchport access vlan 100
   mlag 10
!
! Verification:
! show mlag detail
! show mlag config-sanity`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'After an MLAG switch reload, servers experience 30 seconds of blackholed traffic before recovery',
                  causes: [
                    '`reload-delay mlag` is too short or unset, OR `reload-delay non-mlag` is missing, allowing downlink ports to attract traffic before BGP/OSPF uplinks converge.'
                  ],
                  resolution: [
                    'Set `reload-delay mlag 300` and `reload-delay non-mlag 330` (on 7050X/7280R; verify `show mlag detail` shows `Reload-delay state`).'
                  ]
                },
                {
                  symptom: '`show mlag` reports state `Inactive` or `Split-Brain` / `Dual-Primary detected`',
                  causes: [
                    'Peer-Link Port-Channel is down or VLAN 4094 is blocked/missing `trunk group MLAGPEER`.',
                    'MTU mismatch on `Vlan4094` preventing MLAG TCP keepalive/state exchange.'
                  ],
                  resolution: [
                    'Verify `show port-channel 1000 detailed`, `ping 10.255.254.2 size 9000 df-bit`, and `show mlag config-sanity`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is configuring `peer-address heartbeat` over the MGMT VRF essential in an Arista MLAG pair?',
                  a: 'If MLAG only uses the in-band `Vlan4094` SVI over the Peer-Link, a failure of the Peer-Link blinds both switches to each other—both assume the peer is dead and both claim Primary, causing dual-primary split-brain (duplicate Anycast/VARP MACs and L2 loops). An out-of-band `peer-address heartbeat` over `vrf MGMT` lets both switches confirm the peer is still alive and triggers `dual-primary detection` to cleanly errdisable one switch\'s interfaces.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the purpose of `reload-delay mlag` vs `reload-delay non-mlag`?',
                  a: 'When an MLAG peer boots, physical interfaces initialize faster than routing protocols (BGP/OSPF) and MLAG peer synchronization. `reload-delay mlag` keeps MLAG-bound port-channels errdisabled until the Peer-Link and MLAG state sync complete (preventing one-legged LACP blackholing), while `reload-delay non-mlag` holds orphan/L3 ports down until spine BGP uplinks have converged.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'MLAG Split-Brain Simulation & Config-Sanity Audit',
                objectives: ['Configure Peer-Link + MGMT Heartbeat', 'Test `show mlag config-sanity` and dual-primary behavior'],
                steps: [
                  'Configure MLAG with `Vlan4094` and `peer-address heartbeat ... vrf MGMT` on two vEOS/cEOS nodes.',
                  'Intentionally mismatch VLAN 100 MTU on one node and run `show mlag config-sanity` to observe inconsistency detection.',
                  'Fix MTU, shut down `Port-Channel1000`, and verify `show mlag detail` detects dual-primary via the MGMT heartbeat.'
                ]
              },
              references: [
                { label: 'Arista EOS MLAG Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-multi-chassis-link-aggregation' }
              ]
            },
            {
              id: 'arista-varp-vs-vrrp',
              title: 'First-Hop Redundancy: VARP (Virtual ARP) vs. VRRP',
              level: 'Senior',
              studyTime: '1.5 hours',
              tags: ['VARP', 'VRRP', 'Anycast-Gateway', 'MLAG', 'Asymmetric-Forwarding'],
              overview: 'When deploying Layer 3 SVIs across an Arista MLAG pair, traditional VRRP forces an Active/Standby control model where traffic hashing to the Standby leaf must cross the MLAG Peer-Link to reach the Active VRRP router. Arista **VARP (Virtual ARP)** solves this by giving both leaves an identical virtual gateway IP and virtual MAC simultaneously—delivering true active-active local L3 routing.',
              keyConcepts: [
                {
                  term: 'VARP (`ip virtual-router mac-address` & `ip virtual-router address`)',
                  detail: 'Both MLAG switches share one global virtual MAC (e.g., `00:1c:73:00:00:99`) and configure `ip virtual-router address <gw-ip>` alongside unique per-switch physical SVI IPs (used for routing protocols and management). Both switches reply to ARP with the vMAC and route packets locally on the first hop.'
                },
                {
                  term: 'Why VRRP Underperforms on MLAG',
                  detail: 'Standard VRRP elects a single Master. A host using LACP across Leaf-1 and Leaf-2 hashes 50% of outbound gateway frames to the VRRP Backup leaf; while Arista EOS includes a VRRP peer-routing optimization, standard VRRP otherwise pushes traffic across the Peer-Link unnecessarily.'
                },
                {
                  term: 'VARP vs. EVPN Distributed Anycast Gateway',
                  detail: 'In an MLAG-only L2/L3 boundary, `ip virtual-router address` is used with unique SVI primary IPs per switch. In a full BGP EVPN-VXLAN fabric spanning dozens of leaves, `ip address virtual <gw-ip/mask>` (same IP + same `ip virtual-router mac-address` across ALL leaves) provides fabric-wide Anycast Gateway.'
                }
              ],
              architectureDetails: [
                'With VARP, you still keep unique primary SVI IP addresses on Leaf-1 (`10.10.10.2/24`) and Leaf-2 (`10.10.10.3/24`) so OSPF/BGP, ping/traceroute, and DHCP relay source IPs remain uniquely addressable per leaf, while hosts point to the shared `ip virtual-router address 10.10.10.1`.'
              ],
              comparisonTable: {
                title: 'First-Hop Gateway Comparison on Arista EOS',
                headers: ['Feature', 'VRRP (RFC 5798)', 'VARP (MLAG Active-Active)', 'EVPN Anycast Gateway (`ip address virtual`)'],
                rows: [
                  ['Forwarding Model', 'Active / Standby (1 Master)', 'Active / Active across 2 MLAG leaves', 'Active / Active across N EVPN leaves'],
                  ['Peer-Link Utilization', 'Backup forwards L3 toward Master unless optimized', 'Zero Peer-Link hairpinning (local L3)', 'No Peer-Link required (with ESI-LAG)'],
                  ['Configuration Scope', 'Per-SVI VRID, priority, timers', 'Global `ip virtual-router mac-address` + SVI `ip virtual-router address`', 'Global vMAC + identical `ip address virtual` on all VTEPs'],
                  ['Protocol Chatter', 'Periodic VRRP multicasts (1s / msec)', 'Zero hellos (stateless ARP/MAC)', 'Zero hellos + EVPN Type-2/5 sync']
                ]
              },
              cliConfigs: [
                {
                  title: 'Arista VARP Active-Active Gateway on MLAG Leaves',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `! Global virtual MAC (identical on Leaf-1 and Leaf-2)
ip virtual-router mac-address 00:1c:73:00:00:99

! Leaf-1 SVI
interface Vlan100
   ip address 10.100.0.2/24
   ip virtual-router address 10.100.0.1

! Leaf-2 SVI
interface Vlan100
   ip address 10.100.0.3/24
   ip virtual-router address 10.100.0.1`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Hosts lose default gateway connectivity intermittently after VARP deployment',
                  causes: [
                    'Mismatched `ip virtual-router mac-address` between Leaf-1 and Leaf-2.',
                    'Forgot to configure a unique primary `ip address` on each SVI before `ip virtual-router address`.'
                  ],
                  resolution: [
                    'Run `show ip virtual-router` on both MLAG leaves to confirm identical vMAC, active state, and matching virtual IP.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Compare Arista VARP against VRRP in an MLAG leaf pair. Why is VARP preferred?',
                  a: 'VRRP designates one switch as Master and uses hello timers, meaning packets hashed via LACP to the Backup switch historically hairpin across the MLAG Peer-Link. VARP uses zero hello chatter and configures both MLAG peers with the exact same virtual router MAC and virtual gateway IP, allowing both switches to perform immediate local Layer 3 routing without traversing the Peer-Link.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Verify Active-Active VARP Forwarding',
                objectives: ['Configure VARP across an MLAG pair', 'Inspect `show ip virtual-router` and ARP table'],
                steps: [
                  'Configure `ip virtual-router mac-address` and `Vlan100` VARP on both MLAG peers.',
                  'Verify `show ip virtual-router` shows both peers `Up` with no Peer-Link transit on L3 flows.'
                ]
              },
              references: [
                { label: 'Arista EOS VARP Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-virtual-arp' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'arista-evpn-vxlan-ebgp',
      name: 'EVPN-VXLAN & eBGP Leaf-Spine Fabrics',
      icon: '🕸️',
      summary: 'RFC 7938 eBGP leaf-spine underlays, BGP Unnumbered (RFC 5549), EVPN Route Types 2/3/5, and Symmetric IRB with L3VNIs.',
      subcategories: [
        {
          id: 'arista-ebgp-underlay-unnumbered',
          name: 'RFC 7938 eBGP Underlay & BGP Unnumbered (RFC 5549)',
          summary: 'Build massive-scale, zero-/30-addressing leaf-spine IP fabrics using eBGP and IPv6 link-local neighbor discovery.',
          topics: [
            {
              id: 'arista-rfc7938-rfc5549',
              title: 'RFC 7938 eBGP Leaf-Spine Underlay & BGP Unnumbered (RFC 5549)',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['RFC-7938', 'eBGP-Underlay', 'BGP-Unnumbered', 'RFC-5549', 'ECMP', 'BFD'],
              overview: 'Arista\'s reference data center design (following RFC 7938) uses pure eBGP for the leaf-spine underlay rather than OSPF/IS-IS, eliminating IGP flooding domains and simplifying multi-pod scaling. Modern EOS 4.32/4.33 fabrics pair this with **BGP Unnumbered (RFC 5549 / RFC 8950)**, replacing thousands of manual `/30` or `/31` point-to-point fabric IPs with automatic IPv6 Link-Local Neighbor Discovery.',
              keyConcepts: [
                {
                  term: 'RFC 7938 ASN Allocation Model',
                  detail: 'All Spines in a pod share ONE ASN (e.g., `65100`), while each Leaf (or MLAG Leaf pair) gets a unique private 2-byte/4-byte ASN (`65101`, `65102`, ...). Because spines share an ASN, eBGP loop prevention natively prevents leaf-to-spine-to-leaf-to-spine hairpinning!'
                },
                {
                  term: 'BGP Unnumbered (RFC 5549 / RFC 8950)',
                  detail: 'Fabric interfaces run `ipv6 enable` (assigning link-local `fe80::/64` only—zero global IPv6 needed). Routers discover neighbors dynamically via IPv6 Router Advertisements (`neighbor interface EthernetX peer-group UNDERLAY`), establish MP-BGP over link-local, and advertise IPv4 prefixes with IPv6 next-hops (`extended-nexthop`).'
                },
                {
                  term: 'eBGP Overlay Pitfalls (`ebgp-multihop` & `next-hop-unchanged`)',
                  detail: 'When the EVPN overlay ALSO runs eBGP between leaf Loopback0 and spine Loopback0, spines MUST be configured with `next-hop-unchanged` so Leaf-1\'s VTEP Loopback remains the EVPN next-hop (not the Spine!), and if MLAG pairs share an ASN, `allowas-in` or distinct ASNs per leaf must be handled carefully.'
                }
              ],
              architectureDetails: [
                'Always enable `maximum-paths <N> ecmp <N>` under `router bgp` to load-balance across all Spine uplinks, plus `bfd` (`neighbor UNDERLAY bfd`) for sub-second link failure detection if optical degradation does not drop physical link immediately.',
                'Note on MLAG + RFC 7938: An MLAG pair shares a single underlay ASN (so spines treat them consistently) and establishes an iBGP session over a dedicated non-MLAG VLAN/SVI between Leaf-1 and Leaf-2 so orphan-port prefixes remain reachable if one spine uplink fails.'
              ],
              cliConfigs: [
                {
                  title: 'Arista Leaf: BGP Unnumbered (RFC 5549) Underlay + eBGP EVPN Overlay',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `service routing protocols model multi-agent
ip routing
ipv6 unicast-routing
!
interface Ethernet1-4
   description TO-SPINE-FABRIC
   no switchport
   mtu 9214
   ipv6 enable
!
interface Loopback0
   description UNDERLAY-RID-BGP
   ip address 10.255.0.11/32
!
interface Loopback1
   description VXLAN-VTEP-IP
   ip address 10.255.1.11/32
!
router bgp 65101
   router-id 10.255.0.11
   maximum-paths 4 ecmp 4
   neighbor SPINE-UNDERLAY peer group
   neighbor SPINE-UNDERLAY remote-as 65100
   neighbor SPINE-UNDERLAY bfd
   neighbor interface Et1-4 peer-group SPINE-UNDERLAY
   !
   neighbor EVPN-OVERLAY peer group
   neighbor EVPN-OVERLAY remote-as 65100
   neighbor EVPN-OVERLAY update-source Loopback0
   neighbor EVPN-OVERLAY ebgp-multihop 3
   neighbor EVPN-OVERLAY send-community extended
   neighbor 10.255.0.1 peer group EVPN-OVERLAY
   neighbor 10.255.0.2 peer group EVPN-OVERLAY
   !
   address-family ipv4
      neighbor SPINE-UNDERLAY activate
      neighbor SPINE-UNDERLAY next-hop address-family ipv6 originate
      redistribute connected route-map RM-LOOPBACKS
   !
   address-family evpn
      neighbor EVPN-OVERLAY activate`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'BGP Unnumbered session never establishes over `neighbor interface Et1`',
                  causes: [
                    '`ipv6 unicast-routing` or `ipv6 enable` missing on the routed point-to-point interface.',
                    'Interface is still L2 (`switchport`) or Router Advertisement suppression is active.'
                  ],
                  resolution: [
                    'Confirm `show ipv6 interface brief` shows an active `fe80::` link-local address on `Et1`, and verify `show bgp ipv4 unicast summary` shows link-local peers `Estab`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does BGP Unnumbered (RFC 5549) eliminate `/31` point-to-point IP addressing in an Arista leaf-spine fabric?',
                  a: 'Each routed leaf-spine link enables IPv6 link-local addressing (`ipv6 enable`) and listens to IPv6 Router Advertisements (`neighbor interface Et1`). EOS automatically discovers the peer\'s `fe80::` address, brings up the BGP session, and negotiates Extended Next-Hop Encoding (RFC 8950) so IPv4 underlay prefixes (like `Loopback0/32` and VTEP `Loopback1/32`) are exchanged with IPv6 link-local next-hops.',
                  difficulty: 'Principal'
                },
                {
                  q: 'In an eBGP EVPN overlay, what happens if you forget `next-hop-unchanged` on the Spine switches?',
                  a: 'By default, an eBGP speaker rewrites the BGP next-hop to itself when advertising routes to another eBGP peer. If a Spine rewrites the EVPN Type-2/Type-3/Type-5 next-hop to its own Loopback0, leaves will try to build VXLAN tunnels to the Spine instead of the remote Leaf VTEP—breaking overlay forwarding.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Deploy BGP Unnumbered Underlay Between 2 Leaves and 2 Spines',
                objectives: ['Eliminate `/31` underlay IPs via RFC 5549', 'Verify ECMP IPv4 routes with IPv6 link-local next-hops'],
                steps: [
                  'Configure `ipv6 unicast-routing` and `neighbor interface Et1-2` on all nodes.',
                  'Run `show ip route 10.255.1.12/32` on Leaf-1 and verify ECMP next-hops resolve via `fe80::...` link-local addresses.'
                ]
              },
              references: [
                { label: 'Arista EOS BGP Unnumbered (RFC 5549) Configuration', url: 'https://www.arista.com/en/um-eos/eos-bgp' }
              ]
            }
          ]
        },
        {
          id: 'arista-evpn-vxlan-symmetric-irb',
          name: 'EVPN Route Types 2/3/5 & Symmetric IRB',
          summary: 'Implement multi-tenant VXLAN overlays with Type-2 MAC/IP, Type-3 IMET, Type-5 prefixes, and L3VNI Symmetric IRB.',
          topics: [
            {
              id: 'arista-evpn-symmetric-irb',
              title: 'EVPN-VXLAN Overlay: Route Types 2/3/5 & Symmetric IRB on EOS',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['EVPN', 'VXLAN', 'Symmetric-IRB', 'Type-2', 'Type-3', 'Type-5', 'L3VNI'],
              overview: 'Arista EOS standardizes EVPN-VXLAN routing on **Symmetric IRB**, meaning both the ingress leaf and egress leaf perform Layer 3 lookup inside a shared tenant VRF mapped to a Layer 3 VNI (`vrf <name> vni <l3vni>`). This scales cleanly because every leaf only needs local VLANs/L2VNIs for hosts attached to it, while inter-subnet traffic travels across a single tenant-wide L3VNI.',
              keyConcepts: [
                {
                  term: 'Symmetric IRB vs. Asymmetric IRB',
                  detail: 'Asymmetric IRB routes at the ingress leaf into the destination L2VNI—requiring EVERY leaf to hold EVERY VLAN in the fabric. Symmetric IRB routes at the ingress leaf into a tenant L3VNI (e.g., VNI 50001), sends VXLAN across the fabric, and routes at the egress leaf from the L3VNI into the destination VLAN.'
                },
                {
                  term: 'EVPN Route Types (2, 3, and 5)',
                  detail: 'Type-2 (MAC/IP) advertises host MAC and ARP/ND IP bindings across L2VNIs + triggers symmetric L3VNI `/32` host routes. Type-3 (IMET) builds headless ingress-replication lists for BUM traffic per L2VNI. Type-5 (IP Prefix) advertises entire subnet prefixes (`redistribute connected` / `static` / external BGP) inside the tenant L3VNI.'
                },
                {
                  term: 'MLAG Anycast VTEP (`Loopback1`) vs. ESI-LAG',
                  detail: 'In MLAG-based VXLAN leaves, both Leaf-1 and Leaf-2 share the SAME VTEP `Loopback1` IP (and advertise it via underlay BGP) so remote VTEPs see one logical VTEP. Alternatively, independent leaves without MLAG use unique `Loopback1` IPs and EVPN Type-1/Type-4 ESI-LAG.'
                }
              ],
              architectureDetails: [
                'In Arista EOS, `mac-vrf` style separation is configured right under `router bgp` using `vlan <id>` stanzas (for L2VNI RD/RT) and `vrf <tenant>` stanzas (for L3VNI RD/RT + `redistribute connected`), paired with `interface Vxlan1` mapping `vxlan vlan <id> vni <l2vni>` and `vxlan vrf <tenant> vni <l3vni>`.',
                'Enable `vxlan arp-reply` / ARP suppression (`arp suppression`) on EVPN VLANs so leaves answer local ARP requests from the BGP EVPN Type-2 cache without flooding BUM across the fabric.'
              ],
              cliConfigs: [
                {
                  title: 'Arista EOS Leaf: EVPN-VXLAN Symmetric IRB (L2VNI + L3VNI)',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `ip virtual-router mac-address 00:1c:73:00:00:99
!
vrf instance TENANT-PROD
ip routing vrf TENANT-PROD
!
vlan 100
   name APP-TIER
!
interface Vlan100
   vrf TENANT-PROD
   ip address virtual 10.100.0.1/24
!
interface Vxlan1
   vxlan source-interface Loopback1
   vxlan udp-port 4789
   vxlan vlan 100 vni 10100
   vxlan vrf TENANT-PROD vni 50001
!
router bgp 65101
   vlan 100
      rd 10.255.0.11:10100
      route-target both 10100:10100
      redistribute learned
   !
   vrf TENANT-PROD
      rd 10.255.0.11:50001
      route-target import evpn 50001:50001
      route-target export evpn 50001:50001
      redistribute connected`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Same-VLAN L2 bridging works over VXLAN, but inter-VLAN routing across leaves fails',
                  causes: [
                    'Missing `vxlan vrf TENANT-PROD vni 50001` or mismatched L3VNI Route Targets between leaves.',
                    '`ip routing vrf TENANT-PROD` omitted, or `ip virtual-router mac-address` missing/mismatched.'
                  ],
                  resolution: [
                    'Run `show bgp evpn route-type imet`, `show bgp evpn route-type ip-prefix`, and `show vxlan vtep` to confirm L3VNI encapsulation and Type-5/Type-2 RT import.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk through the packet and control-plane flow of Symmetric IRB on Arista EOS when VM-A (VLAN 100 on Leaf-1) pings VM-B (VLAN 200 on Leaf-2).',
                  a: 'VM-A sends traffic to the local Anycast Gateway (`ip address virtual` on Leaf-1). Leaf-1 routes inside `vrf TENANT-PROD` using the `/32` Type-2 host route (or Type-5 subnet route) learned from Leaf-2, encapsulates the frame with **L3VNI 50001** (and Leaf-2\'s inner Router MAC from the EVPN Router MAC extended community), and sends VXLAN to Leaf-2. Leaf-2 decapsulates L3VNI 50001, performs a L3 lookup inside `TENANT-PROD` to VLAN 200, rewrites L2 headers, and delivers to VM-B.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Build & Trace Symmetric IRB Across Two Leaves',
                objectives: ['Configure L2VNI 10100/10200 + L3VNI 50001', 'Verify Type-2 Router MAC extended community'],
                steps: [
                  'Configure VLAN 100 on Leaf-1 only and VLAN 200 on Leaf-2 only, both in `vrf TENANT-PROD`.',
                  'Inspect `show bgp evpn route-type mac-ip detail` to verify the Router MAC and L3VNI label.',
                  'Ping from VLAN 100 to VLAN 200 and verify `show vxlan address-table` and `show ip route vrf TENANT-PROD`.'
                ]
              },
              references: [
                { label: 'Arista EOS EVPN-VXLAN Design & Configuration Guide', url: 'https://www.arista.com/en/um-eos/eos-evpn-overview' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'arista-cloudvision-telemetry',
      name: 'CloudVision (CVP / CVaaS) & Telemetry',
      icon: '☁️',
      summary: 'Intent-based CloudVision Studios, Change Control, compliance auditing, and real-time TerminAttr gNMI state streaming.',
      subcategories: [
        {
          id: 'cvp-studios-terminattr',
          name: 'CloudVision Studios, Change Control & TerminAttr',
          summary: 'Manage fabric intent, zero-touch compliance, and continuous Sysdb streaming telemetry.',
          topics: [
            {
              id: 'arista-cvp-studios-cc',
              title: 'CloudVision (CVP / CVaaS): Studios, Change Control & Compliance',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['CloudVision', 'CVaaS', 'Studios', 'Change-Control', 'Compliance', 'NetDB'],
              overview: 'Arista CloudVision—deployed on-premises (CVP) or as CloudVision-as-a-Service (CVaaS)—is a centralized network operations, state-streaming telemetry, and intent-based provisioning platform. In 2026-2027 deployments, **CloudVision Studios** replace manual per-switch CLI configlets with structured data-driven templates for L3 Leaf-Spine, Campus Fabric, and Interface management.',
              keyConcepts: [
                {
                  term: 'CloudVision Studios (Intent-Based Design)',
                  detail: 'Built-in schema-validated workspaces (Enterprise L3LS EVPN, Campus Fabric, Connectivity Monitor, Static Config Studio) where engineers enter topology inputs (ASNs, loopbacks, VLANs, VRFs) and CVP generates complete EOS configs automatically.'
                },
                {
                  term: 'Workspaces & Change Control Lifecycle',
                  detail: 'Every modification in Studios happens inside a draft Workspace. Submitting a Workspace runs an automated Build & Diff check against live switch state and generates Tasks bundled into a **Change Control** (supporting sequential/parallel stages, pre/post-checks, approval gates, and single-click Rollback via NetDB snapshots).'
                },
                {
                  term: 'Compliance & CVE Auditing',
                  detail: 'CVP continuously evaluates live switch state (OS versions, TerminAttr versions, running config drift, and Arista Security Advisories/PSIRT CVEs) against golden baselines.'
                }
              ],
              architectureDetails: [
                'Unlike legacy NMS tools that poll switches via SNMP every 5 minutes and overwrite configs blindly, CVP maintains a time-series **NetDB** storing every Sysdb state change across weeks/months—allowing engineers to scrub a topology slider backward in time to see exact BGP or MAC state right before an outage occurred.'
              ],
              cliConfigs: [
                {
                  title: 'Verify TerminAttr & CloudVision Registration State on EOS',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `! Example TerminAttr daemon configuration connecting to CVaaS / CVP
daemon TerminAttr
   exec /usr/bin/TerminAttr -cvaddr=apiserver.arista.io:443 -cvauth=token-secure,/tmp/cv-onboarding-token -cvvrf=MGMT -smashexcludes=ale,flexCounter,hardware,kni,pulse,strata -ingestexclude=/Sysdb/cell/1/agent,/Sysdb/cell/2/agent -taillogs
   no shutdown

! Operational verification:
show daemon TerminAttr
show management api gnmi`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Switch appears "Streaming Inactive" or "Out of Sync" in CloudVision',
                  causes: [
                    'Expired onboarding token or untrusted/expired CloudVision TLS certificate.',
                    'NTP clock drift > 5 minutes between EOS switch and CVP/CVaaS.'
                  ],
                  resolution: [
                    'Run `show ntp status` and `show daemon TerminAttr` to check connection errors.',
                    'Inspect `/var/log/agents/TerminAttr-*` in `bash` for TLS handshake or VRF routing errors.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does CloudVision Studios differ from traditional Configlets in CVP, and how does Change Control reduce outage risk?',
                  a: 'Legacy Configlets rely on free-form CLI snippets or custom Jinja/Python builders with limited cross-device validation. CloudVision Studios enforce structured, schema-validated fabric intent (like L3LS EVPN or Campus Fabric) that automatically derives consistent ASNs, BGP peerings, and VNIs across all switches. When submitted, CloudVision compiles a full diff, packages changes into a staged Change Control with pre/post-validation checks and snapshots, and enables one-click rollback if a check fails.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Audit TerminAttr Daemon & CVP Telemetry Exclusions',
                objectives: ['Verify `TerminAttr` VRF and gRPC streaming status', 'Inspect Sysdb streaming health'],
                steps: [
                  'Review the `daemon TerminAttr` CLI flags (`-cvaddr`, `-cvvrf`, `-cvauth`).',
                  'Run `show daemon TerminAttr` and verify `/var/log/agents/TerminAttr` shows active gRPC session state.'
                ]
              },
              references: [
                { label: 'Arista CloudVision Studios & Change Control Docs', url: 'https://www.arista.io/help/' }
              ]
            },
            {
              id: 'arista-terminattr-gnmi',
              title: 'TerminAttr & gNMI Streaming Telemetry Architecture',
              level: 'Principal',
              studyTime: '1.5 hours',
              tags: ['TerminAttr', 'gNMI', 'OpenConfig', 'Telemetry', 'Sysdb'],
              overview: 'Traditional SNMP polling misses microbursts, transient BGP flaps, and interface queue drops between 5-minute intervals. Arista **TerminAttr** attaches directly to EOS Sysdb and streams every state transition in real time over gRPC/gNMI and OpenConfig models—providing sub-second observability with negligible CPU impact.',
              keyConcepts: [
                {
                  term: 'State-Driven Push vs. Polling',
                  detail: 'TerminAttr subscribes to Sysdb paths and pushes deltas only when state changes (plus periodic counter syncs), capturing 100ms interface microbursts, LANZ buffer congestion events, and BGP route churn.'
                },
                {
                  term: 'gNMI & OpenConfig Support',
                  detail: 'EOS natively exposes `management api gnmi` supporting OpenConfig YANG paths (e.g., `/interfaces/interface/state/counters`, `/network-instances/...`) for third-party collectors like Telegraf, Prometheus, or gnmic alongside CVP.'
                }
              ],
              architectureDetails: [
                'Keep TerminAttr versions aligned with EOS release matrix recommendations (bundled SWIX/extension updates) so newly introduced EOS 4.32/4.33 Sysdb tables map cleanly into CloudVision compliance and traffic-flow dashboards.'
              ],
              cliConfigs: [
                {
                  title: 'Enable OpenConfig gNMI API on EOS alongside TerminAttr',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `management api gnmi
   transport grpc DEFAULT
      vrf MGMT
      port 6030
      ssl profile GNMI-TLS
   provider eos-native

show management api gnmi`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'gNMI client (`gnmic`) fails to subscribe on port 6030',
                  causes: [
                    'Missing `vrf MGMT` under `transport grpc` or control-plane ACL blocking TCP 6030.'
                  ],
                  resolution: [
                    'Verify `show management api gnmi` shows `Server listening on 6030 in VRF MGMT` and check `control-plane` ACLs.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does Arista TerminAttr consume significantly less switch CPU than aggressive 10-second SNMP polling?',
                  a: 'SNMP walks repeatedly serialize large MIB trees on the control plane on a fixed timer regardless of whether anything changed. TerminAttr hooks natively into Sysdb\'s in-memory pub/sub bus and streams compact binary protobuf deltas over persistent HTTP/2 gRPC connections only when state or counters change.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Configure gNMI Server & Inspect State Paths',
                objectives: ['Enable `management api gnmi`', 'Verify gRPC listener in `MGMT` VRF'],
                steps: [
                  'Configure `management api gnmi` with TLS profile on VRF `MGMT`.',
                  'Use `show management api gnmi` and `ss -tulnp` in `ns-MGMT` to confirm TCP 6030 listening state.'
                ]
              },
              references: [
                { label: 'Arista gNMI & OpenConfig Telemetry Guide', url: 'https://www.arista.com/en/um-eos/eos-gnmi' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'arista-automation-troubleshooting',
      name: 'Automation (eAPI / AVD) & Deep Troubleshooting',
      icon: '🛠️',
      summary: 'Programmatic JSON-RPC eAPI, Infrastructure-as-Code with Arista AVD / ANTA, and surgical CLI/tcpdump packet diagnostics.',
      subcategories: [
        {
          id: 'arista-eapi-avd',
          name: 'eAPI JSON-RPC & Arista AVD (Ansible Validated Designs)',
          summary: 'Automate full fabric design, config generation, deployment, and automated validation testing with AVD.',
          topics: [
            {
              id: 'arista-eapi-and-avd',
              title: 'eAPI JSON-RPC & Arista AVD (Architect, Validate, Deploy)',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['eAPI', 'JSON-RPC', 'Arista-AVD', 'PyAVD', 'ANTA', 'IaC'],
              overview: 'Arista **eAPI** wraps every EOS CLI command in a clean HTTPS JSON-RPC API—returning structured JSON dictionaries without regex screen-scraping. At fabric scale, **Arista AVD** (`arista.avd` Ansible collection & `pyavd` Python library) has become the industry-standard Infrastructure-as-Code framework for modeling entire EVPN-VXLAN data centers in declarative YAML, generating deterministic EOS configs, deploying via eAPI or CloudVision, and running automated post-change validation via **ANTA**.',
              keyConcepts: [
                {
                  term: 'eAPI (JSON-RPC over HTTPS / Unix Socket)',
                  detail: 'Accepts an ordered list of CLI commands (including `configure` blocks) and returns deterministic JSON outputs (`result` array) or structured errors. Even EOS local Python scripts can call eAPI over a fast local Unix socket (`unix:/var/run/command-api.sock`).'
                },
                {
                  term: 'Arista AVD Data Model (`eos_designs` -> `eos_cli_config_gen`)',
                  detail: 'Engineers define high-level intent in YAML (spine/leaf inventory, underlay ASN range, VLANs/VRFs in `network_services`), and `eos_designs` compiles fabric variables into structured per-switch configs via `eos_cli_config_gen`—plus automated Markdown fabric documentation and wiring diagrams.'
                },
                {
                  term: 'Automated Network Test Automation (ANTA) & `eos_validate_state`',
                  detail: 'Post-deployment CI/CD pipeline runs ANTA assertions against every switch via eAPI—verifying 100% BGP EVPN peers established, MLAG active, zero CRC errors, NTP synced, and VTEP reachability.'
                }
              ],
              architectureDetails: [
                'Using `pyavd` (Python) or `arista.avd` inside GitHub Actions / GitLab CI with Containerlab (cEOS-lab) lets Senior Engineers build a complete digital twin of production leaf-spine changes, run ANTA tests in CI, and push to CloudVision Change Control automatically.'
              ],
              cliConfigs: [
                {
                  title: 'Enable eAPI in MGMT VRF & Test via JSON-RPC',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `management api http-commands
   protocol https
   vrf MGMT
      no shutdown

! Check eAPI status & built-in interactive API explorer:
show management api http-commands

! Example Python jsonrpclib / eAPI payload structure:
! POST https://<switch-mgmt>/command-api
! {"jsonrpc":"2.0","method":"runCmds","params":{"version":1,"cmds":["show bgp evpn summary"]},"id":"1"}`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Ansible / AVD eAPI connection fails with HTTP 404 or Connection Refused',
                  causes: [
                    '`management api http-commands` is shut down inside the `MGMT` VRF (EOS requires `vrf MGMT; no shutdown` explicitly when management lives in non-default VRF).'
                  ],
                  resolution: [
                    'Run `show management api http-commands` and verify `VRF: MGMT`, `HTTPS server: running`, and `Enabled: Yes`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Arista AVD structure the workflow from high-level intent to production validation?',
                  a: 'AVD separates high-level topology/tenant intent (`eos_designs` YAML describing spines, leaves, loopback pools, and VRFs/VLANs) from device-level rendering (`eos_cli_config_gen`). After generating deterministic configs and documentation, AVD deploys via eAPI or CloudVision and runs `eos_validate_state` (powered by ANTA) to verify every BGP peer, MLAG domain, and interface counter matches design intent.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Query Structured EVPN State via eAPI JSON-RPC',
                objectives: ['Enable eAPI over HTTPS', 'Inspect structured JSON output for `show bgp evpn summary`'],
                steps: [
                  'Enable `management api http-commands` in `vrf MGMT`.',
                  'Send a `curl -k -u admin:pass` JSON-RPC POST running `show bgp evpn summary` and `show mlag`.'
                ]
              },
              references: [
                { label: 'Arista AVD & PyAVD Official Documentation', url: 'https://avd.arista.com/5.0/index.html' },
                { label: 'Arista EOS eAPI Guide', url: 'https://www.arista.com/en/um-eos/eos-eapi' }
              ]
            }
          ]
        },
        {
          id: 'arista-cli-packet-troubleshooting',
          name: 'EOS CLI, tcpdump, EVPN & MLAG Diagnostics',
          summary: 'Pinpoint forwarding, encapsulation, and control-plane anomalies rapidly on live Arista switches.',
          topics: [
            {
              id: 'arista-evpn-mlag-tcpdump-diag',
              title: 'Production Troubleshooting: tcpdump, `show bgp evpn` & `show mlag`',
              level: 'Senior',
              studyTime: '2 hours',
              tags: ['tcpdump', 'show-bgp-evpn', 'show-mlag', 'vxlan', 'Troubleshooting'],
              overview: 'When diagnosing live data center incidents on Arista EOS, Senior Engineers combine control-plane state commands (`show bgp evpn`, `show vxlan`, `show mlag`) with EOS\'s native `tcpdump` and `monitor session` (mirror-to-CPU) capabilities to distinguish underlay drops from overlay encapsulation or L2 host issues in minutes.',
              keyConcepts: [
                {
                  term: 'Native `tcpdump` & Mirror-to-CPU',
                  detail: 'EOS allows running `tcpdump interface Ethernet1` directly from EOS CLI (which captures control-plane/punted packets to/from the CPU). To inspect hardware-forwarded transit traffic that never hits the CPU, configure a `monitor session` targeting `Cpu` with an ACL filter, then capture on the mirror interface in `bash`!'
                },
                {
                  term: 'EVPN State Verification Chain',
                  detail: '1) Underlay IP reachability to remote VTEP `Loopback1`; 2) `show bgp evpn summary` (peers Estab); 3) `show bgp evpn route-type mac-ip` / `imet` / `ip-prefix`; 4) `show vxlan vtep` & `show vxlan address-table`; 5) Hardware FIB/MAC table.'
                },
                {
                  term: 'MLAG Health Audit',
                  detail: 'Always check `show mlag`, `show mlag detail` (dual-primary, reload-delay, peer-link state), `show mlag interfaces detail`, and `show mlag config-sanity` together.'
                }
              ],
              architectureDetails: [
                'CRITICAL HARDWARE PACKET CAPTURE FACT: Running plain `tcpdump interface Et1` on an ASIC switch only shows packets punted to the CPU (ARP, BGP, LACP, ICMP to switch IP)—NOT hardware-switched transit packets! Use `monitor session <name> source Ethernet1` + `destination Cpu` (with a hardware ACL or rate limit!) when you need to inspect transit VXLAN or host flows.'
              ],
              cliConfigs: [
                {
                  title: 'Arista EVPN, VXLAN, MLAG & Transit Packet Capture Playbook',
                  platform: 'Arista EOS 4.32 / 4.33',
                  code: `! 1. MLAG & Config Sanity Checks
show mlag detail
show mlag config-sanity
show mlag interfaces detail

! 2. EVPN & VXLAN Control/Data Plane Checks
show bgp evpn summary
show bgp evpn route-type mac-ip
show bgp evpn route-type imet
show vxlan vtep
show vxlan address-table
show vxlan config-sanity

! 3. Capture CPU-punted LACP / BGP packets directly in CLI
bash tcpdump -nni et1 proto 0x8809 or port 179 -c 20

! 4. Capture hardware-forwarded transit packets safely via Mirror-to-CPU
monitor session TROUBLESHOOT source Ethernet10 rx
monitor session TROUBLESHOOT destination Cpu
! Verify mirror interface in bash: tcpdump -nni mirror0 -c 50
! Always remove after test:
no monitor session TROUBLESHOOT`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'VMs in same VLAN on Leaf-1 and Leaf-2 cannot ping, and `show vxlan vtep` does not list the remote leaf',
                  causes: [
                    'Remote leaf did not advertise EVPN Type-3 (IMET) route for that VLAN, OR underlay has no route to remote `Loopback1`.',
                    'Underlay BGP session is up, but `address-family evpn` is not activated or Route-Target mismatch exists.'
                  ],
                  resolution: [
                    'Run `show bgp evpn route-type imet` and `show ip route <remote-vtep-lo1>`.',
                    'Run `show vxlan config-sanity` to spot VNI/VLAN/Loopback/MTU misconfigurations instantly.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'If you run `tcpdump interface Ethernet10` on an Arista 7050X switch, why won\'t you see transit TCP traffic between two servers?',
                  a: 'Transit traffic is switched in hardware by the merchant-silicon ASIC and never crosses the PCIe bus to the Linux CPU. Standard `tcpdump` on a front-panel interface only captures control-plane packets punted to the CPU (ARP, LACP, BGP, LLDP). To capture transit packets, you configure a hardware `monitor session` with `destination Cpu` (ideally rate-limited or ACL-filtered) and run `tcpdump` on the resulting virtual `mirror0` interface.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Run `show vxlan config-sanity` & Mirror-to-CPU Capture',
                objectives: ['Audit EVPN/MLAG sanity commands', 'Demonstrate safe `monitor session ... destination Cpu`'],
                steps: [
                  'Run `show mlag config-sanity` and `show vxlan config-sanity` on a leaf switch.',
                  'Configure a temporary `monitor session` mirroring ICMP traffic to `Cpu`, capture 10 packets via `tcpdump`, and remove the session cleanly.'
                ]
              },
              references: [
                { label: 'Arista EOS Troubleshooting & Mirroring Guide', url: 'https://www.arista.com/en/um-eos/eos-port-mirroring' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
