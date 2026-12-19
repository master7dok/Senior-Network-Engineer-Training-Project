/**
 * Batch 5C.3 Cisco Enterprise Wireless & RF Engineering Masterclass — Career Capstones (14 Topics):
 * - Subcategory (wifi-interview-leadership-defense):
 *   1.  wifi-int-rf-fundamentals-defense      (dB/dBm, SNR, EIRP, FSPL & whiteboard math)
 *   2.  wifi-int-c9800-tags-ha-defense        (Tags/Profiles, FlexConnect vs Local, HA SSO, predownload)
 *   3.  wifi-int-enterprise-auth-eaptls-defense (WPA3-Ent, EAP-TLS, TEAP RFC 9930/7170, ISE failover, 6 GHz PMF)
 *   4.  wifi-int-roaming-voip-scanners-defense (11k/v/r choices, non-11r scanners, sticky clients, latency)
 *   5.  wifi-int-tshoot-methodology-defense   (L1-L7 triage proving when wireless is NOT root cause)
 *   6.  wifi-int-industrial-warehouse-defense (Directional aisles, cold storage, AGV safety, survey budgets)
 *   7.  wifi-int-wifi6e-7-business-case       (Wi-Fi 6E/7 ROI, 6 GHz EU LPI limits, mGig/PoE refresh)
 *   8.  wifi-int-cisco-aruba-migration-defense (2,000-AP coexistence, no cross-vendor roam, rollback triggers)
 *   9.  wifi-int-incident-commander-p1-wlan   (P1 factory outage bridge, stakeholder comms, rollback vs fix-forward)
 *   10. wifi-int-vendor-contractor-audit      (Challenging integrator surveys, BoM inflation, acceptance tests)
 *   11. wifi-int-design-authority-adr-review  (Wireless Architecture Decision Records with explicit trade-offs)
 *   12. wifi-int-automation-api-ops-story     (Python/API wireless audits, telemetry dashboards & MTTR wins)
 *   13. wifi-int-security-zero-trust-wlan     (Segmentation, SGT/DUR, rogue/WIPS, guest DMZ & CISO risk)
 *   14. wifi-int-star-worksheets-global-wlan  (STAR worksheets for 50-site multinational WLAN incidents/rollouts)
 *
 * Evidence posture: All CLI outputs, scripts, metrics, and packet/log references in this module are
 * Simulated (Device tested: 0). Interview prompts are practice scenarios modeled for Senior/Principal
 * design defense — NOT claimed real employer questions.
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

  const SUB = {
    id: 'wifi-interview-leadership-defense',
    name: 'Senior/Principal Wireless Interview, Leadership & Design Defense',
    summary: 'Structured B1-B2 + Senior answers, anti-patterns, follow-up challenges, vendor management, incident command, and architecture defense.'
  };

  const REFS = {
    c9800Bp: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_c9800_17_15_cg/best_practices.html',
    c9800Cg: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_c9800_17_15_cg.html',
    c9800Ha: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/220277-configure-high-availability-sso-on-catal.html',
    c9800List: 'https://www.cisco.com/c/en/us/support/wireless/catalyst-9800-series-wireless-controllers/products-installation-and-configuration-guides-list.html',
    wifi7Cisco: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/802-11be-wifi-7/index.html',
    etsi303687: 'https://www.etsi.org/deliver/etsi_en/303600_303699/303687/01.01.01_60/en_303687v010101p.pdf',
    rfc9930: 'https://www.rfc-editor.org/rfc/rfc9930',
    rfc7170: 'https://www.rfc-editor.org/rfc/rfc7170',
    rfc5216: 'https://www.rfc-editor.org/rfc/rfc5216',
    rfc9190: 'https://www.rfc-editor.org/rfc/rfc9190',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737',
    arubaVsg: 'https://arubanetworking.hpe.com/techdocs/VSG/docs/010-campus-design/',
    arubaAos10: 'https://arubanetworking.hpe.com/techdocs/aos/aos10/',
    nistZt: 'https://csrc.nist.gov/pubs/sp/800/207/final',
    nistIr: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
    devnetIosXe: 'https://developer.cisco.com/docs/ios-xe/',
    devnetCatc: 'https://developer.cisco.com/docs/dna-center/',
    ciscoTrustSec: 'https://www.cisco.com/c/en/us/solutions/enterprise-networks/trustsec/index.html'
  };

  // =========================================================================
  // 1. RF FUNDAMENTALS DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-rf-fundamentals-defense',
    title: 'Whiteboard Defense: dB/dBm, SNR, EIRP, FSPL & Link Budget Math Under Pressure',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Practice defending RF arithmetic (Rule of 10s & 3s, EIRP limits, FSPL deltas across 2.4/5/6 GHz, SNR vs MCS assumptions) concisely on a whiteboard without hiding behind planning software.',
    tags: ['Interview Defense', 'RF Math', 'dBm', 'EIRP', 'FSPL', 'SNR', 'Whiteboard'],
    overview: 'Principal wireless interviews test whether you can reason about physics from first principles before opening Ekahau or Hamina. Interviewers intentionally skip software screenshots and ask for **mental link-budget math**, **regulatory EIRP trade-offs**, and **why an asymmetric AP-to-client link breaks roaming**. Always state assumptions explicitly: RSSI/SNR targets vary by vendor chipset, noise floor, client antenna gain, and application SLA — there is no universal single dBm threshold that guarantees performance.',
    keyConcepts: [
      { term: 'Rule of 10s and 3s (dB vs dBm)', detail: 'dBm is an absolute power referenced to 1 mW; dB is a relative ratio. +3 dB doubles mW (+10 dB = 10x mW), while -3 dB halves mW (-10 dB = 0.1x mW). Never add two dBm numbers directly (20 dBm + 20 dBm is NOT 40 dBm — convert to 100 mW + 100 mW = 200 mW = 23 dBm).' },
      { term: 'EIRP & Asymmetric Link Budget', detail: 'EIRP = Tx Power (dBm) - Cable/Connector Loss (dB) + Antenna Gain (dBi). Cranking AP Tx power to maximum improves downlink RSSI at the client but cannot boost the handheld client’s lower Tx power (often 10–14 dBm) on the uplink, causing asymmetric one-way audio or sticky clients.' },
      { term: 'FSPL & Band-Delta Intuition', detail: 'FSPL (dB) = 20·log10(d_m) + 20·log10(f_MHz) - 27.55. Comparing frequencies at the same distance (assuming identical isotropic antennas): 5.5 GHz incurs roughly ~7 dB more FSPL than 2.4 GHz, and 6.2 GHz incurs roughly ~1–2 dB more FSPL than 5.2–5.5 GHz — real indoor coverage also depends on wall attenuation and regulatory PSD/EIRP caps.' }
    ],
    architectureDetails: [
      'Whiteboard pacing: Convert dBm to mW mentally only when summing incoherent power sources; for serial gains/losses (Tx power - jumper loss + antenna gain - FSPL - wall loss), stay purely in dB/dBm arithmetic so interviewers can audit every step.',
      'Noise floor & SNR honesty: State your noise floor assumption (e.g., -92 dBm quiet office vs -82 dBm noisy warehouse) before stating required SNR for a given MCS rate; remember that doubling channel width (20 MHz -> 40 MHz -> 80 MHz) raises thermal noise floor by ~3 dB per doubling, trading range/SNR margin for peak bandwidth.',
      'Precondition & Risk Warning: Never raise AP transmit power blindly to cure dead zones in production; increasing cell radius expands co-channel interference (CCI), attracts distant sticky clients, and hides uplink deficiencies until voice or scanner TCP retries spike.',
      'Deterministic Rollback: When tuning AP power or external antenna gain settings on a Catalyst 9800 RF profile, record baseline `power-min`/`power-max` and antenna gain metadata prior to change; revert the RF profile parameters and re-trigger controlled TPC evaluation if cell-edge uplink retries or roaming failures worsen.'
    ],
    cliConfigs: [
      {
        title: 'Python Whiteboard Link-Budget & FSPL Verifier (Simulated)',
        platform: 'Python 3.11+ (Simulated Offline Calculation — Device tested: 0)',
        code: `import math

def fspl_db(distance_m: float, freq_mhz: float) -> float:
    return 20 * math.log10(distance_m) + 20 * math.log10(freq_mhz) - 27.55

def link_budget(tx_dbm, loss_db, tx_gain_dbi, rx_gain_dbi, dist_m, freq_mhz, obstacle_db, noise_dbm):
    eirp = tx_dbm - loss_db + tx_gain_dbi
    path_loss = fspl_db(dist_m, freq_mhz) + obstacle_db
    rx_rssi = eirp - path_loss + rx_gain_dbi
    return {"EIRP_dBm": round(eirp, 1), "FSPL_plus_obs_dB": round(path_loss, 1),
            "Rx_RSSI_dBm": round(rx_rssi, 1), "SNR_dB": round(rx_rssi - noise_dbm, 1)}

# Assumption: 15 m distance, 1 drywall partition (~3 dB), -92 dBm assumed noise floor
for label, f in [("2.4 GHz (ch 6)", 2437), ("5 GHz (ch 36)", 5180), ("6 GHz (ch 37)", 6135)]:
    print(label, link_budget(14, 1, 4, 0, 15, f, 3, -92))`
      },
      {
        title: 'Catalyst 9800 RF Profile EIRP & Noise-Floor Audit Commands (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Verify active power bounds, antenna gain awareness, and client SNR distribution
show ap dot11 5ghz rf-profile summary
show ap config general AP-BLDG01-FL2-04 | include Power|Antenna|Gain
show wireless client mac-address 0050.56c0.0001 detail | include RSSI|SNR|Channel
show ap dot11 6ghz summary`
      }
    ],
    expected: 'Simulated evidence: Link-budget model calculates EIRP (17 dBm), exact FSPL deltas (~6.5 dB from 2.4 to 5 GHz, ~1.5 dB from 5 to 6 GHz at 15 m), and resulting RSSI/SNR under explicitly stated obstacle and noise-floor assumptions; C9800 CLI verifies configured bounds without live device execution.',
    comparisonTable: {
      title: 'Common Whiteboard RF Traps vs Principal-Level Framing',
      headers: ['Interview Trap', 'Anti-Pattern Answer', 'Principal Defense Framing'],
      rows: [
        ['Adding two 20 dBm radios', '"Combined power is 40 dBm"', 'Convert to mW: 100 mW + 100 mW = 200 mW = ~23 dBm (non-coherent sum)'],
        ['"Just set APs to max power"', '"Higher Tx power always improves coverage"', 'Breaks link symmetry vs 12 dBm handhelds, inflates CCI, creates sticky clients'],
        ['"Guaranteed RSSI rule"', '"Every Wi-Fi design requires -65 dBm everywhere"', 'Depends on client chipset, noise floor, antenna gain, and app SLA (assume & verify)'],
        ['Wider channels = always better', '"Use 80/160 MHz in every office for speed"', 'Each channel doubling raises noise floor ~3 dB and cuts non-overlapping reuse']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interview follow-up: "Your formula says -62 dBm Rx, yet field survey shows -74 dBm. What did you miss?"',
        causes: ['Unmodeled attenuation (metallized low-E glass, concrete core, shelving/stock, human body loss of ~3–6 dB) or AP/client orientation polarization mismatch.', 'Multipath destructive fading or regulatory PSD/TPC power reduction below assumed Tx power.'],
        resolution: ['Walk through the delta methodically: check actual AP Tx power & antenna gain setting, measure physical materials vs assumptions, verify test client orientation/offset, and note that FSPL is a free-space lower bound — never an indoor guarantee.']
      },
      {
        symptom: 'Panel challenges: "If 6 GHz has higher FSPL than 5 GHz, why are 6 GHz cells not half the size?"',
        causes: ['Interviewer testing whether candidate confuses 2.4-to-5 GHz jump (~7 dB) with 5-to-6 GHz jump (~1.5 dB) or ignores LPI PSD rules.'],
        resolution: ['Show the exact log ratio `20·log10(6135/5180) ≈ 1.47 dB` — negligible free-space difference — then explain that EU LPI PSD/EIRP caps and real wall materials drive actual 6 GHz cell differences more than FSPL alone.']
      }
    ],
    interviewQA: [
      {
        q: 'On a whiteboard, explain the difference between dB and dBm to both a junior engineer and a facilities director.',
        a: 'B1-B2: dBm tells you the actual power strength compared to 1 milliwatt. dB only tells you how much stronger or weaker something changed, like +3 dB meaning double and -3 dB meaning half. Senior Detail: In link budgets, dBm anchors absolute endpoints (AP Tx power, client Rx RSSI, noise floor) while dB captures relative gains/losses (antenna dBi, coax loss, FSPL, wall attenuation). For facilities stakeholders, translate dB loss directly into coverage impact — e.g., an energy-saving low-E window adding ~15–25 dB attenuation slashes signal to under 3% of its power, explaining dead zones near glass walls. Trade-off: Mental math rounds nicely to 0/3/7/10 dB steps, though real designs always validate complex material attenuation with empirical AP-on-a-stick measurements.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer proposes fixing weak warehouse aisle signal by raising every AP from 14 dBm to 23 dBm. Walk me through your objection.',
        a: 'B1-B2: Raising AP power only helps the AP shout louder; the small scanner still whispers back at the same low power. Senior Detail: Typical handheld barcode scanners transmit around 10–14 dBm (often constrained by battery and small antenna efficiency). Raising AP downlink power to 23 dBm creates a ~9–13 dB asymmetric link: the scanner sees "strong bars" from a far AP and refuses to roam, yet its uplink frames arrive weak with high CRC/retry rates, breaking TCP ACKs and voice. It also expands the co-channel contention domain across adjacent aisles. Trade-off: Higher AP power may temporarily mask sparse AP placement during a passive download survey, but fails under bidirectional load — fixing it properly requires balanced Tx power and/or directional patch antennas + proper AP density.',
        difficulty: 'Senior'
      },
      {
        q: 'If you move an office WLAN from 20 MHz to 80 MHz channels, what happens to the RF link budget and SNR?',
        a: 'B1-B2: Wider channels give faster peak speed for one user, but add more background noise and leave fewer separate channels for neighboring APs. Senior Detail: Thermal noise scales with bandwidth as `10·log10(BW_new/BW_old)`. Going from 20 MHz to 80 MHz (4x) increases the receiver noise floor by ~6 dB (3 dB per doubling), reducing SNR by ~6 dB if total power stays constant — unless regulatory PSD rules permit constant power-per-MHz (note the distinction between total-EIRP-limited bands and PSD-limited 6 GHz LPI!). Trade-off: In dense offices, 80 MHz accelerates co-channel interference on 5 GHz, often lowering aggregate floor throughput compared to 20/40 MHz reuse; 80 MHz becomes much more practical on 6 GHz where more spectrum exists, subject to regional channel availability.',
        difficulty: 'Principal'
      },
      {
        q: 'Walk through a mental FSPL calculation for a 20 m open hall on 5.5 GHz and explain what assumptions could make it wrong.',
        a: 'B1-B2: At 20 meters on 5 GHz, free space alone removes roughly 73 dB of signal before hitting any wall or rack. Senior Detail: Using `FSPL ≈ 20·log10(d_m) + 20·log10(f_MHz) - 27.55`: `20·log10(20) ≈ 26 dB`, `20·log10(5500) ≈ 74.8 dB`, minus `27.55` ≈ `73.3 dB`. Subtracting from a 17 dBm EIRP yields ~`-56.3 dBm` in pure free space assuming isotropic antennas. Real-world caveats: human body shadowing, ceiling steel trusses, Fresnel zone obstructions, antenna downtilt/azimuth nulling (AP overhead right above a client often has lower gain depending on pattern), and multipath fading can shift actual RSSI by 5–20 dB. Follow-up defense: Never promise a single Rx dBm solely from FSPL; treat it as a sanity check against survey software errors (e.g., wrong antenna gain or wall scaling).',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: 5-Minute Whiteboard Link-Budget Drill (3 Scenarios)',
      objectives: ['Compute EIRP, FSPL, Rx RSSI, and SNR without calculator apps using the Rule of 10s & 3s', 'Spot asymmetric uplink traps on handheld scanners and VoIP phones'],
      steps: [
        'Run the simulated Python FSPL script to create a reference sheet for 10 m, 20 m, and 40 m across 2.4/5/6 GHz.',
        'Practice explaining why 20 dBm + 20 dBm = 23 dBm (non-coherent) and why doubling bandwidth shifts noise floor by ~3 dB aloud in under 60 seconds.',
        'Audit one simulated RF profile to verify AP Tx power bounds align with client Tx capability (state assumed scanner Tx power).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'ETSI EN 303 687 (6 GHz WAS/RLAN LPI/VLP Standard)', url: REFS.etsi303687 }
    ]
  });

  // =========================================================================
  // 2. CATALYST 9800 TAGS, FLEX vs LOCAL & HA SSO DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-c9800-tags-ha-defense',
    title: 'Defending Catalyst 9800 Architecture: Tags/Profiles, FlexConnect vs Local, HA SSO & AP Predownload',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Justify modular Policy/Site/RF tag models, defend central vs FlexConnect switching per WAN topology, explain RP+RMI HA SSO split-brain prevention, and minimize upgrade outages using AP image predownload and rolling waves.',
    tags: ['Catalyst 9800', 'Tags', 'FlexConnect', 'HA SSO', 'RMI', 'Predownload', 'Interview Defense'],
    overview: 'Moving from legacy AireOS AP Groups to **Catalyst 9800 IOS-XE tag architecture** trips up engineers who blindly clone one Policy Tag per floor or leave FlexConnect Site Tags exceeding AP-per-site thresholds. Interviewers probe whether you design **reusable, minimal-blast-radius tags**, choose **Local vs FlexConnect switching** from WAN latency/availability facts rather than habit, and know exactly what survives an **HA SSO switchover** versus a **dual-active split-brain**.',
    keyConcepts: [
      { term: 'Three-Tag Decoupling (Policy, Site, RF)', detail: 'Policy Tag maps WLAN Profiles to Policy Profiles (VLAN/QoS/Flex/ACL/timers). Site Tag binds AP Join Profile + Local vs Flex Profile (and defines Flex fault domain). RF Tag binds 2.4/5/6 GHz RF Profiles. Separating these three axes prevents combinatorial explosion when offices share SSIDs but differ in RF density or branch WAN mode.' },
      { term: 'Local Switching vs FlexConnect Local Switching', detail: 'Central (Local Mode) tunnels all CAPWAP control + client data back to the WLC — simplifying firewalling/anchoring when WAN is high-bandwidth, low-latency, and redundant. FlexConnect keeps client data local at the branch switch while sending CAPWAP control to the WLC — preventing branch outages during WAN cuts (Standalone Mode) and avoiding hairpin latency.' },
      { term: 'HA SSO (RP + RMI) & AP Predownload', detail: 'RP carries stateful DB sync (AP CAPWAP + clients in RUN state); RMI monitors gateway reachability to prevent dual-active split-brain. Pre-downloading the target AP image before controller reload/switchover moves bulk flash transfer out of the outage window, shrinking AP reboot time dramatically.' }
    ],
    architectureDetails: [
      'Tag scaling anti-pattern: Never create unique Policy Tags per building just to change a local VLAN ID when Dynamic VLAN assignment (AAA override from ISE) or shared Policy Profiles suffice — excessive unique Policy Tags inflate memory/config churn and audit drift across 2,000+ APs.',
      'FlexConnect Site Tag discipline: Keep Flex Site Tags scoped logically to a single broadcast domain / physical branch building (and verify release-specific max AP-per-Flex-site limits — e.g., Cisco recommends keeping Flex site sizes bounded for efficient local roaming/key distribution and avoiding cross-site L2 stretch).',
      'Precondition & Risk Warning: Changing a Policy Tag, Site Tag, or RF Tag assigned to an active AP triggers a brief CAPWAP rejoin/reset (client drop) on that AP. Never mutate shared production Site Tags or Policy Profiles serving 500 APs during business hours without a staged canary tag and change window.',
      'Deterministic Rollback: Retain exact pre-change running configuration snapshots (`show run | section wireless`) and keep AP backup image partition verified before triggering ISSU/reload; if post-upgrade KPIs regress, roll back standby/active controller image or re-assign the canary AP group to its original tag.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Minimal Reusable Tag Verification (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Inspect tag counts, AP mappings, and HA SSO + RMI health
show wireless tag policy summary
show wireless tag site summary
show wireless tag rf summary
show ap tag summary | count
show redundancy states
show redundancy rmi
show chassis rmi`
      },
      {
        title: 'AP Image Predownload & Wave Status Check (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Stage AP image BEFORE maintenance switchover/reload (read-only status check first)
show ap image summary
show ap image | include Pre-download|Failed|Complete
! Controlled activation command (maintenance window ONLY):
! ap image predownload
! ap image swap`
      }
    ],
    expected: 'Simulated evidence: Tag summary reflects decoupled Policy/Site/RF taxonomy; `show redundancy states` and `show chassis rmi` indicate SSO Active/Standby HOT with healthy RMI gateway tracking; `show ap image summary` tracks predownload completion prior to controlled wave reboot.',
    comparisonTable: {
      title: 'Local Mode (Central) vs FlexConnect Local Switching — Architecture Defense',
      headers: ['Dimension', 'Local Mode (Central CAPWAP)', 'FlexConnect (Local Switching)'],
      rows: [
        ['Best Fit', 'HQ/large campus with redundant low-latency LAN/WAN to WLC', 'Remote factories/warehouses/branches over WAN or internet'],
        ['WAN Failure Impact', 'Client traffic stops if CAPWAP/WLC path drops', 'Existing clients survive in Standalone mode (local switching + auth cache/local PSK)'],
        ['Access Switch Port', 'Single untagged/access port toward AP (simpler switch config)', 'Trunk port carrying AP mgmt VLAN + every local client VLAN'],
        ['Hairpin / Latency Risk', 'All client traffic hairpins through WLC (can bottleneck throughput)', 'Zero WLC data-plane hairpin; local breakout to branch router/FW'],
        ['Troubleshooting Focus', 'WLC forwarding, SVI/port-channel MTU, DTLS throughput', 'Switch trunk allowed VLANs, Flex ACLs, local DHCP, branch WAN MTU']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Interviewer asks: "An engineer edited the shared `CORP-POLICY-TAG` to rename a VLAN mapping, and 600 APs dropped clients simultaneously. Why?"',
        causes: ['Modifying tag-to-profile bindings on a live Policy Tag forces affected APs to re-initialize CAPWAP/radio configuration to stay synchronized.', 'No canary tag or staggered AP migration strategy existed.'],
        resolution: ['Explain the safe pattern: clone into a versioned tag (e.g., `PT-OFFICE-V2`), validate on 2–5 canary APs, confirm client DHCP/ISE/roaming, then shift buildings in controlled batches during maintenance windows; preserve `V1` for instant rollback.']
      },
      {
        symptom: 'After an RP fiber cut between Active and Standby C9800 controllers, both units briefly think they are Active (split-brain)',
        causes: ['RP-only deployment without RMI enabled, or upstream L2/L3 gateway unreachable by both controllers during the link event.'],
        resolution: ['Enable RP + RMI (`Redundancy Management Interface`) on a stable L3-reachable VLAN with gateway reachability checks; verify standby transitions properly during tested failover drills (maintenance window only) and verify NTP/image parity.']
      }
    ],
    interviewQA: [
      {
        q: 'Why did Cisco split AireOS AP Groups into Policy, Site, and RF Tags on Catalyst 9800, and how do you stop teams from creating tag sprawl?',
        a: 'B1-B2: Catalyst 9800 separates SSIDs, location behavior, and radio settings into three independent tags so you can reuse them instead of copying everything. Senior Detail: In AireOS, one AP Group bundled WLANs, VLANs, and RF tweaks, causing dozens of duplicate groups. On C9800, Policy Tag governs SSID/policy bindings, Site Tag governs AP Join + Local/Flex fault domain, and RF Tag governs 2.4/5/6 GHz profiles. To prevent sprawl across 50 sites, standardize a naming matrix (e.g., `PT-CORP-STD`, `ST-DE-BLDG01-FLEX`, `RF-WAREHOUSE-HIGH`) and drive VLAN differences via AAA override/ISE rather than cloning Policy Tags per floor. Trade-off: Very fine-grained Policy Tags offer explicit static VLAN isolation without ISE dependency, but raise lifecycle audit cost and scale pressure.',
        difficulty: 'Senior'
      },
      {
        q: 'You have 40 manufacturing branches with dual 200 Mbps ISP links and a central HQ C9800 pair 45 ms RTT away. Do you choose Local Mode or FlexConnect?',
        a: 'B1-B2: I choose FlexConnect local switching because if the WAN drops, local warehouse scanners and production keep working instead of shutting down. Senior Detail: Local Mode centrally tunnels every byte over CAPWAP, adding 45 ms RTT hairpin to local file servers/printers and stopping WLAN traffic if the WAN fails. FlexConnect locally switches VLANs at the branch switch and supports Standalone Mode (subject to configured local auth fallback / PSK / cached credentials). Caveat: FlexConnect requires trunked access switchports with exact allowed VLAN lists, consistent MTU, and per-site Flex ACL/WLAN governance. Trade-off: Guest traffic can still be selectively centralized (or sent to a DMZ anchor/local VRF) when Security forbids local breakout.',
        difficulty: 'Senior'
      },
      {
        q: 'What actually happens to client traffic during an HA SSO failover on Catalyst 9800, and which sessions still drop?',
        a: 'B1-B2: Clients already fully connected stay online seamlessly during a clean SSO failover, while clients halfway through signing in have to retry. Senior Detail: Active C9800 continuously syncs CAPWAP AP states and clients in the `RUN` state over the RP to the Standby Hot unit. On failover, APs do not drop CAPWAP and `RUN`-state clients preserve sessions with minimal packet blip (depending on link recovery and GARP/upstream convergence). Clients in transient states (`Authenticating`, `IP Learn`, `Webauth Pending`) must restart association/EAP. Trade-off: HA SSO protects against controller hardware/OS crashes, NOT bad configuration pushes or global PKI/RADIUS outages — those replicate instantaneously to the standby.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you defend a Catalyst 9800 IOS-XE upgrade window for 2,000 APs when production only allows a 20-minute disruption?',
        a: 'B1-B2: Download the new software to the APs days before the night of the upgrade, then reboot APs in small safe waves — never all 2,000 at once. Senior Detail: First check IOS-XE recommended release notes, SMUs, and HA/ISSU support matrix. Run `ap image predownload` ahead of the window (throttled/off-peak to avoid WAN congestion) and verify 99%+ completion. On supported platforms/releases, evaluate ISSU vs staggered rolling AP reload waves (using Site Tags / AP filter lists) so adjacent aisles never go dark simultaneously. Trade-off: Predownload consumes AP flash space and careful WAN scheduling, and ISSU has strict release-to-release matrix limits — always verify rollback procedure and N-1 backup boot path before executing.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Tag Taxonomy Refactoring & FlexConnect Failure-Mode Table',
      objectives: ['Collapse 18 hypothetical duplicated AP Groups into a clean Policy/Site/RF tag matrix', 'Document exact client impact during WAN loss vs WLC HA SSO failover'],
      steps: [
        'Draft a table mapping 3 site archetypes (HQ Office, Remote Plant, Cold-Storage Warehouse) to minimal Policy, Site, and RF tags.',
        'Mark which SSIDs use Central Switching vs FlexConnect Local Switching vs Central WebAuth/Anchor.',
        'Walk through a simulated C9800 predownload checklist specifying pre-check, canary wave, abort threshold, and N-1 rollback.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'Configure HA SSO on Catalyst 9800 Quick Start Guide', url: REFS.c9800Ha },
      { label: 'Cisco Catalyst 9800 Configuration Guides List', url: REFS.c9800List }
    ]
  });

  // =========================================================================
  // 3. ENTERPRISE AUTH, EAP-TLS, TEAP & 6 GHz PMF DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-enterprise-auth-eaptls-defense',
    title: 'Defending Enterprise Wireless Security: WPA3-Ent, EAP-TLS, TEAP (RFC 9930/7170), ISE Failover & 6 GHz PMF',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Defend passwordless EAP-TLS vs TEAP (noting RFC 9930 obsoletes RFC 7170), explain TLS 1.3 privacy gains (RFC 9190), justify ISE/RADIUS failover timers for roaming, and solve 6 GHz mandatory WPA3/PMF transition friction.',
    tags: ['WPA3-Enterprise', 'EAP-TLS', 'TEAP', 'RFC 9930', 'RFC 7170', 'ISE', 'PMF', '6 GHz', 'Interview Defense'],
    overview: 'Security-focused interviewers drill past "we use 802.1X with ISE" to expose weak inner methods (PEAP-MSCHAPv2 password replay/expiry outages), misunderstood **TEAP standards evolution (RFC 9930 obsoleting RFC 7170)**, silent **RADIUS dead-time tuning** that freezes roaming during a PSN reboot, and **6 GHz mandatory PMF/WPA3 rules** that strand legacy scanners.',
    keyConcepts: [
      { term: 'EAP-TLS (RFC 5216 / RFC 9190 TLS 1.3)', detail: 'Mutual certificate authentication eliminates password phishing, lockouts, and AD password-expiry Wi-Fi outages. EAP-TLS 1.3 (RFC 9190) further protects identity privacy and simplifies cipher agility compared to older TLS 1.2 negotiations — provided client OS supplicants and RADIUS servers (e.g., ISE) both support it.' },
      { term: 'TEAP Version 1 (RFC 9930 obsoleting RFC 7170)', detail: 'Tunnel Extensible Authentication Protocol establishes a mutually authenticated TLS tunnel that can chain machine + user authentication inside one exchange (replacing brittle EAP-Chaining). RFC 9930 supersedes RFC 7170 with errata fixes, removal of unused PAC terminology, and clarified crypto key derivation.' },
      { term: '6 GHz Security Baseline (WPA3 + PMF Mandatory)', detail: 'Unlike 2.4/5 GHz, 6 GHz forbids WEP, WPA, WPA2-PSK, and WPA2-Enterprise standalone; WPA3-Enterprise (or WPA3-SAE / Enhanced Open OWE) with PMF Required is mandatory. Transition-mode dual-band/tri-band designs must carefully separate legacy non-PMF clients from 6 GHz-capable SSIDs.' }
    ],
    architectureDetails: [
      'Certificate lifecycle is the real EAP-TLS operational risk: Auto-enrollment (SCEP/EST/Intune/GPO), clear SAN/EKU templates, root/intermediate CA trust pinning (server certificate validation on EVERY client!), and 60/30-day renewal monitoring matter more than initial WLC config.',
      'RADIUS dead-time & server-group tuning: Default long timeouts/retransmits can stall EAP authentication for seconds across an entire site when a single ISE PSN hangs silently. Configure redundant PSNs across datacenters with explicit `timeout`, `retransmit`, `deadtime`, and automated RFC/probe keepalive checks tuned to your WAN RTT.',
      'Precondition & Risk Warning: Switching an existing production 802.1X SSID directly from WPA2-Ent / PMF-Optional to strict WPA3-Ent / PMF-Required disconnects legacy IoT/scanners and unpatched OS drivers instantaneously. Always inventory client driver capabilities and pilot on a dedicated SSID or canary building first.',
      'Deterministic Rollback: Keep the existing WPA2-Enterprise SSID profile untouched while testing WPA3-Enterprise + PMF Required on a parallel pilot SSID or canary Policy Profile; maintain offline break-glass certificate/PSK emergency guidance restricted to physical OT cabinets if PKI/ISE becomes unreachable.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 WPA3-Enterprise + PMF + RADIUS Load/Failover Baseline (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Documentation/lab IPs per RFC 5737 (TEST-NET-2: 198.51.100.0/24)
radius server ISE-PSN-01
 address ipv4 198.51.100.11 auth-port 1812 acct-port 1813
 timeout 2
 retransmit 2
 automate-tester username probe-svc idle-time 30
 key 6 <LAB-VAULTED-SECRET-REDACTED>
!
aaa group server radius ISE-GRP-EU
 server name ISE-PSN-01
 server name ISE-PSN-02
 deadtime 5
!
wlan CORP-6G-ENT 30 CORP-6G-ENT
 security wpa akm dot1x
 security wpa wpa3
 security pmf mandatory
 no shutdown`
      },
      {
        title: 'Simulated Live-Triage Commands for EAP/PMF/RADIUS Failures',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Inspect RADIUS server reachability, dead-time states, and client PMF/AKM negotiation
show aaa servers | include Server|State|Dead|Timeout|Requests
show wireless client mac-address 0050.56c0.000a detail | include AKM|PMF|Policy|EAP|State
show wireless profile policy detailed PP-CORP-6G | include AAA|PMF|FT`
      }
    ],
    expected: 'Simulated evidence: `ISE-GRP-EU` uses 2 s timeout / 2 retries and 5 min deadtime with automated probing across redundant RFC 5737 lab PSN addresses; `CORP-6G-ENT` enforces WPA3-Enterprise (`akm dot1x`, `wpa3`) and mandatory PMF; exact live packet exchanges require separate authorized lab capture.',
    comparisonTable: {
      title: 'Enterprise Wireless Auth Method Defense Matrix',
      headers: ['Method', 'Credential Type', 'Key Strength', 'Principal Operational Caveat'],
      rows: [
        ['PEAP-MSCHAPv2', 'AD Username/Password', 'Widely supported legacy fallback', 'Password expiry/phishing/lockout risk; weaker than mutual cert auth; avoid for greenfield'],
        ['EAP-TLS (RFC 5216 / 9190)', 'Client + Server X.509 Certs', 'Strongest phishing-resistant baseline', 'Requires mature MDM/PKI auto-renewal + strict server cert validation on endpoints'],
        ['TEAP v1 (RFC 9930)', 'TLS Tunnel + Inner Methods', 'Chains Machine + User auth cleanly', 'Verify OS supplicant bugs & patch levels; note RFC 9930 obsoletes RFC 7170 (PACs removed)'],
        ['WPA3-SAE / OWE', 'SAE Password / Unauth Opportunistic', 'Replaces PSK/Open on 6 GHz safely', 'No per-user accountability for corporate traffic; best reserved for guest/selected IoT']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients authenticate cleanly on 5 GHz but fail or never see the SSID on 6 GHz after enabling a tri-band SSID',
        causes: ['SSID left on WPA2-Enterprise or PMF Optional/Disabled, which suppresses 6 GHz broadcast per Wi-Fi Alliance / regulatory policy.', 'Client supplicant/driver does not support 6 GHz discovery (RNR) or WPA3-Ent.'],
        resolution: ['Verify `security pmf mandatory`, WPA3/SAE/OWE compliance, and confirm RNR (Reduced Neighbor Report) is enabled on 2.4/5 GHz co-located radios; validate client Wi-Fi 6E/7 driver matrix.']
      },
      {
        symptom: 'Every Monday at 09:00 a factory loses Wi-Fi for 15 seconds during ISE PSN-01 patching',
        causes: ['Silent PSN hang (no ICMP unreachable) paired with long default RADIUS timeouts (e.g., 5 s × 3 retries = 15 s blackhole per auth attempt) and missing `deadtime` / automated probe.'],
        resolution: ['Tune `timeout` (2–3 s), `retransmit` (2), `deadtime` (3–5 min), enable `automate-tester`, and verify PSN-02 capacity/latency and draining procedures before patching PSN-01.']
      }
    ],
    interviewQA: [
      {
        q: 'Why would you choose EAP-TLS over PEAP-MSCHAPv2 for 15,000 corporate laptops — and when might TEAP be justified instead?',
        a: 'B1-B2: EAP-TLS uses digital certificates instead of passwords, so users do not get kicked off Wi-Fi when their password expires or gets guessed. Senior Detail: PEAP-MSCHAPv2 exposes organizations to password-expiry tickets, MFA incompatibility, and relay/credential-theft risk when endpoints omit server-certificate pinning. EAP-TLS (especially with TLS 1.3 per RFC 9190) gives phishing-resistant mutual auth. Choose TEAP v1 (RFC 9930, which obsoletes RFC 7170) when pre-logon machine auth MUST chain with interactive user auth inside one TLS tunnel (e.g., domain-joined Windows laptops accessing BitLocker/GPO/Intune policies before user sign-in). Trade-off: EAP-TLS fails catastrophically if PKI renewal breaks silently, while TEAP introduces tighter Windows/ISE supplicant version sensitivity.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer asks you about "RFC 7170 PAC files" during a TEAP design review. How do you respond accurately?',
        a: 'B1-B2: We do not use PAC files in modern TEAP, and the newer RFC 9930 standard replaced RFC 7170 to clean that up. Senior Detail: RFC 7170 originally carried Protected Access Credential (PAC) references inherited from EAP-FAST, even though real-world enterprise deployments standardized on X.509 certificates inside the TEAP TLS tunnel. RFC 9930 (TEAP Version 1) officially obsoletes RFC 7170, removes PAC references entirely, folds in errata, and clarifies IMSK/S-IMCK key derivation. Showing this precision reassures security reviewers that the design aligns with current standards rather than stale slide decks.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you migrate 500 legacy warehouse scanners that cannot do WPA3 or PMF without blocking your 6 GHz laptop rollout?',
        a: 'B1-B2: Do not force old scanners onto the 6 GHz rules — split the SSIDs or use a dedicated transition plan so old devices keep working while new laptops get strict WPA3 on 6 GHz. Senior Detail: Enforce WPA3-Enterprise + PMF Mandatory on the tri-band/6 GHz-optimized corporate SSID (e.g., `CORP-WIFI`), and run a separate tightly segmented, ACL-restricted 5 GHz (or 2.4/5 GHz) SSID for legacy non-PMF scanners (avoiding unnecessary extra SSIDs beyond 3–4 total per radio to control beacon overhead). Track scanner hardware retirement dates explicitly in an ADR so the exception expires rather than becoming permanent debt. Trade-off: Extra SSIDs add beacon airtime overhead, so raise minimum basic data rates where clients allow.',
        difficulty: 'Senior'
      },
      {
        q: 'During a design review, a CISO asks: "What happens if someone stands up a fake AP with our SSID name — does EAP-TLS alone stop it?"',
        a: 'B1-B2: EAP-TLS only stops a fake AP if every laptop checks and trusts our real server certificate; if users click "Accept anyway," it fails. Senior Detail: An evil-twin AP can imitate an SSID name, but cannot complete EAP-TLS without the RADIUS server’s private key — UNLESS clients skip server-certificate validation or trust an overly broad public CA bundle. Pair EAP-TLS with MDM-enforced server cert pinning (FQDN + private issuing Root/Sub CA only), mandatory PMF (blocking spoofed deauth/disassoc), Beacon Protection where supported, and WIPS alerting. Trade-off: Strict pinning causes outages if RADIUS server certificates change FQDN/root unexpectedly during renewal without staged MDM push.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Audit RADIUS Failover & PKI Renewal Failure Scenarios',
      objectives: ['Calculate worst-case auth stall time under different timeout/retransmit combos', 'Verify 6 GHz WPA3 + PMF gating requirements before pilot launch'],
      steps: [
        'Compare `timeout 5 / retransmit 3` vs `timeout 2 / retransmit 2` + `automate-tester` for a 2-PSN site experiencing a silent primary freeze.',
        'Draft a 5-point EAP-TLS client supplicant policy checklist (Root CA, Sub CA, FQDN match, Disable prompt, SAN format).',
        'Verify migration exit criteria for a temporary legacy scanner SSID exception.'
      ]
    },
    references: [
      { label: 'RFC 9930: TEAP Version 1 (Obsoletes RFC 7170)', url: REFS.rfc9930 },
      { label: 'RFC 7170: Historical TEAP Specification', url: REFS.rfc7170 },
      { label: 'RFC 9190: EAP-TLS 1.3 Specification', url: REFS.rfc9190 },
      { label: 'RFC 5216: The EAP-TLS Authentication Protocol', url: REFS.rfc5216 }
    ]
  });

  // =========================================================================
  // 4. ROAMING, VOIP & NON-11r SCANNERS DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-roaming-voip-scanners-defense',
    title: 'Defending Roaming Design: 802.11k/v/r Choices, Non-11r Scanners, Sticky Clients & Roaming Latency',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prove that the CLIENT owns the roam decision, defend Adaptive 11r vs mandatory 11r vs OKC for mixed fleets, diagnose one-way audio / sticky scanner complaints, and state honest roaming-latency assumptions.',
    tags: ['Roaming', '802.11k', '802.11v', '802.11r', 'OKC', 'VoIP', 'Scanners', 'Interview Defense'],
    overview: 'A classic interview trap is letting candidates claim "we turned on 802.11r and fixed sticky clients." **802.11r accelerates authentication during a roam — it does NOT trigger the roam!** The client decides when to scan and move based on vendor-proprietary algorithms. Principal architects defend a balanced mix of **RF overlap/cell sizing**, **802.11k Neighbor Reports**, **802.11v BSS Transition Management**, **PMKID/OKC**, and **careful 802.11r FT/Adaptive FT selection** validated against the exact scanner/VoIP fleet.',
    keyConcepts: [
      { term: 'Client-Owned Roaming vs Infrastructure Assist', detail: '802.11k supplies a Neighbor Report so clients scan fewer channels. 802.11v (BTM) politely suggests a better AP. Neither forces an unwilling client (unless disassociation imminent is used, which risks hard drops). Real roaming stability starts with balanced cell overlap, consistent Tx power, and pruned legacy data rates.' },
      { term: '802.11r (FT) vs Adaptive 11r vs OKC', detail: 'Full EAP-TLS auth during every roam can take 100s of milliseconds (hurting VoIP/RDP); 802.11r Fast BSS Transition shrinks auth handshake overhead (often sub-50 ms when supported end-to-end, depending on RF scan time and client). Adaptive 11r avoids broadcasting FT AKMs in beacons for non-11r clients while serving Apple/compatible devices. OKC caches PMKs across APs without changing beacon AKM suites.' },
      { term: 'Why Sticky Clients Happen', detail: 'High AP Tx power relative to client Tx, sparse AP overlap, unpruned low data rates (e.g., 1/2/5.5/11 Mbps on 2.4 GHz), or aggressive client power-save / scan-suppression drivers (very common on warehouse Android/WinCE scanners). Always test on actual client models and firmware!' }
    ],
    architectureDetails: [
      'Two separate timers determine roaming pain: (1) **Trigger & Scan time** (how long the client stays on a weak AP before scanning + scanning duration) and (2) **Auth/Reassoc time** (4-way + EAP vs FT/OKC). Enabling 11r only optimizes phase 2 — if a scanner waits until its link collapses before scanning, 11r cannot save it.',
      'Adaptive 11r limitation: Remember Adaptive 11r targets compatible clients (e.g., iOS/macOS) under WPA2-Ent conditions; it is NOT universally valid for WPA3-Enterprise or 6 GHz where FT-over-DS / FT-802.1X AKM suites must be carefully verified per IOS-XE release and client matrix.',
      'Precondition & Risk Warning: Enabling strict mandatory `Fast Transition` (802.11r only, without Mixed/Over-the-Air + legacy AKM compatibility) or aggressive `disassociation-imminent` 802.11v timers breaks older industrial barcode scanners and medical/OT carts immediately, causing silent disconnects instead of faster roams.',
      'Deterministic Rollback: Capture baseline roaming packet timing (over-the-air frame timestamps in an authorized lab/site capture) and client driver versions before modifying FT/802.11k/802.11v settings; revert to previous WLAN security AKM flags (`no ft`) on the canary Policy Profile if association rejections spike.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Roaming Assist & FT Profile Verification (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Inspect 802.11k Neighbor List, 802.11v BTM/DMS, and FT mode settings
show wlan summary
show wlan name CORP-VOICE | include Fast|Transition|802.11v|Neighbor|BSS|PMF
show wireless client mac-address 0050.56c0.0022 detail | include Roam|Fast|OKC|11k|11v
show ap dot11 5ghz network | include Beacon|Rate|Mandatory|Supported`
      },
      {
        title: 'Simulated Roam Latency Decomposition Template (Python)',
        platform: 'Python 3.11+ (Simulated Model — Device tested: 0)',
        code: `# Conceptual breakdown (ms) — replace with real over-the-air 802.11 capture data!
scenarios = {
    "Full EAP-TLS (no cache, full scan)": {"scan_ms": 180, "auth_ms": 220, "reassoc_ms": 15},
    "OKC / PMKID cached":                 {"scan_ms": 120, "auth_ms": 35,  "reassoc_ms": 12},
    "802.11k + 802.11r Over-the-Air":     {"scan_ms": 40,  "auth_ms": 18,  "reassoc_ms": 8},
}
for name, p in scenarios.items():
    total = sum(p.values())
    print(f"{name:36s} -> total ~{total} ms (scan={p['scan_ms']}, auth={p['auth_ms']})")`
      }
    ],
    expected: 'Simulated evidence: CLI inspects FT/802.11k/v state and minimum data rates; conceptual model shows why `scan_ms` often dominates total roam interruption even when `auth_ms` drops via 11r/OKC. Actual roam times depend on hardware, driver, and RF conditions (Device tested: 0).',
    comparisonTable: {
      title: 'Fast-Roaming Technology Trade-Off Matrix',
      headers: ['Mechanism', 'Problem Solved', 'Client Support Risk', 'Key Limitation'],
      rows: [
        ['802.11k Neighbor Report', 'Shortens channel-scan phase', 'Broadly safe; verify ultra-old IoT', 'Advisory list only; client may still scan all channels'],
        ['802.11v BSS Transition (BTM)', 'Suggests better AP / load balance', 'Good on modern laptops/phones', 'Advisory unless `disassoc-imminent` forces hard drop'],
        ['802.11r Fast Transition (FT)', 'Cuts EAP/key handshake latency', 'Legacy scanners may reject FT AKM', 'Does NOT fix sticky clients or slow roam trigger thresholds'],
        ['OKC / PMKID Caching', 'Skips full EAP across APs', 'High on Windows/Android enterprise', 'Not universal on all IoT/Apple versions; still does 4-way handshake']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Warehouse scanners freeze for 2–4 seconds walking past aisle intersections even though 802.11r is enabled',
        causes: ['Scanner driver ignores 11k/v and uses an aggressive low-RSSI roam trigger (e.g., stays attached until signal nearly vanishes).', 'Or scanner lacks 11r support and falls back to slow full EAP + full channel scan across DFS channels.'],
        resolution: ['Inspect authorized OTA capture (`Reassoc Req` vs `Auth` timestamps) to isolate whether delay is trigger/scan vs EAP; tune scanner roam-trigger aggressiveness in MDM (vendor-specific), trim unnecessary DFS channels only if capacity permits, and balance AP power/overlap.']
      },
      {
        symptom: 'After turning on mandatory 802.11r on the warehouse SSID, 15% of older RF guns immediately stop associating',
        causes: ['Older Wi-Fi chipsets/firmware fail to parse FT Information Elements or reject unfamiliar AKM suites in Beacon/Probe Response frames.'],
        resolution: ['Roll back mandatory FT immediately; switch to Adaptive 11r (if platform/security-mode supported) or place legacy guns on a dedicated non-FT segmented SSID with OKC + tuned data rates while planning hardware lifecycle refresh.']
      }
    ],
    interviewQA: [
      {
        q: 'True or false: "Enabling 802.11r fixes sticky clients on warehouse handhelds." Defend your answer in 90 seconds.',
        a: 'B1-B2: False. 802.11r makes the sign-in faster AFTER the device decides to move, not BEFORE it decides to move. Senior Detail: Roaming is a client-driven decision based on proprietary vendor thresholds (RSSI delta, SNR, packet retries, screen state). A sticky client clings to a weak AP until its trigger fires — 802.11r does nothing during that clinging phase. To address stickiness: (1) balance AP Tx power to client Tx capability, (2) disable legacy low data rates appropriately for the environment, (3) enable 802.11k + non-destructive 802.11v BTM, and (4) tune the scanner’s own MDM roaming parameters. Trade-off: Pruning low rates too aggressively shrinks usable cell radius and can expose gaps in corners — validate with a real scanner walk-test.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you handle a mixed fleet of modern iPhones (VoIP), Windows laptops, and 6-year-old Android barcode scanners on one WLAN?',
        a: 'B1-B2: Test the oldest scanners first, keep safe helpers like 802.11k on, and isolate legacy devices that break on modern 802.11r settings. Senior Detail: Group devices by capability rather than forcing one lowest-common-denominator SSID. Modern corporate VoIP/laptops run WPA3-Ent + 11k/11v + 11r (or verified Adaptive FT on WPA2 transitional bands); legacy non-11r scanners sit on a purpose-built VLAN/ACL-restricted SSID using OKC/PMKID caching and verified driver firmware. Never turn on `force disassociation` for VoIP or warehouse workflows because an abrupt kick causes an audible drop or ERP session timeout. Trade-off: Extra SSIDs consume beacon airtime, so aim for 3–4 SSIDs total per radio maximum.',
        difficulty: 'Senior'
      },
      {
        q: 'Compare 802.11r Over-the-Air vs Over-the-DS — which do you defend on a Catalyst 9800 enterprise campus?',
        a: 'B1-B2: Over-the-Air usually works more reliably across enterprise laptops and phones; Over-the-DS tries to prepare the roam through the old AP, which can fail if the old link is already bad. Senior Detail: In Over-the-Air FT, the client sends FT Authentication directly to the target AP over RF (works well when the client actively discovers the neighbor and the old link may be fading). Over-the-DS relays FT Action frames via the current AP/WLC distribution system — great in theory when RF is pristine, but prone to timeout drops if the client delays roaming until the current uplink has high retries, plus some older drivers mishandle it. Trade-off: Verify exact IOS-XE and client OS matrix before enabling Over-the-DS; Cisco defaults generally favor Over-the-Air for broader interoperability.',
        difficulty: 'Principal'
      },
      {
        q: 'Why might VoIP calls sound fine going one way ("I hear them, they cannot hear me") while walking down a hallway?',
        a: 'B1-B2: That usually means the phone can hear the strong AP, but the AP cannot cleanly hear the weaker phone — or there is a one-way firewall/QoS/NAT issue. Senior Detail: Separate RF asymmetry from L3/media path issues: (1) check uplink vs downlink RSSI, SNR, and retries (asymmetric Tx power or client antenna nulling behind the user’s body); (2) check QoS trust boundaries (EF/DSCP 46 mapped to WMM `AC_VO` both directions, or WLC stripping markings); (3) verify stateful RTP/SIP paths during inter-controller / L3 roams and asymmetric routing across firewalls. Follow-up defense: Never assume wireless caused one-way audio until bidirectional RTP/DSCP counters and uplink SNR confirm it.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Roaming Strategy Decision Sheet for Mixed Enterprise Devices',
      objectives: ['Map 4 device classes to optimal 11k/v/r/OKC profiles', 'Identify OTA frame fields proving trigger delay vs auth delay'],
      steps: [
        'Run the simulated roaming latency Python model and explain why reducing `scan_ms` from 180 ms to 40 ms matters as much as `auth_ms`.',
        'Document exact OTA 802.11 frame sequence for a healthy 802.11r Over-the-Air roam (`Auth FT -> Auth Resp -> Reassoc Req -> Reassoc Resp`).',
        'Write a rollback trigger checklist for a pilot turning on 11r on 1 warehouse building.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'Cisco Catalyst 9800 17.15 Software Configuration Guide', url: REFS.c9800Cg }
    ]
  });

  // =========================================================================
  // 5. L1-L7 TROUBLESHOOTING METHODOLOGY DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-tshoot-methodology-defense',
    title: 'Structured L1–L7 Wireless Triage: Proving When "The Wi-Fi Is Slow" Is NOT Wireless',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Articulate a disciplined, evidence-driven L1–L7 isolation workflow that separates RF/airtime, CAPWAP/switch/PoE, DHCP/DNS/AAA, and app/WAN latency in minutes without guessing.',
    tags: ['Troubleshooting', 'Methodology', 'L1-L7', 'Evidence', 'MTTR', 'Interview Defense'],
    overview: 'Every Senior/Principal wireless engineer gets blamed for DNS lag, exhausted DHCP scopes, firewall drops, flapping PoE switches, and slow ERP databases because users only see the Wi-Fi icon. Interviewers judge **how systematically you narrow the blast radius** — moving from scope framing (1 user vs 1 AP vs 1 VLAN vs 1 site vs global) through **parallel wired-baseline comparison** and **layer-by-layer packet/counter evidence** before changing a single knob.',
    keyConcepts: [
      { term: 'Blast-Radius Triage Matrix', detail: 'Before running deep captures, classify scope in 60 seconds: Single client (driver/cert/hardware), Single AP/aisle (RF/PoE/switchport/cable), Single VLAN/subnet (DHCP/gateway/ACL/firewall), Single site (WAN/FlexConnect/ISE local reachability), or Global (central WLC/DNS/ERP/IdP).' },
      { term: 'Wired-Baseline Control Test', detail: 'Plug an identical test laptop into the access switch port on the same VLAN (or adjacent test port) and run the exact same app/DNS/HTTP timing test. If wired exhibits identical slowness, RF is immediately ruled out as the primary bottleneck — shifting attention to switching, DHCP/DNS, firewall, WAN, or app servers.' },
      { term: 'Hypothesis-Driven Isolation (Zero Shotgun Changes)', detail: 'Formulate falsifiable hypotheses ("DHCP exhaustion causes IP-Learn stalls on VLAN 120") and run read-only proof checks before changing configs. Changing AP channels, rebooting WLCs, and toggling 11r simultaneously destroys root-cause evidence and often creates secondary outages.' }
    ],
    architectureDetails: [
      'Air vs Wire demarcation on Catalyst 9800: Verify client `state` (`Authenticating`, `IP Learn`, `Webauth`, `RUN`), `policy profile`, `VLAN`, and `radio counters` (retries, channel utilization, noise floor) first; if client is `RUN` with clean SNR/MCS and low retries, immediately pivot to DHCP/ARP/DNS/TCP/server timing.',
      'TCP/HTTP/DNS evidence vs speed tests: Consumer internet speed tests rarely isolate enterprise ERP latency; inspect DNS query RTT, TCP 3-way handshake RTT, TLS handshake stalls, retransmits, and server TTFB (Time To First Byte) alongside wireless airtime metrics.',
      'Precondition & Risk Warning: Enabling unrestricted `debug` commands globally on a busy Catalyst 9800 managing 2,000 APs can spike CPU or flood buffers. Always use targeted conditional packet/radioactive tracing (`debug wireless mac <addr>`) and disable traces immediately after capture.',
      'Deterministic Rollback: Keep troubleshooting read-only during triage (`show`, RA-trace, passive SPAN/OTA capture). If an emergency mitigation is executed (e.g., bouncing a faulty switchport or shifting one channel), log exact timestamp + prior state so you can cleanly revert if the metric does not improve.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Layered Read-Only Triage Sequence (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Layer 1/2 (RF & Client State) -> Layer 2/3 (VLAN/DHCP/AAA) -> Switch/WAN
show wireless client mac-address 0050.56c0.0055 detail | include State|RSSI|SNR|MCS|VLAN|Policy|Retry
show ap dot11 5ghz summary | include AP-BLDG01
show ap name AP-BLDG01-FL2-04 auto-rf dot11 5ghz | include Channel|Util|Noise|Interference
show wireless stats trace-on-failure summary
! Targeted RA Trace (auto-bounded to ONE client MAC — remove immediately after use):
! debug wireless mac 0050.56c0.0055 internal`
      },
      {
        title: 'Access Switch PoE / CRC / Uplink Demarcation Check (Simulated)',
        platform: 'Cisco IOS-XE 17.12.x Catalyst 9300 CLI (Simulated — Device tested: 0)',
        code: `! Prove whether AP uplink cable, PoE budget, or VLAN trunk is degrading "Wi-Fi"
show power inline GigabitEthernet1/0/12 detail
show interfaces GigabitEthernet1/0/12 | include line protocol|CRC|input errors|duplex|speed
show interfaces GigabitEthernet1/0/12 switchport | include Operational|Trunking VLANs
show mac address-table interface GigabitEthernet1/0/12`
      }
    ],
    expected: 'Simulated evidence: Layered sequence isolates whether client failure resides in RF/airtime, AP switchport PoE/CRC, DHCP/DNS/VLAN trunking, or upstream app latency; targeted MAC tracing prevents CPU disruption on busy WLCs (Device tested: 0).',
    comparisonTable: {
      title: 'Fast Symptom-to-Layer Mapping ("The Wi-Fi Is Broken")',
      headers: ['User Complaint', 'Common Non-Wi-Fi Culprit', 'Proving Check'],
      rows: [
        ['"Connected, no internet"', 'DHCP pool exhausted, wrong trunk VLAN, DNS failure', 'Client IP = `169.254.x.x` or `ping 192.0.2.1` works while DNS lookup fails'],
        ['"Wi-Fi freezes every hour"', 'PoE renegotiation, flaky Cat6 cable, firewall session timeout', 'Switchport link flaps, CRC counters, AP uptime reset, or stateful FW logs'],
        ['"ERP takes 10 seconds to save"', 'WAN congestion, DB lock, TLS proxy inspection, MTU blackhole', 'Wired laptop on same VLAN shows identical TTFB / TCP retransmit spikes'],
        ['"Random drops in 1 aisle only"', 'Co-channel DFS radar event, RF jammer, AP PoE derating', 'Single-AP channel change log, spectrum noise spike, `show power inline`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All laptops in Building B show strong 5 GHz SNR yet sit stuck in `IP Learn` state with `169.254.x.x` addresses',
        causes: ['Missing VLAN on access switch trunk/uplink, misconfigured DHCP relay (`ip helper-address`), or exhausted DHCP scope.', 'Blocked UDP 67/68 by an overly strict Flex ACL or firewall rule.'],
        resolution: ['Confirm client is in `RUN`/`IP Learn` (not RF auth drop), test wired port on same VLAN, inspect switch trunk allowed VLANs + DHCP relay stats/scope utilization, and capture targeted DHCP DORA on the upstream interface.']
      },
      {
        symptom: 'Executive insists "the conference room Wi-Fi is terrible" during Zoom calls, while WLC shows low utilization and clean SNR',
        causes: ['Client laptop NIC power-saving / outdated driver, VPN full-tunnel hairpinning UDP video over overloaded concentrator, or WAN jitter/packet loss.'],
        resolution: ['Compare Zoom telemetry (local RTT vs jitter vs server packet loss), test a second laptop + wired baseline simultaneously in the same room, and inspect VPN/WAN QoS DSCP queuing before altering RF settings.']
      }
    ],
    interviewQA: [
      {
        q: 'A plant manager calls saying "the Wi-Fi is down everywhere." Walk me through your first 5 minutes step by step.',
        a: 'B1-B2: First I check how big the problem really is, then I test from bottom to top — power, cables, sign-in, IP address, and finally the app itself. Senior Detail: Minute 1: Scope — is it 1 scanner, 1 AP, 1 VLAN, 1 plant, or all 50 sites? Verify WLC/AP reachability, recent changes, and PoE switch health. Minute 2–3: Check client state buckets (`Auth` vs `IP Learn` vs `RUN`) in WLC/Assurance — spikes in `Auth` point to ISE/PKI; spikes in `IP Learn` point to DHCP/trunk/ACL; healthy `RUN` clients point to DNS/WAN/app. Minute 4–5: Run a parallel wired baseline on the same VLAN and check switchport errors/PoE/WAN latency. Trade-off: Skipping straight to packet captures wastes precious P1 minutes when a 10-second `show wireless summary` already identifies a dead RADIUS server or exhausted DHCP pool.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you prove to an app team — diplomatically, with data — that an ERP timeout is NOT caused by Wi-Fi?',
        a: 'B1-B2: I run the exact same test on a wired cable right next to the user and share both sets of numbers side by side without blaming anyone. Senior Detail: Present a 1-page timestamped packet/telemetry comparison: (1) Wi-Fi physical health (RSSI, SNR, MCS, channel utilization, retry rate — noting client/env assumptions), (2) wired baseline on the exact same VLAN showing identical DNS/TCP handshake or server TTFB delay, and (3) packet timestamps isolating whether retransmits happen before or after the campus core/firewall. Avoid saying "it’s your app"; say "airtime and L2/L3 delivery completed in X ms, while server response took Y s — let’s trace the app/DB tier together." Trade-off: If intermittent RF jitter occurs simultaneously, log multi-run samples rather than one lucky screenshot.',
        difficulty: 'Senior'
      },
      {
        q: 'Why can a single flaky Cat6 patch cord masquerade as a "mysterious wireless interference problem"?',
        a: 'B1-B2: A bad cable makes the AP silently drop packets, switch down to slow speeds, or randomly reboot from unstable power. Senior Detail: Marginal cabling causes Ethernet CRC/FCS errors, speed renegotiation (e.g., 2.5G/1G -> 100 Mbps half/full), or PoE+ (802.3at/bt) derating that disables the 6 GHz radio or shrinks spatial streams (e.g., 4x4 down to 2x2) to conserve power! Users see good RF bars next to the AP while experiencing jitter, slow throughput, or sudden AP disconnects. Always inspect `show power inline`, AP boot reason, and interface CRC counters early in single-AP tickets.',
        difficulty: 'Principal'
      },
      {
        q: 'What is the danger of "shotgun troubleshooting" during an intermittent P1/P2 wireless ticket?',
        a: 'B1-B2: If you change five things at once, you never know what fixed it — and you might accidentally break something else. Senior Detail: Rebooting APs, changing global RRM parameters, toggling 802.11r, and flushing switch CAM tables simultaneously wipes transient state (like memory leaks, hung RADIUS sessions, or rogue noise signatures) and makes root-cause analysis impossible — guaranteeing the outage repeats next week. Discipline means capturing a minimal forensic snapshot FIRST (`RA trace`, client state counts, switch counters, logs), then testing ONE reversible hypothesis at a time. Trade-off: During an active safety-critical factory stop, immediate service restoration (rollback to known-good state) takes priority over prolonged forensic fishing — preserve logs in parallel where fast.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Build a 1-Page L1–L7 Wireless Demarcation Playbook',
      objectives: ['Map 6 realistic "Wi-Fi is broken" symptoms to fastest decisive proof check', 'Prevent unsafe global debugs on high-scale WLCs'],
      steps: [
        'Write a side-by-side table showing `Client State` -> `Top 3 Root Causes` -> `First Read-Only CLI Check` -> `Wired Control Test`.',
        'Highlight the exact difference between conditional `debug wireless mac <mac>` vs unsafe global debug.',
        'Draft a diplomatic 3-sentence Slack/email update handing an ERP TTFB issue cleanly to the application team with attached evidence.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Configuration Guide', url: REFS.c9800Cg },
      { label: 'NIST SP 800-61 Rev. 3 Incident Response Profile', url: REFS.nistIr }
    ]
  });

  // =========================================================================
  // 6. INDUSTRIAL / WAREHOUSE / COLD STORAGE / AGV DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-industrial-warehouse-defense',
    title: 'Defending Industrial & Warehouse Wi-Fi: Directional Aisles, Cold Storage, AGV Safety & Survey Budgets',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Justify directional patch antennas in high-bay racking vs omni ceiling mistakes, design for -25 C cold storage condensation/battery physics, frame AGV/AMR safety boundaries (Wi-Fi != safety-rated E-stop), and defend proper APoS survey budgets.',
    tags: ['Warehouse', 'Industrial', 'Directional Antenna', 'Cold Storage', 'AGV', 'AMR', 'APoS', 'Interview Defense'],
    overview: 'High-bay warehouses punish office Wi-Fi instincts. Mounting internal-omni APs 12 meters up above steel racking full of liquids or metal pallets sprays energy onto roofs, starves floor-level forklifts, and turns every aisle into a canyon of multipath and dynamic attenuation (empty aisle Monday vs fully stocked Tuesday). Interviewers test whether you can defend **directional antenna physics**, **thermal/NEMA enclosures**, **AGV fail-safe boundaries**, and **why skipping an AP-on-a-Stick (APoS) survey costs 3x more later**.',
    keyConcepts: [
      { term: 'High-Bay Directional Aisles vs Omni Ceiling APs', detail: 'In 8–14 m aisles, internal omni APs waste energy upward and bleed horizontally across metal racks, causing poor floor SNR and heavy CCI. Directional patch antennas placed at aisle ends (pointing down the corridor) focus beamwidth inside the aisle, cut cross-aisle interference, and simplify forklift maintenance — verify exact beamwidth and EIRP limits.' },
      { term: 'Cold Storage (-20 °C to -30 °C) Engineering', detail: 'Standard indoor APs fail from condensation, brittle plastics, and temperature specs. Cold storage requires rated industrial APs or heated IP66/IP67 enclosures (never seal moisture inside!), external cold-rated antennas where appropriate, careful mount placement out of blast-air defrost zones, and awareness that scanner batteries degrade rapidly in sub-zero air.' },
      { term: 'AGV/AMR Mobility & Safety-System Boundary', detail: 'Wi-Fi is unlicensed, shared contention medium — NEVER position enterprise Wi-Fi as a functional safety-rated emergency-stop link (SIL/PL). AGVs/AMRs must rely on local LiDAR/bumper/PLC fail-safe stopping when wireless drops, while Wi-Fi optimizes predictable low-jitter roaming (consistent overlap, clean 5/6 GHz spectrum, zero unexpected DFS radar churn).' }
    ],
    architectureDetails: [
      'Dynamic inventory attenuation trap: A warehouse surveyed empty can lose 10–20+ dB in cross-aisle penetration once filled with dense cardboard, water pallets, or foil-lined packaging. Always model worst-case loaded racking (and confirm with APoS once racks are populated, not just bare concrete).',
      'Mounting & vibration survivability: Forklift masts smash low-hanging APs; crane rails vibrate rigid brackets. Specify angled protective guards, steel conduit/armored mounting where required, and scissor-lift/cherry-picker access planning for RMA replacements (aisle-end wall mounts often avoid closing active racking aisles!).',
      'Precondition & Risk Warning: Switching warehouse APs to DFS channels blindly near airports, ports, or weather radar installations triggers 30-minute Channel Availability Check / sudden radar evictions that stall roaming AGVs and picking fleets. Verify local radar history and DFS behavior during site survey.',
      'Deterministic Rollback: Pilot one representative aisle (or single dock/cold room) with exact AP model, enclosure, and antenna orientation before approving full-warehouse cabling; retain baseline channel/power plan and mounting azimuth photos so drifted brackets can be restored identically.'
    ],
    cliConfigs: [
      {
        title: 'Warehouse RF Profile & External Antenna Sanity Audit (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Verify external antenna gain is declared accurately so EIRP obeys local law!
show ap config general AP-WH01-AISLE-04 | include Antenna|Gain|Power|Band|DFS
show ap dot11 5ghz rf-profile summary
show ap dot11 5ghz channel | include Radar|DFS|Last Change
show ap summary | include AP-WH01`
      },
      {
        title: 'Python Survey-Budget vs Rework Cost Comparison (Simulated Model)',
        platform: 'Python 3.11+ (Simulated Business Case — Device tested: 0)',
        code: `# Illustrative planning math — replace with local labor/lift/AP contract rates
apos_survey = {"rf_eng_days": 5, "rate_eur": 1400, "lift_rental_eur": 1200}
rework_after_guess = {"extra_aps": 18, "ap_plus_cable_eur": 2200, "lift_revisit_eur": 3500, "ops_disruption_eur": 15000}

cost_apos = apos_survey["rf_eng_days"] * apos_survey["rate_eur"] + apos_survey["lift_rental_eur"]
cost_rework = rework_after_guess["extra_aps"] * rework_after_guess["ap_plus_cable_eur"] + rework_after_guess["lift_revisit_eur"] + rework_after_guess["ops_disruption_eur"]
print(f"Planned APoS survey: EUR {cost_apos:,} vs Guess-and-Rework risk: EUR {cost_rework:,}")`
      }
    ],
    expected: 'Simulated evidence: CLI audits confirm declared external antenna gain, EIRP compliance, and DFS radar-eviction history; illustrative budget model shows APoS survey cost is a fraction of scissor-lift rework, recabling, and warehouse picking downtime (Device tested: 0).',
    comparisonTable: {
      title: 'Warehouse Antenna & Mounting Architecture Defense',
      headers: ['Zone Type', 'Recommended Approach', 'Avoid Anti-Pattern', 'Primary Risk'],
      rows: [
        ['High-bay narrow aisles (8–14 m)', 'Directional patch mounted at aisle ends / staggered alternating ends', 'Standard omni hung at 12 m ceiling above metal racks', 'RF bleed/CCI, poor floor SNR, hard lift access'],
        ['Open staging / loading docks', 'Semi-directional or ceiling-rated omni with truck-door edge validation', 'Ignoring open metal bay doors & outdoor trailer attenuation', 'RF fading when yard trailers block doorways'],
        ['Cold storage (-25 °C)', 'Heated IP66/67 enclosure or industrial rated AP + breather drain', 'Indoor plastic AP taped inside unheated plastic box', 'Condensation shorts, brittle mounts, voided warranty'],
        ['AGV / AMR transit lanes', 'Dedicated clean overlap, deterministic non-DFS option checked, local LiDAR fail-safe', 'Promising zero-loss safety-critical E-stop over Wi-Fi', 'Unlicensed interference & DFS evictions halt fleet']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Warehouse Wi-Fi worked perfectly after Go-Live in July, then collapses in October with zero config changes',
        causes: ['Racks filled to peak Q4 seasonal density (cardboard/liquid pallets absorbing RF along aisles), or new dock staging equipment parked under APs.', 'Temporary holiday contractors introduced MiFi hotspots/interferers or firmware changed on scanners.'],
        resolution: ['Compare post-deployment loaded walk-test against July baseline heatmap, inspect spectrum analyzer for new non-Wi-Fi interferers, and verify whether APs stayed on expected power/channels or shifted onto congested/DFS frequencies.']
      },
      {
        symptom: 'Every few days, 12 forklift scanners stop mid-aisle inside a freezer room while APs show Online in WLC',
        causes: ['Frost/ice buildup coating radome or heater thermostat failure inside cold-room enclosure.', 'Condensation entering coaxial N-type connector (missing weatherproofing/drip loop) causing gradual VSWR degradation, or scanner battery voltage sag causing radio resets.'],
        resolution: ['Inspect enclosure heating/drain valve + coax weatherproofing physically, measure return RSSI vs baseline per AP, and verify scanner battery health/warm-swap rotation procedure.']
      }
    ],
    interviewQA: [
      {
        q: 'Why would you refuse to hang 60 standard office omni APs on a 12-meter warehouse ceiling even though it is 30% cheaper?',
        a: 'B1-B2: Ceiling omnis shoot signal across the roof and get blocked by tall metal shelves, leaving dead spots on the floor where forklifts actually work. Senior Detail: In high-bay racking (8–14 m), omni APs mounted high face longer slant path loss to floor scanners, bounce energy across aisles into adjacent cells (driving up CCI), and require shutting down active aisles with tall scissor lifts for every RMA. Aisle-end directional patch antennas shape energy cleanly down the RF corridor, keep floor-to-forklift SNR consistent, simplify alternating-end channel reuse, and allow wall/column service access. Trade-off: Directional designs cost more upfront for brackets/antennas/engineering alignment — if the site frequently reconfigures aisle directions (flex staging), overhead downward-tilted directional antennas may be safer than fixed end-of-aisle mounts.',
        difficulty: 'Senior'
      },
      {
        q: 'Procurement wants to skip the €8,000 AP-on-a-Stick (APoS) survey and "just let the predictive Ekahau model handle it." How do you push back?',
        a: 'B1-B2: Computer models only guess how thick your racks and products are; one live test on a pole prevents buying the wrong cables and paying for cranes twice. Senior Detail: Predictive tools cannot reliably predict exact pallet contents (liquid drums vs steel coils vs foam), RF reflections inside steel corrugation, external radar activity, or exact bracket mounting constraints. Fixing 15 misplaced ceiling drops later requires new Cat6 runs, scissor-lift mobilization, night shifts, and lost picking productivity — easily 4–10x the cost of APoS. Frame APoS as risk insurance with concrete ROI tied to avoiding one single rework weekend.',
        difficulty: 'Senior'
      },
      {
        q: 'Can you guarantee "99.999% real-time wireless safety" for autonomous mobile robots (AMRs) over Wi-Fi 6E?',
        a: 'B1-B2: No. Wi-Fi shares open airwaves and cannot legally replace a robot’s built-in emergency stop sensors. Senior Detail: Enterprise Wi-Fi (even Wi-Fi 6E/7) operates in unlicensed spectrum under CSMA/CA contention — external interference, client bugs, or DFS/power events can introduce transient millisecond-to-second latency spikes. Therefore, functional safety (stopping before hitting humans) MUST remain onboard via local LiDAR/PLC fail-safes. Wi-Fi’s role is fleet telemetry, WMS tasking, and high availability — designed with overlapping cells, clean spectrum planning, redundant WLC/switch uplinks, and tested fail-safe recovery when a link drops for 3 seconds. Trade-off: Ultra-deterministic safety-control loops belong on licensed private 5G/industrial deterministic networks or hardwired buses where certified.',
        difficulty: 'Principal'
      },
      {
        q: 'What subtle hardware/RF mistakes destroy cold-storage Wi-Fi installations within 6 months?',
        a: 'B1-B2: Trapping wet air inside a sealed box makes water freeze and short out the AP, and freezing cold kills scanner batteries faster than expected. Senior Detail: Top four mistakes: (1) unheated consumer enclosures trapping condensation during warm-to-cold door openings (always specify rated heated enclosures with proper breather/drain and thermal control); (2) mounting APs right in front of evaporator defrost blowback causing heavy ice coatings; (3) omitting weatherproofing/drip loops on outdoor coax connectors; (4) failing to account for cold-room door air curtains and thick insulated walls blocking roaming handoffs right at the threshold (place transition APs carefully on both sides!).',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Defend a Warehouse APoS Charter & Directional Antenna BoM',
      objectives: ['Justify APoS budget vs rework risk with concrete cost drivers', 'Spot 3 hidden cold-storage/AGV failure points in a draft design'],
      steps: [
        'Run the simulated survey-vs-rework Python calculator with realistic local day rates and lift costs.',
        'Sketch one 6-aisle warehouse zone showing staggered aisle-end directional patch placements vs cross-aisle dock transition APs.',
        'Write a 4-bullet "AGV Wi-Fi Assumption & Safety Disclaimer" paragraph for an executive design sign-off.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'Cisco Wi-Fi 7 (802.11be) Enterprise Solutions', url: REFS.wifi7Cisco }
    ]
  });

  // =========================================================================
  // 7. WI-FI 6E / WI-FI 7 BUSINESS CASE & EU 6 GHz LPI DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-wifi6e-7-business-case',
    title: 'Defending the Wi-Fi 6E/7 Business Case: Refresh ROI, EU 6 GHz LPI Limits & mGig/PoE Switch Costs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Present an honest CFO-ready Wi-Fi 6E vs Wi-Fi 7 refresh case acknowledging EU 480 MHz LPI limits (ETSI EN 303 687), client device refresh lag, mandatory WPA3/PMF, and hidden access-switch mGig + PoE++ (802.3bt) + Cat6A cabling costs.',
    tags: ['Wi-Fi 6E', 'Wi-Fi 7', '802.11be', '6 GHz', 'ETSI EN 303 687', 'LPI', 'mGig', 'PoE', 'ROI'],
    overview: 'Vendors pitch "multi-gigabit 320 MHz Wi-Fi 7 speeds" that rarely materialize in an EU office limited to **480 MHz of lower 6 GHz LPI spectrum (5945–6425 MHz — only one non-overlapping 320 MHz channel!)** with mostly Wi-Fi 6 laptops and 1G PoE+ switchports. Principal architects earn executive trust by separating **real operational wins (clean 6 GHz spectrum, lower latency, MLO resilience, 7–10 year hardware lifecycle)** from marketing hype — and surfacing **hidden switch, PoE++, and cabling CapEx** up front.',
    keyConcepts: [
      { term: 'EU vs US 6 GHz Spectrum Reality (ETSI EN 303 687)', detail: 'In Europe under ETSI EN 303 687 / EU 2021/1067, license-exempt 6 GHz covers 5945–6425 MHz (~480 MHz: up to 24×20, 12×40, 6×80, 3×160, or just 1×320 MHz channel) under LPI/VLP rules (no outdoor LPI, no US-style AFC standard-power outdoors at present). Designing around 320 MHz in dense EU campuses destroys channel reuse.' },
      { term: 'Wi-Fi 6E vs Wi-Fi 7 Practical Enterprise Delta', detail: 'Wi-Fi 7 (802.11be) adds 320 MHz, 4096-QAM (needs very high SNR, mostly close to the AP), Preamble Puncturing, and Multi-Link Operation (MLO). Enterprise value comes primarily from **MLO latency/reliability**, **puncturing**, **newer AP lifecycle horizon**, and **future-proofing** — NOT peak marketing throughput numbers.' },
      { term: 'Hidden Wired Refresh CapEx (mGig + PoE++ + Cabling)', detail: 'Tri-band Wi-Fi 6E/7 APs often draw >30 W (802.3bt Class 5/6) for full radio chains/USB/IoT ports and burst >1 Gbps on uplink. If existing closets only have 1G 802.3at switches or marginal Cat5e, full refresh CapEx is dominated by switching, UPS power, and cabling — NOT just AP SKUs!' }
    ],
    architectureDetails: [
      'Client ecosystem gating: Replacing APs does NOT upgrade laptops or warehouse scanners overnight. Quantify what % of endpoints actually support 6 GHz (Wi-Fi 6E/7) today vs over the next 3–5 years before promising immediate congestion relief.',
      'Phased switch budget strategy: When budget cannot replace all campus switches at once, prioritize mGig/802.3bt closets for high-density auditoriums/offices/R&D labs, while confirming whether existing 1G 802.3at ports run target Wi-Fi 7 APs in **reduced-feature power mode** (verify exact vendor datasheet — e.g., reduced chains/USB off/disabled 6 GHz radio warnings!).',
      'Precondition & Risk Warning: Enabling 802.11be / 6 GHz features globally on Catalyst 9800 (IOS-XE 17.15/17.18+) triggers radio resets on capable APs and requires WPA3/PMF compliance; verify client OS supplicant compatibility (older Windows/macOS/Android drivers may fail to probe 6 GHz cleanly or crash with MLO enabled).',
      'Deterministic Rollback: Deploy Wi-Fi 7 APs first on a single pilot floor with 6 GHz + MLO isolated to a test SSID/Policy Profile; retain ability to disable 802.11be/MLO per RF/Policy profile without physically swapping APs if client firmware bugs emerge.'
    ],
    cliConfigs: [
      {
        title: 'Python EU 6 GHz Channel Reuse & Switch-Power Budget Estimator (Simulated)',
        platform: 'Python 3.11+ (Simulated Planning Model — Device tested: 0)',
        code: `# ETSI EN 303 687 (5945-6425 MHz = ~480 MHz lower 6 GHz band)
eu_6ghz_mhz = 480
for width in [20, 40, 80, 160, 320]:
    ch_count = eu_6ghz_mhz // width
    print(f"EU 6 GHz @ {width:3d} MHz -> ~{ch_count:2d} non-overlapping channels")

# Compare hidden CapEx for 100-AP office refresh (illustrative unit costs, EUR)
aps = 100
ap_only = aps * 1100
switch_mgig_bt = 4 * 9500      # 4x 48-port mGig PoE++ switches
cabling_ups = aps * 350        # selective Cat6A drops + rack UPS upgrades
print(f"APs only: EUR {ap_only:,} | AP + Switch + Cabling: EUR {ap_only + switch_mgig_bt + cabling_ups:,}")`
      },
      {
        title: 'Catalyst 9800 6 GHz / PoE Derating Audit (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Check AP power negotiation status (Full vs Degraded PoE!) and 6 GHz state
show ap dot11 6ghz summary
show ap config general | include Power Mode|Negotiated|Low Power|802.3at|802.3bt
show wireless profile rf detailed | include 6ghz|dca|chan-width`
      }
    ],
    expected: 'Simulated evidence: EU 6 GHz math reveals why 320 MHz leaves just 1 channel (vs 6×80 MHz or 12×40 MHz); illustrative BoM exposes that mGig/PoE++ switching + cabling often represent 30–50% of total refresh CapEx; C9800 CLI detects degraded PoE radio modes (Device tested: 0).',
    comparisonTable: {
      title: 'Wi-Fi 6 vs Wi-Fi 6E vs Wi-Fi 7 — Executive Decision Table',
      headers: ['Criteria', 'Wi-Fi 6 (5 GHz)', 'Wi-Fi 6E (6 GHz LPI)', 'Wi-Fi 7 (802.11be)'],
      rows: [
        ['Spectrum Added', '2.4 + 5 GHz only', 'Adds clean 6 GHz (EU: 480 MHz LPI)', 'Same spectrum + 320 MHz / Puncturing / MLO'],
        ['EU Realistic Channel Width', '20 / 40 MHz (dense)', '40 / 80 MHz practical', '40 / 80 MHz (320 MHz only isolated labs)'],
        ['Security Requirement', 'WPA2 or WPA3', 'WPA3 + PMF mandatory on 6 GHz', 'WPA3 + PMF mandatory on 6 GHz'],
        ['PoE / Uplink Pressure', 'Usually 802.3at / 1G', 'Often 802.3bt + 2.5/5G mGig', 'Typically 802.3bt + 2.5/5/10G mGig'],
        ['Best Refresh Choice Today', 'Legacy warehouse/IoT budget sites', 'Value pick if Wi-Fi 7 price gap is huge', 'Default for 7–10 yr new greenfield / HQ lifecycle']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executive asks: "We bought 100 Wi-Fi 7 APs, why are users still connecting on 5 GHz at 400 Mbps instead of 6 GHz multi-gig?"',
        causes: ['80% of corporate laptops are still older Wi-Fi 5/6 models lacking 6 GHz radios.', 'Switchports remain 1G 802.3at, throttling AP uplink or powering down radio chains, or SSID lacks mandatory WPA3/PMF.'],
        resolution: ['Measure actual client capability distribution (`802.11ax 6E` / `be` %), verify PoE class negotiated on every switchport, confirm 6 GHz RNR advertisements + WPA3/PMF settings, and re-baseline ROI expectations around client-refresh timeline.']
      },
      {
        symptom: 'A handful of laptops drop unpredictably after enabling Wi-Fi 7 / MLO on the corporate pilot floor',
        causes: ['Early client Wi-Fi 7 NIC driver bugs interacting with MLO link transitions or WPA3/GCMP-256 negotiation.'],
        resolution: ['Disable MLO on the affected Policy/SSID profile (or confine to a canary test SSID), log client NIC driver version + firmware build, and push vendor-validated drivers via MDM before expanding rollout.']
      }
    ],
    interviewQA: [
      {
        q: 'Your CFO asks: "Why spend 40% more on Wi-Fi 7 instead of Wi-Fi 6E when our internet circuit is only 1 Gbps?"',
        a: 'B1-B2: Wi-Fi 7 is not just about faster internet downloads — it gives cleaner air, lower delays for video calls, and lasts longer before we need to replace it again. Senior Detail: Tie ROI to lifecycle & LAN reality rather than WAN speed: (1) APs stay mounted 7–10 years, so buying an older generation risks earlier EoS/software support cutoffs; (2) Wi-Fi 7’s MLO and preamble puncturing target latency consistency and dense-room resilience — not just peak throughput; (3) acknowledge honestly that peak 320 MHz speeds will NOT happen in EU offices (480 MHz LPI = 1 channel only) nor over 1G switches. Trade-off: If a warehouse only runs 5 GHz scanners for 5 more years and budget is tight, Wi-Fi 6/6E may beat Wi-Fi 7 on TCO — tailor per site archetype!',
        difficulty: 'Senior'
      },
      {
        q: 'What hidden infrastructure costs routinely wreck a wireless refresh budget approved only for AP SKUs?',
        a: 'B1-B2: New APs need more electricity and faster switch ports — often you have to upgrade the network switches, UPS batteries, and wall cables too. Senior Detail: Four forgotten line items: (1) mGig (2.5/5G) + PoE++ (802.3bt) access switches and expanded power supplies; (2) IDF rack UPS runtime/cooling when PoE draw jumps per AP; (3) recabling aging Cat5e/long >90 m runs to support mGig reliably; (4) ceiling lift rentals, night-shift labor, asbestos/ceiling-tile permits, and predictive + post-install validation surveys. Surfacing these in Phase 0 protects credibility.',
        difficulty: 'Senior'
      },
      {
        q: 'How does EU 6 GHz LPI regulation (ETSI EN 303 687) change your channel-width design compared to a US campus?',
        a: 'B1-B2: Europe gives us less than half the 6 GHz channels that the US gets, and keeps them strictly indoors at lower power. Senior Detail: US FCC opens 1,200 MHz (5925–7125 MHz) including AFC-enabled Standard Power outdoors; EU ETSI EN 303 687 covers 5945–6425 MHz (~480 MHz) strictly LPI indoors / VLP (no outdoor LPI APs). Thus in EU campuses, 320 MHz leaves just ONE channel — unusable for multi-AP reuse. Even 160 MHz leaves only 3 channels. Standardize EU dense campuses on 40 MHz or 80 MHz (6 channels) depending on AP density and noise, reserving 160 MHz only for isolated low-density labs. Trade-off: Outdoor loading docks in the EU stay on 5 GHz (subject to outdoor rules) until upper-6 GHz regulations evolve.',
        difficulty: 'Principal'
      },
      {
        q: 'Existing 1G PoE+ (802.3at) switches cannot be replaced until next fiscal year. Do you pause the Wi-Fi 7 AP rollout or proceed?',
        a: 'B1-B2: We can deploy the APs now ONLY if the exact vendor datasheet proves they run cleanly on lower power without hurting coverage — otherwise we wait or upgrade switches first. Senior Detail: Check the exact vendor power matrix (e.g., Cisco Catalyst CW917x / Aruba 730 Series) under 802.3at vs single/dual 802.3bt: some APs degrade spatial streams (4×4 -> 2×2), drop USB/IoT radios, or disable 6 GHz completely on 802.3af/at! If 802.3at preserves all needed radios at reduced peak speeds, phase the rollout now and upgrade switches next year; if it disables 6 GHz or degrades reliability, bundle targeted mGig switch swaps for high-density IDFs first.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Build a CFO-Ready 1-Page Wi-Fi 6E vs Wi-Fi 7 EU Refresh Brief',
      objectives: ['Expose true total BoM including mGig/PoE++ switches and survey labor', 'Justify 40/80 MHz EU 6 GHz LPI channel plan'],
      steps: [
        'Run the simulated EU channel-reuse & CapEx script and compute % of budget spent on non-AP infrastructure.',
        'Classify 3 site types (HQ Dense Office, Regional Sales Branch, Steel Warehouse) into Wi-Fi 7 vs Wi-Fi 6E vs Defer.',
        'List 3 preconditions required before toggling 802.11be globally (firmware, WPA3/PMF, client driver pilot).'
      ]
    },
    references: [
      { label: 'ETSI EN 303 687 (6 GHz WAS/RLAN LPI/VLP Standard)', url: REFS.etsi303687 },
      { label: 'Cisco Wi-Fi 7 (802.11be) Enterprise Solutions', url: REFS.wifi7Cisco }
    ]
  });

  // =========================================================================
  // 8. CISCO-TO-ARUBA 2,000-AP MIGRATION DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-cisco-aruba-migration-defense',
    title: 'Defending a 2,000-AP Cisco-to-Aruba Migration: Coexistence, Non-Seamless Roaming & Rollback Triggers',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Defend a phased 2,000-AP Cisco Catalyst 9800 -> HPE Aruba Networking AOS-10/Central migration: explain why cross-vendor seamless 11r/OKC roaming does NOT exist, manage dual-vendor RF/WIPS coexistence, and define hard go/no-go rollback triggers.',
    tags: ['Migration', 'Cisco to Aruba', '2000 AP', 'Coexistence', 'AOS-10', 'Rollback', 'Interview Defense'],
    overview: 'Executives routinely assume you can swap APs "one aisle at a time with zero drop while keeping the same SSID." A Principal architect immediately pushes back with protocol truth: **there is NO cross-vendor seamless L2/L3 roam between Cisco Catalyst 9800 and Aruba AOS-10** (separate PMK caches, tunnel planes, RRM/AirMatch domains, and FT key hierarchies). Clean 2,000-AP migrations isolate **cutover waves by RF boundary (building/floor/firewall zone)**, disable false rogue containment alarms during coexistence, and enforce **objective rollback triggers before 05:00 local shift start**.',
    keyConcepts: [
      { term: 'Zero Cross-Vendor Fast Roaming Reality', detail: 'Even with identical SSID name, VLAN, and RADIUS/ISE server, a client moving between a Cisco AP and an Aruba AP performs a full disconnect/reassociation + fresh EAP/4-way handshake (or L3 IP renewal if anchoring differs). Never split a single continuous open floor or VoIP hallway half-Cisco / half-Aruba if avoidable.' },
      { term: 'RF & WIPS Coexistence Discipline', detail: 'Running old Cisco APs beside new Aruba APs doubles beacons, management overhead, and co-channel interference — and **mutual Rogue Containment (deauth/spoofing) can accidentally knock the new vendor APs offline!** Put both vendors in alert-only/whitelist-friendly mode during transition, and partition non-overlapping channel plans where dual-live staging is unavoidable.' },
      { term: 'Hard Cutover Wave & Switchport Staging', detail: 'Stage Aruba APs, AOS-10/Central groups, VLAN trunks, ISE NAD entries, and DHCP scopes ahead of time. Cut over an entire RF-isolated boundary (whole building, wing, or independent floor) in one night window, power down legacy Cisco APs cleanly so RF stays clean, and leave old cables/tags intact until hypercare closes.' }
    ],
    architectureDetails: [
      'ISE / RADIUS policy parity: Verify vendor-specific attributes (VSAs) differ cleanly — Cisco uses `Cisco-AVPair` / AireOS-C9800 ACL names while Aruba uses `Aruba-User-Role` / Downloadable User Roles (DUR). Build parallel authorization rules matching NAD device groups so legacy Cisco waves remain untouched while migrated Aruba waves receive exact role parity.',
      'Dual-vendor spectrum partitioning: During short overlap windows inside one plant (e.g., Building A = Aruba, Building B = Cisco joined by a corridor), lock Cisco RRM/DCA and Aruba AirMatch onto distinct temporary channel subsets or reduce edge corridor overlap while disabling automated Rogue Containment (`auto-contain` OFF!) against corporate SSIDs/BSSIDs.',
      'Precondition & Risk Warning: NEVER swap both core switches/firewalls AND wireless vendor in the exact same maintenance night across a critical factory. Keep L2/L3 VLANs, DHCP, DNS, and firewall policies constant during the AP cutover so any regression isolates directly to WLAN migration.',
      'Deterministic Rollback: Define quantitative abort criteria BEFORE the night window starts (e.g., auth failure >2%, scanner ERP timeout >3x baseline, DHCP lease failure >1%, or critical line stoppage unresolved by T-60 min before morning shift). Keep old Cisco APs labeled, mapped to port IDs, and pre-staged on C9800 tags for rapid physical/PoE cutback.'
    ],
    cliConfigs: [
      {
        title: 'Pre-Cutover Multi-Site Readiness Check (Python Audit — Simulated)',
        platform: 'Python 3.11+ (Simulated Migration Gate — Device tested: 0)',
        code: `wave_gates = {
    "ise_nad_registered": True,
    "aruba_dur_parity_verified": True,
    "rogue_auto_contain_disabled": True,
    "vlan_trunk_and_dhcp_verified": True,
    "cisco_rollback_port_map_saved": True,
    "pilot_scanner_walk_passed": False,  # intentionally failing gate example
}
blocked = [k for k, ok in wave_gates.items() if not ok]
print("WAVE_STATUS:", "GO" if not blocked else f"NO-GO (blocked by: {blocked})")`
      },
      {
        title: 'Legacy Cisco C9800 Wave Containment & Rollback Snapshot (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Before wave cutover: export exact AP-to-tag/switchport baseline & confirm auto-contain OFF
show ap tag summary | include AP-PLANT04
show ap cdp neighbors | include AP-PLANT04
show wireless wps rogue auto-contain
! Rollback validation checks if old Cisco APs are re-powered on same switchports:
show ap summary | include AP-PLANT04
show wireless client summary`
      }
    ],
    expected: 'Simulated evidence: Migration gate script blocks cutover (`NO-GO`) automatically if `pilot_scanner_walk_passed` is false; C9800 snapshot preserves AP-to-tag/CDP mappings and confirms rogue auto-containment is disabled prior to dual-vendor coexistence (Device tested: 0).',
    comparisonTable: {
      title: 'Cisco-to-Aruba Cutover Strategy Comparison (2,000 APs)',
      headers: ['Strategy', 'Cross-Vendor Roam', 'RF / WIPS Risk', 'Principal Verdict'],
      rows: [
        ['1-for-1 AP Swap Inside Live Hallway', 'Broken (full re-auth drop)', 'High (dual CCI + rogue triggers)', 'Reject except isolated emergency labs'],
        ['Parallel Dual-Live Same Ceiling', 'Broken (clients ping-pong vendors)', 'Very High (double beacons + power battles)', 'Reject unless temporary hidden test SSID only'],
        ['RF-Isolated Floor/Building Cutover', 'Contained to stairwell/doorway', 'Low (clean single-vendor zone)', 'Recommended standard for 2,000 APs'],
        ['Big-Bang Global 2,000-AP Night', 'None (all swapped)', 'Low coexistence, extreme blast radius', 'Reject — unrecoverable rollback risk']
      ]
    },
    troubleshooting: [
      {
        symptom: 'During Pilot Building A cutover, brand-new Aruba APs periodically kick clients off with spoofed deauthentication frames',
        causes: ['Adjacent Building B Cisco WLC still has aggressive Rogue Auto-Containment enabled and flags the new Aruba BSSIDs broadcasting the corporate SSID as "evil twins".'],
        resolution: ['Immediately verify rogue classification and disable auto-containment (or add new vendor BSSIDs/OUIs/SSID exception policy) on legacy Cisco WLCs BEFORE mounting wave APs; check regulatory legality of active containment in your country!']
      },
      {
        symptom: 'Corporate laptops connect fine to migrated Aruba APs, but land in the Guest VLAN or lose access to internal ERP servers',
        causes: ['ISE authorization profile still returns `Cisco-AVPair` / Airespace ACL names instead of `Aruba-User-Role` / DUR, hitting a fallback/default role.'],
        resolution: ['Inspect ISE Live Logs for exact NAD profile match + RADIUS Access-Accept attributes returned to the Aruba AP/Gateway; fix NAD group scoping and confirm Aruba role/ACL syntax matches legacy policy intent.']
      }
    ],
    interviewQA: [
      {
        q: 'The program sponsor says: "Replace half the Cisco APs in Building 1 this weekend and keep the same SSID — users should roam seamlessly between Cisco and Aruba." How do you respond?',
        a: 'B1-B2: I have to be honest upfront: two different wireless vendors cannot hand off a live phone call or scanner session seamlessly, even with the exact same Wi-Fi name. Senior Detail: Seamless fast roaming requires shared PMK/FT key hierarchies, synchronized neighbor lists, and a unified control/tunnel domain — none of which exist between Catalyst 9800 and Aruba AOS-10. Clients moving across a vendor seam perform a full disconnect/re-auth (and potentially drop active VoIP/ERP sessions). Two vendors side-by-side also double beacon overhead and risk triggering rogue AP containment. Instead, cut over an **RF-isolated boundary** (entire floor/building) per wave and power down legacy APs immediately after verification. Trade-off: Whole-building nights need slightly more cabling/technician surge staffing, but avoid weeks of blaming "mystery roaming drops."',
        difficulty: 'Senior'
      },
      {
        q: 'What exact technical parity items must pass in Cisco ISE BEFORE you migrate Wave 1 of 50 sites from Cisco to Aruba?',
        a: 'B1-B2: Both old Cisco and new Aruba gear must give users the exact same access rights and VLANs automatically — otherwise people connect and hit a blank wall. Senior Detail: Audit five parity layers: (1) NAD device profile & RADIUS shared secrets per Aruba Gateway/AP subnet; (2) authorization attribute translation (`Airespace-ACL`/`Cisco-AVPair` -> `Aruba-User-Role`/DUR/VLAN); (3) CoA (Change of Authorization) port/behavior validation (UDP 3799); (4) accounting & interim updates powering posture/licensing visibility; and (5) guest CWA/redirect ACL compatibility. Validate all 5 in a non-production wave using exact production device types (laptop, VoIP phone, warehouse scanner).',
        difficulty: 'Senior'
      },
      {
        q: 'Design your Go/No-Go rollback criteria for a 120-AP factory migration running Saturday 22:00 to Sunday 05:00 ahead of a 06:00 Monday shift.',
        a: 'B1-B2: We set strict pass/fail numbers and a hard alarm clock before we touch a single ceiling — if we are not green by 03:30, we switch back so the morning shift starts on time. Senior Detail: Quantitative gates: >=99% APs Online + proper RF channel/power; 802.1X auth success >=98% across laptop + scanner + VoIP; zero unapproved VLAN/role fallbacks; validated floor walk test showing clean ERP/WMS transactions across every aisle + dock. Hard **point-of-no-return / rollback trigger**: T-2.5 h before shift start (or active blocking bug with no ETA in 30 min) triggers reversing PoE/patching back to labeled Cisco APs preserved on the original C9800 tags. Trade-off: Carrying spare old-vendor APs/mounting brackets during the night adds logistics overhead, but saves millions in lost production.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you manage stakeholder expectations over a 12-month, 2,000-AP migration when ops teams complain about learning two tools at once?',
        a: 'B1-B2: Give the support desk one clear map showing which buildings are on which system, run short hands-on cheat sheets, and retire the old system as quickly as safely possible. Senior Detail: Dual-vendor operational fatigue peaks around month 4–8 (50/50 split). Mitigate via: (1) a live single-source Site Status tracker (CMDB/NetBox tag per building: `Legacy-Cisco`, `Migrating`, `Live-Aruba`); (2) standardized side-by-side L1 triage runbook translating top 10 C9800 commands into Aruba Central/AOS-10 equivalents; (3) unified monitoring alerts routed to the same ITSM queue with vendor tags; and (4) disciplined hypercare exit (e.g., 14 days post-wave -> decommission old Cisco APs and reclaim C9800 licenses to fund next waves).',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Author a Wave-1 Cisco-to-Aruba Cutover & Rollback Runbook',
      objectives: ['Separate vendor-specific ISE attributes cleanly without disturbing legacy waves', 'Enforce quantitative Go/No-Go rollback deadlines'],
      steps: [
        'Run the simulated Python migration gate script and toggle each gate to verify NO-GO blocking behavior.',
        'Document a 3-column mapping table: `C9800 Concept` -> `Aruba AOS-10/Central Equivalent` -> `Migration Risk`.',
        'Write a 60-second executive explanation of why "one aisle Cisco, one aisle Aruba" fails.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking Validated Solution Guide — Campus Design', url: REFS.arubaVsg },
      { label: 'HPE Aruba Networking AOS 10 TechDocs', url: REFS.arubaAos10 },
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp }
    ]
  });

  // =========================================================================
  // 9. INCIDENT COMMANDER FOR P1 FACTORY WLAN OUTAGE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-incident-commander-p1-wlan',
    title: 'Incident Commander Playbook: Leading a P1 Factory Wi-Fi Outage Bridge & Executive Comms',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Demonstrate calm P1 Incident Command (roles separation, 15-min stakeholder cadences, rollback vs fix-forward judgment, zero blame, and actionable blameless post-incident reviews aligned with NIST SP 800-61 Rev. 3).',
    tags: ['Incident Command', 'P1 Outage', 'Stakeholder Comms', 'Rollback', 'PIR', 'Leadership'],
    overview: 'At Principal level, being the smartest engineer typing CLI commands on a P1 bridge can actually **slow recovery** if nobody controls the room. When a factory stops shipping because 300 scanners lost connectivity, the Incident Commander (IC) separates **command & communications** from **hands-on keyboard troubleshooting**, establishes **15–30 minute executive updates**, prevents chaotic competing changes, and makes the crisp **rollback vs fix-forward call** backed by business impact and recovery ETA.',
    keyConcepts: [
      { term: 'IC vs Technical Lead vs Scribe Separation', detail: 'One person CANNOT simultaneously run CLI captures, answer the VP of Supply Chain, keep timeline notes, and approve config rollbacks. Assign IC (owns decisions/cadence), Tech Lead(s) (execute isolated tracks), and Scribe (logs exact UTC timestamps, actions, and hypotheses).' },
      { term: 'Rollback vs Fix-Forward Decision Rule', detail: 'If a recent change coincides with outage onset AND rolling back is safe/faster than diagnosing root cause, **roll back immediately to restore production** — investigate root cause afterward in lab. Fix-forward only when rollback is impossible (e.g., irreversible DB schema upgrade) or carries greater risk.' },
      { term: 'Blameless Post-Incident Review (PIR)', detail: 'Aligned with NIST SP 800-61 Rev. 3 continuous improvement: focus on systemic gaps (missing canary, missing alert, missing rollback gate) rather than blaming the engineer who ran the change — assign owners, deadlines, and verifiable preventative controls.' }
    ],
    architectureDetails: [
      'Communications discipline: Speak in business terms to executives (impacted plant/lines, % affected, workaround status, next update timestamp — NEVER unverified root-cause guesses!). Send updates every 15–20 minutes on P1 even if status is "still isolating; next update at 14:30 UTC."',
      'Parallel safe workarounds: While restoring corporate WLAN, immediately check if plant operations can safely run temporary wired docking stations, cellular backup hotspots for shipping PCs, or manual paper/offline batch scanning per BCP (Business Continuity Plan).',
      'Precondition & Risk Warning: Never push an untested speculative patch or global controller reboot while a P1 bridge is panicking just to "try something." Require peer review (four-eyes check) + stated rollback step for EVERY production change made during an incident.',
      'Deterministic Rollback: Keep an exact change log in UTC showing every command executed during the bridge so failed mitigations can be undone cleanly in reverse order without leaving mystery config drift after recovery.'
    ],
    cliConfigs: [
      {
        title: 'Simulated P1 Bridge Executive Update Template (Markdown / Chat)',
        platform: 'Operational Incident Comms Template (Simulated — Device tested: 0)',
        code: `[P1 UPDATE #2 | 10:15 UTC | Severity: P1 | Plant: DE-PLANT-04]
Impact: ~280 warehouse scanners offline in Building 2; outbound shipping paused.
        Office wired LAN and ERP core remain UP.
Current State: Isolated to post-change AAA/RADIUS timeouts on ISE-GRP-EU.
Action Underway: Four-eyes verified rollback of 09:40 UTC policy edit (ETA: 10 min).
Workaround: Loading dock PCs switched to wired backup ports for manual dispatch.
Next Update: 10:30 UTC (or sooner upon restoration).
IC: [Name] | Tech Lead: [Name] | Scribe: [Name]`
      },
      {
        title: 'Simulated Post-Change Correlation & Timeline Logger (Python)',
        platform: 'Python 3.11+ (Simulated PIR Timeline Formatter — Device tested: 0)',
        code: `events = [
    ("09:40 UTC", "CHANGE", "Shared Policy Profile PP-WH-PROD edited (no canary)"),
    ("09:43 UTC", "ALERT",  "Auth failure rate jumped 0.2% -> 78% at DE-PLANT-04"),
    ("09:48 UTC", "IC",     "P1 declared; Tech Lead + Scribe assigned; rollback chosen"),
    ("09:57 UTC", "RECOVER","Pre-change profile restored; auth failure dropped to 0.3%"),
]
for ts, kind, msg in events:
    print(f"[{ts}] {kind:7s} | {msg}")`
      }
    ],
    expected: 'Simulated evidence: Structured P1 update eliminates speculation while delivering clear impact, ETA, and workaround; UTC timeline logger gives PIR reviewers an objective, blameless reconstruction of MTTD (3 min), decision latency (5 min), and MTTR (17 min).',
    comparisonTable: {
      title: 'Chaotic P1 Bridge vs Principal Incident Command',
      headers: ['Moment', 'Anti-Pattern Bridge', 'Principal IC Bridge'],
      rows: [
        ['First 3 minutes', '15 people yelling guesses, everyone SSHs in', 'Assign IC/Tech Lead/Scribe; lock read-only snapshot'],
        ['Exec asks "What broke?"', '"Probably a bad AP or DNS or firewall bug"', '"Root cause not yet confirmed; isolating Auth vs DHCP; next update +15 m"'],
        ['Recent change suspected', 'Keep debugging forward for 90 min to be sure', 'Rollback known recent change immediately (four-eyes), study root cause later'],
        ['After recovery', 'Ticket closed: "user error fixed"', 'Blameless PIR with systemic fix (canary tag, alert, pre-change gate)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two senior engineers on the P1 bridge simultaneously try conflicting changes on Active C9800 and ISE',
        causes: ['Missing single Incident Commander / change lock on the bridge.'],
        resolution: ['IC immediately calls a 60-second pause ("hands off keyboard"), declares single approved change operator, records current state in Scribe log, and resumes with four-eyes verification before executing the next single action.']
      },
      {
        symptom: 'Executive insists on keeping the technical team interrupting troubleshooting every 3 minutes for live ETA guesses',
        causes: ['No dedicated stakeholder communications channel or promised update cadence.'],
        resolution: ['Establish a separate exec-update channel (or dedicated Comms Lead), commit firmly to updates every 15 minutes (never silent!), and explain calmly that constant interruptions double recovery time.']
      }
    ],
    interviewQA: [
      {
        q: 'Tell me about how you run a P1 factory Wi-Fi outage bridge when 300 scanners are stopped and executives are panicking.',
        a: 'B1-B2: I stay calm, pick one person to lead decisions, one to type fixes, and one to take notes — then I keep managers updated every 15 minutes so engineers can focus. Senior Detail: First 3 minutes: confirm blast radius, declare IC / Tech Lead / Scribe roles, freeze unrelated changes, and open a parallel BCP check with plant ops (wired backup PCs/manual process). Next: correlate recent changes within the last 24 h; if linked, run four-eyes verified rollback before deep-dive forensics. Manage exec anxiety with crisp, factual, timestamped updates stating Impact, Current Action, Workaround, and Next Update time — zero blaming or guessing. Trade-off: Pulling yourself off keyboard as IC feels unnatural for hands-on engineers, but multiplies overall bridge recovery speed.',
        difficulty: 'Senior'
      },
      {
        q: 'When do you decide to roll back immediately vs fix forward during a live P1 wireless incident?',
        a: 'B1-B2: If a recent change broke it and going back is fast and safe, go back right away to get the factory running again. Senior Detail: Decision matrix compares (a) Rollback time + confidence vs (b) Fix-forward ETA + blast radius. Roll back when recent change correlation is high, previous known-good snapshot exists, and state is reversible (e.g., WLAN policy edit, RADIUS rule, RRM profile). Fix forward ONLY when rollback is impossible (e.g., destructive database migration, expired CA cert that cannot be un-expired) or when rollback causes equal/worse downtime (e.g., forcing 2,000 APs to re-flash mid-shift vs changing one broken firewall port). Always capture minimal forensic logs first if doing so takes <2 minutes.',
        difficulty: 'Senior'
      },
      {
        q: 'An engineer accidentally pushed an unreviewed change that caused a 40-minute P1 outage. How do you handle the post-incident review?',
        a: 'B1-B2: I do not punish the engineer in front of everyone — I ask what allowed one mistake to break the whole factory, and fix that safety gap. Senior Detail: A blameless PIR (consistent with NIST SP 800-61 Rev. 3) recognizes that engineers operate inside systems. Ask "Why did our process allow a direct edit to a shared production Policy Profile without peer review, canary tag, or automated rollback?" Produce concrete tracked actions: (1) RBAC/change-approval guardrails, (2) canary site-tag requirement, (3) synthetic auth-probe alerting reducing MTTD, and (4) documented rollback test. Blaming people simply teaches staff to hide mistakes next time, lengthening MTTR.',
        difficulty: 'Principal'
      },
      {
        q: 'What metric distinguishes a mature wireless ops team’s incident response from a reactive firefighting team?',
        a: 'B1-B2: Good teams catch problems before users call, recover faster, and make sure the exact same problem never happens twice. Senior Detail: Track four concrete KPIs over time rather than single anecdotes: (1) **MTTD** (caught by synthetic EAP/DHCP probes vs helpdesk calls), (2) **MTTR** (time to safe restoration, separating rollback vs root-cause time), (3) **Change Failure Rate** (% of WLAN changes causing P1/P2 rollbacks), and (4) **Repeat Incident Ratio** (proof that PIR action items actually ship and eliminate classes of outages). Caveat: Beware gaming metrics (e.g., splitting P1s into P2s or hiding failed changes) — audit alert fidelity quarterly.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Tabletop P1 Factory WLAN Outage Simulation (15-Min Drill)',
      objectives: ['Practice role separation (IC vs Tech Lead vs Scribe)', 'Draft 3 consecutive executive updates without root-cause speculation'],
      steps: [
        'Run the simulated timeline formatter and calculate MTTD, time-to-decision, and MTTR from the example timestamps.',
        'Draft Update #1 (initial triage, unknown cause), Update #2 (rollback underway), and Update #3 (restored + hypercare monitoring).',
        'Write 3 systemic blameless PIR action items with explicit owner role, target date, and verification proof.'
      ]
    },
    references: [
      { label: 'NIST SP 800-61 Rev. 3 Incident Response Profile', url: REFS.nistIr },
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp }
    ]
  });

  // =========================================================================
  // 10. VENDOR & CONTRACTOR AUDIT DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-vendor-contractor-audit',
    title: 'Auditing External Wireless Integrators: Challenging Flawed Surveys, BoM Inflation & Acceptance Tests',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Catch classic integrator shortcuts (wrong wall attenuation, fake "validation" heatmaps, bloated AP counts / unnecessary licensing tiers, missing acceptance tests) using contractual technical gates before signing off invoices.',
    tags: ['Vendor Management', 'Audit', 'BoM', 'Ekahau', 'Acceptance Testing', 'RFP', 'Leadership'],
    overview: 'External wireless integrators get paid per AP sold, per cable drop pulled, and per license SKU — creating a structural incentive toward **oversized BoMs**, **generic copy-paste predictive surveys**, and **vague "site looks green" acceptance reports**. Principal architects protect company capital and operations by auditing raw `.esx`/survey files (not PDFs!), challenging antenna/power/offset assumptions, and locking **objective, measurable acceptance test criteria into the SOW BEFORE PO signature**.',
    keyConcepts: [
      { term: 'PDF Screenshot vs Raw Survey Project Audit', detail: 'Never sign off a design from cropped green PDF images. Request the native project file (e.g., Ekahau `.esx` / Hamina project) to inspect: floorplan scale calibration, exact wall dB values, ceiling height/mounting elevation, assumed AP Tx power (watch for illegal or maxed-out Tx!), client offset, and whether measurements were actually walked or interpolated.' },
      { term: 'Spotting BoM Inflation & Wrong-Tier SKUs', detail: 'Watch for top-tier flagship APs placed inside quiet breakrooms/closets, unneeded 5-year premier security licenses already covered elsewhere, excessive spare percentages, or selling omni APs + external antennas separately when an integrated model fits better.' },
      { term: 'Objective Acceptance Test Plan (ATP)', detail: 'Define pass/fail exit gates contractually: post-install **active + passive** walk survey (stating exact client adapter, floor load state, Tx power cap, channel width), roaming/VoIP walk proof, PoE class check, labeled cable Fluke certification, photo-documented mounting heights/azimuths, and complete as-built AP MAC/serial/switchport handover.' }
    ],
    architectureDetails: [
      'Classic integrator survey cheats to check immediately: (1) Cranked-up AP Tx power hiding AP gaps (breaks asymmetric uplink!); (2) Single floorplan scale wrong by 20% (turns a 100 m hall into 80 m, massively distorting FSPL); (3) Missing secondary coverage / SNR assumptions or measuring "coverage at 500 mW" rather than matching handheld client capability; (4) Painting concrete/fire-rated walls as thin drywall.',
      'Holdback payment milestone leverage: Structure commercial contracts with 20–30% retention tied strictly to passing the documented ATP + handing over raw `.esx` as-builts + Fluke cable tests + controller/ISE baseline backups. Once the final invoice is paid, contractor remediation priority drops near zero.',
      'Precondition & Risk Warning: Never allow an integrator to walk away claiming "pass" using an uncalibrated USB dongle or laptop held straight upright in an empty weekend warehouse when your real devices are Android scanners operated inside steel racks during peak shifts.',
      'Deterministic Rollback: Keep vendor SOW addenda clear on defect remediation SLA (e.g., mis-aimed directional patches, wrong Cat6A termination, or missing mounting guardrails corrected at contractor expense prior to Final Acceptance Certificate).'
    ],
    cliConfigs: [
      {
        title: 'Python Integrator BoM & Survey Assumption Sanity Checker (Simulated)',
        platform: 'Python 3.11+ (Simulated Audit Script — Device tested: 0)',
        code: `survey_audit = {
    "native_project_file_received": True,
    "floorplan_scale_verified_laser": False,
    "ap_tx_power_matches_client_cap": False,
    "wall_attenuation_measured_not_default": True,
    "fluke_cert_and_port_map_included": True,
}
red_flags = [k for k, ok in survey_audit.items() if not ok]
print("INTEGRATOR_AUDIT:", "PASS" if not red_flags else f"HOLD_INVOICE -> {red_flags}")`
      },
      {
        title: 'As-Built Handover Verification Checklist (Switch & WLC — Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Audit Commands (Simulated — Device tested: 0)',
        code: `! Spot-check that contractor installed & labeled exact AP models / PoE / CDP links
show ap summary | include AP-SITE07
show ap cdp neighbors | include AP-SITE07
show ap config general | include Serial|MAC|Model|Antenna|Gain|Power
! Verify NO leftover default passwords or rogue temporary local PSK SSIDs!`
      }
    ],
    expected: 'Simulated evidence: Audit script flags unverified scale and overpowered AP assumptions (`HOLD_INVOICE`) before accepting design; as-built CLI cross-checks physical serials, CDP switchports, antenna gain settings, and security hygiene (Device tested: 0).',
    comparisonTable: {
      title: 'Common External Integrator Shortcuts vs Audit Defense',
      headers: ['Shortcut Seen in Bids', 'Why It Hurts You', 'Mandatory Audit Counter'],
      rows: [
        ['PDF-only "all green" heatmap', 'Hides maxed Tx power, bad scale, unmeasured walls', 'Require native project file + laser-verified 2-point scale check'],
        ['Identical flagship AP SKU everywhere', 'Inflates CapEx & PoE++ switch spend unnecessarily', 'Tier AP models by zone archetype (High-density vs Standard vs Utility)'],
        ['"Post-install check: pings worked"', 'Zero proof of SNR, CCI, roaming, or throughput under load', 'Contractual ATP with active/passive walk + target scanner model'],
        ['Missing port map / Fluke certs', 'Ops cannot locate APs or isolate CRC/PoE faults later', 'Tie 25% final invoice milestone to complete as-built handover pack']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Integrator delivers a brand-new warehouse showing green heatmaps at 23 dBm Tx power, yet scanners struggle immediately after go-live',
        causes: ['Survey modeled unrealistic high AP Tx power with zero link-symmetry check against 12 dBm handheld scanners, hiding ~10–15 missing APs or wrong antenna choices.'],
        resolution: ['Pull native survey project, re-run predictive view locked to balanced client-aligned Tx power (e.g., 11–14 dBm assumed), document exact shortfall vs SOW SLA, and negotiate remediation at contractor cost before final acceptance.']
      },
      {
        symptom: 'Contractor insists 100% of Cat6A drops pass, yet 8 APs negotiate 100 Mbps or drop PoE under load',
        causes: ['Spot-check skipped actual cable certification (continuity-only tester used instead of Fluke DSX-level certification) or patch cords damaged above drop ceiling.'],
        resolution: ['Demand per-drop PDF Fluke certification reports matched by printed jack ID, inspect switchport CRC/PoE logs, and require re-termination of failing drops prior to invoice release.']
      }
    ],
    interviewQA: [
      {
        q: 'An external integrator sends you a 30-page PDF design full of bright green heatmaps. What are the first 5 things you audit before approving the PO?',
        a: 'B1-B2: I never trust pretty green pictures alone — I ask for the raw design file and check if the measurements, power levels, and building sizes are actually honest. Senior Detail: (1) Native project file (`.esx`/etc.) instead of flattened PDF; (2) floorplan scale calibrated against a real laser/architectural dimension; (3) AP Tx power settings (reject maxed-out Tx hiding sparse APs!) and assumed client offset/antenna gain; (4) wall material types and dB loss values (fire doors, concrete, low-E glass, loaded steel racks); (5) exact regulatory domain & channel plan (e.g., EU ETSI 6 GHz LPI — no US-only 1,200 MHz or illegal outdoor LPI!).',
        difficulty: 'Senior'
      },
      {
        q: 'How do you spot and challenge BoM inflation on a €400k global wireless RFP without poisoning the vendor relationship?',
        a: 'B1-B2: I ask them to explain why every single expensive box or license is needed per room type, using fair neutral numbers instead of attacking them. Senior Detail: Normalize competing bids into a common BoM matrix: AP count per zone archetype, SKU tier justification (don’t pay flagship 4×4 Tri-Band prices for a 2-person storage closet!), licensing term & duplicate security features (e.g., overlapping WIPS/analytics SKUs), lift/cabling day rates, and survey deliverables. Ask constructive clarifying questions ("Show the concurrent-client assumption driving 40 flagship APs in Warehouse B") — transparent unit-cost benchmarking lowers bids 15–30% while keeping strong partners engaged.',
        difficulty: 'Senior'
      },
      {
        q: 'What non-negotiable Acceptance Test Plan (ATP) clauses belong in every enterprise wireless installation SOW?',
        a: 'B1-B2: Spell out the exact pass/fail tests and keep part of the payment until every test and document is delivered completely. Senior Detail: Five mandatory SOW clauses: (1) Post-install passive + active validation survey in loaded/representative state using agreed client adapter profile; (2) Roaming + application transaction walk test with production scanners/VoIP devices; (3) Physical workmanship proof (mounting height/tilt/guard photos, label match, certified cabling report); (4) Security/config hygiene (zero leftover installer accounts/default PSKs, accurate external antenna gain configured); (5) Native `.esx` as-built + switchport/MAC/serial inventory tied to 20–30% final payment holdback.',
        difficulty: 'Principal'
      },
      {
        q: 'A contractor blames "weird building interference" after missing SLA on a completed project and submits a €25,000 change order for extra APs. How do you evaluate who pays?',
        a: 'B1-B2: Check what was actually promised in the contract, what changed physically in the building, and whether their own pre-survey missed something obvious. Senior Detail: Compare three artifacts objectively: (1) Pre-design APoS/spectrum baseline (did they perform one or skip it to win the bid?); (2) Physical delta (did the business add a brand-new steel mezzanine or RF machinery after design sign-off?); (3) Design assumption defects (wrong scale, wrong wall dB, cranked Tx power). Business scope changes warrant a fair change order; integrator engineering omissions discovered via audit should be remediated under original SOW warranty.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Red-Team a Mock Integrator Survey & BoM Submission',
      objectives: ['Detect 5 hidden survey/BoM traps quickly', 'Draft contractual ATP acceptance language tied to milestone billing'],
      steps: [
        'Run the simulated Python audit script and expand it with 3 site-specific EU/warehouse gates (e.g., `eu_6ghz_lpi_only`, `loaded_rack_check`, `cold_room_enclosure_rated`).',
        'Write a crisp 1-paragraph vendor feedback note challenging a PDF-only green heatmap diplomatically.',
        'List the exact 6 artifacts required in an As-Built Handover Pack before approving final invoice.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'ETSI EN 303 687 (6 GHz WAS/RLAN LPI/VLP Standard)', url: REFS.etsi303687 }
    ]
  });

  // =========================================================================
  // 11. DESIGN AUTHORITY & WIRELESS ADR REVIEW
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-design-authority-adr-review',
    title: 'Design Authority Leadership: Writing Crisp Wireless Architecture Decision Records (ADRs)',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Structure concise, defensible 1–2 page Wireless ADRs capturing Context, Decision Drivers, Options Evaluated, Explicit Trade-Offs, Preconditions/Rollback, Security/Regulatory Impact, and Expiry/Review Triggers.',
    tags: ['ADR', 'Design Authority', 'Architecture', 'Trade-Offs', 'Governance', 'Principal'],
    overview: 'Junior engineers write 60-page copy-paste HLDs nobody reads; Principal architects write sharp **1–2 page Architecture Decision Records (ADRs)** that make irreversible decisions traceable, expose rejected alternatives honestly, and prevent the same religious debate ("FlexConnect vs Local", "EAP-TLS vs TEAP", "Cisco vs Aruba") from restarting every 6 months. Good ADRs explicitly record **what we gave up** and **what conditions would force us to revisit the decision**.',
    keyConcepts: [
      { term: 'Anatomy of a Defensible ADR', detail: 'Every ADR fits 1–2 pages: (1) Title + Status (`Proposed` / `Accepted` / `Superseded`) + Date; (2) Context & Constraints; (3) Drivers (SLA, budget, regulatory, ops skill); (4) Options Considered (min 3 incl. Do Nothing); (5) Decision + Explicit Trade-Offs/Risks; (6) Verification & Revisit Trigger.' },
      { term: 'Exceptions Require Expiration Dates', detail: 'Temporary compromises (e.g., keeping a legacy non-PMF scanner SSID on 5 GHz, or deferring mGig switches in Plant 3) MUST carry an owner, compensating control, and mandatory expiry/review date — otherwise "temporary" becomes permanent technical debt.' },
      { term: 'Decision vs Implementation Separation', detail: 'An ADR records *why* we chose FlexConnect Local Switching for remote manufacturing sites — NOT every single CLI line. Detailed IOS-XE/AOS-10 templates live in versioned Git repos/LLDs referenced by link, keeping ADRs readable for executives and auditors alike.' }
    ],
    architectureDetails: [
      'Explicitly capture rejected alternatives: Writing down why "Option A: Central Local Mode" and "Option C: Cloud-managed SMB APs" lost (e.g., WAN RTT/outage shutdown risk vs missing ISE/enterprise scale) stops new hires from reopening settled debates without new facts.',
      'Cross-domain Design Authority sign-off: Circulate wireless ADRs across Security (WPA3/PMF/guest DMZ/WIPS), Facilities/OT (cold-room mounts/AGV fail-safe), Network Core (mGig/PoE/VLANs/DHCP), and Ops (monitoring/runbooks) BEFORE procurement locks CapEx.',
      'Precondition & Risk Warning: Never mark an ADR `Accepted` without explicit operational readiness proof (pilot test result, rollback path, and support-team skill gap plan). Rubber-stamped theoretical ADRs collapse on first real deployment.',
      'Deterministic Rollback: Store ADRs in Git alongside network templates; when assumptions change (e.g., EU opens upper 6 GHz or scanner fleet retires), mark the old ADR `Superseded by ADR-XXXX` instead of overwriting history — preserving audit clarity.'
    ],
    cliConfigs: [
      {
        title: 'Example Wireless ADR Markdown Template (Simulated Artifact)',
        platform: 'Git-Versioned Docs-as-Code (Simulated ADR — Device tested: 0)',
        code: `# ADR-014: Wireless Switching Mode for Remote Manufacturing Sites
Status: Accepted | Date: 2026-12-19 | Review Trigger: WAN SLA redesign or 2028 refresh
Owner: Principal Network Architect | Reviewers: SecOps, Plant OT, NetOps

## Context & Constraints
40 EU plants (30-150 APs each) rely on dual broadband/MPLS links (25-60 ms RTT to HQ).
WMS scanners and ERP printing must survive transient WAN loss without halting shipping.

## Options Evaluated
1. Central Local Mode (Rejected): WAN outage halts local WLAN; hairpin adds latency.
2. FlexConnect Local Switching (Accepted): Local traffic survives WAN cuts (Standalone);
   requires trunked access ports, Flex ACLs, and per-site VLAN hygiene.
3. Do Nothing / Autonomous APs (Rejected): Zero centralized telemetry or policy consistency.

## Trade-Offs & Compensating Controls
- Con: Higher switchport trunk complexity + config drift risk.
- Mitigation: Automated Python trunk/VLAN drift check + template standardization.

## Rollback / Revisit Trigger
Revisit if a site gets redundant sub-5 ms dark fiber to dual campus cores OR if guest DMZ
policy forbids local VLAN breakout (guest traffic stays anchored/centralized).`
      },
      {
        title: 'Python ADR Governance Metadata Validator (Simulated)',
        platform: 'Python 3.11+ (Simulated CI Lint Check — Device tested: 0)',
        code: `REQUIRED_SECTIONS = ["Status:", "Context", "Options Evaluated", "Trade-Offs", "Rollback", "Review Trigger"]
sample_adr = "Status: Accepted\\nContext\\nOptions Evaluated\\nTrade-Offs\\nRollback\\nReview Trigger"
missing = [s for s in REQUIRED_SECTIONS if s not in sample_adr]
print("ADR_LINT:", "PASS" if not missing else f"FAIL missing={missing}")`
      }
    ],
    expected: 'Simulated evidence: ADR template captures context, 3 options, explicit negatives, compensating controls, and revisit triggers in <1 page; CI lint script verifies required governance sections before Design Authority review (Device tested: 0).',
    comparisonTable: {
      title: '60-Page HLD Dump vs Crisp Principal Wireless ADR',
      headers: ['Attribute', 'Bloated Vendor HLD', 'Principal 1-2 Page ADR'],
      rows: [
        ['Readability', 'Executives skim past boilerplate marketing', 'Reviewed completely in 5 minutes before CAB'],
        ['Trade-offs', 'Hides cons; pretends chosen vendor is flawless', 'Explicitly lists downsides & compensating controls'],
        ['Traceability', 'Overwritten word docs (`final_v7_NEW.docx`)', 'Immutable Git history (`Superseded by ADR-XXXX`)'],
        ['Exception control', 'Buried footnote forgotten forever', 'Hard expiry date + owner + retirement trigger']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A newly hired manager asks to reverse your approved wireless architecture 4 months after sign-off with zero new technical evidence',
        causes: ['Original decision lived only in email threads/verbal meetings without a written ADR capturing why alternatives failed.'],
        resolution: ['Share the accepted ADR calmly; ask which specific constraint, cost, or assumption has changed since approval — welcome a new ADR *if and only if* new facts invalidate the old drivers.']
      },
      {
        symptom: 'Design Authority reviews stall for weeks because Security, Ops, and Finance argue over unrelated details in one meeting',
        causes: ['ADR mixes strategy decision with low-level CLI syntax or lacks pre-circulated written options + clear approval owner.'],
        resolution: ['Circulate the 1-page ADR 48 h in advance for async comments, separate "Decision" from "Implementation LLD," name a single tie-breaking decision owner (DACI/RACI), and time-box reviews to 30 minutes.']
      }
    ],
    interviewQA: [
      {
        q: 'Why do you write 1-page Architecture Decision Records (ADRs) instead of traditional 80-page HLDs?',
        a: 'B1-B2: Nobody reads an 80-page document carefully, so bad decisions slip through. A 1-page decision record shows the choice, the options we rejected, and the risks clearly so everyone agrees. Senior Detail: Traditional HLDs bury critical choices inside generic textbook diagrams copied from vendor templates. ADRs isolate ONE consequential decision (e.g., FlexConnect vs Local, EAP-TLS vs TEAP, EU 40 vs 80 MHz 6 GHz) with context, 3 options, explicit downsides, compensating controls, and revisit triggers — stored in Git so future teams understand *why* things are built that way rather than guessing. Trade-off: You still need separate LLDs, wiring maps, and runbooks for execution — ADRs complement rather than replace engineering artifacts.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you handle a "temporary" wireless security exception requested by a business unit — e.g., keeping WPA2-PSK for 40 old warehouse printers?',
        a: 'B1-B2: I approve it only as a documented, isolated exception with an end date and strict firewall limits so it cannot stay forever. Senior Detail: Issue an Exception ADR containing: (1) business owner accepting residual risk (signed off by SecOps), (2) strict compensating controls (dedicated VLAN, MAC/ACL locked to print server TCP/9100 only, no lateral east-west access, strong unique PSK rotated on exit), and (3) hard expiry date (e.g., 12 months) tied to printer refresh budget. Track exceptions quarterly so technical debt stays visible to executives rather than silently normalizing insecurity.',
        difficulty: 'Senior'
      },
      {
        q: 'During a Design Authority board review, the VP of Engineering pushes for a cheaper solution you believe fails production SLA. How do you defend your position?',
        a: 'B1-B2: I never say "that’s a bad idea" — I put both choices side by side with the real risks, downtime cost, and money needed to fix it later. Senior Detail: Translate technical risk into business exposure inside the ADR: Option A saves €80k CapEx today but carries X outage/rework risk costing €250k/year in warehouse downtime and support tickets; Option B costs €80k more upfront with clear mitigation. Ask the business owner explicitly: "If we pick Option A, are you comfortable signing off the residual risk and slower SLA?" That moves the debate from ego to transparent executive risk ownership.',
        difficulty: 'Principal'
      },
      {
        q: 'When should a Principal architect say "This ADR does NOT need to be written — just standardize and move on"?',
        a: 'B1-B2: Save decision records for big, expensive, or hard-to-undo choices — don’t drown the team in paperwork for tiny tweaks. Senior Detail: Write an ADR when a choice is costly to reverse, spans multiple teams/sites, introduces security/regulatory risk, or sets a global standard (switching mode, auth protocol, WLC vendor, 6 GHz channel policy, guest DMZ design). Skip ADRs for trivial local operational tweaks (e.g., renaming an AP description convention) — handle those via lightweight PR reviews inside the standards repo. Over-governing slows delivery and breeds shadow IT.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Author One Real-World Wireless ADR (1-Page Limit)',
      objectives: ['Write crisp options, trade-offs, compensating controls, and expiry triggers', 'Pass automated CI section lint check'],
      steps: [
        'Pick one choice: (a) 40 MHz vs 80 MHz EU 6 GHz, (b) EAP-TLS vs TEAP v1, or (c) Cisco-to-Aruba building-cutover vs floor-cutover.',
        'Draft all 6 mandatory sections within 400 words — forcing explicit downsides for your OWN winning option.',
        'Run the simulated Python ADR lint check against your draft.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp },
      { label: 'RFC 9930: TEAP Version 1 (Standards Traceability Example)', url: REFS.rfc9930 }
    ]
  });

  // =========================================================================
  // 12. PYTHON / API AUTOMATION & TELEMETRY OPS STORY
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-automation-api-ops-story',
    title: 'Presenting Your Wireless Automation Story: Python/API Audits, Telemetry Dashboards & MTTR Wins',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Frame practical, maintainable wireless automation (RESTCONF/NETCONF on C9800, Catalyst Center/Aruba Central read-only API audits, drift/PoE/cert checks) around measurable time/MTTR wins without overselling brittle scripts.',
    tags: ['Automation', 'Python', 'RESTCONF', 'Catalyst Center API', 'Telemetry', 'MTTR', 'Interview Defense'],
    overview: 'Interviewers love automation stories — and immediately expose fake "I automated everything" claims by asking about **rate limits, pagination, dry-run guards, idempotency, secrets management, and what happened when an API call returned HTTP 429 or half-failed**. Focus your story on **high-ROI read-only audits first** (catching PoE derating, missing tags, non-standard RF profiles, expiring RADIUS certs across 2,000 APs) before graduating to gated config remediation with human approval and rollback.',
    keyConcepts: [
      { term: 'Read-Only Audits Before Auto-Remediation', detail: 'Highest-ROI, lowest-blast-radius wireless automation is daily scheduled drift detection: spotting APs stuck on wrong Policy Tags, PoE derated ports, unexpected open/legacy SSIDs, rogue/non-compliant firmware, or high-retry aisles across 50 sites — generating one actionable ticket instead of silently changing production.' },
      { term: 'Production-Grade API Hygiene', detail: 'Real scripts handle pagination, token expiry/refresh, HTTP `429`/`5xx` exponential backoff with jitter, strict TLS certificate verification (`verify=True`, never disabled in prod!), environment/vaulted credentials (zero hardcoded passwords!), read-only RBAC accounts, and deterministic `--dry-run` flags.' },
      { term: 'Honest Before/After Metrics (No Fabricated ROI)', detail: 'Present measured operational impact clearly — or clearly labeled illustrative estimates when practicing: e.g., "Reduced weekly 50-site AP PoE/tag compliance audit from ~4 hours manual CLI checks to ~2 minutes automated JSON report, catching drifted configs before Monday shifts." Never invent exact employer stats.' }
    ],
    architectureDetails: [
      'Transport fit: On Catalyst 9800 (IOS-XE), use RESTCONF/NETCONF (`YANG` data models) or streaming telemetry (MDT) for structured state/config; use Catalyst Center REST APIs (`/dna/intent/api/v1/*`) for fleet inventory/Assurance context rather than scraping fragile screen-scraped SSH tables where structured APIs exist.',
      'Safe blast-radius guardrail for write automation: Enforce `--dry-run` by default, explicit canary allowlist (`--max-changes 5`), pre-change JSON backup snapshot, idempotent diff check (do NOT push unchanged state!), and automatic abort if failure count exceeds threshold.',
      'Precondition & Risk Warning: Never commit controller passwords, bearer tokens, or private API keys into Git scripts or disable TLS verification (`verify=False`) permanently in production pipelines; store secrets in a vault/CI secret store and assign least-privilege RBAC (`Observer`/read-only for collectors).',
      'Deterministic Rollback: Keep read-only audit pipelines decoupled from remediation scripts; for any approved write playbook, store the exact pre-change JSON payload to timestamped artifact storage so previous tags/profiles can be restored automatically if post-check KPIs fail.'
    ],
    cliConfigs: [
      {
        title: 'Safe Read-Only C9800 AP Tag & PoE Drift Auditor (Python — Simulated Data)',
        platform: 'Python 3.11+ (Simulated Offline Audit — Device tested: 0)',
        code: `# Illustrative offline drift logic (swap loader for RESTCONF/CatC API with TLS verify=True)
EXPECTED_POLICY_TAG = {"AP-PLANT01": "PT-WH-STD", "AP-HQ01": "PT-OFFICE-6G"}

def audit_aps(ap_records):
    findings = []
    for ap in ap_records:
        prefix = ap["name"][:10]
        exp_tag = EXPECTED_POLICY_TAG.get(prefix)
        if exp_tag and ap["policy_tag"] != exp_tag:
            findings.append({"ap": ap["name"], "issue": "TAG_DRIFT",
                             "got": ap["policy_tag"], "expected": exp_tag})
        if ap.get("poe_mode") == "Degraded":
            findings.append({"ap": ap["name"], "issue": "POE_DERATED",
                             "detail": "Check 802.3at vs 802.3bt & cable/PSU budget"})
    return findings

sample = [
    {"name": "AP-PLANT01-01", "policy_tag": "PT-WH-STD", "poe_mode": "Full"},
    {"name": "AP-HQ01-FL3-09", "policy_tag": "default-policy-tag", "poe_mode": "Degraded"},
]
for f in audit_aps(sample):
    print(f)`
      },
      {
        title: 'C9800 RESTCONF / YANG Read-Only Endpoint Pattern (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x RESTCONF Example (RFC 5737 Lab IP — Simulated)',
        code: `# RFC 5737 documentation IP (203.0.113.10) — DO NOT use verify=False in production!
curl -sS --cacert /etc/ssl/certs/corp-root-ca.pem \\
  -H "Accept: application/yang-data+json" \\
  -u "\${WLC_RO_USER}:\${WLC_RO_PASS}" \\
  "https://203.0.113.10/restconf/data/Cisco-IOS-XE-wireless-ap-global-oper:ap-global-oper-data" \\
  | head -n 20`
      }
    ],
    expected: 'Simulated evidence: Offline drift auditor detects both `default-policy-tag` regression and `POE_DERATED` power status deterministically without touching live controllers; RESTCONF pattern uses read-only env-injected credentials + pinned corporate Root CA against RFC 5737 lab address (Device tested: 0).',
    comparisonTable: {
      title: 'Brittle Script vs Production Wireless Automation Story',
      headers: ['Dimension', 'Hobby Script (Red Flag)', 'Production Engineering (Green Flag)'],
      rows: [
        ['Scope', 'Auto-fixes everything live on cron', 'Read-only drift audit first; gated writes with canary + dry-run'],
        ['Auth & TLS', 'Hardcoded admin password + `verify=False`', 'Vaulted read-only RBAC token + CA certificate verification'],
        ['Failure Mode', 'Crashes silently or loops endlessly on HTTP 429', 'Pagination, timeout, exponential backoff, alerting on zero-row runs'],
        ['Interview Framing', '"I wrote a script to make life easier"', '"Eliminated manual weekly drift checks; zero accidental pushes; peer-reviewed Git"']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Scheduled automation dashboard suddenly reports "0 drifted APs across 50 sites" (false green!)',
        causes: ['API token expired or returned HTTP 401/403, script caught exception softly and emitted an empty list.', 'Pagination cap returned only page 1 (e.g., 500 of 2,000 APs).'],
        resolution: ['Fail loudly on non-200 responses, assert expected minimum inventory count (e.g., `assert len(aps) >= 1800`), monitor last-successful-run freshness timestamp, and log pagination page counts explicitly.']
      },
      {
        symptom: 'Write playbook fails halfway through updating 40 APs during a rate-limit (`HTTP 429`) window',
        causes: ['Unthrottled parallel POST/PUT loop overwhelmed controller API gateway or Catalyst Center rate limits.'],
        resolution: ['Honor `Retry-After` headers with exponential backoff, throttle concurrency, write idempotent checks so safe re-runs skip already-compliant APs, and emit exact partial-success state for human review.']
      }
    ],
    interviewQA: [
      {
        q: 'Walk me through a wireless automation project you would build first for a 50-site, 2,000-AP enterprise — and why NOT auto-remediation on day one?',
        a: 'B1-B2: Start by automatically *checking* for mistakes across all sites every morning before you ever let a script *change* live Wi-Fi automatically. Senior Detail: Read-only audit scripts deliver 80% of the operational value with 0% outage risk: pull AP inventory via RESTCONF / Catalyst Center / Aruba Central APIs, verify expected Policy/Site/RF tags, catch `default-policy-tag` orphans, flag `Degraded` PoE mode, detect legacy data rates or expiring certs, and publish a diff report / ITSM ticket. Only after 90 days of clean zero-false-positive audits do you propose human-approved, `--dry-run` guarded PR remediation. Trade-off: Auto-remediation can cut toil further, but one unguarded bug scales instantly to 2,000 APs.',
        difficulty: 'Senior'
      },
      {
        q: 'What breaks most often when junior engineers move a Python wireless script from a 2-AP lab into a 2,000-AP production fleet?',
        a: 'B1-B2: Scripts that work on 2 APs hit slow replies, page limits, expired logins, and partial errors at 2,000 APs. Senior Detail: Five classic production failures: (1) Missing pagination (silently auditing only the first 100–500 APs); (2) Token expiry halfway through a long run; (3) HTTP 429 rate limiting / timeouts with no retry backoff; (4) `except Exception: pass` producing false-green "0 issues" dashboards; and (5) brittle SSH screen scraping breaking on minor IOS-XE output formatting changes instead of using YANG/RESTCONF JSON models. Always validate scale behavior and assert sanity counts (`len(aps)` > floor).',
        difficulty: 'Senior'
      },
      {
        q: 'How do you handle credentials and TLS verification in an enterprise wireless audit pipeline reviewed by InfoSec?',
        a: 'B1-B2: Never put passwords in code and never turn off certificate checking just to make an error go away. Senior Detail: Authenticate using dedicated non-human service accounts scoped strictly to read-only RBAC (`Observer`/telemetry role), rotate/store credentials inside a secrets vault or CI protected variables (never Git commits or plaintext `.env` backups), and load the internal corporate Root/Intermediate CA bundle (`verify="/path/ca.pem"`) instead of `verify=False`. Log script identity and correlation IDs cleanly for SIEM auditing without echoing bearer tokens into stdout.',
        difficulty: 'Principal'
      },
      {
        q: 'What concrete story traps should you avoid when presenting MTTR or time-saved wins in a Principal interview?',
        a: 'B1-B2: Never invent fake percentages — explain clearly how you measured the time before and after, and share what went wrong along the way. Senior Detail: Strong stories tie engineering decisions to realistic metrics (e.g., manual check cadence vs automated run time, drift classes caught before outages, peer adoption across NOC engineers) and candidly mention one hard lesson learned (e.g., adding false-green assertions after catching an expired token, or deciding NOT to auto-remediate a risky RF parameter). Honesty under follow-up questioning builds far more trust than inflated "saved 99% of all outages" claims.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Harden a Read-Only Wireless Audit Script for Production Safety',
      objectives: ['Implement drift logic, minimum-row sanity assertion, and structured JSON output', 'Document API hygiene controls for SecOps review'],
      steps: [
        'Run the simulated Python drift auditor script and add an assertion ensuring `len(ap_records) > 0` (preventing false-green empty runs).',
        'Add a `MAX_FAILURES` circuit breaker and `--dry-run` banner pattern conceptually.',
        'Draft a 60-second interview pitch structured as Problem -> Safe Design -> Guardrails -> Measurable Outcome -> Lesson Learned.'
      ]
    },
    references: [
      { label: 'Cisco DevNet IOS-XE / RESTCONF Documentation', url: REFS.devnetIosXe },
      { label: 'Cisco Catalyst Center Developer API Docs', url: REFS.devnetCatc }
    ]
  });

  // =========================================================================
  // 13. ZERO TRUST WIRELESS SECURITY & CISO RISK DEFENSE
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-security-zero-trust-wlan',
    title: 'Aligning Wireless with Zero Trust & CISO Risk: SGT/DUR, Rogue/WIPS & Guest DMZ Segmentation',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect wireless controls directly to NIST SP 800-207 Zero Trust tenets: identity-driven dynamic segmentation (Cisco SGT / Aruba DUR), lawful rogue/WIPS detection vs risky auto-containment, and true DMZ-isolated guest Wi-Fi.',
    tags: ['Zero Trust', 'NIST 800-207', 'SGT', 'DUR', 'WIPS', 'Rogue', 'Guest DMZ', 'CISO'],
    overview: 'A CISO does not care which antenna patch gain you picked — they care about **blast-radius containment** when a laptop, OT printer, or contractor phone gets compromised on Wi-Fi. Mapping enterprise WLAN directly to **Zero Trust (NIST SP 800-207: verify explicitly, least privilege, assume breach)** means moving beyond "one giant flat Corp VLAN" toward **identity-based SGT / Downloadable User Roles (DUR)**, **hard guest isolation (no RFC 1918 reachability)**, **lawful WIPS visibility**, and **encrypted management/control planes**.',
    keyConcepts: [
      { term: 'Micro-Segmentation: SGT (Cisco) & DUR (Aruba)', detail: 'Assigning static VLANs per department fails when users roam across 50 sites. Cisco TrustSec SGTs (Security Group Tags via ISE) and Aruba User Roles / DUR (Downloadable User Roles) attach identity-driven least-privilege policy dynamically upon auth — blocking east-west lateral movement (e.g., printers talking to ERP/domain controllers) without sprawling IP ACLs.' },
      { term: 'Guest Wi-Fi DMZ & Peer-to-Peer Isolation', detail: 'Guest Wi-Fi MUST NEVER touch internal RFC 1918 networks, management interfaces, or peer guests. Enforce client isolation (P2P blocking), dedicated guest VRF / DMZ anchor or direct local-internet NAT breakout behind firewall inspection, DNS filtering, and legal captive-portal/acceptable-use logging compliant with local privacy laws (e.g., GDPR).' },
      { term: 'Rogue Detection / WIPS vs Auto-Containment Legal Risk', detail: 'Active wireless containment transmits forged deauthentication frames over unlicensed airwaves — which can accidentally disrupt neighboring businesses, public safety, or medical devices and may violate national telecom regulations (e.g., FCC/EU national rules). Default to **passive detection + physical hunt/alerting** unless legal/counsel expressly approves narrow containment!' }
    ],
    architectureDetails: [
      'Management plane hardening: Disable Management-over-Wireless (MoW) on WLCs, isolate AP management VLANs from user/guest subnets, enforce SNMPv3 AuthPriv + SSHv2 + RADIUS/TACACS+ RBAC, and rotate secrets out of personal human accounts.',
      'OT / IoT device containment: Headless devices unable to run EAP-TLS (legacy scales, PLCs, printers, cameras) belong on narrowly scoped MAC-auth/MAB + profiler-verified VLAN/SGT/DUR policies permitting ONLY explicit destination IP/ports (default deny east-west!) — treat MAC addresses as weak identifiers, never authentication.',
      'Precondition & Risk Warning: Enabling aggressive SGACL/DUR enforcement or WIPS auto-containment globally without a **Monitor/Log-Only staging phase** can silently drop undocumented OT/printing traffic or create illegal RF jamming liability against neighboring tenants in multi-tenant buildings.',
      'Deterministic Rollback: Roll out every new SGT/DUR policy in `Monitor` / `Permit-and-Log` mode first, review hit counters for 7–14 days with app owners, then enforce `Deny` per site wave; keep a one-line bypass/rollback group policy in ISE for urgent business exemptions.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 Wireless Security Hardening Audit (Simulated)',
        platform: 'Cisco IOS-XE 17.15.x Catalyst 9800 CLI (Simulated — Device tested: 0)',
        code: `! Verify Management-over-Wireless OFF, P2P blocking on Guest, & Rogue containment state
show wireless management interface
show wlan name GUEST-DMZ | include P2P|Peer|Isolation|ACL|Policy|AAA
show wireless wps rogue auto-contain
show wireless wps rogue ap summary
! Verify TrustSec / SGT enforcement status (read-only)
show cts role-based permissions | include SGT|Monitor|Enforce`
      },
      {
        title: 'Zero-Trust Guest DMZ ACL Verification Pattern (Simulated)',
        platform: 'Cisco IOS-XE ACL / Policy Concept (RFC 1918 + RFC 5737 Test — Simulated)',
        code: `! Deny ALL internal RFC 1918 & AP management reachability before permitting internet
ip access-list extended ACL-GUEST-EGRESS
 deny   ip any 10.0.0.0 0.255.255.255 log
 deny   ip any 172.16.0.0 0.15.255.255 log
 deny   ip any 192.168.0.0 0.0.255.255 log
 permit udp any any eq domain
 permit tcp any any eq 443
 deny   ip any any log`
      }
    ],
    expected: 'Simulated evidence: Audit verifies MoW disabled, Guest P2P isolation active, Rogue auto-contain disabled by default, and Guest egress ACL blocking RFC 1918 east-west targets before allowing DNS/HTTPS; exact live ACL placement depends on Central vs FlexConnect anchor design (Device tested: 0).',
    comparisonTable: {
      title: 'Mapping Wireless Controls to CISO / Zero Trust Outcomes',
      headers: ['CISO Concern', 'Wireless Control', 'Residual Risk / Caveat'],
      rows: [
        ['Phished corporate credentials', 'EAP-TLS / TEAP v1 + strict MDM server cert pinning', 'Must protect PKI/CA renewal & revoked cert CRL/OCSP'],
        ['Compromised laptop lateral move', 'Dynamic SGT (Cisco) / DUR (Aruba) + P2P isolation', 'Needs Monitor-mode audit to avoid breaking legitimate apps'],
        ['Fake / evil-twin AP near office', 'WIPS passive alerting + EAP-TLS cert validation + PMF', 'Auto-containment carries legal & collateral-outage risk'],
        ['Guest/contractor pivots to ERP', 'Dedicated Guest DMZ/VRF anchor + RFC 1918 deny ACL', 'Verify split-tunnel/Flex local breakouts cannot leak locally'],
        ['Rogue headless IoT spoofing MAC', 'MAB + profiling + strict whitelist ACL (default deny)', 'MAC alone is trivially spoofable — limit reachable destinations!']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Security scanner flags neighboring office Wi-Fi router as "Critical Rogue" and NOC considers turning on Auto-Contain',
        causes: ['Multi-tenant office floor overlap — neighboring legitimate business AP shares radio range without plugging into your wired LAN.'],
        resolution: ['Classify carefully (`On-Network Rogue` via wired Switchport/RLDP/MAC trace vs `External Neighbor`). NEVER auto-contain an off-network neighbor AP; focus containment/response strictly on unauthorized devices proven physically wired to corporate switchports (disable switchport via 802.1X/NAC!).']
      },
      {
        symptom: 'After deploying a restrictive Printer SGT/DUR policy, factory barcode label printers stop receiving ERP jobs',
        causes: ['Enforcement switched straight to `Deny` without a `Monitor`/log-only phase, missing an undocumented legacy print-spooler IP or SNMP status port.'],
        resolution: ['Revert rule to `Monitor/Permit-Log` immediately to restore printing, capture exact missed flow logs (`src/dst/port`), validate ownership with app team, add minimal explicit permit, then re-enforce.']
      }
    ],
    interviewQA: [
      {
        q: 'Your CISO says "We want Zero Trust Wi-Fi by Q4." How do you translate that buzzword into 4 concrete wireless engineering deliverables?',
        a: 'B1-B2: Zero Trust on Wi-Fi means checking who you are every time, giving only the exact access you need, and blocking guests or broken devices from spreading sideways. Senior Detail: Map directly to NIST SP 800-207: (1) **Strong Identity**: replace passwords/PSKs with mutual-cert EAP-TLS (or TEAP v1 RFC 9930) + mandatory WPA3/PMF on 6 GHz; (2) **Least-Privilege Micro-Segmentation**: dynamic Cisco SGT / Aruba DUR policies blocking east-west movement across devices; (3) **Hard Boundary Isolation**: P2P blocking + dedicated Guest DMZ/VRF with zero RFC 1918 reachability; (4) **Continuous Monitoring**: WIPS alerting, SIEM/ISE telemetry, and automated posture checks (MDM compliance -> quarantine role if outdated). Trade-off: Sequence Identity -> Monitor-Mode Policy -> Enforce over phases; flipping strict Zero Trust overnight halts factories.',
        difficulty: 'Senior'
      },
      {
        q: 'Why is turning on automated WIPS Rogue Containment ("deauth attacks") a dangerous trap in multi-tenant buildings or hospitals?',
        a: 'B1-B2: Sending fake disconnect signals to shut down a neighbor’s Wi-Fi can knock out innocent businesses — and can even be illegal in many countries. Senior Detail: Wireless auto-containment actively injects spoofed deauth/disassoc frames on unlicensed RF. It risks violating telecom regulations (e.g., FCC enforcement actions / EU national spectrum rules) if targeting non-owned networks, causes collateral outage for nearby medical/payment/office gear, and fails anyway against WPA3/PMF-enabled rogues! Best practice: correlate *On-Network* rogues physically attached to your wired ports and shut down the **Ethernet switchport** via NAC/port-security instead of attacking the airwaves.',
        difficulty: 'Principal'
      },
      {
        q: 'A plant manager argues MAC filtering (MAB) is "secure enough" for 100 industrial IoT tablets. How do you address that risk cleanly?',
        a: 'B1-B2: A MAC address is like writing a name on a sticker — anyone nearby can copy it in seconds, so it should never be treated like a real password. Senior Detail: MAB identifies devices weakly and offers zero cryptographic proof of identity. For truly headless legacy gear incapable of 802.1X/EAP-TLS, accept MAB ONLY as a pragmatic compensating control paired with: (1) ISE device profiling anomaly alerts (flag sudden OS/DHCP fingerprint change), (2) strict least-privilege SGT/DUR/ACL limiting reachability solely to exact required server IP/port (zero internet/AD/east-west!), (3) unique VLAN isolation, and (4) mandatory Exception ADR requiring EAP-TLS-capable hardware on refresh.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you defend a Guest Wi-Fi architecture that balances Security’s DMZ rules against remote plants’ local internet breakout costs?',
        a: 'B1-B2: Keep guest users completely cut off from the company network — either tunnel them to a central DMZ or break them straight out to the internet at the site, never mixing them with office traffic. Senior Detail: Compare two validated patterns: (a) **Central Anchor/Tunnel to Corporate DMZ**: maximizes single-point firewall/logging/DLP inspection, ideal if WAN bandwidth is cheap and HQ handles egress; (b) **Local Site Breakout (Guest VRF + Branch FW NAT)**: avoids wasting WAN bandwidth and latency while isolating guests strictly in a separate VRF/VLAN with firewall policy blocking all RFC 1918 + P2P client isolation + cloud DNS filtering + GDPR-compliant retention. Choice hinges on WAN capacity, local firewall capability, and regional legal logging requirements.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Present a 1-Slide Zero Trust Wireless Risk Matrix to a Mock CISO',
      objectives: ['Translate 4 wireless controls into measurable blast-radius reduction', 'Justify switchport shutdown over RF auto-containment'],
      steps: [
        'Audit the simulated Guest DMZ ACL for gaps (e.g., IPv6 ULA/link-local leakage or local DNS hijacking!).',
        'Draft a 3-step `Monitor -> App Verify -> Enforce` rollout timeline for a Printer/IoT SGT or DUR policy.',
        'Explain in 2 sentences why MAB is classification, NOT authentication.'
      ]
    },
    references: [
      { label: 'NIST SP 800-207 Zero Trust Architecture', url: REFS.nistZt },
      { label: 'Cisco TrustSec / SGT Overview', url: REFS.ciscoTrustSec },
      { label: 'Cisco Catalyst 9800 17.15 Best Practices Guide', url: REFS.c9800Bp }
    ]
  });

  // =========================================================================
  // 14. STAR WORKSHEETS FOR 50-SITE MULTINATIONAL WLAN
  // =========================================================================
  addTopic(cisco, CAT, SUB, {
    id: 'wifi-int-star-worksheets-global-wlan',
    title: 'STAR Behavioral Worksheets: Defending 50-Site Multinational Wireless Incidents & Modernizations',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Prepare crisp, honest, B1-B2 + Principal STAR (Situation, Task, Action, Result) stories covering global wireless incidents, cross-team conflict, vendor pushback, and multi-site modernizations — zero fabricated metrics!',
    tags: ['STAR Method', 'Behavioral Interview', 'Leadership', '50-Site', 'Global WLAN', 'Career'],
    overview: 'Technical mastery gets you through Round 1; **crisp, honest behavioral leadership stories** win Senior/Principal offers. Hiring managers immediately penalize rambling "we did X" answers that hide your personal decisions, skip trade-offs, or sound exaggerated. Use structured **STAR + Lesson Learned** templates for six core archetypes across a 50-site enterprise — filling in **your own verified real facts** (never claiming synthetic template placeholders as your real history!).',
    keyConcepts: [
      { term: 'STAR + L Structure (2-Minute Ceiling)', detail: 'Spend ~15% on **S**ituation (site scale/risk), ~10% on **T**ask (your explicit ownership), ~55% on **A**ction (using "I", concrete choices, trade-offs, pushback handled), ~15% on **R**esult (verified qualitative or measured outcome), and ~5% on **L**esson Learned (what you’d improve next time).' },
      { term: '"I" vs "We" Principal Ownership', detail: 'Acknowledge teammates fairly, yet state unambiguously what *you* personally owned: writing the ADR, running the IC bridge, pushing back on the vendor BoM, validating the pilot OTA capture, or designing the rollback criteria. Avoid both arrogant "I did everything alone" and vague "we fixed it."' },
      { term: 'Anti-Fabrication Rule for Interview Prep', detail: 'Use the practice worksheets below as **structural scaffolds only** — replace every `[YOUR SITE/METRIC]` bracket with your own real, verifiable experiences! Interviewers probe 3 layers deep ("which exact command / how many APs / who approved it?"); fabricated numbers collapse instantly.' }
    ],
    architectureDetails: [
      'The 6 must-have Principal Wireless STAR slots: (1) High-severity P1 outage under pressure; (2) Major modernization/migration (e.g., dual-vendor coexistence or C9800 refresh); (3) Influencing without authority / pushing back on exec or vendor; (4) Solving a non-obvious cross-domain mystery (proving Wi-Fi wasn’t root cause); (5) Automation/governance raising fleet quality; (6) A genuine failure/mistake + systemic fix.',
      'English B1-B2 clarity tip for international interviews: Favor short active sentences over stacked subordinate clauses ("First I isolated the site. Next I checked RADIUS logs. Then I rolled back the profile.") — clear diction and structured signposting ("There were three reasons...") consistently beat fancy vocabulary under interview stress.',
      'Precondition & Risk Warning: Never disclose confidential employer IP addresses, real internal hostnames, unreleased security vulnerabilities, or NDA-covered vendor pricing inside interviews. Always anonymize cleanly ("a European manufacturing site with ~120 APs", "an internal lab range") while preserving engineering accuracy.',
      'Deterministic Rollback: Keep a 1-page printable "STAR Anchor Sheet" (5 bullets per story, not memorized word-for-word scripts!) and rehearse each aloud with a 2-minute timer; if interrupted mid-story by a deep technical follow-up, pause cleanly, answer the drill-down, then bridge back to Result/Lesson.'
    ],
    cliConfigs: [
      {
        title: 'Fill-In STAR+L Worksheet Template (Practice Scaffold — Anonymized)',
        platform: 'Personal Interview Prep Worksheet (Synthetic Placeholders — Device tested: 0)',
        code: `STORY ID: STAR-01 (High-Severity Factory WLAN Outage / Incident Command)
S (15s): [Anonymized scale, e.g., ~X APs / Y scanners at a 24/7 EU distribution site]
         [Business impact — e.g., outbound shipping paused / safety/ERP impact]
T (10s): My role was [Incident Commander / Lead Wireless Engineer] responsible for [X].
A (60s): 1) Scoped blast radius (1 AP vs VLAN vs site vs global) & ran wired baseline.
         2) Assigned clear roles (IC vs Tech Lead vs Scribe) + 15-min stakeholder cadence.
         3) Made evidence-based call: [rollback vs fix-forward] because [trade-off].
         4) Verified end-to-end scanner/auth recovery BEFORE closing bridge.
R (20s): [ONLY REAL VERIFIED OUTCOME: restored in ~X min / zero data loss / PIR shipped]
L (10s): Systemic change added afterward: [e.g., canary tag / synthetic probe / alert].`
      },
      {
        title: '2-Minute STAR Timing & Balance Checker (Python)',
        platform: 'Python 3.11+ (Simulated Prep Helper — Device tested: 0)',
        code: `# Target ~260 words spoken at steady ~130 wpm (~2 minutes total)
weights = {"Situation": 0.15, "Task": 0.10, "Action": 0.55, "Result": 0.15, "Lesson": 0.05}
total_words = 260
for section, ratio in weights.items():
    print(f"{section:10s}: ~{round(total_words * ratio):3d} words (~{round(120 * ratio):2d}s)")`
      }
    ],
    expected: 'Simulated evidence: Worksheet enforces anonymized NDA-safe framing and explicit verified outcomes; pacing checker allocates ~55% of spoken time to personal engineering Actions & trade-offs rather than rambling background context (Device tested: 0).',
    comparisonTable: {
      title: '6 Essential Global Wireless STAR Slots (Preparation Matrix)',
      headers: ['STAR Slot', 'Signal Tested', 'Common Trap', 'Strong Finish Line'],
      rows: [
        ['1. P1 Outage IC', 'Calm command & comms', 'Only quoting CLI commands', 'Restored + blameless PIR control'],
        ['2. Multi-Site Rollout', 'Wave design & rollback', 'Skipping coexistence/pilot', 'Zero-surprise handover & runbook'],
        ['3. Pushback / Conflict', 'Influence w/o authority', 'Sounding defensive/arrogant', 'Risk-framed options; exec owned risk'],
        ['4. Not-Wi-Fi Mystery', 'Cross-layer triage', 'Blaming app team bluntly', 'Diplomatic wired-vs-Wi-Fi proof'],
        ['5. Automation / Ops', 'Scale mindset & safety', 'Overselling risky auto-fixes', 'Drift caught early; clean guardrails'],
        ['6. Real Mistake', 'Humility & maturity', 'Fake "I worked too hard" flaw', 'Owned miss + permanent guardrail']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Your STAR answer runs past 5 minutes and interviewers lose focus or jump in impatiently',
        causes: ['Spending 3 minutes describing company history, building layouts, and every minor ticket step instead of jumping to Action & trade-off.'],
        resolution: ['Cut Situation + Task down to 25–30 seconds max ("50-site EU fleet, ~2,000 APs, shipping stopped at Plant B because..."). Pause after Result + Lesson and ask "Would you like me to dive deeper into the RF side or the stakeholder side?"']
      },
      {
        symptom: 'Interviewer pushes 3 layers deep ("Why did you pick that exact command/metric?") and your answer feels fuzzy',
        causes: ['Rehearsing a generic teammate’s story instead of an authentic experience you personally engineered, or forgetting NDA-safe prep numbers.'],
        resolution: ['Rehearse only stories you personally executed; admit honestly when a detail belonged to a partner team ("Storage/ISE lead tuned the DB tier; I owned the WLC failover check and client walk-test"). Honesty strengthens credibility.']
      }
    ],
    interviewQA: [
      {
        q: 'Tell me about a time you made a mistake in a production wireless environment and what changed permanently afterward.',
        a: 'B1-B2: Give a real, honest example of a mistake you owned quickly, fixed safely, and turned into a permanent safety check so nobody could repeat it. Senior Detail: Avoid fake clichés ("I care too much about perfection"). Pick a genuine bounded misjudgment — e.g., underestimating client driver behavior on an 11r/PMF change, forgetting a FlexConnect VLAN on a trunk, or trusting a vendor PDF without checking the raw survey file. Walk cleanly through: (1) early detection & quick transparent admission (no hiding!), (2) deterministic rollback/recovery, and (3) exact systemic guardrail built afterward (CI lint, canary tag, pre-change gate). Trade-off: Showing real accountability proves you are safe to trust with Principal production ownership.',
        difficulty: 'Senior'
      },
      {
        q: 'How do you answer "Tell me about a technical disagreement with a senior stakeholder" without sounding arrogant or weak?',
        a: 'B1-B2: Show that you listened to their business goal first, explained your technical risks clearly with simple options, and respected the final agreed decision. Senior Detail: Frame it as **shared goal vs competing trade-offs**, never ego ("I was right, they were wrong"). Example pattern: stakeholder wanted to save money by skipping APoS / doing mixed-vendor hallway swaps / deferring mGig switches. You acknowledged budget/schedule pressure, presented 2–3 concrete options with quantified rework/outage risk in an ADR, aligned on acceptable compensating controls (or earned approval for the safer phased path), and executed cleanly once decided.',
        difficulty: 'Senior'
      },
      {
        q: 'In an international interview where English is your second language, how do you defend a complex 50-site Principal architecture clearly?',
        a: 'B1-B2: Use short clear sentences, count your points out loud ("three reasons"), pause briefly after each point, and offer to draw it on a whiteboard. Senior Detail: Clarity beats speed and complex idioms every time. Structure answers top-down (Answer First / BLUF: "I recommend FlexConnect for three reasons..."), anchor technical nouns accurately (`EAP-TLS`, `PMF`, `EIRP`, `HA SSO`, `DUR`), check alignment briefly ("Does that cover the level of detail you want?"), and avoid apologizing for your English — interviewers hire crisp engineering judgment and calm communication, not native accents.',
        difficulty: 'Principal'
      },
      {
        q: 'How do you keep confidential company details safe while still proving Principal-level depth in a behavioral interview?',
        a: 'B1-B2: Talk about the problem sizes, designs, and lessons using rounded or anonymous numbers — never real passwords, IP addresses, or secret company flaws. Senior Detail: Use clean abstraction: say "a multinational manufacturing company with roughly 50 sites" (not internal plant codes), RFC 5737 / generic VLAN labels (`198.51.100.x`, `VLAN 120`), and anonymized vendor/contract terms ("negotiated a milestone holdback tied to raw survey acceptance"). Mentioning your NDA boundary proactively actually signals executive maturity and security discipline to hiring panels.',
        difficulty: 'Principal'
      }
    ],
    labExercise: {
      title: 'Lab: Complete Your 6-Story Printable Principal STAR Anchor Sheet',
      objectives: ['Fill all 6 STAR+L slots strictly with your own verified anonymized experiences', 'Hit ~2-minute target pacing without memorizing scripts'],
      steps: [
        'Run the simulated Python STAR timing helper to verify word/time budget per section.',
        'Replace placeholders in the STAR worksheet for at least 3 stories: P1 Incident Command, Cross-Site Modernization/Migration, and Pushback/Mistake.',
        'Record yourself answering 1 story aloud in English using short active sentences and a 2-minute timer; trim excess Situation context.'
      ]
    },
    references: [
      { label: 'NIST SP 800-61 Rev. 3 Incident Response Profile', url: REFS.nistIr },
      { label: 'RFC 5737 IPv4 Address Blocks Reserved for Documentation', url: REFS.rfc5737 }
    ]
  });
})();
