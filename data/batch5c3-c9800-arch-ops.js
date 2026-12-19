/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Masterclass — Module 3 (20 Topics):
 * Category: enterprise-wireless-rf-masterclass
 * Subcategory: c9800-ewlc-architecture-ops (Cisco Catalyst 9800 Expert Operations — IOS-XE 17.15)
 *
 * Notice: All CLI configurations, outputs, and traces are Simulated examples aligned with
 * Cisco IOS-XE 17.15.x / Catalyst Center documentation (Device tested: 0).
 */
(() => {
  'use strict';

  const vendors = (window.LEARNING_HUB && window.LEARNING_HUB.vendors) || [];
  const cisco = vendors.find((v) => v.id === 'cisco');

  const ensureCategory = (vendor, catDef) => {
    if (!vendor) return null;
    let cat = vendor.categories.find((c) => c.id === catDef.id);
    if (!cat) {
      cat = { ...catDef, subcategories: [] };
      vendor.categories.push(cat);
    }
    return cat;
  };

  const ensureSubcategory = (vendor, catDef, subDef) => {
    const cat = ensureCategory(vendor, catDef);
    if (!cat) return null;
    let sub = cat.subcategories.find((s) => s.id === subDef.id);
    if (!sub) {
      sub = { ...subDef, topics: [] };
      cat.subcategories.push(sub);
    }
    return sub;
  };

  const addTopic = (vendor, catDef, subDef, topic, hours = 3) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'enterprise-wireless-rf-masterclass',
    name: 'Enterprise Wireless & RF Engineering (Wi-Fi 6E/7 & Catalyst 9800)',
    icon: '📶',
    summary: 'Principal-level enterprise wireless engineering: RF physics, IEEE 802.11a–be, Catalyst 9800 operations, packet analysis, industrial/warehouse Wi-Fi, Cisco-to-Aruba 2,000-AP migration, and interview defense.'
  };

  const SUB_C9800 = {
    id: 'c9800-ewlc-architecture-ops',
    name: 'Cisco Catalyst 9800 Expert Operations (IOS-XE 17.15)',
    summary: 'C9800 hardware/virtual architecture, CAPWAP/DTLS, FlexConnect, Tags/Profiles, AAA/ISE, Mobility, HA SSO, AP predownload, ISSU limits, Catalyst Center Assurance, and Radioactive Trace.'
  };

  const REFS = {
    cg1715: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/toc.html',
    bp1715: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_best_practices_9800.html',
    ha1715: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_ha_9800.html',
    rn1715: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/release-notes/rn-17-15-9800.html',
    ds9800: 'https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/datasheet-c78-742434.html',
    ds9800l: 'https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-series-wireless-controllers/s-9800-l-wireless-controller-ds.html',
    ds9800cl: 'https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9800-cl-wireless-controller-cloud/nb-06-cat9800-cl-cloud-wirel-data-sheet-ctp-en.html',
    ds9166: 'https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9166-series-access-points/catalyst-9166-series-access-points-ds.html',
    ds9176: 'https://www.cisco.com/c/en/us/products/collateral/wireless/wireless-9176-series-access-points-ds.html',
    ds9178: 'https://www.cisco.com/c/en/us/products/collateral/wireless/wireless-9178-series-access-points-ds.html',
    catcAssurance: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237.html'
  };

  // =========================================================================
  // 1. Platform Models & IOS-XE wncd Architecture
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-platform-models-arch',
    title: 'Catalyst 9800 Platform Models (40/80/L/CL/EWC), IOS-XE wncd Load-Balancing Bins & Control/Data Separation',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Catalyst 9800 appliance and virtual deployments by mapping control-plane wncd process counts, QFP/DPDK data-plane separation, and Site-Tag affinity across C9800-80, C9800-40, C9800-L, C9800-CL, and EWC.',
    tags: ['C9800', 'IOS-XE 17.15', 'wncd', 'QFP', 'DPDK', 'Architecture', 'Scale'],
    overview: 'Unlike monolithic AireOS controllers, **Catalyst 9800** runs **IOS-XE** with strict separation between **control plane** (`IOSd` + multiple **WNCd** Wireless Network Controller daemon processes + `WNCmgrd` + `smand`), **data plane** (`QFP` / Cisco QuantumFlow Processor on hardware appliances or `DPDK` virtual forwarding on C9800-CL), and **management plane** (`pubd`, `confd`, `nginx`). Each **Site Tag** binds all its APs to a single `wncd` instance, making balanced Site Tag sizing critical to avoid pegging one CPU core while sibling `wncd` cores sit idle.',
    keyConcepts: [
      { term: 'Multi-Instance wncd Process Model', detail: 'Verified wncd instance counts per platform: `C9800-L` (1), `C9800-40` (5), `C9800-80` (8), `C9800-CL` Small (1), Medium (3), Large (7). WNCmgrd assigns each joining AP to a wncd process based on Site Tag affinity and load-balancing heuristics.' },
      { term: 'Site Tag Affinity & Load Balancing Bins', detail: 'All APs sharing the same Site Tag land on the exact same `wncd` instance so intra-site roaming stays intra-process without cross-process IPC delay. On IOS-XE 17.15.x, `wireless tag site <name> load <ap-count>` (in supported builds) or properly scoped Site Tags prevents one massive 1,500-AP site from saturating a single `wncd` core on a C9800-80.' },
      { term: 'QFP vs DPDK Data Plane Separation', detail: 'Physical `C9800-40`/`C9800-80`/`C9800-L` forward CAPWAP data-plane packets in dedicated ASIC/QFP hardware (CPP/DP), whereas `C9800-CL` leverages `vNIC` DPDK poll-mode drivers on ESXi/KVM/cloud. Control-plane storms or GUI reloads in `nginx`/`confd` do not tear down established client forwarding.' }
    ],
    architectureDetails: [
      'Model selection baseline (always verify release-specific datasheet limits before procurement): `C9800-L` suits small campuses/branches (up to ~250 APs / 5,000 clients, 10 Gbps throughput); `C9800-40` targets mid-size campuses (~2,000 APs / 32,000 clients, 40 Gbps); `C9800-80` anchors large campuses (~6,000 APs / 64,000 clients, 80 Gbps); `C9800-CL` scales S/M/L (1,000 / 3,000 / 6,000 APs) depending on vCPU/RAM/SR-IOV; `EWC` (Embedded Wireless Controller on Catalyst 91xx AP) suits micro-branches (~100 APs / 2,000 clients with simplified feature parity).',
      'Operational scale assumption: Maximum AP and client numbers assume standard telemetry rates, bounded ACL rules, and balanced `wncd` distribution. Placing >500–1,000 APs into `default-site-tag` breaks horizontal `wncd` scaling because all APs collapse onto a single `wncd` instance.',
      'Precondition & Risk Warning: Modifying Site Tag assignments to rebalance `wncd` CPU forces every affected AP to drop its CAPWAP session, reload configuration, and briefly disassociate active wireless clients. Never bulk-retag APs during peak business hours.',
      'Deterministic Rollback: Export running configuration (`show running-config`) and record `show ap tag summary` before moving APs between Site Tags; to roll back, revert AP policy/site tag mappings via `ap <ethernet-mac>` and confirm AP rejoin to original `wncd` instance.'
    ],
    cliConfigs: [
      {
        title: 'Inspect wncd Processes, Site-Tag Distribution & Control/Data Health (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Verify wncd process count & CPU utilization (Device tested: 0)
show processes platform | include wncd
show processes cpu platform sorted | head 20

! Inspect per-wncd AP and client distribution balance
show wireless loadbalance ap affinity wncd 0
show wireless loadbalance ap affinity wncd 1
show wireless stats ap join summary

! Verify forwarding-plane (CPP/QFP) vs management-plane health
show platform hardware qfp active statistics drop
show platform software status control-processor brief`
      },
      {
        title: 'Pre-Size Site Tags for Balanced wncd Load Distribution (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Avoid collapsing 2,000 APs into default-site-tag (single wncd pin!)
configure terminal
 wireless tag site ST-BLDG-A-FL1
  description Building A Floor 1 (~180 APs)
  ap-profile AP-PROF-CAMPUS
  local-site
 !
 wireless tag site ST-BLDG-A-FL2
  description Building A Floor 2 (~190 APs)
  ap-profile AP-PROF-CAMPUS
  local-site
 !
 ! Hint expected AP count for wncd placement heuristics (IOS-XE 17.15+)
 wireless tag site ST-BLDG-B-WH
  description Warehouse Zone (~250 APs)
  flex-profile FP-WAREHOUSE-PROD
  no local-site
end`
      }
    ],
    expected: 'Simulated evidence: `show processes platform | include wncd` enumerates the expected daemon instances (e.g., 8 on C9800-80, 5 on C9800-40, 1 on C9800-L, 3 on C9800-CL Medium), and `show wireless loadbalance ap affinity wncd <n>` verifies APs are distributed evenly by Site Tag rather than pinned to a single core.',
    comparisonTable: {
      title: 'Catalyst 9800 Platform Comparison (Reference Scale — Verify Datasheet for Exact Build)',
      headers: ['Platform', 'wncd Instances', 'Reference Max APs / Clients', 'Data Plane Engine', 'Primary Use Case'],
      rows: [
        ['**C9800-L** (`-F` / `-C`)', '1', '250 APs / 5,000 clients', 'Hardware CPU/DP (10 Gbps)', 'Small campus, branch consolidation'],
        ['**C9800-40**', '5', '2,000 APs / 32,000 clients', 'QFP / ASIC (40 Gbps)', 'Mid-to-large campus core'],
        ['**C9800-80**', '8', '6,000 APs / 64,000 clients', 'QFP / ASIC (80 Gbps)', 'Large enterprise / multi-building HQ'],
        ['**C9800-CL** (S / M / L)', '1 / 3 / 7', '1,000 / 3,000 / 6,000 APs', 'DPDK virtual NIC (ESXi/KVM/Cloud)', 'Private DC, AWS/Azure/GCP, Flex central'],
        ['**EWC (on C91xx AP)**', '1 (embedded)', 'Up to ~100 APs / 2,000 clients', 'AP local embedded DP', 'Micro-branch without dedicated WLC']
      ]
    },
    troubleshooting: [
      {
        symptom: 'One `wncd` core shows 85–95% CPU while sibling `wncd` cores remain under 15%, causing slow AP joins and EAP timeouts',
        causes: ['Too many APs (e.g., >1,000) assigned to `default-site-tag` or a single monolithic campus Site Tag.', 'High-churn client site (guest/stadium) landed on the same `wncd` bin as another busy site during staggered boot.'],
        resolution: ['Audit `show wireless loadbalance ap affinity wncd <id>` and `show ap tag summary`.', 'Split oversized Site Tags into building/zone tags during a maintenance window so `WNCmgrd` redistributes them across idle `wncd` bins; monitor post-change CPU and intra-site roam behavior.']
      },
      {
        symptom: 'C9800-CL virtual controller experiences packet drops and high voice jitter despite low reported vCPU average',
        causes: ['ESXi/KVM CPU power saving enabled, missing CPU/RAM reservations, or unsupported vNIC adapter lacking DPDK optimization.'],
        resolution: ['Set 100% CPU/RAM reservation, disable hypervisor power throttling (set High Performance), verify `vmxnet3` / SR-IOV settings per Cisco C9800-CL deployment guide, and inspect `show platform hardware qfp` equivalent stats.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco Catalyst 9800 split AP management across multiple `wncd` processes instead of one process?', a: 'B1-B2: It spreads work across multiple CPU cores so one controller handles thousands of APs reliably. Senior Detail: IOS-XE runs 1 to 8 `wncd` instances depending on hardware (`L`:1, `40`:5, `80`:8, `CL` S/M/L: 1/3/7). Pinning a Site Tag to one `wncd` avoids cross-process IPC locks for intra-site roaming while isolating crash blast radius and enabling linear multicore scaling.', difficulty: 'Senior' },
      { q: 'What happens operationally if an engineer puts 2,000 campus APs inside `default-site-tag` on a C9800-80?', a: 'B1-B2: All 2,000 APs get managed by one CPU process, wasting the other seven cores. Senior Detail: Because Site Tag determines `wncd` affinity, 2,000 APs in `default-site-tag` pin onto one of the 8 `wncd` cores—creating severe queuing for EAP, DHCP snooping, roaming, and RRM updates while the remaining 7 `wncd` instances sit nearly idle.', difficulty: 'Principal' },
      { q: 'How does Catalyst 9800 prevent a management-plane GUI crash or high SNMP polling load from dropping client traffic?', a: 'Control (`IOSd`/`wncd`), data (`QFP`/`DPDK`), and management (`nginx`/`confd`/`pubd`) planes run in isolated subsystems. Client CAPWAP data traffic is forwarded directly by QFP hardware or DPDK threads without traversing the web UI or RESTCONF daemons.', difficulty: 'Senior' },
      { q: 'When would you choose `C9800-CL` Medium over a physical `C9800-40` for a FlexConnect branch hub?', a: 'FlexConnect central hubs primarily carry CAPWAP control traffic (local switching branches forward user data locally), so 40 Gbps QFP ASIC throughput is often unnecessary. `C9800-CL` Medium (3 `wncd`, ~3,000 APs) fits virtualized HA data centers with easier cloud portability, provided strict vCPU/RAM reservations and NIC tuning are met.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: C9800 wncd Bin Design for a 1,800-AP Multi-Building Campus',
      objectives: ['Map target Site Tags across a C9800-40 (5 wncd) vs C9800-80 (8 wncd)', 'Document rollback steps for Site Tag migrations'],
      steps: [
        'Inventory hypothetical campus buildings totaling 1,800 APs (never using `default-site-tag` in production).',
        'Design Site Tags keeping each tag within manageable RF/roaming boundaries (typically <250–400 APs per local-mode Site Tag depending on churn assumptions).',
        'Write the simulated `show processes platform | include wncd` and `show wireless loadbalance ap affinity` verification checklist.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Series Wireless Controllers Data Sheet', url: REFS.ds9800 },
      { label: 'Cisco Catalyst 9800-CL Cloud Wireless Controller Data Sheet', url: REFS.ds9800cl },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 2. CAPWAP Discovery & Join Sequence
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-capwap-discovery-join',
    title: 'CAPWAP Discovery Order, DHCP Option 43 Hex, DNS CISCO-CAPWAP-CONTROLLER & Join Sequence',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace the exact Catalyst AP discovery precedence, encode RFC/Cisco Option 43 TLV hex strings accurately, configure DNS SRV/A discovery, and debug CAPWAP UDP 5246/5247 join failures.',
    tags: ['CAPWAP', 'Option 43', 'DNS', 'Discovery', 'UDP 5246', 'UDP 5247', 'C9800'],
    overview: 'Before a Catalyst AP can broadcast a single SSID, it executes a deterministic **CAPWAP Discovery** sequence (over **UDP 5246** control / **UDP 5247** data) to locate a Catalyst 9800 WLC. Misconfigured **DHCP Option 43** hex lengths, stale static **Primary/Secondary/Tertiary** WLC priming, firewall drops on UDP 5246/5247, or asymmetric MTU paths account for the majority of greenfield AP join failures.',
    keyConcepts: [
      { term: 'AP Discovery Precedence', detail: '1) Local subnet Layer 3 broadcast (`255.255.255.255` UDP 5246); 2) Statically configured / previously joined WLC IPs (`Primary/Secondary/Tertiary` saved in AP NVRAM, up to ~8 remembered history IPs); 3) **DHCP Option 43** vendor-specific TLV; 4) DNS resolution of `CISCO-CAPWAP-CONTROLLER.<local-domain>`. Note: all discovery mechanisms run before selecting the best join target (primed HA/Primary beats unprimed).' },
      { term: 'DHCP Option 43 Hex TLV Encoding', detail: 'Format: `f1` (Type = Cisco AP) + `<Length in Hex>` (`04` per IPv4 address: 1 WLC = `04`, 2 WLCs = `08`, 3 WLCs = `0c`) + `<IPv4 octets in Hex>`. Example: `192.0.2.10` (`c000020a`) + `198.51.100.10` (`c633640a`) => `f108.c000.020a.c633.640a`.' },
      { term: 'CAPWAP Join Handshake Phases', detail: 'Discovery Request/Response -> DTLS Handshake (UDP 5246) -> Join Request/Response -> Optional Image Data State (download if version mismatch) -> Configuration Status Request/Response -> Configuration Update -> Run State (UDP 5247 data tunnel active).' }
    ],
    architectureDetails: [
      'Enterprise best practice: Use **DNS (`CISCO-CAPWAP-CONTROLLER.<domain>`)** or **DHCP Option 43** for initial onboarding, paired with explicit **AP High Availability Primary/Secondary/Tertiary** WLC naming so APs deterministically return to their assigned WLC after WAN recovery instead of drifting via broadcast or history cache.',
      'Firewall & ACL requirements between AP management subnet and WLC Wireless Management Interface (WMI): permit **UDP 5246** (CAPWAP Control & DTLS), **UDP 5247** (CAPWAP Data), and ICMP (for Path MTU Discovery). Blockages on UDP 5247 allow APs to appear joined briefly while dropping client data or DTLS data encryption.',
      'Precondition & Risk Warning: Changing DHCP Option 43 hex string globally without verifying TLV byte length (`04` x count) can break new AP staging across every site sharing that DHCP scope; test Option 43 on a single canary AP VLAN first.',
      'Deterministic Rollback: Revert the DHCP pool `option 43 hex` statement or DNS A record back to the prior WLC Wireless Management IP (`192.0.2.10`), clear the test AP CAPWAP cache if needed, and verify active AP join count matches pre-change baseline.'
    ],
    cliConfigs: [
      {
        title: 'IOS-XE DHCP Pool Option 43 Hex Encoding (Simulated — RFC 5737 Lab IPs)',
        platform: 'Cisco IOS-XE 17.15.x DHCP Server / Catalyst Switch (Simulated)',
        code: `! WLC-1 WMI = 192.0.2.10  -> c0.00.02.0a
! WLC-2 WMI = 198.51.100.10 -> c6.33.64.0a
! Type = f1, Length = 08 (2 IPv4 addresses * 4 bytes = 8 bytes = 0x08)

configure terminal
 ip dhcp pool AP-MGMT-BLDG-A
  network 10.10.20.0 255.255.255.0
  default-router 10.10.20.1
  dns-server 192.0.2.53
  domain-name lab.example.invalid
  option 43 hex f108.c000.020a.c633.640a
  lease 7
end`
      },
      {
        title: 'C9800 CAPWAP Join Diagnostics & AP Primary/Secondary Priming (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Check discovery/join counters and recent failure reasons (Device tested: 0)
show wireless stats ap discovery
show wireless stats ap join summary
show ap name AP-BLDG-A-01 capwap stats

! Explicitly prime HA Primary/Secondary controllers inside AP Join Profile
configure terminal
 wireless profile ap AP-PROF-CAMPUS
  capwap timers primary-discovery-timeout 120
  high-availability
   primary WLC-HQ-01 ip 192.0.2.10
   secondary WLC-DR-01 ip 198.51.100.10
end`
      }
    ],
    expected: 'Simulated evidence: DHCP Offer returns Option 43 `f108c000020ac633640a`, the AP sends CAPWAP Discovery Request on UDP 5246 to `192.0.2.10`, completes DTLS + Join Request/Response, and transitions into `Run` state visible in `show ap summary`.',
    comparisonTable: {
      title: 'CAPWAP Discovery Mechanism Comparison',
      headers: ['Mechanism', 'DHCP/DNS Dependency', 'Multi-WLC Resilience', 'Operational Risk / Note'],
      rows: [
        ['**Local Subnet Broadcast**', 'None (same L2)', 'Low (same VLAN only)', 'Fails across routed L3 campuses'],
        ['**Primed / History NVRAM**', 'None after 1st join', 'High (Primary/Sec/Tert)', 'Stale priming traps APs on retired WLCs'],
        ['**DHCP Option 43 (Hex)**', 'DHCP server TLV config', 'High (ordered list)', 'Wrong length byte (`04` vs `08`) silently breaks discovery'],
        ['**DNS `CISCO-CAPWAP-CONTROLLER`**', 'DNS + Option 15 domain', 'High (multiple A / RR)', 'Easy centralization; depends on DNS reachability']
      ]
    },
    troubleshooting: [
      {
        symptom: 'New AP pulls a DHCP IP address but never sends a CAPWAP Discovery Request toward the C9800 WMI',
        causes: ['DHCP Option 43 hex length byte incorrect (e.g., `f104` used for two IPs instead of `f108`) or Option 60 (`Cisco AP c9166`) mismatch on Windows/ISC DHCP vendor classes.', 'Missing DNS domain (`Option 15`) preventing `CISCO-CAPWAP-CONTROLLER.<domain>` lookup.'],
        resolution: ['Decode Option 43 hex byte-by-byte: verify `f1` + `04*N` + exact 4-byte hex IPv4 addresses.', 'Verify on AP console `show capwap client config` and `ping 192.0.2.10`, then confirm DNS A record resolution.']
      },
      {
        symptom: 'AP receives Discovery Response but loops in `Join` / disconnects repeatedly before `Run` state',
        causes: ['Firewall allows UDP 5246 discovery/control but drops UDP 5247 data or breaks DTLS fragmentation.', 'WLC `ap-count` license/platform scale exceeded or country/cert mismatch (see Topic 3 & 4).'],
        resolution: ['Inspect `show wireless stats ap join summary` failure reason and run conditional AP trace (`debug wireless mac <ap-radio-or-eth-mac>`).', 'Check firewall logs for UDP 5246/5247 bidirectional permit and ICMP Type 3 Code 4 (fragmentation needed).']
      }
    ],
    interviewQA: [
      { q: 'Encode two C9800 WMI IP addresses (`192.0.2.10` and `198.51.100.10`) into Cisco DHCP Option 43 hex.', a: 'B1-B2: Start with `f1`, add length `08` for two IPs, then convert each IP octet to hex. Senior Detail: `f1` (type) + `08` (8 bytes = 2 x 4-byte IPv4) + `c000020a` (`192.0.2.10`) + `c633640a` (`198.51.100.10`) = `f108c000020ac633640a`. Using `f104` by mistake truncates the second WLC or breaks parsing.', difficulty: 'Senior' },
      { q: 'Why does a previously used lab AP ignore your new production DHCP Option 43 and try to join an old WLC?', a: 'APs retain their configured Primary/Secondary/Tertiary controller names/IPs and last joined controller history in NVRAM; primed WLC targets take priority over unprimed Option 43/DNS discovery responses during join selection.', difficulty: 'Senior' },
      { q: 'Which UDP ports must be open between a remote FlexConnect AP subnet and a C9800 WMI, and what breaks if only one is open?', a: 'UDP **5246** carries CAPWAP control & DTLS negotiation; UDP **5247** carries CAPWAP data traffic (and keepalives/data tunnel for Central Switching). Blocking UDP 5247 allows control discovery/join logs to start while breaking data-plane keepalives or central SSID forwarding.', difficulty: 'Senior' },
      { q: 'Why is `CISCO-CAPWAP-CONTROLLER.<domain>` DNS discovery often preferred over static Option 43 in multi-region enterprises?', a: 'DNS centralizes updates to a single record without modifying dozens of regional DHCP scopes, cleanly handles dual-stack or IP renumbering, and avoids vendor-specific Option 43 hex encoding mistakes across Windows/Infoblox/Kea DHCP platforms.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Option 43 Hex Encoder & CAPWAP Join Packet Checklist',
      objectives: ['Encode single and dual WLC IPv4 addresses into Option 43 TLV hex', 'Verify discovery failure counters in C9800 IOS-XE 17.15'],
      steps: [
        'Manually convert `192.0.2.10` and `203.0.113.20` into hex octets and verify TLV header `f108`.',
        'Verify Option 43 against `CISCO-CAPWAP-CONTROLLER.lab.example.invalid` precedence.',
        'Trace the 7 CAPWAP states from `Discovery` through `Run` and identify which UDP port carries each phase.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 3. DTLS, AP Certificates (MIC/SSC/LSC) & AP Authorization
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-dtls-ap-certs-auth',
    title: 'DTLS Control/Data Encryption, MIC vs SSC vs LSC Certificates, NTP Expiry Traps & AP Authorization',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Harden CAPWAP control/data DTLS sessions, manage Manufacture-Installed (MIC) vs Self-Signed (SSC) vs Locally Significant Certificates (LSC), neutralize NTP clock-skew cert failures, and enforce MAC/serial AP authorization.',
    tags: ['DTLS', 'MIC', 'SSC', 'LSC', 'PKI', 'NTP', 'AP Authorization', 'C9800'],
    overview: 'Every modern Catalyst AP encrypts its **CAPWAP control channel** using **DTLS** (UDP 5246), authenticated via X.509 certificates (**MIC** burned in factory, **SSC** for legacy/converted APs, or **LSC** issued by your enterprise PKI/SCEP). A **controller clock skew**, expired **MIC root/device cert**, or unconfigured **AP authorization list** can simultaneously reject hundreds of APs during a cold reboot or power-outage recovery.',
    keyConcepts: [
      { term: 'MIC vs SSC vs LSC Certificates', detail: '**MIC** (Manufacture-Installed Certificate): factory-burned into TPM/SUDI signed by Cisco Root/ACT2 CA—default, zero-touch, non-renewable (Cisco issues field notices if older AP CA chains approach expiry). **SSC** (Self-Signed Certificate): used on older/legacy APs lacking MIC (less common on modern 91xx). **LSC** (Locally Significant Certificate): enterprise-issued via PKI/SCEP/EST for strict mutual CA control and revocation (CRL/OCSP) compliance.' },
      { term: 'DTLS Version & Cipher Negotiation', detail: 'IOS-XE 17.15 defaults to strong **DTLS 1.2** ciphers (`TLS_RSA_WITH_AES_128_GCM_SHA256` / `AES_256` depending on AP capability and policy). CAPWAP **data-plane DTLS** is optional (adds encryption overhead for remote WAN/FlexConnect central traffic) and requires enabling DTLS data license/policy and checking CPU/throughput impact.' },
      { term: 'AP Authorization (MAC / Serial / Certificate)', detail: 'Restricting rogue AP hardware from joining the C9800 by matching `authorize-mic-ap` / `authorize-lsc-ap` against a local MAC/serial whitelist or external RADIUS (ISE MAB/AuthZ). Note: default C9800 behavior trusts valid Cisco MICs unless explicit `ap authorization` is bound.' }
    ],
    architectureDetails: [
      'NTP & Certificate Validity Trap: X.509 validation checks `Not Before` and `Not After` timestamps on both AP and WLC. If the C9800 boots without reachable NTP and falls back to a pre-2020 or shifted clock, **every valid AP cert appears "not yet valid" or "expired"**, blocking the entire campus join storm until NTP syncs.',
      'Field notice awareness: Always track Cisco Root CA / SUDI certificate expiry notices (`CISCO_IDEVID_SUDI` / Cisco Manufacturing CA SHA-256). On IOS-XE 17.15, verify `show crypto pki trustpoints` and AP `capwap dtls` failure counters before any major OS jump or certificate migration.',
      'Precondition & Risk Warning: Enabling `ap auth-list authorize-mic-ap` in production WITHOUT pre-populating every legitimate AP Ethernet MAC (or ISE endpoint identity group) immediately disconnects non-whitelisted APs upon next CAPWAP rejoin.',
      'Deterministic Rollback: Keep an out-of-band console/SSH session active and remove the `ap auth-list` method binding (or revert `no ap auth-list authorize-mic-ap`) before clearing sessions; for broken LSC rollout, retain `MIC` fallback inside the CAPWAP cert trustpoint policy.'
    ],
    cliConfigs: [
      {
        title: 'Verify C9800 Clock, NTP, PKI Trustpoints & DTLS Status (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Verify accurate UTC time & NTP stratum BEFORE troubleshooting cert failures
show clock detail
show ntp associations
show ntp status

! Inspect wireless management trustpoint & Cisco MIC/SUDI CA chain
show wireless management trustpoint
show crypto pki certificates verbose CISCO_IDEVID_SUDI
show ap name AP-BLDG-A-01 config general | section DTLS`
      },
      {
        title: 'Configure Method-List AP Authorization Using ISE / Local DB (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Define AAA authorization method list for AP MAC/serial checks
aaa new-model
aaa authorization network AP-AUTHZ-LIST group ISE-RADIUS-GRP local

! Bind authorization to APs joining with MIC (PRE-POPULATE MACs FIRST!)
configure terminal
 ap auth-list authorize-mic-ap method-list AP-AUTHZ-LIST
 ! Example local whitelist fallback entry (synthetic lab MAC)
 username aabb.cc00.1122 mac aaa-admin
 ! Enable optional CAPWAP data encryption inside AP Join Profile (test throughput first!)
 wireless profile ap AP-PROF-SECURE
  capwap dtls-data-encryption
end`
      }
    ],
    expected: 'Simulated evidence: `show ntp status` confirms synchronized stratum-2 time, `show wireless management trustpoint` displays a valid trustpoint certificate, and joining APs establish `DTLS 1.2` sessions on UDP 5246 with zero `Certificate Expired` or `Bad Signature` errors.',
    comparisonTable: {
      title: 'AP Certificate Types Compared',
      headers: ['Certificate Type', 'Issuer / Provisioning', 'Revocation / Control', 'Typical Deployment Use'],
      rows: [
        ['**MIC** (Manufacture-Installed)', 'Cisco factory TPM/SUDI CA', 'Vendor CA trust; MAC/serial ACL needed for revocation', '95%+ enterprise default, zero-touch onboarding'],
        ['**SSC** (Self-Signed)', 'Generated locally on AP', 'Hash/key pinning only (legacy APs)', 'Legacy hardware migrations (rare on 91xx)'],
        ['**LSC** (Locally Significant)', 'Enterprise PKI via SCEP/EST', 'Full enterprise CRL/lifecycle control', 'Defense, banking, regulated PKI mandates']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All APs suddenly fail DTLS handshake simultaneously after a data center power event with `Certificate validation failed / not yet valid`',
        causes: ['C9800 booted without NTP reachability and defaulted to an incorrect system clock outside the AP/WLC cert validity window.', 'Expired wireless management trustpoint certificate.'],
        resolution: ['Run `show clock detail` and `show ntp associations`; restore NTP reachability (or temporarily verify clock against authoritative source) and inspect `show crypto pki certificates`.', 'Re-establish AP joins automatically once time sync returns; verify no lingering expired LSC/trustpoint certs.']
      },
      {
        symptom: 'New batch of Wi-Fi 6E/7 APs joins lab WLC but gets rejected on production C9800 with `AP authorization failure`',
        causes: ['Production enforces `authorize-mic-ap` via ISE/local list, and new AP Ethernet MACs were not staged in the identity group.'],
        resolution: ['Confirm AP Ethernet MAC (not base radio MAC — verify label/switch LLDP MAC). Add synthetic/authorized MAC entries to ISE endpoint group or local list, then re-trigger AP join.']
      }
    ],
    interviewQA: [
      { q: 'Why can an NTP outage cause every AP in an enterprise to fail CAPWAP join after a cold C9800 reboot?', a: 'B1-B2: Certificates only work when the controller clock falls between their start and expiration dates. Senior Detail: DTLS mutual auth verifies X.509 `Not Before`/`Not After` fields. If the WLC resets to an outdated clock (e.g., 2010 or 1970) with unreachable NTP, valid Cisco MICs and WLC trustpoints fail validation simultaneously until accurate time is restored.', difficulty: 'Senior' },
      { q: 'Compare MIC vs LSC certificates for a 2,000-AP enterprise deployment. What hidden operational cost does LSC introduce?', a: 'B1-B2: MIC is built in at the factory and works immediately; LSC uses your company CA and needs extra setup. Senior Detail: LSC delivers enterprise CA ownership and certificate revocation, but introduces SCEP/EST enrollment dependencies, renewal maintenance windows, certificate expiration outage risk, and staging network provisioning for brand-new RMA APs before they join production.', difficulty: 'Principal' },
      { q: 'When enabling `ap auth-list authorize-mic-ap`, which MAC address must be registered for each Catalyst AP?', a: 'The AP **Ethernet (wired) MAC address** is typically sent in the RADIUS/local authorization lookup when verifying MIC join credentials (whereas BSSIDs/base radio MAC appear over the air). Registering the radio MAC instead causes silent authorization rejects.', difficulty: 'Senior' },
      { q: 'Does enabling CAPWAP **control** DTLS encrypt wireless user data packets over the WAN?', a: 'No. Control DTLS (UDP 5246) is enabled by default to encrypt management/config/keys. User payload traversing Central Switching tunnels (UDP 5247) remains unencrypted unless you explicitly enable **DTLS data encryption** (with associated throughput/CPU considerations) or rely on L3 IPsec/MACsec/TLS end-to-end.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: DTLS Failure Forensics & MIC Authorization Policy Staging',
      objectives: ['Audit trustpoint expiry and NTP synchronization', 'Draft a zero-outage AP authorization rollout'],
      steps: [
        'Inspect simulated `show clock detail`, `show ntp associations`, and `show wireless management trustpoint` outputs for validity windows.',
        'Build a staged authorization rollout: Audit Mode (ISE log only) -> Canary Site enforce -> Global enforce.',
        'Document the rollback command removing `ap auth-list authorize-mic-ap` if legitimate RMA APs are blocked.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 4. Regulatory Domains, Country Codes & Image Download / MTU
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-country-codes-image-dl',
    title: 'Regulatory Domain Suffixes (-E/-B/-A), Country Code Mismatches & CAPWAP Image Download / MTU',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prevent global multi-country AP join failures caused by hardware regulatory-domain mismatches, disabled `wireless country` codes, 6 GHz AFC/country rules, and CAPWAP image transfer MTU blackholes.',
    tags: ['Regulatory Domain', 'Country Code', 'CAPWAP MTU', 'Image Download', 'Wi-Fi 6E', 'C9800'],
    overview: 'Global enterprises ship identical-looking AP SKUs with country-locked **regulatory domains** (`-B` US/FCC, `-E` Europe/ETSI, `-A` Americas, `-Q` Japan, `-ROW` Rest-of-World on newer universal SKUs). If an AP SKU does not support any country configured under `wireless country` on the C9800—or if a **CAPWAP MTU blackhole** fragments oversized image/join packets—APs stall forever in `Image Download` or `Configuration` rejection.',
    keyConcepts: [
      { term: 'Hardware Regulatory Domain vs Software Country Code', detail: 'Classic APs carry factory-locked RF domain suffixes (e.g., `-B` FCC, `-E` ETSI). Universal/ROW Wi-Fi 6E/7 APs (e.g., CW9166/CW9176/CW9178) dynamically unlock country regulatory profiles from the joined WLC country code—subject to regional certification rules and 6 GHz band legality.' },
      { term: 'Global Country List & AP Join Check', detail: 'A single C9800 can serve multiple countries simultaneously via `wireless country US PL UA DE ...` (exact supported list varies per release/model). Each AP must support **at least one** configured country on the WLC, and its assigned **AP Join Profile / Site** must map to its actual physical country for legal channel/EIRP compliance.' },
      { term: 'CAPWAP Path MTU & Image Transfer Impact', detail: 'CAPWAP adds UDP + IP + CAPWAP + optional DTLS outer headers (~50–90+ bytes overhead depending on options). Across IPsec VPNs or MPLS with `MTU < 1500` and blocked ICMP `Frag Needed` (Type 3 Code 4), AP image download over CAPWAP (UDP 5246) stalls or loops silently.' }
    ],
    architectureDetails: [
      'Legal compliance rule: Never assign a `-B` (US/FCC) AP country code to an AP deployed physically in the EU/UK/Poland or Ukraine to "unlock extra power/channels." Doing so violates local RF spectrum laws (e.g., ETSI EN 300 328 / 301 893 / 303 687) and causes radar/DFS interference.',
      '6 GHz assumption & limitation: 6 GHz channel availability differs sharply by country (US FCC permits `5925–7125 MHz` LPI + SP/AFC, whereas EU/ETSI authorizes the lower `5945–6425 MHz` band). Always verify country enablement in the IOS-XE 17.15 release notes before deploying Wi-Fi 6E/7 APs globally.',
      'Precondition & Risk Warning: Changing `wireless country` globally on an active C9800 can momentarily bounce radios or drop APs whose assigned regulatory domain no longer matches the controller list. On `17.15+`, AP images exceed older flash budgets (~1.5 GB controller bundle), so check AP free flash and intermediate hop requirements (e.g., from `17.9.x` via `17.12.x` where noted in release notes).',
      'Deterministic Rollback: Keep the previous `wireless country` codes active until all regional APs confirm updated country assignment in `show ap summary`, and test AP image download MTU (`capwap path-mtu`) on one branch site before wide rollout.'
    ],
    cliConfigs: [
      {
        title: 'Multi-Country Enablement & CAPWAP Path-MTU Inspection (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Configure legal multi-country list (note: radios require supported domain)
configure terminal
 wireless country US
 wireless country PL
 wireless country DE
 ! Set AP-specific country via AP Join Profile / ap-location
 ap name AP-WAW-FL1-01 country PL
end

! Audit active AP country codes & regulatory domains (Device tested: 0)
show wireless country configured
show ap summary
show ap name AP-WAW-FL1-01 config general | include Country|Regulatory|MTU`
      },
      {
        title: 'Diagnose Image Download Stalls & Set CAPWAP MTU Ceiling (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Check active AP image download status & failures
show ap image summary
show ap image file-transfer

! Constrain CAPWAP Path MTU if WAN/VPN drops PMTUD ICMP messages
configure terminal
 wireless profile ap AP-PROF-REMOTE-VPN
  mtu 1300
end

! Verify configured MTU pushed to FlexConnect AP profile
show wireless profile ap detailed AP-PROF-REMOTE-VPN | include MTU`
      }
    ],
    expected: 'Simulated evidence: `show wireless country configured` lists `US`, `PL`, `DE`; `show ap summary` reflects APs reporting matching `PL`/`US` country codes without `Country code mismatch` drops; `show ap image summary` shows `Predownload / Complete` without timeout retries over the constrained 1300-byte MTU VPN.',
    comparisonTable: {
      title: 'Common Regulatory & MTU Failure Modes',
      headers: ['Symptom', 'Root Cause', 'Legal / Technical Fix'],
      rows: [
        ['AP joins briefly then disconnects (`Invalid Country`)', 'AP regulatory domain (`-B`) unsupported by WLC country list (`PL`)', 'Procure legal `-E`/`-ROW` SKU for region; configure matching country code'],
        ['AP stuck at `0%–10%` in `Image Downloading`', 'WAN/IPsec drops large UDP 5246 CAPWAP packets / ICMP Type 3 Code 4', 'Set AP Join Profile `mtu 1300` (test path MTU) and enable PMTUD'],
        ['6 GHz radio stays `Down` in EMEA office', 'Wrong country or AP awaiting regulatory domain / LPI policy sync', 'Verify country supports 6 GHz (`5945–6425 MHz`) and IOS-XE 17.15 support']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Single transferred AP shipped from US office (`-B`) refuses to join EMEA C9800 configured solely for `PL`/`DE`',
        causes: ['Hardware domain `-B` (FCC) is strictly rejected by a controller advertising only ETSI country codes.'],
        resolution: ['Replace the hardware with the legally certified `-E` / `-ROW` SKU for Poland/Germany; do not bypass country compliance by adding `US` to EMEA sites.']
      },
      {
        symptom: 'Remote branch AP hangs during `Image Download` right after upgrading WLC to IOS-XE 17.15.x',
        causes: ['IPsec tunnel overhead shrinks effective MTU below 1485 bytes while firewall blocks ICMP `Fragmentation Needed`.', 'Or AP upgrading from very old code (`17.9.x`) requires intermediate image step per 17.15 release notes.'],
        resolution: ['Test non-fragmenting DF ping from branch to WLC WMI (`ping <wlc> size 1350 df-bit`) to find true path MTU; lower AP profile `mtu`. Check 17.15 release notes for intermediate jump requirements.']
      }
    ],
    interviewQA: [
      { q: 'Why can a `-B` AP fail to join a C9800 located in Europe configured exclusively with `wireless country PL`?', a: 'B1-B2: The AP hardware only allows US radio rules, which do not match Poland. Senior Detail: During CAPWAP Join, the AP reports its factory-locked regulatory domain (`-B` = FCC). The C9800 checks for intersection against its configured `wireless country` list; zero match triggers an immediate country-code rejection to protect legal spectrum compliance.', difficulty: 'Senior' },
      { q: 'What happens when ICMP `Fragmentation Needed` is blocked on an IPsec WAN connecting a FlexConnect AP to a C9800?', a: 'B1-B2: Large setup packets silently disappear so the AP cannot finish updating. Senior Detail: CAPWAP + DTLS adds ~50–90+ bytes of overhead. Without PMTUD, oversized join configs or image chunks exceed the VPN MTU and get silently blackholed—causing APs to loop between `Join` and `Image Download` until AP profile `mtu` is lowered.', difficulty: 'Senior' },
      { q: 'How do modern Cisco Universal / `-ROW` APs change global spare-parts logistics compared to legacy `-A/-B/-E` SKUs?', a: 'They consolidate regional hardware SKUs by adopting the country regulatory table pushed by the joined WLC/Meraki cloud—subject to local certification approval and avoiding unauthorized cross-border use.', difficulty: 'Senior' },
      { q: 'What regulatory difference separates US and EU 6 GHz deployments in enterprise Wi-Fi 6E/7?', a: 'The US FCC opened the full 1,200 MHz (`5925–7125 MHz`) for Low Power Indoor (LPI) and Standard Power (AFC), whereas EU/ETSI initially authorized the lower 480 MHz (`5945–6425 MHz`) with distinct EIRP/PSD rules—meaning channel plans cannot be copy-pasted blindly across continents.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Global Country Matrix & Branch Path-MTU Audit',
      objectives: ['Calculate effective MTU across IPsec + CAPWAP + DTLS', 'Map country codes safely for US/PL/DE'],
      steps: [
        'Budget overhead: 1500B Ethernet - 62B IPsec ESP/NAT-T - 80B CAPWAP/DTLS = ~1358B usable (set conservative `mtu 1300` test baseline).',
        'Verify `wireless country` settings per region without mixing FCC and ETSI domains on the same AP site.',
        'Cross-check IOS-XE 17.15 release notes for AP upgrade path caveats from older releases.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Release Notes', url: REFS.rn1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 }
    ]
  });

  // =========================================================================
  // 5. AP Modes Comparison
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-ap-modes-comparison',
    title: 'AP Modes Deep Dive: Local vs FlexConnect vs Monitor vs Sniffer vs Rogue Detector vs Sensor',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select the right Catalyst AP operating mode (Local, FlexConnect, Monitor, Sniffer, Rogue Detector, Bridge/Mesh, Sensor) based on client-serving requirements, WAN topology, and security/troubleshooting visibility.',
    tags: ['AP Modes', 'Local', 'FlexConnect', 'Monitor', 'Sniffer', 'Rogue Detector', 'Sensor'],
    overview: 'Not every Catalyst AP serves wireless clients. Selecting the right **AP Mode** balances **data-plane forwarding**, **dedicated off-channel security scanning**, **wired-side rogue correlation**, and **remote packet capture**. On Catalyst 9800, AP modes are primarily defined per **Site Tag** (Local vs FlexConnect) or overridden per AP (`ap <mac>` / `ap name <name> mode`).',
    keyConcepts: [
      { term: 'Client-Serving Modes (Local vs FlexConnect vs Bridge/Mesh)', detail: '**Local**: tunnels 100% of client traffic via CAPWAP to WLC (best for HQ/campus with high-speed low-latency L2/L3 core). **FlexConnect**: switches user traffic locally onto branch switch VLANs while keeping control plane centralized over WAN (survives WAN outage). **Bridge/Mesh**: wireless backhaul between RAP and MAP for outdoor yards/warehouses without cabling.' },
      { term: 'Non-Serving Diagnostic & Security Modes (Monitor / Sniffer / Rogue Detector)', detail: '**Monitor**: dedicates radios strictly to full-time WIDS/WIPS, CleanAir, Rogue scanning, and MSE/Spaces location (no clients). **Sniffer**: streams live 802.11 RF frames on one selected channel to Wireshark/Omnipeek over UDP (typically port 5000/5555). **Rogue Detector**: radios turned OFF; listens passively to wired trunk VLANs to match rogue AP BSSIDs to switchport MAC addresses (RLDP/wired correlation).' },
      { term: 'Dedicated Scanning Radio vs Sensor Mode', detail: 'Modern tri-radio/quad-radio APs (e.g., CW9166/CW9176/CW9178) include an auxiliary scanning radio so client-serving APs perform continuous off-channel WIPS/RRM/CleanAir without disrupting clients—reducing the need for dedicated Monitor APs unless high-density regulatory/location accuracy requires them. **Sensor** mode converts an AP into an active synthetic client testing SSID/auth/DHCP/app reachability.' }
    ],
    architectureDetails: [
      'Wireshark Sniffer Caveat: An AP in **Sniffer** mode captures **only one channel per radio** at a time (e.g., channel 36 at 20/40/80 MHz) and does NOT serve clients while sniffing; ensure you have overlapping neighboring AP coverage before flipping a production AP to Sniffer mode.',
      'Rogue Detector Placement: Because Rogue Detector radios are **off**, it MUST sit on a **wired trunk port carrying all candidate wired VLANs** to detect malicious consumer APs plugged directly into corporate Ethernet jacks.',
      'Precondition & Risk Warning: Switching a client-serving AP to `Monitor`, `Sniffer`, or `Rogue Detector` mode immediately drops all connected clients and forces an AP reload/mode change.',
      'Deterministic Rollback: Record original AP mode (`show ap summary`) before diagnostic captures; revert with `ap name <name> mode local` (or `flexconnect`) and confirm clients re-associate cleanly.'
    ],
    cliConfigs: [
      {
        title: 'Switch a Dedicated AP to Sniffer Mode for Over-the-Air Capture (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Dedicated spare AP ONLY — drops clients and reboots into Sniffer mode
ap name AP-SPARE-SNIFF mode sniffer
! Confirm reboot completes in Monitor/Sniffer state, then stream CH 36 to Wireshark host
ap name AP-SPARE-SNIFF dot11 5ghz sniffer 192.0.2.200 36

! Inspect AP modes across the controller (Device tested: 0)
show ap summary | include AP-SPARE|Local|Flex|Monitor|Sniffer|Rogue`
      },
      {
        title: 'Configure Dedicated Monitor & Rogue Detector APs (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Convert AP to dedicated Monitor (WIPS/Location/CleanAir, no clients)
ap name AP-SEC-MON-01 mode monitor

! Convert AP to Rogue Detector (radios OFF, trunk port required!)
ap name AP-ROGUE-DET-01 mode rogue

! Revert spare sniffer AP back to client-serving Local mode after capture
ap name AP-SPARE-SNIFF mode local`
      }
    ],
    expected: 'Simulated evidence: `AP-SPARE-SNIFF` transitions to `Sniffer` mode streaming raw 802.11 Peek-tagged frames on channel 36 to lab capture workstation `192.0.2.200` (Wireshark UDP 5000), while `AP-ROGUE-DET-01` disables RF radios to correlate wired rogue MACs.',
    comparisonTable: {
      title: 'Catalyst AP Operating Modes Matrix',
      headers: ['AP Mode', 'Serves Clients?', 'CAPWAP Data Tunnel?', 'Wired Port Need', 'Primary Operational Purpose'],
      rows: [
        ['**Local**', 'Yes', 'Yes (100% central)', 'Access (AP Mgmt)', 'Standard campus/HQ centralized forwarding'],
        ['**FlexConnect**', 'Yes', 'Optional (per WLAN)', 'Trunk (Local VLANs)', 'Branches/warehouses, WAN survivability'],
        ['**Monitor**', 'No', 'Control only', 'Access (AP Mgmt)', 'Dedicated WIPS, CleanAir, RTLS/Spaces'],
        ['**Sniffer**', 'No', 'Streams to collector', 'Access (AP Mgmt)', 'Remote live 802.11 frame capture'],
        ['**Rogue Detector**', 'No (radios OFF)', 'Control only', 'Trunk (all VLANs)', 'Correlating wireless rogues on wired LAN'],
        ['**Bridge / Mesh**', 'Optional', 'Wireless backhaul', 'Access (RAP only)', 'Outdoor yards, no-cable warehouse bays']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wireshark on `192.0.2.200` receives zero packets from AP in `Sniffer` mode',
        causes: ['Local Windows/Linux firewall blocks incoming UDP 5000 (AirMagnet/OmniPeek/Airopeek header) or wrong channel selected.', 'Collector IP unreachable from AP management subnet.'],
        resolution: ['Permit UDP 5000 inbound on capture host, verify Wireshark interface + `PeekRemote` dissector, confirm AP shows `Sniffer` state with active `show ap name <ap> config general`.']
      },
      {
        symptom: 'Rogue AP remains classified `Unknown / Uncontained` instead of `On-Wire` despite active Rogue Detector AP',
        causes: ['Rogue Detector switchport configured as single `access` VLAN instead of a trunk carrying the rogue AP’s wired VLAN.', 'DHCP/ARP traffic from the rogue not seen on the trunk.'],
        resolution: ['Convert the Rogue Detector port to a tagged trunk permitting user VLANs (keep native VLAN on AP management) and verify `show wireless wps rogue ap summary`.']
      }
    ],
    interviewQA: [
      { q: 'Why do Catalyst APs still support a dedicated **Sniffer** mode when you can run `debug wireless mac` on the C9800?', a: 'B1-B2: Controller debugs cannot see radio air problems like retries or corrupt signals. Senior Detail: `ra-trace` sees only control/management frames **successfully decoded and passed to the WLC**. Sniffer mode captures raw 802.11 RF frames on the wire—including retry flags, MCS rates, NAV/RTS/CTS, beacon intervals, and probe loops from failing client drivers.', difficulty: 'Senior' },
      { q: 'What happens to a **Rogue Detector** AP’s radios, and what switchport misconfiguration renders it useless?', a: 'Its RF radios are completely disabled; it matches rogue BSSIDs heard by nearby APs against ARP/MAC frames observed on the wired LAN. Putting it on a single access VLAN instead of a trunk carrying all corporate user VLANs blinds it to rogues plugged into other VLANs.', difficulty: 'Senior' },
      { q: 'Why do modern tri/quad-radio APs (e.g., CW9166/CW9176/CW9178) reduce the need for dedicated Monitor-mode APs?', a: 'They contain a dedicated auxiliary scanning radio that sweeps 2.4/5/6 GHz continuously for CleanAir, WIPS, rogue detection, and RRM without going off-channel on the primary client-serving radios—cutting hardware count while preserving client airtime.', difficulty: 'Principal' },
      { q: 'When should a large campus switch from Local Mode to FlexConnect Mode?', a: 'Local Mode simplifies switchport configs (access ports only) and centralizes firewalling/L2 roaming over fast campus cores. FlexConnect becomes superior for remote branches/WAN-separated buildings needing local breakout, low latency to local printers/OT gear, and survivability during WAN outages.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: AP Mode Selection & Remote Sniffer Capture Workflow',
      objectives: ['Choose appropriate AP modes across HQ, warehouse, and branch zones', 'Prepare safe Sniffer capture runbook'],
      steps: [
        'Assign Local vs FlexConnect vs Monitor vs Rogue Detector across a mock 3-building campus + 10 branches.',
        'Draft the pre-capture check (neighbor coverage, UDP 5000 firewall, exact target channel/width) for Sniffer mode.',
        'Document the rollback command restoring client service and verifying `show ap summary`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Wireless 9176 Series Data Sheet (Auxiliary Radio)', url: REFS.ds9176 }
    ]
  });

  // =========================================================================
  // 6. FlexConnect Switching, Auth & WAN Outage Survivability
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-flex-switching-auth-wan',
    title: 'FlexConnect Central vs Local Switching & Auth, Flex ACLs & Standalone WAN Outage Survivability',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer resilient branch and warehouse FlexConnect deployments covering all 4 switching/auth matrices, Flex ACLs, Connected vs Standalone failover behavior, and ISE/RADIUS survivability during WAN cuts.',
    tags: ['FlexConnect', 'Local Switching', 'Local Auth', 'Standalone', 'Flex ACL', 'WAN Outage', 'C9800'],
    overview: 'In **FlexConnect**, every WLAN Policy Profile independently chooses **Switching** (`Central` vs `Local`) and **Authentication** (`Central` vs `Local`). When the WAN link to the central C9800 fails, FlexConnect APs transition from **Connected** to **Standalone** mode—meaning only **Local Switching** SSIDs continue passing traffic, and only **Local Auth** (or cached CCKM/802.1X PMK / Pre-Auth / PSK / Open) clients can authenticate newly during the outage!',
    keyConcepts: [
      { term: '4-Quadrant Switching x Authentication Matrix', detail: '1) **Central Switch + Central Auth**: Guest DMZ or strict centralized inspection (dies on WAN cut). 2) **Local Switch + Central Auth**: Typical corporate branch 802.1X via central ISE—existing clients survive WAN cut, new clients wait unless Local Auth backup/cache exists. 3) **Local Switch + Local Auth**: Full WAN survivability (AP runs PSK or sends RADIUS directly to local branch ISE PSN). 4) **Central Switch + Local Auth**: Unsupported/rare corner case.' },
      { term: 'FlexConnect ACLs & WebAuth Caveats', detail: 'Local-switched SSIDs cannot execute central WLC-only dACLs directly unless pushed via **FlexConnect ACLs** defined inside the Flex Profile (and pre-installed on APs). On IOS-XE 17.15, validate specific FlexConnect local-switching + WebAuth/CWA caveats in release notes (e.g., verify redirect behavior).' },
      { term: 'Connected vs Standalone Failover & Recovery', detail: 'When CAPWAP heartbeats time out, the AP enters **Standalone** mode: Local-switched clients stay connected, Central-switched SSIDs stop forwarding (optionally stop beaconing based on config), and when WAN returns the AP rejoins **Connected** state without disconnecting local clients if properly tuned (`capwap join` graceful fallback).' }
    ],
    architectureDetails: [
      'Critical design rule for 24x7 warehouses/factories: Any handheld scanner or OT SSID that MUST survive a WAN cut **requires `no central switching` (Local Switching)** plus either **PSK / WPA3-SAE**, **Local Auth to an on-site ISE PSN**, or **FlexConnect local RADIUS backup**—never rely solely on Central Auth for new boots during an outage!',
      'Switchport requirement: FlexConnect **Local Switching** requires an **802.1Q trunk** on every AP switchport carrying the **Native AP Management VLAN** plus **every mapped client VLAN** (`trunk allowed vlan`). Missing a VLAN tag silently drops local client DHCP!',
      'Precondition & Risk Warning: Switching an existing production WLAN Policy Profile between `central switching` and `no central switching` (Local Switching) triggers a brief client drop and requires matching trunk VLANs + Flex Profile VLAN mappings to be pre-staged on every AP switchport.',
      'Deterministic Rollback: Keep a backup snapshot of the Policy Profile and Flex Profile before edits; if branch clients lose connectivity after toggling Local Switching, verify switchport trunk VLANs first or revert `central switching` immediately to restore centralized forwarding.'
    ],
    cliConfigs: [
      {
        title: 'FlexConnect Local-Switching Policy Profile & Flex Profile ACL/VLAN Mapping (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! 1. FlexConnect ACL (defined globally, pushed via Flex Profile)
ip access-list extended ACL-FLEX-CORP-RESTRICT
 10 permit udp any eq bootpc any eq bootps
 20 permit udp any any eq domain
 30 deny ip 10.20.0.0 0.0.255.255 10.99.0.0 0.0.255.255
 40 permit ip any any

! 2. Flex Profile containing VLAN map + Flex ACL + Local Auth backup
configure terminal
 wireless profile flex FP-BRANCH-PROD
  acl-policy ACL-FLEX-CORP-RESTRICT
  native-vlan-id 20
  vlan-name VLAN-CORP
   vlan-id 110
  vlan-name VLAN-WAREHOUSE-OT
   vlan-id 120
  ! Keep local-auth RADIUS fallback for branch PSN if WAN drops
  radius-server local-auth backup 10.20.10.50

! 3. Policy Profile: Local Switching + Local Auth (survives WAN outage)
 wireless profile policy PP-FLEX-WAREHOUSE
  no central switching
  no central authentication
  no central dhcp
  vlan VLAN-WAREHOUSE-OT
  no shutdown
end`
      },
      {
        title: 'Verify FlexConnect State, VLAN Map & Standalone Mode (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Verify Site Tag uses 'no local-site' + correct Flex Profile
show wireless tag site detailed ST-BRANCH-01

! Inspect AP FlexConnect status, pushed ACLs, and VLAN mappings (Device tested: 0)
show ap name AP-BR01-01 config general | section FlexConnect
show wireless profile flex detailed FP-BRANCH-PROD
show ap name AP-BR01-01 flexconnect acl`
      }
    ],
    expected: 'Simulated evidence: `AP-BR01-01` binds to `ST-BRANCH-01` (`no local-site`, `FP-BRANCH-PROD`), pushes `VLAN-CORP` (110), `VLAN-WAREHOUSE-OT` (120), and `ACL-FLEX-CORP-RESTRICT` into AP memory, and switches traffic locally onto branch switch trunk VLANs.',
    comparisonTable: {
      title: 'FlexConnect Switching x Authentication Behavior During WAN Outage',
      headers: ['Mode Combination', 'Existing Clients on WAN Cut', 'New Clients on WAN Cut', 'Required Switchport / Infra'],
      rows: [
        ['**Central Switch + Central Auth**', 'Disconnected', 'Fail completely', 'Access port (AP Mgmt only)'],
        ['**Local Switch + Central Auth**', 'Survive (local VLAN)', 'Wait for WAN unless PMK cached', '802.1Q trunk + local DHCP'],
        ['**Local Switch + Local Auth**', 'Survive (local VLAN)', 'Succeed (PSK / local PSN)', '802.1Q trunk + local DHCP/PSN'],
        ['**Central Switch + Local Auth**', 'Unsupported / anti-pattern', 'Unsupported', 'N/A — avoid']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Branch clients associate to FlexConnect Local-Switching SSID but never receive a DHCP IP address',
        causes: ['Upstream AP switchport missing target client VLAN (`110`/`120`) in `switchport trunk allowed vlan`.', 'Mismatch between `native-vlan-id` in Flex Profile and switchport native VLAN.'],
        resolution: ['Verify `show interfaces gigabitethernet1/0/x trunk` on access switch matches Flex Profile `vlan-id` and `native-vlan-id`.', 'Confirm local DHCP relay (`ip helper-address`) exists on branch L3 SVI for client VLAN.']
      },
      {
        symptom: 'Central WLC ACL name fails to apply on FlexConnect Local-Switching clients',
        causes: ['ACL was created only as a central policy ACL without being explicitly attached inside the **Flex Profile** (`acl-policy`) for push to the AP.'],
        resolution: ['Add the ACL under `wireless profile flex <name>` (`acl-policy <acl-name>`), verify AP downloads it cleanly via `show ap name <ap> flexconnect acl`, and check client hits.']
      }
    ],
    interviewQA: [
      { q: 'If a branch WAN link fails for 2 hours, what happens to an existing user vs a brand-new user on a **Local Switching + Central Auth** FlexConnect SSID?', a: 'B1-B2: The already connected user keeps working, while the new user cannot log in. Senior Detail: Because switching is Local, the AP bridges existing client frames onto the branch switch trunk VLAN without the WLC. However, because authentication is Central, new 802.1X EAP exchanges cannot reach the central C9800/ISE over the down WAN—unless cached PMK/FT or Local Auth backup is configured.', difficulty: 'Senior' },
      { q: 'Why do people accidentally break FlexConnect **Local Switching** by leaving `local-site` enabled in the Site Tag?', a: 'On Catalyst 9800 IOS-XE, a Site Tag defaults to `local-site`. You must explicitly execute `no local-site` inside the Site Tag before binding a `flex-profile`—otherwise APs operate in Local Mode and ignore FlexConnect behavior.', difficulty: 'Senior' },
      { q: 'How should you design a 24x7 warehouse handheld scanner SSID so scanner reboots succeed even during a WAN outage?', a: 'Use **Local Switching** + **Local Auth** (either WPA2/WPA3-PSK/iPSK stored locally on the AP or direct AP-to-local-ISE-PSN RADIUS) plus a local site DHCP server/relay—eliminating every WAN single point of failure.', difficulty: 'Principal' },
      { q: 'What extra switchport configuration does FlexConnect Local Switching demand compared to Local Mode?', a: 'Every AP switchport must be an **802.1Q trunk** carrying the AP Management native VLAN plus every locally switched client VLAN ID defined in the Flex Profile, whereas Local Mode only needs an access port for AP management.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: FlexConnect WAN-Cut Survivability Matrix',
      objectives: ['Design 3 branch SSIDs (Corp 802.1X, Warehouse OT, Guest CWA)', 'Validate trunk VLANs and Flex ACLs'],
      steps: [
        'Map Corp (`Local Switch + Central Auth`), Warehouse (`Local Switch + Local Auth`), and Guest (`Central Switch + Central Auth` to DMZ).',
        'Write the switchport trunk template matching `native-vlan-id 20` and allowed VLANs `20,110,120`.',
        'Simulate WAN disconnect decision table showing which SSIDs stay live, which drop, and how recovery avoids client flaps.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Release Notes', url: REFS.rn1715 }
    ]
  });

  // =========================================================================
  // 7. WLAN Profile, Policy Profile & Policy Tag Binding
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-wlan-policy-tags-profiles',
    title: 'WLAN Profile, Policy Profile, Policy Tag Binding & the default-policy-tag Trap',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master the Catalyst 9800 modular object model separating L1/L2 SSID security (**WLAN Profile**) from L2/L3 forwarding/QoS/AAA (**Policy Profile**) via **Policy Tags**, avoiding the 16-WLAN `default-policy-tag` trap.',
    tags: ['Policy Tag', 'WLAN Profile', 'Policy Profile', 'default-policy-tag', 'C9800', 'IOS-XE 17.15'],
    overview: 'One of the biggest paradigm shifts from legacy AireOS to **Catalyst 9800 IOS-XE** is the **decoupling** of *what an SSID looks like over the air* (**WLAN Profile**: SSID name, WPA2/WPA3, 802.11k/v/r, radio bands) from *how client traffic is switched and policed* (**Policy Profile**: VLAN, Central/Local switching, AAA Override, ACL, QoS, timers). A **Policy Tag** stitches them together and assigns up to **16 WLANs** per AP.',
    keyConcepts: [
      { term: 'WLAN Profile (Air/Security Layer)', detail: 'Defines SSID string, WLAN ID (unique integer 1–4096), security (WPA2/WPA3-Enterprise, PSK, Open/OWE), 802.11k/v/r fast transition, and band (`radio policy dot11 24ghz/5ghz/6ghz`). It carries **zero** VLAN or switching knowledge!' },
      { term: 'Policy Profile (Data/Policy Layer)', detail: 'Defines forwarding (`central switching` vs local), VLAN/VLAN group, DHCP behavior, session/idle timers, AAA Override, QoS profiles, NAC state, and Flex/central ACLs. Reusing the exact same **WLAN Profile** across different **Policy Profiles** lets one SSID (`CORP-WIFI`) drop HQ users onto VLAN 100 and Warehouse users onto VLAN 200.' },
      { term: 'The `default-policy-tag` Trap', detail: 'An AP joins `default-policy-tag` automatically if unmapped. `default-policy-tag` **auto-maps only WLAN IDs 1–16**! If you create WLAN ID `17` (or higher, e.g., WLAN ID `100` for Guest) expecting it to broadcast automatically, APs on `default-policy-tag` will **never broadcast it**. Always create explicit named Policy Tags.' }
    ],
    architectureDetails: [
      'Broadcast discipline: A single Policy Tag supports **max 16 WLAN-to-Policy mappings** per AP; RF best practice recommends keeping **3–4 active SSIDs per radio** to minimize management-frame beacon overhead (each extra SSID consumes significant airtime at low basic rates).',
      '6 GHz requirement note: Any WLAN Profile broadcasting on **6 GHz** requires **WPA3-SAE / WPA3-Enterprise / OWE** (PMF **mandatory**) — legacy WPA2-only or Open SSIDs silently fail to broadcast on 6 GHz radios.',
      'Precondition & Risk Warning: Changing a Policy Tag mapping (e.g., swapping VLAN or disabling/enabling a WLAN) requires toggling `shutdown` -> edit -> `no shutdown` on the WLAN/Policy Profile, which briefly disassociates clients connected to that SSID on every AP referencing that tag.',
      'Deterministic Rollback: Export `show wireless tag policy detailed <name>` prior to editing; revert the `wlan <name> policy <prev-policy>` mapping and `no shutdown` to restore original forwarding cleanly.'
    ],
    cliConfigs: [
      {
        title: 'Build Decoupled WLAN Profile, Policy Profile & Named Policy Tag (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! 1. WLAN Profile (SSID & Security only — NO VLAN here!)
 wlan CORP-WIFI 10 CORP-WIFI
  security wpa psk set-key ascii 0 LabOnlyKey2026!
  security wpa akm dot1x
  no security wpa akm psk
  security pmf optional
  radio policy dot11 24ghz
  radio policy dot11 5ghz
  no shutdown

 ! 2. Policy Profile (VLAN, Switching, AAA Override, Timers)
 wireless profile policy PP-CORP-HQ
  central switching
  central authentication
  vlan VLAN-CORP-HQ
  aaa-override
  session-timeout 28800
  no shutdown

 ! 3. Named Policy Tag (Explicitly map WLAN ID 10 -> PP-CORP-HQ)
 wireless tag policy PT-HQ-OFFICE
  description HQ Standard Floor SSIDs
  wlan CORP-WIFI policy PP-CORP-HQ
end`
      },
      {
        title: 'Audit Policy Tag Mappings & Spot default-policy-tag Trap (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Verify active WLAN-to-Policy bindings & WLAN IDs > 16 (Device tested: 0)
show wlan summary
show wireless tag policy summary
show wireless tag policy detailed default-policy-tag
show ap tag summary | include default-policy-tag`
      }
    ],
    expected: 'Simulated evidence: `show wireless tag policy detailed PT-HQ-OFFICE` binds `CORP-WIFI` (ID 10) to `PP-CORP-HQ`, while `show ap tag summary` confirms zero production APs remain stranded on `default-policy-tag`.',
    comparisonTable: {
      title: 'C9800 Policy Object Responsibilities',
      headers: ['Object', 'Defines', 'Does NOT Define', 'Reusability Example'],
      rows: [
        ['**WLAN Profile**', 'SSID name, ID (1–4096), auth/PMF, 11k/v/r, bands', 'VLAN, ACL, switching mode, timers', 'Single `CORP-WIFI` shared across 50 sites'],
        ['**Policy Profile**', 'VLAN, Central/Local switch, QoS, AAA Override, ACL', 'SSID name or WPA3 key/cipher', '`PP-CORP-HQ` vs `PP-CORP-BRANCH`'],
        ['**Policy Tag**', 'Map up to 16 `WLAN -> Policy` pairs per AP group', 'Site mode (`local`/`flex`) or RF power', '`PT-HQ-OFFICE` vs `PT-WAREHOUSE`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly created SSID `IOT-PROD` (WLAN ID 20) is `UP/Enabled` in `show wlan summary` yet zero APs broadcast it',
        causes: ['Target APs are still assigned to `default-policy-tag`, which **ignores WLAN IDs > 16**.', 'Or WLAN Profile lacks 6 GHz WPA3/PMF compliance so 6 GHz radio suppresses it.'],
        resolution: ['Assign APs to an explicit named **Policy Tag** (`PT-SITE-X`) mapping `wlan IOT-PROD policy PP-IOT-PROD`.', 'Verify `show ap name <ap> wlan summary` shows the SSID pushed to expected radio slots.']
      },
      {
        symptom: 'CLI returns `Cannot modify active profile` when editing Policy Profile or WLAN Profile',
        causes: ['IOS-XE locks active running profiles from destructive edits until administratively shut down.'],
        resolution: ['Schedule brief maintenance impact: execute `shutdown` inside the target profile, apply changes, execute `no shutdown`, or clone a v2 Policy Profile and migrate a canary Policy Tag first.']
      }
    ],
    interviewQA: [
      { q: 'Why does Cisco Catalyst 9800 split **WLAN Profile** and **Policy Profile** instead of putting VLAN inside the WLAN like legacy AireOS?', a: 'B1-B2: It lets you reuse the same Wi-Fi name with different network settings per building. Senior Detail: Decoupling lets you create one global `CORP-WIFI` WLAN Profile (consistent 802.1X/WPA3/11r config) and map it via Policy Tags to `PP-HQ-CENTRAL` in HQ and `PP-BRANCH-FLEX` at branches—eliminating dozens of duplicate SSID definitions.', difficulty: 'Senior' },
      { q: 'What is the **`default-policy-tag` trap** when migrating an engineer from AireOS to Catalyst 9800?', a: 'In Catalyst 9800, `default-policy-tag` auto-maps **only WLAN IDs 1 through 16** (using `default-policy-profile` / VLAN 1). Any WLAN ID `17+` simply never broadcasts on APs left on the default tag, confusing engineers who check only `show wlan summary`.', difficulty: 'Senior' },
      { q: 'If you need to change a VLAN or ACL on a live Policy Profile shared by 500 APs, how do you avoid an immediate outage?', a: 'Do not shut down the shared live profile in place. Clone a new Policy Profile (`PP-CORP-V2`), validate it on a canary Policy Tag + 1–2 test APs, then execute controlled Policy Tag updates during the change window.', difficulty: 'Principal' },
      { q: 'Why must a 6 GHz WLAN Profile fail open authentication / WPA2-PSK checks on Catalyst 9800?', a: 'IEEE 802.11ax/Wi-Fi 6E & Wi-Fi 7 mandate Protected Management Frames (PMF) and WPA3/OWE exclusively on 6 GHz; legacy open or WPA2-only WLAN Profiles are automatically blocked from broadcasting on the 6 GHz radio.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Modular Tag Reuse Without Duplicating SSIDs',
      objectives: ['Create 1 WLAN Profile reused across HQ and Branch Policy Profiles', 'Eliminate default-policy-tag usage'],
      steps: [
        'Define `CORP-WIFI` (ID 25 — deliberately >16 to verify default-policy-tag trap!).',
        'Bind `CORP-WIFI` to `PP-CORP-HQ` inside `PT-HQ` and to `PP-CORP-FLEX` inside `PT-BRANCH`.',
        'Verify with simulated `show wireless tag policy detailed` outputs that ID 25 broadcasts cleanly on both named tags.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 8. Site Tag, AP Join Profile, Flex Profile & wncd Scale
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-site-join-flex-tags',
    title: 'Site Tag (`local-site` vs `no local-site`), AP Join Profile, Flex Profile & wncd Scale',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Architect Site Tags that govern Local vs FlexConnect mode, AP Join Profiles (SSH, CAPWAP timers, power, syslog), Flex Profiles, and clean horizontal scaling across C9800 `wncd` instances.',
    tags: ['Site Tag', 'AP Join Profile', 'Flex Profile', 'no local-site', 'wncd', 'C9800'],
    overview: 'While **Policy Tag** defines SSIDs and **RF Tag** defines radio profiles, the **Site Tag** controls *where* an AP lives architecturally: **Local vs FlexConnect mode**, which **AP Join Profile** manages AP hardware/SSH/syslog/CAPWAP timers, which **Flex Profile** carries branch VLANs/ACLs, and—crucially—**which `wncd` CPU process** handles the AP and its clients.',
    keyConcepts: [
      { term: 'Site Tag Mode Switch (`local-site` vs `no local-site`)', detail: 'Every new Site Tag defaults to `local-site` (Local Mode). To run FlexConnect, you **must** execute `no local-site`, then attach `flex-profile <name>`. Every AP inside that Site Tag immediately inherits Local or FlexConnect mode.' },
      { term: 'AP Join Profile Scope', detail: 'Holds AP-system settings independent of SSIDs: management credentials (`mgmtuser` / SSH / console enable), syslog server destination, NTP/timezone, CAPWAP discovery/heartbeats, PoE power settings, LED state, `mtu`, and Primary/Secondary/Tertiary HA WLC names.' },
      { term: 'Site Tag Sizing & wncd Affinity', detail: 'All APs in a Site Tag bind to **one `wncd` instance** so intra-site roaming stays fast without IPC overhead. Best practice: align Site Tags to natural roaming domains (one building/floor/branch), typically capping massive campuses into <300–500 APs per Site Tag on multi-`wncd` appliances (assumption: standard enterprise roam/auth churn).' }
    ],
    architectureDetails: [
      'Roaming boundary trade-off: Splitting a single open-plan floor across two Site Tags forces inter-`wncd` IPC roaming (still fast on IOS-XE 17.15, just slightly higher control overhead), so keep tightly coupled roaming zones in one Site Tag while separating isolated buildings/branches into distinct Site Tags.',
      'Security hardening via AP Join Profile: Always configure unique strong vaulted AP SSH/enable credentials, disable unneeded Telnet, set AP syslog export to SIEM, and explicitly configure `capwap` heartbeat/retransmit timers for high-latency satellite/WAN sites so APs do not flap into Standalone mode unnecessarily.',
      'Precondition & Risk Warning: Changing an AP’s **Site Tag** (or toggling `local-site` <-> `no local-site` inside an active Site Tag) causes **every AP in that Site Tag to drop CAPWAP, reboot/rejoin, and disconnect all clients**. Always test on a canary Site Tag first.',
      'Deterministic Rollback: Export `show ap tag summary` before bulk Site Tag updates; use scripted `ap <mac>` tag restoration to move affected APs back to their prior Site Tag if connectivity or Flex VLAN issues emerge.'
    ],
    cliConfigs: [
      {
        title: 'Build Hardened AP Join Profile + Local & Flex Site Tags (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! 1. Hardened AP Join Profile (vaulted synthetic placeholder credentials)
 wireless profile ap AP-PROF-ENTERPRISE
  description Global AP System & Security Baseline
  mgmtuser username apadmin password 0 VaultedLabPass!26 secret 0 VaultedEnab!26
  ssh
  no telnet
  syslog host 192.0.2.250
  led-brightness-level 4
  capwap timers heartbeat-timeout 30
  high-availability
   primary WLC-HQ-01 ip 192.0.2.10
   secondary WLC-DR-01 ip 198.51.100.10

 ! 2. HQ Local-Mode Site Tag (keep <= ~350 APs per tag on C9800-40/80)
 wireless tag site ST-HQ-BLDG-A
  description HQ Bldg A Local Mode
  ap-profile AP-PROF-ENTERPRISE
  local-site

 ! 3. Branch FlexConnect Site Tag ('no local-site' REQUIRED!)
 wireless tag site ST-BR-WAW-01
  description Warsaw Branch FlexConnect
  ap-profile AP-PROF-ENTERPRISE
  no local-site
  flex-profile FP-BR-WAW-01
end`
      },
      {
        title: 'Bind All Three Tags Statically to an AP by Ethernet MAC (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Bind Policy + Site + RF tags statically (synthetic lab Ethernet MAC)
configure terminal
 ap aabb.cc10.2030
  policy-tag PT-BR-STANDARD
  site-tag ST-BR-WAW-01
  rf-tag RF-HIGH-DENSITY
end

! Audit tag assignments & verify zero stray APs on default-site-tag
show ap tag summary
show wireless tag site summary`
      }
    ],
    expected: 'Simulated evidence: `ST-HQ-BLDG-A` operates in `Local` mode while `ST-BR-WAW-01` binds `FP-BR-WAW-01` with `no local-site`; `AP aabb.cc10.2030` joins with all three explicit tags and pushes `AP-PROF-ENTERPRISE` SSH/syslog/HA timers cleanly.',
    comparisonTable: {
      title: 'The Catalyst 9800 Three-Tag Triad',
      headers: ['Tag Name', 'Child Profiles Referenced', 'Triggers AP Rejoin on Change?', 'Design Granularity'],
      rows: [
        ['**Policy Tag**', 'Up to 16 `WLAN -> Policy` pairs', 'Brief WLAN update (no reboot)', 'Per SSID broadcast group'],
        ['**Site Tag**', 'AP Join Profile + optional Flex Profile', '**Yes — CAPWAP reset / rejoin**', 'Per building / branch / `wncd` bin'],
        ['**RF Tag**', '2.4 GHz, 5 GHz, and 6 GHz RF Profiles', 'Radio update (no full reboot)', 'Per physical RF environment (Office/WH)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Operator configured `flex-profile FP-BR-01` but `show ap summary` keeps reporting APs as `Local` mode',
        causes: ['Site Tag still has `local-site` enabled (default state), suppressing FlexConnect operation.'],
        resolution: ['Execute `no local-site` inside `wireless tag site ST-BR-01` during a change window; confirm APs rejoin in `FlexConnect` mode.']
      },
      {
        symptom: 'After binding APs to a new Site Tag with `ap-profile AP-PROF-ENTERPRISE`, APs lose console/SSH login expected by admins',
        causes: ['Custom `mgmtuser` username/password in AP Join Profile overwrote legacy default credentials.'],
        resolution: ['Retrieve updated credentials from PAM/vault or update `mgmtuser` in the AP Join Profile; verify SSH login on a single test AP.']
      }
    ],
    interviewQA: [
      { q: 'Which of the three Catalyst 9800 tags (**Policy**, **Site**, or **RF**) is most disruptive to modify on a live AP, and why?', a: 'B1-B2: Changing the **Site Tag** disconnects users because the AP must reconnect to the controller. Senior Detail: Changing a Site Tag can change AP mode (`Local` vs `FlexConnect`) and re-assign the AP to a **different `wncd` CPU process**, requiring CAPWAP teardown, rejoin, and brief client outage—whereas RF/Policy changes usually apply without full CAPWAP reset.', difficulty: 'Senior' },
      { q: 'How can you automate tag assignment across 2,000 APs instead of typing `ap <mac>` manually 2,000 times?', a: 'Use Catalyst 9800 **AP Filter Priority rules** (regex matching AP hostnames like `^AP-WAW-.*`), **AP Location mappings**, **Catalyst Center Wireless Provisioning**, or RESTCONF/Ansible/Python automation driven by CMDB/NetBox source-of-truth.', difficulty: 'Principal' },
      { q: 'What belongs in an **AP Join Profile** versus a **Flex Profile**?', a: 'AP Join Profile holds hardware/system settings common to Local and Flex APs (SSH, syslog, LED, CAPWAP timers, HA WLC names, PoE, MTU). Flex Profile holds branch-specific forwarding settings (VLAN-ID mappings, native VLAN, Flex ACLs, local auth/RADIUS fallback, Efficient Image Upgrade parameters).', difficulty: 'Senior' },
      { q: 'When designing Site Tags for a massive 2,000-AP headquarters, why do you avoid putting every floor in its own tiny tag OR putting the whole campus in one tag?', a: 'One 2,000-AP Site Tag pins everything to a single `wncd` core (CPU bottleneck). Conversely, 200 tiny 10-AP Site Tags increase management sprawl and inter-`wncd` roaming events. Aligning Site Tags to ~150–400 AP logical buildings balances CPU load and keeps intra-building roaming local to one `wncd`.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Automate 3-Tag Mapping via AP Filter Regex',
      objectives: ['Design clean hostname regex matching `AP-<SITE>-<TYPE>-<NUM>`', 'Document AP Join Profile hardening'],
      steps: [
        'Define AP naming standard (`AP-HQ-OFF-01`, `AP-BR1-WH-04`).',
        'Create separate Site Tags for `HQ` (`local-site`) and `BR1` (`no local-site`) referencing hardened `AP-PROF-ENTERPRISE`.',
        'Verify tag filter priority ordering prevents an AP from falling through to `default-site-tag`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 9. RF Tags, RF Profiles & RRM (DCA / TPC / FRA / CleanAir)
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-rf-tags-rrm-dca-tpc-fra',
    title: 'RF Tags, 2.4/5/6 GHz RF Profiles, DCA/TPC/FRA/CleanAir & RRM Churn Dampening',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Tune band-specific RF Profiles inside RF Tags (data rates, channel widths, TPC min/max power bounds, DCA interval/sensitivity, FRA dual-5GHz, CleanAir) and eliminate RRM power/channel churn without assuming universal RSSI magic numbers.',
    tags: ['RF Tag', 'RF Profile', 'RRM', 'DCA', 'TPC', 'FRA', 'CleanAir', '6 GHz'],
    overview: 'Radio Resource Management (**RRM**) dynamically computes **DCA** (Dynamic Channel Assignment), **TPC** (Transmit Power Control), **CHD** (Coverage Hole Detection), and **FRA** (Flexible Radio Assignment) across RF groups. Blindly leaving defaults (`20/40/80 MHz`, wide power range `1–8`, fast 10-minute DCA) creates destructive **RRM churn**—breaking voice/scanner stability and causing co-channel interference. Principal tuning constrains RRM within **site-calibrated power/width guardrails** based on actual predictive/validation surveys.',
    keyConcepts: [
      { term: 'RF Tag & Band-Specific RF Profiles', detail: 'An **RF Tag** bundles three separate RF Profiles: `dot11a` (5 GHz), `dot11b` (2.4 GHz), and `dot11 6ghz` (6 GHz). Separate RF Profiles let offices (`20/40 MHz` 5 GHz, trimmed 2.4 GHz data rates), warehouses (directional/narrow aisles, conservative TPC), and auditoriums share one Policy/Site Tag while running tailored RF physics.' },
      { term: 'DCA, TPC & Dampening Assumptions', detail: '**DCA** selects non-overlapping channels (`1/6/11` in 2.4 GHz; `20` or `40 MHz` in 5 GHz depending on AP density & client SNR budget; `80 MHz` often practical in clean 6 GHz). **TPC** sets tx power bounded between explicit `tx-power-min`/`tx-power-max` (dBm) calibrated to client transmit capability—never assume universal fixed dBm numbers fit both dry-wall offices and metallic racks!' },
      { term: 'FRA & CleanAir Non-Wi-Fi Mitigation', detail: '**FRA** auto-converts XOR radios (e.g., redundant 2.4 GHz slots) into **Monitor** or secondary **5 GHz** roles when Coverage Overlap Factor exceeds threshold. **CleanAir** classifies non-802.11 interferers (microwaves, video cameras, industrial RF welders, DECT) and feeds severity into DCA/EDRRM avoidance.' }
    ],
    architectureDetails: [
      'Data rate trimming rule: Disabling low legacy rates (1/2/5.5/11 Mbps on 2.4 GHz and optionally 6/9 Mbps on 5 GHz depending on legacy IoT/scanner survey) shrinks beacon airtime overhead and pushes distant sticky clients to roam earlier—**Assumption**: verify no legacy 802.11b-only industrial sensors remain before disabling 1–11 Mbps!',
      'Channel-width trade-off: Wider channels (80 MHz in 5 GHz) cut non-overlapping channel count dramatically in dense offices, multiplying co-channel interference (CCI) and dropping effective throughput compared to clean 20/40 MHz reuse. Always validate channel width against **AP density and regulatory domain**.',
      'Precondition & Risk Warning: Lowering `tx-power-max` or disabling 2.4 GHz mandatory rates across a warehouse/hospital without an Ekahau/post-change walk test can strand older 2.4-only scanners or create coverage holes.',
      'Deterministic Rollback: Export existing `show ap dot11 5ghz rf-profile` and `24ghz` settings before tuning; restore prior mandatory/supported rates, channel width, and `tx-power-min/max` bounds inside the RF Profile if roam drops or SNR complaints spike.'
    ],
    cliConfigs: [
      {
        title: 'Create Calibrated Office RF Profiles & RF Tag (Simulated — Validate via Survey)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! 2.4 GHz Office Profile (channels 1/6/11, trim legacy 1/2/5.5/11 if zero 11b clients)
 ap dot11 24ghz rf-profile RFP-24G-OFFICE
  rate RATE_1M disable
  rate RATE_2M disable
  rate RATE_5_5M disable
  rate RATE_11M disable
  rate RATE_12M mandatory
  tx-power-min 8
  tx-power-max 14
  no shutdown

 ! 5 GHz High-Density Office Profile (20 MHz dense reuse; tune bounds per survey)
 ap dot11 5ghz rf-profile RFP-5G-OFFICE
  rate RATE_6M disable
  rate RATE_9M disable
  rate RATE_12M mandatory
  channel chan-width 20
  tx-power-min 11
  tx-power-max 17
  no shutdown

 ! 6 GHz Office Profile (example 80 MHz only where 6 GHz channel count supports reuse)
 ap dot11 6ghz rf-profile RFP-6G-OFFICE
  channel chan-width 80
  tx-power-min 11
  tx-power-max 17
  no shutdown

 ! Bind all three into RF Tag
 wireless tag rf RF-OFFICE-HD
  24ghz-rf-policy RFP-24G-OFFICE
  5ghz-rf-policy RFP-5G-OFFICE
  6ghz-rf-policy RFP-6G-OFFICE
end`
      },
      {
        title: 'Inspect RRM DCA/TPC History, CleanAir & Stabilize Anchor Time (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Audit RRM leader, DCA channel changes, & TPC events (Device tested: 0)
show ap dot11 5ghz rrm group-leader
show ap dot11 5ghz rrm channel
show ap dot11 5ghz summary
show ap dot11 24ghz cleanair device summary

! Dampen DCA churn to scheduled maintenance anchor window (example: 03:00 daily)
configure terminal
 ap dot11 5ghz rrm channel dca anchor-time 3
 ap dot11 5ghz rrm channel dca interval 24
end`
      }
    ],
    expected: 'Simulated evidence: `show ap dot11 5ghz summary` shows APs settled on non-overlapping 20 MHz channels within `11–17 dBm` calibrated bounds; DCA runs cleanly once daily at `03:00` anchor time rather than churning channels during active voice calls.',
    comparisonTable: {
      title: 'RRM Control Loops & Churn Mitigation',
      headers: ['RRM Feature', 'What It Tunes', 'Common Misconfiguration', 'Mitigation / Guardrail'],
      rows: [
        ['**DCA**', 'Channel & width assignment', '10-min interval + 80 MHz in dense 5 GHz', '20/40 MHz reuse + `anchor-time` 24h cycle'],
        ['**TPC**', 'Transmit power (`dBm`)', 'Unbounded min/max (causes max-power islands)', 'Symmetric bounds matched to client Tx power'],
        ['**FRA**', 'XOR radio role (`2.4G`/`5G`/`Mon`)', 'Aggressive switch flaps on border APs', 'Lock warehouse/IoT APs manually if needed'],
        ['**CleanAir / EDRRM**', 'Event-driven interference evasion', 'Too sensitive in industrial plants', 'Log interferers first; tune EDRRM threshold']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Real-time voice/Teams users experience random 2-second dropouts every hour across the entire floor',
        causes: ['Aggressive RRM **DCA** interval or **EDRRM** sensitivity bouncing AP channels mid-day.', 'DFS radar false-positives forcing immediate channel evacuation without fallback planning.'],
        resolution: ['Check `show ap dot11 5ghz rrm channel` / `show logging` for frequent channel-change timestamps.', 'Set DCA `interval 24` with off-hours `anchor-time`, freeze noisy DFS channels if persistent radar events are confirmed via spectrum analysis, and review CleanAir alerts.']
      },
      {
        symptom: 'Older warehouse barcode scanners cannot see the SSID after enabling `RFP-24G-OFFICE`',
        causes: ['Mandatory rate raised to `12 Mbps` (`1–11 Mbps` disabled) while legacy 802.11b scanners require `1–11 Mbps` basic rates.'],
        resolution: ['Never apply office rate-trimming profiles blindly to warehouses: assign a dedicated `RF-WAREHOUSE-LEGACY` tag after auditing exact scanner radio specifications.']
      }
    ],
    interviewQA: [
      { q: 'Why do Principal wireless engineers bound `tx-power-min` and `tx-power-max` in RF Profiles instead of letting TPC use full power (`1–30 dBm`)?', a: 'B1-B2: APs blasting at full power reach farther than weak phones and laptops can talk back, causing one-way drops. Senior Detail: Enterprise mobile clients typically transmit around `10–15 dBm` EIRP. Unbounded AP power creates asymmetric links, sticky clients, and CCI. Constraining TPC bounds (calibrated per site survey, never one universal magic number) aligns cell edges to client return power.', difficulty: 'Principal' },
      { q: 'Why is 80 MHz channel bonding on 5 GHz usually harmful in high-density enterprise offices?', a: 'Each 80 MHz channel consumes four 20 MHz channels, leaving very few non-overlapping channels (especially without DFS). Multiple neighboring APs inevitably collide on the same primary channel—raising CCI, airtime contention, and retry rates beyond what raw PHY gains deliver.', difficulty: 'Senior' },
      { q: 'What problem does setting `dca anchor-time 3` and `dca interval 24` solve?', a: 'Instead of letting DCA reshuffle channels mid-day and disrupt latency-sensitive voice/OT clients, DCA recalculates the optimal global channel plan once daily during an off-peak maintenance window (03:00), reserving immediate mid-day moves solely for severe CleanAir/radar events.', difficulty: 'Senior' },
      { q: 'Before disabling 1, 2, 5.5, and 11 Mbps on 2.4 GHz to reclaim beacon airtime, what assumption must you validate?', a: 'Verify zero legacy 802.11b-only clients (old barcode scanners, medical telemetry pumps, printers, or OT PLCs) operate on that SSID/RF tag—otherwise disabling those mandatory rates disconnects them immediately.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: RF Profile Separation (Office vs Warehouse)',
      objectives: ['Tune two distinct RF Tags without modifying global Policy/Site tags', 'Verify DCA dampening policy'],
      steps: [
        'Compare beacon airtime overhead of `1 Mbps` vs `12 Mbps` lowest basic rate on 2.4 GHz with 4 SSIDs.',
        'Draft `RFP-5G-OFFICE` (20 MHz) vs `RFP-5G-WH` (calibrated bounds + legacy client check) RF Profiles.',
        'Document DFS radar inspection and rollback steps if a channel exclusion removes too much spectrum.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 }
    ]
  });

  // =========================================================================
  // 10. VLAN Mapping, VLAN Groups & AAA Override
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-vlan-map-aaa-override',
    title: 'Policy VLAN / VLAN Groups, AAA Override (`Tunnel-Private-Group-ID`) & Flex VLAN Map Traps',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer dynamic role-based VLAN steering via Cisco ISE RADIUS attributes (`Tunnel-Type`, `Tunnel-Medium-Type`, `Tunnel-Private-Group-ID`), scale subnets with VLAN Groups, and avoid FlexConnect VLAN-name mismatch traps.',
    tags: ['AAA Override', 'VLAN Group', 'Tunnel-Private-Group-ID', 'Flex VLAN Map', 'ISE', 'C9800'],
    overview: 'To avoid broadcasting 10 separate SSIDs for Employees, Contractors, IoT, and Printers, modern Catalyst 9800 designs collapse them onto **1–2 SSIDs** using **AAA Override**. Cisco ISE returns standard **IETF RADIUS attributes** (`Tunnel-Type=13`, `Tunnel-Medium-Type=6`, `Tunnel-Private-Group-ID=<VLAN ID or Name>`) to override the Policy Profile’s default VLAN dynamically—requiring exact matching VLAN definitions on both Central WLC SVIs and FlexConnect AP Flex Profiles.',
    keyConcepts: [
      { term: 'Three Mandatory RADIUS Dynamic VLAN Attributes', detail: 'Every dynamic VLAN return from ISE/NPS/FreeRADIUS requires: `Tunnel-Type = 13 (VLAN)`, `Tunnel-Medium-Type = 6 (IEEE-802)`, and `Tunnel-Private-Group-ID = <VLAN ID or exact VLAN Name>`. Missing any of the three causes WLC to silently ignore the override and drop the user into the fallback Policy Profile VLAN (or fail auth if policy enforces reject).' },
      { term: 'VLAN Groups (Avoiding Massive Broadcast Domains)', detail: 'Single `/20` or `/19` wireless VLANs flood ARP/mDNS/broadcast across thousands of clients. A **VLAN Group** hashes client MACs deterministically across multiple `/24` or `/23` VLANs (e.g., `VLAN-CORP-101, 102, 103`), maintaining subnet sticky roaming while limiting broadcast blast radius.' },
      { term: 'FlexConnect VLAN Name Mapping Trap', detail: 'When ISE returns a **VLAN Name** (`VLAN-IOT`) instead of numeric ID (`140`), every FlexConnect **Flex Profile** MUST define that exact case-sensitive `vlan-name VLAN-IOT -> vlan-id 140` mapping, **and** the branch switchport trunk must allow VLAN `140`—otherwise clients authenticate `PASS` in ISE yet get zero IP or stuck in `IP_LEARN`!' }
    ],
    architectureDetails: [
      'VLAN Name vs Numeric ID trade-off: Returning **VLAN Name** (`VLAN-CORP`) from ISE works cleanly across 50 branches that have *different local numeric VLAN IDs* (Site A maps `VLAN-CORP` -> `110`; Site B maps `VLAN-CORP` -> `210`), but demands strict case-sensitive spelling discipline inside every Flex Profile.',
      'Policy Profile `aaa-override` prerequisite: If `aaa-override` is NOT enabled inside the Policy Profile, Catalyst 9800 **silently ignores** all RADIUS `Tunnel-Private-Group-ID`, dACL, and session-timeout overrides returned by ISE!',
      'Precondition & Risk Warning: Editing a VLAN Group membership or removing a VLAN currently mapped in active FlexConnect APs will abruptly drop DHCP/ARP reachability for clients hashed onto the removed VLAN.',
      'Deterministic Rollback: Keep a valid default fallback VLAN assigned inside the Policy Profile (with restricted ACL if zero-trust requires quarantine); remove `aaa-override` only if malfunctioning ISE policies steer everyone into broken VLANs, then validate client DHCP recovery.'
    ],
    cliConfigs: [
      {
        title: 'Configure VLAN Group & Enable AAA Override on Policy Profile (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! Define VLAN Group to spread broadcast load across 3 x /24 VLANs
 vlan group VG-CORP-HQ vlan-list 101-103

 ! Enable AAA Override on Policy Profile (default fallback VLAN if no override)
 wireless profile policy PP-CORP-DYNAMIC
  central switching
  central authentication
  vlan VG-CORP-HQ
  aaa-override
  no shutdown

 ! FlexConnect Profile mapping case-sensitive VLAN Name -> local branch VLAN ID
 wireless profile flex FP-BRANCH-A
  vlan-name VLAN-CORP
   vlan-id 210
  vlan-name VLAN-IOT
   vlan-id 240
end`
      },
      {
        title: 'Verify Client Effective VLAN, AAA Override Source & Flex Map (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Confirm effective assigned VLAN vs fallback Policy VLAN (Device tested: 0)
show wireless client mac-address aaaa.bbbb.0001 detail | include Policy|VLAN|AAA|Flex
show vlan group
show wireless profile flex detailed FP-BRANCH-A | section Vlan`
      }
    ],
    expected: 'Simulated evidence: Client `aaaa.bbbb.0001` authenticates via ISE returning `Tunnel-Private-Group-ID=VLAN-IOT`; `show wireless client ... detail` proves `AAA Override: Enabled`, `Assigned VLAN: 240 (VLAN-IOT)` overriding Policy Profile default `VG-CORP-HQ`.',
    comparisonTable: {
      title: 'Static VLAN vs VLAN Group vs AAA Override Comparison',
      headers: ['Strategy', 'Client Broadcast Control', 'Role-Based Segmentation', 'FlexConnect Trap / Dependency'],
      rows: [
        ['**Single Static VLAN**', 'Poor at >500–1,000 clients', 'Requires 1 SSID per role', 'Simple; blows up beacon airtime at scale'],
        ['**VLAN Group**', 'Good (MAC-hash across `/24`s)', 'Same role across pool', 'Ensure all member VLANs exist on trunk/L3'],
        ['**AAA Override (VLAN ID)**', 'Depends on target VLAN', 'Dynamic per AD/ISE group', 'All branches must standardize same VLAN ID'],
        ['**AAA Override (VLAN Name)**', 'Depends on site mapping', 'Dynamic + site-flexible', 'Case-sensitive `vlan-name` in Flex Profile']
      ]
    },
    troubleshooting: [
      {
        symptom: 'ISE Live Logs show `PASS (VLAN-IOT returned)` yet client hangs in `IP_LEARN` with `169.254.x.x` APIPA address',
        causes: ['Branch Flex Profile missing exact case-sensitive `vlan-name VLAN-IOT` mapping (e.g., typo `vlan-iot`).', 'Branch switchport trunk missing numeric VLAN `240` or missing SVI DHCP relay.'],
        resolution: ['Run `show wireless client mac-address <mac> detail` to inspect actual applied VLAN vs requested override.', 'Fix case-sensitive `vlan-name` in Flex Profile, verify trunk allowed VLANs and local DHCP helper on L3 gateway.']
      },
      {
        symptom: 'Every user lands in the default Policy Profile VLAN even though ISE Authorization Profile configures `VLAN 240`',
        causes: ['`aaa-override` missing from Policy Profile.', 'ISE omitted `Tunnel-Type=13 (VLAN)` or `Tunnel-Medium-Type=6 (IEEE-802)`.'],
        resolution: ['Enable `aaa-override` in Policy Profile (requires `shutdown` -> edit -> `no shutdown`), and verify all 3 IETF RADIUS attributes appear in ISE Access-Accept details.']
      }
    ],
    interviewQA: [
      { q: 'Which three standard RADIUS attributes must Cisco ISE send for Catalyst 9800 dynamic VLAN assignment?', a: 'B1-B2: It needs the VLAN ID plus two helper attributes telling the controller it is a LAN VLAN. Senior Detail: `Tunnel-Type = 13` (VLAN), `Tunnel-Medium-Type = 6` (IEEE-802), and `Tunnel-Private-Group-ID = <VLAN ID or exact VLAN Name>`. Missing any one causes silent fallback to the Policy Profile VLAN.', difficulty: 'Senior' },
      { q: 'Why do global enterprises with 50 branches often return a **VLAN Name** instead of a numeric VLAN ID via AAA Override?', a: 'Legacy sites rarely share identical numbering schemes. Returning `VLAN-CORP` lets Site A map it to local VLAN `110` inside its Flex Profile while Site B maps it to `210`—using a single global ISE Authorization Profile.', difficulty: 'Principal' },
      { q: 'How does a **VLAN Group** prevent broadcast storms on a 2,000-user HQ SSID without breaking roaming?', a: 'The WLC deterministically hashes client MAC addresses across a pool of smaller L2 VLANs (e.g., `101–104`), keeping each broadcast/ARP domain manageable while returning the same hashed VLAN as the user roams between campus APs.', difficulty: 'Senior' },
      { q: 'Why does returning `VLAN-IOT` from ISE work in HQ Local Mode but break at one FlexConnect branch with a `PASS` log?', a: 'HQ terminates VLANs centrally on the WLC/core. FlexConnect branches translate VLAN names locally using the **Flex Profile** (`vlan-name`). A missing entry, case mismatch, or unallowed branch switchport trunk VLAN breaks local DHCP while ISE still records `Access-Accept`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Dynamic VLAN Steering With Case-Sensitive Flex Mapping',
      objectives: ['Configure `VG-CORP-HQ` + `aaa-override`', 'Diagnose a broken case-mismatch `vlan-iot` vs `VLAN-IOT` Flex mapping'],
      steps: [
        'Write the Policy Profile with `aaa-override` and default fallback VLAN.',
        'Draft the Flex Profile mapping `VLAN-CORP -> 210` and `VLAN-IOT -> 240`.',
        'Verify the exact 3 RADIUS attributes expected inside an ISE Access-Accept trace.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 11. ISE / RADIUS / RadSec & Client State Machine (FSM) + CoA
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-ise-radius-client-fsm',
    title: 'RADIUS / RadSec Auth & Accounting, Client State Machine (`authenticating -> ip_learn -> run`) & CoA',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Configure resilient Cisco ISE RADIUS/RadSec authentication, accounting, and RFC 5176 CoA (UDP 1700/3799) while mastering the exact Catalyst 9800 Client State Machine transitions for rapid onboarding forensics.',
    tags: ['ISE', 'RADIUS', 'RadSec', 'Client FSM', 'CoA', 'IP_LEARN', 'C9800'],
    overview: 'Every wireless client joining a Catalyst 9800 advances through a strict **Client State Machine (FSM)**: `Idle -> Assoc/Auth -> Authenticating -> L2 Auth Complete -> IP_LEARN -> WebAuth (if CWA) -> RUN`. Knowing **which exact FSM state** stalls distinguishes an **802.1X/ISE cert failure** (`Authenticating`) from a **DHCP/VLAN/trunk failure** (`IP_LEARN`) or **CoA/profiling timeout** (`WebAuth`). Secure enterprise links upgrade cleartext UDP 1812/1813 to **RadSec (TLS over TCP 2083)**.',
    keyConcepts: [
      { term: 'Client State Machine (FSM) Stages', detail: '`Idle` -> `Associating` -> `Authenticating` (EAP/MAB/PSK/4-way handshake) -> `IP_LEARN` (DHCP/ARP/IPv6 ND snooping) -> `WebAuth Pending` (optional CWA redirect) -> `RUN` (full forwarding). `show wireless client summary` instantly shows which bucket holds stuck clients.' },
      { term: 'RADIUS vs RadSec (TLS TCP 2083)', detail: 'Classic RADIUS uses UDP `1812` (Auth) / `1813` (Acct) with legacy MD5 shared-secret obfuscation (fragile over WAN/Internet). **RadSec** wraps RADIUS inside mutual-TLS on **TCP 2083**—stronger confidentiality, TCP reliability, and PKI authentication (requires trusted ISE/CA cert on C9800).' },
      { term: 'Dynamic Authorization (CoA — RFC 5176)', detail: 'Enables Cisco ISE to send `CoA-Request` (Reauthenticate / Port Bounce / Terminate) back to the C9800 on **UDP 1700** (Cisco default in many configs) or **UDP 3799** (RFC standard). Required for **CWA** post-login privilege upgrade, posture compliance changes, and Endpoint Quarantine (ANC).' }
    ],
    architectureDetails: [
      'Accounting & ISE Session Visibility: Always enable **RADIUS Accounting** (interim updates typically 15–60 min, balancing session accuracy against PSN load) and `radius-server attribute 6 on-for-login-auth` / `attribute 31 mac format` / `attribute 32 nas-identifier` so ISE receives `Calling-Station-Id`, `Framed-IP-Address`, and AP location attributes consistently.',
      'NAC / CoA Prerequisite: For ISE to flip a client from **CWA Guest/Posture Quarantine** to **Full Access**, the Policy Profile MUST enable `aaa-override` and **NAC (`nac`)** (`network access control`) so `aaa server radius dynamic-author` accepts the CoA message matching the active client session.',
      'Precondition & Risk Warning: Switching an active ISE server group from UDP RADIUS to RadSec TLS without staging certificate trustpoints and firewall **TCP 2083** rules simultaneously will blackhole every 802.1X/MAB login across all WLANs referencing that AAA method list.',
      'Deterministic Rollback: Configure RadSec as a parallel secondary AAA server group, test against a canary Policy Profile + WLAN, and retain the tested UDP 1812/1813 server group reference so rollback is a single method-list swap.'
    ],
    cliConfigs: [
      {
        title: 'Configure ISE RADIUS Server Group, CoA & AAA Method Lists (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `aaa new-model
! Define ISE PSNs (RFC 5737 lab placeholders; vaulted secrets in production)
radius server ISE-PSN-1
 address ipv4 192.0.2.181 auth-port 1812 acct-port 1813
 key 0 LabRadSecret!26
radius server ISE-PSN-2
 address ipv4 198.51.100.181 auth-port 1812 acct-port 1813
 key 0 LabRadSecret!26

aaa group server radius ISE-GRP
 server name ISE-PSN-1
 server name ISE-PSN-2
 deadtime 15

! Dynamic Authorization (CoA) listener accepting ISE pushes (UDP 1700)
aaa server radius dynamic-author
 client 192.0.2.181 server-key 0 LabRadSecret!26
 client 198.51.100.181 server-key 0 LabRadSecret!26

! Bind method lists (referenced inside WLAN & Policy Profiles)
aaa authentication dot1x DOT1X-ISE group ISE-GRP
aaa authorization network AUTHZ-ISE group ISE-GRP
aaa accounting network ACCT-ISE start-stop group ISE-GRP`
      },
      {
        title: 'Inspect Client FSM State, RADIUS Counters & CoA Rejects (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Spot where clients are stuck (Authenticating vs IP_LEARN vs WebAuth vs Run)
show wireless client summary
show wireless client mac-address aaaa.bbbb.0002 detail | include State|Policy|AAA|IP

! Check RADIUS reachability, timeouts & CoA NAK counters (Device tested: 0)
show aaa servers
show wireless stats client detail | include Fail|Reject|Timeout`
      }
    ],
    expected: 'Simulated evidence: `show aaa servers` reports `ISE-PSN-1` and `ISE-PSN-2` `ALIVE`; `show wireless client summary` displays authenticated users advancing `Authenticating -> IP_LEARN -> Run`; `CoA` events show `0` `NAK/Invalid-Secret` drops.',
    comparisonTable: {
      title: 'Client FSM Stall Point Diagnostic Matrix',
      headers: ['Stuck FSM State', 'Layer Failing', 'First Check to Run', 'Top Root Causes'],
      rows: [
        ['**Associating / Idle**', 'L1/L2 RF or 802.11', 'Sniffer / `ra-trace`', 'Rate mismatch, PMF/WPA3 mismatch, low SNR'],
        ['**Authenticating**', 'EAP / 802.1X / 4-way', 'ISE Live Logs + `show aaa servers`', 'Wrong cert/key, RADIUS timeout, secret mismatch'],
        ['**IP_LEARN**', 'DHCP / VLAN / Trunk', 'Switch trunk + DHCP relay/scope', 'Missing Flex VLAN, full DHCP pool, blocked UDP 67/68'],
        ['**WebAuth Pending**', 'CWA Portal / CoA', 'Redirect ACL + ISE CoA log', 'DNS/HTTPS blocked, missing `nac`/CoA key mismatch'],
        ['**RUN** (no traffic)', 'L3 Data / ACL / FW', 'Data ACL + `show wireless client`', 'Blocking dACL/Flex ACL, asymmetric routing']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients finish Guest CWA login in browser yet remain stuck on the portal with zero internet access',
        causes: ['C9800 `dynamic-author` missing ISE PSN IP or mismatched shared secret, causing ISE CoA `NAK`/timeout.', 'Policy Profile missing `nac` or `aaa-override`.'],
        resolution: ['Verify `show aaa servers` CoA counters and match `client <psn-ip> server-key` on C9800 against ISE Network Device entry.', 'Verify `nac` is enabled under Policy Profile and inspect UDP 1700/3799 firewall rules.']
      },
      {
        symptom: 'All 802.1X logins time out right after migrating RADIUS to **RadSec (TCP 2083)**',
        causes: ['Firewall allows UDP 1812/1813 but drops TCP 2083.', 'Expired/untrusted ISE RadSec CA certificate in C9800 trustpoint.'],
        resolution: ['Confirm TCP 2083 bidirectionally and validate `show crypto pki certificates` plus TLS handshake alerts; fall back to UDP 1812/1813 server group until PKI trust chain passes.']
      }
    ],
    interviewQA: [
      { q: 'If 50 wireless clients show stuck in **`IP_LEARN`** in `show wireless client summary`, is the problem Cisco ISE 802.1X authentication?', a: 'B1-B2: No—they already passed login and are waiting for an IP address. Senior Detail: `IP_LEARN` occurs *after* L2 Authentication (`Authenticating`) succeeds. The controller is waiting to snoop a valid DHCP ACK/ARP packet. Check trunk VLANs, FlexConnect `vlan-name` mapping, `ip helper-address`, DHCP scope exhaustion, and rogue DHCP snooping before touching ISE.', difficulty: 'Senior' },
      { q: 'What protocol advantage does **RadSec** give over traditional UDP 1812/1813 RADIUS across untrusted WAN links?', a: 'RadSec encapsulates RADIUS inside **mutual-TLS over TCP 2083**, eliminating legacy MD5 shared-secret weaknesses, encrypting all credentials/attributes in transit, and preventing silent UDP packet loss over congested WAN links.', difficulty: 'Principal' },
      { q: 'Why does **ISE CoA** break Guest CWA portals even when the initial RADIUS login succeeds?', a: 'Initial auth uses C9800->ISE (UDP 1812). CoA flips the direction: **ISE->C9800 (UDP 1700 or 3799)**. If a firewall blocks inbound CoA, `dynamic-author` omits the secondary PSN IP, or the CoA port/secret mismatches, ISE cannot tell the WLC to drop the redirect and apply full access.', difficulty: 'Senior' },
      { q: 'What does `deadtime 15` protect against inside a multi-PSN `aaa group server radius`?', a: 'When `ISE-PSN-1` stops responding, the C9800 marks it dead for 15 minutes and immediately routes subsequent client auths to `ISE-PSN-2` instead of wasting seconds timing out every client login on the dead node.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Client FSM Triage & CoA Validation Drill',
      objectives: ['Map 4 synthetic failure tickets directly to exact C9800 FSM states', 'Verify dynamic-author CoA config'],
      steps: [
        'Classify Ticket A (wrong EAP password), Ticket B (full DHCP scope), Ticket C (missing `vlan-name` Flex map), Ticket D (blocked UDP 1700) into exact FSM states.',
        'Draft the dual-PSN `ISE-GRP` with `deadtime` and `dynamic-author` block.',
        'Document the rollback procedure for testing RadSec TLS on a canary WLAN.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 12. Client Exclusion Reasons, Session/Idle/PMK Timers & DHCP Required
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-exclusion-timeouts-dhcp',
    title: 'Client Exclusion Reasons, Session/Idle/PMK Timers & DHCP Required vs Bridging',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose silent client blacklisting (exclusion list), tune Session/Idle/PMK/User-Idle timers for roaming vs static OT devices, and weigh `dhcp-required` security enforcement against static-IP bridging.',
    tags: ['Client Exclusion', 'Session Timeout', 'Idle Timeout', 'PMK Cache', 'DHCP Required', 'C9800'],
    overview: 'A frustrating operational ticket is *"my laptop worked 10 minutes ago and now refuses to connect for 1–3 minutes with zero ISE errors!"* Usually the client triggered **Client Exclusion** (repeated 802.1X, PSK, WebAuth, or IP theft failures) or hit a mismatched **Session/Idle/PMK timer**. Equally critical, enabling **`dhcp-required`** blocks static-IP/spoofed clients—protecting offices while breaking static-IP warehouse printers or PLCs if misapplied.',
    keyConcepts: [
      { term: 'Client Exclusion Triggers & Timer', detail: 'Default C9800 temporarily blocks offending MACs (often **60 seconds**; configurable) after consecutive failures: **802.1X Auth fail** (e.g., 3x wrong password), **PSK/WPA wrong key**, **WebAuth fail**, **IP theft/duplicate IP**, **DHCP fail**, or **excessive auth attempts**. Excluded clients are silently ignored without hitting ISE until the exclusion timer expires or an admin clears them.' },
      { term: 'Session Timeout vs Idle Timeout vs PMK Cache', detail: '**Session Timeout** forces periodic re-authentication (e.g., 28,800s / 8h Corp, 86,400s / 24h IoT — avoid aggressive 1,800s re-auths on voice/scanners!). **User Idle Timeout** clears inactive sleeping clients (default 300s). **PMK Cache** allows fast 802.1X roaming reuse without full EAP roundtrips until PMK/session expires.' },
      { term: '`dhcp-required` vs Static-IP Bridging', detail: 'With **`dhcp-required`** enabled on a Policy Profile, the client **must** obtain an IP via DHCP (snooped by WLC) to leave `IP_LEARN` and reach `RUN`—blocking IP spoofing and stale wrong-subnet leases. With it **disabled**, static-IP devices (printers, cameras, AGVs) can ARP their way into `RUN` at the cost of weaker spoofing enforcement.' }
    ],
    architectureDetails: [
      'Passive/IoT sleep trap: Static IoT sensors sending UDP telemetry once every 10 minutes drop silently if `idle-timeout` is `300s` (5 min); tune `idle-timeout` (or `session-timeout`) per **Policy Profile** dedicated to IoT rather than relaxing Corp Office security globally.',
      'IP Theft false-positive risk: Dual-homed laptops, misconfigured NAT routers, or aggressive roaming phones renewing stale ARP entries can trigger **`IP Theft`** exclusions if not investigated; inspect `show wireless exclusionlist` before blindly disabling exclusion protection globally.',
      'Precondition & Risk Warning: Enabling `dhcp-required` on an existing industrial/printer WLAN immediately drops every device configured with a static IP address.',
      'Deterministic Rollback: Toggle `no dhcp-required` (or revert `exclusionlist` timer inside Policy Profile) after `shutdown` -> edit -> `no shutdown`, and clear stuck MACs via `clear wireless client mac-address <mac>` or exclusion clear commands.'
    ],
    cliConfigs: [
      {
        title: 'Tune Exclusion, Timers & DHCP Required per Policy Profile (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! Office Corp Policy Profile: strict DHCP required, 8h session, 60s exclusion
 wireless profile policy PP-CORP-STRICT
  dhcp-required
  exclusionlist
  exclusion-timeout 60
  session-timeout 28800
  idle-timeout 300
  no shutdown

 ! Static-IP IoT / Printer Profile: allow static IP (no dhcp-required)
 wireless profile policy PP-IOT-STATIC
  no dhcp-required
  exclusionlist
  exclusion-timeout 60
  session-timeout 86400
  idle-timeout 1800
  no shutdown
end`
      },
      {
        title: 'Audit Excluded Clients & Clear Specific Blacklisted MACs (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! View currently excluded MAC addresses & exact reason (Device tested: 0)
show wireless exclusionlist
show wireless client summary | include Excluded

! Clear a single fixed user after password reset (do not disable global protection)
clear wireless exclusionlist mac-address aaaa.bbbb.0003`
      }
    ],
    expected: 'Simulated evidence: `show wireless exclusionlist` reveals `aaaa.bbbb.0003` excluded for `802.1X Authentication Failure` (`Remaining: 42s`); `PP-IOT-STATIC` permits static-IP printer ARP into `RUN` while `PP-CORP-STRICT` enforces snooped DHCP leases.',
    comparisonTable: {
      title: 'Timer & DHCP Policy Choices: Office vs Industrial/IoT',
      headers: ['Setting', 'Corporate Office (`PP-CORP`)', 'Static IoT / Printers (`PP-IOT`)', 'Side Effect if Misconfigured'],
      rows: [
        ['**`dhcp-required`**', 'Enabled (anti-spoofing)', 'Disabled (if static IPs exist)', 'Enabled breaks static-IP OT/printers'],
        ['**`session-timeout`**', '8–12 hrs (`28800–43200s`)', '24 hrs (`86400s`)', 'Too short disrupts active voice/scanner calls'],
        ['**`idle-timeout`**', '300s (5 min)', '900–1800s (match sleep cycle)', 'Too short drops sleepy telemetry sensors'],
        ['**`exclusion-timeout`**', '60s (180s if brute-force risk)', '60s', 'Disabled opens DoS / credential-stuffing storm']
      ]
    },
    troubleshooting: [
      {
        symptom: 'User enters wrong AD password 3 times, corrects it immediately, yet cannot connect for 60 seconds and ISE shows zero new logs',
        causes: ['C9800 placed the client MAC into **Client Exclusion** (`802.1X Auth Failure`), silently discarding retries until timeout expires.'],
        resolution: ['Run `show wireless exclusionlist`, verify client MAC + reason, optionally run `clear wireless exclusionlist mac-address <mac>`, and have user reconnect cleanly.']
      },
      {
        symptom: 'Warehouse Zebra printer connects to WPA2-PSK SSID yet never pings even with valid static IP/gateway',
        causes: ['Policy Profile has `dhcp-required` enabled, blocking non-DHCP static-IP devices from leaving `IP_LEARN` state.'],
        resolution: ['Assign a dedicated `PP-IOT-STATIC` Policy Profile with `no dhcp-required` (prefer DHCP reservations when possible for cleaner IPAM hygiene).']
      }
    ],
    interviewQA: [
      { q: 'Why do Cisco ISE Live Logs go completely silent when a user retries connecting right after entering the wrong password 3 times?', a: 'B1-B2: The controller temporarily blocks the device for a minute so it does not spam the login server. Senior Detail: Catalyst 9800 **Client Exclusion** catches repeated `802.1X`/PSK/WebAuth/IP-theft failures and blacklists the MAC locally (commonly 60s), dropping probes/EAP frames before forwarding anything to ISE.', difficulty: 'Senior' },
      { q: 'What security benefit does `dhcp-required` provide, and when MUST you disable it?', a: 'It forces clients to obtain an IP via snooped DHCP before entering `RUN`, preventing static IP spoofing and wrong-subnet leaks across VLAN changes. Disable it (or convert devices to DHCP reservations) only on dedicated IoT/printer Policy Profiles where static IPs cannot be eliminated.', difficulty: 'Senior' },
      { q: 'Why is setting `session-timeout 1800` (30 minutes) usually a bad idea for warehouse voice headsets or barcode scanners?', a: 'Every 30 minutes it triggers forced re-authentication across hundreds of active devices, risking momentary packet drops during live picks/calls and heavy EAP/CPU load on ISE/WLC. Longer timers (8–24h) paired with CoA/ANC handle revocation cleanly without routine churn.', difficulty: 'Principal' },
      { q: 'What causes an **`IP Theft`** client exclusion on a Catalyst 9800?', a: 'Two devices report/ARP the same IPv4 address (e.g., rogue static IP colliding with a DHCP lease, stale client ARP across VLANs, or spoofed gateway/VM bridging) while IP theft protection is active.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Exclusion List Triage & Policy Timer Design',
      objectives: ['Differentiate exclusion vs ISE failure', 'Design Corp vs IoT Policy Profile timers'],
      steps: [
        'Inspect simulated `show wireless exclusionlist` output covering `802.1X` vs `IP Theft` reasons.',
        'Draft `PP-CORP-STRICT` and `PP-IOT-STATIC` comparing `dhcp-required`, `idle-timeout`, and `session-timeout`.',
        'Document why DHCP reservations remain preferred over disabling `dhcp-required` on shared Corp SSIDs.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 13. Guest CWA, Redirect ACL, Walled Garden & Anchor DMZ Export
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-guest-cwa-anchor-export',
    title: 'Guest CWA Redirect ACL, Walled Garden & Local Breakout vs Mobility Anchor DMZ Export',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build secure Guest Wi-Fi with Cisco ISE Central Web Authentication (CWA), exact inverse-logic Redirect ACLs & URL Walled Gardens, and decide between local firewall breakout vs EoUDP/CAPWAP Mobility Anchor DMZ tunneling.',
    tags: ['Guest Wi-Fi', 'CWA', 'Redirect ACL', 'Walled Garden', 'Mobility Anchor', 'DMZ', 'C9800'],
    overview: 'Secure enterprise **Guest Wi-Fi** enforces complete isolation from internal RFC 1918 networks while delivering reliable captive-portal onboarding. **Central Web Auth (CWA)** relies on **inverse-logic Redirect ACLs** (`DENY` = do NOT redirect / allow directly to DNS, DHCP & ISE portal; `PERMIT` = **DO redirect** to ISE!). Traffic egress splits between **Mobility Anchor DMZ tunneling** (classic internal-to-DMZ EoUDP tunnel) and **Local FlexConnect/VRF Breakout** straight to a guest firewall.',
    keyConcepts: [
      { term: 'Inverse-Logic Redirect ACL (`DENY` = Exempt, `PERMIT` = Redirect)', detail: 'Unlike normal security ACLs, in a **CWA Redirect ACL**: **`deny` traffic bypasses redirection** (e.g., DHCP UDP 67/68, DNS UDP 53, ISE Portal TCP `8443`/`8905`/HTTPS, Walled Garden CDNs). **`permit` traffic gets hijacked/redirected** to the ISE CWA URL (`tcp any any eq 80/443`). Reversing `permit`/`deny` breaks every guest browser!' },
      { term: 'Walled Garden & OAuth/CNA Captive Probes', detail: 'Modern iOS/Android/Windows clients probe captive URLs over HTTP/HTTPS before opening browsers. If DNS, ISE portal FQDNs, OCSP/CRL checks, or Apple/Google SSO endpoints fail inside the pre-auth ACL, guests see **blank pages or SSL certificate warnings**.' },
      { term: 'Mobility Anchor DMZ vs Local Breakout', detail: '**Anchor-Foreign DMZ**: Foreign HQ C9800 tunnels guest traffic via Mobility EoUDP (`UDP 16666/16667`) directly to an **Anchor C9800-CL/L** inside the external DMZ—zero guest packets touch internal corporate routing! **Local Breakout**: FlexConnect local VLAN / dedicated VRF sends guest traffic straight to a branch firewall/SASE tunnel (saves WAN hairpinning).' }
    ],
    architectureDetails: [
      'Same-VLAN/Anchor configuration rule: When configuring **Mobility Anchor Export**, both the **Foreign WLC** (Campus) and **Anchor WLC** (DMZ) must configure the **exact same WLAN name/security**, join the same Mobility Group/Domain (or configured peer), and map the Policy Profile to **`export-anchor`** (on Anchor side) / Mobility Anchor IP (on Foreign side).',
      'HTTPS Redirect Certificate Trust: Redirecting HTTPS causes browser warnings unless the **Anchor/C9800 virtual IP** holds a publicly trusted TLS certificate matching the configured FQDN (`virtual-ip` hostname) — never present a self-signed lab cert to public guests.',
      'Precondition & Risk Warning: Leaving `permit ip any any` at the end of a **Guest Post-Auth** security ACL (instead of explicitly blocking `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`!) exposes internal corporate servers directly to unauthenticated visitors. Keep Pre-Auth Redirect ACL and Post-Auth Security ACL strictly separated.',
      'Deterministic Rollback: Keep the Guest Policy Profile isolated on its own WLAN/Tag so testing a new Redirect ACL or Anchor peer never disrupts Corp/OT SSIDs; revert `anchor` binding or ACL reference on the Guest Policy Profile to restore prior behavior immediately.'
    ],
    cliConfigs: [
      {
        title: 'CWA Inverse-Logic Redirect ACL & Post-Auth RFC1918 Block ACL (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! 1. CWA PRE-AUTH REDIRECT ACL (DENY = BYPASS REDIRECT, PERMIT = REDIRECT TO ISE!)
ip access-list extended ACL-CWA-REDIRECT
 10 deny udp any eq bootpc any eq bootps
 20 deny udp any any eq domain
 30 deny ip any host 192.0.2.181
 40 deny ip host 192.0.2.181 any
 50 permit tcp any any eq www
 60 permit tcp any any eq 443

! 2. POST-AUTH GUEST SECURITY ACL (DENY RFC1918, PERMIT INTERNET ONLY)
ip access-list extended ACL-GUEST-POSTAUTH
 10 permit udp any eq bootpc any eq bootps
 20 permit udp any any eq domain
 30 deny ip any 10.0.0.0 0.255.255.255
 40 deny ip any 172.16.0.0 0.15.255.255
 50 deny ip any 192.168.0.0 0.0.255.255
 60 permit ip any any`
      },
      {
        title: 'Anchor WLC Export-Anchor & Foreign WLC Mobility Anchor Link (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! ON DMZ ANCHOR WLC (C9800-CL in DMZ): terminate guest VLAN 900 locally
wireless profile policy PP-GUEST-DMZ
 central switching
 vlan VLAN-GUEST-900
 export-anchor
 no shutdown

! ON CAMPUS FOREIGN WLC: tunnel Guest WLAN over Mobility EoUDP to DMZ Anchor
wireless mobility group member mac aaaa.bbbb.9999 ip 203.0.113.50 group DMZ-ANCHOR
wireless profile policy PP-GUEST-DMZ
 central switching
 mobility anchor 203.0.113.50 priority 1
 no shutdown

! Verify Mobility Anchor tunnel state (Device tested: 0)
show wireless mobility summary
show wireless client summary | include GUEST`
      }
    ],
    expected: 'Simulated evidence: `show wireless mobility summary` displays `DMZ-ANCHOR` (`203.0.113.50`) as `Control and Data Path: UP`; guest HTTP requests hit `ACL-CWA-REDIRECT` line 50/60 (redirected to ISE `192.0.2.181`), while DHCP/DNS/ISE traffic hits `deny` lines (exempt from hijack).',
    comparisonTable: {
      title: 'Guest Egress Architecture: Mobility Anchor DMZ vs Local Breakout',
      headers: ['Dimension', 'Mobility Anchor DMZ (EoUDP)', 'Local Branch Breakout (Flex/VRF)'],
      rows: [
        ['**Internal LAN Exposure**', 'Zero — tunneled L2/EoUDP straight to DMZ', 'Requires strict local VLAN + VRF + FW ACLs'],
        ['**WAN Bandwidth / Latency**', 'Hairpins all guest traffic back to HQ DMZ', 'Optimal — exits directly to branch ISP/SASE'],
        ['**Operational Simplicity**', '1 centralized DMZ DHCP/NAT/Firewall', 'Must manage guest ACL/FW at every branch'],
        ['**Best Fit**', 'HQ campuses, regulated finance/healthcare', 'Distributed branches, retail, guest hotspots']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Guest connects to SSID, never sees CWA portal, AND cannot even resolve DNS (`nslookup` fails)',
        causes: ['Engineer used normal ACL logic (`permit udp any any eq domain`) inside the **Redirect ACL**, causing DNS packets to be hijacked/redirected instead of passing directly!'],
        resolution: ['Change DHCP (`bootps`/`bootpc`), DNS (`domain`), and ISE PSN portal IPs to **`deny`** inside `ACL-CWA-REDIRECT`. Leave `permit tcp any any eq www/443` solely for traffic to redirect.']
      },
      {
        symptom: 'Foreign WLC clients associate to `GUEST-WIFI` but never receive DHCP IP from Anchor DMZ WLC',
        causes: ['Firewall between Campus Foreign WLC and DMZ Anchor WLC blocks **UDP 16666** (control) or **UDP 16667** (data) / DTLS mismatch.', 'Policy Profile name mismatch between Foreign and Anchor WLC.'],
        resolution: ['Verify `show wireless mobility summary` shows both Control AND Data path `UP` (UDP 16666 + 16667 open bidirectionally). Match exact WLAN/Policy Profile names and Anchor priority.']
      }
    ],
    interviewQA: [
      { q: 'Why do engineers constantly break Guest CWA portals by putting **`permit udp any any eq domain`** at the top of the Redirect ACL?', a: 'B1-B2: Redirect ACLs work backwards from normal firewall ACLs. Senior Detail: In a Cisco **Redirect ACL**, **`deny` means DO NOT redirect (allow directly)**, while **`permit` means DO redirect to the ISE portal**. Writing `permit` for DNS or ISE server traffic traps DNS/portal packets inside the redirect engine and kills onboarding completely.', difficulty: 'Senior' },
      { q: 'What firewall ports connect a Campus Foreign C9800 to a DMZ Anchor C9800 for Guest Wi-Fi tunneling?', a: 'On Catalyst 9800 IOS-XE, Mobility uses **EoUDP**: **UDP 16666** for Mobility Control and **UDP 16667** for Mobility Data (encapsulated guest traffic). Notice legacy AireOS used IP Protocol 97 (EoIP); firewalls blocking UDP 16667 keep control `UP` while dropping all guest DHCP/web packets!', difficulty: 'Senior' },
      { q: 'When should a multi-site enterprise replace DMZ Mobility Anchoring with Local Breakout for Guest Wi-Fi?', a: 'When branch guest bandwidth (streaming/updates) wastes expensive MPLS/SD-WAN capacity hairpinning back to a central HQ DMZ. Using a dedicated FlexConnect local VLAN -> guest firewall/NAT/SASE tunnel gives local ISP breakout while still isolating corporate RFC 1918 networks.', difficulty: 'Principal' },
      { q: 'How do you keep a guest on `GUEST-WIFI` from accessing internal RFC 1918 subnets *after* they click Accept on the portal?', a: 'Ensure ISE returns a **Post-Auth dACL** (or bind a Post-Auth Security ACL on the Anchor/DMZ firewall) explicitly denying `10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16` before `permit ip any any`—never rely only on the Pre-Auth Redirect ACL.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build & Audit CWA Redirect ACL + DMZ Anchor Tunnel',
      objectives: ['Author error-free inverse-logic Redirect ACL', 'Confirm Foreign->Anchor EoUDP firewall matrix'],
      steps: [
        'Write `ACL-CWA-REDIRECT` exempting DHCP, DNS, and ISE PSN (`192.0.2.181`) while redirecting HTTP/HTTPS.',
        'Draft the Foreign (`mobility anchor`) + Anchor (`export-anchor`) Policy Profile pair.',
        'Verify firewall permit table includes UDP `16666` (control) and `16667` (data) rather than legacy IP proto 97.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 14. Mobility Groups, EoUDP (16666/16667) & L2 vs L3 Roaming
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-mobility-groups-l2-l3-roam',
    title: 'Mobility Groups/Domains, EoUDP Control/Data (16666/16667) & Symmetric L2 vs L3 Anchor-Foreign Roaming',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design seamless inter-controller roaming across C9800 mobility domains using EoUDP (UDP 16666/16667), distinguishing L2 intra-subnet fast handoffs from L3 Anchor-Foreign symmetric tunneling.',
    tags: ['Mobility', 'EoUDP', '16666', '16667', 'L2 Roam', 'L3 Roam', 'Anchor-Foreign', 'C9800'],
    overview: 'When a user walks from Building A (served by **WLC-1**) to Building B (served by **WLC-2**), Catalyst 9800 controllers cooperate via **Mobility** tunnels using **EoUDP** (**UDP 16666** control, **UDP 16667** data). If both controllers share the exact same client subnet/VLAN, it performs a **Layer 2 Roam** (zero tunnel hairpin). If the subnets differ, it preserves the client’s IP address via **Layer 3 Anchor-Foreign Symmetric Tunneling**.',
    keyConcepts: [
      { term: 'Mobility Group vs Mobility Domain', detail: 'Same **Mobility Group Name** (case-sensitive!) allows fast seamless peering and automatic symmetric mobility tunnels for intra-campus handoffs. Different Mobility Group names within a Mobility Domain (or cross-group peers) still allow roaming via explicit peer entries—typically keeping inter-building roaming inside one **Mobility Group**.' },
      { term: 'EoUDP Protocol & Keepalives (16666 / 16667)', detail: 'Unlike legacy AireOS (which used IP Protocol 97 EoIP for data), Catalyst 9800 **strictly uses EoUDP**: **UDP 16666** for Mobility Control (discovery, handoff messages, keepalives) and **UDP 16667** for Mobility Data (encapsulated Layer 3 roamed client frames). Keepalives verify both control and data paths independently.' },
      { term: 'L2 Roam vs L3 Roam (Anchor-Foreign) & Export-Anchor', detail: '**L2 Roam**: identical client VLAN/subnet on WLC-1 and WLC-2 -> client context moves to WLC-2 (`Local`), zero data tunnel needed. **L3 Roam**: different subnets -> **WLC-1 becomes Anchor**, **WLC-2 becomes Foreign**; WLC-2 tunnels the client’s traffic back over UDP 16667 to WLC-1 so the client’s **IP address and active TCP/VoIP calls never drop**!' }
    ],
    architectureDetails: [
      'Mobility Oracle & Symmetric Tunneling: Catalyst 9800 builds **symmetric** EoUDP tunnels (`Anchor <-> Foreign`) automatically between peers; verify **MTU** across the inter-WLC link (EoUDP adds IP/UDP encapsulation overhead, similar to CAPWAP) to prevent silent large-frame fragmentation drops for L3-roamed users.',
      'Software/Version Compatibility: Always check the IOS-XE 17.15 Compatibility Matrix before peering C9800s running different releases (e.g., `17.15.x` <-> `17.12.x` during rolling upgrades or legacy AireOS `8.10` migrations). Mobility peers must also share matching **Mobility MAC** uniqueness (never clone a VM without changing Mobility MAC!).',
      'Precondition & Risk Warning: Changing `wireless mobility group name` or `wireless mobility domain` on a live production C9800 resets existing mobility tunnels and briefly disrupts active L3-roamed sessions.',
      'Deterministic Rollback: Record `show wireless mobility summary` (local group name, domain, Mobility MAC, and peer list) prior to modifications; revert peer IP or group name immediately if tunnels stay `Control/Data Down`.'
    ],
    cliConfigs: [
      {
        title: 'Configure Mobility Group & Symmetric Peer Between Two C9800s (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! On WLC-1 (WMI 192.0.2.10) — peer toward WLC-2 (198.51.100.10)
configure terminal
 wireless mobility group name CAMPUS-GLOBAL
 wireless mobility group domain HQ-DOMAIN
 wireless mobility group member mac 0050.56ab.0002 ip 198.51.100.10 group CAMPUS-GLOBAL
end

! On WLC-2 (WMI 198.51.100.10) — symmetric peer back to WLC-1 (192.0.2.10)
configure terminal
 wireless mobility group name CAMPUS-GLOBAL
 wireless mobility group domain HQ-DOMAIN
 wireless mobility group member mac 0050.56ab.0001 ip 192.0.2.10 group CAMPUS-GLOBAL
end`
      },
      {
        title: 'Verify Mobility Control/Data Path & Client Anchor/Foreign Role (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Confirm BOTH Control (16666) AND Data (16667) report UP (Device tested: 0)
show wireless mobility summary
show wireless mobility statistics

! Inspect whether a roamed client is Local, Foreign, or Anchor
show wireless client mac-address aaaa.bbbb.0004 detail | include Mobility|Anchor|VLAN`
      }
    ],
    expected: 'Simulated evidence: `show wireless mobility summary` shows `Control and Data Path: UP` between `192.0.2.10` and `198.51.100.10`; after roaming across subnets, WLC-2 reports the client role as **`Foreign`** anchored at `192.0.2.10`, keeping the original IP and TCP session intact.',
    comparisonTable: {
      title: 'Inter-WLC Roaming & Encapsulation Comparison',
      headers: ['Roam Type', 'Subnet Match?', 'Client IP Changes?', 'Traffic Path After Roam'],
      rows: [
        ['**Intra-WLC Roam**', 'Same VLAN', 'No', 'AP2 -> WLC-1 (intra-`wncd` fast path)'],
        ['**Inter-WLC L2 Roam**', 'Same VLAN/subnet', 'No', 'AP2 -> WLC-2 (`Local`, no EoUDP data hairpin)'],
        ['**Inter-WLC L3 Roam**', 'Different subnet', 'No (preserved!)', 'AP2 -> WLC-2 (`Foreign`) ==UDP 16667==> WLC-1 (`Anchor`)'],
        ['**DMZ Guest Anchor**', 'Anchored in DMZ', 'No', 'AP -> Campus WLC (`Foreign`) ==UDP 16667==> DMZ (`Anchor`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Mobility summary shows **`Control Path: UP`** yet **`Data Path: DOWN`** between WLC-1 and WLC-2',
        causes: ['Firewall allows **UDP 16666** (control) but blocks **UDP 16667** (data) or asymmetric return path drops keepalives.', 'Duplicate/cloned Mobility MAC or mismatched MTU dropping padded data probes.'],
        resolution: ['Permit **UDP 16666 and UDP 16667** bidirectionally between WLC Wireless Management IPs; verify MTU >= 1500 end-to-end and check `show wireless mobility statistics`.']
      },
      {
        symptom: 'Clients drop VoIP calls and pull a brand-new IP when walking from Building A (`WLC-1`) to Building B (`WLC-2`)',
        causes: ['WLC-1 and WLC-2 are missing Mobility peer entries or have mismatched **case-sensitive** Mobility Group names (`Campus` vs `CAMPUS`).'],
        resolution: ['Align exact Mobility Group & Domain names, add symmetric peer MAC/IP entries on both WLCs, and verify `Control/Data Path: UP` before retesting walk roam.']
      }
    ],
    interviewQA: [
      { q: 'How does an L3 Inter-Controller Roam keep a user’s active Zoom/VoIP call alive when Building B uses a completely different subnet?', a: 'B1-B2: The new controller privately tunnels that user’s traffic back to the original controller so their IP address never changes. Senior Detail: When the client associates to WLC-2 (`Foreign`), Mobility EoUDP control (UDP 16666) queries WLC-1 (`Anchor`). Because subnets differ, WLC-2 preserves the client’s IP/PMK context and encapsulates all user frames over **UDP 16667** back to WLC-1 for egress.', difficulty: 'Senior' },
      { q: 'Why does migrating firewall rules from legacy AireOS mobility to Catalyst 9800 cause `Control UP / Data DOWN`?', a: 'Legacy AireOS used **IP Protocol 97 (EoIP)** for Mobility Data, whereas Catalyst 9800 IOS-XE uses **EoUDP on UDP 16667** (with Control on UDP 16666). Firewalls permitting only IP proto 97 drop C9800 data tunnels silently.', difficulty: 'Principal' },
      { q: 'What happens operationally if an engineer clones a `C9800-CL` VM for a second site without regenerating/updating its Mobility/System identity?', a: 'Duplicate Mobility MAC addresses cause mobility peer table collisions, broken `Anchor-Foreign` tunnel state, and erratic client disassociations across both controllers.', difficulty: 'Senior' },
      { q: 'If WLC-1 and WLC-2 share the exact same client VLAN across a campus fiber ring, does an inter-controller roam still send traffic over UDP 16667?', a: 'No. Because both controllers own the same subnet/VLAN, it performs an **L2 Roam**: client database entry shifts to WLC-2 as `Local`, avoiding EoUDP data-plane hairpinning entirely (only UDP 16666 control handoff runs).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Symmetric Mobility Group & L2/L3 Roam Verification',
      objectives: ['Configure bidirectional C9800 peer statements', 'Predict Anchor/Foreign state for 2 roam scenarios'],
      steps: [
        'Write symmetric `wireless mobility group member` configs between `192.0.2.10` and `198.51.100.10`.',
        'Verify firewall rules allow UDP `16666` + `16667` bidirectionally.',
        'Trace client state transitions for identical VLAN (L2 roam) vs distinct subnet (L3 Anchor-Foreign roam).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Release Notes', url: REFS.rn1715 }
    ]
  });

  // =========================================================================
  // 15. HA SSO (Active/Standby), RMI+RP Gateway & N+1 Failover
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-ha-sso-rmi-nplus1',
    title: 'HA SSO (Active/Standby), RP vs RMI+RP Gateway Reachability, AP HA Priority & N+1 Design',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer split-brain-proof Catalyst 9800 High Availability comparing Stateful Switchover (HA SSO) with RP vs RMI+RP against N+1 Secondary/Tertiary geographic failover.',
    tags: ['HA SSO', 'RMI', 'RP', 'Split-Brain', 'N+1', 'Failover', 'C9800'],
    overview: 'Catalyst 9800 **HA SSO** pairs two identical hardware/virtual controllers over a dedicated **RP (Redundancy Port)** so the Standby hot-syncs AP CAPWAP state, client sessions, and DTLS keys—achieving **sub-second switchover** without dropping APs or clients. Adding **RMI (Redundancy Management Interface) + RP** solves split-brain detection by pinging the **default gateway** independently. For geographic DR across separate data centers, combine local **HA SSO** with **N+1** Primary/Secondary/Tertiary priming.',
    keyConcepts: [
      { term: 'RP-Only vs RMI + RP Pairing', detail: '**RP-Only**: heartbeat exclusively over the direct Redundancy Port cable (if RP cable fails while both chassis stay powered, **Split-Brain** occurs — both become Active!). **RMI+RP** (recommended enterprise standard): assigns unique mgmt IPs on the Wireless Management VLAN to Active/Standby (`chassis 1` / `chassis 2`) enabling **gateway ping verification**, independent SSH/SNMP health polling, and **split-brain prevention**.' },
      { term: 'HA SSO Strict Prerequisites', detail: 'Both controllers MUST be the **exact same hardware model / C9800-CL sizing**, run the **exact same IOS-XE version** (unless executing supported ISSU), share identical license/feature posture, and stay within **strict RTT limits** on the RP link (Cisco requires low-latency direct L2 RP—typically <80 ms / ideally same rack, never stretched over lossy WANs!).' },
      { term: 'N+1 Failover & AP HA Fallback Priority', detail: '**N+1** places a backup WLC in a second building/DC. APs prime `Primary` (`WLC-HQ-SSO`), `Secondary` (`WLC-DR`), `Tertiary`. **Unlike HA SSO**, N+1 failover is **stateful? No — stateless AP rejoin** (APs detect dead Primary via CAPWAP heartbeats and re-establish tunnels + clients on Secondary). Enable **AP Fallback** carefully so APs return cleanly when Primary stabilizes.' }
    ],
    architectureDetails: [
      'Split-brain survival logic (`RMI+RP`): If the RP cable cuts while both nodes run, both nodes check **RMI reachability to the default gateway** (and peer RMI). Only the side maintaining valid connectivity retains Active role; the isolated peer reboots/recovers to Standby—preventing duplicate WMI IP collisions.',
      'Monitoring & patch discipline: Unlike RP-only pairing where the Standby chassis is unreachable over IP, RMI enables SNMP/MDT/SSH polling on both chassis independently so operators catch failing Standby PSUs, flash wear, or software-sync drift before a real failover occurs.',
      'Precondition & Risk Warning: Never pair two HA SSO controllers across a stretched L2 WAN with unstable latency or configure identical RMI IPs for chassis 1 and chassis 2; misconfigured RMI/WMI subnets can strand both units in `Recovery` or `Active/Active` duplicate-IP outage.',
      'Deterministic Rollback: For scheduled HA break/maintenance, disable pairing cleanly via `no redundancy` only on the isolated Standby node (never on Active carrying live traffic) after recording `show chassis` and `show redundancy`, and verify upstream switches learn only one Active MAC for the WMI.'
    ],
    cliConfigs: [
      {
        title: 'Configure HA SSO with RMI+RP & Chassis Priority (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Pair identically sized C9800-40/80 or C9800-CL nodes (Device tested: 0)
! On Chassis 1 (preferred Active)
chassis 1 priority 2
redun-management interface Vlan10 chassis 1 address 192.0.2.11 chassis 2 address 192.0.2.12

! Verify HA pairing mode (RMI + RP) & gateway keepalive health
show chassis
show chassis rmi
show redundancy states
show redundancy switchover history`
      },
      {
        title: 'Test Controlled HA Switchover & Verify N+1 AP Priming (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Run ONLY during approved maintenance window AFTER Standby Hot confirmed!
redundancy force-switchover

! Post-switchover validation (verify zero dropped APs / Standby returns HOT)
show ap summary | count
show wireless client summary | include Number
show chassis`
      }
    ],
    expected: 'Simulated evidence: `show chassis` shows Chassis 1 `Active` and Chassis 2 `Standby Hot` with `RMI + RP` active; after `redundancy force-switchover`, Chassis 2 assumes `Active` while AP count and `RUN` client count remain stable with zero CAPWAP reset storm.',
    comparisonTable: {
      title: 'Catalyst 9800 High Availability Modes Compared',
      headers: ['HA Design', 'Switchover Speed', 'AP/Client Session Loss?', 'Geographic Separation', 'Cost / Hardware Match'],
      rows: [
        ['**HA SSO (RP only)**', 'Sub-second (Hot)', 'Minimal/None', 'Same rack / DC only', 'Identical pair (Split-brain risk!)'],
        ['**HA SSO (RMI + RP)**', 'Sub-second (Hot)', 'Minimal/None', 'Same rack / low-RTT DC', 'Identical pair (Enterprise Standard)'],
        ['**N+1 (Primary/Sec)**', 'Tens of seconds', 'Yes (CAPWAP rejoin)', 'Cross-DC / cross-region', 'Flexible model/count (lower cost)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'HA Standby unit stays stuck in **`Standby Cold`** or **`Recovery Mode`** after reboot',
        causes: ['IOS-XE version mismatch or differing boot mode (`BUNDLE` vs `INSTALL`) between Chassis 1 and Chassis 2.', 'RMI cannot ping default gateway or peer RMI (VLAN trunk/ACL drop).'],
        resolution: ['Verify `show version`, `show boot`, and `show chassis rmi` on both nodes. Confirm identical IOS-XE `INSTALL` package image and reachable gateway before re-pairing.']
      },
      {
        symptom: 'APs fail over to DR `N+1` WLC during HQ outage and never return after HQ recovers',
        causes: ['**AP Fallback** disabled globally on WLC (`no ap fallback`) or Primary WLC name/IP mismatch in AP Join Profile.'],
        resolution: ['Check `show ap name <ap> config general | include Primary|Fallback`. Enable controlled AP fallback (or schedule maintenance move) so APs return off-hours rather than causing mid-day bounce.']
      }
    ],
    interviewQA: [
      { q: 'What exact problem does adding **RMI (Redundancy Management Interface)** solve compared to RP-only HA SSO?', a: 'B1-B2: It prevents both controllers from thinking they are the boss at the same time if the link cable breaks. Senior Detail: In **RMI+RP** mode, Active and Standby hold unique IPs on the WMI VLAN (`192.0.2.11`/`.12`), actively ping the default gateway for split-brain arbitration, and allow direct SSH/SNMP monitoring of the Standby node—eliminating blind `Active/Active` duplicate-IP outages.', difficulty: 'Senior' },
      { q: 'Why cannot you stretch a single Catalyst 9800 **HA SSO** pair between Warsaw and New York?', a: 'HA SSO requires ultra-low, stable L2/direct RP latency and identical fast state replication. WAN jitter/packet loss triggers chronic Standby reloads or split-brain events. Place **HA SSO pairs locally** in each DC and use **N+1** (Primary/Secondary/Tertiary) across WAN sites.', difficulty: 'Principal' },
      { q: 'What happens to connected Wi-Fi clients during an **HA SSO** switchover vs an **N+1** failover?', a: 'In **HA SSO (`Standby Hot`)**, AP CAPWAP tunnels, DTLS keys, and client states are already synced, so clients remain connected with negligible interruption. In **N+1**, APs time out dead CAPWAP heartbeats, discover/join the Secondary WLC, and rebuild client tunnels/sessions—taking tens of seconds with brief disconnect.', difficulty: 'Senior' },
      { q: 'Should **AP Fallback** be enabled blindly on an HQ Primary WLC during busy business hours?', a: 'Not necessarily: if HQ flaps back up at 11:00 AM, automatic fallback triggers a rejoin storm dropping active calls/scanners on the DR WLC. Many enterprises either keep fallback controlled via scheduled off-hours move or ensure long Primary recovery hold-timers.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Dual-DC HA SSO (RMI+RP) + N+1 Failover Plan',
      objectives: ['Map IP addressing for WMI + RMI1 + RMI2', 'Write pre/post switchover checklist'],
      steps: [
        'Allocate `/29` or `/24` management IPs for Active WMI (`192.0.2.10`), Chassis 1 RMI (`192.0.2.11`), Chassis 2 RMI (`192.0.2.12`), and DR N+1 (`198.51.100.10`).',
        'Document the 5 mandatory pre-switchover checks (`Standby Hot`, identical IOS-XE, RMI gateway ping, config saved, zero active ISSU).',
        'Compare expected downtime across HA SSO vs N+1 failover.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 High Availability Guide', url: REFS.ha1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 16. Upgrades, Install Mode, ISSU Limits & Rolling AP Upgrade Caveat
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-upgrades-issu-limits',
    title: 'IOS-XE Install Mode, ISSU Eligibility & 17.15 Restrictions (Defects & Rolling AP Upgrade Caveats)',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Plan zero-surprise Catalyst 9800 software upgrades using Install Mode (`install add/activate/commit`), evaluate ISSU path restrictions (including documented early 17.15 caveats), and avoid Rolling AP Upgrade pitfalls.',
    tags: ['Install Mode', 'ISSU', '17.15', 'CSCws35670', 'Upgrade', 'Rolling AP Upgrade', 'C9800'],
    overview: 'Catalyst 9800 software lifecycle strictly prefers **Install Mode** (`packages.conf` + unpacked `.pkg` files) over legacy Bundle Mode (`.bin`). On HA SSO pairs, **ISSU** promises hitless upgrades—**HOWEVER**, Cisco explicitly documents critical **ISSU restrictions** (no major-train jumps, no downgrades, no LDPE↔NPE switches, no config edits mid-ISSU) and early **17.15.x caveats** (defects `CSCws35670`, `CSCwr15775`, `CSCws19380`, resolved in `17.15.5+`). Principal engineers always inspect exact Release Notes and keep **N+1 Rolling Upgrade** ready as a safe alternative.',
    keyConcepts: [
      { term: 'Install Mode (`add -> activate -> commit`) vs Bundle Mode', detail: '**Install Mode** unpacks the `.bin` into `.pkg` sub-packages driven by `bootflash:packages.conf`: faster boot, lower RAM footprint, **mandatory for ISSU & SMUs/APSPs**. Remember to run **`install commit`** after soak validation—otherwise a subsequent reboot auto-rolls back to the old version!' },
      { term: 'ISSU Restrictions & Early 17.15 Caveats', detail: 'Requires HA SSO (`Standby Hot`) + Install Mode + **supported path matrix** (no `16.x -> 17.x`, **no ISSU downgrade**, no `.s` ES images, no LDPE↔NPE, **zero config edits** during ISSU). Critically, Cisco flagged early 17.15 builds under **CSCws35670 / CSCwr15775 / CSCws19380** advising operators to avoid ISSU on impacted paths (fixed in **17.15.5+**); always verify target build Release Notes!' },
      { term: 'Rolling AP Upgrade Caveat (`percentage` & RF coverage)', detail: 'Staggered AP upgrades (`ap image site-filter` / `ap image upgrade-percentage` 15–25%) reboot slices of APs sequentially. **Caveat**: APs do not guarantee perfect neighbor RRM power boost instantaneously—warehouse aisles or single-AP branch closets STILL experience brief localized dead spots when their sole AP reboots.' }
    ],
    architectureDetails: [
      'Flash & Intermediate Hop Check on 17.15+: Starting in `17.15.1+`, controller image bundles exceed ~1.5 GB. Upgrading directly from much older trains (e.g., `17.9.x` or `17.11.x`) may require cleaning stale `bootflash:` packages (`install remove inactive`) and stepping through an intermediate release (e.g., `17.12.x`) per Cisco Release Notes.',
      'Compatibility & External Dependency Check: Before scheduling the upgrade, verify interoperability matrix entries for Catalyst Center, Cisco ISE, AP models (especially EoL APs dropped from newer code trains), and any active SMUs/APSPs—removing incompatible patches before activation.',
      'Precondition & Risk Warning: NEVER execute `write memory`, tag edits, or Catalyst Center provisioning pushes while an **ISSU** transaction is `In Progress`. Always capture `show tech-support wireless`, backup running-config off-box, and verify `free bootflash:` (>3 GB safe margin) on **BOTH** Active and Standby nodes.',
      'Deterministic Rollback: Before `install commit`, **`install abort issu`** / **`install rollback to committed`** cleanly reverts to the prior committed package set! Post-commit, rollback requires a traditional cold `install` downgrade window (ISSU downgrades are strictly unsupported).'
    ],
    cliConfigs: [
      {
        title: 'Standard IOS-XE Install Mode Clean Upgrade Workflow (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! 1. Pre-check boot mode, HA Standby Hot, and free flash (BOTH nodes!)
show boot
show redundancy states
dir bootflash: | include bytes free
install remove inactive

! 2. Stage & verify new image (example placeholder 17.15.5)
copy sftp://192.0.2.50/C9800-80-universalk9_wlc.17.15.05.SPA.bin bootflash:
verify /md5 bootflash:C9800-80-universalk9_wlc.17.15.05.SPA.bin

! 3. Non-ISSU Install Mode activate (maintenance window reload) -> verify -> commit!
install add file bootflash:C9800-80-universalk9_wlc.17.15.05.SPA.bin activate commit`
      },
      {
        title: 'ISSU 3-Step Workflow & Abort/Status Checks (Verify Release Notes First!)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Use ONLY on verified bug-free ISSU paths (e.g., fixed builds 17.15.5+)!
! Step A: Add & Activate ISSU (zero config edits during process!)
install add file bootflash:C9800-80-universalk9_wlc.17.15.05.SPA.bin activate issu

! Step B: Monitor state until both chassis report Activated/Uncommitted
show install summary
show issu state detail

! Step C: Commit after soak test (OR abort if defect/anomaly appears!)
install commit
! Rollback ONLY while uncommitted:
! install abort issu`
      }
    ],
    expected: 'Simulated evidence: `show install summary` confirms `C9800-80` transitioned cleanly to `packages.conf` `17.15.05` (`C` = Committed); `show redundancy states` confirms `Active`/`Standby Hot` post-soak with zero orphaned uncommitted packages.',
    comparisonTable: {
      title: 'Catalyst 9800 Upgrade Methods Compared',
      headers: ['Method', 'Controller Outage', 'Supports Downgrade?', 'Key Requirement / Caveat'],
      rows: [
        ['**Install Mode Cold Reload**', '5–15 min WLC + APs', 'Yes (cold reload)', 'Cleanest fallback; resets APs unless predownloaded'],
        ['**ISSU (HA SSO)**', 'Near-hitless WLC', '**NO** (strictly unsupported)', 'Path matrix + avoid early 17.15 bugs (`17.15.5+` fix)'],
        ['**N+1 Rolling Upgrade**', 'Minimal (per-wave)', 'Yes (to standby node)', 'Requires spare/DR WLC + AP predownload']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After an overnight reload following an upgrade, the C9800 boots right back onto the OLD IOS-XE version',
        causes: ['Operator executed `install add ... activate` (or `activate issu`) and forgot to run **`install commit`** before the rollback timer expired or next reboot.'],
        resolution: ['Verify `show install summary` (`U` = Uncommitted vs `C` = Committed). Always complete `install commit` after confirming AP joins, SSIDs, and client health.']
      },
      {
        symptom: 'GUI unresponsive, NETCONF broken, or 802.11be SSID missing immediately after ISSU into early `17.15.x` build',
        causes: ['Known early `17.15` ISSU defect family (`CSCws35670` / `CSCwr15775` / `CSCws19380` prior to `17.15.5`).'],
        resolution: ['Do not run further ISSU steps; capture `show tech-support wireless`, check Cisco Bug Search Tool for your exact build, abort if uncommitted or schedule cold reload / fixed maintenance build (`17.15.5+`).']
      }
    ],
    interviewQA: [
      { q: 'Why did Cisco advise avoiding ISSU on certain early **IOS-XE 17.15** paths, and what safer alternative exists?', a: 'B1-B2: Bugs in early 17.15 could break the controller GUI or stop Wi-Fi SSIDs from broadcasting after a live upgrade. Senior Detail: Defects **`CSCws35670`, `CSCwr15775`, and `CSCws19380`** impacted ISSU in early 17.15 builds (resolved starting in **`17.15.5`**). Always validate exact build matrices first—and prefer **N+1 Rolling Upgrade** or cold Install Mode window when caveats apply.', difficulty: 'Principal' },
      { q: 'Can you perform an **ISSU downgrade** on a Catalyst 9800 HA SSO pair if a new feature breaks production 2 weeks later?', a: 'No. ISSU downgrades are **strictly unsupported**. Rollback via `install abort issu` only works while the upgrade remains **uncommitted**. Once `install commit` runs, returning to older code requires a standard cold maintenance outage.', difficulty: 'Senior' },
      { q: 'Why must a Catalyst 9800 run in **Install Mode** rather than **Bundle Mode** for enterprise operations?', a: 'Install Mode (`packages.conf`) boots faster, uses less RAM (only required sub-packages load), and is **mandatory** for ISSU, SMUs (Software Maintenance Updates), and AP Service Packs (APSPs).', difficulty: 'Senior' },
      { q: 'What common misconception breaks **Rolling AP Upgrades** at small branch closets or narrow warehouse aisles?', a: 'Administrators assume 20% staggered AP reboots mean zero client drops. In single-AP branch rooms or RF edge aisles without dense neighbor overlap, rebooting that AP still creates a brief coverage outage for clients pinned to it.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Pre-Upgrade Go/No-Go Checklist for IOS-XE 17.15.5',
      objectives: ['Audit Release Notes caveats & flash budget', 'Verify `install commit` vs `abort` state transitions'],
      steps: [
        'Write a 10-point Go/No-Go table checking Install Mode, `free bootflash:`, MD5 checksum, HA `Standby Hot`, NTP, backups, and exact Bug Search checks.',
        'Compare ISSU vs N+1 Rolling Upgrade risk profiles for a 2,000-AP 24x7 factory.',
        'Document the rollback decision tree before vs after `install commit`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Release Notes', url: REFS.rn1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 High Availability Guide', url: REFS.ha1715 }
    ]
  });

  // =========================================================================
  // 17. AP Image Predownload & FlexConnect Efficient Image Upgrade
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-ap-predownload-flex-eff',
    title: 'AP Image Predownload, FlexConnect Efficient Image Upgrade (Primary AP TFTP/HTTPS Relay) & Throttling',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Shrink wireless maintenance windows from hours to minutes using AP Image Predownload, FlexConnect Efficient Image Upgrade (1 Primary AP downloads over WAN, relays locally on LAN), and staggered AP swaps.',
    tags: ['AP Predownload', 'Efficient Image Upgrade', 'FlexConnect', 'Primary AP', 'WAN Throttling', 'C9800'],
    overview: 'Upgrading 200 APs across a 10 Mbps branch WAN **without predownload** pulls 200 full AP image copies simultaneously during your maintenance window—saturating WAN links and burning hours! **AP Image Predownload** pushes the new code silently in the background days earlier. On FlexConnect sites, **Efficient Image Upgrade** designates **1 Primary AP per model per Flex site** to pull the image once over the WAN, then relay it at LAN speed to sibling APs.',
    keyConcepts: [
      { term: 'AP Image Predownload (`ap image predownload`)', detail: 'Downloads the staged WLC target IOS-XE AP image into every AP’s secondary flash partition while APs continue serving production clients normally. During the maintenance window, APs simply **`swap` + reboot** (~3–5 min) instead of downloading over the WAN!' },
      { term: 'FlexConnect Efficient Image Upgrade', detail: 'Inside a **Flex Profile**, enabling Efficient Image Upgrade elects **one Primary AP per AP hardware model** at that site (e.g., one `C9120AXI`, one `CW9166I`). Only the Primary pulls the image across the WAN; slave/secondary APs pull it over local Gigabit/mGig LAN via TFTP/CAPWAP relay from the Primary AP—slashing WAN bytes by **80–95%** at multi-AP branches.' },
      { term: 'WAN & Concurrency Throttling (`ap image site-filter` / `upgrade-limit`)', detail: 'Never blast 2,000 APs at once across a hub C9800. Target waves using **Site Tags** (`site-filter`) and tune maximum concurrent AP downloads / swap iterations so CPU, TFTP/CAPWAP threads, and branch WAN QoS remain healthy.' }
    ],
    architectureDetails: [
      'Local-LAN firewall requirement for Efficient Image Upgrade: Sibling FlexConnect APs must be permitted to reach the **Primary AP’s IP address** on the local branch AP Management VLAN (`TFTP UDP 69` / ephemeral relay ports depending on IOS-XE build)—watch out for **Switchport Private VLAN / Port Isolation** blocking AP-to-AP lateral traffic!',
      'Staggered swap choreography: Combining Efficient Image Upgrade with staggered iterations (e.g., swapping 20–25% of APs at a time per Flex site) preserves neighboring coverage across multi-AP offices during firmware activation—though single-AP closets still incur a brief reboot blip.',
      'Precondition & Risk Warning: Check AP free flash space before triggering predownload on older AP models (`17.15+` AP images grew larger). Predownloading **without** sufficient headroom leaves APs reporting `Predownload Failed — Insufficient Memory`.',
      'Deterministic Rollback: Triggering `ap image predownload abort` stops active background transfers cleanly without touching running production firmware; if a swapped AP fails to boot the new partition, AP boot-fallback reverts to the prior active image partition.'
    ],
    cliConfigs: [
      {
        title: 'Enable FlexConnect Efficient Image Upgrade in Flex Profile (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 wireless profile flex FP-BRANCH-EFF
  ! Elect 1 Primary AP per model per site to pull once over WAN
  efficient-upgrade enable
  ! Optional: constrain concurrent swaps on branch reboot
  ap upgrade staggered iteration 2
end`
      },
      {
        title: 'Execute & Monitor Staged AP Image Predownload + Swap (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! 1. Start predownload for target Site Tag wave ONLY (no outage!)
ap image predownload
ap image site-filter add ST-BR-WAW-01
ap image predownload site-filter ST-BR-WAW-01

! 2. Monitor Primary vs Secondary Flex relay progress (Device tested: 0)
show ap image summary
show ap image file-transfer
show wireless profile flex detailed FP-BRANCH-EFF | include Upgrade

! 3. Abort if WAN utilization spikes unexpectedly
! ap image predownload abort`
      }
    ],
    expected: 'Simulated evidence: `show ap image summary` reports 1 Primary `CW9166I` at `ST-BR-WAW-01` pulling from C9800 once (`100% Completed`), followed by 19 sibling APs receiving the image locally at LAN speed with `Predownloaded` status ready for a 4-minute maintenance swap.',
    comparisonTable: {
      title: 'AP Upgrade Bandwidth Comparison (Example: 20 Identical APs at 1 Branch)',
      headers: ['Upgrade Strategy', 'WAN Image Transfers', 'Maintenance Window Impact', 'Key Prerequisite'],
      rows: [
        ['**No Predownload (Blind)**', '20x full images during window', 'Severe (WAN congestion + long outage)', 'None (anti-pattern!)'],
        ['**Standard Predownload**', '20x in background off-hours', 'Low (~4 min swap/reboot)', 'Check AP flash + WAN QoS'],
        ['**Flex Efficient Upgrade**', '**1x per AP model** in background', 'Lowest (~4 min swap + 95% less WAN)', 'AP-to-AP L2 reachability on Mgmt VLAN']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Primary AP completes predownload, yet 15 sibling FlexConnect APs fail with `Secondary Download Timeout`',
        causes: ['Switchport **Port Isolation / Private VLAN / ACL** on AP Management VLAN blocks AP-to-AP UDP/TFTP traffic locally at the branch.', 'Branch has mixed AP models (each distinct model needs its own Primary AP).'],
        resolution: ['Confirm L2 lateral reachability inside the branch AP Mgmt VLAN (disable restrictive `switchport protected` between AP ports temporarily if blocking relay) and verify `show ap image summary` Primary election per model.']
      },
      {
        symptom: 'Predownload stalls or exhausts WAN circuit at headquarters hub during business hours',
        causes: ['Global `ap image predownload` executed across all 50 sites simultaneously instead of scoped `site-filter` waves.'],
        resolution: ['Issue `ap image predownload abort`, create per-region `site-filter` waves (5–10 sites/night), and schedule off-hours with WAN QoS policing on CAPWAP bulk transfer if needed.']
      }
    ],
    interviewQA: [
      { q: 'How does **FlexConnect Efficient Image Upgrade** reduce WAN consumption by ~90% at a 20-AP remote factory?', a: 'B1-B2: Only one AP downloads the update from headquarters, and it shares the file locally with all the other APs. Senior Detail: For each distinct AP hardware model at a Flex Site Tag, one **Primary AP** downloads the image over the WAN; all sibling APs of the same model retrieve it over local Gigabit/mGig LAN directly from the Primary AP.', difficulty: 'Senior' },
      { q: 'If a branch has 10 `C9120AXI` APs and 10 `CW9166I` APs, how many WAN image transfers occur under Efficient Image Upgrade?', a: '**Two**—one Primary AP per distinct hardware model (`1 x C9120AXI` + `1 x CW9166I`) pulls its respective model image across the WAN, then shares locally with its 9 identical siblings.', difficulty: 'Senior' },
      { q: 'What switchport security feature accidentally breaks FlexConnect Efficient Image Upgrade between sibling APs?', a: '**Port Isolation (`switchport protected`)**, Private VLAN isolated ports, or strict L2 ACLs blocking AP-to-AP lateral TFTP/relay traffic on the AP Management VLAN.', difficulty: 'Principal' },
      { q: 'Why do you still need a maintenance window *even after* `show ap image summary` reports 100% `Predownloaded`?', a: 'Predownload writes the image to the inactive flash partition with zero outage. Activating the new firmware still requires AP **image swap + reboot** (~3–5 min per AP unless staggered with redundant coverage).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Branch WAN Upgrade Bandwidth Budget (20 Sites)',
      objectives: ['Calculate WAN transfer savings of Efficient Upgrade vs Blind', 'Stage `site-filter` wave schedule'],
      steps: [
        'Calculate total WAN bytes for 20 APs x 2 models across 10 branches with vs without Efficient Upgrade (assuming ~80–120 MB AP image placeholder).',
        'Author the `FP-BRANCH-EFF` Flex Profile snippet with `efficient-upgrade enable`.',
        'Write the abort/fallback runbook step for WAN saturation.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Release Notes', url: REFS.rn1715 }
    ]
  });

  // =========================================================================
  // 18. Backups, Config Drift, Smart Licensing & gNMI/MDT Telemetry
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-backups-licensing-telemetry',
    title: 'Config Archive & Drift, Smart Licensing (DNA Advantage/AIR) & gNMI/MDT Streaming Telemetry',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Automate Catalyst 9800 configuration backups and drift detection, govern Smart Licensing (CSLU/SSM/On-Prem DNA/AIR tiers), and stream low-CPU telemetry via gNMI / Model-Driven Telemetry (MDT) instead of heavy SNMP polling.',
    tags: ['Smart Licensing', 'DNA Advantage', 'gNMI', 'MDT', 'Streaming Telemetry', 'Config Drift', 'C9800'],
    overview: 'Operational maturity on Catalyst 9800 requires three pillars: **immutable off-box config archiving & diff/drift checks** (`archive` / Git / Catalyst Center), **Smart Licensing Using Policy (SLUP)** compliance tracking (`AIR Network Advantage + DNA Advantage` vs Essentials), and replacing expensive SNMP `GETBULK` CPU spikes with **Model-Driven Telemetry (MDT) / gNMI** YANG streams (`Cisco-IOS-XE-wireless-*`).',
    keyConcepts: [
      { term: 'Config Archive & Drift Governance', detail: 'Enable IOS-XE `archive` to push timestamped snapshots on every `write memory` (and periodic schedule) over SFTP/HTTPS to Git/vaulted backup storage—plus diffing active running config against golden templates (`WLAN`/`Policy`/`Site`/`RF` tags) to catch unauthorized manual CLI edits.' },
      { term: 'Smart Licensing Using Policy (SLUP)', detail: 'Modern IOS-XE 17.15 reports AP counts continuously via **SSM (Direct/Proxy)**, **CSLU (Smart Software Manager satellite)**, or **SSM On-Prem** (air-gapped). Licenses **never shut down APs abruptly** upon minor overrun—compliance is trust-based/audit-enforced, separating **Network** (perpetual base OS) from **DNA** (subscription Assurance/AI Analytics).' },
      { term: 'gNMI / MDT Streaming Telemetry vs SNMP', detail: 'Polling 2,000 APs / 30,000 clients via legacy SNMP burns `snmpd` CPU and misses sub-minute spikes. **MDT** (`NETCONF` / **gRPC `dial-out`** or **gNMI `dial-in`**) pushes structured YANG JSON/GPB updates (`wireless-client-oper`, `wireless-access-point-oper`) directly to **Catalyst Center**, **Telegraf/Prometheus/Grafana**, or SIEM collectors.' }
    ],
    architectureDetails: [
      'Air-gapped / Dark-site licensing: Factories without direct Cisco cloud Internet access deploy **SSM On-Prem** or **CSLU** locally inside the management VLAN, exporting RUM (Resource Utilization Measurement) reports manually on schedule (often 90-day reporting windows—check latest Cisco licensing policy).',
      'Telemetry subscription hygiene: Do **not** subscribe to massive `on-change` or 1-second periodic cadence on giant `wireless-client-oper` tables across 30,000 clients without lab load-testing! Start with targeted sensors (e.g., AP join state `on-change`, client count/radio KPIs `30s–60s` periodic) and monitor `pubd` CPU.',
      'Precondition & Risk Warning: Pushing aggressive 5-second MDT subscriptions to multiple collectors simultaneously can spike `pubd`/`confd` memory and delay CLI/GUI responsiveness.',
      'Deterministic Rollback: Remove runaway telemetry subscriptions cleanly via `no telemetry ietf subscription <id>` and verify `show telemetry ietf subscription all` clears stale TCP/gRPC receivers without affecting Wi-Fi forwarding.'
    ],
    cliConfigs: [
      {
        title: 'Config Archive & Smart Licensing Status Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `configure terminal
 ! Automatic encrypted SFTP backup on every write memory
 archive
  path sftp://192.0.2.50/backups/c9800/$h-$t
  write-memory
  time-period 1440
  log config
   logging enable
   notify syslog
end

! Audit Smart Licensing Using Policy & active DNA/AIR AP entitlement (Device tested: 0)
show license summary
show license usage
show license status`
      },
      {
        title: 'Model-Driven Telemetry (MDT) Dial-Out Stream to Collector (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Enable NETCONF-YANG + sample wireless AP oper subscription (60s cadence)
configure terminal
 netconf-yang
 telemetry ietf subscription 101
  encoding encode-kvgpb
  filter xpath /wireless-access-point-oper:access-point-oper-data/capwap-data
  source-address 192.0.2.10
  stream yang-push
  update-policy periodic 6000
  receiver ip address 192.0.2.210 57500 protocol grpc-tcp
end

! Verify active stream status & drop counters
show telemetry ietf subscription all detail`
      }
    ],
    expected: 'Simulated evidence: `archive` writes timestamped snapshots to `sftp://192.0.2.50/backups/c9800/`; `show license summary` displays `AIR-DNA-A` / `Network Advantage` reporting `Authorized/In Use`; `show telemetry ietf subscription 101 detail` reports `Valid / Active` pushing 60-second AP operational state to `192.0.2.210:57500`.',
    comparisonTable: {
      title: 'C9800 Monitoring: SNMP Polling vs MDT/gNMI Streaming Telemetry',
      headers: ['Dimension', 'Legacy SNMPv3 Polling', 'MDT / gNMI YANG Telemetry'],
      rows: [
        ['**Data Model**', 'Flat MIB OIDs (polling walks)', 'Structured hierarchical YANG models'],
        ['**CPU Impact at Scale**', 'High (`snmpd` spikes on bulk walks)', 'Low (push-based event/periodic stream)'],
        ['**Latency / Fidelity**', '5–15 min polling blind spots', 'Event `on-change` or 30–60s precision'],
        ['**Modern Integration**', 'Legacy NMS tools', 'Catalyst Center, Telegraf, Prometheus, Grafana']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Smart Licensing status shows `Report Overdue` or `Unidentified` on an air-gapped factory C9800',
        causes: ['Firewall blocks outbound HTTPS `443` to `smartreceiver.cisco.com` without local CSLU / SSM On-Prem configured.', 'NTP clock drift breaks TLS registration handshake.'],
        resolution: ['Verify `show license status`, point `license smart transport cslu` to internal CSLU/SSM On-Prem (or execute offline RUM report export/upload), and verify NTP sync.']
      },
      {
        symptom: 'MDT receiver `192.0.2.210:57500` shows `Connecting / Disconnected` with zero JSON/GPB metrics arriving',
        causes: ['Collector gRPC listener port blocked or mismatch (`grpc-tcp` vs `grpc-tls` certificate mismatch).', 'Incorrect YANG XPath spelling for IOS-XE 17.15 schema.'],
        resolution: ['Validate `show telemetry ietf subscription 101 detail` error reason, verify TCP `57500` reachability, and inspect IOS-XE `Cisco-IOS-XE-wireless-*` YANG XPath against Cisco DevNet YANG catalog.']
      }
    ],
    interviewQA: [
      { q: 'If a Catalyst 9800 loses Internet access and Smart Licensing reports `Overdue`, will all 2,000 APs suddenly disconnect?', a: 'B1-B2: No—Cisco wireless licenses do not kill production APs on a failed check-in. Senior Detail: Smart Licensing Using Policy (**SLUP**) operates on trust/compliance reporting (direct SSM, local CSLU, or air-gapped SSM On-Prem RUM exchange). Overdue reporting triggers compliance warnings/audits rather than hard service cutoffs.', difficulty: 'Senior' },
      { q: 'Why do Principal engineers prefer **MDT / gNMI YANG streams** over legacy SNMPv3 polling on a 4,000-AP controller?', a: 'SNMP `GETBULK` walks across massive client/AP MIB tables spike controller CPU and miss transient join/roam failures between 5-minute polls. Push-based YANG telemetry (`on-change` or 30–60s periodic) transmits structured operational state cleanly with far lower CPU overhead.', difficulty: 'Principal' },
      { q: 'What is the operational danger of subscribing to `on-change` telemetry on the entire `wireless-client-oper` table in a busy stadium?', a: 'Continuous client RSSI/SNR/byte churn fires thousands of serialized events per second—overwhelming `pubd`/network collector pipelines and inflating controller CPU. Reserve `on-change` for discrete state events (AP join/down) and use bounded periodic cadences (30–60s) for bulk counters.', difficulty: 'Principal' },
      { q: 'How does IOS-XE `archive` + `log config` complement Catalyst Center config backups?', a: 'Every local CLI `write memory` immediately exports a timestamped off-box diffable snapshot to SFTP/Git and logs exact configuration lines to SIEM—ensuring rapid forensic recovery even if Catalyst Center itself is undergoing maintenance.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Telemetry Sensor Budget & Air-Gapped Backup Plan',
      objectives: ['Design SFTP archive + syslog config audit', 'Choose safe periodic vs `on-change` YANG filters'],
      steps: [
        'Enable `archive` with `write-memory` targeting lab SFTP `192.0.2.50`.',
        'Classify 4 wireless sensors (`AP state`, `Client count`, `RF utilization`, `Client byte counters`) into `on-change` vs `60s periodic`.',
        'Verify Smart Licensing transport choice for connected vs air-gapped factory sites.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Best Practices Guide', url: REFS.bp1715 }
    ]
  });

  // =========================================================================
  // 19. Catalyst Center Assurance Wireless (Client 360, iCAP, RF Health)
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-catc-assurance-wireless',
    title: 'Catalyst Center Assurance Wireless: Client 360, iCAP Onboarding Captures, RF Health & Time Breakdown',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Operate Cisco Catalyst Center Assurance telemetry pipelines against C9800 controllers—using Client 360 Onboarding Time Breakdown, Intelligent Capture (iCAP) time-slot limits, RF Health scores, and ISE correlation.',
    tags: ['Catalyst Center', 'Assurance', 'Client 360', 'iCAP', 'Onboarding', 'RF Health', 'C9800'],
    overview: 'Manual CLI checks catch *current* snapshots, whereas **Cisco Catalyst Center Assurance** ingests continuous **C9800 streaming telemetry + ISE pxGrid/Syslog + Intelligent Capture (iCAP)** to reconstruct *historical* incidents (`What / When / Why / Impact`). **Client 360** breaks every connection attempt into **Association -> AAA/EAP -> DHCP -> DNS** milliseconds—exposing intermittent roaming/onboarding bugs days after the user walked away.',
    keyConcepts: [
      { term: 'Client 360 Onboarding Time Breakdown', detail: 'Separates total onboarding latency into exact stages: **802.11 Association**, **802.1X/AAA Authentication** (correlated directly with Cisco ISE failure reason codes when integrated), **DHCP IP Lease**, and **DNS resolution**. Note: health-score thresholds vary by site profile—treat scores as triage pointers, not universal SLA mandates!' },
      { term: 'Intelligent Capture (iCAP) & Onboarding Packet Capture', detail: 'Streams **802.11 management/auth/DHCP frames** plus **5-second RF snapshots** directly from C9800/APs into `Client 360 -> Intelligent Capture`. **Platform limits**: controllers cap concurrent capture **time-slot allocations** (up to ~16 slots globally depending on release; scoped across up to 3 WLCs for roaming traces).' },
      { term: 'RF Health & Assurance Telemetry Pipeline', detail: 'Aggregates per-radio **Channel Utilization**, **Interference**, **Noise Floor**, **Retry/Error Rates**, and **Client Coverage** across floors/buildings over 14-day/30-day rolling windows—helping spot noisy CleanAir events or overcrowded channels without walking every floor manually.' }
    ],
    architectureDetails: [
      'Operational lifecycle caveat for iCAP: Official Cisco Assurance guidance recommends **disabling global iCAP settings before upgrading C9800 controllers or reimaging Catalyst Center**, then re-enabling post-upgrade to avoid orphaned telemetry subscriptions or capture stalls.',
      'Health Score & Threshold Honesty: Default Catalyst Center Assurance scores (`Healthy 8–10`, `Fair 4–7`, `Poor 1–3`) embed generic heuristic assumptions. Industrial scanners on older 2.4 GHz hardware or intermittent IoT devices can skew floor averages—always customize issue definitions / client profiles before reporting SLA KPIs to leadership!',
      'Precondition & Risk Warning: Leaving continuous global **iCAP full/anomaly capture** enabled indiscriminately across dozens of congested APs increases AP control-plane/telemetry overhead and fills Catalyst Center Assurance disk faster.',
      'Deterministic Rollback: Stop runaway iCAP sessions via `Assurance -> Intelligent Capture -> Settings` (disable per client/AP/global toggle) and verify C9800 `show telemetry ietf subscription all` drops orphaned Assurance capture feeds.'
    ],
    cliConfigs: [
      {
        title: 'Verify C9800 Telemetry Feeds Serving Catalyst Center Assurance (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Inspect active Catalyst Center telemetry subscriptions (Device tested: 0)
show telemetry ietf subscription all
show telemetry internal connection

! Check NETCONF/gRPC reachability & iCAP global operational state
show netconf-yang status
show wireless icap global status
show wireless icap subscription summary`
      },
      {
        title: 'Audit Wireless Assurance Prerequisites (NTP, ISE pxGrid, Trustpoint) (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! Confirm synchronized NTP (skew breaks Client 360 event timeline correlation!)
show ntp status

! Confirm HTTPS/gRPC certificate validity toward Catalyst Center VIP (192.0.2.50)
show crypto pki certificates verbose
! Confirm syslog/accounting events forwarded accurately
show logging | include 192.0.2.50|Trap`
      }
    ],
    expected: 'Simulated evidence: `show wireless icap subscription summary` confirms active targeted onboarding capture within the 16-slot budget, while `Client 360` correlates Association (`28 ms`), ISE 802.1X (`140 ms`), and DHCP (`2,450 ms` spike -> flagged DHCP relay delay!) with zero fabricated live claim.',
    comparisonTable: {
      title: 'C9800 Visibility Tools: When to Use Each',
      headers: ['Tool', 'Best For', 'Historical Window?', 'Limitations'],
      rows: [
        ['**Catalyst Center Client 360**', 'Onboarding time breakdown, historical user blame triage', 'Yes (days/weeks)', 'Requires healthy MDT/ISE/NTP pipeline'],
        ['**iCAP (Onboarding PCAP)**', 'Intermittent 802.11 mgmt / EAP / DHCP anomalies', 'Scheduled/Live PCAP', 'Slot limit (~16 global); disable pre-upgrade'],
        ['**C9800 `ra-trace` (Topic 20)**', 'Real-time IOS-XE/control-plane debug forensics', 'Short Always-On buffer', 'Misses un-decoded RF physical-layer retries'],
        ['**AP Sniffer Mode (Topic 5)**', 'True raw RF airtime, MCS, retry, NAV collisions', 'Live capture only', '1 channel/radio; takes AP offline from clients']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Client 360 displays healthy RF/AP metrics yet shows **blank or missing ISE authentication failure reasons**',
        causes: ['Catalyst Center <-> Cisco ISE **pxGrid / ERS** integration down or stale certificate.', 'C9800 NTP clock skewed >5 seconds relative to ISE/Catalyst Center, breaking timeline correlation.'],
        resolution: ['Verify Catalyst Center `System -> Settings -> External Services -> Authentication and Policy Servers` (`Active`), verify `show ntp status` on C9800/ISE/CatC, and check pxGrid node certificates.']
      },
      {
        symptom: 'Scheduled **iCAP Onboarding Capture** fails to start for a VIP user complaining of morning drops',
        causes: ['Controller exhausted concurrent iCAP time-slot limit (~16 active slots) from forgotten lab/troubleshooting captures.'],
        resolution: ['Audit active capture tasks in Assurance `Intelligent Capture`, delete stale completed/abandoned client captures, verify AP supports iCAP on IOS-XE 17.15, and re-schedule scoped strictly to target client MAC.']
      }
    ],
    interviewQA: [
      { q: 'How does **Client 360 Onboarding Time Breakdown** save hours when a user says "Wi-Fi is slow every morning"?', a: 'B1-B2: It splits login time into pieces so you immediately see whether Wi-Fi, login, or IP address is slow. Senior Detail: Instead of blaming RF immediately, Client 360 graphs **Association -> AAA/EAP -> DHCP -> DNS** latency separately. A 40 ms Association paired with a 4,000 ms DHCP step immediately points to switch/DHCP relay exhaustion rather than AP placement.', difficulty: 'Senior' },
      { q: 'Why does Cisco recommend **disabling global iCAP** before upgrading Catalyst 9800 controllers?', a: 'Active iCAP telemetry streams and capture subscriptions can become stale/orphaned across controller reloads or schema changes during IOS-XE upgrades. Turning global iCAP off pre-upgrade and re-enabling post-upgrade keeps Assurance pipelines clean.', difficulty: 'Principal' },
      { q: 'Why can two floors have the exact same **RF Health Score** issue yet require totally different engineering responses?', a: 'Assurance scores rely on heuristic baselines. A `Poor` score caused by legacy 2.4 GHz barcode scanners operating at low data rates in a warehouse is expected hardware physics—whereas the exact same low score in a modern Wi-Fi 6E laptop office signals real CCI, RRM churn, or bad transmit power tuning.', difficulty: 'Principal' },
      { q: 'What limits how many simultaneous users you can capture via **iCAP Onboarding Packet Capture**?', a: 'Wireless controllers enforce strict **time-slot budgets** (typically up to 16 concurrent slots globally across active live/scheduled captures, scoping up to 3 WLCs for roaming). Use targeted MAC captures rather than blanket floors.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Read Client 360 Timeline & Build iCAP Hygiene Policy',
      objectives: ['Pinpoint failure stage from synthetic onboarding timing', 'Draft pre-upgrade iCAP checklist'],
      steps: [
        'Analyze synthetic Client 360 breakdown: `Assoc=25ms | AAA=110ms | DHCP=6800ms | DNS=30ms` -> identify exact owning team.',
        'Build an iCAP lifecycle SOP (target MAC only, auto-expire, disable before C9800 upgrade).',
        'Verify NTP sync prerequisites connecting C9800, ISE, and Catalyst Center.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst Center 2.3.7 User Guide (Assurance & Client 360)', url: REFS.catcAssurance },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 }
    ]
  });

  // =========================================================================
  // 20. Radioactive Trace (ra-trace) & CW9166 / CW9176 / CW9178 PoE/mGig Fallback
  // =========================================================================
  addTopic(cisco, CAT, SUB_C9800, {
    id: 'c9800-ops-radioactive-trace-hw-poe',
    title: 'Radioactive Trace (`debug wireless mac` / `ra-trace`) & CW9166/CW9176/CW9178 PoE+/802.3bt/mGig Fallbacks',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute zero-impact conditional debugging via Catalyst 9800 Radioactive Trace & Always-On Tracing, and engineer switch PoE+/802.3bt/mGig power budgets so Wi-Fi 6E/7 APs (CW9166/CW9176/CW9178) never downgrade radios silently.',
    tags: ['Radioactive Trace', 'ra-trace', 'Always-On Trace', 'CW9166', 'CW9176', 'CW9178', 'PoE', '802.3bt', 'mGig'],
    overview: 'Two real-world Principal skills close out Catalyst 9800 operations: **surgical conditional debugging** (`debug wireless mac` generating an isolated **`ra_trace_*.log`** without flooding SSH/CPU, plus **`Always-On` historical extraction**), and **physical PoE/mGig power validation**—because plugging a **Wi-Fi 7 CW9176 or CW9178** into an underpowered **802.3af/802.3at** switchport silently disables USB, throttles mGig link speed, drops spatial streams, or shuts off **all radios completely**!',
    keyConcepts: [
      { term: 'Radioactive Trace (`debug wireless mac`) & Always-On Tracing', detail: 'Start: `debug wireless mac <mac> [monitor-time <sec>] [internal]`. Stop: `no debug wireless mac <mac>` -> auto-generates `bootflash:ra_trace_MAC_*.log`. Missed the event? Extract buffered historical logs via **`show logging profile wireless filter mac <mac> to-file ...`** (**Always-On Tracing**)! Always finish with `clear platform condition all`.' },
      { term: 'CW9166 (Wi-Fi 6E) Power Fallback Reality', detail: 'Per Cisco CW9166 Datasheet: **`802.3bt` (UPOE/60W)** = full 4x4 all radios + 5G mGig + USB + sensors. **`802.3at` (PoE+/30W)** = **full 4x4 radios + 5G mGig** (USB disabled). **`802.3af` (15.4W)** = **ALL radios OFF** (staging/configuration mode only, 1 GbE link!).' },
      { term: 'CW9176 & CW9178 (Wi-Fi 7) Power & mGig Reality', detail: '**CW9176** (`39W` max): requires **`802.3bt` Class 5** for full 4x4 tri-band + 1x10G mGig + 9W USB; on **`802.3at` (25.5W)** it throttles to **2.5G link, 2x2 on 2.4 GHz, USB OFF**; on **`802.3af`** all radios OFF. **CW9178** (`47W` max quad-radio): requires **`802.3bt` Class 6** for full quad-radio 4x4 + **dual 10G mGig** (supports link/PoE redundancy!) + 9W USB.' }
    ],
    architectureDetails: [
      'LLDP-MED Power Negotiation Trap: Many Catalyst 9300/9200 switchports run **CDP/LLDP** negotiation to grant >15.4W (`802.3at` / `802.3bt`). If a security hardening template disables **CDP/LLDP** globally or on AP trunks, brand-new CW9166/CW9176/CW9178 APs fail power negotiation and boot stranded in **`802.3af` low-power mode (radios OFF!)**!',
      'mGig & Cabling Budget: Verify Cat6/Cat6A cable lengths and switch power-supply wattage (`C9300` dual PSU budget!)—48 x `47W` (`CW9178`) = **`2,256W`** PoE budget *excluding cable heat losses*, which will exceed a single 715W/1100W switch PSU and starve upper ports silently!',
      'Precondition & Risk Warning: Never leave `debug wireless mac ... internal` or multiple open `platform condition` filters running indefinitely on busy controllers; monitor disk space (`bootflash:`) when exporting large `ra_trace` / `Always-On` files.',
      'Deterministic Rollback: Run `clear platform condition all` immediately after capturing an `ra_trace` log, verify `show platform condition all` reports zero active conditions, and remove temporary `bootflash:` trace files after exporting to SFTP.'
    ],
    cliConfigs: [
      {
        title: 'Radioactive Trace Capture & Historical Always-On Extraction (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15.x CLI (Simulated)',
        code: `! 1. Live conditional Radioactive Trace (isolated to 1 target MAC — NO console flood!)
debug wireless mac aaaa.bbbb.0005 monitor-time 1800
! ... Reproduce client connect/roam failure ...
no debug wireless mac aaaa.bbbb.0005

! 2. Locate, inspect & export generated trace file (Device tested: 0)
dir bootflash: | include ra_trace
more bootflash:ra_trace_MAC_aaaabbbb0005_lab.log
copy bootflash:ra_trace_MAC_aaaabbbb0005_lab.log sftp://192.0.2.50/traces/

! 3. Historical Always-On extraction (if bug already happened earlier!)
show logging profile wireless filter mac aaaa.bbbb.0005 to-file always-on-0005.txt

! 4. MANDATORY cleanup (never leave conditions orphaned!)
clear platform condition all
show platform condition all`
      },
      {
        title: 'Verify AP Power Class, Degraded Radios & Catalyst Switch PoE/mGig (Simulated)',
        platform: 'Cisco Catalyst 9800 & Catalyst 9300 IOS-XE 17.15.x CLI (Simulated)',
        code: `! On C9800: check AP reported power mode & Ethernet link speed
show ap name AP-HQ-9176-01 config general | include Power|Ethernet|Speed|Radio|USB
show ap name AP-HQ-9176-01 cdp neighbors

! On Catalyst 9300 Switch: confirm LLDP/CDP + 802.3bt negotiation & PSU budget
show power inline gigabitethernet1/0/10 detail
show power inline
show interfaces gigabitethernet1/0/10 status`
      }
    ],
    expected: 'Simulated evidence: `ra_trace_MAC_aaaabbbb0005_lab.log` captures isolated client FSM/EAP/RADIUS transitions cleanly without terminal flooding; `show power inline` confirms `CW9176` negotiating `IEEE 802.3bt Class 5` (`39W` budget) at `10G` mGig—zero silent `802.3at`/`802.3af` radio throttling.',
    comparisonTable: {
      title: 'Cisco Wi-Fi 6E / Wi-Fi 7 AP PoE & mGig Power Fallback Matrix (Verified Datasheets)',
      headers: ['AP Model', '802.3bt (UPOE)', '802.3at (PoE+ / 25.5W PD)', '802.3af (PoE / 13.95W PD)'],
      rows: [
        ['**CW9166** (Wi-Fi 6E)', 'Full 4x4 tri-band, 5G mGig, USB ON (4.5W)', 'Full 4x4 tri-band, 5G mGig, **USB OFF**', '**All radios OFF** (staging only, 1G)'],
        ['**CW9176** (Wi-Fi 7, 39W)', 'Class 5: Full 4x4 tri-band, 10G mGig, USB ON (9W)', '**2.5G link, 2.4G drops 2x2**, USB OFF', '**All radios OFF** (staging only)'],
        ['**CW9178** (Wi-Fi 7, 47W)', 'Class 6: Full quad-radio 4x4, **dual 10G mGig**, USB ON (9W)', 'Degraded / restricted — verify 17.15 matrix', '**All radios OFF** (staging only)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Brand-new `CW9176` / `CW9166` AP joins C9800 cleanly (`Registered`) yet **broadcasts zero SSIDs** and shows all radios `Down`',
        causes: ['Switchport only supplies `802.3af` (15.4W) OR security baseline disabled **CDP/LLDP**, preventing `802.3at`/`802.3bt` power negotiation.', 'Switch PSU PoE pool exhausted causing port policing to 15.4W.'],
        resolution: ['Run `show power inline <int> detail` on switch and `show ap name <ap> config general | include Power`. Enable CDP/LLDP power negotiation, upgrade switch PSU or move AP to `802.3bt`/UPOE+ port.']
      },
      {
        symptom: 'C9800 engineer ran `debug wireless mac` and saw **nothing** print live on their SSH terminal',
        causes: ['Misunderstanding Radioactive Trace: `ra-trace` **intentionally suppresses live console spam** and writes structured logs directly to `bootflash:ra_trace_*.log` upon `no debug wireless mac`.'],
        resolution: ['Stop the condition (`no debug wireless mac <mac>`), inspect `dir bootflash: | include ra_trace`, read with `more bootflash:<file>` or export via SFTP, and finish with `clear platform condition all`.']
      }
    ],
    interviewQA: [
      { q: 'Why do Catalyst 9800 engineers use **`debug wireless mac`** (Radioactive Trace) instead of legacy AireOS `debug client`?', a: 'B1-B2: It records everything for one problem device into a saved log file without flooding your screen or slowing down the whole controller. Senior Detail: Conditional RA-Tracing collects synchronized debug logs across IOS-XE multi-process daemons (`wncd`, `smand`, `fman`, `aaa`) strictly matching the target MAC into `bootflash:ra_trace_*.log`—and **Always-On Tracing** lets you extract past events retroactively even before a debug was started.', difficulty: 'Senior' },
      { q: 'A customer deploys brand-new Wi-Fi 7 **`CW9176`** APs onto older **`802.3at` (PoE+)** switches. What degrades silently—and what happens if LLDP/CDP is disabled?', a: 'B1-B2: On PoE+ the AP slows down and turns off USB; without LLDP/CDP negotiation, it gets too little power and shuts off all Wi-Fi radios. Senior Detail: Under `802.3at`, `CW9176` caps at **25.5W**: mGig drops to **2.5G**, 2.4 GHz drops to **2x2**, and USB disables (full performance needs `802.3bt` Class 5 / **39W**). If CDP/LLDP is disabled, it falls back to `802.3af` (**13.95W**), powering **zero radios** (staging mode only).', difficulty: 'Principal' },
      { q: 'What PSU budget math catches architects off guard when refreshing 40 APs per floor to **`CW9178`** quad-radio Wi-Fi 7 APs?', a: 'Each `CW9178` can draw up to **47W** (`802.3bt` Class 6). 40 APs x 47W = **1,880W** of PD draw *before* Ethernet cable heat losses (~10–15%). A single 1100W switch PSU (or mixed switch stack) runs out of PoE budget quickly—silently forcing later APs into degraded power modes or refusing power.', difficulty: 'Principal' },
      { q: 'What cleanup command MUST you run after finishing a Radioactive Trace troubleshooting session on a production C9800?', a: '`no debug wireless mac <mac>` (matching parameters used) followed by **`clear platform condition all`** and verifying `show platform condition all` returns empty—ensuring no lingering debug filters consume CPU or disk.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: RA-Trace Runbook & Switch PoE/mGig Refresh Audit',
      objectives: ['Practice full start/stop/export/cleanup RA-Trace syntax', 'Calculate switch PSU PoE budget for 24x CW9176 vs 24x CW9178'],
      steps: [
        'Write the exact 5-step RA-Trace command workflow plus Always-On historical extraction fallback.',
        'Compute switch PoE budget (adding 15% cable-loss headroom assumption) for 24 x `CW9176` (39W PD) vs 24 x `CW9178` (47W PD).',
        'Verify LLDP/CDP negotiation remains permitted in your switch access-port security template.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9166 Series Access Points Data Sheet', url: REFS.ds9166 },
      { label: 'Cisco Wireless 9176 Series Access Points Data Sheet', url: REFS.ds9176 },
      { label: 'Cisco Wireless 9178 Series Access Points Data Sheet', url: REFS.ds9178 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 Software Configuration Guide', url: REFS.cg1715 }
    ]
  });

})();
