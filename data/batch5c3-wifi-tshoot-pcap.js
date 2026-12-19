/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Expert Masterclass — Module (20 Topics):
 * - Subcategory 1 (wifi-troubleshooting-masterclass): 11 topics (AP Join/Bootloop, CAPWAP MTU/Fragmentation,
 *   SSID/Assoc/EAP/RADIUS, ISE/VLAN/DHCP/DNS, Strong RSSI Low Throughput, Sticky Roaming & Voice,
 *   Warehouse Scanners & AGV, DFS/Radar & RRM Churn, FlexConnect/Anchor/Mobility, HA SSO & Wi-Fi 6E Compat,
 *   When Wi-Fi Is Innocent / Wired Root Cause)
 * - Subcategory 2 (wifi-packet-analysis-wireshark): 9 topics (Mgmt Frames, EAPOL 4-Way Handshake,
 *   Reason/Status Codes, Radiotap & Retries, Roaming FT/PMKID, CAPWAP Control/Data Dissection,
 *   Wireshark Filter Cookbook, Broadcast/Multicast Airtime, Rogue/Deauth/WIPS Triage)
 *
 * Evidence Note: All CLI outputs, Radioactive Trace excerpts, and packet/frame traces in this module
 * are SYNTHETIC / SIMULATED lab representations (Device tested: 0). No live production captures are claimed.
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

  const SUB_TS = {
    id: 'wifi-troubleshooting-masterclass',
    name: 'Enterprise Wireless Troubleshooting Masterclass',
    summary: 'Structured incident diagnosis across AP join, auth, DHCP/DNS, RF/airtime, roaming, DFS, FlexConnect, mobility, HA, and non-wireless root causes.'
  };

  const SUB_PCAP = {
    id: 'wifi-packet-analysis-wireshark',
    name: '802.11, EAPOL & CAPWAP Packet Analysis (Simulated Traces)',
    summary: 'Defensive Wireshark display filters, management frames, 4-way handshake, reason/status codes, roaming captures, and CAPWAP dissection.'
  };

  const REFS = {
    c9800Bp: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213962-cisco-catalyst-9800-series-configuration-b.html',
    apJoin: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9120axe-access-point/221056-understand-the-ap-join-process-with-the-03.html',
    c9800Tags: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213937-understand-catalyst-9800-wireless-control.html',
    c9800Tshoot: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/products-troubleshooting-guides-list.html',
    c9800CfgEx: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/products-configuration-examples-list.html',
    wsWlan: 'https://www.wireshark.org/docs/dfref/w/wlan.html',
    wsWlanMgt: 'https://www.wireshark.org/docs/dfref/w/wlan_mgt.html',
    wsEapol: 'https://www.wireshark.org/docs/dfref/e/eapol.html',
    wsRadiotap: 'https://www.wireshark.org/docs/dfref/r/radiotap.html',
    wsCapwap: 'https://www.wireshark.org/docs/dfref/c/capwap.html',
    rfc5415: 'https://datatracker.ietf.org/doc/html/rfc5415',
    rfc5416: 'https://datatracker.ietf.org/doc/html/rfc5416',
    rfc6347: 'https://datatracker.ietf.org/doc/html/rfc6347',
    rfc5216: 'https://datatracker.ietf.org/doc/html/rfc5216',
    rfc2865: 'https://datatracker.ietf.org/doc/html/rfc2865',
    rfc6762: 'https://datatracker.ietf.org/doc/html/rfc6762',
    rfc1191: 'https://datatracker.ietf.org/doc/html/rfc1191',
    rfc4821: 'https://datatracker.ietf.org/doc/html/rfc4821',
    ieee80211: 'https://www.ieee802.org/11/'
  };

  // =========================================================================
  // SUBCATEGORY 1: ENTERPRISE WIRELESS TROUBLESHOOTING MASTERCLASS (11 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-ap-discovery-join-bootloop',
    title: 'AP Discovery, CAPWAP Join Failure, Certificate Expiry & Bootloop Recovery',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Isolate every failure stage in the Catalyst 9800 AP join state machine—DHCP/Option 43/DNS discovery, DTLS certificate validation, clock skew, regulatory domain mismatch, image download abort, and bootloops—using Radioactive Tracing without rebooting healthy APs.',
    tags: ['Catalyst 9800', 'CAPWAP', 'AP Join', 'DTLS', 'Option 43', 'Bootloop', 'Troubleshooting'],
    overview: 'A Catalyst 91xx/CW91xx AP follows a strict state machine before broadcasting SSIDs: **Boot/PoE Negotiate -> IP/DHCP -> WLC Discovery (Primed/Opt43/DNS/Broadcast) -> DTLS Handshake (UDP 5246) -> Join Request/Response -> Image Data Download -> Config Status/Run**. Treating every offline AP as "needs PoE bounce" hides deterministic failures such as expired MIC/SSC certificates, NTP drift beyond certificate validity windows, `-ROW` vs `-E`/`-B` regulatory domain mismatches, or interrupted image flash transfers triggering continuous bootloops.',
    keyConcepts: [
      { term: 'Discovery Precedence Order', detail: 'Cisco CAPWAP APs attempt primed primary/secondary/tertiary WLC IPs first, then previously learned mobility controllers, DHCP Option 43 (hex sub-option `f1` + length + IPv4 bytes), DNS `CISCO-CAPWAP-CONTROLLER.<domain>`, and finally local L2 broadcast `255.255.255.255`.' },
      { term: 'DTLS Certificate & Clock Skew Gate', detail: 'DTLS 1.2 session establishment validates AP MIC (SUDI/LSC) and WLC SSC/LSC validity dates; if the AP lacks valid NTP time (e.g., stuck at 1970 or 2015) or the WLC SSC expired, DTLS terminates before Join Request is processed.' },
      { term: 'Image Download vs Config Loop', detail: 'A bootloop occurring right after `Join Response` usually indicates software version mismatch followed by stalled CAPWAP/TFTP/HTTPS image transfer, insufficient PoE budget during full boot/radio init, or corrupt bootflash triggering watchdog reload.' }
    ],
    architectureDetails: [
      'Discovery path dependency: verify AP VLAN IP reachability to the WLC `Wireless Management Interface` (WMI) IP on **UDP 5246 (control)** and **UDP 5247 (data)**; routing/ACL drops on UDP 5246 look identical to missing Option 43 unless you inspect `show wireless stats ap join summary`.',
      'Tag/Country & Regulatory Domain gate: every AP regulatory suffix (e.g., `-E`, `-B`, `-ROW`) must match an enabled country code in the Catalyst 9800 global wireless config and AP RF Tag (`show ap summary` vs `show wireless country configured`); mismatches fail cleanly during Join/Config Check.',
      'Precondition & Risk Warning: Never run `wireless profile ...` changes or `clear ap config` across production AP groups to test a single failed AP, and do NOT enable legacy `no wireless capwap dtls ...` or expired-cert workarounds globally in production without a scoped security exception and change ticket.',
      'Deterministic Rollback: Keep Radioactive Tracing scoped strictly to one AP MAC (`debug wireless mac <MAC> internal`) and always run `clear platform condition all` after capture; if testing a temporary `ap join-profile` or Option 43 change, snapshot prior DHCP scope bytes and `show run | sec ap profile` first.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 AP Join Triage & Scoped Radioactive Trace (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x / 17.15.x CLI (Simulated)',
        code: `! 1. Check aggregate join failure counters and AP discovery/join statistics
WLC-9800-01# show wireless stats ap join summary
WLC-9800-01# show wireless stats ap discovery
WLC-9800-01# show ap summary | include 0053.0001.1020

! 2. Inspect exact rejection reason for a specific AP Ethernet MAC (synthetic lab MAC)
WLC-9800-01# show wireless stats ap join detailed | section 0053.0001.1020
WLC-9800-01# show wireless capwap dtls-trustpoint-info
WLC-9800-01# show wireless country configured

! 3. Capture scoped Radioactive Trace (prefer AP Ethernet MAC for full join lifecycle)
WLC-9800-01# clear platform condition all
WLC-9800-01# debug wireless mac 0053.0001.1020 internal monitor-time 600
! (Reproduce join or reboot ONLY the affected lab AP)
WLC-9800-01# show archive log wireless mac 0053.0001.1020
! Always clean up debug conditions immediately after capture
WLC-9800-01# clear platform condition all`
      },
      {
        title: 'Synthetic AP Join Console & DHCP Option 43 Hex Verification (Simulated)',
        platform: 'Cisco Catalyst 9120/9136 AP CLI + IOS-XE DHCP Pool (Simulated)',
        code: `! Verify AP-side CAPWAP config, NTP time, and boot state (synthetic lab output)
AP-LAB-01# show capwap client config
!  WLC Primary: 192.0.2.10 | Discovery: DHCP Opt43 -> 192.0.2.10
AP-LAB-01# show clock
!  *00:02:14.210 UTC Thu Jan 1 1970   <-- RED FLAG: invalid clock breaks cert checks
AP-LAB-01# show capwap client rcb | include State|Image|Country

! Correct IOS-XE DHCP Option 43 encoding for TWO WLCs (192.0.2.10 & 192.0.2.11):
!   Type = f1 | Length = 08 (2 x 4 bytes) | IP1 = c000020a | IP2 = c000020b
ip dhcp pool POOL-AP-MGMT-LAB
 network 10.20.10.0 255.255.255.0
 default-router 10.20.10.1
 option 43 hex f108.c000.020a.c000.020b`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless stats ap join detailed` isolates exact stage failure (`DTLS handshake failed: certificate expired/not yet valid`, `Country code mismatch`, or `Image download aborted`), and scoped `ra_trace_*` file logs the complete Discovery-to-Join sequence for `0053.0001.1020` without affecting joined APs.',
    comparisonTable: {
      title: 'AP Join Failure Stage Diagnostic Matrix',
      headers: ['Observed Stage / Symptom', 'Most Likely Root Cause', 'Decisive Check', 'First Remediation'],
      rows: [
        ['No Discovery received on WLC', 'Option 43 hex error, DNS missing, VLAN ACL blocking UDP 5246', 'Switch port capture / `show wireless stats ap discovery`', 'Fix Option 43 length byte (`f104`/`f108`) or ACL permit'],
        ['Discovery OK, DTLS aborted', 'Expired AP/WLC cert, clock skew, DTLS cipher mismatch', '`show clock` on AP/WLC + `show crypto pki certificates`', 'Restore NTP sync; renew trustpoint or MIC check via TAC'],
        ['Join rejected immediately', 'Country/regulatory domain mismatch or max AP license/platform cap', '`show wireless stats ap join detailed`', 'Enable matching country code / verify licensing & site tag'],
        ['Continuous reboot after Join Resp', 'Image download dropped (MTU/TFTP/WAN) or PoE budget foldback', 'AP console log + switch `show power inline`', 'Fix PoE+ / UPOE allocation or path MTU/packet loss']
      ]
    },
    troubleshooting: [
      {
        symptom: '40 newly racked APs at a branch site reach `Discovery Request` in switch logs but never appear in `show ap summary` on Catalyst 9800',
        causes: ['DHCP Option 43 encoded using ASCII string instead of hex TLV (`f1` + length + IPv4).', 'Intermediate WAN firewall permits ICMP/ping but drops UDP 5246/5247 or inspects CAPWAP inconsistently.', 'WLC country code configuration omits the branch AP regulatory domain (e.g., `-E` APs vs `US`-only WLC).'],
        resolution: ['Decode Option 43 bytes byte-by-byte (`f1` + `04`/`08` + hex IPs).', 'Verify bidirectional UDP 5246/5247 reachability with firewall hit-count inspection.', 'Inspect `show wireless stats ap join detailed` on WLC and enable exact site regulatory country code if licensed.']
      },
      {
        symptom: 'Single AP repeatedly downloads firmware, hits 100%, reboots, and enters the exact same download loop every 8 minutes',
        causes: ['PoE switch port negotiates only 802.3af (15.4 W) instead of required 802.3at/bt budget, brown-outing on radio boot.', 'Corrupt flash partition or mismatched controller image build rejected after reboot.'],
        resolution: ['Check `show power inline <intf> detail` and LLDP/CDP power negotiation on access switch.', 'Confirm WLC image compatibility with AP PID and capture full serial console boot output before RMA evaluation.']
      }
    ],
    interviewQA: [
      { q: 'What is the exact order in which a factory-default Cisco AP discovers a Catalyst 9800 WLC?', a: 'B1-B2: The AP first checks saved controller IPs, then DHCP Option 43, DNS, and finally local subnet broadcast. Senior Detail: Order is (1) primed/NVRAM primary/secondary/tertiary WLCs, (2) previously joined mobility group WLCs, (3) DHCP Option 43 TLV (`f1` + byte length + IPv4s), (4) DNS resolution of `CISCO-CAPWAP-CONTROLLER.<domain>`, and (5) L2 broadcast `255.255.255.255` on UDP 5246. Checking this order prevents wasting time troubleshooting DNS when a stale primed IP exists.', difficulty: 'Senior' },
      { q: 'Why does an AP fail the CAPWAP DTLS handshake right after replacing a Catalyst 9800 or restoring from a cold rack?', a: 'B1-B2: Certificate checks fail if the date/time is wrong or the trustpoint expired. Senior Detail: DTLS validates X.509 `notBefore`/`notAfter` dates on AP MIC/LSC and WLC SSC/LSC certificates. If NTP is unreachable and the AP/WLC clock defaults to an old epoch, or if an SSC expired without renewal, DTLS aborts before the Join Request stage. Always inspect `show clock` and `show crypto pki certificates` before guessing firewall drops.', difficulty: 'Senior' },
      { q: 'How do you decode DHCP Option 43 hex `f108.c000.020a.c000.020b` quickly during an outage bridge?', a: 'B1-B2: `f1` is the Cisco type, `08` is the byte length for two IPv4 addresses, and the remaining bytes are the two IPs in hex. Senior Detail: `0x08` = 8 bytes = 2 IPv4 addresses. `c0.00.02.0a` = `192.0.2.10` and `c0.00.02.0b` = `192.0.2.11`. The single most common mistake is setting length `04` while supplying two IPs, or pasting ASCII dotted-decimal instead of binary hex.', difficulty: 'Senior' },
      { q: 'Why must you capture Radioactive Tracing by AP Ethernet MAC rather than enabling global `debug capwap events` on a 2,000-AP controller?', a: 'B1-B2: Global debugs flood the CPU and hide the failing AP in noise. Senior Detail: On Catalyst 9800 IOS-XE, `debug wireless mac <eth-mac> internal` uses conditional feature-trace filtering into a bounded bootflash RA trace file (`ra_trace_*`), capturing Discovery, DTLS, Join, and tag evaluation for one AP with minimal control-plane overhead. Global debugs risk CPU spikes and log buffer overwrite.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Diagnose Simulated AP Join Failure & Validate Option 43 Encoding',
      objectives: ['Differentiate Discovery, DTLS, Join, and Image Download failures', 'Encode multi-WLC DHCP Option 43 hex accurately', 'Run scoped Radioactive Tracing safely'],
      steps: [
        'Calculate Option 43 hex TLV for synthetic WLC IPs `198.51.100.10` and `198.51.100.11`.',
        'Walk through the 4 failure stages in `show wireless stats ap join detailed` and map each to its exact owner (DHCP/Network/PKI/Power).',
        'Verify cleanup command `clear platform condition all` after every RA Trace session.'
      ]
    },
    references: [
      { label: 'Understand the AP Join Process with the Catalyst 9800 WLC', url: REFS.apJoin },
      { label: 'RFC 5415 — Control And Provisioning of Wireless Access Points (CAPWAP)', url: REFS.rfc5415 },
      { label: 'RFC 6347 — Datagram Transport Layer Security Version 1.2', url: REFS.rfc6347 }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-capwap-mtu-fragmentation',
    title: 'CAPWAP Path MTU, DF-Bit Fragmentation, ICMP PTB Blackhole & Asymmetric Routing',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose silent CAPWAP join stalls, broken DTLS handshakes, and client HTTPS/TLS hangs caused by WAN/VPN/GRE/IPsec overhead, dropped ICMP Fragmentation Needed (Type 3 Code 4), or asymmetric return paths between APs and Catalyst 9800.',
    tags: ['CAPWAP', 'MTU', 'PMTUD', 'ICMP PTB', 'Fragmentation', 'DF-bit', 'WAN'],
    overview: 'CAPWAP encapsulation adds IPv4 (20 B) + UDP (8 B) + CAPWAP header (8–16 B) + optional DTLS (29–53+ B) around 802.11 payloads. Across campus 1500-byte Ethernet links this works via IP fragmentation or CAPWAP Path MTU discovery; across MPLS/IPsec/SD-WAN overlays (effective MTU 1360–1440 B) where firewalls drop **ICMP Type 3 Code 4 (Packet Too Big)**, small frames (ping, DNS, Discovery Request) succeed while large DTLS Certificate messages, AP image blocks, or client TLS ServerHello packets silently vanish.',
    keyConcepts: [
      { term: 'Overhead Budget (CAPWAP vs DTLS vs IPsec)', detail: 'Inner 1500-byte IP packet plus outer Ethernet/IP/UDP/CAPWAP header exceeds 1500 B. If carried over IPsec/GRE/VXLAN with DF=1 and no PMTUD feedback, large frames hit a silent blackhole while 64-byte ICMP pings remain green.' },
      { term: 'ICMP PTB Blackhole & Fragmentation Traps', detail: 'RFC 1191 PMTUD depends on routers emitting ICMP Type 3 Code 4 (`Fragmentation Needed`) and firewalls permitting it back to the sender. Blocking all ICMP breaks dynamic MTU shrink; hardware fragment reassembly overload on WLC/firewalls degrades throughput under burst loads.' },
      { term: 'Asymmetric Reachability in Stateful Firewalls', detail: 'If AP-to-WLC UDP 5246/5247 traverses Firewall A outbound and returns via Firewall B (or NATs unpredictably), stateful session tables drop return packets after discovery timeout, presenting as intermittent join flapping.' }
    ],
    architectureDetails: [
      'Always measure end-to-end effective MTU bidirectionally between AP subnet gateway and WLC WMI IP using DF-bit pings: **Cisco IOS-XE `ping <dest> size <L3_BYTES> df-bit`** specifies total IPv4 L3 packet size (including 20 B IP + 8 B ICMP), whereas **Linux `ping -M do -s <PAYLOAD>`** specifies ICMP payload only (`L3 = payload + 28`).',
      'On Catalyst 9800 AP Join Profiles, evaluate `capwap path-mtu-discovery` / `capwap window size` tuning carefully in WAN/satellite/high-latency links; remember CAPWAP control PMTUD does not automatically fix client TCP MSS inside central-switched tunnels without `ip tcp adjust-mss` on routed transit interfaces.',
      'Precondition & Risk Warning: Never blindly lower the entire core campus VLAN MTU to 1300 B or globally disable DF-bit checking on security gateways to mask one broken WAN tunnel. Scope MSS clamping and tunnel MTU changes strictly to the constrained WAN/overlay interface.',
      'Deterministic Rollback: Record existing `ip mtu`, `ip tcp adjust-mss`, and AP Join Profile MTU parameters before editing; validate with DF-bit sweep and client HTTPS/large-POST test before leaving the change window.'
    ],
    cliConfigs: [
      {
        title: 'Bidirectional DF-Bit MTU Sweep & WLC CAPWAP MTU Inspection (Simulated)',
        platform: 'Cisco IOS-XE 17.12.x Switch / Catalyst 9800 CLI (Simulated)',
        code: `! Measure exact L3 IP MTU from branch switch SVI to WLC WMI (192.0.2.10)
! In Cisco IOS-XE, "size" = TOTAL IPv4 L3 packet (1472 B ICMP payload + 20 IP + 8 ICMP = 1500 B)
BRANCH-SW-01# ping 192.0.2.10 source Vlan20 size 1500 df-bit repeat 3
!   Simulated result: . . .   (dropped silently — possible 1420 B IPsec overlay!)
BRANCH-SW-01# ping 192.0.2.10 source Vlan20 size 1420 df-bit repeat 3
!   Simulated result: ! ! !   (1420 B total IPv4 packet passes cleanly; Linux eq: ping -M do -s 1392)

! Check Catalyst 9800 AP Join Profile CAPWAP MTU / UDP / fragment counters
WLC-9800-01# show ap profile default detailed | include MTU|Window|Path|Timer
WLC-9800-01# show wireless stats capwap summary
WLC-9800-01# show ip traffic | section IP statistics|Fragment`
      },
      {
        title: 'Targeted WAN Tunnel MSS Clamp & ICMP PTB Permit Policy (Simulated)',
        platform: 'Cisco IOS-XE 17.12.x Edge Router (Simulated)',
        code: `! Ensure ICMP unreachable / fragmentation-needed (Type 3 Code 4) is permitted
ip access-list extended ACL-WAN-IN-MGMT
 permit icmp any host 192.0.2.10 unreachable
 permit icmp any host 192.0.2.10 packet-too-big
 permit udp any host 192.0.2.10 eq 5246 5247

! Clamp client TCP MSS on the constrained tunnel interface (leave LAN MTU 1500)
interface Tunnel100
 ip mtu 1400
 ip tcp adjust-mss 1360`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): IOS-XE DF-bit ping fails at `size 1500` (1500 B total L3 IPv4 packet) and succeeds at `size 1420` (equivalent to Linux `ping -M do -s 1392`), identifying a 1420-byte WAN path ceiling. Allowing ICMP PTB and clamping TCP MSS to `1360` on `Tunnel100` eliminates DTLS certificate stalls and client HTTPS hangs.',
    comparisonTable: {
      title: 'CAPWAP Path MTU & Asymmetry Symptoms Matrix',
      headers: ['Symptom', 'Packet Size Pattern', 'Likely Defect', 'Targeted Test'],
      rows: [
        ['AP Discovery OK, DTLS hangs at ServerHello/Cert', 'Small (<300 B) OK; Large (>1200 B) dropped', 'DF=1 MTU blackhole blocking DTLS certificate flight', 'DF-bit ping sweep + firewall ICMP Type 3 Code 4 logs'],
        ['Ping works, client loads small page, hangs on TLS/POST', 'SYN/ACK OK; full TCP segment stalls', 'Client TCP MSS exceeds tunnel MTU without ICMP PTB', 'Packet capture on WLC/router checking `ICMP PTB` / MSS'],
        ['AP joins for 30s then disconnects repeatedly', 'Periodic control bursts dropped', 'Asymmetric routing through stateful firewall or NAT timeout', 'Trace forward/reverse path + firewall session drop counters'],
        ['Fragment reassembly CPU spike on WLC', 'High rate of IPv4 MF=1 fragments', 'Large un-clamped central-switched packets fragmented per AP', 'Inspect `show ip traffic` reassembly failures + `capwap` MTU']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Branch APs pass 64-byte ping and CAPWAP Discovery but freeze indefinitely in `DTLS Connecting` state after SD-WAN cutover',
        causes: ['SD-WAN overlay reduced path MTU from 1500 B to ~1400 B while AP-to-WLC DTLS certificate messages exceeded MTU with DF bit set.', 'Security ACL blocks ICMP Type 3 Code 4 so sender never learns smaller path MTU.'],
        resolution: ['Run bidirectional DF-bit ping sweep between branch AP VLAN and WLC WMI.', 'Permit ICMP Type 3 Code 4 end-to-end and configure CAPWAP/tunnel MTU appropriately (or inspect AP `capwap path-mtu` negotiation).']
      },
      {
        symptom: 'Clients on Central-Switched SSID connect with valid IP and DNS works, yet Office 365/HTTPS logins spin indefinitely while FlexConnect local-breakout works',
        causes: ['Central-switched traffic traverses CAPWAP tunnel across WAN with tighter MTU than local breakout, silently dropping full-sized TLS segments.'],
        resolution: ['Verify `ip tcp adjust-mss` on the WAN/tunnel edge carrying client VLANs back to the WLC (avoid arbitrary MSS below 1280 without proof) and confirm ICMP PTB is unblocked.']
      }
    ],
    interviewQA: [
      { q: 'Why can an AP pass ICMP ping to a Catalyst 9800 yet fail the DTLS handshake right after a WAN circuit migration?', a: 'B1-B2: Small pings fit inside the tunnel, while larger certificate packets get dropped. Senior Detail: Standard pings are 64–100 bytes; DTLS certificate flights and AP image transfers approach 1400–1500 bytes. When an MPLS/IPsec/SD-WAN link shrinks path MTU and blocks ICMP Type 3 Code 4 (Packet Too Big), DF-set frames vanish silently (PMTUD blackhole).', difficulty: 'Senior' },
      { q: 'In Cisco IOS-XE vs Linux, what is the difference between `ping 192.0.2.10 size 1472 df-bit` and `ping -M do -s 1472 192.0.2.10`?', a: 'B1-B2: IOS-XE `size` counts the entire IP packet, while Linux `-s` counts only the ICMP payload. Senior Detail: In Cisco IOS-XE, `size 1472` sends a **1472-byte total IPv4 packet** (1444 B ICMP payload + 20 B IP + 8 B ICMP). On Linux, `-s 1472` sends a **1500-byte total IPv4 packet** (1472 + 28). Confusing the two causes 28-byte off-by-one MTU errors on WAN troubleshooting bridges!', difficulty: 'Principal' },
      { q: 'Does tuning `ip tcp adjust-mss` fix fragmented UDP CAPWAP data packets?', a: 'B1-B2: No, MSS only affects TCP connections during the 3-way handshake. Senior Detail: UDP traffic (CAPWAP control/data, QUIC/HTTP3, VoIP RTP, DTLS) has no TCP SYN MSS option. Fixing UDP blackholes requires accurate path MTU discovery (RFC 1191 / RFC 4821), permitting ICMP Type 3 Code 4, or controlling encapsulation MTU below the physical/overlay ceiling.', difficulty: 'Principal' },
      { q: 'What happens if AP-to-WLC traffic takes an asymmetric route across two stateful firewalls?', a: 'B1-B2: The second firewall does not see the initial handshake and drops the return packets. Senior Detail: Stateful firewalls require both UDP 5246/5247 directions to traverse the same session table (or active-active state sync). Asymmetry causes Discovery Responses or DTLS ACKs to be dropped as unexpected/unsolicited UDP, producing chronic AP join flaps.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Reproduce & Resolve a Simulated CAPWAP PMTUD Blackhole',
      objectives: ['Differentiate ICMP payload vs total L3 packet size across OSes', 'Locate silent drops using DF-bit sweeps', 'Apply scoped ICMP PTB + TCP MSS remediation'],
      steps: [
        'Compute CAPWAP + IPv4 + UDP + IPsec ESP byte overhead for a 1500-byte client Ethernet payload.',
        'Design a DF-bit sweep test plan from AP subnet gateway to WLC WMI (`192.0.2.10`) in both directions.',
        'Compare client QUIC (UDP 443) vs TCP TLS behavior over a 1380-byte MTU blackhole.'
      ]
    },
    references: [
      { label: 'RFC 1191 — Path MTU Discovery', url: REFS.rfc1191 },
      { label: 'RFC 4821 — Packetization Layer Path MTU Discovery', url: REFS.rfc4821 },
      { label: 'RFC 5416 — CAPWAP Protocol Binding for IEEE 802.11', url: REFS.rfc5416 }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-ssid-assoc-eap-radius',
    title: 'Missing SSID, Association Reject, EAP-TLS Certificate/EKU Failure & RADIUS Timeouts',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace enterprise onboarding failures end-to-end across Catalyst 9800 Policy/Site/RF Tag mapping, 802.11 Association rejections, EAP-TLS client/server certificate chain and Extended Key Usage (EKU) mismatches, and RADIUS shared-secret or timeout drops.',
    tags: ['Catalyst 9800', 'SSID', '802.1X', 'EAP-TLS', 'EKU', 'RADIUS', 'ISE'],
    overview: 'When users report "the Wi-Fi network disappeared" or "keeps asking for a password," the defect lives in one of four discrete layers: (1) **Tag-to-AP binding** (WLAN not attached to Policy Profile / Site Tag / RF band), (2) **802.11 Auth/Assoc** (band/PMF/SAE/AID exhaustion), (3) **EAP-TLS negotiation** (missing CA trust, expired cert, wrong EKU `1.3.6.1.5.5.7.3.2`/`1.3.6.1.5.5.7.3.1`, SAN mismatch), or (4) **RADIUS transport** (WLC NAS IP mismatch, wrong shared secret, UDP 1812 blocked, server dead-timer trip).',
    keyConcepts: [
      { term: 'Catalyst 9800 Tag Triad (Why SSID Is Missing)', detail: 'A WLAN appears on an AP radio ONLY if: (a) WLAN is `enabled` and mapped inside a **Policy Profile**, (b) Policy Profile is bound inside a **Policy Tag**, (c) AP holds that **Policy Tag**, and (d) the WLAN radio policy includes that band (2.4/5/6 GHz) while the AP radio is `UP`.' },
      { term: 'EAP-TLS Certificate & EKU Pitfalls', detail: 'Mutual TLS requires clients to trust the RADIUS Server Root/Intermediate CA (plus matching CN/SAN) AND the RADIUS server to trust the client CA chain with **Client Authentication EKU (`1.3.6.1.5.5.7.3.2`)**. Server certs must include **Server Authentication EKU (`1.3.6.1.5.5.7.3.1`)**. Missing CRL/OCSP reachability can also trigger silent EAP timeouts.' },
      { term: 'RADIUS Dead-Time vs Shared-Secret Mismatch', detail: 'A shared-secret mismatch produces corrupt `Message-Authenticator` / undecryptable responses (WLC logs `RADIUS failure` / `MAB/802.1X fail`), whereas unreachable UDP 1812 triggers retry exhaustion and flips the AAA server into `DEAD` state — temporarily breaking subsequent authentications even after recovery if dead-time is overly long.' }
    ],
    architectureDetails: [
      'Always correlate three clocks/logs simultaneously: Catalyst 9800 `show wireless client mac-address <MAC> detail` + RA Trace, Cisco ISE Live Logs (for AuthN/AuthZ reject code & failure step), and client OS supplicant event logs (e.g., Windows WLAN-AutoConfig Event 8002 / macOS unified log).',
      'Watch **EAP-Request/Identity** vs **EAP-TLS ServerHello** drop point: stall before `Access-Request` hits ISE means WLC WLAN/AAA Method List/NAS source IP defect; stall during TLS handshake usually means cert trust, MTU fragmentation of large cert chain, or EKU/OCSP rejection.',
      'Precondition & Risk Warning: Never weaken security globally (removing `Server Certificate Validation` on supplicants, setting `Any` CA, or disabling PMF on WPA3 SSIDs) to bypass an EAP-TLS failure—doing so exposes credentials/sessions to Evil Twin interception.',
      'Deterministic Rollback: Snapshot existing `wlan <name>`, `wireless profile policy <name>`, and `aaa group server radius <name>` configs before changes; test new EAP/RADIUS server definitions against a Canary SSID (`WLAN-CANARY`) before touching corporate SSIDs.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Missing SSID & Client 802.1X/RADIUS Verification (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Verify AP tags, radio state, and bound WLANs (missing SSID check)
WLC-9800-01# show ap tag summary | include AP-BLDG1-04
WLC-9800-01# show wireless tag policy detailed TAG-POL-CORP
WLC-9800-01# show wlan id 10 | include Profile|State|Radio Policy|Security|AAA

! 2. Inspect AAA RADIUS server health, source interface, and dead/reject counters
WLC-9800-01# show aaa servers
WLC-9800-01# show wireless stats client delete reasons | exclude 0$

! 3. Client-specific live state & scoped Radioactive Trace (synthetic MAC)
WLC-9800-01# show wireless client mac-address 0053.0010.22aa detail
WLC-9800-01# debug wireless mac 0053.0010.22aa internal
! Remember: clear platform condition all`
      },
      {
        title: 'Check EAP-TLS Certificate Chain & EKU Offline (OpenSSL Lab Check)',
        platform: 'OpenSSL 3.x CLI (Synthetic Lab Cert Check — Simulated)',
        code: `# Verify Client cert has Client Authentication EKU & valid chain
openssl x509 -in client-lab.pem -noout -subject -issuer -dates -ext extendedKeyUsage
# Expected EKU: TLS Web Client Authentication (1.3.6.1.5.5.7.3.2)

# Verify ISE/RADIUS Server cert has Server Auth EKU + DNS SAN
openssl x509 -in ise-radius-lab.pem -noout -subject -dates -ext subjectAltName,extendedKeyUsage
# Expected EKU: TLS Web Server Authentication (1.3.6.1.5.5.7.3.1)

# Validate full chain against corporate Root + Issuing CA bundle
openssl verify -CAfile corp-ca-chain.pem client-lab.pem`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ap tag summary` confirms whether `AP-BLDG1-04` carries `TAG-POL-CORP`; `show aaa servers` highlights `DEAD` or `Timeout` spikes against `198.51.100.50:1812`; OpenSSL flags missing `TLS Web Client Authentication` EKU on a reissued device certificate.',
    comparisonTable: {
      title: 'SSID / Association / EAP-TLS / RADIUS Fault Isolation',
      headers: ['Failure Signature', 'Layer', 'Exact ISE / WLC Clue', 'Fix'],
      rows: [
        ['SSID absent on AP radio', 'C9800 Tag/Policy', 'Missing Policy Tag mapping or radio `Admin Down`', 'Attach WLAN in Policy Profile + Policy Tag; verify band'],
        ['Client gets `Assoc Denied` immediately', '802.11 Mgmt', 'Status 17 (AID full), PMF/SAE mismatch, or MAC filter', 'Check AID count, WPA2/WPA3 transition & PMF flags'],
        ['ISE logs `5411 / Supplicant stopped responding`', 'EAP-TLS', 'Client rejected ISE server cert (CA/SAN/EKU) or MTU frag', 'Deploy Root CA + match SAN; tune RADIUS framed-MTU ~1300'],
        ['WLC marks RADIUS server `DEAD`', 'RADIUS Transport', 'UDP 1812 timeout, NAS IP mismatch, wrong secret', 'Verify ACL/routing, source interface, and exact shared secret']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After issuing a new ISE RADIUS server certificate, all iOS/Windows laptops fail EAP-TLS instantly while legacy MAB printers continue connecting',
        causes: ['New ISE cert missing Intermediate CA chain push or `Server Authentication` EKU.', 'Supplicant profile pinned to old server cert thumbprint or FQDN mismatch against new SAN.'],
        resolution: ['Verify ISE EAP cert chain & SAN against client supplicant settings (note: MAB skips TLS entirely, explaining why printers still pass).', 'Update GPO/MDM trust profile cleanly instead of disabling certificate validation.']
      },
      {
        symptom: 'Users hit RADIUS timeout on one of two Catalyst 9800 HA nodes after WLC failover',
        causes: ['Standby/new NAS IP missing from ISE Network Devices list, or RADIUS shared secret out of sync.', 'ACL on transit firewall permits primary WLC IP but not secondary management/source IP.'],
        resolution: ['Verify `ip radius source-interface` points to the WMI / HA-shared IP registered in ISE, not a node-local chassis IP.', 'Confirm ISE `Live Logs` shows incoming `Access-Request` from the exact WLC source IP.']
      }
    ],
    interviewQA: [
      { q: 'On Catalyst 9800, what are the exact objects required before a newly created WLAN actually broadcasts beacons from an AP?', a: 'B1-B2: The WLAN must be enabled, placed in a Policy Profile, attached to a Policy Tag, and assigned to the AP. Senior Detail: Additionally, the WLAN Radio Policy must match the AP operational band (2.4/5/6 GHz), the Site Tag must hold the AP in a healthy running state, and the Policy Profile itself must be `state enabled`. Forgetting to enable the Policy Profile or mismatched radio policy are classic silent causes of missing SSIDs.', difficulty: 'Senior' },
      { q: 'In ISE Live Logs, why does `5411 / Supplicant stopped responding` happen right after the server sends a large EAP-TLS ServerHello certificate message?', a: 'B1-B2: Either the client does not trust the certificate, or the packet is too big and gets dropped. Senior Detail: Two distinct causes produce the exact same symptom: (1) client rejects server cert (untrusted CA, expired date, missing SAN/EKU) and silently aborts TLS, or (2) oversized RADIUS/EAP-TLS fragments hit an MTU blackhole. Inspect RADIUS `Framed-MTU` (commonly ~1300 B) and capture EAP-TLS alert packets on the client or AP.', difficulty: 'Principal' },
      { q: 'Why did EAP-TLS laptops stop authenticating right after a PKI renewal while MAC Authentication Bypass (MAB) barcode printers kept working?', a: 'B1-B2: MAB does not use certificates. Senior Detail: MAB sends a simple RADIUS `Access-Request` with the MAC address as username/password, bypassing the TLS tunnel completely. Simultaneous failure of EAP-TLS only strongly implicates PKI trust chains, EKU (`1.3.6.1.5.5.7.3.1`/`.2`), SAN/FQDN pinning, CRL/OCSP reachability, or RADIUS EAP certificate fragment sizing.', difficulty: 'Senior' },
      { q: 'Why should Catalyst 9800 configure an explicit `aaa group server radius` `ip radius source-interface`?', a: 'B1-B2: So RADIUS requests always come from one predictable IP registered in ISE. Senior Detail: Without explicit source-interface binding, requests can egress using a routing-selected interface IP that is not authorized as a Network Device in ISE or allowed in firewall ACLs, causing silent drops after routing shifts or HA switchover.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: End-to-End 802.1X/EAP-TLS & Missing SSID Fault Tree',
      objectives: ['Audit the Catalyst 9800 Tag Triad for WLAN broadcast', 'Verify X.509 EKU and chain integrity', 'Correlate WLC RA Trace with ISE Live Log stages'],
      steps: [
        'Trace a missing corporate SSID on a simulated AP holding `default-policy-tag` instead of `TAG-POL-CORP`.',
        'Distinguish a RADIUS shared-secret mismatch from a UDP 1812 ACL drop using WLC counters and ISE Live Logs.',
        'Draft a zero-downtime certificate rotation checklist checking CA chain, SAN, EKU, and `Framed-MTU`.'
      ]
    },
    references: [
      { label: 'Understand Catalyst 9800 Configuration Model (Tags & Profiles)', url: REFS.c9800Tags },
      { label: 'RFC 5216 — The EAP-TLS Authentication Protocol', url: REFS.rfc5216 },
      { label: 'RFC 2865 — Remote Authentication Dial In User Service (RADIUS)', url: REFS.rfc2865 }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-ise-vlan-dhcp-dns-noinet',
    title: 'ISE Reject, Wrong VLAN Assignment, DHCP Exhaustion, DNS Failure & Connected-No-Internet',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Rapidly separate post-association failures—ISE dACL/VLAN override mismatches, missing VLAN groups/trunk tags, DHCP scope exhaustion after successful 802.1X, DNS resolution timeouts, and captive-portal/proxy "Connected, No Internet" states.',
    tags: ['Catalyst 9800', 'ISE', 'VLAN', 'DHCP', 'DNS', 'dACL', 'No Internet'],
    overview: 'A client showing "Connected, No Internet" has usually **already passed 802.11 Association and 802.1X/PSK Authentication**. Now the client sits inside the L2/L3 onboarding lifecycle: **VLAN Assignment (Policy Profile or ISE Tunnel-Private-Group-ID) -> DHCP DORA -> ARP/Gateway -> DNS Query -> Captive Probe / Internet Egress**. Checking signal bars wastes time when the actual fault is an exhausted `/24` DHCP pool, an ISE attribute typo returning a nonexistent VLAN, or a missing `ip helper-address`.',
    keyConcepts: [
      { term: 'Catalyst 9800 Client Run-State Ladder', detail: 'Track `Authenticating -> IP Learn -> Webauth Pending -> Run`. A client stuck in `IP Learn` passed auth but never completed DHCP/ARP; a client in `Run` with "no internet" completed IP assignment (or fell back to APIPA `169.254.x.x` on some OSes) and fails DNS, routing, proxy, or firewall policy.' },
      { term: 'ISE VLAN Override vs Named VLAN Groups', detail: 'When ISE returns `Tunnel-Private-Group-ID` (e.g., `VLAN_CORP_120`), Catalyst 9800 must match either an exact numeric VLAN ID (`120`) or an existing VLAN Name/Group on the WLC (and FlexConnect AP VLAN mapping if Flex!). If the returned VLAN is absent on the trunk or switch, auth succeeds in ISE while traffic drops completely.' },
      { term: 'DHCP Exhaustion vs Rogue/Stale Leases', detail: 'A guest or open office `/24` scope with 24-hour lease time runs out of IPs by 10:30 AM when phones rotate private MACs! Auth/association stay 100% green while new clients get no `DHCP OFFER`, fall back to `169.254.x.x`, and report "No Internet".' }
    ],
    architectureDetails: [
      'Central-Switched vs FlexConnect VLAN path: in Central Switching, the VLAN must be created on the Catalyst 9800 **and** allowed on its uplink Port-Channel trunk. In FlexConnect Local Switching, the VLAN **must exist on the AP access switch trunk** and be mapped in the **Flex Profile** (not necessarily on the WLC).',
      'Always validate `dACL` / `Session ACL` downloads on Catalyst 9800: an invalid ACL name or expired pre-auth redirect ACL silently blocks DHCP (`UDP 67/68`) or DNS (`UDP 53`) even when the client holds a valid IP address.',
      'Precondition & Risk Warning: Do NOT flush active corporate DHCP leases blindly or set lease times to 60 seconds globally—aggressive renewals spike broadcast/DHCP CPU load across 2,000-AP campuses. Right-size subnet masks (e.g., `/22` or VLAN Groups) and tune guest lease times appropriately (e.g., 2–4 hrs based on turnover).',
      'Deterministic Rollback: Export current DHCP scope/helper config, Policy Profile VLAN bindings, and ISE Authorization Profile names before edits; validate one test client from `Authenticating -> IP Learn -> Run` with real DNS and HTTPS check.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Client State, VLAN & DHCP Snooping Triage (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Find clients stuck in IP_LEARN vs RUN (synthetic MAC check)
WLC-9800-01# show wireless client summary | include IP Learn|Authenticating
WLC-9800-01# show wireless client mac-address 0053.0020.44bb detail | include State|VLAN|Policy|ACL|IPv4

! 2. Inspect exact DHCP packet counters and policy profile VLAN/AAA override
WLC-9800-01# show wireless stats client delete reasons | include DHCP|VLAN|ACL
WLC-9800-01# show wireless profile policy detailed POL-CORP-CENTRAL | include VLAN|AAA Override|DHCP|ACL

! 3. Validate uplink trunk carries assigned VLAN and check SVI helper
CORE-SW-01# show interfaces Port-channel10 trunk | include 120|130|140
CORE-SW-01# show run interface Vlan120 | include ip address|ip helper-address`
      },
      {
        title: 'Quick Client-Side Isolation Ladder (OS Diagnostic Commands)',
        platform: 'Windows / macOS / Linux Endpoint Triage (Simulated)',
        code: `# Confirm IP (APIPA 169.254.x.x = DHCP fail!) and Default Gateway
ipconfig /all             # Windows (check Lease Obtained + DHCP Server + DNS)
arp -a                    # Confirm L2 resolution of default gateway

# Test L3 Gateway -> External IP -> DNS Name -> HTTPS Probe separately
ping 10.120.0.1           # Step 1: Gateway reachable? (L2/VLAN/dACL check)
ping 198.51.100.1         # Step 2: Synthetic lab routed target (NAT/routing/FW check)
nslookup intranet.lab.example   # Step 3: DNS resolution check (UDP/TCP 53)
curl -I --max-time 5 https://intranet.lab.example  # Step 4: Proxy/TLS/FW check`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless client summary` shows 38 clients stalled in `IP Learn` on `VLAN 130` with `DHCP Timeout` delete reasons; trunk inspection confirms `VLAN 130` is pruned off `Port-channel10` (or `/24` pool at 100% exhaustion), clearing immediately after trunk/pool remediation.',
    comparisonTable: {
      title: 'Post-Association "Connected, No Internet" Rapid Fault Matrix',
      headers: ['Client IP / State', 'Failing Step', 'Typical Root Cause', 'Fastest Confirmation'],
      rows: [
        ['`169.254.x.x` (`IP Learn`)', 'DHCP DORA', 'Scope exhausted, missing `ip helper-address`, wrong VLAN', 'DHCP server active leases % + switch `show ip dhcp snooping`'],
        ['Valid IP, Gateway ping fails', 'L2/VLAN/ACL', 'Wrong ISE VLAN override, missing trunk VLAN, blocking dACL', '`show wireless client ... detail` + gateway ARP table'],
        ['Gateway & IP ping OK, domain fails', 'DNS', 'Unreachable DNS server, blocked UDP 53, split-DNS typo', '`nslookup` against configured vs alternate resolver'],
        ['DNS OK, browser says No Internet', 'Egress / Portal', 'Blocked NCSI/captive probe URL, NAT pool full, proxy auth fail', 'Check firewall drop logs for probe + client `curl -I`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Guest Wi-Fi works smoothly at 08:00 AM, then by 11:00 AM new visitors connect to the SSID and immediately see `169.254.x.x` / No Internet',
        causes: ['DHCP `/24` pool exhausted due to 24-hour lease timer combined with randomized private MAC addresses on mobile OSes.', 'DHCP Snooping rate-limit on AP uplink switch dropping burst DISCOVER frames.'],
        resolution: ['Verify active lease utilization vs pool size; reduce guest lease duration appropriately (e.g., 2–4 hrs) or expand to `/22` / VLAN Group.', 'Confirm `show ip dhcp snooping statistics` drops are zero.']
      },
      {
        symptom: 'ISE reports green `Access-Accept` returning VLAN `CORP-DATA`, yet Catalyst 9800 drops the client immediately or lands them in Blackhole VLAN',
        causes: ['Typo/case mismatch between ISE `Tunnel-Private-Group-ID` string and Catalyst 9800 VLAN name.', 'AAA Override disabled in the Policy Profile so WLC ignores returned VLAN/ACL attributes.'],
        resolution: ['Enable `AAA Override` if dynamic VLAN/dACL is intended, and verify exact case-sensitive VLAN name match across ISE, WLC, Flex Profile, and switch trunks.']
      }
    ],
    interviewQA: [
      { q: 'On Catalyst 9800, what is the practical difference between a client stuck in `Authenticating` versus `IP Learn`?', a: 'B1-B2: `Authenticating` means login/security failed; `IP Learn` means security passed but getting an IP failed. Senior Detail: Reaching `IP Learn` proves 802.11 Association and 802.1X/PSK/EAP succeeded. Do not waste time inspecting RADIUS certificates for an `IP Learn` client—inspect VLAN assignment, uplink trunking, `ip helper-address`, DHCP snooping, and pool exhaustion instead.', difficulty: 'Senior' },
      { q: 'How does mobile OS MAC randomization cause "No Internet" outages on guest Wi-Fi only during peak midday hours?', a: 'B1-B2: Devices use new fake MAC addresses that consume extra DHCP leases until the pool fills up. Senior Detail: With a 24-hour lease timer and small `/24` scope, rotating MACs + transient passersby exhaust all 254 addresses by midday while 802.11 association stays healthy. Fix via proper scope sizing (`/22` or VLAN Groups) and lease duration tuned to visitor dwell time.', difficulty: 'Senior' },
      { q: 'Why do Windows or iOS endpoints sometimes show a yellow globe / "No Internet" even though corporate intranet apps load fine?', a: 'B1-B2: Their automatic internet connectivity test URL is blocked. Senior Detail: OSes execute HTTP/HTTPS connectivity probes (e.g., Windows NCSI, Apple captive probe) after DHCP. If a firewall, SSL-inspection rule, or pre-auth ACL blocks those probes (or DNS returns NXDOMAIN), the OS flags "No Internet" and may even drop Wi-Fi in favor of cellular data.', difficulty: 'Senior' },
      { q: 'Where must a dynamically assigned ISE VLAN exist in FlexConnect Local Switching versus Central Switching?', a: 'B1-B2: Central Switching needs the VLAN on the WLC uplink; FlexConnect Local Switching needs it on the branch switch port. Senior Detail: In Central Switching, user traffic exits the CAPWAP tunnel on the WLC uplink Port-Channel. In FlexConnect Local Switching, traffic breaks out straight onto the AP switch access port trunk—so missing the VLAN on the branch switch or Flex Profile drops traffic even if it exists on the central WLC.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Separate `Authenticating`, `IP Learn`, DNS & Probe Failures',
      objectives: ['Map Catalyst 9800 run-states to exact owner teams', 'Verify Central vs FlexConnect VLAN paths', 'Calculate DHCP guest pool sizing under MAC rotation'],
      steps: [
        'Given 180 concurrent visitors, 350 unique randomized MACs/day, and 24-hour leases, prove mathematically why a `/24` exhausts.',
        'Trace a client with valid IP `10.130.1.45` that passes `ping 10.130.0.1` and `ping 198.51.100.1` but fails browser loads.',
        'Verify exact `Tunnel-Private-Group-ID` and `AAA Override` checklist for ISE dynamic VLANs.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'Catalyst 9800 Troubleshooting Guides List', url: REFS.c9800Tshoot }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-slow-strong-rssi-retries',
    title: 'Strong RSSI Yet Slow Throughput: Retries, Channel Utilization, 1 Mbps Beacons, Duplex & QoS',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Debunk the "full Wi-Fi bars means fast network" myth by diagnosing high Layer-2 retry rates, co-channel contention (QBSS Channel Utilization), low legacy mandatory data rates (1/2/5.5/11 Mbps), hidden nodes, Ethernet speed/duplex drops, and WMM QoS starvation.',
    tags: ['Throughput', 'Channel Utilization', 'Retries', 'RSSI', 'SNR', 'Data Rates', 'WMM', 'QoS'],
    overview: 'Signal strength (**RSSI**) measures only received power—**never airtime availability, interference, or wired bottleneck health**. A laptop sitting 2 meters from an AP at strong RSSI can crawl at 3 Mbps because 18 neighboring APs share the same 80 MHz channel (co-channel contention pushing QBSS Channel Utilization past 75%), legacy 1 Mbps beacons eat 30% of airtime, a non-Wi-Fi jammer drives Layer-2 retries above 40%, or the AP Ethernet uplink downgraded to 100 Mbps half-duplex due to a damaged pair.',
    keyConcepts: [
      { term: 'RSSI vs SNR vs Airtime Contention', detail: 'High RSSI with high noise floor yields poor SNR (e.g., microwave/industrial motor interference). Even high SNR collapses throughput when Channel Utilization is saturated by adjacent APs sharing the channel (OBSS/CCI) or slow clients monopolizing airtime.' },
      { term: 'Management Frame Airtime Tax (1 Mbps Beacons)', detail: 'Every SSID broadcasts a beacon ~10x/second at the **lowest mandatory (basic) rate**. With 6 SSIDs at 1 Mbps on 2.4 GHz, beacons alone can consume >35–45% of channel airtime before a single user frame transmits! Raise mandatory rates carefully only after validating legacy client support.' },
      { term: 'Non-RF Bottlenecks (Wired Duplex & WMM)', detail: 'If the AP switch port silently drops to `100Mbps Half-Duplex` (broken cable pin) or QoS/policer caps `BE`/Best-Effort traffic, wireless airtime looks pristine while speedtests flatline symmetrically or drop under load.' }
    ],
    architectureDetails: [
      'Use **design targets with explicit assumptions**—never universal laws: e.g., channel utilization above ~60–70% or sustained retries above ~25–30% commonly signal degradation for interactive voice/video on busy enterprise radios, *assuming* non-saturated synthetic benchmarks and representative sampling windows. Validate against actual client MCS and application MOS.',
      'Check **channel width economics** in 5 GHz: widening from 20 MHz to 80 MHz quadruples peak PHY speed only if neighboring APs do NOT overlap; in dense offices, 80 MHz drastically reduces reusable non-overlapping channels and multiplies OBSS contention, *lowering* real throughput.',
      'Precondition & Risk Warning: Disabling low mandatory rates (`1/2/5.5/11 Mbps`) or lowering AP Tx power during business hours will instantly disconnect older 802.11b scanners/IoT sensors or create coverage holes. Always audit oldest client capabilities (`show wireless client summary`) before pruning rates.',
      'Deterministic Rollback: Snapshot existing RF Profile mandatory/supported rates, channel width, and switch interface speed/duplex config before tuning; revert RF profile parameters in one CLI step if legacy IoT disconnects appear.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Radio Airtime, Retry, Interference & Wired Uplink Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Inspect AP radio channel utilization (QBSS), noise floor, power, and width
WLC-9800-01# show ap dot11 5ghz summary
WLC-9800-01# show ap name AP-FL3-02 auto-rf dot11 5ghz | include Channel|Noise|Util|Power|Interf
!   Simulated: Channel 36 (80 MHz) | Ch Util: 81% | Noise: -89 dBm | Retries: 38%

! 2. Check client MCS/data rate vs RSSI/SNR (strong RSSI + low MCS = RF/noise/driver issue!)
WLC-9800-01# show wireless client mac-address 0053.0030.77cc detail | include RSSI|SNR|Data Rate|Spatial|MCS

! 3. Verify wired uplink speed/duplex & errors on the access switch port
ACCESS-SW-03# show interfaces GigabitEthernet1/0/12 | include line protocol|duplex|CRC|collision|drops
ACCESS-SW-03# show power inline GigabitEthernet1/0/12`
      },
      {
        title: 'RF Profile Basic/Mandatory Rate Optimization Example (Validate Legacy Clients First!)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated Lab)',
        code: `! Verify zero 802.11b-only legacy IoT clients before raising 2.4 GHz mandatory rates
WLC-9800-01# show wireless stats client dot11 summary

! Example 5 GHz RF Profile tuning (keep 20 MHz in high density; 12 Mbps basic rate)
configure terminal
 ap dot11 5ghz rf-profile RF-HIGH-DENSITY-5G
  rate RATE_6M supported
  rate RATE_9M supported
  rate RATE_12M mandatory
  rate RATE_24M mandatory
  channel width 20
 end`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Client shows `-48 dBm` RSSI / `38 dB` SNR yet stalls at `6 Mbps` throughput; `auto-rf` reveals `81%` Channel Utilization on an **80 MHz** channel (`36`) with heavy OBSS overlap. Moving to 20 MHz non-overlapping reuse and confirming full-duplex AP uplink drops utilization to ~28% and restores TCP throughput.',
    comparisonTable: {
      title: '"Strong RSSI, Slow Wi-Fi" Root-Cause Differentiation',
      headers: ['Primary Metric Spike', 'What RSSI Shows', 'True Root Cause', 'Remediation'],
      rows: [
        ['High Ch Util (>70%), low noise', 'Strong (`-45` to `-60 dBm`)', 'Co-channel contention (OBSS) or too many 80 MHz APs', 'Narrow to 20/40 MHz, prune SSIDs, raise basic rates'],
        ['High Retries (>30%), high noise floor', 'Strong', 'Non-Wi-Fi RF interference (video bridge, radar, motor)', 'CleanAir / spectrum analysis; move channel or remove jammer'],
        ['Clean air, low Ch Util, flat 9 Mbps / 90 Mbps', 'Strong', 'AP Ethernet port at `100Mbps Half` or PoE/shaper cap', 'Replace patch cable, verify auto-neg & QoS policer'],
        ['Low MCS despite high SNR', 'Strong', 'Client driver bug, hidden node, or asymmetric Tx power', 'Test second device, update NIC driver, match AP power']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executive floor complains Wi-Fi is "unusable for Zoom" despite showing full bars (`-46 dBm`) in every conference room',
        causes: ['80 MHz channel bonding configured across 12 adjacent ceiling APs causes massive co-channel contention.', '7 SSIDs configured with 1/2/5.5 Mbps mandatory rates waste huge airtime on management beacons.'],
        resolution: ['Inspect `show ap dot11 5ghz summary` and `auto-rf` channel utilization.', 'Reduce SSID count (target <= 3–4 per band where feasible), narrow 5 GHz width to 20 MHz in high-density zones, and verify legacy compatibility before removing low basic rates.']
      },
      {
        symptom: 'Throughput caps abruptly around 45 Mbps symmetrically under one specific AP while neighboring APs exceed 400 Mbps',
        causes: ['Cat6 patch cord damaged one twisted pair, forcing switchport fallback to `100Mbps` (or half-duplex collisions).', 'Interface QoS ingress/egress policer accidentally applied on AP port.'],
        resolution: ['Check `show interfaces` speed/duplex/CRC errors and switchport service-policy; run TDR cable test and swap patch cord.']
      }
    ],
    interviewQA: [
      { q: 'Why can a laptop sitting right under an AP with -45 dBm RSSI still experience slow web browsing and choppy audio?', a: 'B1-B2: Full bars only mean strong signal, not free airtime or a healthy wired uplink. Senior Detail: Throughput depends on SNR, Layer-2 retry rate, QBSS channel utilization (OBSS/co-channel contention), management overhead (too many SSIDs/low mandatory rates), client spatial streams/MCS, and the AP wired uplink speed/duplex. Always check utilization, retries, and switchport errors before boosting power.', difficulty: 'Senior' },
      { q: 'How does widening 5 GHz channels from 20 MHz to 80 MHz actually reduce total capacity in a high-density office?', a: 'B1-B2: Wider channels leave fewer unique channels, so nearby APs fight over the same air. Senior Detail: Under limited non-DFS spectrum, 80 MHz leaves only 1–2 non-overlapping channels in many regions (up to ~6 including DFS). Adjacent APs hear each other, defer via CSMA/CA, and trigger hidden-node collisions—pushing OBSS utilization high and lowering aggregate goodput versus 20 MHz reuse.', difficulty: 'Principal' },
      { q: 'How do 6 SSIDs transmitting beacons at 1 Mbps mandatory rate harm Wi-Fi performance?', a: 'B1-B2: Beacons sent very slowly take up a huge chunk of the channel just saying "I am here." Senior Detail: Each BSSID sends ~10 beacons/sec (~102.4 ms TBTT). At 1 Mbps DSSS/CCK preamble rates, each beacon occupies hundreds of microseconds, so 6 SSIDs consume substantial baseline airtime per AP—multiplied across every co-channel neighbor AP!', difficulty: 'Senior' },
      { q: 'Why is boosting AP transmit power usually the worst fix for "slow Wi-Fi" in a dense building?', a: 'B1-B2: Louder APs drown out neighboring APs and create a one-way link clients cannot match. Senior Detail: Handheld phones/tablets transmit at ~12–15 dBm while an AP blasts 20–23 dBm, creating power asymmetry (client hears AP fine, AP struggles to hear client -> retries!). Higher power also expands co-channel interference radius and encourages sticky clients.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Airtime Budget Calculation & Strong-RSSI Bottleneck Audit',
      objectives: ['Quantify SSID beacon airtime overhead', 'Differentiate OBSS contention from RF noise vs wired duplex faults', 'Justify 20 MHz vs 40/80 MHz channel planning'],
      steps: [
        'Compare simulated 5 GHz AP metrics (`Ch Util`, `Noise`, `Retries`, `MCS`, `Switchport Duplex`) for 4 slow-Wi-Fi tickets and assign each root cause.',
        'Evaluate when raising mandatory rate from 6 Mbps to 12 Mbps is safe vs risky for legacy OT scanners.',
        'Document exact rollback steps for an RF Profile change affecting 100 ceiling APs.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-sticky-roam-voice-drops',
    title: 'Sticky Clients, Ping-Pong Roaming, VoIP / Teams MOS Drops & Jitter Triage',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose client-driven roaming defects—sticky associations clinging past cell edge, ping-pong flapping between equal-RSSI APs, slow full 802.1X re-auth causing VoIP/Teams audio gaps, and WMM/DSCP remarking defects eroding MOS.',
    tags: ['Roaming', 'Sticky Client', 'Ping-Pong', '802.11k', '802.11v', '802.11r', 'VoIP', 'MOS', 'Teams'],
    overview: 'In IEEE 802.11, **the client—not the AP or WLC—decides when and where to roam**. Sticky clients hold onto an old AP down to weak signal until audio dissolves; conversely, equal-strength APs in open atriums cause ping-pong roaming every few seconds. When fast roaming (`802.11r` FT / PMKID caching) breaks or WMM DSCP EF (`46`) / CS5 markings are stripped on wired switches, each roam triggers a 300–1200 ms full EAP-TLS handshake—turning live Teams/VoIP calls into robotic gaps and dropped sessions.',
    keyConcepts: [
      { term: 'Client Roaming Triggers & Sticky Behavior', detail: 'Every vendor OS sets proprietary roam thresholds (e.g., macOS triggers scan near ~-70 dBm assuming delta >= ~8–12 dB to a better AP; Android/Windows vary heavily). Without adequate cell overlap, 802.11k Neighbor Reports, and clean AP power balance, clients cling until packets fail.' },
      { term: '802.11k / 802.11v / 802.11r Roles', detail: '**802.11k** supplies Neighbor Reports (shortening scan time); **802.11v** BSS Transition Management (BTM) offers advisory steering hints (clients may ignore!); **802.11r** Fast BSS Transition cuts crypto handoff to sub-50 ms ranges (typical target assuming healthy RF/backhaul).' },
      { term: 'End-to-End QoS (WMM + Wired DSCP Trust)', detail: 'Voice needs consistent **DSCP EF (46) <-> WMM AC_VO (UP 6)** mapping end-to-end across Wi-Fi, CAPWAP outer header, switch trunks, and WAN queues. Stripping DSCP or flooding `AC_VO` with bulk Teams screen-share starves real-time RTP.' }
    ],
    architectureDetails: [
      'Roaming design assumptions vary by device class: e.g., Cisco voice/Teams design guides commonly aim for cell-edge targets around `-65 to -67 dBm` with ~15–20% overlap *for dual-stream business devices in low-noise offices*, NOT as a universal law—always calibrate to actual target handset antenna gain and corridor attenuation.',
      'Beware **Aggressive Load Balancing** and **Band Select / Client Exclusion** on voice SSIDs: WLC-forced probe drops or deauths during an active call create **worse** MOS drops than letting the client roam smoothly using 802.11k/v hints.',
      'Precondition & Risk Warning: Turning **802.11r Mandatory** on a single corporate SSID breaks legacy IoT/non-11r supplicants immediately! Use **Adaptive 802.11r** (where client ecosystem supports it) or test on a Canary WLAN first before fleet rollout.',
      'Deterministic Rollback: Snapshot `wlan <id>` FT/11k/11v/QoS policy profile parameters before toggling; keep a fallback SSID profile mapping ready and verify voice roam times via test call before closing maintenance.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Roaming History, FT Status & QoS Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Inspect client roaming transitions (look for ping-pong or full-802.1X fallback)
WLC-9800-01# show wireless client mac-address 0053.0040.88dd detail | include AP Name|Roam|Fast|AKM|PMKID|WMM|QoS|Policy
WLC-9800-01# show wireless client mac-address 0053.0040.88dd history

! 2. Audit WLAN 802.11r/k/v and QoS configuration
WLC-9800-01# show wlan id 10 | include Fast|11k|11v|Dot11|Load Balance|Band Select
WLC-9800-01# show wireless profile policy detailed POL-CORP-VOICE | include QoS|DSCP|Session|WMM`
      },
      {
        title: 'Voice-Safe WLAN Roaming Profile Baseline (Catalyst 9800 Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated Lab)',
        code: `configure terminal
 wlan CORP-WIFI 10 CORP-WIFI
  no shutdown
  security ft
  ! Use adaptive only after validating client OS compatibility matrix
  security ft adaptive
  dot11k
  bss-transition
  no band-select
  no load-balance
 end
! Verify QoS Platinum/Voice policy preserves DSCP EF / WMM AC_VO (do not starve AC_BE!)
! Switch uplink ports must trust DSCP on WLC/AP trunks (auto qos / trust dscp)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless client ... history` reveals client `0053.0040.88dd` bouncing between `AP-ATRIUM-01` and `AP-ATRIUM-02` every 12 seconds with `Full 802.1X` (`420 ms` gap) instead of `FT 11r` (`28 ms`). Aligning AP power asymmetry, enabling `11k/11v/FT`, and preserving DSCP EF eliminates robotic Teams audio.',
    comparisonTable: {
      title: 'Roaming & Voice Quality Fault Differentiation',
      headers: ['Symptom During Walk Test', 'Underlying Mechanism', 'Signature in Logs / Trace', 'Primary Fix'],
      rows: [
        ['Audio dissolves near corner, drops, then jumps to new AP', 'Sticky client', 'RSSI drops very low while client stays on old BSSID', 'Adjust AP power/overlap, enable 11k/v, check driver roam aggressiveness'],
        ['Call clicks/cuts out while standing still', 'Ping-pong roaming', 'Rapid alternation AP-A <-> AP-B at near-equal RSSI', 'Stagger channel/power; reduce unnecessary AP density/gain'],
        ['Brief 0.5–1.5s mute every AP transition', 'Slow roam (Full EAP fallback)', 'Full EAP-Identity/TLS instead of FT/PMKID Reassoc', 'Fix 11r/OKC config, mobility group sync, or RADIUS latency'],
        ['Good roam timing, constant choppy jitter/low MOS', 'QoS / airtime / WAN loss', 'High retries, Ch Util >65%, or stripped DSCP on trunk', 'Restore DSCP trust, separate bulk video/screen-share from AC_VO']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Walking through a corridor during Microsoft Teams calls produces predictable 1-second silence at every AP boundary',
        causes: ['802.11r disabled or misconfigured; each roam falls back to full EAP-TLS to a distant ISE node (>250 ms RTT).', 'WLC load balancing temporarily suppresses Probe Responses during transition.'],
        resolution: ['Verify FT/PMKID cache hit rate in `show wireless client ... detail` and RA Trace.', 'Disable aggressive Load Balance/Band Select on voice-critical WLANs and validate regional ISE PSN latency.']
      },
      {
        symptom: 'Static desk phones and laptops oscillate endlessly between two APs located on either side of a glass wall',
        causes: ['Both APs run identical high Tx power on nearby channels, yielding nearly identical RSSI (`-58` vs `-59 dBm`) with minimal attenuation hysteresis.'],
        resolution: ['Tune RRM/TPC power limits or directional antenna placement to establish clear primary cell dominance, avoiding unnecessary glass-wall overlap.']
      }
    ],
    interviewQA: [
      { q: 'Who makes the roaming decision in enterprise Wi-Fi: the client or the Catalyst 9800 controller?', a: 'B1-B2: The client device makes the final roaming decision. Senior Detail: Even with 802.11k Neighbor Reports and 802.11v BSS Transition Management hints, roaming logic resides inside the client driver/OS supplicant. Infrastructure can *guide* (k/v), accelerate crypto handoff (r/OKC), or forcibly disassociate (usually disruptive)—but cannot cleanly force deterministic seamless roams on stubborn clients.', difficulty: 'Senior' },
      { q: 'Explain the distinct role of 802.11k, 802.11v, and 802.11r in one concise operational sentence each.', a: 'B1-B2: 11k helps find neighbors, 11v suggests moving, 11r makes login fast. Senior Detail: 802.11k reduces off-channel discovery scanning time via AP Neighbor Reports; 802.11v BTM communicates BSS load/termination steering advisories; 802.11r Fast BSS Transition pre-derives PMK-R0/R1 keys so roaming completes during 4-frame Auth/Reassoc (avoiding full 802.1X EAP round-trips).', difficulty: 'Senior' },
      { q: 'Why can enabling **Adaptive 802.11r** instead of mandatory 802.11r prevent an outage on a mixed-fleet corporate SSID?', a: 'B1-B2: Older devices that do not understand 802.11r can still connect. Senior Detail: Mandatory 11r changes the AKM suite advertised in beacons, which causes non-11r legacy NICs, scanners, or older printers to fail association outright. Adaptive 11r retains standard WPA2-Enterprise AKM compatibility for non-11r devices while permitting supported clients (e.g., Apple iOS/macOS, modern Windows) to negotiate FT (note: check vendor OS support caveats!).', difficulty: 'Principal' },
      { q: 'How does remarking DSCP EF (46) to BE (0) on a single campus distribution switch ruin Teams audio even if Wi-Fi airtime is clean?', a: 'B1-B2: Voice packets lose priority and get delayed behind big file downloads. Senior Detail: Under congestion, WMM maps `UP 6 (AC_VO)` onto the highest-priority EDCA queue and outer CAPWAP/wired switches honor DSCP EF. If one switch lacks `trust dscp`, voice queues into Best Effort behind bulk backups/HTTP downloads, injecting >50–100 ms jitter that destroys MOS.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Walk-Test Roam Timeline & QoS Trust Verification',
      objectives: ['Classify sticky vs ping-pong vs slow-roam failures', 'Verify 11k/11v/11r interaction', 'Audit WMM <-> DSCP mapping across wired hops'],
      steps: [
        'Compare a simulated full EAP-TLS roam (`680 ms`) vs FT-over-the-air roam (`34 ms`) and calculate lost 20 ms G.711/Opus voice frames.',
        'Trace where `DSCP EF` can be stripped between client -> AP -> CAPWAP outer IP -> Access Switch -> Core -> WAN.',
        'Define acceptance criteria for a 10-AP corridor voice walk test without assuming universal RSSI magic numbers.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-warehouse-scanner-agv',
    title: 'Industrial Warehouse Wi-Fi: Barcode Scanners, AGV Roaming Gaps, Stale PMKID & Power-Save Timeouts',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Solve harsh logistics & manufacturing wireless incidents: forklift barcode scanner disconnects, AGV/AMR safety-stop roaming timeouts, metal racking multipath/shadowing, stale PMKID rejection after AP handoff, and aggressive power-save sleep drops.',
    tags: ['Warehouse', 'Industrial Wi-Fi', 'AGV', 'Barcode Scanner', 'Power-Save', 'PMKID', 'DTIM', 'Multipath'],
    overview: 'Warehouses break every carpet-office Wi-Fi assumption. Steel high-bay racking acts as moving RF mirrors and Faraday cages as pallets arrive/leave; barcode scanners use single-stream low-power NICs with aggressive sleep modes; and **AGVs/AMRs trigger physical emergency-stop (E-stop) halts** if heartbeat frames stall for >150–500 ms during an aisle roam. Typical root causes cluster around **stale PMKID/OKC cache misses**, **AP power-save/DTIM buffering timeouts**, **aisle-end omni bleed**, and **scanner firmware stuck on outdated 2.4/5 GHz roam tables**.',
    keyConcepts: [
      { term: 'Steel Racking & Dynamic Pallet Attenuation', detail: 'An empty aisle surveyed on Friday behaves completely differently on Monday when 12-meter racks fill with bottled water or metal reels (multipath + heavy shadowing). Directional patch antennas firing straight down aisles typically outperform wide-beam omnis mounted above trusses.' },
      { term: 'Scanner Power-Save & DTIM Buffering Drops', detail: 'Ruggedized handheld scanners enter IEEE 802.11 Power Save (PS-Poll / U-APSD) aggressively to survive 12-hour shifts. If AP **DTIM interval** is set too high, **Inactivity/Idle timeouts** are too short, or WMM U-APSD triggers bugs in legacy firmware, queued ERP/WMS TCP packets drop and trigger "Session Lost".' },
      { term: 'AGV Stale PMKID & Roaming Determinism', detail: 'Moving AGVs rapidly traverse aisle boundaries. If roaming relies on OKC/PMKID across FlexConnect APs or mismatched mobility groups without synchronized key caching, the target AP returns **Status Code 53 (`INVALID_PMKID`)**, forcing full 802.1X fallback that exceeds the AGV PLC safety watchdog.' }
    ],
    architectureDetails: [
      'Isolate OT/Warehouse **Scanner & AGV SSIDs** cleanly from corporate laptops: legacy scanners rarely support WPA3/PMF-Required/6 GHz/802.11r consistently—keep OT SSIDs pinned to deterministic validated security/band settings (often 5 GHz non-DFS where radar events would blind AGVs!).',
      'Always evaluate **non-DFS 5 GHz channels** for safety-critical AGV/AMR aisles whenever spectrum capacity permits; a single 60-second radar CAC blackout on a DFS channel causes physical fleet stoppages even if the RF design looks awesome on paper.',
      'Precondition & Risk Warning: Never toggle `DTIM`, `U-APSD`, `Client Exclusion`, or `PMF` on a live fulfillment warehouse during active shift picking—dropped ERP scans stall loading docks immediately. Always test with 2–3 Canary scanners + 1 AGV on an isolated test aisle/SSID.',
      'Deterministic Rollback: Keep prior WLAN security, Policy Profile `idle-timeout`/`session-timeout`, and RF Profile channel lists exported; revert immediately if scanner disconnect rates or AGV E-stop counts tick upward.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Warehouse Scanner / AGV Timeout & PMKID Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Audit delete/disconnect reasons specifically on OT/Warehouse WLAN (ID 20)
WLC-9800-01# show wireless stats client delete reasons | exclude 0$
! Look for: Session Idle Timeout, Reason 4 (Inactivity), Status 53 (Invalid PMKID), Reason 34 (Low ACK)

! 2. Inspect Policy Profile idle/session timers, U-APSD, DTIM, and Exclusion
WLC-9800-01# show wireless profile policy detailed POL-WH-AGV | include Timeout|Idle|Exclusion|DHCP|QoS
WLC-9800-01# show wlan id 20 | include DTIM|PMF|FT|OKC|CCKM|Security|Radio

! 3. Check if AGVs hit DFS radar channels on aisle APs
WLC-9800-01# show ap dot11 5ghz summary | include WH-AISLE`
      },
      {
        title: 'Warehouse AGV-Safe Non-DFS RF & Policy Profile Baseline (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated Lab)',
        code: `configure terminal
 wireless profile policy POL-WH-AGV
  no exclusionlist
  session-timeout 43200
  idle-timeout 3600
  ! Keep DHCP/ARP stability; verify PLC/AGV vendor specs for exact timers!
 end
 ap dot11 5ghz rf-profile RF-WH-NONDFS-AISLE
  ! Restrict channel list to non-DFS UNII-1 / UNII-3 where country domain allows
  ! Verify regional regulations before applying channel list!
  channel width 20
 end`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless stats client delete reasons` reveals high counts of **Status 53 (`INVALID_PMKID`)** and **Reason 4 (`INACTIVITY`)** on `POL-WH-AGV`; moving AGV aisle APs off DFS channels, aligning FlexConnect/mobility key caching, and extending scanner `idle-timeout` eliminates E-stop incidents across a 4-hour pallet-shift test.',
    comparisonTable: {
      title: 'Warehouse Scanner & AGV Failure Patterns',
      headers: ['Symptom', 'Affected Fleet', 'Most Likely Cause', 'Recommended Validation'],
      rows: [
        ['AGV triggers safety E-stop crossing aisle intersection', 'AGV / AMR', 'Stale PMKID (`Status 53`), DFS channel switch, or blind corner', 'Walk-test PCAP + `show ap auto-rf` radar logs + PLC timeout'],
        ['Scanner drops Telnet/WMS session after 10 min idle', 'Handheld scanners', 'Power-save sleep + AP `idle-timeout` / `DTIM` mismatch', 'Test DTIM `1` vs `2–3` + verify `U-APSD` firmware bugs'],
        ['Works empty-rack weekend, fails Monday full inventory', 'All aisle devices', 'Water/metal pallet RF attenuation & multipath', 'Re-survey loaded racks; deploy aisle directional patch antennas'],
        ['Scanner freezes after 3 failed auths', 'Older scanners', 'WLC `Client Exclusion` timer locking out MAC for 60s', 'Check `show wireless exclusionlist` + disable/tune for OT test']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Forklift scanners work flawlessly on the shipping dock but randomly disconnect 4 times per shift deep in aisles 14–18',
        causes: ['High-bay racks loaded with liquid/metallic SKU stock create deep dead spots and abrupt roaming transitions.', 'Client NIC hits `Status 53 (INVALID_PMKID)` or falls back to slow 2.4 GHz co-channel interference.'],
        resolution: ['Capture aisle-level PCAP/RA trace for one affected scanner MAC.', 'Verify directional patch antenna alignment down the aisle, lock to 5 GHz if RF coverage supports it, and inspect client firmware roaming parameters.']
      },
      {
        symptom: 'Fleet of 12 AGVs all pause simultaneously for 60 seconds once every afternoon',
        causes: ['Shared DFS radar event hit an aisle AP channel, causing immediate channel vacate (and 60s–10m CAC/NOP unavailability if no clean fallback channel exists).'],
        resolution: ['Inspect `show ap auto-rf dot11 5ghz` for radar detection timestamps correlated with AGV PLC logs.', 'Allocate non-DFS channels for safety-critical AGV aisles where regulatory domain permits.']
      }
    ],
    interviewQA: [
      { q: 'Why does a warehouse Wi-Fi network that passed a Friday predictive/empty survey fail every Monday morning?', a: 'B1-B2: Full racks of goods block and reflect radio waves very differently than empty aisles. Senior Detail: RF attenuation depends heavily on dynamic inventory (liquids, metal drums, densely boxed paper). High-bay steel creates multipath waveguides when empty and steep shadow loss when stocked—requiring loaded-state validation surveys and directional aisle antennas.', difficulty: 'Senior' },
      { q: 'Why can a DFS radar hit halt an AGV fleet even when another channel is available?', a: 'B1-B2: The AP must immediately stop transmitting on the radar channel and wait before switching or returning. Senior Detail: Regulatory rules mandate Channel Move Time and Channel Closing Transmission Time upon radar detection; clients lose the AP briefly while roaming to fallback APs, and moving to another DFS channel triggers a 60-second (up to 10-minute weather radar) CAC silence. Safety-critical AGVs should favor non-DFS channels where spectrum permits.', difficulty: 'Principal' },
      { q: 'What causes barcode scanners to show `Session Disconnected` right after waking up from a 5-minute break?', a: 'B1-B2: The scanner sleeps to save battery, and the AP drops it or mishandles its buffered packets. Senior Detail: Check WLC `idle-timeout`, `DTIM` interval vs device listen interval, and **U-APSD** interoperability bugs on legacy scanner chipsets. Also inspect whether firewall/load-balancer TCP idle timers killed the persistent Telnet/SSH WMS session underneath Wi-Fi.', difficulty: 'Senior' },
      { q: 'What does `Status Code 53 (INVALID_PMKID)` reveal in an AGV roaming log?', a: 'B1-B2: The target AP did not recognize the cached security key the AGV tried to reuse. Senior Detail: When OKC/PMKID caching fails across APs (due to unsynchronized mobility groups, FlexConnect key-cache loss, or aggressive roaming across standalone APs), the target AP rejects reassociation with Status 53, forcing a full 802.1X authentication handshake that can blow past AGV heartbeat watchdogs.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Warehouse AGV Roam Budget & Loaded-Rack Failure Audit',
      objectives: ['Align wireless roaming latency to PLC E-stop tolerances', 'Choose non-DFS vs DFS channels with explicit trade-offs', 'Diagnose power-save and `Client Exclusion` triggers'],
      steps: [
        'Compare a 500 ms AGV watchdog timeout against FT-11r (~30–50 ms), OKC (~80–150 ms), and full EAP-TLS (~300–1200 ms) roam budgets.',
        'Build an isolated Canary test checklist for changing `DTIM`, `idle-timeout`, or `U-APSD` on 100 warehouse scanners.',
        'List 3 wired/app factors (WMS TCP keepalive, load balancer timeout, DHCP lease) that masquerade as scanner Wi-Fi disconnects.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'Catalyst 9800 Troubleshooting Guides List', url: REFS.c9800Tshoot }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-dfs-radar-rrm-churn',
    title: 'DFS Radar Hits, 30-Minute NOP Blackouts & RRM DCA / TPC Oscillation Storms',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose sudden mass disconnects caused by legitimate/false-positive DFS radar triggers (30-min Non-Occupancy Period) and runaway RRM Dynamic Channel Assignment (DCA) / Transmit Power Control (TPC) oscillation storms across campus fleets.',
    tags: ['DFS', 'Radar', 'NOP', 'CAC', 'RRM', 'DCA', 'TPC', 'Catalyst 9800'],
    overview: 'Dynamic Frequency Selection (**DFS**) unlocks vital 5 GHz UNII-2 / UNII-2e channels, but carries strict regulatory obligations: upon radar detection the AP must transmit a Channel Switch Announcement (CSA), vacate the channel immediately, and honor a **30-minute Non-Occupancy Period (NOP)**. Simultaneously, overly sensitive **RRM DCA/TPC** timers or neighboring rogue APs cause **channel/power churn storms**—where APs hop channels repeatedly during working hours, interrupting latency-sensitive calls and causing clients that ignore CSAs to drop offline.',
    keyConcepts: [
      { term: 'DFS CAC vs NOP Regulatory Timers', detail: '**Channel Availability Check (CAC)** listens passively for 60 seconds (or 10 minutes on weather radar channels in ETSI domains) before transmitting on a DFS channel. Upon radar detection, the **Non-Occupancy Period (NOP)** bans the AP from returning to that channel for **30 minutes**.' },
      { term: 'False-Positive Radar vs Real Airport/Weather Radar', detail: 'Real Doppler/airport/marine radar sweeps appear rhythmically across entire building wings facing the emitter; false positives on single APs frequently originate from unshielded power supplies, leaky microwaves, faulty AP hardware, or adjacent radar-like burst noise.' },
      { term: 'RRM DCA Anchor Time & Sensitivity Churn', detail: 'If DCA interval is aggressive (e.g., 10 min) with `Low` threshold (`High` sensitivity) and **no Anchor Time** locked to off-hours, one temporary burst of Wi-Fi traffic or visiting hotspot forces an entire floor of APs to flip channels midday—dropping voice calls via cascading CSA waves.' }
    ],
    architectureDetails: [
      'Use **DCA Anchor Time** (e.g., 02:00–03:00 AM local) with conservative sensitivity (`Medium` or `Low` depending on noise dynamics) and **Avoid Foreign/Non-Persistent Interference** evaluation so RRM adapts steadily without flapping during peak meetings.',
      'For persistent **weather-radar or airport-adjacent buildings**, explicitly exclude the impacted DFS channel numbers from that building’s RF Profile channel list rather than relying on APs to hit radar, vacate, wait 30 min NOP, retry, and hit radar again endlessly!',
      'Precondition & Risk Warning: NEVER ignore DFS regulatory restrictions or flash unofficial country codes to evade radar detection—doing so violates national spectrum law (FCC/ETSI) and risks legal enforcement and aviation interference.',
      'Deterministic Rollback: Export `show ap dot11 5ghz summary` channel snapshot and RF Profile DCA/TPC settings before locking/freezing RRM; keep `ap dot11 5ghz rrm channel dca` interval/anchor changes reversible via saved config snippet.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 DFS Radar, NOP & RRM DCA/TPC Churn Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Inspect radar hit counters and NOP-excluded channels per AP
WLC-9800-01# show ap auto-rf dot11 5ghz | include AP Name|Radar|Channel|Change|Last|DFS
WLC-9800-01# show ap name AP-ROOF-04 auto-rf dot11 5ghz | section Radar|Channel Changes

! 2. Audit RRM DCA / TPC algorithm interval, sensitivity, and Anchor Time
WLC-9800-01# show wireless rrm summary
WLC-9800-01# show ap dot11 5ghz rrm channel
WLC-9800-01# show ap dot11 5ghz rrm txpower

! 3. Check RRM leader & global change count (high churn = storm!)
WLC-9800-01# show wireless stats rrm`
      },
      {
        title: 'Stabilizing RRM DCA with Off-Hours Anchor Time & Narrow Width (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated Lab)',
        code: `configure terminal
 ! Schedule heavy DCA optimization to off-peak hours (verify local timezone!)
 ap dot11 5ghz rrm channel dca anchor-time 2
 ap dot11 5ghz rrm channel dca interval 12
 ap dot11 5ghz rrm channel dca sensitivity medium
 ! Example: exclude persistently radar-impacted weather channel 120 on one site RF profile
 ap dot11 5ghz rf-profile RF-HQ-NORTH-5G
  channel remove 120
 end`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show ap auto-rf dot11 5ghz` reveals `14` radar hits on channel `120/124/128` across south-facing exterior APs aligned with a nearby weather station, while DCA logs show `42` daytime channel changes across floors 2–4. Excluding affected weather channels and anchoring DCA at `02:00` eliminates daytime churn.',
    comparisonTable: {
      title: 'DFS Radar vs RRM Churn Diagnostic Matrix',
      headers: ['Pattern', 'Affected AP Scope', 'Time Signature', 'Action'],
      rows: [
        ['True weather/aviation radar', 'All APs facing window/direction on same channel', 'Periodic (every 30–40 min after NOP expires)', 'Exclude affected DFS channels from site RF Profile'],
        ['False-positive radar burst', 'Single isolated AP only', 'Random, persists after moving AP to lab', 'Swap/RMA AP or inspect local non-Wi-Fi burst emitter'],
        ['RRM DCA oscillation storm', 'Multiple floors hopping channels without radar', 'Correlates with DCA interval / meeting spikes', 'Set off-hours Anchor Time + relax sensitivity/interval'],
        ['TPC power flapping', 'Alternating min/max power on neighboring APs', 'Tracks rapid neighbor-RSSI shifts', 'Set reasonable TPC min/max floor & ceiling per site']
      ]
    },
    troubleshooting: [
      {
        symptom: 'South-wing APs drop all clients every ~35 minutes in unison throughout the workday',
        causes: ['External radar hits channel 120 -> AP vacates -> 30-min NOP expires -> RRM rotates AP right back onto channel 120 -> instant second radar hit!'],
        resolution: ['Verify radar event counts and timestamps on `auto-rf` logs.', 'Remove the persistently hit radar channel(s) from that building’s RF Profile channel list.']
      },
      {
        symptom: 'APs randomly jump from channel 36 to 149 to 44 mid-afternoon with zero radar events logged',
        causes: ['RRM DCA interval set too low (e.g., 10 min) with high sensitivity and no Anchor Time; transient interference triggers continuous recalculations.'],
        resolution: ['Review `show wireless stats rrm` change history, tune DCA `interval`, `sensitivity`, and configure off-peak `anchor-time`.']
      }
    ],
    interviewQA: [
      { q: 'What are DFS CAC and NOP timers, and why do they cause 30-minute repeating outages on affected APs?', a: 'B1-B2: APs must listen before using radar channels and stay off them for 30 minutes after seeing radar. Senior Detail: CAC (Channel Availability Check) is 60 s (or up to 10 min for ETSI weather radar bands like 5600–5650 MHz) of silent listening prior to Tx. After radar detection, NOP (Non-Occupancy Period) forbids returning for 30 minutes—if RRM places the AP back right after NOP expires near a real radar, outages repeat cyclically.', difficulty: 'Senior' },
      { q: 'How do you distinguish real external radar from a faulty AP throwing false-positive DFS hits?', a: 'B1-B2: Real radar hits multiple APs facing the same direction on the same channel; a bad AP hits alone. Senior Detail: Real Doppler/airport sweeps trigger clustered `auto-rf` radar events across perimeter/window APs at regular intervals, often verified by CleanAir pulse metrics. Isolated single-AP hits with zero neighbor correlation point to local unshielded electronics or faulty AP front-end hardware.', difficulty: 'Senior' },
      { q: 'Why do experienced wireless architects configure RRM DCA `anchor-time` and moderate sensitivity in enterprise offices?', a: 'B1-B2: To stop APs from flipping channels during busy work hours and dropping calls. Senior Detail: Anchoring full DCA recalculations to off-peak hours (e.g., 02:00 AM) prevents normal daytime transient hotspots or neighbor bursts from causing cascading Channel Switch Announcements (CSAs) that trip legacy clients or interrupt Teams/VoIP sessions.', difficulty: 'Principal' },
      { q: 'When is it acceptable to run RRM "Frozen" (or static manually planned channels) instead of dynamic DCA?', a: 'B1-B2: In specialized environments like dense stadiums or safety-critical warehouses where predictability beats automation. Senior Detail: High-density arenas, surgical theaters, and deterministic AGV aisles often freeze RRM (or use tightly bounded static plans) after RF tuning so channel plans never surprise critical devices—while monitoring spectrum continuously for persistent new interference.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Analyze Simulated 30-Min Radar Loop & RRM Stabilization Plan',
      objectives: ['Map `auto-rf` radar timestamps to NOP expiration cycles', 'Tune DCA Anchor Time & sensitivity safely', 'Differentiate legitimate RF avoidance from illegal country-code workarounds'],
      steps: [
        'Inspect simulated radar timestamps at `09:00`, `09:32`, `10:04` on `AP-SOUTH-01..06` and verify why NOP=30m explains the cadence.',
        'Draft a per-building RF Profile change removing only channels `120/124/128` without shrinking capacity unnecessarily on unaffected floors.',
        'Define TPC min/max power bounds and explain why leaving TPC `1 dBm–23 dBm` wide open worsens cell breathing.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'Catalyst 9800 Configuration Examples List', url: REFS.c9800CfgEx }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-flex-wan-anchor-mobility',
    title: 'FlexConnect WAN Isolation, Guest Anchor EoUDP Failure & Asymmetric Return Paths',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Troubleshoot distributed branch and guest architectures: FlexConnect standalone/connected failover gaps, missing local RADIUS/ACL parity, Catalyst 9800 Foreign-to-Anchor Mobility Control/Data tunnel drops (`UDP 16666`), and asymmetric guest return paths.',
    tags: ['FlexConnect', 'Guest Anchor', 'Mobility', 'UDP 16666', 'EoUDP', 'WAN Isolation', 'Branch'],
    overview: 'Branch **FlexConnect** APs survive WAN outages only if **Local Auth / Local Switching / Backup RADIUS / Flex ACL** parity is pre-configured—otherwise a WAN bounce kicks every branch user offline simultaneously. Meanwhile, DMZ **Guest Anchor** architectures tunnel guest traffic between Foreign WLC and DMZ Anchor WLC over **Mobility UDP 16666** (encrypted/unencrypted control + CAPWAP/EoIP/EoUDP data depending on IOS-XE version); one mismatched Mobility Group name, blocked UDP 16666/5247, or asymmetric DMZ firewall route breaks guest Wi-Fi with zero RF symptoms.',
    keyConcepts: [
      { term: 'FlexConnect Connected vs Standalone Reality', detail: 'When the WAN drops CAPWAP control, FlexConnect APs enter **Standalone Mode**: **Local Switching** keeps existing data traffic alive, while **Central Switching** drops immediately! New 802.1X clients fail unless **Local Auth** (or cached keys / local EAP / reachable local RADIUS) is pre-deployed in the Flex Profile.' },
      { term: 'Catalyst 9800 Mobility Tunnel (Foreign <-> Anchor)', detail: 'Foreign and Anchor Catalyst 9800 controllers communicate via **Mobility Control/Data on UDP 16666** (with DTLS encryption option `wireless mobility ...` in modern IOS-XE). Note legacy AireOS used IP proto 97 (EoIP) / UDP 16666 depending on New Mobility vs Classic—never confuse AireOS proto 97 firewall rules with Catalyst 9800 UDP 16666 rules!' },
      { term: 'Symmetric Mobility & DMZ NAT Discipline', detail: 'Both controllers must share exact matching **Mobility Group Name** (case-sensitive!), reachable WMI IPs, matching DTLS/hash settings if encrypted, and symmetric firewall paths allowing bidirectional UDP 16666 without breaking source-IP identity behind PAT.' }
    ],
    architectureDetails: [
      'FlexConnect **VLAN-to-ACL parity trap**: in Standalone mode, downloaded dACLs from central ISE cannot refresh; keep static branch Flex ACLs synchronized across Central & Branch designs so security policy survives WAN isolation.',
      'In Foreign-Anchor DMZ design, place **only** the guest DHCP server/default gateway on the Anchor side (never locally on Foreign!) so client packets deterministically hair-pin to DMZ and exit via guest NAT—preventing asymmetric return routing.',
      'Precondition & Risk Warning: Editing Mobility Group Names or toggling `wireless mobility dtl-enable` / encryption on production Foreign-Anchor pairs drops active guest mobility tunnels immediately! Schedule during a guest maintenance window with pre-verified firewall rules.',
      'Deterministic Rollback: Snapshot `show run | sec mobility` and `show wireless mobility summary` on both WLCs before edits; verify `Control and Data Path Down` clears to `Up` and test DHCP + captive portal from a real guest test device.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Mobility Foreign-to-Anchor Tunnel Diagnostics (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Verify Mobility Peer Status (Control AND Data paths must both be UP!)
WLC-FOREIGN-01# show wireless mobility summary
!   Simulated peer 203.0.113.20 (DMZ-ANCHOR): Control Path Up | Data Path Down  <-- ACL/UDP 16666!

! 2. Inspect DTLS encryption mismatch, keepalives, and mobility drops
WLC-FOREIGN-01# show wireless mobility ap-list
WLC-FOREIGN-01# show wireless stats mobility messages
WLC-FOREIGN-01# show wireless profile policy detailed POL-GUEST-ANCHOR | include Anchor|Mobility|VLAN`
      },
      {
        title: 'FlexConnect Standalone Readiness & Local Switching Check (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! Verify Flex Profile local switching VLAN mappings, backup RADIUS, and Native VLAN
WLC-9800-01# show wireless profile flex detailed FLEX-BRANCH-01
WLC-9800-01# show ap name AP-BR05-01 flexconnect summary
WLC-9800-01# show wireless profile policy detailed POL-BR-CORP | include Central Switching|Central Auth|Local

! Verify AP switchport allows branch Native VLAN + all locally switched client VLANs
BR-SW-01# show interfaces GigabitEthernet1/0/24 trunk`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show wireless mobility summary` flags `Control Path: Up, Data Path: Down` toward DMZ Anchor `203.0.113.20`, isolating a firewall rule blocking **UDP 16666** data encapsulation (or asymmetrical return route via second DMZ firewall). FlexConnect audit exposes `Central Auth` enabled on a branch WLAN lacking backup local RADIUS.',
    comparisonTable: {
      title: 'FlexConnect & Guest Anchor Failure Matrix',
      headers: ['Observed State', 'Control Plane', 'Data Plane', 'Root Cause'],
      rows: [
        ['Mobility Peer: `Control Down / Data Down`', 'Down', 'Down', 'Firewall blocks UDP 16666, wrong IP/routing, or Mobility Group typo'],
        ['Mobility Peer: `Control Up / Data Down`', 'Up', 'Down', 'MTU blackhole, unidirectional UDP 16666 data drop, or EoUDP NAT mismatch'],
        ['Guest gets IP, portal loads, zero internet', 'Up', 'Asymmetric', 'Guest gateway/DHCP lives on Foreign instead of DMZ Anchor'],
        ['Branch drops ALL clients during 2-min WAN flap', 'CAPWAP lost', 'Down', 'WLAN set to `Central Switching` instead of `Flex Local Switching`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Guest Anchor migration from legacy AireOS 8540 to Catalyst 9800 shows `Control Path Up` yet zero guest clients receive DHCP offers',
        causes: ['Firewall still permits legacy AireOS IP protocol `97` (EoIP) while blocking Catalyst 9800 `UDP 16666` data packets or NATting source IP.', 'Wrong Policy Profile binding leaves Guest WLAN locally anchored instead of pointing to Anchor peer IP.'],
        resolution: ['Update DMZ firewall rules for bidirectional **UDP 16666** between exact Foreign and Anchor WMI IPs.', 'Verify Policy Profile binds the Guest Anchor group/peer and inspect packet hits on Anchor guest VLAN interface.']
      },
      {
        symptom: 'During a simulated branch WAN cut, existing laptops on FlexConnect remain connected for 2 minutes then vanish; new shifts cannot reconnect',
        causes: ['Policy Profile uses `Central Switching` or `Central Auth` without backup RADIUS/local EAP server.'],
        resolution: ['Switch branch WLAN Policy Profile to `Local Switching`, confirm branch switch trunk carries client VLANs, and configure backup local/regional RADIUS survivability per site design.']
      }
    ],
    interviewQA: [
      { q: 'Why does a legacy AireOS firewall rule permitting IP Protocol 97 break a Catalyst 9800 DMZ Guest Anchor tunnel?', a: 'B1-B2: Catalyst 9800 uses UDP port 16666 instead of old protocol 97. Senior Detail: Classic AireOS used IP Protocol 97 (EoIP) for data and UDP 16666 for control; Catalyst 9800 IOS-XE uses **UDP 16666** for both Mobility Control and Data encapsulation (EoUDP/CAPWAP mobility, optionally DTLS-encrypted). Legacy firewalls passing only proto 97 leave data dead while pings look green.', difficulty: 'Principal' },
      { q: 'What happens to a FlexConnect AP client during a WAN outage under `Local Switching / Central Auth` vs `Local Switching / Local Auth`?', a: 'B1-B2: Already connected users survive with Local Switching, while new users need Local Auth to log in. Senior Detail: Under `Central Auth`, existing clients keep passing local VLAN frames until key/session expiry, but roaming or new 802.1X authentications fail until CAPWAP returns. Under `Local Auth` (plus reachable branch/backup RADIUS), both existing and newly authenticating clients survive WAN isolation.', difficulty: 'Senior' },
      { q: 'In a Foreign-Anchor Guest design, why must DHCP Relay and the Guest default gateway terminate on the Anchor side?', a: 'B1-B2: So guest traffic always exits through the DMZ instead of sneaking onto the corporate LAN or getting dropped. Senior Detail: Guest traffic is tunneled at Layer 2 from Foreign to Anchor. Terminating L3/DHCP on the Anchor guarantees deterministic symmetric routing straight out the DMZ firewall NAT—preventing asymmetric return drops and preserving strict corporate/DMZ segmentation.', difficulty: 'Senior' },
      { q: 'What does `Control Path Up / Data Path Down` in `show wireless mobility summary` specifically prove?', a: 'B1-B2: The two controllers can exchange control heartbeats, but the data tunnel between them is broken. Senior Detail: It proves peer IP reachability, Mobility Group name match, and DTLS control pairing succeeded—immediately narrowing the fault to data-plane encapsulation filtering (MTU/fragmentation, asymmetric firewalling, or blocked data UDP path) rather than auth/config typos.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: FlexConnect Survivability & Catalyst 9800 Anchor Firewall Audit',
      objectives: ['Audit Foreign-Anchor firewall rules accurately', 'Test FlexConnect WAN-isolation behavior per WLAN mode', 'Catch asymmetric guest return paths'],
      steps: [
        'Compare firewall rule table needed for AireOS Classic Mobility vs Catalyst 9800 Mobility (highlighting UDP `16666` vs IP proto `97`).',
        'Design a FlexConnect branch failover test matrix covering: active client, roaming client, and fresh DHCP client during WAN cut.',
        'Trace a Guest DHCP DISCOVER from Foreign AP -> CAPWAP -> Foreign WLC -> UDP 16666 -> Anchor WLC -> DMZ VLAN.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'Catalyst 9800 Troubleshooting Guides List', url: REFS.c9800Tshoot }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-ha-switchover-6e-compat',
    title: 'HA SSO Switchover Drops & Wi-Fi 6E (6 GHz) Client WPA3 / PMF / Driver Incompatibility',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose unexpected AP/client drops during Catalyst 9800 HA Stateful Switchover (SSO) tests and resolve Wi-Fi 6E (6 GHz) adoption failures caused by mandatory WPA3-SAE/PMF, outdated client drivers, PSC scanning rules, and RNR discovery gaps.',
    tags: ['HA SSO', 'RMI', 'RP', 'Wi-Fi 6E', '6 GHz', 'WPA3', 'PMF', 'RNR', 'PSC'],
    overview: 'High-availability **HA SSO** pairs on Catalyst 9800 preserve AP joins and `RUN`-state clients across chassis failure *only* when the **Redundancy Port (RP)**, **Redundancy Management Interface (RMI)**, dual-homed uplinks, and active-standby sync state stay healthy—otherwise switchover drops APs or triggers split-brain! Separately, **Wi-Fi 6E (6 GHz)** enforces **WPA3 / Enhanced Open + Protected Management Frames (PMF Required)** by standard: legacy WPA2/TKIP supplicants, old Windows/Intel AX210 drivers, or misconfigured **Reduced Neighbor Report (RNR) / Preferred Scanning Channels (PSC)** render the 6 GHz SSID invisible or cause endless connection loops.',
    keyConcepts: [
      { term: 'HA SSO Sync Preconditions (RP, RMI, Gateway Check)', detail: 'True hitless SSO requires `Standby Hot` redundancy state, direct low-latency RP link (<1–2 ms / L2 dedicated), reachable default gateway monitor on both Active & Standby RMIs, and identical IOS-XE software + license levels. Failing gateway detection risks dual-active split-brain.' },
      { term: '6 GHz Mandatory Security Baseline', detail: 'IEEE 802.11ax/Wi-Fi 6E **prohibits** open unencrypted, WEP, TKIP, and WPA2-PSK/WPA2-Enterprise without WPA3/PMF on 6 GHz. Every 6 GHz SSID requires **WPA3-SAE (or WPA3-Enterprise 192-bit/PMF Required) or OWE (Enhanced Open)**—mixed WPA2+WPA3 transition mode must advertise valid RNR/RSN capabilities per client OS!' },
      { term: 'RNR, PSC & Client Driver Discovery Limits', detail: 'Scanning all 59+ 6 GHz channels wastes huge airtime/battery; Wi-Fi 6E clients rely on **Reduced Neighbor Report (RNR)** inside 2.4/5 GHz beacons and **Preferred Scanning Channels (PSC)** (every 4th 20 MHz channel: 5, 21, 37, 53, ...). Old drivers fail to parse RNR or hide 6 GHz entirely in unsupported regulatory countries.' }
    ],
    architectureDetails: [
      'HA switchover impact reality: even on a healthy `Standby Hot` SSO switchover, **in-progress authentications** (mid-802.1X/DHCP/WebAuth) must retry, and APs briefly pause control plane sync; **already `RUN` clients and APs survive** without reloading *assuming* physical uplink L2/Port-Channel failover converges faster than CAPWAP timers.',
      'Separate **6 GHz SSID strategy** during transitions if legacy endpoints hang on WPA2/WPA3 Transition Mode: validate target OS matrix (Windows 10 vs 11 22H2+, Intel AX210/AX211 driver versions, macOS/iOS versions) before flipping corporate SSIDs to WPA3+PMF Required.',
      'Precondition & Risk Warning: Never test HA SSO (`redundancy force-switchover`) during business hours without confirming `show redundancy` reports **`STANDBY HOT`**, RMI gateway pings green, and change ticket sign-off! Forcing switchover while Standby is `INIT` or `Bulk Sync` causes a hard total-site wireless outage.',
      'Deterministic Rollback: For HA testing, verify standby booted cleanly back to `STANDBY HOT` before closing. For 6 GHz/WPA3 complaints, maintain a temporary WPA2-compatible 2.4/5 GHz fallback SSID (`CORP-LEGACY`) during client driver upgrades rather than lowering 6 GHz security (which the standard forbids).'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 HA SSO Pre-Flight & Post-Switchover Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Confirm BOTH chassis report ACTIVE + STANDBY HOT and clean RMI/RP status
WLC-9800-HA# show redundancy
WLC-9800-HA# show chassis rmi
WLC-9800-HA# show chassis ha-status active
!   VERIFY BEFORE ANY TEST: Local State = ACTIVE | Peer State = STANDBY HOT

! 2. Inspect HA split-brain / gateway reachability monitor & switchover history
WLC-9800-HA# show redundancy switchover history
WLC-9800-HA# show wireless mobility summary`
      },
      {
        title: 'Wi-Fi 6E (6 GHz) Band, WPA3/PMF & PSC/RNR Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x CLI (Simulated)',
        code: `! 1. Confirm 6 GHz radios are UP, country supports 6 GHz, and PSC channels enabled
WLC-9800-01# show ap dot11 6ghz summary
WLC-9800-01# show ap dot11 6ghz rrm channel | include PSC|Channel

! 2. Check WLAN security satisfies mandatory 6 GHz WPA3 + PMF Required
WLC-9800-01# show wlan id 15 | include Radio Policy|Security|PMF|SAE|OWE|WPA3
!   Expected for 6 GHz: PMF Required + WPA3 (SAE / Enterprise) or OWE`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pre-flight `show chassis rmi` shows Standby RMI gateway `Unreachable` (VLAN misconfigured on secondary switch)—catching a latent split-brain risk *before* switchover! Separately, `show wlan id 15` shows `PMF Optional` / `WPA2-only` blocking 6 GHz advertisement while AP 6 GHz radios sit `UP` with zero clients.',
    comparisonTable: {
      title: 'HA SSO & Wi-Fi 6E Troubleshooting Matrix',
      headers: ['Symptom', 'Domain', 'Root Cause', 'Decisive Check'],
      rows: [
        ['All APs drop during failover test', 'HA SSO', 'Standby not `STANDBY HOT`, or RP/uplink port mismatch', '`show redundancy` + `show chassis rmi`'],
        ['Dual-active / split-brain alert after flap', 'HA SSO', 'RP link lost while both RMIs stay isolated from gateway', 'Dedicated RP fiber + L3 gateway reachability verification'],
        ['Zero clients join 6 GHz radio', 'Wi-Fi 6E', 'WLAN lacks WPA3+PMF Required, or OS/driver lacks 6E', '`show wlan id <x>` + client `netsh wlan show drivers`'],
        ['Clients see 6 GHz slowly or drop on transition', 'Wi-Fi 6E', 'Missing RNR/PSC alignment, or WPA2/WPA3 transition bug', 'Confirm 5 GHz co-located AP broadcasts RNR + update NIC driver']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After deploying Catalyst 9136/CW9166 Wi-Fi 6E APs, Windows 10 laptops with Intel AX210 cards never connect to 6 GHz while new iPhones attach immediately',
        causes: ['Older Windows 10 builds / outdated Intel driver versions (<22.45/22.100+) lack full 6 GHz regulatory enablement or WPA3 Transition handling.', 'Country/regulatory domain disabled for client SKU.'],
        resolution: ['Verify OS build & Wi-Fi driver version (`netsh wlan show drivers`); test Windows 11 + updated NIC driver on the exact same AP before changing WLC config.']
      },
      {
        symptom: 'Planned Catalyst 9800 HA SSO failover takes >4 minutes and reboots half the AP fleet instead of preserving RUN clients',
        causes: ['CAPWAP keepalive/gateway monitor timed out while switch Port-Channel/STP converged on standby chassis uplink.', 'In-flight firmware/config drift left Standby out of `STANDBY HOT`.'],
        resolution: ['Inspect `show redundancy switchover history` and switch port link-up/STP PortFast timings on WLC uplinks; verify `STANDBY HOT` pre-flight before every test.']
      }
    ],
    interviewQA: [
      { q: 'During a healthy Catalyst 9800 HA SSO switchover, which wireless sessions survive and which must restart?', a: 'B1-B2: Already-joined APs and fully connected users stay online; half-finished logins must try again. Senior Detail: APs remain joined and clients in **`RUN` state** survive hitlessly on `STANDBY HOT` SSO switchover. Clients mid-way through `802.1X`, `WebAuth`, or `DHCP` (`IP Learn` / `Authenticating`) are not fully synced and must restart their handshake.', difficulty: 'Senior' },
      { q: 'Why do Wi-Fi 6E (6 GHz) deployments forbid WPA2-PSK and require WPA3/OWE plus PMF Required?', a: 'B1-B2: The Wi-Fi 6E standard mandates modern stronger encryption so legacy insecure protocols cannot enter the clean 6 GHz band. Senior Detail: Removing WEP/TKIP/WPA2-only mandates Protected Management Frames (802.11w), protecting deauth/disassoc management frames against trivial spoofing and enforcing SAE/192-bit/OWE baseline security across all 6 GHz BSSes.', difficulty: 'Senior' },
      { q: 'How do Wi-Fi 6E clients discover 6 GHz APs without burning battery scanning 59+ channels?', a: 'B1-B2: 2.4/5 GHz beacons tell the client which 6 GHz channels exist nearby, and clients focus on special preferred channels. Senior Detail: **Reduced Neighbor Report (RNR)** elements inside 2.4/5 GHz beacons advertise co-located 6 GHz BSSID/channel/operating-class info (**out-of-band discovery**). For in-band scanning, clients probe **Preferred Scanning Channels (PSC)** spaced every 80 MHz (every 4th 20 MHz channel: 5, 21, 37, 53, etc.).', difficulty: 'Principal' },
      { q: 'What is the purpose of the RMI (Redundancy Management Interface) on a Catalyst 9800 HA pair?', a: 'B1-B2: It gives each controller its own health-check IP and stops both boxes from thinking they are Active at once. Senior Detail: If the direct Redundancy Port (RP) fails, both controllers use RMI + default-gateway reachability pings to run dual-active / split-brain detection, ensuring the box that lost network reachability stands down cleanly while still allowing direct SSH/SNMP access to the Standby console.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Pre-Flight HA SSO Checklist & 6 GHz Readiness Audit',
      objectives: ['Validate `STANDBY HOT` & RMI conditions safely', 'Verify 6 GHz WPA3/PMF compliance', 'Distinguish client OS/driver 6E blockers from AP config bugs'],
      steps: [
        'Write a 6-point go/no-go checklist before running `redundancy force-switchover` on a live HA pair.',
        'Given a mixed fleet (Windows 10 AX210, iOS 17, legacy barcode scanners), design a safe SSID band/security split without weakening 6 GHz.',
        'Identify the first 6 Preferred Scanning Channels (PSC) in 6 GHz UNII-5 and explain why RNR reduces roam scan latency.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'Catalyst 9800 Configuration Examples List', url: REFS.c9800CfgEx }
    ]
  });

  addTopic(cisco, CAT, SUB_TS, {
    id: 'wifi-ts-not-wireless-root-cause',
    title: 'When Wi-Fi Is Innocent: Switching Loops, STP TCN, MTU, NAT Pool, Firewall, DNS & App Latency',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build Principal-level blast-radius elimination habits to prove—quickly and objectively with wired vs wireless baselines—when "the Wi-Fi is down" is actually an STP TCN flood, broadcast loop, NAT/SNAT pool exhaustion, firewall drop, DNS outage, or backend application latency.',
    tags: ['Root Cause', 'Wired vs Wireless', 'STP TCN', 'NAT Pool', 'Firewall', 'DNS', 'Latency', 'Incident Command'],
    overview: 'End users call every network slowdown **"the Wi-Fi is bad"** because they have no Ethernet cable plugged in. Principal wireless engineers never jump blindly into RF tuning during an outage bridge: they execute a **2-minute Wired-vs-Wireless Isolation Split** comparing RF KPIs (AP health, Channel Util, retries, client run-state) against a **wired port on the same client VLAN**. If wired users hit identical latency, DNS timeouts, NAT drops, or STP topology churn, Wi-Fi is innocent—hand off clean packet/timestamp evidence to Switching, Firewall, or App teams immediately.',
    keyConcepts: [
      { term: 'The 2-Minute Wired-vs-Wireless Split', detail: 'Plug one laptop directly into a wired access port in the **same subnet/VLAN** (or test from distribution SVI) and run identical gateway ping, DNS, `curl`, and throughput checks. Identical failure = non-wireless root cause; wired clean + wireless degraded = keep digging in RF/CAPWAP/802.1X.' },
      { term: 'Classic Wired Impostors (STP TCN, Loops, NAT, FW)', detail: 'A **Layer-2 switching loop** or flapping user port triggering **STP TCN** flushes switch MAC tables, flooding unicast frames across AP trunks (which crushes half-duplex Wi-Fi airtime!). **NAT/PAT port exhaustion** kills new outbound HTTPS sessions randomly while LAN pings stay green. **DNS latency** feels like "slow page loads despite full bars".' },
      { term: 'Presenting Innocent-Wi-Fi Evidence Diplomatically', detail: 'Never shout "not my problem" on an outage bridge. Present **3 objective facts**: (1) AP/WLC run-state & RF health metrics, (2) identical failing test from wired port in VLAN X, and (3) exact timestamped layer where packets stop (e.g., DNS 5s timeout, TCP SYN no SYN-ACK, HTTP TTFB 8s).' }
    ],
    architectureDetails: [
      'Watch **STP TCN -> Wireless collateral damage**: even though the loop lives on a wired desk switch, MAC table flushing turns unicast traffic into **unknown-unicast flooding** down every AP trunk; Wi-Fi radios struggle under sudden multicast/broadcast flooding far sooner than 1G/10G wired ports—making Wi-Fi *look* like the first victim!',
      'Track **Application TTFB (Time To First Byte) vs Network RTT**: `ping` 12 ms + DNS 15 ms + TCP handshake 14 ms + **HTTP TTFB 6,400 ms** mathematically clears both Wi-Fi and WAN, placing ownership cleanly on the app/database tier.',
      'Precondition & Risk Warning: Never reboot the WLC or trigger mass AP reloads to "reset" a user-reported slowdown before ruling out wired/DNS/NAT/firewall causes—doing so injects a real wireless outage on top of an existing non-wireless incident!',
      'Deterministic Rollback: Diagnostic read-only wired/HTTP/DNS probes carry zero change risk; ensure any temporary span/test switchport created for wired comparison is reverted cleanly afterward.'
    ],
    cliConfigs: [
      {
        title: 'Rapid "Is Wi-Fi Innocent?" Wired/Switch/L3 Diagnostic Commands (Simulated)',
        platform: 'Cisco IOS-XE 17.12.x Switch + Curl Endpoint Timing (Simulated)',
        code: `! 1. Check STP Topology Change (TCN) storm & unknown unicast / broadcast drops
CORE-SW-01# show spanning-tree vlan 120 detail | include Number of topology|from|occurred
CORE-SW-01# show storm-control
CORE-SW-01# show interfaces GigabitEthernet1/0/12 counters errors

! 2. Check NAT / PAT pool exhaustion or firewall drops (on edge router)
EDGE-RTR-01# show ip nat statistics | include Total active|misses|allocated

! 3. Separate DNS vs TCP Connect vs TLS vs App TTFB from BOTH wired & Wi-Fi host!
curl -o /dev/null -s -w "dns=%{time_namelookup}s tcp=%{time_connect}s tls=%{time_appconnect}s ttfb=%{time_starttransfer}s total=%{time_total}s\n" https://app.lab.example/`
      },
      {
        title: 'Sample Incident Bridge Evidence Note (Simulated Output Comparison)',
        platform: 'NOC Bridge Triage Summary (Simulated)',
        code: `Test Target: https://erp.lab.example | VLAN 120 | 10:14 UTC
------------------------------------------------------------------
Metric               | Wi-Fi Client (AP-FL2-03) | Wired Port (Gi2/0/14)
---------------------+--------------------------+----------------------
AP/RF Health         | -51 dBm, Util 22%, Ret 6%| N/A (1G Full, 0 CRC)
Gateway Ping (RTT)   | 4 ms (0% loss)           | 1 ms (0% loss)
DNS Lookup           | 0.018 s                  | 0.015 s
TCP Connect          | 0.022 s                  | 0.019 s
HTTP TTFB (App!)     | 7.840 s  <-- IDENTICAL   | 7.810 s  <-- IDENTICAL
Verdict: Wi-Fi & L2/L3 network INNOCENT -> Escalate to ERP/DB App Team.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Both Wi-Fi (`7.840 s` TTFB, `4 ms` gateway RTT, `6%` retries) and wired VLAN 120 (`7.810 s` TTFB, `1 ms` RTT) reproduce the exact same delay—proving objectively within 2 minutes that wireless RF/CAPWAP is healthy and isolating the incident to the application backend.',
    comparisonTable: {
      title: '"Wi-Fi Is Down" Impostor Root-Cause Playbook',
      headers: ['User Complaint', 'Hidden Non-Wi-Fi Culprit', 'Wired Test Match?', 'Owner Team'],
      rows: [
        ['Sudden spikes & drops across whole building', 'L2 switching loop / STP TCN unknown-unicast flood', 'Yes (CPU/drops on wired too)', 'Campus Switching'],
        ['New tabs fail randomly at noon; old Zoom works', 'NAT/PAT port pool exhaustion on firewall/edge', 'Yes', 'Firewall / Edge Network'],
        ['Long pause before page starts loading, then fast', 'DNS timeout / dead primary resolver fallback', 'Yes (`time_namelookup` ~5s)', 'DNS / Core Services'],
        ['Ping fast, page spins forever, Wi-Fi bars full', 'App DB lock / TLS inspection / MTU blackhole', 'Yes (`ttfb` high or stall)', 'Application / Security']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All 4 floors report "Wi-Fi freezing every 30 seconds" during morning shift startup while zero APs disconnect from WLC',
        causes: ['Single unmanaged desk hub looped two wall jacks, firing continuous STP TCNs and broadcast storms across shared access/distribution switches.'],
        resolution: ['Inspect `show spanning-tree ... detail` for incrementing TCN counts and source port MACs; enable/verify BPDU Guard & Storm Control on access ports.']
      },
      {
        symptom: 'Users on full-signal Wi-Fi report SaaS dashboards hang with blank screens every afternoon',
        causes: ['Firewall NAT pool or ephemeral port exhaustion drops new TCP SYN flows while existing ICMP/RTP sessions stay intact.'],
        resolution: ['Check edge firewall NAT allocation/drop counters and verify wired client on same egress pool fails identically.']
      }
    ],
    interviewQA: [
      { q: 'Why does a wired Ethernet switching loop in one corner cubicle often make Wi-Fi users complain first?', a: 'B1-B2: Flooded garbage traffic swamps the slower shared wireless air long before 1 Gbps wired ports feel it. Senior Detail: Broadcasts and unknown-unicast floods (from STP TCN MAC flushing) transmit over Wi-Fi at low basic/multicast rates with no Layer-2 ACK/block-ack efficiency, consuming huge airtime—so Wi-Fi looks completely dead while wired desktops limp along.', difficulty: 'Senior' },
      { q: 'When a user says "Wi-Fi is terrible," what is the very first objective test you run before touching any WLC or RF setting?', a: 'B1-B2: Run the exact same test from a wired cable in the same VLAN and check if it fails the same way. Senior Detail: Simultaneously verify WLC client/AP RF stats (`RSSI`, `Ch Util`, `Retries`, `Run` state) and run segmented latency timing (`DNS` / `TCP` / `TLS` / `TTFB`) from both wireless and wired endpoints. If wired matches wireless, stop modifying RF immediately.', difficulty: 'Senior' },
      { q: 'How do you prove mathematically using `curl` timing flags that a slow web app is an Application/DB fault rather than Wi-Fi packet loss?', a: 'B1-B2: Show that DNS, connection setup, and encryption finish fast while waiting for the server’s first byte takes seconds. Senior Detail: `time_namelookup` ~15 ms, `time_connect` ~20 ms, `time_appconnect` ~60 ms, and `time_starttransfer` (TTFB) ~7.8 s—reproduced identically on a 1 Gbps wired port—proves transport and RF are healthy while backend processing/DB queries stall.', difficulty: 'Principal' },
      { q: 'Why is rebooting a Catalyst 9800 WLC during an unexplained "slow Wi-Fi" incident almost always an anti-pattern?', a: 'B1-B2: It causes a real outage without finding the real problem, and erases useful logs. Senior Detail: WLC reloads drop pending sessions, overwrite transient RA traces/counters, fail to fix upstream DNS/NAT/STP/App faults, and destroy executive trust during post-mortem reviews. Always preserve evidence and isolate the failing layer first.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Execute a 2-Minute Wired-vs-Wireless Triage Report',
      objectives: ['Use `curl -w` timing stages accurately', 'Correlate STP TCN & NAT counters with wireless complaints', 'Write a diplomatic, evidence-backed escalation handoff'],
      steps: [
        'Run `curl -w` timing against a local lab HTTP endpoint and label DNS, TCP, TLS, and TTFB segments.',
        'Classify 4 simulated outage bridges (`STP TCN`, `NAT Exhaustion`, `DNS Failover`, `App Lock`) from wired vs Wi-Fi metrics.',
        'Draft a 5-line Slack/bridge handoff note proving Wi-Fi innocence without blaming peer teams.'
      ]
    },
    references: [
      { label: 'Catalyst 9800 Troubleshooting Guides List', url: REFS.c9800Tshoot },
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: 802.11, EAPOL & CAPWAP PACKET ANALYSIS (9 Topics)
  // =========================================================================

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-mgmt-beacon-probe-auth',
    title: '802.11 Management Frames: Beacon, Probe Req/Resp, Auth, Assoc & Reassoc Dissection',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Dissect the core IEEE 802.11 Management Frame state machine (`type 0`) in Wireshark—Beacons, Probe Requests/Responses, Open/SAE/FT Authentication, Association, and Reassociation—using modern Wireshark 3.x/4.x display filters while accounting for legacy `wlan_mgt` syntax changes.',
    tags: ['Wireshark', '802.11', 'Management Frames', 'Beacon', 'Probe', 'Association', 'PCAP'],
    overview: 'Before a single IP packet leaves a Wi-Fi client, it exchanges unencrypted (or PMF-protected for certain post-assoc frames) **802.11 Management Frames (`wlan.fc.type == 0`)**. Reading the exact sequence—**Beacon (0x08)**, **Probe Request/Response (0x04/0x05)**, **Authentication (0x0b)**, **Association Request/Response (0x00/0x01)**, and **Reassociation Request/Response (0x02/0x03)**—exposes missing SSIDs, unsupported rates, RSN/AKM mismatches, wrong band/channel replies, and silent probe suppression instantly.',
    keyConcepts: [
      { term: 'Three 802.11 Frame Classes & Subtype Codes', detail: '`wlan.fc.type == 0` = Management, `1` = Control (ACK/RTS/CTS/BlockAck), `2` = Data. Inside Management: `0/1` Assoc Req/Resp, `2/3` Reassoc Req/Resp, `4/5` Probe Req/Resp, `8` Beacon, `10 (0x0a)` Disassoc, `11 (0x0b)` Auth, `12 (0x0c)` Deauth, `13 (0x0d)` Action.' },
      { term: 'Critical Information Elements (IEs) to Inspect', detail: 'Inside Beacons/Probe Responses/Assoc Requests, examine: **SSID (Tag 0)**, **Supported/Extended Rates (Tags 1/50)**, **DS/HT/VHT/HE Capabilities**, **RSN Information (Tag 48 — AKM/Ciphers/PMF flags)**, **QBSS Load (Tag 11 — station count & channel util)**, and **Mobility Domain (Tag 54 — 802.11r)**.' },
      { term: 'Wireshark Version Filter Caveat (`wlan_mgt` vs `wlan`)', detail: 'Modern Wireshark (2.4+ through 4.x) consolidated most legacy `wlan_mgt.*` tagged-parameter fields into **`wlan.*`** (e.g., `wlan.ssid`, `wlan.tag.number`, `wlan.fixed.status_code`). Old blog filters using `wlan_mgt.ssid` may fail syntax checks or highlight red in Wireshark 4.x!' }
    ],
    architectureDetails: [
      'Always capture **off-channel aware**: a single-radio laptop NIC in monitor mode can only hear **one channel at a time**—if a client probes on ch 36 and roams to ch 149, a ch 36 capture silently misses the entire new association! Use multi-channel sniffers or Catalyst 9800 AP Sniffer Mode targeted on the exact active channel.',
      'Check **Probe Request vs Beacon Rate Matching**: if an AP’s Beacon advertises `12/24 Mbps Mandatory` and a legacy device only supports `1/2/5.5/11 Mbps`, the AP answers or rejects Association with mismatched Basic Rates visible directly inside Tag 1/50.',
      'Precondition & Risk Warning: Monitor-mode / over-the-air packet captures MUST be performed only on authorized corporate lab or site-incident channels under written security approval—do not capture third-party/neighbor networks indiscriminately or distribute unredacted pcaps containing sensitive identifiers.',
      'Deterministic Rollback: When placing an AP into Cisco Sniffer Mode temporarily for a capture, record its prior AP mode (`Local` / `FlexConnect`) and restore immediately after collecting the trace—Sniffer Mode **stops serving all client Wi-Fi traffic** on that AP radio!'
    ],
    cliConfigs: [
      {
        title: 'Simulated 802.11 Connection Management Sequence (Synthetic Lab Trace)',
        platform: 'Wireshark 4.x Dissection Summary (Simulated — Device tested: 0)',
        code: `No.  Time      Src MAC            Dst MAC            Subtype       Key IE / Status (SIMULATED)
---  --------  -----------------  -----------------  ------------  ----------------------------------------
101  0.000000  00:53:aa:01:01:01  ff:ff:ff:ff:ff:ff  Beacon (0x08) SSID="CORP-LAB", Ch 36, RSN=WPA3-ENT, QBSS=18%
104  0.041200  00:53:cc:09:99:11  ff:ff:ff:ff:ff:ff  Probe Req(04) Wildcard / SSID="CORP-LAB", Rates=6..54M
105  0.041650  00:53:aa:01:01:01  00:53:cc:09:99:11  Probe Rsp(05) SSID="CORP-LAB", Ch 36, RNR=Ch 5 (6 GHz)
112  0.068100  00:53:cc:09:99:11  00:53:aa:01:01:01  Auth (0x0b)   Algo=Open(0), Seq=1, Status=0 (Successful)
113  0.068800  00:53:aa:01:01:01  00:53:cc:09:99:11  Auth (0x0b)   Algo=Open(0), Seq=2, Status=0 (Successful)
114  0.070200  00:53:cc:09:99:11  00:53:aa:01:01:01  Assoc Req(00) SSID="CORP-LAB", AKM=802.1X-SHA256, PMF=Cap+Req
115  0.071500  00:53:aa:01:01:01  00:53:cc:09:99:11  Assoc Rsp(01) AID=14, Status=0 (Successful)`
      },
      {
        title: 'Modern Wireshark 4.x Display Filters for Management Frames (Verified Syntax)',
        platform: 'Wireshark 4.x Display Filter Syntax (Simulated Lab)',
        code: `# Show all management frames for one client MAC EXCEPT noisy Beacons
wlan.addr == 00:53:cc:09:99:11 && wlan.fc.type == 0 && wlan.fc.type_subtype != 0x08

# Isolate only Association, Reassociation, and Auth handshake frames
wlan.fc.type_subtype in {0x00, 0x01, 0x02, 0x03, 0x0b}

# Inspect Beacons carrying SSID "CORP-LAB" and check RSN/QBSS tags
wlan.fc.type_subtype == 0x08 && wlan.ssid == "CORP-LAB"

# Note: In legacy Wireshark (<2.4) old docs wrote wlan_mgt.ssid — use wlan.ssid in 4.x!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Filtering out Beacons (`!= 0x08`) cleanly isolates the 6-frame Probe -> Auth (Open Seq 1/2) -> Assoc Req/Resp sequence and confirms `Status=0`, `AID=14`, matching `AKM=802.1X-SHA256`, and `PMF` flags in the synthetic trace.',
    comparisonTable: {
      title: 'Core 802.11 Management Frame Subtypes (`wlan.fc.type == 0`)',
      headers: ['Subtype (Hex/Dec)', 'Frame Name', 'Direction', 'Primary Diagnostic Clue'],
      rows: [
        ['`0x00` / `0`', 'Association Request', 'STA -> AP', 'Client capabilities, supported rates, AKM/PMF asked'],
        ['`0x01` / `1`', 'Association Response', 'AP -> STA', '`Status Code` (`0`=OK, `17`=Full) + assigned `AID`'],
        ['`0x02`/`0x03` / `2`/`3`', 'Reassoc Req / Resp', 'STA <-> AP', 'Carries `Current AP` BSSID during roaming + FT/PMKID IEs'],
        ['`0x04`/`0x05` / `4`/`5`', 'Probe Req / Resp', 'STA <-> AP', 'Confirms client hears SSID; detects AP probe suppression'],
        ['`0x08` / `8`', 'Beacon', 'AP -> Broadcast', 'SSID, BSSID, Ch, Basic Rates, QBSS Load, RSN, RNR (6 GHz)'],
        ['`0x0b` / `11`', 'Authentication', 'STA <-> AP', 'Algo `0`=Open, `2`=FT (11r), `3`=SAE (WPA3)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A technician captures on Wireshark and sees zero `Assoc Req` frames from a failing client even though it keeps retrying connection',
        causes: ['Sniffer radio parked on the wrong channel (e.g., ch 36 while client associates on ch 149 or 6 GHz ch 5).', 'Capture NIC not actually in Monitor Mode (`802.11` headers appear rewritten as fake `Ethernet II`).'],
        resolution: ['Confirm AP operating channel via WLC `show ap dot11 5ghz summary` and match sniffer channel.', 'Verify Wireshark shows `IEEE 802.11` + `Radiotap` layers rather than `Ethernet II`.']
      },
      {
        symptom: 'Client sends `Probe Request` repeatedly to a visible SSID, receives `Probe Response`, yet never sends `Auth` or `Assoc`',
        causes: ['Client driver rejects mismatch in AP advertised RSN/AKM/PMF or missing required basic data rates inside `Probe Response`.'],
        resolution: ['Compare `RSN Information (Tag 48)` and `Supported Rates (Tag 1/50)` in the AP `Probe Response` against client NIC/OS capability requirements.']
      }
    ],
    interviewQA: [
      { q: 'Why does a standard 802.11 `Authentication` frame show `Algorithm: Open System (0)` even on a WPA2-Enterprise/802.1X corporate network?', a: 'B1-B2: Legacy Open System Auth is just a quick "hello" placeholder; real WPA2/802.1X security happens right after Association. Senior Detail: For WPA2-PSK/Enterprise, 802.11 Open Auth (Seq 1/2) simply satisfies the legacy state machine before Assoc/Reassoc; actual cryptographic authentication occurs afterward via EAP/802.1X + 4-Way Handshake. By contrast, **802.11r FT** uses `Algo 2` and **WPA3-SAE** uses `Algo 3` (Dragonfly commit/confirm).', difficulty: 'Senior' },
      { q: 'What crucial difference distinguishes an `Association Request` from a `Reassociation Request` in Wireshark?', a: 'B1-B2: A Reassociation Request is used when roaming and includes the MAC address of the previous AP. Senior Detail: Frame subtype `0x02` adds the 6-byte **`Current AP Address`** field so the new AP knows which old AP/controller context to pull or notify during an ESS roam (and carries Mobility Domain/FT elements for 802.11r).', difficulty: 'Senior' },
      { q: 'Why do older online Wireshark filters using `wlan_mgt.tag.number` break in Wireshark 4.x?', a: 'B1-B2: Wireshark renamed those fields under `wlan.` in newer releases. Senior Detail: Starting in Wireshark 2.4+, `wlan_mgt` tagged-parameter fields were refactored under `wlan.*` (e.g., `wlan.ssid`, `wlan.tag.number`, `wlan.rsn.*`) to simplify filtering across management frames. Always verify filter bars turn green in your installed Wireshark version.', difficulty: 'Senior' },
      { q: 'If a single-radio capture shows Beacons and Probe Responses cleanly as `Ethernet II` instead of `802.11`, what went wrong?', a: 'B1-B2: The capture adapter was in normal managed mode instead of monitor mode. Senior Detail: Without Monitor Mode (RFMON) + Radiotap link-layer encapsulation, the OS Wi-Fi driver strips 802.11 management/control frames and presents synthesized Ethernet II frames—making Beacon/Auth/Retry analysis completely impossible.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Read a Simulated 6-Frame 802.11 Onboarding Sequence',
      objectives: ['Filter management subtypes cleanly in Wireshark 4.x', 'Identify Open vs FT vs SAE auth algorithms', 'Recognize missing monitor-mode captures immediately'],
      steps: [
        'Write a Wireshark 4.x display filter isolating only `Probe Resp`, `Auth`, and `Assoc Resp` for synthetic MAC `00:53:cc:09:99:11`.',
        'Explain which IE tag inside a 5 GHz Beacon tells a Wi-Fi 6E laptop to check 6 GHz channel 5.',
        'Confirm the operational warning before switching a live ceiling AP into Cisco Sniffer Mode.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan },
      { label: 'Wireshark Display Filter Reference: wlan_mgt (Legacy Note)', url: REFS.wsWlanMgt },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-eapol-4way-handshake',
    title: 'EAPOL 4-Way Handshake (M1–M4): ANonce, SNonce, MIC, Replay Counter & Decryption Traps',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Dissect the IEEE 802.11i / WPA2 / WPA3 EAPOL-Key 4-Way Handshake frame-by-frame—ANonce, SNonce, Key MIC, Replay Counter, GTK, and exact Wireshark decryption prerequisites—including why missing M1 or stale M4 invalidates pcap decryption.',
    tags: ['EAPOL', '4-Way Handshake', 'MIC', 'ANonce', 'SNonce', 'Wireshark', 'Decryption', 'PMK', 'PTK'],
    overview: 'After 802.1X EAP succeeds (or a PSK/SAE PMK is established), the **EAPOL-Key 4-Way Handshake** proves both AP and client possess the **PMK** *without ever sending it over the air*, derives the fresh **PTK** (Pairwise Transient Key), and installs the **GTK** (Group Temporal Key) for broadcast/multicast traffic. In Wireshark (`eapol`), missing or repeated messages pinpoint wrong passwords, RF drops, replay-counter corruption, or clock/driver bugs immediately.',
    keyConcepts: [
      { term: 'M1–M4 Exact Roles & Cryptographic Fields', detail: '**M1 (AP -> STA)**: `ANonce` + Replay Counter `N` (Unencrypted, no MIC). **M2 (STA -> AP)**: `SNonce` + `RSN IE` + **`MIC`** + Replay `N`. **M3 (AP -> STA)**: `ANonce` + `RSN IE` + encrypted **`GTK`** + **`MIC`** + Replay `N+1`. **M4 (STA -> AP)**: `MIC` + Replay `N+1` (zero Nonce, confirms PTK/GTK install!).' },
      { term: 'Wrong PSK vs RF Drop Signature', detail: 'In a **wrong PSK** failure, M1 arrives, client replies with M2 (signed with wrong derived PTK -> bad MIC), so the AP **never sends M3**, retransmits M1 ~3–4 times, and tears down with **Reason 15 (4-Way Handshake Timeout)**. In an **RF drop**, M2/M3/M4 retry visibly in Radiotap with `wlan.fc.retry == 1` or vanish mid-air!' },
      { term: 'Wireshark Decryption Prerequisites & Traps', detail: 'To decrypt WPA2-PSK data frames in Wireshark, you MUST capture **all 4 (minimum M1–M2/M3) frames of the exact session** AND supply `wpa-pwd` (`<passphrase>:<SSID>`). Decryption fails silently if you missed M1 (`ANonce`), lack the exact case-sensitive SSID, or capture **WPA3-SAE / 802.1X Enterprise** without the per-session PMK/keylog!' }
    ],
    architectureDetails: [
      'Check **Replay Counter monotonically incrementing**: M1 & M2 share Replay Counter `R`; M3 & M4 share `R+1`. Out-of-order M1 retransmissions over high-retry air cause clients to discard mismatched replay counters and loop until Reason 15 timeout.',
      'Check **M2 RSN IE vs Assoc Req RSN IE**: the AP verifies bit-for-bit equality to block downgrade attacks. Any mismatch triggers immediate teardown with **Reason 17 (`IE_IN_4WAY_DIFFERS`)**.',
      'Precondition & Risk Warning: NEVER paste production corporate Wi-Fi PSKs or RADIUS secrets into public/online pcap analyzers or unencrypted tickets! Perform all decryption offline on authorized isolated workstations using redacted lab captures only.',
      'Deterministic Rollback: Diagnostic Wireshark preference changes (`Edit -> Preferences -> Protocols -> IEEE 802.11 -> Decryption keys`) are local-only; remove temporary PSK entries from Wireshark profile preferences immediately after closing the case.'
    ],
    cliConfigs: [
      {
        title: 'Simulated EAPOL 4-Way Handshake M1–M4 Trace (Synthetic Lab Capture)',
        platform: 'Wireshark 4.x `eapol` Dissection (Simulated — Device tested: 0)',
        code: `No.  Time      Direction       Protocol   Replay  Nonce / Key Data              MIC Flag  (SIMULATED)
---  --------  --------------  ---------  ------  ----------------------------  --------  -----------
201  0.112000  AP -> Client    EAPOL M1   1       ANonce=a1b2c3... (32 B)       MIC=0     Install=0
202  0.114500  Client -> AP    EAPOL M2   1       SNonce=9f8e7d... + RSN IE     MIC=1     Secure=0
203  0.117200  AP -> Client    EAPOL M3   2       ANonce + RSN IE + Enc(GTK)    MIC=1     Install=1, Secure=1
204  0.119000  Client -> AP    EAPOL M4   2       (Empty Key Data)              MIC=1     Secure=1

# Wrong PSK Failure Signature (Simulated):
210  0.200000  AP -> Client    EAPOL M1   1       ANonce=d4e5f6...              MIC=0
211  0.202100  Client -> AP    EAPOL M2   1       SNonce=443322...              MIC=1 (BAD MIC on AP!)
212  1.202400  AP -> Client    EAPOL M1   2       (Retransmitted M1, NO M3 sent!)
...  (after timeout) -> Deauth (Reason Code 15: 4-Way Handshake Timeout)`
      },
      {
        title: 'Wireshark 4.x Display Filters for EAPOL & 802.1X Handshakes',
        platform: 'Wireshark 4.x Display Filter Syntax (Simulated Lab)',
        code: `# Show EAPOL 4-Way Handshake + EAP frames (802.1X)
eapol || eap

# Isolate ONLY EAPOL Key frames (M1–M4)
eapol.type == 3

# Filter by specific client MAC + EAPOL + Deauth/Disassoc teardown
wlan.addr == 00:53:cc:09:99:11 && (eapol || wlan.fc.type_subtype in {0x0a, 0x0c})

# Note: Supplying WPA2-PSK in Preferences decrypts ONLY if M1–M4 of that client session were captured!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Normal trace displays `M1 (R=1, MIC=0)` -> `M2 (R=1, MIC=1)` -> `M3 (R=2, MIC=1, Install=1)` -> `M4 (R=2, MIC=1, Secure=1)`. Fault trace shows repeated `M1 -> M2` with zero `M3` followed by `Deauth Reason 15`, pinpointing PSK/MIC mismatch.',
    comparisonTable: {
      title: 'EAPOL 4-Way Handshake Quick Reference (WPA2/WPA3)',
      headers: ['Message', 'Direction', 'Key Nonce', 'MIC Set?', 'Notable Field / Trap'],
      rows: [
        ['**M1**', 'AP -> STA', '`ANonce`', 'No', 'If missing from pcap, Wireshark cannot derive PTK!'],
        ['**M2**', 'STA -> AP', '`SNonce`', 'Yes', 'Bad PSK fails AP MIC validation here -> no M3 sent'],
        ['**M3**', 'AP -> STA', '`ANonce`', 'Yes', 'Delivers encrypted `GTK` (+ `IGTK` if PMF enabled)'],
        ['**M4**', 'STA -> AP', 'None', 'Yes', 'Confirms PTK/GTK installation; `Secure=1`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'User enters passphrase and Wi-Fi loops "Connecting..." then fails; Wireshark shows M1 and M2 repeatedly with zero M3',
        causes: ['Wrong PSK typed on client (bad MIC computed in M2).', 'AP/WLC bug or hardware offload corrupting MIC calculation.'],
        resolution: ['Verify exact PSK on test device first; inspect `Replay Counter` increments and `RSN IE` parity between Assoc Req and M2.']
      },
      {
        symptom: 'Engineer entered correct `passphrase:SSID` in Wireshark yet all captured data frames stay encrypted (`Data` instead of `IPv4`/`TCP`)',
        causes: ['Capture missed `M1` (`ANonce`) or `M2` (`SNonce`) because capture started after client joined.', 'Network uses **WPA3-SAE** or **802.1X Enterprise** (which derives dynamic PMK per session—PSK alone cannot decrypt!).'],
        resolution: ['Toggle Wi-Fi off/on on the authorized test device while capturing to grab fresh M1–M4; for Enterprise 802.1X or SAE, note that per-session PMK extraction or wired/controller-side decrypted span is required.']
      }
    ],
    interviewQA: [
      { q: 'Why do you see M1 -> M2 -> M1 -> M2 -> Deauth (Reason 15) in Wireshark when someone enters the wrong Wi-Fi password?', a: 'B1-B2: The AP never accepts M2 because the password check (MIC) fails, so it keeps retrying M1 until it gives up. Senior Detail: The client never sends the PSK—it derives PTK using its wrong PSK and signs M2 with a bad MIC. The AP rejects M2 silently (no M3 emitted), retransmits M1 until retry exhaustion, and terminates the session with **Reason Code 15 (4-Way Handshake Timeout)**.', difficulty: 'Senior' },
      { q: 'Which message in the EAPOL 4-Way Handshake delivers the Group Temporal Key (GTK), and why is it encrypted?', a: 'B1-B2: Message 3 sends the group key, protected by the new pairwise session key. Senior Detail: **M3 (AP -> STA)** carries the encrypted **GTK** (and **IGTK** for broadcast/multicast management frame protection when 802.11w/PMF is enabled) inside Key Data encrypted with the **KEK** portion of the newly derived **PTK**.', difficulty: 'Senior' },
      { q: 'Even with the exact right WPA2-PSK entered into Wireshark, why might captured frames still refuse to decrypt?', a: 'B1-B2: Because you missed the start of the handshake, misspelled the SSID, or captured a newer protocol like WPA3/802.1X. Senior Detail: Wireshark needs `(PSK + exact SSID)` -> `PMK` + captured `(ANonce, SNonce, AP MAC, STA MAC)` from M1–M4 of the *same* session to compute the PTK. Missing M1/M2, case-mismatched SSID, or using **802.1X / WPA3-SAE** prevents passive PSK decryption.', difficulty: 'Principal' },
      { q: 'What triggers `Reason Code 17` right after M2 in the 4-Way Handshake?', a: 'B1-B2: The security settings the client sent in M2 did not match what it sent earlier when associating. Senior Detail: IEEE 802.11 Reason Code 17 (`IE_IN_4WAY_DIFFERS`) fires when the RSN/WPA Information Element inside M2 (or M3) differs from the Beacon, Probe Response, or (Re)Association Request—designed to prevent security downgrade / man-in-the-middle tampering.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Dissect M1–M4 & Diagnose Wrong-PSK vs RF-Loss Handshakes',
      objectives: ['Differentiate M1–M4 MIC/Replay/GTK roles', 'Explain passive Wireshark decryption requirements', 'Spot Reason 15 vs Reason 17 triggers'],
      steps: [
        'Trace Replay Counter values `1 -> 1 -> 2 -> 2` across M1–M4 and explain what happens when M2 is lost on high-retry air.',
        'Compare a wrong-PSK `M1/M2/M1/M2` pattern against an RF-dropped `M1/M2/M3/M3(retry)` pattern.',
        'Verify privacy hygiene rule: never upload real corporate PSKs or unredacted pcaps to third-party web tools.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: eapol', url: REFS.wsEapol },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-reason-status-codes',
    title: 'Decoding IEEE 802.11 Reason & Status Codes (1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Eliminate guesswork from Deauth, Disassoc, Auth, and Association rejections by accurately distinguishing **Reason Codes** (teardown frames) from **Status Codes** (request denials) for codes `1, 2, 3, 4, 7, 8, 15, 17, 34, 47, and 53` per IEEE 802.11.',
    tags: ['802.11', 'Reason Codes', 'Status Codes', 'Deauth', 'Disassoc', 'Wireshark', 'Troubleshooting'],
    overview: 'One of the most costly interview and troubleshooting errors is **confusing 802.11 Reason Codes with Status Codes**: code **17** means two completely different things depending on whether it sits in a **Deauth/Disassoc** (`wlan.fixed.reason_code`) versus an **Association Response** (`wlan.fixed.status_code`)! Similarly, code **53** in a Reassociation Response (`Status 53 = INVALID_PMKID`) exposes a roaming key-cache defect—completely different from Reason 53 in 802.11s mesh.',
    keyConcepts: [
      { term: 'Reason Code vs Status Code (Frame Context Rule)', detail: '**Reason Codes** (`wlan.fixed.reason_code`) explain *why an existing relationship ended* inside **Deauthentication (`0x0c`)** or **Disassociation (`0x0a`)** frames. **Status Codes** (`wlan.fixed.status_code`) explain *whether a request succeeded or failed* inside **Authentication (`0x0b`)** or **(Re)Association Response (`0x01`/`0x03`)** frames.' },
      { term: 'Top Incident Codes (Direction Matters!)', detail: 'Who *sent* the frame matters as much as the code: **Reason 3 or 8** *from the client* = normal client leave/roam/sleep. **Reason 3 or 8** *flooded repeatedly from spoofed AP MAC* = suspicious deauth attack! **Reason 34** = excessive unACKed frames (bad RF/interference).' },
      { term: 'Dual-Meaning Trap: Codes 17, 47 & 53', detail: 'Always read the frame subtype FIRST: **Reason 17** (`IE_IN_4WAY_DIFFERS`) vs **Status 17** (`AP_UNABLE_TO_HANDLE_NEW_STA` / max AID!). **Reason 47** (QoS/DLS teardown/external service) vs **Status 47** (`TS_NOT_CREATED`). **Status 53** (`INVALID_PMKID` roaming fail) vs **Reason 53** (`MESH_PEERING_CANCELLED`).' }
    ],
    architectureDetails: [
      'Always log **three tuple fields** on every disconnect event in tickets: `(Frame Subtype, Direction Src->Dst, Exact Code + Decimal/Hex)`. Quoting "error 17" without specifying Reason vs Status sends peer engineers down the wrong troubleshooting rabbit hole.',
      'Correlate Wireshark reason codes with Catalyst 9800 `show wireless stats client delete reasons` — note that Cisco maps standard IEEE 802.11 codes *plus* internal WLC delete reasons (e.g., idle timeout, admin reset, mobility handoff).',
      'Precondition & Risk Warning: Do NOT treat isolated `Reason 3` / `Reason 8` client frames as security attacks or enable aggressive WIPS auto-containment on healthy roaming users! Always establish baseline frequency and check `Src MAC` + `Radiotap RSSI` anomalies.',
      'Deterministic Rollback: Purely read-only packet/log triage carries zero production risk; archive decoded summary tables with synthetic/redacted MACs if documenting post-incident reviews.'
    ],
    cliConfigs: [
      {
        title: 'Simulated Reason / Status Code Snippets (Synthetic Lab Trace)',
        platform: 'Wireshark 4.x Dissection Summary (Simulated — Device tested: 0)',
        code: `No.  Subtype        Direction         Code Type  Value  Decoded Meaning (IEEE 802.11 — SIMULATED)
---  -------------  ----------------  ---------  -----  --------------------------------------------------
301  Deauth (0x0c)  Client -> AP      Reason     3      DEAUTH_LEAVING (normal client disconnect/roam)
305  Disassoc(0x0a) AP -> Client      Reason     4      DISASSOC_DUE_TO_INACTIVITY (sleep/idle timeout)
309  Deauth (0x0c)  AP -> Client      Reason     7      CLASS3_FRAME_FROM_NONASSOC_STA (state desync!)
312  Deauth (0x0c)  AP -> Client      Reason     15     4WAY_HANDSHAKE_TIMEOUT (wrong PSK or RF drop)
318  Assoc Rsp(01)  AP -> Client      Status     17     AP_UNABLE_TO_HANDLE_NEW_STA (client cap / AID full)
324  Disassoc(0x0a) AP -> Client      Reason     34     DISASSOC_LOW_ACK (excessive missing ACKs / bad RF)
330  ReassocRsp(03) AP -> Client      Status     53     INVALID_PMKID (stale/missing roaming PMKID cache!)`
      },
      {
        title: 'Wireshark 4.x Display Filters for Reason & Status Code Triage',
        platform: 'Wireshark 4.x Display Filter Syntax (Simulated Lab)',
        code: `# Show ALL Deauth/Disassoc frames with non-zero Reason Codes
wlan.fc.type_subtype in {0x0a, 0x0c} && wlan.fixed.reason_code != 0

# Isolate specific high-value Reason Codes (15, 17, 34)
wlan.fixed.reason_code in {15, 17, 34}

# Show ALL failed Auth / Assoc / Reassoc responses (Status Code != 0)
wlan.fc.type_subtype in {0x01, 0x03, 0x0b} && wlan.fixed.status_code != 0

# Catch roaming PMKID failures (Status 53) or AP capacity denials (Status 17)
wlan.fixed.status_code in {17, 47, 53}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Filtering `wlan.fixed.status_code != 0` separates `Status 17` (capacity full) and `Status 53` (roaming PMKID miss) cleanly from `Reason 15` (4-way timeout) and `Reason 34` (low ACK RF drop)—preventing misdiagnosis across teams.',
    comparisonTable: {
      title: 'Accurate IEEE 802.11 Reference: Codes 1, 2, 3, 4, 7, 8, 15, 17, 34, 47, 53',
      headers: ['Code', 'If Reason Code (Deauth/Disassoc)', 'If Status Code (Auth/Assoc/Reassoc Resp)', 'Primary Action'],
      rows: [
        ['**1**', 'Unspecified reason', 'Unspecified failure', 'Check adjacent WLC/ISE/client logs'],
        ['**2**', 'Previous authentication no longer valid', 'Auth/Reassoc context expired / invalid', 'Check roaming sync, PMF, or spoofed auth'],
        ['**3**', 'Deauth — sending STA is leaving IBSS/ESS', '(Usually Reason context)', 'Normal if Client->AP; check flood if spoofed'],
        ['**4**', 'Disassociated due to inactivity', '(Usually Reason context)', 'Check client sleep, DTIM, & idle-timeout'],
        ['**7**', 'Class 3 (data) frame from non-associated STA', '(Usually Reason context)', 'Client missed roam/deauth or AP rebooted'],
        ['**8**', 'Disassoc — sending STA is leaving BSS', '(Usually Reason context)', 'Normal roam/leave when sent by Client'],
        ['**15**', '4-Way Handshake timeout', 'Auth challenge failure (WEP legacy)', 'Check PSK/MIC (M1/M2 loop) or RF drop'],
        ['**17**', 'IE in 4-Way differs from Assoc/Beacon', 'AP unable to handle additional STAs (full!)', 'Check RSN IE (Reason) vs client cap/AID (Status)'],
        ['**34**', 'Disassoc — excessive unACKed frames (LOW_ACK)', 'QoS unspecified (rare)', 'Inspect SNR, retries, interference, hidden node'],
        ['**47**', 'Requested TS/service teardown / external req', '`TS_NOT_CREATED` (WMM/QoS TS not created)', 'Audit WMM Admission Control / call capacity'],
        ['**53**', '`MESH_PEERING_CANCELLED` (802.11s mesh)', '`INVALID_PMKID` (roaming cache mismatch!)', 'Check OKC/11r/PMK sync on roaming (Status 53)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'High-density auditorium suddenly blocks new attendees from joining Wi-Fi while existing attendees remain online',
        causes: ['AP radio reached maximum configured client limit or exhausted Association IDs, returning **`Status Code 17`**.'],
        resolution: ['Verify `wlan.fixed.status_code == 17` in trace and `show ap dot11 5ghz summary` client count per radio; add AP capacity / tune RRM power/cell size / enable 6 GHz offload.']
      },
      {
        symptom: 'Warehouse scanners log bursts of **`Reason Code 7`** (`CLASS3_FRAME_FROM_NONASSOC_STA`) followed by brief disconnects',
        causes: ['AP rebooted, WLC restarted client state, or scanner kept transmitting encrypted data after the AP aged out its association entry (power-save / idle timer).'],
        resolution: ['Check AP uptime (`show ap uptime`) and Policy Profile `idle-timeout`; correlate with scanner sleep wake cycles.']
      }
    ],
    interviewQA: [
      { q: 'Why is saying "I saw code 17 in the pcap" ambiguous without stating the frame type?', a: 'B1-B2: Because code 17 means something totally different in a disconnect frame versus an association reply. Senior Detail: **Reason Code 17** (Deauth/Disassoc) means **`IE_IN_4WAY_DIFFERS`** (security element mismatch/tampering during 4-way handshake). **Status Code 17** (Association Response) means **`AP_UNABLE_TO_HANDLE_NEW_STA`** (AP client limit or AID exhaustion).', difficulty: 'Principal' },
      { q: 'What is the difference between `Reason Code 3` and `Reason Code 8` in normal enterprise roaming?', a: 'B1-B2: Both usually mean the client is leaving politely—Reason 3 tears down authentication too (ESS leave), while Reason 8 disassociates from one AP BSS. Senior Detail: When sent **Client -> AP**, `Reason 3` (`DEAUTH_LEAVING`) ends Auth+Assoc (turning off Wi-Fi or leaving the network); `Reason 8` (`DISASSOC_STA_HAS_LEFT`) drops Association to the old BSS during normal roaming. Note: direction matters—floods *from* AP MAC indicate possible spoofing or WLC teardown.', difficulty: 'Senior' },
      { q: 'What real-world RF problem triggers **`Reason Code 34` (`DISASSOC_LOW_ACK`)**?', a: 'B1-B2: The client stopped answering packets, usually due to weak signal or heavy interference. Senior Detail: When the AP transmits consecutive unicast frames without receiving 802.11 ACKs (high noise floor, hidden node, out-of-range sticky client, or power asymmetry), the driver/AP hits its retry threshold and sends `Disassoc Reason 34` to clean up the dead link.', difficulty: 'Senior' },
      { q: 'What causes **`Reason Code 7` (`CLASS3_FRAME_FROM_NONASSOC_STA`)** during a wireless capture?', a: 'B1-B2: A device tried to send data before finishing joining, or after the AP forgot about it. Senior Detail: Class 3 frames (data/QoS data) require an active State 3 (Authenticated + Associated) entry. Reason 7 fires when a client wakes from sleep after the AP aged out its entry (`Reason 4`), after a silent AP reboot, or during asymmetric roam race conditions.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Reason vs Status Code Rapid Triage Drill',
      objectives: ['Differentiate `wlan.fixed.reason_code` from `wlan.fixed.status_code`', 'Accurately diagnose all 11 core codes (1–53)', 'Check directionality before calling security incidents'],
      steps: [
        'Write separate Wireshark filters catching `Status 17` vs `Reason 17` without false cross-matches.',
        'Explain why `Status 53` in a `Reassociation Response` immediately directs attention to Mobility/OKC/PMK sync instead of RF power.',
        'Map `Reason 4` -> `Reason 7` sequence observed when a sleeping barcode scanner wakes up past AP `idle-timeout`.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-radiotap-retry-rssi',
    title: 'Radiotap Metadata, RSSI, Data Rate, MCS, Retries (`wlan.fc.retry == 1`) & Capture Limits',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Interpret Wireshark Radiotap headers accurately—signal dBm, noise, channel frequency, PHY data rate, MCS index, spatial streams, and `wlan.fc.retry == 1`—while avoiding classic adapter bias (wrong vantage point, missing ACKs, inaccurate RSSI calibration).',
    tags: ['Radiotap', 'RSSI', 'MCS', 'Retries', 'Wireshark', 'Sniffer Limits', 'PHY'],
    overview: 'Every 802.11 monitor-mode packet begins with a **Radiotap pseudo-header** prepended locally by the **capturing adapter**, NOT transmitted over the air! It reports how *the sniffer* heard the frame: **dBm Antenna Signal**, **Data Rate / MCS / Bandwidth / Guard Interval**, **Channel Frequency**, and the 802.11 MAC **`Retry` flag (`wlan.fc.retry == 1`)**. Misinterpreting Radiotap vantage point (e.g., claiming "-52 dBm means the AP heard the client at -52 dBm") is one of the most frequent analytical mistakes in wireless engineering.',
    keyConcepts: [
      { term: 'Radiotap Is Local Observer Metadata!', detail: 'If your sniffer sits 1 meter from the client and 25 meters from the AP, the sniffer hears the client at `-42 dBm` and the AP at `-78 dBm`—even though the *AP* actually hears the client at `-78 dBm`! **Place your sniffer close to the receiver you are evaluating** (usually near the AP when checking client uplink, or near the client for downlink).' },
      { term: 'Accurate Retry Percentage Caveats', detail: '`wlan.fc.retry == 1` counts frames whose MAC Retry bit is set. Always exclude Control/Beacon frames (or compute retry ratio strictly on unicast Data/Mgmt per direction!). Also beware **capture NICs missing high-MCS/4x4 MIMO/MU-MIMO frames**—a 2x2 sniffer literally cannot decode 3- or 4-stream frames, producing phantom "missing packets"!' },
      { term: 'Wireshark PHY Fields (`radiotap.*` / `wlan_radio.*`)', detail: 'In Wireshark 4.x, check **`radiotap.dbm_antsignal`** (RSSI), **`radiotap.datarate`** (legacy Mbps), **`radiotap.he.*`** / **`radiotap.vht.*`** / **`radiotap.mcs.*`** (802.11ax/ac/n MCS & BW), and **`wlan_radio.data_rate`** / **`wlan_radio.duration`** for computed airtime.' }
    ],
    architectureDetails: [
      'Always record **adapter hardware model + spatial stream count + exact physical position** inside every capture README. A 2x2 USB dongle capturing a 4x4 Catalyst 9136 <-> 3x3 MacBook Pro conversation drops frames above 2 streams *silently*.',
      'Watch **power-asymmetry clues** inside `wlan.fc.retry == 1` splits: high retries **AP -> Client** vs low retries **Client -> AP** often indicates interference near the *client* or AP missing client ACKs; high retries **Client -> AP** indicates AP noise floor, weak client Tx, or hidden node at the AP.',
      'Precondition & Risk Warning: Never calibrate RF coverage guarantees or SLA penalties solely off an uncalibrated USB Wi-Fi dongle’s `radiotap.dbm_antsignal` value—consumer dongles commonly drift +/- 4–8 dB across channels and antenna orientations.',
      'Deterministic Rollback: Purely passive analysis carries zero RF risk; if placing a Catalyst AP in Sniffer Mode as the remote capture sensor, document revert-to-Local/Flex mode command and timestamp.'
    ],
    cliConfigs: [
      {
        title: 'Simulated Radiotap & Retry Directionality Table (Synthetic Lab Trace)',
        platform: 'Wireshark 4.x `radiotap` + `wlan.fc.retry` (Simulated — Device tested: 0)',
        code: `No.  Src -> Dst        Frame          Retry  Sniffer RSSI  PHY / MCS             BW      (SIMULATED)
---  ----------------  -------------  -----  ------------  --------------------  ------  -----------
401  AP -> Client      QoS Data       0      -64 dBm       HE MCS 7 (2x2)        20 MHz  OK
402  Client -> AP      QoS Data       1      -45 dBm*      HE MCS 1 (1x1)        20 MHz  *Near client!
403  Client -> AP      QoS Data       1      -46 dBm*      HE MCS 1 (1x1)        20 MHz  AP not ACKing?
404  AP -> Client      QoS Data       0      -64 dBm       HE MCS 7 (2x2)        20 MHz  Downlink clean
! Note: High sniffer RSSI (-45 dBm) ONLY proves sniffer sat next to client; AP may hear -79 dBm!`
      },
      {
        title: 'Wireshark 4.x Display Filters for Radiotap, MCS & Retries',
        platform: 'Wireshark 4.x Display Filter Syntax (Simulated Lab)',
        code: `# Show all retried frames for a specific client MAC
wlan.addr == 00:53:cc:09:99:11 && wlan.fc.retry == 1

# Isolate ONLY uplink retries (Client -> AP) to check hidden node / weak client Tx
wlan.sa == 00:53:cc:09:99:11 && wlan.fc.type == 2 && wlan.fc.retry == 1

# Filter weak signals heard by sniffer (note observer bias!)
radiotap.dbm_antsignal < -75 && wlan.fc.type == 2

# Filter HE (Wi-Fi 6/6E) frames vs legacy slow rates (<12 Mbps)
radiotap.datarate < 12 && wlan.fc.type == 2`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Splitting retries by direction reveals `Client -> AP` stuck at `HE MCS 1` with heavy `retry == 1` while `AP -> Client` transmits cleanly at `HE MCS 7`—indicating uplink interference or power asymmetry (assuming observer sits near the client; verify near the AP before concluding).',
    comparisonTable: {
      title: 'Common Radiotap & Packet Capture Adapter Limitations',
      headers: ['Trap / Artifact', 'What It Looks Like in Wireshark', 'Why It Happens', 'Correct Mitigation'],
      rows: [
        ['Observer vantage bias', 'Client shows `-42 dBm` yet retries nonstop', 'Sniffer sits next to client, far from AP', 'Capture near the AP (or simultaneously at both ends)'],
        ['Spatial stream blindness', 'Frames "jump" seq numbers; ACKs appear alone', '2x2 sniffer cannot decode 3x3 / 4x4 MIMO frames', 'Match sniffer MIMO capability or use AP Sniffer Mode'],
        ['False missing ACK', 'AP transmits data, zero ACK visible', 'Low-power ACK missed by distant sniffer antenna', 'Verify retry bit on next frame instead of trusting absent ACK'],
        ['Uncalibrated RSSI drift', 'Dongle reads 6 dB lower than Ekahau/AP', 'Driver/hardware offset varies by band & channel', 'Use RSSI trends relatively; avoid claiming absolute specs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wireshark shows AP sending Data frames with **zero 802.11 ACK frames** anywhere in the capture, yet the client download actually finishes at 250 Mbps',
        causes: ['Sniffer missed ACK frames due to antenna null/distance, or Block-ACK aggregation (`802.11n/ac/ax`) replaced per-frame ACKs, or spatial stream mismatch.'],
        resolution: ['Check whether subsequent frames increment sequence numbers with `wlan.fc.retry == 0`—zero retries mathematically proves ACKs succeeded over the air even if your sniffer missed them!']
      },
      {
        symptom: 'Laptop retry ratio shows 52% during a 10-second Wireshark capture even though user throughput feels normal',
        causes: ['Filter included noisy broadcast/probe frames from distant neighboring APs, or included un-filtered background channel noise outside the client BSS.'],
        resolution: ['Scope retry calculation strictly to `wlan.bssid == <target-BSSID>` and unicast `wlan.fc.type == 2`, split by `SA`/`DA` direction.']
      }
    ],
    interviewQA: [
      { q: 'Why does a Radiotap RSSI reading of `-45 dBm` on a client’s packet NOT prove the AP hears the client at `-45 dBm`?', a: 'B1-B2: Radiotap measures the signal reaching your *laptop sniffer*, not the AP. Senior Detail: Radiotap is a pseudo-header prepended locally by the capture adapter. To evaluate how well the AP hears a weak phone uplink, physically position the sniffer next to the AP—or inspect the AP’s own uplink RSSI metric on the Catalyst 9800.', difficulty: 'Senior' },
      { q: 'Why can a 2x2 USB packet-capture adapter make a healthy 4x4 Wi-Fi 6 link look full of missing packets?', a: 'B1-B2: The cheaper adapter simply cannot decode fast multi-stream transmissions. Senior Detail: When a 4x4 AP communicates with a 3x3/4x4 client at 3 or 4 spatial streams (or certain HE OFDMA/MU-MIMO allocations), a 2x2 sniffer fails PHY decode completely—creating apparent sequence-number gaps despite clean communication over the air.', difficulty: 'Principal' },
      { q: 'If Wireshark shows zero ACK packets after an AP sends data, how do you tell whether packets actually failed or your sniffer just missed the ACKs?', a: 'B1-B2: Look at the next packet from the AP—if the sequence number moves on with `Retry = 0`, the ACK really arrived. Senior Detail: Check `wlan.fc.retry` and sequence number progression (plus `BlockAck` frames!). Advancing sequence numbers with `retry == 0` prove the transmitter *did* receive the ACK/BlockAck that the sniffer’s location or antenna missed.', difficulty: 'Principal' },
      { q: 'What is the difference between `radiotap.datarate` and `MCS` in modern Wi-Fi 6/6E captures?', a: 'B1-B2: Data rate is a single Mbps number; MCS describes the coding/modulation recipe used for Wi-Fi 4/5/6 speeds. Senior Detail: Legacy OFDM/DSSS frames report flat `radiotap.datarate`. Modern HT/VHT/HE frames report **MCS index (0–11 in HE)**, **channel width (20/40/80/160 MHz)**, **NSS (spatial streams)**, and **Guard Interval (GI)**—which combine to determine actual PHY rate.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Separate Real Uplink Retries from Sniffer Blind Spots',
      objectives: ['Filter directional unicast retries accurately', 'Account for Radiotap vantage bias', 'Check sequence-number progression before blaming missing ACKs'],
      steps: [
        'Write separate Wireshark filters for AP->STA and STA->AP unicast data retries on synthetic BSS `00:53:aa:01:01:01`.',
        'Document minimum metadata required in every field-capture filename/README (`Channel`, `BW`, `Adapter`, `MIMO`, `Location`).',
        'Explain why raw capture-wide `retry == 1` percentage is misleading in a crowded conference center.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: radiotap', url: REFS.wsRadiotap },
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-roaming-ft-pmkid-trace',
    title: 'Roaming Packet Analysis: Full 802.1X vs 802.11r FT Auth/Reassoc vs PMKID Caching Timelines',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare frame-by-frame roaming timelines in Wireshark—Full 802.1X EAP-TLS fallback, Opportunistic Key Caching / PMKID Reuse, and IEEE 802.11r Fast BSS Transition (Over-the-Air & Over-the-DS)—to pinpoint exactly where roaming milliseconds disappear.',
    tags: ['Roaming', '802.11r', 'FT', 'PMKID', 'OKC', 'Wireshark', 'Timeline', 'PCAP'],
    overview: 'Users report "my call dropped when walking past Room 204," yet the controller graph looks smooth. Measuring exact **delta timestamps (`frame.time_delta_displayed`)** in Wireshark between the **last frame on AP-A** and the **first decrypted/authorized frame on AP-B** distinguishes instantly between **FT 802.11r (~20–50 ms)**, **PMKID/OKC caching (~50–150 ms)**, and **Full 802.1X EAP-TLS fallback (~300–1200+ ms)**—while exposing `Status 53 (INVALID_PMKID)` and `Auth Algo 2` negotiation failures.',
    keyConcepts: [
      { term: 'Three Roaming Cryptographic Signatures', detail: '(1) **Full 802.1X**: Open Auth (`0`) -> Reassoc -> full EAP-Identity / TLS certs / RADIUS -> 4-Way Handshake. (2) **PMKID / OKC Caching**: Open Auth (`0`) -> Reassoc carrying **PMKID** -> skips EAP! -> straight to 4-Way Handshake. (3) **802.11r FT Over-the-Air**: **Auth Algo `2` (FT)** embeds ANonce/SNonce/MIC directly inside Auth/Reassoc -> **zero separate EAPOL 4-Way Handshake!**' },
      { term: 'FT Over-the-Air vs FT Over-the-DS', detail: 'In **Over-the-Air (OTA)**, the client transmits `FT Auth` directly to Target AP-B (`0x0b`, Algo `2`). In **Over-the-DS**, the client sends an **Action frame** (`0x0d`, FT Request) via *current* AP-A across the wired distribution system before jumping to AP-B.' },
      { term: 'Scanning Gap vs Auth Gap', detail: 'Split total roam outage into **Discovery/Scan Gap** (time between leaving AP-A and sending Auth to AP-B—improved by **802.11k/v**) vs **Security/Handoff Gap** (Auth -> Reassoc -> Keys complete—improved by **802.11r/OKC**!).' }
    ],
    architectureDetails: [
      'Always verify **`Current AP` BSSID** and **`Mobility Domain IE (Tag 54)`** inside `Reassociation Request` (`0x02`): mismatched MDID across WLCs/sites breaks FT roaming instantly and forces full EAP fallback.',
      'To capture cross-channel roaming without blind spots, place **two synchronized sniffers** (one on AP-A’s channel, one on AP-B’s channel) with NTP-synced clocks—or test temporarily between two APs on the same test channel in a lab.',
      'Precondition & Risk Warning: Never benchmark roaming using only stationary ping tests; conduct realistic movement with active DSCP EF / RTP or synthetic UDP 20 ms probe stream and measure actual inter-arrival gap.',
      'Deterministic Rollback: Purely passive analysis carries zero production risk; if testing 802.11r/OKC toggles on a lab SSID to compare traces, restore exact original WLAN AKM settings afterward.'
    ],
    cliConfigs: [
      {
        title: 'Simulated Roaming Timeline Comparison: Full 802.1X vs PMKID vs 11r FT (Lab Trace)',
        platform: 'Wireshark 4.x Delta-Time Comparison (Simulated — Device tested: 0)',
        code: `--- TRACE A: Full 802.1X Fallback (~485 ms voice gap! SIMULATED) ---
t=0.000  AP-B <-> STA  Auth (Algo=0 Open) -> Reassoc Req/Rsp (Status=0)
t=0.012  AP-B <-> STA  EAP-Request/Identity -> EAP-TLS ClientHello / ServerHello / Certs (11 pkts)
t=0.460  AP-B <-> STA  EAP-Success
t=0.485  AP-B <-> STA  EAPOL M1..M4 Complete (TOTAL HANDOFF: 485 ms -> audible Teams drop!)

--- TRACE B: PMKID / OKC Cache Hit (~48 ms SIMULATED) ---
t=0.000  AP-B <-> STA  Auth (Algo=0 Open) -> Reassoc Req (PMKID=9a8b...) / Rsp (Status=0)
t=0.011  AP-B <-> STA  EAPOL M1..M4 Complete (Skipped EAP! TOTAL HANDOFF: 48 ms)
! (If PMKID missing on AP-B -> Status 53 INVALID_PMKID -> falls back to Trace A!)

--- TRACE C: 802.11r FT Over-the-Air (~18 ms SIMULATED) ---
t=0.000  AP-B <-> STA  Auth (Algo=2 FT, Seq=1, SNonce+MDIE) / Resp (Seq=2, ANonce+R1KH-ID)
t=0.011  AP-B <-> STA  Reassoc Req (FTIE+MIC) / Reassoc Rsp (Status=0, Encrypted GTK)
! (NO EAP & NO separate EAPOL M1-M4 needed! TOTAL HANDOFF: 18 ms)`
      },
      {
        title: 'Wireshark 4.x Display Filters for Roaming & 802.11r / PMKID Inspection',
        platform: 'Wireshark 4.x Display Filter Syntax (Simulated Lab)',
        code: `# Show roaming Auth, Reassoc, FT Action frames, EAP & EAPOL for one client
wlan.addr == 00:53:cc:09:99:11 && (wlan.fc.type_subtype in {0x02, 0x03, 0x0b, 0x0d} || eapol || eap)

# Isolate ONLY 802.11r Fast Transition Auth frames (Algo == 2)
wlan.fc.type_subtype == 0x0b && wlan.fixed.auth.alg == 2

# Catch rejected FT/PMKID roams (Status 53 = INVALID_PMKID)
wlan.fc.type_subtype == 0x03 && wlan.fixed.status_code == 53

# Inspect Mobility Domain IE (Tag 54) in Beacons / Reassoc
wlan.tag.number == 54`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Trace C completes security handoff in `18 ms` using `Auth Algo=2 (FT)` + `Reassoc` (zero EAPOL M1–M4); Trace B saves ~430 ms by skipping EAP-TLS via PMKID cache; Trace A flags `Status 53` forcing a `485 ms` full EAP-TLS roam that interrupts voice.',
    comparisonTable: {
      title: 'Wi-Fi Roaming Mechanisms Compared in Wireshark',
      headers: ['Method', 'Auth Algorithm', 'EAP Round-Trip?', 'Separate EAPOL M1–M4?', 'Typical Security Handoff*'],
      rows: [
        ['**Full 802.1X**', '`0` (Open)', 'Yes (full TLS/RADIUS)', 'Yes', '~300–1200+ ms (depends on RADIUS RTT)'],
        ['**PMKID / OKC**', '`0` (Open)', 'No (cache hit)', 'Yes', '~40–150 ms'],
        ['**802.11r FT (OTA)**', '`2` (FT)', 'No (PMK-R0/R1)', '**No** (piggybacked!)', '~15–50 ms'],
        ['**802.11r FT (Over-DS)**', 'Action `0x0d` first', 'No', '**No**', '~15–60 ms (varies by AP/DS load)']
      ]
    },
    troubleshooting: [
      {
        symptom: '802.11r is enabled on the WLAN, yet Wireshark still shows `Auth Algo=0 (Open)` followed by full EAP-TLS during roams',
        causes: ['Client OS/driver does not support 802.11r (or adaptive 11r disabled/incompatible).', 'Client sees different Mobility Domain ID (MDID) on AP-B across controller/site boundary.'],
        resolution: ['Inspect `wlan.tag.number == 54` (MDIE) in Beacons on both APs and check `AKM Suite` in `Assoc Req` to confirm client selected FT (`00-0f-ac:3` or `:4`).']
      },
      {
        symptom: 'Roaming works cleanly inside Building A, then drops calls walking through the skybridge into Building B (separate WLC)',
        causes: ['Mobility Group/domain mismatch or unsynchronized PMK-R0/PMK cache between WLC-A and WLC-B triggers `Status 53` or full re-auth.'],
        resolution: ['Verify Catalyst 9800 `show wireless mobility summary` shows both controllers `Up/Up` in same Mobility Group and matching MDID/FT config.']
      }
    ],
    interviewQA: [
      { q: 'In Wireshark, how can you tell within 2 seconds whether a client performed an **802.11r FT** roam versus a **PMKID/OKC** roam?', a: 'B1-B2: An 802.11r FT roam shows `Auth Algorithm 2` and skips the 4-way handshake; PMKID uses `Open Auth (0)` and still runs the 4-way handshake. Senior Detail: Look at `wlan.fixed.auth.alg == 2` and absence of `eapol` M1–M4 after Reassoc—FT carries `ANonce/SNonce/MIC/GTK` directly inside the FT Auth + Reassoc exchange.', difficulty: 'Principal' },
      { q: 'Why does **802.11k** speed up roaming differently than **802.11r**?', a: 'B1-B2: 11k shortens the time spent looking for the next AP; 11r shortens the login once you pick it. Senior Detail: Total roam outage equals `Scan/Discovery Time` + `Auth/Key Exchange Time`. 802.11k Neighbor Reports shrink off-channel active probing latency; 802.11r cuts cryptographic handshake RTT.', difficulty: 'Senior' },
      { q: 'What is the difference between **FT Over-the-Air** and **FT Over-the-DS** in a packet capture?', a: 'B1-B2: Over-the-Air talks straight to the new AP; Over-the-DS sends the request through the old AP first. Senior Detail: OTA sends `Authentication (0x0b, Algo 2)` directly to Target AP-B. Over-the-DS sends an `Action` frame (`0x0d`, FT Request) to Current AP-A, which relays it across the wired distribution system before the client reassociates to AP-B.', difficulty: 'Senior' },
      { q: 'Why do you need synchronized clocks when merging two Wireshark captures from AP-A (ch 36) and AP-B (ch 149)?', a: 'B1-B2: Otherwise the timestamps will not line up and your roam-time math will be wrong. Senior Detail: Even a 100 ms clock skew between two sniffer laptops produces fake negative or inflated roam times when merging pcaps (`mergecap`). Sync both hosts to the same NTP stratum (or use a single dual-radio analyzer) before quoting roam latency numbers.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Annotate a Simulated Roaming Timeline (`Full` vs `OKC` vs `FT`)',
      objectives: ['Measure scan gap vs crypto handoff gap', 'Spot `Auth Algo=2`, `Tag 54 (MDIE)`, and `Status 53`', 'Explain why 11r skips EAPOL M1–M4'],
      steps: [
        'Write display filters separating `FT Over-the-Air` (`0x0b`, Algo `2`), `FT Over-the-DS` (`0x0d`), and `OKC/PMKID` (`0x02` + `eapol`).',
        'Verify how `mergecap` + NTP sync supports multi-channel roam measurements.',
        'Diagnose why changing MDID between two WLCs breaks seamless 802.11r roaming.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan },
      { label: 'Wireshark Display Filter Reference: eapol', url: REFS.wsEapol }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-capwap-ctrl-data-dissect',
    title: 'CAPWAP Packet Dissection: UDP 5246/5247, DTLS Control vs Clear Data & Split-Tunnel Inspection',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Capture and dissect **RFC 5415/5416 CAPWAP** traffic on the wired uplink between AP and Catalyst 9800—separating **DTLS-encrypted Control (UDP 5246)** from **Clear/Encrypted Data (UDP 5247)**, reading encapsulated inner 802.11/IP payloads, and confirming Split-Tunnel/FlexConnect local breakout.',
    tags: ['CAPWAP', 'UDP 5246', 'UDP 5247', 'DTLS', 'Wireshark', 'Split Tunnel', 'EPC'],
    overview: 'When you cannot put a wireless sniffer on-site, **wired packet capture on the AP switchport or Catalyst 9800 Embedded Packet Capture (EPC)** exposes the entire **CAPWAP** fabric. **UDP 5246** carries Discovery + DTLS-encrypted Control messages (Join, Config, Echo Keepalives); **UDP 5247** carries client wireless data frames—**unencrypted on the wire by default** (unless CAPWAP Data DTLS is explicitly licensed & enabled!). Verifying inner IP/DHCP/DNS inside UDP 5247 proves immediately whether traffic actually reached the WLC or broke out locally on FlexConnect.',
    keyConcepts: [
      { term: 'UDP 5246 (Control) vs UDP 5247 (Data)', detail: '**Control (`UDP 5246`)**: Discovery Request/Response travel **clear**, then DTLS 1.2 wraps Join, Image, Config, Stats, and Echo Request/Response. **Data (`UDP 5247`)**: Carries **802.11 frames** (encapsulated with CAPWAP header) between AP and WLC in Central Switching; inner client IP/DNS/DHCP stays readable unless Data DTLS is enabled.' },
      { term: 'Split-MAC / FlexConnect Local Breakout Proof', detail: 'In **FlexConnect Local Switching**, client payload traffic appears as **standard 802.1Q VLAN-tagged Ethernet frames** straight on the AP switchport—*not* wrapped in UDP 5247! Only wireless control/802.1X (if Central Auth) rides CAPWAP.' },
      { term: 'Wireshark `capwap` Decode & Fragmentation Check', detail: 'Use `udp.port in {5246, 5247}` and `capwap`. Inspect outer IP `ip.flags.mf == 1` or `ip.frag_offset > 0` to spot **CAPWAP IPv4 fragmentation**, and check `dtls.alert_message` inside UDP 5246 to spot **cert/cipher handshake aborts**!' }
    ],
    architectureDetails: [
      'Catalyst 9800 **Embedded Packet Capture (EPC)** (`monitor capture`) lets you inspect wired CAPWAP directly on the WLC uplink Port-Channel without standing up a physical SPAN laptop—always apply strict **ACL/duration/buffer caps**!',
      'Watch **inner 802.11 vs outer IP DSCP**: verify QoS remarking preserved outer CAPWAP IP DSCP (`EF 46` for voice) so WAN/core routers prioritize encapsulated RTP properly.',
      'Precondition & Risk Warning: Never enable unbounded EPC captures on a busy 2,000-AP WLC Port-Channel without an ACL filter and packet/duration cap—unfiltered high-rate captures fill memory/CPU or export massive PII-bearing pcaps.',
      'Deterministic Rollback: Stop and clear temporary EPC buffers immediately (`monitor capture CAP1 stop` + `no monitor capture CAP1`), and delete exported pcap files from bootflash after incident closure.'
    ],
    cliConfigs: [
      {
        title: 'Simulated CAPWAP UDP 5246/5247 Dissection (Synthetic Wired Trace)',
        platform: 'Wireshark 4.x `capwap` / `dtls` Summary (Simulated — Device tested: 0)',
        code: `No.  Src IP          Dst IP          Proto/Port   Inner Content / Flag (SIMULATED)
---  --------------  --------------  -----------  -------------------------------------------------------
501  10.20.10.15     192.0.2.10      UDP 5246     CAPWAP-Control: Discovery Request (CLEAR, 148 B)
502  192.0.2.10      10.20.10.15     UDP 5246     CAPWAP-Control: Discovery Response (CLEAR, 224 B)
503  10.20.10.15     192.0.2.10      UDP 5246     DTLSv1.2: Client Hello (Encrypted control begins)
508  192.0.2.10      10.20.10.15     UDP 5246     DTLSv1.2: Alert (Level: Fatal, Bad Certificate!)
520  10.20.10.15     192.0.2.10      UDP 5247     CAPWAP-Data -> 802.11 QoS Data -> IPv4 DHCP Discover!
521  192.0.2.10      10.20.10.15     UDP 5247     CAPWAP-Data -> 802.11 (IP Frag MF=1! Outer MTU >1500)`
      },
      {
        title: 'Scoped Catalyst 9800 EPC Capture & Wireshark CAPWAP Filters (Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.12.x + Wireshark 4.x (Simulated)',
        code: `! Catalyst 9800 scoped EPC strictly for ONE AP IP (10.20.10.15)
ip access-list extended ACL-EPC-AP15
 permit udp host 10.20.10.15 host 192.0.2.10 eq 5246 5247
 permit udp host 192.0.2.10 host 10.20.10.15 eq 5246 5247
!
monitor capture CAP_AP15 interface Port-channel10 both
monitor capture CAP_AP15 access-list ACL-EPC-AP15
monitor capture CAP_AP15 buffer size 10
monitor capture CAP_AP15 start
! ...reproduce issue...
monitor capture CAP_AP15 stop
monitor capture CAP_AP15 export bootflash:cap_ap15.pcap
no monitor capture CAP_AP15

# Wireshark 4.x display filters:
udp.port in {5246, 5247}
capwap.control.message_element.type
dtls.alert_message && udp.port == 5246
udp.port == 5247 && (ip.flags.mf == 1 || ip.frag_offset > 0)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Wired EPC trace exposes `DTLSv1.2 Fatal Alert: Bad Certificate` on UDP `5246` (explaining failed AP join) while UDP `5247` shows clear encapsulated client DHCP Discover alongside outer IP `MF=1` fragmentation flags pointing to WAN MTU overhead.',
    comparisonTable: {
      title: 'CAPWAP Traffic Planes on the Wired Network',
      headers: ['Channel', 'Port', 'Default Encryption', 'What Wireshark Reveals'],
      rows: [
        ['Discovery', 'UDP 5246', 'Clear text', 'AP model, name, WLC Discovery Response, load'],
        ['Control (post-Disc)', 'UDP 5246', '**DTLS 1.2 Encrypted**', 'DTLS handshake, Fatal Alerts, Echo timing only'],
        ['Data (Central Switch)', 'UDP 5247', 'Clear (unless Data DTLS on)', 'Full inner 802.11 / ARP / DHCP / DNS / TCP / DSCP'],
        ['Data (Flex Local Switch)', 'Native VLAN (no 5247)', 'Client 802.11->802.3 clear', 'Standard 802.1Q Ethernet frames on AP switchport']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wired capture on Catalyst 9800 shows UDP 5246 DTLS packets arriving cleanly, yet `Join Response` never happens',
        causes: ['DTLS Fatal Alert inside handshake (`Bad Certificate`, `Certificate Expired`, `Unknown CA`, or unsupported cipher).', 'Oversized DTLS Certificate flight dropped by path MTU before completing reassembly.'],
        resolution: ['Filter `dtls.alert_message && udp.port == 5246` and inspect packet size of the last `ServerHello/Certificate` flight vs link MTU.']
      },
      {
        symptom: 'Wireshark shows `UDP 5247` payloads only as unreadable opaque UDP bytes rather than decoded `802.11 / IPv4`',
        causes: ['CAPWAP **Data Encryption (DTLS)** is enabled for that AP/site, OR Wireshark dissector needs `Decode As -> CAPWAP` on non-standard ports.'],
        resolution: ['Verify `show wireless capwap dtls` state; if clear data, use `Analyze -> Decode As -> UDP 5247 -> CAPWAP-Data`.']
      }
    ],
    interviewQA: [
      { q: 'On a wired uplink between an AP and Catalyst 9800, which traffic is encrypted by default and which traffic travels unencrypted?', a: 'B1-B2: Control messages are encrypted with DTLS, while user data tunnels travel clear by default (unless you turn on data encryption). Senior Detail: After initial clear-text Discovery, **CAPWAP Control (`UDP 5246`)** is always **DTLS-encrypted**. **CAPWAP Data (`UDP 5247`)** is **unencrypted** on the wired underlay by default (preserving DPI/troubleshooting ease and throughput; remember client traffic is already WPA2/3-encrypted over the air, and HTTPS at L7!). Data DTLS requires explicit enablement and licensing/performance validation.', difficulty: 'Principal' },
      { q: 'How can a wired capture on an AP switchport prove in 5 seconds whether a branch WLAN is running FlexConnect Local Switching or Central Switching?', a: 'B1-B2: If client traffic is wrapped inside UDP 5247, it is Central Switching; if it shows up as normal VLAN Ethernet traffic, it is Local Switching. Senior Detail: Central Switching encapsulates 802.11 frames inside outer IP/UDP `5247` toward the WLC WMI. FlexConnect Local Switching strips 802.11 right on the AP and transmits standard 802.1Q Ethernet frames onto the access switch trunk.', difficulty: 'Senior' },
      { q: 'What critical clue does `dtls.alert_message` inside UDP `5246` reveal without needing decryption keys?', a: 'B1-B2: It shows the exact TLS error code why the secure control tunnel failed. Senior Detail: DTLS Alerts emitted during the initial handshake (before encryption completes) are **readable in clear text**—exposing `Certificate Expired`, `Bad Certificate`, `Handshake Failure`, or `Protocol Version` immediately.', difficulty: 'Senior' },
      { q: 'What cleanup step must ALWAYS follow running Embedded Packet Capture (`monitor capture`) on a production Catalyst 9800?', a: 'B1-B2: Stop the capture, remove it from config, and delete the exported pcap file if no longer needed. Senior Detail: Leaving active capture hooks on a high-rate Port-Channel wastes forwarding/CPU cycles and risks bootflash exhaustion or retaining sensitive customer payloads. Always run `stop`, `no monitor capture <name>`, and `delete bootflash:<file>` after secure transfer.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Scoped EPC Plan & CAPWAP Dissection Drill',
      objectives: ['Separate UDP 5246 DTLS control vs UDP 5247 data', 'Catch outer IP fragmentation (`ip.flags.mf == 1`)', 'Verify FlexConnect local breakout vs Central tunnel'],
      steps: [
        'Write an ACL-scoped Catalyst 9800 EPC capture strictly matching synthetic AP `10.20.10.22` and WLC `192.0.2.10`.',
        'Explain why `Client -> AP` inner 802.11 DSCP must map to outer CAPWAP IP DSCP on WAN links.',
        'Include explicit post-capture cleanup commands in your operational runbook.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: capwap', url: REFS.wsCapwap },
      { label: 'RFC 5415 — CAPWAP Protocol Specification', url: REFS.rfc5415 },
      { label: 'RFC 5416 — CAPWAP Protocol Binding for IEEE 802.11', url: REFS.rfc5416 }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-wireshark-filter-cookbook',
    title: 'Production Wireshark Filter Cookbook: Version Caveats & False-Positive Warnings',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Maintain a battle-tested, syntax-verified Wireshark 4.x wireless display-filter cookbook covering onboarding, RF/retries, roaming, EAPOL/RADIUS, DHCP/DNS, CAPWAP, and broadcast noise—explicitly documenting version caveats and false-positive traps.',
    tags: ['Wireshark', 'Display Filters', 'Cookbook', '802.11', 'CAPWAP', 'EAPOL', 'False Positives'],
    overview: 'Under incident-bridge pressure, typing a sloppy Wireshark filter (`wlan.sa` instead of `wlan.addr`, or old `wlan_mgt.*` names that fail silently, or mixing `&&` and `||` without parentheses!) **hides the smoking gun** and wastes 30 critical minutes. This cookbook consolidates verified Wireshark 4.x wireless display filters alongside the exact **operator-precedence, version-rename, and false-positive caveats** Principal engineers rely on.',
    keyConcepts: [
      { term: 'MAC Address Filter Traps (`wlan.addr` vs `sa`/`da`/`ta`/`ra`/`bssid`)', detail: '`wlan.sa`/`wlan.da` match logical **Source/Destination**, whereas `wlan.ta`/`wlan.ra` match immediate radio **Transmitter/Receiver** (different in WDS/mesh/DS frames!). **`wlan.addr`** matches *any* of SA/DA/TA/RA—always check which direction matters before counting retries or drops!' },
      { term: 'Boolean Precedence & `!=` Trap', detail: 'In Wireshark, **`wlan.addr != aa:bb:cc:11:22:33`** evaluates **TRUE** if *any* address in the packet differs from that MAC—so frames *from* that MAC still match because the *destination* differs! Always negate safely: **`!(wlan.addr == aa:bb:cc:11:22:33)`**. Also wrap `||` expressions inside parentheses when combined with `&&`.' },
      { term: 'Capture Filter (BPF) vs Display Filter', detail: 'Capture filters (`ether host ...`, `udp port 5246`) run *before* saving to disk using libpcap BPF syntax; Display filters (`wlan.fc.type_subtype == 0x0c`, `eapol`) run *after* capture using Wireshark dissectors. Never paste Display filter syntax into a Capture filter box!' }
    ],
    architectureDetails: [
      'Use **Coloring Rules & Profile Isolation** (e.g., dedicated `WiFi-Tshoot` Wireshark profile) highlighting Deauth/Disassoc in red, Retries in orange, EAPOL/802.1X in teal, and Beacons in muted gray—cutting visual scan time dramatically.',
      'Check **Decrypt-on-Fly vs Save-Filtered**: saving only displayed packets (`Export Specified Packets`) after applying a narrow filter can accidentally strip **M1 (`ANonce`)** or **Beacon RSN IEs** needed by a colleague! Always keep an untouched raw master copy.',
      'Precondition & Risk Warning: Avoid running `tshark` / Wireshark GUI live captures on under-resourced jump boxes against 10 Gbps SPAN ports without BPF capture filters—ring buffer drops create fake packet-loss graphs that misblame the network!',
      'Deterministic Rollback: Export your `WiFi-Tshoot` profile cleanly; revert any temporary `Decode As` rules when switching between lab captures.'
    ],
    cliConfigs: [
      {
        title: 'Verified Wireshark 4.x Wireless Display Filter Cookbook (Copy-Ready)',
        platform: 'Wireshark 4.x Display Filters (Simulated Lab Verification)',
        code: `# 1. Full client lifecycle (hide noisy Beacons, keep Auth/Assoc/Reassoc/Deauth/EAPOL/DHCP)
wlan.addr == 00:53:cc:09:99:11 && (wlan.fc.type_subtype != 0x08 && (wlan.fc.type == 0 || eapol || eap || bootp || dhcp || dns))

# 2. Correct negation! (AVOID wlan.addr != ... which is a classic false-positive trap!)
!(wlan.addr == 00:53:cc:09:99:11)

# 3. Retried unicast data frames (split cleanly by Transmitter Address = wlan.ta)
wlan.ta == 00:53:cc:09:99:11 && wlan.fc.type == 2 && wlan.fc.retry == 1

# 4. Deauth / Disassoc with Reason Code + failed Auth/Assoc/Reassoc Status Codes
(wlan.fc.type_subtype in {0x0a, 0x0c} && wlan.fixed.reason_code != 0) || (wlan.fc.type_subtype in {0x01, 0x03, 0x0b} && wlan.fixed.status_code != 0)

# 5. Legacy DHCP note: Wireshark 3.0+ uses "dhcp" (older <3.0 used "bootp"!)
dhcp.option.dhcp == 1 || dhcp.option.dhcp == 2 || dhcp.option.dhcp == 5`
      },
      {
        title: 'Headless `tshark` Summary Extraction (No GUI Needed, Simulated Lab)',
        platform: 'tshark 4.x CLI (Simulated Lab Usage)',
        code: `# Extract timestamp, TA, RA, subtype, retry, and Reason/Status CSV from a lab pcap
tshark -r lab_wifi_sim.pcapng -Y "wlan.fc.type == 0 && wlan.fc.type_subtype != 0x08" ^
  -T fields -e frame.time_relative -e wlan.ta -e wlan.ra -e wlan.fc.type_subtype ^
  -e wlan.fixed.reason_code -e wlan.fixed.status_code -E header=y -E separator=,

# Note: Use backslash (\) line continuation on Linux/macOS; caret (^) on Windows CMD`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Applying `!(wlan.addr == ...)` removes every packet touching the host (0 false positives vs raw `!=`), and `dhcp` (Wireshark 3+/4.x) cleanly exposes DHCP Discover/Offer/Ack exchanges without relying on deprecated `bootp` or `wlan_mgt` identifiers.',
    comparisonTable: {
      title: 'Classic Wireshark Filter Version Caveats & False-Positive Traps',
      headers: ['Old / Buggy Filter', 'Failure Mode', 'Verified Wireshark 4.x Replacement'],
      rows: [
        ['`wlan.addr != aa:bb:cc:11:22:33`', 'False positives (matches opposite field!)', '`!(wlan.addr == aa:bb:cc:11:22:33)`'],
        ['`wlan_mgt.ssid == "CORP"`', 'Deprecated (<2.4); may fail in 4.x', '`wlan.ssid == "CORP"`'],
        ['`bootp` (DHCP filter)', 'Legacy (<3.0) rename confusion', '`dhcp` (verify version in autocomplete)'],
        ['`wlan.sa == X && eapol \\|\\| dns`', 'Precedence bug returns ALL DNS!', '`wlan.sa == X && (eapol \\|\\| dns)`'],
        ['Using `wlan.fc.retry == 1` in Capture Filter', 'Rejected syntax error (BPF only!)', 'Apply inside **Display Filter** bar']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Analyst filters `wlan.addr == 00:53:cc:09:99:11 && eapol || wlan.fc.type_subtype == 0x0c` and falsely reports a "mass deauth flood against our laptop"',
        causes: ['Missing parentheses around `||` caused Wireshark to display *every* Deauth frame in the entire building across *all* clients!'],
        resolution: ['Group boolean alternatives explicitly: `wlan.addr == 00:53:cc:09:99:11 && (eapol || wlan.fc.type_subtype == 0x0c)`.']
      },
      {
        symptom: 'Saved filtered pcap sent to Cisco TAC cannot decrypt WPA2 data even though TAC has the lab PSK',
        causes: ['Exporting with a narrow display filter stripped `M1–M4` handshake packets out of the exported file.'],
        resolution: ['Always preserve untouched raw master capture, or explicitly include `(eapol || ...)` frames before exporting slices.']
      }
    ],
    interviewQA: [
      { q: 'Why does **`wlan.addr != 00:53:cc:09:99:11`** still show packets sent by `00:53:cc:09:99:11` in Wireshark?', a: 'B1-B2: Because the destination address in the same packet does *not* equal that MAC, so Wireshark says "true." Senior Detail: Multi-valued fields like `wlan.addr` (matching SA/DA/TA/RA/BSSID) evaluate `!=` as "at least one field is not equal." Use **`!(wlan.addr == 00:53:cc:09:99:11)`** to exclude all packets touching that MAC accurately.', difficulty: 'Principal' },
      { q: 'What is the difference between `wlan.sa` and `wlan.ta` in an 802.11 packet capture?', a: 'B1-B2: `SA` is the original sender of the data; `TA` is the radio antenna transmitting that hop over the air. Senior Detail: On downlink traffic from a wired server through an AP to a laptop, **`SA`** is the server/gateway MAC while **`TA`** is the AP’s BSSID/radio MAC. For measuring RF retries on a specific radio link, filter on **`wlan.ta`**.', difficulty: 'Senior' },
      { q: 'Why should you NEVER paste `wlan.fc.type_subtype == 0x0c` into the Wireshark Capture Filter box?', a: 'B1-B2: Capture filters and Display filters use completely different languages. Senior Detail: Capture filters use libpcap **BPF** syntax (evaluated efficiently before disk write), whereas Display filters use Wireshark’s rich protocol dissectors (`wlan.*`, `eapol`, `dhcp`). Always verify the filter bar turns **green** before capturing/filtering.', difficulty: 'Senior' },
      { q: 'Name two common legacy Wireshark filter renames that trip engineers reading older 802.11 cheat sheets.', a: 'B1-B2: `wlan_mgt.*` became `wlan.*`, and `bootp` became `dhcp`. Senior Detail: Wireshark 2.4+ consolidated `wlan_mgt` tagged parameters into `wlan.*` (e.g., `wlan.ssid`, `wlan.tag.number`), and Wireshark 3.0+ renamed `bootp` to `dhcp`. Older `ssl` filters also transitioned to `tls`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Debug 4 Broken Wireshark Display Filters',
      objectives: ['Catch `!=`, precedence, BPF-vs-display, and legacy rename bugs', 'Export slices safely without losing EAPOL M1–M4', 'Use headless `tshark` CSV summaries'],
      steps: [
        'Rewrite `wlan.addr != 00:53:cc:09:99:11 && wlan_mgt.ssid == "CORP" || bootp` into bug-free Wireshark 4.x syntax.',
        'Explain why filtering strictly on `wlan.sa` drops half of a bidirectional EAPOL handshake.',
        'Build a `tshark` one-liner extracting timestamp, TA, RA, subtype, retry, and Reason/Status codes.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan },
      { label: 'Wireshark Display Filter Reference: capwap', url: REFS.wsCapwap }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-mcast-bcast-airtime',
    title: 'Broadcast & Multicast Airtime Storms: mDNS, ARP, SSDP, Multicast-to-Unicast & DTIM Wakeup',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Quantify and eliminate silent airtime collapse caused by **ARP, mDNS (BonJour), SSDP, NetBIOS, and IPv6 RA storms** transmitted at low mandatory rates after **DTIM beacons**—and evaluate **mDNS Gateway**, **ARP Proxy/Broadcast Filter**, and **Multicast-to-Unicast (DMS)** trade-offs.',
    tags: ['Broadcast', 'Multicast', 'mDNS', 'ARP', 'SSDP', 'DTIM', 'Airtime', 'DMS', 'Wireshark'],
    overview: 'Flat `/20` or `/19` wireless VLANs packed with 1,500 smartphones, Apple TVs, printers, and Windows laptops silently destroy Wi-Fi capacity without raising a single error alert! Every **Layer-2 Broadcast (`ff:ff:ff:ff:ff:ff`)** and **unfiltered Multicast (`01:00:5e:xx` / `33:33:xx`)** must be buffered until every **DTIM Beacon** and transmitted at the **lowest mandatory rate (no ACK, no retry, no MCS high-speed modulation!)**, waking every sleeping mobile radio and consuming massive airtime.',
    keyConcepts: [
      { term: 'Why Broadcast/Multicast Costs 10–50x More Airtime', detail: 'Unicast Wi-Fi transmits at e.g., 144–600+ Mbps with Block-ACKs. Broadcast/Multicast transmits at the **lowest enabled basic/mandatory rate** (e.g., 6 or 12 Mbps—or disaster **1 Mbps** on legacy 2.4 GHz!) with zero retransmissions, multiplying airtime occupancy dramatically.' },
      { term: 'DTIM Wakeup Battery & Sleep Impact', detail: 'APs buffer Broadcast/Multicast frames and release them immediately after every **DTIM beacon** (`TIM` multicast bit = 1). High ARP/mDNS floods force hundreds of battery-powered scanners, phones, and IoT sensors to stay awake continuously—draining batteries and triggering buffer overflows!' },
      { term: 'Multicast-to-Unicast (DMS / VideoStream) Trade-Off', detail: 'Converting low-rate multicast streams into unicast **per client** speeds delivery and adds ACKs for *small* groups (e.g., 5 laptops watching a presentation), **but explodes airtime** if applied blindly to huge SSDP/mDNS storms with 80 clients per AP (1 packet becomes 80 unicast copies!).' }
    ],
    architectureDetails: [
      'Attack the **root sources** in exact priority order: (1) right-size VLANs or enable **Client Isolation / Peer-to-Peer Blocking** on guest/public SSIDs, (2) enable **ARP Proxy / Broadcast Suppression** where supported on Catalyst 9800, (3) replace flat mDNS flooding with **mDNS Gateway** / scoped service policies, and (4) drop unnecessary **NetBIOS/LLMNR/SSDP** across wireless VLANs.',
      'Check **WLC `show wireless stats multicast`** alongside Wireshark broadcast/multicast byte share (`eth.dst[0] & 1` on wired, `wlan.ra[0] & 1` on wireless) to separate true video streams from parasitic mDNS/ARP chatter.',
      'Precondition & Risk Warning: Never blindly drop *all* multicast (`01:00:5e:00:00:00/24`) or IPv6 `ff02::` link-local multicast—blocking IPv6 **Neighbor Discovery (ND/RA)** or DHCP/mDNS needed by Apple AirPlay/Chromecast breaks critical workflows immediately!',
      'Deterministic Rollback: Snapshot Policy Profile `broadcast/multicast` suppression settings and `mdns-sd` policies before toggling; test AirPlay/printing/IPv6 RA on a Canary VLAN before fleet rollout.'
    ],
    cliConfigs: [
      {
        title: 'Simulated Broadcast / Multicast Storm Breakdown (Synthetic Lab Trace)',
        platform: 'Wireshark 4.x Wireless Capture Summary (Simulated — Device tested: 0)',
        code: `Protocol / L2 Group          Pkts/sec   Rate Sent   Receiver MAC         Impact (SIMULATED)
---------------------------  ---------  ----------  -------------------  --------------------------
ARP Request ("Who has...")   145 pps    6 Mbps      ff:ff:ff:ff:ff:ff    Flat /20 L2 broadcast flood
mDNS (UDP 5353, RFC 6762)     62 pps    6 Mbps      01:00:5e:00:00:fb    Apple/printer discovery noise
SSDP (UDP 1900, UPnP)         38 pps    6 Mbps      01:00:5e:ff:ff:fa    Smart TV/Cast chatter
IPv6 RA / NDP (ICMPv6)         8 pps    6 Mbps      33:33:00:00:00:01    REQUIRED for IPv6 (do NOT drop!)
! Note: 253 low-rate group pkts/sec consume substantial shared airtime across every AP on the VLAN!`
      },
      {
        title: 'Wireshark 4.x Filters & Catalyst 9800 Multicast/ARP Checks (Simulated)',
        platform: 'Wireshark 4.x + Cisco Catalyst 9800 IOS-XE 17.12.x (Simulated)',
        code: `# Wireshark 4.x: Isolate all Wireless Broadcast & Multicast Data frames
wlan.fc.type == 2 && wlan.ra[0] & 1 == 1

# Exclude Beacons; pinpoint mDNS, SSDP, NetBIOS, ARP, IPv6 multicast floods
arp || udp.port in {137, 138, 1900, 5353} || ipv6.dst == ff02::/16

# Check DTIM bit / Broadcast-Multicast indicator on Beacons
wlan.fc.type_subtype == 0x08 && wlan.tim.bmapctl.multicast == 1

# Catalyst 9800 audit:
WLC-9800-01# show wireless multicast
WLC-9800-01# show wireless profile policy detailed POL-CORP-CENTRAL | include Multicast|Broadcast|mDNS|ARP`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Filtering `wlan.ra[0] & 1 == 1` exposes `253 pps` of ARP/mDNS/SSDP broadcast/multicast traffic sent at `6 Mbps` mandatory rate after DTIM beacons across a flat `/20` VLAN. Enabling targeted ARP Proxy, mDNS Gateway filtering, and raising mandatory rate (after legacy audit) cuts group airtime dramatically while preserving IPv6 ND/RA.',
    comparisonTable: {
      title: 'Common Wireless Group-Traffic Culprits & Safe Controls',
      headers: ['Traffic Type', 'L2 Dest / Port', 'Required on Wi-Fi?', 'Safe Enterprise Control'],
      rows: [
        ['**ARP Flood**', '`ff:ff:ff:ff:ff:ff`', 'Core IPv4 L2 resolution', 'Smaller L2 domains, ARP Proxy/Broadcast suppression'],
        ['**mDNS (Bonjour)**', '`01:00:5e:00:00:fb` / UDP 5353', 'AirPrint / AirPlay / Cast', 'mDNS Gateway / service-level policy scoping'],
        ['**SSDP / UPnP**', '`01:00:5e:ff:ff:fa` / UDP 1900', 'Usually NOT in corp', 'Drop/filter on corp & guest SSIDs unless app needs it'],
        ['**IPv6 ND / RA**', '`33:33:xx:xx:xx:xx` / ICMPv6', '**YES** (if IPv6 enabled)', 'Never block blindly; use RA Guard against rogues']
      ]
    },
    troubleshooting: [
      {
        symptom: 'High-density university lecture hall shows `Channel Utilization: 68%` even when students report barely any web downloads',
        causes: ['Flat `/19` student VLAN with 2,500 phones broadcasts continuous ARP, mDNS, SSDP, and NetBIOS at low mandatory rates.'],
        resolution: ['Run Wireshark `wlan.ra[0] & 1 == 1` + Statistics -> Protocol Hierarchy to rank exact pps culprits.', 'Segment into smaller VLANs/VLAN groups, enable ARP/Broadcast filtering, and deploy mDNS Gateway instead of flooding.']
      },
      {
        symptom: 'After enabling `Multicast-to-Unicast` globally on an SSDP-noisy guest VLAN, throughput collapsed even further',
        causes: ['Turning 1 multicast SSDP/mDNS packet into 60 separate unicast copies per AP multiplied total frame volume 60x!'],
        resolution: ['Filter/drop parasitic discovery protocols (SSDP/NetBIOS/unscoped mDNS) *first*, and restrict Multicast-to-Unicast strictly to intentional low-count media streams.']
      }
    ],
    interviewQA: [
      { q: 'Why does a single 100-pps ARP broadcast flood hurt Wi-Fi far more than a 100-pps unicast TCP download?', a: 'B1-B2: Broadcasts are sent at the slowest basic speed with no fast Wi-Fi acceleration, eating up way more airtime. Senior Detail: Unicast uses high MCS rates (hundreds of Mbps) plus Block-ACKs. Broadcast/Multicast must transmit at the **lowest mandatory rate** (often 1–6 Mbps) so *every* client can decode it, with zero ACKs and zero rate adaptation—consuming 10–50x more airtime per byte AND waking sleeping radios on every DTIM beacon.', difficulty: 'Principal' },
      { q: 'Why must you NEVER block `ff02::/16` IPv6 link-local multicast blindly when cleaning up a noisy Wi-Fi VLAN?', a: 'B1-B2: Because IPv6 needs those packets to find routers and IP addresses (instead of ARP). Senior Detail: IPv6 replaces IPv4 ARP/broadcast with **Neighbor Solicitation/Advertisement and Router Advertisements** inside `ff02::1` / solicited-node multicast. Blocking `ff02::/16` breaks IPv6 SLAAC/DHCPv6/gateway resolution immediately—use RA Guard and targeted protocol filtering (SSDP/NetBIOS) instead.', difficulty: 'Senior' },
      { q: 'How does **Multicast-to-Unicast** help IPTV on 5 laptops yet *wreck* a conference room with 80 phones spamming SSDP?', a: 'B1-B2: It makes a separate copy for every single device—great for 5 devices, terrible for 80 noisy devices. Senior Detail: Converting multicast to unicast gains higher MCS rates and ACK reliability per client, cutting airtime when receivers are few. On an unfiltered flat VLAN with 80 clients sending mDNS/SSDP, multiplying every packet x80 instantly saturates the AP radio queue.', difficulty: 'Principal' },
      { q: 'What is the purpose of checking `wlan.tim.bmapctl.multicast == 1` inside a Beacon frame?', a: 'B1-B2: It tells sleeping phones "there is broadcast/multicast data buffered—wake up right now to receive it!" Senior Detail: The TIM (Traffic Indication Map) Multicast bit inside a **DTIM Beacon** wakes power-saving clients simultaneously to receive queued group traffic. Persistent `multicast == 1` on every DTIM confirms continuous group-traffic noise draining mobile/scanner batteries.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Airtime Cost Ranking & Safe Broadcast-Suppression Policy',
      objectives: ['Measure wireless group-traffic pps using Wireshark', 'Distinguish parasitic SSDP/mDNS from essential IPv6 ND/RA', 'Prevent Multicast-to-Unicast amplification'],
      steps: [
        'Calculate rough airtime ratio comparing 1,000-byte frame sent at `1 Mbps` vs `144 Mbps` (conceptually illustrating why basic rates matter).',
        'Use `wlan.ra[0] & 1 == 1` + Protocol Hierarchy plan to rank top 3 noisy protocols on a simulated `/20` campus VLAN.',
        'Draft a safe remediation order protecting AirPrint/mDNS workflows via Gateway policies and preserving IPv6 RA.'
      ]
    },
    references: [
      { label: 'RFC 6762 — Multicast DNS (mDNS)', url: REFS.rfc6762 },
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp }
    ]
  });

  addTopic(cisco, CAT, SUB_PCAP, {
    id: 'wifi-pcap-rogue-deauth-wips-triage',
    title: 'Defensive Deauth Flood Detection, Evil Twin Indicators & WIPS Evidence Correlation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Conduct purely **defensive** wireless security triage using Wireshark and Catalyst 9800 WIPS/Rogue telemetry—detecting spoofed Deauthentication floods, Evil Twin / Karma impersonation indicators, **802.11w/PMF** protection limits, and physically correlating alerts safely.',
    tags: ['Defensive Security', 'WIPS', 'Deauth Flood', 'Evil Twin', 'PMF', '802.11w', 'Wireshark'],
    overview: 'Unauthorized wireless disruption typically leaves sharp, unmistakable fingerprints in management-frame captures: **Deauthentication floods (`0x0c`)** spoofing an AP’s BSSID with **abnormal sequence-number jumps** and **different Radiotap RSSI**, or **Evil Twin APs** broadcasting your corporate SSID with **downgraded security (Open/WPA2 vs WPA3)**, **wrong OUI/vendor IEs**, or missing **802.11w PMF**. Always perform **defensive detection & physical correlation**—never launch retaliatory deauth/containment attacks against unknown neighbor networks!',
    keyConcepts: [
      { term: 'Three Spoofed Deauth Signatures in Wireshark', detail: 'Genuine AP frames follow smooth **802.11 sequence-number progression (`wlan.seq`)**, consistent **Radiotap RSSI** (matching the AP’s real location), and matching vendor **Timing/Capabilities**. Spoofed deauth bursts spike suddenly in pps, **reset or jump `wlan.seq` wildly**, and show a **different RSSI** than real Beacons from that exact BSSID!' },
      { term: 'Evil Twin / Rogue AP Indicators', detail: 'Compare candidate Beacons against your golden corporate baseline: mismatched **BSSID OUI**, missing Cisco **Vendor-Specific IEs**, downgraded **RSN/AKM (Open/WPA2-PSK vs WPA2/3-Enterprise)**, unexpected **Channel** (e.g., off RRM plan), or sudden **extra Beacon interval/offset**.' },
      { term: '802.11w (PMF) Real-World Scope', detail: '**Protected Management Frames (802.11w / PMF)** cryptographically authenticate *unicast* Deauth/Disassoc/Action frames **after association** (mandatory in WPA3/6 GHz!). Note honest limitation: PMF stops spoofed *post-assoc* deauth disconnects, **NOT** RF jamming, pre-assoc/flooding airtime denial, or Evil Twin beacons.' }
    ],
    architectureDetails: [
      'Correlate **three independent evidence sources** before escalating a SOC/P1 incident: (1) Wireshark capture (`wlan.seq`, `radiotap.dbm_antsignal`, `RSN IE`), (2) Catalyst 9800 **Rogue / WIPS alarms** (`show wireless wps rogue ap summary`), and (3) wired switch **MAC/LLDP/Port correlation** (`RLDP` / AP neighbor MAC match) to confirm whether the rogue is connected to the *corporate wired LAN* (`On-Network` = critical!) vs parked across the street (`Off-Network` / neighbor!).',
      'Always distinguish **legitimate Wi-Fi neighbor / employee phone hotspot** from malicious Evil Twin—avoid triggering panic alarms over a benign `iPhone` hotspot advertising a personal name in a cafe next door.',
      'Precondition & Risk Warning: **Defensive Policy Only!** Never activate aggressive **Auto-Containment** (over-the-air deauth tarpitting) indiscriminately against neighboring businesses’ APs or unverified BSSIDs—doing so disrupts third-party networks and carries legal/regulatory liability (e.g., FCC/ETSI anti-jamming enforcement)!',
      'Deterministic Rollback: Purely defensive pcap collection and WIPS read-only audits carry zero change risk; preserve raw signed/hashed pcap evidence for SOC chain-of-custody only under formal incident authorization.'
    ],
    cliConfigs: [
      {
        title: 'Simulated Spoofed Deauth & Evil Twin Indicators (Synthetic Defensive Trace)',
        platform: 'Wireshark 4.x Defensive Dissection (Simulated — Device tested: 0)',
        code: `No.  Time     Src MAC (Claimed)  Subtype       Seq    Sniffer RSSI  RSN / Reason (SIMULATED)
---  -------  -----------------  ------------  -----  ------------  ---------------------------------
601  0.00000  00:53:aa:01:01:01  Beacon (0x08) 1402   -62 dBm       WPA3-ENT + PMF=Req (Legit AP!)
602  0.01200  00:53:aa:01:01:01  Deauth (0x0c)  12    -38 dBm  <--  ANOMALY: Seq reset + +24 dB jump!
603  0.01350  00:53:aa:01:01:01  Deauth (0x0c)  13    -38 dBm  <--  Reason 7 burst (spoofed flood!)
604  0.01500  00:53:aa:01:01:01  Deauth (0x0c)  14    -38 dBm       (802.11w PMF client drops these!)
620  0.10240  02:53:de:ad:00:99  Beacon (0x08)   44   -41 dBm  <--  EVIL TWIN: SSID="CORP-LAB", OPEN!`
      },
      {
        title: 'Defensive Wireshark 4.x Filters & Catalyst 9800 WIPS/Rogue Correlation',
        platform: 'Wireshark 4.x + Cisco Catalyst 9800 IOS-XE 17.12.x (Simulated)',
        code: `# Wireshark 4.x: Isolate all Deauth/Disassoc bursts (check Seq + RSSI jumps!)
wlan.fc.type_subtype in {0x0a, 0x0c}

# Hunt Evil Twin Beacons advertising your SSID from UNKNOWN BSSIDs!
wlan.fc.type_subtype == 0x08 && wlan.ssid == "CORP-LAB" && !(wlan.bssid == 00:53:aa:01:01:01)

# Check Catalyst 9800 Rogue / WIPS classification (READ-ONLY defensive audit!)
WLC-9800-01# show wireless wps rogue ap summary
WLC-9800-01# show wireless wps rogue ap detailed 0253.dead.0099
WLC-9800-01# show wireless wps rogue client summary`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Legitimate `Beacon` from `00:53:aa:01:01:01` shows `Seq=1402` / `-62 dBm` / `WPA3-ENT + PMF`, whereas suspicious `Deauth` frames claiming the same MAC jump abruptly to `Seq=12` / `-38 dBm`. Separate filter catches `02:53:de:ad:00:99` advertising `CORP-LAB` as **OPEN** (Evil Twin indicator) for physical SOC escalation.',
    comparisonTable: {
      title: 'Defensive WIPS / Rogue / Deauth Correlation Matrix',
      headers: ['Alert / Observation', 'Key Wireshark Indicator', 'Critical Next Question', 'Safe Defensive Response'],
      rows: [
        ['Deauth Flood Burst', 'Sharp pps spike + `wlan.seq` jump + RSSI delta', 'Are affected clients PMF-protected?', 'Enforce PMF/WPA3; log RSSI trend for physical site check'],
        ['Evil Twin SSID', 'Same SSID + unknown OUI + downgraded RSN/Open', 'Is it **On-Wire** (corporate switch MAC)?', 'Disable rogue switchport ONLY if wired match confirmed'],
        ['Benign Neighbor AP', 'Different SSID, outside RSSI, zero wired MAC', 'Does it cause severe CCI only?', 'Classify `Friendly/External`; DO NOT contain!'],
        ['Wideband RF Jammer', 'Noise floor spike + `Reason 34`, zero deauths', 'Non-802.11 emitter or malicious?', 'Spectrum/CleanAir hunt; PMF cannot block physical noise']
      ]
    },
    troubleshooting: [
      {
        symptom: 'SOC ticket escalates "critical deauth attack" after noticing 40 `Reason 3` frames from a conference-room AP during a 10-minute capture',
        causes: ['Normal client disconnections/roams, scheduled RRM/restart, or WLC policy idle timers misinterpreted without checking direction (`SA`/`TA`), `wlan.seq`, or RSSI delta.'],
        resolution: ['Verify `wlan.seq` continuity against authentic AP Beacons and compare `radiotap.dbm_antsignal`—continuous sequence numbers and matching RSSI prove frames came legitimately from the real AP!']
      },
      {
        symptom: 'Users on a WPA2-PSK guest SSID complain of sudden repeated disconnects whenever one laptop walks into the lobby',
        causes: ['Unprotected legacy management frames allow spoofed deauth frames; or buggy client/hotspot aggressively roaming/spamming.'],
        resolution: ['Migrate corporate SSIDs to **WPA3 / PMF Required** where clients support it; gather RSSI triangulation via multiple APs (`show wireless wps rogue`) for defensive physical inspection.']
      }
    ],
    interviewQA: [
      { q: 'How can you prove in Wireshark that a `Deauthentication` frame claiming your AP’s MAC address is actually **spoofed** by another transmitter?', a: 'B1-B2: Its packet counter (`Seq`) and signal strength (`RSSI`) do not match the real AP’s Beacons. Senior Detail: Compare `wlan.seq` (802.11 sequence number) and `radiotap.dbm_antsignal` (plus vendor IEs/timestamp patterns) between authentic AP Beacons and the suspicious Deauth frames. An independent attacker radio maintains a separate sequence counter and sits at a different distance, producing sudden **sequence jumps** and **sharp RSSI deltas**.', difficulty: 'Principal' },
      { q: 'What attacks does **802.11w (Protected Management Frames / PMF)** stop, and what attacks can it NOT stop?', a: 'B1-B2: PMF stops fake disconnect messages after you connect, but it cannot stop physical radio jamming or fake network names. Senior Detail: PMF adds cryptographic integrity/MIC to *unicast* post-association management frames (Deauth, Disassoc, robust Action frames), neutralising trivial spoofing disconnects. It does **NOT** prevent physical RF jamming, pre-association auth floods, airtime starvation, or Evil Twin Beacons broadcasting downgraded SSIDs.', difficulty: 'Principal' },
      { q: 'When a Rogue AP alert fires on Catalyst 9800, what is the single highest-priority distinction determining whether it is a P1 security incident?', a: 'B1-B2: Whether the rogue AP is plugged into your own corporate switch network or just sitting across the street. Senior Detail: **On-Network (wired-attached)** rogues bridge attackers directly past perimeter firewalls into internal VLANs (P1 -> trace switchport MAC table & isolate port). **Off-Network** neighbors/hotspots are typically low-risk external RF—never launch aggressive wireless auto-containment against neighbors.', difficulty: 'Senior' },
      { q: 'Why is blindly enabling automated over-the-air Rogue **Auto-Containment** dangerous in a multi-tenant office building?', a: 'B1-B2: It sends attack-like disconnect packets that can accidentally knock out your neighbor’s legal Wi-Fi and break the law. Senior Detail: Over-the-air containment transmits spoofed deauth frames impersonating target BSSIDs. Misclassifying a neighboring tenant’s AP (or employee phone hotspot) disrupts unrelated third-party networks and risks legal/regulatory sanctions (e.g., FCC/ETSI enforcement). Prefer physical/wired-port isolation and WIPS alerting.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Defensive Spoofed-Deauth & Evil Twin Evidence Checklist',
      objectives: ['Differentiate genuine vs spoofed Deauths via `wlan.seq` & RSSI', 'Compare Evil Twin Beacons against golden RSN/OUI baselines', 'Apply strict defensive WIPS containment governance'],
      steps: [
        'Write a Wireshark filter catching any Beacon advertising synthetic SSID `CORP-LAB` from a BSSID not in the approved AP inventory.',
        'Walk through the 3-column evidence check (`Seq`, `RSSI`, `Direction/Reason`) distinguishing normal `Reason 3` leaves from spoofed `Reason 7` bursts.',
        'Document escalation path when Catalyst 9800 classifies a rogue as `On-Network` vs `External/Neighbor`.'
      ]
    },
    references: [
      { label: 'Wireshark Display Filter Reference: wlan', url: REFS.wsWlan },
      { label: 'Catalyst 9800 Configuration Best Practices', url: REFS.c9800Bp },
      { label: 'IEEE 802.11 Working Group Standards Hub', url: REFS.ieee80211 }
    ]
  });
})();
