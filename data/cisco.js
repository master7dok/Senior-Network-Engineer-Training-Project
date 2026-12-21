// Cisco Systems Senior & Principal Network Engineer Curriculum (2026-2027)
// Covers IOS-XE 17.15+, NX-OS 10.4+, ISE 3.3/3.4+, Catalyst Center 2.3.7+, Catalyst SD-WAN 20.15+

window.LEARNING_HUB = window.LEARNING_HUB || { vendors: [], roadmap: null };

window.LEARNING_HUB.vendors.push({
  id: 'cisco',
  name: 'Cisco Systems',
  shortCode: 'CISCO',
  icon: '🔷',
  accentColor: '#049fd9',
  tagline: 'IOS-XE Catalyst 9000, NX-OS Nexus 9000 vPC/EVPN, ISE 3.4, Catalyst SD-WAN & Telemetry',
  versionFocus: 'IOS-XE 17.15 · NX-OS 10.4 · ISE 3.4 · Catalyst Center (2026–2027)',
  estimatedHours: 58,
  officialDocs: [
    {
      label: 'Cisco Catalyst 9000 IOS XE 17.15.x Release Notes',
      url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/release_notes/ol-17-12-9300/upgrading_the_switch_software.html'
    },
    {
      label: 'Cisco Nexus 9000 NX-OS 10.4(x) VXLAN Configuration Guide',
      url: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_multisite_93x.html'
    },
    {
      label: 'Cisco ISE 3.4 Administrator Guide',
      url: 'https://www.cisco.com/c/en/us/support/security/identity-services-engine/products-installation-and-configuration-guides-list.html'
    },
    {
      label: 'Cisco Catalyst Center 2.3.7.x SD-Access User Guide',
      url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
    },
    {
      label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS XE 17)',
      url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html'
    },
    {
      label: 'Cisco Catalyst 9000 IOS XE 17.15.x Programmability & Telemetry Guide',
      url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html'
    }
  ],
  categories: [
    // =========================================================================
    // CATEGORY 1: CAMPUS SWITCHING (IOS-XE CATALYST 9200/9300/9500/9600)
    // =========================================================================
    {
      id: 'campus-switching',
      name: 'Campus Switching (IOS-XE Catalyst 9000)',
      icon: '🏢',
      summary: 'Enterprise campus architecture on Catalyst 9200/9300/9500/9600 running IOS-XE 17.15+: StackWise, StackWise Virtual, xFSU/ISSU, L2/L3 hardening, and SD-Access LISP/VXLAN fabrics.',
      subcategories: [
        {
          id: 'stackwise-svl-upgrades',
          name: 'StackWise, StackWise Virtual & Non-Disruptive Upgrades',
          summary: 'High availability topologies, split-brain Dual-Active Detection (DAD), Install mode operations, and zero/sub-30s outage upgrades.',
          topics: [
            {
              id: 'stackwise-svl-dad',
              title: 'StackWise-480/1T, StackWise Virtual (SVL) & Dual-Active Detection',
              level: 'Senior',
              studyTime: '3 hrs',
              designBrief: 'Distinguish physical StackWise ring tolerance from StackWise Virtual (SVL) member vs full-bundle failures, deploy direct-link Fast Hello or ePAgP DAD without unsupported workarounds, and manage deterministic dual-active recovery.',
              tags: ['IOS-XE 17.15', 'Catalyst 9300', 'Catalyst 9500/9600', 'StackWise Virtual', 'DAD', 'SSO'],
              overview: 'Modern Cisco campus designs unify control and management planes across access (StackWise-480/1T on C9300/C9300X) and distribution/core (StackWise Virtual on C9500/C9600/C9400). Mastering StackWise ring mechanics, single-member vs full logical SVL failure behavior, supported Dual-Active Detection (DAD) mechanisms, and recovery-reload actions prevents catastrophic split-brain outages during fiber cuts or transceiver failures.',
              keyConcepts: [
                {
                  term: 'StackWise-480 / StackWise-1T',
                  detail: 'Hardware backplane stacking using proprietary StackWise cables on Catalyst 9300 (480 Gbps) and 9300X (1 Tbps) with dedicated StackPower sharing and Stateful Switchover (SSO) between Active and Standby switches.'
                },
                {
                  term: 'StackWise Virtual (SVL) Logical Bundle',
                  detail: 'Virtualizes two identical Catalyst 9400, 9500, or 9600 switches into a single logical control plane over direct 10G/25G/40G/100G (and 400G on 9500X/9600X) Ethernet uplinks (up to 8 SVL links in one logical bundle; 1G ports and breakouts are NOT supported for SVL).'
                },
                {
                  term: 'Dual-Active Detection (DAD)',
                  detail: 'Mechanism that detects when ALL physical SVL links in the logical bundle fail while both switches remain powered on. Without DAD (or if DAD also fails), both switches assume Active role with identical SVI IPs/system MACs, causing severe split-brain ARP and routing corruption.'
                },
                {
                  term: 'Enhanced PAgP (ePAgP) vs Direct Fast Hello DAD (No BFD DAD on Cat 9K)',
                  detail: 'Catalyst 9400/9500/9600 SVL supports ONLY two DAD methods: (1) Direct point-to-point Fast Hello DAD (up to 4 direct L2 links; cannot traverse an intermediate switch or carry user traffic) and (2) Enhanced PAgP (ePAgP) over a downstream Cisco MEC. BFD is NOT a supported SVL DAD mechanism on Catalyst 9000.'
                },
                {
                  term: 'Recovery Mode & Default Recovery Reload Behavior',
                  detail: 'Upon dual-active detection, the previously Active switch enters Recovery Mode (shuts down all non-SVL/non-DAD interfaces to isolate itself) while Standby promotes to Active. Once SVLs physically recover, by default (Recovery Reload Enabled) the switch in Recovery Mode automatically reloads to rejoin cleanly as Standby unless `dual-active recovery-reload-disable` is configured.'
                }
              ],
              architectureDetails: [
                'In a StackWise-480/1T ring, if one stack cable fails, the ring operates in half-bandwidth (240 Gbps / 500 Gbps) without control plane interruption; two simultaneous cable breaks partition the stack.',
                'Failure Separation in SVL: Losing ONE physical SVL member in a multi-link bundle reduces SVL capacity without Standby promotion or split-brain; losing the ENTIRE logical SVL (all SVL links down) triggers SSO Standby->Active promotion + DAD Recovery; losing ONLY the DAD link while SVL stays healthy raises an alarm without disrupting forwarding; losing BOTH SVL and DAD simultaneously causes an undetected Dual-Active split-brain.',
                'Catalyst 9300 supports up to 8 switches in a stack (C9200 modular supports StackWise-160; C9200L fixed-uplink supports StackWise-80). Always disable StackWise auto-election surprises by explicitly configuring switch priority 15 on Switch 1 and priority 14 on Switch 2.',
                'StackWise Virtual (SVL) requires directly connected peers of identical switch/supervisor model, matching Network Advantage license level, identical IOS-XE Install mode versions, and matching SDM templates. Reserve VLAN 4094 globally on non-9500X SVL models (used for inter-chassis IPC).',
                'Official IOS-XE 17.15 Restriction (No Intermediate Switches / No BFD DAD): Both Fast Hello DAD links and SVL links MUST be direct Ethernet connections between the two SVL chassis (`stackwise-virtual dual-active-detection`, up to 4 ports, excluding `1G` for SVL, breakout ports, and `SFP-10G-T-X`). Do NOT route Fast Hello DAD through an intermediate L2 switch (even in an isolated VLAN), and do NOT confuse IP BFD (for OSPF/BGP/HSRP) or legacy Catalyst 6500 VSS L3 BFD with Catalyst 9000 SVL DAD.',
                'Operational Risk & Rollback: Before changing SVL/DAD ports or toggling `dual-active recovery-reload-disable`, archive startup configs (`write memory` is mandatory because SVL domain/link bindings update ROMMON/system DB and take effect only on reload). With default Recovery Reload enabled, restoring SVL triggers automatic reload of the isolated chassis; if `dual-active recovery-reload-disable` is set, reload ONLY the Recovery-Mode chassis manually after confirming physical SVL health.'
              ],
              cliConfigs: [
                {
                  title: 'Catalyst 9500/9600 StackWise Virtual (SVL) & Fast Hello DAD',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9500/9600)',
                  code: `! --- Configure on Switch 1 (becomes Active) ---
switch 1 priority 15
stackwise-virtual
 domain 10
!
interface HundredGigE1/0/49
 description SVL-LINK-1
 stackwise-virtual link 1
!
interface HundredGigE1/0/50
 description SVL-LINK-2
 stackwise-virtual link 1
!
interface TwentyFiveGigE1/0/48
 description DAD-FAST-HELLO
 stackwise-virtual dual-active-detection
!
! --- Configure on Switch 2 (becomes Standby) ---
switch 2 priority 14
stackwise-virtual
 domain 10
!
interface HundredGigE2/0/49
 stackwise-virtual link 1
interface HundredGigE2/0/50
 stackwise-virtual link 1
interface TwentyFiveGigE2/0/48
 stackwise-virtual dual-active-detection
!
! Save and reload both switches to form SVL
write memory
reload`
                },
                {
                  title: 'SVL & StackWise Operational Verification',
                  platform: 'Cisco IOS-XE 17.15',
                  code: `show switch
show switch stack-ports summary
show stackwise-virtual
show stackwise-virtual link
show stackwise-virtual dual-active-detection
show redundancy states
show platform software stack-mgr switch active R0 sso-status`
                }
              ],
              comparisonTable: {
                title: 'Campus High Availability Architecture Comparison',
                headers: ['Attribute', 'StackWise-480 / 1T (C9300/X)', 'StackWise Virtual (C9500/C9600)', 'Independent Routed Pair (L3 ECMP)'],
                rows: [
                  ['Max Members', '8 physical switches', '2 physical switches', '2+ independent switches'],
                  ['Interconnect Medium', 'Proprietary StackWise rear cables (up to 3m)', 'Standard Fiber/DAC (10G/25G/40G/100G, km range)', 'Standard Ethernet routed uplinks'],
                  ['Control Plane', 'Single shared control plane (SSO)', 'Single shared control plane (SSO)', 'Completely isolated control planes'],
                  ['Shared Fate Risk', 'Low-Medium (shared software bug / reload risk)', 'Medium (requires DAD to prevent split-brain)', 'Lowest (zero shared control plane fate)'],
                  ['L2 MEC / Multi-Chassis LAG', 'Native cross-stack EtherChannel', 'Native cross-chassis EtherChannel', 'Requires L3 to edge or EVPN ESI-LAG'],
                  ['Ideal Campus Role', 'Access Layer closets (IDF)', 'Collapsed Core / Distribution (MDF)', 'Large Enterprise Core / Routed Spine']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'SVL switch enters Recovery Mode (%STACKMGR-1-DUAL_ACTIVE_RECOVERY) and drops all client interfaces',
                  causes: [
                    'All SVL links between Switch 1 and Switch 2 went down simultaneously (fiber cut, unseated QSFP28, or single-link SVL failure) while DAD link stayed up.',
                    'SVL links flapped rapidly due to dirty fiber or mismatched MTU/speed causing SVL keepalive timeout.'
                  ],
                  resolution: [
                    'Verify physical layer on ALL SVL member ports via `show stackwise-virtual link` and `show interfaces transceiver detail`.',
                    'Confirm which chassis remained Active (`show switch`) and verify traffic flows normally on the surviving switch.',
                    'Restore physical SVL connectivity first. If default Recovery Reload is active, the isolated switch reloads automatically once SVL restores; if `dual-active recovery-reload-disable` is set, manually reload ONLY the Recovery-Mode chassis so it rejoins as `STANDBY HOT`.'
                  ]
                },
                {
                  symptom: 'Catalyst 9300 stack member fails to join after replacement (V-Mismatch or Version Mismatch)',
                  causes: [
                    'Replacement switch shipped with older/newer IOS-XE version than Active switch and `software auto-upgrade` is disabled.',
                    'License level mismatch (e.g., Network Essentials vs Network Advantage) or SDM template mismatch.'
                  ],
                  resolution: [
                    'Enable `software auto-upgrade enable` in global config before connecting the new member, or manually boot it into Install mode matching the Active version.',
                    'Verify `show switch detail` and align license boot level (`license boot level network-advantage addon dna-advantage`) followed by reload.'
                  ]
                }
              ],
              expected: 'Simulated evidence: `show stackwise-virtual link` reports all SVL bundle members `Up`/`Ready` and `show stackwise-virtual dual-active-detection` confirms direct Fast Hello `Up` without `In dual-active recovery mode: Yes`.',
              interviewQA: [
                {
                  q: 'Why must you never rely solely on a single SVL link without Dual-Active Detection in StackWise Virtual?',
                  a: 'When two or more physical SVL links are bundled in `stackwise-virtual link 1`, losing ONE physical member does NOT cause Standby promotion because IPC continues over the surviving member(s). However, if you deploy only ONE SVL link (or ALL SVL links fail simultaneously), the Standby switch stops receiving keepalives over SVL and promotes itself to Active. Both switches then hold identical SVIs, routing IDs, and system MACs. Supported DAD (direct Fast Hello links or Enhanced PAgP on a downstream MEC—never BFD on Cat 9K) detects this split and isolates the old Active switch into Recovery Mode.',
                  difficulty: 'Senior'
                },
                {
                  q: 'When would you choose an independent routed pair (L3 ECMP) over StackWise Virtual at the campus distribution layer?',
                  a: 'Choose independent routed pairs when blast-radius isolation is paramount (zero shared control plane fate during IOS-XE bugs or upgrades) and downstream access switches support L3 routed access or EVPN multi-homing. Choose SVL when downstream access switches require L2 multi-chassis EtherChannel (MEC) and simplified single-box management without running EVPN in the campus.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Build & Fail-Test a 2-Node StackWise Virtual Pair',
                objectives: [
                  'Configure SVL domain 10 with dual 40G/100G SVL links and a dedicated Fast Hello DAD port.',
                  'Verify Active/Standby SSO state and simulate an SVL dual-link cut to observe DAD Recovery Mode.'
                ],
                steps: [
                  'Ensure both C9500 switches run identical IOS-XE 17.15 Install mode images (`show version` shows `INSTALL`).',
                  'Configure priority 15/14, `stackwise-virtual domain 10`, two `stackwise-virtual link 1` interfaces, and one `stackwise-virtual dual-active-detection` port on each switch.',
                  'Save and reload both switches; verify `show stackwise-virtual link` shows both links `Up` and `show redundancy` shows `STANDBY HOT`.',
                  'Administratively shut down both SVL links on Switch 1 or pull the virtual cables in CML; verify `show switch` shows Dual-Active Recovery on the isolated chassis and downstream LACP Port-Channel survives on the Active chassis.'
                ]
              },
              references: [
                {
                  label: 'Catalyst 9500 High Availability & StackWise Virtual Configuration Guide (IOS-XE 17.15)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_cisco_stackwise_virtual.html'
                }
              ]
            },
            {
              id: 'issu-xfsu-upgrades',
              title: 'IOS-XE Install Mode, ISSU & Extended Fast Software Upgrade (xFSU)',
              level: 'Senior',
              studyTime: '2 hrs',
              designBrief: 'Distinguish platform-specific IOS-XE 17.15 upgrade mechanisms (C9200 cold reload vs C9300 xFSU vs C9400/9500/9600 ISSU) and verify `show xfsu eligibility` and rollback states before maintenance.',
              tags: ['IOS-XE 17.15', 'Install Mode', 'ISSU', 'xFSU', 'SMU', 'Rollback'],
              overview: 'Legacy Bundle Mode (.bin boot) is deprecated on modern Catalyst 9000 platforms for production operations. Senior engineers must master IOS-XE Install Mode (`packages.conf`), hardware/platform upgrade eligibility (why ISSU applies to dual-SUP C9400/C9600 or SVL pairs while xFSU `activate xfsu` targets Catalyst 9300 standalone/stacks—and NOT standalone C9500 or C9200), and deterministic rollback gates.',
              keyConcepts: [
                {
                  term: 'Install Mode (packages.conf)',
                  detail: 'Extracts sub-packages (.pkg) from the monolithic .bin file into flash, enabling faster boot times, lower memory footprint, SMU hot-patching, ISSU/xFSU, and atomic rollback.'
                },
                {
                  term: 'ISSU (In-Service Software Upgrade)',
                  detail: 'Near-hitless upgrade with minimal control-plane switchover disruption (<200ms SSO; NOT absolute zero packet loss under dataplane/ASIC or interface transitions) on dual-Supervisor (C9400/C9600) or StackWise Virtual (C9400/C9500/C9600) by upgrading Standby first, performing SSO, and upgrading the old Active. NOT supported on Catalyst 9200 or 9300.'
                },
                {
                  term: 'xFSU (Extended Fast Software Upgrade)',
                  detail: 'Hardware/NSF-assisted reload upgrade (`activate xfsu` in IOS-XE 17.8.1+, replacing legacy `reloadfast` keyword) specifically supported on Catalyst 9300/9300L/9300X standalone (Network Essentials+) and stacked (Network Advantage) switches—keeping data-plane forwarding alive during fast control-plane reload when `show xfsu eligibility` passes (requires RSTP/MSTP, matching FPGA, Install mode).'
                },
                {
                  term: 'SMU (Software Maintenance Upgrade)',
                  detail: 'Targeted bug/PSIRT hot-patch package installed and activated without a full version upgrade or full switch reboot (for non-reload SMUs).'
                },
                {
                  term: 'Auto-Abort Rollback Timer',
                  detail: 'When activating software without immediately committing, IOS-XE starts a rollback timer (default/configurable); if connectivity to the engineer drops, the switch reverts cleanly to the previous committed image.'
                }
              ],
              architectureDetails: [
                'Platform-Specific Restrictions: Never assume xFSU or ISSU works everywhere. Catalyst 9200/9200L only perform cold-reload Install Mode upgrades; Catalyst 9300/9300L/9300X run xFSU (`activate xfsu`, blocked if 802.1D STP is active on forwarding links to Root or FPGA requires a cold update); Catalyst 9500/9600/9400 run ISSU ONLY when dual-SUP or SVL-paired.',
                'Preconditions & Operational Risk Warning: Verify `show xfsu eligibility` (for C9300 17.8+ through 17.15) and `show install summary` before scheduling sub-minute windows, confirm `boot system flash:packages.conf`, and run `install remove inactive` across all stack members (`1.2–1.6 GB` flash headroom required).',
                'The modern Install CLI uses `install add file ... activate xfsu commit` (C9300 IOS-XE 17.8+) or 3-step `install add file ...` -> `install activate issu` -> `install commit` (SVL/Dual-SUP), replacing legacy `request platform software package` syntax.',
                'Deterministic Rollback: For staged 3-step ISSU or Install upgrades before `install commit`, abort cleanly via `install abort issu` or `install rollback to base`; always export running-config and record `show boot` before starting.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 Clean Install, xFSU Eligibility & SVL ISSU Workflows',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 xFSU / Catalyst 9500 SVL ISSU)',
                  code: `! 1. Pre-flight check: verify Install mode, xFSU readiness & free flash on all members
show version | include Installation mode
dir flash: | include packages.conf|free
install remove inactive
show xfsu eligibility

! 2. Standard cold-reload Install Mode upgrade (Catalyst 9200 / standalone C9500)
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate commit

! 3. Extended Fast Software Upgrade (xFSU) on Catalyst 9300/9300X (IOS-XE 17.8+ syntax)
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate xfsu commit

! 4. Hitless ISSU on Dual-SUP C9400/C9600 or C9500 SVL (staged with abort safety)
install add file flash:cat9k_iosxe.17.15.02.SPA.bin activate issu
! ... verify network health, show redundancy, BGP/OSPF adjacency ...
install commit
! (Or if issues occur before commit: install abort issu)

! 5. Verify upgrade state & rollback points
show install summary
show install rollback`
                }
              ],
              troubleshooting: [
                {
                  symptom: '`install add ... activate` fails with "Not enough space on flash" on Stack Member 3',
                  causes: [
                    'Old inactive `.pkg` files or stale crashinfo/EPC `.pcap` files were cleaned on Switch 1 only or never purged via `install remove inactive`.'
                  ],
                  resolution: [
                    'Run `install remove inactive` (cleans all stack members automatically).',
                    'Inspect individual member flashes via `dir flash-3:` for large `.pcap` or `.bin` files and delete them, then retry `install add`.'
                  ]
                },
                {
                  symptom: 'xFSU falls back to a full cold reload (>3 minutes outage) instead of fast reload',
                  causes: [
                    'Upgrade jumps across unsupported major release boundaries or includes a ROMMON/FPGA firmware update required by the target 17.15 release.',
                    'Switch is running Bundle mode or has unsupported features active (e.g., certain MACsec/PTP/NAT combinations depending on hardware).'
                  ],
                  resolution: [
                    'Check the IOS-XE 17.15 xFSU compatibility matrix in Release Notes before the change window.',
                    'Run `show install state` and verify if an automatic FPGA/CPLD upgrade triggered a mandatory power-cycle.'
                  ]
                }
              ],
              expected: 'Simulated evidence: `show xfsu eligibility` confirms `Install Mode: Yes`, `Supported FPGA: Yes`, and `Spanning Tree: Eligible` prior to `activate xfsu commit`, and `show install summary` reports `IMG | C` (`Committed`) after upgrade.',
              interviewQA: [
                {
                  q: 'What is the difference between ISSU and xFSU on Catalyst 9000 switches, and when do you use each?',
                  a: 'ISSU requires redundant control planes (dual Supervisors in C9400/C9600 or StackWise Virtual on C9400/C9500/C9600) and achieves sub-200ms control-plane switchover via SSO while upgrading one supervisor/chassis at a time (still bounded by physical/ASIC caveats). xFSU (`activate xfsu` in IOS-XE 17.8+) applies specifically to Catalyst 9300/9300L/9300X (standalone with Network Essentials+, stacked with Network Advantage), keeping the UADP forwarding plane alive for a fast control-plane reload when `show xfsu eligibility` passes (RSTP/MSTP, matching FPGA). Standalone C9500 and C9200 perform cold Install-mode reloads instead.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Staged Install Mode Upgrade & Rollback Drill',
                objectives: [
                  'Convert or verify a Catalyst 9000 switch in Install Mode (`packages.conf`).',
                  'Validate `show xfsu eligibility` vs SVL ISSU criteria, stage an image without committing, inspect rollback IDs, and abort cleanly.'
                ],
                steps: [
                  'Run `show install summary` to note the current committed version and `boot system` variable.',
                  'Execute `install remove inactive` and (on C9300) `show xfsu eligibility` to inspect FPGA and STP mode constraints.',
                  'Execute `install add file flash:<target>.bin activate` (omit `commit`) and observe the auto-abort timer in `show install summary`.',
                  'Run `install rollback to base` (or `install abort`) to verify automated deterministic recovery to the original image.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst 9300 IOS XE 17.15 — Performing Extended Fast Software Upgrade (xFSU)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sys_mgmt/b_1715_sys_mgmt_9300_cg/extended-fast-software-upgrade-xfsu.html'
                },
                {
                  label: 'Cisco Catalyst 9500 IOS XE 17.15 — Configuring ISSU on StackWise Virtual',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_issu_on_stackwise_virtual.html'
                },
                {
                  label: 'Cisco Catalyst 9300 IOS XE 17.12.x Release Notes (Upgrading Switch Software)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/release_notes/ol-17-12-9300/upgrading_the_switch_software.html'
                }
              ]
            }
          ]
        },
        {
          id: 'campus-l2-l3-design',
          name: 'Campus L2/L3 Best Practices & Routed Access',
          summary: 'Bulletproof Spanning Tree (RSTP/MST), port protection, LACP, FHRP with BFD, and modern L3 Routed Access campus architecture.',
          topics: [
            {
              id: 'campus-stp-lacp-fhrp',
              title: 'RSTP/MST, Loop Prevention, LACP & HSRP/VRRP Hardening',
              level: 'Senior',
              studyTime: '2.5 hrs',
              tags: ['RSTP', 'MSTP', 'BPDU Guard', 'Storm Control', 'LACP', 'HSRP', 'VRRP', 'UDLD'],
              overview: 'Even in modern campus designs, Layer 2 edge loops, rogue switches, asymmetric Port-Channel hashing, or slow FHRP failover can take down entire buildings. Hardening Rapid PVST+/MST, edge port protections, LACP fast timers, and HSRP/VRRP with BFD is baseline hygiene for every Senior Network Engineer.',
              keyConcepts: [
                {
                  term: 'Rapid PVST+ vs MSTP (802.1s)',
                  detail: 'Rapid PVST+ runs one STP instance per VLAN (simple, high CPU at >128 VLANs); MSTP maps groups of VLANs into a few instances (scalable, multi-vendor IEEE standard, requires identical region name, revision, and VLAN-to-instance table).'
                },
                {
                  term: 'BPDU Guard vs Root Guard',
                  detail: 'BPDU Guard (edge/access ports) immediately err-disables a port if ANY BPDU arrives (stops rogue switches). Root Guard (distribution downlinks) blocks superior BPDUs (`root-inconsistent`) to protect Root Bridge placement without shutting down downstream switches.'
                },
                {
                  term: 'Loop Guard vs UDLD Aggressive',
                  detail: 'Loop Guard prevents Alternate/Root ports from transitioning to Forwarding if BPDUs stop arriving (unidirectional link failure). UDLD Aggressive actively sends Layer 2 probes and err-disables unidirectional fiber/copper links at the physical/port-channel layer.'
                },
                {
                  term: 'Storm Control',
                  detail: 'Hardware rate-limiter on ingress interfaces for broadcast, multicast, or unknown unicast traffic (`level pps` or `%`) with optional `action shutdown` or `action trap` to contain NIC/ARP floods.'
                },
                {
                  term: 'HSRP v2 / VRRPv3 + BFD',
                  detail: 'First-Hop Redundancy Protocols paired with sub-second BFD (`bfd` under SVI) and upstream interface/IP-SLA object tracking (`track 10 decrement 20`) to drop failover time from 3–10 seconds to ~150ms.'
                }
              ],
              architectureDetails: [
                'Always configure `spanning-tree portfast edge default` and `spanning-tree portfast edge bpduguard default` globally on access switches, then explicitly disable PortFast on trunk uplinks (`no spanning-tree portfast edge` / trunk mode automatically disables edge PortFast).',
                'Enable `errdisable recovery cause` for `bpduguard`, `udld`, `psecure-violation`, and `storm-control` with a sane `errdisable recovery interval 300` so transient loops self-heal once the offending patch cable is removed—while still alerting via Syslog/SNMP/MDT.',
                'Configure `port-channel load-balance src-dst-mixed-ip-port` globally on Catalyst 9000 so L4 ports + L3 IPs diversify traffic across member links (default `src-dst-ip` or `src-mac` causes polarization when routing between two firewalls or NAT gateways).',
                'Always use LACP (`channel-group X mode active`) on both sides of a Port-Channel—never `mode on` (static EtherChannel has zero neighbor validation and silently blackholes or loops if one cable is mispatched). Use `lacp rate fast` (1s hellos, 3s timeout) on critical uplinks where supported.',
                'In HSRP v2 (`standby version 2`), align the Spanning Tree Root Bridge (`priority 4096` / `8192`) with the Active HSRP gateway (`priority 110`, `preempt delay minimum 60`) to prevent suboptimal L2 hairpins across distribution interconnects.'
              ],
              cliConfigs: [
                {
                  title: 'Production Catalyst 9300 Access & 9500 Distribution Hardening',
                  platform: 'Cisco IOS-XE 17.15',
                  code: `! === Global Campus L2 Hardening ===
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree portfast edge default
spanning-tree portfast edge bpduguard default
spanning-tree loopguard default
udld aggressive
port-channel load-balance src-dst-mixed-ip-port
!
errdisable recovery cause bpduguard
errdisable recovery cause storm-control
errdisable recovery cause udld
errdisable recovery interval 300

! === Access Edge Port Template ===
interface GigabitEthernet1/0/10
 description ACCESS-USER-PORT
 switchport mode access
 switchport access vlan 110
 storm-control broadcast level 5.00
 storm-control multicast level 5.00
 storm-control action trap
 no shutdown

! === Distribution Uplink LACP Port-Channel ===
interface Port-channel1
 description UPLINK-TO-CORE-SVL
 switchport mode trunk
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,110,120
 spanning-tree guard loop
!
interface range TwentyFiveGigE1/1/1 - 2
 channel-group 1 mode active
 lacp rate fast

! === Distribution SVI with HSRP v2 + BFD + Object Tracking ===
track 10 interface TwentyFiveGigE1/0/1 line-protocol
!
interface Vlan110
 description USERS-VLAN-110
 ip address 10.10.110.2 255.255.255.0
 bfd interval 50 min_rx 50 multiplier 3
 standby version 2
 standby 110 ip 10.10.110.1
 standby 110 priority 110
 standby 110 preempt delay minimum 60
 standby 110 bfd
 standby 110 track 10 decrement 20
 standby 110 authentication md5 key-string 7 <REDACTED>`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Broadcast storm saturates access VLAN despite Storm Control configured',
                  causes: [
                    'Storm Control threshold set too high (e.g., 50% on a 10G port allows 5 Gbps of broadcast traffic to flood 1G access ports).',
                    'Traffic is Unknown Unicast (mac table overflow or asymmetric routing) while Storm Control only filters broadcast.'
                  ],
                  resolution: [
                    'Lower Storm Control thresholds to `1.00`–`5.00` percent (or `pps` values matched to baseline) and include `storm-control unicast level` on server/VM ports.',
                    'Inspect `show storm-control` and `show spanning-tree detail | include IEEE|changes|from` to locate the Topology Change Notification (TCN) source.'
                  ]
                },
                {
                  symptom: 'Port-Channel member sits in `(I)` Stand-alone or `(s)` Suspended state',
                  causes: [
                    'Remote switch configured in `mode on` while local side is `mode active` (LACP timeout without PDUs).',
                    'Speed, duplex, native VLAN, or allowed VLAN mismatch across bundle members.'
                  ],
                  resolution: [
                    'Run `show etherchannel summary`, `show lacp neighbor`, and `show lacp internal` to confirm LACP PDU exchange.',
                    'Verify identical interface config across all member ports and ensure both ends run `mode active`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why must HSRP Active and Spanning Tree Root Bridge sit on the same distribution switch in an L2 campus?',
                  a: 'If Distribution-A is the HSRP Active gateway for VLAN 10 but Distribution-B is the STP Root Bridge, uplinks from Access switches to Distribution-A may be blocked by STP. Client traffic then travels from Access -> Distribution-B (Root) -> inter-distribution link -> Distribution-A (HSRP Active), wasting peer-link bandwidth and adding latency.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What happens in MSTP if one switch has a mismatched VLAN-to-instance mapping compared to its neighbors?',
                  a: 'The switch with the mismatched MST configuration digest falls out of the MST region and behaves as an independent CST/IST boundary switch. Because MST treats inter-region links as a single Common Spanning Tree (CST) boundary, it can block entire trunks or cause unexpected traffic paths across the boundary.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Campus Loop Prevention & Sub-Second HSRP Failover',
                objectives: [
                  'Verify BPDU Guard err-disable and automatic recovery when a rogue switch connects to an access port.',
                  'Measure HSRP v2 convergence with and without BFD tracking.'
                ],
                steps: [
                  'Configure Rapid PVST+, global `portfast edge bpduguard default`, and `errdisable recovery cause bpduguard` on an access switch.',
                  'Connect a secondary switch port sending BPDUs to the access port; verify `show interfaces status err-disabled` triggers immediately.',
                  'Configure HSRP v2 + `standby bfd` between two distribution SVIs and run a continuous ping from a downstream host while shutting the active distribution interface.'
                ]
              },
              references: [
                {
                  label: 'Catalyst 9300 Layer 2 Configuration Guide (IOS-XE 17.15)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg.html'
                }
              ]
            },
            {
              id: 'routed-access-vs-l2-access',
              title: 'Routed Access (L3 to the Edge) vs Traditional L2 Access',
              level: 'Senior',
              studyTime: '2 hrs',
              designBrief: 'Terminate VLAN SVIs locally on Catalyst 9300 access stacks with /31 OSPF/BGP uplinks and hardware BFD to eliminate access-to-distribution STP blocking, unlock full ECMP bandwidth, and isolate broadcast domains—while honoring Network Essentials route limits and L2-adjacency constraints.',
              tags: ['Routed Access', 'L3 Edge', 'ECMP', 'OSPF', 'BGP', 'Campus Design'],
              overview: 'Routed Access pushes Layer 3 routing all the way down to the Catalyst 9300 access switch stack, terminating VLANs locally at the access layer. This eliminates Spanning Tree between access and distribution, unlocks full Equal-Cost Multi-Path (ECMP) uplink bandwidth, and achieves sub-second BFD convergence.',
              keyConcepts: [
                {
                  term: 'Routed Access (L3 Access)',
                  detail: 'Access switch hosts the SVI default gateways locally; uplinks to Distribution/Core switches are routed `/30` or `/31` point-to-point L3 links running OSPF, EIGRP, or BGP.'
                },
                {
                  term: 'Zero STP Inter-Switch Loops',
                  detail: 'Because uplinks are Layer 3 routed ports (`no switchport`), BPDUs do not cross between closets and distribution—eliminating TCN storms and blocked backup uplinks.'
                },
                {
                  term: 'Full ECMP Utilization',
                  detail: 'Both uplinks from an access stack to dual distribution switches forward traffic simultaneously via ECMP rather than leaving 50% of uplink capacity idle in an STP Blocking state.'
                },
                {
                  term: 'VLAN Containment',
                  detail: 'VLANs are localized per access closet instead of stretched across buildings, shrinking broadcast domains and containing ARP/DHCP faults to a single IDF.'
                }
              ],
              architectureDetails: [
                'In Routed Access, use `/31` (RFC 3021) point-to-point subnets on uplinks with `ip ospf network point-to-point` (skips DR/BDR election, cutting adjacency convergence time) paired with `bfd interval 50 min_rx 50 multiplier 3`.',
                'Catalyst 9300 requires Network Advantage licensing (or Essentials for basic OSPF with route limits—verify 1000-route limit on Essentials vs full OSPF/BGP/VRF on Network Advantage!).',
                'Limitation of pure Routed Access: you cannot stretch a single VLAN/subnet across multiple closets for legacy OT/BMS controllers, wired printers requiring static L2 adjacency, or legacy NAC designs expecting centralized L3 gateways—which is precisely the problem SD-Access (VXLAN overlay over a routed underlay) solves.',
                'Architecture & Interview Explanation: Routed Access collapses the STP boundary down to individual access ports (`PortFast` + `BPDU Guard`), while distribution-facing uplinks operate as `no switchport` L3 ECMP links (`ip cef load-sharing algorithm include-ports source destination` mitigates flow polarization). Interviewers distinguish pure L3 Routed Access from EVPN/SD-Access by whether seamless subnet mobility across closets is required.',
                'Preconditions: Confirm `ip routing` and `ip cef` globally, align `auto-cost reference-bandwidth 100000` (or `1000000` for 400G cores) identically on every OSPF speaker, configure `ip helper-address` on every local IDF SVI, and verify DHCP scopes and ISE/NAC policies support per-closet subnets.',
                'Platform Limits: Catalyst 9300 (`UADP 2.0`) scales ~32K–64K IPv4 FIB routes depending on `sdm prefer` (`Network Essentials` caps OSPF/EIGRP to 1,000 routes / stub operation; full OSPF/BGP/VRF-Lite demands `Network Advantage`) and ~128–256 hardware BFD sessions, whereas Catalyst 9500/9500X distribution cores (`UADP 3.0` / `Silicon One Q200`) scale 256K–2M+ FIB routes and higher BFD density, and Catalyst 8300/ASR1000 (`QFP`) extends to multi-million route WAN aggregation with deep HQoS/crypto.',
                'Operational Risk Warning: Converting uplinks to `no switchport` immediately breaks any VLAN stretched across IDFs for BMS/OT controllers or legacy wired appliances; mismatched `/31` vs `/30` masks prevent OSPF adjacency, and inconsistent `auto-cost reference-bandwidth` silently strands traffic onto a single uplink or mis-balances 1G vs 25G paths.',
                'Deterministic Rollback: Export pre-change uplink trunk configs and distribution HSRP SVI templates before cutover. To roll back a closet deterministically, shut down the local `interface Vlan` SVIs on the access stack, convert both uplinks back to `switchport mode trunk` with the baseline VLAN list, and re-activate the centralized distribution HSRP SVI gateways.'
              ],
              cliConfigs: [
                {
                  title: 'Catalyst 9300 Routed Access Uplink & Local SVI Template',
                  platform: 'Cisco IOS-XE 17.15 (Network Advantage)',
                  code: `interface TwentyFiveGigE1/1/1
 description L3-UPLINK-TO-DIST-1
 no switchport
 ip address 10.255.1.1 255.255.255.254
 ip ospf network point-to-point
 ip ospf 10 area 0
 bfd interval 50 min_rx 50 multiplier 3
 no shutdown
!
interface TwentyFiveGigE2/1/1
 description L3-UPLINK-TO-DIST-2
 no switchport
 ip address 10.255.1.3 255.255.255.254
 ip ospf network point-to-point
 ip ospf 10 area 0
 bfd interval 50 min_rx 50 multiplier 3
 no shutdown
!
interface Vlan110
 description LOCAL-IDF1-USERS
 ip address 10.10.11.1 255.255.255.0
 ip helper-address 10.200.10.10
 no shutdown
!
router ospf 10
 router-id 10.255.0.11
 auto-cost reference-bandwidth 100000
 passive-interface default
 no passive-interface TwentyFiveGigE1/1/1
 no passive-interface TwentyFiveGigE2/1/1
 bfd all-interfaces`
                },
                {
                  title: 'Routed Access OSPF ECMP, BFD & CEF Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / 9500)',
                  code: `show ip ospf neighbor
show bfd neighbors details
show ip route 0.0.0.0
show ip cef 0.0.0.0 internal
!
! === Simulated IOS-XE CLI Output (offline model) ===
! IDF1-C9300# show ip ospf neighbor
! Neighbor ID     Pri   State           Dead Time   Address         Interface
! 10.255.0.1        0   FULL/  -        00:00:36    10.255.1.0      TwentyFiveGigE1/1/1
! 10.255.0.2        0   FULL/  -        00:00:38    10.255.1.2      TwentyFiveGigE2/1/1
!
! IDF1-C9300# show bfd neighbors details
! NeighAddr       LD/RD    RH/RS     State     Int
! 10.255.1.0       1/5     Up        Up        Twe1/1/1
!   MinTxInt: 50000, MinRxInt: 50000, Multiplier: 3, Registered protocols: OSPF
! 10.255.1.2       2/8     Up        Up        Twe2/1/1
!   MinTxInt: 50000, MinRxInt: 50000, Multiplier: 3, Registered protocols: OSPF
!
! IDF1-C9300# show ip route 0.0.0.0
! Routing entry for 0.0.0.0/0, supernet
!   Known via "ospf 10", distance 110, metric 5, candidate default path
!   Routing Descriptor Blocks:
!   * 10.255.1.0, from 10.255.0.1, via TwentyFiveGigE1/1/1
!       Route metric is 5, traffic share count is 1
!     10.255.1.2, from 10.255.0.2, via TwentyFiveGigE2/1/1
!       Route metric is 5, traffic share count is 1`
                }
              ],
              expected: 'Simulated evidence: `show ip ospf neighbor` confirms both `/31` uplinks in `FULL/  -` without DR/BDR election, `show bfd neighbors details` verifies hardware `Up` sessions (`50 ms x 3`) registered to OSPF, and `show ip route 0.0.0.0` installs equal-cost paths across `TwentyFiveGigE1/1/1` and `TwentyFiveGigE2/1/1`.',
              comparisonTable: {
                title: 'Campus Architecture Trade-Offs',
                headers: ['Design Criteria', 'Traditional L2 Access (STP + HSRP)', 'Routed Access (L3 ECMP)', 'Cisco SD-Access (LISP/VXLAN)'],
                rows: [
                  ['Uplink Utilization', '50% blocked by STP (unless SVL/vPC)', '100% active via L3 ECMP', '100% active via routed underlay ECMP'],
                  ['STP Blast Radius', 'Whole distribution block / building', 'Single access stack only', 'Single access port/edge only'],
                  ['Convergence Speed', '1–3 seconds (RSTP + HSRP/BFD)', '< 200ms (OSPF/BGP + BFD)', '< 200ms underlay + LISP Pub/Sub'],
                  ['Subnet Mobility / L2 Stretch', 'Native across L2 domain', 'Not supported (IP changes per IDF)', 'Seamless Anycast Gateway across entire site'],
                  ['Licensing & Ops Complexity', 'Network Essentials · Simple', 'Network Advantage · Medium', 'DNA Advantage + Catalyst Center · High']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Asymmetric routing or one uplink unused on a Routed Access switch',
                  causes: [
                    'OSPF interface cost mismatch (e.g., 10G vs 25G uplink without unified `auto-cost reference-bandwidth 100000`, or default ref-bw 100 Mbps making 1G/10G/25G all cost 1!).'
                  ],
                  resolution: [
                    'Set `auto-cost reference-bandwidth 100000` (100 Gbps) consistently across ALL routers and switches.',
                    'Verify equal-cost paths via `show ip route 0.0.0.0` and `show ip cef 0.0.0.0`.'
                  ]
                },
                {
                  symptom: 'OSPF uplink stalls for 40 seconds in `2WAY`/`EXSTART` or BFD never registers on a newly converted `/31` port',
                  causes: [
                    'One end of the link omitted `ip ospf network point-to-point` (leaving Broadcast mode waiting on a 40s DR/BDR Wait Timer and causing a network-type mismatch), or one side was configured with a `/30` mask against `/31`.'
                  ],
                  resolution: [
                    'Verify `show ip ospf interface TwentyFiveGigE1/1/1` shows `Network Type POINT_TO_POINT` and matching `/31` subnet masks (`255.255.255.254`) on both peers.',
                    'Confirm `bfd interval 50 min_rx 50 multiplier 3` is applied directly on the physical `no switchport` interface and `show bfd neighbors` reports `Up`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does default OSPF reference bandwidth (100 Mbps) break ECMP engineering in modern 10G/25G/100G campuses?',
                  a: 'With default reference bandwidth of 100 Mbps, 1G, 10G, 25G, and 100G interfaces all compute an OSPF cost of 1 (`100/bandwidth`, minimum 1). OSPF will falsely load-balance equally across a 1G backup link and a 100G primary link. Setting `auto-cost reference-bandwidth 100000` (or `1000000` for 400G/800G cores) ensures accurate link-speed differentiation.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How does Catalyst 9300 Network Essentials licensing constrain an OSPF/EIGRP Routed Access rollout compared to Network Advantage, and when does distribution-layer route summarization rescue Essentials?',
                  a: 'On Catalyst 9300, `Network Essentials` limits dynamic routing to stub/basic OSPF and EIGRP with a strict 1,000-route ceiling and excludes full BGP, VRF-Lite, and multi-VRF routing. If an enterprise campus injects thousands of remote branch or SD-WAN prefixes into Area 0, Essentials stacks drop or hit license limits. Configuring distribution switches as ABRs (`area <id> range` or `totally stubby` areas) keeps the access switch RIB compact under 1,000 routes, while full enterprise L3/VRF/BGP requires `Network Advantage`.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why should Routed Access uplinks on Catalyst 9300 pair /31 (RFC 3021) subnetting with ip ospf network point-to-point instead of leaving default /30 Broadcast Ethernet mode?',
                  a: 'Default Broadcast mode forces a 40-second DR/BDR Wait Timer before forming full adjacencies on startup and floods extra Type-2 Network LSAs into the LSDB for every transit link. Switching to `ip ospf network point-to-point` eliminates DR/BDR elections and Type-2 LSAs cleanly, while `/31` addressing doubles point-to-point IP efficiency with zero broadcast domain overhead.',
                  difficulty: 'Senior'
                },
                {
                  q: 'When migrating a building to Routed Access, how do you safely handle legacy OT/BMS controllers or static-IP printers that require L2 subnet continuity across closets without reverting to Spanning Tree?',
                  a: 'Pure Routed Access localizes each subnet per IDF stack and cannot span one L2 broadcast domain across routed uplinks. For legacy OT/BMS or static-IP endpoints requiring mobility across closets, deploy a selective VXLAN/EVPN or Cisco SD-Access fabric overlay atop the routed underlay (allowing an Anycast Gateway across closets), or isolate those specific devices into a dedicated legacy VRF/VLAN bridge group rather than rolling the entire campus back to STP.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Convert L2 Access Uplinks to Routed Access with /31 & BFD',
                objectives: [
                  'Migrate a dual-homed access switch from L2 trunk + HSRP to L3 ECMP with OSPF point-to-point and BFD.'
                ],
                steps: [
                  'Configure `/31` IP addresses on both access uplinks and corresponding distribution ports.',
                  'Enable OSPF area 0 with `auto-cost reference-bandwidth 100000`, `ip ospf network point-to-point`, and `bfd all-interfaces`.',
                  'Verify two equal-cost next hops in `show ip route` and measure failover (<200ms) when shutting one uplink.'
                ]
              },
              references: [
                {
                  label: 'Cisco Campus LAN and Wireless LAN Solution Design Guide',
                  url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring OSPF',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_ospf.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring BFD',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html'
                }
              ]
            }
          ]
        },
        {
          id: 'sd-access-fabric',
          name: 'Cisco SD-Access & LISP/VXLAN Campus Fabric',
          summary: 'Intent-based campus fabric decoupling endpoint identity (IP/MAC + SGT) from physical switch location using an IS-IS underlay, LISP Pub/Sub control plane, and VXLAN-GPO data plane.',
          topics: [
            {
              id: 'sda-lisp-vxlan-architecture',
              title: 'SD-Access Control Plane (LISP Pub/Sub), VXLAN Data Plane & Anycast Gateway',
              level: 'Principal',
              studyTime: '3.5 hrs',
              designBrief: 'Contrast Cisco SD-Access campus LISP Pub/Sub + VXLAN-GPO (carrying 24-bit VNID and 16-bit SGT) against Data Center Nexus VXLAN BGP EVPN: shared UDP 4789 data-plane encapsulation does NOT create control-plane equivalence, requiring Border Translation to standard IP/VRF-Lite or BGP.',
              tags: ['SD-Access', 'Catalyst Center', 'LISP Pub/Sub', 'VXLAN-GPO', 'Anycast Gateway', 'SGT', 'VN'],
              overview: 'Cisco SD-Access transforms the campus into an automated LISP/VXLAN fabric orchestrated by Catalyst Center (formerly DNA Center). Unlike EVPN-VXLAN in the Data Center, SD-Access uses LISP (specifically modern LISP Pub/Sub in Catalyst Center 2.3.7 + IOS-XE 17.12/17.15) for on-demand endpoint lookup and VXLAN-GPO to carry both Virtual Network (VN) and TrustSec Security Group Tag (SGT) metadata end-to-end.',
              keyConcepts: [
                {
                  term: 'Fabric Edge Node (xTR)',
                  detail: 'Access switch (C9200/C9300) acting as LISP Ingress/Egress Tunnel Router (ITR/ETR) and VXLAN VTEP. Terminates endpoints, hosts the Distributed Anycast Gateway, and enforces SGT policies.'
                },
                {
                  term: 'Fabric Control Plane Node (CP / MS-MR)',
                  detail: 'Typically C9500/C9600 holding the Host Tracking Database (HTDB), mapping Endpoint IDs (EIDs: IPv4/IPv6/MAC) to Routing Locators (RLOCs: Edge Node Loopback0).'
                },
                {
                  term: 'LISP Pub/Sub (Publish/Subscribe)',
                  detail: 'Modern SD-Access LISP mode replacing legacy pull-only/LISP-BGP border signaling. Edge and Border nodes subscribe to prefixes/VNs from Control Plane nodes, enabling sub-second mobility updates and silent host handling.'
                },
                {
                  term: 'Fabric Border Node (Internal / External / Anywhere)',
                  detail: 'Gateway connecting the SD-Access fabric to external non-fabric networks (WAN, Data Center, Internet) via BGP/VRF-Lite or SD-Access Transit, translating LISP/VXLAN to standard IP routing.'
                },
                {
                  term: 'VXLAN-GPO (Group Policy Option)',
                  detail: 'VXLAN encapsulation variant carrying a 24-bit VNID (for Macro-segmentation / VRF isolation) AND a 16-bit SGT (for Micro-segmentation) inside the outer UDP 4789 header.'
                }
              ],
              architectureDetails: [
                'Underlay: Catalyst Center LAN Automation uses PnP + IS-IS (Level-2) with `/30` or `/31` routed links and Loopback0 RLOCs (`ip mtu 9100` jumbo MTU is mandatory to accommodate VXLAN-GPO 50-byte overhead without fragmentation).',
                'Data Plane Packet Walk: Host A (VN=Corp, SGT=10) on Edge-1 sends traffic to Host B (VN=Corp, SGT=20) on Edge-2. Edge-1 checks its local LISP map-cache; if missing, Edge-1 sends a LISP Map-Request to the CP Node, receives Edge-2 RLOC, encapsulates the frame in VXLAN-GPO (VNID=4099, SGT=10), and forwards over the IS-IS underlay.',
                'Anycast Gateway: Every Fabric Edge Node configures the exact same SVI IP and virtual MAC across the entire Fabric Site for each subnet/VN. Endpoints roam seamlessly between closets (wired or via Fabric-enabled C9800 WLC) without changing IP or default gateway.',
                'Macro vs Micro-segmentation: Virtual Networks (VNs) map 1:1 to VRFs (L3 isolation—cannot communicate without an external Firewall or Extranet VN leaking). SGTs enforce role-based SGACLs within a VN using the TrustSec matrix.',
                'Fabric Wireless: Cisco Catalyst 9800 WLC registers wireless clients with the Control Plane node (CP), while APs form CAPWAP control tunnels to WLC and VXLAN data tunnels directly to the local Fabric Edge switch (distributed data plane).'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 SD-Access Edge & LISP Verification Commands',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst Center Provisioned)',
                  code: `! === Verify IS-IS Underlay & MTU ===
show isis neighbors
show clns interface | include line protocol|MTU

! === Verify LISP Control Plane & Endpoint Registration ===
show lisp session
show lisp instance-id 4099 ipv4 map-cache
show lisp instance-id 4099 ipv4 database
show lisp eid-table vrf Corp_VN ipv4 map-cache

! === Verify VXLAN NVE & TrustSec SGT Enforcement ===
show nve peers
show nve vni
show cts role-based permissions from 10 to 20
show cts role-based counters

! === Trace Endpoint Location Across Fabric ===
show access-session interface GigabitEthernet1/0/5 details`
                }
              ],
              expected: 'Simulated evidence (Device tested: 0): `show lisp session` shows `Up` TCP/TLS Pub/Sub sessions to CP nodes, `show lisp eid-table` resolves EID->RLOC, and `show cts role-based counters` confirms SGT policy hits over VXLAN-GPO (distinct from MP-BGP EVPN Type-2/5 forwarding).',
              troubleshooting: [
                {
                  symptom: 'Traffic between wired hosts in different closets drops when packet size > 1450 bytes',
                  causes: [
                    'Underlay switch or intermediate link lacks jumbo MTU (>= 1550 / 9100 bytes), dropping VXLAN-encapsulated frames with DF bit set.'
                  ],
                  resolution: [
                    'Verify `system mtu 9100` (or `mtu 9100` on routed links) end-to-end across all Edge, Intermediate, Control Plane, and Border switches.',
                    'Test underlay path with `ping <remote-rloc> source loopback0 size 1600 df-bit`.'
                  ]
                },
                {
                  symptom: 'Silent host (e.g., printer or static-IP IoT device) unreachable from outside its Edge switch',
                  causes: [
                    'Host has not sent ARP/DHCP/traffic recently, so Edge switch did not register its EID to the LISP Control Plane, or `lisp mobility` dynamic-eid missed it.'
                  ],
                  resolution: [
                    'Verify `show lisp instance-id <id> ipv4 database` on the Edge switch and `show lisp site` on the Control Plane node.',
                    'Confirm `ip device tracking` / `device-tracking` and ARP gleaning are active on the Edge SVI, and check `ip directed-broadcast` / LISP dynamic-EID ping trigger settings.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does Cisco SD-Access use LISP + VXLAN-GPO in the campus instead of BGP EVPN?',
                  a: 'Campus networks experience high endpoint churn (laptops/phones roaming across APs and ports) and require native SGT micro-segmentation. LISP uses a pull/pub-sub directory model (only Edge switches actively talking to an EID cache its mapping, saving TCAM on lower-end access switches) and VXLAN-GPO natively carries the 16-bit TrustSec SGT in the header. BGP EVPN pushes all MAC/IP routes to participating VTEPs, which fits Data Center Leaf-Spine better.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Trace LISP EID-to-RLOC Resolution & VXLAN-GPO Forwarding',
                objectives: [
                  'Inspect LISP Pub/Sub sessions, map-cache population, and VXLAN-GPO SGT tagging between two Fabric Edge nodes.'
                ],
                steps: [
                  'Check `show lisp session` on Edge-1 and Border-1 to confirm TCP/TLS sessions to Control Plane Node are `Up`.',
                  'Ping from Host-1 (Edge-1) to Host-2 (Edge-2) in the same VN.',
                  'Inspect `show lisp eid-table vrf <VN> ipv4 map-cache` on Edge-1 to observe the EID->RLOC entry, and `show cts role-based counters` to confirm SGT policy hit increments.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst Center 2.3.7.x: Provision SD-Access LISP Fabric Network',
                  url: 'https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-campus-lan-wlan-design-guide.html'
                }
              ]
            }
          ]
        },
        {
          id: 'cisco-switching-paths',
          name: 'Cisco Switching Paths, CAM/TCAM & CEF Architecture',
          summary: 'Hardware vs software forwarding internals on IOS-XE: Control/Data/Management planes, Process/Fast/CEF switching, CAM vs TCAM VMR/SDM exhaustion, and FIB/Adjacency rewrite mechanics.',
          topics: [
            {
              id: 'cisco-cef-cam-tcam-paths',
              title: 'Cisco Switching Paths: Control vs Data Plane, CAM/TCAM & CEF (FIB & Adjacency)',
              level: 'Principal',
              studyTime: '3 hrs',
              tags: ['IOS-XE 17.15', 'CEF', 'FIB', 'Adjacency Table', 'CAM', 'TCAM', 'SDM', 'Polarization'],
              overview: 'When hardware forwarding breaks or a switch hits TCAM exhaustion, CLI config checks alone will never reveal the root cause. Principal engineers trace packets across Control, Data, and Management planes, understand Process vs Fast vs CEF topology-based switching, decode CAM/TCAM Value-Mask-Result (VMR) lookups, and diagnose CEF FIB/Adjacency states and load-sharing polarization.',
              keyConcepts: [
                {
                  term: 'Control vs Data vs Management Plane',
                  detail: 'Control Plane (CPU/Route Processor: OSPF, BGP, EIGRP, STP, ARP) builds RIB/ARP and programs hardware tables. Data Plane (ASIC/QFP/UADP) forwards transit packets at line rate. Management Plane (SSH, NETCONF, gNMI, SNMP) handles admin telemetry and punted control traffic.'
                },
                {
                  term: 'Process vs Fast vs CEF Switching',
                  detail: 'Process switching examines every packet on CPU (slowest, full RIB lookup). Fast switching caches the first flow packet in a route cache (`ip route-cache`). CEF (Cisco Express Forwarding) pre-builds hardware FIB + Adjacency tables from RIB/ARP so even the very first packet is hardware-switched.'
                },
                {
                  term: 'CAM vs TCAM (VMR: Value, Mask, Result)',
                  detail: 'CAM (Content Addressable Memory) performs exact binary `0/1` lookups for L2 MAC->port->VLAN mappings (`show mac address-table`). TCAM (Ternary CAM) adds a third `X` (don\'t-care) state to match wildcards in a single clock cycle for ACLs, QoS classification, PBR, and L3 longest-prefix match.'
                },
                {
                  term: 'CEF FIB & Adjacency Table States',
                  detail: 'FIB mirrors the RIB for L3 prefix next-hops; Adjacency Table stores pre-built L2 rewrite headers from ARP/ND. Special adjacencies: `Glean` (connected subnet without ARP yet—punts to CPU to trigger ARP), `Punt` (requires CPU handling), `Drop`/`Discard`/`Null` (blackhole/ACL/Null0).'
                },
                {
                  term: 'CEF Polarization',
                  detail: 'When multiple equal-cost L3 ECMP hops hash using identical 5-tuple inputs and seeds across two tiers of switches, every downstream hop selects the same deterministic link index—leaving parallel ECMP paths completely idle.'
                }
              ],
              architectureDetails: [
                'CAM vs ARP Aging Mismatch Trap: Default CAM aging time is `300` seconds (5 min), while default Cisco ARP timeout is `14,400` seconds (4 hours). Unidirectional flows (e.g., UDP Syslog or NetFlow) without return frames age out of the switch CAM table after 5 minutes while ARP remains valid for 4 hours—turning unicast streams into continuous Unknown Unicast Flooding across the VLAN until `mac address-table aging-time` is tuned or return traffic occurs.',
                'CAM Exhaustion Failure Mode: Unlike IP routing, Layer 2 MAC addresses cannot be summarized. When a CAM table overflows (e.g., MAC flooding attack or flat L2 sprawl), the switch fails open and floods all unknown unicasts like a hub across the broadcast domain.',
                'TCAM Exhaustion & SDM Templates: Each Catalyst 9000 switch partitions finite on-chip TCAM between Security ACLs, QoS, Routing (FIB), and SGT/EVPN via `sdm prefer` templates (reload required). Expanding an ACL with many TCP port ranges (`gt`/`lt`/`range`) consumes multiple LOU (Logical Operation Unit) registers and TCAM entries; if TCAM fills up, IOS-XE punts traffic to CPU (`FED punt`) or falls back to software switching.',
                'Modern IOS-XE Catalyst 9000 enforces CEF permanently in UADP ASICs (`ip cef` cannot be disabled in hardware forwarding paths on C9K, unlike software routers/IOL where `no ip route-cache cef` forces Process/Fast switching for debugging).',
                'Fixing CEF Polarization: IOS-XE uses `ip cef load-sharing algorithm universal` (auto-generates a unique per-router hash seed) or `include-ports source destination` so Tier-1 and Tier-2 ECMP switches compute different bucket hashes.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE CEF, Adjacency, CAM/TCAM & UADP Hardware Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500 & Catalyst 8000)',
                  code: `! === 1. Inspect CEF FIB, Adjacency Rewrites & Special Entries ===
show ip cef 10.10.20.0 255.255.255.0 detail
show ip cef exact-route 10.10.10.5 10.20.30.15
show adjacency detail
show adjacency summary

! === 2. Router-only example on supported images. Verify ASIC hashing separately. ===
ip cef load-sharing algorithm include-ports source destination
! (Verify unique per-box seed & active ECMP hash)
show ip cef platform

! === 3. Inspect CAM Capacity & Tune Aging Time ===
show mac address-table count
show mac address-table aging-time
mac address-table aging-time 900 vlan 110

! === 4. Inspect TCAM Utilization & SDM Partitioning (Catalyst 9000) ===
show sdm prefer
show platform hardware fed switch active fwd-asic resource tcam utilization
show platform software fed switch active acl info summary
show platform software fed switch active punt cause summary`
                }
              ],
              comparisonTable: {
                title: 'Cisco Switching Mechanisms & Memory Lookups Compared',
                headers: ['Mechanism / Memory', 'Lookup Key & Hardware', 'CPU Impact', 'Operational Behavior & Failure Mode'],
                rows: [
                  ['Process Switching', 'Full RIB + ARP lookup per packet on CPU', 'Critical (saturates CPU)', 'Last resort for un-CEFable options; causes extreme jitter/drops'],
                  ['Fast Switching', 'First packet punted; flow cached in software', 'Moderate (first packet)', 'Legacy cache invalidation on topology changes'],
                  ['CEF (FIB + Adjacency)', 'Pre-built hardware FIB + L2 rewrite header', 'Near Zero (line rate)', 'Default hardware path; `Glean` punts unresolved ARPs to CPU'],
                  ['CAM Table', 'Exact `0/1` MAC + VLAN -> Egress Port', 'Zero (ASIC)', '300s default aging vs 4h ARP; floods VLAN if exhausted'],
                  ['TCAM Table', 'Ternary `0/1/X` VMR (ACLs, QoS, PBR, LPM)', 'Zero until full', 'Parallel single-cycle match; overflow punts to CPU (`FED`)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Switch CPU hits 90%+ and `show platform software fed switch active punt cause summary` shows massive `Glean` or `ACL` punts',
                  causes: [
                    'Scanning/worm traffic hitting unallocated IPs in a large `/16` connected SVI triggers thousands of `Glean` adjacencies to CPU for ARP resolution.',
                    'TCAM ACL or Routing region exhausted (`100%` in `tcam utilization`), forcing unmatched flows to punt to software.'
                  ],
                  resolution: [
                    'Verify TCAM capacity with `show platform hardware fed switch active fwd-asic resource tcam utilization`; consolidate ACLs with `object-group` or switch `sdm prefer` profile.',
                    'Rate-limit `Glean` ARP punts via CoPP (`system cpp`) and avoid oversized connected `/16` SVIs on core routers.'
                  ]
                },
                {
                  symptom: 'Half of a 4-link L3 ECMP spine-leaf bundle carries 0% traffic while two links saturate',
                  causes: [
                    'CEF polarization: upstream and downstream routers share the same default hash algorithm and seed, mapping traffic to identical link buckets.'
                  ],
                  resolution: [
                    'Configure `ip cef load-sharing algorithm include-ports source destination` (or `universal`) and verify path selection via `show ip cef exact-route <src> <dst>`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Trace what happens inside CEF when a Catalyst 9500 receives the very first packet for a connected host whose ARP is not yet resolved.',
                  a: 'The FIB entry for the connected `/24` subnet points to a `Glean` adjacency rather than a complete L2 rewrite header. Because no MAC rewrite exists yet, the hardware punts the packet to the CPU (`Glean` punt), which triggers an ARP Request on that SVI (subject to CoPP rate limits). Once the host replies with ARP, the CPU populates the ARP cache and programs a valid Adjacency rewrite entry into the hardware ASIC so all subsequent packets forward at line rate.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why does a 300-second CAM aging timer paired with a 4-hour ARP timeout cause silent broadcast-like flooding in data centers?',
                  a: 'For unidirectional traffic (such as UDP Syslog, NetFlow exports, or asymmetric firewall paths), the switch learns the server\'s MAC only when it sends a packet or ARP reply. After 300 seconds of silence from that server, the switch purges its MAC from the CAM table, while clients still keep its ARP mapping for 4 hours and continue sending unicast frames—forcing the switch to flood those frames out every port in the VLAN.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Inspect CEF Glean->Adjacency Transition, TCAM Utilization & Exact-Route Hashing',
                objectives: [
                  'Observe FIB/Adjacency population from ARP and routing updates, and verify ECMP hash diversification.'
                ],
                steps: [
                  'Clear ARP on a test SVI (`clear ip arp <ip>`), run `show ip cef <subnet> detail` to observe `Glean` adjacency, then ping the host and confirm `show adjacency detail` populates the L2 MAC rewrite.',
                  'Run `show platform hardware fed switch active fwd-asic resource tcam utilization` to audit Security ACL, QoS, and FIB TCAM percentages.',
                  'Test 4 different source/dest TCP flows with `show ip cef exact-route <src> <dst> <src-port> <dst-port>` to confirm ECMP distribution.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst 9000 · IPv4 hardware forwarding resources',
                  url: 'https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/217714-understand-ipv4-hardware-resources-on-ca.pdf'
                }
              ]
            }
          ]
        },
        {
          id: 'cisco-enterprise-campus-qos',
          name: 'Enterprise Architecture, Inter-VLAN Routing & IOS-XE QoS',
          summary: 'Cisco Enterprise modular design (3-tier vs Collapsed Core), Inter-VLAN routing options, VTP/DTP/PAgP pitfalls, and end-to-end IOS-XE MQC QoS (DSCP/CoS, Trust Boundaries, LLQ/CBWFQ, WRED, Policing vs Shaping).',
          topics: [
            {
              id: 'cisco-enterprise-arch-intervlan',
              title: 'Cisco Enterprise Architecture, 3-Tier/Collapsed Core, Inter-VLAN Routing & VTP/DTP/PAgP',
              level: 'Senior',
              studyTime: '2.5 hrs',
              tags: ['Enterprise Architecture', 'Collapsed Core', 'Inter-VLAN', 'SVI', 'VTPv3', 'DTP', 'PAgP', 'LACP'],
              overview: 'Senior network architects must justify physical vs logical modularity—knowing exactly when a 2-tier Collapsed Core hits full-mesh scaling limits (`B x (N - 2)`) and requires a dedicated Core tier, choosing the optimal Inter-VLAN routing model, and eliminating legacy Layer 2 protocol traps like DTP, VTPv1/v2 revision overwrites, and mismatched EtherChannel negotiation.',
              keyConcepts: [
                {
                  term: 'Cisco Enterprise Modular Architecture',
                  detail: 'Divides the network into fault-isolated functional blocks: Enterprise Campus (Access/Distribution/Core + Data Center Spine-Leaf), Enterprise Edge (ISP/VPN/WAN), Service Provider Edge, and Remote Locations (Branches/Cloud OnRamp).'
                },
                {
                  term: '3-Tier Campus vs 2-Tier Collapsed Core',
                  detail: 'Collapsed Core combines Distribution and Core into one chassis pair (ideal for 1–2 buildings). Beyond 2–3 distribution blocks, interconnecting blocks without a Core requires a full mesh (`B x (N - 2)` links across blocks—e.g., 4 blocks x 2 switches = 24 links!), making a dedicated L3 Core mandatory.'
                },
                {
                  term: 'Inter-VLAN Routing Models',
                  detail: 'Router-on-a-Stick (802.1Q subinterfaces on a single WAN/firewall link—hairpin bottleneck), Multilayer Switch SVIs (`interface VlanX`—wire-speed ASIC routing), and Routed Switch Ports (`no switchport`—dedicated L3 P2P uplinks).'
                },
                {
                  term: 'VTPv1/v2 Threat vs VTPv3 / VTP Off',
                  detail: 'VTPv1/v2 blindly overwrites the entire campus `vlan.dat` if a lab switch is plugged in with a higher configuration revision number! Production best practice is `vtp mode off` (or `vtp mode transparent`) or VTPv3 (primary server election + hidden passwords + extended VLAN support).'
                },
                {
                  term: 'DTP & Native VLAN Hardening',
                  detail: 'Dynamic Trunking Protocol (`dynamic auto`/`desirable`) risks unauthorized trunk formation (VLAN hopping). Always set `switchport mode access` or `switchport mode trunk` PLUS `switchport nonegotiate`, and move Native VLAN away from VLAN 1 to an unused parked VLAN.'
                }
              ],
              architectureDetails: [
                'Collapsed Core vs Dedicated Core Math: With 2 distribution switches per building block (`N = 2B`), a full mesh between distribution blocks requires `B * (N - 2)` inter-block links (2 blocks = 4 links, 3 blocks = 12 links, 4 blocks = 24 links), plus exponentially more routing adjacencies. Inserting a dedicated Core pair reduces inter-block cabling to `2 * B` uplinks (`O(N)` scaling) and isolates configuration changes from the backbone.',
                'EtherChannel Negotiation Matrix: LACP (`active`/`active` or `active`/`passive`) is the open IEEE 802.3ad/802.1AX standard; PAgP (`desirable`/`desirable` or `desirable`/`auto`) is Cisco-proprietary (default `non-silent` on `desirable`, `silent` on `auto`); Static `on` (`on`/`on`) sends NO PDUs and risks loops if the peer is misconfigured. Note: `passive`+`passive` and `auto`+`auto` NEVER form a bundle!',
                'Always choose powers of 2 (2, 4, or 8 active links) in an EtherChannel bundle. Because the XOR hash uses the low-order 1, 2, or 3 bits (`00, 01, 10, 11`), a 3-link bundle unevenly distributes flows in a `2:1:1` ratio!',
                'Verify EtherChannel hashing before blaming fiber: use `test etherchannel load-balance interface port-channel <id> ip <src> <dst>` on IOS-XE to confirm which exact physical member port a flow selects.'
              ],
              cliConfigs: [
                {
                  title: 'Campus VLAN/Trunk Hardening, SVI Routing & EtherChannel Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500)',
                  code: `! === 1. Eliminate VTPv1/v2 Overwrite Risk ===
vtp mode off
! Alternative only for an approved VTPv3 lab domain, not part of this off-mode example.
! Configure version 3 and server mode first. Privileged EXEC command: vtp primary vlan

! === 2. Hardened 802.1Q Trunk (No DTP, Dedicated Unused Native VLAN) ===
vlan 999
 name NATIVE_UNUSED_BLACKHOLE
!
interface Port-channel10
 description TRUNK-TO-ACCESS-IDF2
 switchport mode trunk
 switchport nonegotiate
 switchport trunk native vlan 999
 switchport trunk allowed vlan 10,20,110,120

! === 3. Wire-Speed SVI Inter-VLAN Routing ===
ip routing
interface Vlan110
 description CORP_DATA
 ip address 10.10.110.1 255.255.255.0
 no ip redirects
!
! === 4. EtherChannel Hashing & Diagnostics ===
port-channel load-balance src-dst-mixed-ip-port
show etherchannel summary
show interfaces trunk
test etherchannel load-balance interface port-channel 10 ip 10.10.110.50 10.20.30.40`
                }
              ],
              comparisonTable: {
                title: 'Inter-VLAN Routing & EtherChannel Negotiation Reference',
                headers: ['Option / Mode', 'Control Plane / Protocol', 'Throughput & Hardware', 'Production Verdict'],
                rows: [
                  ['Router-on-a-Stick (ROAS)', '802.1Q subinterfaces (`encapsulation dot1Q`)', 'Single physical link; hairpin bandwidth cut by 50%', 'Branch / Firewall DMZ edge only; never campus core'],
                  ['Multilayer SVI (`interface Vlan`)', 'Local L3 interface on switch ASIC', 'Wire-speed hardware CEF switching', 'Standard campus/DC gateway when VLANs exist locally'],
                  ['Routed Switch Port (`no switchport`)', 'Dedicated P2P L3 interface (`/31`)', 'Wire-speed CEF; zero STP overhead', 'Standard for Core/Distribution uplinks & Routed Access'],
                  ['LACP (`active`/`active` or `passive`)', 'IEEE 802.3ad / 802.1AX PDUs', 'Up to 8 active + 8 standby links', 'Mandatory enterprise standard across all vendors'],
                  ['PAgP (`desirable`/`auto`)', 'Cisco proprietary PDUs', 'Up to 8 active links', 'Legacy Cisco-only; avoid in new greenfield designs'],
                  ['Static (`on`/`on`)', 'None (no peer validation)', 'Unconditional bundling', 'Dangerous (silent loops); use only if peer lacks LACP']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'EtherChannel Guard puts ports into `err-disabled` (`%PM-SP-4-ERR_DISABLE: channel-misconfig`)',
                  causes: [
                    'One side of the trunk is configured as `mode on` while the other side is unbundled or mismatched, causing identical BPDUs with different source port IDs to arrive on bundled members.'
                  ],
                  resolution: [
                    'Run `show etherchannel summary` and `show lacp neighbor` on BOTH switches.',
                    'Switch both ends to `channel-group <id> mode active`, verify matching `allowed vlan` and `native vlan`, then `shut` / `no shut` the err-disabled interfaces.'
                  ]
                },
                {
                  symptom: 'SVI `Vlan110` remains `up/down` (`line protocol is down`) after creation',
                  causes: [
                    'VLAN 110 is missing from the local VLAN database (`vlan 110` not created), or zero active access/trunk ports carry VLAN 110 in STP Forwarding state (`autostate` rule).'
                  ],
                  resolution: [
                    'Verify `show vlan id 110` exists and `show interfaces trunk` shows VLAN 110 active/forwarding, or add `no autostate` under `interface Vlan110` if intended as a persistent loopback-like SVI.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why should you always configure an even power-of-2 number of links (2, 4, 8) in an EtherChannel rather than 3 or 5 links?',
                  a: 'Switch ASICs take the XOR hash of the configured fields and read the lowest N bits (1 bit for 2 links, 2 bits for 4 links, 3 bits for 8 links) to index the port-channel table. For 3 links, the ASIC must still evaluate 2 bits (4 buckets: 00, 01, 10, 11) and map two buckets to one link—creating an asymmetric 2:1:1 load imbalance.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How can a junior engineer accidentally wipe out every VLAN in a campus using VTPv2, and how do you permanently prevent it?',
                  a: 'In VTPv1/v2 Server or Client mode, any switch joining the same VTP domain with a higher Configuration Revision Number overwrites the VLAN database of every switch in the domain—even deleting all production VLANs if its database only holds VLAN 1. Prevent it permanently by running `vtp mode off` (or `transparent`) on all Catalyst switches, or using VTPv3 with a single designated Primary Server.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Hardened Trunking, SVI Autostate & EtherChannel Hash Verification',
                objectives: [
                  'Eliminate DTP/VTP exposure, configure SVI routing, and test LACP 2-link XOR hash distribution.'
                ],
                steps: [
                  'Set `vtp mode off` and configure an 802.1Q trunk with `switchport nonegotiate` and `switchport trunk native vlan 999`.',
                  'Create `interface Vlan110` before any port uses VLAN 110 to observe `up/down` autostate, then assign an active port and confirm `up/up`.',
                  'Run `test etherchannel load-balance interface port-channel 10 ip ...` with sequential vs mixed IPs to observe bucket selection.'
                ]
              },
              references: [
                {
                  label: 'Cisco Campus LAN Design & Layer 2 Configuration Guide (IOS-XE 17.15)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg.html'
                },
                {
                  label: 'Cisco Catalyst 9300 · 17.15 Layer 2 and Layer 3 commands',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/command_reference/b_1715_9300_cr/layer_2_3_commands.pdf'
                },
                {
                  label: 'Cisco VTP primary role · IOS XE 17.18 reference',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vtp.html'
                }
              ]
            },
            {
              id: 'cisco-iosxe-qos-mqc',
              title: 'Cisco IOS-XE QoS Architecture: DSCP/CoS, Trust Boundaries, MQC, LLQ/CBWFQ & WRED',
              level: 'Principal',
              studyTime: '3 hrs',
              reviewDate: '2026-12-18',
              designBrief: 'Enforce ingress Trust Boundaries on Catalyst 9000 access ports, apply RFC 4594 DSCP/CoS PHB markings across UADP 2P6Q3T egress queues, and wrap WAN LLQ/CBWFQ/WRED policies inside a sub-rate HQoS parent shaper on Catalyst 8000 QFP routers before carrier policers drop real-time voice.',
              tags: ['IOS-XE 17.15', 'QoS', 'MQC', 'DSCP', 'CoS', 'Trust Boundary', 'LLQ', 'CBWFQ', 'WRED', 'Policing', 'Shaping'],
              overview: 'Throwing raw bandwidth at a link never prevents VoIP/video jitter during micro-bursts or WAN speed mismatches (e.g., 10G LAN feeding a 500M DIA circuit). Principal engineers design end-to-end QoS using strict Ingress Trust Boundaries, RFC 4594 DSCP/CoS markings, Modular QoS CLI (MQC), Low Latency Queuing (LLQ) + CBWFQ, WRED congestion avoidance, and egress Shaping vs ingress Policing.',
              keyConcepts: [
                {
                  term: 'Application SLA Budgets (Voice / Video / Data)',
                  detail: 'Interactive Voice tolerates <= 150ms one-way latency, <= 30ms jitter, and <= 1% packet loss (predictable ~24–100 kbps/call). Interactive Video tolerates <= 150ms latency, <= 30ms jitter, <= 0.1–1% loss with bursty keyframes.'
                },
                {
                  term: 'CoS (802.1p 3-bit) vs DSCP (6-bit PHB)',
                  detail: 'CoS (0–7) lives only in 802.1Q L2 tags and is stripped on L3 hops. DSCP (0–63) persists end-to-end in the IP header: `EF (46)` for Voice, `AF41 (34)` for Interactive Video, `CS3 (24)`/`AF31` for Call Signaling, `AF21 (18)` for Transactional Data, and `CS1 (8)` for Scavenger.'
                },
                {
                  term: 'Trust Boundary',
                  detail: 'The exact ingress edge where untrusted endpoints (PCs/printers) are stripped/re-marked to `DSCP 0` so users cannot spoof `EF 46`, while trusted devices (Cisco IP Phones via CDP/LLDP, APs, or trusted trunks) keep their markings.'
                },
                {
                  term: 'MQC (Modular QoS CLI)',
                  detail: 'Three-stage IOS-XE framework: `class-map` (WHAT traffic to match via DSCP/ACL/NBAR2), `policy-map` (HOW to treat each class—priority, bandwidth, queue-limit, police, shape), and `service-policy` (WHERE to apply input/output).'
                },
                {
                  term: 'LLQ (`priority`) vs CBWFQ (`bandwidth`)',
                  detail: 'CBWFQ guarantees minimum bandwidth percentages via weighted fair queues during congestion. LLQ adds a strict Priority Queue (`priority percent`—keep <= 33% of link!) serviced BEFORE all other queues, inherently policed during congestion so voice never starves control plane/data.'
                },
                {
                  term: 'WRED vs Tail Drop & Policing vs Shaping',
                  detail: 'Tail Drop drops all incoming packets when a queue fills, causing TCP Global Synchronization (all flows back off and burst together). WRED randomly drops lower-precedence TCP packets early to stagger backoffs. Policing drops/re-marks excess traffic (causes TCP retransmits); Shaping buffers excess traffic in a queue (smooths bursts onto slower WAN/CIR circuits).'
                }
              ],
              architectureDetails: [
                'Never configure `priority` (LLQ) without an explicit ceiling (`priority percent 20` or `priority <kbps>`)—an unpoliced strict priority queue can completely starve BGP/OSPF/SSH (`CS6`) and bulk traffic during a burst or loop.',
                'Hierarchical QoS (HQoS) on WAN Edges: Because sub-rate Metro-Ethernet / DIA WAN handoffs run physically at 1G/10G Ethernet while the ISP enforces a 200 Mbps CIR policer, the router interface NEVER sees hardware backpressure! You MUST apply a parent `policy-map` with `shape average 200000000` and nest your child LLQ/CBWFQ/WRED `service-policy` inside it so congestion queues fire on YOUR router before the ISP policer blindly drops EF voice packets.',
                'Legacy `mls qos` (Catalyst 2960/3750) is obsolete on Catalyst 9000 IOS-XE! Catalyst 9000 uses native MQC (`class-map` / `policy-map` / `table-map`) in UADP ASICs with `auto qos` generating standard MQC templates you can inspect and customize.',
                'In enterprise campuses, classify and mark ONCE at the access-switch ingress Trust Boundary, trust DSCP across core/distribution trunks (`trust dscp`), and perform queueing/scheduling ONLY at congestion points (uplink oversubscription or WAN egress).',
                'Architecture & Interview Explanation: Enterprise IOS-XE QoS splits cleanly into edge marking (`table-map` / ingress MQC) and congestion-point scheduling (`2P6Q3T` WTD on campus UADP ports vs 2/3-level HQoS shaping on WAN QFP interfaces). Interviewers test whether you know why parent shaping must sit slightly below carrier CIR (`~95%`) to absorb L2/FCS/QinQ/IPsec overhead before carrier policers fire.',
                'Preconditions: Measure or contractually confirm the carrier CIR, L2 encapsulation overhead (QinQ, PPPoE, IPsec), and voice/video concurrency before sizing `shape average` and `priority percent`; confirm whether access ports attach IP phones (`cdp`/`lldp` trust) or untrusted PCs only, and enable `qos pre-classify` on GRE/IPsec tunnel templates if inner 5-tuples must be matched.',
                'Platform Limits: Catalyst 9200/9300/9500 `UADP` ASICs enforce port-level `2P6Q3T` (or `1P3Q3T` on smaller SKUs) hardware egress queues with shared buffers (`~6–36 MB`) and cannot execute multi-tier per-subinterface HQoS shaping, while Catalyst 9500X (`Silicon One Q200`) shifts to `VoQ` (`80 MB` SRAM + `8 GB` HBM) to eliminate head-of-line blocking; by contrast, Catalyst 8300/8500 and ASR 1000 `QFP` platforms run thousands of hierarchical virtual queues in packet memory for sub-rate CIR and per-tunnel SD-WAN/DMVPN shaping.',
                'Operational Risk Warning: Setting parent `shape average` at `100%` of carrier CIR without overhead headroom leaves burst edges exposed to silent carrier policing drops; leaving `priority` uncapped starves control traffic (`CS6`); and attaching `ACCESS_UNTRUSTED_IN` to a dual-device phone+PC port strips IP phone `EF` markings unless explicit phone trust or voice-VLAN matching is configured.',
                'Deterministic Rollback: Export `show policy-map interface` and running `class-map`/`policy-map` stanzas before applying changes. Roll back cleanly at the interface level via `no service-policy input ACCESS_UNTRUSTED_IN` or `no service-policy output WAN_PARENT_200M`—traffic immediately returns to default pass-through/FIFO behavior with zero link flap.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 Campus Trust Boundary & WAN HQoS (Shaper + LLQ + CBWFQ + WRED)',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / Catalyst 8300)',
                  code: `! === 1. Access Switch Ingress Trust Boundary (Strip Untrusted PC Markings) ===
class-map match-any VOICE_EF
 match dscp ef
class-map match-any VIDEO_AF41
 match dscp af41
class-map match-any SCAVENGER_CS1
 match dscp cs1
!
policy-map ACCESS_UNTRUSTED_IN
 class class-default
  set dscp default
! Attach service-policy input ACCESS_UNTRUSTED_IN only to an isolated PC-only access port.
! Do not reset trusted phone markings on a shared edge without separate classification.
!
! === 2. WAN Edge HQoS Child Policy (LLQ + CBWFQ + WRED) ===
policy-map WAN_CHILD_QUEUING
 class VOICE_EF
  ! LLQ congestion-time policing on the supported WAN router. Not a permanent rate limiter.
  priority percent 20
 class VIDEO_AF41
  bandwidth remaining percent 30
  ! WRED can reduce synchronized TCP losses on supported queues.
  random-detect dscp-based
 class class-default
  bandwidth remaining percent 50
  random-detect dscp-based
!
! === 3. WAN Edge Parent Shaper (Matches 200 Mbps ISP CIR) ===
policy-map WAN_PARENT_200M
 class class-default
  shape average 200000000
   service-policy WAN_CHILD_QUEUING
!
interface GigabitEthernet0/0/0
 bandwidth 200000
 service-policy output WAN_PARENT_200M
!
! === Verify Queue Drops, Priority Hits & WRED ===
show policy-map interface GigabitEthernet0/0/0`
                },
                {
                  title: 'IOS-XE QoS Policy Statistics, UADP Queue Counters & HQoS Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300 / Catalyst 8300)',
                  code: `show policy-map interface GigabitEthernet0/0/0 output
show platform hardware fed switch active qos queue stats interface TwentyFiveGigE1/0/1
show platform hardware qfp active feature qos interface GigabitEthernet0/0/0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! WAN-C8300# show policy-map interface GigabitEthernet0/0/0 output
!  GigabitEthernet0/0/0
!   Service-policy output: WAN_PARENT_200M
!     Class-map: class-default (match-any)
!       Traffic Shaping
!            Target/Average   Byte   Sustain   Excess    Interval  Increment
!              Rate           Limit  bits/int  bits/int  (ms)      (bytes)
!            200000000/200000000 100000 800000 0         4         100000
!       Service-policy : WAN_CHILD_QUEUING
!         Class-map: VOICE_EF (match-any)
!           Priority: 20% (40000 kbps), burst bytes 100000, (total drops) 0
!         Class-map: VIDEO_AF41 (match-any)
!           Bandwidth remaining 30%, random-detect dscp-based, (total drops) 0
!         Class-map: class-default (match-any)
!           Bandwidth remaining 50%, random-detect dscp-based, (total drops) 2419`
                }
              ],
              expected: 'Simulated evidence: `show policy-map interface GigabitEthernet0/0/0 output` proves `WAN_PARENT_200M` shaping active at `200000000 bps` so `WAN_CHILD_QUEUING` drops `2419` packets cleanly via `random-detect dscp-based` in `class-default` while preserving `0` drops on `VOICE_EF` (`priority percent 20`).',
              comparisonTable: {
                title: 'Policing vs Shaping & Queuing Mechanisms',
                headers: ['Tool', 'Behavior on Excess Traffic', 'Buffer / Latency Impact', 'Where to Deploy'],
                rows: [
                  ['Policing (`police`)', 'Drops or remarks excess packets immediately (Token Bucket)', 'Zero buffering delay; triggers TCP drops/retransmits', 'Ingress Trust Boundary / ISP peering enforcement'],
                  ['Shaping (`shape average`)', 'Buffers excess traffic in queues until tokens refill', 'Adds queueing delay; prevents ISP tail drops', 'WAN Egress on sub-rate CIR circuits (HQoS parent)'],
                  ['LLQ (`priority`)', 'Strict low-latency service ahead of all queues (policed ceiling)', '< 5ms queueing jitter; drops if > configured cap', 'Real-time Voice (`EF 46`) & critical interactive control'],
                  ['CBWFQ (`bandwidth`)', 'Guaranteed minimum bandwidth share under congestion', 'Elastic buffering up to `queue-limit`', 'Video (`AF41`), ERP (`AF21`), Signaling (`CS3`)'],
                  ['WRED (`random-detect`)', 'Probabilistically drops TCP early before queue fills', 'Prevents TCP Global Synchronization / bufferbloat', 'TCP-heavy `AF` / `BE` classes (never on UDP Voice `EF`)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'VoIP audio chops during large backups over a 200M ISP circuit connected via 1G handoff, even with `priority percent 20` configured',
                  causes: [
                    'Missing parent `shape average 200000000` HQoS policy! Because the physical interface runs at 1000 Mbps, IOS-XE never experiences congestion locally and skips LLQ queuing—sending 1G bursts straight into the ISP\'s blind 200M policer.'
                  ],
                  resolution: [
                    'Wrap the child queuing policy inside a parent `policy-map` with `shape average 200000000` (set ~95% of CIR to account for L2 overhead) and verify `Output Queue` drops appear in `show policy-map interface` rather than ISP drops.'
                  ]
                },
                {
                  symptom: '`show policy-map interface` shows 0 matches on `VOICE_EF` even though phones send RTP',
                  causes: [
                    'Upstream switchport had an untrusted ingress policy resetting `EF` to `DSCP 0`, or QoS classification occurs after IPsec encryption before `qos pre-classify` is enabled.'
                  ],
                  resolution: [
                    'Check markings end-to-end with EPC/Wireshark, verify Trust Boundary on IP phone access ports (`auto qos voip cisco-phone` / CDP trust), and add `qos pre-classify` on GRE/IPsec tunnel interfaces.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why do you NEVER configure WRED on a Low Latency Queuing (LLQ) Voice (`EF`) class, and why is HQoS Shaping required on sub-rate WAN circuits?',
                  a: 'First, WRED targets TCP flows so individual senders halve their congestion windows before tail-drop occurs; VoIP uses UDP (which does not back off on random drops), so WRED simply degrades voice audio needlessly. Second, on a 1G/10G physical interface with a 200 Mbps ISP CIR, the router\'s NIC never sees physical backpressure and bypasses queuing completely unless a parent `shape average 200M` policy artificially triggers the child LLQ/CBWFQ scheduler.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What breaks on a Catalyst 9300 access switch if an engineer applies an untrusted ingress `set dscp default` policy directly on a port serving both a Cisco IP phone and a PC?',
                  a: 'Attaching `class class-default / set dscp default` unconditionally overwrites `DSCP EF (46)` and `CS3 (24)` packets arriving from the IP phone\'s voice VLAN before they reach the uplink, flattening voice priority to best-effort. On shared phone+PC access ports, use `auto qos voip cisco-phone` (or match the voice VLAN / `trust device cisco-phone` via CDP/LLDP) so only the untrusted PC data VLAN is remarked to `DSCP 0`.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does IOS-XE reject `service-policy output` with hierarchical shaping on a Catalyst 9300/9500 L3 subinterface while executing it cleanly on a Catalyst 8300 QFP WAN router?',
                  a: 'Catalyst 9300/9500 UADP ASICs schedule traffic through fixed `2P6Q3T` physical port egress queues (`8` hardware queues per port) and lack arbitrary per-VLAN/per-subinterface hierarchical shapers (aside from specific C9500 subinterface queuing modes). Catalyst 8300/8500 QFP microcode maintains thousands of software-scheduled virtual queues in packet DRAM, supporting 2- and 3-level HQoS trees per subinterface, VRF, or SD-WAN/DMVPN tunnel.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why is `qos pre-classify` mandatory on GRE/IPsec WAN tunnels when an MQC `policy-map` matches inner TCP/UDP ports or source subnets instead of the outer DSCP header?',
                  a: 'By default, IOS-XE applies egress QoS classification AFTER tunnel encapsulation and IPsec ESP encryption, at which point inner IP addresses and L4 ports are encrypted and unreadable. Enabling `qos pre-classify` on the `interface Tunnel` caches an internal copy of the inner header metadata prior to encryption so the physical egress MQC policy can match inner applications accurately alongside the copied outer ToS/DSCP byte.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Build & Stress-Test HQoS Parent Shaper + Child LLQ/WRED',
                objectives: [
                  'Verify LLQ zero-drop protection for DSCP `EF` traffic while saturating a shaped 50 Mbps link with `class-default` iPerf.'
                ],
                steps: [
                  'Configure `WAN_CHILD_QUEUING` (`EF` `priority percent 20`, `class-default` `bandwidth remaining percent 80` + `random-detect dscp-based`) nested inside a 50M `shape average 50000000` parent policy.',
                  'Saturate the link with 80 Mbps of TCP `DSCP 0` traffic alongside a 2 Mbps `DSCP EF` UDP stream.',
                  'Run `show policy-map interface` and confirm `class-default` records WRED/tail drops while `VOICE_EF` records 0 drops and minimal jitter.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst 9300 · IOS XE 17.15 QoS',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/qos/b_1715_qos_9300_cg.pdf'
                },
                {
                  label: 'Cisco IOS XE · router LLQ concepts, historical guide. Verify target support.',
                  url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/qos_conmgt/configuration/xe-3s/qos-conmgt-xe-3s-book.pdf'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 QoS — Configuring QoS',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_qos.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 QoS — Configuring WRED',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_weighted_random_early_detection.html'
                },
                {
                  label: 'Catalyst 9500X Silicon One Q200 IOS-XE 17.15 QoS Guide',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/qos/b_1715_qos_9500_cg/configuring_qos_c9500x.html'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 2: DATA CENTER SWITCHING (NX-OS NEXUS 9000)
    // =========================================================================
    {
      id: 'datacenter-nxos',
      name: 'Data Center Switching (NX-OS Nexus 9000)',
      icon: '🏛️',
      summary: 'Nexus 9000 NX-OS 10.4(x) Data Center architectures: Virtual Port Channel (vPC) internals, Type-1/Type-2 consistency checks, VXLAN BGP EVPN fabrics, and vPC Anycast VTEP.',
      subcategories: [
        {
          id: 'nxos-vpc-mastery',
          name: 'Virtual Port Channel (vPC) Deep Dive',
          summary: 'Dual-homing servers and switches with independent NX-OS control planes while avoiding loops, orphan-port blackholing, and split-brain failures.',
          topics: [
            {
              id: 'vpc-architecture-failure-modes',
              title: 'Nexus 9000 vPC: Peer-Link, Keepalive, Orphan Ports, Peer-Gateway & Auto-Recovery',
              level: 'Senior',
              studyTime: '3.5 hrs',
              designBrief: 'Design a resilient Nexus 9000 vPC domain separating independent control planes, out-of-band Peer-Keepalive, Peer-Link loop avoidance, orphan-port protection, and deterministic recovery timers (see also nexus-dc-masterclass vPC Mastery).',
              tags: ['NX-OS 10.4', 'Nexus 9000', 'vPC', 'Peer-Gateway', 'Orphan Ports', 'CFS'],
              overview: 'Unlike StackWise Virtual, Cisco vPC keeps two completely independent NX-OS control planes (two separate STP instances, two routing tables, independent upgrades) while presenting a single logical Port-Channel to downstream devices. Understanding every vPC knob—especially Peer-Gateway, Orphan Ports, and the vPC Loop Avoidance Rule—is critical for Nexus 9000 interviews and production DC operations.',
              keyConcepts: [
                {
                  term: 'vPC Peer-Link',
                  detail: 'Dedicated L2 trunk Port-Channel (at least 2x10G/25G/40G/100G ports) carrying Cisco Fabric Services over Ethernet (CFSoE) MAC/ARP/IGMP sync, STP BPDUs, and traffic for single-homed orphan ports or failed member links.'
                },
                {
                  term: 'vPC Peer-Keepalive Link',
                  detail: 'Out-of-band L3 heartbeat link (UDP port 3200 over `mgmt0` or a dedicated L3 VRF—NEVER routed across the Peer-Link!) used strictly to distinguish a dead peer from a Peer-Link failure.'
                },
                {
                  term: 'vPC Loop Avoidance Rule',
                  detail: 'Hardware rule stating that a frame entering a switch via the vPC Peer-Link CANNOT be forwarded out a local vPC member port (unless that vPC member port is down on the remote peer). Prevents duplicate packets and loops on dual-homed hosts.'
                },
                {
                  term: 'Orphan Ports',
                  detail: 'Non-vPC devices/ports connected to only ONE vPC peer. If the Peer-Link goes down, a secondary peer suspends its vPC ports, leaving orphan ports vulnerable unless `vpc orphan-port suspend` is configured.'
                },
                {
                  term: 'Peer-Gateway',
                  detail: 'Allows each vPC peer to act as the active L3 router for packets destined to the OTHER peer\'s router MAC address—eliminating unnecessaryPeer-Link traversal and loop-avoidance drops from NAS/load-balancers (like NetApp/F5) that reply directly to source MACs.'
                }
              ],
              architectureDetails: [
                'Role Election: Lower `role priority` (default 32667) wins Primary; tie-breaker is lower system MAC. Role is NON-PREEMPTIVE: if Primary reloads and comes back, the Operational Secondary stays Operational Primary until it fails.',
                'Peer-Link Failure Scenario: If Peer-Link goes down while Peer-Keepalive is UP, the Operational Secondary immediately shuts down all its vPC member ports (and any SVI/L3 interfaces if `dual-active exclude interface-vlan` is not configured) to prevent dual-active loops.',
                'Split-Brain Scenario: If Peer-Keepalive goes down FIRST, and THEN Peer-Link goes down, neither switch knows if the peer is dead. Both stay active as Primary—creating a classic L2/L3 split-brain.',
                'Peer-Switch (`peer-switch`): Synchronizes the STP Bridge ID between both vPC peers so downstream switches see a single Root Bridge, eliminating STP reconvergence flaps during peer reload.',
                'Auto-Recovery (`auto-recovery`, default 240s): If both switches lose power and ONLY one boots back up (Peer-Link and Peer-Keepalive are both down), the surviving switch brings up its vPC ports after 240 seconds instead of leaving the data center offline indefinitely.',
                'Delay Restore (`delay restore 150` / `delay restore interface-vlan 15`): Holds vPC member ports down after a peer reload until routing (OSPF/BGP) converges and SVIs stabilize, preventing blackholing of return traffic.'
              ],
              cliConfigs: [
                {
                  title: 'Nexus 9000 Production vPC Domain Configuration',
                  platform: 'Cisco NX-OS 10.4 (Nexus 9300-EX/FX/FX2/FX3/GX)',
                  code: `feature vpc
feature lacp
feature interface-vlan
!
vpc domain 100
  role priority 100                ! Set 100 on Peer-1, 200 on Peer-2
  system-priority 1000             ! Same on both peers
  peer-keepalive destination 10.250.0.12 source 10.250.0.11 vrf management
  peer-switch
  peer-gateway
  auto-recovery
  auto-recovery reload-delay 240
  delay restore 120
  delay restore interface-vlan 15
  ip arp synchronize
  ipv6 nd synchronize
!
! === vPC Peer-Link (2x 100G across different ASICs/modules) ===
interface Ethernet1/49-50
  description VPC-PEER-LINK
  channel-group 10 mode active
!
interface port-channel10
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 10,20,30,100
  spanning-tree port type network
  vpc peer-link
!
! === Downstream Dual-Homed Server / Switch ===
interface Ethernet1/1
  channel-group 21 mode active
!
interface port-channel21
  switchport
  switchport mode trunk
  switchport trunk allowed vlan 10,20
  spanning-tree port type edge trunk
  vpc 21
!
! === Single-Homed Orphan Server Port ===
interface Ethernet1/10
  switchport mode access
  switchport access vlan 10
  spanning-tree port type edge
  vpc orphan-port suspend`
                },
                {
                  title: 'vPC Health & Verification Commands',
                  platform: 'Cisco NX-OS 10.4',
                  code: `show vpc brief
show vpc role
show vpc peer-keepalive
show vpc orphan-ports
show cfs peers`
                }
              ],
              expected: 'Simulated evidence (Device tested: 0): `show vpc brief` reports Peer adjacency formed ok and Peer-Keepalive alive over `vrf management`, `show vpc role` distinguishes Operational Primary vs Secondary (non-preemptive), and `show vpc orphan-ports` confirms single-homed ports under `vpc orphan-port suspend`.',
              troubleshooting: [
                {
                  symptom: 'Traffic from a Load Balancer / NAS drops when reaching the Secondary vPC peer',
                  causes: [
                    '`peer-gateway` is missing on the vPC domain; the NAS sends L3 return packets directly to Peer-1\'s physical MAC while hashing onto Peer-2\'s LACP link, forcing Peer-2 to send the packet across the Peer-Link where it hits a vPC Loop Avoidance drop or suboptimal path.'
                  ],
                  resolution: [
                    'Enable `peer-gateway` inside `vpc domain <id>` on BOTH vPC peers (also configure `layer3 peer-router` if routing protocols peer over vPC SVIs).'
                  ]
                },
                {
                  symptom: 'Active-Active routing drops packets across a vPC peer when peering OSPF/BGP over a vPC VLAN',
                  causes: [
                    'Routing over a vPC to an external L3 router without `layer3 peer-router` causes TTL/MAC or peer-link traversal failures on NX-OS.'
                  ],
                  resolution: [
                    'Best practice: run L3 routing over dedicated non-vPC routed P2P links (`no switchport`). If routing over a vPC SVI is unavoidable, configure `layer3 peer-router` under `vpc domain` on both peers.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Explain the vPC Loop Avoidance Rule and why a dual-homed server still receives traffic from an orphan port if its local link to Peer-1 fails.',
                  a: 'The vPC Loop Avoidance Rule prohibits a packet received over the vPC Peer-Link from exiting a local vPC member port. Normally, an orphan port on Peer-1 sends traffic to Peer-1, and if Peer-1 has a healthy local vPC link to the server, it forwards directly. If Peer-1\'s local link to the server fails, Peer-1 sends the frame across the Peer-Link to Peer-2; because the server\'s corresponding vPC port on Peer-1 is down, NX-OS dynamically lifts the loop avoidance exception for that vPC on Peer-2 so the frame reaches the server.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why should the vPC Peer-Keepalive link NEVER traverse the vPC Peer-Link?',
                  a: 'If the Peer-Keepalive rides over the Peer-Link, a single Peer-Link failure simultaneously kills both the Peer-Link and the Peer-Keepalive—causing a dual-active split-brain where neither peer can tell whether the other is dead or merely isolated.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: vPC Failover, Orphan Port Suspension & Peer-Gateway Validation',
                objectives: [
                  'Deploy a Nexus 9000 vPC pair with `peer-switch`, `peer-gateway`, `auto-recovery`, and `vpc orphan-port suspend`.'
                ],
                steps: [
                  'Verify `show vpc brief` shows Peer adjacency formed and Peer-Keepalive alive over `vrf management`.',
                  'Confirm `show vpc role` shows Operational Primary vs Secondary.',
                  'Shut down the Peer-Link Port-Channel on the Secondary switch; observe Secondary vPC ports and `vpc orphan-port suspend` ports immediately suspend while Primary continues forwarding.'
                ]
              },
              references: [
                {
                  label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide, Release 10.4(x) — vPC',
                  url: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html'
                }
              ]
            },
            {
              id: 'vpc-consistency-checks',
              title: 'vPC Type-1 vs Type-2 Consistency Checks & Split-Brain Recovery',
              level: 'Senior',
              studyTime: '2 hrs',
              designBrief: 'Distinguish global, interface, and per-VLAN Type-1 vPC consistency checks from silent Type-2 trunk allowed-VLAN mismatches and design a deterministic split-brain detection and recovery runbook.',
              tags: ['NX-OS 10.4', 'vPC Consistency', 'Type-1', 'Type-2', 'Split-Brain'],
              overview: 'One of the highest-yield troubleshooting topics on Nexus 9000 is understanding vPC Consistency Checks. A Type-1 mismatch immediately suspends vPCs or VLANs, whereas a Type-2 mismatch silently logs a syslog warning while actively blackholing traffic.',
              keyConcepts: [
                {
                  term: 'Type-1 Consistency Check',
                  detail: 'Critical parameters that MUST match between vPC peers. A global Type-1 mismatch suspends ALL vPCs on the Secondary peer; a per-interface Type-1 mismatch suspends that specific vPC (or with `graceful consistency-check`, only on Secondary).'
                },
                {
                  term: 'Type-2 Consistency Check',
                  detail: 'Parameters that generate a syslog warning (`%VPC-2-VPC_CONSISTENCY_CHECK_FAILED`) when mismatched but do NOT suspend the vPC—most notably `switchport trunk allowed vlan` mismatches.'
                },
                {
                  term: 'Graceful Consistency-Check',
                  detail: 'Enabled by default on modern NX-OS; ensures that upon a Type-1 mismatch, only the Secondary peer suspends the vPC while the Primary keeps forwarding, avoiding a total outage.'
                }
              ],
              architectureDetails: [
                'Common Global Type-1 triggers: STP mode (`rapid-pvst` vs `mst`), STP Bridge Assurance (`spanning-tree port type network` on non-peer-link ports), QoS queueing policies, and LACP system-priority mismatch.',
                'Common Interface Type-1 triggers: Interface speed/duplex, port mode (`access` vs `trunk`), native VLAN ID, MTU size, and STP port type (`edge` vs `normal`).',
                'Why Type-2 (`allowed vlan`) is dangerous: Suppose VLAN 50 is created and allowed on Peer-1 vPC 20, but forgotten on Peer-2 vPC 20. The vPC stays UP (`Type-2`), so the server hashes 50% of VLAN 50 packets onto Peer-2—which silently drops them!',
                'VLAN Consistency Exception: If an interface has `vlan` suspended due to a VLAN missing from the Peer-Link trunk, vPC suspends ONLY that VLAN on the vPC (`show vpc` shows `VLANs suspended`), not the entire Port-Channel.'
              ],
              cliConfigs: [
                {
                  title: 'Inspecting vPC Type-1 & Type-2 Consistency Parameters',
                  platform: 'Cisco NX-OS 10.4',
                  code: `show vpc consistency-parameters global
show vpc consistency-parameters interface port-channel 21
show vpc consistency-parameters vlans
!
! Verify graceful consistency-check status
show vpc | include Graceful|Consistency`
                }
              ],
              expected: 'Simulated evidence (Device tested: 0): `show vpc consistency-parameters global` and `show vpc consistency-parameters interface port-channel 21` show matching Local/Peer values (`success`), whereas any Type-2 `Allowed VLANs` mismatch keeps the vPC UP while logging a syslog warning.',
              comparisonTable: {
                title: 'vPC Type-1 vs Type-2 Consistency Checks',
                headers: ['Category', 'Example Parameters', 'Action on Mismatch', 'Operational Risk'],
                rows: [
                  ['Type-1 (Global)', 'STP Mode, Bridge Assurance, System QoS, VXLAN NVE config', 'Suspends ALL vPCs on Secondary (with graceful check)', 'Immediate traffic shift to Primary; half bandwidth lost'],
                  ['Type-1 (Interface)', 'MTU, Native VLAN, Access/Trunk mode, Speed/Duplex, STP Port Type', 'Suspends affected vPC on Secondary', 'Link down on Secondary; single-homed via Primary'],
                  ['Type-1 (Per-VLAN)', 'VLAN missing on Peer-Link or STP state mismatch', 'Suspends only the mismatched VLAN(s) on vPC', 'Partial VLAN outage across vPC member'],
                  ['Type-2', 'Trunk Allowed VLANs list, SVI IP/HSRP, IGMP snooping', 'Syslog warning ONLY; vPC remains UP', 'Silent 50% packet loss (blackhole) on hashing!']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Intermittent 50% packet loss to a dual-homed VM/server in a newly added VLAN',
                  causes: [
                    'New VLAN was added to `switchport trunk allowed vlan` on vPC Primary and Peer-Link, but missed on vPC Secondary (Type-2 mismatch).'
                  ],
                  resolution: [
                    'Run `show vpc consistency-parameters interface port-channel <id>` and compare `Local Value` vs `Peer Value` for `Allowed VLANs`.',
                    'Add the missing VLAN to the Secondary peer port-channel and confirm `Consistency Status: success`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Which is harder to detect in production: a Type-1 or a Type-2 vPC consistency failure, and why?',
                  a: 'A Type-2 failure (such as mismatched `allowed vlan` lists) is far harder to catch and causes stealthier outages. Type-1 suspends the port-channel and triggers clear LACP/link-down alerts, whereas Type-2 keeps the vPC UP and actively forwarding—causing 50% intermittent packet loss whenever LACP hashes flows onto the peer missing that VLAN.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Trigger & Diagnose Type-1 MTU and Type-2 VLAN Mismatches',
                objectives: [
                  'Observe exact NX-OS behavior for Type-1 vs Type-2 consistency failures.'
                ],
                steps: [
                  'Change MTU to 9216 on only Peer-2\'s vPC Port-Channel 21; check `show vpc` and `show vpc consistency-parameters interface port-channel 21`.',
                  'Restore MTU, then add VLAN 99 to Peer-1\'s allowed trunk list only; verify vPC stays UP while `Allowed VLANs` shows `Type 2` mismatch.'
                ]
              },
              references: [
                {
                  label: 'Cisco Nexus 9000 NX-OS Interfaces Guide 10.4(x) — vPC Consistency Checks',
                  url: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html'
                }
              ]
            }
          ]
        },
        {
          id: 'nxos-vxlan-evpn',
          name: 'VXLAN BGP EVPN on NX-OS 10.4',
          summary: 'Modern Spine-Leaf Data Center fabric: underlay routing, multicast/ingress BUM replication, MP-BGP EVPN Type-2/3/5 routes, Distributed Anycast Gateway, and vPC VTEP integration.',
          topics: [
            {
              id: 'vxlan-evpn-underlay-control-plane',
              title: 'VXLAN EVPN Underlay, BUM Replication, Type-2/Type-5 Routes & Anycast Gateway',
              level: 'Principal',
              studyTime: '4 hrs',
              designBrief: 'Engineer a routed Spine-Leaf VXLAN BGP EVPN fabric on Nexus 9000 (NX-OS 10.4): pair OSPF/eBGP underlay (MTU 9216) and PIM Anycast RP or Type-3 Ingress Replication with MP-BGP EVPN (`retain route-target all` on Spine RRs), Symmetric IRB (L2VNI + L3VNI), and Distributed Anycast Gateway.',
              tags: ['NX-OS 10.4', 'VXLAN', 'BGP EVPN', 'Anycast RP', 'Type-2', 'Type-5', 'Symmetric IRB'],
              overview: 'VXLAN BGP EVPN is the industry-standard Data Center fabric on Nexus 9000. It pairs an IP routed Spine-Leaf Clos underlay with an MP-BGP EVPN control plane and VXLAN Symmetric Integrated Routing and Bridging (IRB) data plane—delivering stretched L2 mobility, optimal L3 east-west routing via Distributed Anycast Gateway, and multi-tenant VRF isolation.',
              keyConcepts: [
                {
                  term: 'Underlay (OSPF vs eBGP)',
                  detail: 'Provides reachability between Leaf VTEP Loopbacks (`loopback0`) and Spine RPs. OSPF (Area 0, `point-to-point`, MTU 9216) is simple and widely deployed with iBGP EVPN overlay; eBGP underlay uses unique ASNs per Leaf/shared Spine ASN with `next-hop-unchanged`.'
                },
                {
                  term: 'Anycast RP (PIM ASM) vs Ingress Replication',
                  detail: 'For BUM (Broadcast, Unknown Unicast, Multicast) traffic: Anycast RP with PIM ASM maps each L2VNI to a multicast group (scales well, requires PIM in underlay); Ingress Replication (`ingress-replication protocol bgp`) uses BGP EVPN Type-3 IMET routes so VTEPs unicast-replicate BUM without underlay multicast.'
                },
                {
                  term: 'EVPN Type-2 (MAC/IP) & ARP Suppression',
                  detail: 'Advertises learned endpoint MACs and MAC+IP pairs via MP-BGP EVPN. Enables local VTEPs to answer ARP requests from their ARP Suppression cache rather than flooding ARP broadcasts across the fabric.'
                },
                {
                  term: 'EVPN Type-3 (IMET) & Type-5 (IP Prefix)',
                  detail: 'Type-3 (Inclusive Multicast Ethernet Tag) builds the Ingress Replication BUM flooding tree per L2VNI. Type-5 advertises IP subnets/prefixes (e.g., `/24` or external Border routes) directly into the L3VNI for routed inter-subnet/external reachability.'
                },
                {
                  term: 'Symmetric IRB & L3VNI',
                  detail: 'Every tenant VRF has one dedicated L3VNI (`associate-vrf`) mapped to a transit VLAN/SVI. Both ingress and egress Leaf switches perform an L3 lookup: Ingress Leaf routes from L2VNI -> L3VNI, encapsulates with Egress Leaf\'s Router MAC (`rmac`), and Egress Leaf routes L3VNI -> destination L2VNI.'
                },
                {
                  term: 'Distributed Anycast Gateway',
                  detail: 'Every Leaf hosting a VLAN configures the exact same SVI IP and global `fabric forwarding anycast-gateway-mac` (e.g., `2020.0000.00aa`). VMs always hit their local Leaf for first-hop routing.'
                }
              ],
              architectureDetails: [
                'Symmetric IRB Packet Walk (VM-A in VLAN 10 on Leaf-1 -> VM-B in VLAN 20 on Leaf-2, same Tenant VRF-A): VM-A ARPs for Anycast Gateway, sends frame to Leaf-1. Leaf-1 routes via VRF-A, hits EVPN host route (`/32` Type-2 from Leaf-2) pointing to Leaf-2 VTEP IP with L3VNI 50001 and Leaf-2 Router MAC. Leaf-1 replaces inner DMAC with Leaf-2 RMAC, wraps in VXLAN (VNI 50001), sends across Spine. Leaf-2 decapsulates, sees its RMAC + L3VNI 50001, performs L3 lookup in VRF-A, rewrites MACs, and delivers to VM-B on VLAN 20.',
                'Always configure `nv overlay evpn`, `feature vn-segment-vlan-based`, `feature bgp`, and `feature interface-vlan` on NX-OS 10.4 Leaf switches. On Spines acting as BGP Route-Reflectors (with OSPF underlay), configure `retain route-target all` because Spines do not instantiate tenant VRFs/VNIs locally.',
                'Anycast RP (`ip pim anycast-rp <RP-VIP> <Spine-1-Lo>`) shares active multicast source state between Spines using MSDP-free native NX-OS PIM registers, ensuring RP redundancy without SPOF.',
                'Enable `suppress-arp` on L2VNI members under `interface nve1` (requires `host-reachability protocol bgp` and `hardware access-list tcam region arp-ether` carved on older Gen1/EX platforms if needed; check TCAM on NX-OS 10.4).'
              ],
              cliConfigs: [
                {
                  title: 'Nexus 9000 Leaf VXLAN BGP EVPN Configuration (NX-OS 10.4)',
                  platform: 'Cisco NX-OS 10.4(x)',
                  code: `feature ospf
feature bgp
feature pim
feature interface-vlan
feature vn-segment-vlan-based
feature nv overlay
nv overlay evpn
!
fabric forwarding anycast-gateway-mac 2020.0000.00aa
!
! === Underlay Interfaces (MTU 9216, OSPF + PIM) ===
interface Ethernet1/1
  description TO-SPINE-1
  no switchport
  mtu 9216
  ip address 10.1.1.1/31
  ip ospf network point-to-point
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
  no shutdown
!
interface loopback0
  description VTEP-SOURCE-AND-BGP-RID
  ip address 10.255.0.11/32
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
!
! === L2VNI & L3VNI VLAN Mappings ===
vlan 10
  name TENANT_A_WEB
  vn-segment 10010
vlan 901
  name TENANT_A_L3VNI
  vn-segment 50001
!
vrf context TENANT_A
  vni 50001
  rd auto
  address-family ipv4 unicast
    route-target both auto
    route-target both auto evpn
!
! === L3VNI SVI & Distributed Anycast Gateway SVI ===
interface Vlan901
  no shutdown
  vrf member TENANT_A
  ip forward
!
interface Vlan10
  no shutdown
  vrf member TENANT_A
  ip address 10.10.10.1/24
  fabric forwarding mode anycast-gateway
!
! === NVE Tunnel Interface ===
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback0
  member vni 50001 associate-vrf
  member vni 10010
    suppress-arp
    mcast-group 239.1.1.10
!
! === MP-BGP EVPN Control Plane ===
router bgp 65100
  router-id 10.255.0.11
  neighbor 10.255.0.1
    remote-as 65100
    update-source loopback0
    address-family l2vpn evpn
      send-community
      send-community extended
  vrf TENANT_A
    address-family ipv4 unicast
      advertise l2vpn evpn
!
evpn
  vni 10010 l2
    rd auto
    route-target import auto
    route-target export auto`
                },
                {
                  title: 'NX-OS 10.4 VXLAN EVPN Verification',
                  platform: 'Cisco NX-OS 10.4',
                  code: `show nve peers
show nve vni
show bgp l2vpn evpn summary
show bgp l2vpn evpn route-type 2
show bgp l2vpn evpn route-type 5
show l2route evpn mac all
show l2route evpn mac-ip all
show ip arp suppression-cache detail`
                }
              ],
              expected: 'Simulated evidence (Device tested: 0): `show nve peers` reports `UP` remote VTEPs, `show bgp l2vpn evpn route-type 2`/`5` confirms imported EVPN host and prefix routes with RMAC, and `show ip arp suppression-cache detail` verifies suppressed ARP entries.',
              troubleshooting: [
                {
                  symptom: 'BGP EVPN routes appear on Spine RR (`show bgp l2vpn evpn`) but are missing on remote Leaf switches',
                  causes: [
                    'Spine Route-Reflector lacks `retain route-target all` under `address-family l2vpn evpn`, causing it to drop EVPN routes because it has no local VRF/VNI matching the Route Targets.'
                  ],
                  resolution: [
                    'Add `retain route-target all` under `router bgp <ASN>` -> `address-family l2vpn evpn` on every Spine RR.',
                    'Also verify `send-community extended` is present on BOTH Spine and Leaf BGP neighbors—without extended communities, Route Targets are stripped.'
                  ]
                },
                {
                  symptom: 'ARP requests from VM-A fail to resolve VM-B across VTEPs when `suppress-arp` is active',
                  causes: [
                    'VM-B is silent (has not sent traffic/ARP so remote Leaf did not learn MAC-IP Type-2 route) or `ip arp` / L2-L3 binding is missing on remote Leaf SVI.'
                  ],
                  resolution: [
                    'Check `show ip arp suppression-cache detail` and `show l2route evpn mac-ip all`.',
                    'Ensure `interface Vlan10` exists with `fabric forwarding mode anycast-gateway` on the remote Leaf so it triggers ARP gleaning.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does Symmetric IRB require an L3VNI while Asymmetric IRB does not, and why is Symmetric IRB preferred at scale?',
                  a: 'In Asymmetric IRB, the ingress Leaf must host BOTH the source and destination L2VNIs locally to perform the L3 lookup before bridging across the VXLAN tunnel—forcing every Leaf to configure every tenant VLAN (poor MAC/VLAN scale). In Symmetric IRB, both ingress and egress Leafs perform L3 routing using a shared per-tenant L3VNI, so a Leaf only needs the VLANs locally attached to its own ports.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Deploy 2-Spine 2-Leaf VXLAN BGP EVPN Fabric with Symmetric IRB',
                objectives: [
                  'Configure OSPF+PIM Anycast RP underlay, MP-BGP EVPN with `retain route-target all`, and Symmetric IRB across two tenant VLANs.'
                ],
                steps: [
                  'Bring up OSPF + PIM between Leafs and Spines and confirm `show ip pim rp` shows the Anycast RP IP.',
                  'Configure BGP EVPN peering and L2VNI 10010 / 10020 + L3VNI 50001 on both Leafs.',
                  'Verify `show nve peers` shows `UP` and test ping between Host-1 (VLAN 10 on Leaf-1) and Host-2 (VLAN 20 on Leaf-2); inspect `show bgp l2vpn evpn route-type 2`.'
                ]
              },
              references: [
                {
                  label: 'Cisco Nexus 9000 NX-OS VXLAN Configuration Guide, Release 10.4(x)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-104x/m_configuring_vxlan_bgp_evpn.html'
                }
              ]
            },
            {
              id: 'vpc-anycast-vtep-border',
              title: 'vPC + VXLAN Anycast VTEP, Fabric Peering & Border Leaf Integration',
              level: 'Principal',
              studyTime: '3 hrs',
              designBrief: 'Design redundant vPC VXLAN Leaf and Border Leaf pairs on Nexus 9000 using shared secondary Anycast VIP + unique Primary IP (`advertise-pip` and `advertise virtual-rmac`), distinguishing Cisco NX-OS release/platform-dependent vPC Fabric Peering from standards-based EVPN ESI-LAG.',
              tags: ['NX-OS 10.4', 'vPC Anycast VTEP', 'vPC Fabric Peering', 'advertise-pip', 'Border Leaf'],
              overview: 'Dual-homing servers into a VXLAN EVPN fabric on Nexus 9000 uses vPC Anycast VTEP (unlike Juniper/Arista EVPN ESI-LAG). Both vPC peers share a secondary IP on Loopback0 as a virtual VTEP—introducing crucial nuances around `advertise-pip`, orphan port reachability, vPC Fabric Peering, and Border Leaf external routing.',
              keyConcepts: [
                {
                  term: 'vPC Anycast VTEP',
                  detail: 'Both vPC Leaf peers configure identical secondary `/32` IP addresses on `loopback0` (sourced by `nve1`). Remote VTEPs see one logical VTEP IP reachable via Spine ECMP.'
                },
                {
                  term: 'advertise-pip & Virtual RMAC',
                  detail: 'Configures the vPC VTEP to advertise EVPN Type-5 IP Prefix routes and non-vPC (orphan) Type-2 routes using its Primary IP (PIP) and unique system MAC, while vPC-attached hosts use the Anycast VIP and virtual RMAC (`advertise virtual-rmac`).'
                },
                {
                  term: 'vPC Fabric Peering (NX-OS 10.4)',
                  detail: 'Eliminates the physical dedicated Peer-Link cables between vPC Leaf switches; instead, CFS control traffic and Peer-Link forwarding ride over a dedicated VXLAN `virtual peer-link` through the Spines.'
                },
                {
                  term: 'Border Leaf (External Connectivity)',
                  detail: 'Dedicated VTEP pair running VRF-Lite (eBGP per tenant VRF) or SR-MPLS/IP handoff to external WAN/firewalls, redistributing external prefixes into EVPN Type-5 routes (`advertise l2vpn evpn`).'
                }
              ],
              architectureDetails: [
                'Why `advertise-pip` matters: Without `advertise-pip`, an orphan server connected ONLY to vPC-Leaf-1 gets advertised behind the Anycast VIP. A remote Leaf could hash traffic to vPC-Leaf-2, forcing traffic across the Peer-Link (or failing if Peer-Link is congested). Even worse, external Type-5 routes from a vPC Border Leaf must use PIP so return traffic lands on the exact Border switch holding the external BGP peer.',
                'When `advertise-pip` is enabled under `router bgp` (`address-family l2vpn evpn`) and `interface nve1`, you MUST also configure `advertise virtual-rmac` under `router bgp` so symmetric IRB packets addressed to the vPC virtual RMAC are accepted by both peers.',
                'vPC Fabric Peering (`virtual peer-link` via underlay DSCP/QoS prioritized tunnel) saves front-panel 100G ports on Top-of-Rack Leafs and eliminates physical peer-link cabling constraints across racks, while still requiring a vPC Peer-Keepalive (via mgmt0 or Spine L3).'
              ],
              cliConfigs: [
                {
                  title: 'vPC Anycast VTEP with advertise-pip on NX-OS 10.4',
                  platform: 'Cisco NX-OS 10.4(x)',
                  code: `interface loopback0
  ip address 10.255.0.11/32        ! Unique Primary IP (PIP) on Leaf-1 (.12 on Leaf-2)
  ip address 10.255.0.100/32 secondary  ! Shared Anycast VTEP VIP on BOTH peers
  ip router ospf UNDERLAY area 0.0.0.0
  ip pim sparse-mode
!
interface nve1
  no shutdown
  host-reachability protocol bgp
  source-interface loopback0
  advertise virtual-rmac
!
router bgp 65100
  address-family l2vpn evpn
    advertise-pip
!
! === Verify PIP vs VIP Advertisements ===
show nve interface nve 1 detail
show bgp l2vpn evpn route-type 5`
                }
              ],
              expected: 'Simulated evidence (Device tested: 0): `show nve interface nve 1 detail` shows both Primary IP (PIP) and Secondary IP (Anycast VIP), while `show bgp l2vpn evpn route-type 5` confirms Type-5 external and orphan Type-2 routes use PIP rather than shared VIP.',
              comparisonTable: {
                title: 'vPC VXLAN Interconnect Options (NX-OS 10.4)',
                headers: ['Feature', 'Traditional vPC Peer-Link + VXLAN', 'vPC Fabric Peering (Virtual Peer-Link)'],
                rows: [
                  ['Inter-Leaf Physical Cables', 'Required (2x dedicated 40G/100G ports)', 'None required (uses Spine underlay links)'],
                  ['Front-Panel Port Savings', 'Consumes 2+ ports per ToR pair', 'Reclaims all ports for servers/uplinks'],
                  ['CFS & Peer-Link Traffic Path', 'Direct Leaf-to-Leaf link', 'Encapsulated over Spine fabric (QoS DSCP 56)'],
                  ['Supported Roles', 'Access Leafs & Border Leafs', 'Access Leafs (check 10.4 release notes for Border limits)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Traffic to external Border Leaf via EVPN Type-5 blackholes intermittently on one vPC Border peer',
                  causes: [
                    '`advertise-pip` or `advertise virtual-rmac` is missing on the vPC Border Leaf pair, causing asymmetric next-hop resolution across the Anycast VIP.'
                  ],
                  resolution: [
                    'Configure `advertise-pip` under `router bgp -> address-family l2vpn evpn` and `advertise virtual-rmac` under `interface nve1` on both Border Leafs.',
                    'Verify `show bgp l2vpn evpn route-type 5` shows the unique PIP (`10.255.0.11` / `.12`) as BGP Next-Hop rather than the shared VIP.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'In a vPC VXLAN EVPN fabric, why is `advertise-pip` required on Border Leafs and helpful for Orphan Ports?',
                  a: 'Without `advertise-pip`, a vPC pair advertises all routes—including external Type-5 prefixes and single-homed orphan MACs—with the shared Anycast VIP as next-hop. If only Border-1 has reachability to an external subnet (or only Leaf-1 connects to an orphan host), remote Leafs hashing to Peer-2 force traffic over the Peer-Link or drop it. `advertise-pip` tags Type-5 and orphan Type-2 routes with each switch\'s unique Primary IP.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Verify PIP vs Anycast VIP Next-Hops on vPC Border Leafs',
                objectives: [
                  'Configure secondary Anycast VIP on `loopback0`, enable `advertise-pip`, and inspect BGP EVPN Type-2 vs Type-5 next-hops.'
                ],
                steps: [
                  'Configure a vPC Leaf pair with secondary `loopback0` IP `10.255.0.100/32` and attach one dual-homed vPC host + one single-homed orphan host.',
                  'Enable `advertise-pip` and `advertise virtual-rmac`.',
                  'On a remote Leaf, run `show bgp l2vpn evpn` and confirm the vPC host resolves to `10.255.0.100` while the orphan host and Type-5 external prefix resolve to the owning switch\'s PIP.'
                ]
              },
              references: [
                {
                  label: 'Nexus 9000 NX-OS 10.4(x) VXLAN Guide — Configuring vPC Multi-Homing & Fabric Peering',
                  url: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_multisite_93x.html'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 3: ENTERPRISE ROUTING & CATALYST SD-WAN
    // =========================================================================
    {
      id: 'routing-sdwan',
      name: 'Enterprise Routing & Catalyst SD-WAN',
      icon: '🔀',
      summary: 'Production IOS-XE BGP & OSPF hardening (BFD, NSF/Graceful Restart, RPKI, VRF-Lite) alongside Cisco Catalyst SD-WAN (Manager, Controller, Validator, OMP, TLOCs, and AAR).',
      subcategories: [
        {
          id: 'iosxe-routing-hardening',
          name: 'IOS-XE BGP & OSPF Production Hardening',
          summary: 'Carrier-grade routing resiliency, sub-second BFD failure detection, prefix filtering, and VRF-Lite segmentation on Catalyst 8000 / 9500.',
          topics: [
            {
              id: 'iosxe-bgp-ospf-bfd-nsf',
              title: 'IOS-XE BGP & OSPF Production Hardening: BFD, NSF/Graceful Restart, Route-Maps & VRF-Lite',
              level: 'Senior',
              studyTime: '3 hrs',
              designBrief: 'Harden production IOS-XE BGP and OSPF edges using hardware-offloaded BFD, NSF/Graceful Restart coordination, strict anti-transit prefix-lists and AS-path filters, GTSM (ttl-security), maximum-prefix protection, and VRF-Lite segmentation across Catalyst 8300 QFP and Catalyst 9500 UADP cores.',
              tags: ['IOS-XE 17.15', 'BGP', 'OSPF', 'BFD', 'Graceful Restart', 'VRF-Lite', 'RPKI'],
              overview: 'Default BGP and OSPF configurations are fragile in production: BGP waits 180 seconds by default to detect a dead peer over an L2 transport, accepts unrestricted prefixes, and leaks routes unintentionally. Hardening IOS-XE routing with BFD, NSF/Graceful Restart, strict Prefix-Lists/Route-Maps, `maximum-prefix`, and VRF-Lite is mandatory for core WAN and enterprise edge routers.',
              keyConcepts: [
                {
                  term: 'BFD (Bidirectional Forwarding Detection)',
                  detail: 'Protocol-independent sub-second liveness detection (e.g., 50ms x 3 = 150ms) offloaded to forwarding hardware/NPU on Catalyst 8000/9000, triggering immediate OSPF/BGP convergence without waiting for protocol hold timers.'
                },
                {
                  term: 'NSF / Graceful Restart (RFC 4724)',
                  detail: 'Allows a router undergoing a control plane switchover (SSO/xFSU) to keep forwarding packets while instructing BGP/OSPF peers to retain stale routes temporarily instead of blackholing traffic.'
                },
                {
                  term: 'BFD + Graceful Restart Caveat',
                  detail: 'If BFD runs in software or stops responding during a control plane reload without Echo/C-bit signaling, BFD drops immediately and overrides Graceful Restart—forcing peers to tear down the session! Hardware-offloaded BFD with C-bit (`Control Plane Independent`) or `nsf` coordination is required.'
                },
                {
                  term: 'BGP Security Controls',
                  detail: 'Inbound/outbound `ip prefix-list` + `route-map`, `neighbor maximum-prefix` (with `restart` threshold), GTSM (`ttl-security hops 1` for eBGP), TCP-AO / MD5 authentication, and RPKI origin validation (`bgp rpki server`).'
                },
                {
                  term: 'VRF-Lite',
                  detail: 'Multi-VRF routing without MPLS (`vrf definition`) using separate subinterfaces (`.100`, `.200`) per tenant/zone—isolating Guest, Corp, PCI, and IoT routing tables across campus/WAN handoffs.'
                }
              ],
              architectureDetails: [
                'Always apply `bgp log-neighbor-changes`, `bgp deterministic-med`, and `no bgp default ipv4-unicast` on IOS-XE BGP routers so IPv4 unicast neighbors must be explicitly activated inside `address-family ipv4` (preventing accidental route advertisement when adding IPv6 or VPNv4 peers).',
                'On eBGP peers to ISPs, filter BOTH inbound (reject bogons, RFC 1918, default/own prefixes) and outbound (strictly permit ONLY your exact owned PI/PA aggregate blocks via `prefix-list` + `as-path access-list ^$` so you never become a transit AS!).',
                'For OSPF hardening: configure `passive-interface default` and explicitly enable `no passive-interface` only on routed P2P links, set `ip ospf network point-to-point` on `/30`/`/31` Ethernet links to eliminate unnecessary DR/BDR elections, and enable SHA-256 HMAC authentication (`ip ospf authentication key-chain`).',
                'VRF-Lite route leaking without an external firewall can be performed cleanly using BGP `import map` / `export map` with Route Targets (`rd` + `route-target`), avoiding static `ip route vrf A ... global` loops.',
                'Architecture & Interview Explanation: Hardware-offloaded BFD decouples sub-second forwarding liveness (`100 ms x 3 = 300 ms`) from slow BGP (`60/180s`) and OSPF (`10/40s`) timers, while `no bgp default ipv4-unicast`, GTSM (`ttl-security hops 1`), `maximum-prefix`, and symmetric inbound/outbound route-maps contain blast radius. Interviewers probe whether you recognize that software-CPU BFD without C-bit support overrides and aborts Graceful Restart during SSO.',
                'Preconditions: Confirm ISP prefix ownership (`PL_OUTBOUND_CORP`), expected ISP received-prefix scale before activating `maximum-prefix`, peer BFD interval minimums and C-bit capability before coupling BFD with `bgp graceful-restart` or OSPF `nsf`, and globally unique VRF Route Distinguishers (`rd`) across multi-tenant cores.',
                'Platform Limits: Catalyst 9500 (`UADP 3.0`, `256K–512K` IPv4 FIB routes depending on model/SDM; `Network Advantage` required for BGP/VRF-Lite; ~256–512 hardware BFD sessions) cannot safely hold multiple ~950K-route full Internet DFZ tables (except `C9500X` Q200 up to ~2M FIB), whereas Catalyst 8300/8500 and ASR 1000 (`QFP`) scale multi-million route DRAM/FIB tables, deep hardware BFD/TCP-AO sessions, and high VRF-Lite/IPsec scale.',
                'Operational Risk Warning: Enabling `maximum-prefix 50000` without `warning-only` on an ISP session that suddenly sends a full ~950K DFZ feed tears down the peer into `Idle (PfxCt)`; omitting outbound `PL_OUTBOUND_*` + `^$` filtering turns a dual-homed enterprise into an accidental Internet transit AS; and pairing un-offloaded BFD with NSF/GR turns a planned supervisor switchover into a hard adjacency reset.',
                'Deterministic Rollback: Archive `show bgp vrf CORP summary`, `show ip ospf neighbor`, and `show bfd neighbors` before applying filters. Stage policy changes using Route Refresh (`clear bgp ... soft out/in`); roll back immediately by restoring the previous `route-map` bindings or issuing `no neighbor <ip> fall-over bfd` without rebuilding the entire BGP process.'
              ],
              cliConfigs: [
                {
                  title: 'Hardened IOS-XE eBGP + OSPF + BFD + VRF-Lite Template',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 9500)',
                  code: `vrf definition CORP
 rd 65100:10
 address-family ipv4
 exit-address-family
!
key chain OSPF_HMAC
 key 1
  key-string 7 <REDACTED>
  cryptographic-algorithm hmac-sha-256
!
interface TenGigabitEthernet0/0/0.10
 description ISP-A-EBGP-CORP
 encapsulation dot1Q 10
 vrf forwarding CORP
 ip address 198.51.100.2 255.255.255.252
 bfd interval 100 min_rx 100 multiplier 3
!
ip prefix-list PL_OUTBOUND_CORP seq 10 permit 203.0.113.0/24
ip prefix-list PL_INBOUND_ISP seq 10 deny 10.0.0.0/8 le 32
ip prefix-list PL_INBOUND_ISP seq 20 deny 172.16.0.0/12 le 32
ip prefix-list PL_INBOUND_ISP seq 30 deny 192.168.0.0/16 le 32
ip prefix-list PL_INBOUND_ISP seq 40 deny 203.0.113.0/24 le 32
ip prefix-list PL_INBOUND_ISP seq 100 permit 0.0.0.0/0 le 24
!
route-map RM_ISP_IN permit 10
 match ip address prefix-list PL_INBOUND_ISP
 set local-preference 200
!
route-map RM_ISP_OUT permit 10
 match ip address prefix-list PL_OUTBOUND_CORP
!
router bgp 65100
 bgp log-neighbor-changes
 bgp deterministic-med
 no bgp default ipv4-unicast
 bgp graceful-restart
 !
 address-family ipv4 vrf CORP
  network 203.0.113.0 mask 255.255.255.0
  neighbor 198.51.100.1 remote-as 64512
  neighbor 198.51.100.1 description ISP-A
  neighbor 198.51.100.1 password 7 <REDACTED>
  neighbor 198.51.100.1 ttl-security hops 1
  neighbor 198.51.100.1 fall-over bfd
  neighbor 198.51.100.1 maximum-prefix 50000 80 restart 10
  neighbor 198.51.100.1 route-map RM_ISP_IN in
  neighbor 198.51.100.1 route-map RM_ISP_OUT out
  neighbor 198.51.100.1 soft-reconfiguration inbound`
                },
                {
                  title: 'Hardened BGP, BFD, Graceful Restart & VRF-Lite Operational Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 9500)',
                  code: `show bgp vrf CORP summary
show bgp vrf CORP neighbors 198.51.100.1 | include Graceful|BFD|Prefix|TTL
show bgp vrf CORP neighbors 198.51.100.1 advertised-routes
show bfd neighbors details
!
! === Simulated IOS-XE CLI Output (offline model) ===
! WAN-C8300# show bgp vrf CORP summary
! Neighbor        V           AS MsgRcvd MsgSent   TblVer  InQ OutQ Up/Down  State/PfxRcd
! 198.51.100.1    4        64512     842     119       45    0    0 04:12:19        1
!
! WAN-C8300# show bgp vrf CORP neighbors 198.51.100.1 | include Graceful|BFD|Prefix|TTL
!   Graceful Restart Capability: advertised and received
!   BFD is configured. BFD peer is Up. Using BFD to detect fast fallover (C-bit enabled)
!   Maximum prefixes allowed 50000 (warning-threshold 80%, restart 10 min)
!   External BGP neighbor may be up to 1 hop away (GTSM enabled, min TTL 254).
!
! WAN-C8300# show bgp vrf CORP neighbors 198.51.100.1 advertised-routes
!      Network          Next Hop            Metric LocPrf Weight Path
!  *>  203.0.113.0/24   0.0.0.0                  0         32768 i`
                }
              ],
              expected: 'Simulated evidence: `show bgp vrf CORP summary` reports `198.51.100.1` `Established` (`PfxRcd: 1`), `show bgp vrf CORP neighbors` confirms `BFD peer is Up (C-bit enabled)`, `Graceful Restart` negotiated, and `GTSM` (`min TTL 254`) active, while `advertised-routes` proves only `203.0.113.0/24` is exported.',
              comparisonTable: {
                title: 'IOS-XE BGP & OSPF Production Hardening Controls',
                headers: ['Hardening Control', 'Threat / Failure Mitigated', 'IOS-XE Mechanism', 'Operational Caveat'],
                rows: [
                  ['Hardware BFD (`fall-over bfd`)', '180s BGP / 40s OSPF slow L2-path detection', '`bfd interval 100 min_rx 100 multiplier 3`', 'Requires C-bit / hardware offload when paired with NSF/GR'],
                  ['GTSM (`ttl-security hops 1`)', 'Off-path remote TCP RST / BGP hijack attempts', 'Requires incoming IP TTL >= `255 - hops` (`254`)', 'Both eBGP peers MUST configure GTSM symmetrically'],
                  ['Anti-Transit Filtering', 'Accidental ISP transit AS or bogon/private route leak', 'Inbound `prefix-list` + outbound own aggregate/`^$`', 'Verify `advertised-routes` after every `route-map` edit'],
                  ['`maximum-prefix` Protection', 'ISP accidental full-DFZ leak exhausting RIB/FIB', '`maximum-prefix 50000 80 restart 10`', 'Test expected route count first or use `warning-only` initially'],
                  ['VRF-Lite Segmentation', 'Cross-tenant/zone route leakage without MPLS', '`vrf definition` + `.1q` subifs + BGP RT import', 'Requires `Network Advantage` on Catalyst 9000 switches']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'BGP peering establishes (`Established`) then immediately drops with `%BGP-5-ADJCHANGE: ... Maximum Prefix exceeded`',
                  causes: [
                    'Upstream ISP advertised full DFZ (~950k routes) instead of default-only/customer-only, tripping `maximum-prefix 50000` protection.'
                  ],
                  resolution: [
                    'Verify received routes before filtering (`show bgp vpnv4` / ISP ticket), adjust `ip prefix-list` or coordinate with ISP to send default + partial only.',
                    'Recover the idle session with `clear bgp ipv4 unicast 198.51.100.1` once fixed.'
                  ]
                },
                {
                  symptom: 'OSPF neighbor stuck in `EXSTART` or `EXCHANGE` after WAN circuit upgrade',
                  causes: [
                    'MTU mismatch across the WAN circuit or Tunnel interface.'
                  ],
                  resolution: [
                    'Test path MTU with `ping <peer> size 1500 df-bit`, align interface `ip mtu` on both sides, and avoid `ip ospf mtu-ignore` unless strictly temporary during maintenance.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can enabling BFD actually break BGP Graceful Restart / xFSU during a control plane reload?',
                  a: 'BFD packets are tracked at millisecond intervals. If BFD is not hardware-offloaded or fails to set the Control-Plane Independent (C) bit, the peer stops receiving BFD hellos during a reload/switchover and immediately declares the link dead—tearing down the BGP/OSPF session and purging Graceful Restart stale routes. Proper hardware BFD or `nsf` integration is required.',
                  difficulty: 'Principal'
                },
                {
                  q: 'In a dual-homed enterprise eBGP edge running IOS-XE, why must you pair `no bgp default ipv4-unicast` with both an explicit outbound `prefix-list` and an `^$` AS-path filter?',
                  a: '`no bgp default ipv4-unicast` ensures newly defined neighbors (such as IPv6, VPNv4, or L2VPN EVPN peers) do not automatically activate in the IPv4 unicast address family and inherit unintended route advertisements. Pairing an explicit outbound `prefix-list` (matching only your owned PA/PI prefixes) with `ip as-path access-list 10 permit ^$` provides defense-in-depth so routes learned from ISP-A can never be re-advertised to ISP-B—preventing your enterprise from becoming an Internet transit AS.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does OSPF `passive-interface default` combined with `ip ospf network point-to-point` and HMAC-SHA-256 key-chains harden a Catalyst 9500/8300 routing core far better than plain area authentication?',
                  a: '`passive-interface default` blocks rogue OSPF adjacencies on all user/server SVIs by default unless explicitly opted in on routed links, preventing route-injection attacks from access ports. `ip ospf network point-to-point` removes unnecessary DR/BDR elections on `/30`/`/31` links, while `key-chain` with `hmac-sha-256` replaces weak legacy MD5 with cryptographic SHA-256 and supports hitless timed key rollover.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Compare Catalyst 9500 UADP versus Catalyst 8300 QFP hardware suitability when designing a dual-ISP eBGP edge that also enforces VRF-Lite segmentation and hardware BFD.',
                  a: 'Catalyst 9500 (`UADP 3.0`) switches excel as high-density campus cores running VRF-Lite, OSPF, hardware BFD, and default-only/partial BGP (`<= 256K–512K` FIB routes depending on model/SDM), whereas ingesting two full ~950K Internet DFZ tables exhausts UADP FIB/TCAM unless upgraded to `C9500X` Q200 (`~2M` routes). Catalyst 8300/8500 (`QFP`) edge routers store multi-million routes in packet DRAM, enforce deep HQoS shaping and IPsec, and serve as the dedicated WAN eBGP border.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Harden eBGP with GTSM, Prefix-Lists, Max-Prefix & BFD',
                objectives: [
                  'Configure a multi-VRF eBGP peer with strict anti-transit filtering, BFD, and test `maximum-prefix` tripping.'
                ],
                steps: [
                  'Configure VRF `CORP` eBGP peering with `ttl-security hops 1`, `fall-over bfd`, and inbound/outbound `prefix-list` + `route-map`.',
                  'Inject 15 test prefixes from the peer router with `maximum-prefix 10` set locally; observe the protective shutdown and syslog alert.',
                  'Verify outbound advertisement strictly permits only `203.0.113.0/24` via `show bgp vrf CORP neighbors 198.51.100.1 advertised-routes`.'
                ]
              },
              references: [
                {
                  label: 'Cisco IOS XE 17 IP Routing: BGP Configuration Guide',
                  url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_bgp/configuration/xe-17/irg-xe-17-book/configuring-a-basic-bgp-network.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring BGP',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bgp.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring BFD',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_bidirectional_forwarding_detection.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring VRF-Lite',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_lite.html'
                },
                {
                  label: 'Cisco IOS-XE 17 IP Routing — BGP Nonstop Forwarding (NSF) Awareness',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-nsf-awareness.html'
                }
              ]
            }
          ]
        },
        {
          id: 'catalyst-sdwan',
          name: 'Cisco Catalyst SD-WAN (Manager, Controller, Validator)',
          summary: 'Modern SD-WAN overlay architecture using Catalyst SD-WAN Manager/Controller/Validator, OMP, TLOCs, BFD over IPsec, and Application-Aware Routing (AAR).',
          topics: [
            {
              id: 'sdwan-control-plane-omp',
              title: 'Catalyst SD-WAN Architecture: Manager, Validator, Controller, OMP & TLOCs',
              level: 'Senior',
              studyTime: '3.5 hrs',
              tags: ['Catalyst SD-WAN', 'SD-WAN Manager', 'SD-WAN Controller', 'SD-WAN Validator', 'OMP', 'TLOC'],
              overview: 'Cisco Catalyst SD-WAN (rebranded from Viptela vManage/vSmart/vBond starting in 20.12+/IOS-XE 17.12+) separates the management, orchestration, control, and data planes cleanly. Understanding certificate-authenticated DTLS/TLS control tunnels, OMP route/TLOC distribution, and key exchange without traditional IKE is fundamental for senior WAN architects.',
              keyConcepts: [
                {
                  term: 'Catalyst SD-WAN Manager (formerly vManage)',
                  detail: 'Single-pane-of-glass management plane (Configuration Groups, Feature Profiles, Policy Builder, Telemetry/Analytics, Software Lifecycle). Does NOT sit in the control or data forwarding path.'
                },
                {
                  term: 'Catalyst SD-WAN Validator (formerly vBond)',
                  detail: 'Orchestration plane holding a public IP (or 1:1 NAT). Authenticates every Controller, Manager, and Edge router via Root CA / Enterprise PKI certificates, handles NAT traversal (STUN-like public IP/port discovery), and tells Edges which Controllers to connect to.'
                },
                {
                  term: 'Catalyst SD-WAN Controller (formerly vSmart)',
                  detail: 'Centralized Control Plane running Overlay Management Protocol (OMP) over DTLS/TLS tunnels to WAN Edges. Computes and pushes routing, security, and Application-Aware Routing (AAR) policies—acting like a supercharged BGP Route Reflector.'
                },
                {
                  term: 'OMP (Overlay Management Protocol)',
                  detail: 'TCP-based routing protocol (over DTLS/TLS) exchanging three route types: OMP Routes (vRoutes—LAN prefixes), TLOC Routes (Transport Locators—next-hop WAN interfaces), and Service Routes (inserted firewalls/load balancers).'
                },
                {
                  term: 'TLOC (Transport Locator)',
                  detail: 'Uniquely identifies a WAN Edge tunnel termination point via a 3-tuple: `(System-IP, Color, Encapsulation)`—for example `(10.255.1.10, biz-internet, ipsec)`.'
                }
              ],
              architectureDetails: [
                'Control Plane Bring-up: Edge boots -> resolves Validator FQDN -> forms temporary DTLS tunnel to Validator -> exchanges org-name & signed certs -> Validator returns Controller + Manager IPs and Edge\'s own public NAT IP/port -> Edge establishes permanent DTLS/TLS tunnels to Controllers and Manager, then tears down the Validator tunnel.',
                'Data Plane IPsec Without IKE: Catalyst SD-WAN Edges do NOT run IKEv1/IKEv2 point-to-point negotiation across branches! Each Edge generates symmetric AES-256-GCM encryption keys locally, pushes them inside its TLOC advertisement over the encrypted OMP control channel to the Controller, and the Controller distributes keys to authorized peer Edges—giving massive O(N) key scale.',
                'TLOC Colors: Colors represent transport types (`mpls`, `metro-ethernet`, `biz-internet`, `lte`, `gold`). Private colors (`mpls`, `metro-ethernet`, `private1-6`) attempt direct peering using private underlay IPs; public colors use post-NAT public IPs discovered by Validator.',
                'TLOC Extension: Allows a single-WAN-connected router in a dual-router branch (Edge-1 on MPLS, Edge-2 on INET) to borrow the neighbor\'s transport over a dedicated local L3 interface, giving both routers active-active dual-path resiliency.',
                'Service VRFs (VPN 1–511, 513–65527) vs VPN 0 (Transport/Underlay VRF) vs VPN 512 (Out-of-Band Management VRF): Strict VRF separation prevents underlay internet routes from leaking into corporate service routing tables.'
              ],
              cliConfigs: [
                {
                  title: 'Catalyst 8000V/8300 SD-WAN Edge (cEdge) Control & OMP Verification',
                  platform: 'Cisco IOS-XE SD-WAN 17.15',
                  code: `! === Verify Control Connections (Manager, Validator, Controller) ===
show sdwan control connections
show sdwan control local-properties

! === Inspect OMP Peering, Routes & TLOCs ===
show sdwan omp peers
show sdwan omp routes
show sdwan omp tlocs
show sdwan omp summary

! === Verify Data Plane IPsec SAs & Encryption Keys ===
show sdwan ipsec outbound-connections
show sdwan ipsec inbound-connections
show sdwan ipsec local-sa

! === Inspect Running SD-WAN Config Template ===
show sdwan running-config`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'WAN Edge stuck in `challenge` or `DTLSSetupFail` / `ORGNMMISMATCH` when onboarding',
                  causes: [
                    'System clock drift (NTP out of sync causes TLS certificate validation failure).',
                    'Organization Name mismatch between Edge, Validator, and Manager, or missing Root CA chain.',
                    'Firewall blocking UDP 12346–12426 (DTLS) or TCP 23456 (TLS) to Validator/Controllers.'
                  ],
                  resolution: [
                    'Run `show sdwan control connections-history` on the cEdge to read the exact `Local Error` and `Remote Error` reason codes (e.g., `CRTREJ`, `ERR_CERT`, `DTLSTMOUT`).',
                    'Verify `show clock` matches UTC NTP time, confirm `system organization-name` matches exactly (case-sensitive), and test UDP/TCP reachability to Validator.'
                  ]
                },
                {
                  symptom: 'OMP routes are received in `show sdwan omp routes` as `C,R` (Chosen, Resolved) but missing from `show ip route vrf 10`',
                  causes: [
                    'TLOC Next-Hop (`Color`) is unreachable, BFD session to remote TLOC is `down`, or `restrict` color mismatches across transport.'
                  ],
                  resolution: [
                    'Check `show sdwan omp routes detail` to inspect `Status` (`Inv` = Invalid TLOC).',
                    'Verify `show sdwan bfd sessions` between local and remote TLOC colors; ensure `restrict` is not blocking MPLS-to-Internet peering intentionally.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'How does Catalyst SD-WAN scale IPsec encryption across 1,000+ branches without full-mesh IKEv2 CPU exhaustion?',
                  a: 'Catalyst SD-WAN eliminates point-to-point IKE negotiation entirely. Each WAN Edge router generates its own data plane AES-256-GCM keys and advertises them inside its TLOC attributes over its single TLS/DTLS OMP connection to the Catalyst SD-WAN Controller. Peers simply pull the remote TLOC key from OMP and build IPsec SAs immediately—reducing key exchange from O(N^2) to O(N).',
                  difficulty: 'Senior'
                },
                {
                  q: 'What is the operational difference between a private TLOC color (like `mpls`) and a public TLOC color (like `biz-internet`)?',
                  a: 'For public colors, the Edge uses the post-NAT IP and UDP port discovered by the Catalyst SD-WAN Validator when building IPsec tunnels. For private colors, the Edge uses its raw local pre-NAT IP address—assuming private WAN reachability without NAT between peers. Using a private color behind an ISP CGNAT/PAT firewall will break data plane IPsec tunnels unless configured with `nat` or switched to a public color.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Inspect OMP Route/TLOC Resolution & IPsec Key Distribution',
                objectives: [
                  'Trace how a service-side subnet becomes an OMP route mapped to two TLOCs and installed into a cEdge RIB.'
                ],
                steps: [
                  'Run `show sdwan control connections` on a cEdge and confirm state `up` to Controller (vSmart) and Manager (vManage).',
                  'Run `show sdwan omp routes vpn 10` and `show sdwan omp tlocs` to correlate each prefix with its `(System-IP, Color, Encap)` TLOC.',
                  'Check `show sdwan ipsec outbound-connections` to verify active SPIs and AES-GCM encryption to remote peers without any IKEv2 SA configured.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst SD-WAN Onboarding & Control Components Compatibility (20.15)',
                  url: 'https://www.cisco.com/c/en/us/support/routers/sd-wan/products-installation-and-configuration-guides-list.html'
                }
              ]
            },
            {
              id: 'sdwan-bfd-aar-policies',
              title: 'BFD Over IPsec Tunnels, Application-Aware Routing (AAR) & Centralized Policies',
              level: 'Principal',
              studyTime: '3 hrs',
              tags: ['Catalyst SD-WAN', 'BFD', 'Application-Aware Routing', 'AAR', 'SLA', 'Centralized Policy'],
              overview: 'Application-Aware Routing (AAR) is the signature capability of Catalyst SD-WAN: continuously measuring packet loss, latency, and jitter across encrypted IPsec tunnels using BFD probes, and steering critical applications (voice, ERP, SaaS) away from brownout transports before users notice degradation.',
              keyConcepts: [
                {
                  term: 'BFD Over IPsec Tunnels',
                  detail: 'Runs inside every data plane IPsec tunnel between TLOC pairs. Serves two roles: (1) fast liveness detection (`hello-interval` x `multiplier`) for blackout failover, and (2) carrying timestamped echo probes to measure loss, latency, and jitter for AAR.'
                },
                {
                  term: 'AAR Poll Interval & Multiplier',
                  detail: 'Defines the rolling evaluation window for SLA compliance. Default is 600,000 ms (10 min) x 6 = 60 minutes (far too slow for modern voice!). Production designs tune this down (e.g., 60,000 ms x 3 = 3 minutes or `app-route` fast SLA timers) to react quickly without flapping.'
                },
                {
                  term: 'SLA Class & Preferred Color',
                  detail: 'Defines acceptable thresholds (e.g., Voice: Loss <= 1%, Latency <= 150ms, Jitter <= 30ms) and preferred transport color (`mpls` primary, `biz-internet` backup).'
                },
                {
                  term: 'Fallback-to-Best-Path vs Strict Drop',
                  detail: 'When NO tunnel meets the SLA class, default AAR selects any available path (or `backup-sla-preferred-color`); configuring `strict` drops non-compliant traffic rather than letting sensitive traffic degrade a backup circuit.'
                },
                {
                  term: 'Centralized Control Policy vs Data Policy',
                  detail: 'Control Policies run on the SD-WAN Controller to alter OMP route/TLOC tables (Hub-and-Spoke, Regional Mesh, Service Chaining). Data Policies are pushed via OMP to Edges to inspect packets (L3/L4/App-ID NBAR2) for DIA NAT, QoS, or traffic engineering.'
                }
              ],
              architectureDetails: [
                'BFD Blackout vs AAR Brownout Math: Blackout detection takes `hello-interval * multiplier` (e.g., 1000ms * 7 = 7 seconds on Internet, 300ms * 3 = 900ms on MPLS). Brownout (AAR) takes `poll-interval * multiplier`—meaning if you leave defaults (10m * 6), an app stays on a 5% packet-loss link for an entire hour!',
                'Do NOT set `app-route poll-interval` too aggressively (e.g., 5 seconds) over noisy broadband/LTE links, or AAR will continuously ping-pong TCP sessions between MPLS and Internet, breaking stateful flows.',
                'Policy Evaluation Order on cEdge: Ingress Data Policy -> Routing Lookup (OMP/AAR) -> Egress Data Policy / QoS -> IPsec Encapsulation. If a Centralized Data Policy sets a specific `set local-tloc`, it overrides AAR unless AAR is explicitly combined.',
                'Direct Internet Access (DIA) with NBAR2 App-Aware Firewall/SIG: Centralized Data Policies match SaaS apps (Microsoft 365, Zoom, Salesforce) using Deep Packet Inspection (DPI) and `nat vpn 0` directly out the local `biz-internet` TLOC—avoiding costly MPLS backhaul to a central Hub.'
              ],
              cliConfigs: [
                {
                  title: 'Inspecting BFD SLA Metrics & AAR Path Selection on cEdge',
                  platform: 'Cisco IOS-XE SD-WAN 17.15',
                  code: `! === Check BFD Liveness & Measured Loss / Latency / Jitter ===
show sdwan bfd sessions
show sdwan bfd summary
show sdwan app-route stats summary
show sdwan app-route sla-class

! === Verify Active AAR & Centralized Data Policy Pushed from Controller ===
show sdwan policy from-vsmart
show sdwan policy data-policy-filter
show sdwan policy app-route-policy-filter

! === Simulate / Verify Packet Path for Specific App Flow ===
show sdwan tunnel statistics
show platform hardware qfp active feature sdwan datapath statistics`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Voice calls experience choppy audio (3% packet loss on MPLS), yet AAR never shifts traffic to Internet',
                  causes: [
                    'Default `app-route poll-interval` (10 min) and `multiplier` (6) require 60 minutes of SLA violation before triggering.',
                    'AAR policy matches wrong DSCP/VPN or `preferred-color` is misnamed.'
                  ],
                  resolution: [
                    'Tune BFD `app-route poll-interval` to `60000` (1 min) and `multiplier` to `3`–`5` in the BFD System/Transport profile.',
                    'Run `show sdwan app-route stats` to confirm real-time bucket loss/latency averages against `show sdwan app-route sla-class`.'
                  ]
                },
                {
                  symptom: 'SD-WAN Data Policy for DIA fails to break out Microsoft 365 locally',
                  causes: [
                    'Application DPI (`NBAR2`) failed to classify the first TCP SYN packets before routing decision was cached, or `nat` is missing on the `VPN 0` Internet interface.'
                  ],
                  resolution: [
                    'Enable `app-visibility` / Cloud OnRamp SaaS probes or match destination IP/FQDN prefix-lists (`data-prefix-list`) in addition to DPI.',
                    'Confirm `ip nat outside` / Manager `NAT` toggle is enabled on the `VPN 0` public transport interface.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why can leaving default AAR BFD timers cause a severe voice outage during an MPLS brownout, and how do you tune them safely?',
                  a: 'Default AAR uses a 10-minute `poll-interval` with a `multiplier` of 6—meaning an MPLS link must violate the SLA for 60 consecutive minutes before AAR fails over. Tuning `poll-interval` to 60,000 ms (1 min) and `multiplier` to 3 achieves a 3-minute brownout reaction while smoothing out brief micro-bursts so flows do not oscillate.',
                  difficulty: 'Principal'
                },
                {
                  q: 'What is the difference between a Centralized Control Policy and a Centralized Data Policy in Catalyst SD-WAN?',
                  a: 'A Centralized Control Policy executes on the SD-WAN Controller to modify OMP advertisements (controlling topology like Hub-and-Spoke, TLOC preference, or Service Insertion). A Centralized Data Policy is pushed via OMP to the Edge routers to examine individual packets in the data plane (applying AAR, DIA NAT, QoS marking, or ACL drops).',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Trigger Brownout Failover Using AAR & WAN Emulator',
                objectives: [
                  'Configure an AAR policy for Voice (Loss < 1%, Latency < 100ms) preferring `mpls` over `biz-internet`, inject 3% loss, and verify automatic steering.'
                ],
                steps: [
                  'In SD-WAN Manager, create an SLA Class (`Loss 1%`, `Latency 100ms`, `Jitter 20ms`) and attach it to an AAR Policy matching DSCP 46 (EF).',
                  'Tune BFD `app-route poll-interval` to 60000ms and `multiplier` to 2.',
                  'Inject 3% packet loss on the MPLS underlay link; monitor `show sdwan app-route stats` until the average crosses 1% and confirm traffic shifts to `biz-internet`.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst SD-WAN Policies Configuration Guide (IOS XE 17)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/policies/ios-xe-17/policies-book-xe/application-aware-routing.html'
                }
              ]
            }
          ]
        },
        {
          id: 'eigrp-pbr-redundancy',
          name: 'EIGRP DUAL, Policy-Based Routing (PBR) & Switch HA (RPR/SSO/NSF)',
          summary: 'Principal-level EIGRP Named Mode, Wide 64-bit metrics, DUAL feasibility & SIA prevention, Policy-Based Routing (PBR), FHRP tuning (HSRPv1/v2, GLBP), and Catalyst Supervisor HA modes (RPR/RPR+/SSO/NSF).',
          topics: [
            {
              id: 'cisco-eigrp-dual-wide-metrics',
              title: 'EIGRP Architecture: DUAL Mathematics, Classic vs Wide Metrics, Named Mode & RTP',
              level: 'Principal',
              studyTime: '3 hrs',
              reviewDate: '2026-12-18',
              designBrief: 'Engineer deterministic EIGRP Named Mode routing with 64-bit Wide Metrics (`metric rib-scale`), strict DUAL Feasibility Condition (`RD < FD`) verification, `variance` unequal-cost multipath, HMAC-SHA-256 neighbor authentication, and stub/summary SIA query boundaries across Catalyst 9500 and Catalyst 8300 topologies.',
              tags: ['IOS-XE 17.15', 'EIGRP', 'DUAL', 'Wide Metrics', 'Named Mode', 'RTP', 'SIA', 'Variance'],
              overview: 'In a large EIGRP network, test the DUAL feasibility condition before assuming that variance provides a backup. Compare the resolution of classic and wide metrics, distinguish the topology metric from its scaled RIB value and bound the query domain during failure.',
              keyConcepts: [
                {
                  term: 'Reliable Transport Protocol (RTP — IP Protocol 88)',
                  detail: 'EIGRP\'s transport engine directly atop IPv4/IPv6 using multicast `224.0.0.10` / `FF02::A` and unicast retransmissions. Five packet types: Hello & ACK (unreliable), Update, Query, and Reply (reliable with sequence/ACK tracking via SRTT/RTO).'
                },
                {
                  term: 'Exact EIGRP Adjacency Requirements',
                  detail: 'Neighbors MUST match: (1) Autonomous System number (or Named Mode virtual-instance AS), (2) K-values (`K1–K5` / `K6`), (3) Primary IP subnet (secondary IPs cannot peer!), and (4) Authentication (`hmac-sha-256` / MD5). Hello/Hold timers do NOT need to match (unlike OSPF).'
                },
                {
                  term: 'Classic 32-bit vs Wide 64-bit Metrics',
                  detail: 'With default K values the classic bandwidth term uses integer division of 10^7 by minimum bandwidth in kbps. For 1 Gbps the term is 10, for 10 Gbps it is 1. Faster links can lose resolution. Delay also contributes. Wide metrics increase precision and metric rib-scale scales the result for RIB installation.'
                },
                {
                  term: 'DUAL: FD, RD/AD & Feasibility Condition',
                  detail: 'RD is the distance reported by the neighbor. FD is the lowest local distance recorded since the last transition from Active to Passive. It can be lower than the current successor metric. A candidate with RD < FD meets the feasibility condition. Equality fails. Failure of this test does not prove a loop exists.'
                },
                {
                  term: 'Unequal-Cost Load Balancing (`variance`)',
                  detail: 'For unequal-cost sharing first test RD < FD. Compare the total candidate metric with the variance multiplier applied to the best path metric. Check maximum-paths and the actual installed routes. Variance cannot override feasibility.'
                },
                {
                  term: 'Active State & Stuck-in-Active (SIA)',
                  detail: 'When a Successor fails and no Feasible Successor exists, the route turns `Active` and sends reliable Queries to all non-split-horizon neighbors. If a neighbor fails to Reply within the Active timer (default 3 min), EIGRP sends an `SIA-Query` at 90s; missing `SIA-Reply` drops the neighbor adjacency.'
                }
              ],
              architectureDetails: [
                'Why Delay Manipulation Beats Bandwidth Manipulation: EIGRP uses the MINIMUM bandwidth along the path and the CUMULATIVE delay. Changing `bandwidth` can break QoS/telemetry percentage calculations and may be ignored if a downstream link is slower; changing `delay` (or `offset-list`) deterministically steers EIGRP without side effects.',
                'Classic vs Named Mode: `router eigrp <NAME>` (Named Mode) consolidates IPv4 and IPv6 address-families under one process, activates 64-bit Wide Metrics automatically, supports SHA-256 HMAC authentication (`af-interface default`), and decouples interface-level timers/passive/summary settings cleanly.',
                'Bounding EIGRP Query Scope (Preventing SIA Storms): Always configure `eigrp stub connected summary` on remote branch/spoke routers so Hub routers NEVER send Queries toward spokes during WAN flaps, and summarize routes at distribution boundaries (`summary-address`)—a Query stops immediately at a router whose summary covers a prefix missing its component route.',
                'MTU & Hop Count in EIGRP: Although MTU is carried in EIGRP updates, it is NOT part of the metric formula (`K5=0` by default); it acts only as a last-resort tiebreaker when equal-cost paths exceed `maximum-paths`.',
                'Architecture & Interview Explanation: EIGRP Named Mode computes 64-bit Wide Metrics in picosecond throughput and accumulated latency units (`65536` scale factor) before dividing by `metric rib-scale 128` for 32-bit RIB storage. In principal interviews, always prove `RD < FD` FIRST before applying `variance`—and remember that Classic `delay` is tens of microseconds (`10 µs`) while Wide Metrics tracks picoseconds.',
                'Preconditions: Standardize K-values (`K1=1, K2=0, K3=1, K4=0, K5=0, K6=0`) and `metric rib-scale 128` across every router in the AS, pre-stage identical HMAC-SHA-256 secrets or key-chains on both neighbors, and confirm any router receiving `eigrp stub` is a true leaf spoke with zero downstream transit peers.',
                'Platform Limits: Catalyst 9300 (`Network Essentials` restricts EIGRP to Stub-only routing; `Network Advantage` unlocks full Named Mode/transit/VRF) and Catalyst 9500 (`UADP`) program up to 4–32 ECMP/UCMP CEF next-hops depending on `maximum-paths` and `sdm prefer`, whereas Catalyst 8300/8500 and ASR 1000 (`QFP`) scale large DMVPN / EIGRP Over-the-Top (OTP) WAN hubs with thousands of adjacencies and wide-metric FRR/LFA.',
                'Operational Risk Warning: Altering `metric rib-scale` on live devices recalculates and reinstalls EIGRP RIB entries abruptly; mixing Classic 32-bit and Named 64-bit routers with non-default `rib-scale` skews cross-border path selection; and applying `eigrp stub` on a dual-homed hub or transit router suppresses transit advertisements and blackholes remote subnets.',
                'Deterministic Rollback: Export `show eigrp address-family ipv4 topology` and `show ip route eigrp` prior to change. Revert `variance`, `delay`, or `metric rib-scale` changes directly inside `topology base` / `af-interface`, or restore the pre-change Classic/Named stanza via `configure replace` from flash if path shifts occur.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 EIGRP Named Mode (64-bit Wide Metrics, SHA-256, Stub & Variance)',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 9500)',
                  code: `! Isolated lab. HMAC-SHA-256 here uses a direct shared secret, not an MD5 key chain.
! Replace the placeholder privately on both peers. Type 0 is clear input.
! Changing metric rib-scale can reinstall routes. Keep the existing scale on operational equipment.
router eigrp CORE_FABRIC
 !
 address-family ipv4 unicast autonomous-system 65100
  eigrp router-id 10.255.0.11
  metric rib-scale 128
  !
  af-interface default
   passive-interface
   authentication mode hmac-sha-256 0 <DISPOSABLE-LAB-SECRET>
  exit-af-interface
  !
  af-interface TwentyFiveGigE1/0/1
   no passive-interface
   ! Add BFD only on a supported peer pair with matching test settings.
   summary-address 10.10.0.0 255.255.0.0
  exit-af-interface
  !
  topology base
   variance 2
   maximum-paths 4
   timers active-time 3
  exit-af-topology
  network 10.0.0.0 0.255.255.255
 exit-address-family
!
! === Remote Branch Router Query-Bounding ===
! (Inside address-family ipv4 unicast):
!  eigrp stub connected summary
!
! === Verification ===
show eigrp address-family ipv4 neighbors detail
show eigrp address-family ipv4 topology all-links
show ip route eigrp`
                },
                {
                  title: 'EIGRP Named Mode Wide Metrics, DUAL FD/RD & Stub Boundary Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 8300 / 9500)',
                  code: `show eigrp address-family ipv4 neighbors detail
show eigrp address-family ipv4 topology 10.20.0.0/16
show ip route 10.20.0.0
!
! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-C9500# show eigrp address-family ipv4 neighbors detail
! EIGRP-IPv4 VR(CORE_FABRIC) Address-Family Neighbors for AS(65100)
! H   Address                 Interface              Hold Uptime   SRTT   RTO  Q  Seq
!                                                    (sec)         (ms)       Cnt Num
! 0   10.255.1.2              Twe1/0/1                 12 03:18:40   4   100  0  48
!    Version 23.0/2.0, Retrans: 0, Retries: 0
!    Stub Peer Advertising (CONNECTED SUMMARY ) Routes
!    Suppressing queries
!
! CORE-C9500# show eigrp address-family ipv4 topology 10.20.0.0/16
! EIGRP-IPv4 VR(CORE_FABRIC) Topology Entry for 10.20.0.0/16
!   State is Passive, Query origin flag is 1, 2 Successor(s), FD is 1638400, RIB is 12800
!   Descriptor Blocks:
!   10.255.1.2 (TwentyFiveGigE1/0/1), from 10.255.1.2, Send flag is 0x0
!       Composite metric is (1310720/655360), route is Internal
!   10.255.1.6 (TwentyFiveGigE1/0/2), from 10.255.1.6, Send flag is 0x0
!       Composite metric is (2293760/983040), route is Internal`
                }
              ],
              expected: 'Simulated evidence: `show eigrp address-family ipv4 neighbors detail` confirms `Stub Peer Advertising (CONNECTED SUMMARY)` with `Suppressing queries`, while `topology 10.20.0.0/16` verifies `State is Passive`, `FD is 1638400` (`RIB is 12800`), and a Feasible Successor (`RD 983040 < FD 1638400`) eligible for `variance 2`.',
              comparisonTable: {
                title: 'EIGRP Classic Mode vs Named Mode (Wide Metrics)',
                headers: ['Feature', 'Classic Mode (`router eigrp <AS>`)', 'Named Mode (`router eigrp <NAME>`)'],
                rows: [
                  ['Metric Resolution', '32-bit · coarse resolution on fast links', '64-bit Wide Metrics (picosecond scale up to 4.2 Tbps)'],
                  ['Address Family Support', 'Separate `router eigrp` vs `ipv6 router eigrp`', 'Unified IPv4 & IPv6 AFs under single named stanza'],
                  ['Authentication', 'MD5 only via key-chain', 'HMAC-SHA-256 native + MD5'],
                  ['Interface Scoping', 'Scattered across `interface` submode + `router` mode', 'Centralized `af-interface default` + per-interface overrides'],
                  ['RIB Compatibility', 'Native 32-bit RIB values', 'Scales 64-bit metric down via `metric rib-scale` (default 128)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'EIGRP neighbor flaps repeatedly with `%DUAL-5-NBRCHANGE: ... stuck-in-active` or `SIA-Query` timeouts',
                  causes: [
                    'A core link flapped and a route without a Feasible Successor triggered Queries across multiple non-stub remote branches over congested/unidirectional WAN links, exceeding the 3-minute Active timer.'
                  ],
                  resolution: [
                    'Run `show ip eigrp topology active` during the event to identify the exact stuck prefix and unanswered neighbor.',
                    'Configure `eigrp stub connected summary` on all branch/spoke routers and summarize prefixes at distribution boundaries to halt Query propagation.'
                  ]
                },
                {
                  symptom: 'Backup path appears in `show ip eigrp topology all-links` but does NOT promote instantly or participate in `variance 2`',
                  causes: [
                    'The backup path fails the DUAL Feasibility Condition (`Reported Distance >= current Successor Feasible Distance`), so EIGRP excludes it as a potential loop.'
                  ],
                  resolution: [
                    'Compare RD and historical FD using show ip eigrp topology all-links. A local interface delay changes the local path cost, not the neighbor advertisement. Inspect the downstream metric before considering any lab-only change.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does EIGRP Classic Mode fail to differentiate 10G, 25G, and 100G links, and how does Named Mode Wide Metrics solve it?',
                  a: 'Classic metrics can collapse distinct fast links to the same bandwidth contribution through integer rounding. Inspect minimum bandwidth and accumulated delay on both paths before predicting a tie. Named-mode wide metrics give finer resolution. Compare the topology result and scaled RIB value separately.',
                  difficulty: 'Principal'
                },
                {
                  q: 'Explain the DUAL Feasibility Condition and why `variance` refuses to load-balance across a path whose metric is within `2 * FD`.',
                  a: 'A route is only a Feasible Successor if the neighbor\'s Advertised/Reported Distance (`RD`) is strictly less than the local router\'s current Feasible Distance (`FD`)—guaranteeing that the neighbor is closer to the destination and cannot loop back through us. The `variance` command ONLY evaluates Feasible Successors; if a path fails `RD < FD`, `variance` ignores it regardless of its total metric.',
                  difficulty: 'Senior'
                },
                {
                  q: 'What immediate routing outage occurs if an engineer applies `eigrp stub connected summary` to a dual-homed regional transit router rather than a leaf branch spoke?',
                  a: 'A router configured as `eigrp stub connected summary` signals the Stub peer flag in its Hello packets and refuses to advertise dynamic routes learned from other neighbors. Hubs immediately stop sending Queries to it AND the stub router stops relaying remote prefixes between its two WAN/LAN interfaces—instantly blackholing downstream subnets that depend on that router for transit.',
                  difficulty: 'Senior'
                },
                {
                  q: 'How does `metric rib-scale 128` bridge 64-bit EIGRP Wide Metrics into the 32-bit IOS-XE RIB, and why can changing it asymmetrically across a mixed Classic/Named campus distort path selection?',
                  a: 'Wide Metrics computes 64-bit composite values up to `65536` times larger than Classic metrics so high-speed links retain picosecond resolution. Before installing routes into the 32-bit IPv4/IPv6 RIB, Named Mode divides the 64-bit topology metric by `metric rib-scale` (default `128`). Raising or lowering `rib-scale` on only a subset of routers shifts how EIGRP compares RIB metrics during redistribution or mixed Classic/Named border tie-breaking.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: EIGRP Named Mode, Feasibility Condition & Stub Query Bounding',
                objectives: [
                  'Configure EIGRP Named Mode with SHA-256 + `variance 2`, inspect `RD < FD` in `topology all-links`, and prove `eigrp stub` stops Queries.'
                ],
                steps: [
                  'Configure a 3-router triangle running `router eigrp CORE_FABRIC` in Named Mode with `metric rib-scale 128`.',
                  'Tune link delays so Path B becomes a Feasible Successor (`RD < FD`), enable `variance 2`, and verify unequal-cost entries in `show ip route`.',
                  'Configure `eigrp stub connected summary` on the branch router, enable `debug eigrp packets query`, and shut the Hub loopback to confirm zero Queries propagate beyond the stub boundary.'
                ]
              },
              references: [
                {
                  label: 'Cisco IOS XE 17 · EIGRP wide metrics',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-wid-met.html'
                },
                {
                  label: 'Cisco EIGRP · HMAC-SHA-256 authentication',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios-xe/ip-routing/b-ip-routing/m_ire-sha-256.html'
                },
                {
                  label: 'Cisco EIGRP · metric rib-scale',
                  url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/iproute_eigrp/command/ire-cr-book/ire-i1.html?dtid=osscdc000283'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring EIGRP Wide Metrics',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_eigrp_wide_metrics.html'
                },
                {
                  label: 'Cisco IOS-XE 17 IP Routing — EIGRP Stub Routing',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_ire-eigrp-stub-rtg.html'
                }
              ]
            },
            {
              id: 'cisco-pbr-fhrp-nsf-sso',
              title: 'Policy-Based Routing (PBR), HSRPv1/v2 & GLBP Tuning, and Switch HA (RPR / SSO / NSF)',
              level: 'Principal',
              studyTime: '3 hrs',
              reviewDate: '2026-12-18',
              designBrief: 'Combine health-aware CEF-switched Policy-Based Routing (IP SLA verify-availability), deterministic HSRPv2/VRRPv3/GLBP gateway preemption delays, and SSO/NSF supervisor high availability—distinguishing UADP TCAM PBR limits on Catalyst 9000 from QFP PBR and dual-RP NSF/SSO behavior on Catalyst 8000 / ASR 1000.',
              tags: ['IOS-XE 17.15', 'PBR', 'Route-Map', 'HSRP', 'VRRP', 'GLBP', 'RPR', 'SSO', 'NSF'],
              overview: 'PBR can select an upstream by source. FHRP elects the gateway, while SSO and NSF address control-plane recovery. Test each failure separately. Measure packet loss and successful transactions before promising a recovery time.',
              keyConcepts: [
                {
                  term: 'Policy-Based Routing (PBR)',
                  detail: 'Overrides standard destination-based RIB lookup on ingress (`ip policy route-map`) or router-generated traffic (`ip local policy route-map`) using `route-map` matches (source/dest IP, L4 ports, packet `length`, DSCP) to force custom next-hops.'
                },
                {
                  term: '`set ip next-hop` vs `set ip default next-hop`',
                  detail: 'Critical order difference: `set ip next-hop` overrides the routing table FIRST (only falls back to RIB if next-hop is down/unreachable). `set ip default next-hop` checks the RIB FIRST for a specific route and only applies PBR if NO specific route exists (or only a default route exists).'
                },
                {
                  term: 'PBR + IP SLA Verify-Availability',
                  detail: 'Standard `set ip next-hop` only checks if the next-hop ARP/interface is up—it blindly blackholes packets if the ISP upstream dies! Pairing `set ip next-hop verify-availability <ip> <seq> track <id>` with IP SLA + Object Tracking makes PBR health-aware.'
                },
                {
                  term: 'HSRPv1 vs HSRPv2 vs VRRP vs GLBP',
                  detail: 'HSRPv1 (`224.0.0.2`, groups 0–255, vMAC `0000.0c07.acXX`); HSRPv2 (`224.0.0.102`, groups 0–4095 matching VLAN IDs, IPv6 support, vMAC `0000.0c9f.fXXX`); VRRP (RFC 5798, `224.0.0.18`, vMAC `0000.5e00.01XX`); GLBP (single Active Virtual Gateway AVG assigns up to 4 Active Virtual Forwarder AVF vMACs `0007.b400.XXYY` via `round-robin`/`weighted`/`host-dependent`—non-looped topologies only).'
                },
                {
                  term: 'Supervisor HA: RPR vs RPR+ vs SSO vs NSF',
                  detail: 'RPR and RPR+ provide different levels of standby initialization on supported platforms. SSO synchronizes supported state. NSF can retain forwarding during routing recovery with compatible peers. Measure traffic loss, control-plane recovery and application recovery separately.'
                }
              ],
              architectureDetails: [
                'Preempt Delay Math on HSRP/VRRP: Never enable `standby <g> preempt` without `delay minimum` (set ~50% longer than boot/IGP convergence time, e.g., `preempt delay minimum 180`). Without `preempt delay`, a rebooting distribution switch immediately reclaims HSRP Active as soon as its SVI comes up—before OSPF/BGP learns core routes—blackholing 100% of VLAN egress traffic!',
                'CEF-Switched PBR vs Process-Switched PBR: On modern IOS-XE Catalyst 9000/8000, standard `match ip address` + `set ip next-hop` PBR runs in CEF hardware/QFP (`show ip policy`). However, complex `set ip next-hop recursive` or `match length` can fall back to slower CPU handling depending on ASIC—always verify TCAM/QFP stats in lab before production rollout.',
                'HSRP State Machine & Gratuitous ARP: Routers transition `Initial -> Listen -> Speak -> Standby -> Active`. Upon failover, the newly promoted Active router broadcasts 3 Gratuitous ARP (GARP) frames for the Virtual IP/MAC so downstream L2 switches immediately re-learn the new port in their CAM tables.',
                'Why GLBP Cannot Span Looped L2 Topologies: GLBP relies on a single AVG replying to client ARPs with different AVF MAC addresses. On looped STP topologies or vPC/SVL, asymmetric return paths and STP blocked links break GLBP; reserve GLBP for non-looped router-to-WAN-aggregation edges.',
                'Preconditions: Confirm `ip cef` globally, validate Security/Routing ACL TCAM headroom before attaching `ip policy route-map` on Catalyst 9000 SVIs, use `standby version 2` for VLAN IDs above 255, and verify `show redundancy states` confirms `STANDBY HOT` (`sso`) plus peer NSF Helper capability before relying on `nsf`.',
                'Platform Limits: Catalyst 9300/9500 (`UADP`) programs standard PBR (`match ip address` + `set ip next-hop`) in ingress TCAM—unsupported clauses (`match length`, high-fan-out recursive next-hops, or exhausted TCAM; `Network Advantage` required for VRF-aware PBR) punt to CPU; Catalyst 8300/8500 and ASR 1000 (`QFP`) execute complex PBR, IP SLA tracking, and dual-RP NSF/SSO inside QFP packet DRAM without switch TCAM exhaustion, whereas Catalyst 9200 / single-SUP switches lack dual-supervisor SSO/NSF entirely.',
                'Operational Risk Warning: Bare `set ip next-hop` without `verify-availability ... track` silently blackholes subnet traffic whenever the ISP upstream fails while the CPE Ethernet link stays `up/up`; omitting `preempt delay minimum` breaks outbound VLAN traffic during switch boot; and SSO and NSF do not guarantee `"zero packet loss"`—always benchmark real data-plane outage (`50 ms–2s`) and verify peer NSF Helper mode.',
                'Deterministic Rollback: Record `show ip policy`, `show standby brief`, `show track`, and `show redundancy states` before changes. Remove PBR instantaneously via `no ip policy route-map RM_PBR_GUEST` on `Vlan99`, revert HSRP priority/preemption on the SVI without dropping active links, and modify `nsf` / `redundancy mode` only inside a planned maintenance window.'
              ],
              cliConfigs: [
                {
                  title: 'Health-Aware PBR (IP SLA Verify-Availability), MHSRP & NSF/SSO',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9400/9500/9600 & C8300)',
                  code: `! === 1. Health-Aware PBR Steering Guest Subnet to ISP-2 ===
ip sla 10
 icmp-echo 198.51.100.1 source-interface TenGigabitEthernet0/0/1
 frequency 5
ip sla schedule 10 life forever start-time now
track 10 ip sla 10 reachability
!
ip access-list extended ACL_GUEST_SRC
 permit ip 10.99.0.0 0.0.255.255 any
!
route-map RM_PBR_GUEST permit 10
 match ip address ACL_GUEST_SRC
 set ip next-hop verify-availability 198.51.100.1 10 track 10
!
interface Vlan99
 ip address 10.99.0.1 255.255.0.0
 ip policy route-map RM_PBR_GUEST
!
! === 2. MHSRP Load-Sharing & Preempt Delay Alignment ===
interface Vlan10
 standby version 2
 standby 10 ip 10.10.10.1
 standby 10 priority 110
 standby 10 preempt delay minimum 180
 standby 10 track 10 decrement 20
!
! === 3. Dual-Supervisor SSO + NSF Redundancy ===
redundancy
 mode sso
router ospf 10
 nsf cisco
!
! === Verification ===
show ip policy
show route-map RM_PBR_GUEST
show standby brief
show redundancy states`
                },
                {
                  title: 'PBR Policy-Hit, IP SLA Track, HSRP State & SSO/NSF Verification',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9500 / Catalyst 8300)',
                  code: `show ip policy
show route-map RM_PBR_GUEST
show track 10
show standby brief
show redundancy states
!
! === Simulated IOS-XE CLI Output (offline model) ===
! CORE-C9500# show ip policy
! Interface      Route map
! Vlan99         RM_PBR_GUEST
!
! CORE-C9500# show route-map RM_PBR_GUEST
! route-map RM_PBR_GUEST, permit, sequence 10
!   Match clauses:
!     ip address (access-lists): ACL_GUEST_SRC
!   Set clauses:
!     ip next-hop verify-availability 198.51.100.1 10 track 10  [up]
!   Policy routing matches: 148920 packets, 129418040 bytes
!
! CORE-C9500# show standby brief
! Interface   Grp  Pri P State   Active          Standby         Virtual IP
! Vl10        10   110 P Active  local           10.10.10.3      10.10.10.1
!
! CORE-C9500# show redundancy states
!        my state = 13 -ACTIVE
!      peer state = 8  -STANDBY HOT
!   Redundancy Mode (Operational) = sso`
                }
              ],
              expected: 'Simulated evidence: `show route-map RM_PBR_GUEST` confirms `verify-availability 198.51.100.1 10 track 10 [up]` with `148920` hardware PBR hits, `show standby brief` verifies `Vl10 Grp 10` `Active` (`Standby 10.10.10.3`), and `show redundancy states` confirms `peer state = 8 -STANDBY HOT` in `sso` mode.',
              comparisonTable: {
                title: 'Catalyst Switch Supervisor Redundancy Modes',
                headers: ['Redundancy Mode', 'Standby Supervisor State', 'Line Card Behavior', 'Failover Outage'],
                rows: [
                  ['RPR (Route Processor Redundancy)', 'Partially booted; config not synced', 'Reloads ALL line cards on switchover', 'Measure on target'],
                  ['RPR+ (Enhanced RPR)', 'Booted to route engine; L2/L3 tables empty', 'Line cards stay up, but ports/sessions reset', 'Measure on target'],
                  ['SSO (Stateful Switchover)', 'Fully booted; config + L2/MAC + port state synced', 'Zero line-card reload; ports stay up', 'Measure on target'],
                  ['NSF + SSO (Nonstop Forwarding)', 'SSO + graceful restart RIB/CEF preservation', 'ASIC/CEF forwards packets uninterrupted during RIB rebuild', 'Measure on target']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'PBR stops routing traffic after an ISP circuit fails upstream, blackholing `10.99.0.0/16` even though backup BGP default route exists',
                  causes: [
                    'Route-map used `set ip next-hop <isp-gw>` without `verify-availability ... track`; because the local Ethernet link to the ISP CPE stays up/up and ARP remains valid, PBR keeps forcing packets into the dead ISP.'
                  ],
                  resolution: [
                    'Configure IP SLA + `track` monitoring an upstream ISP hop and update PBR to `set ip next-hop verify-availability <gw> 10 track 10`.'
                  ]
                },
                {
                  symptom: 'Building loses external connectivity for 90 seconds every time Distribution-1 finishes rebooting',
                  causes: [
                    'HSRP `standby preempt` lacks `delay minimum`—Distribution-1 immediately steals HSRP Active before OSPF/BGP finishes converging its uplink routing tables.'
                  ],
                  resolution: [
                    'Add `standby <group> preempt delay minimum 180` (and `delay reload` / `nsf`) so Distribution-1 waits until IGP/BGP adjacency and RIB population complete before reclaiming Active.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'What is the exact behavioral difference between `set ip next-hop` and `set ip default next-hop` in a PBR route-map?',
                  a: '`set ip next-hop` evaluates PBR BEFORE the routing table—forcing matching packets to that next-hop even if a more specific route exists in the RIB (falling back to RIB only if the next-hop is unreachable). `set ip default next-hop` checks the RIB FIRST; if a specific non-default route matches the destination, normal routing wins, and PBR only kicks in when no specific route exists (acting as a policy-based default route).',
                  difficulty: 'Principal'
                },
                {
                  q: 'Why does NSF require SSO, and why must you pair HSRP `preempt` with `delay minimum`?',
                  a: 'SSO maintains supported state during supervisor takeover. NSF depends on protocol and peer support to preserve forwarding while routes recover. Delay HSRP preemption until upstream reachability is proven. Measure the failover interval on the actual platform and monitor for stale next hops.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Why does Policy-Based Routing with `ip policy route-map` silently bypass router-originated control packets (such as SNMP, TACACS+, or IP SLA), and what distinct command intercepts them?',
                  a: 'Interface-level `ip policy route-map` evaluates ONLY transit packets entering that interface, never traffic originated locally by the router\'s own CPU. To policy-route locally generated packets (e.g., steering IP SLA probes or management out a secondary ISP), you must configure `ip local policy route-map <name>` in global configuration mode.',
                  difficulty: 'Senior'
                },
                {
                  q: 'Contrast PBR execution inside Catalyst 9500 UADP TCAM versus Catalyst 8300 QFP packet memory when engineers match non-standard fields like packet `length` or set recursive next-hops.',
                  a: 'Catalyst 9500 UADP ASICs rely on finite ingress Security/PBR TCAM entries (`show platform hardware fed switch active fwd-asic resource tcam utilization`); adding `match length` or exhausting TCAM forces PBR packets to punt to CPU (`iosd`), crippling throughput. Catalyst 8300 QFP routers execute flexible PBR and multi-hop tracking inside packet DRAM/PPE threads without switch TCAM limits, making QFP routers far safer for complex WAN PBR.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Test `set ip next-hop` vs `set ip default next-hop` & IP SLA PBR Failover',
                objectives: [
                  'Verify PBR policy-hit counters, compare `next-hop` vs `default next-hop` order, and trigger automated PBR fallback via IP SLA.'
                ],
                steps: [
                  'Apply `RM_PBR_GUEST` on `Vlan99` with `set ip next-hop verify-availability ... track 10` and confirm packet match counters increment in `show route-map`.',
                  'Ping an internal route present in the RIB using `set ip next-hop` (overrides RIB) vs `set ip default next-hop` (RIB wins).',
                  'Block ICMP to the tracked IP SLA target; verify `show track 10` transitions `Down` and traffic transparently falls back to normal RIB routing.'
                ]
              },
              references: [
                {
                  label: 'Cisco IOS XE 17 First Hop Redundancy & High Availability Configuration Guide',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Routing — Configuring VRF-Aware PBR',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/rtng/b_1715_rtng_9500_cg/configuring_vrf_aware_pbr.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 IP Addressing — Configuring HSRP',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ip/b_1715_ip_9500_cg/configuring___hsrp.html'
                },
                {
                  label: 'Catalyst 9500 IOS-XE 17.15 High Availability — Configuring NSF with SSO',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9500/software/release/17-15/configuration_guide/ha/b_1715_ha_9500_cg/configuring_nsf_with_sso.html'
                },
                {
                  label: 'Cisco IOS-XE 17 IP Routing — PBR Match Track Object',
                  url: 'https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-pbr-match-track-object.html'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 4: IDENTITY & ACCESS CONTROL (CISCO ISE 3.3 / 3.4)
    // =========================================================================
    {
      id: 'identity-ise',
      name: 'Identity & Access Control (Cisco ISE 3.3 / 3.4)',
      icon: '🔐',
      summary: 'Zero Trust Network Access with Cisco ISE 3.3/3.4: IBNS 2.0 (C3PL) on IOS-XE, EAP-TLS & TEAP EAP-Chaining, Profiling, dACLs, TrustSec SGTs, CoA, TACACS+, and ClearPass comparison.',
      subcategories: [
        {
          id: 'ise-ibns2-auth',
          name: '802.1X, MAB, EAP-TLS/TEAP & IBNS 2.0 (C3PL)',
          summary: 'Modern Identity-Based Network Services 2.0 syntax on Catalyst 9000, phased deployment modes, and certificate-based EAP-TLS / TEAP authentication.',
          topics: [
            {
              id: 'ibns2-c3pl-eap-teap',
              title: 'IBNS 2.0 (C3PL) on IOS-XE & Modern EAP Flows (EAP-TLS, TEAP)',
              level: 'Senior',
              studyTime: '3.5 hrs',
              designBrief:
                'Engineer Catalyst 9000 IBNS 2.0 C3PL concurrent 802.1X + MAB templates paired with ISE 3.4 EAP-TLS/TEAP chaining (RFC 9930, obsoleting historical RFC 7170), Windows Credential Guard SSO migration, and deterministic Monitor -> Low-Impact -> Closed survivability.',
              tags: ['ISE 3.4', 'IBNS 2.0', 'C3PL', '802.1X', 'MAB', 'EAP-TLS', 'TEAP', 'RFC 9930'],
              overview: 'Legacy IBNS 1.0 (`authentication order dot1x mab`) cannot run 802.1X and MAB concurrently or perform flexible event-driven fallback. Catalyst 9000 IOS-XE 17.15 relies on IBNS 2.0 using Cisco Common Classification Policy Language (C3PL)—paired with ISE 3.4 supporting EAP-TLS and TEAP (standardized in RFC 9930 [Feb 2026], which obsoleted RFC 7170 and updated RFC 9427; current ISE 3.4 and Windows 11 supplicants follow RFC 7170 + RFC 9427 TLS 1.3 behavior until RFC 9930 updates roll out) for Zero-Trust machine+user EAP chaining.',
              keyConcepts: [
                {
                  term: 'IBNS 2.0 (C3PL)',
                  detail: 'Event-driven policy engine (`class-map type control subscriber` + `policy-map type control subscriber`) supporting concurrent 802.1X/MAB, template-based port deployment, and granular failure/AAA-down handling.'
                },
                {
                  term: 'Monitor Mode vs Low-Impact Mode vs Closed Mode',
                  detail: 'Phased NAC rollout: Monitor Mode (`authentication open` + permissive policy) logs telemetry without blocking; Low-Impact Mode adds a pre-auth ACL (allowing DHCP/DNS/AD) before full authorization; Closed Mode denies all traffic except EAPOL until authenticated.'
                },
                {
                  term: 'EAP-TLS',
                  detail: 'Mutual certificate-based authentication inside TLS 1.2/1.3. Both ISE and the endpoint validate X.509 certificates—immune to credential phishing and MSCHAPv2 brute-forcing.'
                },
                {
                  term: 'TEAP (Tunnel EAP — RFC 9930 / historical RFC 7170)',
                  detail: 'Modern IETF tunneled EAP replacing deprecated EAP-FAST and password-based PEAP-MSCHAPv2 (whose cached SSO NTLMv1/MSCHAPv2 hashes are blocked under Windows Credential Guard). RFC 9930 (Feb 2026) obsoleted RFC 7170, removed unused PAC provisioning, and unified TLS 1.3 (`RFC 9427`); supports EAP Chaining of machine + user certs inside a single TLS tunnel.'
                },
                {
                  term: 'Critical Auth (AAA-Down)',
                  detail: 'Fail-safe IBNS 2.0 event (`aaa-available` / `authentication-failure` when ISE servers are unreachable) that places endpoints into a Critical Data/Voice VLAN so a WAN/ISE outage never bricks a branch office.'
                }
              ],
              architectureDetails: [
                'Concurrent vs Sequential IBNS 2.0: Configuring `10 authenticate using dot1x priority 10` and `20 authenticate using mab priority 20` inside the same `event session-started` block launches BOTH simultaneously—eliminating the 90-second 802.1X EAPOL timeout delay before printers/cameras authenticate via MAB!',
                'In Windows 11 environments with Credential Guard enabled (default on eligible Enterprise/Education SKUs), `PEAP-MSCHAPv2` SSO and machine-cached workflows fail because Windows blocks sending cached/SSO NTLMv1 and MSCHAPv2 credentials (forcing interactive credential prompts or breaking unattended logins—and disabling Credential Guard via `LsaCfgFlags=0` is forbidden under security policy). Migrating to EAP-TLS or TEAP (TLS outer + EAP-TLS inner for machine and user) is mandatory in 2026–2027 enterprise rollouts.',
                'ISE 3.4 introduces TLS 1.3 support for TEAP and enhanced FIPS cipher alignment, plus REST API automation and Zero-Touch ISE patching.',
                'Always configure `access-session attributes filter-list` and `radius-server attribute 6 on-for-login-auth` / `attribute 8 include-in-access-req` / `attribute 25 access-request include` + `ip radius source-interface Loopback0` and `radius-server dead-criteria time 5 tries 3` for deterministic failover.',
                'Preconditions, Operational Risk & Rollback: Verify Catalyst 9200/9300/9500 C3PL template limits and switch session scale (~2k–32k sessions by SKU) before mass deployment; keep Monitor Mode (`access-session open` / permissive ISE fallback) staged on a per-interface basis so reverting any problematic port takes <10 seconds.'
              ],
              cliConfigs: [
                {
                  title: 'Catalyst 9300 IBNS 2.0 (C3PL) Concurrent 802.1X + MAB Policy',
                  platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
                  code: `aaa new-model
aaa authentication dot1x default group ISE_RADIUS
aaa authorization network default group ISE_RADIUS
aaa accounting dot1x default start-stop group ISE_RADIUS
!
dot1x system-auth-control
radius server ISE-PSN-1
 address ipv4 10.200.50.11 auth-port 1812 acct-port 1813
 key 7 <REDACTED>
 automate-tester username probe-user idle-time 5
!
aaa group server radius ISE_RADIUS
 server name ISE-PSN-1
 deadtime 15
!
aaa server radius dynamic-author
 client 10.200.50.11 server-key 7 <REDACTED>
!
class-map type control subscriber match-all DOT1X_FAILED
 match method dot1x
 match result-type method dot1x authoritative
!
class-map type control subscriber match-all AAA_DOWN
 match result-type aaa-timeout
!
policy-map type control subscriber POLICY_IBNS2_CLOSED
 event session-started match-all
  10 class always do-until-failure
   10 authenticate using dot1x priority 10
   20 authenticate using mab priority 20
 event authentication-failure match-first
  10 class AAA_DOWN do-until-failure
   10 activate service-template CRITICAL_DATA_VLAN
   20 authorize
  20 class DOT1X_FAILED do-until-failure
   10 terminate dot1x
   20 authenticate using mab priority 20
!
service-template CRITICAL_DATA_VLAN
 vlan 900
!
interface GigabitEthernet1/0/15
 switchport mode access
 access-session port-control auto
 access-session closed
 dot1x pae authenticator
 mab
 service-policy type control subscriber POLICY_IBNS2_CLOSED`
                },
                {
                  title: 'IBNS 2.0 Session Verification on IOS-XE',
                  platform: 'Cisco IOS-XE 17.15',
                  code: `show access-session interface GigabitEthernet1/0/15 details
show authentication sessions interface GigabitEthernet1/0/15
show aaa servers
show dot1x all summary
!
! === Simulated IOS-XE CLI Output (offline model) ===
! SW-ACC-01# show access-session interface GigabitEthernet1/0/15 details
!             Interface:  GigabitEthernet1/0/15
!           MAC Address:  0050.5680.1234
!          IPv4 Address:  10.110.20.45
!             User-Name:  host/laptop-01.corp.example
!                Status:  Authorized
!                Domain:  DATA
!       Oper host mode:  multi-auth
!         Method status:  dot1x Authc Success
!        Security Policy:  Should Secure (Closed)`
                }
              ],
              expected:
                'Simulated evidence: `show access-session interface GigabitEthernet1/0/15 details` confirms `dot1x Authc Success`, `Status: Authorized` in `DATA` domain (`10.110.20.45`), and `show aaa servers` verifies `ALIVE` status with `deadtime 15` fail-safe.',
              troubleshooting: [
                {
                  symptom: 'MAB devices (printers/IP phones) take 60–90 seconds to get network access on a fresh port plug-in',
                  causes: [
                    'IBNS 2.0 policy runs 802.1X sequentially first (`dot1x` only on `session-started`) and waits for 3x `tx-period` (30s each) before falling back to MAB.'
                  ],
                  resolution: [
                    'Trigger `dot1x` (`priority 10`) and `mab` (`priority 20`) concurrently on `event session-started` so MAB succeeds in <1 second while 802.1X continues waiting for EAPOL-Start if a supplicant later wakes up.'
                  ]
                },
                {
                  symptom: 'Windows 11 laptops fail 802.1X authentication immediately after OS hardening update',
                  causes: [
                    'Windows Credential Guard enabled, blocking SSO / cached NTLMv1 & MSCHAPv2 credential exchange for legacy `PEAP-MSCHAPv2` profiles (breaking zero-touch SSO or prompting users unexpectedly).'
                  ],
                  resolution: [
                    'Migrate Windows supplicant and ISE Allowed Protocols to EAP-TLS or TEAP with EAP-TLS inner method (using ADCS / Intune SCEP/PKCS certificates).'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why is TEAP with EAP Chaining replacing PEAP-MSCHAPv2 in enterprise Cisco ISE 3.4 deployments?',
                  a: 'PEAP-MSCHAPv2 relies on vulnerable NTLM challenge/response exchanges whose cached SSO/machine credentials are blocked when Windows Credential Guard is active (causing SSO failure or interactive prompt lockouts, while disabling Credential Guard is unsafe). TEAP (RFC 9930, obsoleting historical RFC 7170; check exact ISE 3.4/Windows release support for RFC 9930 refinements) builds a secure TLS tunnel (up to TLS 1.3 per RFC 9427) and performs EAP Chaining—validating BOTH the corporate machine certificate AND user certificate/identity in a single session.',
                  difficulty: 'Principal'
                },
                {
                  q: 'How do you deploy Cisco ISE across an enterprise campus without locking out endpoints on Day 1?',
                  a: 'Follow the three-phase rollout: (1) Monitor Mode (`no access-session closed`, permissive ISE default rule) to inventory all 802.1X/MAB devices and fix supplicants/certs; (2) Low-Impact Mode (keep `open` access with a restrictive pre-auth ACL allowing only DHCP/DNS/AD/ISE while pushing dACLs post-auth); (3) Closed Mode (`access-session closed`) only after >99% visibility and verified Critical Auth VLAN behavior.',
                  difficulty: 'Senior'
                }
              ],
              labExercise: {
                title: 'Lab: Convert Legacy IBNS 1.0 Switchport to IBNS 2.0 C3PL with Critical Auth',
                objectives: [
                  'Configure concurrent 802.1X + MAB in IBNS 2.0, test Monitor vs Closed Mode, and simulate an ISE PSN outage to trigger Critical VLAN.'
                ],
                steps: [
                  'Configure `RADIUS` server with `automate-tester` and `aaa server radius dynamic-author` (CoA).',
                  'Build `policy-map type control subscriber` with concurrent `dot1x`/`mab` and an `AAA_DOWN` class activating `CRITICAL_DATA_VLAN`.',
                  'Block UDP 1812 toward ISE and plug in a test client; verify `show access-session details` places the port in VLAN 900.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst 9300 IOS-XE 17.15 — Configuring IEEE 802.1X Port-Based Authentication (IBNS 2.0)',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ieee_802_1x_port_based_authentication.html'
                },
                {
                  label: 'RFC 9930 — Tunnel Extensible Authentication Protocol (TEAP) (Obsoletes RFC 7170)',
                  url: 'https://www.rfc-editor.org/rfc/rfc9930.html'
                },
                {
                  label: 'RFC 9427 — TLS-Based EAP Types and TLS 1.3 (Updated by RFC 9930)',
                  url: 'https://www.rfc-editor.org/info/rfc9427/'
                },
                {
                  label: 'Microsoft Docs — Windows Credential Guard Known Issues (PEAP / MSCHAPv2)',
                  url: 'https://learn.microsoft.com/en-us/windows/security/identity-protection/credential-guard/considerations-known-issues'
                },
                {
                  label: 'Cisco ISE 3.3/3.4 — Secure Wired Access Configuration',
                  url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-3/admin_guide/b_ise_admin_3_3/b_ISE_admin_33_secure_wired_access.html'
                }
              ]
            },
            {
              id: 'ise-profiling-dacls-sgt-coa',
              title: 'Endpoint Profiling, Authorization Policies, dACLs, TrustSec SGTs & CoA',
              level: 'Senior',
              studyTime: '3 hrs',
              designBrief:
                'Design multi-probe ISE endpoint profiling (`DHCP/RADIUS/device-sensor/HTTP`), compare dACLs vs Catalyst Named ACLs vs TrustSec SGT scale, and avoid silent CoA (`RFC 5176 UDP 3799` vs IOS-XE default `UDP 1700`) and DHCP lease pitfalls.',
              tags: ['ISE 3.4', 'Profiling', 'dACL', 'TrustSec', 'SGT', 'CoA', 'Device-Tracking'],
              overview: 'Authentication only proves who or what connected; Authorization enforces what they can reach. Cisco ISE 3.4 combines multi-probe Endpoint Profiling, dynamic Downloadable ACLs (dACLs), TrustSec Security Group Tags (SGTs), and Change of Authorization (CoA) to adapt access dynamically throughout a session lifecycle.',
              keyConcepts: [
                {
                  term: 'Endpoint Profiling Probes',
                  detail: 'ISE classifies headless devices (cameras, badge readers, medical IoT) using RADIUS accounting, DHCP Option 55/60 (`ip helper-address` to PSN), CDP/LLDP via SNMP/RADIUS, HTTP User-Agent, DNS, and pxGrid telemetry.'
                },
                {
                  term: 'Downloadable ACL (dACL)',
                  detail: 'Per-user/per-device IPv4/IPv6 ACL downloaded dynamically from ISE during RADIUS Access-Accept (`Cisco-AVPair = ip:inacl#1=...`) and enforced in hardware TCAM on the Catalyst access port.'
                },
                {
                  term: 'TrustSec SGT & SGACL',
                  detail: 'Replaces brittle IP-based ACLs with a 16-bit Security Group Tag (e.g., SGT 10 = Employees, SGT 20 = Cameras, SGT 30 = DC-Apps) carried inline via CMD (Cisco MetaData) or VXLAN-GPO, or propagated via SXP. Policy is enforced in an egress SGT Matrix using SGACLs.'
                },
                {
                  term: 'CoA (Change of Authorization — RFC 5176)',
                  detail: 'Dynamic RADIUS authorization push from ISE PSN to the switch (standard **RFC 5176 UDP 3799**, while **Cisco Catalyst IOS-XE historical default is UDP 1700** unless overridden via `port 3799`) updating mid-session state: `CoA-Reauthenticate` (VLAN/dACL change), `CoA-Port-Bounce` (forces DHCP renewal on VLAN shift!), or `CoA-Terminate`.'
                },
                {
                  term: 'IP Device Tracking (SISF)',
                  detail: 'Modern `device-tracking policy` (Switch Integrated Security Features) monitors ARP/ND/DHCP so the Catalyst switch knows the endpoint\'s IP for dACL enforcement and RADIUS accounting.'
                }
              ],
              architectureDetails: [
                'dACL vs Named ACL vs SGT: dACLs are easy to manage centrally in ISE, but every unique dACL creates TCAM entries on the access switch and cannot scale infinitely if every user gets a huge dACL. Named ACLs stay pre-configured on switches (low TCAM overhead, faster auth). TrustSec SGTs scale best across large enterprises because policy is decoupled from IP addresses.',
                'Why CoA Port-Bounce is crucial: When an endpoint first boots as `Unknown` MAB (VLAN 99 quarantine) and gets profiled 5 seconds later via DHCP Option 55 as an `Axis-Camera` (VLAN 200), a simple `CoA-Reauth` moves the switchport to VLAN 200—but the camera won\'t renew its IP until its DHCP lease expires! Sending `CoA-Port-Bounce` drops link for ~1 second, forcing an immediate DHCP Discover in VLAN 200.',
                'Warning on legacy `ip device tracking`: On Catalyst 9000 IOS-XE, always use modern `device-tracking policy` attached to access ports/VLANs with `tracking enable` and `security-level glean` (never legacy global `ip device tracking probe` defaults that caused Windows duplicate-IP false positives!).',
                'Platform Limits & Rollback: Downloading hundreds of unique large dACLs consumes per-switch Security ACL TCAM on Catalyst 9200/9300; monitor `show platform hardware fed switch active fwd-asic resource tcam utilization`. Keep CoA Port-Bounce disabled on VoIP/OT switches unless explicitly tested, and permit both RFC 5176 `UDP 3799` and Catalyst default `UDP 1700` explicitly in firewall ACLs.'
              ],
              cliConfigs: [
                {
                  title: 'Catalyst 9000 SISF Device-Tracking, TrustSec & CoA Verification',
                  platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
                  code: `! === Modern SISF Device-Tracking Policy (Replaces Legacy IPDT) ===
device-tracking policy DT_ACCESS_POLICY
 security-level glean
 tracking enable
!
interface GigabitEthernet1/0/15
 device-tracking attach-policy DT_ACCESS_POLICY
!
! === TrustSec SGT Configuration (Switch Global & Enforcement) ===
cts authorization list default
cts role-based enforcement
cts role-based enforcement vlan-list 10,20,110
!
! === Verify Downloaded dACLs, SGT Assignments & CoA Counters ===
show access-session interface GigabitEthernet1/0/15 details
show ip access-lists dynamic
show cts role-based sgt-map all
show cts role-based permissions
show aaa dynamic-author statistics
!
! === Simulated IOS-XE CLI Output (offline model) ===
! SW-ACC-01# show ip access-lists dynamic
! Extended IP access list xACSACLx-IP-PERMIT-WEB-ONLY-67890abc (per-user)
!     10 permit tcp any any eq www
!     20 permit tcp any any eq 443
!     30 deny ip any any log
!
! SW-ACC-01# show aaa dynamic-author statistics
!   CoA requests received: 14, ACKs sent: 14, NAKs sent: 0 (UDP port 1700)`
                }
              ],
              expected:
                'Simulated evidence: `show ip access-lists dynamic` confirms per-user dACL installation in TCAM (`xACSACLx-IP-...`) and `show aaa dynamic-author statistics` shows `CoA requests received: 14, NAKs sent: 0`.',
              troubleshooting: [
                {
                  symptom: 'Endpoint matches ISE Profiling rule and receives a new VLAN via CoA, yet keeps its old IP and cannot pass traffic',
                  causes: [
                    'ISE Authorization Profile sent `CoA-Reauthenticate` instead of `CoA-Port-Bounce`, so the endpoint OS did not detect a link-down event to trigger a fresh DHCP request.'
                  ],
                  resolution: [
                    'Configure the ISE Profiling CoA setting (`Administration > System > Settings > Profiling > CoA Type`) to `Port Bounce` for wired transitions across VLANs, or use a single VLAN with dACLs/SGTs so VLAN changes aren\'t needed.'
                  ]
                },
                {
                  symptom: 'ISE sends `CoA-Reauth`, but Catalyst switch rejects it (`NAK`) or ignores it',
                  causes: [
                    'Missing `aaa server radius dynamic-author` with matching PSN IP/key, or asymmetric routing causing CoA to hit a switch interface other than `ip radius source-interface`.'
                  ],
                  resolution: [
                    'Check `show aaa dynamic-author statistics` for NAKs or dropped packets.',
                    'Confirm PSN IP and shared secret under `aaa server radius dynamic-author` match the NAD entry in ISE, and UDP 1700 is permitted in transit firewalls.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why do TrustSec SGTs scale far better than Downloadable ACLs (dACLs) in large enterprise networks?',
                  a: 'dACLs are IP-based and applied per-port on ingress; maintaining thousands of IP-specific ACL rules across firewalls and switches creates massive TCAM exhaustion and administrative churn whenever subnets change. TrustSec assigns an abstract role-based 16-bit SGT at ingress and enforces compact `source-SGT -> destination-SGT` SGACLs in hardware (or via SXP/VXLAN-GPO) completely independent of IP addressing.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Dynamic dACL & CoA Port-Bounce Verification',
                objectives: [
                  'Verify dynamic dACL download in Catalyst TCAM and observe CoA UDP 1700 statistics.'
                ],
                steps: [
                  'Apply `DT_ACCESS_POLICY` on an access port and authenticate a host with an ISE Authorization Profile containing a dACL (`PERMIT-WEB-ONLY`).',
                  'Inspect `show access-session interface ... details` and `show ip access-lists dynamic` to confirm the `xACSACLx-IP-...` dACL bound to the port.',
                  'Trigger a CoA from ISE Live Logs and check `show aaa dynamic-author statistics`.'
                ]
              },
              references: [
                {
                  label: 'Catalyst 9300 IOS-XE 17.15 — Change of Authorization (CoA) Support',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/change_of_authorization_support.html'
                },
                {
                  label: 'RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA / DM)',
                  url: 'https://www.rfc-editor.org/info/rfc5176'
                },
                {
                  label: 'Cisco ISE 3.4 Administrator Guide — Asset Visibility & Profiling',
                  url: 'https://www.cisco.com/c/en/us/td/docs/security/ise/3-4/admin_guide/b_ise_admin_3_4/b_ISE_admin_asset_visibility.html'
                }
              ]
            }
          ]
        },
        {
          id: 'ise-tacacs-comparison',
          name: 'TACACS+ Device Admin & ISE vs ClearPass Comparison',
          summary: 'Role-Based Access Control (RBAC) for network infrastructure using TACACS+ on ISE 3.4, plus a comprehensive architectural comparison of Cisco ISE vs Aruba ClearPass.',
          topics: [
            {
              id: 'ise-tacacs-rbac-clearpass',
              title: 'TACACS+ Device Administration, RBAC & Cisco ISE vs Aruba ClearPass',
              level: 'Senior',
              studyTime: '2.5 hrs',
              designBrief:
                'Implement encrypted TCP/49 TACACS+ per-command RBAC with safe local Console rollback on IOS-XE 17.15 and compare Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 enterprise NAC architectures.',
              tags: ['ISE 3.4', 'TACACS+', 'RBAC', 'ClearPass', 'Device Admin', 'AAA'],
              overview: 'Securing infrastructure CLI/API access requires centralized TACACS+ with granular command authorization and accounting—not shared local `enable` passwords. Additionally, senior network engineers frequently architect or migrate between Cisco ISE and HPE Aruba ClearPass, requiring mastery of their exact technical differences.',
              keyConcepts: [
                {
                  term: 'TACACS+ (TCP 49) vs RADIUS (UDP 1812/1813 / RadSec 2083)',
                  detail: 'Classic TACACS+ (RFC 8907) uses TCP 49, leaves a 12-byte cleartext header, applies MD5 XOR body obfuscation (not true cryptographic encryption; RFC 9887 introduces TACACS+ over TLS 1.3), and separates AuthN, per-command AuthZ, and Acct for Device Admin. Classic UDP RADIUS protects `User-Password` (`Attr 2`, RFC 2865) / `Tunnel-Password` (`Attr 69`, RFC 2868), provides packet integrity via `Message-Authenticator` (`Attr 80`, RFC 3579), and wraps inner creds in TLS for EAP-TLS/PEAP/TEAP—while `RadSec` (`RFC 6614` TLS / `RFC 7360` DTLS on `2083`) encrypts the entire RADIUS exchange.'
                },
                {
                  term: 'Shell Profile & Command Sets',
                  detail: 'In ISE Device Admin Work Center, a Shell Profile sets privilege level (`priv-lvl=15` or NX-OS `shell:roles="network-admin"`), while Command Sets allow/deny specific CLI commands via regex (e.g., permit `show`, deny `configure terminal`).'
                },
                {
                  term: 'Safe AAA Fallback (`if-authenticated` / `local`)',
                  detail: 'Always include `local` as the final fallback method in AAA lists (and `line console 0` emergency access) so an ISE/TACACS outage never locks engineers out of switches during an incident.'
                }
              ],
              architectureDetails: [
                'ISE 3.4 Personas: PAN (Policy Administration Node — Active/Standby config DB), MnT (Monitoring & Troubleshooting — logs/CoA UI), PSN (Policy Service Node — handles RADIUS/TACACS+/Profiling), and pxGrid (context sharing with firewalls/SIEM).',
                'Beware of `aaa authorization config-commands`: Without this command on IOS-XE, `aaa authorization commands 15` only checks Exec-mode commands (e.g., `configure terminal`) and skips sub-commands inside `interface` or `router bgp`!',
                'Always bind `ip tacacs source-interface Loopback0` and configure `single-connection` on modern IOS-XE 17.x + ISE 3.4 to reuse a persistent TCP 49 socket across multi-command sessions instead of opening/closing a separate TCP connection per submitted CLI command (interactive keystrokes travel inside SSH). Remember RFC 8907 uses MD5 obfuscation and a 12-byte cleartext header—management VRF provides routing isolation, NOT cryptographic confidentiality; wrap in IPsec or migrate to TACACS+ over TLS (`RFC 9887`, TCP 300) when FIPS/confidentiality is required.',
                'Operational Risk Warning & Deterministic Rollback: Never put TACACS+ before `local` on `CONSOLE_AUTH`, and always test a new Shell/Command Set in an active secondary SSH session WITHOUT closing your existing verified session until `priv-lvl=15` and config commands confirm cleanly.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 TACACS+ Device Admin with Per-Command AuthZ & Local Fallback',
                  platform: 'Cisco IOS-XE 17.15 + ISE 3.4',
                  code: `aaa new-model
!
tacacs server ISE-TAC-1
 address ipv4 10.200.50.11
 key 7 <REDACTED>
 single-connection
tacacs server ISE-TAC-2
 address ipv4 10.200.50.12
 key 7 <REDACTED>
 single-connection
!
aaa group server tacacs+ TACACS_GRP
 server name ISE-TAC-1
 server name ISE-TAC-2
 ip tacacs source-interface Loopback0
!
aaa authentication login VTY_AUTH group TACACS_GRP local
aaa authentication login CONSOLE_AUTH local group TACACS_GRP
aaa authorization exec VTY_EXEC group TACACS_GRP local if-authenticated
aaa authorization commands 1 VTY_CMD1 group TACACS_GRP if-authenticated
aaa authorization commands 15 VTY_CMD15 group TACACS_GRP if-authenticated
aaa authorization config-commands
aaa accounting exec default start-stop group TACACS_GRP
aaa accounting commands 15 default start-stop group TACACS_GRP
!
line con 0
 login authentication CONSOLE_AUTH
line vty 0 15
 login authentication VTY_AUTH
 authorization exec VTY_EXEC
 authorization commands 1 VTY_CMD1
 authorization commands 15 VTY_CMD15
 transport input ssh
!
! === Simulated IOS-XE TACACS+ Output (offline model) ===
! SW-CORE-01# show tacacs
!   Tacacs+ Server: 10.200.50.11:49  Status: Single-Connection Open
!   Socket opens: 1  Closes: 0  Total packets: 142`
                }
              ],
              expected:
                'Simulated evidence: `show tacacs` confirms persistent `Single-Connection Open` over `TCP/49` and ISE Device Admin Live Logs record exact per-command `configure terminal` authorization grants/denials.',
              comparisonTable: {
                title: 'Cisco ISE 3.4 vs HPE Aruba ClearPass 6.12 (Enterprise NAC Comparison)',
                headers: ['Dimension', 'Cisco ISE 3.4', 'HPE Aruba ClearPass (CPPM 6.12)'],
                rows: [
                  ['Cluster Architecture', 'Dedicated Personas: PAN (2), MnT (2), PSN (up to 50), pxGrid', 'Publisher + Subscribers (homogeneous policy/auth nodes + Insight)'],
                  ['Licensing Model', 'Term-based Essentials / Advantage / Premier (endpoint-based) + Device Admin add-on', 'Access (perpetual/subscription endpoint) + OnGuard/Onboard/TACACS+ built into Access'],
                  ['Multi-Vendor Switch/AP Support', 'Strong RADIUS standard support; deepest features (dACL/TrustSec/IBNS 2.0) favor Cisco', 'Vendor-agnostic by design; extensive native dictionary/CoA/DUR templates for Cisco, Aruba, Juniper, Arista'],
                  ['EAP Chaining / TEAP', 'Native TEAP (ISE 3.4 tracks RFC 7170 + RFC 9427 TLS 1.3; RFC 9930 obsoleted 7170 in 2026)', 'Native TEAP (6.11+) + ClearPass OnGuard persistent/dissolvable agent'],
                  ['Microsegmentation', 'Deep TrustSec SGTs, SGACL Matrices, and native SD-Access / Catalyst Center integration', 'Downloadable User Roles (DUR) for AOS-CX/AOS-10, dynamic VLAN/ACL, firewall context'],
                  ['Device Admin (TACACS+)', 'Built-in Work Center (requires Device Admin license); granular Shell/Command sets', 'Built-in TACACS+ service (included without separate Device Admin license in modern tiers)'],
                  ['Automation & Context Sharing', 'pxGrid 2.0, OpenAPI REST APIs, Ansible `cisco.ise`, Cloud-ready AWS/Azure/OCI', 'REST APIs, Extension Store (Slack/ServiceNow/CrowdStrike), ClearPass Policy Manager API'],
                  ['Best Fit Environment', 'Cisco Catalyst/Nexus/SD-Access/Firepower shops wanting end-to-end SGT enforcement', 'Heterogeneous multi-vendor campuses (Aruba + Cisco + Juniper) valuing fast deployment']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'Admins locked out of VTY SSH with "Authorization failed" even though password authentication succeeded',
                  causes: [
                    'TACACS+ authentication succeeded against ISE, but `Authorization` failed because no matching Shell Profile (`priv-lvl=15`) was returned, or `if-authenticated` was omitted during a TACACS outage.'
                  ],
                  resolution: [
                    'Verify ISE Device Admin Live Logs for the exact Authorization policy hit and confirm `Default Privilege = 15` is checked in the Shell Profile.',
                    'Connect via Console (`CONSOLE_AUTH` uses `local` first) to recover if all TACACS servers are unreachable.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why do network engineers use TACACS+ instead of RADIUS for router/switch CLI management?',
                  a: 'RADIUS combines authentication and authorization and lacks standardized per-command CLI authorization, whereas classic UDP RADIUS only hides `User-Password`/`Tunnel-Password` (with `Message-Authenticator` integrity and optional TLS protection via `RadSec` RFC 6614/7360). TACACS+ runs over TCP 49 and cleanly separates AuthN, per-command AuthZ, and Acct so ISE/ClearPass can approve or deny individual CLI commands—with the caveat that RFC 8907 uses MD5 XOR body obfuscation behind a 12-byte cleartext header (requiring trusted management transport/IPsec or RFC 9887 TLS 1.3).',
                  difficulty: 'Senior'
                },
                {
                  q: 'When would you recommend Aruba ClearPass over Cisco ISE (or vice versa) in a greenfield RFPs?',
                  a: 'Recommend Cisco ISE when the enterprise is predominantly Cisco (Catalyst 9000, SD-Access, Firepower/Secure Firewall) and wants TrustSec SGT microsegmentation, pxGrid ecosystem integration, and Catalyst Center orchestration. Recommend Aruba ClearPass in heavily multi-vendor switching/wireless estates where vendor-agnostic CoA/DUR simplicity and included TACACS+ licensing lower operational overhead.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Implement Tiered RBAC (NetOps Read-Only vs Admin) via TACACS+',
                objectives: [
                  'Configure IOS-XE TACACS+ per-command authorization and validate `show`-only restrictions vs full `conf t` rights.'
                ],
                steps: [
                  'Configure `TACACS_GRP` with `single-connection`, `aaa authorization config-commands`, and `CONSOLE_AUTH local` safety.',
                  'In ISE Device Admin, create two Command Sets (`READ_ONLY_CMDS` permitting `show` only; `FULL_ADMIN_CMDS` permitting all except `reload` without approval).',
                  'SSH as each user and confirm `READ_ONLY` fails `configure terminal` with `% Command authorization failed.` while ISE Live Logs capture every command.'
                ]
              },
              references: [
                {
                  label: 'Catalyst 9300 IOS-XE 17.15 — Configuring TACACS+',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_tacacs_.html'
                },
                {
                  label: 'RFC 8907 — The TACACS+ Protocol (Sec 4.5 & 10 Obfuscation Caveat)',
                  url: 'https://www.rfc-editor.org/info/rfc8907'
                },
                {
                  label: 'RFC 9887 — TACACS+ over TLS 1.3',
                  url: 'https://www.rfc-editor.org/info/rfc9887/'
                },
                {
                  label: 'Cisco ISE Licensing Guide',
                  url: 'https://www.cisco.com/c/en/us/products/collateral/security/identity-services-engine/ise-licensing-guide-og.html'
                }
              ]
            }
          ]
        }
      ]
    },

    // =========================================================================
    // CATEGORY 5: PROGRAMMABILITY, CATALYST CENTER & TELEMETRY
    // =========================================================================
    {
      id: 'programmability-telemetry',
      name: 'Programmability, Catalyst Center & Telemetry',
      icon: '📡',
      summary: 'Modern network automation and deep observability on IOS-XE 17.15+: YANG models, NETCONF/RESTCONF, gRPC/gNMI Model-Driven Telemetry (MDT), Catalyst Center Assurance, EPC, and Packet-Trace.',
      subcategories: [
        {
          id: 'yang-mdt-gnmi',
          name: 'NETCONF/RESTCONF YANG & Model-Driven Telemetry (MDT)',
          summary: 'Moving beyond CLI screen-scraping and 5-minute SNMP polling to structured YANG APIs and sub-second gRPC/gNMI streaming telemetry.',
          topics: [
            {
              id: 'netconf-restconf-gnmi-mdt',
              title: 'NETCONF/RESTCONF YANG Models & gRPC/gNMI Streaming Telemetry (MDT)',
              level: 'Principal',
              studyTime: '3 hrs',
              tags: ['IOS-XE 17.15', 'NETCONF', 'RESTCONF', 'YANG', 'gNMI', 'MDT', 'OpenConfig'],
              overview: 'Legacy SNMPv3 polling saturates switch CPUs and misses micro-burst drops between 5-minute intervals. IOS-XE 17.15 natively exposes structured OpenConfig, IETF, and Cisco-IOS-XE YANG models over NETCONF/RESTCONF for transactional config automation, and streams real-time operational state via gRPC/gNMI Model-Driven Telemetry (MDT).',
              keyConcepts: [
                {
                  term: 'YANG Data Models (Native vs OpenConfig vs IETF)',
                  detail: 'Schema language (RFC 7950) defining config (`rw`) and state (`ro`) trees. `Cisco-IOS-XE-native` mirrors IOS-XE features 1:1; `openconfig-*` provides vendor-neutral models across Cisco/Arista/Juniper.'
                },
                {
                  term: 'NETCONF (RFC 6241 — TCP 830)',
                  detail: 'XML/SSH-based RPC protocol featuring running/candidate datastores, explicit `lock`, `validate`, atomic `commit`, and `confirmed-commit` automatic rollback—ideal for zero-error configuration pipelines.'
                },
                {
                  term: 'RESTCONF (RFC 8040 — HTTPS 443)',
                  detail: 'Stateless HTTP/JSON RESTful interface mapping YANG paths to URLs (`/restconf/data/...`). Easy for Python `requests` or curl scripts, though lacks native multi-device candidate commit locking.'
                },
                {
                  term: 'Model-Driven Telemetry (MDT) — Dial-Out vs Dial-In',
                  detail: 'Dial-Out (`telemetry ietf subscription`): switch pushes YANG telemetry over gRPC/TCP (`kvGPB`/`GPB`) to collectors like Telegraf/TIG stack. Dial-In (gNMI TCP 9339/57400): collector connects to switch and calls `Get`, `Set`, or `Subscribe` (`sample` or event-driven `on-change`).'
                }
              ],
              architectureDetails: [
                'Always pair `telemetry ietf subscription` with `on-change` streams for critical state transitions (BGP peer down, interface oper-status flip, stack member disconnect) and `periodic` (e.g., 10s–30s `cadence`) for interface counters and CPU/memory.',
                'On Catalyst 9000 IOS-XE 17.15, enabling `gnxi` + `gnxi secure-init` activates the gNMI/gNOI server on TLS-secured port 9339 (requiring a Trustpoint/PKI certificate in production).',
                'Beware of polling huge YANG subtrees like `Cisco-IOS-XE-interfaces-oper` at 1-second intervals across 48+ ports without filtering—use tight XPath filters (e.g., `/interfaces-ios-xe-oper:interfaces/interface/statistics`) to keep `pubd`/`confd` CPU overhead under 2%.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 NETCONF, RESTCONF, gNMI & MDT Dial-Out Configuration',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9300/9500)',
                  code: `! === Enable Transactional APIs ===
netconf-yang
restconf
ip http secure-server
!
! === Enable gNMI Server (TLS Port 9339) ===
gnxi
gnxi secure-init
gnxi secure-port 9339
!
! === Model-Driven Telemetry (MDT) Dial-Out gRPC to Telegraf Collector ===
telemetry ietf subscription 101
 encoding encode-kvgpb
 filter xpath /interfaces-ios-xe-oper:interfaces/interface/statistics
 source-address 10.255.0.11
 stream yang-push
 update-policy periodic 1000         ! 10 seconds (centiseconds)
 receiver ip address 10.200.60.50 57000 protocol grpc-tcp
!
telemetry ietf subscription 102
 encoding encode-kvgpb
 filter xpath /bgp-ios-xe-oper:bgp-state-data/neighbors/neighbor/connection
 stream yang-push
 update-policy on-change             ! Instant push on BGP state change
 receiver ip address 10.200.60.50 57000 protocol grpc-tcp
!
! === Verification ===
show telemetry ietf subscription all
show telemetry internal connection
show netconf-yang sessions
show gnxi state`
                }
              ],
              comparisonTable: {
                title: 'Network Management & Telemetry Protocols Compared',
                headers: ['Protocol', 'Transport & Encoding', 'Datastore / Rollback', 'Primary Use Case'],
                rows: [
                  ['SNMPv3', 'UDP 161/162 · ASN.1 BER MIBs', 'None (stateless set/get)', 'Legacy polling; slow at scale, poor config capability'],
                  ['NETCONF', 'SSH TCP 830 · XML (YANG)', 'Candidate / Running / Confirmed-Commit', 'Production IaC config automation (Ansible, Nornir, Terraform)'],
                  ['RESTCONF', 'HTTPS TCP 443 · JSON/XML (YANG)', 'Running only (stateless HTTP verbs)', 'Lightweight API scripts, CI/CD state checks, Webhooks'],
                  ['gNMI / MDT', 'HTTP/2 gRPC · Protobuf (GPB) / JSON', 'gNMI Set/Get/Subscribe', 'Sub-second streaming observability (`on-change` + periodic)']
                ]
              },
              troubleshooting: [
                {
                  symptom: 'MDT subscription stays in `Invalid` or `Disconnected` in `show telemetry ietf subscription all`',
                  causes: [
                    'Invalid XPath syntax (must match exact YANG module prefix/namespace for that IOS-XE 17.15 release).',
                    '`on-change` requested on a counter leaf that only supports `periodic` sampling.'
                  ],
                  resolution: [
                    'Validate the exact XPath against the device\'s YANG model (`netconf-yang` schema fetch or `yang-suite`) and check `show telemetry ietf subscription <id> detail` for `Notes`.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'Why does gNMI / Model-Driven Telemetry solve micro-burst blindness compared to SNMPv3 polling?',
                  a: 'SNMP polls flat OID tables every 300 seconds, spiking device CPU and averaging away 50ms queue drops or instantaneous BGP flaps. MDT streams structured YANG metrics at 1–10 second intervals and uses event-driven `on-change` notifications over HTTP/2 gRPC, delivering immediate alert fidelity with minimal control-plane overhead.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Stream Live IOS-XE Interface & BGP Telemetry via gRPC/gNMI',
                objectives: [
                  'Enable `netconf-yang`, `restconf`, `gnxi`, and stream `yang-push` subscriptions to a local Telegraf/gnmic collector.'
                ],
                steps: [
                  'Enable `netconf-yang` and `restconf`; test a RESTCONF GET against `/restconf/data/Cisco-IOS-XE-native:native/hostname` using curl.',
                  'Configure MDT subscription 101 (`periodic 1000` for interface stats) and 102 (`on-change` for BGP neighbor state).',
                  'Shut down a BGP neighbor and observe the sub-second `on-change` gRPC push in `show telemetry internal connection` and collector logs.'
                ]
              },
              references: [
                {
                  label: 'Cisco Catalyst 9000 IOS XE 17.15 Model-Driven Telemetry & gNMI Guide',
                  url: 'https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html'
                }
              ]
            }
          ]
        },
        {
          id: 'cat-center-epc-packet-trace',
          name: 'Catalyst Center Assurance, EPC & Packet-Trace Diagnostics',
          summary: 'Operationalizing Cisco Catalyst Center 2.3.7 Assurance & SWIM alongside on-box IOS-XE Embedded Packet Capture (EPC) and FED/QFP Packet-Trace troubleshooting.',
          topics: [
            {
              id: 'catalyst-center-epc-packet-trace',
              title: 'Catalyst Center Assurance, Embedded Packet Capture (EPC) & IOS-XE Packet-Trace',
              level: 'Senior',
              studyTime: '2.5 hrs',
              designBrief: 'Combine Catalyst Center 2.3.7.x Assurance telemetry, Path Trace, and SWIM lifecycle context with on-box Catalyst 9000 EPC/FED punt counters and Catalyst 8000 QFP Packet-Trace to isolate silent drops inside switch/router ASICs.',
              tags: ['Catalyst Center', 'Assurance', 'SWIM', 'EPC', 'Packet-Trace', 'FED', 'QFP'],
              overview: 'Senior engineers cannot afford to wait for someone to drive to a remote branch with a Wireshark laptop and SPAN tap. Mastering Catalyst Center Assurance/SWIM workflows alongside on-box IOS-XE Embedded Packet Capture (EPC) and data-plane Packet-Trace/FED diagnostics lets you isolate drops directly inside the switch or router ASIC.',
              keyConcepts: [
                {
                  term: 'Catalyst Center Assurance & AI Analytics',
                  detail: 'Ingests Streaming Telemetry, NetFlow, Syslog, and ISE pxGrid to compute Client/Network Health Scores, Intelligent Capture (iCAP) wireless frames, and automated Root Cause Analysis for DHCP/DNS/RADIUS failures.'
                },
                {
                  term: 'SWIM (Software Image Management)',
                  detail: 'Catalyst Center lifecycle engine for Golden Image tagging, pre-checks, distribution, and ISSU/xFSU activation across hundreds of switches and WLCs.'
                },
                {
                  term: 'Embedded Packet Capture (EPC)',
                  detail: 'On-box Wireshark-compatible capture (`monitor capture`) built into IOS-XE Catalyst 9000 and Catalyst 8000—captures both transit data-plane and CPU control-plane packets directly to RAM buffer or `.pcap` on `flash:`.'
                },
                {
                  term: 'Packet-Trace (QFP) vs FED Punt Diagnostics',
                  detail: 'On Catalyst 8000/ASR1000 (QFP datapath), `debug platform packet-trace` reveals the exact feature (NAT, ACL, IPsec, ZBFW) that dropped a packet. On Catalyst 9000 (UADP ASIC / FED), `show platform software fed switch active punt cause` reveals why packets are punted to CPU or dropped.'
                }
              ],
              architectureDetails: [
                'EPC Best Practice on Catalyst 9000: ALWAYS bind a narrow `access-list` (or `match ipv4 ...`) and cap `buffer size` (e.g., 10–50 MB) + `limit duration 60` so capturing high-throughput 10G/25G links does not exhaust switch DRAM or overload the CPU punt path!',
                'Control-Plane EPC: Adding `control-plane` instead of an interface captures packets punted to the switch CPU (STP BPDUs, LACP, OSPF, ARP, RADIUS)—invaluable when physical ports look clean but control protocols fail.',
                'Precondition & Risk Warning: Never bind unfiltered EPC on 10G/25G/100G interfaces under load without an explicit ACL and buffer/duration limits (`monitor capture MY_CAP access-list ... buffer size 20 limit duration 60`), and verify Assurance scores remain directional only rather than proving application reachability.',
                'Deterministic Rollback: Stop and remove temporary captures immediately (`monitor capture MY_CAP stop`, `no monitor capture MY_CAP`), clear QFP debug conditions (`no debug platform condition all`), and verify CPU returns to baseline via `show processes cpu sorted`.',
                'Catalyst 9000 UADP Hardware Drop Counters: When EPC sees packets entering an interface but never leaving, check `show platform hardware fed switch active qos queue stats` (buffer tail-drops) and `show platform software fed switch active drop` / `punt cause summary` to pinpoint ACL/QoS/security ASIC drops.'
              ],
              cliConfigs: [
                {
                  title: 'IOS-XE 17.15 Embedded Packet Capture (EPC) & C8000 Packet-Trace',
                  platform: 'Cisco IOS-XE 17.15 (Catalyst 9000 / 8000)',
                  code: `! === 1. Catalyst 9000 Embedded Packet Capture (Data Plane) ===
ip access-list extended CAP_FILTER
 permit ip host 10.10.110.50 host 10.200.10.20
 permit ip host 10.200.10.20 host 10.10.110.50
!
monitor capture MY_CAP access-list CAP_FILTER
monitor capture MY_CAP interface GigabitEthernet1/0/15 both
monitor capture MY_CAP buffer size 20
monitor capture MY_CAP limit duration 60
!
monitor capture MY_CAP start
! ... reproduce issue ...
monitor capture MY_CAP stop
show monitor capture MY_CAP buffer brief
monitor capture MY_CAP export flash:issue_cap.pcap
! Always clean up after troubleshooting!
no monitor capture MY_CAP

! === 2. Catalyst 9000 Control-Plane Punt & ASIC Drop Inspection ===
show platform software fed switch active punt cause summary
show platform hardware fed switch active qos queue stats interface GigabitEthernet1/0/15

! === 3. Catalyst 8000 / ASR1000 QFP Packet-Trace (Exact Drop Feature) ===
debug platform condition ipv4 10.10.110.50/32 both
debug platform packet-trace packet 128 fia-trace data-size 2048
debug platform condition start
! ... send test ping/flow ...
debug platform condition stop
show platform packet-trace summary
show platform packet-trace packet 0
clear platform packet-trace statistics
no debug platform condition all`
                }
              ],
              troubleshooting: [
                {
                  symptom: 'Switch CPU spikes to 95% (`FED Punject` / `IOSd` high CPU) during normal traffic loads',
                  causes: [
                    'Excessive TTL=1 traceroute/routing loops, unknown multicast/ARP gleaning storms, or misconfigured EPC without an ACL filter punting gigabits of transit traffic to CPU.'
                  ],
                  resolution: [
                    'Immediately inspect `show platform software fed switch active punt cause summary` and sort by delta packet count to identify the exact punt reason (e.g., `RP<->Q` ARP, L2 control, TTL expired).',
                    'Apply Control Plane Policing (`CoPP` / `system cpp`) or fix the underlying loop/glean flood.'
                  ]
                }
              ],
              interviewQA: [
                {
                  q: 'When troubleshooting a silent packet drop on a Catalyst 8300 SD-WAN router, why is `debug platform packet-trace` superior to standard `debug ip packet`?',
                  a: '`debug ip packet` only sees packets punted to the IOSd CPU and can crash a production router under load; most transit traffic is forwarded in the QFP data plane. `debug platform packet-trace` with `debug platform condition` runs safely inline on the QFP data plane for matched 5-tuples only, showing every FIA feature traversed (NAT, SD-WAN IPsec, ACL, ZBFW) and the exact drop reason code.',
                  difficulty: 'Principal'
                }
              ],
              labExercise: {
                title: 'Lab: Capture & Export a Live .pcap via IOS-XE EPC and Trace QFP Drops',
                objectives: [
                  'Capture filtered bidirectional traffic on a Catalyst 9000 without an external laptop and inspect QFP/FED drop counters.'
                ],
                steps: [
                  'Create `CAP_FILTER` matching a specific test host pair and configure `monitor capture MY_CAP` with a 10MB buffer and 30s limit.',
                  'Start the capture, generate HTTP/ICMP traffic, stop the capture, and export `flash:issue_cap.pcap` via SCP/TFTP to Wireshark.',
                  'Verify `no monitor capture MY_CAP` removes the capture point cleanly.'
                ]
              },
              expected: 'Simulated evidence: `monitor capture MY_CAP` exports matched ACL flows cleanly without overloading CPU punts, while `show platform packet-trace summary` pins the exact QFP drop feature and `show platform software fed switch active punt cause summary` isolates ASIC punts.',
              references: [
                {
                  label: 'Cisco Catalyst 9000 IOS XE 17.15 Network Management — Embedded Packet Capture',
                  url: 'https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/nmgmt/b_1712_nmgmt_9300_cg/configuring_packet_capture.html'
                },
                {
                  label: 'Cisco Catalyst Assurance User Guide, Release 2.3.7.x',
                  url: 'https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center-assurance/2-3-7/b_cisco_catalyst_assurance_2_3_7_ug.html'
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});
