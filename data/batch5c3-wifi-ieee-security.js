/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Expert Masterclass
 * Subcategory: wifi-ieee-standards-security (14 Topics: wifi-std-*)
 * All CLI outputs and traces are Simulated (Device tested: 0).
 * RF thresholds, throughput figures, and channel plans depend on regulatory domain,
 * client radio/driver maturity, interference floor, and site survey assumptions.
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

  const SUB_STD = {
    id: 'wifi-ieee-standards-security',
    name: 'IEEE 802.11a–be Standards, Wi-Fi 6E/7, Roaming & Security',
    summary: 'Generational Wi-Fi evolution, Wi-Fi 7 MLO/puncturing, BSS coloring, TWT, WMM, 802.11k/v/r/w/h, WPA2/WPA3-Enterprise, SAE, OWE, and standards vs driver realities.'
  };

  const REFS = {
    cisco9800Cfg: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg.html',
    cisco9800Sec: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_security_wl.html',
    cisco9800Wlan: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_wlan_cg.html',
    cisco9800Rrm: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_rrm_config_model.html',
    ciscoWifi6eWp: 'https://www.cisco.com/c/en/us/products/collateral/wireless/catalyst-9100ax-access-points/white-paper-c11-743514.html',
    ciscoWifi7Ap9176: 'https://www.cisco.com/c/en/us/products/wireless/wireless-9176-series-access-points/index.html',
    ciscoWifi7Ap9178: 'https://www.cisco.com/c/en/us/products/wireless/wireless-9178-series-access-points/index.html',
    ciscoQosGuide: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_qos.html',
    cisco11kvr: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_fast_roaming.html',
    wfaWifi7: 'https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7',
    wfaWpa3: 'https://www.wi-fi.org/discover-wi-fi/security',
    rfc9930: 'https://datatracker.ietf.org/doc/rfc9930/',
    rfc7170: 'https://datatracker.ietf.org/doc/rfc7170/',
    rfc8110: 'https://datatracker.ietf.org/doc/rfc8110/',
    rfc7664: 'https://datatracker.ietf.org/doc/rfc7664/',
    ietfMlo: 'https://www.ieee802.org/11/Reports/tgbe_update.htm',
    etsi6ghz: 'https://www.etsi.org/deliver/etsi_en/303600_303699/303687/01.01.01_60/en_303687v010101p.pdf'
  };

  // =========================================================================
  // 1. wifi-std-80211abgn-legacy-compat
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211abgn-legacy-compat',
    title: 'IEEE 802.11a/b/g/n Legacy Foundations, Protection Mechanisms & Warehouse Compatibility',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deconstruct DSSS/CCK, OFDM, and HT (802.11n) PHY mechanics, ERP/HT protection overhead (CTS-to-Self, RTS/CTS, Dual-CTS), and how a single legacy barcode scanner drags down 2.4 GHz airtime in warehouses.',
    tags: ['802.11a', '802.11b', '802.11g', '802.11n', 'DSSS', 'CCK', 'OFDM', 'Protection'],
    overview: 'Even in Wi-Fi 6E/7 enterprises, **legacy 802.11a/b/g/n constraints** still dictate warehouse airtime math. Legacy 802.11b uses **DSSS/CCK** (1/2/5.5/11 Mbps, 22 MHz spectral mask) which OFDM-only 802.11g/n/ax radios cannot natively decode without preamble-level protection (`ERP-Protection` / `HT-Protection`). Allowing 1–11 Mbps mandatory or supported rates inflates beacon/probe airtime and forces **CTS-to-Self** or **RTS/CTS** wrappers around faster transmissions—turning a modern cell into a half-speed contention domain.',
    keyConcepts: [
      { term: 'DSSS/CCK (802.11b) vs OFDM (802.11a/g) vs HT (802.11n)', detail: '802.11b spreads symbols over a ~22 MHz channel using Barker codes (1/2 Mbps) and CCK (5.5/11 Mbps). 802.11a/g divide 20 MHz into 64-FFT subcarriers (48 data + 4 pilot, 312.5 kHz spacing, 4 µs symbol with 0.8 µs GI, up to 64-QAM / 54 Mbps). 802.11n (HT) adds MIMO (up to 4 spatial streams), 40 MHz bonding, 0.4 µs Short GI, A-MPDU/A-MSDU aggregation, and expands 20 MHz data subcarriers from 48 to 52.' },
      { term: 'Protection Mechanisms (ERP-Protection & HT Mixed-Mode)', detail: 'When an 802.11b client associates to a 2.4 GHz BSS (or a non-HT 11a/g client joins an 11n cell), APs set `NonERP_Present` / `Use_Protection` or `HT Operation` protection mode. Every OFDM/HT frame must be preceded by a low-rate legacy-readable `CTS-to-Self` or `RTS/CTS` exchange (plus slower slot time 20 µs vs 9 µs in 2.4 GHz), consuming disproportionate airtime even when the legacy device is mostly idle.' },
      { term: 'Legacy Warehouse Scanner & Basic Rate Discipline', detail: 'Disabling 802.11b rates (1, 2, 5.5, 11 Mbps) shrinks BSS coverage edge slightly (because DSSS tolerates lower SNR than OFDM) and stops distant clients from hanging on at 1 Mbps. Do not disable rates blindly: verify every barcode scanner, forklift terminal, HVAC controller, and medical badge supports 12 Mbps OFDM first.' }
    ],
    architectureDetails: [
      'Airtime dominance math: Sending a single 1,500-byte frame at 1 Mbps DSSS (plus PLCP long preamble ~192 µs and backoff) occupies roughly ~12.5 ms of channel time—during which 100+ Mbps HT/HE clients must wait silently.',
      '2.4 GHz 40 MHz channel bonding (`HT40`) is practically unusable in multi-AP enterprise spaces because only three non-overlapping 20 MHz channels exist (1, 6, 11 in ETSI/FCC); bonding forces heavy co-channel/adjacent-channel interference across neighboring cells.',
      'Precondition & Risk Warning: Disabling 1/2/5.5/11 Mbps rates or enforcing `12 Mbps mandatory` on a warehouse 2.4 GHz RF profile immediately disconnects any 802.11b-only legacy scanner, RTLS tag, or proprietary OT sensor. Perform a packet-level probe/association audit and device-matrix sign-off before removing CCK rates.',
      'Deterministic Rollback: Export the existing `ap dot11 24ghz rf-profile` stanza and legacy WLAN bindings before modifying data rates; keep a staged legacy-only maintenance rollback profile ready so re-enabling `rate RATE_11M mandatory` restores orphaned terminals within one CAPWAP radio update cycle.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 2.4 GHz OFDM-Only Legacy Cleanup RF Profile (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — verify zero 802.11b-only clients before applying!
configure terminal
ap dot11 24ghz rf-profile RF-WHSE-24-OFDM
 description "Disable 802.11b DSSS/CCK rates where audited clients support OFDM"
 rate RATE_1M disable
 rate RATE_2M disable
 rate RATE_5_5M disable
 rate RATE_11M disable
 rate RATE_6M supported
 rate RATE_9M supported
 rate RATE_12M mandatory
 rate RATE_18M supported
 rate RATE_24M mandatory
 rate RATE_36M supported
 rate RATE_48M supported
 rate RATE_54M supported
 chan-width 20
 no shutdown
end`
      },
      {
        title: 'Audit Connected Clients for Legacy Protocols & Protection Flags (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show wireless client summary | include 802.11b|802.11g|802.11a
show ap dot11 24ghz rf-profile RF-WHSE-24-OFDM detailed
show wireless stats client detail | include Protocol|Protection|Retry
show ap name AP-WHSE-AISLE04 config slot 0 | include Rate|Channel|Width`
      }
    ],
    expected: 'Simulated evidence: `show wireless client summary` confirms zero remaining 802.11b associations on the target warehouse RF profile, `RF-WHSE-24-OFDM` displays 1/2/5.5/11 Mbps disabled with 12 Mbps mandatory, and beacon protection flags drop after legacy client removal (actual SNR coverage edge varies by warehouse racking and antenna placement).',
    comparisonTable: {
      title: 'IEEE 802.11a / b / g / n PHY & Airtime Comparison',
      headers: ['Standard', 'Band / Width', 'Modulation / FFT', 'Max PHY Rate (per SS / Total)', 'Key Enterprise Constraint'],
      rows: [
        ['802.11b', '2.4 GHz / 22 MHz mask', 'DSSS / Barker / CCK', '11 Mbps (1 SS)', 'Triggers ERP-Protection; massive airtime penalty'],
        ['802.11a', '5 GHz / 20 MHz', 'OFDM 64-FFT (48 data)', '54 Mbps (1 SS)', 'No MIMO, no aggregation; triggers HT protection'],
        ['802.11g', '2.4 GHz / 20 MHz', 'OFDM 64-FFT (+11b fallback)', '54 Mbps (1 SS)', 'Switches to 20 µs slot time when 11b present'],
        ['802.11n (HT)', '2.4 & 5 GHz / 20, 40 MHz', 'OFDM (52 data @ 20 MHz), 64-QAM', '150 Mbps / 600 Mbps (4 SS, 40 MHz, SGI)', '40 MHz breaks 2.4 GHz reuse; legacy greenfield breaks 11a/g']
      ]
    },
    troubleshooting: [
      {
        symptom: '2.4 GHz channel utilization spikes above 65% in a warehouse aisle even though throughput graphs show <8 Mbps total',
        causes: ['An associated 802.11b client or distant scanner at 1 Mbps triggers `Use_Protection` (`CTS-to-Self`) across the entire BSS.', 'Excessive probe responses and beacons sent at 1 Mbps basic rate across 6+ SSIDs consume airtime overhead.'],
        resolution: ['Audit active protocols via `show wireless client summary` and packet captures for `NonERP_Present=1` in ERP Information Element.', 'Remove unused SSIDs, audit legacy hardware inventory, and stage `1/2/5.5/11 Mbps` disablement inside a pilot RF profile after stakeholder sign-off.']
      },
      {
        symptom: 'Legacy forklift terminals lose connectivity immediately after changing 2.4 GHz RF profile from default to OFDM-only',
        causes: ['Terminal radio hardware or firmware only supports 802.11b CCK, or relies on 1/2 Mbps basic rates to hold cell edge inside steel racking.'],
        resolution: ['Roll back the RF profile binding on the affected aisle APs to re-enable 11 Mbps mandatory or isolate legacy terminals onto a dedicated segmented zone/VLAN.', 'Plan physical AP density remediation or terminal refresh before re-attempting CCK deprecation.']
      }
    ],
    interviewQA: [
      { q: 'Why does a single idle 802.11b client hurt Wi-Fi 6 clients sharing the same 2.4 GHz AP?', a: 'B1-B2: It forces the whole cell to slow down using protection frames so the old device does not collide. Senior Detail: When a Non-ERP (802.11b) station associates, the AP advertises `ERP Use_Protection=1` and extends slot time from 9 µs to 20 µs. Nearby 11g/n/ax radios must transmit legacy-decodable `CTS-to-Self` or `RTS/CTS` headers at low CCK/DSSS rates before OFDM/HE frames, burning airtime and raising contention latency.', difficulty: 'Senior' },
      { q: 'What is the practical difference between disabling 1, 2, 5.5, and 11 Mbps in 2.4 GHz versus leaving 1 Mbps mandatory?', a: 'B1-B2: Higher minimum rates cut slow sticky clients and beacon overhead, at the cost of a slightly smaller cell radius. Senior Detail: Beacons and broadcast/multicast frames transmit at the lowest mandatory rate—so keeping 1 Mbps mandatory wastes substantial airtime per AP per SSID and lets distant devices cling with awful MCS rates. Disabling CCK forces OFDM modulation (12 Mbps mandatory typical) which trims sticky cells, though you must validate edge SNR against steel racking attenuation.', difficulty: 'Senior' },
      { q: 'Why is HT Greenfield mode rarely deployed in enterprise 802.11n networks?', a: 'B1-B2: Older devices cannot understand Greenfield headers and cause collisions. Senior Detail: HT Greenfield strips the legacy L-STF/L-LTF/L-SIG preamble fields so 802.11a/g stations fail to decode the frame duration and transmit mid-packet. Enterprise designs retain HT Mixed Mode to preserve safe CCA/NAV deferral across mixed client generations.', difficulty: 'Principal' },
      { q: 'Why should 40 MHz channels almost never be used on enterprise 2.4 GHz radios?', a: 'B1-B2: There are only three clean 20 MHz channels, so bonding leaves no room to avoid overlap. Senior Detail: In the 2.4 GHz ISM band (2400–2483.5 MHz), bonding two 20 MHz channels consumes ~40 MHz of an ~83 MHz allocation, guaranteeing severe co-channel and adjacent-channel overlap in multi-AP floor plans and forcing near-constant protection/RTS contention.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Legacy 802.11b Protection Overhead Audit & Rate-Profile Simulation',
      objectives: ['Simulated Wireshark beacon dump / Catalyst 9800 RF profile diff', 'Warehouse client inventory matrix'],
      steps: [
        'Calculate simulated airtime consumed by 6 SSIDs beaconing every 102.4 ms at 1 Mbps vs 12 Mbps basic rate.',
        'Draft a staged Catalyst 9800 2.4 GHz RF profile disabling 1/2/5.5/11 Mbps while keeping `12 Mbps mandatory` and `24 Mbps mandatory`.',
        'Document the rollback stanza and acceptance checks required before migrating forklift scanners.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg },
      { label: 'Cisco Catalyst 9800 Radio Resource Management (RRM)', url: REFS.cisco9800Rrm }
    ]
  });

  // =========================================================================
  // 2. wifi-std-80211ac-wave1-wave2
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211ac-wave1-wave2',
    title: 'IEEE 802.11ac (Wi-Fi 5) Wave 1 vs Wave 2: VHT, 256-QAM, 80/160 MHz & DL MU-MIMO Limits',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Analyze 5 GHz-only VHT PHY enhancements (256-QAM, 80/160/80+80 MHz, explicit Transmit Beamforming) and expose why Wave 2 DL MU-MIMO delivered far lower gains in real enterprise RF than vendor marketing claimed.',
    tags: ['802.11ac', 'Wi-Fi 5', 'VHT', '256-QAM', 'MU-MIMO', 'Wave 2', 'Beamforming'],
    overview: 'IEEE **802.11ac (Wi-Fi 5)** modernized the **5 GHz band exclusively** (`Very High Throughput`, VHT) while leaving 2.4 GHz on 802.11n. Wave 1 introduced 80 MHz channels, 256-QAM (MCS 8/9), and standardized explicit Transmit Beamforming (`TxBF`). Wave 2 added 160 MHz (contiguous or `80+80`), up to 4 spatial streams on typical enterprise APs, and **Downlink MU-MIMO**—yet real-world enterprise deployments often disabled or ignored DL MU-MIMO gains due to sounding overhead, client mobility, and spatial correlation limits.',
    keyConcepts: [
      { term: 'VHT 256-QAM & High-SNR Assumptions', detail: '256-QAM packs 8 bits per symbol (vs 6 bits in 64-QAM), increasing data rate by ~33% at MCS 8/9. However, denser constellation points demand substantially cleaner EVM/SNR margins; assumptions vary by receiver noise figure, fading, and interference—clients at typical office edges frequently step back down to 64-QAM or 16-QAM.' },
      { term: 'Wave 1 vs Wave 2 Feature Boundary', detail: 'Wave 1 focused on 3×3:3, 80 MHz channels, and single-user MIMO (`SU-MIMO`). Wave 2 introduced 4×4:4 radios, optional 160 MHz / `80+80 MHz`, extra 5 GHz DFS channel support, and 4-user DL MU-MIMO (max 4 spatial streams total across simultaneous clients).' },
      { term: 'Why Wave 2 DL MU-MIMO Underperformed in Enterprise', detail: 'DL MU-MIMO requires: (1) stationary clients (motion breaks channel-state beamforming matrices rapidly), (2) sufficient angular spatial separation between clients, (3) Wave 2 MU-MIMO-capable clients (`VHT Capabilities`), and (4) Null Data Packet (`NDP`) sounding overhead every few dozen milliseconds. In dense hallways or mobile offices, sounding airtime often eroded theoretical gains, and it remained **downlink-only**.' }
    ],
    architectureDetails: [
      '80 MHz channel trade-off in 5 GHz: Bonding four 20 MHz channels cuts usable non-overlapping channels dramatically (especially in ETSI EU where outdoor/DFS restrictions and SRD rules limit reuse), raising co-channel interference (CCI) and eroding SNR margin (+3 dB thermal noise floor per bandwidth doubling, i.e., +6 dB moving from 20 to 80 MHz).',
      '160 MHz in 5 GHz almost always requires spanning DFS radar channels (UNII-2 / UNII-2e); a single weather radar event triggers CAC/CSA channel evacuation across the entire 160 MHz swath, disrupting real-time voice/video sessions.',
      'Precondition & Risk Warning: Switching an enterprise 5 GHz RF profile from `20 MHz` or `40 MHz` to `80/160 MHz` on high-density office floors without verifying available clean non-DFS spectrum causes immediate CCI storms, aggressive MCS dropbacks, and client retries.',
      'Deterministic Rollback: Store baseline `dca chan-width` and `dot11ac` VHT parameters inside a versioned RF profile backup before widening channels; reverting `dca chan-width 40` (or `20`) restores reuse ratios during the next DCA cycle or forced `ap dot11 5ghz rrm channel dca restart`.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 5 GHz Balanced VHT RF Profile (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — favor 20/40 MHz in high-density enterprise floors
configure terminal
ap dot11 5ghz rf-profile RF-CORP-5G-VHT
 description "Balanced 5 GHz VHT enterprise profile (avoid blind 80/160 MHz)"
 dca chan-width 40
 rate RATE_12M mandatory
 rate RATE_24M mandatory
 no dca chan-width 160
 high-density rx-sop threshold auto
 no shutdown
end`
      },
      {
        title: 'Inspect VHT MCS, Channel Width & Spatial Streams (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show wireless client mac-address 0200.0001.0042 detail | include Protocol|Data Rate|Spatial|Channel|Width
show ap dot11 5ghz summary
show ap dot11 5ghz rrm channel
show wireless stats client detail | include VHT|Beamforming|MU-MIMO`
      }
    ],
    expected: 'Simulated evidence: `show ap dot11 5ghz rrm channel` confirms 40 MHz DCA reuse across the office floor while client details show VHT 256-QAM negotiated only when link SNR supports it (exact MCS/SNR varies by AP antenna, client hardware, and RF noise floor).',
    comparisonTable: {
      title: '802.11ac Wave 1 vs Wave 2 Enterprise Reality',
      headers: ['Attribute', '802.11ac Wave 1', '802.11ac Wave 2', 'Practical Enterprise Takeaway'],
      rows: [
        ['Band', '5 GHz only', '5 GHz only', '2.4 GHz clients still governed by 802.11n/b/g'],
        ['Max Channel Width', '80 MHz', '160 MHz / 80+80 MHz', '20/40 MHz dominates dense enterprise RF reuse'],
        ['MU-MIMO', 'None (SU-MIMO only)', 'Downlink only (up to 4 users / 4 SS)', 'Limited ROI with mobile clients + NDP sounding overhead'],
        ['MCS Max Modulation', '256-QAM (MCS 9)', '256-QAM (MCS 9)', 'Requires high SNR; drops rapidly through drywall/racks']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients advertise 802.11ac 2×2 support but peak throughput on 80 MHz is worse than neighbors on 40 MHz',
        causes: ['Severe co-channel interference (CCI) from too few non-overlapping 80 MHz channels in the building.', '+3 dB noise floor rise doubling bandwidth from 40 to 80 MHz pushed edge clients below 256-QAM decoding margin.'],
        resolution: ['Inspect `show ap dot11 5ghz rrm channel` and channel utilization across adjacent APs.', 'Step DCA channel width down to `40` or `20 MHz`, re-run RF optimization, and re-measure airtime contention and retry rate.']
      },
      {
        symptom: 'DL MU-MIMO counters stay near zero on Wave 2 APs despite 30+ connected laptops',
        causes: ['Mixed client fleet lacks Wave 2 MU-MIMO support (`VHT` partial capabilities), clients are moving, or APs sit in tight clusters lacking angular diversity.', 'Packet payloads are small/bursty (web/Teams) so the AP scheduler prefers SU-MIMO without NDP sounding overhead.'],
        resolution: ['Verify `VHT Capabilities` (`MU Beamformee Capable`) in over-the-air simulated/lab association frames.', 'Do not size capacity assuming MU-MIMO multipliers; evaluate Wi-Fi 6/6E OFDMA for multi-user small-packet efficiency instead.']
      }
    ],
    interviewQA: [
      { q: 'Why does doubling channel width from 40 MHz to 80 MHz NOT automatically double enterprise capacity?', a: 'B1-B2: Wider channels raise background noise and leave fewer separate channels for neighboring APs. Senior Detail: Doubling channel bandwidth injects +3 dB of thermal noise floor (lowering SNR by 3 dB at fixed transmit power) and slashes non-overlapping 5 GHz channels in half—dramatically increasing co-channel interference and forcing retries in dense offices.', difficulty: 'Senior' },
      { q: 'Why did 802.11ac Wave 2 DL MU-MIMO fail to deliver theoretical 3–4× gains in typical enterprises?', a: 'B1-B2: It only worked downlink, needed compatible clients standing still in different directions, and added sounding overhead. Senior Detail: Explicit `NDP`/`Compressed Beamforming Feedback` frames consume airtime and stale rapidly when clients move; mixed legacy/11ac-Wave1 clients cannot be grouped; and enterprise traffic is dominated by short bursty frames rather than sustained equal-length multi-user queues.', difficulty: 'Principal' },
      { q: 'What is the difference between 160 MHz contiguous and 80+80 MHz non-contiguous channels in 802.11ac?', a: 'B1-B2: 160 MHz uses one big block; 80+80 splits into two separate 80 MHz blocks. Senior Detail: `80+80` lets dual-LO RF front-ends bond two separated bands (avoiding a radar block in between) at higher hardware complexity and cost; contiguous 160 MHz is simpler but usually spans DFS spectrum where a single radar pulse tears down the full width.', difficulty: 'Senior' },
      { q: 'What happens to a 2.4 GHz client connected to an 802.11ac Wave 2 access point?', a: 'B1-B2: It runs as 802.11n/g/b, not 802.11ac. Senior Detail: IEEE 802.11ac is strictly a 5 GHz PHY amendment; VHT frames do not exist in 2.4 GHz (though some consumer chipsets used non-standard Broadcom TurboQAM). Wi-Fi 6 (802.11ax) was the first generation since 802.11n to upgrade 2.4 GHz natively.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Compare 20/40/80 MHz Channel Reuse & Noise-Floor Budget',
      objectives: ['ETSI/FCC 5 GHz channel chart', 'Offline Python RF link-budget estimator'],
      steps: [
        'Count non-overlapping 20, 40, 80, and 160 MHz channels available in your regulatory domain with and without DFS.',
        'Model the +3 dB noise floor impact per bandwidth doubling at fixed AP EIRP and identify where clients step down from 256-QAM to 64-QAM.',
        'Justify why a 40 MHz (or 20 MHz high-density) Catalyst 9800 RF profile outperforms 80/160 MHz in a 40-AP floor.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg },
      { label: 'Cisco Catalyst 9800 RRM Configuration Model', url: REFS.cisco9800Rrm }
    ]
  });

  // =========================================================================
  // 3. wifi-std-80211ax-wifi6-arch
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211ax-wifi6-arch',
    title: 'IEEE 802.11ax (Wi-Fi 6) Architecture: HE Subcarriers, 1024-QAM, UL/DL OFDMA & UL/DL MU-MIMO',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Examine how High Efficiency (HE / 802.11ax) shifts Wi-Fi from peak-rate chases to multi-user determinism via 4× longer OFDM symbols (78.125 kHz spacing), 1024-QAM, Resource Unit (RU) UL/DL OFDMA scheduling, and UL/DL MU-MIMO.',
    tags: ['802.11ax', 'Wi-Fi 6', 'HE', 'OFDMA', '1024-QAM', 'MU-MIMO', 'Resource Units'],
    overview: 'IEEE **802.11ax (Wi-Fi 6)** was designed specifically as **High Efficiency (`HE`)** for dense enterprise, stadium, and industrial deployments across **2.4 GHz and 5 GHz** (and extended to 6 GHz via Wi-Fi 6E). By quadrupling FFT size (`256-FFT` in 20 MHz, `78.125 kHz` subcarrier spacing, `12.8 µs` useful symbol time) and introducing AP-scheduled **UL/DL OFDMA** Resource Units (`RUs`), Wi-Fi 6 reduces per-packet contention overhead and improves multi-user latency under high client counts—even when raw peak throughput gains over 802.11ac look modest.',
    keyConcepts: [
      { term: '4× FFT & Longer Symbol Duration (78.125 kHz Spacing)', detail: '802.11ax cuts subcarrier spacing from 312.5 kHz to **78.125 kHz** (`12.8 µs` symbol duration vs `3.2 µs`). Guard Intervals expand (`0.8 / 1.6 / 3.2 µs`), giving superior multipath/delay-spread resilience in high-ceiling metal warehouses and outdoor campuses while maintaining low relative overhead.' },
      { term: 'UL/DL OFDMA & Resource Units (RUs)', detail: 'Instead of granting an entire 20/40/80 MHz channel to one small IoT packet, the AP divides spectrum into **RUs**: `26, 52, 106, 242, 484, 996`, or `2×996` tones (max 9 users on a 20 MHz channel using 26-tone RUs). For **Uplink OFDMA**, the AP broadcasts a **Trigger Frame** instructing clients on exact RU, timing, target RSSI (`TPC`), and MCS so simultaneous transmissions arrive aligned within microseconds.' },
      { term: '1024-QAM (MCS 10/11) & UL/DL MU-MIMO', detail: '1024-QAM encodes 10 bits/symbol (~25% raw boost over 256-QAM), achievable primarily in clean high-SNR short-range zones (varies by hardware noise figure). **UL/DL MU-MIMO** allows multi-antenna APs to spatially separate streams for up to 8 users simultaneously—useful for high-bandwidth bursts, whereas **OFDMA** excels for small concurrent frames.' }
    ],
    architectureDetails: [
      'Uplink OFDMA synchronization constraint: Because clients transmit simultaneously into the same AP receiver, differences in path loss trigger `near-far` interference; the AP uses Trigger Frame target-power values to instruct closer clients to back off transmit power so all RU signals hit the AP within a tight dynamic range.',
      'Real-world OFDMA adoption caveat: Not all early Wi-Fi 6 client drivers participate cleanly in UL OFDMA Trigger Frame exchanges or Buffer Status Reports (`BSR`); mixed legacy + HE cells still spend significant airtime in traditional EDCA contention.',
      'Precondition & Risk Warning: Enabling `OFDMA` or `1024-QAM` does not cure bad RF design, poor cell overlap, or excessive SSID counts. On Catalyst 9800, tuning `downlink/uplink OFDMA` or MU-MIMO features globally without checking known client-driver quirks can cause voice jitter or stalling on defective IoT firmware.',
      'Deterministic Rollback: Keep `dot11ax` profile changes scoped to a canary RF/policy tag first; maintain the prior working `ap dot11 5ghz rf-profile` settings (e.g., `no dot11ax ofdma-uplink` / `no dot11ax mu-mimo-uplink`) to revert troublesome vendor chipsets cleanly.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 5 GHz HE / OFDMA Profile Tuning (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — verify client firmware matrix before canary rollout
configure terminal
ap dot11 5ghz rf-profile RF-HQ-5G-HE
 description "Wi-Fi 6 High Efficiency RF Profile with OFDMA enabled"
 dot11ax ofdma-downlink
 dot11ax ofdma-uplink
 dot11ax mu-mimo-downlink
 dot11ax mu-mimo-uplink
 dca chan-width 20
 no shutdown
end`
      },
      {
        title: 'Verify HE Client Capabilities & OFDMA Negotiation (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show wireless client mac-address 0200.0001.0088 detail | include 802.11ax|HE|OFDMA|MCS|Spatial
show ap dot11 5ghz rf-profile RF-HQ-5G-HE detailed | include dot11ax|OFDMA|MU-MIMO
show ap name AP-HQ-FL3-01 dot11 5ghz stats tx-power`
      }
    ],
    expected: 'Simulated evidence: `RF-HQ-5G-HE` enables UL/DL OFDMA and MU-MIMO while `show wireless client detail` confirms HE MCS negotiation on compatible Wi-Fi 6 clients (exact RU allocation and efficiency depend on client queue depth and Trigger Frame scheduling).',
    comparisonTable: {
      title: 'OFDMA vs MU-MIMO in IEEE 802.11ax',
      headers: ['Dimension', 'UL/DL OFDMA', 'UL/DL MU-MIMO', 'Best Enterprise Use Case'],
      rows: [
        ['Multiplexing Domain', 'Frequency (subcarrier RUs)', 'Spatial (beamformed antennas)', 'Complementary — AP scheduler picks dynamically'],
        ['Optimal Packet Size', 'Small/bursty frames (VoIP, DNS, scanners, IoT)', 'Large frames (4K video, bulk uploads)', 'OFDMA cuts contention; MU-MIMO raises peak load'],
        ['Max Users @ 20 MHz', 'Up to 9 users (26-tone RUs)', 'Up to 8 streams (hardware-limited)', 'Typical enterprise APs use 4×4:4 radios'],
        ['Overhead Profile', 'AP Trigger Frame + BSR polling', 'Heavy NDP sounding & CSI feedback', 'OFDMA tolerates slight client motion better']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy or early-generation Wi-Fi 6 clients experience choppy audio after enabling UL OFDMA on an SSID',
        causes: ['Certain client chipset drivers mishandle Trigger Frame `Target RSSI` power backoff or stall awaiting MU Block-Ack responses.', 'Heavy mixed 802.11n/ac traffic limits AP opportunities to group pure HE Trigger bursts.'],
        resolution: ['Test disabling `dot11ax ofdma-uplink` on a canary RF profile or segment affected clients while inspecting driver revision release notes.', 'Verify client firmware against Cisco/Intel/Qualcomm compatibility advisories before re-enabling globally.']
      },
      {
        symptom: 'Zero 1024-QAM (MCS 10/11) hits appear even in a modern open-plan office',
        causes: ['High CCI from oversized channels, elevated noise floor, or insufficient SNR margin relative to client receiver sensitivity.', 'Power imbalance where AP runs higher EIRP than client return path (`asymmetric link`).'],
        resolution: ['Audit cell density, channel width (`20/40 MHz`), and adjacent interference using spectrum analyzers / RRM reports.', 'Remember that 1024-QAM is an opportunistic bonus near the AP—design capacity around sustainable lower-to-mid MCS rates.']
      }
    ],
    interviewQA: [
      { q: 'What is the core architectural shift from Wi-Fi 5 (802.11ac) to Wi-Fi 6 (802.11ax)?', a: 'B1-B2: Wi-Fi 6 focuses on efficiency for many devices at once, not just raw top speed for one laptop. Senior Detail: 802.11ax replaces pure random contention with AP-scheduled **UL/DL OFDMA** Resource Units, Trigger Frames, 4× longer OFDM symbols (`12.8 µs`), BSS coloring, and TWT—slashing overhead and latency in dense deployments across both 2.4 GHz and 5 GHz.', difficulty: 'Senior' },
      { q: 'Why does the AP send a Trigger Frame before clients can transmit UL OFDMA?', a: 'B1-B2: Clients need exact instructions so they transmit together without colliding. Senior Detail: The Trigger Frame coordinates frequency (`RU assignment`), time synchronization, duration, MCS, and `Target RSSI` power control so uplink signals from near and far stations arrive simultaneously at comparable power levels inside the AP FFT window.', difficulty: 'Principal' },
      { q: 'Why is the 12.8 µs HE symbol duration especially helpful in warehouses and steel industrial halls?', a: 'B1-B2: Longer symbols handle radio echoes reflecting off metal racks much better. Senior Detail: Warehouse steel racking creates severe multipath delay spread. Because 802.11ax supports longer guard intervals (`1.6` or `3.2 µs`) without paying the huge percentage overhead penalty seen in `3.2 µs` legacy symbols, Inter-Symbol Interference (ISI) drops substantially.', difficulty: 'Senior' },
      { q: 'When should a wireless scheduler prefer OFDMA over MU-MIMO?', a: 'B1-B2: OFDMA wins for lots of small packets; MU-MIMO wins for big downloads to a few well-separated clients. Senior Detail: Small payloads (`VoIP`, telemetry, barcode scans) suffer massive fixed preamble/contention overhead under SU/MU-MIMO; OFDMA packs multiple clients into one PPDU exchange with lower CSI sounding overhead and superior tolerance for mobile endpoints.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: RU Allocation & HE Airtime Efficiency Calculation',
      objectives: ['Offline Python RU/OFDMA frame estimator', 'Simulated HE Beacon/Trigger decode notes'],
      steps: [
        'Tabulate valid RU splits inside a 20 MHz (242-tone) and 80 MHz (996-tone) HE channel.',
        'Model airtime saved sending nine 120-byte IoT uplink packets via a single Trigger-based UL OFDMA PPDU vs nine sequential EDCA contentions.',
        'Document the canary Catalyst 9800 rollback procedure for defective client UL OFDMA drivers.'
      ]
    },
    references: [
      { label: 'Cisco Wi-Fi 6 / 6E White Paper', url: REFS.ciscoWifi6eWp },
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg }
    ]
  });

  // =========================================================================
  // 4. wifi-std-wifi6e-6ghz-discovery
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-wifi6e-6ghz-discovery',
    title: 'Wi-Fi 6E & 6 GHz Discovery: 5945–6425 MHz EU, PSC Channels, RNR, FILS & Unsolicited Probes',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master 6 GHz regulatory spectrum splits (EU/ETSI 480 MHz vs FCC 1200 MHz), why blind active scanning fails at 59 channels, and how Preferred Scanning Channels (PSC), Reduced Neighbor Report (RNR), FILS Discovery, and Unsolicited Probe Responses work together.',
    tags: ['Wi-Fi 6E', '6 GHz', 'EU', 'ETSI', 'PSC', 'RNR', 'FILS', 'UPR'],
    overview: 'Extending IEEE 802.11ax into **6 GHz** creates a greenfield band free of legacy 802.11a/b/g/n/ac clients—but introduces a massive **discovery problem**. Scanning 24 channels in **EU/ETSI (`5945–6425 MHz`, 480 MHz LPI)** or 59 channels in **US/FCC (`5925–7125 MHz`, 1,200 MHz)** would cripple roaming latency and battery life. Wi-Fi 6E solves this via **Out-of-Band discovery** (`RNR` on 2.4/5 GHz), **In-Band condensed discovery** (`FILS Discovery` / `Unsolicited Probe Responses` every 20 TU), and **Preferred Scanning Channels (`PSC`)** spaced every 80 MHz.',
    keyConcepts: [
      { term: 'EU/ETSI (5945–6425 MHz) vs US/FCC (5925–7125 MHz)', detail: 'EU/ETSI EN 303 687 allocates **480 MHz** (U-NII-5 equivalent: 24×20 MHz, 12×40 MHz, 6×80 MHz, 3×160 MHz channels) for Low Power Indoor (LPI) and Very Low Power (VLP). FCC allocates **1,200 MHz** (U-NII-5 through U-NII-8: 59×20 MHz, 14×80 MHz, 7×160 MHz), plus Standard Power with Automated Frequency Coordination (`AFC`). Multi-region designs MUST verify country-code channel masks.' },
      { term: 'Preferred Scanning Channels (PSC)', detail: 'To eliminate blind scanning of every 20 MHz channel, **PSC** designates every 4th 20 MHz channel starting at channel 5 (`5, 21, 37, 53, 69, 85` in EU 480 MHz = 6 PSCs; up to `229` in US = 15 PSCs). Each PSC sits as the primary channel inside an 80 MHz block (`ch 5` inside `1–13`, etc.), aligning discovery cleanly with wide-channel layouts.' },
      { term: 'RNR, FILS Discovery (20 TU) & Unsolicited Probe Responses (UPR)', detail: '**RNR (`Reduced Neighbor Report`)** embeds 6 GHz operating class, channel, TBTT offset, and BSSID inside 2.4/5 GHz beacons so tri-band clients jump directly to 6 GHz. **In-band**, 6 GHz APs broadcast compact **FILS Discovery** frames (~20 TU) or full **Unsolicited Probe Responses** (~20 TU, higher airtime cost) on PSCs so 6 GHz-only scanners discover BSSs rapidly without flooding active `Probe Requests`.' }
    ],
    architectureDetails: [
      'Discovery overhead vs latency trade-off: Sending **Unsolicited Probe Responses (`UPR`)** every 20 TU consumes significantly more 6 GHz airtime than compact **FILS Discovery** frames, especially with multiple SSIDs (`Multiple BSSID` / `MBSSID` collapses beacons into one frame carrying virtual BSSID profiles to mitigate overhead).',
      '6 GHz security + discovery coupling: Even if RNR/FILS work perfectly, Wi-Fi 6E clients silently ignore any 6 GHz BSS that omits mandatory `PMF (802.11w)`, `WPA3`, or `OWE`—making mismatched security profiles a top hidden root cause of "6 GHz SSID invisible" tickets.',
      'Precondition & Risk Warning: Setting a 6 GHz RF profile to non-PSC primary channels without working RNR advertisements from co-located 2.4/5 GHz radios causes severe roaming delays or complete discovery failures for clients scanning strictly PSCs. Also verify **EU LPI** rules: indoor-only integral antennas, no weatherproof outdoor LPI use.',
      'Deterministic Rollback: Keep `rnr` enabled on co-located 2.4/5 GHz radios and retain `psc-enforced` DCA until client roaming telemetry proves healthy 6 GHz attach rates; disabling 6 GHz band (`ap dot11 6ghz shutdown`) immediately steers tri-band fleets cleanly back to 5 GHz.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 6 GHz EU-Ready RF Profile & MBSSID / FILS (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — EU 5945-6425 MHz LPI domain example
configure terminal
ap dot11 6ghz rf-profile RF-EU-6G-PSC
 description "EU 6 GHz 80 MHz PSC-aligned RF profile"
 dca chan-width 80
 no shutdown
exit
wireless profile multi-bssid MBSSID-6G-CORP
 description "Reduce 6 GHz beacon overhead via Multiple-BSSID"
 dot11ax target-waketime
exit
! Ensure co-located 2.4/5 GHz RF profiles keep RNR advertisement active
show ap dot11 6ghz network | include PSC|FILS|RNR|UnSol`
      },
      {
        title: 'Verify 6 GHz Channel Domain, RNR & Client Band Attachment (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show ap dot11 6ghz summary
show ap country | include EU|DE|PL|NL|US
show wireless client summary | include 6GHz|802.11ax
show ap name AP-EU-HQ-01 dot11 6ghz rrm channel`
      }
    ],
    expected: 'Simulated evidence: `show ap dot11 6ghz summary` displays APs assigned to EU PSC-aligned channels (`5, 21, 37, 53, 69, 85`) within `5945–6425 MHz`, and co-located 5 GHz beacons advertise RNR neighbor elements pointing to active 6 GHz BSSIDs.',
    comparisonTable: {
      title: '6 GHz Discovery Mechanisms & Regulatory Scope',
      headers: ['Mechanism / Region', 'Channel / Frame Scope', 'Airtime Overhead', 'Operational Role'],
      rows: [
        ['EU/ETSI (`EN 303 687`)', '5945–6425 MHz (480 MHz, 24×20 MHz, 6 PSCs)', 'Low (only 6×80 / 3×160 MHz)', 'LPI indoor-only; watch channel reuse at 160 MHz'],
        ['US/FCC (`U-NII 5–8`)', '5925–7125 MHz (1200 MHz, 59×20 MHz, 15 PSCs)', 'Flexible (14×80 / 7×160 MHz)', 'Adds Standard Power outdoor/indoor via AFC'],
        ['RNR (`Out-of-Band`)', 'Embedded inside 2.4 / 5 GHz Beacons', 'Minimal', 'Primary discovery path for tri-band clients'],
        ['FILS Discovery vs UPR', 'In-band 6 GHz every ~20 TU', 'FILS low / UPR higher', 'Accelerates in-band scanning on PSCs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Windows/macOS Wi-Fi 6E laptops stay stuck on 5 GHz and never associate to the 6 GHz radio right underneath the AP',
        causes: ['WLAN runs WPA2-Enterprise or Transition Mode without mandatory PMF (`802.11w`), violating 6 GHz requirements.', '5 GHz radio is disabled or `RNR` advertisement failed to include the 6 GHz SSID (or regulatory country code mismatch leaves client unable to scan channel).'],
        resolution: ['Confirm WPA3-Ent/SAE/OWE + `security pmf mandatory` on the 6 GHz-mapped WLAN.', 'Check `show ap country`, verify co-located 5 GHz radio advertises RNR elements containing the target 6 GHz channel/BSSID, and verify client OS/driver country domain matches.']
      },
      {
        symptom: 'High 6 GHz beacon/management airtime utilization (>10–15%) with 5+ SSIDs broadcast',
        causes: ['`Unsolicited Probe Responses` configured every 20 TU instead of compact `FILS Discovery`, or legacy non-MBSSID mode multiplying full beacons.', '20 MHz non-PSC channel scatter forcing extra active probe floods from roaming clients.'],
        resolution: ['Enable `Multiple-BSSID` (`MBSSID`), keep SSID count lean (<=3–4 corporate profiles), prefer `FILS Discovery` over `UPR`, and align DCA to PSC primary channels.']
      }
    ],
    interviewQA: [
      { q: 'Why did IEEE 802.11ax / Wi-Fi 6E introduce PSC, RNR, and FILS Discovery specifically for 6 GHz?', a: 'B1-B2: There are too many 6 GHz channels for clients to scan them all fast without draining batteries. Senior Detail: With 24 channels in EU (`5945–6425 MHz`) and 59 channels in the US (`5925–7125 MHz`), blind active probing kills battery and pushes roaming well past VoIP tolerances. Out-of-band **RNR** tells tri-band clients where to look; in-band **PSCs** (every 4th channel) + 20 TU **FILS Discovery** frames accelerate discovery while minimizing overhead.', difficulty: 'Senior' },
      { q: 'What is the key planning difference between EU/ETSI and US/FCC 6 GHz spectrum?', a: 'B1-B2: Europe currently only opened 480 MHz (lower 6 GHz) while the US opened 1,200 MHz. Senior Detail: EU (`5945–6425 MHz`) yields just six 80 MHz channels, three 160 MHz channels, and **one** non-overlapping 320 MHz channel—meaning global templates using 160/320 MHz designed for the US immediately cause unacceptable CCI inside European multi-floor offices.', difficulty: 'Principal' },
      { q: 'Why is FILS Discovery generally preferred over Unsolicited Probe Responses (UPR) on busy enterprise 6 GHz SSIDs?', a: 'B1-B2: FILS frames are much smaller, so they waste less radio airtime. Senior Detail: Both transmit roughly every 20 TU on 6 GHz PSC channels, but a full UPR mirrors a bloated Probe Response frame (hundreds of bytes), whereas FILS Discovery sends a compact skeleton frame containing timing, SSID short-hash, and PHY capabilities—saving airtime in high-density venues.', difficulty: 'Senior' },
      { q: 'What happens to a 6 GHz AP deployment if you disable 2.4 GHz and 5 GHz radios simultaneously in an office?', a: 'B1-B2: Clients lose the fast "map" pointing them to 6 GHz and scan much slower. Senior Detail: Disabling co-located 2.4/5 GHz radios eliminates Out-of-Band **RNR** advertisements, forcing clients to fall back exclusively to in-band PSC/FILS scanning (slower initial attach and longer roam discovery) while also stranding legacy non-6E devices.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: EU vs US 6 GHz PSC Channel Plan & Discovery Frame Audit',
      objectives: ['EU EN 303 687 channel list (ch 1–93)', 'Simulated beacon/RNR/FILS checklist'],
      steps: [
        'List all 6 EU PSC channels (`5, 21, 37, 53, 69, 85`) and map each to its enclosing 80 MHz and 160 MHz blocks.',
        'Trace a simulated tri-band client boot sequence: 5 GHz Beacon RNR IE -> direct jump to 6 GHz ch 37 -> FILS Discovery -> WPA3-SAE/Ent auth.',
        'Contrast airtime overhead of 1 SSID using MBSSID + FILS vs 6 SSIDs using non-MBSSID + UPR.'
      ]
    },
    references: [
      { label: 'Cisco Wi-Fi 6 / 6E White Paper', url: REFS.ciscoWifi6eWp },
      { label: 'ETSI EN 303 687 — 6 GHz WAS/RLAN Standard (PDF)', url: REFS.etsi6ghz }
    ]
  });

  // =========================================================================
  // 5. wifi-std-80211be-wifi7-mlo
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211be-wifi7-mlo',
    title: 'IEEE 802.11be (Wi-Fi 7) & Multi-Link Operation (MLO): MLSR/EMLSR/MLMR, STR vs NSTR & Cisco CW9176/CW9178',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Demystify EHT (802.11be) Multi-Link Operation modes (STR vs NSTR, MLSR/EMLSR vs MLMR), Cisco CW9176/CW9178 PoE++/mGig architecture, and separate real latency/reliability gains from immature client-driver behavior.',
    tags: ['802.11be', 'Wi-Fi 7', 'EHT', 'MLO', 'EMLSR', 'STR', 'NSTR', 'CW9176', 'CW9178'],
    overview: 'IEEE **802.11be (`Extremely High Throughput`, EHT / Wi-Fi 7)** delivers `4096-QAM`, up to `320 MHz` channels, Preamble Puncturing, Multi-RU (`MRU`), and—most importantly for enterprises—**Multi-Link Operation (`MLO`)**. MLO binds multiple radios (e.g., 5 GHz + 6 GHz) behind a single **Multi-Link Device (`MLD`) MAC identity**, enabling faster link switching, latency tail reduction, and selective multi-band aggregation. Yet **STR vs NSTR** RF isolation limits and early OS/driver bugs mean real enterprise ROI hinges heavily on hardware architecture (like Cisco **CW9176/CW9178**) and client maturity.',
    keyConcepts: [
      { term: 'Single-Link vs Multi-Link Modes (MLSR, EMLSR, MLMR)', detail: '**MLSR (`Multi-Link Single Radio`)**: one active radio toggles between links sequentially. **EMLSR (`Enhanced MLSR`)**: listens across multiple links with minimal spatial chains, then rapidly shifts all spatial chains onto whichever link wins contention first—ideal for low-cost laptops/phones improving latency without full dual-TX cost. **MLMR (`Multi-Link Multi-Radio`)**: true concurrent multi-radio TX/RX across bands.' },
      { term: 'STR (Simultaneous TX/RX) vs NSTR (Non-STR)', detail: '**STR** requires strong physical RF isolation (typically wide band gap like 5 GHz + 6 GHz, or 2.4 + 5/6 GHz) so transmitting on one radio does not deafen the co-located receiver (`self-interference / IDC`). Close-proximity links (e.g., two 5 GHz channels or lower 6 GHz near upper 5 GHz) behave as **NSTR**, forcing synchronized start/end frames to avoid self-jamming.' },
      { term: 'Cisco CW9176 / CW9178 Hardware & Infrastructure Reality', detail: 'Cisco **CW9176I/D1** (tri-band 4×4 Wi-Fi 7) and **CW9178I** (quad-radio with dedicated scanning radio, 4×4 client radios, dual 10G mGig ports, integrated BLE/UWB/GNSS) require **802.3bt PoE++** (`Class 6`, ~47–52 W on CW9178I) and **Cat6A mGig** uplinks for full multi-radio mode; under legacy 802.3at PoE+, radios throttle down.' }
    ],
    architectureDetails: [
      'MLD security dependency: Wi-Fi 7 **MLO mandates WPA3 / SAE / OWE with PMF (`802.11w`)** across participating links so session keys (`PTK/GTK`) and Replay Counters remain synchronized at the MLD MAC layer; legacy WPA2-only SSIDs disable MLO.',
      'Real-world client latency vs aggregation reality: Many first-wave Wi-Fi 7 laptop chipsets prioritize **EMLSR** (fast contention switching / lower worst-case jitter, single active TX link at a time) rather than full **STR MLMR** packet striping, because antenna isolation inside thin metal laptops makes true simultaneous TX/RX expensive and power-hungry.',
      'Precondition & Risk Warning: Deploying CW9176/CW9178 APs onto legacy 1G PoE+ (802.3at) switch ports silently downgrades radio transmit capabilities, drops spatial streams or USB ports, and bottlenecks 10G mGig uplinks. Verify switch power budget (`802.3bt`), cabling (`Cat6A`), and IOS-XE version (`17.15.2+` / `17.18.x`) before hardware swap.',
      'Deterministic Rollback: On Catalyst 9800, MLO participation is cleanly decoupled via `dot11be-profile` attached to each WLAN. If a buggy client driver crashes or stalls under MLO, remove the affected band from `mlo-group` or swap the WLAN back to a non-MLO `dot11be-profile` without rebooting APs.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 802.11be / MLO Group Profile (Simulated)',
        platform: 'Cisco IOS-XE 17.15.2+ / 17.18.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — verify AP model (CW9176/CW9178) & WPA3 policy first
configure terminal
dot11be-profile PROF-BE-5G6G-MLO
 description "Enable Wi-Fi 7 MLO on 5 GHz + 6 GHz only (exclude congested 2.4 GHz)"
 mlo-group 5ghz
 mlo-group 6ghz
 no mlo-group 24ghz
exit
wlan WLAN-CORP-WPA3 10 CORP-WIFI7
 dot11be-profile PROF-BE-5G6G-MLO
 security wpa wpa3
 security pmf mandatory
 no shutdown
end`
      },
      {
        title: 'Inspect MLD Client Links, PoE++ Power Mode & 802.11be Profile (Simulated)',
        platform: 'Cisco IOS-XE 17.15.2+ Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show dot11be profile summary
show dot11be profile detailed
show wireless client mac-address 0200.0002.0011 detail | include MLD|MLO|EHT|Link|STR
show ap name AP-HQ-CW9178-01 power | include Class|Mode|Throttled`
      }
    ],
    expected: 'Simulated evidence: `show dot11be profile detailed` confirms `mlo-group 5ghz` + `6ghz` active (2.4 GHz excluded), `show ap name ... power` verifies full 802.3bt operation, and client detail reports MLD binding metadata (exact STR vs EMLSR mode depends on client chipset/driver).',
    comparisonTable: {
      title: 'Wi-Fi 7 MLO Operational Modes Compared',
      headers: ['MLO Mode', 'Simultaneous TX/RX?', 'Antenna / Isolation Cost', 'Enterprise Latency & Throughput Impact'],
      rows: [
        ['**MLSR**', 'No (single radio hops links)', 'Lowest', 'Modest reliability; switching latency penalty'],
        ['**EMLSR**', 'Listens dual, TX/RX single link w/ all chains', 'Low-Moderate (popular in Wave-1 laptops)', 'Strong latency-tail reduction; no true sum-of-bands peak rate'],
        ['**MLMR-NSTR**', 'No independent TX/RX (synced frame start/end)', 'Moderate', 'Improves link diversity when bands sit close (e.g., 5G-U + 6G-L)'],
        ['**MLMR-STR**', 'Yes (independent async TX & RX per link)', 'Highest (filters + physical antenna gap)', 'True multi-band aggregation + best latency; rare in thin clients']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wi-Fi 7 client associates on 6 GHz only and never establishes a secondary 5 GHz MLO link',
        causes: ['SSID is configured with WPA2 or optional PMF instead of mandatory WPA3/PMF.', 'Client driver disables MLO on 2.4/5 GHz or `mlo-group` is missing the target band in `dot11be-profile`; also check AP-side MLD address mismatch or outdated OS/driver build.'],
        resolution: ['Verify `security wpa wpa3` and `security pmf mandatory`, check `show dot11be profile detailed`, and validate client OS/chipset Wi-Fi 7 MLO driver support matrix.']
      },
      {
        symptom: 'Newly installed CW9178I AP reports degraded throughput and only negotiates 2.5G or 1G Ethernet uplink',
        causes: ['Access switch port supplies only `802.3at` (PoE+, 30 W) instead of `802.3bt` (`UPOE / Class 6`), or legacy Cat5e cabling fails 10G mGig auto-negotiation.'],
        resolution: ['Inspect `show power inline` on switch and `show ap name ... power` on 9800 WLC; upgrade switch port / injector (`CW-INJ-8` / `802.3bt`) and certify Cat6A cabling to 10GBASE-T.']
      }
    ],
    interviewQA: [
      { q: 'Why do many real-world Wi-Fi 7 laptops behave as EMLSR rather than full STR MLMR?', a: 'B1-B2: Putting two radios transmitting and receiving at the exact same time inside a thin laptop causes them to drown each other out. Senior Detail: True **STR** (`Simultaneous TX/RX`) demands expensive diplexer/filter isolation and physical antenna separation across bands (hardest between upper 5 GHz and lower 6 GHz). **EMLSR** lets a client monitor two links cheaply and swing all spatial streams onto the first winning channel—capturing latency gains without massive battery/BOM cost.', difficulty: 'Principal' },
      { q: 'Why is excluding 2.4 GHz from `mlo-group` often smart on enterprise Wi-Fi 7 WLANs?', a: 'B1-B2: 2.4 GHz is slow and noisy, so binding it into MLO usually hurts predictability. Senior Detail: Mixing high-contention 2.4 GHz (high retry rates, legacy ERP protection, tiny 20 MHz capacity) with clean 5/6 GHz links risks dragging MLO link-selection logic onto congested spectrum unless specific IoT/edge coverage recovery demands 2.4 GHz fallback.', difficulty: 'Senior' },
      { q: 'What is the difference between STR and NSTR in 802.11be MLO?', a: 'B1-B2: STR lets both links send/receive independently; NSTR forces them to take turns sending together so one does not jam the other. Senior Detail: In **NSTR** (`Non-Simultaneous TX/RX`), strong in-device coexistence (`IDC`) leakage between adjacent frequency bands means transmitting on Link 1 raises the noise floor on Link 2 above decodable thresholds—forcing frame alignment.', difficulty: 'Senior' },
      { q: 'What physical campus switch prerequisites are easy to miss when ordering CW9176 / CW9178 APs?', a: 'B1-B2: You need PoE++ power and faster Cat6A cabling, not just swapping AP boxes on old ports. Senior Detail: CW9178I requires `802.3bt` (`Class 6`, ~47–52 W) and dual `10G mGig` uplinks over Cat6/Cat6A for full quad-radio operation; connecting to legacy `802.3at` 30 W ports triggers throttled radio/port modes.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Wi-Fi 7 MLO Design Checklist & PoE++/mGig Readiness Audit',
      objectives: ['CW9176/CW9178 hardware spec sheet', 'Simulated Catalyst 9800 `dot11be-profile`'],
      steps: [
        'Compare `EMLSR` vs `STR MLMR` behavior for a VoIP/Teams roaming call between two APs.',
        'Draft a Catalyst 9800 `dot11be-profile` binding 5 GHz + 6 GHz only and attach it to a WPA3-Enterprise SSID.',
        'Build a pre-migration switch port audit table flagging `802.3at` PoE+, `1G` uplink, and Cat5e runs requiring remediation.'
      ]
    },
    references: [
      { label: 'Cisco Wireless 9176 Series Access Points', url: REFS.ciscoWifi7Ap9176 },
      { label: 'Cisco Wireless 9178 Series Access Points', url: REFS.ciscoWifi7Ap9178 },
      { label: 'Wi-Fi Alliance — Wi-Fi CERTIFIED 7', url: REFS.wfaWifi7 }
    ]
  });

  // =========================================================================
  // 6. wifi-std-preamble-puncturing-320
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-preamble-puncturing-320',
    title: 'Static vs Dynamic Preamble Puncturing & 320 MHz Channel Reality (EU vs US)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Explain IEEE 802.11be static and dynamic Preamble Puncturing + Multi-RU (MRU) operations, and prove arithmetically why 320 MHz channels are virtually undeployable for multi-cell enterprise designs inside the EU 5945–6425 MHz allocation.',
    tags: ['802.11be', 'Wi-Fi 7', 'Preamble Puncturing', '320 MHz', 'MRU', 'EU', 'ETSI'],
    overview: 'Before Wi-Fi 7, narrowband interference (a 20 MHz radar or congested incumbent link) inside an 80/160 MHz channel forced the entire channel to shrink down to 20 or 40 MHz (`channel-width fallback`). **Preamble Puncturing** (introduced optionally in 802.11ax, standardized/mandatory for Wi-Fi 7 wide channels via **Disabled Subchannel Bitmap** + **Multi-RU**) carves out the dirty 20 MHz subchannel(s) while retaining usable adjacent spectrum. Meanwhile, headline **320 MHz** bandwidth runs straight into regulatory walls—especially in **Europe**, where `5945–6425 MHz` yields only **one** non-overlapping 320 MHz deployment option.',
    keyConcepts: [
      { term: 'Static vs Dynamic Preamble Puncturing', detail: '**Static Puncturing**: AP permanently masks an interfering 20 MHz (or 40 MHz inside 160/320) subchannel via the **EHT Operation** `Disabled Subchannel Bitmap` across beacons so every associated EHT client avoids it. **Dynamic Puncturing**: AP evaluates per-TXOP clear channel assessment (`CCA`) on secondary subchannels and punctures busy segments on-the-fly for that frame exchange using `MU-RTS`/EHT signaling.' },
      { term: 'Multi-RU (MRU) Complement to Puncturing', detail: 'In 802.11ax, one client could receive only a single contiguous RU, stranding spectrum on either side of a punctured hole. 802.11be **MRU** combines multiple non-contiguous RUs for one station (e.g., `484+242` tones inside an 80 MHz channel punctured by 20 MHz), reclaiming usable bandwidth cleanly.' },
      { term: '320 MHz EU (`480 MHz`) vs US (`1200 MHz`) Channel Math', detail: 'Using center frequency formula `5950 + 5 × ch`: EU `5945–6425 MHz` (`ch 1–93`) holds only two **overlapping** 320 MHz blocks — **ch 31** (`5945–6265 MHz`, `320-1`) and **ch 63** (`6105–6425 MHz`, `320-2`) — sharing 160 MHz in the middle! Therefore EU allows **1 non-overlapping 320 MHz cell** max (vs US `5925–7125 MHz`, which fits up to **3 non-overlapping** 320 MHz channels: `31, 95, 159`).' }
    ],
    architectureDetails: [
      'Legacy client compatibility risk: Pre-Wi-Fi 7 (`802.11ax` non-puncture / `11ac`) clients sharing the BSS do NOT understand EHT `Disabled Subchannel Bitmap` MRU holes—so mixed-client WLANs must restrict puncturing or drop legacy devices onto contiguous primary subchannels.',
      'Why 320 MHz harms multi-AP capacity: Even in the US (3 non-overlapping 320 MHz channels), 3-channel reuse across a 3D multi-floor high-rise creates heavy vertical/horizontal CCI. Plus, doubling bandwidth from 80 -> 160 -> 320 MHz raises receiver thermal noise floor by **+6 dB**, cutting range for high-MCS rates.',
      'Precondition & Risk Warning: Never push 320 MHz DCA widths onto production EU corporate floors expecting higher capacity—every neighboring AP ends up co-channel on the exact same 320 MHz swath, collapsing airtime into contention.',
      'Deterministic Rollback: Default enterprise EU 6 GHz RF profiles to `40 MHz` or `80 MHz` (6 non-overlapping 80 MHz channels in EU!). Reserve 160/320 MHz strictly for isolated labs, RF-shielded test benches, or sparse ultra-short-range single-AP rooms.'
    ],
    cliConfigs: [
      {
        title: 'Python 6 GHz 320 MHz / 160 MHz / 80 MHz EU vs US Overlap Check (Simulated)',
        platform: 'Python 3.11+ (Simulated Offline Spectrum Check)',
        code: `# Verify non-overlapping 6 GHz 320 MHz options (5950 + 5*ch center MHz)
def span_320(ch):
    center = 5950 + 5 * ch
    return (center - 160, center + 160)

eu_range = (5945, 6425)   # 480 MHz (ETSI EN 303 687)
us_range = (5925, 7125)   # 1200 MHz (FCC U-NII 5-8)
for ch in [31, 63, 95, 127, 159, 191]:
    lo, hi = span_320(ch)
    in_eu = lo >= eu_range[0] and hi <= eu_range[1]
    in_us = lo >= us_range[0] and hi <= us_range[1]
    print(f"ch {ch:3d}: {lo}-{hi} MHz | EU={in_eu} | US={in_us}")`
      },
      {
        title: 'Catalyst 9800 6 GHz Channel Width Enforcement for Enterprise EU (Simulated)',
        platform: 'Cisco IOS-XE 17.15.2+ Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — enforce 80 MHz max in multi-AP EU 6 GHz enterprise
configure terminal
ap dot11 6ghz rf-profile RF-EU-6G-ENT80
 dca chan-width 80
 no dca chan-width 160
 no shutdown
end
show ap dot11 6ghz rrm channel`
      }
    ],
    expected: 'Simulated evidence: The Python check confirms only `ch 31 (5945–6265 MHz)` and `ch 63 (6105–6425 MHz)` fit inside EU `5945–6425 MHz` (overlapping by 160 MHz -> 1 non-overlapping 320 MHz channel), while `RF-EU-6G-ENT80` caps EU multi-AP deployments to 80 MHz (6 non-overlapping channels).',
    comparisonTable: {
      title: '6 GHz Non-Overlapping Channel Count (EU vs US)',
      headers: ['Channel Width', 'EU (`5945–6425 MHz`, 480 MHz)', 'US (`5925–7125 MHz`, 1200 MHz)', 'Thermal Noise Penalty vs 20 MHz'],
      rows: [
        ['**20 MHz**', '24 channels', '59 channels', '0 dB (baseline)'],
        ['**40 MHz**', '12 channels', '29 channels', '+3 dB'],
        ['**80 MHz**', '6 channels (sweet spot EU)', '14 channels', '+6 dB'],
        ['**160 MHz**', '3 channels (tight 3D reuse)', '7 channels', '+9 dB'],
        ['**320 MHz**', '**1 non-overlapping** (ch 31 OR 63)', '3 non-overlapping (ch 31, 95, 159)', '+12 dB']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Vendor PoC hits 4+ Gbps on one 320 MHz test AP, but real 20-AP EU floor collapses below 80 MHz speeds',
        causes: ['Single-AP lab test had zero adjacent APs; EU 480 MHz fits only one non-overlapping 320 MHz channel, causing 100% co-channel contention across all 20 APs.', '+6 dB noise floor rise over 80 MHz drops edge clients far below 4096-QAM thresholds.'],
        resolution: ['Redesign multi-AP EU 6 GHz floors on **80 MHz** (6 non-overlapping channels) or **40 MHz** (12 channels in ultra-dense venues) and reserve 320 MHz for isolated lab demos.']
      },
      {
        symptom: 'Static preamble puncturing leaves throughput degraded for Wi-Fi 6E clients sharing an 80 MHz AP channel',
        causes: ['Pre-Wi-Fi 7 (802.11ax) clients lack EHT MRU support and fall back to the narrower unpunctured primary subchannel only.'],
        resolution: ['Check client capability mix (`show wireless client summary`); if non-EHT devices dominate, move primary/DCA channel completely off the interfering 20 MHz segment rather than relying on puncturing.']
      }
    ],
    interviewQA: [
      { q: 'Why can you NOT build a multi-cell enterprise 320 MHz Wi-Fi 7 network in Europe today?', a: 'B1-B2: Europe only opened 480 MHz of 6 GHz spectrum, which holds just one full non-overlapping 320 MHz channel. Senior Detail: Between `5945–6425 MHz`, `320-1` (ch 31, `5945–6265 MHz`) and `320-2` (ch 63, `6105–6425 MHz`) overlap by 160 MHz. Every neighboring AP on a multi-AP floor becomes co-channel, destroying reuse and inflating noise floor by +12 dB vs 20 MHz.', difficulty: 'Principal' },
      { q: 'How does Static Preamble Puncturing differ from Dynamic Preamble Puncturing in 802.11be?', a: 'B1-B2: Static blocks a known bad 20 MHz slice all the time; Dynamic skips a busy slice only for the current burst. Senior Detail: **Static** puncturing uses the `Disabled Subchannel Bitmap` inside EHT Operation beacons for persistent narrowband incumbents (e.g., DFS radar/fixed links). **Dynamic** puncturing lets the AP assess secondary subchannels per TXOP and puncture busy 20/40 MHz slices on the fly via signaling.', difficulty: 'Senior' },
      { q: 'Why does Multi-RU (MRU) matter when Preamble Puncturing is enabled?', a: 'B1-B2: Without MRU, punching a hole in the middle of a channel strands the good pieces on both sides for one user. Senior Detail: Legacy 802.11ax assigns at most one contiguous RU per station. 802.11be **MRU** combines split blocks (like `484+242` tones) so a single user utilizes both sides of a punctured 20 MHz hole.', difficulty: 'Senior' },
      { q: 'What happens to a Wi-Fi 6E client connecting to a Wi-Fi 7 AP that has punctured a 20 MHz subchannel?', a: 'B1-B2: It cannot use the punctured wide MRU layout like a Wi-Fi 7 client can, so it falls back to narrower contiguous width. Senior Detail: 802.11ax preamble puncturing was optional and rarely implemented in Wi-Fi 6/6E client silicon; Wi-Fi 7 standardized the EHT signaling and MRU combinations cleanly.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Run 6 GHz EU vs US 320 MHz Channel Math & Noise-Floor Audit',
      objectives: ['Python 3.11+ script', 'EU/FCC 6 GHz spectrum table'],
      steps: [
        'Run the offline Python span calculator to prove `ch 31` and `ch 63` overlap by 160 MHz inside EU `5945–6425 MHz`.',
        'Verify `ch 31, 95, 159` form three non-overlapping 320 MHz spans in US `5925–7125 MHz`.',
        'Design an EU 6 GHz office floor channel plan using 80 MHz PSC channels maximizing horizontal and vertical separation.'
      ]
    },
    references: [
      { label: 'ETSI EN 303 687 — 6 GHz WAS/RLAN Standard (PDF)', url: REFS.etsi6ghz },
      { label: 'Wi-Fi Alliance — Wi-Fi CERTIFIED 7', url: REFS.wfaWifi7 }
    ]
  });

  // =========================================================================
  // 7. wifi-std-bss-coloring-obss-pd
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-bss-coloring-obss-pd',
    title: 'BSS Coloring & Spatial Reuse (OBSS-PD / SRG): Thresholds, Transmit-Power Rules & Hidden Collisions',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Examine how IEEE 802.11ax BSS Coloring tags intra-BSS vs inter-BSS frames in the PHY header, how Spatial Reuse (`non-SRG OBSS-PD` & `SRG`) adjusts CCA thresholds + transmit power proportionally, and why aggressive tuning triggers hidden-node collisions.',
    tags: ['BSS Coloring', 'Spatial Reuse', 'OBSS-PD', 'SRG', '802.11ax', 'CCA', 'Hidden Node'],
    overview: 'Traditional 802.11 CSMA/CA treats every decodable co-channel preamble above `-82 dBm` (`Signal Detect`) identically—causing an AP to defer even to a faint neighbor BSS down the hall. **BSS Coloring** (`6-bit Color`, values `1–63` in the `HE-SIG-A` PHY header) lets radios distinguish **My BSS** from **Overlapping BSS (`OBSS`)**. Combined with **OBSS-PD (`Packet Detect`) Spatial Reuse**, stations may ignore weak inter-BSS preambles up to a configurable threshold (`-82 dBm` to `-62 dBm`) **only if** they proportionally lower their own transmit power to protect the neighboring cell.',
    keyConcepts: [
      { term: '6-Bit BSS Color (1–63) & Color Collision Handling', detail: 'Each 802.11ax/be AP advertises a `Color` (`1–63`, `0` reserved/disabled) in `HE Operation` and stamps it into every `HE` PHY header. On Catalyst 9800, **RRM** coordinates color assignment to prevent adjacent co-channel APs sharing a color; if collisions happen, APs report `BSS Color Collision` events and switch colors cleanly.' },
      { term: 'Non-SRG OBSS-PD Threshold vs TX Power Rule', detail: 'Default IEEE CCA preamble-detect threshold is `-82 dBm`. Raising **non-SRG OBSS-PD** by `+X dB` (say from `-82` to `-72 dBm`, `+10 dB`) allows parallel transmission over weak neighbor frames—**but mandates** dropping TX power by an equal `-X dB` relative to the `+21 dBm` reference ceiling (`max TX <= 21 - (OBSS_PD - (-82))`, i.e., `+11 dBm` at `-72 dBm` OBSS-PD) so you do not blast the neighbor!' },
      { term: 'SRG (Spatial Reuse Group) vs Non-SRG', detail: '**Non-SRG** treats all foreign colors identically (`-82` to `-62 dBm` max). **SRG** allows an enterprise to define trusted friendly AP groups sharing a common BSS/group bitmap with coordinated minimum/maximum OBSS-PD rules (less common than basic non-SRG in mixed deployments).' }
    ],
    architectureDetails: [
      'Compatibility limitation: **BSS Coloring applies ONLY to HE (`802.11ax`) and EHT (`802.11be`) frames**! Legacy `802.11a/b/g/n/ac` frames carry no PHY color field, so radios MUST still defer conservatively at `-82 dBm` whenever legacy frames dominate the channel.',
      'RX-SOP vs OBSS-PD confusion: Do NOT confuse `RX-SOP` (which blindly drops weak incoming frames *including your own distant edge clients*!) with `OBSS-PD` (which selectively ignores *foreign-colored* weak HE frames while still hearing your own BSS clients at `-82 dBm`).',
      'Precondition & Risk Warning: Setting `non-srg-max` too aggressively (e.g., `-62 dBm`) in dense indoor offices or metal warehouses dramatically expands **hidden-node collisions**—especially harming uplink transmissions from edge clients that cannot judge the distant receiver SNR accurately.',
      'Deterministic Rollback: Document default `non-srg-max` (`-82 dBm` / disabled) before testing moderate values like `-76` to `-72 dBm` on a single high-density RF profile canary; monitor client retry rate, MCS drop, and voice MOS before expanding.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 5 GHz OBSS-PD Spatial Reuse Canary Tuning (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — start conservatively (e.g., -78 dBm) on canary RF profile
configure terminal
ap dot11 5ghz rf-profile RF-AUDITORIUM-5G-SR
 description "Moderate OBSS-PD canary — monitor retries closely"
 dot11ax spatial-reuse obss-pd
 dot11ax spatial-reuse obss-pd non-srg-max -78
 no shutdown
end`
      },
      {
        title: 'Verify Assigned BSS Colors & Spatial Reuse State (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show ap dot11 5ghz rf-profile RF-AUDITORIUM-5G-SR detailed | include spatial-reuse|obss-pd
show ap dot11 5ghz network | include Color|Spatial
show wireless stats client detail | include Retry|TX Power`
      }
    ],
    expected: 'Simulated evidence: `show ap dot11 5ghz rf-profile` confirms `obss-pd non-srg-max -78` active (proportional +4 dB deferral adjustment paired with strict TX power ceiling reduction), and RRM assigns non-colliding BSS Colors `1–63` across neighboring co-channel APs.',
    comparisonTable: {
      title: 'OBSS-PD Spatial Reuse vs RX-SOP vs Legacy CCA',
      headers: ['Feature', 'Applies To', 'Affects Own Distant Clients?', 'Hidden-Node Risk'],
      rows: [
        ['**Legacy CCA (`-82 dBm`)**', 'All 802.11a–be frames', 'No (hears down to sensitivity)', 'Lowest (most conservative)'],
        ['**OBSS-PD (`-82..-62 dBm`)**', 'Foreign-colored HE/EHT frames only', 'No (preserves intra-BSS hearing)', 'Moderate–High if tuned too aggressive (`>-70 dBm`)'],
        ['**RX-SOP (Vendor Tuning)**', 'Drops weak receiver frames indiscriminately', '**YES** (drops faint own clients too!)', 'High — can sever edge clients & roaming']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Client retry rates jump sharply from ~10% to 35%+ after tuning `obss-pd non-srg-max -64` in an open-plan office',
        causes: ['Aggressive `-64 dBm` threshold allows overlapping stations to transmit simultaneously during faint neighbor receptions, creating classic hidden-node collisions at the receiver.', 'TX power reduction rule clipped uplink/downlink SNR margin below stable MCS levels.'],
        resolution: ['Dial back `non-srg-max` immediately toward conservative `-78` to `-82 dBm` (or disable OBSS-PD) and confirm retry drop.', 'Fix underlying co-channel interference properly with narrower channels (`20 MHz`) and lower AP EIRP rather than pushing OBSS-PD extremes.']
      },
      {
        symptom: 'Zero spatial reuse improvement observed in a mixed university hall running 802.11ax APs',
        causes: ['Significant share of connected laptops/tablets are 802.11ac/n clients whose frames carry no BSS Color header.', 'RRM or static misconfiguration left adjacent co-channel APs with identical BSS Colors (`Color Collision`).'],
        resolution: ['Verify client generation mix and check `show ap dot11 5ghz network` for colliding BSS Colors across adjacent APs.', 'Trigger RRM color re-evaluation where collisions persist.']
      }
    ],
    interviewQA: [
      { q: 'How does OBSS-PD Spatial Reuse prevent a station from destroying a neighboring AP call when it ignores the neighbor preamble?', a: 'B1-B2: It is only allowed to talk over a weak neighbor if it lowers its own volume proportionally. Senior Detail: IEEE 802.11ax couples every `+1 dB` increase in `OBSS-PD` deferral threshold (above `-82 dBm`) with a strict **`-1 dB` reduction in maximum transmit power** (anchored to the reference ceiling, e.g., `21 dBm` at `-82 dBm` -> `11 dBm` at `-72 dBm`), bounding outward interference.', difficulty: 'Principal' },
      { q: 'What is the fundamental difference between BSS Coloring (`OBSS-PD`) and Cisco RX-SOP?', a: 'B1-B2: RX-SOP ignores *every* quiet device—even your own clients far away—while OBSS-PD only ignores *neighbor* Wi-Fi 6/7 cells. Senior Detail: **RX-SOP** raises the receiver squelch indiscriminately (all generations, intra- and inter-BSS), risking disconnecting cell-edge clients. **OBSS-PD** reads the 6-bit `HE-SIG-A` BSS Color first and only applies relaxed deferral to *inter-BSS* HE/EHT frames.', difficulty: 'Senior' },
      { q: 'Why does BSS Coloring lose effectiveness in a mixed Wi-Fi 5 (802.11ac) and Wi-Fi 6 environment?', a: 'B1-B2: Older Wi-Fi 5 frames do not carry a color tag, so radios cannot tell which AP they belong to. Senior Detail: Legacy `802.11a/b/g/n/ac` preambles omit the `BSS Color` field; stations encountering non-HE frames must revert to standard `-82 dBm` preamble-detect deferral.', difficulty: 'Senior' },
      { q: 'Why should an engineer fix co-channel design (e.g., 20 MHz / Tx power) before cranking `obss-pd non-srg-max` to `-62 dBm`?', a: 'B1-B2: Ignoring neighbors aggressively causes hidden collisions and forces huge power cutbacks. Senior Detail: Spatial reuse is a secondary optimization for already well-engineered cells; aggressive `-62 dBm` thresholds drop TX power severely (breaking asymmetric links) and trigger simultaneous transmissions colliding silently at receiving APs.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: OBSS-PD Threshold vs Max TX Power Budget & Hidden-Node Review',
      objectives: ['IEEE 802.11ax power-coupling rule table', 'Catalyst 9800 canary RF profile'],
      steps: [
        'Calculate the maximum allowed TX power (`21 dBm - Δ`) for OBSS-PD values `-82, -78, -74, -70, -62 dBm`.',
        'Design a canary rollback criterion comparing baseline retry % vs post-change retry % on a dense auditorium floor.',
        'Explain why `RX-SOP` must not be confused with `OBSS-PD` during a TAC escalation.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 RRM Configuration Model', url: REFS.cisco9800Rrm },
      { label: 'Cisco Wi-Fi 6 / 6E White Paper', url: REFS.ciscoWifi6eWp }
    ]
  });

  // =========================================================================
  // 8. wifi-std-twt-powersave-iot
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-twt-powersave-iot',
    title: 'Target Wake Time (TWT), U-APSD & Legacy PS-Poll: Battery Scanners vs Enterprise Latency',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Compare legacy 802.11 Power Save (TIM/DTIM PS-Poll), WMM Power Save (U-APSD), and 802.11ax Individual vs Broadcast Target Wake Time (TWT), balancing IoT/scanner battery life against VoIP latency and buffered-packet drops.',
    tags: ['TWT', 'U-APSD', 'PS-Poll', 'DTIM', 'Power Save', 'IoT', 'Battery'],
    overview: 'Battery-operated barcode scanners, VoWiFi handsets, and sensors survive shifts by sleeping their radios between frames. Legacy **PS-Poll (`TIM/DTIM`)** wakes clients blindly at beacon intervals and retrieves one buffered frame per poll; **U-APSD (`WMM-PS`)** bursts buffered voice/video frames via trigger packets; **Target Wake Time (`TWT`)** in 802.11ax/be lets the AP and client negotiate explicit wake schedules (`seconds to hours`) with zero beacon-polling contention. Misaligned DTIM/TWT timers, however, add jitter to interactive apps or silently drop queued frames when clients roam or sleep too long.',
    keyConcepts: [
      { term: 'Legacy PS-Poll (TIM / DTIM) & Buffer Overhead', detail: 'In standard power-save mode, the AP buffers unicast traffic and sets a bit in the Beacon **TIM (`Traffic Indication Map`)**. Clients wake every `listen interval`, send `PS-Poll`, and receive one frame at a time (`More Data` bit). Broadcast/multicast frames flush strictly on **DTIM** beacons—setting `DTIM=1` wakes clients constantly (hurts battery), while `DTIM=2` or `3` saves battery but delays ARP/mDNS broadcasts slightly.' },
      { term: 'U-APSD (Unscheduled Automatic Power Save Delivery)', detail: 'Part of WMM-PS (`802.11e`), **U-APSD** lets a VoWiFi handset transmit a single uplink packet (e.g., RTP voice frame) that simultaneously acts as a **Trigger Frame** prompting the AP to flush buffered downlink frames in that Access Category immediately—dramatically lowering power-save latency for bi-directional voice.' },
      { term: 'Individual TWT vs Broadcast TWT (802.11ax / be)', detail: '**Individual TWT** negotiates private AP-to-STA wake agreements (`Trigger-Enabled` or `Non-Trigger`), decoupling wake schedules from beacons for IoT sensors and phones. **Broadcast TWT** groups multiple clients into shared AP-defined wake windows inside beacons/probe frames, ideal for predictable low-power telemetry cohorts. Remember: **TWT saves battery and cuts contention, NOT peak throughput.**' }
    ],
    architectureDetails: [
      'AP memory/buffer aging risk: If an IoT sensor negotiates an aggressive TWT sleep interval while an application keeps sending TCP keepalives or multicast ARP traffic, AP per-STA frame queues can overflow or age out—causing silent packet loss and TCP retransmits.',
      'Real-world scanner / VoWiFi caveat: Older warehouse scanners often exhibit buggy **U-APSD** firmware (e.g., failing to set trigger bits on `AC_VO` or freezing during `DTIM` transitions), causing one-way audio or missed WMS pick notifications until PS mode is tuned to `CAM` (`Constantly Awake Mode`) or validated `PS-Poll`.',
      'Precondition & Risk Warning: Enabling `dot11ax twt-broadcast-support` globally or raising `DTIM` above `3` on WLANs carrying latency-sensitive VoWiFi/nurse-call alerts or mDNS AirPlay can induce call clipping, missed paging broadcasts, or delayed wake-up alerts.',
      'Deterministic Rollback: Keep `dot11ax target-waketime` and `DTIM` changes scoped to dedicated IoT/voice WLAN profiles; reverting `dtim 1` (or `no dot11ax twt-broadcast-support`) restores standard wake timing immediately on new client associations.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 TWT & DTIM Configuration for IoT / Enterprise WLAN (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — verify IoT client TWT support before enabling broadcast TWT
configure terminal
wlan WLAN-IOT-TWT 22 IOT-SENSORS
 dot11ax target-waketime
 dot11ax twt-broadcast-support
 no shutdown
exit
wireless profile policy POL-IOT-TWT
 description "IoT policy with tuned DTIM and session settings"
! Set DTIM carefully per radio band (example: 2 or 3 for battery savings vs latency)
ap dot11 5ghz dot11ax twt-broadcast
end`
      },
      {
        title: 'Inspect TWT Negotiations & Client Power-Save States (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show run wlan WLAN-IOT-TWT
show wireless client summary | include Power
show wireless client mac-address 0200.0003.0055 detail | include Power|TWT|U-APSD|DTIM
show ap dot11 5ghz network | include DTIM|TWT`
      }
    ],
    expected: 'Simulated evidence: `show run wlan WLAN-IOT-TWT` shows `dot11ax target-waketime` and `twt-broadcast-support` enabled, and client detail reports active power-save / TWT agreement status (actual battery-life gains depend heavily on device radio sleep floor, background apps, and AP retry counts).',
    comparisonTable: {
      title: 'Wi-Fi Power-Save Mechanisms Compared',
      headers: ['Mechanism', 'Wake Scheduling', 'Best Device Class', 'Latency / Failure Trap'],
      rows: [
        ['**Legacy PS-Poll (`TIM/DTIM`)**', 'Beacon-driven (`DTIM=1..5`)', 'Legacy scanners / basic sensors', '1 frame per poll; slow downlink bursts'],
        ['**U-APSD (`WMM-PS`)**', 'Client uplink frame triggers flush', 'VoWiFi handsets, push-to-talk', 'Buggy client firmware causes silent DL drops'],
        ['**Individual TWT (`11ax/be`)**', 'Unicast AP–STA negotiated schedule', 'Modern smartphones, smart sensors', 'Long sleep intervals age out ARP/TCP queues'],
        ['**Broadcast TWT (`11ax/be`)**', 'Shared AP-scheduled cohort windows', 'Dense warehouse IoT fleets', 'Requires AP + client firmware alignment']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Warehouse handheld scanners intermittently miss WMS push notifications for 5–15 seconds despite strong RF signal',
        causes: ['Aggressive `U-APSD` or TWT sleep timer combined with high `DTIM` (`>=5`) delays multicast/ARP delivery or server-initiated wakes.', 'Scanner drops off `PS-Poll` queue when roaming across APs before buffered packets flush.'],
        resolution: ['Test lowering `DTIM` to `1–2` or temporarily disabling `U-APSD`/TWT on the scanner profile to isolate client firmware power-save bugs.', 'Review AP packet capture for `More Data=1` flags without matching client `PS-Poll` / trigger frames.']
      },
      {
        symptom: 'Battery life claims on Wi-Fi 6 IoT devices fail to materialize after enabling TWT on the 9800 WLC',
        causes: ['Application polls cloud telemetry every 2 seconds, overriding sleep savings; or device chipset only advertises TWT support without actively requesting agreements.', 'AP did not enable `twt-broadcast` at the radio level alongside the WLAN knob.'],
        resolution: ['Check `show wireless client detail` for actual active TWT session agreements (`TWT Flow ID`), and inspect radio-level `show ap dot11 5ghz network` settings.', 'Tune application keepalive cadence alongside RF sleep timers.']
      }
    ],
    interviewQA: [
      { q: 'How does Target Wake Time (TWT) reduce both battery drain AND channel contention compared to legacy PS-Poll?', a: 'B1-B2: Instead of every sleeping device waking up at the exact same beacon timer, they agree on private wake appointments with the AP. Senior Detail: Legacy PS-Poll synchronizes wakes to `DTIM`/beacons, causing post-beacon contention spikes (`thundering herd`). **TWT** schedules non-overlapping individual or cohort wake intervals—keeping client RF chains powered down longer and spreading airtime demand deterministically.', difficulty: 'Senior' },
      { q: 'Why does changing DTIM from 1 to 3 affect battery life vs multicast latency?', a: 'B1-B2: Higher DTIM lets devices sleep longer between broadcast check-ins, at the cost of delaying broadcasts slightly. Senior Detail: APs buffer broadcast/multicast frames (ARP, mDNS, paging) until a `DTIM` beacon. With `102.4 ms` beacons, `DTIM=1` wakes clients every `~102 ms`; `DTIM=3` wakes them every `~307 ms`—saving wake cycles while adding up to ~300 ms latency to multicast discovery.', difficulty: 'Senior' },
      { q: 'How does U-APSD improve power efficiency specifically for VoWiFi handsets?', a: 'B1-B2: Whenever the phone sends voice audio up, the AP immediately replies with any waiting voice packets down—so the phone goes right back to sleep. Senior Detail: Bi-directional RTP generates periodic uplink frames (e.g., every 20 ms). Under **U-APSD (`WMM-PS`)**, an uplink frame in a trigger-enabled AC wakes the AP queue immediately without separate `PS-Poll` control frames.', difficulty: 'Senior' },
      { q: 'What happens if an IoT device uses a 60-second TWT sleep interval behind an enterprise switch with a short ARP cache or firewall TCP timeout?', a: 'B1-B2: Packets may get dropped or connections reset while the sensor is asleep. Senior Detail: AP downlink buffers hold only a bounded frame count/age; if unicast pings, ARP requests, or keepalives arrive during long sleep windows, they age out before the client wakes—causing retransmissions, stale sessions, or false "device offline" alerts in monitoring tools.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Power-Save Latency & DTIM Budget Audit for Warehouse Scanners',
      objectives: ['Simulated Catalyst 9800 WLAN/DTIM config', 'Scanner vendor datasheet power-save matrix'],
      steps: [
        'Calculate worst-case multicast buffering delay for `DTIM=1, 2, 3, 5` assuming `102.4 ms` (100 TU) beacon intervals.',
        'Compare `PS-Poll`, `U-APSD`, and `TWT` behavior for a voice handset sending 20 ms RTP packets vs a temperature sensor waking every 10 s.',
        'Draft a segmented `IOT-SENSORS` WLAN profile keeping `TWT` isolated from legacy barcode scanners.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg },
      { label: 'Cisco Wi-Fi 6 / 6E White Paper', url: REFS.ciscoWifi6eWp }
    ]
  });

  // =========================================================================
  // 9. wifi-std-wmm-80211e-edca-qos
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-wmm-80211e-edca-qos',
    title: 'WMM (IEEE 802.11e) EDCA QoS: AC_VO/AC_VI/AC_BE/AC_BK, AIFS/CWmin/TXOP, DSCP-to-UP & Fastlane',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Trace end-to-end wired-to-wireless QoS markings (`DSCP` <-> `802.1p/UP` <-> `WMM AC`), EDCA contention parameters (`AIFSN`, `CWmin/CWmax`, `TXOP`), Cisco Platinum/Fastlane QoS Map alignment, and why mis-marking bulk traffic as `AC_VO` destroys airtime.',
    tags: ['WMM', '802.11e', 'EDCA', 'QoS', 'DSCP', 'UP', 'Fastlane', 'TXOP'],
    overview: 'Wi-Fi is a **half-duplex shared medium**, so traditional Ethernet strict-priority egress queues do not exist over the air. **WMM (`Wi-Fi Multimedia`, derived from IEEE 802.11e)** delivers statistical QoS via **EDCA (`Enhanced Distributed Channel Access`)**: four Access Categories (**`AC_VO`, `AC_VI`, `AC_BE`, `AC_BK`**) compete for airtime using tuned **`AIFSN`**, **`CWmin/CWmax`**, and **`TXOP`** timers. Because wireless clients—not just APs—choose which AC they transmit in, **DSCP-to-UP (`RFC 8325`)**, **QoS Map (`802.11u`)**, and **Cisco Fastlane / QoS Profiles** are critical to preserve symmetric enterprise voice/video quality.',
    keyConcepts: [
      { term: 'Four WMM Access Categories & EDCA Timers', detail: 'Each STA/AP maintains four contention queues: **`AC_VO` (UP 6/7, Voice — smallest `AIFSN=2`, `CWmin=3`, `CWmax=7`, `TXOP=1.504 ms` OFDM)**, **`AC_VI` (UP 4/5, Video — `AIFSN=2`, `CWmin=7`, `CWmax=15`, `TXOP=3.008 ms`)**, **`AC_BE` (UP 0/3, Best Effort — `AIFSN=3`, `CWmin=15`, `CWmax=1023`, `TXOP=0` single frame)**, and **`AC_BK` (UP 1/2, Background — `AIFSN=7`, `CWmin=15`, `CWmax=1023`)**. Lower `AIFSN`/`CWmin` statistically win contention first—never absolute preemption!' },
      { term: 'DSCP-to-UP Trust Boundary (RFC 8325 vs Legacy Mapping)', detail: 'Legacy 3-bit MSB truncation blindly mapped `EF (DSCP 46)` to `UP 5 (AC_VI)` instead of `AC_VO`, and `AF41 (34)` to `UP 4`. Modern **RFC 8325** / Catalyst 9800 **Platinum** profiles map **`EF (46)` -> `UP 6 (AC_VO)`**, **`CS5/AF4x` -> `AC_VI`**, **`AF3x/AF2x/CS0` -> `AC_BE`**, and **`CS1` -> `AC_BK`** cleanly across CAPWAP outer DSCP + inner 802.11e UP.' },
      { term: 'Cisco Fastlane / QoS Map & Admission Control (CAC)', detail: '**WMM** alone does not prevent 40 video streams from starving `AC_VO`; **Admission Control (`CAC` / `ADDTS`)** caps maximum allowed voice/video airtime share per radio (forcing excess flows down to `AC_BE`). **QoS Fastlane / `802.11u QoS Map`** pushes AP-authoritative DSCP-to-UP tables directly to supported clients (`iOS/macOS/Windows`) so uplink markings match wired switch policy.' }
    ],
    architectureDetails: [
      'Uplink DSCP spoofing hazard: Leaving switchport/WLAN QoS trust open to untrusted laptops or rogue apps allows malware or misconfigured backups to tag packets `DSCP 46 (EF)` -> `AC_VO`, starving legitimate Teams/Webex calls and wrecking airtime via tiny `TXOP` bursts with zero aggregation efficiency.',
      'CAPWAP tunnel DSCP preservation: On Catalyst 9800 Centralized/Local mode, the AP encapsulates client 802.11 frames inside **CAPWAP** (`UDP 5247`). Intermediate switches MUST trust and preserve outer CAPWAP DSCP markings from AP switchports (`trust device cisco-ap` / `auto qos`) all the way to the WLC—otherwise everything collapses to `DSCP 0` (`AC_BE`).',
      'Precondition & Risk Warning: Enabling **Mandatory WMM Admission Control (`CAC`)** for voice/video on WLANs where clients do NOT send proper `ADDTS` requests (many consumer laptops/browsers) breaks Webex/Teams calls or drops them into blocked queues. Validate client `ADDTS` behavior before enforcing mandatory CAC.',
      'Deterministic Rollback: Keep `wireless profile policy` bound to a named QoS profile (`platinum`, `gold`, `silver`, or custom `RFC 8325` map) so reverting policy bindings back to `silver` (Best Effort) takes effect cleanly without touching global switch QoS ACLs.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 WMM Policy & RFC 8325 QoS Mapping (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — bind Platinum QoS & WMM policy for voice/collab WLAN
configure terminal
wlan WLAN-CORP-VOICE 12 CORP-VOICE
 wmm require
 no shutdown
exit
wireless profile policy POL-CORP-VOICE
 service-policy input platinum-up
 service-policy output platinum
 qos-map enable
 no shutdown
end`
      },
      {
        title: 'Verify Policy-Map DSCP-to-UP & WMM Stats (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show policy-map interface wireless policy POL-CORP-VOICE
show wireless profile policy detailed POL-CORP-VOICE | include QoS|WMM|Service
show ap name AP-HQ-FL2-04 dot11 5ghz stats qos`
      }
    ],
    expected: 'Simulated evidence: `show wireless profile policy detailed POL-CORP-VOICE` confirms `platinum` / `platinum-up` QoS service-policies and `qos-map` active, with `EF (46)` traffic mapped to `UP 6 (AC_VO)` over CAPWAP while untrusted bulk traffic stays in `AC_BE`.',
    comparisonTable: {
      title: 'Standard WMM / EDCA Access Category Parameters (AP / Client OFDM Typical)',
      headers: ['WMM AC', 'User Priority (UP)', 'Typical DSCP (`RFC 8325`)', 'Client `AIFSN / CWmin–CWmax`', '`TXOP` Limit (OFDM)'],
      rows: [
        ['**AC_VO (Voice)**', 'UP 6, UP 7', '`EF (46)` / `CS6 (48)`', '2 / 3–7', '1.504 ms'],
        ['**AC_VI (Video)**', 'UP 4, UP 5', '`AF41–43`, `CS4`, `CS5`', '2 / 7–15', '3.008 ms'],
        ['**AC_BE (Best Effort)**', 'UP 0, UP 3', '`CS0 (0)`, `AF2x`, `AF3x`', '3 / 15–1023', '0 (1 frame)'],
        ['**AC_BK (Background)**', 'UP 1, UP 2', '`CS1 (8)` (Scavenger)', '7 / 15–1023', '0 (1 frame)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Teams/Webex audio suffers choppy one-way jitter on downlink while uplink voice sounds crystal clear',
        causes: ['Upstream campus switchport or WAN router stripped `DSCP EF` to `0` before reaching the Catalyst 9800, flattening downlink CAPWAP packets into `AC_BE`.', 'Or AP switchport lacks QoS trust so inner/outer markings diverge at the AP boundary.'],
        resolution: ['Capture CAPWAP headers or check `show policy-map interface` along the WLC-to-AP path to find where `EF (46)` is remarked to `CS0`.', 'Align `service-policy` and switchport trust boundaries end-to-end (`RFC 8325`).']
      },
      {
        symptom: 'Bulk file downloads inexplicably destroy VoIP quality and tank overall Wi-Fi throughput on a floor',
        causes: ['Application or misconfigured DSCP policy accidentally stamped bulk TCP downloads with `CS6 (48)` or `EF (46)`, pushing massive packets into **`AC_VO`** (short `TXOP`, low aggregation, aggressive contention).'],
        resolution: ['Inspect client/switch QoS counters for unexpected `AC_VO` packet volume; classify and remark non-voice bulk streams down to `AC_BE` (`CS0`) or `AC_BK` (`CS1`) at the policy edge.']
      }
    ],
    interviewQA: [
      { q: 'Why does WMM NOT guarantee deterministic zero-jitter voice priority like wired strict-priority queues?', a: 'B1-B2: Wi-Fi devices still share the air using polite random timers—WMM only tilts the odds in favor of voice. Senior Detail: **EDCA** assigns smaller `AIFSN` and `CWmin/CWmax` windows to `AC_VO` (`2 / 3–7`) than `AC_BE` (`3 / 15–1023`), making voice statistically win contention first. It cannot preempt a slow legacy frame already on the air, nor prevent collisions if too many devices transmit `AC_VO` simultaneously.', difficulty: 'Senior' },
      { q: 'Why can accidentally tagging a bulk backup job as `AC_VO` (UP 6) make BOTH voice and overall Wi-Fi slower?', a: 'B1-B2: Bulk traffic grabs the fast voice lane, blocking real calls and wasting channel time with tiny allowed bursts. Senior Detail: `AC_VO` uses aggressive `CWmin=3` (high collision risk under load) and a tiny **`TXOP=1.504 ms`** limit with lower A-MPDU aggregation ceilings—starving real VoWiFi frames while wrecking efficiency for everyone else.', difficulty: 'Principal' },
      { q: 'What problem did RFC 8325 fix compared to older DSCP-to-WMM mapping tables?', a: 'B1-B2: Old rules mis-sorted traffic like `EF (46)` voice into the video queue instead of the voice queue. Senior Detail: Classic MSB-3 truncation mapped `DSCP 46` (`101110` -> top 3 bits `101` = `UP 5`) into **`AC_VI`**, mixing voice with video bursts. **RFC 8325** explicitly aligns `EF (46)` to **`UP 6 (AC_VO)`**, `AF4x` to `AC_VI`, and `CS1` to `AC_BK`.', difficulty: 'Senior' },
      { q: 'How does `802.11u QoS Map` / Cisco Fastlane help with *uplink* client QoS?', a: 'B1-B2: The AP tells the phone/laptop exactly how to tag its outgoing Wi-Fi packets so they match corporate policy. Senior Detail: Without `QoS Map`, client operating systems guess UP markings inconsistently. When enabled, the AP sends a DSCP-to-UP exception map during association so supported clients (e.g., iOS/macOS) tag uplink Webex/Teams RTP consistently into `AC_VO`.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Trace End-to-End Wired DSCP <-> CAPWAP <-> WMM EDCA Mapping',
      objectives: ['RFC 8325 mapping table', 'Catalyst 9800 `platinum` / `platinum-up` policy review'],
      steps: [
        'Map `EF (46)`, `AF41 (34)`, `CS0 (0)`, and `CS1 (8)` across wired Ethernet -> CAPWAP outer header -> 802.11e `UP` -> `WMM AC`.',
        'Calculate why legacy 3-bit MSB truncation put `EF (46)` in `AC_VI` (`UP 5`) instead of `AC_VO` (`UP 6`).',
        'Verify that switchport trust policies between AP and WLC do not strip `DSCP 46`.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 QoS Configuration Guide (IOS-XE 17.15.x)', url: REFS.ciscoQosGuide },
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg }
    ]
  });

  // =========================================================================
  // 10. wifi-std-80211kvr-roaming-suite
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211kvr-roaming-suite',
    title: 'IEEE 802.11k/v/r Roaming Suite: Neighbor Reports, BTM, FT vs Adaptive 11r & Legacy Compatibility',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deconstruct the distinct roles of 802.11k (Neighbor Reports), 802.11v (BSS Transition Management), and 802.11r (Fast BSS Transition: Over-the-Air vs Over-the-DS vs Adaptive 11r), highlighting why clients ALWAYS control roaming and why legacy hardware breaks on pure FT.',
    tags: ['802.11k', '802.11v', '802.11r', 'Roaming', 'BTM', 'FT', 'Adaptive 11r'],
    overview: 'A fundamental law of Wi-Fi: **the client decides when and where to roam**, not the controller. The **802.11k/v/r** suite accelerates and informs that decision—**11k** shortens channel discovery via **Neighbor Reports**, **11v** lets the AP *advise* a client to roam via **BSS Transition Management (`BTM`)** frames (load balancing / disassoc imminent), and **11r (`Fast BSS Transition`, FT)** pre-derives key hierarchies (`PMK-R0/R1`) to skip full 802.1X EAP exchanges during handoffs. Yet pure `11r` can lock out legacy scanners, which is why **Adaptive 11r** and careful `Over-the-Air` vs `Over-the-DS` testing matter.',
    keyConcepts: [
      { term: '802.11k (Radio Resource Measurement — Neighbor Report)', detail: 'When a client sends a `Neighbor Report Request`, the AP returns a compact list of nearby same-ESS BSSIDs, operating classes, and exact channels—sparing the client from blindly sweeping all 2.4/5/6 GHz channels before picking a roam target.' },
      { term: '802.11v (BSS Transition Management — BTM)', detail: 'AP sends a **`BTM Request`** advising the client to move to better candidate BSSIDs (e.g., load balancing, band steering, AP shutdown/optimized roaming). **Key limit**: BTM is advisory unless the AP sets `Disassociation Imminent=1` (risky—can cause ping-ponging or drops on stubborn clients!).' },
      { term: '802.11r (FT Over-the-Air vs Over-the-DS vs Adaptive 11r)', detail: 'Eliminates full `EAP` round-trips to RADIUS/ISE during roaming by caching `PMK-R0` (mobility domain) and deriving per-AP `PMK-R1` keys (`R0KH/R1KH`). **Over-the-Air** exchanges FT Auth frames directly with the target AP (preferred for reliability). **Over-the-DS** tunnels FT requests through the current AP (can fail if current RF link is already fading!). **Adaptive 11r** hides standard FT AKMs inside Cisco proprietary IEs so legacy non-FT clients still join while iOS/Windows/modern clients get FT speeds—*never* blindly enable pure FT without auditing legacy devices!' }
    ],
    architectureDetails: [
      'PMKCaching / OKC vs 802.11r: Without 11r, **OKC (`Opportunistic Key Caching`)** skips EAP on supporting Windows/Android clients—whereas **Apple iOS/macOS historically skips OKC** and relies on **802.11r** (or `PMKID` sticky caching) for sub-50 ms voice roaming.',
      'Mobility Domain (`MDID`) requirement: All APs/WLCs participating in an FT roam must share the same `Mobility Domain ID` and Layer 2/Layer 3 mobility context (e.g., Catalyst 9800 mobility group) so `PMK-R1` keys sync cleanly across roam events.',
      'Precondition & Risk Warning: Switching an existing production WLAN from `no security ft` to **mandatory pure FT (`security ft` without `adaptive`)** immediately breaks legacy barcode scanners, VoIP phones, or OT IoT clients that reject unknown `FT-802.1X` AKM suites (`00-0F-AC:3`). Also note: `WPA3-Enterprise` / `6 GHz` uses native `FT-SAE` / `FT-802.1X` (Adaptive 11r is strictly for **legacy WPA2** mixed transitions!).',
      'Deterministic Rollback: Pilot `11k/v/r` on a staged test WLAN/policy tag first. Disabling `security ft` or `wireless bss-transition` reverts clients smoothly to standard PMKID/OKC/full EAP roaming during re-association.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 802.11k/v/r Adaptive FT (WPA2 Mixed) WLAN (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — Over-the-Air FT preferred; Adaptive for legacy WPA2 fleets
configure terminal
wlan WLAN-CORP-ROAM 14 CORP-OFFICE
 security wpa wpa2
 security wpa akm dot1x
 security ft
 security ft adaptive
 no security ft over-the-ds
 assisted-roaming neighbor-list
 wireless bss-transition
 no shutdown
end`
      },
      {
        title: 'Verify Fast Transition (FT), BTM & Roam Counters (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show run wlan WLAN-CORP-ROAM | include ft|roaming|bss-transition
show wireless client mac-address 0200.0004.0021 detail | include FT|11r|11v|11k|AKM|Roam
show wireless stats client detail | include Fast|BTM|Neighbor|Transition`
      }
    ],
    expected: 'Simulated evidence: `WLAN-CORP-VOICE/OFFICE` shows `security ft adaptive`, `no security ft over-the-ds`, `assisted-roaming neighbor-list` (11k), and `wireless bss-transition` (11v) active; client detail confirms FT re-association events with zero full-RADIUS EAP round-trips on FT-capable endpoints.',
    comparisonTable: {
      title: '802.11k vs 802.11v vs 802.11r Operational Roles',
      headers: ['Amendment', 'Primary Mechanism', 'Frames Exchanged', 'Common Deployment Pitfall'],
      rows: [
        ['**802.11k**', 'Neighbor Report discovery', 'Action frames (`Req/Resp`)', 'Useless if AP RF neighbors table stale/empty'],
        ['**802.11v**', 'Advisory BTM steering / load balance', 'BTM Request / Response', '`Disassoc Imminent` causes client drops/ping-pong'],
        ['**802.11r (Pure FT)**', 'PMK-R0/R1 key pre-derivation', '4-frame FT Over-the-Air / DS', 'Breaks legacy non-FT clients (`unknown AKM`)'],
        ['**Adaptive 11r**', 'Dual legacy + FT advertisement (WPA2)', 'Vendor IE hint for FT-capable clients', 'Not applicable to pure WPA3 / 6 GHz (`use native FT`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy warehouse scanners refuse to associate immediately after enabling 802.11r (`security ft`) on the corporate SSID',
        causes: ['Pure FT replaced/added `FT-802.1X` (`00-0F-AC:3`) or `FT-PSK` (`00-0F-AC:4`) AKM suite which old scanner supplicants fail to parse during RSNIE validation.'],
        resolution: ['Enable **`security ft adaptive`** (leaving standard `dot1x`/`psk` AKMs intact for legacy devices) on WPA2 WLANs—or roll back `no security ft` and segregate legacy scanners onto a non-FT SSID.']
      },
      {
        symptom: 'Voice handsets experience 1–2 second audio gaps during roaming despite 802.11r configured',
        causes: ['`Over-the-DS` mode attempts to tunnel FT auth through the *dying source AP link*, timing out right when packet loss spikes.', 'Missing AP neighbor definitions (`11k`), poor physical cell overlap, or ISE `PMK` sync mismatch across WLCs.'],
        resolution: ['Switch to **`no security ft over-the-ds`** (`Over-the-Air` FT), audit physical RF cell overlap/design assumptions, and verify `show wireless client detail` for actual `FT` roam count vs fallback full-EAP re-auth.']
      }
    ],
    interviewQA: [
      { q: 'Explain the exact difference between 802.11k, 802.11v, and 802.11r in one roaming cycle.', a: 'B1-B2: 11k gives the map of neighbor APs, 11v suggests *when/where* to move, and 11r makes the security handshake super fast once moving. Senior Detail: **802.11k** supplies `Neighbor Reports` to skip full-spectrum scanning. **802.11v** sends `BTM` requests advising transition candidates (e.g., load/RSSI steering). **802.11r** pre-computes `PMK-R0/R1` keys so clients skip full RADIUS/EAP authentication during handoff.', difficulty: 'Senior' },
      { q: 'Why do Cisco engineers frequently disable `over-the-ds` on 802.11r WLANs?', a: 'B1-B2: Over-the-DS tries to ask the old fading AP to set up the move, which fails right when you walk away fast. Senior Detail: **Over-the-Air** sends FT Auth frames directly to the strong target AP; **Over-the-DS** tunnels action frames over the *already degrading* source link—introducing retries and fallback full-EAP delays during rapid corridor roams.', difficulty: 'Principal' },
      { q: 'When should you use Adaptive 11r, and when does it NOT apply?', a: 'B1-B2: Adaptive 11r lets old non-11r devices coexist with modern Apple/Windows devices on a WPA2 SSID. Senior Detail: On **WPA2** WLANs, Adaptive 11r omits the standard FT AKM from beacons so legacy scanners join safely while FT-aware endpoints detect Cisco vendor IEs and negotiate FT. It is **not** used on **pure WPA3 / 6 GHz**, where modern clients natively support standard FT (`FT-SAE` / `FT-802.1X`).', difficulty: 'Senior' },
      { q: 'Why does enabling 802.11k/v/r NOT cure sticky clients by itself?', a: 'B1-B2: Because the client—not the AP—always decides when to roam. Senior Detail: 11k/v/r only removes discovery and authentication friction. If cell sizes overlap poorly (AP transmit power too high compared to client) or a client driver waits for awful signal before scanning, it will still cling to a distant AP until packet loss hits.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Roaming Frame Sequence & Legacy Compatibility Matrix',
      objectives: ['Simulated Wireshark 4-frame FT vs Full EAP roam trace', 'Catalyst 9800 11k/v/r profile'],
      steps: [
        'Compare frame counts and RADIUS round-trips: Full 802.1X EAP vs OKC vs 802.11r Over-the-Air FT.',
        'Build a compatibility table listing iOS, Windows, Android, and legacy warehouse scanner reactions to pure FT vs Adaptive 11r.',
        'Configure `assisted-roaming neighbor-list`, `wireless bss-transition`, and `no security ft over-the-ds` cleanly.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Fast Roaming Guide (IOS-XE 17.15.x)', url: REFS.cisco11kvr },
      { label: 'Cisco Catalyst 9800 WLAN Configuration Guide', url: REFS.cisco9800Wlan }
    ]
  });

  // =========================================================================
  // 11. wifi-std-80211w-pmf-80211h-dfs
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-80211w-pmf-80211h-dfs',
    title: 'IEEE 802.11w (PMF) Deauth Defense & 802.11h TPC/DFS Radar Compliance',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Examine how IEEE 802.11w Protected Management Frames (PMF) authenticate/encrypt unicast and broadcast robust management frames (`Deauth`, `Disassoc`, `Action`) plus `SA Query`, and how IEEE 802.11h TPC/DFS enforces 5 GHz radar protection (`CAC`, `CSA`, `NOP`).',
    tags: ['802.11w', 'PMF', 'SA Query', 'Deauth', '802.11h', 'DFS', 'TPC', 'CSA'],
    overview: 'Before **IEEE 802.11w (`PMF`, Protected Management Frames)**, anyone in radio range could spoof an unencrypted `Deauthentication` or `Disassociation` frame with the AP BSSID and kick every client offline. PMF protects unicast/broadcast robust management frames using `BIP` (`CMAC/GMAC`) + `SA Query` validation—and is **mandatory on WPA3 and 6 GHz**. Meanwhile, **IEEE 802.11h** governs **5 GHz regulatory coexistence** via **Transmit Power Control (`TPC`)** and **Dynamic Frequency Selection (`DFS`)** radar detection (`CAC`, `CSA`, 30-min `NOP`).',
    keyConcepts: [
      { term: '802.11w PMF Scope & What Remains Unprotected', detail: 'PMF encrypts/authenticates **unicast** robust management frames (`Deauth`, `Disassoc`, robust `Action` like `11k/v`) using the `PTK`, and signs **broadcast/multicast** `Deauth/Disassoc` using **`IGTK` (`BIP-CMAC-128` or `BIP-GMAC-256`)**. **Limitation**: Beacons, Probes, Auth, and Assoc frames remain **unencrypted**—so RF jamming and fake-beacon floods still exist.' },
      { term: 'SA Query (Security Association Query) Mechanism', detail: 'If a spoofed unencrypted `Association Request` arrives for an already-connected PMF client, the AP refuses to blindly tear down the live session. Instead it sends an encrypted **`SA Query Request`** over the existing `PTK`. If the real client replies (`SA Query Response`), the spoof is ignored; if silent (client really crashed/rebooted), the old state clears safely.' },
      { term: '802.11h TPC & DFS Radar Lifecycle (CAC / CSA / NOP)', detail: 'In 5 GHz **DFS channels** (`UNII-2 / UNII-2e`, e.g., ETSI ch `52–140`), APs must perform **Channel Availability Check (`CAC`, 60 s typical; 10 min on EU weather radar ch `120–128`)** before transmitting. Upon detecting radar signatures, the AP broadcasts **`CSA` (`Channel Switch Announcement`)**, evacuates within **10 s**, and places that channel into **Non-Occupancy Period (`NOP`, 30 min)**. **TPC** advertises power caps inside beacons/action frames.' }
    ],
    architectureDetails: [
      'PMF `Optional` vs `Mandatory` risk: Setting `PMF Optional` on WPA2 allows mixed clients while protecting PMF-capable ones—yet attackers can still downgrade-spoof non-PMF clients. Setting `PMF Mandatory` blocks older legacy scanners/IoT lacking 802.11w support (and is **non-negotiable** on WPA3-only and all 6 GHz SSIDs).',
      'DFS false-positive operational impact: Nearby airport/weather radars—or even non-radar switching power supplies/unshielded machinery—can trigger DFS evacuations (`CSA`), dropping real-time calls briefly while clients shift channels (some legacy drivers ignore `CSA` and hard-disconnect for 5+ seconds!).',
      'Precondition & Risk Warning: Never deploy mission-critical VoWiFi or high-speed forklift AGVs onto EU weather-radar channels (`120–128`, 10-minute CAC!) if nearby airports trigger frequent DFS events; validate local radar footprint first via spectrum/RRM history.',
      'Deterministic Rollback: Exclude noisy radar channels selectively inside the 5 GHz DCA channel list rather than disabling all DFS channels blindly (dropping all DFS leaves too few non-overlapping 5 GHz channels in dense offices). On PMF, retain a rollback-safe `optional` transition profile only on isolated 2.4/5 GHz WPA2 legacy SSIDs.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Mandatory PMF & DFS Channel Governance (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — mandatory PMF (802.11w) + SA Query on modern WLAN
configure terminal
wlan WLAN-CORP-PMF 16 CORP-SECURE
 security wpa wpa3
 security pmf mandatory
 no shutdown
exit
! Optional: remove persistent radar-hit EU weather channel 120/124/128 if verified
ap dot11 5ghz rrm channel dca remove 120
ap dot11 5ghz rrm channel dca remove 124
ap dot11 5ghz rrm channel dca remove 128
end`
      },
      {
        title: 'Audit PMF Client States & DFS Radar Event History (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show wireless client mac-address 0200.0005.0012 detail | include PMF|802.11w|IGTK|Protection
show ap dot11 5ghz rrm channel | include Radar|Channel|DFS
show logging | include RADAR|DFS|CSA|SA_QUERY`
      }
    ],
    expected: 'Simulated evidence: `show wireless client detail` confirms `PMF=Required` (`802.11w` / `IGTK` negotiated) and `show ap dot11 5ghz rrm channel` documents active 5 GHz channels excluding verified noisy EU weather-radar hits (radar frequency varies strictly by physical site geography).',
    comparisonTable: {
      title: 'PMF (802.11w) States & DFS Timers Reference',
      headers: ['Parameter / Timer', 'Setting / Standard Value', 'Protection / Behavior', 'Operational Caveat'],
      rows: [
        ['**PMF Disabled**', 'Off', 'Zero deauth/disassoc spoofing protection', 'Forbidden on WPA3-only & 6 GHz'],
        ['**PMF Optional**', 'WPA2 Transition', 'Protects 11w-capable clients; allows legacy', 'Legacy clients remain vulnerable to spoofed deauth'],
        ['**PMF Mandatory**', 'Required (`6 GHz / WPA3`)', 'Blocks unencrypted Deauth/Disassoc + `SA Query`', 'Disconnects non-11w legacy scanners/IoT'],
        ['**DFS `CAC` / `NOP`**', '60 s (EU ch 120–128: **10 min**) / **30 min**', 'Evacuate radar channel within 10 s via `CSA`', 'Clients slow to parse `CSA` suffer brief call drop']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All clients on one wing simultaneously disconnect for 5–10 seconds every afternoon with AP logs showing `Radar detected`',
        causes: ['Legitimate airport/weather radar sweep or local industrial EMI matching radar pulse patterns triggered `802.11h DFS` evacuation (`CSA`).', 'Legacy client drivers failed to follow `CSA` smoothly and forced full re-association.'],
        resolution: ['Inspect `show logging | include RADAR` and `show ap dot11 5ghz rrm channel` to pinpoint the recurring channel(s).', 'Exclude only the persistently affected channel(s) from DCA (or verify if nearby hardware emits spurious pulses); avoid blindly banning all DFS channels unless capacity permits.']
      },
      {
        symptom: 'Client fails 802.11 association immediately with reason `PMF mismatch` after enabling `security pmf mandatory`',
        causes: ['Client Wi-Fi chipset or outdated driver lacks `802.11w` / `BIP` support, or supplicant config explicitly disabled PMF.'],
        resolution: ['Update client wireless driver/OS profile to enable PMF (`Required`/`Optional`), or move un-upgradable legacy hardware onto a dedicated segmented WPA2-Optional SSID (2.4/5 GHz only).']
      }
    ],
    interviewQA: [
      { q: 'Does IEEE 802.11w (PMF) stop *all* Wi-Fi denial-of-service attacks?', a: 'B1-B2: No—it stops fake disconnect messages, not radio jammers. Senior Detail: PMF protects **unicast and broadcast robust management frames** (`Deauth`, `Disassoc`, robust `Action`) plus adds **`SA Query`** against forged re-associations. It does **not** encrypt Beacons, Probes, Auth, or Assoc frames, nor can it prevent physical Layer 1 RF jamming or CSMA/CA airtime flooding.', difficulty: 'Senior' },
      { q: 'How does the `SA Query` procedure protect an active client when an attacker sends a spoofed Association Request?', a: 'B1-B2: The AP asks the real connected device an encrypted question before dropping the connection. Senior Detail: Instead of tearing down the live state immediately upon receiving an unencrypted `Assoc/Reassoc Request` matching the client MAC, the AP sends an encrypted `SA Query Request` using the existing `PTK`. A valid reply keeps the real session alive and discards the spoof.', difficulty: 'Principal' },
      { q: 'Why do European 5 GHz channels 120, 124, and 128 sometimes take 10 minutes before an AP begins transmitting?', a: 'B1-B2: Those channels overlap European weather radar, so regulations force a longer silent listening check first. Senior Detail: Under **ETSI 802.11h DFS** rules, standard DFS channels require a **60-second `CAC`**, whereas terminal Doppler/weather radar channels (`5600–5650 MHz`, ch `120–128`) mandate a **10-minute silent `CAC`** before emitting RF.', difficulty: 'Senior' },
      { q: 'What is the trade-off of removing ALL DFS channels from a corporate 5 GHz DCA plan?', a: 'B1-B2: You avoid radar kicks, but you run out of clean channels and get severe interference in dense buildings. Senior Detail: Non-DFS 5 GHz (`UNII-1` + `UNII-3`, depending on region) offers far fewer 20/40 MHz channels—often only 4–9×20 MHz channels—guaranteeing heavy CCI across multi-floor offices. Targeted exclusion of chronically noisy radar channels is superior to blanket DFS bans.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: PMF SA Query Trace Walkthrough & Site DFS Exclusion Plan',
      objectives: ['Simulated Wireshark `Deauth/SA Query` decode notes', 'ETSI 5 GHz DFS channel table'],
      steps: [
        'Trace the difference between unencrypted `Deauth` spoof (no PMF) vs dropped spoof + `SA Query` (PMF mandatory).',
        'Identify local regulatory non-DFS vs 60 s CAC vs 10 min weather-radar CAC channels (`ch 120–128` EU).',
        'Document why blanketing `no DFS` damages multi-floor reuse vs removing only verified radar-hit channels.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Security Configuration Guide', url: REFS.cisco9800Sec },
      { label: 'Cisco Catalyst 9800 RRM Configuration Model', url: REFS.cisco9800Rrm }
    ]
  });

  // =========================================================================
  // 12. wifi-std-wpa2-wpa3-enterprise
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-wpa2-wpa3-enterprise',
    title: 'WPA2-Enterprise vs WPA3-Enterprise: GCMP-256 / 192-bit CNSA, Transition Mode Traps & EAP-TLS / TEAP (RFC 9930)',
    level: 'Principal',
    studyTime: '3.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Contrast WPA2-Enterprise (`CCMP-128/SHA-1`) with WPA3-Enterprise (`CCMP-128/SHA-256`, mandatory PMF) and WPA3-Enterprise 192-bit (`GCMP-256`, CNSA suite), expose Transition Mode downgrade traps, and distinguish **RFC 9930 (TEAP v1, Feb 2026)** from historical **RFC 7170**.',
    tags: ['WPA2-Enterprise', 'WPA3-Enterprise', 'GCMP-256', '192-bit', 'EAP-TLS', 'TEAP', 'RFC 9930', 'RFC 7170'],
    overview: 'Modern corporate 802.1X wireless security rests on **WPA3-Enterprise** paired with **EAP-TLS** or **EAP-TEAP**. Standard WPA3-Enterprise retains `CCMP-128` (optional `GCMP-256` on IOS-XE 17.18+ / 6 GHz) while mandating **SHA-256 AKM** and **PMF (`802.11w`)**. **WPA3-Enterprise 192-bit** aligns with CNSA (`GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256`, `ECDSA P-384`/`RSA 3072+`)—strictly breaking legacy supplicants/CAs. Meanwhile, **EAP-TEAP** (chaining machine + user auth cleanly inside one TLS tunnel) was officially updated in February 2026 by **IETF RFC 9930**, which **obsoletes historical RFC 7170**.',
    keyConcepts: [
      { term: 'WPA2-Ent vs WPA3-Ent vs WPA3-Ent 192-bit (CNSA)', detail: '**WPA2-Ent**: `CCMP-128`, `SHA-1` AKM, PMF optional/disabled. **WPA3-Ent (Standard)**: `CCMP-128` (or `GCMP-256` on modern 6 GHz/Wi-Fi 7 releases), `802.1X-SHA256`, **PMF Mandatory**. **WPA3-Ent 192-bit**: `GCMP-256` data cipher, `Suite-B-192` (`SHA-384`, `BIP-GMAC-256`), requires **≥384-bit ECDSA (or ≥3072-bit RSA)** certificates end-to-end across RADIUS/ISE, CA, and every endpoint.' },
      { term: 'Transition Mode Traps (Downgrade & 6 GHz Blocks)', detail: 'WPA3-Enterprise Transition Mode advertises both WPA2 (`SHA-1`) and WPA3 (`SHA-256`) AKMs with `PMF Optional`. Trap 1: **Forbidden on 6 GHz** (6 GHz refuses optional PMF / WPA2). Trap 2: **Silent downgrade**—legacy Windows/Linux supplicants or buggy drivers connect over WPA2 or fail PMF handshake while admins assume WPA3 protects them.' },
      { term: 'EAP-TLS vs EAP-TEAP (RFC 9930 Obsoletes RFC 7170)', detail: '**EAP-TLS** (client + server X.509 certificates) remains the gold standard for phishing-resistant mutual auth. **EAP-TEAP** enables **chained authentication** (Machine cert + User cert/auth inside a single TLS tunnel for Cisco ISE DACL/posture policy). **Standards Update**: **RFC 9930** (*Tunnel Extensible Authentication Protocol Version 1*, published Feb 2026) formally **obsoletes RFC 7170**, resolving historical crypto/TLS 1.3 ambiguities—verify ISE/supplicant compliance versions before assuming full RFC 9930 parity.' }
    ],
    architectureDetails: [
      'Certificate chain trap in 192-bit mode: Enabling **WPA3-Enterprise 192-bit (`Suite-B-192`)** fails instantaneously if ANY link in the PKI chain—Root CA, Issuing CA, Cisco ISE EAP cert, or endpoint cert—uses `RSA 2048` or `SHA-256` ECDSA P-256 instead of `ECDSA P-384` / `RSA ≥3072` with `SHA-384`!',
      'Cisco Catalyst 9800 + IOS-XE 17.18+ cipher evolution: Check exact release notes before deploying `GCMP-256` on mixed Wi-Fi 6E/7 fleets; older 6 GHz laptops may require `CCMP-128` + `GCMP-256` negotiated compatibility or updated Intel/Qualcomm drivers.',
      'Precondition & Risk Warning: Switching a corporate `dot1x` SSID straight from `WPA2-Ent` to `WPA3-Ent Mandatory` or `192-bit` breaks every Windows/Linux/scanner profile lacking PMF/SHA-256/Suite-B CA readiness. Always pilot a dedicated **next-gen WPA3 SSID** (or validated staged migration wave via MDM/Intune) before retiring WPA2.',
      'Deterministic Rollback: Keep the legacy corporate `WPA2` WLAN untouched on 2.4/5 GHz during staged MDM profile rollout, mapping the new **WPA3-Enterprise** profile onto a separate WLAN ID/policy until telemetry verifies >99% endpoint readiness.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 WPA3-Enterprise (6 GHz / Wi-Fi 7 Ready) WLAN (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x / 17.18.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — verify ISE RADIUS, EAP-TLS/TEAP & endpoint certs first
configure terminal
wlan WLAN-CORP-WPA3ENT 18 CORP-ENT-WPA3
 security wpa wpa3
 security wpa akm dot1x-sha256
 security wpa wpa2 ciphers aes
 security pmf mandatory
 security dot1x authentication-list ISE-DOT1X-LIST
 no shutdown
end
! Optional 192-bit CNSA variant (REQUIRES ECDSA P-384 / RSA 3072+ certs!):
! security wpa akm suiteb1x-192
! security wpa wpa3 ciphers gcmp256`
      },
      {
        title: 'Verify WPA3-Enterprise Cipher, AKM & RADIUS/EAP Status (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show run wlan WLAN-CORP-WPA3ENT
show wireless client mac-address 0200.0006.0033 detail | include AKM|Cipher|PMF|EAP|Method
show aaa servers | include 192.0.2.10`
      }
    ],
    expected: 'Simulated evidence: `WLAN-CORP-WPA3ENT` enforces `dot1x-sha256` + `security pmf mandatory`, `show wireless client detail` confirms negotiated `WPA3-Ent` cipher (`CCMP-128` or `GCMP-256` per release/client capability) and `EAP-TLS`/`EAP-TEAP` RADIUS success against lab ISE `192.0.2.10`.',
    comparisonTable: {
      title: 'Enterprise 802.1X Security Suites Compared',
      headers: ['Mode', 'Cipher / Hash / AKM', 'PMF Requirement', 'Certificate / Compatibility Bar'],
      rows: [
        ['**WPA2-Enterprise**', '`CCMP-128` / `SHA-1`', 'Optional / Off', 'Broadest legacy support; **forbidden on 6 GHz**'],
        ['**WPA3-Ent Transition**', 'Mixed `SHA-1` + `SHA-256`', 'Optional', '2.4/5 GHz only; **silent downgrade risk**'],
        ['**WPA3-Ent (Standard)**', '`CCMP-128` (or `GCMP-256`) / `SHA-256`', '**Mandatory**', 'Standard enterprise baseline; required for 6 GHz'],
        ['**WPA3-Ent 192-bit (CNSA)**', '`GCMP-256` / `SHA-384` / `BIP-GMAC-256`', '**Mandatory**', '**Strict PKI**: ECDSA P-384 or RSA ≥3072 across chain']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients fail `WPA3-Enterprise 192-bit` immediately during TLS ServerHello before user auth starts',
        causes: ['Cisco ISE EAP server certificate, Root CA, or client certificate uses `RSA 2048` / `SHA-256` instead of `ECDSA P-384` / `RSA ≥3072` with `SHA-384` signature.', 'Endpoint supplicant OS lacks `Suite-B-192` / `GCMP-256` driver capability.'],
        resolution: ['Inspect entire certificate chain key sizes and signature algorithms (`openssl x509 -noout -text`); issue `P-384`/`SHA-384` certs for ISE + clients or step down to standard `WPA3-Enterprise` (`SHA-256`) if legacy PKI cannot rotate yet.']
      },
      {
        symptom: 'New Wi-Fi 6E laptop connects fine on 5 GHz via `Transition Mode` SSID but never sees/joins 6 GHz',
        causes: ['Wi-Fi 6E/7 mandates pure `WPA3` + `PMF Mandatory` on 6 GHz; a `Transition Mode` profile with `PMF Optional` is ineligible for 6 GHz broadcast.'],
        resolution: ['Create a dedicated pure `WPA3-Enterprise` (`pmf mandatory`) SSID/profile for 6 GHz + modern devices via MDM, leaving Transition Mode only on 2.4/5 GHz until legacy retirements complete.']
      }
    ],
    interviewQA: [
      { q: 'What is the real PKI trap when an architect casually checks the "WPA3-Enterprise 192-bit" box?', a: 'B1-B2: Old 2048-bit corporate certificates stop working instantly across both ISE and laptops. Senior Detail: **192-bit CNSA (`Suite-B-192`)** enforces `GCMP-256`, `HMAC-SHA-384`, `BIP-GMAC-256`, and requires **every** cert in the chain—Root CA, Issuing CA, ISE EAP cert, and client certs—to use `ECDSA P-384` (or `RSA ≥3072`) with `SHA-384`. Most enterprises deploy standard **WPA3-Enterprise (`SHA-256`)** first unless government/defense policy mandates CNSA.', difficulty: 'Principal' },
      { q: 'Why should an engineer distinguish RFC 9930 from RFC 7170 when defending EAP-TEAP designs?', a: 'B1-B2: RFC 9930 is the new official TEAP standard from 2026 that replaced the older RFC 7170 spec. Senior Detail: Historical **RFC 7170** (2014) had ambiguities around TLV binding, inner methods, and modern TLS 1.3 integration—causing vendor interoperability bugs. **RFC 9930** (Feb 2026) formally obsoletes RFC 7170 as the current Standards Track TEAP v1 spec, though operators must still confirm exact vendor ISE/Windows implementation parity.', difficulty: 'Principal' },
      { q: 'Why is WPA3-Enterprise Transition Mode allowed on 5 GHz but completely banned on 6 GHz?', a: 'B1-B2: 6 GHz is a clean fresh band with no old devices, so standards require strict WPA3 and PMF from day one. Senior Detail: Transition Mode advertises legacy `SHA-1` AKMs with `PMF Optional`—violating Wi-Fi Alliance 6 GHz security rules requiring mandatory `PMF` (`802.11w`) and strong WPA3 AKMs (`dot1x-sha256` / `SAE` / `OWE`).', difficulty: 'Senior' },
      { q: 'Why is EAP-TLS or EAP-TEAP preferred over PEAP-MSCHAPv2 in modern zero-trust wireless architectures?', a: 'B1-B2: Certificates cannot be phished or cracked like passwords, and TEAP checks both laptop AND user in one login. Senior Detail: `PEAP-MSCHAPv2` relies on weak NTLM password hashes vulnerable to offline cracking if server cert validation is skipped by users. **EAP-TLS** enforces phishing-resistant mutual X.509 auth; **EAP-TEAP** chains machine identity + user identity inside a single protected TLS tunnel cleanly.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Audit PKI Chain for WPA3-Ent vs 192-bit CNSA & TEAP Chaining Design',
      objectives: ['RFC 9930 summary', 'Synthetic lab Root/ISE/Client cert checklist'],
      steps: [
        'Compare key sizes/hashes of a standard corporate `RSA-2048 / SHA-256` CA vs `WPA3-Ent 192-bit` `ECDSA P-384 / SHA-384` requirements.',
        'Diagram the `EAP-TEAP` chained authentication flow (`Outer TLS -> Machine Cert -> User Auth`) inside Cisco ISE policy sets.',
        'Document a dual-SSID MDM migration plan moving clients from `WPA2-Ent` -> `WPA3-Ent` without bricking 6 GHz adoption.'
      ]
    },
    references: [
      { label: 'IETF RFC 9930 — TEAP Version 1 (Obsoletes RFC 7170)', url: REFS.rfc9930 },
      { label: 'IETF RFC 7170 — Historical TEAP Spec (Obsoleted)', url: REFS.rfc7170 },
      { label: 'Wi-Fi Alliance — Security (WPA3)', url: REFS.wfaWpa3 }
    ]
  });

  // =========================================================================
  // 13. wifi-std-sae-owe-6ghz-security
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-sae-owe-6ghz-security',
    title: 'WPA3-Personal (SAE / Dragonfly), Mandatory H2E on 6 GHz, OWE Enhanced Open & PSK Deprecation',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Deconstruct SAE (`Dragonfly` / RFC 7664) resistance against offline dictionary attacks, why `Hash-to-Element (H2E)` replaced `Hunting-and-Pecking (HnP)` mandatorily on 6 GHz, how `OWE` (`RFC 8110`) replaces unencrypted guest portals, and Transition Mode risks.',
    tags: ['WPA3-Personal', 'SAE', 'Dragonfly', 'H2E', 'OWE', 'Enhanced Open', '6 GHz', 'PSK'],
    overview: 'Legacy **WPA2-PSK** exposes the 4-way handshake to offline GPU brute-force dictionary cracking and lacks forward secrecy. **WPA3-Personal** replaces PSK with **SAE (`Simultaneous Authentication of Equals` / Dragonfly handshake, RFC 7664)**—forcing active per-guess exchanges and delivering forward secrecy. On **6 GHz**, WPA3 mandates **Hash-to-Element (`H2E`)** (closing side-channel timing leaks of `HnP`). For guest networks, **OWE (`Opportunistic Wireless Encryption`, RFC 8110)** adds unauthenticated Diffie-Hellman air encryption—banning raw unencrypted Open SSIDs on 6 GHz.',
    keyConcepts: [
      { term: 'SAE (Dragonfly) vs Legacy PSK 4-Way Handshake', detail: 'In WPA2-PSK, sniffing one 4-way handshake lets attackers test millions of passwords offline per second. **SAE** performs a balanced PAKE (`Commit` + `Confirm` frames using elliptic-curve cryptography): attackers must run a live online frame exchange per guess (easily rate-limited/anti-clogged), and every session derives a unique `PMK` (**forward secrecy**).' },
      { term: 'H2E (Hash-to-Element) Mandatory on 6 GHz vs HnP', detail: 'Original WPA3 SAE used **Hunting-and-Pecking (`HnP`)** iterations to derive a Password Element (`PWE`), creating subtle CPU timing side-channels (`Dragonblood`). **Hash-to-Element (`H2E`)** computes PWE deterministically in constant time—and is **strictly mandatory on 6 GHz** (`both-h2e-hnp` allowed only on 2.4/5 GHz for older WPA3 clients).' },
      { term: 'OWE (Enhanced Open, RFC 8110) vs OWE Transition Mode', detail: '**OWE** runs unauthenticated ECDH inside `Assoc Req/Resp` so guest/coffee-shop traffic is encrypted over the air *without* a passphrase (still vulnerable to active Evil-Twin MITM without captive-portal HTTPS!). **OWE Transition Mode** broadcasts a hidden OWE SSID paired with a visible legacy Open SSID via RSNXE/beacon IEs for 2.4/5 GHz compatibility—**forbidden on 6 GHz**.' }
    ],
    architectureDetails: [
      'Anti-clogging & CPU load note: SAE Commit frames consume elliptic-curve math on the AP/WLC; flooding spoofed Commit frames can spike CPU unless **anti-clogging token throttling** (`sae-anti-clogging-threshold`) triggers cleanly.',
      'Shared passphrase scalability warning: Even with SAE, WPA3-Personal still uses **one shared passphrase** (or vendor iPSK/MPSK alternatives where supported—note standard SAE cannot trivially mix legacy iPSK unless verified on specific IOS-XE releases!). Never use WPA3-Personal for employee corporate access where individual accountability/revocation requires 802.1X or ISE.',
      'Precondition & Risk Warning: Switching a guest or IoT SSID to **`SAE H2E-only`** or **`OWE-only`** locks out legacy WPA2/Open printers, TVs, and older Wi-Fi 6 clients lacking `H2E` / `RFC 8110` support. Keep 6 GHz SSIDs strictly `SAE (H2E)` or `OWE`—never try to bind Transition Mode onto 6 GHz.',
      'Deterministic Rollback: Deploy `SAE-H2E` and `OWE` on separate WLAN IDs (or scoped 6 GHz policy tags) first; if IoT devices fail onboarding on 2.4/5 GHz, preserve `both-h2e-hnp` or segmented WPA2-PSK/Open-CWA VLANs strictly off 6 GHz.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 WPA3-SAE (H2E Mandatory 6 GHz) & OWE Guest WLAN (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated config — replace <PSK-PLACEHOLDER> from secrets vault
configure terminal
wlan WLAN-SAE-6G 30 LAB-WPA3-SAE
 security wpa wpa3
 security wpa akm sae
 security wpa akm sae pwe h2e
 security wpa psk set-key ascii 0 <PSK-PLACEHOLDER>
 security pmf mandatory
 no shutdown
exit
wlan WLAN-GUEST-OWE 32 GUEST-ENHANCED-OPEN
 no security wpa wpa2
 security wpa wpa3
 security wpa akm owe
 security pmf mandatory
 no shutdown
end`
      },
      {
        title: 'Verify SAE PWE Mode (H2E vs HnP) & OWE Client Associations (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated verification — Device tested: 0
show run wlan WLAN-SAE-6G | include sae|pwe|pmf
show run wlan WLAN-GUEST-OWE | include owe|pmf
show wireless client mac-address 0200.0007.0019 detail | include AKM|SAE|H2E|OWE|PMF`
      }
    ],
    expected: 'Simulated evidence: `WLAN-SAE-6G` enforces `sae pwe h2e` + `pmf mandatory`, `WLAN-GUEST-OWE` enforces `akm owe` + `pmf mandatory`, and client detail confirms `H2E` / `OWE` session establishment with forward secrecy enabled (no live device executed).',
    comparisonTable: {
      title: 'Personal & Guest Wi-Fi Security Modes Compared',
      headers: ['Mode', 'Offline Crack Defense', 'Forward Secrecy', 'Allowed on 6 GHz?'],
      rows: [
        ['**Legacy Open**', 'N/A (cleartext over the air!)', 'No', '**NO (Forbidden)**'],
        ['**OWE (`RFC 8110`)**', 'Passive sniff blocked (no auth)', 'Yes (per-session ECDH)', '**YES (Enhanced Open)**'],
        ['**WPA2-PSK**', '**Vulnerable** (GPU handshake crack)', 'No', '**NO (Forbidden)**'],
        ['**WPA3-SAE (`HnP`)**', 'Strong (online only), minor timing leak', 'Yes', '**NO (H2E required)**'],
        ['**WPA3-SAE (`H2E`)**', 'Strong + constant-time PWE', 'Yes', '**YES (Mandatory 6 GHz)**']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Early Wi-Fi 6 laptops fail to join a new `WPA3-SAE` SSID with invalid password errors even when the passphrase is typed correctly',
        causes: ['SSID is configured `sae pwe h2e` strictly on 2.4/5 GHz, while the older client driver supports only `HnP` (`Hunting-and-Pecking`).', 'Client OS lacks PMF (`802.11w`) enabled in its saved Wi-Fi profile.'],
        resolution: ['On 2.4/5 GHz-only transition WLANs, set `security wpa akm sae pwe both-h2e-hnp` after validating driver gaps; keep **6 GHz** strictly **`h2e`**, or upgrade client wireless drivers.']
      },
      {
        symptom: 'Guest phones auto-connecting to `GUEST-ENHANCED-OPEN` fail captive-portal redirect or show no network icon',
        causes: ['Device OS is too old to support `OWE` (`RFC 8110`), or OWE Transition Mode hidden BSS was blocked by a misconfigured ACL/VLAN mismatch.'],
        resolution: ['Verify client OWE capability (Android 10+, iOS 16+, Windows 11+), confirm identical VLAN/ACL policy on paired OWE + Open Transition SSIDs (2.4/5 GHz only), and verify DNS/HTTP captive-portal reachability.']
      }
    ],
    interviewQA: [
      { q: 'Why does WPA3-SAE defeat offline GPU password cracking that broke WPA2-PSK?', a: 'B1-B2: Attackers can no longer capture one login and guess millions of passwords offline—every guess has to talk live to the AP. Senior Detail: **SAE (`Dragonfly`, RFC 7664)** uses balanced PAKE elliptic-curve `Commit/Confirm` exchanges where offline sniffing reveals zero dictionary-verifiable material. Each guess requires a live exchange subject to AP rate-limiting/anti-clogging, plus yields unique forward-secret `PMK` keys.', difficulty: 'Senior' },
      { q: 'Why is `H2E` (`Hash-to-Element`) mandatory on 6 GHz instead of `HnP` (`Hunting-and-Pecking`)?', a: 'B1-B2: H2E closes timing leaks that let clever attackers infer clues about the password during connection math. Senior Detail: `HnP` loops hash checks until landing on a valid curve point—varying CPU execution time based on passphrase content (exploited by `Dragonblood` timing attacks). **H2E** computes the curve point deterministically in constant time.', difficulty: 'Principal' },
      { q: 'Does OWE (`Enhanced Open`, RFC 8110) protect a coffee-shop user against a fake Evil-Twin AP?', a: 'B1-B2: No—OWE hides your traffic from passive eavesdroppers, not from a fake hotspot pretending to be the café. Senior Detail: OWE executes unauthenticated ECDH encryption (`no password`, `no certificate`), eliminating passive packet sniffing. It does **not** authenticate AP identity—so HTTPS/TLS and VPN remain mandatory against active MITM rogue APs.', difficulty: 'Senior' },
      { q: 'Why is WPA3-Personal (SAE) still wrong for corporate employee Wi-Fi?', a: 'B1-B2: Everyone still shares one password, so you cannot revoke just one fired employee or trace who did what. Senior Detail: SAE fixes cryptographic handshake weaknesses, not identity governance. Corporate fleets require per-user/per-device auditability, certificate revocation, and dynamic VLAN/DACL authorization via **WPA3-Enterprise (`802.1X` + `EAP-TLS/TEAP`)**.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: SAE Commit/Confirm vs PSK 4-Way Handshake & OWE Threat Model',
      objectives: ['RFC 7664 / RFC 8110 concepts', 'Catalyst 9800 `WLAN-SAE-6G` & `WLAN-GUEST-OWE` configs'],
      steps: [
        'Compare frame flows of WPA2-PSK (4-way handshake exposure) vs WPA3-SAE (`Commit/Confirm` + `4-way handshake`).',
        'Document why `H2E` eliminates `HnP` timing side-channels and verify `both-h2e-hnp` vs `h2e` scope across 5 GHz vs 6 GHz.',
        'Build a 1-page risk note explaining what OWE *does* and *does not* protect on a corporate guest network.'
      ]
    },
    references: [
      { label: 'IETF RFC 7664 — Dragonfly Key Exchange (SAE Basis)', url: REFS.rfc7664 },
      { label: 'IETF RFC 8110 — Opportunistic Wireless Encryption (OWE)', url: REFS.rfc8110 },
      { label: 'Wi-Fi Alliance — Security (WPA3)', url: REFS.wfaWpa3 }
    ]
  });

  // =========================================================================
  // 14. wifi-std-standards-cert-driver-gap
  // =========================================================================
  addTopic(cisco, CAT, SUB_STD, {
    id: 'wifi-std-standards-cert-driver-gap',
    title: 'Standards vs Reality Gap: IEEE Amendment vs WFA Cert vs Regulation vs WLC Release vs AP HW vs Client Driver',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Build an architect-grade 6-layer capability gating model separating (1) IEEE 802.11 amendment ratification, (2) Wi-Fi Alliance certification, (3) EU/FCC regulation, (4) WLC OS release, (5) AP hardware SKU, and (6) client OS/driver maturity—preventing costly procurement mistakes.',
    tags: ['Architecture', 'IEEE', 'Wi-Fi Alliance', 'ETSI', 'FCC', 'IOS-XE', 'Drivers', 'Governance'],
    overview: 'One of the costliest mistakes in enterprise wireless architecture is reading an **IEEE headline** (e.g., *"Wi-Fi 7 supports 320 MHz, 4096-QAM, and STR MLO at 46 Gbps"*) and promising it to a CFO. Actual usable feature delivery must pass through **six independent gates**: **IEEE Amendment -> Wi-Fi Alliance Certification -> Regional Regulation (ETSI/FCC) -> WLC Release (IOS-XE) -> AP Hardware SKU -> Client OS/Driver**. If *any* single gate says "no", the feature fails or silently falls back—regardless of what the datasheet banner claims.',
    keyConcepts: [
      { term: 'Gate 1–3: IEEE Amendment vs Wi-Fi Alliance vs Regulation', detail: '**IEEE** defines theoretical specs and optional/mandatory mechanisms (`802.11be` ratified 2024–2025). **Wi-Fi Alliance (`WFA`)** certifies interoperable baseline profiles (`Wi-Fi CERTIFIED 7`, which often tests a subset of IEEE options!). **Regulation (`ETSI/FCC/Ofcom/MIC`)** legally dictates spectrum, EIRP, LPI/VLP, AFC, and DFS rules—e.g., EU limits 6 GHz to `5945–6425 MHz` regardless of what IEEE allows.' },
      { term: 'Gate 4–5: WLC Software Release vs AP Hardware SKU', detail: 'An AP datasheet saying *"Wi-Fi 7 ready"* does not mean Day-1 controller parity: e.g., **Cisco Catalyst 9800** evolved features incrementally across `17.15.x` -> `17.18.x` (MLO bands, GCMP-256 ciphers, AFC integrations, dual-5GHz modes). Similarly, AP SKUs differ sharply in antenna gain, spatial streams, dedicated scanning radios, and `802.3bt` PoE++ power gating.' },
      { term: 'Gate 6: Client Silicon, OS & Driver Reality (The Final Bottleneck)', detail: 'Most enterprise fleets turn over every 3–5 years (warehouse scanners every 7–10 years!). A `CW9178I` ceiling AP running `IOS-XE 17.18` delivers **zero** `MLO`, `4096-QAM`, or `6 GHz` benefit to legacy Windows 10 laptops, iOS devices without enterprise profiles, or warehouse barcode terminals whose firmware caps at `802.11ac` / `WPA2`.' }
    ],
    architectureDetails: [
      'Real-world executive expectation reset example: Selling a European warehouse refresh on *"320 MHz Wi-Fi 7 throughput for handheld scanners"* fails **three gates simultaneously**—EU regulation (1 non-overlapping 320 MHz channel), AP/RF physics (multipath + low scanner power), and client drivers (most industrial scanners run 1×1 `802.11ax` or `11ac` with no 320 MHz!).',
      'Mandatory vs Optional traps: Always verify whether a specific feature (e.g., `UL OFDMA`, `TWT`, `STR MLMR`, `Dynamic Puncturing`, `RFC 9930 TEAP`) is **mandatory** or **optional** inside the WFA certification wave AND confirmed in both vendor WLC release notes and client chipset release notes.',
      'Precondition & Risk Warning: Never freeze a 2,000-AP enterprise hardware tender or cut over a production factory floor based purely on marketing datasheets or single-AP lab speed tests. Demand written **6-gate feature matrix sign-off** plus a multi-client PoC testing *actual corporate laptops, phones, and warehouse scanners*!',
      'Deterministic Rollback: Structure enterprise migrations in phased canary waves (`1 floor / 1 warehouse aisle`) with pinned golden client driver baselines and WLC compatibility matrices verified prior to mass purchase or cutover.'
    ],
    cliConfigs: [
      {
        title: 'Python 6-Gate Feature Readiness Evaluator (Simulated Design Aid)',
        platform: 'Python 3.11+ (Simulated Offline Architecture Audit)',
        code: `# Evaluate real usability = ALL 6 independent gates must PASS
features = {
    "EU_6GHz_320MHz_MultiCell": {"ieee": True, "wfa": True, "reg": False, "wlc": True, "ap": True, "client": False},
    "EU_6GHz_80MHz_WPA3_Ent":   {"ieee": True, "wfa": True, "reg": True,  "wlc": True, "ap": True, "client": True},
    "WiFi7_EMLSR_5G6G_MLO":     {"ieee": True, "wfa": True, "reg": True,  "wlc": True, "ap": True, "client": False},
    "WPA3_192bit_LegacyFleet":  {"ieee": True, "wfa": True, "reg": True,  "wlc": True, "ap": True, "client": False},
}
for name, g in features.items():
    blocked = [k for k, ok in g.items() if not ok]
    print(f"{name:28s}: {'READY' if not blocked else 'BLOCKED_BY=' + ','.join(blocked)}")`
      },
      {
        title: 'Catalyst 9800 Fleet Client Generation & Security Mix Audit (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x / 17.18.x Catalyst 9800 WLC (Simulated)',
        code: `! Simulated inventory audit before promising Wi-Fi 6E/7 ROI — Device tested: 0
show wireless client summary | include Protocol
show ap summary | include CW917|C913|C912|AIR-AP
show version | include Cisco IOS XE Software
show wireless client summary | count`
      }
    ],
    expected: 'Simulated evidence: The 6-gate evaluator immediately flags `EU_6GHz_320MHz_MultiCell` (`BLOCKED_BY=reg,client`) and `WPA3_192bit_LegacyFleet` (`BLOCKED_BY=client`) while clearing `EU_6GHz_80MHz_WPA3_Ent` (`READY`), backed by client/AP census commands.',
    comparisonTable: {
      title: 'The 6-Gate Enterprise Wi-Fi Feature Reality Check',
      headers: ['Gate #', 'Authority / Layer', 'Classic Real-World Failure Example', 'Architect Mitigation'],
      rows: [
        ['1', '**IEEE Amendment**', 'Draft spec assumed final (`802.11be` early gear)', 'Pin designs to ratified features, not drafts'],
        ['2', '**Wi-Fi Alliance Cert**', 'Optional feature omitted from Wave-1 cert', 'Verify exact WFA interoperability profile'],
        ['3', '**Regulation (`ETSI/FCC`)**', 'US 1200 MHz / 320 MHz plan copied to EU 480 MHz', 'Separate EU/FCC/APAC regulatory RF profiles'],
        ['4', '**WLC OS Release**', '`GCMP-256` / `MLO` absent in older `IOS-XE` train', 'Check exact Release Notes & bugs (`CSC*`)'],
        ['5', '**AP Hardware SKU**', '`CW9178I` dropped onto 30 W `802.3at` PoE+ port', 'Verify power, mGig cabling, antenna SKU'],
        ['6', '**Client OS / Driver**', 'Warehouse scanner stuck on `802.11ac / WPA2`', 'Run client census + freeze tested driver build']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executive sponsor asks why new Wi-Fi 7 APs deliver nearly identical speeds to older Wi-Fi 6 APs for existing office laptops',
        causes: ['90%+ of corporate endpoints still carry Wi-Fi 5/6 NICs (`Gate 6` bottleneck), negating EHT/MLO/4096-QAM.', 'Or switch ports bottlenecked at `1G` / `802.3at` PoE+, throttling AP radios (`Gate 5`).'],
        resolution: ['Present factual `show wireless client summary` protocol distribution showing true client share alongside uplink/PoE audit.', 'Reframe Wi-Fi 7 AP investment as *spectrum longevity + future laptop refresh readiness + dedicated scanning/radio improvements*—not instant magic on old laptops.']
      },
      {
        symptom: 'Global template copied from US HQ fails AP radio bring-up or cuts channel count drastically in EU/Germany factory',
        causes: ['US FCC `5925–7125 MHz` channel lists and higher EIRP assumptions fail ETSI EU `5945–6425 MHz` regulatory enforcement (`Gate 3`).'],
        resolution: ['Enforce country-code-specific RF profiles and regional channel-plan validation before shipping global Catalyst Center / 9800 templates.']
      }
    ],
    interviewQA: [
      { q: 'Walk me through the 6 gates a Wi-Fi feature must pass before you promise it in a production design.', a: 'B1-B2: A feature on a poster is not usable until standards, regulators, controller software, AP hardware, *and* client laptops all agree to support it. Senior Detail: (1) **IEEE amendment** ratification, (2) **Wi-Fi Alliance** certification (mandatory vs optional!), (3) **Regional Regulation** (`ETSI` vs `FCC`), (4) **WLC OS release** (e.g., IOS-XE 17.15 vs 17.18), (5) **AP Hardware + PoE/mGig** (`CW9176/9178`), and (6) **Client OS/chipset driver maturity**. Missing *any one* blocks production ROI.', difficulty: 'Principal' },
      { q: 'Why does "Wi-Fi 7 Certified" on an AP box NOT guarantee identical performance across all Wi-Fi 7 clients?', a: 'B1-B2: Certification tests a required baseline, while fancy extras like dual-active MLO or 320 MHz vary hugely by device chip and price. Senior Detail: Thin laptops frequently implement cheaper **EMLSR** (single active TX link) instead of full **STR MLMR**, different channel-width caps (`160` vs `320 MHz`), and varying driver bugs on `preamble puncturing` or `GCMP-256`.', difficulty: 'Principal' },
      { q: 'Give one concrete example where a US-validated Wi-Fi 7 design violates EU engineering reality.', a: 'B1-B2: US designs can run wide 320 MHz or 160 MHz channels across 1,200 MHz of 6 GHz spectrum, while Europe only has 480 MHz. Senior Detail: EU `EN 303 687` (`5945–6425 MHz`) permits just **one** non-overlapping 320 MHz channel (vs three in US) and currently lacks US-style AFC Standard Power outdoor options—causing total design collapse if US templates are cloned to EMEA.', difficulty: 'Senior' },
      { q: 'How do you handle a vendor PoC claiming "5 Gbps real-world Wi-Fi 7 throughput" during an RFP defense?', a: 'B1-B2: Ask which single client, distance, channel width, and empty room they tested—then test with *our* real devices and busy traffic. Senior Detail: Replicate the RFP test using production client SKUs (laptops, phones, scanners), realistic multi-AP density (`20/40/80 MHz`), WPA3-Enterprise + ISE auth, active roaming, and EU/regional regulatory EIRP—separating hero single-link marketing numbers from enterprise capacity.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Build a 6-Gate Feature Sign-Off Matrix for a Multi-Region Wi-Fi 7 Refresh',
      objectives: ['Python 6-gate evaluator script', 'Sample EU + US multi-site RFP checklist'],
      steps: [
        'Run the offline Python evaluator adding two custom client features (e.g., `UL_OFDMA_LegacyScanners`, `AFC_Outdoor_EU`).',
        'Document exact evidence artifacts required to mark each gate `PASS` (RFC/IEEE, WFA cert ID, ETSI PDF, IOS-XE Release Notes, PoE audit, client test log).',
        'Write a 5-sentence executive summary resetting CFO expectations on Day-1 Wi-Fi 7 speed gains for an existing Wi-Fi 5/6 laptop fleet.'
      ]
    },
    references: [
      { label: 'Wi-Fi Alliance — Wi-Fi CERTIFIED 7', url: REFS.wfaWifi7 },
      { label: 'Cisco Catalyst 9800 Configuration Guide (IOS-XE 17.15.x)', url: REFS.cisco9800Cfg },
      { label: 'IEEE 802.11be (TGbe) Status Report', url: REFS.ietfMlo }
    ]
  });
})();
