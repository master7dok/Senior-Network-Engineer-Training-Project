/**
 * Juniper Networks (Junos OS / Mist AI) Senior Network Engineer Module (2026-2027)
 * Loaded directly via <script defer src="data/juniper.js"> for zero-CORS file:// compatibility.
 */
window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'juniper',
  name: 'Juniper Networks',
  shortCode: 'JUNOS',
  icon: '🌲',
  accentColor: '#84bd00',
  tagline: 'Junos OS / Evolved, QFX/EX EVPN-VXLAN (CRB/ERB), MX Routing, SRX Security & Mist AI',
  versionFocus: 'Junos OS 24.4 / 25.2 · Junos OS Evolved · Mist AI & Marvis VNA (2026–2027)',
  estimatedHours: 36,
  officialDocs: [
    {
      label: 'Junos OS Documentation Portal',
      url: 'https://www.juniper.net/documentation/product/us/en/junosos'
    },
    {
      label: 'Junos OS EVPN-VXLAN User Guide',
      url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/index.html'
    },
    {
      label: 'Junos OS BGP & Routing Policies Guide',
      url: 'https://www.juniper.net/documentation/us/en/software/junos/bgp/index.html'
    },
    {
      label: 'SRX Security Policies & Chassis Cluster Guide',
      url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/index.html'
    },
    {
      label: 'Juniper Mist AI & Wired/Wi-Fi/WAN Assurance Docs',
      url: 'https://www.mist.com/documentation/'
    }
  ],
  categories: [
    {
      id: 'junos-fundamentals',
      name: 'Junos OS Fundamentals & Operational Excellence',
      icon: '⚙️',
      summary: 'Clean separation of Routing Engine (RE) and Packet Forwarding Engine (PFE), transactional candidate configs, atomic commits, and rollback safety.',
      subcategories: [
        {
          id: 'junos-architecture-commits',
          name: 'Architecture & Transactional Configuration',
          summary: 'Master Junos control/data plane isolation, candidate vs active configuration, commit confirmed, and rollback workflows.',
          topics: [
            {
              id: 'junos-control-forwarding-commits',
              title: 'Control vs. Forwarding Plane, Candidate Config & Safe Commits',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['RE/PFE', 'commit-confirmed', 'rollback', 'show-compare', 'Junos-Evolved'],
              overview: 'Junos OS is built on a strict separation between the Routing Engine (RE, FreeBSD or Linux-based in Junos Evolved) and the Packet Forwarding Engine (PFE, custom ASICs/Triton/Express/Broadcom). Combined with a transactional two-stage configuration model (candidate vs. active), engineers gain atomic validation, deterministic diff inspection, and automatic failsafe rollback against accidental management lockouts.',
              keyConcepts: [
                {
                  term: 'Routing Engine (RE) vs. Packet Forwarding Engine (PFE)',
                  detail: 'The RE runs control-plane daemons (rpd for routing, dcd for interfaces, chassisd for hardware, mgd for CLI/API) and builds the RIB (inet.0). The PFE receives only the active forwarding table (FIB) over an internal link and forwards packets in hardware; even if rpd restarts, established transit forwarding continues (Nonstop Active Routing).'
                },
                {
                  term: 'Candidate vs. Active Configuration & Ephemeral DB',
                  detail: 'Edits in configure mode never affect live traffic until commit. Junos stores up to 50 historical configurations (0 is active, 1..49 are archived on local flash/disk). Ephemeral instances bypass candidate commits for sub-second programmatic route/filter injection.'
                },
                {
                  term: 'commit check & show | compare',
                  detail: 'show | compare displays unified diffs (+ / -) between candidate and active config (or against rollback N). commit check runs full syntax and semantic validation (e.g., referencing an undefined prefix-list) without activating changes.'
                },
                {
                  term: 'commit confirmed <minutes>',
                  detail: 'Activates the candidate configuration for a countdown window (default 10 minutes; 1–65535 min). If a second commit (or commit check) is not issued before expiry, Junos automatically rolls back to the previous active config and broadcasts a syslog warning—essential when modifying WAN uplinks or firewall filters.'
                },
                {
                  term: 'Junos OS vs. Junos OS Evolved',
                  detail: 'Classic Junos runs FreeBSD with PFE microkernels; Junos OS Evolved (used on QFX5130/5220/5230, PTX10000) runs native Linux with a unified Distributed State Database (DDS) where every daemon and ASIC driver operates as an independent restartable process.'
                }
              ],
              architectureDetails: [
                'Control-plane protection (CoPP) on Junos is implemented via stateless firewall filters applied to lo0.0 (input); omitting an explicit lo0 filter leaves RE daemons exposed to TTL-1/control-plane floods, while misconfiguring lo0 without permitting BGP/OSPF/SSH/BFD causes immediate protocol drops.',
                'In dual-RE platforms (MX480/MX960, EX9200), Graceful Routing Engine Switchover (GRES) keeps PFE state alive across RE failover, Nonstop Active Routing (NSR) synchronizes rpd TCP/protocol state, and commit synchronize pushes candidate configs to both REs atomically.',
                'Configure exclusive locks the candidate database to prevent concurrent edits from colliding, whereas configure private gives each operator an isolated candidate view that only commits their own delta.'
              ],
              cliConfigs: [
                {
                  title: 'Safe Transactional Change Workflow & Rollback Verification',
                  platform: 'Junos OS / Junos OS Evolved',
                  code: `cli
configure private
set interfaces et-0/0/48 description "UPLINK-SPINE-01"
set policy-options prefix-list MGMT-NETS 10.250.0.0/16

# Inspect exact diff before touching production state
show | compare
show | compare rollback 1

# Validate syntax and cross-references without applying
commit check

# Apply with 5-minute dead-man timer against management lockout
commit confirmed 5 comment "CHG-4021: Add MGMT-NETS prefix"

# After verifying SSH/BGP health, confirm permanently:
commit check
# (or run: commit)

# Emergency revert to previous state if needed:
rollback 1
commit and-quit`
                },
                {
                  title: 'Protect Routing Engine with Loopback Firewall Filter (CoPP)',
                  platform: 'Junos OS (MX / QFX / EX)',
                  code: `set policy-options prefix-list TRUSTED-MGMT 10.10.0.0/16
set firewall family inet filter PROTECT-RE term ALLOW-BGP from source-prefix-list BGP-PEERS
set firewall family inet filter PROTECT-RE term ALLOW-BGP from protocol tcp
set firewall family inet filter PROTECT-RE term ALLOW-BGP from port bgp
set firewall family inet filter PROTECT-RE term ALLOW-BGP then accept

set firewall family inet filter PROTECT-RE term ALLOW-BFD from protocol udp
set firewall family inet filter PROTECT-RE term ALLOW-BFD from destination-port [ 3784 4784 ]
set firewall family inet filter PROTECT-RE term ALLOW-BFD then accept

set firewall family inet filter PROTECT-RE term ALLOW-SSH from source-prefix-list TRUSTED-MGMT
set firewall family inet filter PROTECT-RE term ALLOW-SSH from protocol tcp
set firewall family inet filter PROTECT-RE term ALLOW-SSH from destination-port ssh
set firewall family inet filter PROTECT-RE term ALLOW-SSH then accept

set firewall family inet filter PROTECT-RE term DISCARD-REST then count RE-DROPS
set firewall family inet filter PROTECT-RE term DISCARD-REST then discard

set interfaces lo0 unit 0 family inet filter input PROTECT-RE`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Commit fails with "mgd: commit failed" or database lock error',
                  causes: [
                    'Another engineer or automation script (Mist/Ansible/Netconf) holds an active configure exclusive lock.',
                    'Uncommitted stale changes exist in the shared candidate database.',
                    'Insufficient /var/tmp or /config flash space on the RE.'
                  ],
                  resolution: [
                    'Run `show system users` and `show configuration | compare` from operational mode to see active sessions.',
                    'Use `configure private` for isolated edits, or clear a hung lock with `request system logout user <name>` after confirming with the team.',
                    'Run `request system storage cleanup dry-run` and clear old core dumps/logs if flash is >90% full.'
                  ]
                },
                {
                  symptom: 'BGP or BFD flaps immediately after applying an lo0.0 input firewall filter',
                  causes: [
                    'Junos lo0.0 filters evaluate ALL packets destined to the RE across all interfaces, including transit routing protocols and dynamic ephemeral return ports.',
                    'Missing explicit accept terms for established TCP (e.g., BGP active/passive high ports) or BFD single-hop/multi-hop ports 3784/4784.'
                  ],
                  resolution: [
                    'Always test lo0 filter changes using `commit confirmed 3`.',
                    'Match `source-port bgp` AND `destination-port bgp` with `tcp-established` for outbound BGP sessions, and check `show firewall filter PROTECT-RE` counters (`RE-DROPS`) to identify dropped control traffic.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the operational difference between `configure`, `configure private`, and `configure exclusive` in Junos, and when each is preferred.',
                  a: 'Standard `configure` shares a single global candidate database among all logged-in users; if Engineer A runs `commit`, Engineer B\'s half-finished edits get committed too. `configure private` gives each user a private copy of the active config and commits only that user\'s delta—ideal for multi-engineer troubleshooting. `configure exclusive` takes a write lock blocking all other edits until exit—ideal for major maintenance windows or automated orchestration.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do `commit confirmed` and `rollback 0` differ from `commit` and `rollback 1`?',
                  a: '`commit confirmed N` activates the new config immediately while starting an N-minute timer; unless confirmed with a subsequent `commit` (or `commit check`), Junos auto-rolls back to the prior active config. `rollback 0` discards uncommitted edits in your current candidate buffer (reverting candidate to active), whereas `rollback 1` loads the previously active configuration (before the last commit) into candidate so you can inspect `show | compare` and commit it.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What happens to transit data-plane traffic if `rpd` crashes on a single-RE QFX or MX router, and how does Junos Evolved improve daemon isolation?',
                  a: 'Because the PFE maintains its own FIB downloaded from the RE, transit packets continue forwarding in hardware while `rpd` restarts (assuming NSR/Graceful Restart prevents peers from tearing down routes). In Junos OS Evolved, the RE runs native Linux with a Distributed Data Store (DDS); daemons and PFE drivers are decoupled microservices, allowing independent restarts and state replay without full chassis disruption.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Zero-Outage Configuration Change & lo0.0 Control-Plane Hardening',
                objectives: [
                  'Practice `configure private`, `show | compare`, `commit check`, and `commit confirmed`',
                  'Implement and verify a Routing Engine protection filter on `lo0.0` without breaking BGP/OSPF'
                ],
                steps: [
                  'Enter `configure private` on a vEX/vQFX/vMX lab node with an active BGP neighbor.',
                  'Create a `PROTECT-RE` filter that accidentally omits BGP, apply to `lo0.0`, and run `commit confirmed 1`.',
                  'Observe BGP dropping while verifying you did not lose console/SSH if SSH is permitted, and wait 60 seconds for automatic rollback.',
                  'Verify `show system commit` logs the automatic rollback, then add the proper BGP `from port bgp` term and confirm permanently.'
                ]
              },
              references: [
                { label: 'Junos CLI User Guide — Configuration Modes & Commit Confirmed', url: 'https://www.juniper.net/documentation/us/en/software/junos/cli-user/index.html' }
              ]
            },
            {
              id: 'junos-automation-netconf-pyez',
              title: 'NETCONF, PyEZ, Config Load Verbs & gNMI Telemetry',
              level: 'Senior',
              studyTime: '1.5 hours',
              tags: ['NETCONF', 'PyEZ', 'gNMI', 'load-merge', 'rescue-config'],
              overview: 'Junos was designed API-first around XML and NETCONF (RFC 6241) long before modern network automation became mainstream. Every CLI command maps 1:1 to an XML RPC, enabling reliable, screen-scraping-free automation with PyEZ, Ansible, Terraform, and OpenConfig gNMI streaming telemetry.',
              keyConcepts: [
                {
                  term: 'NETCONF over SSH (Port 830)',
                  detail: 'Native XML-RPC management protocol supporting candidate config locking, `<validate>`, `<commit confirmed/>`, and structured operational RPCs (`| display xml rpc`).'
                },
                {
                  term: 'load merge vs. load replace vs. load override',
                  detail: '`load merge` appends/updates stanzas; `load replace` replaces only stanzas tagged with `replace:` in the payload (ideal for managing a single BGP group or prefix-list); `load override` replaces the ENTIRE configuration.'
                },
                {
                  term: 'Rescue Configuration',
                  detail: 'A known-good baseline saved via `request system configuration rescue save` that can be loaded cleanly via `rollback rescue` during disaster recovery.'
                }
              ],
              architectureDetails: [
                'Appending `| display xml rpc` or `| display json` to any Junos operational command reveals the exact structured RPC or schema needed for PyEZ or REST API automation.',
                'Junos Telemetry Interface (JTI) streams native sensor data and OpenConfig models over gRPC/gNMI (`system services extension-service request-response grpc`) directly to Mist AI, Telegraf, or Prometheus collectors.'
              ],
              cliConfigs: [
                {
                  title: 'Enable NETCONF, gNMI Telemetry & Inspect XML RPCs',
                  platform: 'Junos OS 24.4+',
                  code: `set system services netconf ssh
set system services extension-service request-response grpc ssl local-certificate TELEMETRY-CERT
set system services extension-service request-response grpc max-connections 16

# Operational inspection for automation engineers:
show bgp summary | display json
show interfaces terse | display xml rpc
request system configuration rescue save`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Ansible/PyEZ `load override` accidentally strips management interface or login users',
                  causes: [
                    'Using `override` mode with a partial configuration snippet instead of `merge` or `replace`.'
                  ],
                  resolution: [
                    'Always wrap automated pushes with `confirm=5` in PyEZ (`cu.commit(confirm=5)`), then run post-checks before calling `cu.commit()`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When automating a single prefix-list update via PyEZ or NETCONF, why should you use `load replace` instead of `load merge` or `load override`?',
                  a: '`load merge` only adds new entries and leaves stale removed prefixes behind. `load override` risks wiping unrelated config if the template omits anything. `load replace` with a `replace:` tag surgically replaces just that named prefix-list object while leaving the rest of the router untouched.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'NETCONF RPC Discovery & Safe Partial Replace',
                objectives: ['Extract RPC payloads from Junos CLI', 'Validate `load replace` semantics'],
                steps: [
                  'Run `show bgp neighbor | display xml rpc` and inspect the `<get-bgp-neighbor-information>` RPC.',
                  'Test `load replace terminal` with a modified `prefix-list` stanza and confirm with `show | compare` that removed entries show `-` lines.'
                ]
              },
              references: [
                { label: 'Junos OS NETCONF XML Management Protocol Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/netconf/index.html' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'junos-dc-campus-switching',
      name: 'Data Center & Campus Switching (QFX / EX)',
      icon: '🔀',
      summary: 'Virtual Chassis stacking, ESI-LAG Active-Active multihoming, and EVPN-VXLAN CRB vs. ERB architectures on QFX and EX platforms.',
      subcategories: [
        {
          id: 'junos-vc-esilag',
          name: 'Virtual Chassis & ESI-LAG Multihoming',
          summary: 'Understand campus Virtual Chassis split-brain mechanics and modern EVPN ESI-LAG replacing legacy MC-LAG.',
          topics: [
            {
              id: 'junos-vc-vs-esilag',
              title: 'EX/QFX Virtual Chassis vs. EVPN ESI-LAG (All-Active Multihoming)',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['Virtual-Chassis', 'ESI-LAG', 'EVPN-Type-1', 'EVPN-Type-4', 'DF-Election'],
              overview: 'Juniper EX4100/EX4400 campus switches rely heavily on Virtual Chassis (VC) for single-management-plane IDF closets, while modern data centers (QFX5120/QFX5130) and campus cores (EX4650/EX9200) replace proprietary MC-LAG and large chassis stacks with standards-based EVPN ESI-LAG (RFC 7432), delivering vendor-agnostic Active-Active multihoming across independent control planes.',
              keyConcepts: [
                {
                  term: 'Virtual Chassis (VC) Roles & Split-Brain Protection',
                  detail: 'A VC elects Primary (RE), Backup (RE), and Linecard roles over dedicated VCP ports. In a 2-member VC, `no-split-detection` is often required if you do not want a single link failure to disable the backup, though best practice is 3+ members or dual VCP rings so quorum prevents dual-active split-brain.'
                },
                {
                  term: 'ESI-LAG (Ethernet Segment Identifier LAG)',
                  detail: 'Two or more independent leaf switches share an identical 10-byte `esi` value (e.g., `00:11:22:33:44:55:66:77:88:99`) and LACP `system-id` on their downstream `ae` interface. To the connected server or access switch, both leaves look like one LACP partner—with NO inter-leaf peer-link (unlike vPC or MLAG!).'
                },
                {
                  term: 'EVPN Type-1 (EAD) & Type-4 (ES) Routes',
                  detail: 'Type-4 Ethernet Segment routes discover all leaves attached to the same ESI and run Designated Forwarder (DF) election so only ONE leaf forwards BUM (Broadcast, Unknown Unicast, Multicast) traffic onto the local segment. Type-1 Ethernet Auto-Discovery routes advertise reachability for fast mass-MAC withdrawal and aliasing (ECMP load balancing across all leaves).'
                },
                {
                  term: 'Split-Horizon Rule in EVPN',
                  detail: 'When Leaf-1 sends a BUM packet across the VXLAN fabric with an ESI label/source context, Leaf-2 (sharing that ESI) drops it before sending out the local ESI-LAG, preventing L2 loops without Spanning Tree.'
                }
              ],
              architectureDetails: [
                'Unlike Cisco vPC or Arista MLAG, EVPN ESI-LAG supports 3-way or 4-way active-active server/access multihoming and eliminates the dedicated inter-switch peer-link bottleneck and synchronized upgrade dependency.',
                'Each leaf in an ESI-LAG pair MUST use the exact same LACP `system-id` and `admin-key` on the `ae` interface so the downstream server/switch forms a single LACP bundle rather than placing half the links into suspended/individual state.'
              ],
              cliConfigs: [
                {
                  title: 'QFX/EX EVPN ESI-LAG Active-Active Server/Access Interface',
                  platform: 'Junos OS (QFX5120 / EX4650)',
                  code: `# Apply identical ESI and LACP system-id on BOTH Leaf-1 and Leaf-2
set interfaces xe-0/0/10 ether-options 802.3ad ae10
set interfaces ae10 esi 00:01:02:03:04:05:06:07:08:09
set interfaces ae10 esi all-active
set interfaces ae10 aggregated-ether-options lacp active
set interfaces ae10 aggregated-ether-options lacp periodic fast
set interfaces ae10 aggregated-ether-options lacp system-id 00:aa:bb:cc:dd:ee
set interfaces ae10 unit 0 family ethernet-switching interface-mode trunk
set interfaces ae10 unit 0 family ethernet-switching vlan members [ VLAN100 VLAN200 ]

# Verify Designated Forwarder & ESI state
# run show evpn ethernet-segment esi 00:01:02:03:04:05:06:07:08:09 extensive`
                },
                {
                  title: 'Campus EX4400 Virtual Chassis Preprovisioned Setup',
                  platform: 'Junos OS (EX4100 / EX4400)',
                  code: `set virtual-chassis preprovisioned
set virtual-chassis member 0 role routing-engine serial-number AB1234567890
set virtual-chassis member 1 role routing-engine serial-number AB0987654321
set virtual-chassis member 2 role line-card serial-number AB1122334455
set virtual-chassis member 3 role line-card serial-number AB5566778899

# Verification:
# run show virtual-chassis status
# run show virtual-chassis vc-port`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Downstream host LACP bundle only puts links to Leaf-1 in Collecting/Distributing; Leaf-2 ports are Standby',
                  causes: [
                    'Mismatched `aggregated-ether-options lacp system-id` between Leaf-1 and Leaf-2.',
                    'Duplicate or mismatched `esi` value preventing EVPN Type-4 DF/ESI synchronization.'
                  ],
                  resolution: [
                    'Run `show lacp interfaces ae10` on both leaves and confirm identical Actor System ID.',
                    'Verify `show evpn ethernet-segment` shows both VTEP loopbacks under `ESI peers` and `all-active` mode.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does Juniper recommend EVPN ESI-LAG over legacy MC-LAG or large Virtual Chassis in modern Data Center and Campus Core designs?',
                  a: 'Virtual Chassis couples all members into a single control plane, creating a shared blast radius during OS bugs or upgrades. Legacy MC-LAG relies on proprietary ICCP control links and limits you to 2 switches. EVPN ESI-LAG uses standard BGP EVPN Type-1 and Type-4 routes for all-active multihoming across independent switches, scales beyond 2 peers, eliminates the ICCP/peer-link single point of failure, and allows independent leaf upgrades.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the role of Designated Forwarder (DF) election in EVPN ESI-LAG, and which BGP route type drives it?',
                  a: 'BGP EVPN Type-4 (Ethernet Segment) routes exchange the ESI and originating VTEP IP among all leaves connected to a multi-homed segment. They run DF election (typically modulus or HRW hashing) so that only one leaf forwards flooded BUM traffic from the overlay down to the multi-homed host, preventing duplicate packets while keeping unicast traffic active-active across all leaves.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'EVPN ESI-LAG Verification & Failover Test',
                objectives: ['Configure dual-leaf ESI-LAG', 'Verify Type-1/Type-4 routes and DF failover'],
                steps: [
                  'Configure matching `esi` and `lacp system-id` on Leaf-1 and Leaf-2 facing a dual-homed Linux/switch host.',
                  'Inspect `show bgp group EVPN-OVERLAY` and `show route table bgp.evpn.0` to identify Type-1 and Type-4 NLRIs.',
                  'Shut `ae10` on Leaf-1 and observe fast mass-withdrawal and sub-second traffic shift to Leaf-2.'
                ]
              },
              references: [
                { label: 'Juniper EVPN Multihoming (ESI-LAG) Documentation', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/topics/concept/evpn-vxlan-multihoming-overview.html' }
              ]
            }
          ]
        },
        {
          id: 'junos-evpn-vxlan-crb-erb',
          name: 'EVPN-VXLAN Fabric Design (CRB vs. ERB)',
          summary: 'Compare Centrally-Routed Bridging (CRB) and Edge-Routed Bridging (ERB) topologies on QFX and EX fabrics.',
          topics: [
            {
              id: 'junos-crb-vs-erb',
              title: 'EVPN-VXLAN Architectures: CRB vs. ERB & MAC-VRF Configuration',
              level: 'Principal',
              studyTime: '3 hours',
              tags: ['EVPN-VXLAN', 'CRB', 'ERB', 'MAC-VRF', 'Anycast-IRB', 'Type-2', 'Type-5'],
              overview: 'Juniper standardizes campus and data center EVPN-VXLAN fabrics around two primary routing models: Centrally-Routed Bridging (CRB), where spines/core host the IRB gateways, and Edge-Routed Bridging (ERB), where every leaf hosts an Anycast IRB gateway for optimal east-west routing. Modern Junos 23.4+/24.4+ deployments strongly favor MAC-VRF routing instances over the legacy global `default-switch` instance.',
              keyConcepts: [
                {
                  term: 'CRB (Centrally-Routed Bridging)',
                  detail: 'Leaves perform pure Layer 2 VXLAN bridging (VTEPs) while L3 IRB gateways reside only on the Spine/Core layer. Simpler IP/VRF provisioning on lower-cost leaf hardware, but intra-fabric east-west traffic between different VLANs must hairpin through the spine.'
                },
                {
                  term: 'ERB (Edge-Routed Bridging)',
                  detail: 'Every leaf acts as both L2 VTEP and L3 Anycast Gateway (identical IRB IP and `virtual-gateway-address` / Anycast MAC across all leaves). Inter-VLAN east-west traffic is routed directly at the ingress leaf in a single pass, making the spine a pure lean IP underlay + BGP Route Reflector.'
                },
                {
                  term: 'MAC-VRF Instance Type',
                  detail: 'Modern Junos tenant-isolated EVPN container (`instance-type mac-vrf`) supporting `vlan-based`, `vlan-aware`, or `vlan-bundle` service types. Eliminates single global switch-options limits and supports overlapping VLAN IDs across tenants.'
                },
                {
                  term: 'EVPN Route Types 2, 3, and 5',
                  detail: 'Type-2 advertises MAC and MAC+IP host bindings; Type-3 (IMET) builds ingress replication flood lists for BUM traffic; Type-5 (IP Prefix) advertises external/summarized IP subnets across L3 VRFs without needing host MAC entries.'
                }
              ],
              architectureDetails: [
                'In Juniper ERB designs, spines typically carry zero tenant VLANs or VRFs—they act purely as eBGP/OSPF underlay routers and iBGP EVPN Route Reflectors (with `no-nexthop-change` and `vtep-source-interface` preserved on leaves).',
                'Symmetric IRB in Junos EVPN uses a dedicated Layer 3 VNI (`vni` under the `instance-type vrf` routing-instance) so both ingress and egress leaves route consistently inside the tenant VRF without needing every leaf to hold every VLAN.'
              ],
              comparisonTable: {
                title: 'Juniper EVPN-VXLAN: CRB vs. ERB Comparison',
                headers: ['Design Dimension', 'CRB (Centrally-Routed Bridging)', 'ERB (Edge-Routed Bridging)'],
                rows: [
                  ['Default Gateway (IRB) Location', 'Spines / Core Switches', 'Every Leaf / Distribution Switch (Anycast IRB)'],
                  ['East-West Inter-VLAN Path', 'Hairpins Leaf -> Spine (L3 IRB) -> Leaf', 'Routed directly at Ingress Leaf -> VXLAN -> Egress Leaf'],
                  ['Spine Role & Scale', 'L3 VRF/IRB termination + heavy ARP/ND scale', 'Lean IP Underlay + EVPN Route Reflector only'],
                  ['Leaf Hardware Requirement', 'Lower FIB/VRF table scale (pure L2 VTEP)', 'Must support L3 VXLAN routing + symmetric IRB (QFX5120/EX4400+)'],
                  ['Best 2026–2027 Use Case', 'Small/Mid Campus with legacy access switches', 'Modern Data Centers & Mist Campus Fabric IP Clos']
                ]
              },
              cliConfigs: [
                {
                  title: 'Junos ERB Leaf: MAC-VRF (VLAN-Aware) + Tenant L3 VRF',
                  platform: 'Junos OS 24.4+ (QFX5120 / EX4650)',
                  code: `# Underlay & Overlay BGP Lo0 VTEP
set interfaces lo0 unit 0 family inet address 10.255.0.11/32
set protocols evpn encapsulation vxlan
set switch-options vtep-source-interface lo0.0

# L2 EVPN Tenant (MAC-VRF)
set routing-instances TENANT-A-L2 instance-type mac-vrf
set routing-instances TENANT-A-L2 service-type vlan-aware
set routing-instances TENANT-A-L2 vtep-source-interface lo0.0
set routing-instances TENANT-A-L2 route-distinguisher 10.255.0.11:100
set routing-instances TENANT-A-L2 vrf-target target:65000:100
set routing-instances TENANT-A-L2 protocols evpn encapsulation vxlan
set routing-instances TENANT-A-L2 vlans BD100 vlan-id 100
set routing-instances TENANT-A-L2 vlans BD100 l3-interface irb.100
set routing-instances TENANT-A-L2 vlans BD100 vxlan vni 10100

# Anycast IRB Gateway
set interfaces irb unit 100 family inet address 172.16.100.1/24
set interfaces irb unit 100 mac 00:00:5e:00:53:01

# Tenant L3 VRF for Type-5 & Symmetric IRB
set routing-instances TENANT-A-L3 instance-type vrf
set routing-instances TENANT-A-L3 interface irb.100
set routing-instances TENANT-A-L3 route-distinguisher 10.255.0.11:5000
set routing-instances TENANT-A-L3 vrf-target target:65000:5000
set routing-instances TENANT-A-L3 protocols evpn ip-prefix-routes advertise direct-nexthop
set routing-instances TENANT-A-L3 protocols evpn ip-prefix-routes encapsulation vxlan
set routing-instances TENANT-A-L3 protocols evpn ip-prefix-routes vni 50000`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Silent hosts behind remote VTEP fail ARP or inter-VLAN routing in ERB',
                  causes: [
                    'Missing ARP/ND suppression (`no-arp-suppression` conflict) or mismatched IRB Anycast MAC across leaves.',
                    'Underlay MTU < 1550 bytes (VXLAN adds 50 bytes outer IP/UDP/VXLAN header; fragmented VTEPs drop silently).'
                  ],
                  resolution: [
                    'Run `ping overlay tunnel-type vxlan vni 10100 ...` or verify jumbo MTU (9000–9216) end-to-end across underlay transit links.',
                    'Inspect `show evpn database` and `show ethernet-switching vxlan-tunnel-end-point remote` to verify VTEP reachability and IMET Type-3 learning.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When designing a Juniper campus or DC fabric, why choose ERB over CRB—and when is CRB still justified?',
                  a: 'ERB eliminates trombone/hairpin routing at the spine by placing Anycast IRBs on every leaf, keeping spines lightweight (IP underlay + BGP Route Reflector) and scaling east-west bandwidth linearly. CRB is still used in campus brownfields where edge switches lack VXLAN L3 IRB hardware support or when security policy mandates centralizing all inter-VLAN routing at a collapsed core/firewall.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What is `instance-type mac-vrf` in Junos OS and why did Juniper introduce it?',
                  a: 'Historically Junos placed all EVPN VLANs inside the single global `default-switch` instance, limiting multi-tenancy and preventing overlapping VLAN IDs. `mac-vrf` provides per-tenant EVPN L2 routing-instances with distinct Route Distinguishers, Route Targets, and service-types (`vlan-based`, `vlan-aware`, `vlan-bundle`), cleanly separating tenant control planes.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Deploy Two-Leaf ERB Fabric with MAC-VRF',
                objectives: ['Configure eBGP/OSPF underlay + iBGP EVPN overlay', 'Verify Type-2/Type-3/Type-5 routes and local L3 IRB routing'],
                steps: [
                  'Configure Jumbo MTU (9216) and loopback VTEPs on Leaf-1, Leaf-2, and Spine-1.',
                  'Enable `TENANT-A-L2` (`mac-vrf`) and `TENANT-A-L3` (`vrf`) with `irb.100` on both leaves.',
                  'Verify `show route table TENANT-A-L2.evpn.0` and test inter-VLAN ping across VXLAN.'
                ]
              },
              references: [
                { label: 'Mist Campus Fabric Core-Distribution ERB Guide', url: 'https://www.mist.com/documentation/campus-fabric-core-distribution-erb-architecture-guide/' },
                { label: 'Junos OS MAC-VRF Overview', url: 'https://www.juniper.net/documentation/us/en/software/junos/evpn-vxlan/topics/concept/mac-vrf-overview.html' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'junos-enterprise-sp-routing',
      name: 'Enterprise & Service Provider Routing (MX Series)',
      icon: '🌐',
      summary: 'Production BGP policy-options engineering, communities, multi-area OSPF, Routing Instances (VRFs), and sub-second BFD detection.',
      subcategories: [
        {
          id: 'junos-bgp-ospf-policy',
          name: 'BGP Policy-Statements, Communities & OSPF',
          summary: 'Author deterministic routing policies with Junos term evaluation semantics, BGP communities, OSPF areas, and BFD.',
          topics: [
            {
              id: 'junos-policy-bgp-ospf-bfd',
              title: 'BGP policy-options, Communities, Multi-Area OSPF & BFD',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['BGP', 'policy-statement', 'Communities', 'OSPF', 'BFD', 'MX-Series'],
              overview: 'Juniper MX routers power major carrier backbones and enterprise WAN edges largely because of Junos routing policy clarity. Unlike Cisco route-maps where implicit/explicit behavior can vary, Junos `policy-options policy-statement` uses ordered `term` blocks with explicit `from` match conditions, `then` actions, and clear flow-control actions (`accept`, `reject`, `next term`, `next policy`).',
              keyConcepts: [
                {
                  term: 'Policy Term Evaluation & Flow Control',
                  detail: 'Terms evaluate top-down. `accept` or `reject` are terminating actions that immediately exit the entire policy chain. Non-terminating actions (e.g., `local-preference 200`, `community add NO-EXPORT`) modify attributes and fall through to the next term ONLY if `next term` is specified or no terminating action was hit; without a match, evaluation falls through to the protocol default policy (BGP imports/exports all BGP routes by default!).'
                },
                {
                  term: 'route-filter vs. prefix-list',
                  detail: '`prefix-list` performs exact-match only unless wrapped inside `prefix-list-filter <name> orlonger`. `route-filter` inside a policy term supports inline operators like `exact`, `longer`, `orlonger`, and `upto /24`.'
                },
                {
                  term: 'BGP Standard, Extended & Large Communities',
                  detail: 'Defined once under `policy-options community <name> members [ 65000:100 large:65000:1:100 ]`, then matched or manipulated (`community add`, `community set`, `community delete`) cleanly inside `policy-statement` terms.'
                },
                {
                  term: 'Multi-Area OSPF & BFD Integration',
                  detail: 'Junos enforces `reference-bandwidth` (e.g., `100g` or `1t` for 400G cores) so 10G/100G links do not all default to cost 1. Enabling `bfd-liveness-detection` under OSPF or BGP provides sub-50ms failure detection (e.g., 3x 15ms or 3x 50ms), or `micro-bfd` per LAG member link.'
                }
              ],
              architectureDetails: [
                'CRITICAL JUNOS GOTCHA: BGP default import/export policy in Junos accepts ALL active BGP routes for export to eBGP and iBGP peers! Always apply explicit inbound AND outbound `policy-statement` chains ending with an explicit `reject` term on eBGP internet/partner peers to prevent route leaks.',
                'When exporting connected/static routes into OSPF or BGP, Junos sets `then accept` on a term matching `from protocol direct`—always constrain it with a `route-filter` or `interface` match.'
              ],
              cliConfigs: [
                {
                  title: 'MX Production eBGP Policy with Communities, RPKI/Prefix Filtering & BFD',
                  platform: 'Junos OS (MX204 / MX480 / MX304)',
                  code: `set policy-options community COMM-CUSTOMER members 65100:100
set policy-options community COMM-NO-EXPORT members no-export
set policy-options prefix-list BOGONS 0.0.0.0/8
set policy-options prefix-list BOGONS 10.0.0.0/8
set policy-options prefix-list BOGONS 192.168.0.0/16

set policy-options policy-statement TRANSIT-IN term DROP-BOGONS from prefix-list-filter BOGONS orlonger
set policy-options policy-statement TRANSIT-IN term DROP-BOGONS then reject
set policy-options policy-statement TRANSIT-IN term DROP-LONG-PREFIX from route-filter 0.0.0.0/0 prefix-length-range /25-/32
set policy-options policy-statement TRANSIT-IN term DROP-LONG-PREFIX then reject
set policy-options policy-statement TRANSIT-IN term ACCEPT-REST then local-preference 100
set policy-options policy-statement TRANSIT-IN term ACCEPT-REST then accept

set policy-options policy-statement TRANSIT-OUT term EXPORT-OWN from protocol static
set policy-options policy-statement TRANSIT-OUT term EXPORT-OWN from route-filter 198.51.100.0/24 exact
set policy-options policy-statement TRANSIT-OUT term EXPORT-OWN then community add COMM-CUSTOMER
set policy-options policy-statement TRANSIT-OUT term EXPORT-OWN then accept
set policy-options policy-statement TRANSIT-OUT term DENY-ALL then reject

set protocols bgp group EBGP-ISP type external
set protocols bgp group EBGP-ISP peer-as 3356
set protocols bgp group EBGP-ISP import TRANSIT-IN
set protocols bgp group EBGP-ISP export TRANSIT-OUT
set protocols bgp group EBGP-ISP bfd-liveness-detection minimum-interval 50
set protocols bgp group EBGP-ISP bfd-liveness-detection multiplier 3
set protocols bgp group EBGP-ISP neighbor 203.0.113.1`
                },
                {
                  title: 'Multi-Area OSPF with 100G Reference Bandwidth & NSSA Area',
                  platform: 'Junos OS',
                  code: `set protocols ospf reference-bandwidth 100g
set protocols ospf area 0.0.0.0 interface ae0.0 bfd-liveness-detection minimum-interval 50
set protocols ospf area 0.0.0.0 interface ae0.0 bfd-liveness-detection multiplier 3
set protocols ospf area 0.0.0.0 interface lo0.0 passive

set protocols ospf area 0.0.0.10 nssa default-lsa default-metric 10 type-7
set protocols ospf area 0.0.0.10 nssa no-summaries
set protocols ospf area 0.0.0.10 interface xe-0/0/2.0 interface-type p2p`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'BGP export policy modifies Local-Pref or Community in Term 1, but prefixes are rejected at the end of the policy',
                  causes: [
                    'Term 1 lacked `accept` or `next term` AND fell through to a catch-all `reject` term, OR Term 1 had `accept` before Term 2 could append another community.'
                  ],
                  resolution: [
                    'Use `then next term` in tagging/attribute-setting terms and put `then accept` in the final permit term.',
                    'Test exact policy evaluation offline using `test policy TRANSIT-OUT 198.51.100.0/24` and verify advertised routes with `show route advertising-protocol bgp 203.0.113.1`.'
                  ]
                },
                {
                  symptom: 'BFD flaps intermittently during traffic bursts on MX or QFX',
                  causes: [
                    'Inline BFD hardware offload disabled or BFD packets dropped by `lo0.0` firewall filter.',
                    'Asynchronous CPU spikes when `no-delegate-processing` is active or BFD timer is set too aggressively (<10ms) over WAN circuits.'
                  ],
                  resolution: [
                    'Verify `show bfd session extensive` shows `Client BGP`, `Detect time`, and `Inline` hardware processing.',
                    'Ensure `lo0.0` explicitly allows UDP 3784/4784 and tune WAN BFD to `minimum-interval 100 multiplier 3` (300ms) across provider transport.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What is the difference between `next term` and `next policy` in a Junos policy-statement, and why is Junos BGP default policy dangerous if left unconfigured?',
                  a: 'In Junos, `next term` jumps to the next term within the same policy after applying non-terminating actions (like adding a community), whereas `next policy` exits the current policy immediately and continues evaluation at the next policy in a chained list (`export [ POL1 POL2 ]`). Because Junos BGP\'s built-in default policy accepts all active BGP routes for advertisement to eBGP peers, failing to add an explicit `reject` term at the end of an export policy can turn an enterprise multihomed edge into an accidental transit AS.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How do you test a Junos routing policy without risking live BGP sessions?',
                  a: 'Use the operational command `test policy <policy-name> <prefix>` to see which prefixes match and pass, combined with `show route receive-protocol bgp <neighbor>` (if `keep all` or soft-reconfig/route-refresh is enabled) and `show route advertising-protocol bgp <neighbor>`.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Chained BGP Policies & Community Tagging with `test policy`',
                objectives: ['Build non-terminating attribute policies chained via `next policy`', 'Validate with `test policy`'],
                steps: [
                  'Create `TAG-REGION` using `community add` + `then next policy`, and `FILTER-OUT` using `accept`/`reject`.',
                  'Apply `export [ TAG-REGION FILTER-OUT ]` to an eBGP peer.',
                  'Verify `show route advertising-protocol bgp <peer> detail` displays the appended community.'
                ]
              },
              references: [
                { label: 'Junos OS Routing Policies, Firewall Filters & Traffic Policers Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-policy/index.html' }
              ]
            }
          ]
        },
        {
          id: 'junos-routing-instances-vrfs',
          name: 'Routing Instances, VRFs & Route Leaking',
          summary: 'Isolate tenants and WAN domains using virtual-router vs. vrf instances, rib-groups, and auto-export.',
          topics: [
            {
              id: 'junos-vrfs-route-leaking',
              title: 'Routing Instances (virtual-router vs. vrf) & Inter-VRF Route Leaking',
              level: 'Principal',
              studyTime: '2 hours',
              tags: ['Routing-Instances', 'VRF', 'rib-groups', 'auto-export', 'instance-import'],
              overview: 'Junos abstracts separate routing tables into `routing-instances`. Knowing when to choose `virtual-router` (VRF-Lite) versus `vrf` (MP-BGP L3VPN / EVPN Type-5) and how to safely leak routes via `instance-import` or `auto-export` without creating forwarding loops is a core Senior/Principal MX and QFX skill.',
              keyConcepts: [
                {
                  term: 'virtual-router vs. vrf Instance Types',
                  detail: '`virtual-router` creates an isolated RIB (`<name>.inet.0`) for VRF-Lite without requiring Route Distinguishers (RD) or Route Targets (RT). `vrf` is required for MPLS L3VPN or EVPN L3VNI signaling and mandates RD + `vrf-target` (or `vrf-import`/`vrf-export`).'
                },
                {
                  term: 'forwarding (Filter-Based Forwarding / PBR)',
                  detail: '`instance-type forwarding` holds no directly attached interfaces; instead, a firewall filter matches traffic and executes `then routing-instance <name>` to steer traffic (e.g., guest traffic to a scrubbing firewall).'
                },
                {
                  term: 'instance-import vs. rib-groups vs. auto-export',
                  detail: '`instance-import` is the cleanest local leaking mechanism between two `virtual-router` instances using a standard `policy-statement` (`from instance VR-A`). `auto-export` leaks local routes between `vrf` instances on the same PE using overlapping `vrf-target` communities. `rib-groups` copy protocol routes into multiple RIBs at installation time (powerful but harder to read).'
                }
              ],
              architectureDetails: [
                'Every routing instance maintains its own named RIB (e.g., `CORP.inet.0`, `GUEST.inet.0`), viewable via `show route table CORP.inet.0` and testable via `ping routing-instance CORP 10.1.1.1`.',
                'Remember that `instance-import` only imports *active* routes from the source instance; if you need backup routes or direct BGP-to-multiple-RIB replication, use `rib-groups` or MP-BGP `auto-export`.'
              ],
              cliConfigs: [
                {
                  title: 'Clean Inter-Instance Route Leaking with instance-import',
                  platform: 'Junos OS (MX / QFX / SRX)',
                  code: `set routing-instances CORP instance-type virtual-router
set routing-instances CORP interface ge-0/0/1.0

set routing-instances SHARED-SVC instance-type virtual-router
set routing-instances SHARED-SVC interface ge-0/0/2.0
set routing-instances SHARED-SVC routing-options instance-import IMPORT-FROM-CORP

set policy-options policy-statement IMPORT-FROM-CORP term ALLOW-CORP-LAN from instance CORP
set policy-options policy-statement IMPORT-FROM-CORP term ALLOW-CORP-LAN from route-filter 10.10.0.0/16 orlonger
set policy-options policy-statement IMPORT-FROM-CORP term ALLOW-CORP-LAN then accept
set policy-options policy-statement IMPORT-FROM-CORP term DENY then reject`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Routes leaked into `SHARED-SVC.inet.0` show up in `show route`, but traffic fails bidirectionally',
                  causes: [
                    'Asymmetric leak: routes were imported from `CORP` into `SHARED-SVC`, but return routes from `SHARED-SVC` were not leaked back into `CORP`.'
                  ],
                  resolution: [
                    'Add a reciprocal `instance-import` policy in `CORP` for `SHARED-SVC` subnets and confirm forwarding nexthops with `show route table CORP.inet.0 <dest> extensive`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When should you use `instance-type virtual-router` vs `instance-type vrf` in Junos, and how do you leak routes between two `vrf` instances on the same PE?',
                  a: 'Use `virtual-router` for local segmentation or VRF-Lite over dedicated subinterfaces/VLANs where no MPLS/EVPN signaling is needed. Use `vrf` for MP-BGP L3VPN or EVPN fabrics requiring RDs and RTs. On the same PE, two `vrf` instances will NOT exchange routes via BGP by default unless you enable `routing-options auto-export` (with matching import/export Route Targets) or use `rib-groups`.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Bidirectional Route Leaking Between Two Virtual-Routers',
                objectives: ['Isolate two VRFs', 'Leak shared DNS/AD subnet cleanly with `instance-import`'],
                steps: [
                  'Create `CORP` and `SHARED` virtual-routers and confirm ping fails across them.',
                  'Configure reciprocal `instance-import` policies allowing only `/24` shared services and verify with `ping routing-instance CORP`.'
                ]
              },
              references: [
                { label: 'Junos OS Routing Instances & Route Leaking Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/routing-instances/index.html' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'junos-srx-firewalls',
      name: 'SRX Next-Gen Firewalls & Security',
      icon: '🛡️',
      summary: 'SRX stateful flowd packet pipeline, security zones/policies, NAT order of operations, Chassis Cluster HA, and route-based IPsec VPNs.',
      subcategories: [
        {
          id: 'junos-srx-flow-nat',
          name: 'Security Zones, Policies & NAT Architecture',
          summary: 'Master SRX first-path packet flow, zone-based vs global policies, and Source/Destination/Static NAT evaluation.',
          topics: [
            {
              id: 'srx-zones-policies-nat',
              title: 'SRX Packet Flow, Security Zones, Policies & Source/Dest/Static NAT',
              level: 'Senior',
              studyTime: '3 hours',
              tags: ['SRX', 'Security-Zones', 'NAT', 'flowd', 'Proxy-ARP', 'AppSecure'],
              overview: 'Juniper SRX firewalls process traffic through the `flowd` stateful engine using a strict, deterministic pipeline. Understanding the exact order of operations—specifically that Static NAT and Destination NAT occur BEFORE route lookup and security policy evaluation, while Source NAT occurs AFTER security policy evaluation—is mandatory for troubleshooting production NAT and firewall rules.',
              keyConcepts: [
                {
                  term: 'SRX First-Path vs. Fast-Path (Session Table)',
                  detail: 'When the first packet of a flow arrives, `flowd` runs screens, Static/Dest NAT, Route Lookup (determining egress zone), Security Policy lookup, Source NAT, and creates a bidirectional session entry. Subsequent packets matching the 6-tuple (src/dst IP, src/dst port, proto, zone) take the fast-path directly.'
                },
                {
                  term: 'Security Policy Evaluation & Address-Book Binding',
                  detail: 'Policies match `(from-zone -> to-zone)` or `global` policies evaluated after zone-specific policies. Since Junos 12+, address-book entries live inside `[security address-book global]` or per-zone; rules use pre-NAT source IP and pre-NAT destination IP! Wait—let\'s be exact: Destination NAT happens BEFORE policy lookup, so security policy matches the **pre-NAT destination IP** (wait: in Junos SRX, Destination NAT translates the destination IP BEFORE policy lookup, OR does policy match pre-NAT? Wait: CRITICAL SRX FACT: In Junos SRX, Destination NAT / Static NAT translates the destination IP BEFORE route lookup and security policy lookup, so the security policy matches the POST-NAT private destination IP and POST-NAT destination zone, whereas Source NAT happens AFTER policy lookup so policy matches the PRE-NAT source IP!).'
                },
                {
                  term: 'Source NAT (Interface, Pool, Offload) vs. Destination NAT vs. Static NAT',
                  detail: 'Static NAT is 1:1 bidirectional stateless mapping (evaluated first). Destination NAT translates inbound destination IP:port before routing/policy. Source NAT translates outbound source IP:port (`interface` PAT or `pool`) after security policy approval.'
                },
                {
                  term: 'Proxy ARP Requirement for NAT Pools',
                  detail: 'When a Static, Destination, or Source NAT pool uses public IPs inside the untrust subnet that are NOT assigned directly to the SRX physical interface, you MUST configure `security nat proxy-arp interface <untrust-if>` or upstream routers will never receive ARP replies for those translated IPs.'
                }
              ],
              architectureDetails: [
                'Exact SRX First-Path Order: 1) Ingress Screen/IDS -> 2) Static NAT (dest) & Destination NAT -> 3) Route Lookup (finds egress interface & egress zone) -> 4) Security Policy (`from-zone` -> `to-zone`, using **pre-NAT source IP** and **post-NAT destination IP**) -> 5) Source NAT (and Static NAT reverse) -> 6) AppID/IPS/UTM -> 7) Session Install.',
                'Always verify active sessions using `show security flow session source-prefix ...` to see both the inbound (`In:`) and translated reverse (`Out:`) 5-tuples simultaneously.'
              ],
              cliConfigs: [
                {
                  title: 'SRX Zones, Global Address-Book Policy, Source PAT & Dest NAT + Proxy-ARP',
                  platform: 'Junos OS (SRX1500 / SRX4100 / SRX345)',
                  code: `# 1. Bind interfaces to zones
set security zones security-zone TRUST interfaces reth1.0 host-inbound-traffic system-services ping
set security zones security-zone UNTRUST interfaces reth0.0
set security zones security-zone DMZ interfaces reth2.0

# 2. Global Address Book
set security address-book global address CORP-LAN 10.10.0.0/16
set security address-book global address WEB-PRIV 172.16.50.10/32
set security address-book global address WEB-PUB 203.0.113.50/32

# 3. Destination NAT (Inbound 203.0.113.50:443 -> 172.16.50.10:443)
set security nat destination pool POOL-WEB-PRIV address 172.16.50.10/32 port 443
set security nat destination rule-set DNAT-UNTRUST from zone UNTRUST
set security nat destination rule-set DNAT-UNTRUST rule WEB-HTTPS match destination-address 203.0.113.50/32
set security nat destination rule-set DNAT-UNTRUST rule WEB-HTTPS match destination-port 443
set security nat destination rule-set DNAT-UNTRUST rule WEB-HTTPS then destination-nat pool POOL-WEB-PRIV
set security nat proxy-arp interface reth0.0 address 203.0.113.50/32

# 4. Security Policy (Matches POST-DNAT destination WEB-PRIV 172.16.50.10!)
set security policies from-zone UNTRUST to-zone DMZ policy ALLOW-WEB match source-address any
set security policies from-zone UNTRUST to-zone DMZ policy ALLOW-WEB match destination-address WEB-PRIV
set security policies from-zone UNTRUST to-zone DMZ policy ALLOW-WEB match application junos-https
set security policies from-zone UNTRUST to-zone DMZ policy ALLOW-WEB then permit

# 5. Outbound Source NAT (Interface PAT)
set security nat source rule-set SNAT-OUT from zone TRUST
set security nat source rule-set SNAT-OUT to zone UNTRUST
set security nat source rule-set SNAT-OUT rule TRUST-TO-INET match source-address 10.10.0.0/16
set security nat source rule-set SNAT-OUT rule TRUST-TO-INET then source-nat interface`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Inbound Destination NAT rule is configured, but zero hits appear in `show security nat destination rule all`',
                  causes: [
                    'Missing `security nat proxy-arp` on the untrust interface for the public VIP.',
                    'Security policy mistakenly used the public VIP (`WEB-PUB`) instead of the post-DNAT private IP (`WEB-PRIV`).'
                  ],
                  resolution: [
                    'Check `show security nat proxy-arp` and `show arp` on the upstream edge router.',
                    'Run `show security flow session destination-prefix 203.0.113.50` or enable `security flow traceoptions` to see whether packets drop at route lookup or policy lookup.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In a Juniper SRX firewall, when writing a security policy for inbound Destination NAT traffic, do you match the public (pre-NAT) IP or the private (post-NAT) IP—and why?',
                  a: 'You MUST match the **private (post-NAT) IP** in the destination-address field of the security policy. On SRX, Static NAT and Destination NAT execute BEFORE route lookup and security policy lookup, so by the time the policy engine evaluates `from-zone UNTRUST to-zone DMZ`, the packet\'s destination IP has already been translated to the internal server IP (while Source NAT executes AFTER policy lookup, so policies match pre-NAT source IPs).',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does an SRX Destination NAT or Static NAT pool often fail silently until `proxy-arp` is configured?',
                  a: 'If the NAT IP is not directly configured as an interface IP on the UNTRUST interface, the SRX does not automatically answer upstream ARP requests for that IP. Configuring `security nat proxy-arp interface <if> address <vip>` instructs the SRX to respond with its interface MAC so upstream routers can deliver the packets.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'SRX DNAT + Policy + Session Table Inspection',
                objectives: ['Configure DNAT with Proxy-ARP', 'Verify pre/post-NAT 5-tuple in `show security flow session`'],
                steps: [
                  'Configure `DNAT-UNTRUST` mapping `203.0.113.50:443` to `172.16.50.10:443` plus `proxy-arp`.',
                  'Configure policy `UNTRUST -> DMZ` matching `172.16.50.10`.',
                  'Generate HTTPS traffic and run `show security flow session destination-prefix 203.0.113.50` to inspect In/Out session translation.'
                ]
              },
              references: [
                { label: 'SRX Security Policies & NAT Order of Operations', url: 'https://www.juniper.net/documentation/us/en/software/junos/security-policies/topics/concept/security-policy-nat-processing-order.html' }
              ]
            },
            {
              id: 'srx-chassis-cluster-ipsec',
              title: 'SRX Chassis Cluster HA & Route-Based IPsec VPNs',
              level: 'Principal',
              studyTime: '2.5 hours',
              tags: ['Chassis-Cluster', 'reth', 'RG0', 'RG1', 'IPsec', 'st0', 'IKEv2'],
              overview: 'Enterprise and DC SRX deployments pair two firewalls into an Active/Passive (or Active/Active per RG) Chassis Cluster using dedicated Control (`fxp1`) and Fabric (`fab0`/`fab1`) links alongside Redundant Ethernet (`reth`) interfaces. For WAN and multi-cloud interconnectivity, Juniper favors Route-Based IPsec VPNs binding IKEv2 security associations to virtual `st0` interfaces.',
              keyConcepts: [
                {
                  term: 'Redundancy Groups: RG0 vs. RG1+',
                  detail: 'RG0 governs the Control Plane (Routing Engine primaryship). RG1 (and higher) governs the Data Plane (`reth` interfaces and active packet forwarding). Keeping RG0 and RG1 priorities aligned with preempt or non-preempt policy prevents unnecessary control/data split.'
                },
                {
                  term: 'Cluster Links: fxp0, fxp1 (Control) & fab0/fab1 (Fabric)',
                  detail: '`fxp0` is out-of-band management (unique IP per node + optional `master-only` VIP); `fxp1` carries cluster heartbeats, config sync, and control state; `fab0`/`fab1` carry high-speed real-time session synchronization (`flowd`) and cross-node transit traffic.'
                },
                {
                  term: 'Interface & IP Monitoring Thresholds',
                  detail: 'Each node starts with a RG weight of 255. Interface/IP monitors subtract configured weights (e.g., 255 for an uplink failure), triggering automatic RG1 failover when the node score hits 0.'
                },
                {
                  term: 'Route-Based IPsec VPN (`st0` + IKEv2)',
                  detail: 'Unlike legacy policy-based VPNs, a route-based VPN binds `ipsec vpn <name> bind-interface st0.0`. Because `st0.0` is a standard L3 interface, you can run BGP, OSPF, ECMP, and BFD across multiple tunnels to AWS/Azure or branch offices.'
                }
              ],
              architectureDetails: [
                'When running `reth` interfaces on an SRX Chassis Cluster, only the primary node of that Redundancy Group actively sends/receives LACP PDUs and owns the virtual MAC (`00:10:db:ff:...`); the backup node keeps its physical interfaces up or down depending on LACP configuration, avoiding dual-active MAC flaps.',
                'Always assign `st0.x` to a dedicated `VPN` security zone and configure `tcp-mss ipsec-vpn 1350` to prevent PMTUD blackholing over encapsulated WAN paths.'
              ],
              cliConfigs: [
                {
                  title: 'SRX Chassis Cluster Redundancy Groups & Reth Monitoring',
                  platform: 'Junos OS (SRX1500 / SRX4100)',
                  code: `set chassis cluster control-link-recovery
set chassis cluster reth-count 4

set chassis cluster redundancy-group 0 node 0 priority 200
set chassis cluster redundancy-group 0 node 1 priority 100

set chassis cluster redundancy-group 1 node 0 priority 200
set chassis cluster redundancy-group 1 node 1 priority 100
set chassis cluster redundancy-group 1 preempt
set chassis cluster redundancy-group 1 interface-monitor reth0 weight 255
set chassis cluster redundancy-group 1 interface-monitor reth1 weight 255

set interfaces reth0 redundant-ether-options redundancy-group 1
set interfaces reth0 redundant-ether-options lacp active
set interfaces ge-0/0/0 gigether-options redundant-parent reth0
set interfaces ge-7/0/0 gigether-options redundant-parent reth0

# Verification:
# run show chassis cluster status
# run show chassis cluster interfaces`
                },
                {
                  title: 'IKEv2 Route-Based IPsec VPN Bound to st0.0',
                  platform: 'Junos OS (SRX)',
                  code: `set security ike proposal IKE-AES256-GCM authentication-method pre-shared-keys
set security ike proposal IKE-AES256-GCM dh-group group20
set security ike proposal IKE-AES256-GCM encryption-algorithm aes-256-gcm
set security ike policy IKE-POL mode main
set security ike policy IKE-POL proposals IKE-AES256-GCM
set security ike policy IKE-POL pre-shared-key ascii-text "$9$REPLACE-SECRET"

set security ike gateway GW-BRANCH ike-policy IKE-POL
set security ike gateway GW-BRANCH address 198.51.100.2
set security ike gateway GW-BRANCH external-interface reth0.0
set security ike gateway GW-BRANCH version v2-only

set security ipsec proposal IPSEC-GCM protocol esp
set security ipsec proposal IPSEC-GCM encryption-algorithm aes-256-gcm
set security ipsec policy IPSEC-POL perfect-forward-secrecy keys group20
set security ipsec policy IPSEC-POL proposals IPSEC-GCM

set security ipsec vpn VPN-BRANCH bind-interface st0.0
set security ipsec vpn VPN-BRANCH ike gateway GW-BRANCH
set security ipsec vpn VPN-BRANCH ike ipsec-policy IPSEC-POL
set security ipsec vpn VPN-BRANCH establish-tunnels immediately

set interfaces st0 unit 0 family inet address 169.254.10.1/30
set security zones security-zone VPN interfaces st0.0
set security flow tcp-mss ipsec-vpn mss 1350`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'SRX Chassis Cluster enters `hold` or split-brain (`both nodes primary` for RG1)',
                  causes: [
                    'Physical failure or L2 VLAN misconfiguration on the control link (`fxp1`) and/or fabric link (`fab0`).'
                  ],
                  resolution: [
                    'Inspect `show chassis cluster statistics` and `show chassis cluster control-plane statistics`.',
                    'Never run `fxp1` or `fab0` across unmonitored intermediate switches without dual-link redundancy; direct fiber cross-connects are mandatory best practice.'
                  ]
                },
                {
                  symptom: 'IKEv2 Phase 1 comes UP, but Phase 2 traffic fails or TCP connections stall',
                  causes: [
                    'Missing security policy permitting `TRUST <-> VPN` zone traffic.',
                    'Missing `host-inbound-traffic system-services ike` on the UNTRUST interface, or MTU/MSS exceeding 1400 bytes causing silent DF drops.'
                  ],
                  resolution: [
                    'Verify `show security ike security-associations` and `show security ipsec security-associations` show active SPIs and incrementing encrypted/decrypted packet counters.',
                    'Enforce `security flow tcp-mss ipsec-vpn mss 1350` and verify `st0.0` is in a security zone with explicit policies.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In an SRX Chassis Cluster, what is the difference between RG0, RG1, `fxp1`, and `fab0`?',
                  a: 'RG0 manages Control Plane primaryship (RE management, routing daemons), while RG1+ manages Data Plane forwarding and `reth` interfaces. `fxp1` is the control link carrying cluster heartbeats, state synchronization, and configuration sync. `fab0` is the fabric link carrying real-time `flowd` session table synchronization and forwarding transit packets when traffic arrives on the passive node.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why do modern enterprise designs prefer Route-Based (`st0`) IPsec VPNs over Policy-Based VPNs on Juniper SRX?',
                  a: 'Route-based VPNs decouple encryption from security policies by exposing a standard L3 `st0` tunnel interface. This enables dynamic routing (BGP/OSPF) over the tunnel, ECMP load-sharing across dual ISP circuits, BFD sub-second failover, and clean security policy rules between zones rather than complex tunnel-bound proxy-ID policies.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'IPsec st0 Tunnel Bring-Up & Failover Diagnostics',
                objectives: ['Configure IKEv2 `st0.0` VPN', 'Verify SPI counters and BGP over IPsec'],
                steps: [
                  'Configure IKEv2 + IPsec AES-256-GCM bound to `st0.0` between two vSRX nodes.',
                  'Verify `show security ike sa` and `show security ipsec sa` show state `UP` and `Active`.',
                  'Run BGP over `st0.0` (`169.254.10.1` <-> `.2`) and confirm encrypted counters increment on ping.'
                ]
              },
              references: [
                { label: 'SRX Chassis Cluster User Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/chassis-cluster/index.html' },
                { label: 'SRX IPsec VPN Configuration Guide', url: 'https://www.juniper.net/documentation/us/en/software/junos/vpn-ipsec/index.html' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'juniper-mist-ai',
      name: 'Juniper Mist AI & AIOps Operations',
      icon: '🤖',
      summary: 'Cloud-native microservices architecture for Wired, Wi-Fi, and WAN Assurance, powered by SLEs, Marvis VNA, and dynamic telemetry.',
      subcategories: [
        {
          id: 'mist-assurance-marvis',
          name: 'Wired / Wi-Fi / WAN Assurance & Marvis VNA',
          summary: 'Operate Juniper EX/QFX, Mist APs, and SRX/SSR WAN gateways with Service Level Expectations and AI-driven root-cause remediation.',
          topics: [
            {
              id: 'mist-wired-wifi-wan-assurance',
              title: 'Mist AI Architecture: Wired, Wi-Fi & WAN Assurance (SLEs & dPCAP)',
              level: 'Senior',
              studyTime: '2.5 hours',
              tags: ['Mist-AI', 'Wired-Assurance', 'Wi-Fi-Assurance', 'WAN-Assurance', 'SLE', 'dPCAP'],
              overview: 'Juniper Mist eliminates legacy monolithic wireless controllers and CLI-bound switch provisioning in favor of a cloud-native microservices platform. Using real-time Junos telemetry and Mist AP client-state streaming, Mist scores actual user experience via Service Level Expectations (SLEs) across Wi-Fi, EX/QFX Wired switches, and SRX/SSR WAN edges.',
              keyConcepts: [
                {
                  term: 'Microservices Cloud & Zero-Touch Claiming',
                  detail: 'Mist APs, EX/QFX switches, and SRX/SSR gateways onboard via Claim Codes or QR codes over outbound HTTPS/TLS (TCP 443) and Netconf-over-SSH-outbound (TCP 2200). Control plane stays resilient locally even if cloud connectivity temporarily drops.'
                },
                {
                  term: 'Wi-Fi Assurance & Service Level Expectations (SLEs)',
                  detail: 'Continuously tracks 7 core Wi-Fi SLEs (Time to Connect, Successful Connects, Coverage, Capacity, Roaming, Throughput, AP Health) per-client, per-band, and per-minute, backed by automated Dynamic Packet Capture (dPCAP) whenever an authentication or DHCP failure occurs.'
                },
                {
                  term: 'Wired Assurance & Campus Fabric Templates',
                  detail: 'Streams switch telemetry (`junos-telemetry` / `agentd`) to score Wired SLEs (Switch Throughput, Successful Connects, Switch Health—covering Storm Control, PoE, STP loops, and 802.1X/RADIUS failures). Supports point-and-click EVPN-VXLAN Campus Fabric (CRB/ERB/IP Clos) orchestration across EX/QFX.'
                },
                {
                  term: 'WAN Assurance (SRX & Session Smart Router SSR)',
                  detail: 'Extends SLE visibility (WAN Link Health, Application Health, Gateway Health) to SRX NGFWs and Session Smart Routers (tunnel-free SVR routing) with automated hub-and-spoke or mesh SD-WAN policy.'
                }
              ],
              architectureDetails: [
                'Mist Dynamic Packet Capture (dPCAP) removes the need to reproduce intermittent wireless or 802.1X failures manually: when a client fails EAP-TLS or DHCP, the Mist AP automatically snapshots the exact 802.11/EAPOL/DHCP frames and attaches the PCAP directly to the client timeline.',
                'Mist RRM (Radio Resource Management) uses reinforcement learning rather than rigid timer sweeps, evaluating actual client SLE impact before changing channel or transmit power.'
              ],
              cliConfigs: [
                {
                  title: 'Verify Mist Outbound Telemetry & Cloud Connection on EX/QFX Switch',
                  platform: 'Junos OS (EX4100 / EX4400 / QFX5120)',
                  code: `# Verify outbound-ssh connection to Mist Cloud
show system connections | match 2200
show configuration system services outbound-ssh

# Verify Mist telemetry agent status & Junos adoption state
show system processes extensive | match mist
show chassis alarms
show dot1x interface detail`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Adopted EX switch shows "Disconnected" in Mist Dashboard after initial claim',
                  causes: [
                    'Firewall blocks outbound TCP 2200 (`outbound-ssh` to Mist ep-terminator) or TCP 443.',
                    'Clock skew (NTP unreachable) causing TLS certificate validation failure, or DNS failure resolving `*.mist.com`.'
                  ],
                  resolution: [
                    'Verify `show system uptime` / NTP sync (`show ntp status`) and test DNS resolution from the switch management VRF (`mgmt_junos`).',
                    'Confirm `outbound-ssh` stanza points to the regional Mist cloud endpoints (US/EU/Global) and firewall permits TCP 443 and 2200.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Mist AI Wi-Fi Assurance differ architecturally from legacy controller-based wireless (like Cisco WLC or Aruba AOS-8)?',
                  a: 'Mist replaces physical/virtual controller appliances with an elastic cloud-native microservices architecture. Mist APs forward user data locally (no central GRE/CAPWAP data hairpinning required unless an explicit tunnel to Mist Edge is used), while streaming granular per-client telemetry and auto-triggered dPCAPs to the cloud for AI-driven SLE scoring and RRM.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What ports and protocols must be allowed outbound when adopting a Juniper EX switch or Mist AP into Juniper Mist?',
                  a: 'Mist APs require outbound HTTPS (TCP 443) for cloud management/telemetry plus DNS/NTP/DHCP. Juniper EX/QFX switches adopted into Wired Assurance additionally establish an encrypted outbound Netconf-over-SSH tunnel on TCP 2200 (`outbound-ssh`) and HTTPS TCP 443.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Inspect Mist Wired/Wi-Fi SLEs & dPCAP Workflow',
                objectives: ['Map SLE root-cause classifiers', 'Audit switch adoption CLI state'],
                steps: [
                  'Review the 7 Wi-Fi SLEs and 3 Wired SLEs in the Mist architecture and map each classifier (e.g., `Association`, `Authorization`, `DHCP`, `DNS`) to packet-level causes.',
                  'Verify `show configuration system services outbound-ssh` on an adopted EX switch and confirm `mgmt_junos` routing-instance reachability.'
                ]
              },
              references: [
                { label: 'Juniper Mist Wired Assurance Documentation', url: 'https://www.mist.com/documentation/category/wired-assurance/' },
                { label: 'Juniper Mist WAN Assurance Documentation', url: 'https://www.mist.com/documentation/category/wan-assurance/' }
              ]
            },
            {
              id: 'mist-marvis-vna-aiops',
              title: 'Marvis Virtual Network Assistant (VNA), Marvis Actions & Minis',
              level: 'Principal',
              studyTime: '1.5 hours',
              tags: ['Marvis-VNA', 'Marvis-Actions', 'Marvis-Minis', 'AIOps', 'Root-Cause'],
              overview: 'Marvis is Juniper\'s conversational AI engine built directly on top of Mist\'s full-stack telemetry (Wi-Fi, EX/QFX Wired, SRX/SSR WAN). Rather than flooding NOC teams with disconnected SNMP traps, Marvis correlates anomalies into high-confidence **Marvis Actions**—identifying missing VLANs on switch trunks, bad cables, RADIUS timeouts, or asymmetric WAN paths—and supports proactive synthetic testing via **Marvis Minis**.',
              keyConcepts: [
                {
                  term: 'Marvis Actions (Prescriptive Remediation)',
                  detail: 'High-signal AI findings categorized across Switch, AP, WAN, and Authentication: e.g., "Missing VLAN" (detects AP broadcasting an SSID whose VLAN is missing on the upstream EX switch trunk), "Bad Cable" (TDR/CRC correlation), "Negotiation Mismatch", and "RADIUS Unresponsive".'
                },
                {
                  term: 'Marvis Minis (Digital Experience Twin)',
                  detail: 'Zero-hardware synthetic clients running natively on Mist APs and switches that continuously simulate DHCP, DNS, ARP, and application reachability checks—catching network breaks before real users arrive in the morning.'
                },
                {
                  term: 'Conversational Troubleshooting (NLP)',
                  detail: 'Operators ask natural-language queries ("Troubleshoot user alice@corp.com yesterday", "Why was Conference Room 3 slow?") and Marvis traces the exact path across Client -> AP -> Switch Port -> WAN Gateway with root-cause attribution.'
                }
              ],
              architectureDetails: [
                'Mist uses Mutual Information and Bayesian inference across millions of connected client events to separate isolated client-device driver bugs (e.g., one bad Intel Wi-Fi NIC) from systemic infrastructure faults (e.g., a misconfigured RADIUS server or switch port).'
              ],
              cliConfigs: [
                {
                  title: 'Switch-Side Verification of Marvis-Detected Cable / VLAN / PoE Faults',
                  platform: 'Junos OS (EX Series)',
                  code: `# Verify physical cable diagnostics (TDR) & CRC errors flagged by Marvis
request diagnostics tdr start interface ge-0/0/12
show diagnostics tdr interface ge-0/0/12
show interfaces ge-0/0/12 extensive | match "Errors|CRC"

# Verify PoE budget & port allocation
show poe interface ge-0/0/12
show ethernet-switching interface ge-0/0/12`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Marvis Action reports "Missing VLAN" or "Auth Server Failure" on a branch switch',
                  causes: [
                    'Switch trunk port connecting to an AP omitted a newly deployed SSID VLAN.',
                    'Switch management IP lacks reachability to the ClearPass/ISE RADIUS server or shared secret mismatch.'
                  ],
                  resolution: [
                    'Use Mist Switch Port Profiles or Wired Assurance template to push the missing VLAN cleanly across all AP uplinks.',
                    'Test RADIUS directly from the switch or inspect Mist Client Insights -> Authorization classifier.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Marvis VNA distinguish between a bad client device and an actual network infrastructure failure?',
                  a: 'Marvis correlates telemetry across all clients sharing the same AP, switch port, VLAN, DHCP pool, and RADIUS server. If 100% of failures occur on a single MAC/OS build while peers on the same AP pass, Marvis isolates it as a client issue; if multiple unrelated clients fail DHCP or RADIUS on the same VLAN or uplink switch, Marvis flags the infrastructure root cause under Marvis Actions.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'TDR Cable Verification & Missing VLAN Correlation',
                objectives: ['Validate Marvis physical layer alerts on Junos CLI', 'Verify trunk VLAN alignment'],
                steps: [
                  'Run `request diagnostics tdr start interface <if>` on an EX access port to observe pair-length and fault reporting.',
                  'Audit `show ethernet-switching interface` against AP SSID VLAN mappings to prevent silent blackholing.'
                ]
              },
              references: [
                { label: 'Juniper Marvis Virtual Network Assistant Documentation', url: 'https://www.mist.com/documentation/category/marvis/' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
