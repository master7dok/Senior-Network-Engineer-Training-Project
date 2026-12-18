window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'core-engineering',
  name: 'Core & Cross-Vendor Engineering',
  shortCode: 'CORE',
  icon: '🌐',
  accentColor: '#00ccff',
  tagline: 'Switching, OSPF/BGP/EVPN, Dark Fiber & Optics, Wireless & Wi-Fi 7/8, Zero Trust, Observability, Automation & Hybrid Cloud',
  versionFocus: 'RFC Standards · 400G/800G Optics · Wi-Fi 7/8 (802.11be/bn) · gNMI Telemetry · Python/NetBox IaC (2026–2027)',
  estimatedHours: 76,
  officialDocs: [
    { label: 'IETF RFC 7432 (BGP EVPN)', url: 'https://datatracker.ietf.org/doc/rfc7432/' },
    { label: 'IETF RFC 8365 (EVPN-VXLAN NVO)', url: 'https://datatracker.ietf.org/doc/rfc8365/' },
    { label: 'IETF RFC 9135 (EVPN IRB)', url: 'https://datatracker.ietf.org/doc/rfc9135/' },
    { label: 'IETF RFC 6811 & 8210 (RPKI ROV/RTR)', url: 'https://www.rfc-editor.org/info/rfc6811' },
    { label: 'OIF Implementation Agreements (400ZR / 800ZR)', url: 'https://www.ieee802.org/3/' },
    { label: 'NIST SP 800-207 (Zero Trust Architecture)', url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final' },
    { label: 'OpenConfig & gNMI Specification', url: 'https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md' },
    { label: 'NetBox Official Documentation', url: 'https://netboxlabs.com/docs/' },
    { label: 'AWS Direct Connect & Transit Gateway Docs', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-transit-gateways.html' },
    { label: 'Azure Virtual WAN & Route Server Docs', url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/' }
  ],
  categories: [
    {
      id: 'switching-l2-resilience',
      name: 'Switching & Layer 2 Resilience',
      icon: '🔀',
      summary: 'Loop-free Layer 2 topologies, RSTP/MSTP convergence, LACP & Multi-Chassis LAG (MLAG/vPC/VSX), Q-in-Q, FHRP vs Anycast Gateway, and wire-rate L2 security including MACsec.',
      subcategories: [
        {
          id: 'stp-rstp-mstp',
          name: 'STP, RSTP & MSTP Convergence',
          summary: 'Bridge ID election mechanics, Rapid Spanning Tree Proposal/Agreement sync, TCN unicast flooding storms, and Multiple Spanning Tree regions.',
          topics: [
            {
              id: 'stp-rstp-mstp-deep-dive',
              title: 'STP, RSTP & MSTP Architecture, Root Election & TCN Storms',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['802.1D', '802.1w', '802.1s', 'RSTP', 'MSTP', 'TCN', 'Root Bridge'],
              overview: 'Even in modern leaf-spine and campus designs, Spanning Tree remains the ultimate Layer 2 safety net against physical cabling mistakes and misconfigured edge devices. Senior engineers must understand not just Root Bridge placement, but why legacy 802.1D timers break modern workloads, how 802.1w Proposal/Agreement achieves sub-second sync on point-to-point links, how Topology Change Notifications (TCNs) cause devastating MAC-table flushes and unicast flooding, and how 802.1s MSTP scales across multi-vendor campuses.',
              keyConcepts: [
                {
                  term: 'Bridge ID (BID) & Root Election',
                  detail: 'BID = 2-byte Bridge Priority (4-bit priority in multiples of 4096 + 12-bit Extended System ID/VLAN ID) + 6-byte Base MAC address. Lowest BID wins Root Bridge. Deterministic design pins Primary Root to 4096 and Secondary Root to 8192 on core distribution/aggregation switches.'
                },
                {
                  term: 'RSTP Port Roles & States',
                  detail: 'Roles: Root (best path to Root), Designated (forwarding segment downstream), Alternate (backup Root path), Backup (backup Designated path on shared segment). States simplified to Discarding, Learning, Forwarding.'
                },
                {
                  term: 'Proposal / Agreement Sync',
                  detail: 'On Point-to-Point full-duplex links, RSTP replaces the 30-second Listening+Learning timer wait with an explicit handshake: Designated port sends Proposal, downstream switch blocks all non-edge Designated ports (sync), replies with Agreement, and transitions Root Port to Forwarding in milliseconds.'
                },
                {
                  term: 'TCN Storm & Unicast Flooding',
                  detail: 'In RSTP, only non-edge port transitions to Forwarding trigger a TC BPDU (not link-down). Receiving a TC flushes MAC addresses learned on all other ports (except the receiving port and edge ports), causing temporary unknown unicast flooding across the VLAN until hosts re-ARP or send traffic.'
                },
                {
                  term: 'MSTP Regions & CIST/IST',
                  detail: 'Switches belong to the same MST region ONLY if three attributes match identically: Region Name, Revision Number, and the MD5 digest of the VLAN-to-Instance mapping table. If any byte differs, switches fall back to CST (Instance 0) boundary behavior.'
                }
              ],
              architectureDetails: [
                'Path Selection Tie-Breakers: (1) Lowest Root Bridge ID, (2) Lowest Cumulative Root Path Cost (32-bit long-path cost: 2000 for 10G, 200 for 100G, 20 for 1T; avoid 16-bit short cost which saturates at 10G/2!), (3) Lowest Sender BID, (4) Lowest Sender Port ID (Priority.PortNumber), (5) Lowest Local Port ID.',
                'Edge Ports (PortFast / admin-edge): Access ports connected to single endpoints MUST be configured as edge ports so link flaps (laptop sleep/wake, PXE reboot) do not generate TCNs across the entire campus VLAN.',
                'Multi-Vendor MSTP Interoperability: Cisco PVST+/Rapid-PVST sends per-VLAN BPDUs to 01:00:0c:cc:cc:cd, while standard RSTP/MSTP uses 01:80:c2:00:00:00. Always standardize on 802.1s MSTP or RPVST+ deliberately—never mix RPVST+ and MSTP without verified boundary/VLAN 1 alignment.',
                'Modern Campus Trajectory: Minimize STP blast radius by pushing Layer 3 to the access/aggregation boundary (Routed Access) or terminating L2 inside EVPN-VXLAN fabrics where BGP EVPN replaces STP across the fabric core while keeping RSTP/BPDU Guard strictly on host-facing edge ports.'
              ],
              cliConfigs: [
                {
                  title: 'Deterministic MSTP Core & Edge Configuration',
                  platform: 'Cisco IOS-XE / Arista EOS / Aruba AOS-CX Pattern',
                  code: `! --- Cisco IOS-XE / Arista EOS Style ---
spanning-tree mode mst
spanning-tree pathcost method long
spanning-tree mst configuration
 name CORP-CAMPUS-CORE
 revision 10
 instance 1 vlan 10,20,30,100-199
 instance 2 vlan 40,50,200-299
!
! Primary Core Root (Distribution-1)
spanning-tree mst 0-2 priority 4096
! Secondary Core Root (Distribution-2)
! spanning-tree mst 0-2 priority 8192
!
interface range GigabitEthernet1/0/1-48
 description ACCESS_HOST_PORTS
 switchport mode access
 spanning-tree portfast edge
 spanning-tree bpduguard enable`
                },
                {
                  title: 'AOS-CX Equivalent MSTP & Edge Port Configuration',
                  platform: 'HPE Aruba AOS-CX',
                  code: `spanning-tree mode mstp
spanning-tree config-name CORP-CAMPUS-CORE
spanning-tree config-revision 10
spanning-tree instance 1 vlan 10,20,30,100-199
spanning-tree instance 2 vlan 40,50,200-299
spanning-tree instance 0-2 priority 1
spanning-tree
!
interface 1/1/1-1/1/48
 vlan access 10
 spanning-tree admin-edge
 spanning-tree bpdu-guard`
                }
              ],
              comparisonTable: {
                title: 'Spanning Tree Protocol Family Comparison',
                headers: ['Feature', 'STP (802.1D)', 'RSTP (802.1w)', 'Rapid-PVST+', 'MSTP (802.1s)'],
                rows: [
                  ['Convergence Time', '30–50 seconds (timers)', '< 1 second (Proposal/Agree)', '< 1 second per VLAN', '< 1 second per Instance'],
                  ['Instances', '1 global tree (CST)', '1 global tree', '1 instance per VLAN (CPU heavy)', 'N instances mapped to VLANs'],
                  ['Port States', 'Disabled/Blocking/Listening/Learning/Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding', 'Discarding / Learning / Forwarding'],
                  ['TCN Trigger', 'Any link up/down -> Root relay', 'Only non-edge port to Forwarding', 'Only non-edge port to Forwarding', 'Only non-edge port to Forwarding'],
                  ['Vendor Interop', 'Universal (Obsolete)', 'Universal IEEE Standard', 'Cisco proprietary + compatible clones', 'Universal IEEE Standard (needs identical digest)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Intermittent packet loss, high CPU on switches, and massive unknown unicast flooding every few minutes across a campus VLAN',
                  causes: [
                    'A non-edge access port without PortFast/admin-edge is connected to a flapping NIC, docking station, or VMware vSwitch generating continuous TCN BPDUs.',
                    'Each TCN flushes the CAM table across all switches in that STP instance, turning unicast flows into broadcasts until relearned.'
                  ],
                  resolution: [
                    'Run `show spanning-tree detail` (IOS-XE) or `show spanning-tree mst` to inspect "Number of topology changes" and "Last topology change occurred on interface X".',
                    'Enable `portfast edge` / `admin-edge` and `bpduguard` on all host-facing access interfaces.'
                  ]
                },
                {
                  symptom: 'Suboptimal traffic pathing or blocked uplinks between two MSTP switches that appear to have matching instance configs',
                  causes: [
                    'MST Region Name, Revision, or VLAN-to-Instance mapping table differs by even one VLAN, causing an MST boundary.',
                    'At an MST boundary, only Instance 0 (CIST) communicates; VLANs in Instance 1/2 cannot independently load-balance across boundary links.'
                  ],
                  resolution: [
                    'Compare `show spanning-tree mst configuration digest` across every switch in the region.',
                    'Automate MST region config via Ansible/NetBox templates so Name, Revision, and VLAN mappings never drift.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does a switch flap on a single access port cause slowness or unicast flooding across the whole campus, and how does RSTP fix it?',
                  a: 'If the port lacks PortFast/edge configuration, every link-up transition in RSTP (or up/down in 802.1D) triggers a Topology Change (TC). Switches flush learned MAC entries on non-receiving ports, forcing switches to flood unicast traffic out all forwarding ports until MACs are relearned. Configuring the port as an edge port suppresses TC generation on host link flaps.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How does RSTP achieve sub-second convergence without waiting for Forward Delay timers?',
                  a: 'On point-to-point full-duplex links, RSTP uses an active Proposal/Agreement handshake. When a Designated port wants to transition to Forwarding, it sends a BPDU with the Proposal bit set. The downstream switch puts all other non-edge Designated ports into Discarding ("sync" operation) to guarantee no loop can form, sends an Agreement BPDU back, and both ends immediately transition to Forwarding.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'MSTP Region Mismatch & TCN Storm Simulation',
                objectives: [
                  'Configure a 3-switch MSTP topology with deterministic Root/Secondary Root for Instance 1 and Instance 2.',
                  'Verify Proposal/Agreement convergence time on uplink failure.',
                  'Demonstrate TCN MAC flush counters when toggling a non-edge port vs an edge port.'
                ],
                steps: [
                  'Configure MST region name, revision 1, and split odd/even VLANs across Instance 1 and Instance 2 on all 3 switches.',
                  'Verify `show spanning-tree mst configuration` digest matches identically across all switches.',
                  'Change revision to 2 on one switch and observe CIST boundary blocking behavior.',
                  'Restore revision 1, bounce an access port without `portfast edge` while monitoring `show spanning-tree detail` TC counters, then add `portfast edge` and re-verify zero TCs.'
                ]
              },
              references: [
                { label: 'IEEE 802.1Q (incorporating 802.1w RSTP & 802.1s MSTP)', url: 'https://standards.ieee.org/ieee/802.1Q/10323/' }
              ]
            }
          ]
        },
        {
          id: 'l2-loop-protection',
          name: 'L2 Loop Prevention & Link Protection',
          summary: 'Hardening L2 topologies with BPDU Guard, Root Guard, Loop Guard, UDLD/BFD, Storm Control, and automated Err-Disable recovery.',
          topics: [
            {
              id: 'l2-loop-protection-guards',
              title: 'BPDU Guard, Root Guard, Loop Guard, UDLD & Err-Disable Recovery',
              level: 'Senior',
              studyTime: '1.5h',
              tags: ['BPDU Guard', 'Root Guard', 'Loop Guard', 'UDLD', 'Err-Disable', 'Storm Control'],
              overview: 'STP alone cannot protect against rogue switches plugged into desk jacks, silent unidirectional fiber faults, or broadcast storms. A Senior Network Engineer deploys layered L2 protection guards—each engineered for a specific failure mode—paired with controlled err-disable recovery to prevent self-inflicted outages.',
              keyConcepts: [
                {
                  term: 'BPDU Guard vs BPDU Filter',
                  detail: 'BPDU Guard immediately puts an edge/PortFast port into err-disabled state if ANY BPDU is received—protecting against rogue switches or accidental patch loops. BPDU Filter (interface-level) silently drops incoming/outgoing BPDUs and disables STP on that port—DANGEROUS because it hides loops; avoid unless interfacing with an untrusted provider edge that demands no BPDUs.'
                },
                {
                  term: 'Root Guard',
                  detail: 'Configured on Designated ports facing downstream switches (e.g., distribution-to-access or customer handoffs). If a superior BPDU arrives claiming to be Root, the port enters Root-Inconsistent (blocking) state rather than accepting the rogue Root. Recovers automatically once superior BPDUs stop.'
                },
                {
                  term: 'Loop Guard',
                  detail: 'Configured on non-designated (Root/Alternate) ports. If BPDUs suddenly stop arriving (e.g., RX fiber broken or upstream CPU hang), Loop Guard prevents the blocked Alternate port from aging out MaxAge and transitioning to Designated Forwarding—putting it in Loop-Inconsistent (blocking) state instead.'
                },
                {
                  term: 'UDLD (Unidirectional Link Detection)',
                  detail: 'Layer 2 keepalive protocol for fiber/copper links detecting one-way physical transmission (TX good, RX broken). Normal mode flags/logs or errs on bidirectional mismatch; Aggressive mode attempts 8x 1-second retries before err-disabling the port.'
                },
                {
                  term: 'Err-Disable Auto-Recovery',
                  detail: 'Automatically re-enables ports err-disabled by bpduguard, udld, or link-flap after a backoff timer (e.g., 300s). Prevents permanent helpdesk tickets for transient flaps while immediately re-tripping if the fault persists.'
                }
              ],
              architectureDetails: [
                'Complementary Roles: Root Guard and Loop Guard are mutually exclusive on the same port—Root Guard belongs on Designated ports facing downstream; Loop Guard belongs on Root/Alternate ports facing upstream.',
                'UDLD vs Loop Guard: UDLD operates at the physical/link layer per port (catching unidirectional links even inside LACP bundles where STP treats the bundle as one logical port!). Loop Guard operates per-STP-instance on blocked ports. Production fiber cores often run BOTH UDLD Aggressive and Loop Guard (or LACP + BFD on L3 links).',
                'Storm Control: Hardware-enforced broadcast/multicast/unknown-unicast thresholds (e.g., 10% broadcast PPS/bps) protect switch control-plane CPUs during L2 loops before STP or guards react.'
              ],
              cliConfigs: [
                {
                  title: 'Hardened L2 Edge & Core Guard Baseline',
                  platform: 'Cisco IOS-XE / Arista EOS',
                  code: `! Global defaults for edge ports and auto-recovery
spanning-tree portfast edge bpduguard default
spanning-tree loopguard default
udld aggressive
!
errdisable recovery cause bpduguard
errdisable recovery cause udld
errdisable recovery cause storm-control
errdisable recovery interval 300
!
! Access Edge Port
interface GigabitEthernet1/0/10
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast edge
 spanning-tree bpduguard enable
 storm-control broadcast level 5.00
 storm-control action trap
!
! Distribution Downlink to Unmanaged/Customer Switch
interface TenGigabitEthernet1/1/1
 spanning-tree guard root`
                }
              ],
              comparisonTable: {
                title: 'L2 Protection Mechanisms Matrix',
                headers: ['Feature', 'Where Applied', 'Trigger Condition', 'Resulting State', 'Auto-Recovers?'],
                rows: [
                  ['BPDU Guard', 'Access / Edge ports', 'Any BPDU received', 'Err-Disabled', 'Only if errdisable recovery configured'],
                  ['Root Guard', 'Designated ports facing downstream', 'Superior BPDU received', 'Root-Inconsistent (Discarding)', 'Yes, when superior BPDUs cease'],
                  ['Loop Guard', 'Root / Alternate fiber uplinks', 'BPDUs stop arriving (MaxAge expiry)', 'Loop-Inconsistent (Discarding)', 'Yes, when BPDUs resume'],
                  ['UDLD Aggressive', 'Fiber point-to-point links', 'Echo missing / unidirectional link', 'Err-Disabled', 'Only if errdisable recovery configured'],
                  ['BPDU Filter (Interface)', 'Untrusted handoff (rare)', 'N/A — suppresses all BPDUs', 'Forwarding (STP disabled!)', 'N/A (Loops NOT prevented)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Fiber uplink shows link UP/UP on one switch, DOWN on peer, or passes traffic in one direction only causing silent STP loop',
                  causes: [
                    'One strand of a duplex LC fiber patch cord is broken, dirty, or mis-patched, creating a unidirectional link.',
                    'Without UDLD or LACP PDU timeout, the TX-only side stops receiving BPDUs and transitions its blocked port to Forwarding.'
                  ],
                  resolution: [
                    'Check `show udld <int>` and `show interface <int> transceiver` for RX optical power (-40 dBm = dark).',
                    'Enable `udld aggressive` and `spanning-tree loopguard` on fiber trunks; clean or replace the faulty fiber strand.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When would you use Root Guard vs Loop Guard vs BPDU Guard, and can Root Guard and Loop Guard be enabled on the same interface?',
                  a: 'BPDU Guard goes on host edge ports to shut down rogue switches immediately. Root Guard goes on Designated ports facing downstream switches to stop them from stealing Root Bridge status. Loop Guard goes on non-designated (Root/Alternate) ports to prevent them from unblocking if BPDUs disappear due to a unidirectional link. You cannot enable Root Guard and Loop Guard on the same port simultaneously because Root Guard protects Designated ports while Loop Guard protects Root/Alternate ports.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Testing BPDU Guard, Root Guard & Err-Disable Recovery',
                objectives: [
                  'Verify BPDU Guard err-disables a port when a switch is plugged into an access port.',
                  'Verify Root Guard blocks a downstream switch advertising Priority 0.',
                  'Validate 30-second errdisable auto-recovery.'
                ],
                steps: [
                  'Configure `errdisable recovery cause bpduguard` and `interval 30`.',
                  'Plug a switch into a BPDU-Guard-enabled port and verify `show interfaces status err-disabled`.',
                  'Configure a trunk uplink with `spanning-tree guard root` and set downstream switch priority to 0; observe `ROOT_INC` state in `show spanning-tree`.'
                ]
              },
              references: [
                { label: 'Cisco Catalyst Spanning Tree & Loop Protection Guide', url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg.html' }
              ]
            }
          ]
        },
        {
          id: 'lag-mlag-architecture',
          name: 'Link Aggregation & Multi-Chassis LAG',
          summary: '802.3ad/802.1AX LACP negotiation, flow hashing & polarization, and MLAG/vPC/VSX dual-control-plane architectures with split-brain mitigation.',
          topics: [
            {
              id: 'lacp-mlag-vpc-vsx',
              title: 'LACP (802.3ad / 802.1AX) & Multi-Chassis LAG (MLAG / vPC / VSX)',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['LACP', '802.3ad', '802.1AX', 'MLAG', 'vPC', 'VSX', 'Split-Brain'],
              overview: 'Single-link uplinks waste redundancy or get blocked by STP. Link Aggregation (LACP) bundles parallel links into one logical interface, while Multi-Chassis LAG (Cisco vPC, Arista MLAG, HPE Aruba VSX, Juniper MC-LAG/ESI-LAG) eliminates single-switch failure points by allowing a downstream server or switch to form a single LACP bundle across two independent peer switches.',
              keyConcepts: [
                {
                  term: 'LACP Active vs Passive & Timers',
                  detail: 'Active sends LACPDUs unconditionally; Passive responds only if it receives LACPDUs. Best practice: Active-Active on both ends (never `mode on` static EtherChannel in production, which risks silent L2 loops or blackholes on miswiring). Fast LACP (1s hello / 3s timeout) detects dead links in 3s vs Slow (30s hello / 90s timeout).'
                },
                {
                  term: 'Load-Balancing Hash & Polarization',
                  detail: 'LACP hashes flows per packet (never round-robin, which reorders TCP) using src/dst MAC, IP, and L4 ports (5-tuple). Polarization occurs when upstream and downstream switches compute the exact same hash seed, starving half the links—mitigated via per-tier hash seeds/offsets or Resilient Hashing.'
                },
                {
                  term: 'MLAG / vPC / VSX Dual Control Plane',
                  detail: 'Unlike chassis stacking (StackWise/VSF) which merges two switches into a single shared control plane (single OS crash or upgrade hits both), MLAG/vPC/VSX keeps TWO independent control planes that synchronize only MAC/ARP/IGMP/LACP system-ID state over an Inter-Switch Link (ISL / Peer-Link).'
                },
                {
                  term: 'Split-Brain & Dual-Active Prevention',
                  detail: 'If the Peer-Link/ISL fails while both peers remain powered on, both think the other died and start forwarding identically—causing duplicate IPs and MAC flapping. A dedicated out-of-band Peer-Keepalive link detects this: the Secondary/Waiter suspends its member ports (or triggers role-based shutdown) so only the Primary forwards.'
                },
                {
                  term: 'Peer-Link Loop Prevention Rule',
                  detail: 'To prevent L2 loops on active-active dual-homed links, frames arriving across the MLAG Peer-Link/ISL MUST NOT be forwarded out any dual-homed MLAG member port (only out orphan ports or another Peer-Link)—unless the destination port on the local switch is down (failover path).'
                }
              ],
              architectureDetails: [
                'Orphan Ports Danger: Devices single-homed to only one MLAG peer are "orphan ports". If that peer loses its Peer-Link and suspends ports, or reloads, orphan hosts lose connectivity—always dual-home critical servers and firewalls.',
                'Routing over MLAG/vPC Caveat: Peering dynamic routing (OSPF/BGP) over an SVI across an MLAG Peer-Link can cause asymmetric TTL/forwarding drops ("layer-3 over vPC" pitfall) because traffic arriving via Peer-Link cannot egress a local vPC member port without special Peer-Gateway/Routed-Sync features. Prefer dedicated P2P L3 routed uplinks or BGP over loopback/underlay.',
                'EVPN ESI-LAG (All-Active Multihoming): The modern standards-based replacement for proprietary MLAG/vPC/VSX. Any 2–4 leaf switches share an Ethernet Segment Identifier (ESI) via BGP EVPN Route Type 1 & Type 4—no Peer-Link/ISL cable required between leaf switches!'
              ],
              cliConfigs: [
                {
                  title: 'Arista MLAG & LACP Fast Timers Pattern',
                  platform: 'Arista EOS',
                  code: `vlan 4094
 name MLAG_PEER
 trunk group MLAGPEER
!
interface Port-Channel100
 description MLAG_PEER_LINK
 switchport mode trunk
 switchport trunk group MLAGPEER
!
interface Ethernet49-50
 channel-group 100 mode active
!
interface Vlan4094
 ip address 10.255.254.1/30
!
mlag configuration
 domain-id DC1-LEAF-PAIR
 local-interface Vlan4094
 peer-address 10.255.254.2
 peer-link Port-Channel100
 dual-primary detection delay 5 action errdisable all-interfaces
!
interface Port-Channel10
 description DUAL_HOMED_SERVER
 switchport access vlan 20
 mlag 10
!
interface Ethernet1
 channel-group 10 mode active
 lacp rate fast`
                }
              ],
              comparisonTable: {
                title: 'Stacking vs MLAG (vPC/VSX) vs EVPN ESI-LAG',
                headers: ['Attribute', 'Stacking (StackWise / VSF)', 'MLAG / vPC / VSX', 'EVPN ESI-LAG (RFC 7432)'],
                rows: [
                  ['Control Plane', 'Single shared CPU/OS', 'Dual independent control planes', 'Independent N-node control planes'],
                  ['Hitless Firmware Upgrade', 'Disruptive (unless ISSU supported)', 'Hitless rolling upgrade (one peer at a time)', 'Hitless rolling upgrade'],
                  ['Inter-Switch Link Required?', 'Dedicated stack cables / VSF links', 'Yes (Peer-Link + Keepalive)', 'No dedicated peer-link needed'],
                  ['Vendor Lock-In', 'Single-vendor identical models', 'Single-vendor pair (mostly)', 'Standards-based multi-vendor capable'],
                  ['Ideal Use Case', 'Campus access closets', 'Campus core & 2-node DC leaf pairs', 'Modern Spine-Leaf EVPN Data Centers']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Server NIC team in LACP shows only 1 of 2 uplinks Active ("Suspended" or "Individual" state) across an MLAG pair',
                  causes: [
                    'LACP System ID mismatch between MLAG peers (MLAG failed to sync virtual MAC).',
                    'VLAN/MTU/STP Type-1 consistency mismatch between Peer 1 and Peer 2 ports.',
                    'Server port configured as LACP Active on one NIC and static/Passive on another, or wrong port-channel ID.'
                  ],
                  resolution: [
                    'Verify `show mlag` / `show vpc` / `show vsx status` reports Active/In-Sync.',
                    'Run `show lacp neighbor` and `show vpc consistency-parameters interface PoX` to catch VLAN, MTU, or speed discrepancies.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain what happens during an MLAG / vPC split-brain failure and how the Peer-Keepalive prevents a network meltdown.',
                  a: 'If the Peer-Link (ISL) goes down while both switches are alive, neither knows if the peer crashed or just the link broke. Without keepalive detection, both switches stay Primary and forward traffic for the same virtual LACP System ID and Active Gateway IP, causing MAC flapping and blackholed traffic. The out-of-band Peer-Keepalive lets them verify the peer is still alive; the Secondary switch then automatically shuts down/suspends its MLAG member ports (keeping orphan ports up) so all dual-homed traffic cleanly routes through the Primary.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why is static EtherChannel (`mode on`) considered an anti-pattern compared to LACP (`mode active`)?',
                  a: 'Static mode has zero handshake verification. If a technician mis-patches one cable in a 4-port bundle to the wrong switch or wrong VLAN, static mode happily keeps forwarding into a silent Layer 2 loop or blackholes 25% of hashed flows. LACP exchanges System ID and Key in LACPDUs and refuses to bundle mismatched links.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'MLAG Failover & Split-Brain Simulation',
                objectives: [
                  'Build an MLAG/vPC/VSX pair with a dual-homed downstream switch using LACP fast timers.',
                  'Measure failover loss when shutting down the Peer-Link while Keepalive remains up.'
                ],
                steps: [
                  'Configure Peer-Link, Keepalive (over mgmt VRF), and dual-homed Port-Channel.',
                  'Run continuous ping from downstream host to SVI gateway.',
                  'Shut down Peer-Link interfaces while keeping Keepalive active; confirm Secondary suspends its MLAG ports and traffic continues via Primary.'
                ]
              },
              references: [
                { label: 'IEEE 802.1AX Link Aggregation Standard', url: 'https://standards.ieee.org/ieee/802.1AX/7429/' }
              ]
            }
          ]
        },
        {
          id: 'vlans-qinq-fhrp',
          name: 'VLANs, 802.1Q, Q-in-Q & FHRP',
          summary: 'IEEE 802.1Q tagging, Native VLAN risks, 802.1ad Q-in-Q Provider Bridging, and HSRP vs VRRP vs Distributed Anycast Gateway.',
          topics: [
            {
              id: 'vlans-8021q-qinq-fhrp',
              title: '802.1Q Trunking, Q-in-Q (802.1ad) & FHRP (HSRP vs VRRP vs Anycast Gateway)',
              level: 'Senior',
              studyTime: '2h',
              tags: ['802.1Q', 'Q-in-Q', '802.1ad', 'HSRP', 'VRRP', 'Anycast Gateway', 'MTU'],
              overview: 'Enterprise networks rely on 802.1Q VLAN isolation, carrier metro Ethernet relies on Q-in-Q (802.1ad) double-tagging, and hosts rely on a resilient default gateway. Knowing how FHRP protocols (HSRP/VRRP) compare to modern Distributed Anycast Gateways—and why MTU overhead breaks Q-in-Q—is fundamental for senior infrastructure design.',
              keyConcepts: [
                {
                  term: 'IEEE 802.1Q Tag Anatomy (4 Bytes)',
                  detail: 'Inserted between Source MAC and EtherType: 2-byte TPID (0x8100) + 2-byte TCI (3-bit PCP CoS QoS, 1-bit DEI drop eligible, 12-bit VID 1–4094; 0 and 4095 reserved).'
                },
                {
                  term: 'Native VLAN & Double-Tagging Hopping',
                  detail: 'Traffic on the Native VLAN exits a trunk untagged. Mismatched native VLANs bridge two separate VLANs together! Best practice: set Native VLAN to an unused dummy VLAN (e.g., 999) and enable `vlan dot1q tag native` globally.'
                },
                {
                  term: 'Q-in-Q (802.1ad Provider Bridging)',
                  detail: 'Prepends an outer Service Tag (S-TAG, TPID 0x88a8) around the customer inner C-TAG (0x8100), allowing SPs to carry up to 4094 customer VLANs transparently across a single SP VLAN. Adds another 4 bytes (requires L2 MTU >= 1504/1522+ or jumbo 9000).'
                },
                {
                  term: 'HSRP v2 vs VRRP v3',
                  detail: 'HSRP is Cisco-proprietary (Active/Standby, UDP 1985, 224.0.0.102 v2, virtual MAC 0000.0c9f.fXXX, preemption OFF by default). VRRP is RFC 5798 open standard (Master/Backup, IP Proto 112, 224.0.0.18, virtual MAC 0000.5e00.01XX, preemption ON by default, supports millisecond timers).'
                },
                {
                  term: 'Distributed Anycast Gateway',
                  detail: 'Used in EVPN-VXLAN and Aruba VSX Active Gateway / Arista VARP. Every leaf switch holds the EXACT SAME virtual gateway IP and virtual MAC simultaneously—routing locally at the ingress leaf and eliminating cross-switch FHRP hairpinning/tromboning.'
                }
              ],
              architectureDetails: [
                'FHRP + STP Alignment: Always align the HSRP Active / VRRP Master router with the STP Root Bridge for each VLAN; otherwise host traffic crosses the access-to-core link up to the Root Bridge, then traverses the inter-distribution link to reach the FHRP Active gateway.',
                'HSRP/VRRP Authentication & Object Tracking: Always track uplink BGP/interface/IP SLA reachability (`track 10 decrement 30`) so a router that loses its WAN/core uplink yields the Active/Master role to its peer.',
                'L2PT (Layer 2 Protocol Tunneling): When tunneling customer STP/CDP/LLDP frames over Q-in-Q, rewrite destination MACs to a tunnel multicast MAC at ingress and restore at egress so customer STP doesn’t interact with carrier switches.'
              ],
              cliConfigs: [
                {
                  title: 'VRRP v3 with BFD/Interface Tracking & Hardened 802.1Q Trunk',
                  platform: 'Cisco IOS-XE',
                  code: `vlan dot1q tag native
!
interface Port-Channel1
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,30
!
track 1 interface TenGigabitEthernet1/0/1 line-protocol
!
interface Vlan10
 ip address 10.10.10.2 255.255.255.0
 vrrp 10 address-family ipv4
  address 10.10.10.1 primary
  priority 120
  preempt delay minimum 30
  track 1 decrement 30`
                }
              ],
              comparisonTable: {
                title: 'Gateway Redundancy: HSRP vs VRRP vs Distributed Anycast Gateway',
                headers: ['Attribute', 'HSRPv2', 'VRRPv3 (RFC 5798)', 'Distributed Anycast Gateway'],
                rows: [
                  ['Standardization', 'Cisco Proprietary', 'IETF Open Standard', 'RFC 9135 (EVPN) / VARP / VSX Active GW'],
                  ['Forwarding Model', 'Active / Standby (1 forwarder)', 'Master / Backup (1 forwarder)', 'All-Active across every Leaf/Peer'],
                  ['Default Preempt', 'Disabled', 'Enabled', 'N/A (Always Active everywhere)'],
                  ['Sub-second Failover', '250ms–750ms w/ BFD', 'Sub-second native / BFD', 'Immediate local forwarding + ECMP'],
                  ['Traffic Tromboning', 'Possible if misaligned with STP/VPC', 'Possible if misaligned with STP/MLAG', 'Zero tromboning (routes at first hop)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Large TCP flows fail across a Q-in-Q carrier circuit while small ICMP pings succeed',
                  causes: [
                    'Carrier or customer switches lack 4+ bytes of extra L2 MTU (1504+ bytes) to accommodate both C-TAG and S-TAG.',
                    'PMTUD fails because ICMP Fragmentation Needed is dropped or L2 switches silently drop oversized Ethernet frames.'
                  ],
                  resolution: [
                    'Test with `ping <ip> size 1500 df-bit` across the Q-in-Q span.',
                    'Configure `system mtu 9216` (or >= 1522) across all customer and carrier-facing trunk/tunnel ports.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does Distributed Anycast Gateway outperform HSRP/VRRP in a modern Spine-Leaf data center?',
                  a: 'HSRP and VRRP designate only one active gateway IP/MAC owner (or two with vPC peer-gateway). In a 40-leaf EVPN fabric, if a VM on Leaf-12 wants to reach another subnet, HSRP would force traffic across the spine to a centralized gateway pair (tromboning). With Distributed Anycast Gateway, all 40 leaves share the identical gateway IP and MAC locally, so Leaf-12 routes the packet directly at wire speed on ingress.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'VRRP Preemption Delay & Uplink Object Tracking Lab',
                objectives: [
                  'Configure VRRP between two distribution switches with uplink tracking.',
                  'Verify preemption delay prevents traffic blackholing while BGP/OSPF converges after reboot.'
                ],
                steps: [
                  'Configure VRRP group 10 with priority 120 on R1 and 100 on R2.',
                  'Add `track 1` monitoring R1 WAN uplink with decrement 30.',
                  'Shut down R1 WAN uplink and verify R2 assumes Master within 3 seconds.'
                ]
              },
              references: [
                { label: 'IETF RFC 5798 (VRRPv3 for IPv4 and IPv6)', url: 'https://datatracker.ietf.org/doc/rfc5798/' }
              ]
            }
          ]
        },
        {
          id: 'l2-security-macsec',
          name: 'Layer 2 Security & MACsec (802.1AE)',
          summary: 'First-hop security triad (DHCP Snooping, DAI, IP Source Guard), Port Security, and line-rate IEEE 802.1AE MACsec hop-by-hop encryption.',
          topics: [
            {
              id: 'l2-security-dai-macsec',
              title: 'DHCP Snooping, Dynamic ARP Inspection (DAI), IP Source Guard & MACsec (802.1AE)',
              level: 'Senior',
              studyTime: '2h',
              tags: ['DHCP Snooping', 'DAI', 'IP Source Guard', 'Port Security', 'MACsec', '802.1AE'],
              overview: 'Without First-Hop Security (FHS), any malicious endpoint can run a rogue DHCP server, poison ARP caches to perform Man-in-the-Middle attacks, or spoof IP/MAC addresses. On WAN/DCI dark fiber and campus uplinks, IEEE 802.1AE MACsec encrypts every Ethernet frame at full line rate (10G/100G/400G) with zero IPsec MTU/latency penalty.',
              keyConcepts: [
                {
                  term: 'DHCP Snooping & Binding Database',
                  detail: 'Designates uplinks as Trusted and access ports as Untrusted. Drops DHCP Offer/ACK/NAK arriving on untrusted ports, and builds a live Binding Table (MAC -> IP -> Lease -> VLAN -> Port) that powers DAI and IP Source Guard.'
                },
                {
                  term: 'Dynamic ARP Inspection (DAI)',
                  detail: 'Intercepts all ARP requests/replies on untrusted ports and validates the Sender MAC-to-IP against the DHCP Snooping Binding Table (or static ARP ACLs for servers). Rate-limits ARP packets (e.g., 15 pps) to stop ARP floods.'
                },
                {
                  term: 'IP Source Guard (IPSG)',
                  detail: 'Programmatically installs hardware port ACLs permitting ONLY IP/MAC combinations present in the DHCP Snooping table (or static IP source bindings), blocking IP spoofing at Layer 2.'
                },
                {
                  term: 'Port Security',
                  detail: 'Caps maximum MAC addresses per access port (e.g., max 2 for IP Phone + PC) with Shutdown, Restrict (drops + syslog/SNMP), or Protect (silent drop) violation actions.'
                },
                {
                  term: 'MACsec (IEEE 802.1AE & MKA 802.1X-2010)',
                  detail: 'Provides wire-rate L2 confidentiality, integrity, and replay protection using GCM-AES-128 or GCM-AES-256. Keys are negotiated dynamically via MKA (MACsec Key Agreement) using PSK (switch-to-switch) or EAP-TLS (host-to-switch). Adds a 16-byte SecTAG + 16-byte ICV (32 bytes total overhead).'
                }
              ],
              architectureDetails: [
                'Static IP Hosts Trap: Enabling DAI or IPSG on a VLAN with static-IP printers or servers WITHOUT creating `ip source binding` / `arp access-list` entries will instantly blackhole those hosts because they never did DHCP!',
                'DHCP Option 82 Caveat: Switches enable Option 82 insertion by default when DHCP Snooping is turned on (setting giaddr=0.0.0.0 with Option 82). Many enterprise relays/servers drop packets with Option 82 + giaddr 0.0.0.0—always verify or configure `no ip dhcp snooping information option` unless NAC/ISP requires it.',
                'WAN/DCI MACsec over Carrier L2: MACsec frames use EtherType 0x88E5 and MKA uses EAPoL (0x888E) destined to 01:80:c2:00:00:03—which standard L2 switches consume instead of forwarding! Over carrier Ethernet / E-Line, use WAN-MACsec (EAPoL/MKA custom dest MAC or L2PT) or run over pure dark fiber/DWDM.'
              ],
              cliConfigs: [
                {
                  title: 'First-Hop Security Triad (Snooping + DAI + IPSG) & Switch-to-Switch MACsec',
                  platform: 'Cisco IOS-XE',
                  code: `ip dhcp snooping
ip dhcp snooping vlan 10,20
no ip dhcp snooping information option
!
ip arp inspection vlan 10,20
!
! Static host exception for printer/server
arp access-list STATIC-HOSTS
 permit ip host 10.10.10.50 mac host aaaa.bbbb.cccc
ip arp inspection filter STATIC-HOSTS vlan 10
!
interface Port-Channel1
 description UPLINK_TO_CORE
 ip dhcp snooping trust
 ip arp inspection trust
!
interface GigabitEthernet1/0/5
 switchport access vlan 10
 switchport port-security maximum 2
 switchport port-security violation restrict
 ip verify source
 ip arp inspection limit rate 15
!
! --- Switch-to-Switch MKA MACsec (PSK) ---
key chain MACSEC-KC macsec
 key 01
  cryptographic-algorithm aes-256-cmac
  key-string 0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF0123456789ABCDEF
!
mka policy MACSEC-256
 macsec-cipher-suite gcm-aes-256
!
interface HundredGigE1/0/1
 mka policy MACSEC-256
 mka pre-shared-key key-chain MACSEC-KC
 macsec network-link`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'After enabling DHCP Snooping on an access switch, clients send DHCP Discover but never receive an IP address',
                  causes: [
                    'Uplink port toward the DHCP server / IP helper was not configured with `ip dhcp snooping trust`.',
                    'Switch inserted DHCP Option 82 with giaddr=0.0.0.0, causing an upstream DHCP relay/router to drop the packet.'
                  ],
                  resolution: [
                    'Verify `show ip dhcp snooping` and add `ip dhcp snooping trust` on all uplinks.',
                    'Disable Option 82 injection (`no ip dhcp snooping information option`) if not needed by NAC/relay.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why would you choose 802.1AE MACsec over IPsec for encrypting a 100G dark fiber Data Center Interconnect?',
                  a: 'IPsec runs at Layer 3 with significant tunnel header overhead, fragmentation complexity, and often requires dedicated crypto ASICs or sacrifices throughput. MACsec operates in hardware PHY/ASIC at Layer 2 with constant wire-rate 100G/400G throughput, sub-microsecond latency, and just 32 bytes of overhead (16B SecTAG + 16B ICV) while protecting all traffic including ARP, LACP, and BGP.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Deploying DHCP Snooping, DAI & IPSG with Static Exceptions',
                objectives: [
                  'Configure DHCP Snooping + DAI + IPSG on an access VLAN.',
                  'Verify a rogue static IP cannot pass traffic or spoof ARP while a valid DHCP client succeeds.'
                ],
                steps: [
                  'Enable snooping and DAI on VLAN 10; set uplink to trusted.',
                  'Connect a client via DHCP and verify entry in `show ip dhcp snooping binding`.',
                  'Manually change client IP without DHCP; observe DAI ARP drops in `show ip arp inspection statistics`.'
                ]
              },
              references: [
                { label: 'IEEE 802.1AE MACsec Standard', url: 'https://standards.ieee.org/ieee/802.1AE/7186/' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'routing-ospf-bgp-evpn',
      name: 'Routing — OSPF, BGP & EVPN-VXLAN',
      icon: '🛣️',
      summary: 'OSPF state machines, LSAs & failure diagnostics; BGP 13-step best path, communities & RPKI ROV; and MP-BGP EVPN-VXLAN overlay fabrics.',
      subcategories: [
        {
          id: 'ospf-deep-dive',
          name: 'OSPF Deep Dive & Adjacency Troubleshooting',
          summary: 'OSPFv2/v3 FSM, DR/BDR election, Area Types & LSAs 1–5/7, Reference Bandwidth traps, loop-free redistribution, and exact reasons adjacencies fail.',
          topics: [
            {
              id: 'ospf-adjacency-states-lsas',
              title: 'OSPF Neighbor States, DR/BDR Election, Area Types & LSA Types (1–5, 7)',
              level: 'Senior',
              studyTime: '3h',
              tags: ['OSPF', 'LSA', 'DR/BDR', 'Stub', 'NSSA', 'Reference Bandwidth', 'Redistribution'],
              overview: 'OSPF remains the dominant enterprise campus/underlay IGP. Senior engineers must master the 7-state neighbor FSM, why DROthers intentionally stay in 2-Way, how LSA Types 1–5 and 7 propagate across Standard, Stub, Totally Stubby, and NSSA areas, why the legacy 100 Mbps reference bandwidth breaks modern 10G/100G routing, and how to redistribute routes without creating routing loops.',
              keyConcepts: [
                {
                  term: 'OSPF Neighbor States (Down → Full)',
                  detail: 'Down (no hellos) -> Attempt (NBMA unicast hello sent) -> Init (hello received, own RID not listed) -> 2-Way (own RID seen in neighbor hello; DR/BDR elected here!) -> ExStart (master/slave & initial DBD seq # negotiated) -> Exchange (DBD LSA headers swapped) -> Loading (LSR/LSU/LSAck full LSAs fetched) -> Full (LSDB synchronized).'
                },
                {
                  term: 'DR / BDR Election & 2-Way Normalcy',
                  detail: 'Elected on Broadcast/NBMA segments to reduce O(n^2) adjacencies to O(n). Highest OSPF interface priority (0 = never participate) wins, tie-broken by highest Router-ID. Non-preemptive! DROthers stay in `2-WAY/DROTHER` with each other and reach `FULL` only with the DR (224.0.0.6) and BDR.'
                },
                {
                  term: 'LSA Types (1, 2, 3, 4, 5, 7)',
                  detail: 'Type 1 (Router LSA: intra-area links), Type 2 (Network LSA: generated by DR for multi-access segment), Type 3 (Summary LSA: generated by ABR across areas), Type 4 (ASBR Summary: ABR advertises path to ASBR), Type 5 (External LSA: redistributed routes flooded domain-wide, E1 or E2), Type 7 (NSSA External: generated by ASBR inside NSSA, translated to Type 5 by highest-RID ABR).'
                },
                {
                  term: 'Area Types (Stub, Totally Stubby, NSSA)',
                  detail: 'Standard Area: allows 1,2,3,4,5. Stub: blocks 4 & 5, ABR injects Type 3 default (0.0.0.0/0). Totally Stubby: blocks 3, 4 & 5, only Type 3 default! NSSA: blocks 4 & 5 from outside, allows local ASBR Type 7s. Totally NSSA: blocks 3, 4 & 5, allows local Type 7s + Type 3 default.'
                },
                {
                  term: 'Reference Bandwidth Trap (100 Mbps Default)',
                  detail: 'Default formula `Cost = 100 Mbps / Interface Bandwidth`. Every link >= 100 Mbps (1G, 10G, 40G, 100G, 400G) calculates Cost = 1! Always configure `auto-cost reference-bandwidth 1000000` (1 Tbps in Mbps) identically on ALL routers in the OSPF domain.'
                }
              ],
              architectureDetails: [
                'Point-to-Point Optimization: Set `ip ospf network point-to-point` on all routed P2P Ethernet/fiber links between two routers. This skips DR/BDR election, eliminates Type 2 Network LSAs, and speeds convergence.',
                'E1 vs E2 External Metrics: E2 (default) keeps static external cost (default 20) regardless of internal path cost; E1 adds internal OSPF cost to external cost—always prefer E1 when multiple ASBRs advertise the same external prefix so routers choose the closest exit.',
                'Preventing Redistribution Loops: Mutual redistribution between OSPF and BGP/EIGRP at two border routers can create feedback loops because OSPF external AD (110) beats eBGP? No (eBGP=20, iBGP=200!), wait—OSPF AD 110 beats iBGP AD 200 and EIGRP external AD 170! Tag redistributed routes via route-maps (`set tag 65001`) and deny those tags on re-entry.'
              ],
              cliConfigs: [
                {
                  title: 'Modern 100G/400G OSPF Core & Redistribution Loop Prevention',
                  platform: 'Cisco IOS-XE',
                  code: `router ospf 10
 router-id 10.255.0.1
 auto-cost reference-bandwidth 1000000
 passive-interface default
 no passive-interface HundredGigE1/0/1
 no passive-interface HundredGigE1/0/2
 bfd all-interfaces
 redistribute bgp 65100 route-map BGP-TO-OSPF
!
interface HundredGigE1/0/1
 ip ospf network point-to-point
 ip ospf 10 area 0
 ip ospf authentication message-digest
 ip ospf message-digest-key 1 sha-256 SuperSecretKey2026!
!
route-map BGP-TO-OSPF deny 10
 match tag 110
route-map BGP-TO-OSPF permit 20
 set metric-type type-1
 set tag 65100`
                }
              ],
              comparisonTable: {
                title: 'OSPF Area Types & LSA Filtering Summary',
                headers: ['Area Type', 'Type 1 & 2', 'Type 3 Summary', 'Type 4 & 5 External', 'Type 7 NSSA', 'Default Route Injected?'],
                rows: [
                  ['Backbone (Area 0)', 'Yes', 'Yes', 'Yes', 'No', 'Only if configured'],
                  ['Standard Area', 'Yes', 'Yes', 'Yes', 'No', 'Only if configured'],
                  ['Stub Area', 'Yes', 'Yes', 'Blocked', 'No', 'Yes (Type 3 from ABR)'],
                  ['Totally Stubby', 'Yes', 'Blocked (except 0/0)', 'Blocked', 'No', 'Yes (Type 3 from ABR)'],
                  ['NSSA', 'Yes', 'Yes', 'Blocked', 'Yes', 'Optional (`default-information-originate`)'],
                  ['Totally NSSA', 'Yes', 'Blocked (except 0/0)', 'Blocked', 'Yes', 'Yes (Type 3 from ABR)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Traffic prefers a 1G backup path equally with a 100G primary fiber path in OSPF',
                  causes: [
                    'Default OSPF reference-bandwidth is still 100 Mbps, assigning Cost=1 to both 1G and 100G links.'
                  ],
                  resolution: [
                    'Deploy `auto-cost reference-bandwidth 1000000` (1 Tbps) across every OSPF router consistently so 100G=10 and 1G=1000.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is seeing an OSPF neighbor in `2-WAY/DROTHER` state completely normal, and when would it indicate a problem?',
                  a: 'On a broadcast/multi-access network, only the DR and BDR form FULL adjacencies with all routers. DROthers intentionally stop at 2-WAY with each other to avoid redundant LSA flooding. It is only a problem if a router fails to reach FULL with the DR or BDR, or if both routers are on a point-to-point link where DR election should not happen.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Explain the difference between OSPF Type 5 External E1 and E2 routes, and why you should tag redistributed routes.',
                  a: 'E2 (default) ignores internal OSPF cost to the ASBR, keeping the seed metric constant unless two ASBRs tie on E2 metric. E1 adds internal path cost to the seed metric, ensuring routers select the topologically nearest ASBR. Tagging prevents mutual redistribution loops at dual-homed border routers where an external route (e.g., AD 110) could override iBGP (AD 200) or EIGRP external (AD 170) and loop back into the originating protocol.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'NSSA Type-7 to Type-5 Translation & Reference Bandwidth Lab',
                objectives: [
                  'Observe Type 7 LSAs inside an NSSA area and verify which ABR translates them to Type 5.',
                  'Verify ECMP path selection fixes after updating reference-bandwidth.'
                ],
                steps: [
                  'Configure Area 10 as NSSA with two ABRs connecting to Area 0.',
                  'Redistribute a static route on an Area 10 internal router and verify Type 7 (`O N2`/`O N1`) inside Area 10 and Type 5 (`O E2`/`O E1`) in Area 0.',
                  'Verify only the highest Router-ID ABR performs the Type-7-to-Type-5 translation.'
                ]
              },
              references: [
                { label: 'IETF RFC 2328 (OSPF Version 2)', url: 'https://datatracker.ietf.org/doc/rfc2328/' },
                { label: 'IETF RFC 3101 (OSPF NSSA Option)', url: 'https://datatracker.ietf.org/doc/rfc3101/' }
              ]
            },
            {
              id: 'ospf-adjacency-failures',
              title: 'Exact Root Causes of OSPF Adjacency Failures (MTU, Timers, Network Types & RID)',
              level: 'Senior',
              studyTime: '1.5h',
              tags: ['OSPF', 'MTU Mismatch', 'EXSTART', 'Timers', 'Duplicate RID', 'Network Type'],
              overview: 'One of the most common senior interview and NOC troubleshooting scenarios is diagnosing why an OSPF adjacency fails to reach FULL—or worse, reaches FULL but installs zero routes in the RIB! Knowing how each parameter mismatch manifests in `show ip ospf neighbor` and `debug ip ospf adj` saves hours during an outage.',
              keyConcepts: [
                {
                  term: '1. MTU Mismatch (Stuck in EXSTART / EXCHANGE)',
                  detail: 'OSPF carries interface IP MTU inside Database Description (DBD) packets. If Neighbor A has MTU 9000 and Neighbor B has MTU 1500, Hellos succeed (2-Way), then they stall indefinitely in EXSTART/EXCHANGE with DBD retransmissions until Reset. (`ip ospf mtu-ignore` is a temporary band-aid; fix the actual MTU!).'
                },
                {
                  term: '2. Area ID Mismatch (Never enters Init)',
                  detail: 'Hello packets carry the 32-bit Area ID. If mismatched (e.g., Area 0 vs Area 1), packets are silently dropped; neighbor does not appear in `show ip ospf neighbor` at all (logged via `debug ip ospf adj` or syslog `OSPF-4-ERRRCV`).'
                },
                {
                  term: '3. Hello / Dead Timer Mismatch',
                  detail: 'Both Hello and Dead intervals must match EXACTLY (defaults: 10s/40s on Broadcast/P2P, 30s/120s on NBMA). Mismatched timers cause Hellos to be discarded prior to Init.'
                },
                {
                  term: '4. Authentication Type or Key Mismatch',
                  detail: 'If one side uses MD5/HMAC-SHA-256 and the other uses Null or wrong Key-ID/Key-String, Hellos are rejected before Init.'
                },
                {
                  term: '5. Network Type Mismatch (Broadcast vs Point-to-Point)',
                  detail: 'THE CLASSIC TRAP! Broadcast (10s/40s) and Point-to-Point (10s/40s) have IDENTICAL default timers! They actually reach FULL adjacency—HOWEVER, the Broadcast router expects a Type 2 Network LSA while the P2P router doesn’t create one, so SPF fails to install routes into the routing table!'
                },
                {
                  term: '6. Duplicate Router-ID',
                  detail: 'Two directly connected routers with the same RID refuse to form adjacency; two non-adjacent routers with the same RID cause constant LSA sequence number churn and flapping SPF across the entire area.'
                },
                {
                  term: '7. Stub / NSSA Area Flag Mismatch',
                  detail: 'E-bit (External) and N-bit (NSSA) in Hello Options must match. A Standard area router connected to a Stub router drops Hellos immediately.'
                },
                {
                  term: '8. Subnet Mask Mismatch, Passive Interface & ACLs',
                  detail: 'On multi-access Broadcast links, subnet masks must match. `passive-interface` suppresses Hellos entirely. Control-plane ACLs blocking 224.0.0.5 / 224.0.0.6 or IP Proto 89 break adjacency.'
                }
              ],
              architectureDetails: [
                'Diagnostic Workflow: (1) Check `show ip ospf interface <int>` for Area, Network Type, Timers, Passive state, and Auth; (2) Check `show ip ospf neighbor` — nothing = Area/Timers/Auth/Subnet/Stub-flag/ACL/Passive; stuck in INIT = one-way multicast/ACL; stuck in EXSTART/EXCHANGE = MTU mismatch or duplicate RID; FULL but missing routes = Broadcast vs P2P network type mismatch!',
                'Multi-Vendor MTU Gotcha: Cisco counts IP MTU (1500) in DBD, Juniper/Arista check IP MTU cleanly too—when interconnecting Cisco IOS-XE, Nexus, Junos, and Palo Alto, remember Cisco `mtu 9216` (L2) vs `ip mtu 9000` (L3), whereas Junos `mtu` on interface includes 14B Ethernet header (`mtu 9014` -> IP MTU 9000).'
              ],
              cliConfigs: [
                {
                  title: 'Fast OSPF Adjacency Triage Commands',
                  platform: 'Cisco IOS-XE / NX-OS / Arista EOS',
                  code: `show ip ospf neighbor
show ip ospf interface brief
show ip ospf interface HundredGigE1/0/1
show ip interface HundredGigE1/0/1 | include MTU
!
! Check OSPF error counters (bad area, bad auth, bad mask, bad hello)
show ip ospf statistics error
!
! Non-disruptive packet capture or targeted debug
debug ip ospf adj
debug ip ospf hello`
                }
              ],
              comparisonTable: {
                title: 'OSPF Failure Symptom -> Exact Root Cause Cheat Sheet',
                headers: ['Observed Neighbor State', 'Likely Root Cause', 'Verification Command'],
                rows: [
                  ['Empty (no neighbor)', 'Area ID, Timers, Auth, Subnet Mask, Stub Flag, Passive-Int, ACL blocking Proto 89', '`show ip ospf interface` / `show ip ospf stat error`'],
                  ['Stuck in INIT', 'One-way connectivity, firewall/CoPP dropping unicast/multicast Hellos', '`ping 224.0.0.5` / packet capture on peer'],
                  ['Stuck in 2-WAY (all routers)', 'All routers configured with `ip ospf priority 0` (no DR elected)', '`show ip ospf interface` (Priority 0)'],
                  ['Stuck in EXSTART / EXCHANGE', 'IP MTU mismatch between peers (or duplicate Router-ID on link)', '`show ip int` MTU check / `debug ip ospf adj`'],
                  ['FULL, but routes missing in RIB', 'Network Type mismatch (Broadcast vs Point-to-Point) between neighbors', '`show ip ospf interface` (Network Type)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'OSPF neighbor cycles between EXSTART and DOWN every ~40 seconds after upgrading a WAN circuit',
                  causes: [
                    'One router interface has `ip mtu 9000` and the remote peer has `ip mtu 1500` (or intermediate carrier drops oversized DBD packets).'
                  ],
                  resolution: [
                    'Align IP MTU identically on both router interfaces (`ip mtu 1500` or `9000` end-to-end) and verify with `ping <peer> size <mtu> df-bit`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Your OSPF neighbor is stuck in EXSTART/EXCHANGE. What is the #1 most likely cause, and why does it happen at that exact state?',
                  a: 'An IP MTU mismatch. Hellos are tiny and pass easily through Init and 2-Way. In ExStart/Exchange, routers exchange Database Description (DBD) packets containing the interface IP MTU field. If a router receives a DBD advertising an MTU larger than its own interface MTU (or the oversized DBD is dropped on the wire), it refuses to acknowledge and stalls in ExStart/Exchange.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Two directly connected OSPF routers show state FULL, yet neither installs the other’s routes in the routing table. How is that possible?',
                  a: 'A Network Type mismatch—specifically Broadcast on one side and Point-to-Point on the other. Both default to 10s Hello / 40s Dead timers so they reach FULL, but the Broadcast side looks for a Type 2 Network LSA from a DR while the P2P side never generates one, causing SPF to fail link validation and omit the routes.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Breaking and Diagnosing All 6 OSPF Failure Modes',
                objectives: [
                  'Reproduce MTU mismatch, timer mismatch, area mismatch, auth mismatch, passive interface, and Broadcast-vs-P2P mismatch.',
                  'Identify each solely from `show ip ospf neighbor` and `show ip ospf interface`.'
                ],
                steps: [
                  'Establish a working Area 0 P2P adjacency between R1 and R2.',
                  'Break IP MTU on R2 (`ip mtu 1400`) and observe EXSTART stall.',
                  'Restore MTU, then change R2 to `ip ospf network broadcast` while R1 stays `point-to-point`; observe FULL adjacency with missing routes in `show ip route ospf`.'
                ]
              },
              references: [
                { label: 'IETF RFC 2328 Section 10 (Neighbor State Machine)', url: 'https://datatracker.ietf.org/doc/rfc2328/' }
              ]
            }
          ]
        },
        {
          id: 'bgp-deep-dive',
          name: 'BGP Deep Dive, Best-Path & RPKI Security',
          summary: 'iBGP vs eBGP mechanics, 2/4-byte ASNs, 13-step best-path algorithm, BGP Communities (Standard/Extended/Large), RPKI origin validation, and Graceful Restart.',
          topics: [
            {
              id: 'bgp-attributes-path-selection',
              title: 'iBGP vs eBGP, ASNs (2/4-byte) & the 13-Step BGP Best-Path Selection',
              level: 'Senior',
              studyTime: '3h',
              tags: ['BGP', 'iBGP', 'eBGP', 'Best-Path', 'Local Preference', 'MED', 'AS_PATH', 'Next-Hop-Self'],
              overview: 'BGP is the routing backbone of the Internet, multi-cloud WANs, and modern EVPN data center fabrics. Unlike IGPs that optimize bandwidth/latency, BGP is a policy-driven path-vector protocol. Mastering the exact 13-step Best-Path tie-breaker, iBGP split-horizon/Route Reflectors, and Next-Hop reachability is non-negotiable for Senior Network Engineers.',
              keyConcepts: [
                {
                  term: 'eBGP vs iBGP Mechanics',
                  detail: 'eBGP (different AS): AD 20, default TTL=1 (needs `ebgp-multihop` or `ttl-security` for loopbacks), prepends local ASN to AS_PATH, rewrites NEXT_HOP to self. iBGP (same AS): AD 200, multi-hop by default, does NOT modify AS_PATH or NEXT_HOP (requiring `next-hop-self` on edge routers), enforces iBGP split-horizon (routes learned from an iBGP peer are NOT advertised to other iBGP peers unless via Route Reflector or Confederation).'
                },
                {
                  term: '2-Byte vs 4-Byte ASNs (RFC 6793)',
                  detail: 'Legacy 16-bit ASNs (1–65535; Private 64512–65534). Modern 32-bit ASNs (up to 4,294,967,295; Private 4200000000–4294967294), represented in `asplain` (e.g., 396982) or `asdot` (e.g., 6.3782). Always standardize on `asplain`.'
                },
                {
                  term: 'BGP Path Selection Order (WLLA OMNI + Tie-Breakers)',
                  detail: 'Pre-check: Next-Hop MUST be reachable & no AS-loop! Then: (1) Highest Weight (Cisco/Arista local), (2) Highest LOCAL_PREF (outbound policy across AS), (3) Locally originated (network/aggregate/redistribute), (4) Shortest AS_PATH, (5) Lowest Origin (IGP < EGP < Incomplete), (6) Lowest MED (inbound hint to neighbor AS), (7) eBGP over iBGP, (8) Lowest IGP metric to NEXT_HOP, (9) [Optional Multipath check if `maximum-paths` enabled], (10) Oldest eBGP path (stability), (11) Lowest BGP Router-ID, (12) Shortest Cluster-List (RR), (13) Lowest Neighbor IP.'
                },
                {
                  term: 'NEXT_HOP & next-hop-self',
                  detail: 'When an edge router receives an eBGP prefix and reflects it into iBGP, the NEXT_HOP remains the external ISP IP. Unless internal routers know how to reach that external /30 via IGP (bad practice), the route is marked inaccessible and ignored! Configure `neighbor <rr/peer> next-hop-self` on ASBRs.'
                }
              ],
              architectureDetails: [
                'Route Reflectors (RFC 4456): Eliminates O(n^2) iBGP full mesh. RRs reflect iBGP routes using `ORIGINATOR_ID` and `CLUSTER_LIST` to prevent loops. Deploy redundant RR pairs per cluster with identical `cluster-id` (or distinct cluster-ids if interconnected via iBGP) and never put RRs in the forwarding data plane unless designed as inline spine RRs.',
                'BGP Multipath (`maximum-paths`): Allows installing multiple equal-cost paths into the FIB up to step 8 (provided Weight, LP, AS_PATH length [and content unless `as-path multipath-relax`], Origin, MED match). Add `bgp bestpath as-path multipath-relax` in spine-leaf eBGP fabrics when ASNs differ per leaf/spine.',
                'MED Deterministic Comparison: By default, MED is only compared between paths from the SAME neighbor AS. Enable `bgp always-compare-med` carefully if comparing MEDs across two different transit ISPs, and `bgp deterministic-med` so comparison order is independent of peer arrival time.'
              ],
              cliConfigs: [
                {
                  title: 'Dual-Homed Enterprise Edge BGP (Local-Pref, AS-Prepend, Next-Hop-Self & Multipath)',
                  platform: 'Cisco IOS-XE / FRR / Arista EOS Pattern',
                  code: `router bgp 65100
 bgp router-id 10.255.0.1
 bgp log-neighbor-changes
 bgp deterministic-med
 bgp bestpath as-path multipath-relax
 !
 neighbor 198.51.100.1 remote-as 174
 neighbor 198.51.100.1 description ISP-PRIMARY
 neighbor 198.51.100.1 password 7 <secret>
 neighbor 198.51.100.1 fall-over bfd
 !
 neighbor 10.255.0.10 remote-as 65100
 neighbor 10.255.0.10 description CORE-ROUTE-REFLECTOR
 neighbor 10.255.0.10 update-source Loopback0
 !
 address-family ipv4 unicast
  network 203.0.113.0 mask 255.255.255.0
  neighbor 198.51.100.1 prefix-list DEFAULT-ONLY in
  neighbor 198.51.100.1 route-map ISP-PRIMARY-IN in
  neighbor 198.51.100.1 route-map ISP-PRIMARY-OUT out
  neighbor 10.255.0.10 next-hop-self
  neighbor 10.255.0.10 send-community both
  maximum-paths eibgp 4`
                }
              ],
              comparisonTable: {
                title: 'Key BGP Path Attributes Scope & Direction',
                headers: ['Attribute', 'Type', 'Scope', 'Default Value', 'Primary Traffic Engineering Role'],
                rows: [
                  ['Weight', 'Vendor-local (not sent)', 'Single router only', '32768 (local), 0 (learned)', 'Quick local tie-break override'],
                  ['LOCAL_PREF', 'Well-known Discretionary', 'Entire local AS (iBGP)', '100', 'Controls OUTBOUND exit selection'],
                  ['AS_PATH', 'Well-known Mandatory', 'Global (eBGP)', 'Local ASN prepended on eBGP', 'Loop prevention + AS-prepend inbound steering'],
                  ['MED', 'Optional Non-transitive', 'Between adjacent ASNs', '0 (or IGP metric)', 'Hints INBOUND entry preference across dual links to same ISP']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'BGP route is present in `show bgp ipv4 unicast` from an iBGP peer, yet NOT marked `>` (best) and NOT installed in RIB',
                  causes: [
                    'NEXT_HOP IP is unreachable in the local RIB/IGP (missing `next-hop-self` on the ASBR).',
                    'Synchronization issue or RPKI Invalid marking (if RPKI drop policy enabled).'
                  ],
                  resolution: [
                    'Run `show bgp ipv4 unicast <prefix>` — look for `(inaccessible)` next to the Next-Hop IP.',
                    'Configure `next-hop-self` on iBGP sessions at the ASBR or advertise the edge subnet passively in the IGP.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk through how you steer outbound traffic vs inbound traffic with BGP when dual-homed to two different ISPs.',
                  a: 'Outbound traffic is completely under our control: match prefixes (or default route) inbound from the preferred ISP and set higher LOCAL_PREF (e.g., 200 vs 100). Inbound traffic from the Internet is harder because remote ASNs make their own decisions: we can prepend our own ASN multiple times (`set as-path prepend 65100 65100`) on the backup ISP, advertise more-specific /24s on the primary alongside a /23 aggregate (respecting RPKI/filtering), or signal ISP BGP Communities (e.g., asking the backup ISP to lower its Local-Pref for our prefix inside their backbone).',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does iBGP require a full mesh or Route Reflectors, whereas eBGP does not?',
                  a: 'BGP prevents loops using the AS_PATH attribute. Since iBGP peers share the same ASN and do not prepend their ASN to iBGP updates, AS_PATH cannot detect loops inside an AS. Therefore, iBGP enforces a split-horizon rule: a router never advertises iBGP-learned routes to another iBGP peer—requiring either a full mesh or Route Reflectors (which add ORIGINATOR_ID and CLUSTER_LIST for intra-AS loop prevention).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'BGP Best-Path Manipulation & Next-Hop-Self Lab',
                objectives: [
                  'Demonstrate inaccessible Next-Hop failure on iBGP and fix with `next-hop-self`.',
                  'Steer outbound traffic using Local Preference and inbound using AS-Path prepending.'
                ],
                steps: [
                  'Peer ASBR1 and ASBR2 with two ISPs via eBGP and with Core-R3 via iBGP.',
                  'Inspect `show bgp ipv4 unicast` on Core-R3 before and after enabling `next-hop-self`.',
                  'Apply LP 200 on ASBR1 inbound and 2x AS-Prepend on ASBR2 outbound; verify symmetrical return paths.'
                ]
              },
              references: [
                { label: 'IETF RFC 4271 (BGP-4 Specification)', url: 'https://datatracker.ietf.org/doc/rfc4271/' },
                { label: 'IETF RFC 4456 (BGP Route Reflection)', url: 'https://datatracker.ietf.org/doc/rfc4456/' }
              ]
            },
            {
              id: 'bgp-communities-rpki-graceful-restart',
              title: 'BGP Communities, Route Filtering, RPKI (ROA/ROV), Peering States & Graceful Restart',
              level: 'Principal',
              studyTime: '2.5h',
              tags: ['BGP Communities', 'Large Communities', 'RPKI', 'ROA', 'ROV', 'Graceful Restart', 'BGP FSM'],
              overview: 'Production BGP security and operational hygiene in 2026–2027 require far more than basic peering. Senior/Principal engineers use Standard, Extended, and 96-bit Large Communities for scalable policy tagging, enforce strict prefix/AS-path filtering and RPKI Route Origin Validation (ROV) to block route hijacks, and tune BGP Peering FSM + Graceful Restart + BFD for hitless control-plane restarts.',
              keyConcepts: [
                {
                  term: 'Standard, Extended & Large Communities',
                  detail: 'Standard (RFC 1997, 32-bit `ASN:Value`, e.g., `65100:100`, plus well-known `no-export`, `no-advertise`, `graceful-shutdown` RFC 8326). Extended (RFC 4360, 64-bit, used for MPLS/EVPN Route-Targets `RT:65100:100`). Large Communities (RFC 8092, 96-bit `GlobalAdmin:LocalData1:LocalData2`, supports 4-byte ASNs cleanly!).'
                },
                {
                  term: 'RPKI (ROA & ROV — RFC 6811 / 8210)',
                  detail: 'Route Origin Authorization (ROA) cryptographically binds an IP prefix + max-length to an authorized origin ASN in RIR repositories. Routers connect via RTR (RFC 8210) to a local validator (Routinator/StayRTR/rpki-client) and mark BGP routes Valid, NotFound, or Invalid—dropping RPKI Invalid routes to stop accidental/malicious BGP hijacks.'
                },
                {
                  term: 'Strict Prefix Filtering & Route-Maps',
                  detail: 'Never accept a full table or customer prefixes unfiltered (`maximum-prefix` limit + IRR/RPKI prefix-list + Bogon/RFC1918 filter + AS-path filter). Deny outbound leaks of transit routes (never become accidental transit between two ISPs!).'
                },
                {
                  term: 'BGP FSM Peering States',
                  detail: 'Idle (init/timer) -> Connect (TCP 179 SYN sent) -> Active (TCP failed, retrying connect/listening) -> OpenSent (TCP established, OPEN sent w/ ASN, HoldTime, Capabilities) -> OpenConfirm (KEEPALIVE swapped) -> Established (UPDATEs exchanged).'
                },
                {
                  term: 'Graceful Restart (RFC 4724): When It Helps vs Blackholing Risk',
                  detail: 'GR preserves forwarding state (FIB) in hardware ASICs ONLY when the BGP **control plane** restarts while the forwarding plane remains intact, instructing peers to retain routes marked "stale" up to `Restart Time`/`Stalepath Time` (e.g., `120s`/`360s`). It does **NOT guarantee zero packet loss**: during a **complete node crash, physical interface failure, or dataplane wedge**, stale routes remain active in peers’ RIB/ECMP and **prolong traffic blackholing** until timers expire! Use C-bit BFD for real link faults and RFC 8326 `graceful-shutdown` (`65535:0`) for planned drains.'
                }
              ],
              architectureDetails: [
                'Graceful Shutdown (RFC 8326): Before maintenance on a BGP edge router or IXP peer, apply community `65535:0` (`graceful-shutdown`) outbound so peers lower Local-Pref to 0 and drain traffic gracefully before you tear down the session.',
                'Stuck in Active vs Idle: Stuck in `Active` means TCP port 179 cannot complete (ACL blocking TCP 179, wrong peer IP, missing `update-source Loopback0`, or eBGP TTL=1 without `ebgp-multihop`). Stuck in `Idle` usually means no route to peer IP or `maximum-prefix` threshold exceeded!',
                'BMP (BGP Monitoring Protocol, RFC 7854): Stream pre-policy and post-policy BGP Adj-RIB-In tables in real time to collectors (OpenBMP/pmacct) for instant visibility into flaps, hijacks, and RPKI rejections.'
              ],
              cliConfigs: [
                {
                  title: 'RPKI ROV, Large Communities, Max-Prefix & Graceful Shutdown',
                  platform: 'Cisco IOS-XR / FRRouting / Arista EOS Concept',
                  code: `! --- RPKI Validator Connection (RTR Protocol TCP 3323) ---
router bgp 65100
 bgp rpki server tcp 10.255.10.50 port 3323 refresh 300
 !
 address-family ipv4 unicast
  neighbor 198.51.100.1 remote-as 174
  neighbor 198.51.100.1 maximum-prefix 1100000 85 restart 15
  neighbor 198.51.100.1 graceful-restart
  neighbor 198.51.100.1 route-map RPKI-FILTER-IN in
!
route-map RPKI-FILTER-IN deny 10
 match rpki invalid
route-map RPKI-FILTER-IN permit 20
 match rpki valid
 set local-preference 150
route-map RPKI-FILTER-IN permit 30
 match rpki not-found
 set local-preference 100
!
! Maintenance Drain using Well-Known Graceful-Shutdown (65535:0)
route-map DRAIN-OUT permit 10
 set community graceful-shutdown additive`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'BGP peer flaps between Idle and Active continuously, or gets stuck in OpenSent',
                  causes: [
                    'Stuck in Active: TCP 179 blocked by firewall/CoPP, missing `update-source Loopback0`, or eBGP multihop missing.',
                    'Stuck in OpenSent/Idle after OPEN: ASN mismatch, MD5 password mismatch, or incompatible Address-Family capabilities (e.g., IPv4 vs EVPN).'
                  ],
                  resolution: [
                    'Check `show bgp summary` and `show bgp neighbor <ip> | include Last reset` to read the exact BGP NOTIFICATION error code (e.g., Cease/Max-Prefix, Bad Peer AS, Hold Timer Expired).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does RPKI Route Origin Validation (ROV) protect an enterprise or ISP, and what are the three validation states?',
                  a: 'RPKI cryptographically verifies whether an originating ASN is authorized to announce an IP prefix via published ROAs. A router connects to a local RPKI validator over RTR (RFC 8210) and assigns every BGP prefix one of three states: Valid (exact match on prefix/max-length and origin ASN), Invalid (prefix overlaps a ROA but ASN or prefix length violates it—indicating a hijack or fat-finger leak, so policy drops it), and NotFound (no ROA exists yet—accepted at lower preference).',
                  difficulty: 'Senior'
                },
                {
                  q: 'A BGP neighbor is stuck in `Active` state. What does `Active` actually mean, and what are the top 4 causes?',
                  a: 'Active does NOT mean the session is working—it means the router is actively trying to initiate a TCP port 179 connection and failing. Top causes: (1) ACL/firewall blocking TCP 179, (2) wrong `remote-as` or peer IP, (3) peering via loopbacks without `update-source Loopback0`, or (4) eBGP peering over loopbacks/non-directly-connected hops without `ebgp-multihop`.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'BGP Graceful Shutdown & RPKI Invalid Drop Policy',
                objectives: [
                  'Configure a route-map dropping RPKI Invalid prefixes while preferring Valid over NotFound.',
                  'Test RFC 8326 `graceful-shutdown` community drain before session teardown.'
                ],
                steps: [
                  'Connect FRR/IOS-XE lab router to a local StayRTR/Routinator mock ROA server.',
                  'Inject a rogue prefix violating a mock ROA and verify it is rejected in `show bgp ipv4 unicast`.',
                  'Apply `set community graceful-shutdown` outbound to peer and confirm peer drops Local-Pref to 0 immediately.'
                ]
              },
              references: [
                { label: 'IETF RFC 8092 (BGP Large Communities)', url: 'https://datatracker.ietf.org/doc/rfc8092/' },
                { label: 'IETF RFC 8326 (Graceful BGP Session Shutdown)', url: 'https://datatracker.ietf.org/doc/rfc8326/' },
                { label: 'IETF RFC 8210 (RPKI-to-Router Protocol)', url: 'https://www.rfc-editor.org/info/rfc8210' }
              ]
            }
          ]
        },
        {
          id: 'evpn-vxlan-overlay',
          name: 'EVPN-VXLAN Overlay Architecture',
          summary: 'Underlay/Overlay separation, VXLAN encapsulation, MP-BGP EVPN Route Types 1–5, Asymmetric vs Symmetric IRB, L2VNI/L3VNI, and Distributed Anycast Gateway.',
          topics: [
            {
              id: 'evpn-vxlan-architecture',
              title: 'MP-BGP EVPN Route Types 1–5, VTEPs, L2VNI/L3VNI & Distributed Anycast Gateway',
              level: 'Principal',
              studyTime: '3h',
              tags: ['EVPN', 'VXLAN', 'VTEP', 'L2VNI', 'L3VNI', 'Symmetric IRB', 'Anycast Gateway', 'RFC 8365'],
              overview: 'EVPN-VXLAN is the undisputed 2026–2027 industry standard for multi-vendor data centers and large enterprise campus fabrics. By replacing flood-and-learn L2 switching and Spanning Tree with a routed IP underlay + MP-BGP EVPN control plane + VXLAN UDP encapsulation, fabrics scale horizontally across dozens of leaf switches with deterministic ECMP, multi-tenancy (16M VNIs), and local Anycast routing.',
              keyConcepts: [
                {
                  term: 'Underlay vs Overlay Separation',
                  detail: 'Underlay: Pure Layer 3 Leaf-Spine IP fabric (typically eBGP RFC 7938 or OSPF/IS-IS) providing loopback reachability between VTEPs with ECMP and MTU >= 9216 (VXLAN adds 50–54 bytes overhead). Overlay: VXLAN tunnels (UDP port 4789) dynamically orchestrated by MP-BGP EVPN (`l2vpn evpn`).'
                },
                {
                  term: 'VTEP, L2VNI & L3VNI',
                  detail: 'VTEP (VXLAN Tunnel Endpoint) originates/terminates VXLAN encapsulated frames on Leaf switches via Loopback IP. L2VNI maps a bridged Layer 2 broadcast domain (VLAN -> VNI). L3VNI maps a routed tenant VRF (1 L3VNI per VRF) used for Symmetric IRB inter-subnet routing.'
                },
                {
                  term: 'EVPN Route Types 1–5 (Know Every Single One!)',
                  detail: 'Type 1 (Ethernet Auto-Discovery): ESI fast convergence & aliasing for all-active multihoming. Type 2 (MAC/IP Advertisement): Advertises host MAC + optional IP (ARP suppression & host /32 mobility). Type 3 (Inclusive Multicast Ethernet Tag): Builds Head-End Replication (HER/Ingress Replication) BUM flood lists per L2VNI. Type 4 (Ethernet Segment): Discovers ESI peers & elects Designated Forwarder (DF) for BUM traffic. Type 5 (IP Prefix): Advertises external/subnet IP prefixes (e.g., /24s or 0.0.0.0/0 from border leaves) decoupled from MACs.'
                },
                {
                  term: 'Asymmetric vs Symmetric IRB (RFC 9135)',
                  detail: 'Asymmetric IRB: Ingress leaf routes from source L2VNI to destination L2VNI directly, requiring ALL leaves to instantiate EVERY VLAN/L2VNI (poor scale). Symmetric IRB: Ingress leaf routes source L2VNI -> tenant L3VNI (VRF), sends over VXLAN using L3VNI + spine-leaf ECMP, and egress leaf routes L3VNI -> destination L2VNI. Leaves only need VLANs locally present!'
                },
                {
                  term: 'ARP Suppression & Distributed Anycast Gateway',
                  detail: 'Every leaf shares the exact Anycast Gateway IP + virtual MAC for a subnet. Because Type 2 routes populate both MAC and IP into the EVPN table, the ingress leaf answers host ARP requests locally (`ARP Suppression`) without flooding BUM traffic across the spine.'
                }
              ],
              architectureDetails: [
                'BUM Traffic Handling: Modern fabrics overwhelmingly prefer Ingress Replication (EVPN Type 3) over PIM BiDir/Anycast-RP multicast in the underlay—trading minor head-end replication bandwidth for drastically simpler operations.',
                'MAC Mobility & Duplicate MAC Detection: EVPN Type 2 routes carry a `MAC Mobility` Extended Community with an incrementing sequence number whenever a VM vMotions from Leaf-1 to Leaf-2, instantly updating all remote VTEPs. Rapid oscillation (>5 moves in 180s) triggers Duplicate MAC freezing to stop silent L2 loops.',
                'Border Leaf Integration: Border leaves run EVPN Type 5 inside the fabric and hand off tenant VRFs externally via VRF-Lite (eBGP) to Perimeter Firewalls, WAN MPLS, or Cloud Gateways.'
              ],
              cliConfigs: [
                {
                  title: 'EVPN-VXLAN Symmetric IRB Conceptual Configuration',
                  platform: 'Arista EOS / Cisco NX-OS Pattern',
                  code: `! --- NX-OS Style Symmetric IRB Leaf Snippet ---
vlan 10
 name APP_SERVERS
 vn-segment 10010
vlan 999
 name TENANT_A_L3VNI
 vn-segment 50001
!
vrf context TENANT-A
 vni 50001
 rd auto
 address-family ipv4 unicast
  route-target both auto
  route-target both auto evpn
!
interface Vlan10
 vrf member TENANT-A
 ip address 10.10.10.1/24
 fabric forwarding mode anycast-gateway
!
interface Vlan999
 vrf member TENANT-A
 ip forward
!
interface nve1
 no shutdown
 source-interface loopback1
 host-reachability protocol bgp
 member vni 10010
  ingress-replication protocol bgp
  suppress-arp
 member vni 50001 associate-vrf`
                }
              ],
              comparisonTable: {
                title: 'MP-BGP EVPN Route Types 1–5 Reference',
                headers: ['Route Type', 'Official Name', 'Key Information Carried', 'Primary Operational Purpose'],
                rows: [
                  ['Type 1', 'Ethernet Auto-Discovery', 'ESI, VNI, MPLS/VXLAN Label', 'All-active multihoming aliasing & mass MAC withdrawal'],
                  ['Type 2', 'MAC/IP Advertisement', 'MAC, optional IP, L2VNI (+L3VNI)', 'Host learning, VM mobility, ARP suppression, Symmetric IRB /32s'],
                  ['Type 3', 'Inclusive Multicast (IMET)', 'Originating VTEP IP, L2VNI', 'Builds BUM Ingress Replication flood lists automatically'],
                  ['Type 4', 'Ethernet Segment', 'ESI, Originating VTEP IP', 'ESI peer auto-discovery & Designated Forwarder (DF) election'],
                  ['Type 5', 'IP Prefix', 'IP Prefix/Mask, Gateway IP, L3VNI', 'Pure L3 subnet/default-route advertisement from Border Leaves']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Same-subnet East-West traffic works across Leaf-1 and Leaf-2, but Inter-VLAN routing across leaves fails',
                  causes: [
                    'L3VNI VLAN/VNI mapping or `associate-vrf` missing on one leaf.',
                    'Underlay MTU is still 1500 instead of >= 9216, dropping VXLAN-encapsulated 1500B packets.',
                    'Anycast Gateway Virtual MAC mismatch between leaves.'
                  ],
                  resolution: [
                    'Check `show nve vni` and `show bgp l2vpn evpn route-type 2` / `route-type 5` for valid L3VNI route-targets.',
                    'Test underlay VTEP-to-VTEP MTU with `ping <remote-vtep> source <local-vtep> size 9000 df-bit`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Compare Symmetric IRB vs Asymmetric IRB in EVPN-VXLAN, and explain what happens to a packet traversing Symmetric IRB.',
                  a: 'In Asymmetric IRB, the ingress leaf routes from source L2VNI directly to destination L2VNI, meaning every leaf must host every VLAN in the fabric. In Symmetric IRB, both leaves only need local VLANs plus a shared tenant L3VNI. The ingress leaf routes Source-L2VNI -> Tenant-L3VNI, encapsulates in VXLAN with VNI = L3VNI and DstMAC = egress leaf Router-MAC, sends over the IP underlay, and the egress leaf routes L3VNI -> Destination-L2VNI.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Which EVPN route types are required just to bring up single-homed L2+L3 communication with Ingress Replication, and what do Types 1 and 4 add?',
                  a: 'Single-homed L2+L3 uses Type 2 (host MAC/IP reachability), Type 3 (BUM flood list via Ingress Replication), and Type 5 (external/subnet prefixes). Types 1 and 4 are added for ESI-LAG multihoming: Type 4 discovers peers sharing an Ethernet Segment to elect a Designated Forwarder for BUM traffic, and Type 1 provides aliasing (ECMP load balancing) and fast mass-withdrawal on link failure.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'EVPN-VXLAN Type 2, Type 3 & Symmetric IRB Inspection',
                objectives: [
                  'Verify underlay VTEP reachability and jumbo MTU.',
                  'Inspect BGP EVPN Route Types 2, 3, and 5 during host communication and VM migration.'
                ],
                steps: [
                  'Bring up Spine-Leaf eBGP underlay and loopback-to-loopback `l2vpn evpn` overlay.',
                  'Ping between Host-A (VLAN 10, Leaf-1) and Host-B (VLAN 20, Leaf-2).',
                  'Inspect `show bgp l2vpn evpn` to trace both L2VNI (10010/10020) and L3VNI (50001) route targets and Router-MAC extended communities.'
                ]
              },
              references: [
                { label: 'IETF RFC 7432 (BGP EVPN)', url: 'https://datatracker.ietf.org/doc/rfc7432/' },
                { label: 'IETF RFC 8365 (NVO over VXLAN)', url: 'https://datatracker.ietf.org/doc/rfc8365/' },
                { label: 'IETF RFC 9135 (EVPN IRB)', url: 'https://datatracker.ietf.org/doc/rfc9135/' }
              ]
            }
          ]
        }
      ]
    }
,
    {
      id: 'dark-fiber-optics',
      name: 'Dark Fiber & Optical Networking',
      icon: '💡',
      summary: 'Physical-layer mastery: OS2 vs OM3/OM4/OM5 physics, 10G–800G transceivers (SR/LR/ER/ZR+/BiDi), CWDM/DWDM/ROADM/EDFA, low RX power & OTDR diagnostics, and sub-50ms optical/BFD protection.',
      subcategories: [
        {
          id: 'fiber-physics-standards',
          name: 'Fiber Physics & Cable Standards',
          summary: 'Single-mode (OS2) vs multi-mode (OM3/OM4/OM5) core geometry, modal vs chromatic dispersion, and UPC vs APC polish loss.',
          topics: [
            {
              id: 'smf-vs-mmf-dispersion',
              title: 'Single-Mode (OS2) vs Multi-Mode (OM3/OM4/OM5) Physics & Dispersion',
              level: 'Senior',
              studyTime: '2h',
              tags: ['OS2', 'OM3', 'OM4', 'OM5', 'Modal Dispersion', 'Chromatic Dispersion', 'UPC/APC'],
              overview: 'Every packet travels over physics before touching a BGP table. Knowing why 850nm VCSEL multimode links collapse past 100–400m at 100G/400G, why Single-Mode OS2 scales from 10 km to thousands of kilometers, and why mating a green APC connector into a blue UPC transceiver permanently destroys signal integrity is critical for data center and metro optical engineering.',
              keyConcepts: [
                {
                  term: 'Single-Mode OS2 (9/125 µm, Yellow Jacket)',
                  detail: 'Tiny 9 µm core allows ONLY a single propagation mode of laser light (1310 nm O-band / 1550 nm C-band), eliminating modal dispersion. Typical attenuation ~0.35 dB/km at 1310nm and ~0.22 dB/km at 1550nm. Standard for campus backbones, DCI, CWDM/DWDM, and all future-proof builds.'
                },
                {
                  term: 'Multi-Mode OM3 / OM4 / OM5 (50/125 µm, Aqua / Violet / Lime Green)',
                  detail: 'Larger 50 µm core supports hundreds of light modes driven by low-cost 850 nm VCSELs. OM3 (2000 MHz·km EMB), OM4 (4700 MHz·km), OM5 (wideband 850–953 nm SWDM4). Limited to ~70–150m at 100G/400G; legacy 62.5 µm OM1 (orange) is obsolete.'
                },
                {
                  term: 'Modal vs Chromatic vs Polarization Mode Dispersion',
                  detail: 'Modal Dispersion: different light rays bounce at different angles/path lengths inside MMF, smearing pulses—zero in SMF. Chromatic Dispersion (CD): different wavelengths travel at slightly different speeds in glass (~17 ps/nm·km at 1550nm). PMD: slight glass core asymmetry splits orthogonal polarizations at 100G+/long-haul.'
                },
                {
                  term: 'Connector Polish: UPC (Blue) vs APC (Green)',
                  detail: 'UPC (Ultra Physical Contact) has a flat/domed 0° polish (-50 dB return loss), standard on most Ethernet SFP/QSFP optics. APC (Angled Physical Contact) has an 8° angled end-face (-60 to -65 dB return loss) to bounce reflections into the cladding—used on carrier DWDM, PON, and high-power EDFAs. NEVER mate APC to UPC (huge air gap + scratched ferrule!).'
                }
              ],
              architectureDetails: [
                'Greenfield Data Center Rule (2026–2027): Pull OS2 Single-Mode trunks everywhere between rows/halls/buildings; reserve MMF OM4/OM5 strictly for short <30m in-rack DAC/AOC or top-of-rack SR4/SR8 breakouts. OS2 handles 10G, 100G, 400G, and 800G seamlessly on the exact same glass.',
                'Polarity Types in MPO/MTP Trunks (Type A, B, C): 100G-SR4/400G-SR8 parallel optics use 8, 12, or 16-fiber MPO connectors. Mismatched Type-A vs Type-B polarity cassettes cross TX into TX and RX into RX—resulting in dark links with zero RX light.'
              ],
              cliConfigs: [
                {
                  title: 'Checking Interface Optical Lane Power & FEC Health',
                  platform: 'Arista EOS / Cisco IOS-XE / NX-OS',
                  code: `! Arista EOS
show interfaces Ethernet1/1 transceiver detail
show interfaces Ethernet1/1 phy detail
!
! Cisco NX-OS
show interface Ethernet1/1 transceiver details
show interface Ethernet1/1 counters errors
!
! Cisco IOS-XE
show interfaces HundredGigE1/0/1 transceiver`
                }
              ],
              comparisonTable: {
                title: 'Optical Fiber Media Standards Comparison',
                headers: ['Standard', 'Core / Cladding', 'Jacket Color', 'Typical Wavelength', '100G-SR4 / DR Reach', 'Primary Use Case'],
                rows: [
                  ['OM3', '50 / 125 µm MMF', 'Aqua', '850 nm', '70 m (100G-SR4)', 'Legacy short-reach intra-DC'],
                  ['OM4', '50 / 125 µm MMF', 'Aqua / Heather Violet', '850 nm', '100 m (100G-SR4)', 'Short-reach ToR/server AOC/MPO'],
                  ['OM5', '50 / 125 µm WB-MMF', 'Lime Green', '850–953 nm (SWDM)', '150 m (SWDM4)', 'Duplex LC 40G/100G MMF reuse'],
                  ['OS2', '9 / 125 µm SMF', 'Yellow', '1310 nm / 1550 nm', '500m (DR) to 80–120km+ (ZR)', 'Campus backbone, DCI, DWDM, Dark Fiber']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Brand-new 100G-SR4 MPO link stays down/notconnect with 0 dBm (-40 dBm) RX power on all 4 lanes',
                  causes: [
                    'MPO Polarity mismatch (Type A vs Type B patch cord/cassette) putting TX fibers opposite TX fibers.',
                    'Key-up vs Key-down MPO adapter mismatch or dirty MPO ferrule.'
                  ],
                  resolution: [
                    'Verify TX vs RX power per lane (`show int trans details`) and confirm Type-B straight-through polarity for 40G/100G-SR4 MPO links.',
                    'Clean MPO end-faces with an MPO one-click cleaner and inspect with a fiber scope.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can Single-Mode OS2 carry 400G over 80 km while Multi-Mode OM4 fails after ~100 meters?',
                  a: 'Multimode fiber has a wide 50 µm core that lets light travel along hundreds of different spatial paths (modes). Different modes arrive at slightly different times (modal dispersion), smearing high-frequency 25G/50G/100G PAM4 symbols into inter-symbol interference within ~100m. OS2 has a 9 µm core that supports only one propagation mode, completely eliminating modal dispersion.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Fiber Link Loss Budget Calculation Exercise',
                objectives: [
                  'Calculate worst-case optical span loss across a 12 km OS2 campus dark fiber route.'
                ],
                steps: [
                  'Multiply 12 km x 0.35 dB/km (1310nm) = 4.2 dB fiber attenuation.',
                  'Add 4 mated LC connector pairs x 0.5 dB = 2.0 dB + 6 fusion splices x 0.1 dB = 0.6 dB + 3.0 dB aging/repair margin = 9.8 dB total loss.',
                  'Verify against 100GBASE-LR4 optical power budget (typically ~6.3–10.3 dB depending on spec) and select ER4 (18 dB budget) if margin is tight.'
                ]
              },
              references: [
                { label: 'IEEE 802.3bs (200G & 400G Ethernet Standards)', url: 'https://standards.ieee.org/ieee/802.3bs/6163/' }
              ]
            }
          ]
        },
        {
          id: 'optical-transceivers-reach',
          name: 'Optical Transceivers & Reach Standards (10G–800G)',
          summary: 'SR, LR, ER, ZR/ZR+ optics, SFP+/SFP28/QSFP28/QSFP-DD/OSFP form factors, PAM4/RS-FEC, BiDi single-strand WDM, and breakout cabling.',
          topics: [
            {
              id: 'transceivers-10g-400g-zr',
              title: 'Optical Transceivers & Reach Standards: 10G to 400G/800G (SR, LR, ER, ZR/ZR+, BiDi)',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['SFP+', 'SFP28', 'QSFP28', 'QSFP-DD', 'OSFP', '400ZR', 'BiDi', 'PAM4', 'FEC'],
              overview: 'Choosing the wrong transceiver wastes tens of thousands of dollars—or burns out an optical receiver at short range! Senior engineers must fluently navigate 10G to 400G/800G optical ecosystems: nomenclature (SR/DR/FR/LR/ER/ZR), PAM4 vs NRZ signaling, mandatory Forward Error Correction (RS-FEC), BiDi fiber doubling, and coherent 400ZR/ZR+ DCI pluggables.',
              keyConcepts: [
                {
                  term: 'Reach Suffixes (SR, DR, FR, LR, ER, ZR/ZR+)',
                  detail: 'SR (Short Reach, MMF 850nm, 70–100m), DR (Data Center Reach, SMF 500m parallel), FR (Far Reach, SMF 2 km duplex), LR (Long Reach, SMF 10 km), ER (Extended Reach, SMF 30–40 km), ZR / OpenZR+ (80–120+ km coherent DWDM at 1550nm—400ZR drops directly into router QSFP-DD/OSFP cages without external transponders!).'
                },
                {
                  term: 'Form Factors (2026–2027 Fleet)',
                  detail: '10G: SFP+ (10G NRZ). 25G: SFP28 (25G NRZ). 100G: QSFP28 (4x25G NRZ or 1x100G-DR PAM4). 400G: QSFP-DD (8x50G PAM4, backwards-compatible with QSFP28!) & OSFP (better thermal headroom up to 20W+ for 400ZR+/800G). 800G: OSFP / QSFP-DD800 (8x100G PAM4).'
                },
                {
                  term: 'PAM4 & Forward Error Correction (RS-FEC)',
                  detail: '50G/100G electrical/optical lanes use PAM4 (4 amplitude levels = 2 bits/symbol), reducing SNR margin compared to NRZ. Therefore RS-FEC (Reed-Solomon FEC, CL91/CL108/CL119) is MANDATORY on 25G/100G/400G links; mismatched FEC modes (`rs-fec` vs `none` vs `fc-fec`) cause links to stay DOWN!'
                },
                {
                  term: 'BiDi (Bidirectional) Single-Strand Optics',
                  detail: 'Transmits and receives over ONE single fiber strand using two wavelengths (e.g., 1270nm TX / 1330nm RX on Side A, and 1330nm TX / 1270nm RX on Side B). Instantly doubles capacity of exhausted dark fiber pairs—must ALWAYS be deployed in complementary A/B pairs.'
                },
                {
                  term: 'Breakout Optics & High-Power Overload',
                  detail: 'A 400G-DR4 QSFP-DD can break out into 4x 100G-DR links via an MPO-to-4x-LC splitter. CRITICAL SAFETY: Never plug ER (40 km) or ZR (80 km) optics across a 2-meter lab patch cord without optical attenuators (e.g., 10–15 dB), or high TX power will saturate/damage the RX photodiode!'
                }
              ],
              architectureDetails: [
                'IP-over-DWDM with 400ZR / OpenZR+ (OIF): Traditionally, 400G DCI required gray 400G-FR4 router optics patched into costly external DWDM muxponders. Now, 400ZR / OpenZR+ coherent DP-16QAM transceivers plug directly into Arista/Cisco/Juniper QSFP-DD or OSFP router ports, outputting tunable C-band DWDM wavelengths directly onto an OLS/ROADM line system.',
                'Pre-FEC vs Post-FEC BER Monitoring: On PAM4/coherent links, raw Pre-FEC Bit Error Rate (e.g., 1e-5) is expected and corrected cleanly by RS-FEC to zero Post-FEC uncorrected codewords. Rising Pre-FEC BER (toward 1e-3) gives early warning of degrading fiber BEFORE any packet loss occurs!'
              ],
              cliConfigs: [
                {
                  title: 'Verifying FEC Mode, Pre-FEC BER & 4x100G Breakout',
                  platform: 'Arista EOS / Cisco IOS-XR',
                  code: `! --- Arista EOS Breakout & FEC Check ---
interface Ethernet1/1
 speed forced 100gfull
 error-correction encoding reed-solomon
!
show interfaces Ethernet1/1 phy detail | include FEC|BER|Optical
show interfaces transceiver dom
!
! --- Cisco IOS-XR 400G-ZR Coherent Controller ---
controller Optics0/0/0/0
 dwdm-carrier 100MHz-grid frequency 1935000
 transmit-power -10
!
show controllers coherentDSP 0/0/0/0`
                }
              ],
              comparisonTable: {
                title: 'Transceiver Reach, Wavelength & Form Factor Reference',
                headers: ['Optic Class', 'Speed / Form Factor', 'Fiber / Connector', 'Wavelength', 'Max Reach', 'Notes / Gotchas'],
                rows: [
                  ['10GBASE-SR', '10G SFP+', 'MMF Duplex LC', '850 nm', '300m (OM3) / 400m (OM4)', 'Cannot run over SMF'],
                  ['10GBASE-LR / BiDi', '10G SFP+', 'SMF Duplex LC (1-strand BiDi)', '1310 nm (1270/1330)', '10 km (20–40km BiDi)', 'BiDi requires matching U/D pair'],
                  ['25GBASE-SR / LR', '25G SFP28', 'MMF / SMF Duplex LC', '850 / 1310 nm', '100m / 10 km', 'Check RS-FEC CL108 compatibility'],
                  ['100GBASE-SR4', '100G QSFP28', 'MMF MPO-12 (8 fibers)', '850 nm (4x25G)', '70m OM3 / 100m OM4', 'Requires Type-B MPO polarity'],
                  ['100GBASE-LR4 / CWDM4', '100G QSFP28', 'SMF Duplex LC', '1271–1331 / 1295–1309 nm', '2 km (CWDM4) / 10 km (LR4)', 'CWDM4 requires RS-FEC'],
                  ['400G-FR4 / LR4', '400G QSFP-DD / OSFP', 'SMF Duplex LC', '4x 100G PAM4 CWDM', '2 km (FR4) / 10 km (LR4)', 'High power consumption (~10–12W)'],
                  ['400ZR / OpenZR+', '400G QSFP-DD / OSFP', 'SMF Duplex LC (DWDM)', 'Tunable C-band 1550 nm', '80–120 km (ZR) / 500+ km (ZR+)', 'Coherent DP-16QAM, needs EDFA/OLS']
                ]
              },
              troubleshooting: [
                {
                  symptom: '25G or 100G fiber link between two switches shows good RX/TX optical light levels (-3 dBm) yet link protocol stays DOWN',
                  causes: [
                    'Forward Error Correction (FEC) mismatch (e.g., one switch set to `rs-fec` and peer set to `no-fec` or `fc-fec`).',
                    'Speed/breakout mismatch (100G single port vs 4x25G breakout) or 100G-CWDM4 connected to 100G-LR4.'
                  ],
                  resolution: [
                    'Check `show interface <int> capabilities` and `show interface <int> phy detail` on both ends.',
                    'Explicitly force matching FEC (`reed-solomon` / CL91/CL108) and confirm identical optical standards (LR4 to LR4, never CWDM4 to LR4).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'You plug two 100G transceivers together with a clean fiber patch cord, DOM shows -2.5 dBm RX power on both sides, yet the link stays DOWN. What are the top causes?',
                  a: 'First, an FEC mismatch (e.g., RS-FEC enabled on one side and disabled on the other—very common on 25G/100G links across vendors). Second, incompatible optical standards operating at different wavelengths/lane muxing (e.g., 100G-CWDM4 on one end vs 100G-LR4 on the other, or 100G-DR single-lane PAM4 vs 100G-FR4 4-lane). Third, speed/breakout configuration mismatch on the port.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Transceiver Compatibility & Power Budget Audit',
                objectives: [
                  'Audit an enterprise BOM to catch FEC, BiDi pairing, and overload attenuation mistakes before rack installation.'
                ],
                steps: [
                  'Verify BiDi side-A (1270TX/1330RX) pairs exclusively with side-B (1330TX/1270RX).',
                  'Calculate whether a 40km ER4 optic (+2 dBm TX, -2 dBm overload) over a 500m patch needs a 5–7 dB inline LC attenuator.',
                  'Verify RS-FEC policy matches across all 25G/100G/400G server-to-leaf and leaf-to-spine links.'
                ]
              },
              references: [
                { label: 'OIF 400ZR & 800ZR Implementation Agreements', url: 'https://www.ieee802.org/3/' }
              ]
            }
          ]
        },
        {
          id: 'dark-fiber-cwdm-dwdm',
          name: 'Dark Fiber, CWDM & DWDM Engineering',
          summary: 'Multiplying capacity over leased dark fiber: passive CWDM vs DWDM ITU grids, Mux/Demux loss, ROADMs, EDFAs, OSNR, and dispersion compensation.',
          topics: [
            {
              id: 'cwdm-dwdm-roadm-edfa',
              title: 'Dark Fiber, CWDM & DWDM Engineering (ITU Grid, ROADM, EDFA & DCM)',
              level: 'Principal',
              studyTime: '2.5h',
              tags: ['Dark Fiber', 'CWDM', 'DWDM', 'ROADM', 'EDFA', 'OSNR', 'ITU Grid', 'Dispersion'],
              overview: 'When enterprises or service providers lease unlit ("dark") single-mode fiber between data centers or metro POPs, lighting it with a single 100G gray optic wastes 99% of the glass capacity. WDM (Wavelength Division Multiplexing) turns one fiber pair into 8 to 96+ independent 100G/400G/800G optical channels—making dark fiber economics unbeatable for high-bandwidth DCI.',
              keyConcepts: [
                {
                  term: 'Passive CWDM (20 nm Spacing, 1270–1610 nm)',
                  detail: 'Uses wide 20 nm channel spacing (up to 18 channels, typically 8ch 1470–1610nm) with uncooled lasers. Zero power required at passive Mux/Demux filters! Limitation: cannot be amplified by EDFAs (only works in 1530–1565nm C-band), so reach is limited by passive Mux insertion loss (~2–3.5 dB/end) + fiber loss (~40–70 km max).'
                },
                {
                  term: 'DWDM & the ITU-T G.694.1 Grid (100 GHz / 50 GHz / Flex-Grid)',
                  detail: 'Packs 40, 80, or 96+ channels tightly into the 1530–1565 nm C-band (100 GHz ≈ 0.8 nm spacing, 50 GHz ≈ 0.4 nm, Flex-Grid 12.5 GHz slices for 400G/800G superchannels). Uses temperature-stabilized cooled lasers or tunable coherent optics.'
                },
                {
                  term: 'ROADM (Reconfigurable Optical Add-Drop Multiplexer)',
                  detail: 'Uses Wavelength Selective Switches (WSS) to remotely add, drop, or steer individual DWDM wavelengths across multi-site optical meshes in software without dispatching technicians to swap patch cords.'
                },
                {
                  term: 'EDFA (Erbium-Doped Fiber Amplifier) & OSNR',
                  detail: 'Amplifies ALL C-band DWDM wavelengths simultaneously in the optical domain (without O-E-O electrical conversion!) every ~60–80 km. Trade-off: EDFAs inject Amplified Spontaneous Emission (ASE) noise, degrading OSNR (Optical Signal-to-Noise Ratio)—excessive cascaded amplification eventually breaks coherent FEC limits.'
                },
                {
                  term: 'Dispersion Compensation (DCM vs Coherent DSP)',
                  detail: 'Legacy 10G NRZ DWDM required physical Dispersion Compensating Fiber (DCF/DCM) spools (~6–10 dB loss!). Modern 100G/400G/800G Coherent optics compensate massive Chromatic Dispersion (e.g., ±40,000 ps/nm) mathematically inside the Digital Signal Processor (DSP)—making physical DCMs obsolete (and actually harmful to coherent non-linear penalties!).'
                }
              ],
              architectureDetails: [
                'Passive DWDM DCI Pattern (< 60 km Metro): Plug 100G/400G DWDM optics directly into switches/routers -> patch into a passive 40ch DWDM Mux/Demux (1U chassis, zero power, zero software bugs) -> single leased OS2 dark fiber pair. Total Mux+Demux loss ~4.5–6 dB + 20km fiber (~5 dB) = ~10 dB, easily handled without amplifiers!',
                'OSC (Optical Supervisory Channel): Active DWDM line systems run an out-of-band management channel (typically 1510 nm or 1625 nm) outside the C-band EDFA amplification window so telemetry survives even if payload EDFAs adjust gain.'
              ],
              cliConfigs: [
                {
                  title: 'Tunable DWDM Channel & Pre-FEC BER Telemetry Check',
                  platform: 'Cisco IOS-XR / Optical Line System Concept',
                  code: `controller Optics0/0/0/1
 dwdm-carrier 50GHz-grid itu-ch 34
 ! Ch 34 = 193.40 THz / ~1550.12 nm
 fec standard
!
show controllers optics 0/0/0/1
! Inspect Laser TX/RX Power, CD (ps/nm), DGD/PMD (ps), OSNR (dB), Q-factor, Pre-FEC BER`
                }
              ],
              comparisonTable: {
                title: 'Dark Fiber Transport Options: Gray vs Passive CWDM vs Passive/Active DWDM',
                headers: ['Attribute', 'Gray Optic (1310/1550nm)', 'Passive CWDM', 'Passive DWDM', 'Active DWDM (EDFA/ROADM)'],
                rows: [
                  ['Channels per Fiber Pair', '1', '8–18 (20nm spacing)', '40–96 (C-band)', '64–96+ (Flex-Grid C+L band)'],
                  ['Power Required at Mux?', 'N/A', 'None (Passive)', 'None (Passive)', 'Yes (Active Chassis + EDFAs)'],
                  ['EDFA Amplifiable?', 'No (1310nm)', 'No', 'Yes (if upgraded later)', 'Yes (hundreds/thousands of km)'],
                  ['Max Typical Unamplified Reach', '10–80 km', '40–60 km', '40–70 km', '80–2,000+ km (Amplified)'],
                  ['Best Use Case', 'Single campus uplink', 'Low-cost 8x10G metro', 'Cost-effective 400G metro DCI', 'Multi-site SP / Long-haul DCI']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'New 400ZR coherent DWDM link fails to lock or shows high Pre-FEC BER on a legacy carrier DWDM span',
                  causes: [
                    'Legacy Dispersion Compensation Module (DCM) fiber spool still inline on the span, introducing non-linear phase noise and excess insertion loss.',
                    '50 GHz filter passband on older passive Mux/ROADM clips the wider ~60–75 GHz spectrum of 400ZR PAM/QAM baud rate.'
                  ],
                  resolution: [
                    'Verify optical filter channel width (75 GHz / 100 GHz Flex-Grid required for 400ZR at ~60 GBaud).',
                    'Bypass legacy physical DCM spools when migrating spans to coherent 100G+/400G optics.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can DWDM spans be amplified optically with EDFAs while CWDM spans cannot?',
                  a: 'Erbium-Doped Fiber Amplifiers (EDFAs) have a physical gain window strictly inside the 1530–1565 nm C-band (and ~1570–1625 nm L-band). DWDM packs 40–96 wavelengths cleanly inside the C-band so one EDFA amplifies all channels simultaneously. CWDM spreads channels every 20 nm from 1270 nm to 1610 nm, so most CWDM wavelengths fall completely outside the Erbium gain spectrum.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Passive DWDM Link Budget & Channel Plan Design',
                objectives: [
                  'Design a passive 40-channel DWDM dark fiber DCI link across a 28 km metro ring.'
                ],
                steps: [
                  'Calculate total span loss: 28 km x 0.25 dB/km (1550nm) = 7.0 dB + 2x Mux/Demux insertion loss (3.5 dB each = 7.0 dB) + 1.5 dB patch/splice loss + 3 dB margin = 18.5 dB.',
                  'Verify 100G/400G ZR+ coherent transceiver link budget (e.g., 24–28 dB back-to-back OSNR/loss tolerance) clears 18.5 dB cleanly without needing active EDFAs.'
                ]
              },
              references: [
                { label: 'ITU-T G.694.1 Spectral Grids for DWDM', url: 'https://www.itu.int/rec/T-REC-G.694.1/en' }
              ]
            }
          ]
        },
        {
          id: 'optical-diagnostics-otdr',
          name: 'Optical Diagnostics & Low RX Power Troubleshooting',
          summary: 'DOM/DDM telemetry analysis, fiber end-face contamination, macro-bend attenuation, dirty patch panels, OTDR trace interpretation, and laser degradation.',
          topics: [
            {
              id: 'diagnosing-low-rx-otdr',
              title: 'Diagnosing Low RX Optical Power: DOM/DDM, Inspection, Bend Radius & OTDR Traces',
              level: 'Senior',
              studyTime: '2h',
              tags: ['DOM', 'DDM', 'Low RX Power', 'OTDR', 'Fiber Cleaning', 'Bend Radius', 'Dark Fiber'],
              overview: 'When an enterprise dark fiber circuit degrades from -4 dBm to -19 dBm RX power—causing intermittent CRC errors, FEC spikes, and BGP flaps—amateurs immediately swap the SFP blindly. Senior Network Engineers isolate physical layer faults systematically using DOM/DDM metrics, optical power meters, IEC 61300-3-35 end-face scopes, and OTDR trace analysis.',
              keyConcepts: [
                {
                  term: 'DOM / DDM Telemetry (SFF-8472)',
                  detail: 'Digital Optical Monitoring reports 5 real-time metrics: Temperature (°C), Voltage (V), TX Bias Current (mA — rising bias means aging/dying laser!), TX Output Power (dBm), and RX Input Power (dBm) against High/Low Warning & Alarm thresholds.'
                },
                {
                  term: 'Dirty End-Faces & Patch Panels (#1 Cause!)',
                  detail: 'A single 9 µm SMF core is smaller than a speck of dust (~10–20 µm) or skin oil! Mating an uncleaned connector grinds debris into the glass ("pitting"), causing 1–10+ dB insertion loss and high back-reflection. Always inspect with a 200x/400x scope and dry-clean (One-Click) EVERY connector before mating.'
                },
                {
                  term: 'Macro-Bending & Cable Pinching',
                  detail: 'Bending standard OS2 fiber tighter than its minimum bend radius (~30 mm loaded, or tight zip-ties/closed rack doors) lets light escape the core into the cladding. Notably, 1550 nm (longer wavelength) suffers MUCH higher bend loss than 1310 nm—a classic telltale sign on multi-wavelength tests!'
                },
                {
                  term: 'OTDR (Optical Time-Domain Reflectometer) Trace Reading',
                  detail: 'Fires light pulses down fiber and graphs Rayleigh backscatter (dB) vs distance (km): (1) Downward slope = fiber attenuation (~0.22–0.35 dB/km); (2) Clean step-down without spike = fusion splice (~0.05–0.1 dB); (3) Upward spike + step-down = reflective mechanical connector/dirty bulkhead; (4) Huge spike to noise floor = broken fiber or end of span; (5) Step-down at 1550nm much worse than 1310nm = macro-bend pinch!'
                },
                {
                  term: 'Transceiver TX Laser Degradation',
                  detail: 'If local RX is low (-20 dBm), check the REMOTE peer’s DOM TX Power and TX Bias Current! If Remote TX dropped from -1 dBm to -15 dBm while TX Bias spiked to 80+ mA, the remote laser diode is failing (not the fiber!).'
                }
              ],
              architectureDetails: [
                'Systematic Isolation Workflow (5 Minutes to Root Cause): (Step 1) Check DOM on BOTH ends (`TX Power`, `RX Power`, `TX Bias`). Remote TX low = bad remote optic. Both TX normal, RX low = fiber/patch path fault. (Step 2) Test local loopback on the SFP with a known-good clean short patch cord (add attenuator for ER/ZR!) to clear the transceiver. (Step 3) Clean & scope switch jumper + patch panel bulkhead. (Step 4) Use an Optical Power Meter (OPM) at the building demarc/MPO panel to isolate inside-plant vs outside-plant carrier fault. (Step 5) Dispatch carrier with OTDR.',
                'OTDR Dead Zones & Launch Cable: An OTDR cannot see faults in the first ~10–50m (Event/Attenuation Dead Zone) due to initial connector reflection saturation. Always attach a 100m–500m launch fiber spool when shooting OTDR traces so the first patch panel connector is clearly visible.'
              ],
              cliConfigs: [
                {
                  title: 'DOM/DDM & CRC Error Correlation Commands',
                  platform: 'Cisco IOS-XE / Arista EOS / Junos',
                  code: `! Cisco IOS-XE
show interfaces HundredGigE1/0/1 transceiver detail
show interfaces HundredGigE1/0/1 | include CRC|input errors|reset
!
! Arista EOS
show interfaces Ethernet1 transceiver dom thresholds
!
! Juniper Junos
show interfaces diagnostics optics xe-0/0/0`
                }
              ],
              comparisonTable: {
                title: 'OTDR Event Signature Interpretation',
                headers: ['OTDR Trace Feature', 'Physical Meaning', 'Typical Acceptable Loss', 'Action Required'],
                rows: [
                  ['Steady downward linear slope', 'Normal glass Rayleigh backscatter', '0.22 dB/km (1550nm), 0.35 dB/km (1310nm)', 'Normal'],
                  ['Small step-down, NO upward spike', 'Non-reflective fusion splice', '< 0.1 dB', 'Normal if <= 0.15 dB; re-splice if > 0.3 dB'],
                  ['Upward spike + step-down', 'Reflective mechanical connector / patch panel', '0.3 – 0.5 dB', 'Clean & inspect if > 0.75 dB or high reflectance'],
                  ['Sharp step-down worse at 1550nm than 1310nm', 'Macro-bend / pinched fiber cable', '0.5 – 15+ dB', 'Trace distance, release tight Velcro/zip-tie/door pinch'],
                  ['Tall spike dropping straight into noise', 'Open/cut fiber or end-of-fiber', '100% loss', 'Dispatch fiber repair crew to exact OTDR meter mark']
                ]
              },
              troubleshooting: [
                {
                  symptom: '10GBASE-LR link shows RX Power = -21.5 dBm (Low Alarm), intermittent packet drops, remote TX Power = -1.8 dBm',
                  causes: [
                    'Contaminated LC connector at switch or MDF patch panel.',
                    'Tightly bent fiber jumper inside vertical cable management (pinched rack door).',
                    'Outside-plant dark fiber splice degradation or partial cut.'
                  ],
                  resolution: [
                    'Clean switch SFP ferrule and patch panel port with One-Click cleaner and verify with inspection scope.',
                    'Check patch cord routing for bends < 30mm; swap patch cord.',
                    'Measure power with calibrated OPM at carrier demarc; if low coming off carrier demarc, open ticket with OTDR trace request.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Your 10GBASE-LR link is dropping packets and DOM reports RX power at -22 dBm (normal is -3 dBm). Walk me through your step-by-step troubleshooting from desk to demarc.',
                  a: 'First, check DOM on BOTH sides: verify remote TX power and laser bias current—if remote TX dropped, replace the remote SFP. If remote TX is healthy (~ -2 dBm), the loss is in the path. Check local interface CRC/input errors. Next, clean and scope the local SFP and patch cord (dirty end-faces are the #1 cause), and verify there are no tight bends/pinched rack doors. If still low, measure directly at the MDF/demarc bulkhead with an Optical Power Meter to split inside-plant cabling vs outside-plant carrier fiber; if outside-plant is degraded, shoot an OTDR with a launch spool to locate high-loss connectors, fusion splices, or macro-bends (where 1550nm loss exceeds 1310nm).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'DOM Threshold & Bend-Loss Diagnostic Drill',
                objectives: [
                  'Read SFF-8472 DOM warnings/alarms and measure 1310nm vs 1550nm macro-bend sensitivity.'
                ],
                steps: [
                  'Capture baseline `show int transceiver detail` (Temp, Bias mA, TX dBm, RX dBm).',
                  'Wrap a disposable OS2 jumper around a 15mm cylinder (simulating pinch) and observe dB drop on an OPM at 1310nm vs 1550nm.',
                  'Verify RX Low Warning triggers syslog/SNMP traps before link actually drops.'
                ]
              },
              references: [
                { label: 'IEC 61300-3-35 Fiber End-Face Visual Inspection Standard', url: 'https://www.ieee802.org/3/' }
              ]
            }
          ]
        },
        {
          id: 'optical-redundancy-protection',
          name: 'Physical Optical Redundancy & Sub-50ms Protection',
          summary: 'Conduit/SRLG path diversity, Optical Line Protection (OLP), LACP + BGP multipath failover, and sub-50ms BFD failure detection.',
          topics: [
            {
              id: 'optical-redundancy-olp-bfd',
              title: 'Diverse Fiber Paths, Optical Line Protection (OLP), LACP/BGP Multipath & Sub-50ms BFD',
              level: 'Senior',
              studyTime: '1.5h',
              tags: ['SRLG', 'Diverse Conduit', 'OLP', 'BFD', 'ECMP', 'LACP', 'Sub-50ms'],
              overview: 'Buying "two diverse dark fiber circuits" from two carriers means nothing if both carriers lease the exact same bridge duct or enter your building through the same manhole (a Single Point of Failure / Shared Risk Link Group). True high availability pairs physical route/conduit diversity with Optical Line Protection (OLP) or L3 ECMP + sub-50ms Bidirectional Forwarding Detection (BFD).',
              keyConcepts: [
                {
                  term: 'True Physical Diversity & SRLG Auditing',
                  detail: 'Demand KMZ/GIS fiber splice maps from carriers! Verify diversity across: (1) Separate street conduits/bridges, (2) Separate building entry vaults (North vs South side), (3) Separate riser shafts & MDF rooms, (4) Separate router line cards and power feeds.'
                },
                {
                  term: 'Optical Line Protection (OLP)',
                  detail: '1+1 hardware optical switch sitting between a router transceiver and two physically diverse dark fiber paths. Splits TX light 50/50 (-3.5 dB penalty) down both fibers simultaneously and monitors RX power on both—switching mechanically/MEMS in < 15–50 ms if primary fiber is cut, completely transparent to L2/L3.'
                },
                {
                  term: 'Active/Active LACP & BGP ECMP',
                  detail: 'Superior to OLP for bandwidth efficiency: run two independent 100G/400G links over North and South paths directly into Spine/Core routers using L3 BGP ECMP (or LACP across separate blades). You get 200G active capacity instead of 100G idle standby.'
                },
                {
                  term: 'BFD (Bidirectional Forwarding Detection — RFC 5880)',
                  detail: 'Lightweight hardware-offloaded UDP keepalive (port 3784) running at e.g. 50ms x 3 = 150ms detection (or 10ms x 3 = 30ms!). Essential when traversing DWDM/carrier switches where a distant fiber cut doesn’t drop local link carrier light (LOS propagation missing), which would otherwise wait 90–180s for BGP Hold Timer!'
                }
              ],
              architectureDetails: [
                'Silent Link-Up Trap over DWDM/Carrier Transport: If your router plugs into a local DWDM transponder or carrier NID, and a backhoe cuts the street fiber 10 km away, the local patch cord between your router and NID STILL has optical light—so your router port stays UP/UP! Without BFD (or LFPT/Link Fault Pass-Through), OSPF waits 40s and BGP waits 90–180s to fail over.',
                'BFD Echo vs Asynchronous Mode: Async mode exchanges control packets bi-directionally; Echo mode loops fast packets through the peer’s forwarding plane without touching its CPU. Always verify hardware BFD offload support before setting aggressive <50ms timers on high-scale routers.'
              ],
              cliConfigs: [
                {
                  title: 'Sub-150ms Hardware BFD for BGP & OSPF over Dark Fiber / DWDM',
                  platform: 'Cisco IOS-XE / Arista EOS Pattern',
                  code: `interface HundredGigE1/0/1
 description NORTH_CONDUIT_DCI_TO_DC2
 ip address 10.254.0.1/30
 bfd interval 50 min_rx 50 multiplier 3
!
router bgp 65100
 neighbor 10.254.0.2 remote-as 65200
 neighbor 10.254.0.2 fall-over bfd
 maximum-paths 2`
                }
              ],
              comparisonTable: {
                title: 'Optical & WAN Path Protection Mechanisms',
                headers: ['Mechanism', 'Layer', 'Failover Time', 'Idle Bandwidth?', 'Detects Indirect DWDM/Carrier Cuts?'],
                rows: [
                  ['Optical Line Protection (OLP)', 'Layer 1 Optical', '15 – 50 ms', 'Yes (1+1 standby path)', 'Yes (monitors RX optical power)'],
                  ['LACP (Fast Timers 1s/3s)', 'Layer 2', '~3 seconds', 'No (Active/Active)', 'Yes (LACPDU timeout)'],
                  ['OSPF / BGP ECMP + BFD (50ms x 3)', 'Layer 3', '~150 ms (30ms w/ 10ms)', 'No (Active/Active ECMP)', 'Yes (End-to-end L3 forwarding check)'],
                  ['BGP without BFD (Default Timers)', 'Layer 3', '90 – 180 seconds', 'Depends on design', 'Slow (waits for Hold Timer expiry!)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Traffic blackholes for 90+ seconds during a metro DWDM cut even though router has a redundant BGP path',
                  causes: [
                    'BGP peering uses default 60s/180s timers and lacks BFD.',
                    'Local DWDM transponder keeps client Ethernet light UP toward the router during upstream line-side fiber cut.'
                  ],
                  resolution: [
                    'Enable BFD (`interval 50 min_rx 50 multiplier 3`) tied directly to BGP (`fall-over bfd`) and OSPF.',
                    'Enable Link Fault Pass-Through (LFPT) on carrier NIDs/transponders where supported.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can a fiber cut 15 miles away fail to drop your router’s physical interface, and how do you guarantee sub-second failover?',
                  a: 'When routers connect to intermediate optical gear (DWDM muxponders, ROADMs, or carrier Ethernet NIDs), the local patch cord between the router and the NID remains physically intact and illuminated even when the street fiber is severed—so Link Loss (LOS) never propagates to the router port. Relying on BGP timers means a 90–180 second blackhole. Deploying BFD (`50ms x 3`) end-to-end across the logical IP path detects forwarding failure in 150ms and immediately triggers BGP/OSPF ECMP failover.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'BFD Sub-Second Failover over Indirect L2 Bridge',
                objectives: [
                  'Demonstrate why removing an intermediate link keeps router ports UP/UP and verify BFD triggers failover in <200ms.'
                ],
                steps: [
                  'Connect R1 and R2 via an intermediate L2 switch (simulating carrier NID/DWDM).',
                  'Configure eBGP with `fall-over bfd` (50ms x 3) on primary path and a secondary path.',
                  'Disconnect the far side of the intermediate switch while running `ping` at 10ms intervals; verify BGP drops primary and switches to backup in < 200ms.'
                ]
              },
              references: [
                { label: 'IETF RFC 5880 (Bidirectional Forwarding Detection - BFD)', url: 'https://datatracker.ietf.org/doc/rfc5880/' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'security-zero-trust',
      name: 'Network Security & Zero Trust Architecture',
      icon: '🔒',
      summary: 'Macro-segmentation (VRF/VLAN/Zone), microsegmentation (SGT/EVPN-GBP/host agents), stateful vs stateless ACLs, ZTNA, and SASE convergence (NIST SP 800-207).',
      subcategories: [
        {
          id: 'segmentation-ztna-sase',
          name: 'Segmentation, Microsegmentation, ZTNA & SASE',
          summary: 'Moving beyond perimeter castles-and-moats to NIST SP 800-207 Zero Trust, identity-aware ZTNA, SASE PoPs, and east-west microsegmentation.',
          topics: [
            {
              id: 'zero-trust-microsegmentation-sase',
              title: 'Enterprise Segmentation, Microsegmentation, ACLs, ZTNA & SASE (NIST SP 800-207)',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['Zero Trust', 'NIST 800-207', 'Microsegmentation', 'ZTNA', 'SASE', 'ACLs', 'VRF'],
              overview: 'Modern breaches exploit flat internal networks through lateral movement after a single compromised endpoint or cloud workload. Zero Trust Architecture (NIST SP 800-207) eliminates implicit trust based on IP subnet or physical location—enforcing continuous identity + device posture verification via ZTNA/SASE for users and microsegmentation for East-West workloads.',
              keyConcepts: [
                {
                  term: 'Macro-Segmentation vs Microsegmentation',
                  detail: 'Macro-segmentation isolates broad environments (Prod, Dev, PCI, IoT, Guest) using VRFs, VLANs, and NGFW Security Zones. Microsegmentation isolates individual workloads/endpoints even inside the SAME subnet/VLAN using TrustSec SGTs, EVPN Group-Based Policy (GBP), PVLANs, or host-based eBPF/firewall agents (Illumio/NSX/Cilium).'
                },
                {
                  term: 'Stateless ACLs vs Stateful NGFW Inspection',
                  detail: 'Switch/Router ACLs are stateless (TCAM line-rate, evaluate every packet header individually without connection state—must explicitly permit ephemeral return ports or use `established`). NGFWs track full TCP/UDP state, App-ID, User-ID, and TLS decryption.'
                },
                {
                  term: 'Zero Trust Network Access (ZTNA)',
                  detail: 'Replaces legacy IPsec/SSL full-tunnel VPNs that grant broad RFC1918 subnet access. ZTNA brokers (Policy Decision Point + Policy Enforcement Point) authenticate user identity (IdP/MFA) + EDR device posture and proxy ONLY specific authorized L7 applications (SSH, RDP, internal HTTPS) without exposing internal IPs.'
                },
                {
                  term: 'SASE (Secure Access Service Edge)',
                  detail: 'Converges networking (SD-WAN) and cloud-delivered security (ZTNA, SWG Secure Web Gateway, CASB, FWaaS, DLP) into a unified globally distributed PoP fabric—eliminating backhauling branch/remote internet traffic to HQ data centers.'
                }
              ],
              architectureDetails: [
                'NIST SP 800-207 Core Tenets: (1) All data sources and services are considered resources; (2) All communication is secured regardless of network location; (3) Access is granted per-session based on least privilege; (4) Access relies on dynamic policy (user identity + device health + behavioral risk); (5) Continuous monitoring & re-evaluation.',
                'CoPP (Control Plane Policing) & Management Plane Isolation: Never overlook infrastructure Zero Trust! Isolate switch/router management into a dedicated OOB Mgmt VRF, restrict SSH/gNMI/RESTCONF via ACLs to jump hosts/automation runners, and apply CoPP to protect router CPUs against control-plane DoS.',
                'SSE vs SASE Distinction: SSE (Security Service Edge) = the cloud security stack (SWG + CASB + ZTNA + FWaaS). SASE = SSE + SD-WAN branch networking.'
              ],
              cliConfigs: [
                {
                  title: 'Object-Group Infrastructure ACL & OOB Management Hardening',
                  platform: 'Cisco IOS-XE Pattern',
                  code: `object-group network NETOPS-JUMP-HOSTS
 host 10.250.10.10
 host 10.250.10.11
!
ip access-list extended MGMT-ACCESS-IN
 permit tcp object-group NETOPS-JUMP-HOSTS any eq 22
 permit tcp object-group NETOPS-JUMP-HOSTS any eq 443
 permit tcp object-group NETOPS-JUMP-HOSTS any eq 57400
 deny   ip any any log-input
!
line vty 0 15
 access-class MGMT-ACCESS-IN in vrf-also
 transport input ssh`
                }
              ],
              comparisonTable: {
                title: 'Legacy VPN Perimeter vs ZTNA / SASE Architecture',
                headers: ['Dimension', 'Legacy Perimeter / IPsec VPN', 'ZTNA + SASE (2026–2027)'],
                rows: [
                  ['Trust Model', 'Implicit trust once inside corporate subnet', 'Zero implicit trust; verify identity + posture per app/session'],
                  ['Blast Radius', 'Broad RFC1918 subnet lateral movement', 'Micro-per-app access; internal IPs hidden from client'],
                  ['Traffic Path', 'Hairpinned back to HQ Data Center firewalls', 'Direct-to-nearest cloud SASE PoP (low latency)'],
                  ['Policy Basis', 'Static IP addresses & TCP/UDP ports', 'IdP User/Group + EDR Device Health + L7 App + Context']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Stateless switch ACL blocks return HTTPS traffic from internal servers even though outbound TCP 443 is permitted',
                  causes: [
                    'Stateless router/switch ACLs do not track connection state; return packets arrive from source port 443 to random ephemeral destination ports (1024–65535).'
                  ],
                  resolution: [
                    'Add `permit tcp any eq 443 any established` (matching ACK/RST flags) in stateless return ACLs, or enforce stateful inspection on an NGFW/zone firewall.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the architectural difference between a traditional IPsec remote-access VPN and ZTNA, and how SASE ties into SD-WAN.',
                  a: 'A traditional VPN places the remote user’s laptop onto a corporate IP subnet, granting Layer 3 network reachability subject only to coarse firewall ACLs—enabling lateral movement if the laptop is compromised. ZTNA terminates the connection at a cloud or edge broker, verifies continuous user MFA + EDR device posture, and proxies strictly to an authorized Layer 7 application without ever exposing the internal network or giving L3 routing access. SASE unifies this ZTNA/SWG/CASB/FWaaS security stack (SSE) with SD-WAN branch connectivity in distributed cloud PoPs.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Macro-to-Micro Segmentation Design Blueprint',
                objectives: [
                  'Design a 3-tier segmented enterprise network combining VRF macro-segmentation with East-West microsegmentation.'
                ],
                steps: [
                  'Assign separate VRFs for Corp-Users, Prod-Apps, PCI-CDE, and IoT/OT.',
                  'Route inter-VRF North-South traffic strictly through redundant NGFWs for App-ID + TLS inspection.',
                  'Define East-West microsegmentation rules inside Prod-Apps preventing web servers from initiating SSH/DB connections laterally to peer web servers.'
                ]
              },
              references: [
                { label: 'NIST SP 800-207 Zero Trust Architecture', url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'monitoring-observability',
      name: 'Monitoring, Packet Analysis & Observability',
      icon: '📡',
      summary: 'Wireshark deep packet diagnostics (TCP retransmissions, Zero Window, PMTUD, TLS 1.3) and modern gNMI/OpenConfig streaming telemetry vs legacy SNMP/SolarWinds/PRTG.',
      subcategories: [
        {
          id: 'wireshark-packet-analysis',
          name: 'Wireshark Deep Packet Analysis',
          summary: 'Capture (BPF) vs Display filters, TCP state & retransmission mechanics, Zero Window stalls, PMTUD blackholes, and TLS handshake troubleshooting.',
          topics: [
            {
              id: 'wireshark-tcp-tls-diagnostics',
              title: 'Wireshark Deep Packet Analysis: TCP Retransmissions, Zero Window, TLS & Filters',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['Wireshark', 'TCP', 'Retransmission', 'Zero Window', 'PMTUD', 'TLS 1.3', 'BPF'],
              overview: 'When application owners blame "the network is slow," packets give empirical evidence—when captured at the right vantage point with proper context. A Senior Network Engineer uses Wireshark/tcpdump alongside interface counters to separate transport packet loss (retransmissions/dup ACKs), endpoint receive-buffer saturation (`TCP Zero Window`), PMTUD/MSS blackholes, TLS negotiation stalls, and downstream application delays—while recognizing single-point capture blind spots (SYN proxies, full-proxy load balancers, asymmetric paths, and clock skew).',
              keyConcepts: [
                {
                  term: 'Capture Filters (BPF) vs Display Filters',
                  detail: 'Capture filters (`tcpdump`/`dumpcap` BPF syntax like `host 10.1.1.5 and port 443`) run in kernel space BEFORE writing to disk—essential on busy 10G/100G links to prevent packet drops! Display filters (`ip.addr == 10.1.1.5 && tcp.analysis.flags`) filter already-captured packets in Wireshark.'
                },
                {
                  term: 'TCP Retransmissions vs Fast Retransmit (Dup ACKs)',
                  detail: '3+ Duplicate ACKs (`tcp.analysis.duplicate_ack`) followed immediately by Fast Retransmit indicate a single dropped packet in flight while subsequent packets got through. An RTO Retransmission (silence for 200ms–1s+ before resend) indicates severe congestion, link flap, or tail-drop.'
                },
                {
                  term: 'TCP Zero Window & Window Full (Interpret Endpoint vs Downstream Bounds)',
                  detail: '`TCP Zero Window` (`tcp.analysis.zero_window`) indicates the RECEIVER’s TCP receive buffer reached 0 bytes because its application thread is not draining the socket fast enough—an endpoint/application backpressure bottleneck rather than packet loss in transit. However, always verify whether the responder is the real backend server or an inline full-proxy firewall/load balancer waiting on a congested server leg.'
                },
                {
                  term: 'PMTUD Blackhole & MSS Clamping',
                  detail: 'If DF=1 packets of 1500B enter an IPsec/VXLAN/GRE tunnel with 1400B MTU and ICMP Type 3 Code 4 (Fragmentation Needed) is blocked by a firewall, TCP SYN/ACK small packets succeed while bulk data transfers stall completely!'
                },
                {
                  term: 'TLS 1.2 vs TLS 1.3 Handshake Inspection',
                  detail: 'TLS 1.3 completes in 1-RTT (`ClientHello` -> `ServerHello` + encrypted Cert/Finished) and encrypts the server certificate! Inspect unencrypted ClientHello SNI (`tls.handshake.extensions_server_name`), ALPN (`h2`/`http/1.1`), supported versions, and TLS Alert fatal codes (`tls.alert_message.desc`) before encryption begins.'
                }
              ],
              architectureDetails: [
                'Single-Point vs Dual-Point Timing Caveats: A single-point `SYN` → `SYN-ACK` delta ONLY measures the round-trip time from the capture point to the TCP responder—if captured at the client, an inline SYN proxy, IPS, or full-proxy load balancer (F5 LTM / ALB) terminates the handshake locally in <2 ms even when the real backend WAN link has 150 ms latency or drops. Likewise, if captured on the server itself, `SYN` → `SYN-ACK` reflects local kernel stack time (~0 ms); you must inspect `SYN-ACK` → `ACK` from the server side. Request-to-Response delay also includes server-side database/API calls and in-flight retransmissions. Use NTP/PTP-synchronized dual-point captures (client + server) to establish which hop dropped or delayed segments.',
                'SPAN / ERSPAN / EPC Caveats: Local switch SPAN can drop packets if oversubscribed, alter micro-burst timing, and strip FCS/VLAN tags unless configured (`encapsulation replicate`). Use `dumpcap` (CLI ring buffer) instead of GUI Wireshark on multi-gigabit captures so capture tools do not drop frames.'
              ],
              cliConfigs: [
                {
                  title: 'Essential tcpdump Capture & Wireshark Display Filter Playbook',
                  platform: 'Linux tcpdump / Wireshark',
                  code: `# Ring-buffer capture (10 files x 100MB, BPF filter, no DNS resolution)
tcpdump -i eth0 -nn -s 0 -W 10 -C 100 -w /tmp/troubleshoot.pcap "host 10.20.30.40 and (port 443 or icmp)"

# --- Top Wireshark Display Filters ---
# All TCP anomalies (retransmissions, dup acks, zero window, RSTs)
tcp.analysis.flags && !tcp.analysis.window_update

# Prove server/app buffer starvation
tcp.analysis.zero_window

# Inspect TLS ClientHello SNI and fatal handshake alerts
tls.handshake.type == 1 || tls.alert_message

# Catch ICMP Fragmentation Needed / Unreachable
icmp.type == 3`
                }
              ],
              comparisonTable: {
                title: 'Wireshark Symptom -> Network vs Endpoint Diagnosis',
                headers: ['Wireshark Signature', 'Root Cause Domain', 'What It Means'],
                rows: [
                  ['`SYN` → `SYN-ACK` delta (>100ms, client-side, no SYN proxy)', 'Network / Responder Path', 'Forward+reverse propagation latency, WAN queuing, or slow kernel accept queue (cannot isolate asymmetric legs from one capture point)'],
                  ['`Dup ACK` x3 -> `Fast Retransmit`', 'Network / Interface', 'Segment loss between sender and receiver (microburst tail-drop, dirty fiber CRC, duplex/policer); verify capture point to isolate which segment lost it'],
                  ['`TCP Zero Window` from Server / LB', 'Receiver Stack / App (or Inline Proxy)', 'Receiving socket buffer is full due to slow app read (CPU/disk/DB lock); verify capture is at backend vs inline full-proxy LB'],
                  ['`SYN` succeeds, large TLS/HTTP data stalls', 'Path MTU / Tunneling', 'Oversized DF=1 packets dropped at IPsec/GRE/VXLAN + ICMP Frag Needed blocked'],
                  ['Immediate `TCP RST` after `SYN` or `ClientHello`', 'Firewall / Host OS', 'Port closed on server, or inline NGFW/IPS actively resetting blocked session']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Users can connect to an app over IPsec VPN and log in, but pages hang forever loading large payloads',
                  causes: [
                    'Path MTU Discovery (PMTUD) blackhole: tunnel MTU is ~1380–1420 bytes, client sends 1500B DF=1 packets, and firewall drops ICMP Type 3 Code 4.'
                  ],
                  resolution: [
                    'Confirm in Wireshark by filtering `ip.len > 1400` and seeing continuous TCP retransmissions of 1500B segments with zero ACKs.',
                    'Enable TCP MSS clamping (`ip tcp adjust-mss 1360`) on VPN/tunnel gateways and permit ICMP Type 3 Code 4.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In a packet capture, you see frequent `TCP Zero Window` packets followed by `TCP Window Update`. Is the network dropping packets?',
                  a: '`TCP Zero Window` is explicitly advertised by the TCP receiver when its receive buffer fills to 0 bytes because the local process is reading too slowly (CPU/disk/DB lock)—meaning the transit segment actually arrived rather than being dropped mid-path. However, do not blindly exonerate the entire path from one capture point: verify whether the IP issuing `Zero Window` is the true backend server or an inline full-proxy firewall/load balancer whose own egress pool leg is stalled, and inspect whether upstream retransmissions also exist.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Wireshark TCP Triage & MSS Clamping Verification',
                objectives: [
                  'Capture a simulated 1400B MTU tunnel failure and verify `tcp.analysis.retransmission` resolution after MSS clamping.'
                ],
                steps: [
                  'Run `dumpcap` on client/server while fetching a 5MB file across a 1400B MTU GRE/IPsec tunnel with ICMP blocked.',
                  'Identify stalled 1514B frames in Wireshark.',
                  'Apply `ip tcp adjust-mss 1360` on the router tunnel interface and verify TCP SYN MSS option updates to 1360 and download completes instantaneously.'
                ]
              },
              references: [
                { label: 'Wireshark Official Display Filter Reference', url: 'https://www.wireshark.org/docs/dfref/' }
              ]
            }
          ]
        },
        {
          id: 'telemetry-snmp-gnmi',
          name: 'SNMPv3, IPFIX & gNMI Streaming Telemetry',
          summary: 'Legacy SolarWinds/PRTG polling limits vs modern observability: SNMPv3 AuthPriv, NetFlow/IPFIX, gNMI/OpenConfig streaming telemetry, and Syslog TLS.',
          topics: [
            {
              id: 'solarwinds-vs-gnmi-observability',
              title: 'SolarWinds/PRTG Polling vs Modern Observability (SNMPv3, IPFIX, gNMI/OpenConfig, Syslog TLS)',
              level: 'Senior',
              studyTime: '2h',
              tags: ['gNMI', 'OpenConfig', 'Streaming Telemetry', 'SNMPv3', 'IPFIX', 'NetFlow', 'Syslog TLS'],
              overview: 'Polling interface counters every 5 minutes with SolarWinds or PRTG via SNMP completely misses sub-second microburst queue drops, BGP prefix churn, and optical Pre-FEC BER spikes—while hammering switch control-plane CPUs. Modern 2026–2027 network observability shifts to push-based gRPC/gNMI Streaming Telemetry over OpenConfig YANG models alongside IPFIX flow records and encrypted Syslog over TLS.',
              keyConcepts: [
                {
                  term: 'Legacy Polling Limitations (SNMPv2c/v3 in SolarWinds/PRTG)',
                  detail: 'Pull-based SNMP walks hundreds of OIDs every 60–300 seconds, averaging out 50-millisecond microbursts into flat 40% utilization graphs! SNMPv2c sends cleartext community strings—if SNMP is still required, enforce SNMPv3 `authPriv` (SHA-256 + AES-128/256).'
                },
                {
                  term: 'NetFlow v9 / IPFIX (RFC 7011)',
                  detail: 'Exports flow metadata (src/dst IP, ports, protocol, DSCP, ASNs, bytes/packets, TCP flags) from router ASICs to collectors (Kentik/Akvorado/ElastiFlow) for East-West capacity planning, DDoS detection, and cloud egress attribution.'
                },
                {
                  term: 'gNMI Streaming Telemetry & OpenConfig YANG',
                  detail: 'gRPC Network Management Interface (gNMI) uses HTTP/2 + Protobuf over TLS (`Subscribe` RPC) so switches/routers PUSH structured OpenConfig YANG telemetry either at high cadence (`SAMPLE` every 1–10s) or instantly on state change (`ON_CHANGE`—e.g., BGP neighbor down or interface flap in <50ms!).'
                },
                {
                  term: 'Syslog over TLS (RFC 5425)',
                  detail: 'Replaces legacy unencrypted UDP 514 syslog (which drops messages silently under congestion and exposes credentials/topology in cleartext) with reliable, mutually authenticated TCP/TLS port 6514 streaming to SIEMs.'
                }
              ],
              architectureDetails: [
                'Modern Observability Stack (TIG / Prometheus): Devices stream gNMI (using `gNMIc` or Telegraf/Arista TerminAttr) into a Time-Series DB (Prometheus / VictoriaMetrics / InfluxDB), visualized in Grafana with Alertmanager webhooks to PagerDuty/Slack.',
                'OpenConfig Vendor Neutrality: Instead of maintaining 7 different vendor SNMP MIB trees for BGP or Optics DOM, OpenConfig defines one standard path like `/interfaces/interface/state/counters` and `/network-instances/network-instance/protocols/protocol/bgp/neighbors` across Cisco, Arista, Juniper, and Nokia.'
              ],
              cliConfigs: [
                {
                  title: 'Enabling gNMI Telemetry + SNMPv3 AuthPriv Hardening',
                  platform: 'Arista EOS / Cisco IOS-XE Concept',
                  code: `! --- Arista EOS gNMI over TLS ---
management api gnmi
 transport grpc DEFAULT
  ssl profile GNMI-TLS-PROFILE
  port 6030
!
! --- SNMPv3 AuthPriv (Never v1/v2c) ---
snmp-server group NETOPS-RO v3 priv access MGMT-ACL
snmp-server user telemetry NETOPS-RO v3 auth sha256 <AuthPass> priv aes 128 <PrivPass>
!
! --- Syslog over TLS (RFC 5425) ---
logging host 10.250.20.50 transport tls port 6514`
                }
              ],
              comparisonTable: {
                title: 'Legacy SNMP Polling vs gNMI Streaming Telemetry',
                headers: ['Capability', 'SNMPv2c/v3 (SolarWinds / PRTG)', 'gNMI + OpenConfig Streaming Telemetry'],
                rows: [
                  ['Collection Model', 'Pull (Collector polls every 1–5 mins)', 'Push (Device streams via gRPC HTTP/2)'],
                  ['Event Latency', 'Up to 5 minutes until next poll', 'Milliseconds (`ON_CHANGE` subscription)'],
                  ['Data Schema', 'Vendor MIBs / unstructured OIDs', 'Strongly typed OpenConfig YANG models'],
                  ['CPU Impact at Scale', 'High CPU spikes during bulk MIB walks', 'Low steady-state protobuf streaming'],
                  ['Security', 'Cleartext (v2c) or AuthPriv (v3)', 'Native TLS / mTLS over HTTP/2']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Application experiences TCP tail-drops at top of every hour, yet SolarWinds interface utilization shows only 35% average',
                  causes: [
                    '5-minute SNMP polling averages 300 seconds of bytes together, completely hiding 500ms microbursts filling shallow switch port buffers.'
                  ],
                  resolution: [
                    'Enable high-frequency gNMI streaming (1–5s) or on-change interface buffer/drop counters (`in-discards`/`out-discards`/queue depth) and correlate with hardware queue watermark telemetry.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is gNMI Streaming Telemetry with OpenConfig replacing SNMP polling in modern 100G/400G networks?',
                  a: 'SNMP uses a pull model with 1–5 minute polling intervals that misses microbursts, consumes significant router CPU during table walks, and relies on inconsistent vendor MIBs. gNMI pushes structured OpenConfig YANG data over persistent TLS/HTTP2 gRPC streams—delivering 1-second granular counters plus instantaneous `ON_CHANGE` alerts for BGP/interface state changes in milliseconds with one unified schema across multi-vendor hardware.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Subscribing to OpenConfig Counters with gNMIc',
                objectives: [
                  'Query and stream live interface and BGP state from a virtual switch using `gnmic`.'
                ],
                steps: [
                  'Enable `management api gnmi` on lab cEOS/IOS-XE/SR-Linux node.',
                  'Run `gnmic -a 10.250.0.10:6030 subscribe --path /interfaces/interface/state/counters` to watch real-time streaming JSON updates.',
                  'Shut down an interface and observe instantaneous `ON_CHANGE` operational-status notification.'
                ]
              },
              references: [
                { label: 'OpenConfig gNMI Specification (GitHub)', url: 'https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md' },
                { label: 'IETF RFC 7011 (IPFIX Protocol)', url: 'https://datatracker.ietf.org/doc/rfc7011/' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'network-automation-iac',
      name: 'Network Automation & Infrastructure as Code',
      icon: '⚙️',
      summary: 'Python automation (Netmiko, Scrapli, NAPALM, Nornir), Ansible Network Collections, NETCONF/RESTCONF/REST APIs, NetBox as Source of Truth, and GitOps CI/CD validation.',
      subcategories: [
        {
          id: 'python-netbox-cicd',
          name: 'Python, Ansible, APIs & NetBox GitOps',
          summary: 'Choosing the right tool from SSH screen-scraping (Netmiko/Scrapli) to model-driven APIs (NETCONF/RESTCONF), Nornir concurrency, NetBox SoT, and Batfish/pyATS CI/CD pipelines.',
          topics: [
            {
              id: 'python-nornir-netbox-cicd',
              title: 'Python (Netmiko, NAPALM, Nornir, Scrapli), Ansible, NETCONF/RESTCONF, NetBox & CI/CD',
              level: 'Senior',
              studyTime: '3h',
              tags: ['Python', 'Netmiko', 'Scrapli', 'NAPALM', 'Nornir', 'Ansible', 'NetBox', 'RESTCONF', 'CI/CD'],
              overview: 'Manual SSH copy-pasting does not scale and causes human outages. Modern 2026–2027 Senior Network Engineers build Infrastructure-as-Code (IaC) pipelines: modeling desired state in NetBox + Git, rendering configs with Jinja2, validating topology/ACLs pre-change in Batfish/Containerlab, deploying atomically via Nornir/Scrapli/Ansible/RESTCONF, and running automated pyATS/pytest post-checks.',
              keyConcepts: [
                {
                  term: 'Netmiko vs Scrapli vs NAPALM vs Nornir',
                  detail: 'Netmiko: battle-tested synchronous SSH CLI library (+ TextFSM/Genie parsing). Scrapli: modern ultra-fast sync/async SSH + NETCONF library with clean transport abstraction. NAPALM: vendor-agnostic API (`get_bgp_neighbors()`, `compare_config()`, `commit_config()`, `rollback()`). Nornir: pure Python multi-threaded automation framework (replaces slow Ansible YAML loops with real Python debugging & speed).'
                },
                {
                  term: 'Ansible Network Collections',
                  detail: 'Declarative YAML playbooks using vendor collections (`cisco.ios`, `arista.eos`, `arubanetworks.aoscx`, `junipernetworks.junos`) over `network_cli`, `httpapi`, or `netconf`—great for standardized compliance/idempotent Day-1/Day-2 tasks.'
                },
                {
                  term: 'CLI Scraping vs NETCONF vs RESTCONF / REST APIs',
                  detail: 'CLI scraping breaks when output formatting changes. NETCONF (RFC 6241, XML over SSH 830) provides transactional candidate datastores, locks, and confirmed-commit rollbacks. RESTCONF (RFC 8040, JSON over HTTPS 443) offers lightweight RESTful YANG operations.'
                },
                {
                  term: 'NetBox as Source of Truth (SoT)',
                  detail: 'Central authoritative database (IPAM, DCIM racks/cables/optics, VLANs, VRFs, ASNs, BGP sessions, device roles) queried via GraphQL/REST API to generate dynamic inventories and Jinja2 configurations—the network reflects NetBox, never the other way around!'
                },
                {
                  term: 'Network CI/CD Pipeline (Pre-Flight + Post-Check)',
                  detail: 'Git PR -> Lint (yamllint/ruff) -> Render configs from NetBox -> Digital Twin validation (Containerlab / Batfish reachability & ACL assertions) -> Canary deploy -> Automated pyATS/Suzieq/pytest post-verification (BGP Established, OSPF Full, zero CRC errors) -> Auto-rollback on failure.'
                }
              ],
              architectureDetails: [
                'Idempotency & Config Drift Detection: Automation must be safe to run 10 times in a row without breaking live sessions. Use `napalm` diffs or declarative YANG `replace` operations, and schedule daily drift-detection jobs comparing running state against Git/NetBox intent.',
                'Secrets Management: Never hardcode TACACS/API passwords in Git! Pull credentials dynamically from HashiCorp Vault, CyberArk, or GitHub/GitLab encrypted OIDC secrets at runtime.'
              ],
              cliConfigs: [
                {
                  title: 'Nornir + Scrapli + NetBox Inventory Pattern (Python)',
                  platform: 'Python 3.11+ / Nornir 3',
                  code: `from nornir import InitNornir
from nornir_scrapli.tasks import send_command, send_configs
from nornir_utils.plugins.functions import print_result

# Inventory dynamically pulled from NetBox via nornir_netbox plugin
nr = InitNornir(config_file="config.yaml")
core_switches = nr.filter(role="core-switch", status="active")

def verify_bgp_and_deploy(task):
    # Pre-check structured state via Genie/TextFSM parser
    pre = task.run(task=send_command, command="show bgp summary")
    parsed = pre.scrapli_response.genie_parse_output()
    # Apply Jinja2-rendered idempotent config
    rendered_cfg = render_from_netbox(task.host)
    task.run(task=send_configs, configs=rendered_cfg)

result = core_switches.run(task=verify_bgp_and_deploy)
print_result(result)`
                },
                {
                  title: 'RESTCONF Operational Query via curl / Python',
                  platform: 'RFC 8040 RESTCONF (HTTPS/JSON)',
                  code: `curl -k -u netops:$NET_PASS \\
  -H "Accept: application/yang-data+json" \\
  https://10.250.0.10/restconf/data/ietf-interfaces:interfaces-state`
                }
              ],
              comparisonTable: {
                title: 'Network Automation Tool & Protocol Selection Matrix',
                headers: ['Tool / Protocol', 'Transport / Format', 'Strength', 'Best Fit'],
                rows: [
                  ['Netmiko / Scrapli', 'SSH CLI (+ async in Scrapli)', 'Works on every legacy & modern OS', 'Quick operational triage & unstructured CLI tasks'],
                  ['NAPALM', 'SSH / eAPI / NETCONF', 'Normalized getters + atomic `compare/commit/rollback`', 'Multi-vendor config push with diff & rollback'],
                  ['Nornir', 'Python multi-threading', '100x faster than Ansible at 500+ devices; real Python', 'Large-scale orchestration & custom NetBox logic'],
                  ['Ansible Collections', 'YAML declarative tasks', 'Low barrier for teams; built-in idempotent modules', 'Standardized Day-1/Day-2 compliance & CI runners'],
                  ['NETCONF / RESTCONF', 'XML (SSH 830) / JSON (HTTPS)', 'Schema-validated YANG models, transactions/locks', 'Vendor-native model-driven IaC & telemetry']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Automation script hangs indefinitely or throws `Pattern not detected` when pushing config over SSH',
                  causes: [
                    'Command outputs a `--More--` pagination prompt or triggers an interactive confirmation (`[confirm]`, `y/n`).',
                    'Hostname prompt changed mid-session (e.g., changing device hostname during Day-0 script breaks prompt regex).'
                  ],
                  resolution: [
                    'Ensure `terminal length 0` is sent automatically by Netmiko/Scrapli, use `expect_string` for interactive prompts, or migrate to NETCONF/RESTCONF where prompts do not exist.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is NetBox paired with Nornir/Ansible considered superior to storing static YAML host_vars in Git?',
                  a: 'Static YAML files rot quickly as racks, IPs, and cables change manually. NetBox serves as a relational, API-driven Source of Truth enforcing IP uniqueness, cable connectivity, and device-role constraints. Nornir or Ansible queries NetBox dynamically at runtime so every generated BGP neighbor, VLAN, and description reflects authoritative reality—and CI/CD pipelines can validate changes against a digital twin before touching production.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Automated Pre-Check / Config Diff / Post-Check Pipeline',
                objectives: [
                  'Build a Nornir + NAPALM script that queries BGP state, proposes an NTP/SNMPv3 diff, applies it, and rolls back if any test fails.'
                ],
                steps: [
                  'Define 2 virtual switches in inventory with NetBox/YAML attributes.',
                  'Run `napalm_get` for `bgp_neighbors` and `facts` as pre-flight.',
                  'Load candidate config via `napalm_configure(dry_run=True)` to inspect exact diff, then apply and re-assert BGP Established count matches pre-flight.'
                ]
              },
              references: [
                { label: 'NetBox Official Documentation', url: 'https://netboxlabs.com/docs/' },
                { label: 'IETF RFC 8040 (RESTCONF Protocol)', url: 'https://datatracker.ietf.org/doc/rfc8040/' },
                { label: 'Nornir Framework Documentation', url: 'https://nornir.readthedocs.io/en/latest/tutorial/index.html' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'cloud-hybrid-connectivity',
      name: 'Cloud & Hybrid Connectivity',
      icon: '☁️',
      summary: 'AWS (VPC, Transit Gateway, Direct Connect, GWLB) and Azure (Virtual WAN, ExpressRoute, Azure Route Server) BGP routing, hybrid SD-WAN/IPsec, and symmetric cloud firewall insertion.',
      subcategories: [
        {
          id: 'aws-azure-hybrid-cloud',
          name: 'AWS, Azure & Hybrid NVA Architecture',
          summary: 'Enterprise multi-region cloud backbones: TGW vs Azure vWAN, Direct Connect vs ExpressRoute BGP mechanics, Route Server, and firewall NVA insertion.',
          topics: [
            {
              id: 'aws-azure-directconnect-expressroute',
              title: 'AWS (VPC, TGW, Direct Connect) & Azure (vWAN, ExpressRoute, Route Server) + Hybrid NVA',
              level: 'Principal',
              studyTime: '3h',
              tags: ['AWS', 'Transit Gateway', 'Direct Connect', 'Azure', 'Virtual WAN', 'ExpressRoute', 'Route Server', 'GWLB'],
              overview: 'Senior Network Engineers are expected to architect end-to-end hybrid paths seamlessly connecting on-prem data centers and SD-WAN branches to AWS and Azure workloads. Mastering Transit Gateway vs Virtual WAN routing propagation, Direct Connect VIFs vs ExpressRoute circuits, BGP AS-path/MED failover, and symmetric NVA firewall insertion separates cloud-fluent architects from legacy box-pushers.',
              keyConcepts: [
                {
                  term: 'AWS VPC, Transit Gateway (TGW) & Direct Connect (DX)',
                  detail: 'VPCs do not transitively peer by default—Transit Gateway acts as a managed regional L3 hub with isolated TGW Route Tables for segmentation (Prod/Dev/Shared/Inspection). Direct Connect connects on-prem via Private VIF (1 VPC), Public VIF (S3/public AWS services), or Transit VIF -> Direct Connect Gateway (DXGW) -> up to multiple regional TGWs.'
                },
                {
                  term: 'Azure Virtual WAN (vWAN), ExpressRoute & Route Server',
                  detail: 'Azure Virtual WAN provides a Microsoft-managed global hub-and-spoke transit mesh linking VNets, ExpressRoute (Private & Microsoft Peering), Site-to-Site IPsec, and User VPN with built-in Routing Intent for centralized firewall inspection. Outside vWAN, **Azure Route Server** acts as a managed BGP Route Reflector inside a hub VNet so third-party SD-WAN/NGFW NVAs dynamically exchange routes with Azure SDN without brittle manual UDRs!'
                },
                {
                  term: 'BGP Over Direct Connect / ExpressRoute & IPsec Backup',
                  detail: 'Always run active/active redundant DX/ExpressRoute circuits across two different carrier POPs (`dxcon-1` & `dxcon-2`, or Dual ExpressRoute Gateways). IMPORTANT: AWS Site-to-Site IPsec VPN over Internet has lower preference or longer AS-path than DX—unless you explicitly engineer BGP AS-Prepend / Local-Pref / Longest-Prefix-Match symmetrically so return traffic doesn’t split across DX and IPsec!'
                },
                {
                  term: 'Cloud Firewall Insertion (GWLB & Symmetric Routing)',
                  detail: 'Inserting stateful Palo Alto/Fortinet NVAs in AWS/Azure breaks if traffic hits Firewall-A outbound and returns through Firewall-B! AWS **Gateway Load Balancer (GWLB)** solves this using GENEVE encapsulation (UDP 6081) with sticky 5-tuple hashing across auto-scaling firewall pools while preserving original client IPs; Azure achieves symmetry via vWAN Secured Hub / Gateway Load Balancer / Active-Passive LB HA Ports.'
                }
              ],
              architectureDetails: [
                'AWS Direct Connect BGP Caveats: Direct Connect enforces BGP TTL=1 (eBGP single-hop on the /30 or /31 VLAN subinterface), supports up to 100–200 routes per Private/Transit VIF (summarize on-prem prefixes! Exceeding the quota resets the BGP session!), and supports BFD (`300ms x 3`) for sub-second failover.',
                'Azure ExpressRoute BGP & Dual-Homing: Every ExpressRoute circuit natively provisions TWO redundant MSEE router peerings (Primary & Secondary) over redundant Q-in-Q/Dot1q VLANs. Beware of overlapping /16s and remember ExpressRoute supports up to 4,000 (standard) or 10,000 (Global Reach/FastPath) routes—again, summarize on-prem CIDRs at your border routers!',
                'No-NAT Cloud Transit Best Practice: Plan a clean global IPAM in NetBox (e.g., `10.100.0.0/16` AWS us-east, `10.110.0.0/16` Azure eastus, `10.0.0.0/16` on-prem) so hybrid BGP routes cleanly end-to-end without overlapping-CIDR NAT nightmares.'
              ],
              cliConfigs: [
                {
                  title: 'On-Prem Border Router eBGP Peering to AWS Direct Connect + Backup IPsec',
                  platform: 'Cisco IOS-XE / FRR Pattern',
                  code: `router bgp 65010
 ! --- Primary: AWS Direct Connect Transit VIF (Active) ---
 neighbor 169.254.10.1 remote-as 64512
 neighbor 169.254.10.1 description AWS-DX-PRIMARY
 neighbor 169.254.10.1 fall-over bfd
 !
 ! --- Secondary: Internet IPsec VPN Backup (Prepend + Lower LP) ---
 neighbor 169.254.250.1 remote-as 64512
 neighbor 169.254.250.1 description AWS-IPSEC-BACKUP
 !
 address-family ipv4 unicast
  neighbor 169.254.10.1 prefix-list ONPREM-SUMMARIES-OUT out
  neighbor 169.254.10.1 route-map DX-IN in
  neighbor 169.254.250.1 route-map IPSEC-BACKUP-IN in
  neighbor 169.254.250.1 route-map IPSEC-BACKUP-OUT out
!
route-map DX-IN permit 10
 set local-preference 200
route-map IPSEC-BACKUP-IN permit 10
 set local-preference 100
route-map IPSEC-BACKUP-OUT permit 10
 set as-path prepend 65010 65010 65010`
                }
              ],
              comparisonTable: {
                title: 'AWS Hybrid Transit vs Azure Hybrid Transit',
                headers: ['Component', 'AWS Equivalent', 'Azure Equivalent', 'Key Operational Note'],
                rows: [
                  ['Managed Cloud Transit Hub', 'AWS Transit Gateway (TGW)', 'Azure Virtual WAN (vWAN Hub)', 'vWAN includes built-in global inter-hub routing & Routing Intent'],
                  ['Dedicated Private Circuit', 'AWS Direct Connect (Transit/Private VIF)', 'Azure ExpressRoute (Private Peering)', 'Both use redundant VLANs + eBGP + optional BFD'],
                  ['Dynamic BGP with NVAs', 'TGW Connect (GRE + BGP)', 'Azure Route Server (BGP RR in Hub VNet)', 'Eliminates static UDR updates when adding spokes'],
                  ['Scalable Firewall Insertion', 'AWS Gateway Load Balancer (GENEVE 6081)', 'Azure vWAN Secured Hub / Azure GWLB', 'Maintains flow symmetry across NVA pools'],
                  ['BGP Route Limit Trap', 'Max 100–200 prefixes on DX VIF', 'Max 4,000 prefixes on ExpressRoute', 'Always summarize on-prem prefixes at border!']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Traffic from on-prem goes out over Direct Connect, hits AWS workload, and gets silently dropped on return or at the firewall',
                  causes: [
                    'Asymmetric routing: On-prem prefers DX outbound (LP 200), while AWS receives identical prefix length over both DX and backup IPsec or second DX POP and picks the opposite path—hitting a different stateful firewall.',
                    'TGW Inspection VPC attachment lacks **Appliance Mode** enabled (causing cross-AZ flow asymmetry!).'
                  ],
                  resolution: [
                    'Enable `Appliance Mode` on the TGW Inspection VPC attachment so TGW pins both directions of a flow to the same Availability Zone.',
                    'Verify BGP AS-Path prepending / AWS Site-to-Site VPN preference (`100` vs DX) and inspect `aws ec2 get-transit-gateway-route-table-associations` / ExpressRoute Effective Routes.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'You insert a pair of active/active Palo Alto firewalls in an AWS Inspection VPC behind a Transit Gateway. Half of all multi-AZ flows drop randomly. What did you miss?',
                  a: 'Two critical things: First, **TGW Appliance Mode** must be enabled on the Inspection VPC attachment—otherwise TGW defaults to keeping traffic in the source AZ on egress and destination AZ on return, sending SYN to Firewall-AZ1 and SYN-ACK to Firewall-AZ2 (asymmetric stateful drop). Second, use AWS Gateway Load Balancer (GWLB) with GENEVE (UDP 6081) so GWLB hashes both directions of a 5-tuple flow consistently to the exact same firewall instance.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What problem does Azure Route Server solve when deploying SD-WAN or NGFW appliances inside an Azure Hub VNet?',
                  a: 'Normally, Azure VNets do not learn dynamic BGP routes from VMs/NVAs, forcing engineers to manually maintain brittle User Defined Routes (UDRs) across dozens of spoke subnets whenever branch prefixes change. Azure Route Server acts as a managed BGP Route Reflector inside the hub VNet: SD-WAN/NGFW NVAs peer via BGP with Route Server, which automatically programs all learned branch routes into the Azure SDN fabric (and ExpressRoute/VPN gateways).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Hybrid Cloud BGP Failover & Summarization Architecture',
                objectives: [
                  'Design an AWS DX + IPsec failover BGP policy and Azure Route Server NVA topology.'
                ],
                steps: [
                  'Summarize 40 branch `/24` subnets into two `/16` aggregates on-prem so DX stays well under its 100-prefix limit.',
                  'Configure Local-Pref 200 on DX inbound and 3x AS-Prepend on IPsec backup outbound.',
                  'Verify symmetric return routing in both primary (DX) and failover (IPsec) states.'
                ]
              },
              references: [
                { label: 'AWS Direct Connect & Transit Gateway Associations', url: 'https://docs.aws.amazon.com/directconnect/latest/UserGuide/direct-connect-transit-gateways.html' },
                { label: 'Azure Virtual WAN Overview & Hub Architecture', url: 'https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about' },
                { label: 'Azure Route Server Overview', url: 'https://learn.microsoft.com/en-us/azure/route-server/overview' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'wireless-rf',
      name: 'Wireless & Wi-Fi 7/8 Architecture',
      icon: '📶',
      summary: 'Complete 802.11 evolution from legacy 802.11 to Wi-Fi 7 (802.11be) and Wi-Fi 8 (802.11bn UHR), MU-MIMO/OFDMA/MLO/BSS Coloring internals, CSMA/CA airtime physics (CCA/NAV/EDCA), and cross-vendor RF CLI tuning.',
      subcategories: [
        {
          id: 'wifi-standards-phy',
          name: 'Wi-Fi Standards Evolution, MU-MIMO, OFDMA & MLO',
          summary: 'Every IEEE 802.11 standard from 1997 to Wi-Fi 7 (802.11be) and Wi-Fi 8 (802.11bn UHR), plus deep PHY/MAC mechanics for MU-MIMO, OFDMA, Beamforming, BSS Coloring, and MLO.',
          topics: [
            {
              id: 'wifi-standards-evolution',
              title: 'All Wi-Fi Standards (802.11 Legacy to Wi-Fi 7 802.11be & Wi-Fi 8 802.11bn UHR)',
              level: 'Principal',
              studyTime: '3h',
              tags: ['802.11', 'Wi-Fi 6E', 'Wi-Fi 7', '802.11be', 'Wi-Fi 8', '802.11bn', 'UHR', 'MLO', 'OFDMA'],
              overview: 'Enterprise wireless interviews test both architectural breadth across 25+ years of IEEE 802.11 amendments and forward-looking fluency in Wi-Fi 7 (802.11be EHT) and Wi-Fi 8 (802.11bn UHR, targeting ~2028 ratification). Understanding why Wi-Fi pivoted from raw peak-rate chasing (Wi-Fi 4–7) to deterministic Ultra High Reliability and Multi-AP coordination (Wi-Fi 8) separates Principal Wireless Architects from basic AP installers.',
              keyConcepts: [
                {
                  term: 'Legacy Foundation: 802.11 (1997), 802.11b (Wi-Fi 1), 802.11a (Wi-Fi 2), 802.11g (Wi-Fi 3)',
                  detail: '802.11-1997 (1–2 Mbps FHSS/DSSS); 802.11b (11 Mbps CCK @ 2.4 GHz, only 3 non-overlapping 20 MHz channels: 1/6/11); 802.11a (54 Mbps OFDM @ 5 GHz, introduced 20 MHz OFDM subcarriers); 802.11g (54 Mbps OFDM @ 2.4 GHz, required backward-compatible CTS-to-Self/RTS protection around 11b clients).'
                },
                {
                  term: 'Wi-Fi 4 (802.11n HT) & Wi-Fi 5 (802.11ac VHT Wave 1 / Wave 2)',
                  detail: '802.11n (2009, 2.4/5 GHz, up to 600 Mbps): introduced MIMO spatial streams (up to 4x4), 40 MHz channel bonding, A-MPDU/A-MSDU frame aggregation, and Block ACK. 802.11ac (5 GHz only): Wave 1 added 80 MHz channels & 256-QAM; Wave 2 added 160 MHz, 4-client Downlink MU-MIMO, up to 8 spatial streams, and standardized Explicit TxBF beamforming.'
                },
                {
                  term: 'Wi-Fi 6 / 6E (802.11ax HE — High Efficiency)',
                  detail: 'Introduced OFDMA (UL+DL Resource Units splitting 20/40/80/160 MHz channels across many simultaneous IoT/voice clients), UL+DL MU-MIMO (up to 8x8), 1024-QAM, 4x longer OFDM symbol duration (12.8 µs) for outdoor/multipath resilience, BSS Coloring (Spatial Reuse OBSS PD), and Target Wake Time (TWT). Wi-Fi 6E extended 802.11ax into 1,200 MHz of clean 6 GHz spectrum (requires WPA3!).'
                },
                {
                  term: 'Wi-Fi 7 (802.11be EHT — Extremely High Throughput)',
                  detail: 'Doubles max channel width to 320 MHz in 6 GHz, scales modulation to 4096-QAM (12 bits/symbol, requires >40 dB SNR!), and adds Multi-Link Operation (MLO: STR simultaneous TX/RX, NSTR, and EMLSR across 2.4/5/6 GHz), Multi-RU allocation, Preamble Puncturing (carving out an interfered 20 MHz subchannel without dropping the whole 160/320 MHz channel!), and Restricted TWT (r-TWT) for low-latency XR/voice.'
                },
                {
                  term: 'Wi-Fi 8 (802.11bn UHR — Ultra High Reliability, Draft Targeting 2028)',
                  detail: 'Shifts focus from peak Gbps ceilings to deterministic tail-latency (-25% P95 latency) and zero-drop roaming in congested enterprise/industrial spaces via Multi-AP Coordination: Coordinated Beamforming (CO-BF, steering nulls toward neighbor AP clients), Coordinated Spatial Reuse (CO-SR, coordinated TX power scaling), CO-TDMA, Non-Primary Channel Access (NPCA, using secondary 20 MHz channels when primary 20 MHz is busy), Dynamic Subband Operation (DSO), Distributed-Tone RUs (dRU), and Seamless Roaming.'
                },
                {
                  term: 'Essential Functional Amendments (k/r/v/w/u/mc/az/ah/ad/ay)',
                  detail: '802.11k (Neighbor Reports), 802.11r (Fast BSS Transition), 802.11v (BSS Transition Management), 802.11w (Protected Management Frames PMF—mandatory on 6 GHz/WPA3), 802.11u (Hotspot 2.0/Passpoint), 802.11mc/az (Fine Timing Measurement FTM indoor positioning down to <1m), 802.11ah (Wi-Fi HaLow sub-1GHz IoT), 802.11ad/ay (60 GHz WiGig multi-Gbps PtP/backhaul).'
                }
              ],
              architectureDetails: [
                'Why Wi-Fi 8 (802.11bn) Abandons 640 MHz / 16384-QAM: Physics limits indoor SNR around 35–42 dB, making 4096-QAM already rare beyond 3–5 meters from an AP, and 6 GHz spectrum only fits three 320 MHz channels in the US (even fewer in ETSI 480 MHz 6 GHz!). Thus 802.11bn keeps 320 MHz / 4096-QAM / 8 spatial streams and instead unlocks massive real-world throughput via Multi-AP coordination (CO-BF/CO-SR) and breaking the primary-20-MHz bottleneck (NPCA).',
                'Enterprise Channel Width Reality: Even though Wi-Fi 7 supports 320 MHz, dense multi-floor enterprise offices still deploy 20 MHz on 5 GHz (or 40 MHz max in low-density) and 40/80 MHz on 6 GHz—reserving 160/320 MHz for labs, auditoriums, or sparse high-throughput zones to prevent Co-Channel Interference (CCI).',
                '6 GHz Regulatory Modes (LPI vs Standard Power AFC): Low Power Indoor (LPI) requires no AFC database (indoor integrated antennas only, lower PSD); Standard Power (SP) enables outdoor and high-EIRP enterprise APs by querying an Automated Frequency Coordination (AFC) cloud database every 24h to protect 6 GHz microwave incumbents.'
              ],
              cliConfigs: [
                {
                  title: 'Enabling 802.11be (Wi-Fi 7) MLO, Preamble Puncturing & 6 GHz Profile (Cisco Catalyst 9800)',
                  platform: 'Cisco IOS-XE (Catalyst 9800)',
                  code: `wireless profile dot11be CORP-WIFI7-PROF
 mlo-group 5ghz
 mlo-group 6ghz
!
ap dot11 5ghz dot11be
ap dot11 6ghz dot11be
!
wlan CORP-ENT-SSID 10 CORP-ENT-SSID
 security wpa wpa3
 security wpa akm dot1x
 security pmf mandatory
 dot11be-profile CORP-WIFI7-PROF
 no shutdown
!
show wireless profile dot11be detailed
show ap dot11 6ghz summary`
                }
              ],
              comparisonTable: {
                title: 'Complete Wi-Fi Standards Comparison (Legacy 802.11 through Wi-Fi 8 802.11bn)',
                headers: ['Generation / IEEE', 'Bands', 'Channel Widths', 'Max Modulation', 'Max Streams', 'Breakthrough PHY / MAC Innovations'],
                rows: [
                  ['Legacy (802.11-1997)', '2.4 GHz', '20/22 MHz', 'DBPSK/DQPSK', '1x1', '2 Mbps DSSS/FHSS foundation'],
                  ['Wi-Fi 1 (802.11b)', '2.4 GHz', '22 MHz', 'CCK', '1x1', '11 Mbps DSSS/CCK (Ch 1/6/11)'],
                  ['Wi-Fi 2 (802.11a)', '5 GHz', '20 MHz', '64-QAM', '1x1', '54 Mbps OFDM in 5 GHz UNII'],
                  ['Wi-Fi 3 (802.11g)', '2.4 GHz', '20 MHz', '64-QAM', '1x1', '54 Mbps OFDM + 11b CTS protection'],
                  ['Wi-Fi 4 (802.11n HT)', '2.4 / 5 GHz', '20, 40 MHz', '64-QAM', '4x4 MIMO', 'Spatial streams, A-MPDU/A-MSDU, Block ACK'],
                  ['Wi-Fi 5 (802.11ac VHT)', '5 GHz', '20–160 MHz', '256-QAM', '8x8 (W2)', 'DL MU-MIMO (4 users), Explicit TxBF'],
                  ['Wi-Fi 6 / 6E (802.11ax HE)', '2.4 / 5 / 6 GHz', '20–160 MHz', '1024-QAM', '8x8', 'UL+DL OFDMA, UL+DL MU-MIMO, BSS Color, TWT, 6 GHz'],
                  ['Wi-Fi 7 (802.11be EHT)', '2.4 / 5 / 6 GHz', 'Up to 320 MHz', '4096-QAM', '16x16 (std)/8x8', 'MLO (STR/EMLSR), Multi-RU, Preamble Puncturing, r-TWT'],
                  ['Wi-Fi 8 (802.11bn UHR)', '2.4 / 5 / 6 GHz', 'Up to 320 MHz', '4096-QAM', '8x8 (UHR)', 'CO-BF, CO-SR, CO-TDMA, NPCA, DSO, dRU, Seamless Roaming']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Wi-Fi 6E / Wi-Fi 7 laptops see and connect on 5 GHz, but refuse to associate to the 6 GHz radio on the exact same SSID',
                  causes: [
                    '6 GHz security mandates WPA3-Personal (SAE), WPA3-Enterprise, or OWE with Protected Management Frames (`802.11w` PMF mandatory)—legacy WPA2/PSK or optional PMF disables 6 GHz advertisement.',
                    'Client misses Reduced Neighbor Report (RNR) Out-of-Band discovery on 2.4/5 GHz or lacks updated 6 GHz regulatory country driver.'
                  ],
                  resolution: [
                    'Verify `security wpa wpa3` and `security pmf mandatory` on the 6 GHz WLAN profile.',
                    'Confirm 2.4/5 GHz beacons advertise RNR IE pointing to 6 GHz PSC (Preferred Scanning Channels: 5, 21, 37, 53...).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Wi-Fi 7 Preamble Puncturing save throughput in congested 5 GHz or 6 GHz deployments, and how does Wi-Fi 8 NPCA take it further?',
                  a: 'In Wi-Fi 5/6, if a bonded 160 MHz channel encounters narrowband radar or interference on a single non-primary 20 MHz subchannel, the AP must drop down to 80 or 40 MHz—wasting clean spectrum above the interference. Wi-Fi 7 Preamble Puncturing notches out just the dirty 20/40 MHz slice and bonds the remaining clean RUs together. Wi-Fi 8 (802.11bn) adds NPCA (Non-Primary Channel Access), allowing radios to initiate channel access on clean secondary 20 MHz channels even when the primary 20 MHz channel itself is busy with OBSS traffic.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why does Wi-Fi 8 (802.11bn UHR) focus on Multi-AP Coordination (CO-BF, CO-SR) instead of wider channels than 320 MHz?',
                  a: 'In dense enterprise campuses, single-AP peak PHY rates (e.g., 4096-QAM at 320 MHz) are rarely usable beyond a few meters and suffer from overlapping BSS contention. Wi-Fi 8 coordinates neighboring APs directly: CO-BF nulls interference toward neighbor clients while beamforming to its own, and CO-SR dynamically adjusts TX power so adjacent APs transmit simultaneously without collisions—dramatically improving P95 latency and aggregate cell capacity.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Wi-Fi 6E/7 Spectrum & RNR Discovery Verification',
                objectives: [
                  'Verify 6 GHz WPA3 + PMF enforcement, PSC channel plan, and Wi-Fi 7 MLO capability advertisements.'
                ],
                steps: [
                  'Configure a dual-band/tri-band enterprise SSID with WPA3-Enterprise + PMF mandatory.',
                  'Capture 5 GHz beacon frames in Wireshark and inspect the Reduced Neighbor Report (RNR) and EHT Capabilities / Multi-Link IEs.',
                  'Verify client association on 6 GHz and confirm 320 MHz (or 80 MHz enterprise) channel bonding + MLO link pairing.'
                ]
              },
              references: [
                { label: 'Wi-Fi Alliance — Wi-Fi 7 & Wi-Fi 6E Technical Overviews', url: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7' },
                { label: 'IEEE 802.11 Working Group Project Timelines (802.11be / 802.11bn)', url: 'https://www.ieee802.org/11/Reports/802.11_Timelines.htm' }
              ]
            },
            {
              id: 'mu-mimo-ofdma-mlo',
              title: 'MU-MIMO, OFDMA, Beamforming, BSS Coloring & MLO Deep Dive',
              level: 'Principal',
              studyTime: '2.5h',
              tags: ['MU-MIMO', 'OFDMA', 'Beamforming', 'BSS Coloring', 'OBSS PD', 'MLO', 'STR', 'EMLSR'],
              overview: 'Marketing datasheets hype MU-MIMO and 4096-QAM, yet experienced wireless architects routinely DISABLE Downlink MU-MIMO on dense 5 GHz enterprise floors while keeping OFDMA, Explicit Beamforming, BSS Coloring, and Wi-Fi 7 MLO enabled. Understanding the exact sounding overhead, spatial correlation physics, and trigger-frame mechanics behind each technology explains why.',
              keyConcepts: [
                {
                  term: 'SU-MIMO vs DL MU-MIMO vs UL+DL MU-MIMO',
                  detail: 'SU-MIMO sends all spatial streams to ONE client per TXOP (e.g., 2x2 laptop). MU-MIMO splits an AP’s antenna array (4x4 or 8x8) to transmit simultaneously to multiple spatially separated clients on the SAME frequency channel (802.11ac = DL only up to 4 clients; 802.11ax/be = UL+DL up to 8 clients).'
                },
                {
                  term: 'Channel Sounding Overhead (NDPA -> NDP -> Compressed Beamforming Report)',
                  detail: 'Both Explicit TxBF and MU-MIMO require the AP to send an NDPA (Null Data Packet Announcement) + NDP, then wait for every target client to transmit a massive Compressed Beamforming Report matrix back—burning pure airtime! For moving/roaming clients or tiny packets, sounding overhead can consume MORE airtime than MU-MIMO saves.'
                },
                {
                  term: 'OFDMA (UL/DL Resource Units)',
                  detail: 'Instead of giving the entire 20/40/80 MHz channel to one 100-byte VoIP/IoT packet (wasting 95% of preamble/airtime overhead), OFDMA subdivides the channel into Resource Units (26-tone, 52-tone, 106-tone, etc.) and serves up to 9 clients (20 MHz) or 37 clients (80 MHz) in ONE simultaneous PPDU via AP Trigger Frames!'
                },
                {
                  term: 'BSS Coloring & Spatial Reuse (OBSS PD)',
                  detail: '802.11ax embeds a 6-bit BSS Color (1–63) inside the HE PHY preamble. When an AP hears a frame from a neighboring co-channel AP with a DIFFERENT BSS Color below the OBSS PD threshold (e.g., -72 dBm instead of -82 dBm) and scales down its own TX power proportionally, it can transmit concurrently instead of deferring!'
                },
                {
                  term: 'Wi-Fi 7 Multi-Link Operation (MLO: STR vs NSTR vs EMLSR)',
                  detail: 'MLO binds multiple bands (e.g., 5 GHz + 6 GHz) under a single MLD MAC address. STR (Simultaneous Transmit & Receive) allows true concurrent TX/RX across bands (APs and dual-radio laptops); NSTR prevents self-interference if bands are too close; EMLSR (Enhanced Multi-Link Single Radio, common on smartphones) listens on both 5/6 GHz simultaneously and dynamically switches its full radio chain to whichever band becomes clear first!'
                }
              ],
              architectureDetails: [
                'Why Senior Engineers Disable MU-MIMO on Dense 5 GHz Offices: MU-MIMO ONLY excels when: (1) AP has >= 4x4/8x8 radios, (2) clients are stationary with >25 dB SNR, (3) clients are physically separated by large azimuth angles (otherwise spatial streams interfere!), and (4) payloads are large (video streams). In real offices with moving laptops sending small bursts, MU-MIMO sounding overhead + low-SNR grouping actually DEGRADES airtime efficiency compared to pure SU-MIMO + OFDMA!',
                'OFDMA Sweet Spot vs Large-Packet Tradeoff: OFDMA shines for high client counts sending small/medium packets (VoIP, Teams/Zoom audio, barcode scanners, IoT) where contention/backoff overhead dominates. For a single client doing a 10 GB SMB file transfer, SU-MIMO using all 242/996 tones is fastest.'
              ],
              cliConfigs: [
                {
                  title: 'Enterprise OFDMA + BSS Coloring Tuning (Disabling MU-MIMO on Dense 5 GHz)',
                  platform: 'HPE Aruba AOS-8 / AOS-10 Concept',
                  code: `wlan he-ssid-profile CORP-HE-PROF
 he-enable
 he-mu-ofdma
 he-ul-mu-ofdma
 no he-mu-mimo
 no he-ul-mu-mimo
!
rf dot11a-radio-profile CORP-5GHZ-RF
 bss-color 14
 he-spatial-reuse`
                }
              ],
              comparisonTable: {
                title: 'OFDMA vs MU-MIMO vs MLO Operational Tradeoffs',
                headers: ['Technology', 'Resource Sliced', 'Best Workload Profile', 'Key Limitation / Overhead'],
                rows: [
                  ['OFDMA (802.11ax/be)', 'Frequency (subcarriers / RUs)', 'High density, small packets (VoIP, IoT, Telemetry)', 'Needs AP UL Trigger scheduling; minor gain for 1 bulk client'],
                  ['MU-MIMO (802.11ac/ax/be)', 'Space (beamformed antenna streams)', 'Stationary, high-SNR, large-packet clients spread around AP', 'Heavy NDPA/NDP sounding airtime; fails if clients cluster or move'],
                  ['BSS Coloring (OBSS PD)', 'Co-channel contention threshold', 'High-density multi-floor offices with unavoidable CCI', 'Requires client/AP Spatial Reuse support + TX power backoff'],
                  ['MLO (802.11be Wi-Fi 7)', 'Multiple RF bands under 1 MLD MAC', 'Ultra-low-latency XR/voice & seamless band failover', 'EMLSR phones cannot do full STR aggregation; needs 6 GHz + 5 GHz']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'AP Airtime Utilization spikes >75% with only 15 clients when MU-MIMO is enabled on 5 GHz',
                  causes: [
                    'Excessive NDPA/NDP channel sounding frames sent continuously to roaming/sleepy mobile clients.',
                    'Low-SNR clients grouped into MU-MIMO transmissions dropping down to low MCS rates and retransmitting.'
                  ],
                  resolution: [
                    'Inspect management/control frame airtime breakdown (Wireshark / Mist / Central RF stats) for NDPA/Beamforming Report percentage.',
                    'Disable `dl-mu-mimo` / `ul-mu-mimo` on dense 5 GHz profiles while keeping OFDMA and BSS Coloring active.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When would you choose OFDMA vs MU-MIMO, and why do many enterprise wireless engineers disable MU-MIMO on 5 GHz?',
                  a: 'OFDMA divides frequency into small Resource Units so one transmission serves dozens of low-bandwidth/VoIP/IoT devices simultaneously with minimal overhead—dramatically cutting contention latency. MU-MIMO divides spatial antenna beams, which requires constant NDPA/NDP channel sounding feedback from every client, high SNR, and wide physical angular separation. In real offices with moving laptops and small packets, MU-MIMO sounding overhead frequently consumes more airtime than it saves, so disabling MU-MIMO while keeping OFDMA + BSS Coloring produces higher real-world throughput.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Airtime Sounding & OFDMA Frame Capture Analysis',
                objectives: [
                  'Compare management/control airtime with MU-MIMO enabled vs disabled on a multi-client WLAN.'
                ],
                steps: [
                  'Capture monitor-mode wireless frames on an 802.11ax/be channel with 10 active clients.',
                  'Filter in Wireshark for `wlan.fc.type_subtype == 0x15` (VHT/HE NDPA) and Trigger frames (`0x12`).',
                  'Measure airtime share of sounding frames before and after disabling MU-MIMO.'
                ]
              },
              references: [
                { label: 'IEEE 802.11ax High-Efficiency WLAN Standard Overview', url: 'https://standards.ieee.org/ieee/802.11ax/7180/' }
              ]
            }
          ]
        },
        {
          id: 'wifi-csmaca-vendor-tuning',
          name: 'CSMA/CA Airtime Physics & Cross-Vendor CLI Tuning',
          summary: 'Why Wi-Fi uses CSMA/CA instead of CSMA/CD, CCA-SD/CCA-ED/NAV/RTS-CTS mechanics, WMM EDCA queues, Hidden/Exposed Nodes, and Cisco/Aruba/FortiAP/Mist/XIQ CLI tuning.',
          topics: [
            {
              id: 'csmaca-vs-csmacd',
              title: 'Why Wi-Fi Uses CSMA/CA (Not CSMA/CD): CCA, NAV, EDCA & Hidden Node Mitigation',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['CSMA/CA', 'CSMA/CD', 'CCA', 'NAV', 'EDCA', 'WMM', 'RTS/CTS', 'Hidden Node'],
              overview: 'Ethernet historically used CSMA/CD (Collision Detection) on half-duplex coax/hubs—so why can’t Wi-Fi simply listen for collisions while transmitting? Understanding half-duplex RF self-interference, Physical vs Virtual Carrier Sense (CCA-SD/CCA-ED/NAV), WMM EDCA QoS contention, and Hidden/Exposed Node failures is the bedrock of enterprise RF troubleshooting.',
              keyConcepts: [
                {
                  term: 'Why CSMA/CD Fails on RF (Self-Interference & Capture Effect)',
                  detail: 'A Wi-Fi radio is half-duplex: its own TX signal leaves the antenna at ~+15 to +20 dBm (milliwatts), completely deafening its own RX front-end trying to hear a distant client at -70 dBm (picowatts)—a billion-fold power difference! Furthermore, two clients on opposite sides of an AP may not hear each other at all (Hidden Node), making collision detection impossible. Thus Wi-Fi MUST avoid collisions BEFORE transmitting (CSMA/CA).'
                },
                {
                  term: 'Physical Carrier Sense: CCA-SD (-82 dBm) vs CCA-ED (-62 dBm)',
                  detail: 'Clear Channel Assessment has two thresholds per 20 MHz primary channel: CCA-SD (Signal Detect, -82 dBm) triggers when a valid 802.11 preamble is decoded (defer for the exact PPDU duration); CCA-ED (Energy Detect, -62 dBm, 20 dB higher!) triggers for ANY non-Wi-Fi RF energy (microwave, Bluetooth, radar, corrupted Wi-Fi).'
                },
                {
                  term: 'Virtual Carrier Sense: NAV & RTS/CTS (Hidden Node Fix)',
                  detail: 'Every 802.11 MAC header carries a `Duration/ID` field updating every listening station’s Network Allocation Vector (NAV) countdown timer—deferring channel access even if RF energy fades. For Hidden Nodes (Client A and Client B can’t hear each other, only the AP), `RTS/CTS` reserves the medium: Client A sends RTS -> AP broadcasts CTS heard by BOTH A and B (setting B’s NAV), preventing collision! (`CTS-to-Self` is lighter for 11g/n protection but doesn’t solve hidden nodes).'
                },
                {
                  term: 'Interframe Spaces: SIFS, PIFS, DIFS & AIFS',
                  detail: 'SIFS (16 µs in 5GHz) = shortest wait for ACKs/CTS/BlockACK; PIFS (SIFS + 1 slot = 25 µs); DIFS (SIFS + 2 slots = 34 µs) legacy data; AIFS (Arbitration IFS) replaces DIFS in WMM/EDCA to give Voice/Video shorter waits than Best Effort/Background.'
                },
                {
                  term: 'EDCA 4 WMM Access Categories (AC_VO, AC_VI, AC_BE, AC_BK)',
                  detail: 'EDCA enforces statistical QoS priority via `AIFSN`, `CWmin`/`CWmax` random backoff contention windows, and `TXOP` burst limits: `AC_VO` (Voice: AIFSN 2, CW 3–7, TXOP 1.5ms), `AC_VI` (Video: AIFSN 2, CW 7–15, TXOP 3ms), `AC_BE` (Best Effort: AIFSN 3, CW 15–1023), `AC_BK` (Background: AIFSN 7, CW 15–1023). In 802.11ax/be, `MU-EDCA` forces OFDMA clients to back off briefly after an UL trigger so AP scheduling stays in control.'
                }
              ],
              architectureDetails: [
                'Hidden Node vs Exposed Node: Hidden Node = two stations transmit simultaneously to the same AP because they can’t hear each other (high L2 retries despite strong RSSI; fixed by lowering `rts-threshold`, increasing AP density, or disabling ultra-low data rates). Exposed Node = Station A hears Neighbor-AP’s client B transmitting to Neighbor-AP and needlessly defers even though A->AP1 wouldn’t collide at AP1 (mitigated by BSS Coloring OBSS PD and Rx-SOP tuning).',
                'Rx-SOP (Receiver Start-of-Packet) Caution: Raising Rx-SOP (e.g., from default -82 dBm up to -76 dBm) tells an AP to ignore distant weak preambles so it can transmit sooner in stadiums/dense halls—HOWEVER, setting Rx-SOP too aggressively (e.g., -70 dBm) creates artificial Hidden Nodes because the AP ignores valid edge clients trying to reach it!'
              ],
              cliConfigs: [
                {
                  title: 'Detecting CSMA/CA Retries & Hidden Nodes via Wireshark Filter',
                  platform: 'Wireshark (Monitor Mode Capture)',
                  code: `# Show all retransmitted data frames (high ratio > 15% = CCI or Hidden Nodes)
wlan.fc.type == 2 && wlan.fc.retry == 1

# Inspect RTS / CTS handshake overhead
wlan.fc.type_subtype == 0x1b || wlan.fc.type_subtype == 0x1c

# Inspect WMM QoS TID / Access Category priorities
wlan.qos.tid == 6 || wlan.qos.tid == 5`
                }
              ],
              comparisonTable: {
                title: 'CSMA/CD (Legacy Ethernet) vs CSMA/CA (IEEE 802.11 Wi-Fi)',
                headers: ['Mechanism', 'CSMA/CD (802.3 Half-Duplex)', 'CSMA/CA (802.11 Wi-Fi)'],
                rows: [
                  ['Medium', 'Bounded copper/coax wire', 'Unbounded shared RF airspace'],
                  ['Can TX & Listen Simultaneously?', 'Yes (voltage comparator)', 'No (TX +20 dBm deafens RX -80 dBm)'],
                  ['Collision Handling', 'Detect collision -> Jam signal -> Backoff', 'Avoid collision BEFORE TX via CCA + NAV + Backoff'],
                  ['Hidden Node Vulnerability', 'None (all taps hear voltage)', 'High (mitigated via RTS/CTS & cell sizing)'],
                  ['QoS Contention', 'None (equal backoff)', 'EDCA WMM 4 queues (AIFSN, CWmin/max, TXOP)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Clients report -58 dBm RSSI (excellent signal), low channel utilization (30%), yet experience 25%+ frame retries and choppy Teams calls',
                  causes: [
                    'Classic Hidden Node problem: clients on opposite ends of a concrete/glass hallway cannot hear each other’s transmissions at CCA-SD (-82 dBm) and collide at the AP.',
                    'Legacy low data rates (1–11 Mbps) enabled, stretching cell edges and management frame airtime.'
                  ],
                  resolution: [
                    'Set `rts-threshold` (e.g., 500–1024 bytes) on the SSID/radio profile to verify if RTS/CTS drops retries.',
                    'Disable 802.11b rates (set minimum basic rate 12/24 Mbps on 5 GHz) and improve AP placement/line-of-sight.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can’t Wi-Fi use CSMA/CD like legacy Ethernet, and how do CCA-SD, CCA-ED, and NAV work together to prevent collisions?',
                  a: 'A Wi-Fi transceiver cannot listen for incoming -75 dBm frames while simultaneously transmitting at +18 dBm because its own transmitter saturates its receiver (self-interference), and hidden nodes cannot hear each other over RF barriers. Instead, Wi-Fi uses CSMA/CA: before transmitting, a radio performs Physical Carrier Sense using CCA-SD (-82 dBm for valid 802.11 preambles) and CCA-ED (-62 dBm for non-Wi-Fi RF energy), plus Virtual Carrier Sense by checking the NAV countdown timer populated from Duration/ID fields in neighboring headers and RTS/CTS frames. Only when both CCA and NAV are idle does it count down its random EDCA backoff slot.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'EDCA Contention & RTS/CTS Hidden Node Mitigation Lab',
                objectives: [
                  'Inspect WMM EDCA parameters and verify RTS/CTS frame exchange in Wireshark.'
                ],
                steps: [
                  'Capture beacon frames and expand `Vendor Specific: Microsoft WMM/WME Parameter Element` to verify `AC_VO`, `AC_VI`, `AC_BE`, `AC_BK` AIFSN and ECWmin/ECWmax values.',
                  'Lower `rts-threshold` to 256 bytes on a test SSID, run an iperf3 TCP flow, and observe `RTS` -> `CTS` -> `Data` -> `ACK` sequence in Wireshark.'
                ]
              },
              references: [
                { label: 'IEEE 802.11 MAC Architecture (CSMA/CA & EDCA)', url: 'https://standards.ieee.org/ieee/802.11/11484/' }
              ]
            },
            {
              id: 'wifi-csmaca-vendor-config',
              title: 'Practical Wi-Fi Standards, MU-MIMO & CSMA/CA Configuration Across Vendors',
              level: 'Senior',
              studyTime: '2.5h',
              tags: ['Cisco 9800', 'Aruba AOS-10', 'FortiAP', 'Juniper Mist', 'ExtremeCloud IQ', 'Rx-SOP', 'EDCA'],
              overview: 'Knowing wireless theory is only half the interview—Senior Network Engineers must translate OFDMA, MU-MIMO, BSS Coloring, Rx-SOP, RTS/CTS thresholds, and EDCA parameters into exact vendor configurations and live verification commands across Cisco Catalyst 9800, HPE Aruba AOS-8/AOS-10, Fortinet FortiAP, Juniper Mist, and ExtremeCloud IQ.',
              keyConcepts: [
                {
                  term: 'Cisco Catalyst 9800 (IOS-XE Wireless)',
                  detail: 'Uses modular Tag-and-Profile architecture (`Policy Tag` + `Site Tag` + `RF Tag`). Wi-Fi 7 uses `wireless profile dot11be` + `mlo-group`; OFDMA/MU-MIMO toggles live under `dot11be`/`dot11ax`; Rx-SOP lives in `ap dot11 5ghz rf-profile`; EDCA lives under `ap dot11 <band> edca-parameters`.'
                },
                {
                  term: 'HPE Aruba AOS-8 & AOS-10 (Central)',
                  detail: 'Uses hierarchical profiles: `wlan he-ssid-profile` controls OFDMA/MU-MIMO/TWT (`he-mu-ofdma`, `he-mu-mimo`); `rf dot11a-radio-profile` sets `bss-color`, `rx-sensitivity-threshold`, and `channel-reuse-mode`; `wlan ssid-profile` sets `rts-threshold`; `wlan edca-parameters-profile` tunes WMM queues.'
                },
                {
                  term: 'Fortinet FortiAP (FortiOS Integrated Controller)',
                  detail: 'Managed via `config wireless-controller wtp-profile` (per-radio `radio-1`/`radio-2`/`radio-3` for 6 GHz `set band 802.11be-6G`, `set channel-bonding 320MHz`, `channel-bonding-ext`) and `config wireless-controller vap` (`rts-threshold`, `mu-mimo`, `ofdma`).'
                },
                {
                  term: 'Juniper Mist AI & ExtremeCloud IQ (XIQ)',
                  detail: 'Cloud-native intent-driven templates: Mist `RF Templates` + `WLAN Templates` manage RRM, 6 GHz 802.11be/MLO, WMM QoS, and dynamic Band/Airtime SLEs (`dPCAP` automated captures); XIQ `Radio Profiles` & `SSID QoS Profiles` tune 802.11be/ax, MU-MIMO, OFDMA, BSS Coloring, and EDCA across AP4000/AP5010/AP5020.'
                }
              ],
              architectureDetails: [
                'Safe Rollout Rule for RF/CSMA-CA Tuning: Never change `rx-sop` / `rx-sensitivity-threshold`, `rts-threshold`, or `edca-parameters` globally across an entire campus at once! Clone the RF Profile, apply it to a single Site/RF Tag covering 1 test floor, monitor retry rates, P95 latency, and client RSSI distribution for 48 hours, then promote.',
                'Verifying Client Capabilities vs AP Capabilities: Even with Wi-Fi 7 MLO and OFDMA enabled on the AP, inspect association frames/CLI (`show wireless client mac <mac> detail` or `show ap association`) to verify whether corporate laptops actually negotiated `HE`/`EHT` capabilities or fell back to `VHT`/`HT` due to missing PMF or old Wi-Fi drivers.'
              ],
              cliConfigs: [
                {
                  title: 'Cisco Catalyst 9800: Wi-Fi 7, OFDMA/MU-MIMO, Rx-SOP & EDCA Tuning',
                  platform: 'Cisco IOS-XE (Catalyst 9800)',
                  code: `! --- 1. Wi-Fi 7 (802.11be) MLO & OFDMA/MU-MIMO ---
wireless profile dot11be ENT-BE-PROF
 mlo-group 5ghz
 mlo-group 6ghz
!
dot11be downlink-ofdma
dot11be uplink-ofdma
no dot11be downlink-mumimo
no dot11be uplink-mumimo
!
! --- 2. RF Profile Rx-SOP & Band Tuning ---
ap dot11 5ghz rf-profile DENSE-OFFICE-5G
 rx-sop threshold custom -80
 no shutdown
!
! --- 3. EDCA & RTS Threshold ---
ap dot11 5ghz edca-parameters optimized-video-voice
ap dot11 5ghz rts-threshold 2347
!
! --- Verification ---
show wireless profile dot11be summary
show ap dot11 5ghz network
show wireless client mac-address aaaa.bbbb.cccc detail`
                },
                {
                  title: 'HPE Aruba AOS-8 / AOS-10: HE/EHT, BSS Color, Rx-Sensitivity & EDCA',
                  platform: 'HPE Aruba AOS-8 / AOS-10 CLI',
                  code: `wlan he-ssid-profile CORP-HE-PROF
 he-enable
 he-mu-ofdma
 he-ul-mu-ofdma
 no he-mu-mimo
 no he-ul-mu-mimo
!
rf dot11a-radio-profile CORP-5G-RF
 bss-color 12
 rx-sensitivity-threshold -80
!
wlan ssid-profile CORP-SSID-PROF
 rts-threshold 2347
 he-ssid-profile CORP-HE-PROF
!
wlan edca-parameters-profile station CORP-EDCA-STA
!
show ap debug radio-stats ap-name AP-FL2-01 radio 0
show ap he-info ap-name AP-FL2-01`
                },
                {
                  title: 'Fortinet FortiAP (FortiOS 7.6): 6 GHz 802.11be 320 MHz & RTS Tuning',
                  platform: 'Fortinet FortiOS CLI',
                  code: `config wireless-controller wtp-profile
 edit "FAP441K-ENT-WIFI7"
  config radio-2
   set band 802.11ax,n,a
   set channel-bonding 20MHz
   set bss-color-mode auto
  end
  config radio-3
   set band 802.11be-6G
   set channel-bonding 320MHz
   set channel-bonding-ext 320MHz-1
   set vap-all manual
   set vaps "CORP-WIFI7"
  end
 next
end
!
config wireless-controller vap
 edit "CORP-WIFI7"
  set mu-mimo disable
  set rts-threshold 2347
 next
end
!
diagnose wireless-controller wlac -d sta`
                }
              ],
              comparisonTable: {
                title: 'Cross-Vendor Wireless RF & CSMA/CA Parameter Mapping',
                headers: ['Feature', 'Cisco Catalyst 9800', 'HPE Aruba AOS-8/10', 'FortiAP (FortiOS)', 'Juniper Mist / Extreme XIQ'],
                rows: [
                  ['Wi-Fi 7 (802.11be) Toggle', '`wireless profile dot11be` / `ap dot11 <band> dot11be`', 'AOS-10 EHT / AP-700 profile', '`set band 802.11be-6G`', 'WLAN/Radio Template -> EHT / MLO'],
                  ['OFDMA / MU-MIMO', '`dot11be downlink-ofdma` / `downlink-mumimo`', '`wlan he-ssid-profile` (`he-mu-ofdma` / `he-mu-mimo`)', '`vap` `set mu-mimo` / `ofdma`', 'SSID/Radio Profile toggles'],
                  ['CCA / Rx-SOP Tuning', '`rf-profile` `rx-sop threshold custom`', '`rf dot11a-radio-profile` `rx-sensitivity-threshold`', '`wtp-profile` `rx-sop` / radio sensitivity', 'Mist RRM / XIQ Radio Sensitivity'],
                  ['BSS Coloring', 'Global / `ap dot11` BSS Color automatic RRM', '`rf dot11a-radio-profile bss-color`', '`set bss-color-mode auto|static`', 'Automated RRM BSS Color assignment'],
                  ['EDCA & RTS Threshold', '`edca-parameters` / `rts-threshold`', '`wlan edca-parameters-profile` / `rts-threshold`', '`vap` `set rts-threshold` / WMM QoS', 'WLAN QoS / WMM EDCA template']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'After raising Rx-SOP threshold to -72 dBm in a dense auditorium, nearby laptops stay connected while clients 12 meters away lose uplink connectivity',
                  causes: [
                    'Aggressive Rx-SOP caused APs to drop preambles from legitimate clients arriving at -74 dBm, creating asymmetric one-way deafness and massive client retries.'
                  ],
                  resolution: [
                    'Relax Rx-SOP back to `-80` or `-82 dBm` (or `low`/`disable`), and rely on BSS Coloring + 20/40 MHz channel reuse + min-RSSI roaming thresholds instead.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Walk through how you safely tune Rx-SOP, RTS/CTS, and MU-MIMO/OFDMA on a Cisco Catalyst 9800 or Aruba controller without breaking edge clients.',
                  a: 'Start with a single-floor test RF profile rather than global defaults. Keep OFDMA and BSS Coloring enabled for multi-client efficiency, and disable Downlink/Uplink MU-MIMO on dense 5 GHz offices if sounding airtime is high. Leave RTS threshold at default (2347) unless packet captures confirm true hidden-node collisions (high retries with clean RSSI), in which case test 500–1024 bytes. Finally, treat Rx-SOP as a surgical tool for stadiums/arenas: never push it above ~ -78/-80 dBm without measuring client RSSI percentiles, or the AP will deafen itself to legitimate far-edge clients.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Cross-Vendor RF Profile & Client Capability Audit',
                objectives: [
                  'Translate a single enterprise RF standard (OFDMA on, MU-MIMO off on 5G, BSS Coloring on, WPA3+PMF on 6G) into Cisco 9800, Aruba, and FortiAP configurations.'
                ],
                steps: [
                  'Draft the Cisco 9800 `rf-profile` + `dot11be` profile and verify `show wireless profile dot11be summary`.',
                  'Draft the equivalent Aruba `he-ssid-profile` + `rf dot11a-radio-profile` and FortiOS `wtp-profile`.',
                  'Inspect client association details to confirm clients associate with HE/EHT + PMF + WMM EDCA active.'
                ]
              },
              references: [
                { label: 'Cisco Catalyst 9800 Wi-Fi 7 (802.11be) Configuration Guide', url: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg.html' },
                { label: 'Fortinet FortiAP Wi-Fi 7 Configuration Guide', url: 'https://docs.fortinet.com/document/fortiap/7.6.0/fortiwifi-and-fortiap-configuration-guide' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'multi-vendor-cli-reference',
      name: 'Multi-Vendor CLI Command Reference (15 Platforms)',
      icon: '⌨️',
      summary: 'Side-by-side operational CLI cheat sheets (300 production commands) across 10 Switching/NOS platforms and 5 NGFW/ADC/DDI/SASE platforms.',
      subcategories: [
        {
          id: 'cli-ref-switching-nos',
          name: 'Enterprise & Data Center Switching / NOS (10 Vendors)',
          summary: 'Essential 20-command operational playbooks for Campus and Data Center switches across Cisco, Fortinet, HPE Aruba, Extreme, Ubiquiti, Juniper, Arista, NVIDIA Cumulus, Nokia SR Linux, and Huawei VRP.',
          topics: [
            {
              id: 'cli-campus-switches-5',
              title: 'Campus Switching CLI: Cisco IOS-XE, FortiSwitchOS, Aruba AOS-CX, Extreme EXOS & UniFi',
              level: 'Senior',
              studyTime: '60 min',
              tags: ['CLI', 'IOS-XE', 'FortiSwitchOS', 'AOS-CX', 'EXOS', 'UniFi', 'Cheatsheet'],
              overview: 'Senior engineers frequently troubleshoot multi-vendor campus access and distribution layers during mergers, migrations, and incident bridges. This reference groups the 20 essential operational, L2/L3 verification, PoE, optics DOM, stacking/HA, and configuration-commit commands across **Cisco IOS-XE**, **Fortinet FortiSwitchOS**, **HPE Aruba AOS-CX**, **Extreme Switch Engine (EXOS)**, and **Ubiquiti UniFi / EdgeSwitch**.',
              keyConcepts: [
                { term: 'Operational State vs Config Model', detail: 'IOS-XE, AOS-CX, and UniFi use `show running-config` + `write memory` / `copy running-config startup-config`; FortiSwitchOS uses `show full-configuration` + automatic commit on `end`; EXOS uses `show configuration` + `save configuration`.' },
                { term: 'DOM / Optics Inspection', detail: 'Every campus platform exposes SFP/SFP+ TX/RX optical power via a dedicated transceiver command (`show inventory`, `diagnose switch modules detail`, `show interface <int> transceiver`, `show ports transceiver information`, `show fiber-ports optics all`).' },
                { term: 'LACP & Stacking Verification', detail: 'Port-Channel / LAG health and stack/MLAG status differ syntactically (`etherchannel`, `trunk`, `lacp aggregates`, `sharing`, `port-channel`) but verify the exact same LACP actor/partner state.' }
              ],
              architectureDetails: [
                '**Cisco IOS-XE & HPE Aruba AOS-CX** share familiar Cisco-style `show` verbs, but AOS-CX stores state in OVSDB and adds `show vsx status` / `show vsf` and native `show interface <int> transceiver` DOM visibility.',
                '**Fortinet FortiSwitchOS** separates `get` (read configuration/tables), `diagnose` (hardware/ASIC/SFP/STP runtime state), `config` (edit), and `execute` (ping, traceroute, backup).',
                '**Extreme Switch Engine (EXOS)** uses object-oriented naming (`fdb` instead of MAC table, `sharing` for LAG, `stpd` for STP domains, `inline-power` for PoE).',
                '**Ubiquiti UniFi Switch** requires SSH into the switch followed by `cli` or `mca-cli` to access the operational shell.'
              ],
              cliConfigs: [
                {
                  title: '1. Cisco (IOS-XE / Catalyst) — 20 Essential Commands',
                  platform: 'Cisco IOS-XE',
                  code: `show interfaces status                 ! Port status (up/down, VLAN, speed, duplex)
show ip interface brief                ! L3 IP addresses and interface state
show vlan brief                        ! VLAN list and assigned access ports
show mac address-table                 ! MAC forwarding table
show ip arp                            ! ARP table
show cdp neighbors detail              ! Cisco Discovery Protocol neighbors
show lldp neighbors detail             ! LLDP neighbors
show etherchannel summary              ! Port-Channel / LACP bundle state
show spanning-tree summary             ! STP/RSTP/MSTP status
show ip route                          ! IPv4 routing table
show running-config                    ! Active running configuration
show running-config interface <int>    ! Specific interface configuration
show logging                           ! System log buffer
show version                           ! IOS-XE version, uptime, model, S/N
show inventory                         ! Hardware modules and SFP transceivers
show power inline                      ! PoE consumption and per-port status
show interfaces <int> counters errors  ! CRC, input/output error counters
show switch                            ! StackWise stack status
configure terminal                     ! Enter global configuration mode
copy running-config startup-config     ! Save configuration (or: write memory)`
                },
                {
                  title: '2. Fortinet (FortiSwitchOS) — 20 Essential Commands',
                  platform: 'FortiSwitchOS',
                  code: `get system status                               ! OS version, serial number, system status
get switch interface                            ! Switch port configuration
diagnose switch physical-ports summary          ! Physical port link, speed, duplex
get switch vlan                                 ! Configured VLANs
diagnose switch mac-address list                ! MAC address table
get system arp                                  ! ARP table
diagnose switch lldp neighbors-detail           ! LLDP neighbor details
diagnose switch trunk list                      ! LACP / trunk aggregation status
diagnose switch stp instance list               ! Spanning Tree instance state
get router info routing-table all               ! Routing table
show full-configuration                         ! Full switch configuration
diagnose switch poe summary                     ! PoE status and power budget
diagnose switch modules detail                  ! SFP/SFP+ transceiver diagnostics
diagnose switch physical-ports stats-list       ! Port traffic and error statistics
get system performance status                   ! CPU and memory utilization
execute ping <ip>                               ! ICMP reachability test
execute traceroute <ip>                         ! Path trace
config switch interface                         ! Enter interface configuration mode
config switch vlan                              ! Enter VLAN configuration mode
execute backup config tftp <file> <server>      ! Backup config to TFTP server`
                },
                {
                  title: '3. HPE Aruba (AOS-CX) — 20 Essential Commands',
                  platform: 'HPE Aruba AOS-CX',
                  code: `show interface brief                   ! Physical interface status summary
show ip interface brief                ! L3 / SVI IP addresses and state
show vlan                              ! VLAN list and port membership
show mac-address-table                 ! MAC address table
show arp                               ! ARP table
show lldp neighbors-info               ! LLDP neighbor details
show lacp aggregates                   ! LAG / LACP aggregation state
show spanning-tree                     ! STP/MSTP status
show ip route                          ! Routing table
show running-config                    ! Active configuration
show running-config interface <int>    ! Single port configuration
show logging                           ! System event logs
show version                           ! AOS-CX version and build
show system                            ! Serial number, temperature, uptime
show power-over-ethernet               ! Per-port PoE status
show interface <int> transceiver       ! SFP optical parameters (DOM/DDM)
show vsx status                        ! VSX cluster status (or: show vsf for VSF)
configure terminal                     ! Enter configuration mode
write memory                           ! Save configuration
ping <ip>                              ! ICMP connectivity check`
                },
                {
                  title: '4. Extreme Networks (Switch Engine / EXOS) — 20 Essential Commands',
                  platform: 'Extreme EXOS',
                  code: `show ports information                 ! Port status, speed, duplex
show ipconfig                          ! VLAN interface IP addresses
show vlan                              ! VLAN list
show fdb                               ! MAC forwarding database (FDB)
show iparp                             ! ARP table
show lldp neighbors                    ! LLDP neighbors
show sharing                           ! Port aggregation (LAG/LACP) status
show stpd                              ! Spanning Tree Domains (STPD) state
show iproute                           ! Routing table
show configuration                     ! Active configuration
show log                               ! Switch event log
show version                           ! EXOS version and serial numbers
show switch                            ! General system overview
show inline-power                      ! PoE status
show ports transceiver information     ! SFP/QSFP transceiver diagnostics
show ports utilization                 ! Real-time port utilization
show stacking                          ! Stack status
configure vlan <name> tag <id>         ! Configure VLAN tag ID
save configuration                     ! Save configuration
ping <ip>                              ! Connectivity check`
                },
                {
                  title: '5. Ubiquiti (UniFi Switch / EdgeSwitch CLI) — 20 Essential Commands',
                  platform: 'UniFi / EdgeSwitch',
                  code: `# SSH to UniFi switch, then enter "cli" or "mca-cli"
show interfaces status                 ! Port link status
show ip interface brief                ! IP interfaces
show vlan                              ! VLAN list
show mac-addr-table                    ! MAC address table
show arp                               ! ARP table
show lldp remote-device all            ! LLDP neighbors
show port-channel all                  ! LAG / LACP status
show spanning-tree                     ! STP status
show ip route                          ! Routing table
show running-config                    ! Active configuration
show logging buffered                  ! Event log buffer
show version                           ! Firmware version and model
show hardware                          ! Hardware info and serial number
show poe status all                    ! PoE status and power draw
show fiber-ports optics all            ! SFP transceiver DOM diagnostics
show interfaces counters               ! Packet and error counters
configure                              ! Enter configuration mode
write memory                           ! Save configuration
mca-cli                                ! Launch UniFi management CLI shell
ping <ip>                              ! Host reachability test`
                }
              ],
              comparisonTable: {
                title: 'Campus Switching Cross-Vendor Command Translation Matrix',
                headers: ['Task', 'Cisco IOS-XE', 'FortiSwitchOS', 'Aruba AOS-CX', 'Extreme EXOS', 'UniFi CLI'],
                rows: [
                  ['Port Status', '`show interfaces status`', '`diagnose switch physical-ports summary`', '`show interface brief`', '`show ports information`', '`show interfaces status`'],
                  ['MAC Table', '`show mac address-table`', '`diagnose switch mac-address list`', '`show mac-address-table`', '`show fdb`', '`show mac-addr-table`'],
                  ['LACP / LAG', '`show etherchannel summary`', '`diagnose switch trunk list`', '`show lacp aggregates`', '`show sharing`', '`show port-channel all`'],
                  ['Optics DOM', '`show inventory` / `show int transceiver`', '`diagnose switch modules detail`', '`show interface <int> transceiver`', '`show ports transceiver information`', '`show fiber-ports optics all`'],
                  ['Save Config', '`copy run start` / `write mem`', 'Auto-saved on `end` / `execute backup`', '`write memory`', '`save configuration`', '`write memory`']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'A trunk uplink between a Cisco Catalyst and an Extreme EXOS or Aruba AOS-CX switch drops tagged VLANs or fails LACP',
                  causes: [
                    'LACP mode mismatch (both sides passive) or missing VLAN tag on one side.',
                    'Mismatched native/untagged VLAN or STP BPDU Guard triggering on peer.'
                  ],
                  resolution: [
                    'Run `show etherchannel summary` (Cisco), `show lacp aggregates` (AOS-CX), or `show sharing` (EXOS) to verify active partner state.',
                    'Verify tagged VLAN membership (`show vlan brief`, `show vlan`) and confirm no error counters (`show interfaces <int> counters errors`).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'You land on an unfamiliar campus switch (FortiSwitchOS or Extreme EXOS) during an outage. Which 5 commands immediately establish L1/L2/L3 state?',
                  a: 'Check 1) physical links & errors (`diagnose switch physical-ports summary` / `show ports information`), 2) LLDP neighbors (`diagnose switch lldp neighbors-detail` / `show lldp neighbors`), 3) LACP bundles (`diagnose switch trunk list` / `show sharing`), 4) MAC learning (`diagnose switch mac-address list` / `show fdb`), and 5) logs (`show full-configuration` or `show log`).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Multi-Vendor Campus Triage Drill',
                objectives: [
                  'Map every Cisco IOS-XE L1/L2/L3 verification command to its exact equivalent on FortiSwitchOS, Aruba AOS-CX, and Extreme EXOS.'
                ],
                steps: [
                  'Pick an access port failure scenario (PoE down, SFP low RX, or LACP down).',
                  'Write down the 4 verification commands for each of the 5 campus platforms without looking at the cheat sheet.',
                  'Verify your answers against the Cross-Vendor Command Translation Matrix.'
                ]
              },
              references: [
                { label: 'Cisco IOS-XE Command Reference', url: 'https://www.cisco.com/c/en/us/support/ios-nx-os-software/ios-xe-17/series.html' },
                { label: 'HPE Aruba AOS-CX CLI Reference', url: 'https://arubanetworking.hpe.com/techdocs/AOS-CX/10.13/PDF/fundamentals_6200.pdf' }
              ]
            },
            {
              id: 'cli-dc-nos-5',
              title: 'Data Center & SP NOS CLI: Junos OS, Arista EOS, NVIDIA Cumulus NVUE, Nokia SR Linux & Huawei VRP',
              level: 'Principal',
              studyTime: '75 min',
              tags: ['CLI', 'Junos', 'Arista EOS', 'Cumulus NVUE', 'SR Linux', 'Huawei VRP', 'EVPN', 'MLAG'],
              overview: 'Modern leaf-spine fabrics and service-provider cores run Linux-native or transactional NOS platforms. This reference covers the 20 essential operational, EVPN/BGP, MLAG/ESI, optics DOM, and candidate-commit commands across **Juniper Junos OS (EX/QFX)**, **Arista EOS**, **NVIDIA Cumulus Linux (NVUE)**, **Nokia SR Linux**, and **Huawei VRP (CloudEngine / S-Series)**.',
              keyConcepts: [
                { term: 'Transactional Candidate Config', detail: 'Junos (`configure` → `commit check` → `commit` / `rollback 0`), Cumulus NVUE (`nv set` → `nv config diff` → `nv config apply` → `nv config save`), and Nokia SR Linux (`enter candidate` → `diff` → `commit validate` → `commit now` → `save startup`) prevent partial broken states.' },
                { term: 'EVPN & BGP Underlay Checks', detail: 'Data center fabrics rely on BGP/EVPN visibility: `show bgp summary` (EOS), `nv show evpn` & `nv show router bgp neighbor` (NVUE), `show network-instance default protocols bgp neighbor` (SR Linux).' },
                { term: 'Linux-Native Networking', detail: 'Cumulus Linux (`ip neigh show`, `lldpctl`), Arista EOS, and Nokia SR Linux expose Linux kernel tables and gNMI/JSON models directly alongside CLI.' }
              ],
              architectureDetails: [
                '**Juniper Junos OS** separates candidate and active configurations (`show configuration | display set`, `commit`, `rollback 0`) and uses `show interfaces diagnostics optics` for DOM levels.',
                '**Arista EOS** uses Cisco-like CLI backed by Sysdb state tables, with `show mlag` and `show bgp summary` as primary fabric health checks.',
                '**NVIDIA Cumulus Linux (NVUE)** replaces legacy flat-file editing with `nv show`, `nv set`, `nv config diff`, `nv config apply`, and `nv config save`.',
                '**Nokia SR Linux** uses YANG-native hierarchical contexts (`enter candidate`, `info`, `info flat`, `commit validate`, `commit now`, `discard now`, `save startup`).',
                '**Huawei VRP** uses `display` instead of `show` (`display interface brief`, `display eth-trunk`, `display current-configuration`, `system-view`, `save`).'
              ],
              cliConfigs: [
                {
                  title: '6. Juniper Networks (Junos OS — EX / QFX) — 20 Essential Commands',
                  platform: 'Juniper Junos OS',
                  code: `show interfaces terse                   ! Concise interface status and IPs
show interfaces extensive <int>         ! Detailed port statistics and errors
show vlans                              ! VLAN list and bound interfaces
show ethernet-switching table           ! MAC switching table
show arp no-resolve                     ! ARP table without DNS lookups
show lldp neighbors                     ! LLDP neighbors
show lacp interfaces                    ! LACP aggregated interfaces (ae0, ae1...)
show spanning-tree bridge               ! STP/RSTP bridge status
show route                              ! Routing table
show configuration                      ! Active hierarchical configuration
show configuration | display set        ! Configuration as flat set commands
show log messages                       ! System log messages
show version                            ! Junos OS version and hardware model
show chassis hardware                   ! Serial numbers, PSUs, SFP inventory
show poe interface                      ! PoE status
show interfaces diagnostics optics      ! Optical Tx/Rx signal levels (DOM)
show virtual-chassis                    ! Virtual Chassis stack status
configure                               ! Enter candidate configuration mode
commit                                  ! Apply changes (often preceded by: commit check)
rollback 0                              ! Discard uncommitted candidate changes`
                },
                {
                  title: '7. Arista Networks (EOS) — 20 Essential Commands',
                  platform: 'Arista EOS',
                  code: `show interfaces status                  ! All port states
show ip interface brief                 ! L3 interface IPs and state
show vlan                               ! VLAN list
show mac address-table                  ! MAC address table
show ip arp                             ! ARP table
show lldp neighbors                     ! LLDP neighbors
show port-channel summary               ! Port-Channel / LACP status
show spanning-tree                      ! STP state
show ip route                           ! Routing table
show running-config                     ! Active configuration
show logging                            ! System logs
show version                            ! EOS version, serial number, uptime
show inventory                          ! Hardware modules and transceivers
show interfaces transceiver             ! Optical transceiver DOM parameters
show mlag                               ! MLAG peer status
show interfaces counters errors         ! Port error counters
show bgp summary                        ! BGP session state (EVPN/VXLAN fabrics)
configure terminal                      ! Enter configuration mode
write memory                            ! Save running-config to startup-config
ping <ip>                               ! Reachability test`
                },
                {
                  title: '8. NVIDIA Networking (Cumulus Linux — NVUE) — 20 Essential Commands',
                  platform: 'NVIDIA Cumulus NVUE',
                  code: `nv show interface                         ! Status of all interfaces
nv show bridge domain br_default vlan     ! Configured VLANs
nv show bridge domain br_default mac-table ! MAC address table
ip neigh show                             ! Linux ARP / Neighbor table
nv show interface link lldp               ! LLDP neighbors (or: lldpctl)
nv show interface bond                    ! LACP / Bond interface status
nv show bridge domain br_default stp      ! Spanning Tree status
nv show vrf default router rib            ! Routing table (RIB)
nv config show                            ! Current NVUE configuration
nv show system                            ! OS version, uptime, platform
nv show platform hardware                 ! Fans, PSUs, thermals, serial number
nv show interface <int> transceiver       ! Optical module diagnostics
nv show mlag                              ! MLAG status
nv show router bgp neighbor               ! BGP neighbor status
nv show evpn                              ! EVPN / VXLAN status
nv set interface <int> ...                ! Modify interface parameters
nv config diff                            ! Review uncommitted changes
nv config apply                           ! Apply pending configuration
nv config save                            ! Save configuration to startup
ping <ip>                                 ! Network reachability check`
                },
                {
                  title: '9. Nokia (SR Linux) — 20 Essential Commands',
                  platform: 'Nokia SR Linux',
                  code: `show interface brief                                      ! Concise status of all ports
show network-instance default route-table                 ! Routing table
show network-instance <name> bridge-table mac-table       ! MAC address table
show arpnd arp-entries                                    ! ARP table
show system lldp neighbor                                 ! LLDP neighbors
show interface lag                                        ! Aggregated interface (LAG) status
info                                                      ! View configuration in current context
info flat                                                 ! View configuration in flat format
show version                                              ! SR Linux version
show platform                                             ! Chassis, linecards, PSU status
show interface <int> transceiver                          ! Optical transceiver status
show network-instance default protocols bgp neighbor      ! BGP neighbor status
show system logging                                       ! System logs
enter candidate                                           ! Enter candidate configuration mode
commit now                                                ! Apply configuration
commit validate                                           ! Validate configuration without applying
diff                                                      ! Compare candidate changes vs active
discard now                                               ! Discard uncommitted changes
save startup                                              ! Save configuration to startup
ping <ip>                                                 ! ICMP connectivity check`
                },
                {
                  title: '10. Huawei (VRP — CloudEngine / S-Series) — 20 Essential Commands',
                  platform: 'Huawei VRP',
                  code: `display interface brief                 ! Physical interface status summary
display ip interface brief              ! L3 / VLANIF interfaces and IP status
display vlan                            ! VLAN list and port membership
display mac-address                     ! MAC address table
display arp                             ! ARP table
display lldp neighbor brief             ! LLDP neighbors
display eth-trunk                       ! Eth-Trunk (LACP) status
display stp brief                       ! Spanning Tree summary
display ip routing-table                ! IPv4 routing table
display current-configuration           ! Active configuration
display logbuffer                       ! System log buffer
display version                         ! VRP version and uptime
display device                          ! Chassis, modules, and PSU status
display poe power-state                 ! PoE status on ports
display transceiver interface <int> verbose ! Optical module parameters (DOM)
display stack                           ! Stack status
system-view                             ! Enter configuration mode
commit                                  ! Commit changes (CloudEngine)
save                                    ! Save configuration
ping <ip>                               ! Connectivity check`
                }
              ],
              comparisonTable: {
                title: 'Data Center & SP NOS Cross-Vendor Command Matrix',
                headers: ['Operation', 'Junos OS', 'Arista EOS', 'Cumulus NVUE', 'Nokia SR Linux', 'Huawei VRP'],
                rows: [
                  ['Enter Config', '`configure`', '`configure terminal`', '`nv set ...`', '`enter candidate`', '`system-view`'],
                  ['Diff / Validate', '`show | compare` / `commit check`', 'Config session `show session-config diffs`', '`nv config diff`', '`diff` / `commit validate`', '`display configuration candidate`'],
                  ['Commit / Save', '`commit` / `rollback 0`', '`write memory`', '`nv config apply` + `nv config save`', '`commit now` + `save startup`', '`commit` + `save`'],
                  ['BGP / EVPN', '`show bgp summary`', '`show bgp summary`', '`nv show evpn` / `nv show router bgp neighbor`', '`show network-instance default protocols bgp neighbor`', '`display bgp peer`'],
                  ['Optics DOM', '`show interfaces diagnostics optics`', '`show interfaces transceiver`', '`nv show interface <int> transceiver`', '`show interface <int> transceiver`', '`display transceiver interface <int> verbose`']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'An EVPN-VXLAN leaf switch loses BGP underlay peering or drops MLAG sync after a maintenance window',
                  causes: [
                    'Candidate changes were applied (`nv config apply` or `commit`) without saving to startup (`nv config save`), causing a reboot rollback.',
                    'Underlay transceiver optical RX dropped below threshold on a leaf-spine uplink.'
                  ],
                  resolution: [
                    'Verify BGP & MLAG state (`show bgp summary` / `show mlag` on EOS; `nv show router bgp neighbor` / `nv show mlag` on Cumulus).',
                    'Check transceiver DOM (`show interfaces diagnostics optics`, `show interfaces transceiver`, `nv show interface <int> transceiver`) and save verified config.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Contrast the configuration commit lifecycle on Junos OS, NVIDIA Cumulus NVUE, Nokia SR Linux, and Arista EOS.',
                  a: 'Junos (`configure` -> `commit check` -> `commit` / `rollback 0`), Cumulus NVUE (`nv set` -> `nv config diff` -> `nv config apply` -> `nv config save`), and Nokia SR Linux (`enter candidate` -> `diff` -> `commit validate` -> `commit now` -> `save startup`) are transactional by default. Classic Arista EOS applies commands immediately in `configure terminal` unless you explicitly use `configure session <name>` with `commit timer`.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Multi-NOS Leaf-Spine Operational Audit',
                objectives: [
                  'Execute an identical 5-step health check (Interfaces, LLDP, MLAG/LAG, BGP/EVPN, Optics DOM) across Junos, EOS, NVUE, SR Linux, and VRP.'
                ],
                steps: [
                  'List the exact 5 commands for each of the 5 Data Center NOS platforms.',
                  'Highlight which platforms require separate `apply`/`commit` and `save` steps to survive a reload.'
                ]
              },
              references: [
                { label: 'NVIDIA Cumulus Linux NVUE Documentation', url: 'https://docs.nvidia.com/networking-ethernet-software/cumulus-linux/' },
                { label: 'Nokia SR Linux Documentation', url: 'https://documentation.nokia.com/srlinux/' }
              ]
            }
          ]
        },
        {
          id: 'cli-ref-security-adc-sase',
          name: 'NGFW, ADC, DDI & Cloud SASE CLI (5 Vendors)',
          summary: '20 essential diagnostic and operational CLI commands each for Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS, and Zscaler ZPA / Cloud Connector.',
          topics: [
            {
              id: 'cli-ngfw-adc-ddi-sase-5',
              title: 'Security, ADC, DDI & SASE CLI: Palo Alto PAN-OS, Check Point Gaia, F5 BIG-IP TMOS, Infoblox NIOS & Zscaler ZPA',
              level: 'Senior',
              studyTime: '60 min',
              tags: ['CLI', 'PAN-OS', 'Check Point', 'F5 TMOS', 'Infoblox NIOS', 'Zscaler ZPA', 'NGFW', 'ADC'],
              overview: 'Senior Network Engineers regularly troubleshoot traffic paths that traverse **Next-Gen Firewalls (Palo Alto PAN-OS, Check Point Gaia)**, **Application Delivery Controllers (F5 BIG-IP TMOS)**, **Enterprise DDI appliances (Infoblox NIOS)**, and **Cloud SSE/SASE Connectors (Zscaler ZPA)**. This reference provides the 20 core diagnostic, session-table, HA, packet-capture, and service commands for all 5 platforms.',
              keyConcepts: [
                { term: 'Firewall Session & Packet Tracing', detail: 'PAN-OS uses `show session all` / `show counter global` / `test security-policy-match`; Check Point Gaia uses `fw tab -t connections -s`, `fw monitor`, `fw ctl pstat`, and `cpview`.' },
                { term: 'ADC Virtual Server & Connection State', detail: 'F5 BIG-IP uses `tmsh` (`Traffic Management Shell`) to inspect `ltm virtual`, `ltm pool`, `sys connection`, `cm failover-status`, and `tcpdump -nni 0.0:nnn` for multi-interface captures.' },
                { term: 'DDI & Cloud SASE Connectors', detail: 'Infoblox NIOS exposes `show status`, `show db_replication`, `show dns`, `show dhcp`, and `set traffic_capture`. Zscaler is a cloud SSE/SASE service with no switch CLI—diagnostics run on Linux **ZPA App Connector / Branch Connector** VMs via `systemctl`, `journalctl`, `ss`, `dig`, `curl`, and `openssl s_client`.' }
              ],
              architectureDetails: [
                '**Palo Alto PAN-OS** separates operational mode (`show ...`, `test ...`) from candidate config mode (`configure`, `show`, `commit`).',
                '**Check Point Gaia** combines Clish (`show interfaces`, `show route`, `save config`) with Expert/kernel diagnostics (`cphaprob state`, `fw tab`, `fw monitor`, `cpstat fw`, `cpview`).',
                '**F5 BIG-IP TMOS** wraps L2/L3/LTM/HA telemetry inside `tmsh show ...` and `tmsh list net`, with `qkview` generating full support bundles.',
                '**Infoblox NIOS** uses a dedicated appliance CLI for Grid/HA health (`show status`, `show db_replication`), DNS/DHCP checks, and `set traffic_capture`.',
                '**Zscaler ZPA App Connector** runs on hardened Linux; verifying cloud control-plane reachability requires `curl -I https://gateway.zscaler.net`, `openssl s_client`, `chronyc tracking`, and `journalctl -u zpa-connector -f`.'
              ],
              cliConfigs: [
                {
                  title: '11. Palo Alto Networks (PAN-OS — NGFW) — 20 Essential Commands',
                  platform: 'Palo Alto PAN-OS',
                  code: `show interface all                     ! All interfaces status and IPs
show interface hardware                ! Physical link speed, duplex, MAC
show arp all                           ! ARP table across interfaces
show mac all                           ! Layer 2 MAC table
show routing route                     ! Virtual Router routing table
show lldp neighbors all                ! LLDP neighbors
show lacp aggregate-ethernet all       ! AE / LACP bundle status
show session all                       ! Active dataplane sessions
show session info                      ! Session table utilization & timers
show high-availability state           ! HA Active/Passive state & sync
show system info                       ! PAN-OS version, serial, management IP
show system resources                  ! Management CPU & memory usage
show running security-policy           ! Active security policy rulebase
show log system                        ! System event logs
show counter global                    ! Dataplane drop & anomaly counters
test security-policy-match ...         ! Simulate security policy lookup
configure                              ! Enter candidate config mode
show                                   ! View config (inside configure mode)
commit                                 ! Commit candidate configuration
ping host <ip>                         ! Test reachability from management/dataplane`
                },
                {
                  title: '12. Check Point (Gaia OS — NGFW) — 20 Essential Commands',
                  platform: 'Check Point Gaia',
                  code: `show interfaces                        ! All interfaces summary
show interface <name>                  ! Specific interface details
show route                             ! Routing table
show arp dynamic all                   ! Dynamic ARP table
show bond                              ! Link aggregation / bonding status
show configuration                     ! Gaia Clish configuration
show version all                       ! Gaia OS & Jumbo Hotfix version
show asset all                         ! Hardware serials, fans, PSUs
cphaprob state                         ! ClusterXL / HA cluster status
fw tab -t connections -s               ! Active kernel connections table summary
fw monitor                             ! Multi-chain packet inspection capture
fw ctl pstat                           ! Firewall memory & connection stats
cpstat fw                              ! Firewall blade statistics
cpview                                 ! Interactive real-time performance monitor
tcpdump -i <int>                       ! Packet capture on interface
set interface <name> state on          ! Enable interface in Clish
save config                            ! Save Gaia Clish configuration
show logs                              ! View Gaia logs
traceroute <ip>                        ! Path trace
ping <ip>                              ! ICMP reachability test`
                },
                {
                  title: '13. F5 Networks (BIG-IP TMOS — ADC) — 20 Essential Commands',
                  platform: 'F5 BIG-IP TMOS',
                  code: `tmsh show net interface                ! Physical interface status
tmsh show net trunk                    ! LACP / trunk status
tmsh show net vlan                     ! VLAN definitions and tagging
tmsh show net self                     ! Self IPs
tmsh show net arp                      ! ARP table
tmsh show net fdb                      ! Layer 2 FDB / MAC table
tmsh show net route                    ! Routing table
tmsh show ltm virtual                  ! Virtual Server status & stats
tmsh show ltm pool                     ! Pool member health & traffic
tmsh show ltm node                     ! Node status
tmsh show sys connection               ! Active LTM connection table
tmsh show cm failover-status           ! HA Active/Standby failover status
tmsh show sys hardware                 ! Hardware platform & serials
tmsh show sys version                  ! TMOS version and hotfix
tmsh show sys performance all-stats    ! CPU, throughput, and SSL TPS stats
tmsh list net                          ! List network configuration
tmsh save sys config                   ! Save running TMOS config to disk
tcpdump -nni 0.0:nnn                   ! Capture across all VLANs with F5 trailer
qkview                                 ! Generate iHealth diagnostic bundle
ping <ip>                              ! ICMP reachability check`
                },
                {
                  title: '14. Infoblox (NIOS — DDI: DNS / DHCP / IPAM) — 20 Essential Commands',
                  platform: 'Infoblox NIOS',
                  code: `show interface                         ! Interface link and IP status
show network                           ! Network / gateway settings
show routes                            ! Routing table
show arp                               ! ARP table
show status                            ! Appliance & service status
show version                           ! NIOS version and model
show hardware_type                     ! Hardware platform / VM type
show cpu                               ! CPU utilization
show memory                            ! Memory utilization
show disk                              ! Disk space utilization
show ntp                               ! NTP synchronization status
show dns                               ! DNS service status
show dhcp                              ! DHCP service status
show db_replication                      ! Infoblox Grid DB replication status
show log                               ! System logs
set network                            ! Configure network/IP settings
set interface                          ! Configure interface speed/duplex
restart_services                       ! Restart NIOS DNS/DHCP services
traceroute <ip>                        ! Path trace
ping <ip>                              ! ICMP reachability check`
                },
                {
                  title: '15. Zscaler (Cloud SSE / SASE — ZPA App Connector / Branch Connector Linux CLI) — 20 Essential Commands',
                  platform: 'Zscaler ZPA Connector (Linux)',
                  code: `# Zscaler is a cloud SSE/SASE service (no switch CLI); diagnostics run on ZPA App Connector / Branch Connector VMs:
systemctl status zpa-connector         ! ZPA App Connector service status
journalctl -u zpa-connector -f         ! Real-time ZPA connector logs
rpm -qa | grep zpa                     ! Installed ZPA connector package version
ip addr show                           ! Network interfaces and IP addresses
ip route show                          ! Linux routing table
ip neigh show                          ! ARP / neighbor table
ss -tulnp                              ! Listening ports and active sockets
ethtool <int>                          ! NIC link speed and duplex
nmcli device status                    ! NetworkManager interface status
resolvectl status                      ! Systemd-resolved DNS configuration
dig <domain>                           ! Internal DNS resolution test
curl -I https://gateway.zscaler.net    ! Zscaler cloud gateway reachability
openssl s_client -connect <host>:443   ! TLS handshake and certificate check
tcpdump -i any                         ! Packet capture across interfaces
top / htop                             ! Real-time CPU and RAM usage
df -h                                  ! Disk space utilization
uptime                                 ! System uptime and load average
chronyc tracking                       ! NTP clock synchronization status
traceroute <ip>                        ! Path trace
ping <ip>                              ! Host reachability test`
                }
              ],
              comparisonTable: {
                title: 'NGFW, ADC, DDI & SASE Operational Diagnostic Matrix',
                headers: ['Diagnostic Need', 'Palo Alto PAN-OS', 'Check Point Gaia', 'F5 BIG-IP TMOS', 'Infoblox NIOS', 'Zscaler ZPA VM'],
                rows: [
                  ['HA / Cluster Status', '`show high-availability state`', '`cphaprob state`', '`tmsh show cm failover-status`', '`show status`', 'Redundant App Connectors in Portal + `systemctl status zpa-connector`'],
                  ['Active Sessions', '`show session all`', '`fw tab -t connections -s`', '`tmsh show sys connection`', '`show dns` / `show dhcp`', '`ss -tulnp`'],
                  ['Packet Capture', '`debug dataplane packet-diag`', '`fw monitor` / `tcpdump -i <int>`', '`tcpdump -nni 0.0:nnn`', 'GUI Packet Capture / `traffic_capture`', '`tcpdump -i any`'],
                  ['Routing & ARP', '`show routing route` / `show arp all`', '`show route` / `show arp dynamic all`', '`tmsh show net route` / `tmsh show net arp`', '`show routes` / `show arp`', '`ip route show` / `ip neigh show`'],
                  ['Save Config', '`commit`', '`save config`', '`tmsh save sys config`', 'Auto-persisted on `set`', 'Cloud-pushed / `systemctl restart`']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'An application behind F5 BIG-IP and Palo Alto / Check Point NGFW times out for Zscaler ZPA remote users',
                  causes: [
                    'ZPA App Connector cannot reach internal DNS (`dig <domain>`) or fails TLS/outbound gateway connectivity (`curl -I https://gateway.zscaler.net`).',
                    'F5 Pool member is down (`tmsh show ltm pool`) or NGFW drops asymmetric/unmatched return traffic (`show counter global` / `fw ctl pstat`).'
                  ],
                  resolution: [
                    'On ZPA Connector, run `systemctl status zpa-connector`, `journalctl -u zpa-connector -f`, `dig <domain>`, and `chronyc tracking` (clock drift breaks TLS).',
                    'On F5, verify `tmsh show ltm virtual` and `tmsh show ltm pool`; on NGFW, verify `show session all` / `fw tab -t connections -s`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How do you troubleshoot a Zscaler ZPA App Connector outage if Zscaler has no switch CLI?',
                  a: 'Zscaler is a cloud SSE/SASE platform, so CLI diagnostics happen on the Linux ZPA App Connector VM: verify service health (`systemctl status zpa-connector`, `journalctl -u zpa-connector -f`), check internal DNS (`resolvectl status`, `dig <domain>`), test outbound TLS to Zscaler (`curl -I https://gateway.zscaler.net`, `openssl s_client`), verify NTP (`chronyc tracking`), and inspect sockets/routing (`ss -tulnp`, `ip route show`).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'End-to-End Edge-to-ADC Path Verification',
                objectives: [
                  'Trace a client flow from Zscaler ZPA Connector through PAN-OS / Check Point Gaia to an F5 BIG-IP Virtual Server using Infoblox DNS.'
                ],
                steps: [
                  'Verify DNS resolution and clock sync on ZPA Connector (`dig`, `chronyc tracking`).',
                  'Confirm NGFW HA and session creation (`show high-availability state` / `cphaprob state`).',
                  'Verify F5 Virtual Server, Pool, and active connection (`tmsh show ltm virtual`, `tmsh show ltm pool`, `tmsh show sys connection`).'
                ]
              },
              references: [
                { label: 'F5 BIG-IP TMSH Reference', url: 'https://clouddocs.f5.com/cli/tmsh-reference/latest/' },
                { label: 'Zscaler ZPA App Connector Troubleshooting', url: 'https://help.zscaler.com/zpa/troubleshooting-app-connectors' }
              ]
            }
          ]
        }
      ]
    }
  ]
});
