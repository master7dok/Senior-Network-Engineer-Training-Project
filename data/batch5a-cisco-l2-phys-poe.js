/**
 * Batch 5A — Cisco Campus L2 Segmentation, Physical Media/Optics, Optical Link Budgets,
 * IEEE 802.3bt PoE/StackPower & Industrial OT Switching (10 Principal/Senior Topics)
 * Preserves 100% offline file:// compatibility (<script defer> sequential loading).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');
  if (!cisco) return;

  const ensureCategory = (vendor, catDef) => {
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') {
        vendor.estimatedHours += hours;
      }
    }
  };

  const catDef = {
    id: 'cisco-physical-poe-l2sec',
    name: 'Campus L2 Segmentation, Physical Fiber, PoE & OT Switching',
    icon: '🔌',
    summary:
      'VLAN/PVLAN/QinQ segmentation, DHCP Snooping/DAI/IPSG with industrial PLC tuning, Port-Security, Copper/mGig/SFP/QSFP28 transceivers, dB/dBm optical link budgets, IEEE 802.3bt PoE/StackPower planning, and manufacturing OT switching.'
  };

  const subL2SecOT = {
    id: 'campus-l2-sec-ot',
    name: 'VLANs, First-Hop Security & Industrial OT Switching',
    summary:
      'Enterprise VLAN/PVLAN/QinQ segmentation, VTPv3 safety, DHCP Snooping/DAI/IPSG with PLC exceptions, Port-Security/Storm-Control, L1 vs buffer triage, and REP/MRP rings.'
  };

  const subOpticsPoE = {
    id: 'campus-optics-poe-power',
    name: 'Physical Media, Optical Link Budgets & PoE / StackPower Engineering',
    summary:
      'Copper/mGig/TDR cabling, SFP+/SFP28/QSFP28/DAC/AOC/FEC selection, dB/dBm optical link budget math, 802.3af/at/bt UPOE+, 115V/230V PSU derating, and StackPower N+1.'
  };

  // ===========================================================================
  // SUBCATEGORY 1: VLANs, First-Hop Security & Industrial OT Switching
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 1. c9k-sec-vlan-pvlan-qinq
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subL2SecOT,
    {
      id: 'c9k-sec-vlan-pvlan-qinq',
      title: 'VLANs, Private VLANs (Isolated/Community/Promiscuous), QinQ & VTPv3 / SVI Autostate',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Segment multi-tenant DMZs and campus labs with Private VLANs, transport customer VLANs transparently across 802.1Q QinQ tunnels with +4-byte MTU headroom, eliminate VTPv1/v2 database wipes with VTPv3/Off, and govern SVI up/down states via autostate.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Private VLAN', 'QinQ', 'VTPv3', 'SVI Autostate'],
      overview:
        'Layer 2 segmentation failures rarely stem from basic 802.1Q tagging—they erupt from hidden state engines interacting silently across switches. Legacy VTPv1/v2 stores VLAN databases in `vlan.dat` outside `running-config` and overwrites entire campuses whenever a higher-revision switch connects. Private VLANs (PVLANs) enforce intra-subnet isolation on shared SVIs, 802.1Q tunneling (QinQ) adds a 4-byte outer S-VLAN tag that breaks standard 1500-byte MTU trunks, and SVI `autostate` ties Layer 3 interface viability to Spanning Tree forwarding ports.',
      keyConcepts: [
        {
          term: 'VTPv1/v2 Revision Overwrites vs `vtp mode off` / VTPv3 Primary Server',
          detail:
            'In VTPv1/v2 Server/Client mode, any switch joining with matching domain name and a higher `Configuration Revision` number replaces the entire campus `vlan.dat` synchronously. Use `vtp mode off` (or `transparent`) on deterministic Catalyst 9000 campuses, or enforce **VTPv3** where ONLY a single manually promoted `primary server` with hidden/SHA password can advertise both normal-range (1–1005), extended-range (1006–4094), and Private VLAN definitions.'
        },
        {
          term: 'Private VLAN Topology (Primary, Isolated, Community & Promiscuous)',
          detail:
            'A Primary VLAN distributes traffic downstream from **Promiscuous** ports (routers, firewalls, shared gateways) to secondary VLANs. Hosts inside an **Isolated** secondary VLAN can speak ONLY to promiscuous ports (never to each other); hosts inside a **Community** secondary VLAN can speak to peers in the same community AND to promiscuous ports, while remaining blocked from other communities and isolated ports.'
        },
        {
          term: 'PVLAN SVI Mapping & Multi-Switch Trunk Propagation',
          detail:
            'On a Catalyst 9300 L3 gateway, configure the SVI ONLY on the **Primary VLAN** (`interface Vlan100`) and bind secondary VLANs with `private-vlan mapping 201,301`. Across inter-switch trunks, standard `switchport mode trunk` carries all VLANs, whereas `switchport mode private-vlan trunk promiscuous` or `isolated` rewrites secondary/primary tags at trust boundaries facing non-PVLAN peers.'
        },
        {
          term: '802.1Q Tunneling (QinQ) MTU +4 Byte Headroom & `l2protocol-tunnel`',
          detail:
            'Setting `switchport mode dot1q-tunnel` prepends an outer 4-byte Service Provider S-VLAN tag (EtherType `0x8100` by default) in front of the customer C-VLAN 802.1Q header, inflating maximum Ethernet frames from 1522 to **1526 bytes** (or more with double-tagged baby giants). Always increase `system mtu 1526` or `system mtu 9100` globally (reload required on Cat 9K) and enable `l2protocol-tunnel cdp|lldp|stp` + `cos` if customer control frames must traverse the tunnel.'
        },
        {
          term: 'SVI `autostate` vs `no autostate` & `switchport autostate exclude`',
          detail:
            'By default (`autostate` enabled), an SVI stays `up/down` (`line protocol is down`) until at least one L2 port carrying that VLAN reaches STP Forwarding state. Adding `switchport autostate exclude` on a trunk prevents a permanent uplink from keeping an access SVI artificially up when all local access ports drop; conversely, `no autostate` forces the SVI `up/up` unconditionally (useful for out-of-band staging or virtual SVIs, at the cost of advertising a subnet route even when zero physical hosts are reachable).'
        }
      ],
      architectureDetails: [
        'VTP & PVLAN Interaction Rule: Under VTPv1/v2, Cisco IOS-XE strictly forbids Private VLAN configuration unless the switch operates in `vtp mode transparent`. Under VTPv3, Private VLAN propagation works in Server/Client mode, yet Cisco explicitly warns: **never switch VTP mode from `transparent` to `client` or `server` while Private VLANs are already active**, as database reconciliation errors can drop secondary-to-primary associations. Always keep `vtp mode off` or `vtp mode transparent` on access switches unless centralized VTPv3 Primary Server governance is audited.',
        'Preconditions & Platform Limits: On Catalyst 9300/9400/9500 (IOS-XE 17.15), Private VLANs cannot map onto RSPAN VLANs, fallback/voice VLANs, or native VLANs of IEEE 802.1Q trunks carrying promiscuous traffic without tag alignment; maximum active VLANs depend on the SDM template (up to 4094 VLAN IDs, 1000–4000 active STP/PVLAN instances depending on platform/mode). Changing `system mtu` on Catalyst 9000 requires `write memory` and a chassis/stack reload to reprogram UADP forwarding buffers.',
        'Operational Risk Warning: Enabling `switchport mode dot1q-tunnel` with `l2protocol-tunnel stp` without separating customer BPDUs from the provider STP instance or without raising `system mtu >= 1526` causes silent TCP fragmentation blackholes on 1500-byte customer payloads AND risks merging customer STP root elections into the campus core. Similarly, configuring `no autostate` on redundant L3 distribution SVIs without dynamic FHRP/routing tracking can blackhole inbound traffic toward an isolated switch whose local access ports all failed.',
        'Deterministic Rollback: Archive `flash:vlan.dat` and `show running-config` (`copy running-config flash:pre-l2seg.cfg`) before changing VTP mode, PVLAN mappings, or `system mtu`. To revert an unintended PVLAN isolation outage immediately without rebooting, remove `switchport mode private-vlan ...` on affected edge ports and `no private-vlan mapping` on the Primary SVI while keeping `vtp mode transparent` intact; to revert QinQ, remove `switchport mode dot1q-tunnel` and `no l2protocol-tunnel` on the ingress UNI port.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 VTPv3 Safety, Private VLANs, Primary SVI & QinQ UNI',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Harden VTP & Raise System MTU for QinQ (Reload required for MTU) ===
vtp version 3
vtp mode transparent
system mtu 9100
!
! === 2. Private VLAN Database & Primary/Secondary Mapping ===
vlan 201
 name DMZ_ISOLATED
 private-vlan isolated
!
vlan 301
 name DMZ_APP_COMMUNITY
 private-vlan community
!
vlan 100
 name DMZ_PRIMARY
 private-vlan primary
 private-vlan association 201,301
!
interface GigabitEthernet1/0/10
 description ISOLATED-SENSOR-HOST
 switchport mode private-vlan host
 switchport private-vlan host-association 100 201
!
interface GigabitEthernet1/0/11
 description COMMUNITY-APP-NODE-A
 switchport mode private-vlan host
 switchport private-vlan host-association 100 301
!
interface GigabitEthernet1/0/24
 description FIREWALL-PROMISCUOUS-GW
 switchport mode private-vlan promiscuous
 switchport private-vlan mapping 100 201,301
!
interface Vlan100
 description DMZ_PRIMARY_SVI
 ip address 10.100.10.1 255.255.255.0
 private-vlan mapping 201,301
!
! === 3. 802.1Q QinQ Tunnel Port & SVI Autostate Tuning ===
vlan 550
 name QINQ_CARRIER_SVLAN_550
!
interface GigabitEthernet1/0/20
 description QINQ-UNI-BUILDING-B
 switchport access vlan 550
 switchport mode dot1q-tunnel
 l2protocol-tunnel cdp
 l2protocol-tunnel lldp
 l2protocol-tunnel stp
 no cdp enable
!
interface GigabitEthernet1/0/48
 description TRUNK-UPLINK-EXCLUDE-AUTOSTATE
 switchport mode trunk
 switchport autostate exclude`
        },
        {
          title: 'VTPv3, Private VLAN Association, QinQ & SVI Autostate Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show vtp status
show vlan private-vlan
show interfaces switchport | include Name:|Mode:|Private-vlan|Trunk
show dot1q-tunnel
show l2protocol-tunnel summary
show system mtu
show ip interface brief Vlan100
show spanning-tree vlan 100`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show vtp status` reports `VTP Operating Mode: Transparent` (VTPv3); `show vlan private-vlan` displays Primary `100` mapped to Isolated `201` (`Gi1/0/10`), Community `301` (`Gi1/0/11`), and Promiscuous (`Gi1/0/24`, `Vl100`); `show system mtu` shows `Global Ethernet MTU is 9100 bytes`; `show dot1q-tunnel` lists `Gi1/0/20` tunneling outer S-VLAN `550`.',
      comparisonTable: {
        title: 'Private VLAN Port Roles & VTP Mode Risk Matrix (Catalyst 9000)',
        headers: ['Feature / Role', 'Reachable Targets', 'SVI / Trunk Behavior', 'Operational Pitfall'],
        rows: [
          ['PVLAN Isolated (`201`)', 'Promiscuous ports & Primary SVI ONLY', 'Blocks peer-to-peer L2 in same VLAN', 'Cannot reach another isolated host even via MAC rewrite'],
          ['PVLAN Community (`301`)', 'Same Community peers + Promiscuous/SVI', 'Allows intra-community L2; blocks other communities', 'Forgetting `private-vlan mapping` on Primary SVI breaks gateway'],
          ['PVLAN Promiscuous (`100`)', 'All Isolated, Community & Promiscuous ports', 'Rewrites secondary tags to Primary `100`', 'Attaching SVI directly to secondary VLAN `201/301` is invalid'],
          ['VTPv1/v2 Server/Client', 'Synchronizes VLANs 1–1005 only', 'Overwrites `vlan.dat` on higher revision', 'Lab switch wipes entire production VLAN table'],
          ['VTPv3 Primary Server', 'Syncs VLANs 1–4094 + PVLANs', 'Only 1 promoted Primary can push updates', 'Switching mode out of `transparent` with live PVLANs fails']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling Private VLAN isolation on VLAN 200, hosts in Community VLAN 301 can ping each other inside the same closet, yet cannot reach their gateway SVI 10.200.10.1 or firewall',
          causes: [
            'The Primary SVI `interface Vlan200` is missing `private-vlan mapping 201,301`, or an engineer mistakenly created `interface Vlan301` on the secondary VLAN instead of mapping it on the Primary SVI.',
            'The uplink trunk or firewall port (`switchport mode private-vlan promiscuous`) lacks `switchport private-vlan mapping 200 201,301`, or intermediate trunk switches dropped secondary VLAN `301` from `allowed vlan`.'
          ],
          resolution: [
            'Run `show vlan private-vlan` and `show interfaces Vlan200` to confirm secondary VLANs `201,301` are associated on VLAN `200` and mapped under `interface Vlan200`.',
            'Ensure `vlan 200`, `201`, and `301` are created and permitted across every intermediate trunk link, and verify the gateway port uses `private-vlan mapping 200 201,301`.'
          ]
        },
        {
          symptom:
            'Customer VLANs inside an 802.1Q QinQ tunnel pass small 100-byte pings cleanly across two Catalyst 9300 cores, yet 1500-byte SSH/TLS frames silently drop and LACP never bundles',
          causes: [
            '`system mtu` on one or more core/access switches remains at `1500` bytes, silently dropping `1526`-byte double-tagged QinQ frames (`1500` payload + `18` Ethernet/FCS + `4` C-tag + `4` S-tag).',
            'The UNI port `switchport mode dot1q-tunnel` omits `l2protocol-tunnel lacp` (or `stp`/`cdp`), causing the switch to consume/drop customer LACP PDUs locally instead of tunneling them.'
          ],
          resolution: [
            'Inspect `show system mtu` across every switch in the QinQ transit path and schedule a reload to raise `system mtu 9100` (minimum `1526` for standard 1500B payloads).',
            'Add `l2protocol-tunnel lacp` (and `stp`/`lldp` as required) plus `l2protocol-tunnel drop-threshold` / `shutdown-threshold` on the UNI port and verify `show l2protocol-tunnel interface <id>` counters.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can upgrading an access switch from VTPv2 Transparent to VTPv3 Primary Server still create an outage if Private VLANs were already active on the switch?',
          a: 'Cisco Catalyst 9000 IOS-XE requires switches with local Private VLANs to remain in VTP transparent mode when migrating from VTPv2, and explicitly warns against switching VTP mode directly from transparent to client or server while PVLANs exist. Doing so can invalidate secondary-to-primary associations or trigger a VTP database mismatch against a VTPv3 primary server that has not yet advertised matching PVLAN entries. Stage VTPv3 domain/primary-server definitions during a controlled window after exporting `vlan.dat` and verifying PVLAN parity.',
          difficulty: 'Principal'
        },
        {
          q: 'In a DMZ VLAN segmented with Private VLANs (Primary 100, Isolated 201, Community 301), why do hosts in Community 301 reach each other yet still fail to reach their default gateway 10.100.10.1?',
          a: 'Intra-community Layer 2 switching occurs directly inside secondary VLAN 301 across host ports, so peers talk even without a Primary SVI mapping. Reaching the default gateway requires translating secondary VLAN 301 frames into Primary VLAN 100 toward the L3 SVI or promiscuous router port. If `private-vlan mapping 201,301` is missing on `interface Vlan100` (or on the firewall promiscuous port), return traffic and ARP replies from the gateway never reach VLAN 301.',
          difficulty: 'Senior'
        },
        {
          q: 'An enterprise hands a carrier-style 802.1Q QinQ tunnel across two Catalyst 9300 buildings; ICMP pings work, yet HTTPS transfers fail and the remote branch STP root leaks into the provider VLAN. What two QinQ settings were missed?',
          a: 'First, `system mtu` was left at 1500 bytes instead of >= 1526 bytes (typically `system mtu 9100`), causing the outer 4-byte S-VLAN tag to push full 1500-byte TCP/TLS packets over the hardware frame limit while small ICMP echoes slip through. Second, `l2protocol-tunnel stp` was misconfigured or omitted: without proper L2PT encapsulation (`0100.0ccd.cdd0` multicast MAC rewrite) and STP isolation (`bpdufilter` / separate S-VLAN), customer BPDUs either collide with provider STP or leak across the transit VLAN.',
          difficulty: 'Principal'
        },
        {
          q: 'When should you configure `no autostate` vs `switchport autostate exclude` on a Catalyst 9300 SVI, and what routing blackhole can `no autostate` introduce?',
          a: 'Apply `switchport autostate exclude` on inter-switch trunks when you want an SVI to go `up/down` and withdraw its subnet route if all local access ports in that VLAN fail, preventing an isolated trunk from keeping the SVI artificially alive. Reserve `no autostate` for management/loopback-like SVIs or pre-deployment staging where the SVI must stay up with zero physical ports active; if used carelessly on a multi-homed campus subnet, OSPF/BGP keeps advertising the prefix into a switch whose physical access ports are all down.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Provision PVLAN Isolation, Primary SVI Mapping & QinQ MTU Verification',
        objectives: [
          'Configure Primary VLAN 100, Isolated 201, and Community 301 in VTP transparent mode with `private-vlan mapping` on `Vlan100`.',
          'Verify L2 isolation between Isolated ports, intra-Community reachability, and QinQ `system mtu` + `l2protocol-tunnel` operation.'
        ],
        steps: [
          'Set `vtp version 3` and `vtp mode transparent`, then define VLANs 201 (isolated), 301 (community), and 100 (primary with association 201,301).',
          'Assign two test hosts to Isolated 201 and two to Community 301; attach the gateway SVI `Vlan100` with `private-vlan mapping 201,301`.',
          'Verify Isolated hosts reach `Vlan100` gateway while failing to ping each other, whereas Community 301 hosts ping both each other and `Vlan100`.',
          'Configure `switchport mode dot1q-tunnel` on a test UNI port, inspect `show system mtu`, and validate 1500-byte `df-bit` frames traverse the double-tagged trunk.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 VLAN Configuration Guide — Private VLANs (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/vlan/b_1715_vlan_9300_cg/configuring_private_vlans.html'
        },
        {
          label: 'Cisco Catalyst 9300 VLAN Configuration Guide — Configuring VTP (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/vlan/b_1715_vlan_9300_cg/configuring_vtp.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — IEEE 802.1Q Tunneling (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_ieee_802_1q_tunneling.html'
        },
        {
          label: 'Cisco Catalyst 9300 VLAN Configuration Guide — Configuring VLANs & SVI Autostate (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/vlan/b_1715_vlan_9300_cg/configuring_vlans.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 2. c9k-sec-fhs-dai-ipsg-ot
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subL2SecOT,
    {
      id: 'c9k-sec-fhs-dai-ipsg-ot',
      title: 'DHCP Snooping, Option 82, Dynamic ARP Inspection, IP Source Guard & Industrial PLC Exceptions',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Deploy DHCP Snooping, Option 82 relay alignment, Dynamic ARP Inspection, and IP Source Guard across enterprise and manufacturing cells without dropping static-IP PLCs or triggering DAI rate-limit storms.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'DHCP Snooping', 'Option 82', 'DAI', 'IPSG', 'PLC'],
      overview:
        'First-Hop Security (FHS) builds an authoritative IP-to-MAC-to-Port trust database via `ip dhcp snooping` and enforces it with Dynamic ARP Inspection (DAI) against ARP poisoning and IP Source Guard (IPSG) against IP/MAC spoofing. In real enterprise campuses and manufacturing OT cells, however, naive deployment causes immediate outages: IOS-XE inserts DHCP Option 82 with `giaddr = 0.0.0.0` by default (causing upstream relays to drop packets), static-IP PLCs and industrial cameras vanish when they never send DHCP, and `arp-inspection` 15 pps rate limits err-disable noisy HMIs or unconfigured trunks.',
      keyConcepts: [
        {
          term: 'DHCP Snooping Database Persistence & Trusted Uplink Boundaries',
          detail:
            'Enabling `ip dhcp snooping` globally and per VLAN drops rogue DHCP Offer/ACK messages on untrusted ports while recording dynamic `(MAC, IP, Lease, VLAN, Interface)` bindings. Configure `ip dhcp snooping database flash:dhcp_snooping.db` so bindings survive switch reloads, and mark ONLY authorized uplink trunks (`ip dhcp snooping trust`)—never edge access ports.'
        },
        {
          term: 'DHCP Option 82 (`giaddr=0.0.0.0`) Relay Drop Trap',
          detail:
            'By default on Catalyst 9000, `ip dhcp snooping information option` is **enabled**. An L2 access switch inserts Option 82 (Circuit-ID / Remote-ID) into client Discovers while `giaddr` remains `0.0.0.0`. Per RFC 3046, an upstream L3 relay (`ip helper-address`) or non-Cisco DHCP server drops `giaddr=0.0.0.0` packets containing Option 82 unless `ip dhcp relay information trusted` is configured on the relay SVI/global config OR `no ip dhcp snooping information option` is set on the L2 access switch.'
        },
        {
          term: 'Dynamic ARP Inspection (DAI) Validation & Rate-Limit `err-disable`',
          detail:
            '`ip arp inspection vlan <list>` intercepts every ARP packet on untrusted ports and verifies it against the DHCP Snooping binding table (plus optional `validate dst-mac src-mac ip` header consistency). Untrusted ports default to a strict **15 packets/sec** ARP limit (`ip arp inspection limit rate 15`): aggressive PLC scanners, virtualization hosts, or misconfigured trunks without `ip arp inspection trust` rapidly hit `err-disabled` (`arp-inspection`).'
        },
        {
          term: 'Static-IP PLC Exceptions: `ip source binding` vs `arp access-list`',
          detail:
            'Static-IP industrial PLCs, CNC controllers, and thermal printers never send DHCP, so DAI and IPSG (`ip verify source`) drop their traffic by default. Adding `ip source binding <mac> vlan <v> <ip> interface <intf>` injects a permanent static entry into the Snooping Binding Table—satisfying **both DAI and IPSG**! Alternatively, an `arp access-list` attached via `ip arp inspection filter <acl> vlan <v>` permits static ARP for DAI only, while adding the `static` keyword to that filter dangerously tells DAI to ignore ALL dynamic DHCP bindings on the entire VLAN.'
        },
        {
          term: 'IP Source Guard (IPSG) TCAM Footprint & Port-Security Mode',
          detail:
            'Enabling `ip verify source` programs hardware PACLs on UADP ASICs filtering ingress source IP per port; adding `port-security` (`ip verify source port-security`) enforces both source IP and source MAC (`DHCP Option 82` or static binding + Port-Security MAC) at the expense of additional Security ACL TCAM entries on dense access stacks.'
        }
      ],
      architectureDetails: [
        'Option 82 Design Decision Across L2/L3 Boundaries: In pure L2 access + distribution SVI campuses, decide upfront whether Option 82 Circuit-ID telemetry is consumed by Infoblox/ISE/DHCP servers. If not required, configure `no ip dhcp snooping information option` globally on all L2 access switches so upstream relays never discard `giaddr=0.0.0.0` Discovers; if Option 82 IS required for port-level IP accountability, enable `ip dhcp relay information trusted` on the distribution L3 SVIs (and verify relay-agent compatibility on the DHCP server).',
        'Preconditions & Platform Limits: Before enforcing `ip arp inspection vlan` or `ip verify source` on a manufacturing cell, inventory 100% of static-IP devices (`show ip arp`, `show mac address-table`) and wait at least one full DHCP lease renewal cycle (or pre-seed `flash:dhcp_snooping.db` + static `ip source binding` entries). Catalyst 9300 UADP Security ACL TCAM scales finite dynamic IPSG host bindings—monitor `show platform hardware fed switch active fwd-asic resource tcam utilization` when combining IPSG with large DACLs or TrustSec SGACLs.',
        'Operational Risk Warning: Applying `ip arp inspection filter <acl> vlan <id> static` tells IOS-XE to bypass the DHCP Snooping binding table completely and drop EVERY host not listed in `<acl>`, instantly blackholing all dynamic DHCP endpoints on that VLAN! Likewise, setting `ip arp inspection trust` on an entire multi-device PLC cell port disables ARP anti-spoofing for that jack—instead keep `trust` strictly on inter-switch trunks and whitelist individual static endpoints with `ip source binding` or non-`static` `arp access-list` rules.',
        'Deterministic Rollback: Export pre-change `show ip dhcp snooping binding` and config baseline (`copy running-config flash:pre-fhs.cfg`). If production PLCs or clients fail ARP/IP forwarding after cutover, remove enforcement in reverse dependency order (`no ip verify source` on affected ports, then `no ip arp inspection vlan <id>`, recovering any `arp-inspection` err-disabled interfaces via `shutdown` / `no shutdown`), and restore dynamic DHCP discovery first before re-introducing static bindings.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 DHCP Snooping, DAI, IPSG & Static PLC Exception Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. DHCP Snooping & Persistent Binding DB ===
ip dhcp snooping
ip dhcp snooping vlan 20,40
no ip dhcp snooping information option
ip dhcp snooping database flash:dhcp_snooping.db
ip dhcp snooping database write-delay 60
!
! === 2. Dynamic ARP Inspection + Header Validation + Static PLC ARP ACL ===
ip arp inspection vlan 20,40
ip arp inspection validate src-mac dst-mac ip
!
arp access-list PLC_STATIC_ARP_V40
 permit ip host 10.40.20.11 mac host 001b.1b20.0011
 permit ip host 10.40.20.12 mac host 001b.1b20.0012
!
! IMPORTANT: Omit 'static' keyword so DHCP-snooped hosts remain valid!
ip arp inspection filter PLC_STATIC_ARP_V40 vlan 40
!
! === 3. Static Source Binding (Satisfies BOTH DAI and IPSG for Static PLCs) ===
ip source binding 001b.1b20.0011 vlan 40 10.40.20.11 interface GigabitEthernet1/0/12
ip source binding 001b.1b20.0012 vlan 40 10.40.20.12 interface GigabitEthernet1/0/13
!
! === 4. Trusted Uplink vs Protected PLC & Laptop Ports ===
interface Port-channel1
 description UPLINK-TO-DISTRIBUTION
 switchport mode trunk
 ip dhcp snooping trust
 ip arp inspection trust
!
interface GigabitEthernet1/0/12
 description STATIC-PLC-CELL-01
 switchport access vlan 40
 switchport mode access
 ip verify source
 ip arp inspection limit rate 30 burst interval 1
!
interface GigabitEthernet1/0/20
 description ENGINEERING-DHCP-LAPTOP
 switchport access vlan 20
 switchport mode access
 switchport port-security
 ip verify source port-security
 ip arp inspection limit rate 25 burst interval 1`
        },
        {
          title: 'FHS Binding Table, DAI Drop Counters, IPSG & TCAM Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show ip dhcp snooping
show ip dhcp snooping binding
show ip dhcp snooping statistics
show ip arp inspection vlan 20,40
show ip arp inspection statistics vlan 40
show ip verify source
show interfaces status err-disabled
show platform hardware fed switch active fwd-asic resource tcam utilization`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show ip dhcp snooping binding` displays dynamic DHCP leases on VLAN `20` alongside static `ip source binding` entries (`10.40.20.11`, `10.40.20.12`) on VLAN `40`; `show ip verify source` shows `ip-mac` filter mode `active` on `Gi1/0/12` and `Gi1/0/20`; `show ip arp inspection statistics vlan 40` reports zero `ACL Drops` or `DHCP Drops`.',
      comparisonTable: {
        title: 'Static-IP PLC Exception Methods Under DAI & IPSG (IOS-XE 17.15)',
        headers: ['Method', 'Satisfies DAI?', 'Satisfies IPSG?', 'DHCP Clients on Same VLAN', 'Operational Tradeoff'],
        rows: [
          ['`ip source binding <mac> vlan <v> <ip> intf`', 'Yes (populates Snooping DB)', 'Yes (programs IPSG PACL)', 'Unaffected (coexists cleanly)', 'Must update config if PLC swaps physical switchport'],
          ['`arp access-list` + `ip arp inspection filter <acl> vlan <v>`', 'Yes (checks DB then ACL)', 'No (IPSG ignores ARP ACLs)', 'Unaffected (DB checked first)', 'Useless if `ip verify source` is also enforced on the port'],
          ['`ip arp inspection filter <acl> vlan <v> static`', 'Yes (ACL ONLY)', 'No', 'DROPPED (bypasses Snooping DB!)', 'High-risk trap: breaks all dynamic DHCP hosts in VLAN'],
          ['`ip arp inspection trust` on edge port', 'Bypasses DAI entirely', 'No', 'Unaffected', 'Eliminates ARP spoofing protection on that edge jack']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'After enabling DHCP Snooping on a branch Catalyst 9300 stack with trunk uplinks already trusted, DHCP clients send Discovers that reach the L3 distribution SVI yet the relay drops them before forwarding',
          causes: [
            'Default `ip dhcp snooping information option` on the L2 access switch inserted DHCP Option 82 while `giaddr` remained `0.0.0.0`, triggering RFC 3046 rejection at the upstream L3 relay SVI.',
            'The upstream distribution switch lacks `ip dhcp relay information trusted` globally or per SVI (`ip dhcp relay information trust-all`).'
          ],
          resolution: [
            'Run `show ip dhcp snooping` to confirm Option 82 insertion state and verify `show ip dhcp snooping statistics` on both access and distribution switches.',
            'Either configure `no ip dhcp snooping information option` on the L2 access switch (if Option 82 tracking is unused) or add `ip dhcp relay information trusted` on the upstream L3 SVI.'
          ]
        },
        {
          symptom:
            'A static-IP industrial vision camera passes packets immediately after disabling IPSG, yet drops both ARP and IP traffic whenever ip verify source and DAI are enabled on Gi1/0/14',
          causes: [
            'The engineer only created an `arp access-list` (which satisfies DAI, not IPSG) and omitted `ip source binding` or an explicit DHCP reservation.',
            'The static `ip source binding` entry specifies the wrong interface (`Gi1/0/13` instead of `Gi1/0/14`) or omitted `port-security` MAC matching.'
          ],
          resolution: [
            'Run `show ip verify source interface Gi1/0/14` and `show ip dhcp snooping binding interface Gi1/0/14` to check whether a valid binding exists.',
            'Add `ip source binding <camera-mac> vlan <vlan> <camera-ip> interface Gi1/0/14` (or convert the camera to a MAC-pinned DHCP reservation) and verify `show ip arp inspection statistics` stops incrementing drops.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why does enabling `ip dhcp snooping` on a Catalyst 9300 access switch immediately break DHCP leases on an isolated VLAN even though the upstream distribution uplink is configured with `ip dhcp snooping trust`?',
          a: 'On IOS-XE, `ip dhcp snooping information option` is enabled by default. The L2 access switch injects DHCP Option 82 into client Discovers while `giaddr` is still `0.0.0.0`. When that Discover hits the upstream L3 SVI acting as DHCP relay (`ip helper-address`), Cisco IOS-XE rejects packets containing Option 82 with `giaddr = 0.0.0.0` by default unless `ip dhcp relay information trusted` is configured on the relay or `no ip dhcp snooping information option` is configured on the L2 access switch.',
          difficulty: 'Principal'
        },
        {
          q: 'An engineer adds `ip arp inspection filter PLC_ARP_ACL vlan 40 static` to whitelist three static-IP Siemens PLCs, and all 40 DHCP engineering laptops on VLAN 40 immediately lose ARP resolution. Why?',
          a: 'Appending the `static` keyword to `ip arp inspection filter` instructs DAI to skip the DHCP Snooping binding database completely and evaluate ONLY the static ARP ACL on VLAN 40. Because the 40 DHCP laptops are absent from `PLC_ARP_ACL`, DAI drops every laptop ARP packet. Omitting `static` lets DAI consult the Snooping binding database first and fall back to the ARP ACL only for non-DHCP static hosts.',
          difficulty: 'Principal'
        },
        {
          q: 'How does `ip source binding` differ operationally from an `arp access-list` when both Dynamic ARP Inspection and IP Source Guard (`ip verify source`) are enforced on a manufacturing cell?',
          a: 'An `arp access-list` validates Layer 2 ARP packets for DAI only—it does NOT program the hardware PACL used by IP Source Guard (`ip verify source`), so IPSG continues dropping all IP packets from a static-IP PLC. By contrast, `ip source binding <mac> vlan <v> <ip> interface <intf>` populates the Snooping Binding Table directly, satisfying BOTH DAI ARP validation and IPSG hardware IP/MAC filtering simultaneously.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do non-throttled ARP bursts on an untrusted Catalyst 9300 port trigger `err-disabled` (`arp-inspection`) at just 15 packets per second, and how do you size the threshold safely for industrial controllers?',
          a: 'Cisco DAI enforces a default rate limit of 15 ARP packets per second (`burst interval 1`) on every untrusted interface to protect the switch CPU from ARP punting DoS floods. An uplink trunk missing `ip arp inspection trust`, or a hypervisor/industrial gateway scanning multiple PLCs, easily exceeds 15 pps and gets err-disabled. Always trust inter-switch uplinks, measure peak legitimate ARP rates on OT gateway ports, and tune `ip arp inspection limit rate <pps> burst interval <sec>` (e.g., 30–50 pps) paired with controlled `errdisable recovery cause arp-inspection`.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Harden DHCP Snooping Option 82, DAI & IPSG with Static PLC Exceptions',
        objectives: [
          'Resolve the Option 82 `giaddr=0.0.0.0` relay drop cleanly between an L2 access switch and an L3 distribution SVI.',
          'Configure DAI + IPSG on VLAN 40 with a static `ip source binding` exception for a non-DHCP PLC alongside dynamic DHCP laptops.'
        ],
        steps: [
          'Enable `ip dhcp snooping` on VLANs 20 and 40 with `ip dhcp snooping trust` on the uplink and test DHCP failure when Option 82 is active without relay trust.',
          'Configure `no ip dhcp snooping information option` (or `ip dhcp relay information trusted` at the L3 relay) and verify DHCP leases populate `show ip dhcp snooping binding`.',
          'Enable `ip arp inspection vlan 20,40` with `validate src-mac dst-mac ip` and `ip verify source` on edge ports; observe the static-IP test PLC drop.',
          'Add `ip source binding <mac> vlan 40 <ip> interface <intf>` and verify both ARP resolution and IP data flow succeed without disabling DAI/IPSG for dynamic ports.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Dynamic ARP Inspection (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_dynamic_arp_inspection.html'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — IP Source Guard (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ip_source_guard.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 3. c9k-sec-portsec-storm-macflap
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subL2SecOT,
    {
      id: 'c9k-sec-portsec-storm-macflap',
      title: 'Port-Security, Unknown Unicast Flooding, Storm Control & MAC Flap Remediation',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Tune Port-Security for dual-MAC VoIP/docking-station desks without self-inflicted outages, bound broadcast/multicast micro-storms via hysteresis thresholds, mitigate unknown unicast flooding, and isolate `%SW_MATM-4-MACFLAP_NOTIF` loops.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Port-Security', 'Storm-Control', 'MAC Flap', 'Unknown Unicast'],
      overview:
        'Edge Layer 2 anomalies frequently cascade into campus-wide slowness before anyone notices a single down port. Aggressive `port-security` without inactivity aging locks out shared hot-desks whenever a second laptop plugs behind an IP phone; overly tight `storm-control` shuts down valid multicast/VDI traffic; and asymmetric routing or mismatched CAM/ARP timers trigger constant unknown unicast flooding across entire trunks. Meanwhile, `%SW_MATM-4-MACFLAP_NOTIF` alarms point either to an unmanaged desk switch loop or to misconfigured dual-NIC server teaming.',
      keyConcepts: [
        {
          term: 'Port-Security Dynamic vs Sticky vs Static & Dual-MAC VoIP/PC Limits',
          detail:
            'On desks chaining a PC behind a Cisco IP phone (`switchport voice vlan 110`), a single port sees at least 2–3 MACs simultaneously (Phone data/voice MACs + Laptop MAC + USB-C dock MAC). Configure `switchport port-security maximum 3`, optional per-VLAN caps (`maximum 2 vlan access` and `maximum 1 vlan voice`), and `aging time 60` + `aging type inactivity` so swapped docking stations age out cleanly instead of saturating permanent `sticky` entries.'
        },
        {
          term: 'Violation Modes: `shutdown` vs `restrict` vs `protect`',
          detail:
            '`shutdown` (default) immediately err-disables the port—halting both the IP phone and workstation until cleared or auto-recovered (`errdisable recovery cause psecure-violation`). `restrict` drops unauthorized source MAC frames while keeping legitimate learned MACs (such as the IP phone!) online AND generates SNMP/Syslog traps + violation counters. `protect` drops silently with zero logging or counters, blinding SOC and NOC visibility.'
        },
        {
          term: 'Storm-Control Rising/Falling Hysteresis & Action Governance',
          detail:
            '`storm-control broadcast level 10.00 5.00` (percentage of port rate, or deterministic `bps` / `pps`) activates hardware suppression once broadcast ingress hits `10%` and resumes normal forwarding only after dropping below `5%`. Always pair with `storm-control action trap` first on sensitive production uplinks or IoT ports, reserving `storm-control action shutdown` strictly for untrusted guest/conference jacks.'
        },
        {
          term: 'Unknown Unicast Flooding (`switchport block unicast` & CAM/ARP Timer Skew)',
          detail:
            'When a switch receives a unicast frame whose destination MAC is missing from its CAM table (default 300-second aging) while the distribution router ARP table still caches the IP (default 4-hour / 14,400-second timeout), the switch floods every packet out ALL ports in that VLAN—mirroring a broadcast storm! Mitigation includes tuning ARP vs MAC aging alignment (or enabling `mac address-table aging-time`), applying `switchport block unicast` on edge-only ports that never require unknown flooding, and fixing asymmetric routing paths.'
        },
        {
          term: 'Triage of `%SW_MATM-4-MACFLAP_NOTIF` Alarms',
          detail:
            'MAC flapping occurs when the exact same source MAC arrives rapidly across two distinct interfaces (`Gi1/0/18` and `Po1`). Distinguish three root causes: (1) an unmanaged 5-port desktop mini-switch looped back into two wall jacks, (2) a dual-homed server running `balance-rr` / non-LACP active-active NIC teaming across independent ports, or (3) a hypervisor bridge/VM MAC migrating back and forth across uncoordinated uplinks.'
        }
      ],
      architectureDetails: [
        'Port-Security & Docking-Station Ergonomics: Modern laptops with USB-C/Thunderbolt docks expose burned-in dock MACs alongside Wi-Fi/PXE or virtual adapter MACs, while Cisco IP phones register on both the voice VLAN and temporarily on the access VLAN via CDP/LLDP. Setting `maximum 1` or `sticky` without `aging` guarantees Monday morning lockout calls across hot-desking floors. Using dynamic learning with `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), `aging time 60`, `aging type inactivity`, and `violation restrict` stops unauthorized hubs while preserving VoIP 911 availability.',
        'Preconditions & Platform Limits: Never enable `switchport port-security` on trunk uplinks, EtherChannel member ports (`Po1`), SPAN destinations, or 802.1X multi-host hubs with dozens of behind-port endpoints without sizing `maximum` appropriately; Catalyst 9300 enforces `storm-control` hardware thresholds per ASIC slice in discrete percentage/pps buckets (`show storm-control` reveals rounded hardware-programmed thresholds). `switchport block unicast` blocks unknown unicast flooding egressing toward an access port—never apply it on inter-switch trunks or ports hosting silent servers that expect initial ARP/unicast reachability without prior upstream learning.',
        'Operational Risk Warning: Combining `storm-control unicast` at an overly aggressive threshold (e.g., `level 10.00`) on a 1G access port serving a multicast/VDI workstation or backup receiver can drop legitimate TCP traffic during temporary CAM misses or high-throughput bursts, while `storm-control action shutdown` on an unlabelled conference port can disable an entire dais. Likewise, clearing a MAC flap storm by disabling STP instead of finding the physical loop turns a localized flap into a campus-wide broadcast meltdown.',
        'Deterministic Rollback: Record baseline `show port-security` and `show storm-control` settings before mass access-port hardening (`copy running-config flash:pre-portsec.cfg`). If hot-desking ports lock out valid users, switch `violation shutdown` to `violation restrict` (or raise `maximum` / enable `aging type inactivity`), recover err-disabled interfaces (`errdisable recovery cause psecure-violation`), and if `switchport block unicast` breaks silent IoT sensors, remove `no switchport block unicast` immediately per interface.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 VoIP/PC Port-Security, Storm-Control & Unknown Unicast Protection',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === 1. Global Err-Disable Recovery Guardrails ===
errdisable recovery cause psecure-violation
errdisable recovery cause storm-control
errdisable recovery interval 300
!
! === 2. VoIP + Hot-Desk Laptop Port-Security with Inactivity Aging ===
interface range GigabitEthernet1/0/1 - 24
 description CORP-DESK-VOIP-PC
 switchport access vlan 20
 switchport voice vlan 110
 switchport mode access
 switchport port-security
 switchport port-security maximum 3
 switchport port-security maximum 2 vlan access
 switchport port-security maximum 1 vlan voice
 switchport port-security aging time 60
 switchport port-security aging type inactivity
 switchport port-security violation restrict
!
! === 3. Storm Control with Hysteresis & Unknown Unicast Flood Containment ===
 storm-control broadcast level 10.00 5.00
 storm-control multicast level 15.00 7.50
 storm-control action trap
 switchport block unicast
 switchport block multicast`
        },
        {
          title: 'Port-Security, Storm-Control, Unknown Unicast & MAC Flap Triage',
          platform: 'Cisco IOS-XE 17.15',
          code: `show port-security
show port-security interface GigabitEthernet1/0/22
show port-security address
show storm-control broadcast
show storm-control multicast
show mac address-table notification mac-move
show mac address-table address 0050.56ab.1234
show logging | include MACFLAP|PORT_SECURITY|STORM_CONTROL`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show port-security interface Gi1/0/22` confirms `Port Status: Secure-up`, `Violation Mode: Restrict`, `Maximum MAC Addresses: 3`, `Aging Time: 60 mins`, `Aging Type: Inactivity`; `show storm-control broadcast` shows `Filter State: Forwarding` with `Upper: 10.00%` / `Lower: 5.00%`; `show mac address-table notification mac-move` identifies exact flapping MAC, VLAN, and competing ports.',
      comparisonTable: {
        title: 'Port-Security Violation Modes & Storm-Control Actions',
        headers: ['Control / Mode', 'Traffic Impact on Violation', 'Syslog / SNMP Trap', 'Recommended Campus Use Case'],
        rows: [
          ['Port-Security `shutdown`', 'Drops all traffic (`err-disabled`) incl. IP Phone', 'Yes (Immediate trap)', 'Unattended wall jacks in public lobbies'],
          ['Port-Security `restrict`', 'Drops offending MAC only; valid Phone/PC stays up', 'Yes (Rate-limited trap + counter)', 'Enterprise VoIP + hot-desking workspaces'],
          ['Port-Security `protect`', 'Drops offending MAC silently', 'No (Zero visibility)', 'Avoid in production; blinds SOC/NOC alerting'],
          ['Storm-Control `action trap`', 'Throttles traffic above rising level until < falling', 'Yes (SNMP/Syslog alert)', 'Uplinks, IoT cells, and critical AP ports'],
          ['Storm-Control `action shutdown`', 'Err-disables port completely on threshold breach', 'Yes', 'Untrusted conference/guest Ethernet ports']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Users plugging a new laptop into a Cisco IP Phone PC port lose both voice and data immediately while show port-security reports Security Violation Count rising on Gi1/0/22',
          causes: [
            'The port uses `switchport port-security maximum 1` (or `maximum 2` with sticky MACs still occupied by the previous user’s docked laptop) paired with `violation shutdown`.',
            'Permanent `sticky` entries lacked `aging time` / `aging type inactivity`, exhausting the MAC slot limit on hot-desks.'
          ],
          resolution: [
            'Run `show port-security interface Gi1/0/22` and `show port-security address interface Gi1/0/22` to inspect occupied MAC slots vs `Maximum MAC Addresses`.',
            'Clear stale entries (`clear port-security sticky interface Gi1/0/22`), raise `maximum 3` (`maximum 2 vlan access`, `maximum 1 vlan voice`), add `aging time 60` + `aging type inactivity`, and transition to `violation restrict`.'
          ]
        },
        {
          symptom:
            'Catalyst 9300 logs %SW_MATM-4-MACFLAP_NOTIF rapidly between Gi1/0/18 and trunk Po1 every 2 seconds while STP topology change counts remain flat',
          causes: [
            'A dual-NIC server or ESXi host plugged into `Gi1/0/18` and another access switch upstream of `Po1` is running active-active NIC teaming (`balance-rr` / `ALB`) without LACP/EtherChannel, sourcing the same MAC from two distinct switchports.',
            'An unmanaged mini-switch or wireless bridge connected to `Gi1/0/18` loops client frames back via another closet wall jack while filtering STP BPDUs.'
          ],
          resolution: [
            'Run `show mac address-table notification mac-move` and `show logging | include MACFLAP` to capture the exact flapping MAC OUI and source ports.',
            'Inspect CDP/LLDP (`show lldp neighbors`) and shut down `Gi1/0/18` briefly to isolate whether the MAC belongs to a multi-homed host NIC (fix by configuring LACP active-active or active-standby teaming) or a rogue desk hub (enable BPDU Guard + Port-Security).'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do campus architects frequently choose `switchport port-security violation restrict` instead of `shutdown` on conference-room and VoIP desk ports, and why is `protect` discouraged?',
          a: 'With `violation shutdown`, plugging a second unauthorized device behind an IP phone immediately err-disables the entire interface—killing the active VoIP/911 phone call and requiring help-desk port recovery. `restrict` drops frames from only the unauthorized excess MAC while keeping the already-authorized phone and laptop online, and generates syslog/SNMP violation alerts; `protect` drops silently without incrementing violation counters or firing alerts, hiding rogue hub attempts from security monitoring.',
          difficulty: 'Senior'
        },
        {
          q: 'When configuring `switchport port-security` on a port serving an IP Phone (VLAN 110) plus a docked laptop (VLAN 10) that swaps laptops twice daily, why does `sticky` without `aging` cause Monday morning support tickets?',
          a: 'Sticky MAC learning converts dynamically learned MACs into permanent configuration entries that never expire by default (`Aging Time: 0 mins`). Once two different hot-desking laptops and an IP phone occupy the `maximum 3` table slots, the fourth legitimate laptop arriving later triggers an immediate security violation. Replacing `sticky` with dynamic learning plus `aging time 60` and `aging type inactivity` (or enabling `aging static` if sticky is mandated) frees unused dock MACs automatically.',
          difficulty: 'Senior'
        },
        {
          q: 'How do `storm-control` rising/falling hysteresis thresholds (`level 10.00 5.00`) work with `action shutdown` vs `action trap`, and why can setting `storm-control unicast` break asymmetric or cold-cache workloads?',
          a: 'Broadcast/multicast traffic forwards normally until ingress exceeds the rising threshold (`10.00%`), at which point the ASIC drops excess storm packets (and fires traps or err-disables if `action shutdown` is set) until ingress subsides below the falling threshold (`5.00%`)—preventing rapid oscillation. Applying `storm-control unicast` throttles ALL unicast traffic (or unknown/known unicast depending on platform) during large backups or temporary CAM-table misses, risking application throughput stalls rather than isolating true L2 broadcast storms.',
          difficulty: 'Principal'
        },
        {
          q: 'When `%SW_MATM-4-MACFLAP_NOTIF` alerts between `Gi1/0/5` and `Po1` on a Catalyst 9300, how do you distinguish an unmanaged mini-switch loop from an improperly teamed dual-NIC server?',
          a: 'Check `show mac address-table notification mac-move`: a server NIC teaming bug (`balance-rr` or switch-independent mode across two separate switches) causes ONLY that single server OUI MAC to oscillate between `Gi1/0/5` and `Po1` with normal utilization and zero STP TCN growth. Conversely, an unmanaged mini-switch loop typically causes dozens of distinct client/router MACs to flap simultaneously alongside skyrocketing broadcast counters, high CPU punt queues, and STP topology changes.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Tune Dual-MAC Port-Security, Storm-Control Hysteresis & MAC Flap Diagnostics',
        objectives: [
          'Validate VoIP + dual-MAC laptop operation with `violation restrict` and `aging type inactivity`.',
          'Trigger and trace a simulated MAC flap event via `show mac address-table notification mac-move`.'
        ],
        steps: [
          'Configure `Gi1/0/10` with access VLAN 20, voice VLAN 110, `port-security maximum 3`, `aging time 60`, `aging type inactivity`, and `violation restrict`.',
          'Connect a voice phone + primary laptop, verify `show port-security address` shows authorized entries, then introduce a third rogue MAC and confirm voice/primary traffic continues while `Security Violation Count` increments.',
          'Enable `mac address-table notification mac-move` globally and simulate the same source MAC alternating between two access ports; inspect `show logging` and `show mac address-table notification mac-move`.',
          'Verify `storm-control broadcast level 10.00 5.00` with `action trap` rounds cleanly to UADP hardware intervals in `show storm-control broadcast`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Configuring Port Security (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/port_security.html'
        },
        {
          label: 'Cisco Catalyst 9300 Security Configuration Guide — Port-Based Traffic Control / Storm Control (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_port_based_traffic_control.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — Troubleshooting Layer 2 (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/troubleshooting_for_layer_2.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 4. c9k-phy-l1-vs-buffer-triage
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subL2SecOT,
    {
      id: 'c9k-phy-l1-vs-buffer-triage',
      title: 'Isolating Layer 1 Cabling Errors from ASIC Queue Buffer Drops',
      level: 'Principal',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Differentiate Layer 1 physical degradation (CRC, Align-Err, Runts, Late-Collisions, Symbol-Err) from legitimate microburst/QoS ASIC buffer saturation (`output drops`, `NoBuffer`, FED queue drops) before wasting outages replacing healthy cables or optics.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Layer 1', 'CRC Errors', 'QoS Drops', 'UADP Buffer', 'Triage'],
      overview:
        'One of the costliest troubleshooting blunders in campus and data center operations is conflating Layer 1 physical corruption with ASIC egress queue buffer drops. Teams repeatedly replace pristine SFP+ transceivers and OM4 patch cords when a `25G -> 1G` speed step-down or elephant storage backup saturates egress switch buffers (`TotalOutputDrops`). Conversely, adjusting QoS WRED/queue limits never cures `CRC`, `Align-Err`, `Symbol-Err`, or `Late-Collisions` driven by dirty fiber ferrules, EMI, duplex mismatch, or aging lasers.',
      keyConcepts: [
        {
          term: 'Physical L1 Error Taxonomy (`CRC`, `Align-Err`, `Runts`, `Giants`, `Late-Collisions`)',
          detail:
            '`CRC` (FCS checksum failure on >=64B frames) signals electrical noise, dirty fiber end-faces, attenuation, or failing laser diodes. `Align-Err` indicates frames not ending on an 8-bit octet boundary paired with bad FCS (usually half-duplex collisions or clock slip). `Runts` (<64B + bad FCS) and `Late-Collisions` (>512 bit times into frame) almost always point to a half/full duplex mismatch or exceeding 100m copper limits; `Giants` exceed interface MTU without jumbo support.'
        },
        {
          term: 'ASIC Egress Buffer Drops (`output drops`, `OutDiscards`, FED Queue Stats)',
          detail:
            'When an otherwise clean interface (`0 CRC`, `0 Input Errors`) drops packets at egress (`TotalOutputDrops`), the UADP ASIC received valid Ethernet frames cleanly at ingress and discarded them purely because the egress port queue or shared packet buffer pool ran out of depth during a microburst or fan-in oversubscription (e.g., multiple 10G sources converging onto one 1G branch uplink).'
        },
        {
          term: 'Input vs Output Directionality Forensic Boundary',
          detail:
            'Ingress `CRC` / `Rcv-Err` / `Symbol-Err` faults originate **upstream** of the local port (far-end transmitter, patch cord, wall jack, or local Rx photodiode). Egress `output drops` originate **at or downstream** of the local switch egress queue (queue congestion, missing QoS shaping, or paused/slow receiver)—never from a dirty patch cable on that egress port.'
        },
        {
          term: 'Catalyst 9300 UADP Hardware Queue Inspection (`show platform hardware fed`)',
          detail:
            'Standard `show interfaces` aggregates egress drops into a single `TotalOutputDrops` counter. Running `show platform hardware fed switch active qos queue stats interface <intf>` reveals per-queue (`Queue 0..7`) enqueue/drop counters and distinguishes strict-priority voice drops from Best-Effort/Scavenger tail-drops or shared global buffer pool exhaustion.'
        },
        {
          term: 'Stomped CRC / Cut-Through Forwarding Caveat Across Switches',
          detail:
            'On cut-through data center switches (e.g., Nexus), an upstream port receiving a corrupted frame may forward it with an intentionally inverted ("stomped") FCS so downstream Catalyst switches count `CRC` errors even though the downstream fiber link itself is clean. Always inspect counters across every hop along the path from source port to destination!'
        }
      ],
      architectureDetails: [
        'Counter Delta Discipline Over Cumulative Totals: Never diagnose from raw lifetime interface counters that may reflect an unplugged cable from two years ago! Clear counters safely on a diagnostic baseline (`clear counters <intf>`—note this resets only CLI relative counters, not SNMP `ifInErrors`/`ifOutDiscards` OIDs) or take two timed snapshots 30–60 seconds apart to measure exact errors/sec vs drops/sec during active application load.',
        'Preconditions & Platform Limits: Catalyst 9300 UADP 2.0/3.0 ASICs dynamically share egress packet buffer memory across ports on the same ASIC core (`~16–32 MB` per ASIC slice depending on model). While `qos queue-softmax-multiplier` (e.g., increasing buffer allocation from default 100% up to 1200% on C9300) expands burst absorption for speed step-downs (`10G -> 1G`), physical buffer memory is finite—giving one queue 1200% headroom shrinks shared buffer availability for neighboring ports on that UADP ASIC.',
        'Operational Risk Warning: Running `clear counters` without recording pre-existing SNMP/DOM baselines destroys short-term visual delta cues for peer teams, while blindly enabling IEEE 802.3x Ethernet Flow Control (`flowcontrol receive/send on`) to hide `output drops` propagates head-of-line blocking back upstream into core trunks—stalling unrelated healthy VLANs and servers across the entire closet.',
        'Deterministic Rollback: Keep all physical troubleshooting steps read-only (`show interfaces`, `show platform hardware fed`, `show interfaces transceiver detail`) until an approved change window. If increasing `queue-softmax-multiplier` inside a QoS policy-map worsens drops on adjacent ports, revert `queue-buffers ratio` / `queue-softmax-multiplier` to the saved baseline (`configure replace flash:pre-qos-triage.cfg` or `no service-policy output <policy>`).'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 L1 Error vs ASIC Buffer Drop Forensic Command Suite',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === Step 1: Isolate L1 Ingress Faults vs Egress Queue Drops ===
show interfaces GigabitEthernet1/0/8 | include line protocol|Duplex|input errors|CRC|output drops|drops
show interfaces counters errors
!
! === Step 2: Inspect Per-Queue ASIC Drops & Buffer Pool Saturation ===
show platform hardware fed switch active qos queue stats interface GigabitEthernet1/0/8
show platform hardware fed switch active qos buffer-stats
show policy-map interface GigabitEthernet1/0/8
!
! === Step 3: Cross-Check Physical Optical & Copper Media Health ===
show interfaces TenGigabitEthernet1/1/1 transceiver detail
show cable-diagnostics tdr interface GigabitEthernet1/0/8`
        },
        {
          title: 'Controlled Softmax Buffer Tuning for 10G-to-1G Microburst Mitigation',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300)',
          code: `! === Increase Egress Queue Buffer Elasticity on Speed Step-Down Port ===
policy-map EG_MICROBURST_1G
 class class-default
  queue-buffers ratio 100
  queue-limit dscp cs0 percent 100
!
interface GigabitEthernet1/0/8
 description 1G-BRANCH-ROUTER-DOWNLINK
 service-policy output EG_MICROBURST_1G
!
! Global UADP Softmax Multiplier (Test Carefully; 100 is default, max 1200)
! qos queue-softmax-multiplier 400`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces counters errors` displays `0` Align-Err, `0` FCS-Err, `0` Rcv-Err, and `0` Late-Col on healthy physical links, while `show platform hardware fed switch active qos queue stats interface Gi1/0/8` isolates packet discards explicitly to `Queue 2 Enqueue-Drops / Tail-Drops` during `10G->1G` microbursts.',
      comparisonTable: {
        title: 'L1 Physical Faults vs ASIC Buffer Congestion Diagnostic Matrix',
        headers: ['Counter / Telemetry Signal', 'Root Layer', 'Typical Root Cause', 'Corrective Action'],
        rows: [
          ['`CRC` + `Rcv-Err` rising; `0 output drops`', 'Layer 1 (Physical)', 'Dirty fiber connector, bent patch cord, aging SFP laser, EMI', 'Clean fiber with One-Click cleaner, replace patch/SFP, inspect DOM Rx/Tx'],
          ['`Late-Collisions` + `Align-Err` + `CRC`', 'Layer 1 / L2 Duplex', 'Half/full duplex mismatch (one side hardcoded, other auto) or >100m copper', 'Force both ends to `speed auto` + `duplex auto` (or match manual)'],
          ['`0 CRC` + `0 Input Errors`; `TotalOutputDrops` rising', 'ASIC Queue (L2/QoS)', 'Microbursts, `10G->1G` fan-in oversubscription, QoS tail-drop', 'Do NOT swap cables; verify QoS shaping/queues/ECMP/softmax buffers'],
          ['`Giants` rising on trunk', 'L2 MTU Mismatch', 'QinQ/VXLAN/Jumbo frames hitting 1500B port MTU', 'Raise `system mtu` to >= required overhead + reload chassis']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A 1Gbps medical imaging workstation on Gi1/0/8 experiences slow DICOM uploads while show interfaces shows 4500 Late-Collisions and 1200 CRC errors with duplex set manually on the host',
          causes: [
            'The workstation NIC was hardcoded to `1000/Full` (or `100/Full`) while the Catalyst 9300 port remained at `auto`/`auto`; parallel autonegotiation fell back to half-duplex on the switch, triggering collisions beyond 512 bit times (`Late-Collisions`) whenever both transmit simultaneously.',
            'Exceeding the 100-meter Cat5e/Cat6 propagation delay window can also cause genuine late collisions.'
          ],
          resolution: [
            'Run `show interfaces Gi1/0/8 status` and `show interfaces Gi1/0/8` to verify mismatched `Half-duplex` vs `Full-duplex` negotiation.',
            'Configure both the workstation OS NIC and the Catalyst port to `speed auto` + `duplex auto` (mandatory for Gigabit Ethernet IEEE 802.3ab), clear counters, and verify zero incremental `Late-Collisions` or `CRC`.'
          ]
        },
        {
          symptom:
            'Storage backup traffic between a 25G server and 1G branch router experiences severe TCP retransmissions during burst transfers while CRC, Align-Err, and optical DOM alarms remain zero',
          causes: [
            'Speed step-down (`25G -> 1G`) creates 25:1 instantaneous microbursts that overflow the UADP egress queue buffer on the 1G interface even though 5-minute SNMP average utilization reads <40%.',
            'Default `queue-softmax-multiplier 100` limits single-queue burst elasticity on the shared ASIC pool.'
          ],
          resolution: [
            'Inspect `show platform hardware fed switch active qos queue stats interface <1G-port>` over two 10-second intervals during backups to confirm `Tail-Drop` / `Buffer-Drop` increments in the Best-Effort queue.',
            'Tune `qos queue-softmax-multiplier` (e.g., `400` in test staging) or shape TCP backup traffic / upgrade the bottleneck link from 1G to 10G/mGig—never replace clean fiber cables.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'On a Catalyst 9300, Gi1/0/1 shows 0 CRC and 0 Input Errors yet TotalOutputDrops climbs by thousands per minute while interface utilization graphs read 28%. Why is swapping the patch cord pointless?',
          a: 'Zero `CRC`, `Align-Err`, and `Input Errors` confirm that ingress frames arrived bit-accurate across the physical medium and passed L1/FCS validation. `TotalOutputDrops` occurs inside the switch UADP egress queuing engine when sub-millisecond microbursts (such as multi-port fan-in or 10G-to-1G speed mismatches) exceed the egress queue buffer depth—something 5-minute SNMP average polling completely hides. Swapping the egress patch cord never alters internal ASIC queue buffering.',
          difficulty: 'Principal'
        },
        {
          q: 'What exact physical-layer conditions differentiate Align-Err, Late-Collisions, and pure CRC errors in show interfaces counters errors on a 1G/10G port?',
          a: 'Pure `CRC` indicates the frame arrived on a clean 8-bit octet boundary yet failed the 32-bit FCS checksum (dirty fiber, low optical Rx power, failing laser, or cable attenuation/EMI). `Align-Err` indicates the bit stream ended mid-byte (non-integral octets) plus bad FCS—characteristic of half-duplex collisions or severe PHY clock mismatch. `Late-Collisions` occur exclusively in half-duplex CSMA/CD after the first 512 bit times (64 bytes), proving either a half/full duplex mismatch or a cable exceeding Ethernet slot-time length.',
          difficulty: 'Senior'
        },
        {
          q: 'A 10G server uplink logs both Rcv-Err and CRC climbing at the exact same rate on Switch A, while the server NIC reports zero tx_errors. Which physical components sit in the suspect boundary?',
          a: 'The server NIC sees zero `tx_errors` because frames leave the NIC MAC cleanly before encountering physical degradation downstream. The suspect boundary spans strictly the **server Tx transceiver laser**, the **fiber patch cord / structured horizontal trunk / patch-panel bulkheads**, and **Switch A’s local Rx photodiode/cage**. Cleaning connectors first and checking DOM Tx/Rx levels across both ends isolates dirty fiber vs failing optic in minutes.',
          difficulty: 'Senior'
        },
        {
          q: 'How do you prove on a Catalyst 9300 IOS-XE CLI whether egress packet loss came from a QoS class tail-drop (BE vs EF) or global UADP shared-pool buffer exhaustion?',
          a: 'Run `show platform hardware fed switch active qos queue stats interface <intf>` alongside `show policy-map interface <intf>`. Per-queue FED counters expose exactly which hardware queue (`0–7`) incremented `Enqueue-Drops` vs `WRED-Drops` (identifying e.g. Queue 2 BE vs Queue 0 priority EF), while `show platform hardware fed switch active qos buffer-stats` reveals whether the UADP ASIC global shared memory pool reached exhaustion across multiple ports simultaneously.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Separate L1 CRC/Duplex Faults from UADP Egress Microburst Drops',
        objectives: [
          'Reproduce and diagnose a duplex-mismatch `Late-Collisions` + `CRC` fault vs a clean-L1 `TotalOutputDrops` step-down fault.',
          'Correlate `show interfaces counters errors` with `show platform hardware fed switch active qos queue stats`.'
        ],
        steps: [
          'On a test 1G link, intentionally configure `duplex half` on one side and `duplex auto` on the peer; generate bidirectional traffic and observe `Late-Collisions`, `Align-Err`, and `CRC` climbing together.',
          'Restore `duplex auto` on both sides and confirm L1 errors stop incrementing completely.',
          'Next, drive simultaneous bursts from two 10G sources out of a single 1G egress port; verify `CRC` stays `0` while `TotalOutputDrops` and FED Queue stats climb.',
          'Apply a shaped QoS policy / adjust `queue-buffers ratio` and measure reduction in egress tail-drops.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Troubleshooting Hardware & Interfaces (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Checking Port Status & Connectivity (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        },
        {
          label: 'Cisco Catalyst 9300 QoS Configuration Guide — Troubleshooting QoS & Queue Drops (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg/troubleshooting_qos.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 5. c9k-sec-ot-industrial-switching
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subL2SecOT,
    {
      id: 'c9k-sec-ot-industrial-switching',
      title: 'Enterprise Manufacturing OT Switching: Catalyst IE3x00, REP Segments & PROFINET MRP Rings',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect harsh-environment factory floor switching using DIN-rail Catalyst IE3x00 platforms (-40C to +75C), compare Cisco REP segments vs IEC 62439-2 PROFINET MRP rings, isolate IT/OT STP boundaries, and schedule non-disruptive plant maintenance.',
      tags: ['IOS-XE 17.15', 'Catalyst IE3300', 'Catalyst IE3400', 'REP', 'MRP', 'PROFINET', 'OT Switching'],
      overview:
        'Manufacturing shop floors break every assumption of carpeted-office IT closets. Electrical cabinets lack HVAC (`-40C to +75C` ambient extremes), dual 24V/48V DC power feeds replace AC UPS stacks, and high-speed PROFINET IRT or EtherNet/IP CIP Motion loops drop entire assembly lines if Layer 2 recovery exceeds 50–200 ms. Cisco Catalyst IE3200/IE3300/IE3400 Rugged switches run full IOS-XE alongside industrial deterministic ring protocols—**Resilient Ethernet Protocol (REP)** and **Media Redundancy Protocol (MRP)**—requiring strict IT/OT L2 boundary isolation and shift-aligned change governance.',
      keyConcepts: [
        {
          term: 'Catalyst IE3x00 Hardware Envelope vs Enterprise Closet C9200/C9300',
          detail:
            'Catalyst IE3300/IE3400 Rugged DIN-rail switches are fanless, convection-cooled, IP30-rated units engineered for **-40°C to +75°C** ambient operation with redundant DC power inputs (`9.6–60 VDC`), dry-contact alarm relays, and conformal coating options. Standard closet Catalyst 9200/9300 switches rely on active fans rated roughly `0°C to +45°C` and fail rapidly from dust/heat inside uncooled NEMA control panels.'
        },
        {
          term: 'Resilient Ethernet Protocol (`REP`) Segments & Alternate Port Blocking',
          detail:
            'REP is a Cisco-proprietary alternative to STP delivering deterministic ~50 ms ring convergence across a chain of ports sharing `rep segment <id>`. Two Edge ports terminate the segment (often `edge` and `edge primary`, or `edge no-neighbor` facing non-REP distribution switches), while a single Alternate (`ALT`) port blocks traffic cleanly during steady state and unblocks instantaneously upon fiber break. VLAN load balancing splits odd/even VLANs across opposite ends (`rep block port <id> vlan ...`).'
        },
        {
          term: 'PROFINET Media Redundancy Protocol (`MRP` / IEC 62439-2)',
          detail:
            'Unlike Cisco-only REP, **MRP** is an international IEC standard supported natively on Catalyst IE3300/IE3400 (included without a separate feature license from IOS-XE 17.7.1 onward) and third-party PROFINET PLCs/drives. One **Media Redundancy Manager (`MRM`)** (or `Auto-Manager`) injects ring test frames and blocks one ring port until a link break occurs, while up to **50 ring nodes** operate as **Clients (`MRC`)** under `30 ms`, `200 ms`, or `500 ms` recovery profiles.'
        },
        {
          term: 'IT/OT STP Boundary Isolation (`edge no-neighbor` & L3 Purdue Demarcation)',
          detail:
            'Never extend corporate office Rapid-PVST+ or MSTP domains directly into plant PLC rings! Terminate REP segments onto Catalyst 9300/9500 cell distribution switches via `rep segment <id> edge no-neighbor` (or terminate MRP rings inside an L3-routed Cell/Area Zone Firewall or Industrial DMZ) so IT closet cable moves or STP TCN flushes never reset industrial PROFINET watchdogs.'
        },
        {
          term: 'Plant Maintenance Constraints & Sub-Second Watchdog Sensitivity',
          detail:
            'Live PLC I/O cycles typically enforce `4 ms–32 ms` watchdogs (`3x` missed packets = emergency conveyor E-stop!). Commands considered harmless in IT offices—such as `test cable-diagnostics tdr`, STP root preemption, `rep` preempt rebalancing, or software reload without dual-path redundancy—MUST wait strictly for scheduled shift-change or weekend plant shutdowns.'
        }
      ],
      architectureDetails: [
        'REP vs MRP Architecture Decision: Standardize on **MRP (`IEC 62439-2`)** whenever third-party Siemens/Rockwell/Beckhoff switches or PLC embedded 2-port ring interfaces participate directly in the Layer 2 ring (`no profinet mrp` disables default PROFINET GSD auto-provisioning if explicit CLI `mrp ring <id>` control is desired). Choose **REP** when 100% of ring members are Cisco Catalyst IE/C9300 switches requiring VLAN-level traffic splitting across dual distribution uplinks or >50-node chains.',
        'Preconditions & Platform Limits: All switches inside a REP segment MUST be Cisco REP-capable hardware (`C9300` supports REP on IOS-XE 17.x; `IE3300/IE3400` supports both REP and MRP). Every REP link runs point-to-point full-duplex (`>= 100 Mbps`) with Link Status Layer (`LSL`) hellos—inserting an unmanaged non-REP media converter or half-duplex hub inside a REP segment breaks LSL peer discovery and leaves the segment looped! MRP supports up to 50 devices per ring with unique matching `domain-id` UUIDs (`FFFFFFFF-FFFF-FFFF-FFFF-FFFFFFFFFFFF` or explicit ring UUID) and strictly ONE active MRM.',
        'Operational Risk Warning: Connecting both ends of an unconfigured or mismatched-domain REP/MRP ring onto an existing STP bridge BEFORE designating `edge` / `MRM` blocking ports creates an instantaneous Layer 2 broadcast storm that blinds PLC Profinet/EtherNet/IP cyclic traffic within milliseconds. Additionally, enabling REP `preempt` without `delay` triggers extra traffic hits when repaired fiber restores.',
        'Deterministic Rollback: Stage IE3x00 ring configurations on a bench with `archive` / `configure replace` snapshots (`copy running-config flash:pre-ot-ring.cfg`) BEFORE closing the physical ring. If a commissioned REP or MRP ring exhibits loops or dual-manager oscillation during cutover, immediately shut down the secondary closing ring port (`shutdown` on the designated `ALT` / `MRM` blocked interface) to break the physical circle, stabilize PLC cyclic traffic on the primary path, and inspect `show rep topology` / `show mrp ring` before re-closing.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst IE3400 / C9300 REP Primary Edge & PROFINET MRP Manager Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst IE3400 / C9300)',
          code: `! === Option A: Cisco REP Segment on Distribution/IE Ring (Edge Primary) ===
interface GigabitEthernet1/1
 description REP-SEG10-PRIMARY-EDGE-EAST
 switchport mode trunk
 switchport trunk allowed vlan 40,42,400
 rep segment 10 edge primary
 rep block port 2 vlan 42
 rep preempt delay 60
!
interface GigabitEthernet1/2
 description REP-SEG10-RING-WEST
 switchport mode trunk
 switchport trunk allowed vlan 40,42,400
 rep segment 10
!
! === Option B: Open-Standard PROFINET MRP Ring Manager on IE3300/IE3400 ===
no profinet mrp
mrp ring 1
 mode manager
 domain-name PLANT-CELL-04-MRP
 domain-id 11111111-2222-3333-4444-555555555555
 priority 40960
 exit
!
interface GigabitEthernet1/3
 description MRP-RING1-PORT-A
 switchport mode trunk
 mrp ring 1
!
interface GigabitEthernet1/4
 description MRP-RING1-PORT-B
 switchport mode trunk
 mrp ring 1`
        },
        {
          title: 'REP Segment Topology, Alternate Port, MRP Ring & Environmental Telemetry',
          platform: 'Cisco IOS-XE 17.15',
          code: `show rep topology
show rep topology detail
show interfaces GigabitEthernet1/1 rep detail
show mrp ring 1
show mrp ports
show environment all
show spanning-tree summary`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show rep topology` displays complete Segment `10` with Primary Edge (`Pri*`), Secondary Edge (`Sec`), and designated Alternate (`Alt`) blocking port; `show mrp ring 1` confirms `Ring State: Closed`, `Role: Manager`, `Port 1: Forwarding`, `Port 2: Blocked`; `show environment all` reports internal temperatures safely within `-40C to +75C` IE3x00 limits.',
      comparisonTable: {
        title: 'Industrial Ring & Switching Platform Comparison (IT vs OT)',
        headers: ['Dimension', 'Cisco REP (`rep segment`)', 'PROFINET MRP (IEC 62439-2)', 'Standard Campus RSTP/MSTP'],
        rows: [
          ['Vendor Scope', 'Cisco proprietary (C9300 + Catalyst IE)', 'Open standard (IE3x00 + PLCs/Drives)', 'Open IEEE 802.1w / 802.1s'],
          ['Convergence Time', '~50 ms deterministic ring failover', '30 ms / 200 ms / 500 ms profiles', '200 ms–2000+ ms across deep rings'],
          ['Max Ring Diameter', 'Flexible chains/segments (VLAN load-share)', 'Up to 50 nodes per closed MRP ring', 'IEEE STP max diameter 7 hops default'],
          ['Environmental Spec', 'IE3x00 `-40°C to +75°C` fanless DIN-rail', 'IE3x00 `-40°C to +75°C` fanless DIN-rail', 'Closet C9200/9300 `0°C to +45°C` w/ fans'],
          ['IT/OT Isolation', '`edge no-neighbor` blocks upstream STP spill', 'Keep inside cell; route at L3 cell firewall', 'Shared BPDU domain risks plant-wide TCN']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A newly commissioned Catalyst IE3300 REP ring fails to elect an Alternate blocking port and triggers a Layer 2 broadcast storm when the second ring uplink is plugged in',
          causes: [
            'One intermediate switch in the ring was left unconfigured for `rep segment 10` or runs a third-party media converter that drops REP LSL frames, keeping the segment open (`Incomplete` topology) while physically wired in a circle.',
            'Edge ports lack `edge` (or `edge no-neighbor` facing a non-REP distribution switch), preventing REP from terminating the segment and triggering Alternate port election.'
          ],
          resolution: [
            'Shut down one ring port immediately to break the physical L2 loop and restore PLC traffic.',
            'Run `show rep topology detail` across every switch in the chain to verify contiguous segment discovery and ensure both ends carry matching `rep segment <id> edge` (or `edge no-neighbor`) before re-enabling the closing port.'
          ]
        },
        {
          symptom:
            'An industrial PROFINET MRP ring on IE3400 switches reports dual Media Redundancy Managers or refuses to close cleanly after replacing a third-party PLC ring node',
          causes: [
            'The replacement PLC or HMI was booted with its factory role set to `MRM` (Manager) instead of `MRC` (Client) alongside the Catalyst IE3400 `mode manager`.',
            'Mismatched `domain-id` UUID or mismatched `domain-name` string on the replacement node prevents MRP test frames from completing the ring.'
          ],
          resolution: [
            'Run `show mrp ring 1` and `show mrp ports` on the IE3400 to inspect `Ring State` (`Open` vs `Closed`) and check for conflicting MRM priorities.',
            'Verify the replacement PLC/drive is explicitly set to `MRC` (Client) with identical `domain-id` UUID and recovery timing (`200 ms`), then verify `Ring State: Closed` with one manager port `Blocked`.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why do manufacturing OT cells deploy Catalyst IE3300/IE3400 switches with REP or MRP instead of Catalyst 9200/9300 closets running Rapid-PVST+?',
          a: 'First, physical survivability: factory control cabinets lack conditioned air (`-40°C to +75°C`), require DIN-rail mounting, fanless convection cooling, and dual DC power feeds that closet C9200/9300 switches cannot survive. Second, determinism: Rapid-PVST+ degrades across deep multi-hop factory rings and triggers global MAC flushes on topology changes, whereas REP (`~50 ms`) and MRP (`30–200 ms`) meet industrial PLC I/O watchdog timers without leaking BPDUs across cells.',
          difficulty: 'Senior'
        },
        {
          q: 'When connecting a Cisco REP ring (segment 10) into a campus MSTP distribution pair, what happens if an engineer forgets edge or connects a non-REP switch inside the segment?',
          a: 'Without `edge` (specifically `edge no-neighbor` when terminating into an MSTP/non-REP distribution switch), REP cannot recognize where the ring terminates and fails to elect a blocking Alternate (`ALT`) port—leaving a full Layer 2 loop if both ends land in the same broadcast domain. Inserting any non-REP switch mid-ring blocks LSL control frames, fracturing one logical ring into two independent incomplete open segments.',
          difficulty: 'Principal'
        },
        {
          q: 'Under what operational conditions must you select IEC 62439-2 MRP instead of Cisco REP in an automotive or packaging plant?',
          a: 'Choose MRP whenever the ring includes non-Cisco devices—such as Siemens SCALANCE switches, PROFINET PLCs with dual integrated ring ports, or robotic drive controllers acting as Media Redundancy Clients (`MRC`). REP is Cisco-proprietary and refuses to peer with third-party switches, whereas MRP provides open-standard sub-second ring protection across mixed automation hardware.',
          difficulty: 'Senior'
        },
        {
          q: 'Why can running a seemingly harmless spanning-tree root change or test cable-diagnostics during live plant shift hours halt a packaging line even if REP converges in 50ms?',
          a: 'High-speed motion control and PROFINET IRT/CIP Safety I/O cycles enforce sub-50ms watchdogs (often 4–16 ms across 3 missed cyclic frames). Running `test cable-diagnostics tdr` physically drops/flaps the Ethernet PHY for several seconds, and an STP/REP topology preemption causes brief frame loss or out-of-order drops—immediately tripping PLC safety relays and E-stopping physical machinery. All active physical diagnostics and topology preemptions belong strictly in stopped-line maintenance windows.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Validate Catalyst IE3x00 REP Segment vs PROFINET MRP Ring Failover',
        objectives: [
          'Build a closed REP Segment 10 ring with `edge primary` and deterministic `ALT` port election.',
          'Configure an MRP ring (`mode manager` + matching `domain-id`) and verify `Ring State: Closed` with clean port blocking.'
        ],
        steps: [
          'Stage three switches in a closed triangle; configure `rep segment 10 edge primary` on Switch 1, `rep segment 10 edge` on Switch 3, and `rep segment 10` on Switch 2 BEFORE enabling the final ring link.',
          'Bring up all ring links and confirm `show rep topology` shows a single `Alt` blocked port and zero broadcast storms.',
          'Shut down a primary transit link in Segment 10, verify the `Alt` port unblocks immediately, and inspect `rep preempt delay` behavior upon restoration.',
          'On an IE3x00 test pair, disable automatic `profinet mrp`, configure `mrp ring 1 mode manager` with an explicit UUID `domain-id`, and verify `show mrp ring 1` reports one port `Forwarding` and one port `Blocked`.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — Configuring Resilient Ethernet Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_resilient_ethernet_protocol.html'
        },
        {
          label: 'Cisco Catalyst 9300 Layer 2 Configuration Guide — Configuring Spanning Tree Protocol (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_spanning_tree_protocol.html'
        },
        {
          label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide',
          url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
        }
      ]
    },
    3
  );

  // ===========================================================================
  // SUBCATEGORY 2: Physical Media, Optical Link Budgets & PoE / StackPower Engineering
  // ===========================================================================

  // ---------------------------------------------------------------------------
  // 6. c9k-phy-copper-mgig-tdr
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subOpticsPoE,
    {
      id: 'c9k-phy-copper-mgig-tdr',
      title: 'Enterprise Copper, mGig (2.5G/5G/10GBASE-T), PoE Cable Heating & TDR Diagnostics',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Design multigigabit (2.5G/5G/10GBASE-T) horizontal runs over legacy Cat5e/Cat6 vs Cat6A, calculate 60W/90W PoE cable bundle thermal derating, preserve Auto-MDIX behavior, and interpret IOS-XE TDR diagnostics safely.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300X', 'mGig', '802.3bz', 'Cat6A', 'PoE Heating', 'TDR'],
      overview:
        'Upgrading Wi-Fi 6E/7 access points and high-speed desktops often collides with 15-year-old Cat5e and Cat6 horizontal runs buried inside concrete walls. IEEE 802.3bz multigigabit (`2.5G` and `5GBASE-T`) rescues legacy copper up to 100 meters without rewiring, whereas `10GBASE-T` hits strict 55-meter alien-crosstalk ceilings on unshielded Cat6. Simultaneously, pushing 60W–90W IEEE 802.3bt PoE across tightly strapped 48-cable bundles heats interior conductors, increases insertion loss, and makes safe TDR diagnostics (`test cable-diagnostics tdr`) essential for locating split-pair or open-pair faults.',
      keyConcepts: [
        {
          term: 'IEEE 802.3bz mGig (`2.5G` / `5GBASE-T`) vs `10GBASE-T` Distance Limits',
          detail:
            '`2.5GBASE-T` runs at **100 m** on standard **Cat5e**; `5GBASE-T` reaches **100 m** on **Cat6** (and typically up to 100 m on compliant Cat5e with low alien crosstalk). By contrast, `10GBASE-T` (IEEE 802.3an) caps at **55 m** (or 37 m in severe bundle alien crosstalk) on unshielded Cat6 and requires **Cat6A** (or shielded Cat6) for full **100 m** reach.'
        },
        {
          term: 'PoE Bundle Thermal Derating (TIA-568.2-D & NEC / UL LP Cabling)',
          detail:
            'Delivering 60W–90W DC over 4 pairs heats tightly bound horizontal bundles (`+10°C to +15°C` internal temperature rise). Elevated copper temperature raises attenuation (`~0.4%/°C` insertion loss increase), shrinking maximum 100 m link reach in hot `>45°C` ceiling plenums! Specifying 23AWG **Cat6A** with **UL LP** (Limited Power) certification lowers DC resistance (`DCR`) and waste heat by up to 40% vs thin 24/26AWG Cat5e.'
        },
        {
          term: 'Auto-MDIX Dependency on `speed auto` & `duplex auto`',
          detail:
            'On Catalyst 9300 copper ports, Auto-MDIX (`mdix auto`) automatically detects and crosses TX/RX pairs—**only when BOTH `speed auto` and `duplex auto` are configured**. Manually locking `speed 1000` or `duplex full` silently disables Auto-MDIX in hardware and drops non-crossover links even when cabling is intact.'
        },
        {
          term: 'mGig Downshift & Auto-Negotiation (`speed auto 100 1000 2500 5000 10000`)',
          detail:
            'Catalyst 9300UXM / 9300X-48HX ports advertise `100M/1G/2.5G/5G/10G` via IEEE 802.3bz/an Auto-Negotiation (`Fast Link Pulse` + Next Page). If a patch panel introduces excessive NEXT/ANEXT crosstalk on a 75 m Cat6 run, endpoints safely step down to `5G` or `2.5G`—or can be pinned (`speed auto 1000 2500 5000`) to stop noisy flapping at `10G`.'
        },
        {
          term: 'IOS-XE Time Domain Reflectometer (`test cable-diagnostics tdr`)',
          detail:
            'TDR transmits electrical pulses down all 4 twisted pairs (`Pair A: 1-2`, `Pair B: 3-6`, `Pair C: 4-5`, `Pair D: 7-8`) and measures impedance reflections to report `Normal`, `Open`, `Short`, or `Impedance Mismatch` within ~1–2 meters of the fault. Legacy 10/100BASE-T NICs terminate only 2 pairs, commonly triggering false `Open` warnings on Pairs C/D.'
        }
      ],
      architectureDetails: [
        'Greenfield vs Brownfield Cabling Standard: For every greenfield closet feeding Wi-Fi 6E/7 APs and UPOE+ endpoints, specify dual 23AWG shielded or F/UTP **Cat6A** horizontal runs (`<= 90m` permanent link + `<= 10m` patch cords = `100m` channel) tested to TIA-568.2-D (`Alien Crosstalk` + `DC Resistance Unbalance`) and bound in loose velcro wraps (<= 24 cables per bundle) rather than tight zip-ties inside unconditioned plenums.',
        'Preconditions & Platform Limits: All Gigabit (`1000BASE-T`) and Multi-Gigabit (`2.5G/5G/10GBASE-T`) links MUST use **4 contiguous copper pairs** (`8 wires`) and **Auto-Negotiation enabled** per IEEE standards; splitting 1x Cat5e drop into two 100M voice/data jacks kills Gigabit/mGig and breaks 4-pair 802.3bt PoE completely. On Catalyst 9300X-48HX, 10GBASE-T consumes substantially higher PHY power (~2–4W per port) than 1GBASE-T, impacting chassis thermal dissipation and idle PSU overhead.',
        'Operational Risk Warning: Executing `test cable-diagnostics tdr interface <id>` **briefly flaps / drops the physical Ethernet link for ~5–10 seconds** while pulsing the copper pairs! Never run TDR during live business hours on an active AP carrying Wi-Fi calls, a VoIP phone, or an industrial PLC port—schedule it strictly inside an approved isolation test or on already-down ports.',
        'Deterministic Rollback: Export port config baseline (`show running-config interface <id>`) before constraining mGig speeds or toggling `mdix auto`. If forcing `speed auto 1000 2500 5000` still flaps on degraded horizontal wiring, revert via `default speed` / `speed auto` or step down cleanly to `1000` while logging a structured cabling re-termination work order; if `mdix auto` broke after hardcoding speed/duplex, immediately restore `speed auto` and `duplex auto`.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300X mGig Speed Advertisement Tuning & Auto-MDIX Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300X-48HX)',
          code: `! === 1. Standard mGig AP Port (Allow up to 5G on Legacy Cat6 >55m) ===
interface GigabitEthernet1/0/5
! Note: On C9300X-48HX mGig ports use TenGigabitEthernet1/0/x naming:
!
interface TenGigabitEthernet1/0/5
 description WIFI7-AP-CORRIDOR-CAT6-72M
 switchport access vlan 50
 switchport mode access
 speed auto 1000 2500 5000
 duplex auto
 mdix auto
!
! === 2. Full 10GBASE-T mGig Port on Verified Cat6A <=100m ===
interface TenGigabitEthernet1/0/6
 description WIFI7-AP-LOBBY-CAT6A-45M
 switchport access vlan 50
 switchport mode access
 speed auto
 duplex auto
 mdix auto`
        },
        {
          title: 'mGig Link Rate, PHY Errors & Cable TDR Diagnostic Commands',
          platform: 'Cisco IOS-XE 17.15',
          code: `! WARNING: 'test cable-diagnostics tdr' flaps the link briefly (~5-10s)!
test cable-diagnostics tdr interface TenGigabitEthernet1/0/5
! Wait ~5-10 seconds before viewing results:
show cable-diagnostics tdr interface TenGigabitEthernet1/0/5
show interfaces TenGigabitEthernet1/0/5 status
show interfaces TenGigabitEthernet1/0/5 capabilities
show interfaces TenGigabitEthernet1/0/5 counters errors`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/0/5 status` displays `a-5000` (`5Gbps` mGig) and `a-full` duplex over legacy Cat6; `show cable-diagnostics tdr interface Te1/0/5` prints all four pairs (`Pair A`, `Pair B`, `Pair C`, `Pair D`) in `Normal` status at `72 +/- 2 meters`.',
      comparisonTable: {
        title: 'Enterprise Twisted-Pair Copper Standards & Thermal Limits',
        headers: ['Ethernet Speed', 'Cat5e Max Reach', 'Cat6 Max Reach', 'Cat6A Max Reach', 'Pairs & Auto-Neg Rule'],
        rows: [
          ['`1000BASE-T` (1G)', '100 m', '100 m', '100 m', '4 pairs; Auto-Neg mandatory'],
          ['`2.5GBASE-T` (mGig)', '100 m', '100 m', '100 m', '4 pairs; IEEE 802.3bz Auto-Neg'],
          ['`5GBASE-T` (mGig)', 'Up to 100 m (low noise)*', '100 m', '100 m', '4 pairs; IEEE 802.3bz Auto-Neg'],
          ['`10GBASE-T` (10G)', 'Not Supported', '55 m (37 m high ANEXT)', '100 m', '4 pairs; strict alien crosstalk limit'],
          ['60W/90W PoE Heat Rule', 'High temp rise in bundles', 'Moderate temp rise', 'Lowest DCR (23AWG LP-rated)', 'Derate max channel length in >45°C plenums']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A C9300X-48HX mGig port negotiates only 1Gbps instead of 5Gbps/10Gbps to a Wi-Fi 6E AP at 72 meters over legacy Cat6 wiring',
          causes: [
            'The `10GBASE-T` attempt fails training beyond 55 meters on unshielded Cat6 due to alien crosstalk (ANEXT), or an intermediate Cat5e patch cord / corroded keystone jack forces downshift to `1000BASE-T`.',
            'Switch port configuration restricts `speed auto 100 1000` from an older template.'
          ],
          resolution: [
            'Inspect `show interfaces Te1/0/5 capabilities` and `show running-config interface Te1/0/5` to ensure `2500` and `5000` speeds are advertised.',
            'Replace any Cat5e patch cords with certified Cat6A patch cords, schedule a brief window to run `test cable-diagnostics tdr`, and cap negotiation cleanly at `speed auto 1000 2500 5000` so the link locks stably at `5G`.'
          ]
        },
        {
          symptom:
            'After installing an inline patch cord to a wall jack, GigabitEthernet1/0/15 stays down/down and TDR reports Pair A/B Normal at 38m while Pair C/D Open at 38m',
          causes: [
            'A legacy 2-pair Ethernet splitter or miswired patch cord only connects pins `1-2` and `3-6`, leaving pins `4-5` and `7-8` (`Pair C/D`) open—preventing 1G/mGig link training (or breaking 4-pair PoE).',
            'A broken punch-down conductor at the wall jack 38 meters away severed Pair C/D.'
          ],
          resolution: [
            'Compare the `38m` TDR distance against building conduit blueprints (`38m` matches the desk wall jack vs patch panel at `1–2m`).',
            'Swap the workstation patch cord first (`1-2m` fault vs `38m` wall jack fault), remove any legacy 2-pair splitter, and re-terminate pins `4-5` / `7-8` at the wall keystone jack.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'An enterprise wants Wi-Fi 6E/7 APs needing 5 Gbps uplinks and 60W UPOE across 85-meter horizontal runs of existing Cat5e/Cat6 cabling. Can mGig support this without re-pulling Cat6A?',
          a: 'Yes for `2.5G` and typically `5G`—IEEE 802.3bz (`mGig`) specifically lowers line coding frequency so `2.5GBASE-T` reaches 100 meters on Cat5e and `5GBASE-T` reaches 100 meters on Cat6 (and many qualified Cat5e runs), avoiding expensive ceiling re-cabling. Only `10GBASE-T` fails past 55 meters on unshielded Cat6 and mandates Cat6A for 100-meter runs.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does running 90W 802.3bt PoE across 48 tightly strapped Cat5e cables in a hot ceiling plenum trigger intermittent link flaps even though every run measures 88 meters?',
          a: 'Delivering high DC currents (up to 960 mA per pair) inside large, tightly bundled 24AWG Cat5e harnesses traps heat in the center cables, raising internal conductor temperatures by 10–15°C above ambient plenum air. Copper resistance and signal insertion loss climb sharply with temperature, eroding the channel attenuation margin past 802.3bz/an thresholds at 88 meters. Mitigate with smaller un-cinched velcro bundles, 23AWG Cat6A UL-LP cabling, and thermal derating.',
          difficulty: 'Principal'
        },
        {
          q: 'Why should a network engineer never casually run test cable-diagnostics tdr on a live Catalyst 9300 production uplink or PLC interface during business hours?',
          a: 'Initiating `test cable-diagnostics tdr interface <id>` momentarily takes the Ethernet PHY offline (`~5–10 seconds` of link flap) while injecting reflectometry pulses down the copper pairs. Running it casually on an active AP, IP phone, or industrial controller disconnects live calls and trips sub-second PLC watchdogs—and legacy 100BASE-T devices can still print misleading `Open` status on unused Pairs C/D.',
          difficulty: 'Senior'
        },
        {
          q: 'Hardcoding speed 1000 and duplex full on a Catalyst 9300 copper port attached to a non-MDIX patch panel breaks link-up even though both endpoints are Gigabit-capable. Why?',
          a: 'Cisco IOS-XE Auto-MDIX (`mdix auto`) operates strictly in hardware during IEEE 802.3ab Auto-Negotiation (`speed auto` and `duplex auto`). Manually forcing `speed 1000` or `duplex full` disables Auto-Negotiation—and simultaneously disables Auto-MDIX—leaving straight-through TX-to-TX / RX-to-RX pinouts unable to cross over automatically, while also violating the IEEE 1000BASE-T mandatory Auto-Negotiation specification.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate mGig Speed Step-Down, Auto-MDIX & Safe TDR Fault Localization',
        objectives: [
          'Verify mGig speed advertisement (`1000/2500/5000`) and Auto-MDIX behavior on a Catalyst 9300X port.',
          'Run `test cable-diagnostics tdr` on an isolated test port and correlate pair status against deliberate open/split-pair patch cords.'
        ],
        steps: [
          'Connect a multi-gigabit endpoint to `Te1/0/5`; verify `show interfaces Te1/0/5 status` and `capabilities` advertise `1000/2500/5000/10000`.',
          'Test hardcoding `speed 1000` vs `speed auto` and inspect `mdix` operational state in `show controllers ethernet-controller` / `show interfaces`.',
          'During an approved isolated test, run `test cable-diagnostics tdr interface Te1/0/5`, observe the brief PHY link reset, wait 10 seconds, and read `show cable-diagnostics tdr`.',
          'Insert a 2-pair test cord and confirm TDR flags Pair A/B `Normal` and Pair C/D `Open` at the exact cord length.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Configuring Interface Characteristics (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_interface_characteristics.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Checking Port Status & Connectivity (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/checking_port_status_and_connectivity.html'
        },
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet (mGig & UPOE+ Hardware Specifications)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 7. c9k-phy-transceivers-fec-dac
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subOpticsPoE,
    {
      id: 'c9k-phy-transceivers-fec-dac',
      title: 'Transceiver Standards: SFP/SFP+/SFP28/QSFP28, DAC/AOC, CWDM/DWDM & RS-FEC Mismatches',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Select optical/copper transceivers across 1G/10G/25G/40G/100G, eliminate 25G/100G RS-FEC Clause 108/91 link-down blackholes despite clean light, engineer MPO-12 Type-B polarity and 4x25G breakouts, and govern DAC vs AOC vs CWDM/DWDM spans.',
      tags: ['IOS-XE 17.15', 'SFP28', 'QSFP28', 'RS-FEC', 'Clause 108', 'MPO-12 Type-B', 'DAC', 'AOC'],
      overview:
        'Moving campus uplinks from 10G (`SFP+`) to 25G (`SFP28`) and 100G (`QSFP28`) introduces silent physical-layer failure modes that fool engineers used to 1G/10G optics. A link can sit at a pristine `-3.0 dBm` optical receive power yet never come up because one side defaults to Clause 108 Reed-Solomon Forward Error Correction (`RS-FEC`) while the peer forces `fec off`. Simultaneously, `40GBASE-SR4` and `100GBASE-SR4` require MPO-12 **Type-B** polarity rather than Type-A, and only parallel SR4 optics—never `100GBASE-LR4` duplex LC—break out into `4x25G` lanes.',
      keyConcepts: [
        {
          term: 'Transceiver Form Factors & Media Reach (`SFP` -> `QSFP28`)',
          detail:
            '`SFP` (1G), `SFP+` (10G: `SR` 300m OM3/400m OM4 @850nm; `LR` 10km @1310nm; `ER` 40km @1550nm; `ZR` 80km @1550nm), `SFP28` (25G: `SR` 70m OM3/100m OM4; `LR` 10km SMF), `QSFP+` (40G: `SR4` MPO MMF / `LR4` LC SMF), and `QSFP28` (100G: `SR4` 100m OM4 MPO-12, `LR4` 10km duplex LC CWDM4-lambda, `DR`/`FR1` single-lambda PAM4).'
        },
        {
          term: '25G / 100G Forward Error Correction (`fec cl108`, `cl91`, `cl74`, `fec off`)',
          detail:
            '25G/100G NRZ transceivers suffer higher raw bit-error rates at 25 Gbps per lane and rely on **RS-FEC**: IEEE **Clause 108** (`fec cl108`) for 25GBASE-SR/LR/CR, **Clause 91** (`fec cl91`) for 100GBASE-SR4/LR4, and **Clause 74** (`fec cl74`) low-latency FireCode FC-FEC on short copper DACs. Both ends MUST agree on exact FEC mode—if Switch A runs `cl108` while a server NIC or peer forces `fec off`, **DOM Rx power reads clean yet the interface remains permanently `down/notconnect`**!'
        },
        {
          term: 'Parallel MPO-12 Type-B Polarity vs Duplex LC `LR4` Optics',
          detail:
            '`40GBASE-SR4` and `100GBASE-SR4` transmit across 4 fibers (`Pins 1–4`) and receive across 4 fibers (`Pins 9–12`) inside an **MPO-12** ferrule (`Pins 5–8` unused). End-to-end patching requires **Type-B (Key-Up to Key-Up)** reversed polarity so TX lane 1 lands on peer RX lane 12 (`1<->12, 2<->11`). By contrast, `100GBASE-LR4` multiplexes 4 wavelengths (1295–1310 nm LAN-WDM) over a single standard **duplex LC** single-mode fiber pair.'
        },
        {
          term: 'Passive Twinax DAC vs Active AOC vs `4x25G` Breakout Rules',
          detail:
            'Passive Twinax **DAC** (`0.5m–5m`) offers ultra-low latency, ~0.1W power, and lowest cost inside-rack—but lacks optical DOM power readings and has stiff bend radii. **AOC** (`1m–30m`) permanently integrates optics onto thin bend-insensitive fiber. Only 4-lane parallel optics (`QSFP-100G-SR4`, `QSFP-40G-SR4`, or `QSFP-4X25G-AOC/DAC`) break out via `hw-module` / `interface breakout` into 4x independent `25G`/`10G` lanes; `100GBASE-LR4` cannot break out onto 4 LC fiber ports.'
        },
        {
          term: 'CWDM vs DWDM Optical Wavelength Multiplexing',
          detail:
            '**CWDM** spaces channels 20 nm apart (`1270–1610 nm`, up to 18 passive channels) using cheap uncooled lasers for short metro spans (<40–70 km) and **cannot** be amplified by EDFAs (`1550 nm` C-band only). **DWDM** packs 40–96+ channels at narrow `50/100 GHz` (`0.4–0.8 nm`) spacing strictly inside the `1530–1565 nm` C-band, enabling multi-hundred-kilometer EDFA optical amplification.'
        }
      ],
      architectureDetails: [
        'Deterministic 25G/100G Interoperability Standard: When connecting Catalyst 9300X/9500/9600 25G ports to third-party servers, firewalls, or non-Cisco switches, never assume `fec auto` aligns identically across silicon vendors! Document explicit interface FEC policy (`fec cl108` for `SFP-25G-SR-S` / `LR-S`, `fec cl74` or `cl108` per NIC matrix for >2m DACs) and check `show interfaces <id>` for `Fec is cl108` vs `Fec is off` whenever light levels are clean but protocol stays down.',
        'Preconditions & Platform Limits: Before inserting third-party or higher-speed optics, verify hardware matrix compatibility (`show inventory`, Catalyst 9300 NM-8X vs NM-2Q vs C9300X-NM-4C), confirm DOM support (`service unsupported-transceiver` only under strict test/TAC caveats where permitted, noting third-party optics lack Cisco TAC PHY support), and verify that QSFP28 breakout (`hw-module breakout` / `interface breakout`) is supported ONLY on specific Catalyst 9500/9600/9300X ports—and never across mixed `40G/100G` speeds on shared port-groups without checking ASIC port-group rules.',
        'Operational Risk Warning: Mixing MPO Type-A straight-through trunks with Type-B patch cords without an odd number of polarity flips silently maps Switch TX lanes directly into Peer TX lanes (`-40 dBm` Rx on all 4 lanes!). Even worse, plugging an un-keyed `850 nm` multimode `SR4` fiber into an `LR4` single-mode optic—or forcing `fec off` across a marginal 100m OM3 25G-SR run—creates bit errors (`Symbol-Err` / `CRC`) that drop silent packets under load.',
        'Deterministic Rollback: Keep verified Cisco-coded spare optics (`SFP-10G-SR-S`, `SFP-25G-SR-S`, `QSFP-100G-SR4-S`) staged before cutovers. If a `25G` or `4x25G` breakout upgrade fails to train FEC or polarity during a maintenance window, restore `fec auto` (or revert `no hw-module breakout ...`), reseat the verified previous optic/DAC, and verify `show interfaces <id>` confirms `Fec is` alignment + clean counters.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9500 / 9300X 25G RS-FEC Alignment & QSFP28 4x25G Breakout Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300X / 9500)',
          code: `! === 1. Force Clause 108 RS-FEC for 25GBASE-SR Interop with Server NIC ===
interface TwentyFiveGigE1/1/1
 description TOR-SERVER-NIC-25G-SR
 switchport mode trunk
 fec cl108
!
! === 2. Short <=2m Passive SFP28 DAC Low-Latency FEC Option ===
interface TwentyFiveGigE1/1/2
 description ADJACENT-RACK-DAC-2M
 fec cl74
!
! === 3. QSFP28 100G-SR4 Breakout into 4x25G Ports (Platform-Dependent Port Group) ===
! Verify supported slot/port index via platform datasheet before applying:
! hw-module switch 1 breakout module 1 port 1 mode 4x25G
!
interface TwentyFiveGigE1/1/1/1
 description BREAKOUT-LANE1-TO-ACCESS
 channel-group 12 mode active`
        },
        {
          title: 'FEC Operational State, Transceiver EEPROM, DOM & Breakout Diagnostics',
          platform: 'Cisco IOS-XE 17.15',
          code: `show interfaces TwentyFiveGigE1/1/1
show interfaces TwentyFiveGigE1/1/1 transceiver detail
show interfaces TwentyFiveGigE1/1/1 transceiver properties
show hw-module subslot 1/1 transceiver 1 idprom
show interfaces HundredGigE1/0/49 transceiver detail
show logging | include TRANSCEIVER|SFP|FEC`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces TwentyFiveGigE1/1/1` displays `Full-duplex, 25Gb/s, media type is SFP-25GBase-SR` and `Fec is cl108`; `show interfaces HundredGigE1/0/49 transceiver detail` shows all 4 optical lanes (`Lane 0..3`) within normal Tx/Rx dBm and Laser Bias thresholds.',
      comparisonTable: {
        title: 'Enterprise Transceiver, Interconnect & FEC Selection Matrix',
        headers: ['Media / Standard', 'Connector & Fiber', 'Max Reach', 'FEC Mode', 'Breakout Capable?'],
        rows: [
          ['`10GBASE-SR` / `LR`', 'Duplex LC (`MMF OM4` / `SMF OS2`)', '400m (`SR`) / 10km (`LR`)', 'None (64b/66b)', 'No'],
          ['`25GBASE-SR` / `LR`', 'Duplex LC (`MMF OM4` / `SMF OS2`)', '100m (`SR`) / 10km (`LR`)', 'RS-FEC `cl108` (or `cl74` DAC)', 'No'],
          ['`100GBASE-SR4`', 'MPO-12 Type-B (`MMF OM4`)', '100 m (`OM4`)', 'RS-FEC `cl91`', 'Yes (`4x 25G-SR`)'],
          ['`100GBASE-LR4`', 'Duplex LC (`SMF OS2`, 4x LAN-WDM)', '10 km', 'RS-FEC `cl91` (optional/vendor)', 'No (WDM over 1 LC pair)'],
          ['Passive Twinax `DAC` / `AOC`', 'Fixed `SFP28` / `QSFP28`', '`0.5–5m` DAC / `1–30m` AOC', '`cl74` / `cl108` / `cl91`', '`QSFP-4X25G` breakout models exist']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A 25GBASE-SR fiber connection between a Catalyst 9500 and a server NIC reports clean DOM Rx light (-3.1 dBm) on both sides yet stays persistently down/down',
          causes: [
            'Cisco IOS-XE defaulted to `fec cl108` (Clause 108 RS-FEC) for 25GBASE-SR while the third-party NIC driver defaulted to `fec off` or `cl74` (FC-FEC)—preventing PCS lane alignment despite strong optical light.',
            'Speed mismatch if the switch port supports 10G/25G dual-rate optics (`SFP-10/25G-CSR-S`) and sits pinned at `speed 10000`.'
          ],
          resolution: [
            'Run `show interfaces TwentyFiveGigE1/1/1` (`Fec is ...`) on IOS-XE and `ethtool --show-fec ethX` on the Linux NIC to compare active FEC modes.',
            'Align both endpoints explicitly (`fec cl108` on Catalyst 9500 and `ethtool --set-fec ethX encoding rs` on the NIC) and confirm link transitions to `up/up`.'
          ]
        },
        {
          symptom:
            'A 4x25G breakout harness from a QSFP-100G-SR4 port brings up zero 25G sub-interfaces while a 100G-LR4 QSFP28 port refuses breakout configuration completely',
          causes: [
            'On the `100G-SR4` port, the MPO-12 trunk used a **Type-A** straight-through cable instead of **Type-B** polarity crossover, sending Tx into Tx across all four lanes (DOM Rx reads `-40 dBm`).',
            '`100GBASE-LR4` uses optical WDM multiplexing onto 1 duplex LC single-mode fiber pair and does NOT expose 4 independent physical fibers for 4x25G LC fan-out.'
          ],
          resolution: [
            'Verify DOM per-lane Rx power via `show interfaces Hu1/0/49 transceiver detail` (`-40 dBm` confirms Tx-to-Tx polarity mismatch); swap to an MPO-12 Type-B harness/trunk.',
            'Replace `100GBASE-LR4` with a `QSFP-100G-PSM4` (SMF MPO-12) or `QSFP-100G-SR4` (MMF MPO-12) when true `4x25G` optical breakout is required.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can a 40G-SR4 or 100G-SR4 MPO-12 patch cord appear physically seated with clean light levels on one meter yet leave all 4 lanes dead (down/notconnect) if a technician installs a Type-A straight-through MPO trunk instead of Type-B?',
          a: 'Parallel `SR4` optics transmit on fibers `1–4` and receive on fibers `9–12` across an MPO-12 ferrule. A Type-A straight-through cord connects Fiber 1 directly to Fiber 1 (`Tx -> Tx` and `Rx -> Rx`), so each transceiver stares at the peer’s dark receiver photodiode (`-40 dBm`) while an optical power meter placed on pins 1–4 reads bright light! Only a Type-B reversed-polarity cord maps `1<->12`, `2<->11`, `3<->10`, and `4<->9` (`Tx -> Rx`).',
          difficulty: 'Senior'
        },
        {
          q: 'Why does a 100GBASE-SR4 QSFP28 optic break out cleanly to four 25GBASE-SR SFP28 switch ports via an MPO-to-4xLC harness, while a 100GBASE-LR4 QSFP28 cannot?',
          a: '`100GBASE-SR4` runs four independent 25G spatial lanes across 8 distinct multimode fibers inside an MPO-12 connector, making an MPO-to-4xLC duplex harness naturally align each fiber pair to an individual `SFP-25G-SR` optic. Conversely, `100GBASE-LR4` combines all four 25G signals onto ONE single-mode fiber pair using custom LAN-WDM wavelengths (`1295–1310 nm`) inside the transceiver itself, incompatible with standard 1310 nm `25GBASE-LR` optics.',
          difficulty: 'Principal'
        },
        {
          q: 'On a 25G link between a Catalyst 9300X uplink and a Linux server NIC, what causes show interfaces to display Fec is cl108 vs fec off, and how do you diagnose a silent FEC mismatch?',
          a: 'With `fec auto`, Cisco IOS-XE activates IEEE Clause 108 RS-FEC (`cl108`) by default for `25GBASE-SR/LR` optics, whereas some third-party NIC firmware disables FEC (`fec off`) or forces Clause 74 (`cl74`). Because optical light still reaches the photodiode, DOM shows healthy Rx power (e.g., `-3 dBm`), yet PCS synchronization fails so the link remains `down/notconnect`. Correlating `show interfaces <id>` (`Fec is ...`) against `ethtool --show-fec` immediately exposes the mismatch.',
          difficulty: 'Principal'
        },
        {
          q: 'When designing top-of-rack to spine links inside a building IDF/MDF, how do you choose between Passive Twinax DAC, Active Optical Cable (AOC), and discrete SFP28-SR/QSFP28-SR4 optics?',
          a: 'Inside the exact same rack (`<= 3–5m`), choose **Passive Twinax DAC** for lowest cost, sub-watt power draw, and lowest latency (accepting thick bend radius and zero optical DOM). For adjacent-rack cross-connects (`5–30m`) with tight cable trays, choose lightweight **AOC** over rigid DACs. For structured horizontal patch panels, multi-floor risers, or independent transceiver sparing without replacing full cable runs, standardize on discrete **SFP28-SR / QSFP28-SR4** optics.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Inspect 25G RS-FEC Mode, Multi-Lane DOM & Breakout Preconditions',
        objectives: [
          'Verify `fec cl108`, `fec cl74`, and `fec off` behavior and DOM telemetry on 25G/100G interfaces.',
          'Validate MPO-12 Type-B pin mapping and supported QSFP28 breakout boundaries.'
        ],
        steps: [
          'Run `show interfaces Tw1/1/1` and `show interfaces Tw1/1/1 transceiver detail` on a 25G test port to capture active FEC mode and optical dBm readings.',
          'Set `fec off` temporarily on one side while leaving `fec cl108` on the peer; confirm DOM Rx power stays clean while protocol drops `down/notconnect`.',
          'Restore matching `fec cl108` (or `fec auto`) and confirm instant link recovery.',
          'Audit a 100G `QSFP-100G-SR4` port with `show interfaces Hu1/0/49 transceiver detail` to confirm per-lane (`0..3`) Tx/Rx symmetry.'
        ]
      },
      references: [
        {
          label: 'Cisco 10-Gigabit Ethernet Transceiver Modules Data Sheet (SFP+ Reach & Optical Specs)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.html'
        },
        {
          label: 'Cisco 25GBASE SFP28 Modules Data Sheet (RS-FEC & Reach Specs)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736950.html'
        },
        {
          label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet (SR4, LR4, MPO & Breakout Rules)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Configuring Interface Characteristics (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_interface_characteristics.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 8. c9k-phy-optical-budgets-dom
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subOpticsPoE,
    {
      id: 'c9k-phy-optical-budgets-dom',
      title: 'Optical Power Math (dBm/dB), Link Budgets, Attenuators & DOM/OTDR Fault Localization',
      level: 'Principal',
      studyTime: '3h',
      reviewDate: '2026-12-18',
      designBrief:
        'Calculate worst-case single-mode and multimode optical link budgets in dBm/dB, size inline optical attenuators to prevent ER/ZR photodiode saturation, diagnose laser aging via DOM Bias Current, and isolate dark-fiber breaks with OTDR.',
      tags: ['IOS-XE 17.15', 'Optical Budget', 'dBm', 'DOM', 'OTDR', 'Attenuators', 'SMF', 'MMF'],
      overview:
        'Dark-fiber campus rings and metro-Ethernet handoffs fail predictably when engineers guess transceiver reach by kilometer labels alone. An `SFP-10G-LR` rated for "10 km" can drop at 6 km if dirty patch-panel bulkheads consume its entire `6.2 dB` worst-case power budget—while plugging a `40 km ER` or `80 km ZR` optic across a short 500-meter campus patch without an inline optical attenuator saturates and damages the receiver photodiode! Mastering logarithmic `dBm`/`dB` link-budget math, Digital Optical Monitoring (`DOM`) trend forensics, and OTDR event interpretation prevents outages before fiber splicing even begins.',
      keyConcepts: [
        {
          term: 'Logarithmic `dBm` (Absolute Power) vs `dB` (Relative Loss/Gain)',
          detail:
            '`dBm` measures absolute optical power referenced to `1 mW` (`0 dBm = 1 mW`, `-10 dBm = 0.1 mW`, `-20 dBm = 0.01 mW`, `+3 dBm = 2 mW`), whereas `dB` measures relative loss or gain. **Never add two `dBm` values directly**; instead compute `Expected Rx (dBm) = Tx Launch (dBm) - Total Path Loss (dB)` and verify `Expected Rx >= Rx Sensitivity (dBm)` and `<= Rx Overload (dBm)`.'
        },
        {
          term: 'Worst-Case Optical Link Budget Engineering Formula',
          detail:
            'Calculate Total Path Loss (`dB`) = `(Distance km × Fiber Loss dB/km)` + `(Connector Pairs × 0.5 dB)` + `(Fusion Splices × 0.1 dB)` + **`3.0 dB` Aging/Repair Margin**. Standard OS2 SMF attenuation is **~0.35 dB/km @ 1310 nm** (`LR`) and **~0.25 dB/km @ 1550 nm** (`ER`/`ZR`), whereas OM3/OM4 MMF loses **~3.5 dB/km @ 850 nm** (`SR`).'
        },
        {
          term: 'Receiver Overload Saturation & Inline Optical Attenuators',
          detail:
            '`SFP-10G-ER` launches up to `+4.0 dBm` (`Rx Overload: -1.0 dBm`) and `SFP-10G-ZR` launches `0 to +4.0 dBm` (`Rx Overload: -7.0 dBm`). Connecting `ZR` optics back-to-back on a 2 m patch cord drives `+2 dBm` into a `-7 dBm` ceiling (+9 dB overload!), flooding ingress `CRC` errors or burning out the APD receiver unless fixed inline **LC optical attenuators** (e.g., `5 dB`, `10 dB`, or `15 dB`) lower Rx power into the `-12 to -18 dBm` sweet spot.'
        },
        {
          term: 'DOM Telemetry: Rx/Tx Power, Laser Bias Current (`mA`) & Thresholds',
          detail:
            '`show interfaces <id> transceiver detail` displays `Temp`, `Voltage`, `Current` (Laser Bias mA), `Tx Power`, and `Rx Power` against factory High/Low Alarm (`++`/`--`) and Warning (`+`/`-`) thresholds. Rising **Laser Bias Current** while Tx power holds steady indicates a degrading laser diode approaching end-of-life; sudden Rx drop with stable remote Tx points strictly to dirty/bent fiber or bulkhead loss.'
        },
        {
          term: 'OTDR Fault Localization & Laser Eye-Safety Discipline',
          detail:
            'DOM measures ONLY aggregate end-to-end loss—it cannot pinpoint whether `12 dB` of loss sits at a dirty patch cord 2 meters away or a crushed duct splice 9 km downrange. An **OTDR** (`Optical Time Domain Reflectometer`) plots backscatter distance vs loss (`dB`) to pinpoint macrobends (higher loss at `1550 nm` than `1310 nm`!), dirty connectors (high reflectance spike), and breaks. **Eye-Safety Rule:** NEVER look into live fiber or inspect Class 1M/3R `ER`/`ZR`/EDFA ports with an unshielded optical microscope—always use a digital video fiber inspection probe and clean with One-Click cleaners!'
        }
      ],
      architectureDetails: [
        'Link Budget Verification Before Ordering Optics: Always calculate worst-case margin using **Minimum Tx** minus **Minimum Rx Sensitivity** (`SFP-10G-LR`: `-8.2 dBm - (-14.4 dBm) = 6.2 dB` max loss; `SFP-10G-ER`: `-4.7 dBm - (-15.8 dBm) = 11.1 dB` max loss) rather than typical datasheet numbers! Count every patch-panel bulkhead pair (`0.5 dB` typical worst-case TIA-568 allowance, `0.75 dB` conservative) plus future fusion-splice repairs (`3.0 dB` safety margin).',
        'Preconditions & Platform Limits: Confirm single-mode (`OS2`, yellow jacket, 9/125 um) vs multimode (`OM3/OM4`, aqua/violet jacket, 50/125 um) fiber matching—connecting an `SMF` 1310 nm `LR` optic directly to `OM3` MMF without a mode-conditioning patch cord triggers differential mode delay (`DMD`) and severe jitter/drops past ~30–100m. On IOS-XE, `transceiver type all` / `monitoring` DOM polling defaults enabled on Cisco-coded optics; non-DOM passive DACs report `N/A`.',
        'Operational Risk Warning: Installing `10GBASE-ER` or `10GBASE-ZR` transceivers on short campus dark-fiber spans (<10–15 km) without testing optical Rx power first with an optical power meter (`OPM`) risks blinding or permanently degrading sensitive Avalanche Photodiode (`APD`) receivers! Likewise, bending `1550 nm` single-mode cords past their ~30 mm minimum bend radius inside congested rack managers induces huge wavelength-dependent attenuation.',
        'Deterministic Rollback: Keep pre-cutover DOM baseline snapshots (`show interfaces transceiver detail` saved per port) and labeled `5 dB` / `10 dB` LC single-mode attenuators in every MDF spare kit. If an upgraded `ER`/`ZR` span reports `Rx Power ++ High Alarm` or burst `CRC` errors, immediately `shutdown` the link before damage occurs, install symmetric fixed LC attenuators on **both Rx ports** (verify with OPM first!), clean all ferrules, and restore traffic cleanly.'
      ],
      cliConfigs: [
        {
          title: 'IOS-XE Optical DOM Threshold Monitoring & Syslog Alert Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
          code: `! === Verify DOM Polling & Threshold Violation Syslog Reporting ===
transceiver type all
 monitoring
 monitoring interval 300
!
! Check instantaneous optical levels & alarms per interface:
! show interfaces TenGigabitEthernet1/1/1 transceiver detail
! show interfaces TenGigabitEthernet1/1/1 transceiver properties
!
! === Recommended Fixed LC Attenuator Sizing Verification (Lab Note) ===
! Example: 10GBASE-ZR Tx (+2.0 dBm) across 3km SMF (~0.8 dB fiber + 1.0 dB connectors)
! Raw Rx = +2.0 - 1.8 = +0.2 dBm (EXCEEDS ZR Rx Overload -7.0 dBm!)
! Insert 15 dB Inline LC Attenuator on RX -> Clean Rx = +0.2 - 15.0 = -14.8 dBm`
        },
        {
          title: 'DOM Telemetry, Laser Bias & CRC Correlation Diagnostic Suite',
          platform: 'Cisco IOS-XE 17.15',
          code: `show interfaces TenGigabitEthernet1/1/1 transceiver detail
show interfaces TenGigabitEthernet1/1/2 transceiver detail
show interfaces transceiver
show interfaces TenGigabitEthernet1/1/1 counters errors
show inventory raw
show logging | include TRANSCEIVER|OPTIC|SFP|XCVR`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show interfaces Te1/1/1 transceiver detail` reports `Temperature: 36.2 C`, `Voltage: 3.31 V`, `Current: 22.4 mA`, `Tx Power: -2.1 dBm`, and `Rx Power: -13.4 dBm` (all fields clear of `++` / `--` alarms after inserting a `10 dB` Rx attenuator on a short `ER` span), while `CRC` counters remain `0`.',
      comparisonTable: {
        title: 'Cisco 10GBASE Optical Specifications & Budget Matrix',
        headers: ['Optic PID', 'Wavelength & Fiber', 'Tx Range (dBm)', 'Rx Sens / Overload (dBm)', 'Worst-Case Power Budget'],
        rows: [
          ['`SFP-10G-SR-S`', '850 nm MMF (`OM3/OM4`)', '`-7.3` to `-1.0`', '`-9.9` / `-1.0`', '`2.6 dB` (`300m OM3 / 400m OM4`)'],
          ['`SFP-10G-LR-S`', '1310 nm SMF (`OS2`)', '`-8.2` to `+0.5`', '`-14.4` / `+0.5`', '`6.2 dB` (`10 km` rated)'],
          ['`SFP-10G-ER-S`', '1550 nm SMF (`OS2`)', '`-4.7` to `+4.0`', '`-15.8` / `-1.0`', '`11.1 dB` (`40 km` rated; atten <15 km)'],
          ['`SFP-10G-ZR-S`', '1550 nm SMF (`OS2`)', '`0.0` to `+4.0`', '`-24.0` / `-7.0`', '`24.0 dB` (`80 km` rated; MUST atten short!)']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A 10GBASE-ER dark-fiber link over a 3 km campus patch exhibits massive ingress CRC errors and Rx High Alarm (+2.4 dBm) in DOM telemetry',
          causes: [
            'The remote `SFP-10G-ER` transmitter launches `+3.6 dBm` across only `1.2 dB` of path loss (`3 km * 0.25 dB/km + 0.45 dB`), delivering `+2.4 dBm` against a `-1.0 dBm` receiver overload limit.',
            'Photodiode saturation clips optical pulses and triggers severe ingress FCS/CRC errors.'
          ],
          resolution: [
            'Shut down the link immediately to protect the receiver photodiode, then measure actual incoming light with an optical power meter.',
            'Install a fixed `10 dB` LC single-mode attenuator directly on the **Rx** port of each optic (`+2.4 - 10 = -7.6 dBm`, safely inside `-15.8` to `-1.0 dBm`), re-enable, and verify `CRC` errors drop to zero.'
          ]
        },
        {
          symptom:
            'A 15 km single-mode 10GBASE-LR trunk drops from -6.8 dBm to -19.5 dBm Rx power overnight while local Tx power and laser bias current stay completely normal',
          causes: [
            'A splice enclosure water ingress, accidental patch-cord macrobend inside a crowded tray, or uncleaned bulkhead connector introduced `~12.7 dB` of external path loss.',
            'Note `10GBASE-LR` only budgets `6.2 dB` (`-8.2` to `-14.4 dBm`); at 15 km (`~5.25 dB` fiber loss alone), any minor disturbance pushes Rx below `-14.4 dBm` sensitivity.'
          ],
          resolution: [
            'Verify remote switch DOM `Tx Power` (`show interfaces transceiver detail`) to rule out remote laser failure, then clean all accessible MDF/IDF LC connectors and inspect patch-cord bend radii.',
            'Dispatch fiber technicians with a dual-wavelength (`1310/1550 nm`) **OTDR** to locate the exact kilometer offset of the macrobend/splice loss, and upgrade to `10GBASE-ER` optics (`11.1 dB` budget) for proper 15 km aging margin.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Walk through the exact optical link budget math for a 22 km OS2 single-mode 1310 nm 10GBASE-LR span containing 4 LC connector pairs and 6 fusion splices (Tx Min = -8.2 dBm, Rx Sensitivity = -14.4 dBm). Does this span pass with a 3 dB aging margin?',
          a: 'Calculate total path loss: `(22 km × 0.35 dB/km) = 7.7 dB` fiber loss + `(4 pairs × 0.5 dB) = 2.0 dB` connector loss + `(6 splices × 0.1 dB) = 0.6 dB` splice loss + `3.0 dB` aging margin = **`13.3 dB` total required budget**. Meanwhile, `SFP-10G-LR` offers only `(-8.2 dBm) - (-14.4 dBm) = 6.2 dB` worst-case budget! The span fails by `7.1 dB` and requires `10GBASE-ER` (`1550 nm`: `22 × 0.25 = 5.5 dB` + `2.6 dB` + `3.0 dB` = `11.1 dB`, matching ER’s `11.1 dB` budget).',
          difficulty: 'Principal'
        },
        {
          q: 'Why does connecting two 10GBASE-ZR (Tx 0 to +4 dBm, Rx Overload -7 dBm) transceivers over a 2-meter patch cable inside an MDF cause severe CRC errors or transceiver failure, and what exact inline component fixes it?',
          a: 'Over a 2-meter patch cord (~0.5 dB connector loss), a `ZR` transmitter launching `+2 dBm` delivers `+1.5 dBm` into a sensitive APD photodiode rated for `-7 dBm` maximum input—overdriving it by `+8.5 dB`. This optical overload saturates the amplifier, distorting waveform edges (`CRC` floods) and risking permanent receiver damage. Insert a fixed **inline LC single-mode optical attenuator** (e.g., `10 dB` or `15 dB` on each Rx leg) to drop Rx power safely to `-13.5 dBm`.',
          difficulty: 'Principal'
        },
        {
          q: 'On a Catalyst 9500 show interfaces transceiver detail output, Rx power is still -5.2 dBm (within normal thresholds), yet Laser Bias Current has climbed to the High Warning (+W) threshold. What does this predict?',
          a: 'Transceiver automatic power control (APC) increases electrical drive current (`Laser Bias mA`) to force an aging or thermally stressed laser diode to maintain nominal optical Tx output (`dBm`). Seeing Laser Bias hit High Warning while optical Tx/Rx still appear green predicts imminent catastrophic laser death within days or weeks—proactively schedule an optic swap before an unplanned outage occurs.',
          difficulty: 'Senior'
        },
        {
          q: 'Why do 1550 nm (ER/ZR) optics exhibit lower fiber attenuation per kilometer (~0.25 dB/km) than 1310 nm (LR, ~0.35 dB/km), yet are far more sensitive to tight patch-cord macrobends in congested cable trays?',
          a: 'Rayleigh scattering drops sharply at longer wavelengths (`1550 nm` vs `1310 nm`), yielding lower per-kilometer attenuation across straight single-mode glass. However, the longer `1550 nm` optical mode field diameter penetrates slightly further into the fiber cladding, so exceeding the minimum bend radius (`~30 mm`) lets light leak rapidly out of the core—meaning an OTDR trace shows dramatically higher bend loss at `1550 nm` than at `1310 nm`.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Optical Budget Audit, DOM Bias Inspection & Attenuator Sizing',
        objectives: [
          'Compute complete dB/dBm path loss budgets for 10GBASE-LR vs 10GBASE-ER campus links.',
          'Correlate DOM Tx/Rx power and Laser Bias Current against CRC counters.'
        ],
        steps: [
          'Inventory a real or modeled 12 km SMF ring (3 patch panels = 6 connector pairs, 4 splices) and compute worst-case loss at 1310 nm vs 1550 nm including a 3.0 dB aging margin.',
          'Determine why `SFP-10G-LR` fails budget validation and size an `SFP-10G-ER` pair plus any required Rx attenuator if short-path test mode (`< 2 km`) is staged in lab.',
          'Inspect `show interfaces transceiver detail` across active fiber uplinks and flag any optic exceeding `70%` toward High Bias Warning or Low Rx Warning.',
          'Verify One-Click cleaning protocol and never inspect live SMF ports directly without optical filtering.'
        ]
      },
      references: [
        {
          label: 'Cisco 10-Gigabit Ethernet Transceiver Modules Data Sheet (Tx/Rx dBm & Budget Specs)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.html'
        },
        {
          label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet (Optical Budgets & DOM Specs)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Troubleshooting Hardware & Optics (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/troubleshooting_for_interface_and_hardware_components.html'
        }
      ]
    },
    3
  );

  // ---------------------------------------------------------------------------
  // 9. c9k-poe-standards-lldp-ap
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subOpticsPoE,
    {
      id: 'c9k-poe-standards-lldp-ap',
      title: 'IEEE 802.3af/at/bt (PoE/PoE+/UPOE/UPOE+), LLDP-MED Negotiation & Perpetual/Fast PoE',
      level: 'Senior',
      studyTime: '2.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Prevent Wi-Fi 6E/7 AP low-power degraded modes caused by missing LLDP-MED/CDP PoE TLVs, fix inrush Imax port trips via 2x-mode, size 802.3bt 60W/90W power classes accurately, and keep cameras/APs energized across IOS-XE xFSU reloads via Perpetual & Fast PoE.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'PoE', '802.3bt', 'UPOE+', 'LLDP-MED', 'Perpetual PoE', 'Fast PoE'],
      overview:
        'Modern Wi-Fi 6E/7 access points, motorized PTZ cameras, and building IoT luminaires routinely cross the `30W` 802.3at PoE+ boundary into `60W` (802.3bt Type 3 / Cisco UPOE) and `90W` (802.3bt Type 4 / Cisco UPOE+). Because physical Layer 1 resistor classification often stops at 15.4W/30W on pre-bt endpoints or multi-event handshakes, **Data-Link LLDP-MED (`Power-via-MDI TLV`)** or **CDP** becomes mandatory to unlock full AP radios. Meanwhile, disabling `lldp run`, hitting startup inrush `Imax` spikes, or forgetting Perpetual/Fast PoE drops entire floors during warm IOS-XE upgrades.',
      keyConcepts: [
        {
          term: 'IEEE 802.3af / 802.3at / Cisco UPOE / IEEE 802.3bt Type 3 & Type 4',
          detail:
            '`802.3af` (Type 1, Class 0–3): **15.4W PSE** / 12.95W PD (2-pair). `802.3at` (Type 2 PoE+, Class 4): **30.0W PSE** / 25.5W PD (2-pair). `Cisco UPOE` (pre-bt) & `802.3bt Type 3` (Class 5–6): **60.0W PSE** / 51.0W PD (4-pair). `802.3bt Type 4` (`Cisco UPOE+`, Class 7–8): **90.0W PSE** / **71.3W PD** over all 4 copper pairs.'
        },
        {
          term: 'Hardware Classification vs LLDP-MED / CDP TLV Power Negotiation',
          detail:
            'At link-up, the switch measures the PD’s `24.9 kOhm` signature and executes 1-event (802.3af), 2-event (802.3at), or multi-event (802.3bt) hardware classification. High-power Cisco APs (e.g., C9136/C9166) frequently boot initially at 15.4W/30W and transmit **LLDP `Power-via-MDI` TLVs** (or CDP) to negotiate 45W–60W dynamically. If `lldp run` is disabled or `power inline` blocks TLVs, the AP stays functional in **degraded mode** (disabling 6 GHz radios or dropping 4x4 MIMO to 2x2)!'
        },
        {
          term: 'Inrush Current Mitigation (`power inline port 2x-mode`)',
          detail:
            'Certain third-party cameras, motorized sensors, and PoE LED controllers exhibit high capacitive inrush spikes at boot that exceed standard hardware `Imax` limits even when steady draw is `<20W`, tripping `%ILPOWER-3-CONTROLLER_PORT_ERR: Power Controller reports power Imax error detected`. Configuring `power inline port 2x-mode` doubles the port’s allowable startup inrush threshold (requires `shutdown` / `no shutdown` to initialize the PoE controller).'
        },
        {
          term: '`power inline auto` vs `power inline static max <mW>` Budget Impact',
          detail:
            '`power inline auto` (default) reserves only the negotiated class wattage (e.g., 15.4W or LLDP-requested 42.5W) from the switch pool. `power inline static max 60000` hard-locks 60W out of the PoE pool permanently—even if the port sits unplugged or hosts an 8W IP phone—halving usable closet capacity unnecessarily.'
        },
        {
          term: 'Perpetual PoE (`perpetual-poe-ha`) & Fast PoE (`fast-poe`)',
          detail:
            '**Perpetual PoE** keeps the hardware PoE controller rails energized continuously across planned **IOS-XE warm reloads and xFSU** upgrades so Wi-Fi APs, badge readers, and IP cameras never reboot during switch software maintenance. **Fast PoE** stores port power commitments in NVRAM so after an **unplanned AC blackout**, the switch restores PoE output within **15–20 seconds** of power return—long before IOS-XE finishes booting.'
        }
      ],
      architectureDetails: [
        'Mandatory LLDP/CDP Governance for Wi-Fi 6E/7 Closets: Never strip `lldp run` from campus access switches deploying multi-radio Wi-Fi 6E/7 APs—even when CDP is active—because Cisco and third-party APs rely on IEEE 802.3at/bt LLDP TLVs (`tlv-select power-management`) to negotiate fractional watts (e.g., 42.5W instead of wasting 60W) and verify dual-PSE/UPOE+ capability before enabling 6 GHz radios and USB/IoT modules.',
        'Preconditions & Platform Limits: Perpetual PoE (`power inline port perpetual-poe-ha`) and Fast PoE (`power inline port fast-poe`) require Catalyst 9300/9400 PoE-capable hardware (`-P`, `-U`, `-H`, `-UXM`, `-HX` PIDs—NOT data-only `-T` models) and remain effective across warm software reloads/xFSU ONLY if the switch itself keeps AC/DC input power uninterrupted (for Perpetual PoE) or uses supported NVRAM retention (for Fast PoE). Note that IOS-XE hardware microcode updates to the PoE controller firmware itself (rare across major train jumps) can still force a one-time PoE controller reset.',
        'Operational Risk Warning: Enabling `power inline port 2x-mode` indiscriminately across non-compliant splitter cables or damaged horizontal wiring masks short-circuit protection margins—use `2x-mode` strictly on verified PDs throwing `Imax` inrush errors after confirming clean TDR pair health! Similarly, forcing `power inline four-pair forced` on legacy 2-pair passive injectors risks damaging non-standard endpoints.',
        'Deterministic Rollback: Snapshot `show power inline` and `show lldp neighbors detail` before modifying port PoE policies (`copy running-config flash:pre-poe.cfg`). If `2x-mode` or `static` allocation causes PoE pool exhaustion (`%ILPOWER-5-IEEE_DISCONNECT` / denial on adjacent ports), immediately restore `power inline auto`, clear `no power inline port 2x-mode` followed by `shutdown` / `no shutdown`, and re-enable `lldp run` globally.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 UPOE+ LLDP-MED, Perpetual/Fast PoE & 2x-Mode Inrush Config',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / C9300X)',
          code: `! === 1. Enable Global LLDP for 802.3at/bt Power-via-MDI TLVs ===
lldp run
!
! === 2. Wi-Fi 6E/7 AP Port: UPOE+, LLDP Negotiation, Perpetual & Fast PoE ===
interface range TenGigabitEthernet1/0/1 - 12
 description WIFI6E-AP-UPOE-PERPETUAL-FAST
 switchport access vlan 50
 switchport mode access
 power inline auto
 power inline port perpetual-poe-ha
 power inline port fast-poe
 lldp transmit
 lldp receive
!
! === 3. Third-Party PTZ Camera Port with Startup Inrush 2x-Mode ===
interface GigabitEthernet1/0/20
 description OUTDOOR-PTZ-CAMERA-2X-INRUSH
 switchport access vlan 60
 switchport mode access
 power inline auto
 power inline port 2x-mode
 power inline port perpetual-poe-ha
! Remember: toggle shut / no shut once after adding 2x-mode!`
        },
        {
          title: 'PoE Allocation, LLDP Power TLV, Perpetual/Fast PoE & Fault Verification',
          platform: 'Cisco IOS-XE 17.15',
          code: `show power inline
show power inline detail
show power inline TenGigabitEthernet1/0/1 detail
show power inline police
show lldp neighbors TenGigabitEthernet1/0/1 detail
show logging | include ILPOWER|POWER|POE`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show power inline` shows `Te1/0/1` allocating `45.0W` (`Class 6` / `802.3bt Type 3`) via LLDP `Power-via-MDI` negotiation while `Power Budget` remains healthy; `show power inline Te1/0/1 detail` confirms `Perpetual PoE: enabled`, `Fast PoE: enabled`, and zero `Imax` / `Tstart` controller errors.',
      comparisonTable: {
        title: 'IEEE & Cisco PoE Standards Comparison (Cat 9300 UPOE+)',
        headers: ['Standard', 'Max PSE Output', 'Max PD Power', 'Copper Pairs Used', 'Negotiation & Typical Endpoint'],
        rows: [
          ['IEEE `802.3af` (Type 1)', '15.4 W', '12.95 W', '2 pairs', '1-event HW class; basic IP phones, badge readers'],
          ['IEEE `802.3at` (Type 2 PoE+)', '30.0 W', '25.5 W', '2 pairs', '2-event HW + LLDP/CDP; fixed cameras, Wi-Fi 5 APs'],
          ['Cisco `UPOE` (Pre-bt)', '60.0 W', '51.0 W', '4 pairs', '2-event + LLDP/CDP (`>30W`); Wi-Fi 6 APs, thin clients'],
          ['IEEE `802.3bt` Type 3', '60.0 W (Class 5–6)', '45.0 / 51.0 W', '4 pairs', 'Multi-event HW + LLDP; Wi-Fi 6E APs, videoconferencing'],
          ['IEEE `802.3bt` Type 4 (`UPOE+`)', '90.0 W (Class 7–8)', '71.3 W', '4 pairs', 'Multi-event HW + LLDP; Wi-Fi 7 APs, PTZ heaters, LEDs']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'Cisco Catalyst 9136/9166 access points reboot cleanly after switch maintenance yet report Low Power Degraded Mode in WLC while show power inline displays 15.4W IEEEPD',
          causes: [
            '`lldp run` or interface-level `lldp transmit/receive` was disabled on the switch (or `cdp` disabled simultaneously), blocking the AP’s LLDP `Power-via-MDI` request for `45W–60W`.',
            'Interface PoE was statically capped via `power inline auto max 15400` or `power inline port poe-ha` interaction on an old template.'
          ],
          resolution: [
            'Run `show power inline <intf> detail` and `show lldp neighbors <intf> detail` to verify whether `Power-via-MDI` TLVs are exchanged.',
            'Enable `lldp run` globally (plus `lldp transmit` / `lldp receive` on AP ports) and remove any low `max` wattage caps (`power inline auto`), then verify the AP steps up to `45W–60W` without rebooting.'
          ]
        },
        {
          symptom:
            'Third-party outdoor PTZ PoE cameras fail intermittently at boot with %ILPOWER-3-CONTROLLER_PORT_ERR Imax detected despite ample switch PoE budget',
          causes: [
            'Motor calibration and IR-illuminator capacitor charging on the third-party camera trigger a brief startup inrush spike exceeding the switch controller’s standard `1x` current limit.',
            '`2x-mode` was applied in config without bouncing the interface (`shutdown` / `no shutdown`) to reprogram the PoE controller.'
          ],
          resolution: [
            'Inspect `show logging | include ILPOWER` and `show power inline <intf> detail` for `Power Controller reports power Imax error` or `Power Denied`.',
            'Confirm clean horizontal copper pairs with TDR during a window, configure `power inline port 2x-mode`, and execute `shutdown` then `no shutdown` on the camera port so the controller accepts startup inrush.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'A Cisco Wi-Fi 6E access point boots on a C9300-48U switch, associates to the C9800 WLC cleanly, yet disables its 6 GHz radio and operates in 2x2 degraded RF mode while show power inline shows only 15.4W allocated. Why?',
          a: 'Many enterprise APs complete initial Layer 1 hardware classification at 15.4W (`802.3af`) or 30W (`802.3at`) to boot their OS, then use **LLDP-MED (`Power-via-MDI TLV`)** or CDP to ask the switch for full `45W–60W` before powering up all radio chains (`4x4 MIMO`, `6 GHz`, and USB/BLE). If `lldp run` is off or blocked, the switch denies the higher allocation and the AP deliberately operates in degraded low-power RF mode.',
          difficulty: 'Senior'
        },
        {
          q: 'What is the difference between Perpetual PoE and Fast PoE on a Catalyst 9300 switch during an IOS-XE xFSU upgrade vs a building electrical power outage?',
          a: '**Perpetual PoE** (`perpetual-poe-ha`) keeps PoE output rails continuously live across planned software reloads, crashes, and **xFSU** upgrades as long as the switch chassis keeps AC power—preventing APs and cameras from ever dropping or rebooting. **Fast PoE** (`fast-poe`) applies after a **cold AC blackout**: it reads saved port allocations from NVRAM to restore PoE within ~15–20 seconds of wall power return, before IOS-XE finishes booting.',
          difficulty: 'Senior'
        },
        {
          q: 'Why does a non-standard PoE camera or LED PoE luminaire occasionally trip %ILPOWER-3-CONTROLLER_PORT_ERR: Imax error during boot despite drawing only 18W steady-state, and how does power inline port 2x-mode fix it?',
          a: 'Switch PoE controllers enforce sub-millisecond hardware overcurrent thresholds (`Imax`) to protect PSE silicon against short circuits. Non-compliant capacitive/inductive motors or heaters inside third-party PDs draw a sharp startup current pulse above standard `Imax` limits even when steady power stays 18W. Configuring `power inline port 2x-mode` (followed by a port `shut`/`no shut`) doubles the permitted transient inrush threshold.',
          difficulty: 'Principal'
        },
        {
          q: 'Why do power inline static max 30000 reservations shrink the usable PoE port density of a closet compared to power inline auto with LLDP-MED?',
          a: '`power inline static max 30000` deducts 30.0W permanently from the switch’s global PoE pool the moment the CLI command is saved—even if the port is `notconnect` or connected to a 7W phone. Conversely, `power inline auto` paired with LLDP-MED negotiates fine-grained `0.1W` increments (for example, granting 18.2W instead of 30W or 42.5W instead of 60W), freeing stranded watts to support more endpoints without adding PSUs.',
          difficulty: 'Senior'
        }
      ],
      labExercise: {
        title: 'Lab: Validate LLDP-MED PoE Upgrade, 2x-Mode & Perpetual PoE Reload Persistence',
        objectives: [
          'Demonstrate how disabling vs enabling `lldp run` changes allocated wattage on a multi-radio AP port.',
          'Configure `perpetual-poe-ha` and `fast-poe` and verify hardware PoE state preservation during a warm reload.'
        ],
        steps: [
          'Attach an LLDP-capable AP or PoE tester to `Te1/0/1` with `no lldp run` (and `no cdp enable`); record `show power inline` staying capped at hardware class.',
          'Enable `lldp run` globally and verify `show lldp neighbors Te1/0/1 detail` + `show power inline` dynamically raise the allocated budget.',
          'Configure `power inline port perpetual-poe-ha` and `power inline port fast-poe`, verify `show power inline Te1/0/1 detail` flags both enabled.',
          'During a lab reload (`reload`), observe that the connected PD stays powered uninterrupted across the IOS-XE boot sequence.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Configuring PoE (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_poe.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Perpetual PoE & Fast PoE (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_perpetual_poe_and_fast_poe.html'
        },
        {
          label: 'Cisco Catalyst 9300 System Management Guide — Extended Fast Software Upgrade (xFSU) (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/extended-fast-software-upgrade-xfsu.html'
        }
      ]
    },
    2.5
  );

  // ---------------------------------------------------------------------------
  // 10. c9k-poe-psu-derating-stackpower
  // ---------------------------------------------------------------------------
  addTopic(
    cisco,
    catDef,
    subOpticsPoE,
    {
      id: 'c9k-poe-psu-derating-stackpower',
      title: 'Catalyst 9300 PoE PSU Selection, 115V vs 230V Derating & StackPower N+1 Architecture',
      level: 'Principal',
      studyTime: '3.5h',
      reviewDate: '2026-12-18',
      designBrief:
        'Architect Catalyst 9300/9300X/9300LM power closets using verified datasheet PSU budgets, factor 1900W@230V vs 1500W@115V input voltage derating, design 4-switch StackPower Share vs Redundant N+1 pools across dual UPS circuits, and prevent PoE exhaustion.',
      tags: ['IOS-XE 17.15', 'Catalyst 9300', 'C9300X', 'C9300LM', 'StackPower', '1900WAC-P', 'PSU Derating'],
      overview:
        'High-density UPOE+ deployments fail silently during electrical planning when architects copy maximum datasheet PoE figures blindly without accounting for `115V vs 230V AC` PSU derating, chassis base power overhead, `C9300LM` vs `C9300` PSU incompatibility, and StackPower redundancy math. A `PWR-C1-1900WAC-P` delivers `1900W` on `230V` circuits yet derates to **`1500W` on standard North American `115V` circuits**—slashing `800W` from a dual-PSU `C9300X-48HX` closet before StackPower `N+1` redundancy even reserves a single backup PSU!',
      keyConcepts: [
        {
          term: 'Catalyst 9300 PSU Lineup & `1900WAC-P` `230V` vs `115V` Derating',
          detail:
            'Standard modular C9300/C9300X Platinum AC PSUs include `PWR-C1-350WAC-P` (`350W`), `715WAC-P` (`715W`), `1100WAC-P` (`1100W`), and `1900WAC-P` (**1900W @ 230V AC** vs **derated 1500W @ 115V AC**). Fixed-uplink **`C9300LM`** switches use a physically distinct PSU family—**`PWR-C6-600WAC` (600W)** and **`PWR-C6-1KWAC` (1000W)**—that cannot swap with `PWR-C1` spares and lack StackPower ports.'
        },
        {
          term: 'Verified C9300 / C9300X Datasheet Available PoE Budgets',
          detail:
            'Chassis system+fan overhead varies significantly by ASIC/mGig PHY density: **`C9300-48P`** delivers **437W** (`1x 715W`), **822W** (`1x 1100W`), **1172W** (`1100W+350W`), and **1440W** (full 48x 30W PoE+); **`C9300-48H`** (UPOE+) delivers **822W** (`1x 1100W`), **1622W** (`1x 1900W@230V`), up to **2880W** max; **`C9300X-48HX`** (mGig UPOE+) delivers **590W** (`1x 1100W` default), **1390W** (`1x 1900W@230V`), up to **3290W** (`2x 1900W@230V`).'
        },
        {
          term: 'Cisco StackPower: Up to 4 Switches per Ring & 8-Member Stack Split',
          detail:
            'StackPower interconnects PSUs across **up to 4 switches** in a shared DC ring (`C9300-SPWR-30CM` / `150CM` cables; `C9300L` and `C9300LM` have NO StackPower). An 8-member StackWise-480/1T data stack MUST be partitioned into **two independent 4-switch StackPower pools** (`power1` on members 1–4, `power2` on members 5–8)—connecting 5+ switches into one StackPower ring fails validation.'
        },
        {
          term: 'StackPower Modes: `Share` (`power-sharing`) vs `Redundant` (`N+1`)',
          detail:
            '`mode power-sharing` (default `Share`) pools 100% of PSU capacity after chassis overhead—maximizing PoE watts while shedding ports if a PSU fails beyond remaining headroom. **`mode redundant`** reserves the wattage of the **single largest PSU** in the power pool (e.g., `1900W` if mixed with `1100W`!) so losing ANY single PSU drops zero PoE endpoints, automatically transitioning to Share mode until replaced.'
        },
        {
          term: 'Dual-UPS Circuit Diversity & Worst-Case PoE Exhaustion Math',
          detail:
            'Always wire **PSU-A** of every switch to **UPS/Panel A** and **PSU-B** to **UPS/Panel B** (mindful that `PWR-C1-1900WAC-P` uses IEC C20/C19 vs C14/C15 cords and `1500W` ceiling on 115V). Compute **Survivable PoE Budget** = `(Total Installed PSU Watts @ Actual Line Voltage) - (Sum of Chassis Base Power) - (Largest Single PSU Wattage)`—and verify `Remaining PoE >= Peak Demand + 15%` before commissioning closets.'
        }
      ],
      architectureDetails: [
        'Heterogeneous PSU Mixing Penalty Under StackPower Redundant Mode: Because StackPower `mode redundant` subtracts the **single largest installed PSU** across the entire 4-switch pool as backup reserve, placing ONE `1900WAC-P` alongside seven `1100WAC-P` supplies reserves `1900W`—wasting `800W` of reserve capacity if only `1100WAC-P` fails! Keep PSU sizes uniform within each 4-switch StackPower pool (`all 1100WAC-P` or `all 1900WAC-P`) for optimal efficiency.',
        'Preconditions & Platform Limits: StackPower (`stack-power stack <name>`) requires matching Catalyst 9300/9300X switches (`<= 4` per ring, closed ring strongly recommended over open daisy-chain for single-cable fault survival) and NEVER interoperates with `C9300L`, `C9300LM`, or legacy 3850 StackPower XPS loops across incompatible chassis generations. Verify electrical panel breaker sizing (`20A @ 208/230V` receptacles for `1900WAC-P` full 1900W output, since standard `15A/115V` circuits trip or derate to 1500W!).',
        'Operational Risk Warning: Running high-density UPOE+ closets in StackPower `mode power-sharing` (default) without `mode redundant` creates a false sense of security when `show power inline` displays large `Remaining(W)` headroom: the moment a PSU fails or a maintenance team pulls one UPS leg offline, the closet immediately drops below active PoE load and starts shedding ports arbitrarily based on port priority (`power inline port priority high|low`) unless `mode redundant` was enforced upfront.',
        'Deterministic Rollback: Document `show stack-power` and `show power inline` baselines (`copy running-config flash:pre-stackpower.cfg`) before changing StackPower modes or adding switches. If switching a live StackPower pool from `power-sharing` to `mode redundant` forces immediate PoE load shedding because peak load exceeds `(Total - Largest PSU)`, revert immediately with `mode power-sharing` until additional PSUs or second UPS circuits are installed, and assign `power inline port priority high` to critical APs and life-safety cameras.'
      ],
      cliConfigs: [
        {
          title: 'Catalyst 9300 StackPower N+1 Redundant Pool & Port Priority Policy',
          platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / C9300X)',
          code: `! === 1. Configure 4-Switch StackPower Pool in Redundant N+1 Mode ===
! (For an 8-switch data stack: create stack1 for Sw 1-4 and stack2 for Sw 5-8)
stack-power stack POD_A_PWR1
 mode redundant
 standalone-threshold 0
!
stack-power switch 1
 stack-power stack POD_A_PWR1
stack-power switch 2
 stack-power stack POD_A_PWR1
stack-power switch 3
 stack-power stack POD_A_PWR1
stack-power switch 4
 stack-power stack POD_A_PWR1
!
! === 2. Assign Deterministic PoE Priority for Multi-PSU Failure Survivability ===
interface range TenGigabitEthernet1/0/1 - 12
 description CRITICAL-WIFI6E-APS
 power inline port priority high
!
interface range GigabitEthernet1/0/13 - 48
 description STANDARD-DESK-PHONES
 power inline port priority low`
        },
        {
          title: 'StackPower Ring Topology, PSU Input Voltage Derating & PoE Remaining Audit',
          platform: 'Cisco IOS-XE 17.15',
          code: `show stack-power
show stack-power detail
show stack-power load-shedding
show env power all
show power inline
show power inline priority
show inventory | include PWR-`
        }
      ],
      expected:
        'Simulated evidence (offline lab model): `show stack-power` confirms `Power stack name: POD_A_PWR1`, `Stack Mode: Redundant`, `Topology: Ring` across switches `1–4` with `Reserved Power` equal to the single largest PSU (`1100W` or `1900W`); `show env power all` reports `OK` across both PSU bays and highlights `1500W` max rating if `PWR-C1-1900WAC-P` sits on `115V AC` input.',
      comparisonTable: {
        title: 'Catalyst 9300 / 9300X / 9300LM PSU & PoE Capacity Matrix (Datasheet Reference)',
        headers: ['Switch / PSU Model', 'Input / StackPower Support', 'Single PSU PoE Budget', 'Dual / Max PoE Budget', 'Key Design Note'],
        rows: [
          ['`C9300-48P` (PoE+ 30W)', 'Modular `PWR-C1`; StackPower YES', '437W (`715W`) / 822W (`1100W`)', '1172W (`1100+350`) / 1440W max', 'Full 48x 30W = 1440W budget'],
          ['`C9300-48H` (UPOE+ 90W)', 'Modular `PWR-C1`; StackPower YES', '822W (`1100W`) / 1622W (`1900W@230V`)', 'Up to 2880W total PoE', '~278W base chassis overhead per switch'],
          ['`C9300X-48HX` (mGig 90W)', 'Modular `PWR-C1`; StackPower YES', '590W (`1100W`) / 1390W (`1900W@230V`)', 'Up to 3290W (`2x 1900W@230V`)', '~510W base chassis+10G PHY overhead'],
          ['`PWR-C1-1900WAC-P` PSU', 'Dual-range AC (C19/C20 cord)', '1900W @230V / **1500W @115V**', '3800W@230V / 3000W@115V pair', 'Loses 400W per PSU on 115V US circuits!'],
          ['`C9300LM` (`PWR-C6`)', '`PWR-C6-600W/1KW`; **No StackPower**', '420W (`600W` 24U) / 790W (`1KW` 48U)', 'Dual internal PSU redundancy only', 'Incompatible with `PWR-C1` spare pools']
        ]
      },
      troubleshooting: [
        {
          symptom:
            'A C9300X-48HX closet equipped with dual PWR-C1-1900WAC-P PSUs sheds 60W PoE ports during peak usage despite datasheet expectations of 3290W',
          causes: [
            'The closet PDUs feed **115V AC** instead of **208V/230V AC**, automatically derating each `1900WAC-P` from `1900W` down to `1500W` (`-800W` across two PSUs -> usable PoE drops from `3290W` to `~2490W`).',
            'StackPower `mode redundant` (or `power inline static` over-allocation) reserved an additional `1500W` backup PSU, leaving only `~990W` operational PoE.'
          ],
          resolution: [
            'Run `show env power all` and `show stack-power detail` to verify actual PSU input line voltage/rated output (`1500W` vs `1900W`) and StackPower reserved watts.',
            'Provision `208V/230V` UPS feeds (`C19/C20` outlets) to unlock full `1900W` per PSU, or redistribute heavy 90W UPOE+ ports across an additional switch inside the 4-member StackPower pool.'
          ]
        },
        {
          symptom:
            'Expanding an existing 4-switch StackPower ring to a 5th Catalyst 9300 stack member causes StackPower ring errors and fails to share power across the new member',
          causes: [
            'Cisco Catalyst 9300 StackPower rings enforce a strict hardware limit of **4 switches** per StackPower pool (`stack-power stack`), even though StackWise data stacking scales to 8 members.',
            'An open daisy-chain or mismatched `C9300L`/`C9300LM` switch lacking StackPower ports was mixed into the rack.'
          ],
          resolution: [
            'Run `show stack-power` and `show switch` to verify member count and model PIDs (`C9300` vs `C9300L/LM`).',
            'Split the 5–8 member data stack cleanly into two independent closed StackPower rings (`Ring A: Sw 1–4`, `Ring B: Sw 5–8`) and ensure uniform dual PSUs inside each pool.'
          ]
        }
      ],
      interviewQA: [
        {
          q: 'Why can deploying a C9300X-48HX with dual PWR-C1-1900WAC-P power supplies in a standard North American 115V/15A IDF closet still leave the closet short of its 3290W datasheet PoE budget even before adding StackPower redundancy?',
          a: 'The `PWR-C1-1900WAC-P` delivers `1900W` **only on 200–240V AC** (`3290W` PoE after `~510W` chassis+mGig PHY overhead). When plugged into `100–120V AC` (`115V` nominal), the PSU internally derates output capacity to **`1500W` per PSU**—reducing total input by `800W` (`3000W - 510W = 2490W` max PoE)—and requires high-amperage 20A circuits/C19 cords rather than standard 15A office outlets.',
          difficulty: 'Principal'
        },
        {
          q: 'In a 4-switch StackPower pool containing two 1900WAC-P (@ 230V) and six 1100WAC-P PSUs configured in mode redundant, how many watts does IOS-XE reserve from the usable pool, and what happens the instant one 1900WAC-P fails?',
          a: 'StackPower `mode redundant` always subtracts the wattage of the **single largest PSU** in the power stack—so IOS-XE reserves `1900W` (`(2×1900 + 6×1100) = 10,400W` gross minus chassis overheads minus `1900W` reserve). The instant one `1900WAC-P` fails, zero PoE ports drop because the `1900W` reserve absorbs the loss, and StackPower transitions automatically into `power-sharing` mode until the failed PSU is replaced.',
          difficulty: 'Principal'
        },
        {
          q: 'An 8-member Catalyst 9300 data stack needs StackPower redundancy. How must you cable the StackPower ring, and why do C9300L and C9300LM models change your IDF spares strategy?',
          a: 'A single StackPower ring supports at most **4 switches**, so an 8-member StackWise data stack must be cabled as **two separate 4-switch StackPower rings** (Switches `1–4` in Pool A and `5–8` in Pool B). Furthermore, `C9300L` lacks StackPower completely, and `C9300LM` both lacks StackPower AND uses a separate `PWR-C6-600WAC` / `PWR-C6-1KWAC` PSU family—requiring distinct spare PSUs rather than sharing `PWR-C1` inventory.',
          difficulty: 'Senior'
        },
        {
          q: 'Walk through your capacity formula to verify whether two C9300-48H switches in StackPower mode redundant (each with 2x 1100WAC-P, 230V) can safely sustain 32 Wi-Fi 6E APs drawing 45W each plus 20 IP phones drawing 12W each after a single PSU failure.',
          a: 'Each `C9300-48H` reserves `~278W` for chassis/fans (`1100W - 822W` single-PSU datasheet budget), so two switches reserve `556W` (`4400W - 556W = 3844W` total PoE pool). In `mode redundant`, StackPower reserves one largest `1100W` PSU, leaving **`2744W` survivable PoE** (`3844 - 1100`). Required endpoint load is `(32 × 45W) + (20 × 12W) = 1440W + 240W = 1680W`. Since `1680W <= 2744W` (`1064W` headroom), the pair survives any single PSU failure on dual UPS feeds with zero port shedding.',
          difficulty: 'Principal'
        }
      ],
      labExercise: {
        title: 'Lab: Model 115V/230V PSU Derating & Configure 4-Switch StackPower N+1',
        objectives: [
          'Verify `show stack-power` Redundant vs Share mode power reservations and PoE priority shedding.',
          'Audit a closet bill of materials for `115V` vs `230V` derating and `C9300LM` PSU compatibility.'
        ],
        steps: [
          'Cable a 2-to-4 switch Catalyst 9300 StackPower pool in a closed ring (`C9300-SPWR-30CM/150CM`) and inspect `show stack-power` default `Share` mode.',
          'Configure `stack-power stack POD_A_PWR1` with `mode redundant` and confirm `Reserved Power` increases by the exact wattage of the single largest PSU.',
          'Apply `power inline port priority high` to AP ports and `low` to auxiliary ports; verify `show power inline priority` and `show env power all` voltage ratings.',
          'Simulate pulling one PSU cord in lab and confirm `mode redundant` drops zero APs while transitioning cleanly until restoration.'
        ]
      },
      references: [
        {
          label: 'Cisco Catalyst 9300 Series Switches Data Sheet (C9300/C9300X/C9300LM PSU & PoE Matrices)',
          url: 'https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9300-series-switches/nb-06-cat9300-ser-data-sheet-cte-en.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Internal Power Supplies & StackPower (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_internal_power_supplies.html'
        },
        {
          label: 'Cisco Catalyst 9300 Interface & Hardware Configuration Guide — Configuring PoE (IOS-XE 17.15)',
          url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/int_hw/b_1715_int_and_hw_9300_cg/configuring_poe.html'
        }
      ]
    },
    3.5
  );
})();
