/**
 * Batch 2 Deep Enterprise Curriculum:
 * - Part A: 8 Advanced Cisco Enterprise Switching, EVPN, Routing, ISE & Catalyst SD-WAN Lessons
 * - Part B: 8 Enterprise Security & Application Delivery Lessons (F5 BIG-IP, Check Point, Zscaler, Infoblox)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find(v => v.id === 'cisco');
  const services = vendors.find(v => v.id === 'services');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find(c => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find(s => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some(t => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  // ===========================================================================
  // PART A: 8 ADVANCED CISCO ENTERPRISE LESSONS
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. cisco-c9500-c9600-svl-dad
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'stackwise-svl-upgrades' },
    {
      id: 'cisco-c9500-c9600-svl-dad',
      title: 'Catalyst 9500/9600 StackWise Virtual Link Bandwidth Sizing, Dual-Active Detection (ePAgP vs Fast Hello) & Recovery',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Size StackWise Virtual Links on Catalyst 9500/9600 to prevent east-west MEC saturation, deploy redundant DAD (Fast Hello + ePAgP), and recover dual-active splits deterministically without double-reload outages.',
      tags: ['IOS-XE 17.15', 'Catalyst 9500', 'Catalyst 9600', 'SVL', 'DAD', 'ePAgP', 'Fast Hello', 'MEC'],
      overview: 'StackWise Virtual (SVL) merges two Catalyst 9500 or 9600 switches into one logical control plane across 10G/25G/40G/100G Ethernet uplinks, but poorly sized SVL bundles or fragile Dual-Active Detection (DAD) topologies turn minor optic flaps into campus-wide split-brain blackouts. Principal architects must calculate cross-chassis east-west bandwidth budgets, understand how Catalyst 9000 UADP ASIC local-forwarding preference interacts with orphan/asymmetric flows, compare Enhanced PAgP vs Fast Hello DAD failure boundaries, and execute deterministic Dual-Active Recovery without dropping the surviving Active chassis.',
      keyConcepts: [
        {
          term: 'SVL Bandwidth Sizing & Local-Forwarding Preference',
          detail: 'Catalyst 9500/9600 UADP ASICs prefer forwarding Multi-Chassis EtherChannel (MEC) traffic locally out ports on the receiving chassis whenever a local link is up. SVL carries control-plane IPC (SSO sync, routing updates), multicast replication, single-homed orphan-port flows, and asymmetric failover traffic when one chassis loses uplinks. Size SVL at >= 1:2 to 1:1 against single-chassis uplink/orphan peak demand (minimum 2x 25G/40G/100G across diverse line cards or ASIC cores).'
        },
        {
          term: 'Dual-Active Detection: Fast Hello vs Enhanced PAgP (Direct L2 / No BFD DAD on Cat 9K)',
          detail: 'Catalyst 9400/9500/9600 SVL supports ONLY two DAD mechanisms: (1) Fast Hello DAD sending sub-second heartbeats over direct point-to-point L2 Ethernet links (up to 4 links; intermediate L2 switches are NOT supported and user data is disallowed) and (2) Enhanced PAgP (ePAgP) inside PAgP frames over a downstream Cisco MEC (`channel-group mode desirable` with `pagp trust`). BFD is NOT a supported SVL DAD method on Catalyst 9000.'
        },
        {
          term: 'SVL Link Constraints & Hardware Rules',
          detail: 'All SVL member ports must share identical speed/duplex (10G/25G/40G/100G, or 400G on 9500X/9600X—never 1G interfaces, breakout ports, SFP-10G-T-X, or mixed speeds), reside in the same SVL bundle (`stackwise-virtual link 1`, max 8 ports), and reserve VLAN 4094 on non-9500X models for IPC. Changing `stackwise-virtual` domain or link assignments requires `write memory` and reload.'
        },
        {
          term: 'Dual-Active Recovery Mode Isolation',
          detail: 'Losing ONE physical SVL link inside a >=2-member SVL bundle keeps SVL and SSO running normally without Standby promotion. Only when ALL physical SVL links drop while DAD detects the peer does the previously Active switch enter Recovery Mode (`%STACKMGR-1-DUAL_ACTIVE_RECOVERY`) and err-disable every non-SVL/non-DAD interface.'
        },
        {
          term: 'Dual-Active Recovery Reload (Default Auto-Reload vs Disabled)',
          detail: 'Once physical SVL links heal, by default (`Recovery Reload: Enabled`) the isolated Recovery-Mode chassis automatically reloads to rejoin cleanly as `STANDBY HOT`. Only when `dual-active recovery-reload-disable` is explicitly configured does it remain in Recovery Mode until manually reloaded—never manually `no shutdown` recovery-disabled ports.'
        }
      ],
      architectureDetails: [
        'SVL Fiber Diversity & ASIC Core Placement: On Catalyst 9600 (SUP-1/SUP-2 + C9600-LC-48YL/24C) and Catalyst 9500X/9500H, terminate the 2–4 SVL member links across different physical line cards or distinct UADP ASIC slices and diverse dark-fiber ducts. Placing both SVL links on adjacent ports sharing a single QSFP cage or common fiber conduit turns one maintenance mistake into an immediate dual-active event.',
        'ePAgP + Fast Hello Defense-in-Depth: If the dedicated Fast Hello DAD cable is disconnected at the same moment SVL fails, DAD cannot see the split and BOTH switches act as Active with identical system MACs and SVIs! Production campus cores pair at least two dedicated Fast Hello DAD ports (different paths/ports) WITH ePAgP DAD on a trusted downstream distribution MEC where supported.',
        'Preconditions & Operational Risk Warning: Before deploying or expanding SVL on Catalyst 9500/9600, verify identical hardware PIDs, matching Network Advantage licensing, identical IOS-XE 17.x Install mode versions, and matching `system mtu` / SDM templates. Both SVL and Fast Hello DAD links MUST be direct physical Ethernet connections between the two peers (Cisco documentation mandates direct links—never route Fast Hello DAD through an intermediate L2 switch or reuse breakout / SFP-10G-T-X / 1G SVL ports).',
        'Deterministic Rollback: Save running/startup configs (`copy running-config flash:pre-svl-baseline.cfg`) before altering SVL or DAD links. If an added SVL link destabilizes the bundle or causes optic CRC errors, shut down only the newly added member port (`shutdown`), verify `show stackwise-virtual link` remains `Up` on surviving members, and remove `stackwise-virtual link 1` from that port before committing. After an unintended Dual-Active split, restore SVL physical links FIRST, confirm surviving Active stability, and reload ONLY the Recovery-Mode chassis (`redundancy reload peer`).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500/9600 Redundant SVL Bundle, Fast Hello DAD & ePAgP Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / 9600)',
          code: `! === Step 1: Pre-Formation Standalone Prep (PRIVILEGED EXEC + local 1/0/* FIRST!) ===
! Both standalone switches start as Switch 1 with 1/0/* ports:
!   Chassis A (EXEC): switch 1 priority 15
!   Chassis B (EXEC): switch 1 priority 14  &  switch 1 renumber 2
! Configure stackwise-virtual domain 20, SVL (1/0/*) & Fast Hello DAD (1/0/*) on EACH standalone unit,
! write memory (updates CONFD/ROMMON), reload Switch 1 first then Switch 2 -> merged 2/0/* state below:
!
stackwise-virtual
 domain 20
!
! === Step 2: Post-Merge Logical Redundant 100G SVL Links (Hu1/0/* & Hu2/0/* now unified) ===
interface range HundredGigE1/0/49 - 50
 description SVL-CORE-BUNDLE-SW1
 stackwise-virtual link 1
!
interface range HundredGigE2/0/49 - 50
 description SVL-CORE-BUNDLE-SW2
 stackwise-virtual link 1
!
! === Step 3: Dedicated Fast Hello DAD Links (Hidden in running-config post-reload; check show cmd) ===
interface TwentyFiveGigE1/0/47
 description DAD-FAST-HELLO-PATH-A
 stackwise-virtual dual-active-detection
!
interface TwentyFiveGigE2/0/47
 description DAD-FAST-HELLO-PATH-A
 stackwise-virtual dual-active-detection
!
! === Step 4: Optional Enhanced PAgP DAD on Downstream Cisco Access MEC (shut Po before trust) ===
stackwise-virtual
 dual-active detection pagp
 dual-active detection pagp trust channel-group 10
!
interface Port-channel10
 description MEC-TO-C9300-ACCESS-PAGP
 switchport mode trunk
!
interface TwentyFiveGigE1/0/1
 channel-group 10 mode desirable non-silent
interface TwentyFiveGigE2/0/1
 channel-group 10 mode desirable non-silent
!
! Run standalone pre-merge config with local 1/0/* first -> write memory -> cold reload -> apply Po10 MEC`
        },
        {
          title: 'SVL Bandwidth, DAD Health, Recovery State & Transceiver Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show switch
show stackwise-virtual
show stackwise-virtual link
show stackwise-virtual bandwidth
show stackwise-virtual dual-active-detection
show stackwise-virtual dual-active-detection pagp
show redundancy states
show interfaces TwentyFiveGigE1/0/47 transceiver detail
show logging | include DUAL_ACTIVE|STACKMGR|PAGP`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show switch` displays Switch 1 `Active` (Priority 15) and Switch 2 `Standby` (Priority 14); `show stackwise-virtual link` confirms both `Hu1/0/49–50` and `Hu2/0/49–50` in `Link Status: Up` / `Protocol Status: Up`; `show stackwise-virtual dual-active-detection` confirms Fast Hello DAD `Up` and ePAgP trust active on `Po10`.',
      comparisonTable: {
        title: 'Dual-Active Detection (DAD) Mechanisms on Catalyst 9500/9600',
        headers: ['Attribute', 'Fast Hello DAD', 'Enhanced PAgP (ePAgP) DAD', 'Single SVL Only (No DAD)'],
        rows: [
          ['Dedicated Ports Consumed', '1–4 dedicated 1G/10G/25G ports per switch', 'Zero extra ports (piggybacks on MEC)', 'Zero'],
          ['Downstream Peer Dependency', 'None (direct chassis-to-chassis link)', 'Requires Cisco peer supporting ePAgP', 'None'],
          ['Detection Latency', 'Sub-second (~200–400 ms hello loss)', 'Sub-second via PAgP TLV mismatch', 'Cannot detect split-brain'],
          ['Split-Brain Risk', 'Very low if >=2 diverse DAD paths', 'Low if MEC has >=2 Cisco access switches', 'Catastrophic duplicate IP/MAC outage']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Both Catalyst 9600 switches log `%STACKMGR-1-DUAL_ACTIVE_RECOVERY` or one chassis stays isolated with all access/uplink ports in Recovery state',
          causes: [
            'All physical SVL links dropped simultaneously (e.g., shared fiber patch cord pulled or supervisor/line card reset) while Fast Hello or ePAgP DAD remained operational.',
            'SVL links were restored physically, but the isolated switch was not reloaded to re-establish SSO Standby synchronization.'
          ],
          resolution: [
            'Run `show switch` and `show stackwise-virtual link` via out-of-band console/mgmt0 on both switches to identify which chassis owns `Active` and verify physical SVL link restoration.',
            'Verify `show interfaces transceiver detail` shows clean RX optical power on all SVL ports. With default Recovery Reload enabled, restoring physical SVL automatically reloads the isolated switch; if `dual-active recovery-reload-disable` is active, manually run `reload` ONLY on the Recovery-Mode chassis so it rejoins cleanly as `STANDBY HOT`.'
          ]
        },
        {
          symptom: 'Traffic across a Catalyst 9500 SVL pair drops intermittently during backups despite low overall uplink port utilization',
          causes: [
            'Single-homed orphan hosts on Switch 1 sending heavy flows to Switch 2 uplinks (or asymmetric MEC failover after one chassis loses uplinks) saturated an undersized 1x 10G/25G SVL link.',
            'MEC hash imbalance or mismatched QoS queue buffers on the SVL bundle.'
          ],
          resolution: [
            'Inspect `show interfaces Hu1/0/49 counters` and `show stackwise-virtual bandwidth` during peak traffic to measure SVL queue drops.',
            'Expand SVL to at least 2x–4x 25G/100G links across diverse ASICs/line cards and dual-home high-throughput servers/firewalls across both SVL chassis via LACP MEC.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'How do you calculate required SVL bundle bandwidth on a Catalyst 9500/9600 pair when all access switches are dual-homed via MEC?',
          a: 'Under normal healthy conditions, UADP ASICs forward MEC traffic locally on the receiving chassis, keeping SVL utilization low (control IPC, multicast, and broadcast). However, during a single-chassis uplink failure or for single-homed orphan traffic, 50%–100% of one switch\'s ingress traffic can traverse SVL to reach surviving uplinks on the peer. Size SVL capacity to at least 50%–100% of a single chassis\'s peak non-local/failover uplink demand—typically >= 2x 40G/100G links across diverse modules.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can pairing Fast Hello DAD with ePAgP DAD prevent catastrophic split-brain when a single conduit carries both SVL and DAD fiber?',
          a: 'If a Fast Hello DAD fiber runs through the exact same patch panel or conduit as the SVL links, a single physical cut severs BOTH SVL and Fast Hello simultaneously—leaving both switches Active with duplicate SVIs and MACs. Adding ePAgP DAD over a geographically separate downstream access MEC gives an independent path to detect the split and isolate one chassis into Recovery Mode.',
          difficulty: 'Principal'
        },
        {
          q: 'After an SVL fiber cut triggers Dual-Active Recovery Mode and the fiber is spliced back, why must you never manually `no shut` ports on the isolated switch?',
          a: 'Once a switch enters Dual-Active Recovery Mode, its control plane has diverged from the surviving Active switch. Manually forcing ports up creates immediate split-brain MAC/IP conflicts. Instead, verify the physical SVL links are clean and leave the surviving Active switch untouched: with default Recovery Reload enabled, SVL recovery reloads the isolated switch automatically (or reload ONLY the Recovery-Mode chassis manually if `dual-active recovery-reload-disable` is configured) so it completes full SSO bulk sync as Standby Hot.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Size SVL Links, Validate Dual DAD & Execute Recovery-Mode Restoration',
        objectives: [
          'Verify local-forwarding preference on a healthy MEC vs SVL transit during single-chassis uplink loss.',
          'Validate Fast Hello + ePAgP DAD failover and execute clean Recovery-Mode chassis reload.'
        ],
        steps: [
          'Configure `stackwise-virtual domain 20` on two Catalyst 9500/9600 switches with two SVL links and one dedicated Fast Hello DAD port + ePAgP MEC.',
          'Send east-west traffic over the dual-homed MEC and inspect `show stackwise-virtual bandwidth` and per-port counters to confirm local forwarding.',
          'Shut down all SVL links on Switch 2; verify Switch 2 enters Recovery Mode (`show switch`) while Switch 1 retains MEC forwarding.',
          'Re-enable SVL links and reload ONLY Switch 2 (`redundancy reload peer`) to restore `STANDBY HOT`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 High Availability Configuration Guide — Configuring StackWise Virtual (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
        },
        {
          label: 'Cisco Catalyst 9600 High Availability Configuration Guide — Configuring StackWise Virtual (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-15/configuration_guide/ha/b_1715_ha_9600_cg/configuring_cisco_stackwise_virtual.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 2. cisco-iosxe-evpn-campus-bgp
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    {
      id: 'campus-bgp-evpn-vxlan',
      name: 'Campus BGP EVPN VXLAN Fabric (Non-SD-Access)',
      summary: 'Standards-based BGP EVPN VXLAN campus fabrics on IOS-XE 17.x Catalyst 9000: distributed Anycast Gateway SVIs, symmetric IRB, and Ingress Replication vs PIM underlay multicast.'
    },
    {
      id: 'cisco-iosxe-evpn-campus-bgp',
      title: 'IOS-XE 17.x Campus BGP EVPN VXLAN Non-SD-Access Fabric, Anycast Gateway SVI & Ingress Replication vs Multicast',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Deploy a controllerless standards-based BGP EVPN VXLAN fabric on Catalyst 9300/9500 IOS-XE 17.15 using symmetric IRB, distributed Anycast Gateway SVIs, and deterministic BUM replication without SD-Access LISP.',
      tags: ['IOS-XE 17.15', 'BGP EVPN', 'VXLAN', 'Catalyst 9000', 'Anycast Gateway', 'Symmetric IRB', 'Ingress Replication'],
      overview: 'Enterprises seeking open standards without Cisco Catalyst Center / LISP SD-Access licensing run native BGP EVPN (RFC 8365) with VXLAN (RFC 7348) directly on Catalyst 9300/9400/9500/9600 switches in IOS-XE 17.x. Understanding IOS-XE `l2vpn evpn` profile blocks, `nve1` VNI membership, distributed Anycast Gateway SVIs (`mac-address` + `ip address` across Leafs), Symmetric IRB (`L3VNI`), and Ingress Replication vs PIM-SM/BiDir BUM multicast tradeoffs prevents MTU blackholing, ARP suppression loops, and VTEP route-reflector misconfigurations.',
      keyConcepts: [
        {
          term: 'IOS-XE BGP EVPN Control Plane (`l2vpn evpn`)',
          detail: 'Uses `router bgp` `address-family l2vpn evpn` with Route Reflector Spines (`route-reflector-client` + `send-community both`). Type-2 routes carry MAC and MAC+IP host bindings; Type-3 IMET routes build BUM flood lists; Type-5 routes advertise external IP prefixes into VRF tenants.'
        },
        {
          term: 'Distributed Anycast Gateway SVI (`fabric forwarding`)',
          detail: 'Every Leaf switch configures the identical SVI IP (`10.20.10.1/24`) and identical virtual gateway MAC (`l2vpn evpn default-gateway` / SVI MAC consistency across Leafs). Hosts moving across closets never change default gateway IP or MAC, eliminating suboptimal triangular L3 routing.'
        },
        {
          term: 'Symmetric IRB (`L3VNI`) vs Asymmetric IRB',
          detail: 'IOS-XE 17.x Catalyst 9000 EVPN uses Symmetric IRB: inter-VLAN routing bridges/routes into a tenant `VRF` mapped to a dedicated transit Layer 3 VNI (`L3VNI`, e.g., VNI 50999 on a dedicated core SVI) so Leafs only need host routes for locally attached VLANs rather than hosting every tenant VLAN globally.'
        },
        {
          term: 'BUM Traffic: Ingress Replication vs Underlay Multicast',
          detail: 'Ingress Replication (`replication-type ingress-replication`) builds point-to-multipoint unicast VXLAN tunnels per VNI from Type-3 IMET routes—zero PIM complexity in the underlay at the cost of N-1 packet copies on the ingress Leaf. Underlay PIM-SM/ASM (`replication-type static` multicast group) offloads replication to Spine routers but requires RP/PIM troubleshooting.'
        },
        {
          term: 'ARP Suppression & Underlay Jumbo MTU',
          detail: 'VXLAN adds 50 bytes (54 bytes with inner dot1q) of UDP/4789 overhead—requiring at least `system mtu 9100` (or >=1550 bytes) across every Spine/Leaf underlay interface. `ip arp suppression` (via Type-2 MAC+IP cache) converts noisy campus ARP broadcasts into local VTEP proxy replies.'
        }
      ],
      architectureDetails: [
        'IOS-XE 17.x EVPN Hierarchy (`l2vpn evpn` -> `vlan configuration` -> `interface nve1`): Unlike NX-OS `vn-segment`, Catalyst 9000 IOS-XE maps each L2 `vlan` to an `l2vpn evpn instance <id> vlan-based` (with `encapsulation vxlan`), binds the VNI inside `vlan configuration <id>` -> `member evpn-instance <id> vni <l2vni>`, and binds both L2VNIs (`ingress-replication bgp` or `mcast-group`) and L3VNIs (`member vni <l3vni> vrf <VRF>`) under `interface nve1`.',
        'Underlay Design Best Practice: Run a clean L3 routed underlay (OSPF Area 0 or eBGP unnumbered/numbered) between Spines and Leafs with `Loopback0` `/32` VTEP source IPs. Never span L2 VLANs across underlay Spine links, and ensure `router-id` + `Loopback0` reachability exists before bringing up `address-family l2vpn evpn`.',
        'Preconditions & Operational Risk Warning: Catalyst 9300/9500 requires Network Advantage + DNA Advantage (or appropriate EVPN licensing per Cisco release matrix) and matching `system mtu 9100` across every underlay hop (changing `system mtu` on Catalyst 9000 requires switch reload!). Enabling `ip arp suppression` before Type-2 host IP gleaning (`device-tracking` / SVI snooping) stabilizes across all Leafs can drop silent-host ARP resolution; additionally, failing to configure `neighbor <spine> next-hop-unchanged` on EVPN Route Reflectors overwrites remote VTEP next-hops with the Spine IP, breaking VXLAN encapsulation.',
        'Deterministic Rollback: Export pre-change `show running-config` and `show bgp l2vpn evpn summary`. To isolate or revert a newly onboarded tenant VLAN/VNI without tearing down the entire fabric, remove `member vni <l2vni>` from `interface nve1` and `no member evpn-instance` from `vlan configuration <id>`, restoring local SVI routing or fallback trunking cleanly.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 IOS-XE 17.15 EVPN VXLAN Leaf (L2VNI, L3VNI & Anycast SVI)',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Underlay Loopback VTEP & Global L2VPN EVPN ===
system mtu 9100
l2vpn evpn
 replication-type ingress
 router-id Loopback0
 default-gateway advertise
!
interface Loopback0
 ip address 10.255.10.11 255.255.255.255
 ip ospf 1 area 0
!
! === 2. Tenant VRF & Core L3VNI Mapping ===
vrf definition CORP_VRF
 rd 65200:100
 address-family ipv4
  route-target export 65200:100
  route-target import 65200:100
  route-target export 65200:100 stitching
  route-target import 65200:100 stitching
 exit-address-family
!
vlan 999
 name CORP_L3VNI_TRANSIT
!
vlan configuration 999
 member vni 50999
!
interface Vlan999
 vrf forwarding CORP_VRF
 ip unnumbered Loopback0
 no autostate
!
! === 3. Access L2VNI & Distributed Anycast Gateway SVI ===
l2vpn evpn instance 10 vlan-based
 encapsulation vxlan
!
vlan 10
 name CORP_USERS
!
vlan configuration 10
 member evpn-instance 10 vni 10010
!
interface Vlan10
 vrf forwarding CORP_VRF
 ip address 10.20.10.1 255.255.255.0
 mac-address 0000.5e00.0110
!
! === 4. NVE Tunnel Endpoint & BGP EVPN Session ===
interface nve1
 no shutdown
 source-interface Loopback0
 host-reachability protocol bgp
 member vni 50999 vrf CORP_VRF
 member vni 10010 ingress-replication
!
router bgp 65200
 bgp router-id 10.255.10.11
 no bgp default ipv4-unicast
 neighbor 10.255.10.1 remote-as 65200
 neighbor 10.255.10.1 update-source Loopback0
 !
 address-family l2vpn evpn
  neighbor 10.255.10.1 activate
  neighbor 10.255.10.1 send-community both
 exit-address-family
 !
 address-family ipv4 vrf CORP_VRF
  redistribute connected
  advertise l2vpn evpn
 exit-address-family`
        },
        {
          title: 'IOS-XE EVPN Control Plane, VTEP Peers, IMET & MAC/IP Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show l2vpn evpn summary
show l2vpn evpn peers vxlan
show l2vpn evpn mac detail
show l2vpn evpn mac ip
show nve interface nve 1 detail
show nve peers
show bgp l2vpn evpn summary
show bgp l2vpn evpn route-type 2
show bgp l2vpn evpn route-type 3
show bgp l2vpn evpn route-type 5`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp l2vpn evpn summary` shows `Established` to Spine RRs; `show nve peers` lists remote VTEPs `10.255.10.12` and `10.255.10.13` in state `UP` for VNI `10010` and `50999`; `show l2vpn evpn mac ip` shows host `10.20.10.50` learned locally on `Vlan10` and remotely via Type-2 route.',
      comparisonTable: {
        title: 'Campus BUM Replication & Fabric Model Comparison (IOS-XE 17.x)',
        headers: ['Dimension', 'Ingress Replication (Unicast)', 'Underlay PIM-SM Multicast', 'SD-Access (LISP/VXLAN)'],
        rows: [
          ['Underlay Protocol Requirement', 'Pure IP unicast (OSPF/IS-IS/BGP)', 'Underlay PIM-SM + RP (Anycast RP)', 'IS-IS underlay + LISP Control Plane'],
          ['BUM Scaling & Bandwidth', 'Head-end copies per remote VTEP', 'Single packet per link; Spine replicates', 'Head-end or underlay multicast'],
          ['Operational Complexity', 'Low (no multicast debugging)', 'High (RP, RPF, (*,G)/(S,G) state)', 'Requires Catalyst Center + ISE'],
          ['Controller Dependency', 'None (pure CLI / Ansible / NETCONF)', 'None (pure CLI / Ansible / NETCONF)', 'Catalyst Center mandatory for lifecycle']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Two hosts in VLAN 10 on Leaf-1 and Leaf-2 cannot ping across VXLAN despite `show bgp l2vpn evpn summary` showing `Established`',
          causes: [
            'Underlay `system mtu` is still 1500 bytes on an intermediate Spine link, dropping 1550-byte VXLAN packets (`DF` bit set by VTEP).',
            'Spine BGP Route Reflector omitted `next-hop-unchanged` (if eBGP) or `Loopback0` is missing from underlay IGP, leaving NVE peers `Down`.'
          ],
          resolution: [
            'Test underlay VTEP-to-VTEP MTU with `ping 10.255.10.12 source Loopback0 size 1550 df-bit` and inspect `show system mtu`.',
            'Verify `show nve peers` shows `UP`; check `show bgp l2vpn evpn route-type 2` Next-Hop points to the remote Leaf `Loopback0`, not a Spine interface.'
          ]
        },
        {
          symptom: 'Inter-VLAN traffic inside `CORP_VRF` fails between Leaf-1 (`VLAN 10`) and Leaf-2 (`VLAN 20`) while intra-VLAN traffic works',
          causes: [
            'L3VNI `50999` or its transit SVI (`interface Vlan999`) is missing `vrf forwarding CORP_VRF`, `ip unnumbered Loopback0`, or `stitching` Route Targets.',
            'Missing `advertise l2vpn evpn` inside `address-family ipv4 vrf CORP_VRF` under `router bgp`.'
          ],
          resolution: [
            'Verify `show bgp l2vpn evpn route-type 5` and `route-type 2` include the L3VNI label and `RMAC` extended community.',
            'Check `show nve vni` to verify VNI `50999` shows `Mode: L3` / `State: Up` and `VRF: CORP_VRF`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does IOS-XE EVPN Symmetric IRB require `route-target ... stitching` and a dedicated transit `L3VNI` VLAN?',
          a: 'Symmetric IRB decouples L2 bridge domains from L3 inter-VRF routing across the fabric. When Leaf-1 routes from VLAN 10 to VLAN 20 on Leaf-2, Leaf-1 performs an L3 lookup in `CORP_VRF`, encapsulates the packet with the tenant `L3VNI` (e.g., 50999) and destination Leaf Router-MAC, and Leaf-2 decapsulates using the same `L3VNI` before routing into VLAN 20. The `stitching` Route Targets allow EVPN Type-2/Type-5 routes to import cleanly into the IPv4 VRF routing table.',
          difficulty: 'Principal'
        },
        {
          q: 'When should a campus architect choose Ingress Replication over Underlay PIM Multicast for VXLAN BUM traffic?',
          a: 'Choose Ingress Replication when the campus has a modest number of VTEPs (e.g., under ~50–100 closets/buildings) and modest multicast/broadcast rates, avoiding PIM-SM/Anycast-RP failure domains in the underlay. Choose Underlay PIM Multicast only when high-volume IP multicast applications (video distribution, trading, building PAs) or very large VTEP fan-out would otherwise overwhelm ingress Leaf head-end replication bandwidth.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Build a 2-Leaf, 1-Spine IOS-XE BGP EVPN VXLAN Symmetric IRB Fabric',
        objectives: [
          'Bring up OSPF underlay with jumbo MTU and `l2vpn evpn` BGP peering through a Spine Route Reflector.',
          'Validate L2VNI intra-VLAN bridging and L3VNI Symmetric IRB inter-VLAN routing across VTEPs.'
        ],
        steps: [
          'Configure `Loopback0`, `system mtu 9100`, and OSPF Area 0 across Leaf-1, Spine-1, and Leaf-2; verify 1550-byte `df-bit` ping succeeds between Leaf Loopbacks.',
          'Configure `CORP_VRF` with `L3VNI 50999` (`Vlan999`) and `L2VNI 10010` (`Vlan10`) / `L2VNI 10020` (`Vlan20`) with Anycast Gateway SVIs.',
          'Verify `show nve peers` is `UP`, then ping from Host A (VLAN 10 on Leaf-1) to Host B (VLAN 20 on Leaf-2) and inspect Type-2/Type-5 routes.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9500 BGP EVPN VXLAN Overview (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/vxlan/b_1715_bgp_evpn_vxlan_9500_cg/bgp_evpn_vxlan_overview.html'
        },
        {
          label: 'Cisco Catalyst 9500 Configuring EVPN VXLAN Integrated Routing and Bridging (IRB)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/vxlan/b_1715_bgp_evpn_vxlan_9500_cg/configuring_evpn_vxlan_integrated_routing_and_bridging.html'
        },
        {
          label: 'IETF RFC 8365 (A Network Virtualization Overlay Solution Using EVPN)',
          url: 'https://www.rfc-editor.org/info/rfc8365/'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 3. cisco-cat9k-copp-cpu-punts
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'campus-switching' },
    { id: 'cisco-switching-paths' },
    {
      id: 'cisco-cat9k-copp-cpu-punts',
      title: 'Catalyst 9300/9500 UADP Punt Policer, Control Plane Policing (CoPP) & `show platform software fed ... punt cause` Triage',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Isolate high-CPU switch brownouts on Catalyst 9300/9500 UADP ASICs by mapping FED punt cause codes to `system-cpp-policy` queues, eliminating stray Layer 2/Layer 3 punts, and tuning CoPP policers safely.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Catalyst 9500', 'UADP', 'CoPP', 'FED', 'CPU Punt', 'system-cpp-policy'],
      overview: 'On Cisco Catalyst 9000 switches, the UADP ASIC forwards millions of packets per second in hardware, while forwarding exceptions (ARP, DHCP snooping, ICMP TTL-exceeded, IP options, multicast glean, or unknown MAC learning) are "punted" over internal PCIe/CPU queues to the IOS-XE Linux/IOSd CPU. When a broadcast storm, scanning tool, or routing blackhole triggers excessive punts, hardware Control Plane Policing (`system-cpp-policy`) sheds traffic—sometimes dropping legitimate OSPF/BGP/LACP/ARP packets alongside the junk. Mastering `show platform software fed` punt diagnostics and `system-cpp-policy` tuning separates Principal troubleshooters from blind rebooters.',
      keyConcepts: [
        {
          term: 'UADP Hardware Punt Queues vs `system-cpp-policy`',
          detail: 'Catalyst 9000 maps hardware exception reasons into ~32 internal CPU queues (`WK_CPU_Q_*`) policed inside the UADP ASIC BEFORE packets hit the Linux/IOSd control plane. IOS-XE auto-attaches `system-cpp-policy` to `control-plane` (`system-cpp-police-*` classes) with platform-tuned PPS rates.'
        },
        {
          term: 'Common CPU Punt Causes (`FED` Cause Codes)',
          detail: 'Typical high-rate punt triggers: `ARP` / `ARP Request`, `For-us data` (SSH/SNMP/ICMP to SVI), `Glean` (packets destined to unresolved host IPs on an attached subnet), `IPv4 TTL-exceeded / Options`, `Routing Control`, and `Protocol Snooping` (DHCP/IGMP/MLD).'
        },
        {
          term: 'ARP/Glean Floods & `Forus` Queue Starvation',
          detail: 'Port scans sweeping an entire `/16` SVI force the switch to punt unmatched packets as `Glean` (to generate ARP requests) at hardware rate—saturating the `system-cpp-police-forus` or `system-cpp-police-sw-forward` policer and starving legitimate management SSH or ARP replies for real servers.'
        },
        {
          term: 'Software-Switched Features & TCAM Exhaustion',
          detail: 'Features unsupported in UADP hardware (or overflowing Security ACL / PBR / NetFlow / SGT TCAM regions) silently fall back to CPU punting (`Sw-Forward`), spiking `fed_main` / `iosd` CPU to 90%+ and triggering CoPP drops.'
        },
        {
          term: 'CPU Protection vs Rate Adjustment (`cpp system-default`)',
          detail: 'Raising a CoPP policer blindly without identifying the punt source can crash `iosd`/routing processes under CPU load. Always fix the root punt trigger (e.g., `no ip redirects`, `no ip unreachables`, storm-control, narrower SVI masks, ACL filtering) before cautiously adjusting a policer class—and revert with `cpp system-default` if needed.'
        }
      ],
      architectureDetails: [
        'Triage Workflow — CPU First, Then FED Punt Cause, Then Capture: (1) Run `show processes cpu platform sorted` to separate IOSd vs `linux_iosd` vs `fed_main_event` CPU load. (2) Run `show platform software fed switch active punt cause summary` twice 10 seconds apart to see which exact punt cause is incrementing thousands of packets/sec. (3) Inspect `show platform hardware fed switch active qos queue stats internal cpu policer` to see which CoPP queue (`Drop` frames/bytes) is actively dropping packets.',
        'Capturing Punted Traffic Directly Without SPAN: IOS-XE lets you capture packets already punted to the CPU using `debug platform software fed switch active punt packet-capture` (or Embedded Packet Capture `monitor capture CAP control-plane in`!). Control-plane EPC safely dumps the exact offending source IP/MAC/port straight to `flash:` for inspection.',
        'Preconditions & Operational Risk Warning: Never remove `service-policy input system-cpp-policy` from `control-plane` or set high arbitrary rates (`police rate 65000`) on `forus` or `sw-forward` classes; unprotected control-plane queues allow a single L2 loop or Nmap sweep to starve BFD/OSPF/STP/LACP timers and take down the entire switch/stack. Also avoid running verbose `debug platform` packet dumps directly to console/SSH during 99% CPU events—use bounded `control-plane` EPC with `match` or `buffer-size` caps.',
        'Deterministic Rollback: Record `show policy-map system-cpp-policy` before editing any CoPP class. To immediately revert custom `system-cpp-policy` edits back to factory IOS-XE hardware defaults, enter global configuration mode and execute `cpp system-default` (`show policy-map control-plane` verifies restoration).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 FED Punt Cause & CoPP Queue Triage Commands',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === 1. Identify CPU Consumer (IOSd vs Linux Processes) ===
show processes cpu sorted 5sec
show processes cpu platform sorted | exclude 0%

! === 2. Identify Exact Hardware Punt Causes & Per-Interface Punt Rates ===
show platform software fed switch active punt cause summary
show platform software fed switch active punt rates interfaces
show platform software fed switch active punt cpuq all

! === 3. Inspect UADP Internal CPU Policer Drops (CoPP Hardware Counters) ===
show platform hardware fed switch active qos queue stats internal cpu policer
show policy-map control-plane

! === 4. Safe Control-Plane Packet Capture (EPC on CPU Path) ===
monitor capture CPU_PUNT control-plane in match any buffer size 10
monitor capture CPU_PUNT limit packets 500
monitor capture CPU_PUNT start
! Wait 5 seconds, then stop and inspect:
monitor capture CPU_PUNT stop
show monitor capture CPU_PUNT buffer brief
no monitor capture CPU_PUNT`
        },
        {
          title: 'Hardening SVIs Against Glean/ICMP Floods & Safe CoPP Tuning/Rollback',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === Harden SVIs to Eliminate Unnecessary ICMP/Redirect CPU Punts ===
interface Vlan100
 no ip redirects
 no ip unreachables
 no ip proxy-arp
!
! === Enable Edge Storm-Control & Rate-Limit Unknown Broadcast/Multicast ===
interface range GigabitEthernet1/0/1 - 48
 storm-control broadcast level bps 5m
 storm-control multicast level bps 5m
!
! === Targeted CoPP Rate Adjustment (Only After Validating Legitimate Traffic) ===
policy-map system-cpp-policy
 class system-cpp-police-protocol-snooping
  police rate 2000 pps
!
! === Deterministic Rollback to Cisco Factory CoPP Defaults ===
! configure terminal
!  cpp system-default
! end`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show platform software fed switch active punt cause summary` shows `Glean` deltas < 15 pps and `ARP` < 50 pps; `show platform hardware fed switch active qos queue stats internal cpu policer` reports `Drop (Frames): 0` on `WK_CPU_Q_ROUTING_CONTROL` and `WK_CPU_Q_FORUS_ADDR_RESOLUTION`.',
      comparisonTable: {
        title: 'Catalyst 9000 High-Rate CPU Punt Classes & Root Mitigations',
        headers: ['Punt Cause / Queue', 'Typical Root Trigger', 'Impact If Drops Occur', 'Engineering Mitigation'],
        rows: [
          ['`Routing Control` (`WK_CPU_Q_ROUTING_CONTROL`)', 'BGP/OSPF floods or shared queue pressure', 'OSPF/BGP adjacency flaps', 'Isolate rogue loops; keep routing peers on dedicated P2P interfaces'],
          ['`Glean` / `For-us` (`system-cpp-police-forus`)', 'Subnet port sweeps to unallocated SVI IPs', 'SSH timeouts, slow ARP for real hosts', 'Right-size SVI prefixes; apply `no ip redirects`/`no ip unreachables`'],
          ['`Protocol Snooping` (`DHCP`/`IGMP`)', 'DHCP storms or rogue client Option 82 floods', 'Clients fail DHCP IP renewal', 'Enable `ip dhcp snooping limit rate 15` on access ports'],
          ['`Sw-Forward` (`TCAM overflow / unsupported`)', 'Oversized ACL/PBR or IP options packets', 'Extreme CPU spike & packet drops', 'Check `fed ... resource tcam utilization`; drop IP options at edge']
        ]
      },
      troubleshooting: [
        {
          symptom: 'OSPF/BGP sessions flap intermittently and SSH lags on a Catalyst 9500 core while link utilization is under 15%',
          causes: [
            'A compromised host or vulnerability scanner is sweeping unused IPs in a `/16` SVI, triggering thousands of `Glean` and `ARP` punts per second.',
            'Alternatively, excessive `ICMP Unreachables` / `IP Redirects` or an L2 loop is saturating the UADP CPU punt ring.'
          ],
          resolution: [
            'Run `show platform software fed switch active punt cause summary` and `show platform hardware fed switch active qos queue stats internal cpu policer` to pinpoint the overflowing queue.',
            'Capture 200 packets via `monitor capture ... control-plane in`, trace the top source IP/interface, isolate/ACL the scanner, and add `no ip redirects` / `no ip unreachables` on SVIs.'
          ]
        },
        {
          symptom: 'New DHCP clients across multiple VLANs time out acquiring IPs while `show policy-map control-plane` shows drops in `system-cpp-police-protocol-snooping`',
          causes: [
            'A malfunctioning IoT/PXE client is blasting hundreds of DHCP Discover packets per second without port-level `ip dhcp snooping limit rate`, exhausting the global snooping CoPP policer.'
          ],
          resolution: [
            'Run `show platform software fed switch active punt rates interfaces` to identify the exact offending access port.',
            'Apply `ip dhcp snooping limit rate 15` across access ports (with `errdisable recovery cause dhcp-rate-limit`) rather than blindly uncapping global CoPP.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can an attacker scanning unused IP addresses inside a switch SVI cause legitimate SSH management or neighbor ARP resolution to fail?',
          a: 'Packets destined to non-existent IPs on a directly connected SVI hit an unresolved `Glean` adjacency in the UADP CEF table, forcing the ASIC to punt every packet to the CPU so IOS-XE can generate ARP requests. Those `Glean` punts share `For-us` / CPU policer capacity—starving legitimate SSH, SNMP, and valid host ARP resolution in hardware CoPP.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational danger of disabling `system-cpp-policy` or raising `system-cpp-police-sw-forward` without fixing the underlying punt source?',
          a: 'Hardware CoPP policers exist specifically to sacrifice excess punt traffic so `iosd`, `fed`, STP, LACP, and routing protocol processes never starve of CPU cycles. Removing CoPP or raising limits during a punt flood sends line-rate junk straight to the control-plane CPU—turning a localized slowness into a full switch crash or stack split.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Isolate a Simulated Glean/Snooping Punt Flood Using FED & Control-Plane EPC',
        objectives: [
          'Observe UADP CoPP drop counters increment under a controlled subnet sweep.',
          'Capture punted frames with Control-Plane EPC and verify zero drops after SVI/port hardening.'
        ],
        steps: [
          'Baseline `show platform hardware fed switch active qos queue stats internal cpu policer` and `show platform software fed switch active punt cause summary`.',
          'Send a rate-limited burst to unallocated IPs in a lab SVI; observe `Glean`/`Forus` punt counters rise.',
          'Run `monitor capture TEST control-plane in` for 100 packets to identify the test source IP.',
          'Apply `no ip redirects`, `no ip unreachables`, and `ip dhcp snooping limit rate 15`, then verify drops return to zero.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 QoS Configuration Guide (CoPP / System Policer, IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg.pdf'
        },
        {
          label: 'Cisco Catalyst 9300 Understand IPv4 Hardware Resources & Punt Diagnostics',
          url: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/217714-understand-ipv4-hardware-resources-on-ca.pdf'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 4. cisco-bgp-rpki-addpath-graceful
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'routing-sdwan' },
    { id: 'iosxe-routing-hardening' },
    {
      id: 'cisco-bgp-rpki-addpath-graceful',
      title: 'Enterprise WAN BGP: RPKI ROA Origin Validation, BGP Add-Path, PIC Edge & Graceful Restart Caveats',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate BGP prefix hijacks and path-hiding convergence stalls on WAN edge routers by deploying RPKI-RTR validation, BGP Add-Path (RFC 7911), BGP PIC Edge, and Graceful Restart with BFD C-bit awareness.',
      tags: ['IOS-XE 17.15', 'BGP', 'RPKI', 'RFC 6811', 'Add-Path', 'RFC 7911', 'PIC Edge', 'Graceful Restart'],
      overview: 'Enterprise dual-homed WAN and Internet edges suffer from three recurring BGP failure modes: accepting hijacked/mis-originated prefixes (resolved by RPKI Route Origin Validation per RFC 6811), Route Reflector path-hiding that leaves iBGP peers blind to backup exits (resolved by BGP Add-Path RFC 7911), and multi-second FIB reprogramming delays when an eBGP peer drops (resolved by BGP PIC Edge). Pairing these with Graceful Restart (RFC 4724) introduces subtle interactions with BFD and RPKI state timers that senior architects must handle explicitly.',
      keyConcepts: [
        {
          term: 'RPKI ROA & Origin Validation (RFC 6811)',
          detail: 'External validator software (Routinator/Fort/OctoRPKI) fetches cryptographically signed Route Origin Authorizations (ROAs) from RIRs and feeds `(Prefix, MaxLength, Origin-ASN)` tables to IOS-XE over RPKI-RTR (TCP 323/8282/SSH). BGP tags every received prefix `Valid`, `Invalid`, or `NotFound` (`Unknown`).'
        },
        {
          term: 'RPKI Policy Safety (`Valid` vs `Invalid` vs `NotFound`)',
          detail: 'Never drop `NotFound` routes on the global Internet DFZ (a substantial portion of prefixes lack ROAs!). Standard production policy either rejects `Invalid` routes outright (`deny` in inbound `route-map`) or lowers `Invalid` Local-Preference below `NotFound`/`Valid`—while keeping `NotFound` accepted.'
        },
        {
          term: 'BGP Add-Path (RFC 7911)',
          detail: 'Standard BGP Route Reflectors advertise ONLY their single best path per prefix, hiding backup ISP exits behind an RR and stalling failover. Add-Path adds a 4-byte Path Identifier so RRs advertise `additional-paths send` (`all` or `best 2`) to clients configured with `additional-paths receive`, enabling true active/backup fast convergence and iBGP multipath.'
        },
        {
          term: 'BGP PIC (Prefix Independent Convergence) Edge',
          detail: 'Pre-computes and programs a hierarchical FIB entry (`Primary Path` + `Backup/Repair Path`) in QFP/ASIC hardware (`bgp additional-paths install`). When a primary eBGP next-hop dies, CEF switches ALL 900k prefixes in sub-second O(1) time by updating the single next-hop pointer rather than walking 900k prefix entries individually.'
        },
        {
          term: 'Graceful Restart (RFC 4724) vs BFD, Stale Routes & Failure Modes',
          detail: 'GR NEVER guarantees zero packet loss! It helps ONLY when the **control plane** restarts while the hardware datapath keeps forwarding (e.g., IOS-XE SSO/NSF or planned agent restart): peers mark routes **stale** up to `restart-time` / `stalepath-time` (`120s`/`360s`). On a **complete node crash, link failure, or forwarding-plane outage**, retained stale routes delay ECMP withdrawal and **extend blackholing**! Coordinate GR with hardware C-bit BFD (`control-plane independent`) for unexpected link loss, and prefer planned `graceful-shutdown` (`65535:0`) before maintenance instead of relying blindly on GR timers.'
        }
      ],
      architectureDetails: [
        'RPKI Deployment Architecture on IOS-XE: Deploy at least TWO redundant RPKI-RTR cache validators (diverse VMs/subnets) connected to `router bgp` via `bgp rpki server tcp <ip> port 323 refresh 600`. By default on IOS-XE, enabling RPKI tags routes in the BGP table (`V`, `I`, `N`) and prefers `Valid > NotFound > Invalid` ONLY if `bgp bestpath prefix-validate allow-invalid` is NOT set—so `Invalid` routes are rejected from best-path selection automatically (or explicitly dropped in `route-map` via `match rpki invalid`).',
        'Why BGP PIC Edge Needs Add-Path (or Distinct RD/Next-Hop): Without a backup path in the local BGP Loc-RIB, PIC Edge has nothing to pre-program! On dual-ISP WAN edge routers sharing an internal RR, enable `additional-paths select backup` + `additional-paths install` on the edge routers and `additional-paths send` on the RR so every router keeps the alternate ISP exit pre-installed in CEF.',
        'Preconditions & Operational Risk Warning: Never enable `match rpki not-found -> deny` on full or partial Internet BGP peers—it immediately drops all unsigned global prefixes. When negotiating BGP Add-Path (`capability additional-paths`), note that changing address-family capabilities resets active BGP peerings! Verify peer capability support during a maintenance window, and ensure RPKI validator TCP port 323/8282 is reachable through control-plane ACLs before enforcing `match rpki invalid` drops.',
        'Deterministic Rollback: Keep pre-change `show bgp ipv4 unicast rpki table` and `show running-config | section router bgp` backups. To roll back RPKI enforcement immediately without tearing down BGP sessions, remove the `match rpki invalid` deny clause from the inbound `route-map` (or apply `bgp bestpath prefix-validate allow-invalid` + soft-reset `clear ip bgp * soft in`). To roll back Add-Path, remove `additional-paths` commands and restore baseline RR single-path signaling.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE 17.15 RPKI-RTR Validation, BGP Add-Path & PIC Edge Configuration',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / ASR1K / C9500)',
          code: `! === 1. Route-Map Rejecting Only RPKI Invalid (Permitting Valid & NotFound) ===
route-map RM_ISP_RPKI_IN deny 10
 match rpki invalid
route-map RM_ISP_RPKI_IN permit 20
 match rpki valid
 set local-preference 220
route-map RM_ISP_RPKI_IN permit 30
 match rpki not-found
 set local-preference 200
!
! === 2. BGP Process: Redundant RPKI Servers, Add-Path, PIC & Graceful Restart ===
router bgp 65100
 bgp log-neighbor-changes
 bgp graceful-restart restart-time 120
 bgp graceful-restart stalepath-time 360
 !
 address-family ipv4 unicast
  bgp rpki server tcp 10.200.60.21 port 323 refresh 600
  bgp rpki server tcp 10.200.60.22 port 323 refresh 600
  bgp additional-paths select backup
  bgp additional-paths install
  !
  ! eBGP ISP Peer with RPKI Validation
  neighbor 198.51.100.1 remote-as 64512
  neighbor 198.51.100.1 route-map RM_ISP_RPKI_IN in
  !
  ! iBGP Route Reflector Client / Edge Add-Path Exchange
  neighbor 10.255.0.2 remote-as 65100
  neighbor 10.255.0.2 update-source Loopback0
  neighbor 10.255.0.2 additional-paths send receive
  neighbor 10.255.0.2 advertise additional-paths backup`
        },
        {
          title: 'RPKI Cache State, Add-Path Path-IDs, PIC Repair Paths & GR Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show bgp ipv4 unicast rpki servers
show bgp ipv4 unicast rpki table
show bgp ipv4 unicast 192.0.2.0/24
show bgp ipv4 unicast neighbors 10.255.0.2
show ip cef 192.0.2.0/24 internal
show bgp ipv4 unicast neighbors 198.51.100.1 | include Graceful|Restart|Add-Path`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show bgp ipv4 unicast rpki servers` lists both RPKI cache servers in `Established` state with `185,000+` ROA records; `show bgp ipv4 unicast` marks valid test prefixes `V` (`best`) and hijacked prefixes `I` (denied by `RM_ISP_RPKI_IN`); `show ip cef ... internal` confirms primary next-hop plus pre-programmed `repair` PIC backup path.',
      comparisonTable: {
        title: 'BGP Edge Resiliency & Security Mechanisms Compared',
        headers: ['Feature', 'Problem Solved', 'Control/Data Plane Action', 'Deployment Caveat'],
        rows: [
          ['RPKI ROA (RFC 6811)', 'Accidental hijack / wrong origin AS', 'Tags routes `Valid`/`Invalid`/`NotFound` via RTR cache', 'Never drop `NotFound`; need >=2 RTR caches'],
          ['BGP Add-Path (RFC 7911)', 'RR path hiding of backup exits', 'Appends 4-byte Path-ID to send multiple paths', 'Capability change resets active BGP session'],
          ['BGP PIC Edge', 'Linear O(N) FIB programming lag', 'Pre-installs repair next-hop in CEF/QFP', 'Requires backup path in Loc-RIB (Add-Path/eBGP)'],
          ['Graceful Restart (RFC 4724)', 'Preserves forwarding during intact-DP RP/SUP restart', 'Retains stale FIB routes up to `stalepath-time` (`NO` protection vs node/link crash)', 'Stale routes blackhole ECMP traffic on node failure; software BFD without C-bit tears down GR']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Dual-homed WAN edge drops ISP-1 eBGP peer and takes 15+ seconds to shift traffic to ISP-2 across the internal Route Reflector',
          causes: [
            'RR only advertised the single best path (ISP-1), hiding ISP-2; routers had to wait for RR withdrawal and re-advertisement before reprogramming FIB.',
            '`bgp additional-paths install` (PIC Edge) is missing, forcing per-prefix CEF rebuilds.'
          ],
          resolution: [
            'Enable `additional-paths send` / `additional-paths receive` on the RR and WAN edges (`advertise additional-paths backup`), plus `bgp additional-paths install`.',
            'Verify `show ip cef <prefix> internal` displays both primary and `repair` next-hops prior to failure.'
          ]
        },
        {
          symptom: 'Legitimate partner prefix suddenly disappears from the WAN routing table after enabling RPKI enforcement',
          causes: [
            'Partner announced a more-specific `/24` than their published ROA `maxLength` (e.g., ROA authorizes `/22` maxLength `/22`, making `/24` RPKI `Invalid`), or inbound `route-map` mistakenly rejected `NotFound`.'
          ],
          resolution: [
            'Check `show bgp ipv4 unicast <prefix>` and `show bgp ipv4 unicast rpki table` to see the exact ROA `MaxLen` and Origin AS conflict.',
            'Coordinate with the prefix owner to fix their RIR ROA `maxLength` (or temporarily permit that specific prefix above the `match rpki invalid` sequence if business-critical).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does RPKI Route Origin Validation mark a legitimate `/24` advertisement `Invalid` when the owner published a ROA for `203.0.112.0/22` with `maxLength 22`?',
          a: 'RFC 6811 requires BOTH the Origin ASN AND prefix length (`<= maxLength`) to satisfy a covering ROA. Because the `/24` falls inside `203.0.112.0/22` (so a covering ROA exists) yet exceeds `maxLength 22`, RPKI evaluates it as `Invalid`—meaning "covered by a ROA that forbids this length or ASN." Fixing it requires updating the RIR ROA `maxLength` to `24` or issuing a dedicated `/24` ROA.',
          difficulty: 'Principal'
        },
        {
          q: 'How do BGP Add-Path and BGP PIC Edge work together behind a Route Reflector to achieve sub-second failover?',
          a: 'Without Add-Path, a Route Reflector suppresses the secondary ISP exit, so remote edge routers only hold one path and cannot pre-program a backup. Add-Path (RFC 7911) uses Path-IDs so the RR delivers both primary and backup paths; PIC Edge (`bgp additional-paths install`) then builds a two-tier CEF/QFP structure with a pre-installed repair next-hop, switching thousands of prefixes in one O(1) pointer update upon failure.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Test RPKI Invalid Rejection, Add-Path Backup Delivery & PIC Edge Failover',
        objectives: [
          'Connect IOS-XE/FRR to a local RPKI-RTR validator fixture and validate `Valid`/`Invalid`/`NotFound` tagging.',
          'Enable BGP Add-Path + PIC Edge on a Route Reflector topology and measure failover convergence.'
        ],
        steps: [
          'Point `bgp rpki server` to a local RTR fixture holding ROAs for `203.0.113.0/24 AS 64512`; verify `show bgp ipv4 unicast rpki table`.',
          'Inject an invalid origin (`AS 64599`) for `203.0.113.0/24` and confirm `RM_ISP_RPKI_IN` rejects it while accepting `NotFound` routes.',
          'Configure Add-Path (`send`/`receive`) on the RR and `bgp additional-paths install` on clients; confirm `show ip cef ... internal` installs the repair path.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing: BGP Additional Paths Configuration Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-additional-paths.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing: BGP Multipath & PIC Edge Configuration',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-bgp-mp-pic-0.html'
        },
        {
          label: 'IETF RFC 6811 (BGP Prefix Origin Validation — RPKI)',
          url: 'https://www.rfc-editor.org/info/rfc6811/'
        },
        {
          label: 'IETF RFC 4724 (Graceful Restart Mechanism for BGP)',
          url: 'https://www.rfc-editor.org/info/rfc4724/'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 5. cisco-ospf-lsa-throttling-lfa
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'routing-sdwan' },
    { id: 'iosxe-routing-hardening' },
    {
      id: 'cisco-ospf-lsa-throttling-lfa',
      title: 'OSPF SPF/LSA Throttling, Incremental SPF, Loop-Free Alternate (TI-LFA) Fast Reroute & Redistribution Tag Loop Prevention',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Achieve sub-50ms OSPF failure protection without CPU thrashing by tuning exponential SPF/LSA backoff timers, Incremental SPF, Loop-Free Alternate (LFA/Remote-LFA/TI-LFA) FRR, and mutual redistribution route-tag guards.',
      tags: ['IOS-XE 17.15', 'OSPF', 'SPF Throttling', 'LSA Throttling', 'iSPF', 'LFA', 'TI-LFA', 'Redistribution'],
      overview: 'Default OSPF timers wait 5 seconds before running SPF on IOS/older releases or flood LSAs uncontrollably during flapping links, while standard shortest-path recalculation takes hundreds of milliseconds across large campus/WAN topologies. Tuning exponential `timers throttle spf` and `timers throttle lsa all`, enabling Incremental SPF (`ispf`), pre-computing Loop-Free Alternate (LFA / Remote-LFA / TI-LFA) backup paths for sub-50ms repair, and enforcing route-tag mutual-redistribution filters prevents both slow convergence and silent routing loops at ASBR boundaries.',
      keyConcepts: [
        {
          term: 'Exponential SPF & LSA Throttling (`timers throttle`)',
          detail: '`timers throttle spf <start> <hold> <max>` (e.g., `50 200 5000` ms) fires SPF in 50 ms on the first topology change for rapid convergence, then exponentially backs off to 5000 ms if a flapping link triggers continuous recalculations. `timers throttle lsa all` and `timers lsa arrival` similarly suppress LSA oscillation storms.'
        },
        {
          term: 'Incremental SPF (iSPF) & Partial Route Calculation (PRC)',
          detail: 'Full Dijkstra recalculates the entire SPT for any Type-1/2 change. `ispf` recalculates ONLY the affected subtree branch when an intra-area link moves, while stub prefix changes run PRC—drastically cutting CPU time in large OSPF areas.'
        },
        {
          term: 'Loop-Free Alternate (LFA), Remote-LFA & TI-LFA FRR',
          detail: 'LFA (RFC 5286) precomputes a neighbor `N` whose shortest path to destination `D` does not traverse the failed primary node (`Cost(N, D) < Cost(N, S) + Cost(S, D)`). Where topology lacks direct LFAs (such as rings), Remote-LFA tunnels via targeted LDP/MPLS `PQ` nodes, and Segment Routing TI-LFA guarantees 100% post-convergence topology-independent backup paths.'
        },
        {
          term: 'Mutual Redistribution Route-Tag Loop Prevention',
          detail: 'When two ASBRs mutually redistribute between OSPF and BGP/EIGRP, routes redistributed from BGP into OSPF Type-5 (AD 110) can loop back into BGP (eBGP AD 20, iBGP AD 200—dangerous with iBGP!) on the peer ASBR unless tagged (`set tag <N>`) and denied on the return `route-map` (`match tag <N> -> deny`).'
        }
      ],
      architectureDetails: [
        'Why `timers lsa arrival` Must Be Less Than `timers throttle lsa` Minimum Hold: On IOS-XE, `timers throttle lsa all <start> <hold> <max>` (e.g., `50 200 5000`) governs local LSA regeneration, while `timers lsa arrival <ms>` (e.g., `100` ms) drops duplicate incoming LSAs arriving faster than the arrival timer. Always set `lsa arrival <= hold/2` (e.g., `arrival 100` vs `hold 200`) across all routers in the area, or legitimate retransmissions get silently ignored!',
        'LFA Repair Path Placement & Tiebreakers: Enabling `fast-reroute per-prefix enable` under `router ospf` installs repair paths directly in CEF before failure (`show ip ospf fast-reroute`). On unequal triangles or rings, configure `fast-reroute per-prefix tie-break` (`node-protecting`, `srlg-disjoint`, `linecard-disjoint`) so backup traffic does not share the same failed duct or supervisor.',
        'Preconditions & Operational Risk Warning: Before deploying aggressive sub-100ms SPF/LSA throttling (`50 200 5000`), pair with BFD or physical carrier-delay tuning (`carrier-delay msec 0` up / `carrier-delay msec 50` down) so noisy optical transceivers do not induce continuous SPF churn. At dual-ASBR mutual redistribution boundaries, NEVER enable `redistribute` without explicit prefix-lists AND `route-map` route-tag loop prevention—a single missing `deny tag` in iBGP+OSPF triggers catastrophic sub-optimal ping-pong loops where OSPF AD 110 overrides iBGP AD 200.',
        'Deterministic Rollback: Snapshot OSPF process config (`show running-config | section router ospf`) and routing table baselines (`show ip route ospf`). To revert aggressive throttling or LFA FRR immediately without dropping OSPF adjacencies, run `no fast-reroute per-prefix enable`, `no ispf`, and restore `default timers throttle spf` / `default timers throttle lsa all`—then confirm `show ip ospf` timers return to baseline.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE 17.15 OSPF Exponential Throttling, iSPF, LFA FRR & Tag Loop Prevention',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 9500)',
          code: `! === 1. Tag-Based Mutual Redistribution Loop Guard (ASBR-1 & ASBR-2) ===
route-map RM_BGP_TO_OSPF deny 10
 match tag 65100
route-map RM_BGP_TO_OSPF permit 20
 set tag 110
!
route-map RM_OSPF_TO_BGP deny 10
 match tag 110
route-map RM_OSPF_TO_BGP permit 20
 set tag 65100
!
! === 2. OSPF Fast Convergence (Throttling, iSPF, LFA FRR, BFD) ===
router ospf 10
 router-id 10.255.0.11
 ispf
 timers throttle spf 50 200 5000
 timers throttle lsa all 50 200 5000
 timers lsa arrival 100
 bfd all-interfaces
 !
 ! Loop-Free Alternate Fast Reroute (Node + SRLG Protection)
 fast-reroute per-prefix enable area 0 prefix-priority high
 fast-reroute per-prefix tie-break node-protecting area 0 required
 fast-reroute per-prefix tie-break srlg-disjoint area 0 index 10
 !
 ! Safe Mutual Redistribution
 redistribute bgp 65100 route-map RM_BGP_TO_OSPF`
        },
        {
          title: 'OSPF SPF/LSA Throttle History, LFA Repair Path & Tag Audit Commands',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip ospf
show ip ospf statistics detail
show ip ospf fast-reroute
show ip ospf rib 10.200.1.0 255.255.255.0
show ip cef 10.200.1.0/24 internal
show ip route 10.200.1.0 255.255.255.0 | include Tag|Metric`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show ip ospf` confirms `Initial SPF schedule delay 50 msecs`, `Minimum hold time 200 msecs`, `Maximum wait time 5000 msecs`, and `Incremental-SPF enabled`; `show ip ospf fast-reroute` shows `FRR` protected prefixes with backup `repair` next-hops pre-installed in `show ip cef ... internal`; redistributed routes carry deterministic tags `110`/`65100`.',
      comparisonTable: {
        title: 'OSPF Fast-Convergence & Loop-Protection Mechanisms Compared',
        headers: ['Mechanism', 'Convergence / Protection Target', 'Hardware / Topology Requirement', 'Primary Misconfiguration Trap'],
        rows: [
          ['Exponential SPF/LSA Throttling', '50 ms initial reaction + flap dampening', 'Any IOS-XE OSPF router', 'Setting `lsa arrival` higher than `lsa hold` drops LSAs'],
          ['Incremental SPF (iSPF)', 'Cuts CPU on leaf/subtree link moves', 'Intra-area Type-1/2 calculations', 'Does not replace LFA for <50 ms data-plane failover'],
          ['IP LFA / Remote-LFA / TI-LFA', '<50 ms precomputed CEF repair path', 'LFA needs triangle; RLFA/TI-LFA handles rings', 'Shared SRLG/fiber conduit breaks both primary & backup'],
          ['Route-Tag Guard (`set tag` / `match tag`)', 'Prevents dual-ASBR redistribution loops', 'Consistent tags across all boundary ASBRs', 'iBGP AD 200 losing to OSPF AD 110 without tag deny']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Routes fail to converge or neighbors report duplicate LSA retransmissions after lowering `timers throttle lsa all`',
          causes: [
            '`timers lsa arrival` was left at default `1000 ms` while `timers throttle lsa all` started at `50 ms` / `200 ms`, causing receiving routers to silently discard fast LSA updates.'
          ],
          resolution: [
            'Inspect `show ip ospf` for `Minimum LSA arrival` vs `Minimum hold time` across all routers in the area.',
            'Align `timers lsa arrival 100` (strictly `<=` half of the `200 ms` hold timer) consistently on every OSPF speaker.'
          ]
        },
        {
          symptom: 'OSPF external routes oscillate between two dual-ASBR routers with rising hop-counts/suboptimal paths after BGP peering recovery',
          causes: [
            'Route redistribution between OSPF (AD 110) and iBGP (AD 200) at ASBR-1 and ASBR-2 lacked matching `route-tag` deny guards, causing ASBR-2 to re-inject OSPF Type-5 routes back into BGP and vice versa.'
          ],
          resolution: [
            'Inspect `show ip route <prefix>` on both ASBRs for unexpected `O E2` routes replacing `B` routes and verify `Tag` fields.',
            'Deploy reciprocal `deny match tag` clauses at the top of both `RM_BGP_TO_OSPF` and `RM_OSPF_TO_BGP` on every ASBR.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can mutual redistribution between OSPF and BGP across two ASBRs trigger a severe routing loop with iBGP when it seemed harmless with eBGP?',
          a: 'eBGP has Administrative Distance 20, which beats OSPF AD 110—so an ASBR prefers the original eBGP route over the re-advertised OSPF copy. However, iBGP has AD 200, which is WORSE than OSPF AD 110! Without `set tag` / `match tag` deny filters (and `bgp redistribute-internal` safeguards), ASBR-2 learns the prefix via OSPF (AD 110) instead of iBGP (AD 200), feeds it back into BGP, and creates a persistent routing oscillation.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the topological limitation of standard IP LFA (RFC 5286) in a square ring, and how do Remote-LFA or TI-LFA solve it?',
          a: 'In a 4-router ring (S-A-D and S-B-D), standard LFA fails to protect S->A when B\'s shortest path to D goes back through S (failing the loop-free inequality `Cost(B,D) < Cost(B,S) + Cost(S,D)`). Remote-LFA solves this by tunneling packets to a remote PQ-node beyond S\'s shortest path (using targeted LDP/MPLS), while Segment Routing TI-LFA guarantees 100% coverage in any topology by pushing an exact post-convergence segment list.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Tune OSPF Throttling, Validate LFA Repair Paths & Guard Dual-ASBR Redistribution',
        objectives: [
          'Configure `timers throttle spf/lsa`, `ispf`, and `fast-reroute per-prefix` in an OSPF triangle.',
          'Prove that route-tag guards stop OSPF/iBGP mutual redistribution loops across two ASBRs.'
        ],
        steps: [
          'Build a 3-router OSPF Area 0 triangle (`R1–R2–R3`) with `timers throttle spf 50 200 5000`, `timers lsa arrival 100`, `ispf`, and `fast-reroute per-prefix enable`.',
          'Run `show ip ospf fast-reroute` and `show ip cef ... internal` on R1 to confirm a repair path via R3 for destinations behind R2.',
          'Attach two ASBRs doing mutual OSPF <-> BGP redistribution with tags `110` and `65100`; verify `show ip route` confirms zero feedback loops.'
        ]
      },
      references: [
        {
          label: 'Cisco IOS-XE 17 IP Routing: OSPF Loop-Free Alternate Fast Reroute',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-lfa-frr.html'
        },
        {
          label: 'Cisco IOS-XE 17 IP Routing Configuration Guide (BGP, OSPF, BFD & FRR)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing.html'
        },
        {
          label: 'IETF RFC 5286 (Basic Specification for IP Fast Reroute: Loop-Free Alternates)',
          url: 'https://www.rfc-editor.org/info/rfc5286/'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 6. cisco-ise-psn-pki-failover
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'identity-ise' },
    {
      id: 'ise-ha-pki-survivability',
      name: 'Cisco ISE High Availability, PKI & Survivability',
      summary: 'Distributed ISE 3.x PAN/MnT/PSN topology design, load-balanced RADIUS dead-time tuning, EAP-TLS certificate pinning/OCSP survivability, and IBNS 2.0 Critical Auth ACL/VLAN fallback.'
    },
    {
      id: 'cisco-ise-psn-pki-failover',
      title: 'Cisco ISE 3.x PAN/MnT/PSN High Availability, Load-Balanced RADIUS Dead-Time Timers, EAP-TLS Pinning & Critical Auth ACL',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Design survivable Cisco ISE 3.x distributed clusters by decoupling PAN/MnT/PSN personas, eliminating UDP RADIUS load-balancer dead-time blackouts, ensuring OCSP/CRL-resilient EAP-TLS validation, and enforcing IBNS 2.0 Critical Auth ACLs.',
      tags: ['ISE 3.4', 'PAN', 'MnT', 'PSN', 'RADIUS Dead-Time', 'EAP-TLS', 'PKI', 'Critical Auth', 'IBNS 2.0'],
      overview: 'An ISE outage should never lock legitimate employees out of a campus or hospital. Resilient Cisco ISE 3.x architectures separate Primary/Secondary PAN (with optional Auto-Failover via a health-check node), Active/Active MnT logging pairs, and horizontally scaled PSNs—while configuring Network Access Devices (NADs) with deterministic RADIUS `deadtime`, `automate-tester`, and `AAA_DOWN` Critical Auth policies. Equally critical are avoiding UDP load-balancer CoA asymmetry traps and ensuring EAP-TLS certificate revocation checks (`OCSP`/`CRL`) degrade gracefully instead of rejecting valid endpoints when PKI responders stall.',
      keyConcepts: [
        {
          term: 'ISE 3.x Distributed Persona Architecture (PAN / MnT / PSN)',
          detail: 'Primary PAN handles policy writes and replicates config DB to Secondary PAN (auto-failover requires a third non-PAN MnT/PSN witness node so split-brain never promotes two Primary PANs). MnT runs active/active log ingestion. PSNs execute RADIUS/TACACS+/CoA/Profiling independently and survive PAN outages indefinitely for existing policy enforcement.'
        },
        {
          term: 'NAD RADIUS `deadtime` & `automate-tester` Tuning',
          detail: 'Without `radius-server dead-criteria` and `automate-tester username ... probe-on`, a Catalyst switch keeps sending 3–5s timeouts to a dead PSN on every port auth—delaying failover by 15+ seconds per endpoint. Setting `timeout 3`, `retransmit 2`, `deadtime 5`, and `automate-tester` keeps failover clean and marks dead PSNs offline proactively.'
        },
        {
          term: 'Direct PSN Server-Group vs Load Balancer VIP Caveats',
          detail: 'Putting PSNs behind an L4 load balancer (`F5 VIP`) requires sticky source-IP persistence (`timeout >= EAP session`) so fragmented multi-round EAP-TLS Access-Challenges reach the SAME PSN! Additionally, NADs must authorize EVERY individual PSN IP under `aaa server radius dynamic-author` for CoA (UDP 1700), because PSNs initiate CoA from their own IP rather than the VIP.'
        },
        {
          term: 'EAP-TLS Pinning, OCSP/CRL Timeouts & AD Latency',
          detail: 'If ISE is configured for strict OCSP/CRL checking (`Reject if OCSP/CRL unreachable`), an unreachable internal PKI responder breaks 100% of 802.1X EAP-TLS logins even when ISE PSNs are healthy! Production profiles configure cached CRL/OCSP grace windows or `Ignore/Continue` fallback policies alongside dual internal AD/CA connections.'
        },
        {
          term: 'IBNS 2.0 `AAA_DOWN` Critical Auth VLAN & Critical ACL',
          detail: 'When ALL PSNs in the RADIUS server-group are marked `DEAD`, IBNS 2.0 C3PL catches `authentication-failure` / `aaa-available` (`AAA_DOWN`) and invokes `authorize` with `critical-auth`—placing data ports into `CRITICAL_DATA_VLAN` (or applying a pre-staged local `CRITICAL_ACL` when single-VLAN design is used) and triggering `reinitialize` once `AAA_ALIVE` returns.'
        }
      ],
      architectureDetails: [
        'PAN Auto-Failover Split-Brain Prevention: In ISE 3.3/3.4 (`Administration > System > Deployment > PAN Failover`), enabling Automatic PAN Failover requires configuring a Health Check Node (typically a dedicated MnT or PSN outside the primary DC). If Primary PAN fails, the witness confirms Primary unreachability before promoting Secondary PAN—never enable auto-failover across only 2 nodes over an unstable WAN without a third witness.',
        'RADIUS Load Balancing vs Native NAD Server-Group Failover: For wired Catalyst 9000 switches, native `aaa group server radius` with `load-balance method least-outstanding` (plus `batch-size 25`) across 2–4 local/regional PSNs eliminates the external load-balancer single point of failure AND eliminates VIP-to-PSN CoA NAT/SNAT mismatches.',
        'Preconditions & Operational Risk Warning: Never deploy `critical-auth` with an unrestricted `permit ip any any` Critical ACL or unrestricted Critical VLAN across high-security/PCI ports without compensating controls; conversely, forgetting `authentication event server dead action authorize` + `authentication event server alive action reinitialize` leaves ports stuck permanently in Critical Auth even hours after ISE recovers. Before modifying ISE PAN/PSN system certificates (`Admin` / `EAP Authentication`), confirm SANs match FQDNs and export a fresh ISE configuration + operational backup.',
        'Deterministic Rollback: Export an ISE configuration backup (`Administration > System > Backup & Restore`) and save Catalyst `aaa` / `policy-map type control subscriber` configs. If a new PSN/LB VIP or OCSP strictness change breaks auth, remove the faulty PSN from the NAD `aaa group server radius` (or temporarily disable strict OCSP rejection in the ISE `Certificate Authentication Profile`), and issue `clear authentication sessions` on affected test ports.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300/9500 Redundant ISE PSN Server-Group, Dead-Time & IBNS 2.0 Critical Auth',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Redundant RADIUS PSNs with Proactive Probe & Fast Dead-Criteria ===
radius server ISE-PSN-DC1
 address ipv4 10.200.50.21 auth-port 1812 acct-port 1813
 automate-tester username ise-health-probe probe-on
 key 7 <REDACTED>
!
radius server ISE-PSN-DC2
 address ipv4 10.200.51.21 auth-port 1812 acct-port 1813
 automate-tester username ise-health-probe probe-on
 key 7 <REDACTED>
!
aaa group server radius ISE_PROD_GRP
 server name ISE-PSN-DC1
 server name ISE-PSN-DC2
 load-balance method least-outstanding batch-size 25
 deadtime 5
!
ip radius source-interface Loopback0
radius-server dead-criteria time 5 tries 3
!
! === 2. CoA Must Trust ALL Individual PSN IPs (Even Behind LB VIP) ===
aaa server radius dynamic-author
 client 10.200.50.21 server-key 7 <REDACTED>
 client 10.200.51.21 server-key 7 <REDACTED>
!
! === 3. IBNS 2.0 Critical Auth Fallback ACL & VLAN Recovery ===
ip access-list extended ACL_CRITICAL_AUTH
 permit udp any eq bootpc any eq bootps
 permit udp any any eq domain
 permit tcp any 10.200.0.0 0.0.255.255 eq 443
 deny ip any any
!
class-map type control subscriber match-all AAA_DOWN
 match result-type aaa-timeout
!
policy-map type control subscriber PM_CAMPUS_IBNS2
 event agent-found match-all
  10 class always do-until-failure
   10 authenticate using dot1x retries 2 retry-time 0 priority 10
 event authentication-failure match-first
  10 class AAA_DOWN do-until-failure
   10 activate service-template CRITICAL_DATA_TMPL
   20 authorize
 event aaa-available match-all
  10 class always do-until-failure
   10 clear-session
!
service-template CRITICAL_DATA_TMPL
 vlan 900
 access-group ACL_CRITICAL_AUTH`
        },
        {
          title: 'ISE PSN Reachability, Dead-Server Status, CoA & Critical Auth Verification',
          platform: 'Cisco IOS-XE 17.15 + ISE CLI / GUI',
          code: `! === Catalyst Switch Checks ===
show aaa servers
show aaa dead-clients
show access-session
show access-session interface GigabitEthernet1/0/10 details
show aaa dynamic-author statistics
!
! === ISE CLI Checks (Admin/PSN Node SSH) ===
! show application status ise
! show logging application ise-psc.log tail
! GUI Path: Administration > System > Deployment (PAN/MnT/PSN Sync & Failover Health)
! GUI Path: Administration > System > Certificates > Certificate Authentication Profile (OCSP/CRL)`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show aaa servers` marks `ISE-PSN-DC1` `UP` and when `DC1` UDP/1812 is blocked, `automate-tester` transitions `DC1` to `DEAD` within 15s and shifts auth to `ISE-PSN-DC2`; blocking both PSNs activates `CRITICAL_DATA_TMPL` (`VLAN 900` + `ACL_CRITICAL_AUTH`), and restoring `DC1` fires `aaa-available` `clear-session` to re-authenticate cleanly.',
      comparisonTable: {
        title: 'ISE RADIUS Load Balancing vs Native NAD Server-Group Failover',
        headers: ['Design Dimension', 'NAD Native Server-Group (`least-outstanding`)', 'External L4 Load Balancer VIP (F5/NetScaler)'],
        rows: [
          ['EAP-TLS Multi-Round Stickiness', 'Guaranteed natively per session by switch', 'Requires strict source-IP/Calling-Station-ID persistence'],
          ['CoA (UDP 1700) Behavior', 'PSN IP matches NAD `radius server` & `dynamic-author`', 'PSNs originate CoA from real IP unless SNAT/iRule mapped'],
          ['Dead PSN Detection', '`automate-tester` probes each PSN directly', 'VIP health monitors probe PSNs; switch sees single VIP'],
          ['Blast Radius & Complexity', 'Zero external LB dependency; simple on Catalyst', 'Useful for massive wireless WLC/VPN concentrations']
        ]
      },
      troubleshooting: [
        {
          symptom: 'EAP-TLS logins fail intermittently behind an F5/ADC RADIUS VIP with ISE Live Log error `5440 Endpoint abandoned EAP session`',
          causes: [
            'Load balancer round-robined subsequent UDP/1812 EAP-TLS frames from the same switch/WLC to a DIFFERENT PSN node that lacked the active TLS handshake state.',
            'Or `Calling-Station-Id` / source-IP persistence timeout was shorter than the EAP authentication exchange.'
          ],
          resolution: [
            'Configure source-IP + `Calling-Station-Id` RADIUS persistence (`>= 120s`) on the ADC VIP, OR migrate wired Catalyst switches to native `aaa group server radius` with `load-balance method least-outstanding` pointing directly to PSN IPs.'
          ]
        },
        {
          symptom: 'All corporate laptops suddenly fail 802.1X EAP-TLS logins simultaneously while ISE PSNs show normal CPU and valid node sync',
          causes: [
            'Internal Enterprise CA OCSP responder or CRL distribution point (`CDP`) became unreachable, and the ISE `Certificate Authentication Profile` was configured to reject authentications if revocation status cannot be verified.'
          ],
          resolution: [
            'Check ISE Live Logs (`12516 OCSP / CRL check failed`) and test HTTP/AIA/CDP reachability from the PSN CLI.',
            'Verify OCSP responder health or configure graceful revocation caching/fallback in `Administration > Identity Management > External Identity Sources > Certificate Authentication Profile`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does ISE PAN Automatic Failover require a third Health-Check Witness node instead of letting Primary and Secondary PAN decide failover alone?',
          a: 'Across two nodes alone, a WAN link partition makes both Primary and Secondary PAN believe the peer is dead—causing split-brain where BOTH promote to Primary PAN and diverge policy databases. A third Health-Check Witness node breaks the tie: Secondary PAN only promotes if the witness also confirms Primary PAN is genuinely down.',
          difficulty: 'Principal'
        },
        {
          q: 'Why must you list EVERY individual PSN IP under `aaa server radius dynamic-author` on a Catalyst switch even when RADIUS authentication points to a single Load Balancer VIP?',
          a: 'RADIUS authentication (UDP 1812) flows from switch -> VIP -> PSN. However, Change of Authorization (CoA, UDP 1700) is initiated asynchronously in the reverse direction by an individual PSN (e.g., after profiling or ANC quarantine). Unless translated back through the LB VIP, the switch sees the PSN\'s physical IP and rejects the CoA if only the VIP IP is trusted in `dynamic-author`.',
          difficulty: 'Principal'
        },
        {
          q: 'Why is `event aaa-available` (`clear-session`) essential alongside `AAA_DOWN` Critical Auth in IBNS 2.0?',
          a: 'Without an `aaa-available` trigger (`clear-session` or `reinitialize`), endpoints placed into `CRITICAL_DATA_VLAN` / `CRITICAL_ACL` during an ISE outage stay trapped in Critical Auth forever—missing SGTs, dynamic VLANs, and posture checks—even long after PSNs recover.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Test ISE PSN Dead-Time Failover & IBNS 2.0 Critical Auth Recovery',
        objectives: [
          'Verify `automate-tester` detects a dead PSN within seconds rather than hanging active 802.1X endpoints.',
          'Validate `AAA_DOWN` activation of `CRITICAL_DATA_TMPL` and automatic restoration via `aaa-available`.'
        ],
        steps: [
          'Configure two RADIUS PSNs on a Catalyst 9300 with `automate-tester`, `deadtime 5`, and IBNS 2.0 `PM_CAMPUS_IBNS2`.',
          'Authenticate a laptop via 802.1X against `ISE-PSN-DC1`, then block UDP/1812 to `DC1` and observe `show aaa servers` mark `DC1` `DEAD` and fail over to `DC2`.',
          'Block UDP/1812 to `DC2` as well, bounce a test port, and confirm `show access-session` places it in `CRITICAL_DATA_TMPL` (`VLAN 900`).',
          'Restore UDP/1812 reachability and verify `aaa-available` clears and re-authenticates the session back to its normal corporate VLAN.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Distributed Deployment & High Availability',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_deployment.html'
        },
        {
          label: 'Cisco Catalyst 9300 IEEE 802.1X & IBNS 2.0 Configuration Guide (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 7. cisco-ise-coa-mab-iot-profiling
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'identity-ise' },
    { id: 'ise-ibns2-auth' },
    {
      id: 'cisco-ise-coa-mab-iot-profiling',
      title: 'Cisco ISE CoA Port Bounce vs Reauth, DHCP/RADIUS/SNMP Probe Profiling & Industrial IoT MAB Hardening',
      level: 'Senior',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate headless IoT DHCP stalls and MAC-spoofing lateral movement by choosing `CoA Port-Bounce` vs single-VLAN dACL/SGT transitions, pairing Device Sensor (`cdp`/`lldp`/`dhcp`) with RADIUS probes, and hardening MAB with Sticky MAC/Port-Security.',
      tags: ['ISE 3.4', 'CoA', 'Port Bounce', 'Profiling', 'Device Sensor', 'MAB', 'IoT Hardening', 'RFC 5176'],
      overview: 'Headless devices—IP cameras, medical monitors, badge controllers, and industrial PLCs—cannot run 802.1X supplicants and depend on MAC Authentication Bypass (MAB) combined with Cisco ISE Profiling. However, deploying naive MAB leaves ports vulnerable to trivial MAC spoofing, while switching an endpoint\'s VLAN after profiling using `CoA-Reauth` leaves the device holding an invalid IP lease until reboot. Architects must master Catalyst Device Sensor vs external DHCP/SNMP probes, `CoA-Port-Bounce` vs `CoA-Reauth` (and zero-bounce single-VLAN dACL/SGT designs), and MAB hardening controls.',
      keyConcepts: [
        {
          term: 'CoA-Reauthenticate vs CoA-Port-Bounce (RFC 5176)',
          detail: '`CoA-Reauth` (`cisco-avpair="subscriber:command=reauthenticate"`) updates a port\'s dACL, SGT, or VLAN without dropping physical carrier—fast, non-disruptive, BUT headless IoT devices do NOT know their VLAN changed and retain their old IP! `CoA-Port-Bounce` (`bounce-host-port`) flaps link down for ~1–2s, forcing an immediate link-up DHCP Discover.'
        },
        {
          term: 'Single-VLAN + dACL/SGT Zero-Bounce Architecture',
          detail: 'Assigning all endpoints to one unified access VLAN and differentiating access strictly via dACLs or TrustSec SGTs removes the need for `CoA-Port-Bounce` entirely—eliminating DHCP lease re-acquisition delays and IP phone/camera session drops during profiling transitions.'
        },
        {
          term: 'Catalyst Device Sensor (`RADIUS` Accounting) vs Helper Probes',
          detail: 'Instead of spanning traffic or forwarding raw `ip helper-address` copies to every PSN, Catalyst 9000 Device Sensor (`device-sensor accounting`) extracts CDP, LLDP, DHCP Option 55/60, and HTTP User-Agent TLVs directly into RADIUS Accounting-Start/Interim packets sent to ISE PSNs—greatly reducing network probe chatter.'
        },
        {
          term: 'Industrial IoT MAB Hardening (Anti-MAC Spoofing)',
          detail: 'Because MAB checks only a cleartext MAC address, harden MAB-authorized ports using: (1) Single-Host or Multi-Domain Auth (`host-mode single-host` / `multi-auth`), (2) `switchport port-security` sticky/static binding or ISE `Profile-Locked` Endpoint Identity Groups, (3) strict dACL/SGACL limiting the PLC/camera strictly to its SCADA/NVR IP+port, and (4) `IPSG` + `DAI`.'
        }
      ],
      architectureDetails: [
        'Profiling Certainty Factor & `CoA` Storm Prevention: ISE calculates a numeric Certainty Factor (`CF`) across matching probe rules (e.g., MAC OUI = +10, DHCP Option 55 = +20, CDP/LLDP `System Description` = +30). Avoid low-threshold rules (`CF >= 10` matching only MAC OUI!) that misclassify laptops behind USB adapters or allow spoofed OUIs; require multi-attribute correlation (e.g., `OUI + DHCP Option 55/60 + LLDP`) before triggering `CoA`.',
        'CoA Type Scoping in ISE (`Global` vs `Authorization Profile`): In ISE (`Work Centers > Profiler > Settings`), global Profiling CoA can be set to `Reauth`, `Port Bounce`, or `No CoA`. Best practice keeps global Profiling CoA as `Reauth` when using dACL/SGT-only updates, OR `Port Bounce` ONLY when profiling genuinely shifts a device from a Quarantine/Staging VLAN into a dedicated IoT production VLAN.',
        'Preconditions & Operational Risk Warning: Never enable `CoA-Port-Bounce` globally on ports serving real-time industrial control PLCs, safety relays, or active medical infusion pumps—a 2-second link drop caused by a late DHCP/SNMP profiling reclassification will trip PLC watchdog timers or drop active clinical streams! Additionally, verify `device-tracking policy` (`security-level glean`) is bound before enforcing IP-based dACLs, or the switch may drop packets while waiting to learn the IoT device IP.',
        'Deterministic Rollback: Export existing `device-sensor`, `policy-map type control subscriber`, and ISE Authorization Profile configurations. To stop unintended port bouncing immediately without disabling authentication, switch ISE `Profiler CoA Type` to `No CoA` or `Reauth` (`Administration > System > Settings > Profiling`), and temporarily widen or bypass a blocking IoT dACL in ISE Policy Sets.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 Device Sensor Profiling Telemetry & Hardened IoT MAB Port',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === 1. Enable Device Sensor to Stream CDP/LLDP/DHCP TLVs Inside RADIUS Acct ===
device-sensor filter-list dhcp list DHCP_PROF_TLVS
 option name host-name
 option name class-identifier
 option name parameter-request-list
!
device-sensor filter-list lldp list LLDP_PROF_TLVS
 tlv name system-name
 tlv name system-description
 tlv name capabilities
!
device-sensor filter-spec dhcp include list DHCP_PROF_TLVS
device-sensor filter-spec lldp include list LLDP_PROF_TLVS
device-sensor notify all-changes
!
aaa accounting update newinfo periodic 1440
!
! === 2. SISF Device-Tracking & Hardened MAB Access Interface ===
device-tracking policy DT_IOT_ACCESS
 security-level glean
 tracking enable
!
interface GigabitEthernet1/0/22
 description IOT-AXIS-CAMERA-MAB-HARDENED
 switchport access vlan 120
 switchport mode access
 authentication host-mode single-host
 authentication periodic
 authentication timer reauthenticate server
 access-session port-control auto
 mab
 ip dhcp snooping limit rate 15
 ip verify source
 device-tracking attach-policy DT_IOT_ACCESS
 service-policy type control subscriber PM_CAMPUS_IBNS2`
        },
        {
          title: 'Device Sensor, Profiling CoA, dACL & MAB Session Diagnostics',
          platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
          code: `! === Switch Verification ===
show device-sensor cache interface GigabitEthernet1/0/22
show access-session interface GigabitEthernet1/0/22 details
show device-tracking database interface GigabitEthernet1/0/22
show ip access-lists dynamic
show aaa dynamic-author statistics
!
! === ISE GUI / Policy Checks ===
! Work Centers > Profiler > Profiling Policies (Certainty Factor & Minimum Rules)
! Administration > System > Settings > Profiling (CoA Type: No CoA / Reauth / Port Bounce)
! Operations > RADIUS > Live Logs (Verify cisco-avpair=subscriber:command=bounce-host-port vs reauthenticate)`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show device-sensor cache` displays `LLDP` `system-description` and `DHCP` `parameter-request-list` TLVs forwarded to ISE via RADIUS Accounting; `show access-session` reflects `Method: mab`, `Status: Authz Success`, applied `ACS ACL` restricting traffic solely to NVR `10.50.10.20:554/443`, and `show aaa dynamic-author statistics` records `CoA-ACK` without NAKs.',
      comparisonTable: {
        title: 'ISE CoA Actions & Profiling Collection Methods Compared',
        headers: ['Mechanism', 'Physical Link Impact', 'Endpoint IP Renewal', 'Best Enterprise Use Case'],
        rows: [
          ['`CoA-Reauthenticate`', 'Link stays UP (0 ms drop)', 'No DHCP renewal triggered', 'Same-VLAN dACL or TrustSec SGT policy changes'],
          ['`CoA-Port-Bounce`', 'Link drops ~1–2 seconds', 'Forces fresh DHCP Discover', 'Profiling transitions across different VLANs (non-OT)'],
          ['`CoA-Terminate`', 'Tears down session (`restart`)', 'Resets auth state machine', 'ANC Quarantine / compromised endpoint eviction'],
          ['Catalyst Device Sensor', 'Passive switch-to-ISE RADIUS TLV push', 'N/A (telemetry only)', 'Eliminates raw `ip helper-address` / SPAN probe bloat']
        ]
      },
      troubleshooting: [
        {
          symptom: 'New IP camera transitions from Unknown VLAN 999 to Camera VLAN 120 in ISE Live Logs, yet remains unreachable with a 10.99.x.x IP',
          causes: [
            'ISE sent `CoA-Reauth` instead of `CoA-Port-Bounce` when changing the port VLAN, leaving the camera unaware it needed a new DHCP lease in VLAN 120.'
          ],
          resolution: [
            'Switch Profiling CoA (`Administration > System > Settings > Profiling`) to `Port Bounce` for cross-VLAN profiling transitions, OR keep all wired ports on one unified access VLAN and isolate cameras via dACL/SGT.'
          ]
        },
        {
          symptom: 'MAB IoT device stays stuck in `Unknown` profile in ISE Context Visibility even though DHCP works',
          causes: [
            'Neither `device-sensor` RADIUS accounting nor `ip helper-address <PSN_IP>` is configured to deliver DHCP Option 55/60 to ISE PSNs.',
            'Or `device-sensor accounting` / `aaa accounting update newinfo` is missing on the Catalyst switch.'
          ],
          resolution: [
            'Verify `show device-sensor cache interface <if>` populates DHCP/LLDP TLVs and confirm `aaa accounting network default start-stop group ISE_PROD_GRP` is active.',
            'Inspect ISE Live Logs to verify RADIUS Accounting-Interim packets contain `cisco-avpair` sensor attributes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling `CoA-Port-Bounce` cause an unintended outage in an industrial manufacturing plant or hospital?',
          a: 'A `CoA-Port-Bounce` drops Ethernet carrier for 1–2 seconds. While an office laptop tolerates a 2-second blip to renew DHCP, industrial PLCs, safety relays, and medical telemetry endpoints immediately drop deterministic TCP/UDP control loops and trigger machine-stop alarms or watchdog faults. OT/medical networks should pre-provision static/single-VLAN SGT/dACL enforcement (`No CoA` or `CoA-Reauth` only) instead of bouncing ports.',
          difficulty: 'Principal'
        },
        {
          q: 'How do you prevent an attacker from unplugging an authorized MAB IP camera and spoofing its MAC address to gain full corporate LAN access?',
          a: 'Bind the camera port with `host-mode single-host`, enforce a strict dACL or TrustSec SGACL permitting ONLY the camera\'s required protocol/destination (e.g., RTSP/HTTPS strictly to the NVR server, denying all RFC 1918 lateral access), enable `Device Sensor` + multi-probe anomaly detection in ISE (`MAC + DHCP/LLDP mismatch` triggers ANC quarantine), and apply `IPSG` + `DAI`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Configure Catalyst Device Sensor, Profile a Headless Client & Compare CoA Actions',
        objectives: [
          'Capture DHCP Option 55 and LLDP TLVs inside `show device-sensor cache` without SPAN.',
          'Observe `CoA-Reauth` vs `CoA-Port-Bounce` behavior on a simulated MAB endpoint.'
        ],
        steps: [
          'Enable `device-sensor` filter-lists for DHCP and LLDP plus `aaa accounting update newinfo` on a Catalyst 9300 port.',
          'Connect a test endpoint via MAB; inspect `show device-sensor cache interface ...` and confirm ISE Context Visibility populates manufacturer/OS attributes.',
          'Trigger `CoA-Reauth` first (verify link stays up and dACL updates in `show ip access-lists dynamic`), then test `CoA-Port-Bounce` to confirm link transition and DHCP renewal.'
        ]
      },
      references: [
        {
          label: 'Cisco ISE 3.4 Administrator Guide — Endpoint Profiling & Asset Visibility',
          url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
        },
        {
          label: 'IETF RFC 5176 (Dynamic Authorization Extensions to RADIUS — CoA)',
          url: 'https://www.rfc-editor.org/info/rfc5176/'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 8. cisco-sdwan-tloc-omp-bfdfailover
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    { id: 'routing-sdwan' },
    { id: 'catalyst-sdwan' },
    {
      id: 'cisco-sdwan-tloc-omp-bfdfailover',
      title: 'Catalyst SD-WAN OMP Graceful Restart, TLOC Color Extensions, IPsec Tunnel Scale & App-Aware BFD Failover',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Sustain SD-WAN site forwarding during full controller isolation using bounded OMP Graceful Restart timers, engineer dual-router TLOC Extensions without underlay routing loops, and bound IPsec/BFD tunnel scale for regional fabrics.',
      tags: ['Catalyst SD-WAN', 'OMP', 'Graceful Restart', 'TLOC Extension', 'BFD', 'IPsec Scale', 'AAR'],
      overview: 'Large-scale Cisco Catalyst SD-WAN deployments fail in production for three predictable reasons: misconfigured OMP Graceful Restart timers flushing live branch routes during prolonged Controller outages, TLOC Extension loops/MTU clipping on dual-router HA sites, and full-mesh `O(N^2)` BFD/IPsec tunnel exhaustion exceeding Catalyst 8200/8300 platform limits. Senior WAN architects must tune OMP Graceful Restart cleanly, build deterministic TLOC Extensions, constrain overlay topology via Centralized Control Policies, and separate fast BFD blackout timers from dampened AAR brownout timers.',
      keyConcepts: [
        {
          term: 'OMP Graceful Restart Mechanics & Timer Hazards',
          detail: 'When a WAN Edge loses DTLS/TLS control tunnels to all Controllers, OMP Graceful Restart preserves cached vRoutes, TLOCs, and symmetric IPsec keys in the forwarding plane for `graceful-restart-timer` (default 43,200s = 12 hours; max 604,800s = 7 days). WARNING: changing `omp graceful-restart` or timers resets live OMP sessions; also, if static/new keys expire during multi-day outages without Controller reachability, stale tunnels eventually fail.'
        },
        {
          term: 'TLOC Extension on Dual-Router HA Branches',
          detail: 'Allows Edge-1 (connected physically only to MPLS) and Edge-2 (connected only to Internet) to borrow each other\'s WAN transport across a dedicated local cross-link (`tloc-extension` interface in `VPN 0`). Edge-1 builds an IPsec tunnel with color `biz-internet` routed over the TLOC-Extension subnet to Edge-2\'s WAN router—giving both routers active-active dual-transport resiliency.'
        },
        {
          term: 'IPsec Tunnel Scale & Hub-Spoke / Regional Topology',
          detail: 'Every branch with `T` TLOCs peering full-mesh against `N` branches builds `N * T^2` BFD sessions and IPsec SAs. At 500+ sites with 2 TLOCs, full-mesh creates 2,000+ BFD sessions per branch, saturating C8200/C8300 BFD PPS budgets. Hub-and-Spoke or Regional-Mesh Centralized Control Policies (`tloc-list` filtering) cut tunnel counts by 90%.'
        },
        {
          term: 'BFD Blackout vs App-Aware Routing (AAR) Brownout Tuning',
          detail: 'BFD liveness (`hello-interval * multiplier`, e.g., `1000ms * 7` on Internet, `500ms * 3` on MPLS) handles hard link blackouts. AAR (`app-route poll-interval * multiplier`, default 10m * 6 = 60 min!) handles SLA degradation (loss/latency/jitter). Tune AAR to `60000ms * 3` (3 min) for balanced voice/ERP brownout failover without broadband oscillation.'
        }
      ],
      architectureDetails: [
        'TLOC Extension Routing & NAT Rules: The TLOC Extension link between Edge-1 and Edge-2 sits in `VPN 0`, MUST exclude OMP/control traffic unless intended, and requires a default or next-hop static route on Edge-1 pointing to Edge-2\'s TLOC-Extension IP (and on Edge-2\'s WAN gateway/NAT router, a return route to Edge-1\'s TLOC-Extension `/30`!). If Edge-2 uses `nat` on its `biz-internet` interface, ensure NAT applies to traffic arriving from Edge-1\'s TLOC-Extension interface too.',
        'MTU Clipping on TLOC Extensions + GRE/IPsec: Double-check underlay MTU across the TLOC Extension cross-link (`ip mtu 1500` or jumbo `9000` if LAN switch supports it) and verify `ip tcp adjust-mss 1360` on service-side SVIs so ESP + GRE/UDP NAT-T encapsulation never fragments over broadband circuits.',
        'Preconditions & Operational Risk Warning: Never toggle `omp graceful-restart` or alter `graceful-restart-timer` on production WAN Edges during business hours—modifying OMP GR parameters tears down and rebuilds the entire OMP adjacency and flushes all overlay routes briefly! Similarly, tightening BFD `hello-interval` below `300 ms` across dirty broadband/LTE circuits causes continuous false-positive tunnel flaps and massive OMP/BFD churn across Hubs.',
        'Deterministic Rollback: Export the active Feature Profile / Device Template revision in Catalyst SD-WAN Manager before pushing BFD, OMP, or Control Policy updates. If a Centralized Control Policy restricts too many TLOCs or BFD tuning triggers tunnel flapping, roll back immediately to the previous Configuration Group / Device Template version in SD-WAN Manager (or disable the faulty `apply-policy` on the Controller), and verify `show sdwan bfd sessions` / `show sdwan omp routes` stabilize.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 8300/8000V SD-WAN OMP GR, TLOC Extension & BFD/AAR Policy Inspection',
          platform: 'Cisco IOS-XE SD-WAN 17.15 (cEdge)',
          code: `! === cEdge Configuration Preview (Pushed via SD-WAN Manager Template/Profile) ===
sdwan
 omp
  no shutdown
  graceful-restart
  timers
   graceful-restart-timer 43200
   holdtime 60
   advertisement-interval 1
  !
 ! === TLOC Extension on Edge-1 Borrowing Edge-2's biz-internet ===
 interface GigabitEthernet0/0/1
  description TLOC-EXT-TO-EDGE2-INET
  no shutdown
  ip address 172.16.254.1 255.255.255.252
 !
 interface Tunnel1
  ip unnumbered GigabitEthernet0/0/1
  tunnel source GigabitEthernet0/0/1
  tunnel mode sdwan
 !
 sdwan
  interface GigabitEthernet0/0/1
   tunnel-interface
    encapsulation ipsec
    color biz-internet
    tloc-extension GigabitEthernet0/0/2`
        },
        {
          title: 'OMP Graceful Restart, TLOC Extension, BFD Scale & Tunnel Diagnostics',
          platform: 'Cisco IOS-XE SD-WAN 17.15',
          code: `show sdwan control connections
show sdwan omp summary
show sdwan omp peers
show sdwan omp tlocs
show sdwan omp routes detail
show sdwan bfd summary
show sdwan bfd sessions | include up|down|biz-internet|mpls
show sdwan app-route stats summary
show sdwan ipsec outbound-connections
show platform hardware qfp active feature sdwan datapath statistics`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show sdwan omp summary` confirms `graceful-restart: enabled`, `timer: 43200s`; `show sdwan omp tlocs` displays both native `mpls` TLOC and extended `biz-internet` TLOC `up`; `show sdwan bfd summary` reports tunnel counts within platform capacity (`< 1000` sessions) and `app-route` shifts Voice traffic cleanly within 180s of injected 3% loss.',
      comparisonTable: {
        title: 'Catalyst SD-WAN Topology & Resiliency Controls Compared',
        headers: ['Control Mechanism', 'Scale / Availability Benefit', 'Latency / Convergence Impact', 'Primary Design Risk'],
        rows: [
          ['OMP Graceful Restart (`43200s`)', 'Data plane keeps cached routes during Controller isolation', 'Preserves existing paths up to `43200s` (NO protection vs WAN/node crash; new policy/key updates pause)', 'Changing GR config flaps OMP; stale routes persist until expiry'],
          ['TLOC Extension (Dual-Router)', 'Active-active MPLS+INET on both Edges', 'Zero single-WAN router isolation', 'Missing return route on peer WAN/NAT breaks extended tunnel'],
          ['Hub-Spoke Control Policy', 'Cuts `O(N^2)` BFD/IPsec tunnels by >85%', 'Adds Hub hop latency for spoke-spoke', 'Misapplied TLOC list blackholes regional traffic'],
          ['Split BFD vs AAR Timers', 'Fast blackout (`~1.5–7s`) + stable brownout (`~3m`)', 'Prevents broadband flow ping-pong', 'Sub-300ms BFD over LTE causes chronic false flaps']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Edge-1 shows its TLOC-Extended `biz-internet` BFD sessions stuck in `down` while Edge-2\'s native `biz-internet` is `up`',
          causes: [
            'Edge-2\'s WAN router or ISP modem lacks a return route back to the TLOC-Extension `/30` subnet (or Edge-2 did not NAT traffic arriving from the TLOC-Extension interface).'
          ],
          resolution: [
            'Verify `show ip route` in `VPN 0` on Edge-1 and Edge-2, and run `ping 8.8.8.8 source GigabitEthernet0/0/1` (VPN 0) from Edge-1.',
            'Confirm `nat` is active on Edge-2\'s WAN interface for TLOC-Extension traffic and verify return static routes on Edge-2\'s ISP gateway if not using PAT.'
          ]
        },
        {
          symptom: 'Branch Catalyst 8200 experiences high QFP CPU and random BFD tunnel drops after adding 400 new remote retail spokes',
          causes: [
            'Default full-mesh OMP TLOC distribution exceeded the branch router\'s maximum IPsec/BFD tunnel scale (`show sdwan bfd summary`), dropping BFD echo packets.'
          ],
          resolution: [
            'Apply a Centralized Control Policy on the SD-WAN Controller to restrict spoke-to-spoke TLOC advertisements (`reject` remote spoke TLOCs, forcing spoke-spoke via Regional Hubs) or `restrict` unnecessary cross-color peering (`mpls` <-> `biz-internet`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'What happens to a branch WAN Edge if ALL Catalyst SD-WAN Controllers (vSmart) go offline for 4 hours while OMP Graceful Restart is at its 12-hour default?',
          a: 'All active data-plane IPsec tunnels, BFD liveness/AAR failover, and cached OMP vRoutes/TLOCs continue operating completely uninterrupted for up to 12 hours (`43,200s`). However, no NEW policy updates, key rotations, or newly added branch prefixes can be learned until at least one Controller reconnects before the timer expires.',
          difficulty: 'Principal'
        },
        {
          q: 'Why can enabling full-mesh SD-WAN across 800 branches with dual transports silently break small C8200 branch routers, and how do you fix it?',
          a: 'Dual transports per site create up to `4 * 800 = 3,200` BFD/IPsec sessions per branch—far above a small branch router\'s BFD/SA limit, causing QFP CPU starvation and BFD timeouts. Fix it cleanly via Centralized Control Policies that group spokes into Regional Hubs (or Hub-and-Spoke) and apply `restrict` on incompatible TLOC colors so each branch only holds tunnels to its Hubs and regional peers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate OMP Graceful Restart Continuity & TLOC Extension Failover',
        objectives: [
          'Prove branch-to-branch data plane forwarding survives total Controller isolation under OMP Graceful Restart.',
          'Validate dual-router TLOC Extension routing and NAT translation across `VPN 0`.'
        ],
        steps: [
          'Verify `show sdwan omp summary` confirms `graceful-restart` is active (`43200s`) and confirm traffic flows between Branch-1 and Hub.',
          'Block DTLS/TLS control ports to Controllers; verify `show sdwan control connections` drops to `connect`, while data-plane ping/BFD stays `up` using cached OMP routes.',
          'On a dual-router branch, inspect `show sdwan omp tlocs` and `ping` across the TLOC-Extension subnet to verify NAT/return-route reachability.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst SD-WAN Routing Configuration Guide — OMP & Graceful Restart (IOS-XE 17)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/routing/ios-xe-17/routing-book-xe.html'
        },
        {
          label: 'Cisco Catalyst SD-WAN Policies Guide — Application-Aware Routing (IOS-XE 17)',
          url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html'
        },
        {
          label: 'IETF RFC 5880 (Bidirectional Forwarding Detection — BFD)',
          url: 'https://www.rfc-editor.org/info/rfc5880/'
        }
      ]
    }
  );

  // ===========================================================================
  // PART B: 8 ENTERPRISE SECURITY & APPLICATION DELIVERY LESSONS (services)
  // ===========================================================================

  const f5Cat = {
    id: 'adc-load-balancing-f5',
    name: 'ADC & Global Traffic Management (F5 BIG-IP)',
    icon: '⚖️',
    summary: 'F5 BIG-IP LTM full-proxy TCP mechanics, SNAT port exhaustion, OneConnect multiplexing, BIG-IP DNS (GTM) Wide IPs & iQuery, TLS 1.3 Cipher Groups, and safe iRules.'
  };
  const f5Sub = {
    id: 'f5-bigip-ltm-dns',
    name: 'BIG-IP LTM Full-Proxy, TLS 1.3, iRules & BIG-IP DNS (GTM)',
    summary: 'Enterprise L4/L7 traffic management, SNAT pool sizing, SSL offload vs re-encryption, and multi-datacenter GSLB failover.'
  };

  // ---------------------------------------------------------------------------
  // 9. svc-f5-ltm-fullproxy-snat
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    f5Cat,
    f5Sub,
    {
      id: 'svc-f5-ltm-fullproxy-snat',
      title: 'F5 BIG-IP LTM Full-Proxy TCP Architecture, SNAT Automap Exhaustion vs SNAT Pool & OneConnect Multiplexing',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate asymmetric return drops and SNAT ephemeral port exhaustion on F5 BIG-IP LTM by sizing multi-IP SNAT Pools, pairing OneConnect with `255.255.255.255` vs `/32` masks safely, and preserving `X-Forwarded-For` client visibility.',
      tags: ['F5 BIG-IP', 'LTM', 'Full-Proxy', 'SNAT Automap', 'SNAT Pool', 'OneConnect', 'tmsh'],
      overview: 'Unlike a packet-forwarding router or transparent L4 NAT box, F5 BIG-IP LTM operates as a true Full-Proxy: it terminates the client TCP connection in TMM (Traffic Management Microkernel) and opens a completely independent server-side TCP connection to the backend pool member—with distinct MSS, window sizes, congestion control, and idle timers on each leg. Without SNAT (or L3 inline routing where the BIG-IP is the backend default gateway), backend servers reply directly to the client IP, bypassing the BIG-IP and dropping asymmetrically. Conversely, defaulting to `SNAT Automap` limits ephemeral ports to ~64k per floating self-IP per destination tuple and quickly triggers `inet port exhaustion` unless paired with sized SNAT Pools and OneConnect HTTP multiplexing.',
      keyConcepts: [
        {
          term: 'Full-Proxy TCP Architecture (Client-Side vs Server-Side Legs)',
          detail: 'BIG-IP maintains separate TCP state machines for client-to-VIP and Self-IP-to-Member. Client TCP options (`wscale`, SACK, MSS) and HTTP/2 multiplexing do not blindly pass through—LTM buffers, inspects, applies iRules/profiles, and translates to the backend profile configuration.'
        },
        {
          term: 'SNAT Automap vs Multi-IP SNAT Pool Capacity',
          detail: '`SNAT Automap` translates client source IPs to the BIG-IP egress floating Self-IP, providing ~65,535 ephemeral ports per `(SNAT_IP, Pool_Member_IP, Port)` tuple (practical safe ceiling ~55k with `TIME_WAIT` churn). Heavy proxy/API workloads or narrow backend pools hit `Inet port exhaustion` and silently drop new connections unless upgraded to a multi-IP `SNAT Pool` (N IPs = `N * 64k` ports).'
        },
        {
          term: 'OneConnect Server-Side TCP Multiplexing',
          detail: 'Requires an `http` profile. Instead of opening and tearing down one backend TCP socket per client HTTP request, OneConnect pools idle server-side sockets so multiple client requests reuse established backend TCP sessions—cutting backend `TIME_WAIT`/CPU load and conserving SNAT ports.'
        },
        {
          term: 'OneConnect Source Mask Trap (`0.0.0.0` vs `255.255.255.255`)',
          detail: 'With SNAT enabled and a `0.0.0.0` source mask, ANY client can reuse ANY idle pooled server-side connection. With `255.255.255.255` (`/32`), ONLY requests from the same client IP share a backend socket. NEVER apply OneConnect to stateful connection-bound protocols like NTLM/Kerberos auth or non-HTTP TCP streams without detaching or omitting OneConnect, or User A inherits User B\'s authenticated socket!'
        },
        {
          term: 'Client IP Visibility (`X-Forwarded-For` / Proxy Protocol)',
          detail: 'Because SNAT replaces the client L3 source IP seen by web/app servers, enable `insert-xforwarded-for` in the HTTP profile (or strip/re-insert via iRule to prevent client spoofing) so backend WAFs, SIEMs, and logs capture the true client IP.'
        }
      ],
      architectureDetails: [
        'When You Do NOT Need SNAT (Inline Routed / nPath): If backend pool members use the BIG-IP floating Self-IP on the server VLAN as their default gateway, return traffic naturally traverses the BIG-IP—eliminating SNAT entirely and preserving native client source IPs at L3. In one-arm topologies where servers route out a core switch instead of BIG-IP, SNAT (or DSR/nPath) is mandatory.',
        'OneConnect Detach Behavior & Persistence: When a single client TCP connection sends sequential HTTP requests targeting different pools (e.g., `/api` -> Pool A, `/static` -> Pool B via LTM Policy or iRule), enabling OneConnect allows LTM to detach the server-side flow after each HTTP response so the next request on the SAME client socket routes cleanly to Pool B without pinning to Pool A.',
        'Preconditions & Operational Risk Warning: Never enable a OneConnect profile on a Virtual Server serving NTLM, Negotiate/Kerberos, or legacy TCP-session-authenticated applications—server-side connection reuse crosses user security contexts and exposes authenticated sessions to subsequent clients! Similarly, never trust raw inbound `X-Forwarded-For` headers from untrusted Internet clients without scrubbing existing `X-Forwarded-For` headers before inserting the BIG-IP-observed `[IP::client_addr]`.',
        'Deterministic Rollback: Export an archive/UCS or `tmsh list ltm virtual <vs> one-line` before editing profiles. To revert immediately if SNAT Pool routing fails (e.g., missing firewall allow or return route for new SNAT Pool IPs) or OneConnect breaks an auth flow, run `tmsh modify ltm virtual <vs> source-address-translation { type automap } profiles delete { oneconnect }` (restoring the baseline profile list) and `tmsh save sys config`.'
      ],
      cliConfigs: [
        {
          title: 'F5 BIG-IP LTM Multi-IP SNAT Pool, OneConnect & Scrubbed XFF (`tmsh` + GUI Path)',
          platform: 'F5 BIG-IP TMOS 17.x (`tmsh` CLI / GUI)',
          code: `# GUI Navigation:
#   Local Traffic > Address Translation > SNAT Pool List > Create
#   Local Traffic > Profiles > Other > OneConnect / Services > HTTP
#   Local Traffic > Virtual Servers > Virtual Server List

# 1. Create a 4-IP SNAT Pool (~260,000 ephemeral ports per backend member:port)
tmsh create ltm snatpool SNAT_POOL_API_PROD members add { 10.100.20.201 10.100.20.202 10.100.20.203 10.100.20.204 }

# 2. Create OneConnect Profile (with /32 source-mask or 0.0.0.0 for stateless HTTP APIs)
tmsh create ltm profile one-connect PROF_ONECONNECT_API source-mask 255.255.255.255 max-size 10000 max-age 86400 max-reuse 1000

# 3. Create HTTP Profile Inserting X-Forwarded-For (pair with header scrub if external)
tmsh create ltm profile http PROF_HTTP_XFF insert-xforwarded-for enabled

# 4. Attach Pool, SNAT Pool, HTTP & OneConnect to Virtual Server
tmsh modify ltm virtual VS_API_443 source-address-translation { type snat pool SNAT_POOL_API_PROD } profiles replace-all-with { tcp PROF_HTTP_XFF PROF_ONECONNECT_API }
tmsh save sys config`
        },
        {
          title: 'F5 LTM Connection Table, SNAT Port Exhaustion & OneConnect Reuse Verification',
          platform: 'F5 BIG-IP TMOS 17.x (`tmsh` / `bash`)',
          code: `# Inspect active connection table entries & SNAT translation tuples
tmsh show sys connection cs-server-addr 192.0.2.80
tmsh show ltm snatpool SNAT_POOL_API_PROD

# Verify OneConnect server-side reuse ratio (New Connects vs Reuses)
tmsh show ltm profile one-connect PROF_ONECONNECT_API

# Check TMM logs for ephemeral port exhaustion or SNAT translation failures
tail -n 100 /var/log/ltm | grep -iE "port exhaustion|snat|tmm"
tmsh show sys performance connections`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm profile one-connect PROF_ONECONNECT_API` reports `Total Reuses: 42,810` vs `New Connects: 1,120` (97.4% socket reuse); `tmsh show ltm snatpool SNAT_POOL_API_PROD` shows balanced distribution across `.201–.204` with zero `port exhaustion` events in `/var/log/ltm`.',
      comparisonTable: {
        title: 'F5 BIG-IP LTM Return-Path & Source Translation Options',
        headers: ['Mode', 'Client IP Seen by Server', 'Ephemeral Port Scale', 'Architectural Requirement'],
        rows: [
          ['No SNAT (Inline Routed)', 'Original Client IP', 'Unlimited (no BIG-IP SNAT)', 'Backend server default gateway MUST point to BIG-IP floating Self-IP'],
          ['`SNAT Automap`', 'BIG-IP Floating Self-IP', '~64k ports per `(Self-IP, Member, Port)`', 'Works in one-arm topologies; risks port exhaustion under scale'],
          ['Multi-IP `SNAT Pool`', 'SNAT Pool IPs + `X-Forwarded-For`', '`N * 64k` ports per member:port', 'SNAT Pool subnet must be reachable/NATted back from backend'],
          ['`SNAT Pool` + `OneConnect`', 'SNAT Pool IPs + `X-Forwarded-For`', 'High reuse; minimizes backend sockets', 'HTTP profile mandatory; unsafe for NTLM/TCP-bound auth']
        ]
      },
      troubleshooting: [
        {
          symptom: 'High-volume API Virtual Server intermittently drops new client TLS/HTTP connections under peak load while backend CPU is under 40%',
          causes: [
            'Virtual Server uses `SNAT Automap` (single floating Self-IP) pointing to only 2 backend pool members on port 8080, exhausting the ~64k ephemeral port limit (`Inet port exhaustion` in `/var/log/ltm`).',
            'Long backend `tcp` idle timeouts or missing `OneConnect` prevent rapid reuse of freed sockets.'
          ],
          resolution: [
            'Replace `SNAT Automap` with a 4–8 IP `SNAT Pool` on the egress VLAN and verify return routing/ARP for the new SNAT IPs.',
            'Enable `OneConnect` (for stateless HTTP/REST workloads) and tune TCP profile `idle-timeout` / `time-wait-recycle` appropriately.'
          ]
        },
        {
          symptom: 'After attaching OneConnect to a corporate intranet Virtual Server, users intermittently see another employee\'s username/session',
          causes: [
            'Application uses connection-oriented Windows NTLM/Kerberos authentication tied to the underlying TCP socket rather than per-request HTTP cookies/tokens, and `OneConnect` reused User A\'s authenticated server socket for User B.'
          ],
          resolution: [
            'Remove `OneConnect` from the Virtual Server immediately (`tmsh modify ltm virtual ... profiles delete { oneconnect }`) OR enable BIG-IP `NTLM` / `OneConnect Transformations` with explicit iRule `ONECONNECT::reuse disable` on authenticated flows.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can `SNAT Automap` cause intermittent connection drops at 65,000 connections even when the BIG-IP appliance CPU and memory are nearly idle?',
          a: 'A single `SNAT Automap` floating Self-IP has at most 65,535 TCP source ports toward any given `(backend_member_IP, service_port)` pair. When thousands of short-lived transactions enter `TIME_WAIT` or hold open keepalives against a small pool (e.g., 2 servers on port 8080), ports exhaust completely (`Inet port exhaustion`), dropping new server-side `SYN` allocations. Solving it requires a multi-IP `SNAT Pool` (multiplying ports by N) and/or `OneConnect` multiplexing.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does enabling OneConnect break NTLM-authenticated web applications while accelerating stateless REST APIs?',
          a: 'Stateless REST APIs authenticate every request via HTTP `Authorization: Bearer` headers or cookies, so sharing pooled backend TCP sockets across clients is safe and slashes server `TIME_WAIT` churn. By contrast, NTLM binds user identity to the TCP connection itself (`401 -> Type 1/2/3 handshake`); OneConnect pooling lets subsequent requests from different users ride the already-authenticated backend TCP socket, leaking identity.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Compare SNAT Automap vs SNAT Pool + OneConnect Reuse Ratio',
        objectives: [
          'Demonstrate server-side TCP connection reduction using `OneConnect` against a pool of HTTP servers.',
          'Validate `X-Forwarded-For` header insertion and SNAT Pool translation.'
        ],
        steps: [
          'Create a Virtual Server using `SNAT Automap` without `OneConnect`, send 500 sequential curl requests from two client containers, and inspect backend `ss -tan` connection/TIME_WAIT counts.',
          'Attach `SNAT_POOL_API_PROD` and `PROF_ONECONNECT_API`, repeat the 500 requests, and inspect `tmsh show ltm profile one-connect` for `Total Reuses` vs `New Connects`.',
          'Rollback test objects via `tmsh delete ltm virtual` followed by `snatpool` and `profile` cleanup.'
        ]
      },
      references: [
        {
          label: 'F5 BIG-IP LTM Concepts — Secure Network Address Translation (SNAT) & Automap',
          url: 'https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/ltm-concepts-11-5-1/6.html'
        },
        {
          label: 'F5 BIG-IP LTM Profiles — About OneConnect Profiles & Source Masks',
          url: 'https://techdocs.f5.com/en-us/bigip-15-1-0/big-ip-local-traffic-management-getting-started-with-policies-and-profiles/about-oneconnect-profiles.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 10. svc-f5-gtm-dns-gslb-failover
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    f5Cat,
    f5Sub,
    {
      id: 'svc-f5-gtm-dns-gslb-failover',
      title: 'F5 BIG-IP DNS (GTM) Wide IPs, iQuery Mesh, Active/Passive Datacenter Topology LB & DNS TTL Tradeoffs',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate split-brain global DNS routing and silent datacenter failover blackouts using BIG-IP DNS (GTM) Wide IPs, authenticated iQuery SSL meshes between GTM and LTM peers, Global Availability vs Topology LB, and realistic DNS TTL budgets.',
      tags: ['F5 BIG-IP DNS', 'GTM', 'Wide IP', 'iQuery', 'GSLB', 'TCP 4353', 'DNS TTL', 'LDNS'],
      overview: 'F5 BIG-IP DNS (formerly GTM) steers global clients across multiple datacenters and cloud regions by acting as an intelligent authoritative DNS server via Wide IPs (`A`/`AAAA`/`CNAME`). Unlike naive round-robin DNS, BIG-IP DNS speaks the proprietary `iQuery` protocol (TCP port 4353 over mutual TLS) to local and remote BIG-IP LTM clusters (`big3d` agents)—receiving real-time Virtual Server availability, pool member counts, and connection metrics. Misconfigured `iQuery` certificates (`bigip_add`), conflicting `LDNS` caching behaviors, or overly long Wide IP TTLs routinely leave users pinned to a dead datacenter long after LTM fails over.',
      keyConcepts: [
        {
          term: 'Wide IP (`wideip`), GTM Pool & LTM Virtual Server Mapping',
          detail: 'A Wide IP (`app.corp.example`) binds a DNS record type (`A`/`AAAA`) to ordered GTM Pools (`Global Availability`, `Round Robin`, `Topology`, or `Ratio`). GTM Pool members map directly to LTM `Virtual Servers` monitored via `iQuery` (and optionally external GTM health monitors).'
        },
        {
          term: 'iQuery Mesh & `big3d` Synchronization (TCP/4353)',
          detail: 'Every BIG-IP DNS sync group member establishes an `iQuery` TLS session (TCP/4353) with every peer GTM AND every managed LTM server object using device certificates (`gtm_add` between GTMs, `bigip_add` to LTMs). Expired SSL certs or asymmetric firewalls blocking TCP/4353 mark LTM Virtual Servers `Blue` (Unknown) or `Red` (Offline).'
        },
        {
          term: 'Active/Passive vs Geo-Topology Load Balancing',
          detail: 'Active/Passive DR designs use `Global Availability` (always return DC1 VIP until DC1 Virtual Server fails, then fail over to DC2 VIP). Active/Active regional designs use `Topology` records matching client `LDNS` IP/GeoIP region (`Region_EU -> DC_FRA`, `Region_US -> DC_IAD`) with `Fallback IP` or secondary pool.'
        },
        {
          term: 'DNS TTL, LDNS Ignoring TTL & Split-Brain Failover Lag',
          detail: 'When DC1 fails, BIG-IP DNS stops handing out DC1\'s IP within seconds of `iQuery` notification—but enterprise/ISP recursive resolvers (`LDNS`) and browser DNS caches hold the previous answer until the Wide IP `TTL` (commonly `30s`–`60s` for critical apps) expires. Note that some aggressive ISP resolvers clamp TTLs up to 300s+, creating residual stale traffic during DR cutovers.'
        },
        {
          term: 'DNS Listener vs DNS Express vs BIND Fallback',
          detail: 'A BIG-IP DNS `Listener` (UDP/TCP port 53 Self-IP/Floating IP) intercepts queries: matching Wide IPs are answered dynamically by GTM/TMM, static records can be served from memory at line rate via `DNS Express` (AXFR from Infoblox/BIND), and non-Wide-IP records pass cleanly to `Unhandled Query Actions` / backend DNS.'
        }
      ],
      architectureDetails: [
        'Probing Architecture (`big3d` vs Direct GTM Monitor): Never rely on direct GTM-to-VIP HTTPS monitors across the WAN when LTM already runs locally! Register LTM devices under `DNS > GSLB > Servers` with `bigip` product type and run `bigip_add` so `big3d` on the local LTM reports authentic pool/VS state directly over `iQuery`—avoiding false WAN-jitter failovers while detecting degraded backend pools (e.g., LTM VS `Unavailable` when `min-active-members` fails).',
        'GTM Sync Group & `gtm_add` Caution: All BIG-IP DNS controllers in a sync group continuously replicate Wide IP/Pool/Topology XML state (`gtmd`). Never run `gtm_add` FROM the primary populated GTM toward a blank new GTM—running `gtm_add` overwrites the LOCAL box\'s GTM config with the target peer\'s config! Always run `gtm_add` ON the newly built blank node pointing to the authoritative existing GTM.',
        'Preconditions & Operational Risk Warning: Before deploying or modifying Wide IPs or `iQuery` certificates (`bigip_add` / `iqdump`), confirm TCP/4353 is permitted bidirectionally between GTM Self-IPs and ALL LTM Self-IPs, verify `big3d` version on GTMs is `>=` the `big3d` version on managed LTMs (GTMs push newer `big3d` binaries via `big3d_install`), and never set Wide IP TTL to `0` globally without verifying query-per-second (QPS) CPU headroom—`TTL 0` multiplies DNS query volume across every client request.',
        'Deterministic Rollback: Export `tmsh save sys ucs` and `tmsh list gtm wideip` / `tmsh list gtm pool` backups. To instantly revert an unintended GSLB DC cutover or bad Topology rule without rebuilding Wide IPs, either set the preferred GTM Pool `order` back to DC1 (`tmsh modify gtm wideip a <wip> pools modify { <dc1_pool> { order 0 } }`), disable a misbehaving GTM Pool member (`disabled`), or temporarily fall back to static `TTL 60` CNAME delegation.'
      ],
      cliConfigs: [
        {
          title: 'F5 BIG-IP DNS (GTM) Wide IP, Active/Passive Global Availability Pool & Listener (`tmsh` + GUI)',
          platform: 'F5 BIG-IP DNS TMOS 17.x (`tmsh` CLI / GUI)',
          code: `# GUI Navigation:
#   DNS > Delivery > Listeners > Listener List (UDP/TCP 53)
#   DNS > GSLB > Servers > Server List (Add LTM pairs, exchange bigip_add)
#   DNS > GSLB > Pools > Pool List
#   DNS > GSLB > Wide IPs > Wide IP List

# 1. Define Datacenter & LTM Server Objects (LTM monitors VS status over iQuery)
tmsh create gtm datacenter DC1_FRANKFURT
tmsh create gtm datacenter DC2_DUBLIN
tmsh create gtm server LTM_DC1 datacenter DC1_FRANKFURT product bigip addresses add { 10.10.1.10 } monitor bigip virtual-servers add { VS_APP_DC1 { destination 198.51.100.10:443 } }
tmsh create gtm server LTM_DC2 datacenter DC2_DUBLIN product bigip addresses add { 10.20.1.10 } monitor bigip virtual-servers add { VS_APP_DC2 { destination 203.0.113.10:443 } }

# 2. Create GTM Pool with Global Availability (Active DC1 / Standby DC2) & 30s TTL
tmsh create gtm pool a POOL_APP_ACTIVE_PASSIVE load-balancing-mode global-availability ttl 30 members add { LTM_DC1:VS_APP_DC1 { member-order 0 } LTM_DC2:VS_APP_DC2 { member-order 1 } }

# 3. Bind Wide IP (FQDN) & DNS Listener
tmsh create gtm wideip a app.corp.example pools add { POOL_APP_ACTIVE_PASSIVE }
tmsh create gtm listener DNS_LISTENER_53 address 198.51.100.53 port 53 ip-protocol udp
tmsh save sys config`
        },
        {
          title: 'F5 BIG-IP DNS `iQuery` Mesh, `big3d` Diagnostics & Wide IP Resolution Checks',
          platform: 'F5 BIG-IP DNS TMOS 17.x (`tmsh` / `bash`)',
          code: `# Verify iQuery TLS connectivity & XML metric stream from LTM big3d
iqdump 10.10.1.10
tmsh show gtm iquery all

# Verify GTM Server, Virtual Server, Pool & Wide IP health/resolution stats
tmsh show gtm server detail
tmsh show gtm pool a POOL_APP_ACTIVE_PASSIVE detail
tmsh show gtm wideip a app.corp.example

# Test live Wide IP answer directly against DNS Listener
dig @198.51.100.53 app.corp.example A +norecurse`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show gtm iquery all` reports `Connected` for both `LTM_DC1` and `LTM_DC2`; `dig @198.51.100.53 app.corp.example A` returns `198.51.100.10` with `TTL 30`; shutting down `VS_APP_DC1` causes `iQuery` to flip `LTM_DC1:VS_APP_DC1` offline in `<2s` and subsequent `dig` queries immediately return `203.0.113.10`.',
      comparisonTable: {
        title: 'BIG-IP DNS (GTM) Load-Balancing & Persistence Tradeoffs',
        headers: ['GTM Mode / Setting', 'Traffic Distribution Behavior', 'Failover Speed Driver', 'Operational Caveat'],
        rows: [
          ['`Global Availability`', '100% to DC1 (`order 0`) until offline', 'GTM TTL (e.g. `30s`) + LDNS cache expiry', 'DC2 sits idle unless continuously tested'],
          ['`Topology` (Geo/Subnet)', 'Matches `LDNS` IP/country to nearest DC', 'GTM TTL + fallback pool availability', 'Public DNS (`8.8.8.8`/`1.1.1.1`) without EDNS0 ECS skews GeoIP'],
          ['`Round Robin` / `Ratio`', 'Distributes across healthy DCs', 'GTM TTL + LTM VS health', 'Needs external/session store replication across DCs'],
          ['`iQuery` (`bigip` monitor)', 'Live LTM VS/pool/connection state', 'Sub-2s state push via TCP/4353', 'Requires valid device TLS certs & open TCP/4353']
        ]
      },
      troubleshooting: [
        {
          symptom: 'LTM Virtual Server `VS_APP_DC1` is green on the LTM unit, yet BIG-IP DNS marks it `Blue` (Unknown) or `Red` and keeps directing traffic to DC2',
          causes: [
            'TCP port 4353 (`iQuery`) is blocked by a firewall between GTM and LTM Self-IPs, OR the LTM device SSL certificate renewed/expired and was never re-exchanged via `bigip_add`.',
            '`big3d` daemon version on the remote LTM is older than GTM `gtmd`.'
          ],
          resolution: [
            'Run `iqdump <ltm_self_ip>` and `tmsh show gtm iquery` on the GTM CLI to observe TLS handshake errors or `SSL error: certificate verify failed`.',
            'Re-run `bigip_add <ltm_self_ip>` (and `big3d_install <ltm_self_ip>` if needed) from GTM bash, and confirm TCP/4353 connectivity.'
          ]
        },
        {
          symptom: 'DC1 failed over to DC2 cleanly in BIG-IP DNS logs, yet 30% of enterprise users still try connecting to the dead DC1 IP for 10+ minutes',
          causes: [
            'Wide IP or underlying GTM Pool `ttl` was left at `300` or `3600` seconds, OR internal recursive resolvers / Windows DNS client caches pinned the old A record.'
          ],
          resolution: [
            'Lower GTM Pool `ttl` to `30` seconds (validate QPS capacity first) and verify `dig` confirms `TTL 30` in authoritative responses.',
            'For emergency DR, purge internal DNS resolver caches (Infoblox/AD DNS) after lowering TTL.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can EDNS0 Client Subnet (ECS) or centralized cloud DNS resolvers (`8.8.8.8`) cause Topology Load Balancing on BIG-IP DNS to send European users to a US datacenter?',
          a: 'Traditional DNS Topology LB inspects the source IP of the recursive resolver (`LDNS`), NOT the end user. If a European branch routes DNS through a centralized corporate proxy or resolver located in Virginia, BIG-IP DNS sees a US resolver IP and returns the US datacenter VIP. Supporting RFC 7871 EDNS Client Subnet (ECS) in BIG-IP DNS topology evaluation (when the recursive resolver passes client `/24` hints) solves this; otherwise, base Topology records on internal branch resolver IPs.',
          difficulty: 'Principal'
        },
        {
          q: 'What happens if an engineer runs `gtm_add <new_blank_gtm_ip>` FROM the active production BIG-IP DNS controller instead of running it ON the new blank node?',
          a: 'Running `gtm_add` pulls the remote peer\'s GTM configuration and OVERWRITES the local `bigip_gtm.conf` database! Executing it from the live primary GTM toward an unconfigured node wipes every Wide IP, Pool, and Topology rule on the production GTM. Always run `gtm_add` ON the newly added node pointing to the authoritative existing GTM (after taking a `.ucs` backup).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Configure BIG-IP DNS Wide IP, Verify `iQuery` Telemetry & Measure Failover',
        objectives: [
          'Establish an `iQuery` TLS link between BIG-IP DNS and two LTM Virtual Servers.',
          'Validate Active/Passive Global Availability failover and inspect authoritative TTL responses.'
        ],
        steps: [
          'Run `bigip_add` to exchange device certificates and verify `iqdump <ltm_ip>` returns valid XML status.',
          'Create `POOL_APP_ACTIVE_PASSIVE` (`global-availability`, `ttl 30`) and `app.corp.example` Wide IP.',
          'Query `dig @<listener_ip> app.corp.example` to confirm DC1 VIP (`TTL 30`), disable `VS_APP_DC1` on LTM, and confirm instant shift to DC2 VIP.'
        ]
      },
      references: [
        {
          label: 'F5 BIG-IP DNS Implementations — Introducing BIG-IP DNS & iQuery Architecture',
          url: 'https://techdocs.f5.com/en-us/bigip-17-1-0/big-ip-dns-implementations/introducing-big-ip-dns.html'
        },
        {
          label: 'F5 BIG-IP DNS Load Balancing — About Wide IPs & GSLB Pools',
          url: 'https://techdocs.f5.com/en-us/bigip-15-1-0/big-ip-dns-load-balancing/about-wide-ips.html'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 11. svc-f5-irules-ssl-offload
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    f5Cat,
    f5Sub,
    {
      id: 'svc-f5-irules-ssl-offload',
      title: 'F5 LTM Client/Server SSL Profiles, TLS 1.3 Cipher Groups, Safe iRules Routing & Re-Encryption Pitfalls',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Deploy TLS 1.3 offload and backend re-encryption on BIG-IP LTM using mandatory Cipher Groups (`f5-secure`), SNI multi-cert chains, HSTS/redirect-loop prevention, and CMP-safe iRules without static global-variable bottlenecks.',
      tags: ['F5 BIG-IP', 'SSL Offload', 'TLS 1.3', 'Cipher Group', 'iRules', 'CMP', 'SNI', 'Re-Encryption'],
      overview: 'SSL/TLS termination and re-encryption on F5 BIG-IP LTM shift cryptographic CPU cycles from backend web tiers onto TMM hardware acceleration while enabling HTTP L7 visibility, WAF inspection, and iRules URI routing. Modern TMOS 15.x–17.x introduces strict TLS 1.3 (RFC 8446) requirements: enabling TLS 1.3 breaks legacy raw `cipher` strings unless replaced by a `Cipher Group`, while careless SSL offload breaks backend apps expecting `HTTPS` (`X-Forwarded-Proto`) into infinite 302 redirect loops or cripples multi-core TMM Cluster Multiprocessing (`CMP`) via non-thread-safe iRules global variables.',
      keyConcepts: [
        {
          term: 'TLS 1.3 Cipher Groups Requirement (TMOS 14.0+ / 17.x)',
          detail: 'When `TLS 1.3` is enabled in a Client SSL or Server SSL profile (by unchecking `no-tlsv1.3`), TMOS REQUIRES `cipher-group` (e.g., `f5-default` or `f5-secure`) instead of discrete `ciphers` strings—otherwise config load fails with `A cipher group must be configured when TLS 1.3 is enabled`. Cipher groups pair cipher suites with supported ECDHE key-exchange groups and signature algorithms.'
        },
        {
          term: 'SSL Offload vs TLS Bridging (Passthrough) vs Re-Encryption',
          detail: 'SSL Offload uses ONLY a `clientssl` profile (plaintext HTTP to backend—needs `X-Forwarded-Proto: https` so apps don\'t redirect endlessly). SSL Re-Encryption pairs `clientssl` + `serverssl` profiles (terminates client TLS 1.3, inspects/modifies L7 HTTP, then opens an independent TLS session to backend pool members with Server SSL certificate verification). SSL Passthrough omits both profiles and loses L7 visibility.'
        },
        {
          term: 'SNI Multi-Certificate Hosting & Intermediate Chains',
          detail: 'Attach multiple Client SSL profiles to one Virtual Server using Server Name Indication (`sni-default` on the fallback profile plus specific `server-name` per domain). Always bind the full intermediate CA `chain` inside the Client SSL profile—modern browsers and mobile APIs fail strict validation when intermediates are missing even if desktop browsers cache them.'
        },
        {
          term: 'CMP-Safe iRules vs Global Variable Demotion (`$::`)',
          detail: 'BIG-IP runs parallel TMM instances per CPU core (`CMP`—Clustered Multiprocessing). Referencing old-style global variables (`set ::counter 1`) in an iRule immediately demotes the ENTIRE Virtual Server to a single CPU core (`CMP disabled`), tanking throughput! Use `static::` (read-only) or `table` commands, and wrap L7 commands cleanly without blocking `HTTP::respond` followed by pool selection.'
        }
      ],
      architectureDetails: [
        'Solving the HTTPS -> HTTP Offload Redirect Loop: When LTM offloads TLS and forwards plaintext HTTP/80 to an app server (like NGINX/IIS/Spring Boot), the backend sees `http://` and replies `302 Found -> https://...` forever! Inject `HTTP::header replace "X-Forwarded-Proto" "https"` (or configure the HTTP profile) AND configure the backend framework to honor `X-Forwarded-Proto`—or use TLS Re-Encryption (`serverssl`) in PCI/zero-trust zones.',
        'Server SSL Profile Verification & SAN Mismatch Pitfall: Default `serverssl` profiles (`serverssl-insecure-compatible`) do NOT validate the backend server\'s certificate (`peer-cert-mode ignore`). For strict zero-trust re-encryption (`peer-cert-mode require`), bind the internal enterprise CA bundle under `authenticate-name` / `ca-file`—remembering that if individual pool member IPs have host-specific certs, setting a single `server-name` without matching SANs across pool members fails the backend TLS handshake!',
        'Preconditions & Operational Risk Warning: Before removing TLS 1.2 or enforcing `f5-secure` Cipher Groups on public Virtual Servers, audit legacy API integrations and monitor client TLS handshake versions via `tmsh show ltm profile client-ssl` statistics (`TLSv1.2` vs `TLSv1.3`). In iRules, NEVER omit `event disable` or `return` after `HTTP::respond` / `HTTP::redirect` when multiple iRules or Local Traffic Policies execute on the same Virtual Server—continuing execution triggers TCL runtime errors (`Operation not supported — Multiple redirect/respond invocations not allowed`) and resets client TCP sockets.',
        'Deterministic Rollback: Export a `.ucs` snapshot or `tmsh list ltm profile client-ssl` / `tmsh list ltm rule` before modifying ciphers or iRules. To roll back a failing TLS 1.3 cipher group or broken iRule immediately, re-attach the prior baseline Client SSL profile (`tmsh modify ltm virtual <vs> profiles replace-all-with { ... }`) or detach the suspect iRule (`rules none`), then test via `openssl s_client -connect <vip>:443 -tls1_3`.'
      ],
      cliConfigs: [
        {
          title: 'F5 BIG-IP TLS 1.3 Cipher Group Client/Server SSL Profiles & CMP-Safe iRule',
          platform: 'F5 BIG-IP TMOS 17.x (`tmsh` CLI / GUI)',
          code: `# GUI Navigation:
#   Local Traffic > Profiles > SSL > Client (use Cipher Group for TLS 1.3!)
#   Local Traffic > Ciphers > Groups (verify f5-secure / custom TLS 1.3 group)
#   Local Traffic > iRules > iRule List

# 1. Create Client SSL Profile with TLS 1.3 Enabled via Cipher Group + Intermediate Chain
tmsh create ltm profile client-ssl PROF_CSSL_TLS13_PROD \
  cert-key-chain replace-all-with { prod_chain { cert /Common/app_2026.crt key /Common/app_2026.key chain /Common/corp_intermediate.crt } } \
  cipher-group /Common/f5-secure \
  ciphers none \
  options { dont-insert-empty-fragments no-sslv3 no-tlsv1 no-tlsv1.1 }

# 2. Create Strict Server SSL Profile for Backend Re-Encryption
tmsh create ltm profile server-ssl PROF_SSSL_REENCRYPT \
  cipher-group /Common/f5-secure \
  ciphers none \
  peer-cert-mode require \
  ca-file /Common/internal_root_ca.crt \
  server-name backend.corp.internal

# 3. CMP-Safe iRule: Scrub Spoofed Headers, Inject X-Forwarded-Proto & Safe URI Routing
tmsh create ltm rule IRULE_SAFE_TLS_ROUTING '
when HTTP_REQUEST {
    HTTP::header remove "X-Forwarded-For"
    HTTP::header insert "X-Forwarded-For" [IP::client_addr]
    HTTP::header replace "X-Forwarded-Proto" "https"
    switch -glob [string tolower [HTTP::uri]] {
        "/api/v2/*" { pool POOL_API_V2 }
        "/healthz" {
            HTTP::respond 200 content "OK" "Content-Type" "text/plain"
            event disable
            return
        }
        default { pool POOL_WEB_DEFAULT }
    }
}'

# 4. Bind Both Profiles & Rule to Virtual Server
tmsh modify ltm virtual VS_APP_443 profiles replace-all-with { tcp PROF_HTTP_XFF PROF_CSSL_TLS13_PROD PROF_SSSL_REENCRYPT } rules { IRULE_SAFE_TLS_ROUTING }`
        },
        {
          title: 'SSL Handshake Version Counters, CMP Verification & `openssl` Probes',
          platform: 'F5 BIG-IP TMOS 17.x (`tmsh` / `bash`)',
          code: `# Verify Virtual Server retains CMP across all TMM CPU cores (must NOT say "CMP: disabled")
tmsh show ltm virtual VS_APP_443 | grep -iE "CMP|Availability|ClientSSL"

# Check TLS 1.2 vs TLS 1.3 handshake counts & certificate errors
tmsh show ltm profile client-ssl PROF_CSSL_TLS13_PROD
tmsh show ltm profile server-ssl PROF_SSSL_REENCRYPT

# Check iRule execution errors & timing cycles
tmsh show ltm rule IRULE_SAFE_TLS_ROUTING

# External handshake & chain check from jump host
openssl s_client -connect 192.0.2.80:443 -servername app.corp.example -tls1_3 -showcerts </dev/null`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `tmsh show ltm virtual VS_APP_443` reports `CMP: enabled` across all TMM cores; `tmsh show ltm profile client-ssl` shows `TLSv1.3` active handshakes incrementing with `0` `Certificate/Protocol Errors`; `openssl s_client -tls1_3` confirms `TLSv1.3`, `TLS_AES_256_GCM_SHA384`, and `Verify return code: 0 (ok)`.',
      comparisonTable: {
        title: 'F5 LTM SSL Deployment Models Compared',
        headers: ['Architecture', 'Profiles Attached', 'L7 Visibility / iRules / WAF', 'Security & Ops Tradeoff'],
        rows: [
          ['SSL Offload', '`clientssl` + `http`', 'Full L7 inspection, caching, ASM/AWAF', 'Backend leg is plaintext; requires `X-Forwarded-Proto`'],
          ['SSL Re-Encryption', '`clientssl` + `serverssl` + `http`', 'Full L7 inspection + encrypted backend', 'Double TLS CPU load; requires backend cert/CA lifecycle'],
          ['SSL Passthrough (L4)', 'None (`fastL4` or `tcp`)', 'None (cannot read URI/cookies/headers)', 'Lowest BIG-IP CPU; loses WAF, cookie persistence & iRules'],
          ['TLS 1.3 Cipher Group', '`cipher-group /Common/f5-secure`', 'Full L7 + 1-RTT modern PFS ciphers', 'Incompatible with raw `ciphers` strings in TMOS 14+']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Saving Client SSL profile fails with `01b40001:3: A cipher group must be configured when TLS 1.3 is enabled`',
          causes: [
            'Administrator unchecked `No TLSv1.3` (enabling TLS 1.3) while still using a legacy raw OpenSSL/F5 `Ciphers` string instead of a `Cipher Group`.'
          ],
          resolution: [
            'In Client/Server SSL profile (`ciphers none`), switch to `Cipher Group` (`/Common/f5-default` or `/Common/f5-secure`), verify `no-tlsv1.3` is absent, and re-apply.'
          ]
        },
        {
          symptom: 'CPU0 on the BIG-IP appliance hits 100% while CPU1–CPU7 remain near 0% after deploying a new custom iRule',
          causes: [
            'The iRule uses legacy global variables (`$::var`) or non-CMP commands (`session` / incompatible TCL globals), disabling Clustered Multiprocessing (`CMP`) on the Virtual Server and pinning all traffic to TMM0.'
          ],
          resolution: [
            'Run `tmsh show ltm virtual <vs>` and inspect `CMP Mode` (`disabled` reason is printed in `tmsh` or `/var/log/ltm`).',
            'Replace `$::` mutable globals with `static::` (constants) or `table set/lookup` subtables, reload the iRule, and confirm `CMP: enabled` returns.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can referencing a single `$::` global variable inside an F5 iRule slash an 8-core BIG-IP appliance\'s throughput by 8x?',
          a: 'F5 BIG-IP scales across CPU cores using Clustered Multiprocessing (CMP), running independent TMM processes on each core. Because legacy `$::var` global variables require shared read/write synchronization across TMMs, the BIG-IP compiler immediately disables CMP for the entire Virtual Server—forcing 100% of connections onto a single CPU core (`TMM0`). Using `static::` for read-only constants or `table` for shared state preserves full CMP scaling.',
          difficulty: 'Principal'
        },
        {
          q: 'What breaks if you deploy TLS Re-Encryption (`serverssl` with `peer-cert-mode require`) against a pool of 4 backend servers whose certificates only list their individual hostnames (`web01`, `web02`)?',
          a: 'When `peer-cert-mode require` and `authenticate-name` are configured on a single `serverssl` profile, TMM verifies the backend server\'s SAN/CN against that single expected name. If `web01` and `web02` present host-specific certificates lacking a shared VIP/pool SAN (`backend.corp.internal`), TMM rejects the backend TLS handshake and marks the connection failed. Backend certs must include the shared `authenticate-name` SAN (or use wildcard/per-member validation).',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Configure TLS 1.3 Cipher Group Offload & CMP-Safe iRule Routing',
        objectives: [
          'Build a TLS 1.3 Client SSL profile with an intermediate certificate chain and Cipher Group.',
          'Prove `CMP` remains enabled with `static::`/local variables and validate `X-Forwarded-Proto` injection.'
        ],
        steps: [
          'Create `PROF_CSSL_TLS13_PROD` using `/Common/f5-secure` (`ciphers none`) and verify via `openssl s_client -tls1_3`.',
          'Attach `IRULE_SAFE_TLS_ROUTING` and verify `tmsh show ltm virtual VS_APP_443` reports `CMP: enabled`.',
          'Send a request to `/healthz` and `/api/v2/test`, confirm HTTP 200 and clean `tmsh show ltm rule` execution with `0` failures.'
        ]
      },
      references: [
        {
          label: 'F5 BIG-IP LTM Profiles Reference — Client & Server SSL Profiles (TMOS 17.1)',
          url: 'https://techdocs.f5.com/en-us/bigip-17-1-0/big-ip-ltm-profiles-reference/ssl-profiles.html'
        },
        {
          label: 'F5 BIG-IP System iRules Concepts — Events, Contexts & CMP Optimization',
          url: 'https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-system-irules-concepts-11-6-0/2.html'
        },
        {
          label: 'IETF RFC 8446 (The Transport Layer Security — TLS Protocol Version 1.3)',
          url: 'https://www.rfc-editor.org/info/rfc8446/'
        }
      ]
    }
  );

  const cpCat = {
    id: 'enterprise-ngfw-checkpoint',
    name: 'Enterprise NGFW & Hyperscale (Check Point R81.20/R82)',
    icon: '🛡️',
    summary: 'Check Point R81.20/R82 ClusterXL HA/Load Sharing, CCP multicast/broadcast & state sync, Quantum Maestro Hyperscale Security Groups, VSX virtual systems, and fw monitor inspection.'
  };
  const cpSub = {
    id: 'checkpoint-clusterxl-maestro',
    name: 'ClusterXL High Availability, Maestro Hyperscale & VSX',
    summary: 'Cluster Control Protocol (CCP), split-brain diagnosis, Maestro SMO/BPE architecture, VSX/VSNext routing, and Unified Chain packet tracing.'
  };

  // ---------------------------------------------------------------------------
  // 12. svc-checkpoint-r82-clusterxl
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    cpCat,
    cpSub,
    {
      id: 'svc-checkpoint-r82-clusterxl',
      title: 'Check Point R81.20/R82 ClusterXL High Availability, CCP Broadcast/Multicast, State Sync & `cphaprob` Split-Brain Triage',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Eliminate ClusterXL split-brain states and mid-failover TCP drops on Check Point R81.20/R82 gateways by aligning CCP Broadcast/Multicast transport, isolating dedicated Sync networks, sizing SecureXL/Pnote health checks, and mastering `cphaprob` triage.',
      tags: ['Check Point', 'R82', 'R81.20', 'ClusterXL', 'CCP', 'cphaprob', 'State Sync', 'Split-Brain'],
      overview: 'Check Point ClusterXL delivers stateful High Availability (Active/Standby) and Load Sharing across Gaia security gateways by exchanging Cluster Control Protocol (CCP, UDP port 8116) heartbeats and stateful kernel table delta updates (`fwha` / State Sync) over a dedicated Sync interface. In production, nearly every ClusterXL outage traces to one of three flaws: switches blocking CCP Multicast (`01:00:5e:...`) causing `Active/Active` split-brain, Sync network congestion dropping `fwd` / SecureXL connection sync tables, or `pnote` daemon/interface health failures (`cphaprob list`) triggering unexpected failovers.',
      keyConcepts: [
        {
          term: 'Cluster Control Protocol (CCP — UDP/8116) Multicast vs Broadcast',
          detail: 'By default, ClusterXL uses CCP Multicast (IGMP-less `01:00:5e:...` destination MAC on UDP/8116) across Sync AND monitored data interfaces to detect peer liveness. Certain virtual switches, ACI/EVPN fabrics, or cross-switch ports drop unregistered multicast—forcing both peers into `Active` (split-brain) unless switched to CCP `Broadcast` (`cphaconf set_ccp broadcast`).'
        },
        {
          term: 'State Synchronization & SecureXL (`fwaccel`) Sync',
          detail: 'Active member synchronizes kernel connection table entries, NAT translations, VPN SAs, and SecureXL offloaded templates to the Standby member over the dedicated Sync network (never share Sync with heavy user data!). During failover, synchronized TCP sessions survive without resetting.'
        },
        {
          term: 'Critical Devices (`pnotes`) & Interface Monitoring',
          detail: 'ClusterXL tracks internal daemons and custom health probes via `pnotes` (`fwd`, `cphad`, `Interface Active Check`, `routed`, custom scripts). Any `pnote` transitioning to `problem` immediately triggers HA failover (`Active Attention -> Down`).'
        },
        {
          term: 'Virtual MAC (VMAC) vs Gratuitous ARP (GARP) Failover',
          detail: 'With VMAC enabled (`Global Properties > ClusterXL > Use Virtual MAC`), ClusterXL derives a stable cluster MAC (`00:1c:7f:...`) for Cluster VIPs so adjacent router ARP caches never need updating—relying only on switch CAM table updates via GARP. Without VMAC, failover relies on GARP updating every host/router ARP cache.'
        },
        {
          term: 'ClusterXL Split-Brain (`Active` + `Active`) Mechanics',
          detail: 'Occurs when Sync/CCP cannot traverse between Member-A and Member-B while BOTH members still see monitored external/internal interfaces UP. Both members claim every Cluster VIP concurrently, corrupting switch CAM tables and dropping asymmetric stateful sessions.'
        }
      ],
      architectureDetails: [
        'Sync Interface Engineering Rules: Always dedicate at least 1x–2x bonded L2 direct (or isolated VLAN) interfaces solely to `Sync` (`1st Sync` + optional `2nd Sync` or `Sync over non-Sync` failover path in R81.20/R82) with matching MTU (`>= 1500` or `9000` if data interfaces use jumbo frames—Sync frames include extra header!). Never route Sync across an intermediate L3 hop.',
        'ClusterXL Member Recovery & Preemption Trap: In SmartConsole (`Cluster Object > ClusterXL and State Synchronization`), disabling preemption (`Maintain current active cluster member`) prevents flapping back to a recovering gateway before BGP/OSPF or VPN tunnels finish converging. If `Preempt` IS enabled, always validate that routing adjacencies stabilize before traffic shifts.',
        'Preconditions & Operational Risk Warning: Never toggle `cphaconf set_ccp broadcast` or change VMAC settings during peak production without understanding that CCP mode MUST match on BOTH cluster members simultaneously (mismatched `broadcast` vs `multicast` causes instant split-brain or down state!). Likewise, running `clusterXL_admin down` gracefully drains a member ONLY if the peer is verified `Standby` and fully synchronized (`cphaprob stat` + `cphaprob -a if`). Never force `cpstop` on the Active node before checking Standby readiness.',
        'Deterministic Rollback: Export Gaia configuration (`save config` + `show configuration > /var/tmp/gaia-baseline.txt`) and SmartConsole policy revision before altering ClusterXL properties. To abort a broken policy install or CCP change immediately, revert CCP mode (`cphaconf set_ccp multicast` on both members), run `clusterXL_admin up` on a drained node if peer fails, or install the previous verified policy revision in SmartConsole (`Install Database / Access Control`).'
      ],
      cliConfigs: [
        {
          title: 'Check Point R82 ClusterXL Health, Interface, Sync & CCP Verification (Gaia / Expert)',
          platform: 'Check Point R82 (Gaia Clish & Expert Mode)',
          code: `# SmartConsole GUI Paths:
#   Gateways & Servers > Cluster Object > Cluster Members / Topology / ClusterXL & State Sync
#   Global Properties > ClusterXL (Virtual MAC / CCP settings)

# === Gaia Expert Mode Cluster Triage ===
cphaprob state
cphaprob -a if
cphaprob list
cphaprob syncstat
fwaccel stat
fw ctl pstat

# === Verify Active CCP Mode (Multicast vs Broadcast) & UDP/8116 Heartbeats ===
cphaconf show_ccp
tcpdump -nni eth1 -c 20 port 8116`
        },
        {
          title: 'Safe ClusterXL CCP Broadcast Alignment & Controlled Member Drain',
          platform: 'Check Point R82 Expert Mode (Apply Identically to Both Members)',
          code: `# 1. Switch CCP to Broadcast (when switch fabric drops IGMP-less CCP multicast)
#    Must be applied on BOTH Cluster Members and verified in SmartConsole/policy
cphaconf set_ccp broadcast
cphaconf show_ccp

# 2. Check full sync readiness BEFORE graceful failover maintenance
cphaprob state
cphaprob syncstat | grep -E "Sync|lost|drop"

# 3. Graceful Failover Drain on Active Member (shifts Active -> Standby cleanly)
clusterXL_admin down -p

# 4. Deterministic Rollback (Restore Member Eligibility & Revert CCP if needed)
clusterXL_admin up -p
# cphaconf set_ccp multicast`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `cphaprob state` reports Local `Active` and Peer `Standby` (`Cluster Mode: High Availability (Active Up)`); `cphaprob -a if` shows all monitored interfaces `UP` and `eth3` as `Sync`; `cphaprob list` reports zero `problem` pnotes; `cphaprob syncstat` shows `0` lost sync packets.',
      comparisonTable: {
        title: 'Check Point R82 ClusterXL CCP & MAC Modes Compared',
        headers: ['Setting', 'Mechanism', 'Switch / Fabric Compatibility', 'Diagnostic / Failure Risk'],
        rows: [
          ['CCP `Multicast` (Default)', 'UDP/8116 to `01:00:5e:...`', 'Requires switches to flood unregistered L2 mcast', 'Silent drop by ACI/EVPN/vSwitch triggers Split-Brain'],
          ['CCP `Broadcast`', 'UDP/8116 to `ff:ff:ff:ff:ff:ff`', 'Works on virtually all L2/virtual switches', 'Minimal overhead; slightly wider L2 broadcast domain'],
          ['Virtual MAC (`VMAC` ON)', 'Shared `00:1c:7f:...` VIP MAC', 'Eliminates host/router ARP refresh delay', 'Virtual switch must allow MAC moves (`forged transmits`)'],
          ['VMAC OFF (Physical MAC)', 'Uses Active NIC MAC + GARP', 'Simple NIC behavior on strict hypervisors', 'Slow hosts ignoring GARP stall until ARP cache ages']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Both ClusterXL members report `Active` simultaneously (`cphaprob state` shows only Local `Active` and Peer `Down` or missing), causing severe packet drops',
          causes: [
            'CCP UDP/8116 Multicast frames are blocked on the Sync/data switch fabric (IGMP snooping without querier, vSwitch filter, or VLAN mismatch), blinding both gateways to each other while external interfaces stay up.'
          ],
          resolution: [
            'Run `tcpdump -nni <sync_if> port 8116` on BOTH gateways simultaneously to see whether CCP packets arrive from the peer.',
            'Verify Sync VLAN trunking/MTU and switch CCP mode to `Broadcast` (`cphaconf set_ccp broadcast`) on BOTH members if multicast is filtered by the fabric.'
          ]
        },
        {
          symptom: 'Failover from GW-1 to GW-2 completes quickly, yet long-lived SSH/database TCP sessions reset immediately upon switchover',
          causes: [
            'State Sync interface was saturated, mismatched MTU dropped sync packets (`cphaprob syncstat` shows rising `lost` / `sync errors`), or SmartConsole excluded specific services/templates from State Sync.'
          ],
          resolution: [
            'Inspect `cphaprob syncstat` and `fw ctl pstat` for sync drops or SecureXL template sync failures.',
            'Separate Sync onto a dedicated non-oversubscribed interface (`MTU >= data_MTU + 100`) and verify `Enable State Synchronization` is checked on the Cluster object.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can enabling IGMP Snooping on an enterprise switch without an IGMP Querier cause Check Point ClusterXL to enter `Active/Active` split-brain?',
          a: 'Check Point ClusterXL CCP Multicast uses link-local multicast destination MACs (`01:00:5e:...`) WITHOUT sending IGMP Membership Reports! Switches running IGMP Snooping drop multicast traffic to ports that have not sent IGMP Joins—starving CCP heartbeats between Cluster Members so each believes the peer died and promotes to `Active`. Switching to `CCP Broadcast` (`cphaconf set_ccp broadcast`) or disabling IGMP snooping on the Sync VLAN resolves it.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the very first command sequence you run when an engineer reports "Check Point Standby took over unexpectedly, and now the original Active says `Ready` or `Down`"?',
          a: 'Run `cphaprob state`, `cphaprob -a if`, and `cphaprob list` on BOTH nodes immediately. `cphaprob list` identifies the exact failing `pnote` (e.g., `Interface Active Check`, `fwd`, `routed`, or custom monitor script), while `cphaprob -a if` reveals which monitored physical/VLAN interface lost link or CCP peer reachability.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Diagnose ClusterXL CCP & `pnote` Failover in Gaia/SmartConsole',
        objectives: [
          'Inspect `cphaprob state`, `cphaprob -a if`, `cphaprob list`, and `cphaprob syncstat` on a 2-node cluster.',
          'Execute a graceful failover drain via `clusterXL_admin down -p` and verify TCP session continuity.'
        ],
        steps: [
          'Baseline `cphaprob state`, `cphaprob list`, and `cphaprob syncstat` on both members; capture UDP/8116 CCP packets on Sync interface via `tcpdump`.',
          'Open an SSH/HTTPS transfer across the cluster VIP, run `clusterXL_admin down -p` on the Active node, and verify peer promotion and live session preservation.',
          'Run `clusterXL_admin up -p` to restore Standby readiness and confirm `cphaprob state` returns to `Active` / `Standby`.'
        ]
      },
      references: [
        {
          label: 'Check Point R82 ClusterXL Administration Guide (HA, CCP & State Sync)',
          url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_ClusterXL_AdminGuide/CP_R82_ClusterXL_AdminGuide.pdf'
        },
        {
          label: 'Check Point R82 Gaia Administration Guide (Interfaces, Bonding & Routing)',
          url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_Gaia_AdminGuide/CP_R82_Gaia_AdminGuide.pdf'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 13. svc-checkpoint-maestro-vsx
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    cpCat,
    cpSub,
    {
      id: 'svc-checkpoint-maestro-vsx',
      title: 'Check Point Maestro Hyperscale Orchestrator Security Groups vs VSX Virtual Systems & `fw monitor` Unified Chain Flow',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Scale Check Point gateways horizontally using Quantum Maestro Security Groups (SMO/BPE), segregate multi-tenant contexts safely on VSX/VSNext, and pinpoint SecureXL vs Firewall kernel drops using `fw monitor -F` unified chain captures.',
      tags: ['Check Point', 'R82', 'Maestro', 'Orchestrator', 'Security Group', 'VSX', 'VSNext', 'fw monitor', 'SecureXL'],
      overview: 'Enterprise perimeter and datacenter cores increasingly outgrow 2-node ClusterXL pairs. Check Point Quantum Maestro Hyperscale Orchestrators (MHO-140/170/175) aggregate up to 52 Security Gateway Modules (SGMs) into elastic Security Groups (`SMO` Single Management Object) with hardware L2/L4 flow distribution, while VSX (and R82 `VSNext` on Scalable Platforms) slices physical gateways into isolated Virtual Systems (`VS`), Virtual Routers, and Virtual Switches. Troubleshooting multi-SGM Maestro and multi-context VSX requires understanding `asg` diagnostics, SGM flow hashing, `vsenv` context switching, and how `fw monitor` / `fw ctl zdebug drop` behaves when SecureXL hardware/software acceleration is active.',
      keyConcepts: [
        {
          term: 'Maestro Hyperscale Orchestrator (MHO) & SMO Architecture',
          detail: 'Dual MHO switches sit in front of Security Gateway Modules (SGMs) grouped into logical Security Groups (e.g., `SG1`). All SGMs inside a Security Group share one Single Management Object (`SMO`) IP and distribute flows via stateless 5-tuple distribution (per Orchestrator Distribution Mode) with distributed state sync across SGMs (`Chassis` / `Site` Active/Active).'
        },
        {
          term: 'Dual-Orchestrator Redundancy & BPE (Breakout Port Extender)',
          detail: 'Production Maestro deploys two MHOs (`MHO-1`, `MHO-2`) connected via `Sync` links and dual uplinks to every SGM (`eth1-X`, `eth2-X`) so an orchestrator failure never orphans an SGM. MHOs terminate external switch LAGs/uplinks and map physical ports to Security Group logical interfaces.'
        },
        {
          term: 'VSX vs R82 VSNext (Multi-Tenant Virtual Systems)',
          detail: 'VSX isolates routing tables (`ip route`), NAT, IPS/Threat Prevention, and policy packages per Virtual System (`VS0` management/host, `VS1` Corp, `VS2` PCI) connected via `wrp` virtual warp links to Virtual Routers (`VR`). On R82 Maestro/ElasticXL, `VSNext` replaces legacy VSX management workflows with cloud-native scalable multi-VS orchestration.'
        },
        {
          term: 'SecureXL (`fwaccel`) vs Firewall Kernel (`fw monitor` / `fwha`)',
          detail: 'Most established Check Point flows bypass the slow `fw` kernel path entirely via SecureXL (`fwaccel` hardware/NIC/PPA acceleration). Running legacy `fw monitor` without `-F` or without disabling acceleration misses accelerated packets—R81.20/R82 introduces `fw monitor -F` (Unified Capture) and `cppcap` to capture packets across `i -> I -> o -> O` chain points without turning off SecureXL globally!'
        }
      ],
      architectureDetails: [
        'Maestro Security Group (`asg`) Diagnostics: Because a Maestro Security Group acts as one logical gateway across multiple SGM blades, logging into `SMO` SSH lets you run global `g_all` / `asg` commands (`asg monitor`, `asg stat -v`, `asg diag verify`) to verify SGM blade states (`ACTIVE`/`STANDBY`), SMO Master election, distribution mode (`User`/`Network`/`General`), and per-blade CPU/memory balance across every SGM simultaneously.',
        'Dual-Site Maestro Asymmetric Flow Trap: When stretching one Security Group across two datacenters (Dual-Site Maestro), asymmetric ingress in DC1 and egress in DC2 requires careful `Correction Layer` (MHO-to-MHO ISL forwarding) or deterministic routing/SNAT alignment—otherwise heavy inter-site `Correction` traffic saturates MHO ISL links.',
        'Preconditions & Operational Risk Warning: NEVER run `fwaccel off` globally on a loaded Maestro Security Group or high-throughput VSX gateway just to run `fw monitor`! Turning off SecureXL forces 100% of multi-Gbps traffic onto slow-path firewall CPU cores, causing immediate latency spikes and packet drops. Use `fw monitor -F "src,port,dst,port,proto"` (filter-based Unified Capture) or `fw ctl zdebug + drop` scoped by `vsenv <vs_id>` instead. In VSX, always confirm your active context (`vsenv`) before running `fw unloadlocal` or route edits—modifying `VS0` disrupts management connectivity for all Virtual Systems!',
        'Deterministic Rollback: Save Maestro configuration (`save config` + `asg_info` snapshot) and SmartConsole VSX/Security Group policy revisions before adding/removing SGMs (`set chassis ...` / Maestro GUI) or editing VSX topology. If an SGM upgrade or policy push degrades a Security Group, place ONLY the faulty SGM into administrative down (`asg_blade_config` / `clusterXL_admin down` or Maestro `Admin Down` state) so surviving SGMs carry 100% of load cleanly, and roll back the SmartConsole revision.'
      ],
      cliConfigs: [
        {
          title: 'Check Point R82 Maestro Security Group (`asg`) & VSX (`vsenv`) Diagnostics',
          platform: 'Check Point R82 (Maestro SMO & VSX Expert Mode)',
          code: `# SmartConsole / WebUI Navigation:
#   Maestro Orchestrator WebUI (MHO): Security Groups > Ports / SGMs / Distribution Mode
#   SmartConsole: Gateways & Servers > Scalable Platform Security Group / VSX Gateway

# === 1. Maestro Security Group Global Health (Run on SMO Master) ===
asg monitor
asg stat -v
asg diag verify
asg_blade_config get_info
g_all df -h

# === 2. Switch Context in VSX & Inspect Virtual System Interfaces/Routes ===
vsx stat -v
vsenv 2
fw stat
ip route show
fwaccel stat`
        },
        {
          title: 'Safe Unified Chain Capture (`fw monitor -F`) & Kernel Drop Inspection',
          platform: 'Check Point R82 Expert Mode (Zero Global `fwaccel off` Impact)',
          code: `# 1. Set target VS context first (if VSX)
vsenv 2

# 2. Filtered Unified fw monitor (captures pre-inbound 'i', post-inbound 'I', pre-out 'o', post-out 'O')
#    Syntax: -F "<src_ip>,<src_port>,<dst_ip>,<dst_port>,<proto>" (0 = wildcard)
fw monitor -F "192.0.2.10,0,198.51.100.20,443,6" -o /var/log/fwmon_app443.pcap

# 3. Real-time Kernel Drop Reason Trace (bounded, exit with Ctrl+C promptly)
fw ctl zdebug + drop | grep -E "192.0.2.10|198.51.100.20"

# 4. Verify packet drops & SecureXL offload ratio per SGM/VS
fw ctl pstat
fwaccel stats -s`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `asg stat -v` displays all SGMs `ACTIVE` with `100%` `System Health` and SMO Master elected; `fwaccel stats -s` confirms `>90%` `Accelerated` packets; `fw monitor -F` pcap reveals packets traversing `i -> I -> o -> O` chain points cleanly on the owning SGM without disabling `fwaccel`.',
      comparisonTable: {
        title: 'Check Point Scalable & Virtualized Architectures Compared',
        headers: ['Dimension', 'ClusterXL (2-Node HA)', 'Maestro Security Group (MHO)', 'VSX / VSNext Virtual Systems'],
        rows: [
          ['Horizontal Scale', 'Max 2 gateways (Active/Standby or LS)', 'Up to 52 SGMs under single SMO', 'Logical segmentation inside 1–N gateways'],
          ['Flow Distribution', 'Active handles all traffic (HA mode)', 'Stateless L2/L4 MHO hash across all SGMs', 'Per-VS policy, NAT, and routing isolation'],
          ['Management Object', '1 Cluster Object + 2 Members', '1 Single Management Object (`SMO`)', 'Host (`VS0`) + virtual objects (`VS1..VSN`)'],
          ['Troubleshooting Scope', '`cphaprob` + `fw ctl` per member', '`asg monitor` / `g_all` across SGM blades', '`vsenv <id>` context before `fw`/`ip route`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Traffic drops across a 4-SGM Maestro Security Group even though `fwaccel stat` and SmartConsole logs look clean on SGM 1_1',
          causes: [
            'Engineer inspected only SGM 1_1 while the MHO 5-tuple distribution hash placed the failing flow onto SGM 1_3, OR SGM 1_3 failed an internal health check (`asg diag verify`) / missed a policy sync.'
          ],
          resolution: [
            'Run `asg monitor` and `asg stat -v` to confirm ALL SGMs are `ACTIVE` and running identical policy revisions (`g_all fw stat`).',
            'Use `g_all fw ctl zdebug + drop | grep <ip>` (or trace across SGMs) to locate the exact SGM handling the 5-tuple and inspect its drop reason.'
          ]
        },
        {
          symptom: 'Running `fw monitor` on a VSX gateway captures ZERO packets for an active HTTPS session that users report is failing intermittently',
          causes: [
            'Engineer stayed in `VS0` context instead of switching via `vsenv <vs_id>`, OR traffic was accelerated by SecureXL (`fwaccel`) and required `fw monitor -F` Unified Chain capture.'
          ],
          resolution: [
            'Run `vsx stat -v` to find the target Virtual System ID, run `vsenv <vs_id>`, and capture using `fw monitor -F "<src>,0,<dst>,443,6"` (or `cppcap`).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can running `fwaccel off` during a live Check Point production outage turn a minor single-flow bug into a total gateway blackout?',
          a: '`fwaccel off` disables SecureXL hardware/PPA offloading across the entire gateway (or Virtual System), forcing 100% of established multi-Gbps flows—including high-throughput backups and encrypted tunnels—straight onto slow-path firewall CPU cores (`fwk`). CPU immediately hits 100%, dropping live sessions and HA heartbeats. Use filtered `fw monitor -F` or `fw ctl zdebug + drop` without disabling SecureXL.',
          difficulty: 'Principal'
        },
        {
          q: 'What is the operational advantage of Maestro Security Groups (`SMO`) over stacking multiple standalone ClusterXL pairs behind an external router ECMP group?',
          a: 'External ECMP routers cannot maintain stateful firewall synchronization when an SGM fails or when a new firewall blade is added—re-hashing ECMP breaks active TCP sessions. Maestro Orchestrators manage hardware flow distribution (`SMO`), automatically synchronize session state/ownership across SGMs, allow non-disruptive elastic scaling by adding SGMs (`auto-clone` image & policy), and present one unified object to SmartConsole.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Trace VSX Packet Chain (`fw monitor -F`) & Audit Maestro/Scalable Health',
        objectives: [
          'Verify `vsenv` context isolation across two Virtual Systems.',
          'Capture `i -> I -> o -> O` chain points using `fw monitor -F` while keeping SecureXL enabled.'
        ],
        steps: [
          'Run `vsx stat -v` to list active Virtual Systems and verify `fwaccel stat` shows SecureXL enabled.',
          'Switch into the target VS (`vsenv 2`), launch `fw monitor -F "192.0.2.10,0,198.51.100.20,443,6"`, and generate a test HTTPS probe.',
          'Inspect `i` (pre-inbound), `I` (post-inbound policy/NAT), `o` (pre-outbound), and `O` (post-outbound NAT) timestamps and verify zero drops in `fw ctl zdebug + drop`.'
        ]
      },
      references: [
        {
          label: 'Check Point R82 Scalable Platforms (Maestro & ElasticXL) Administration Guide',
          url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_ScalablePlatforms_AdminGuide/CP_R82_ScalablePlatforms_AdminGuide.pdf'
        },
        {
          label: 'Check Point R82 VSX Administration Guide (Virtual Systems & VSNext)',
          url: 'https://sc1.checkpoint.com/documents/R82/WebAdminGuides/EN/CP_R82_VSX_AdminGuide/CP_R82_VSX_AdminGuide.pdf'
        }
      ]
    }
  );

  const zscalerCat = {
    id: 'sase-ztna-zscaler',
    name: 'SASE & Zero Trust Edge (Zscaler ZIA & ZPA)',
    icon: '☁️',
    summary: 'Zscaler Internet Access (ZIA) GRE vs IKEv2 IPsec forwarding, Surrogate IP, SSL inspection bypasses & PAC ordering, plus Zscaler Private Access (ZPA) App Connector inside-out broker architecture.'
  };
  const zscalerSub = {
    id: 'zscaler-zia-zpa-architecture',
    name: 'ZIA Traffic Forwarding & ZPA Zero Trust App Connectors',
    summary: 'Enterprise branch tunneling, un-NATted user attribution, TLS inspection exclusions, PAC rule precedence, and ZPA microtunnel latency engineering.'
  };

  // ---------------------------------------------------------------------------
  // 14. svc-zscaler-zia-gre-ipsec
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    zscalerCat,
    zscalerSub,
    {
      id: 'svc-zscaler-zia-gre-ipsec',
      title: 'Zscaler ZIA GRE vs IKEv2 IPsec Forwarding, Surrogate IP, SSL Inspection Exemptions & PAC Bypass Ordering',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Architect high-throughput ZIA branch egress using primary/secondary GRE or IKEv2 IPsec tunnels with un-NATted RFC 1918 Surrogate IP attribution, compliant SSL inspection exclusions, and deterministic PAC bypass ordering.',
      tags: ['Zscaler', 'ZIA', 'GRE', 'IKEv2 IPsec', 'Surrogate IP', 'SSL Inspection', 'PAC File', 'SASE'],
      overview: 'Routing enterprise branch internet egress through Zscaler Internet Access (ZIA) Public Service Edges (PSE / ZEN) eliminates on-prem proxy appliances, but careless tunnel selection, NAT placement, SSL inspection breaks, or malformed PAC files quickly cause brownouts. Principal SASE architects must know when to deploy GRE (high throughput, needs static public IP without NAT, unencrypted) vs IKEv2 IPsec (works behind NAT, AES-GCM encrypted, bounded per-tunnel bandwidth), how Surrogate IP tracks non-browser traffic across shared gateways, which pinned apps require SSL Inspection exemptions, and why PAC file evaluation order overrides Zscaler Client Connector forwarding profiles.',
      keyConcepts: [
        {
          term: 'GRE vs IKEv2 IPsec Tunnel Forwarding to ZIA',
          detail: 'GRE tunnels deliver up to ~1 Gbps+ per tunnel (2x redundant tunnels to Primary/Secondary PSE DCs = 2 Gbps+) with lower CPU overhead—MUST originate from a dedicated static public IP without intermediate NAT (`Protocol 47`). IKEv2 IPsec supports NAT-T (`UDP/4500`) and dynamic/FQDN peer IDs (ideal behind broadband NAT or SD-WAN), typically capped at lower throughput per SA (~400 Mbps–1 Gbps depending on crypto profile/null-encryption options).'
        },
        {
          term: 'Un-NATted Private Source IPs & Surrogate IP',
          detail: 'To enforce per-user policy on headless/background non-browser apps (SSH, thick clients, curl, OS updates) over a branch tunnel, do NOT source-NAT RFC 1918 client IPs before entering the GRE/IPsec tunnel! Once a user authenticates once in their browser (SAML/Kerberos), ZIA binds their username to their internal RFC 1918 IP (`Surrogate IP`) for a configured idle timeout—note: NEVER enable Surrogate IP on shared Citrix/RDS VDI servers where multiple users share one IP!'
        },
        {
          term: 'SSL Inspection Architecture & Certificate-Pinned Bypasses',
          detail: 'ZIA acts as a forward TLS MITM proxy using an enterprise-signed Intermediate CA (installed in OS/browser trust stores via MDM). However, certificate-pinned apps (banking portals, cloud agent updaters, Apple/M365 critical auth endpoints, healthcare HIPAA categories) break if decrypted—requiring ordered `Do Not Inspect` SSL Inspection rules matched BEFORE general decrypt rules.'
        },
        {
          term: 'PAC File Evaluation & Zscaler Client Connector (ZCC) Precedence',
          detail: 'Browser/ZCC PAC files (`FindProxyForURL`) evaluate top-to-bottom and STOP on the FIRST `return` statement (`DIRECT` vs `PROXY <PSE>:80` / `ZCC Tunnel`). Putting a broad `if (isInNet(host, "10.0.0.0", "255.0.0.0")) return "DIRECT";` or `shExpMatch` bypass BELOW a catch-all `PROXY` line makes the bypass dead code; furthermore, ZCC Tunnel 2.0 (`DTLS/TLS`) Forwarding Profile bypasses operate at packet/DNS level prior to browser PAC.'
        }
      ],
      architectureDetails: [
        'Asymmetric GRE / IPsec MTU & TCP MSS Engineering: GRE adds 24 bytes (or 28 with key); IPsec ESP+NAT-T adds 50–70+ bytes. Because branch routers forward user traffic directly into ZIA tunnels over 1500-byte Internet uplinks, ALWAYS configure `ip mtu 1400` (or `1376` for IPsec) AND `ip tcp adjust-mss 1360` on the tunnel interface (or ingress LAN SVI)—otherwise fragmented TLS ClientHello packets stall silently against strict DF paths.',
        'ZIA Location & Sub-Location Granularity: In ZIA Admin Portal (`Administration > Location Management`), bind the Primary + Secondary GRE/IPsec Public IPs to a Location, enable `Enforce Authentication` + `Surrogate IP` ONLY on single-user office subnets (`Sub-Location: Corp-LAN`), and create an explicit `Sub-Location: VDI-Servers` or `Guest-WiFi` with Surrogate IP OFF (`Enforce Auth` per session or Guest bypass) so VDI user A never inherits user B\'s proxy identity.',
        'Preconditions & Operational Risk Warning: Before migrating a branch default route (`0.0.0.0/0`) into ZIA GRE/IPsec tunnels, verify: (1) static public IPs for GRE are provisioned in ZIA Admin Portal BEFORE bringing up tunnels, (2) ZIA Intermediate Root CA is already trusted across ALL endpoints (including Python/Java/Git trust stores!), and (3) exclusions exist for ZIA PSE IPs themselves (`ip route <PSE_VIP> 255.255.255.255 <ISP_GW>`) so tunnel outer endpoints never recursively route inside the tunnel! Never deploy `Surrogate IP` on NATted egress or multi-user jump hosts.',
        'Deterministic Rollback: Keep local NAT/firewall default egress policy staged at higher metric (`ip route 0.0.0.0 0.0.0.0 <ISP_GW> 250`) or policy-based routing (PBR) toggle. If a ZIA tunnel flaps or SSL inspection breaks a critical SaaS app, either shut down the branch `Tunnel` interface / revert PBR steering back to local ISP egress, OR add a top-ordered `Do Not Inspect` SSL policy exception in ZIA Admin Portal (`Policy > SSL Inspection`) and click `Activate`.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Branch Dual-GRE ZIA Tunneling, Explicit PSE Host Routes & MSS Clamping',
          platform: 'Cisco IOS-XE 17.15 + ZIA Admin Portal',
          code: `! ZIA Admin Portal Paths:
!   Administration > Traffic Forwarding > GRE Tunnels (Provision Primary/Secondary PSE VIPs)
!   Administration > Location Management > Locations / Sub-Locations (Surrogate IP & Auth)
!   Policy > SSL Inspection (Ordered 'Do Not Inspect' Rules Above 'Inspect')

! === 1. Pin Outer ZIA PSE Destination IPs Directly to ISP Gateway (Prevent Recursive Loop!) ===
ip route 165.225.240.10 255.255.255.255 198.51.100.1 name ZIA-PSE-PRIMARY
ip route 165.225.242.10 255.255.255.255 198.51.100.1 name ZIA-PSE-SECONDARY

! === 2. Primary & Secondary Un-NATted GRE Tunnels with IP SLA Tracking & MSS Clamping ===
interface Tunnel100
 description ZIA-GRE-PRIMARY-PSE
 ip address 172.16.100.1 255.255.255.252
 ip mtu 1400
 ip tcp adjust-mss 1360
 tunnel source GigabitEthernet0/0/0
 tunnel destination 165.225.240.10
 keepalive 10 3
!
interface Tunnel101
 description ZIA-GRE-SECONDARY-PSE
 ip address 172.16.101.1 255.255.255.252
 ip mtu 1400
 ip tcp adjust-mss 1360
 tunnel source GigabitEthernet0/0/0
 tunnel destination 165.225.242.10
 keepalive 10 3
!
! === 3. Steer Branch Web/Internet Traffic via Health-Tracked PBR (Fallback to Local ISP) ===
ip sla 100
 icmp-echo 172.16.100.2 source-interface Tunnel100
 frequency 5
ip sla schedule 100 life forever start-time now
track 100 ip sla 100 reachability`
        },
        {
          title: 'ZIA PAC File Precedence & Tunnel/SSL Verification Probes',
          platform: 'PAC JavaScript / Linux `curl` / IOS-XE Verification',
          code: `// === Deterministic Top-Down PAC Ordering (ZIA Hosted PAC) ===
function FindProxyForURL(url, host) {
    // 1. Bypass RFC 1918, local hostnames & certificate-pinned SaaS domains FIRST
    if (isPlainHostName(host) ||
        isInNet(dnsResolve(host), "10.0.0.0", "255.0.0.0") ||
        isInNet(dnsResolve(host), "172.16.0.0", "255.240.0.0") ||
        shExpMatch(host, "*.internal.corp") ||
        dnsDomainIs(host, "login.microsoftonline.com")) {
        return "DIRECT";
    }
    // 2. Forward remaining internet traffic to ZIA Cloud Gateway
    return "PROXY \${GATEWAY_FX}:80; PROXY \${SECONDARY_GATEWAY_FX}:80; DIRECT";
}

# === Endpoint Verification of ZIA Proxy Path & SSL MITM Cert ===
# curl -s https://ip.zscaler.com/
# openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -issuer`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show interface Tunnel100` reports `Line protocol is up`, keepalives active, and `MSS 1360`; `curl -s https://ip.zscaler.com/` confirms traffic exits via `Zscaler PSE` under the branch Location; `openssl s_client` shows `Zscaler Intermediate Root CA` for inspected domains and original vendor CA for `login.microsoftonline.com` (`Do Not Inspect`).',
      comparisonTable: {
        title: 'Zscaler ZIA Traffic Forwarding Mechanisms Compared',
        headers: ['Forwarding Method', 'Throughput & NAT Support', 'User Attribution Method', 'Best Enterprise Use Case'],
        rows: [
          ['GRE Tunnel (`Proto 47`)', '~1 Gbps+ per tunnel; NO NAT allowed', 'Un-NATted internal IP + Surrogate IP', 'HQ/Large branches with static public IP'],
          ['IKEv2 IPsec (`UDP/4500`)', '~400M–1G per SA; NAT-T & FQDN peer IDs', 'Un-NATted internal IP + Surrogate IP', 'Branches behind ISP NAT / SD-WAN routers'],
          ['Zscaler Client Connector (`ZCC`)', 'Per-endpoint DTLS/TLS Tunnel 2.0', 'Native device/SAML identity per flow', 'Remote roaming laptops & Zero Trust endpoints'],
          ['PAC File (`Explicit Proxy`)', 'HTTP/HTTPS only (blind to non-HTTP)', 'Browser cookie / Kerberos / NTLM', 'VDI servers (no Surrogate IP) or legacy fallback']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Branch GRE tunnel to ZIA flaps continuously (`Up -> Down -> Up`) immediately after routing `0.0.0.0/0` into `Tunnel100`',
          causes: [
            'Recursive routing loop: the branch router learned or defaulted its route to the ZIA PSE public destination IP (`165.225.240.10`) through `Tunnel100` itself instead of the physical ISP next-hop!'
          ],
          resolution: [
            'Add explicit `/32` static host routes for both primary and secondary ZIA PSE VIPs pointing directly to the physical ISP gateway (`198.51.100.1`), and verify `show ip route 165.225.240.10` exits `GigabitEthernet0/0/0`.'
          ]
        },
        {
          symptom: 'Employees on a shared Citrix/AVD terminal server intermittently receive each other\'s blocked-category warnings and web audit logs show wrong usernames',
          causes: [
            '`Surrogate IP` was enabled on the Location/Sub-Location covering multi-user VDI/RDS hosts, binding whichever user authenticated most recently to the entire shared server IP.'
          ],
          resolution: [
            'Move VDI/RDS server subnets into a dedicated ZIA Sub-Location with `Surrogate IP` DISABLED (`Enforce Authentication` per cookie/Kerberos or ZCC per-user session), or deploy ZCC VDI mode.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must you NEVER source-NAT branch client subnets before sending traffic into a Zscaler ZIA GRE or IPsec tunnel when Surrogate IP is enabled?',
          a: 'If the branch router PATs 500 office endpoints behind a single IP before entering the tunnel, ZIA sees all 500 users arriving from one source IP. With Surrogate IP enabled, every subsequent user overwrites the IP-to-user binding—attributing CEO traffic to an intern or breaking per-group DLP/URL policies. Leaving internal RFC 1918 IPs un-NATted lets ZIA track each unique endpoint cleanly.',
          difficulty: 'Principal'
        },
        {
          q: 'In a ZIA PAC file, why can placing a domain exclusion after `return "PROXY ..."` or using `dnsResolve(host)` indiscriminately degrade client latency?',
          a: 'PAC files execute sequentially in JavaScript and return on the FIRST matching `return` statement—making any later bypass unreachable. Furthermore, calling `dnsResolve(host)` on every URL forces the browser/OS to perform synchronous blocking DNS lookups on the endpoint before forwarding to the proxy; checking string-based `shExpMatch`/`dnsDomainIs` first avoids local DNS stalls.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate ZIA GRE Recursive-Route Protection, PAC Ordering & SSL Exemptions',
        objectives: [
          'Verify explicit `/32` PSE host routes prevent GRE tunnel recursion.',
          'Validate top-down PAC bypass ordering and inspect `X-Forwarded-For` / SSL issuer behavior.'
        ],
        steps: [
          'Configure `Tunnel100` (`ip mtu 1400`, `ip tcp adjust-mss 1360`) and verify `show ip route <PSE_VIP>` points to physical ISP next-hop before routing `0.0.0.0/0` via PBR.',
          'Test the PAC JavaScript logic against `app.internal.corp`, `login.microsoftonline.com`, and `example.com` using a local `pactester` fixture.',
          'Verify `openssl s_client` shows original CA for exempted domains vs Corporate Intermediate CA for inspected domains.'
        ]
      },
      references: [
        {
          label: 'Zscaler Reference Architecture — Traffic Forwarding in ZIA (GRE vs IPsec & Surrogate IP)',
          url: 'https://help.zscaler.com/downloads/zia/reference-architecture/traffic-forwarding-zscaler-internet-access/Traffic-Fowarding-in-ZIA-Reference-Architecture.pdf'
        },
        {
          label: 'Zscaler Reference Architecture — User Provisioning & Authentication (Surrogate IP & SAML)',
          url: 'https://help.zscaler.com/downloads/zia/reference-architecture/user-provisioning-and-authentication-zscaler-services/User-Provisioning-and-Authentication-to-Zscaler-Services-Reference-Architecture.pdf'
        }
      ]
    }
  );

  // ---------------------------------------------------------------------------
  // 15. svc-zscaler-zpa-appconnector
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    zscalerCat,
    zscalerSub,
    {
      id: 'svc-zscaler-zpa-appconnector',
      title: 'Zscaler ZPA Inside-Out App Connector Broker Architecture, Server Groups, Double Encryption & Microtunnel Latency',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-17',
      designBrief: 'Replace legacy inbound-exposed VPN concentrators with ZPA inside-out App Connector Groups, eliminate hairpin microtunnel latency across multi-region clouds, ensure DNS reachability for wildcard/FQDN Application Segments, and understand ZPA double-TLS encryption.',
      tags: ['Zscaler', 'ZPA', 'ZTNA', 'App Connector', 'Server Group', 'Double Encryption', 'Microtunnel', 'Private Edge'],
      overview: 'Zscaler Private Access (ZPA) eliminates inbound firewall holes and flat corporate VPN IP reachability by introducing an inside-out broker architecture: both Zscaler Client Connector (on the user laptop) and ZPA App Connectors (inside AWS/Azure/on-prem datacenters) establish outbound-only TLS control and data connections to Zscaler Zero Trust Exchange Public/Private Service Edges (Brokers). Traffic is stitched together only after continuous user/device posture and per-application authorization pass—inside a second end-to-end TLS tunnel (`Double Encryption`) where Zscaler brokers cannot decrypt the inner payload when customer PKI signing is enabled. Misaligned Server Group -> App Connector Group bindings, asymmetric internal DNS answers, or missing ZPA Private Service Edges frequently cause 150ms+ hairpin latency or intermittent connection failures.',
      keyConcepts: [
        {
          term: 'Inside-Out Broker Model (Zero Inbound Ports)',
          detail: 'App Connectors initiate outbound-only `TLS/443` connections to ZPA Service Edges (zero inbound NAT or firewall rules needed on enterprise datacenters, hiding private infrastructure completely from port scans). Users connect outbound via ZCC to the nearest ZPA Public Service Edge, which brokers the stitched microtunnel.'
        },
        {
          term: 'Application Segment -> Server Group -> App Connector Group Mapping',
          detail: 'An `Application Segment` defines FQDNs/IPs + TCP/UDP ports (`erp.corp.internal:443`). It binds to a `Server Group` (with `Dynamic Server Discovery` ON for FQDN resolution by Connectors, or static servers), which binds to one or more `App Connector Groups` deployed physically near those servers.'
        },
        {
          term: 'Double Encryption (Customer-Controlled Inner TLS)',
          detail: 'Every ZPA session runs two nested TLS layers: an outer Transport TLS tunnel (ZCC <-> Broker and Broker <-> App Connector) plus an inner End-to-End Microtunnel encrypted between ZCC and the App Connector using an enterprise customer-provided Signing/Enrollment CA—preventing Zscaler cloud brokers from inspecting inner private app payloads.'
        },
        {
          term: 'Microtunnel Latency & ZPA Private Service Edge (PSE)',
          detail: 'When a campus user sits 2 meters from the on-prem datacenter ERP, routing through a remote cloud ZPA Public Service Edge adds WAN round-trip hairpins (`Client -> Cloud Broker -> On-Prem Connector -> ERP`). Deploying a local `ZPA Private Service Edge` on-prem (or `Source IP Anchoring` / `LSS`) stitches the microtunnel locally at sub-2ms latency while retaining full cloud Zero Trust policy.'
        }
      ],
      architectureDetails: [
        'Dynamic Server Discovery vs Multi-Region Server Groups: Enabling `Dynamic Server Discovery` lets ZPA select the App Connector with the lowest RTT to the resolved application IP—BUT if `Server Group` links BOTH `US-East-Connectors` and `EU-West-Connectors` to an un-scoped wildcard `*.corp.internal`, a connector in `EU-West` may resolve a local IP or fail to reach a US-only subnet! Strictly scope Application Segments per regional Server Group + Connector Group (`>=2` connectors per group for active-active HA and rolling auto-upgrades).',
        'DNS Resolution Inside ZPA (`Synthetic IP 100.64.0.0/16`): ZCC intercepts DNS queries for defined Application Segment FQDNs locally on the laptop and returns a synthetic CGNAT IP (`100.64.x.x`)—the user laptop NEVER receives the real internal datacenter IP! The selected App Connector performs the actual internal DNS lookup using its own `/etc/resolv.conf` against internal AD/Infoblox DNS just before opening the server-side TCP socket.',
        'Preconditions & Operational Risk Warning: Before migrating critical apps onto ZPA, confirm each App Connector Group has: (1) >=2 Connectors across diverse availability zones/racks (rolling OS/binary updates take one Connector offline at a time!), (2) outbound `TCP/443` access WITHOUT SSL Inspection (NEVER SSL-inspect ZPA App Connector outbound TLS to `*.private.zscaler.com`—ZPA uses mutual cert pinning and SSL MITM breaks Connector registration!), and (3) correct internal split-DNS visibility from the Connector subnet. Avoid enabling ZPA `UDP` bypass or broad `/8` IP-range segments unless legacy non-DNS apps require them.',
        'Deterministic Rollback: Keep existing legacy VPN/direct-access routes intact in disabled/higher-cost standby or staged test groups during cutover. To roll back a misbehaving ZPA Application Segment instantly in ZPA Admin Portal (`Resource Management > Application Management > Application Segments`), disable the problematic FQDN/Segment (or narrow its `Clientless` / `Bypass` condition) and confirm ZCC releases the `100.64.x.x` DNS intercept within seconds (`ipconfig /flushdns` or `zscaler-tunnel` refresh).'
      ],
      cliConfigs: [
        {
          title: 'ZPA App Connector Deployment, DNS/Proxy Bypass Check & Portal Policy Hierarchy',
          platform: 'ZPA App Connector Linux CLI + ZPA Admin Portal',
          code: `# ZPA Admin Portal Navigation:
#   Configuration & Control > Private Infrastructure > App Connector Management > App Connector Groups
#   Configuration & Control > Private Infrastructure > Server Groups (Dynamic Server Discovery)
#   Resource Management > Application Management > Application Segments
#   Policy > Access Policy (User/Group + Device Posture + SAML Attribute Rules)

# === 1. On App Connector VM: Verify Registration, Broker Tunnels & System Health ===
sudo systemctl status zpa-connector
sudo journalctl -u zpa-connector -n 100 --no-pager | grep -iE "connected|enroll|error|dns"

# === 2. Verify Outbound Broker Reachability WITHOUT ZIA SSL Inspection ===
# (Ensure firewall/ZIA bypasses SSL inspection for ZPA Broker domains!)
openssl s_client -connect co2br1.prod.zpath.net:443 -showcerts </dev/null | head -n 20

# === 3. Verify Internal DNS Resolution & Backend TCP Reachability from Connector ===
cat /etc/resolv.conf
dig +short erp.corp.internal
nc -zv erp.corp.internal 443`
        },
        {
          title: 'Zscaler Client Connector (ZCC) & ZPA Microtunnel / Synthetic IP Diagnostics',
          platform: 'Client Endpoint / ZPA Admin Portal / LSS Telemetry',
          code: `# === On Client Endpoint (Verify ZCC Assigned CGNAT 100.64.x.x Synthetic IP) ===
# Windows PowerShell / Linux / macOS:
nslookup erp.corp.internal
# Expected: Non-authoritative answer from ZCC local intercept -> 100.64.x.x

# === ZPA Admin Portal Diagnostic Paths ===
#   Analytics > Diagnostics > User Activity (Inspect App Connector selected, Broker DC, Status)
#   Analytics > Diagnostics > App Connector Status (TLS control connections & Health Score)
#   Administration > Log Streaming Service (LSS) -> Export Session Status Codes:
#     Look for: BRK_CONN_TIMEOUT, APP_NOT_AVAILABLE, DNS_FAIL, MTUNNEL_ERR`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `systemctl status zpa-connector` shows `active (running)` with outbound TLS tunnels established to two ZPA Brokers; `nslookup erp.corp.internal` on the client returns synthetic `100.64.2.15`; ZPA Diagnostics shows `Connector-US-01` resolved `10.50.10.25:443` (`Status: Open`) with `12 ms` Broker-to-Connector RTT and end-to-end double encryption active.',
      comparisonTable: {
        title: 'Zscaler ZPA Access Models vs Legacy IPSec VPN',
        headers: ['Dimension', 'Legacy IPSec / SSL VPN', 'ZPA Public Service Edge', 'ZPA Private Service Edge (On-Prem)'],
        rows: [
          ['Inbound Firewall Exposure', 'Public VPN VIP exposed on TCP/UDP 443/500', 'Zero inbound ports (inside-out TLS)', 'Internal/DMZ broker only (zero public exposure)'],
          ['Network Access Scope', 'L3 IP tunnel; lateral subnet risk', 'App/FQDN+Port microtunnel only (`100.64.x.x`)', 'App/FQDN+Port microtunnel only'],
          ['Campus Hairpin Latency', 'Local (if split-tunneled) or DC hairpin', 'Client -> Cloud Broker -> On-Prem Connector', 'Local sub-2ms Client -> Local PSE -> Connector'],
          ['Payload Privacy', 'Terminated at VPN gateway', 'Double-encrypted (customer PKI inner TLS)', 'Double-encrypted + local data path']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Newly deployed ZPA App Connector stays `Disconnected` / fails enrollment behind an enterprise ZIA/NGFW perimeter',
          causes: [
            'Perimeter firewall or ZIA SSL Inspection is decrypting/MITMing the App Connector\'s outbound `TCP/443` connection to ZPA cloud brokers, breaking mutual certificate pinning.',
            'Or System clock/NTP drifted, failing TLS cert validation.'
          ],
          resolution: [
            'Exempt the App Connector subnet/IP from SSL Inspection (`Do Not Inspect` for `Zscaler` / `*.private.zscaler.com` / `*.zpath.net`) on perimeter firewalls and ZIA.',
            'Verify NTP sync (`timedatectl status`) and check `journalctl -u zpa-connector` for TLS handshake status.'
          ]
        },
        {
          symptom: 'Users hit `Application Not Available` (`DNS_FAIL` in ZPA Diagnostics) ONLY when ZPA routes the request to `Connector-Group-B`',
          causes: [
            '`Server Group` has `Dynamic Server Discovery` enabled across both Group A and Group B, and Connectors in Group B point to an `/etc/resolv.conf` DNS server missing the internal application zone or lack firewall access to `10.50.10.25:443`.'
          ],
          resolution: [
            'Test `dig +short <app_fqdn>` and `nc -zv <resolved_ip> <port>` directly from every App Connector inside Group B.',
            'Remove Group B from that `Server Group` if it belongs to an isolated region, or update Group B\'s DNS/firewall ACLs.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does Zscaler Client Connector return a `100.64.0.0/16` synthetic IP for a ZPA Application Segment instead of the server\'s real private IP?',
          a: 'Returning a synthetic `100.64.x.x` CGNAT IP hides real datacenter IP topology from user endpoints, prevents IP conflicts when users connect from overlapping home/partner `192.168.x.x`/`10.x.x.x` LANs, and allows ZCC to steer only authorized FQDNs+ports into the ZPA microtunnel while the App Connector performs authoritative internal DNS resolution inside the datacenter.',
          difficulty: 'Principal'
        },
        {
          q: 'How does ZPA Double Encryption protect private application traffic even from Zscaler\'s own cloud brokers, and what does it require?',
          a: 'ZPA establishes outer TLS tunnels from Client -> Broker and Broker -> App Connector for routing metadata, then creates an inner end-to-end TLS microtunnel directly between ZCC and the App Connector. By uploading an enterprise-owned Enrollment/Signing Intermediate CA into ZPA, only the endpoint and App Connector hold the inner decryption keys—making the inner payload opaque to Zscaler brokers.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Trace ZPA Synthetic DNS Intercept, App Connector Selection & Double-TLS Verification',
        objectives: [
          'Verify App Connector outbound registration without SSL MITM.',
          'Trace client `100.64.x.x` DNS intercept -> ZPA Broker -> App Connector DNS resolution & TCP port reachability.'
        ],
        steps: [
          'Verify `systemctl status zpa-connector` and `dig +short erp.corp.internal` directly on the App Connector host.',
          'From an authorized ZCC client, run `nslookup erp.corp.internal` to confirm synthetic `100.64.x.x` response and open TCP/443.',
          'Simulate a DNS outage on Group B in ZPA Diagnostics (`User Activity` / LSS log schema) and confirm scoping the Server Group solely to healthy Group A restores deterministic access.'
        ]
      },
      references: [
        {
          label: 'Zscaler ZPA Help — About App Connector Groups & Server Group Mapping',
          url: 'https://help.zscaler.com/zpa/about-connector-groups'
        },
        {
          label: 'Zscaler ZPA Reference Architecture — Zero Trust User-to-Application Segmentation',
          url: 'https://help.zscaler.com/downloads/zpa/reference-architecture/zero-trust-user-to-app-segmentation-zpa/zero-trust-user-to-app-segmentation-with-zpa.pdf'
        }
      ]
    }
  );

  const ddiCat = {
    id: 'enterprise-ddi-infoblox',
    name: 'Enterprise DDI — Infoblox NIOS Grid & DNSSEC',
    icon: '🧭',
    summary: 'Infoblox NIOS 9.x Grid Master HA & Candidate promotion, BGP Anycast DNS/NTP, Split-Horizon DNS views, DHCP Failover associations (TCP/647), and DNSSEC ZSK/KSK rollover safety.'
  };
  const ddiSub = {
    id: 'infoblox-nios-grid-dnssec',
    name: 'NIOS Grid HA, Anycast BGP, Split-DNS, DHCP Failover & DNSSEC',
    summary: 'Mission-critical DDI resilience, Grid database replication, anycast route withdrawal on failure, and cryptographic DNS signing.'
  };

  // ---------------------------------------------------------------------------
  // 16. svc-infoblox-nios-grid-dnssec
  // ---------------------------------------------------------------------------
  addTopic(
    services,
    ddiCat,
    ddiSub,
    {
      id: 'svc-infoblox-nios-grid-dnssec',
      title: 'Infoblox NIOS Grid Master HA, Anycast BGP DNS/NTP Services, Split-Horizon Views, DHCP Failover & DNSSEC ZSK/KSK Rollover',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-17',
      designBrief: 'Build fault-tolerant enterprise DDI on Infoblox NIOS 9.x by pairing Grid Master HA + Grid Master Candidates, BGP Anycast loopback route-withdrawal, ordered Split-Horizon DNS views, synchronized TCP/647 DHCP failover, and double-signature DNSSEC ZSK/KSK key rollovers.',
      tags: ['Infoblox', 'NIOS 9.0', 'DDI', 'Grid Master HA', 'Anycast BGP', 'Split-Horizon', 'DHCP Failover', 'DNSSEC', 'ZSK', 'KSK'],
      overview: 'Enterprise DNS, DHCP, and IPAM (DDI) underpin every authentication, SD-WAN lookup, and cloud workload; if Infoblox NIOS stalls, the entire enterprise stops resolving internal and external names. Production NIOS 9.x architectures combine an Active/Passive Grid Master HA pair (plus geographically remote Grid Master Candidates `GMC` for DR), Grid Members advertising Anycast DNS/NTP loopbacks via BGP (`quagga`/`frr` on LAN1/LAN2), top-down matched Split-Horizon DNS Views (`Internal` vs `External`), RFC-compliant DHCP Failover associations (`TCP/647`) bound within a single Network View, and Grid-Master-signed DNSSEC with careful ZSK/KSK rollover timing.',
      keyConcepts: [
        {
          term: 'NIOS Grid Master HA & Grid Master Candidate (GMC)',
          detail: 'Grid Master (`GM`) holds the authoritative read/write Grid database and pushes deltas over encrypted Grid tunnels (UDP/1194 + TCP/2114) to Grid Members. An HA pair uses VRRP (`VIP` on LAN1) for sub-minute Active/Passive failover; a remote `GMC` continuously receives database snapshots and can be promoted (`set promote_master`) if the primary DC is lost.'
        },
        {
          term: 'Anycast BGP DNS/NTP & Automatic Route Withdrawal',
          detail: 'Grid Members advertise shared Anycast `/32` loopbacks (e.g., `10.254.53.53/32`) into ToR/Core routers via BGP or OSPF ECMP. Critically, NIOS withdraws the Anycast BGP route AUTOMATICALLY if the local `named`/DNS daemon stops or fails HA monitoring—preventing blackholed client queries when the OS is still up while `named` crashed!'
        },
        {
          term: 'Split-Horizon DNS Views & Evaluation Precedence',
          detail: 'NIOS evaluates DNS Views top-to-bottom using `Match Clients` ACLs (`Internal_LANs` -> `Internal` view; `any` -> `External` view). Placing an overly broad ACL (`any` or `10.0.0.0/8`) at the top of the view list captures queries meant for more specific views below—causing external or branch clients to see wrong private IPs (or `NXDOMAIN`).'
        },
        {
          term: 'DHCP Failover Association (TCP/647 & MCLT)',
          detail: 'Two NIOS members share an IPv4 DHCP scope via a Failover Association (TCP/647 sync, TCP/7911 partner-down control) within the SAME Network View. Maximum Client Lead Time (`MCLT`, typically 3600s) bounds how long a surviving peer extends leases after losing contact before claiming the partner\'s split address pool—requiring `ip helper-address` pointing to BOTH peers on every switch SVI.'
        },
        {
          term: 'DNSSEC Signing on Grid Master & ZSK/KSK Rollover (RFC 6781)',
          detail: 'In NIOS, ONLY the Grid Master can serve as the primary authoritative signer for DNSSEC-signed zones (members act as DNSSEC secondaries). Routine `ZSK` (Zone Signing Key, rolls every 30–90 days) uses Pre-Publish rollover so old and new DNSKEYs coexist across `2x TTL` before retiring. `KSK` (Key Signing Key, rolls every 1–2 years) requires updating the `DS` record at the parent registrar BEFORE deleting the old KSK, or global validating resolvers return `SERVFAIL`!'
        }
      ],
      architectureDetails: [
        'Anycast BGP Health Integration & `Grid > Member > Anycast` Safety: Never configure static `/32` routes on core routers pointing to Infoblox DNS VIPs without BFD/BGP health coupling! Using NIOS built-in Anycast BGP ensures that if `named` hangs or the Grid Member is undergoing an upgrade (`Grid > Upgrade`), NIOS tears down the BGP peering or stops advertising the `/32` loopback immediately so ECMP shifts 100% of queries to healthy members.',
        'DHCP Failover Clock Skew & Network View Rule: DHCP Failover (TCP/647) breaks immediately (`Communications-Interrupted` / refused lease updates) if NTP skew between the Primary and Secondary DHCP servers exceeds ~60 seconds, or if the two members reside in different NIOS `Network Views`. Always synchronize all Grid Members to the Grid Master NTP source and keep failover pairs in the identical Network View.',
        'Preconditions & Operational Risk Warning: Never delete an active `KSK` or `DS` record at the parent DNS zone during a DNSSEC rollover until `dig +dnssec <zone> DS` and `DNSKEY` confirm the new `DS` has propagated beyond the parent zone TTL—prematurely removing the old KSK breaks the chain of trust worldwide (`SERVFAIL`). When promoting a Grid Master Candidate (`set promote_master`) during DR, confirm the original Grid Master is truly isolated or powered off first to prevent dual Grid Master split-brain!',
        'Deterministic Rollback: Trigger an immediate Grid Database Backup (`Grid > Grid Manager > Backup > Manual Backup`, plus automated SCP backup) before promoting a GMC, changing DNS View order, or initiating a DNSSEC KSK rollover. To revert a bad DNS View change or Anycast route issue, restore the Grid View order / disable Anycast BGP advertisement on the faulty member (`Grid > Grid Manager > Members > Edit > Anycast`), or restore the `.bak` Grid database snapshot from `Grid > Backup`.'
      ],
      cliConfigs: [
        {
          title: 'Infoblox NIOS 9.x Grid/Anycast/DHCP Diagnostics (NIOS CLI + WAPI REST)',
          platform: 'Infoblox NIOS 9.0.x CLI (`admin@nios>`) & WAPI v2.12+',
          code: `# GUI Navigation:
#   Grid > Grid Manager > Members (Grid Master HA / GMC Status / Anycast BGP Config)
#   Data Management > DNS > Views (Top-Down Match Clients Order) & Zones (DNSSEC Properties)
#   Data Management > DHCP > Failover Associations (TCP/647 Peer State & MCLT)

# === 1. NIOS CLI: Inspect Grid Replication, HA Status, BGP Anycast & NTP ===
show status
show hwid
show bgp summary
show bgp neighbors
show ntp
show dhcp_failover

# === 2. Query Infoblox WAPI (REST API) for Grid Member Health & DHCP Failover ===
curl -k -u "netops_ro:<PASS>" \
  "https://gm.corp.internal/wapi/v2.12/member?_return_fields=host_name,node_info,service_status"

curl -k -u "netops_ro:<PASS>" \
  "https://gm.corp.internal/wapi/v2.12/dhcp:failover?_return_fields=name,primary,secondary,mclt,failover_state"`
        },
        {
          title: 'DNSSEC ZSK/KSK Chain Validation, Split-View Query & BGP Withdrawal Check',
          platform: 'Linux DNS Diagnostics (`dig` / `delv`)',
          code: `# 1. Verify DNSSEC DNSKEY, RRSIG & Parent DS Chain Validation (RFC 6781)
dig @10.254.53.53 corp.example DNSKEY +multiline +dnssec
dig @10.254.53.53 app.corp.example A +dnssec
delv @10.254.53.53 app.corp.example A +rtrace

# 2. Verify Split-Horizon Views Return Distinct Answers by Source Subnet
dig @10.254.53.53 portal.corp.example A +short     # Internal View -> 10.50.10.20
dig @198.51.100.53 portal.corp.example A +short   # External View -> 203.0.113.20

# 3. Verify DHCP Failover Sync & Lease Headroom (Check TCP/647 between peers)
# On IOS-XE Distribution SVI: Ensure BOTH failover peers have ip helper-address!
#  interface Vlan10
#   ip helper-address 10.200.10.11
#   ip helper-address 10.200.10.12`
        }
      ],
      expected: 'Simulated evidence (offline lab model): `show status` reports `HA Status: Active` and `Grid Status: Online`; `show bgp summary` displays Anycast `/32` `10.254.53.53` advertised to both Core peers (`pfxRcd` / `Up`); `delv` confirms `fully validated` DNSSEC chain (`RRSIG` + matching `KSK`/`ZSK` + parent `DS`); WAPI `/dhcp:failover` reports `NORMAL` state on both peers.',
      comparisonTable: {
        title: 'Infoblox NIOS Resiliency & Key Rollover Controls',
        headers: ['Service Layer', 'HA / Redundancy Mechanism', 'Failover Detection', 'Critical Failure Trap'],
        rows: [
          ['Grid Master', 'Active/Passive HA (VRRP) + Remote `GMC`', 'VRRP heartbeats + manual/DR GMC promote', 'Dual-Master split-brain if old GM boots back online'],
          ['Anycast DNS/NTP', 'NIOS BGP/OSPF `/32` Loopback ECMP', 'Auto-withdraws route if `named`/NTP stops', 'Static router `/32` routes blackhole dead `named`'],
          ['DHCP Failover', 'Primary/Secondary pair over `TCP/647`', '`MCLT` + `Partner-Down` state transition', 'NTP skew >60s or single `ip helper-address` breaks HA'],
          ['DNSSEC Rollover', 'Grid Master primary signs `ZSK`/`KSK`', 'Pre-publish (`ZSK`) / Double-DS (`KSK`)', 'Removing old KSK before parent `DS` TTL expires -> `SERVFAIL`']
        ]
      },
      troubleshooting: [
        {
          symptom: 'Validating external DNS resolvers (`1.1.1.1` / `8.8.8.8`) suddenly return `SERVFAIL` for `corp.example` right after an Infoblox DNSSEC key rollover',
          causes: [
            'During a `KSK` rollover, the old KSK was removed or expired before the new `DS` record was published at the parent TLD/registrar and cached parent `DS` TTLs expired.',
            'Or `Grid Master` clock drift/license outage prevented timely `RRSIG` zone re-signing before signature expiration.'
          ],
          resolution: [
            'Run `delv @1.1.1.1 corp.example A +rtrace` and `dig corp.example DS` + `dig corp.example DNSKEY` to compare the parent `DS` Key Tag against active `KSK` tags.',
            'Immediately update the parent registrar `DS` record to match the active Grid Master KSK (or re-enable the prior KSK temporarily if keys remain in key-vault) and inspect `RRSIG` inception/expiration dates.'
          ]
        },
        {
          symptom: 'Anycast DNS queries time out for 50% of branch users even though `ping 10.254.53.53` succeeds from core routers',
          causes: [
            '`named` crashed or stopped listening on Member-2, yet Member-2\'s OS network stack remained up AND core routers used static ECMP `/32` routes instead of NIOS BGP Anycast auto-withdrawal (or BGP Anycast monitoring missed DNS process state).'
          ],
          resolution: [
            'Verify `show bgp summary` and `show status` on Member-2; confirm NIOS Anycast BGP daemon is tied to DNS service health (`Anycast` enabled under Grid Member DNS Properties) rather than static core routes.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why must core routers learn Infoblox DNS Anycast VIPs via NIOS dynamic BGP/OSPF rather than static `/32` ECMP routes?',
          a: 'With static `/32` ECMP routes, a core router keeps sending UDP/53 queries to Member-2 as long as Member-2\'s Ethernet NIC replies to ARP/ping—even if the `named` DNS process crashed, ran out of memory, or is mid-upgrade. NIOS Anycast BGP monitors the DNS/NTP daemon directly and withdraws the `/32` advertisement immediately when `named` fails, draining queries seamlessly to surviving members.',
          difficulty: 'Principal'
        },
        {
          q: 'Why does Infoblox require the Grid Master to act as primary signer for DNSSEC zones, and what breaks if you delete the old KSK too early during rollover?',
          a: 'The Grid Master holds the authoritative private key material (or HSM client link) to generate `RRSIG` signatures consistently and distribute the signed zone data across all Grid Member secondaries. If you delete the old KSK before the new `DS` record at the parent registrar has replaced cached parent `DS` records globally, validating resolvers holding the old `DS` cannot validate the new `DNSKEY` and fail every lookup with `SERVFAIL`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Audit Infoblox Grid WAPI State, Split-Horizon Views & DNSSEC `delv` Validation',
        objectives: [
          'Query NIOS Grid Member and DHCP Failover state cleanly using WAPI REST.',
          'Validate Split-Horizon View match precedence and DNSSEC `DS` -> `DNSKEY` -> `RRSIG` trust chains.'
        ],
        steps: [
          'Query `/wapi/v2.12/member` and `/wapi/v2.12/dhcp:failover` to verify `NORMAL` failover state and MCLT.',
          'Send test queries from internal and external source ranges with `dig` to confirm Split-Horizon Views return distinct private vs public A records.',
          'Run `delv @10.254.53.53 app.corp.example A +rtrace` and correlate active KSK Key Tag (`257` flag) against parent `DS` records.'
        ]
      },
      references: [
        {
          label: 'Infoblox NIOS 9.0.x Official Documentation (Grid HA, Anycast BGP, Views, DHCP Failover & DNSSEC)',
          url: 'https://docs.infoblox.com/download/attachments/15433773/Infoblox_NIOS_9.0.x_Documentation.pdf'
        },
        {
          label: 'Infoblox NIOS WAPI 9.x REST API Reference Guide',
          url: 'https://docs.infoblox.com/download/attachments/15433773/Infoblox%20NIOS%20WAPI%209.x%20Reference%20Guide.pdf'
        },
        {
          label: 'IETF RFC 6781 (DNSSEC Operational Practices, Version 2 — ZSK/KSK Rollover)',
          url: 'https://www.rfc-editor.org/info/rfc6781/'
        }
      ]
    }
  );
})();
