/**
 * Batch 5C.3 Enterprise Wireless & RF Engineering Masterclass — Industrial & Migration (16 Topics):
 * - Subcategory 1 (wifi-industrial-warehouse): 8 topics (High ceilings/racks/forklifts, Machinery EMI/cold storage,
 *   Scanners/AGV/AMR/legacy, Directional antennas/aisles, Survey methodology workflow, Capacity/PoE/cabling/acceptance,
 *   Challenging contractor designs, Outdoor bridges/mesh/yard)
 * - Subcategory 2 (wifi-cisco-to-aruba-migration): 8 topics (AireOS/C9800 vs AOS 8/10 platform mapping,
 *   SSID/security/VLAN/Role mapping, ISE-to-ClearPass AAA & certs, Cross-vendor roaming & client compatibility,
 *   RF/AP placement/PoE/switchport prep, Coexistence & pilot warehouse soak test, 50-site/2,000-AP cutover waves,
 *   Post-cutover monitoring/decommissioning/executive acceptance)
 *
 * Evidence note: All CLI excerpts, telemetry outputs, and calculations are SIMULATED lab/design artifacts
 * (Device tested: 0). RF thresholds are planning assumptions dependent on client hardware, noise floor,
 * rack fill state, and antenna patterns—never universal guarantees.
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

  const SUB_IND = {
    id: 'wifi-industrial-warehouse',
    name: 'Industrial, Manufacturing & Warehouse Wi-Fi Design',
    summary: 'High ceilings, metal racking, forklifts, AGVs/scanners, cold storage, directional antennas, Ekahau-equivalent surveys, acceptance criteria, and contractor review.'
  };

  const SUB_MIG = {
    id: 'wifi-cisco-to-aruba-migration',
    name: 'Cisco-to-Aruba Enterprise Migration (2,000 APs / 50 Sites)',
    summary: 'AireOS/C9800 to AOS 8/10 & Aruba Central, ISE vs ClearPass, coexistence, RF/PoE/VLAN mapping, pilots, cutover waves, and deterministic rollback.'
  };

  const REFS = {
    c9800Cg1715: 'https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-15/config-guide/b_wl_17_15_cg/m_client_roaming_policy_profile.html',
    c9800Support: 'https://www.cisco.com/c/en/us/support/wireless/cisco-catalyst-9800-series-wireless-controllers/series.html',
    c9100Support: 'https://www.cisco.com/c/en/us/support/wireless/catalyst-9100-access-points/series.html',
    ciscoDesignZone: 'https://www.cisco.com/c/en/us/solutions/design-zone/index.html',
    ciscoIseSupport: 'https://www.cisco.com/c/en/us/support/security/identity-services-engine/series.html',
    arubaAos10: 'https://www.arubanetworks.com/techdocs/central/latest/content/aos10x/aos10x-architecture.html',
    arubaWireless: 'https://www.arubanetworks.com/techdocs/wireless/latest/content/home.htm',
    arubaClearPass: 'https://www.arubanetworks.com/techdocs/ClearPass/index.html',
    arubaVsgCp: 'https://www.arubanetworks.com/techdocs/VSG/docs/01-campus/design/clearpass/',
    rfc2865: 'https://www.rfc-editor.org/rfc/rfc2865',
    rfc5176: 'https://www.rfc-editor.org/rfc/rfc5176',
    rfc5216: 'https://www.rfc-editor.org/rfc/rfc5216',
    ieee80211: 'https://standards.ieee.org/ieee/802.11/7028/',
    ieee8023bt: 'https://standards.ieee.org/ieee/802.3bt/6152/'
  };

  // =========================================================================
  // SUBCATEGORY 1: INDUSTRIAL, MANUFACTURING & WAREHOUSE WI-FI DESIGN (8)
  // =========================================================================

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-high-ceiling-racks-forklifts',
    title: 'High-Ceiling Warehouses (12–16 m), Metal Racking Reflections, Forklifts & Dynamic Inventory RF',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer predictable RF coverage inside 12–16 m high-bay warehouses where steel racking, foil-backed inventory, tall forklift masts, and seasonal fill-level swings continuously alter path loss, diffraction, and multipath.',
    tags: ['Warehouse', 'High Ceiling', 'Multipath', 'Metal Racking', 'Forklifts', 'Dynamic RF', '5 GHz', '6 GHz'],
    overview: 'A warehouse is **not** a large open office. Steel uprights, wire decking, liquid/foil-lined pallets, and 12–16 m truss heights turn RF propagation into a shifting three-dimensional scattering environment. An empty rack bay designed on paper can lose **12–25+ dB of cross-aisle attenuation** once stacked with dense SKUs—causing coverage holes for handheld scanners at floor level while ceiling-mounted APs simultaneously suffer severe co-channel interference (CCI) in the open plenum above the racks.',
    keyConcepts: [
      { term: 'Upper-Plenum vs In-Aisle Propagation Split', detail: 'Above rack tops (e.g., 10–15 m), RF travels near free-space path loss (FSPL), allowing APs across the hall to hear each other clearly and inflate CCI / channel utilization. Inside 2.8–3.5 m aisles, steel racks and dense stock form reflective channels with sharp shadowing corners.' },
      { term: 'Dynamic Inventory Fill-State Delta', detail: 'Empty-bay pre-launch surveys consistently overstate cross-aisle signal. Liquid pallets (beverages, chemicals), canned goods, and metallized packaging dramatically increase attenuation as inventory rises from 20% to 95% full.' },
      { term: 'Transient Forklift & Mast Shadowing', detail: 'Electric reach-trucks and counterbalance forklifts raise steel masts and pallet loads 6–10 m into the line-of-sight path, introducing sudden 8–20 dB fades for 2–8 seconds and shifting multipath phase during slow-speed scanning or pick-by-voice tasks.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: A common planning target such as -65 to -67 dBm primary / -70 dBm secondary at 1.5 m scanner height is ONLY a starting assumption conditioned on low ambient noise (e.g., -92 dBm floor), typical enterprise handheld RX sensitivity, and worst-case **full-rack** attenuation—never a universal guarantee.',
      'Antenna placement & height trade-off: Avoid bare internal omnidirectional APs mounted at 14–16 m steel trusses above dense racking; downward lobe energy decays while horizontal plenum energy drives CCI. Favor directional aisle antennas lower along end-caps/columns (within mechanical clearance) or narrow-beam overhead downtilted arrays verified via APoS.',
      'Precondition & Risk Warning: Never mount APs or external antenna brackets within forklift mast swing envelopes, fire-sprinkler spray cones (NFPA/local code), or unrated structural trusses without signed safety/rigging engineering approval.',
      'Deterministic Rollback: Keep baseline per-radio Tx power/channel plans and APoS heatmaps archived prior to enabling automated RRM/TPC/AirMatch; if post-fill inventory shifts trigger roaming loops, revert impacted warehouse RF profiles to validated manual/bounded power floors (`min/max` EIRP caps) before scheduling physical antenna re-aiming.'
    ],
    cliConfigs: [
      {
        title: 'Warehouse High-Bay RF Profile Bounds (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Bounded TPC prevents plenum CCI while keeping aisle floors usable during full-rack swings
! Values are illustrative lab assumptions — validate with full-rack APoS before production
ap dot11 5ghz rf-profile WH-HIGHBAY-5G
 description High-bay 14m aisle directional RF profile (bounded TPC)
 tx-power-min 11
 tx-power-max 17
 coverage data-packet-rssi -67
 coverage voice-packet-rssi -65
 rate RATE_12M mandatory
 rate RATE_6M disable
 rate RATE_9M disable
 channel-width 20
 no shutdown
!
ap tag rf-tag TAG-WH01-AISLES
 5ghz-rf-profile WH-HIGHBAY-5G`
      },
      {
        title: 'Python Full-Rack vs Empty-Bay Path-Loss Sensitivity Check (Simulated)',
        platform: 'Python 3.12+ (Simulated Offline RF Budget — Device tested: 0)',
        code: `import math

def fspl_db(distance_m: float, freq_mhz: float) -> float:
    return 20 * math.log10(distance_m) + 20 * math.log10(freq_mhz) - 27.55

eirp_dbm = 17.0          # Assumed AP TX + antenna gain minus cable loss
freq_mhz = 5500.0        # 5 GHz UNII-2e midpoint
dist_m = 28.0            # Diagonal AP-to-scanner path across aisle/rack
rx_empty_dbm = eirp_dbm - fspl_db(dist_m, freq_mhz) - 3.0   # Empty metal uprights only
rx_full_liquid_dbm = rx_empty_dbm - 18.0                    # Illustrative dense pallet swing

print(f"FSPL({dist_m}m, {freq_mhz}MHz) = {fspl_db(dist_m, freq_mhz):.1f} dB")
print(f"Empty-rack est. RSSI = {rx_empty_dbm:.1f} dBm | Full-pallet est. RSSI = {rx_full_liquid_dbm:.1f} dBm")
# Note: does NOT model client TX asymmetry, multipath fading, or mast occlusion`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `fspl_db(28, 5500)` evaluates to ~76.2 dB; an illustrative empty-rack path (-62.2 dBm) drops to -80.2 dBm under an assumed 18 dB cross-aisle full-pallet loss, demonstrating why empty-bay sign-off fails live warehouse operations.',
    comparisonTable: {
      title: 'Warehouse Environment States & RF Engineering Impact',
      headers: ['Warehouse State', 'Plenum CCI Risk', 'Cross-Aisle Loss (Illustrative)', 'Failure Mode if Ignored'],
      rows: [
        ['Empty / Greenfield Building', 'Extreme (free-space above empty steel)', '2–5 dB per rack row', 'False pass during acceptance; severe day-90 outage'],
        ['Dry Cardboard / Light Pallets', 'High (moderate top reflection)', '6–12 dB per rack row', 'Intermittent handheld drops at far aisle end-caps'],
        ['Liquid / Canned / Foil Inventory', 'High above racks, isolated inside aisles', '15–28+ dB per rack row', 'Dead zones behind racks & sticky cross-aisle clients'],
        ['Active Peak-Shift Forklift Traffic', 'Variable scattering', '+8–20 dB transient fade (2–8 s)', 'AGV timeouts, VoIP/pick-by-voice jitter, retransmits']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Scanners work smoothly during weekend empty-aisle testing but drop WMS sessions mid-week during full-stock operations',
        causes: ['Design validated in empty or half-full aisles; liquid/foil SKU replenishment blocked cross-aisle bleed that previously served as primary coverage.', 'APs mounted too high with omnidirectional patterns suffered excessive vertical slant range and plenum CCI once inventory absorbed side lobes.'],
        resolution: ['Run passive + active walk tests during peak inventory fill state (at least 75–85% rack occupancy where feasible) at actual operator height (1.2–1.6 m).', 'Add targeted end-cap directional APs inside affected aisles rather than raising Tx power (raising AP Tx creates asymmetric return paths from low-power handhelds).']
      },
      {
        symptom: 'High 5 GHz retries (25–40%) and slow roaming even though floor-level RSSI reads stronger than -62 dBm',
        causes: ['Open-plenum AP-to-AP hearing drives severe co-channel contention (multiple APs on same 20 MHz channel above -80 dBm).', 'Multipath delay spread and forklift mast reflections force MCS rate downshifts without changing average RSSI.'],
        resolution: ['Capture controller RRM neighbor RSSI tables and inspect non-serving AP channel overlap at rack-top height; lock 20 MHz channels in high-bay areas.', 'Replace ceiling omnis with directional narrow-beam antennas tilted into the aisle floor to suppress cross-aisle plenum energy.']
      }
    ],
    interviewQA: [
      { q: 'Why does a warehouse Wi-Fi network that passed acceptance testing at handover fail three months later with zero configuration changes?', a: 'B1-B2: Because the warehouse filled up with goods that block Wi-Fi signals. Senior Detail: Empty-bay acceptance tests miss cross-aisle attenuation from liquids, metals, and foil-lined cartons (often +15 to +25 dB). Previously, clients could hear APs two aisles over; after stock arrives, dead zones appear at floor level while upper-plenum APs continue causing co-channel interference with each other.', difficulty: 'Principal' },
      { q: 'Why shouldn’t you fix a dead aisle corner by turning AP transmit power up from 14 dBm to 23 dBm?', a: 'B1-B2: Raising AP power does not make the weak handheld scanner louder. Senior Detail: Wi-Fi is bidirectional—typical industrial handhelds transmit around 11–15 dBm EIRP. Cranking AP power to 23 dBm creates link asymmetry (scanner sees AP bars but ACKs/uplink fail), bloats the upper-plenum CCI domain, and delays client roaming because the scanner clings to a loud distant AP.', difficulty: 'Senior' },
      { q: 'How do moving forklift masts affect RF differently than static concrete walls?', a: 'B1-B2: Forklifts create sudden short drops and bouncing signals as they drive past. Senior Detail: Concrete provides predictable constant attenuation. A raising steel mast introduces transient 8–20 dB fades plus shifting Doppler/multipath reflections across the aisle waveguide, spiking frame retries, triggering rate-adaptation collapse, and interrupting latency-sensitive pick-by-voice or AGV telemetry.', difficulty: 'Senior' },
      { q: 'What rack occupancy condition should be written into a warehouse Wi-Fi contract acceptance clause?', a: 'B1-B2: Test when racks are realistically stocked, not completely empty. Senior Detail: Require either validation at ≥70–80% representative SKU occupancy, or a formal conditional acceptance holdback (e.g., 15–20% retention) plus a paid second remediation survey once peak inventory is loaded, using calibrated attenuation margins agreed in writing beforehand.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Model Empty-vs-Full Warehouse Aisle Attenuation & Asymmetric Link Budget',
      objectives: ['Python 3.12+ script or spreadsheet RF budget', 'Representative 14 m aisle floorplan sketch (3.2 m wide aisles, 40 m long)'],
      steps: [
        'Compute FSPL at 2.4 GHz, 5 GHz, and 6 GHz across 20 m, 30 m, and 45 m diagonal slant ranges.',
        'Compare client-to-AP uplink (12 dBm handheld TX) vs AP-to-client downlink (20 dBm AP EIRP) to locate the asymmetric coverage cliff.',
        'Add +18 dB cross-aisle pallet attenuation and verify whether secondary AP coverage survives inside an adjacent dead-end aisle.'
      ]
    },
    references: [
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone },
      { label: 'Cisco Catalyst 9100 Access Points Documentation', url: REFS.c9100Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-machinery-emi-cold-storage',
    title: 'Industrial Machinery EMI (VFDs, Welding, Robotics), IP67 Enclosures & -25°C Cold Storage Physics',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose and harden wireless deployments against broadband non-Wi-Fi EMI (VFDs, induction welders, robotic servo cells) and sub-zero (-25°C) deep-freeze environments involving IP67 enclosures, condensation, ice buildup, and Li-ion battery derating.',
    tags: ['EMI', 'VFD', 'Welding', 'Spectrum Analysis', 'IP67', 'Cold Storage', '-25C', 'Condensation'],
    overview: 'Industrial plants expose Wi-Fi radios to two distinct physical threats rarely seen in carpet offices: **non-802.11 electromagnetic interference (EMI)** that raises the RF noise floor and forces CCA busy states, and **extreme environmental stress** (-25°C freezers, washdown food lines, IP67 enclosures) where enclosure seals, desiccant heaters, thermal shock condensation, and frost on plastic radomes silently wreck reliability.',
    keyConcepts: [
      { term: 'Broadband Non-Wi-Fi EMI Signatures', detail: 'Variable Frequency Drives (VFDs), arc/spot welders, plasma cutters, and brushed motor commutators radiate impulsive wideband noise—heavily degrading 2.4 GHz (and sometimes harmonics into lower 5 GHz). Standard Wi-Fi RSSI meters miss non-802.11 duty cycle; only a **spectrum analyzer** (waterfall/duty-cycle/sweep) exposes the interferer.' },
      { term: 'IP67/NEMA 4X Enclosures & RF/Thermal Trade-offs', detail: 'Plastic fiberglass/polycarbonate NEMA 4X boxes are largely RF-transparent (typically ~0.5–2 dB loss depending on thickness/moisture) whereas **stainless steel enclosures act as Faraday cages** requiring external bulkhead antenna pigtails rated for temperature extremes.' },
      { term: 'Cold Storage (-25°C) Physics & Condensation', detail: 'Sub-zero air holds almost no moisture, causing warm-to-cold door transitions (airlocks/strip curtains) to deposit water vapor directly onto AP electronics, connectors, and lenses. Frozen ice/water layers on radomes attenuate 5/6 GHz noticeably, while standard commercial APs fail outside 0–40°C ratings.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical enterprise SNR targets (e.g., 20–25 dB SNR for reliable MCS rates) assume a steady noise floor around -92 to -95 dBm. Near an active arc welder or poorly shielded VFD cabinet, the effective noise floor can spike by +10 to +20 dB—meaning a seemingly strong -62 dBm RSSI degrades to unusable SNR (<12 dB) during machine duty cycles.',
      'Cold storage mounting strategy: Where structural/thermal rules allow, mount the AP chassis **inside an insulated heated NEMA enclosure** or **outside the freezer ceiling/wall in an ambient mechanical plenum**, passing low-loss rated coax pigtails through **thermally sealed vapor-barrier penetrations** to cold-rated external antennas.',
      'Precondition & Risk Warning: Never drill unsealed holes into freezer insulated metal panels (creates ice-bridge rot and food-safety violations) or open an IP67 enclosure inside a humid loading dock before equalizing temperature—trapped moist air condenses on the PCB inside the freezer and causes corrosion/shorts.',
      'Deterministic Rollback: Keep spectrum baselines captured during *full production load* (all presses, robots, and welders active). If an enclosure heater or external pigtail fails, migrate the affected cell to a pre-staged spare rated AP/pigtail kit rather than bypassing seals with unrated commercial indoor APs.'
    ],
    cliConfigs: [
      {
        title: 'Spectrum & Non-Wi-Fi Duty-Cycle Inspection (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Inspect CleanAir / Spectrum Intelligence interferers & non-Wi-Fi duty cycle on factory AP
show ap dot11 5ghz cleanair device type all
show ap dot11 24ghz cleanair air-quality summary
show ap name AP-MFG-WELD02 dot11 5ghz cleanair interferer
show ap name AP-MFG-WELD02 auto-rf | include Utilization|Noise|Interference
!
! Verify persistent DFS / radar or wideband noise triggers forcing channel churn
show ap dot11 5ghz summary | include AP-MFG-WELD02`
      },
      {
        title: 'Cold Storage Link & Enclosure Thermal Engineering Checklist (Simulated)',
        platform: 'Engineering Acceptance Spec Template (Simulated — Device tested: 0)',
        code: `# Freezer Zone -25C Design Sheet (Verify against target vendor hardware datasheet!)
ZONE_ID:           WH03-FREEZER-A (-25 C continuous, -30 C blast zone)
AP_PLACEMENT:      Ambient roof deck plenum (+12 C) OR heated IP67 enclosure (-30 C rated)
COAX_PENETRATION:  LMR-400-equivalent low-loss plenum/cold-rated jumper, <= 1.5 m, vapor-sealed
ANTENNA_RATING:    -40 C to +70 C polycarbonate radome, UV/frost-shedding, external mount
CONNECTOR_SEAL:    Self-amalgamating butyl tape + silicone drip loop at every RF transition
PRESSURE_EQUALIZE: Gore/vent breather plug if manufacturer-approved for thermal cycling
BATTERY_ALERT:     Handheld scanners lose 25-50% runtime at -25 C; plan heated swap stations`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `cleanair air-quality summary` and `auto-rf` expose elevated non-Wi-Fi duty cycle and noise-floor jumps synchronized with welder/VFD cycles—conditions invisible to passive RSSI heatmaps alone.',
    comparisonTable: {
      title: 'Industrial Hazard Matrix: RF & Environmental Mitigations',
      headers: ['Industrial Hazard', 'RF / Physical Mechanism', 'Primary Diagnostic Tool', 'Engineering Mitigation'],
      rows: [
        ['VFD / Servo Motor Drives', 'Broadband impulsive EMI (mostly <3 GHz, some harmonics)', 'Real-time spectrum waterfall + duty cycle', 'Shielded VFD cables, ferrite chokes, 5/6 GHz migration, separation >= 2–3 m'],
        ['Arc / Spot Welding Cells', 'High-energy transient bursts raising noise floor 10–25 dB', 'Time-correlated spectrum sweep during weld pulse', 'External directional antennas outside spark envelope, robust retry/buffer app logic'],
        ['Stainless Washdown Box', 'Full metallic Faraday shielding (40+ dB block)', 'Before/after enclosure EIRP comparison', 'Bulkhead coax feedthrough + IP69K-rated external antennas'],
        ['-25°C Deep Freeze Airlock', 'Condensation shorts, frost attenuation, cracked plastics', 'Temp/humidity logger + datasheet spec audit', 'Remote ambient AP mounting, heated IP67 box, drip loops, cold-rated connectors']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Assembly line Wi-Fi disconnects every 45–90 seconds strictly during weekday shifts while overnight pings show 0% loss',
        causes: ['Active shift machinery (robotic spot welder, induction heater, VFD ramp-up) generates pulsed non-802.11 EMI saturating CCA/noise floor.', 'Passive site survey executed on Sunday missed production RF spectrum activity.'],
        resolution: ['Run spectrum analyzer sweeps *concurrently* with live machine cycle timestamps to correlate duty-cycle spikes with Wi-Fi retry bursts.', 'Move affected clients off congested 2.4 GHz onto cleaner 5/6 GHz channels, shield/ground offending VFD conduit, and reposition AP antennas outside direct EMI near-field.']
      },
      {
        symptom: 'Cold-storage APs repeatedly reboot or corrode internally after 4–6 months despite being inside "waterproof" plastic boxes',
        causes: ['Standard indoor AP rated 0–40°C suffered cold-soak boot failure or internal condensation during freezer defrost cycles.', 'Enclosure lacked thermostatic heater, vapor-sealed cable glands, or proper drip loop on coax pigtails.'],
        resolution: ['Replace unrated indoor hardware with vendor-certified industrial/cold-rated APs or relocate AP chassis into an ambient conditioned enclosure outside the cold room.', 'Inspect RF bulkhead connectors for oxidized green copper corrosion; replace jumpers and apply butyl + heat-shrink weatherproofing with downward drip loops.']
      }
    ],
    interviewQA: [
      { q: 'Why can’t a standard passive Wi-Fi survey detect a noisy Variable Frequency Drive (VFD) or arc welder?', a: 'B1-B2: Wi-Fi cards only decode Wi-Fi packets, not raw electrical noise. Senior Detail: Passive scanners measure 802.11 beacons and frame RSSI; non-802.11 EMI manifests only as raised noise floor, elevated CCA busy airtime, CRC errors, and frame retries. Only a real-time spectrum analyzer capturing raw FFT power density and duty cycle during *active* production runs can classify and locate the interferer.', difficulty: 'Senior' },
      { q: 'What is the danger of putting a regular indoor AP inside a sealed stainless-steel washdown box?', a: 'B1-B2: Metal blocks Wi-Fi completely and traps heat. Senior Detail: Stainless steel creates a Faraday cage attenuating RF by 30–50+ dB; any AP inside requires externally mounted bulkhead antennas via rated coax pigtails. Furthermore, sealed boxes trap AP heat (degrading silicon lifespan) unless thermally modeled, and indoor APs still fail cold-storage defrost thermal shock.', difficulty: 'Senior' },
      { q: 'In a -25°C freezer, why is mounting the AP outside the freezer with cold-rated external antennas often preferred over putting the AP inside?', a: 'B1-B2: It keeps delicate electronics warm and easy to service. Senior Detail: Placing the AP chassis inside an ambient ceiling plenum keeps silicon within operating specs, allows tool-free replacement without entering sub-zero PPE zones, avoids enclosure heater failures, and eliminates internal PCB condensation during defrost cycles—requiring only careful vapor-barrier sealing around low-loss coax penetrations.', difficulty: 'Principal' },
      { q: 'Why do operators complain about handheld scanner "Wi-Fi dying" at the end of shifts inside cold storage?', a: 'B1-B2: Freezing cold drains batteries fast, reducing radio power and causing disconnects. Senior Detail: Standard Li-ion cell internal resistance spikes sharply below -10°C, causing premature voltage sag under Wi-Fi TX bursts and cutting runtime by 25–50%. Always validate battery chemistry (cold-rated heated packs), sleep-state TX behavior, and warm swap logistics before blaming RF coverage.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Correlate Spectrum Duty Cycle & Cold-Storage Mounting Risk',
      objectives: ['Simulated spectrum noise log or sample CleanAir CSV', 'Vendor AP operating temperature datasheet'],
      steps: [
        'Compare RSSI vs SNR during an assumed -93 dBm quiet baseline versus a -76 dBm welder spike at identical -64 dBm signal.',
        'Draft an AP mounting decision sheet comparing heated internal IP67 enclosure vs remote ambient chassis + coax penetration.',
        'Specify cable-gland sealing, drip-loop geometry, and connector waterproofing steps for a food-grade defrost washdown zone.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9100 Access Points Documentation', url: REFS.c9100Support },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-scanners-agv-amr-legacy',
    title: 'Barcode Scanners (Zebra/Honeywell), AGV/AMR Safety Latency, Tablets & Legacy 802.11a/n Clients',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Design wireless policy, data rates, roaming timers, and airtime separation for mixed industrial client fleets: handheld barcode scanners, autonomous mobile robots (AGVs/AMRs), ruggedized tablets, and legacy 802.11a/b/g/n terminals.',
    tags: ['Zebra', 'Honeywell', 'AGV', 'AMR', 'Legacy Clients', 'Airtime', 'PS-Poll', 'Roaming'],
    overview: 'Industrial Wi-Fi rarely fails because of flagship laptops—it fails because **the least capable device drives the design**. Barcode scanners carry tiny internal antennas, low TX power, aggressive battery-saving sleep states, and proprietary roam thresholds. Meanwhile, AGVs/AMRs demand predictable sub-100 ms handoffs and low jitter, and a single legacy 802.11b/g/a client operating at 1–6 Mbps consumes orders of magnitude more airtime than a modern 802.11ax terminal transmitting the exact same payload.',
    keyConcepts: [
      { term: 'Client-Driven Roaming & Asymmetric TX Power', detail: 'In IEEE 802.11, **the client decides when to roam**—never the AP directly (802.11k/v only *assist* and *suggest*). Handheld scanners often wait until RSSI drops below manufacturer roam triggers (e.g., -70 to -75 dBm) before scanning, causing sticky-client stalls in long aisles unless tuned in MDM/Staging profiles.' },
      { term: 'AGV / AMR Safety vs Connectivity Separation', detail: 'NEVER treat corporate enterprise Wi-Fi as a primary hard-real-time safety emergency-stop (E-stop) loop. LiDAR/bumpers/safety PLCs handle immediate local collision stops; Wi-Fi carries fleet dispatch, telemetry, and non-safety-rated coordination subject to roaming/contention jitter.' },
      { term: 'Legacy 802.11a/b/g/n Airtime Tax', detail: 'A 1,500-byte frame sent at 1 Mbps (802.11b) consumes ~12+ ms of airtime versus <0.15 ms on 802.11ax. Even management beacons broadcast at the lowest mandatory basic rate; leaving 1/2/5.5/11 Mbps enabled starves warehouse channels of airtime.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical industrial voice/AGV latency budgets (<50 ms one-way jitter, <100 ms roam interruption) require explicit **end-to-end testing with the exact target scanner/AGV firmware**, Wi-Fi driver version, and roaming profile (e.g., FT 802.11r, OKC, or PSK).',
      'WLAN segmentation rule: Isolate legacy 802.11a/n scanners and safety-adjacent OT robots into dedicated **hidden or minimized SSIDs** with tuned channel widths (20 MHz only in 5 GHz for roaming speed & DFS prudence) and strict rate pruning (`12 Mbps` or `24 Mbps` minimum only AFTER verifying every legacy client supports it).',
      'Precondition & Risk Warning: Never globally enable WPA3-only, 802.11r-mandatory (non-adaptive/non-mixed), or disable legacy 2.4 GHz data rates across a live warehouse without a complete **MAC/OUI + driver audit**—older Zebra/Honeywell WinCE/Android devices silently drop offline or fail TLS negotiation.',
      'Deterministic Rollback: Pilot new driver/MDM roam thresholds (e.g., Roam Trigger, Scan Delta, Band Select) on 5–10 canary handhelds and 1–2 AGVs for a full production shift before mass pushing; retain previous XML/EMM profile package for instant scanner rollback.'
    ],
    cliConfigs: [
      {
        title: 'Dedicated Scanner / AGV WLAN Tuning (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Dedicated OT/Scanner WLAN minimizing roam latency & overhead
! WARNING: Verify target Zebra/Honeywell/AGV firmware supports 802.11r adaptive/FT before enabling
wlan WL-IND-SCAN 20 IND-SCAN-LAB
 no broadcast-ssid
 radio-policy dot11 5ghz
 security wpa psk set-key ascii 0 <VAULTED_LAB_PSK_ONLY>
 no security wpa akm dot1x
 security wpa akm psk
 security ft
 security ft adaptive
 no security pmf mandatory
 no shutdown
!
wireless profile policy POL-IND-SCAN
 vlan VLAN_OT_SCAN_210
 session-timeout 86400
 no passive-client
 no shutdown`
      },
      {
        title: 'Python Airtime Tax Estimator: Legacy vs Modern Clients (Simulated)',
        platform: 'Python 3.12+ (Simulated Calculation — Device tested: 0)',
        code: `# Illustrative 1500-byte payload airtime comparison (excludes contention/backoff variance)
def est_frame_us(payload_bytes: int, phy_mbps: float, overhead_us: float) -> float:
    return overhead_us + (payload_bytes * 8) / phy_mbps

scenarios = [
    ("802.11b legacy (1 Mbps)", 1.0, 314.0),
    ("802.11g/a min  (6 Mbps)", 6.0, 120.0),
    ("802.11a tuned (12 Mbps)", 12.0, 100.0),
    ("802.11n/ac   (144 Mbps)", 144.0, 90.0),
    ("802.11ax HE  (480 Mbps)", 480.0, 110.0),
]
for label, rate, oh in scenarios:
    print(f"{label:24s}: {est_frame_us(1500, rate, oh):8.1f} us/frame")
# Even 10% legacy traffic at 1 Mbps dramatically inflates channel busy time.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `est_frame_us(1500, 1.0, 314)` shows ~12,314 us (~12.3 ms) per single legacy 802.11b frame versus ~135 us on an illustrative 480 Mbps 802.11ax link—nearly two orders of magnitude airtime overhead difference.',
    comparisonTable: {
      title: 'Industrial Client Class Characteristics & Design Implications',
      headers: ['Client Class', 'Typical Antenna / EIRP', 'Roaming & Sleep Sensitivity', 'Recommended Band / Design Stance'],
      rows: [
        ['Rugged Handheld Scanner (Zebra/Honeywell)', 'Small internal; ~11–15 dBm EIRP', 'Aggressive power save; sticky unless MDM-tuned', '5 GHz primary, 20 MHz, single band preferred, test WMM-PS/PS-Poll'],
        ['AGV / AMR Fleet Robot', 'External roof dipole/omni; dual-antenna', 'Zero-tolerance for long DFS/EAP re-auth stalls', 'Dedicated non-DFS 5 GHz first; local LiDAR/PLC for safety E-stop'],
        ['Forklift Vehicle-Mount Terminal (VMT)', 'External high-gain mag/cab mount', 'Constant power, moves 10–15 km/h through zones', '5 GHz 20 MHz; verify cab steel shadowing & antenna placement'],
        ['Legacy 802.11a/b/g/n Terminal', 'Single-stream SISO, old TLS/WPA2-TKIP', 'High airtime cost; no 802.11r/k/v/6 GHz', 'Quarantine SSID/VLAN, sunset roadmap, prevent global rate starvation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'AGVs stall briefly and enter amber "lost comms" pause at the exact same aisle intersection despite strong RSSI',
        causes: ['802.1X EAP-TLS full re-authentication or DFS radar channel move causes >300–1,500 ms gap exceeding AGV heartbeat timer.', 'Sticky client refuses to roam until signal drops abruptly turning around a steel rack end-cap.'],
        resolution: ['Verify PMK/FT fast roaming completion in packet captures (Simulated/Lab OTA) and test non-DFS UNII-1/UNII-3 channel allocation for AGV zones.', 'Tune AGV Wi-Fi driver roam delta/threshold and place transitional AP coverage 10–15 m *before* sharp rack turns.']
      },
      {
        symptom: 'Newly deployed Zebra Android scanners report "Connected, no internet / slow WMS screens" randomly after waking from holster sleep',
        causes: ['WMM-Power Save / U-APSD or aggressive Doze mode mismatch with AP DTIM interval drops queued downlink frames.', 'Mismatched PMF (`required`) or 802.11v BSS Transition loop causes reconnect churn on older driver builds.'],
        resolution: ['Test disabling U-APSD or tuning DTIM period carefully on the scanner WLAN; update scanner Fusion/WLAN firmware package.', 'Pin the scanner fleet to validated AKM/PMF settings (`optional`/`disabled` only as documented transition exception while tracking remediation).']
      }
    ],
    interviewQA: [
      { q: 'Can you safely run a robot’s physical emergency-stop (E-stop) circuit solely over enterprise Wi-Fi?', a: 'B1-B2: No—Wi-Fi can experience interference and short delays, so safety stops must happen locally on the robot. Senior Detail: Standard IEEE 802.11 uses CSMA/CA contention in unlicensed spectrum with non-deterministic jitter, interference, and roam gaps. Functional safety (ISO 3691-4 / SIL / PL ratings) requires onboard fail-safe LiDAR, bumpers, and safety PLCs. Wi-Fi carries fleet coordination/dispatch with heartbeat fail-to-safe-stop logic.', difficulty: 'Senior' },
      { q: 'Why does a single legacy 802.11b barcode scanner slow down an entire warehouse full of Wi-Fi 6 laptops?', a: 'B1-B2: Slow devices take much longer to send each message, hogging the shared radio air. Senior Detail: Wi-Fi shares one RF channel sequentially. A 1 Mbps frame occupies ~12 ms of airtime compared to ~0.15 ms on HE MCS rates; additionally, leaving 1–11 Mbps basic rates active forces all management beacons and broadcast frames down to slow legacy speeds and activates 802.11g/n protection mechanisms.', difficulty: 'Senior' },
      { q: 'How do you manage Zebra/Honeywell roaming behavior when the client stays stuck on a weak AP at -76 dBm?', a: 'B1-B2: Tune the scanner’s own roaming rules in device management, not just the AP. Senior Detail: Roaming is client-initiated. In EMM/StageNow, calibrate roam trigger, scan threshold, signal delta, and band preference; ensure controller advertises 802.11k neighbor reports and clean cell overlap (no 20 dB gaps between APs) without cranking AP power asymmetrically.', difficulty: 'Principal' },
      { q: 'Why should we avoid 40 MHz or 80 MHz channels in a dense 5 GHz warehouse serving handheld scanners and AGVs?', a: 'B1-B2: Wider channels reduce usable non-overlapping channels and add noise. Senior Detail: Handheld scanners and AGVs need only modest throughput (hundreds of kbps to a few Mbps) but high reliability and clean roaming. Using 20 MHz channels doubles/quadruples channel reuse count, adds ~3–6 dB thermal noise-floor SNR margin over 40/80 MHz, cuts CCI, and speeds up off-channel background scanning.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build an Industrial Client Compatibility & Airtime Matrix',
      objectives: ['Target site inventory list (scanner models, OS builds, AGV radios, tablets)', 'Python airtime estimator'],
      steps: [
        'Classify every client by band support (2.4/5/6 GHz), 802.11k/v/r support, PMF capability, and minimum data rate.',
        'Quantify airtime savings when disabling 1/2/5.5/11 Mbps basic rates on 2.4 GHz and shifting scanners to 5 GHz 20 MHz.',
        'Define an EMM pilot group of 5 handheld scanners to soak-test any proposed FT/PMF/DTIM change before warehouse rollout.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Client Roaming & Policy Profile Guide', url: REFS.c9800Cg1715 },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-directional-antennas-aisles',
    title: 'Directional Antennas in Aisles: Patch, Stadium, Yagi, Downtilt & Waveguide Multipath Control',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Select, aim, tilt, and verify directional external antennas (narrow-beam aisle patch, stadium horn/sector, Yagi) to shape RF strictly along narrow warehouse aisles while suppressing upper-plenum spillover and orthogonal rack multipath.',
    tags: ['Directional Antennas', 'Patch', 'Yagi', 'Stadium', 'HPBW', 'Downtilt', 'Waveguide', 'Multipath'],
    overview: 'High-bay narrow aisles (2.5–3.5 m wide, 35–60 m long, 12–16 m tall) reward **pattern shaping over raw transmit power**. Directional antennas focus radiated energy along the aisle corridor—maximizing **antenna gain toward the scanner** while applying **10–20 dB rejection off-axis** to keep adjacent aisles isolated. Poorly chosen beamwidths or incorrect azimuth/elevation downtilt turn directional antennas into reflective ricochet cannons bouncing energy off top beams.',
    keyConcepts: [
      { term: 'Half-Power Beamwidth (HPBW) Matching', detail: 'HPBW defines the angle between the -3 dB points of the main lobe. Narrow aisles typically benefit from ~30–40° horizontal HPBW (e.g., narrow-aisle patch/horn) for side-wall rejection, whereas wide cross-docks or staging lanes suit ~60–75° wide-patch antennas.' },
      { term: 'Aisle Waveguide Effect & Polarization', detail: 'Facing steel racks and concrete floors act like an imperfect rectangular waveguide channeling energy further down the aisle than free-space predicts—requiring careful AP spacing (often 1 AP per 1–2 aisle segments depending on length/corners) and staggered end-cap alternation.' },
      { term: 'Elevation Downtilt Geometry', detail: 'End-cap mounted antennas aimed straight horizontally waste half their main lobe into the roof deck. Applying calculated mechanical downtilt steers the -3 dB upper edge below the far aisle top beam, putting the boresight centerline near operator height (1.5 m) around two-thirds down the cell.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Azimuth/elevation coverage maps depend strictly on the **exact antenna manufacturer `.ant`/3D radiation pattern file**, polarization orientation (vertical vs horizontal vs ±45° slant), and verified mounting height/bracket tilt—never assume generic "directional" gain equals aisle coverage.',
      'External antenna coax loss accounting: Every meter of jumper cable steals link budget symmetrically (TX and RX). At 5.5 GHz, thin RG-58 loses >1.0 dB/m whereas LMR-400-equivalent loses ~0.35 dB/m; always plug exact cable + connector insertion loss (~0.5 dB per connector pair) into controller EIRP/antenna-gain settings for regulatory compliance.',
      'Precondition & Risk Warning: High-gain directional antennas increase **EIRP** (`TX_power_dBm - cable_loss_dB + antenna_gain_dBi`). Exceeding country-specific regulatory EIRP ceilings (ETSI/FCC/local domain) by misconfiguring antenna gain in the WLC violates radio law and inflates plenum CCI.',
      'Deterministic Rollback: Document physical azimuth compass bearing, laser-measured tilt angle (digital inclinometer photo), and mounting height on every AP label at install. If RF bleed or a dead corner appears post-fill, adjust mechanical downtilt in controlled 3–5° increments while logging before/after passive walk deltas.'
    ],
    cliConfigs: [
      {
        title: 'External Directional Antenna Gain & Regulatory Setting (Catalyst 9800 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Configure EXACT net external antenna gain (antenna dBi minus jumper/connector loss)
! Value shown in half-dB units or dBi depending on release syntax; verify on target AP model!
ap name AP-WH01-AISLE04 dot11 5ghz shutdown
ap name AP-WH01-AISLE04 dot11 5ghz antenna ext-ant-gain 9
ap name AP-WH01-AISLE04 no dot11 5ghz shutdown
!
! Audit configured gain & resulting regulatory TX ceiling
show ap name AP-WH01-AISLE04 config slot 1 | include Antenna|Gain|Power|Channel`
      },
      {
        title: 'Python Mechanical Downtilt Calculator for End-Cap Aisle Patch (Simulated)',
        platform: 'Python 3.12+ (Simulated Geometry Helper — Device tested: 0)',
        code: `import math

def tilt_angle_deg(mount_h_m: float, target_h_m: float, target_dist_m: float) -> float:
    return math.degrees(math.atan2(mount_h_m - target_h_m, target_dist_m))

mount_h = 8.5      # End-cap bracket height (clear of forklift loads where possible)
scanner_h = 1.5    # Handheld barcode operator height
cell_len = 32.0    # Target boresight distance down the aisle
v_hpbw = 35.0      # Assumed vertical half-power beamwidth (degrees)

boresight = tilt_angle_deg(mount_h, scanner_h, cell_len)
upper_3db_hit_m = (mount_h - scanner_h) / math.tan(math.radians(max(boresight - v_hpbw/2, 1.0)))
print(f"Boresight downtilt: {boresight:.1f} deg | Upper -3dB hits floor at ~{upper_3db_hit_m:.1f} m")
print("Tip: Confirm -3dB upper edge does NOT bounce directly off overhead steel trusses.")`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): At 8.5 m mount height aiming to 1.5 m scanner height 32 m down-aisle, `tilt_angle_deg` yields ~12.3° mechanical downtilt; verify with inclinometer and physical APoS walk because steel uprights bend theoretical free-space lobes.',
    comparisonTable: {
      title: 'Warehouse Antenna Types & Optimal Use Cases',
      headers: ['Antenna Type', 'Typical H / V HPBW', 'Typical Gain (5 GHz)', 'Best Warehouse Use Case & Caveat'],
      rows: [
        ['Internal / External Omni', '360° / ~40–60°', '2–6 dBi', 'Low-bay (<6 m) open packing/office; poor choice at 14 m over racks'],
        ['Wide Sector / Patch', '60–75° / 55–70°', '6–9 dBi', 'Cross-docks, staging aprons, wide pick aisles; moderate cross-bleed'],
        ['Narrow-Aisle Patch / Horn', '25–40° / 25–40°', '9–13 dBi', 'High-bay narrow aisles (2.5–3.5 m); requires accurate tilt & bracket torque'],
        ['Yagi / End-Fire Array', '20–35° / 20–35°', '11–14 dBi', 'Very long single narrow corridors or outdoor dock links; sharp side nulls']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Directional aisle patch covers the first 15 m well, then drops sharply while APs on the opposite aisle show high utilization',
        causes: ['Antenna tilted *too steeply* downward (overshooting straight into the concrete slab), OR mounted inverted/rotated 90° swapping horizontal vs vertical beamwidth.', 'Bracket vibrated loose from overhead crane/forklift impact, drifting azimuth into steel rack uprights.'],
        resolution: ['Inspect physical polarization markings/UP arrow on radome and measure tilt with a digital inclinometer against the design sheet.', 'Check mounting bracket locking nuts/anti-vibration washers and re-walk aisle comparing against saved APoS trace.']
      },
      {
        symptom: 'Adjacent aisle clients connect to the AP behind their back rack instead of their own aisle AP',
        causes: ['Insufficient front-to-back ratio on a low-isolation patch antenna or reflective steel wall behind the end-cap bouncing back-lobe energy.', 'Rear aisle AP placed too close to a reflective rollup dock door or metal mezzanine panel.'],
        resolution: ['Verify antenna front-to-back (F/B) spec (>=18–25 dB preferred) and check standoff distance from reflective steel rear walls.', 'Stagger APs on alternating end-caps (Aisle 1 North, Aisle 2 South) so rear lobes fall away from active intersections.']
      }
    ],
    interviewQA: [
      { q: 'Why do engineers alternate directional AP mounting between North and South end-caps on adjacent aisles?', a: 'B1-B2: It stops neighboring APs from shouting right next to each other. Senior Detail: Alternating end-caps physically maximizes separation between co-facing antennas, exploits each antenna’s front-to-back rejection ratio (often 18–25 dB), spreads cabling diversity across IDF zones, and reduces the likelihood that a single forklift/end-cap strike wipes out adjacent aisle coverage.', difficulty: 'Principal' },
      { q: 'What happens if an installer accidentally rotates an asymmetric 30° x 60° patch antenna by 90 degrees?', a: 'B1-B2: The beam becomes too wide sideways and too narrow down the aisle. Senior Detail: Swapping the 30° horizontal / 60° vertical planes turns the pattern into 60° wide (bleeding heavily into adjacent aisles and causing CCI) and 30° vertical (creating a short hot spot right under the AP and a dead zone halfway down the aisle). Always confirm orientation arrows and UP markings.', difficulty: 'Senior' },
      { q: 'Why is the "aisle waveguide effect" both a blessing and a trap?', a: 'B1-B2: Metal racks funnel Wi-Fi nicely down one aisle, but signals also bounce around unpredictably. Senior Detail: Reflective rack walls extend longitudinal aisle range past simple FSPL models, allowing fewer APs per straight corridor—yet those same reflections amplify multipath distortion, extend energy across cross-aisle gaps to create distant CCI, and abruptly vanish when steel bays stand empty or open into a cross-dock.', difficulty: 'Principal' },
      { q: 'When configuring external antenna gain on a Cisco Catalyst 9800, what exact number should you enter?', a: 'B1-B2: The antenna gain minus the signal lost in cables and connectors. Senior Detail: Regulatory EIRP checks calculate `TX_power + net_antenna_gain`. Subtract verified jumper coax attenuation at the target frequency (e.g., 5.5 GHz) plus connector insertion losses from the antenna’s peak dBi spec—without over-subtracting, which would illegally exceed FCC/ETSI EIRP limits.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Design End-Cap Directional Aiming & EIRP Compliance Sheet',
      objectives: ['Tilt calculator Python snippet', 'Representative 35 m aisle schematic (10 m rack height)'],
      steps: [
        'Calculate optimal downtilt for a 7 m end-cap mount and an 11 m truss mount aiming at 1.5 m operator height 25 m down-aisle.',
        'Compute exact regulatory net gain for an 11 dBi patch connected via 3 m of LMR-400 (0.35 dB/m @ 5.5 GHz) and two connectors (0.5 dB each).',
        'Document a physical installation photo checklist: UP arrow orientation, compass azimuth, inclinometer tilt, drip loop, and anti-vibration lock washer.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9100 Access Points Documentation', url: REFS.c9100Support },
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-survey-methodology-workflow',
    title: 'Wireless Site Survey Methodology: Predictive vs Passive vs Active vs APoS vs Post-Install Validation',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute an industry-standard, tool-agnostic (Ekahau-equivalent concepts without proprietary UI coupling) five-stage RF survey lifecycle tailored to industrial warehouses and complex enterprise campuses.',
    tags: ['Site Survey', 'Predictive', 'Passive', 'Active', 'APoS', 'Validation', 'Attenuation Calibration'],
    overview: 'Not all "site surveys" measure the same reality. Treating a 30-minute CAD-based **predictive model** as equal to a **physical AP-on-a-Stick (APoS)** or **post-install validation walk** is the single most common root cause of failed warehouse rollouts. Each survey phase answers a distinct engineering question and carries explicit blind spots.',
    keyConcepts: [
      { term: 'Predictive Model (Design Hypothesis)', detail: 'Software simulation built from scaled floorplans, wall/rack attenuation guesses, and 3D antenna patterns. Fast for BOM budgeting and initial AP counts—**never** valid standalone proof inside steel racking, cold storage, or historic masonry without physical calibration.' },
      { term: 'Attenuation Calibration & APoS (Pre-Install Truth)', detail: 'Mount a **production-identical AP + exact antenna model** on a tripod/scissor-lift pole at real planned height/tilt, lock Tx power/channel, and measure real propagation through live racks/walls. APoS replaces guesses with measured path loss.' },
      { term: 'Passive vs Active vs Post-Install Validation', detail: '**Passive** listens to all nearby beacons/noise/CCI across channels (never associates). **Active** associates a client adapter to measure real association, DHCP, ping/throughput, and roaming transitions. **Post-install validation** audits the *final built* network under full RF/RRM load.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Consumer USB/laptop NICs typically exhibit +2 to +6 dB *better* sensitivity and antenna efficiency than ruggedized handheld scanners. Always document the exact survey adapter model and apply an explicit **client offset** (or walk directly with the target scanner/diagnostic app) before declaring pass/fail.',
      'Calibration rule: Before trusting any predictive model, measure actual attenuation of every unique wall/rack/door type using a calibrated test AP + survey adapter (standing directly on both sides at equal distance) and overwrite default software wall dB assumptions.',
      'Precondition & Risk Warning: Never conduct APoS using an *omnidirectional* AP when the design calls for a *directional* patch, never leave survey APs on auto-power/auto-channel, and follow scissor-lift/fall-arrest/warehouse aisle lockout procedures strictly during high-bay walks.',
      'Deterministic Rollback: Version every survey project artifact (`v1_pred`, `v2_apos_calib`, `v3_post_install_raw`) with immutable raw measurement walks, floorplan scale checkpoints (verified with laser distometer across >= 20 m span), and timestamps—enabling objective re-baseline if inventory layout changes.'
    ],
    cliConfigs: [
      {
        title: 'APoS Test AP Fixed Configuration Template (Catalyst 9100 Autonomous/Site Prep — Simulated)',
        platform: 'Cisco Catalyst 9800 / APoS Bench Controller (Simulated — Device tested: 0)',
        code: `! Lock APoS test AP to fixed channel & exact design EIRP — NEVER use Auto-RF during APoS!
ap name AP-APOS-TEST01 dot11 5ghz shutdown
ap name AP-APOS-TEST01 dot11 5ghz channel 36
ap name AP-APOS-TEST01 dot11 5ghz channel-width 20
ap name AP-APOS-TEST01 dot11 5ghz txpower 4
! Verify actual radiated power matches planned design EIRP (e.g., 14 dBm conducted)
ap name AP-APOS-TEST01 no dot11 5ghz shutdown
show ap name AP-APOS-TEST01 config slot 1 | include Channel|Tx Power|Width`
      },
      {
        title: 'Tool-Agnostic Survey Artifact & Quality Audit Script (Simulated)',
        platform: 'Python 3.12+ Survey QA Checklist Validator (Simulated — Device tested: 0)',
        code: `survey_meta = {
    "stage": "APoS_PreInstall",
    "scale_verified_laser_m": 25.4,     # Must measure >= 15-20 m reference span!
    "adapter_offset_db": -4.0,          # Survey NIC vs target Zebra scanner offset
    "tx_power_locked": True,
    "exact_target_antenna": True,
    "rack_fill_pct": 75,
    "spectrum_sweep_during_prod": True,
    "raw_walk_points_aisle_min": 42,
}
blockers = []
if not survey_meta["tx_power_locked"]: blockers.append("TX power was not locked")
if not survey_meta["exact_target_antenna"]: blockers.append("Wrong antenna used")
if survey_meta["scale_verified_laser_m"] < 15.0: blockers.append("Floorplan scale span too short")
if survey_meta["rack_fill_pct"] < 60: blockers.append("Low rack occupancy risk — add holdback!")
print("SURVEY QA:", "PASS" if not blockers else f"REJECT -> {blockers}")`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): QA check validates scale calibration span, locked Tx power, antenna match, client offset, and production rack fill state—flagging under-populated or uncalibrated walks before BOM procurement.',
    comparisonTable: {
      title: 'Five-Stage Enterprise & Industrial Survey Lifecycle',
      headers: ['Survey Type', 'Associates?', 'Primary Question Answered', 'Key Blind Spot / Limitation'],
      rows: [
        ['1. Predictive Model', 'No (simulated)', 'Rough AP count, budget BOM, zoning sketch', 'Guessed wall/rack dB; misses EMI & real mounting obstacles'],
        ['2. Wall/Rack Calibration', 'No (passive spot)', 'Real dB loss of fire walls, racks, freezer doors', 'Does not capture full-floor CCI or roaming paths'],
        ['3. APoS (AP-on-a-Stick)', 'Optional (passive + spot active)', 'True cell footprint of exact AP+antenna at height', 'Time-consuming; misses multi-AP aggregate CCI unless overlapped'],
        ['4. Active Survey', 'Yes (associated client)', 'Roaming latency, DHCP, throughput, packet loss', 'Single-client snapshot; blind to non-associated rogue/CCI APs'],
        ['5. Post-Install Validation', 'Yes (both passive & active)', 'Does built network meet contracted SLA criteria?', 'Snapshot in time; must note rack fill % & active shift load']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Predictive heatmap looked green everywhere, yet post-install APs miss coverage goals by 10–14 dB across every room',
        causes: ['Floorplan imported without laser-verified scale (e.g., 20% scale error dramatically skews FSPL calculations).', 'Default drywall/glass wall objects applied to foil-lined cold-room panels, double-pane low-E glass, or reinforced rebar concrete.'],
        resolution: ['Re-scale floorplan across a long interior column span (>=20 m) verified with a laser distometer.', 'Measure real attenuation of each barrier type on-site and update custom wall profiles before re-running placement.']
      },
      {
        symptom: 'Contractor delivers only a passive walk showing solid -60 dBm everywhere, yet voice/WMS apps still fail',
        causes: ['Passive walk never tested client association, DHCP, RADIUS auth, uplink asymmetry, or live roaming handoff.', 'No spectrum sweep captured non-Wi-Fi EMI duty cycle during active shift hours.'],
        resolution: ['Demand paired **Passive + Active + Spectrum** deliverables with exact client offset calibration noted.', 'Inspect packet retries and auth latencies during peak production shift windows.']
      }
    ],
    interviewQA: [
      { q: 'Why do you need BOTH a passive and an active survey during post-install validation?', a: 'B1-B2: Passive checks all radio signals and interference; active checks how a real device actually connects and roams. Senior Detail: Passive walks reveal primary/secondary RSSI across every AP, channel overlap (CCI), noise floor, and rogue transmitters—things an associated client cannot scan completely. Active walks prove end-to-end association, 802.1X auth, DHCP, jitter/throughput, and real roam handoff behavior.', difficulty: 'Senior' },
      { q: 'What is "client offset" in a wireless survey and what happens if you forget it?', a: 'B1-B2: Laptops have better Wi-Fi radios than small scanners, so you must adjust the map down. Senior Detail: High-end multi-antenna survey adapters often see signals 2–6 dB stronger than embedded industrial barcode scanners. Ignoring offset makes a marginal -69 dBm scanner zone look like a passing -64 dBm on the laptop heatmap—guaranteeing floor-level drops.', difficulty: 'Principal' },
      { q: 'Why must floorplan scale be verified over a 20 m+ span rather than across a 0.9 m doorway?', a: 'B1-B2: Small measurement errors multiply massively across a huge warehouse. Senior Detail: A ±5 cm mistake on a 0.9 m door creates a ~6% scale error, distorting a 120 m warehouse by over 7 meters—skewing predicted AP counts, slant ranges, and aisle cell overlap significantly.', difficulty: 'Senior' },
      { q: 'When is skipping APoS defensible versus irresponsible?', a: 'B1-B2: Safe in simple repeated offices; dangerous in metal warehouses or tricky historic buildings. Senior Detail: Predictive-only designs can be defensible in standardized drywall offices where previous floors were already calibrated. Skipping APoS in high-bay steel racking, cold storage, ATEX/hazardous zones, concrete bunkers, or custom directional antenna retrofits transfers design risk straight onto the customer.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Build a Five-Stage Survey Acceptance Checklist (Tool-Agnostic)',
      objectives: ['Sample floorplan PDF/CAD', 'Python QA script above'],
      steps: [
        'Define exact deliverables required from a survey team for each of the 5 stages (file formats, raw walk logs, spectrum CSV, mount photos).',
        'Calculate the RF impact of forgetting a -4 dB handheld offset against a -65 dBm planning target.',
        'Draft the floorplan laser-scaling and wall-attenuation calibration procedure (measuring 3 distinct barrier types).'
      ]
    },
    references: [
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-capacity-poe-cabling-accept',
    title: 'Industrial Capacity, PoE/802.3bt Cabling Limits, Cat6A/mGig & Contractual SLA Acceptance Criteria',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer physical power/cabling infrastructure (Cat6A, mGig, IEEE 802.3at/bt DC loop resistance, bundle derating, fiber IDF links) and write unambiguous, measurable contractual SLA acceptance criteria for industrial Wi-Fi builds.',
    tags: ['PoE', '802.3bt', 'Cat6A', 'mGig', 'Cabling', 'Fiber', 'SLA', 'Acceptance Criteria'],
    overview: 'Even the finest RF design fails on the factory floor if **APs brown out under PoE load**, **Cat6 runs exceed 100 m** inside massive high-bay ceiling trays, or **contracts say "100% Wi-Fi coverage"** without defining signal height, adapter offset, secondary coverage, channel width, or rack occupancy. Physical Layer 1 discipline and legally testable acceptance language protect both uptime and budget.',
    keyConcepts: [
      { term: 'IEEE 802.3at vs 802.3bt Power & DC Loop Resistance', detail: 'Wi-Fi 6E/7 tri-radio APs often require **802.3bt Class 6 (60 W PSE / ~51 W PD)** to avoid disabling 6 GHz radios, spatial streams, or USB/IoT ports. High ambient ceiling temperatures (40–60°C near roofs) plus dense PoE cable bundles elevate copper DC resistance, increasing insertion loss and cable heat—requiring **23 AWG Cat6A** (or shorter runs / bundle sizing) and derating.' },
      { term: '100 m Channel Limit & Industrial IDF Reach', detail: 'Standard IEEE 802.3 twisted-pair channel max is **100 m** (90 m permanent link + 10 m patch cords), with **shorter effective reach** when ambient roof-truss temps exceed 20°C (typically derating up to 10–15% at 50–60°C per TIA/ISO tables). Large warehouses require climate-controlled wall-mount fiber IDFs or industrial switches close to aisles.' },
      { term: 'Testable Contractual SLA Metrics', detail: 'Never sign vague clauses ("good signal everywhere"). Specify **primary/secondary RSSI at X height**, **client adapter model/offset**, **SNR assumption**, **max CCI overlap count**, **max packet loss/roam gap**, **rack fill %**, and **remediation timelines/retention holdback**.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical enterprise acceptance criteria specify coverage percentiles (e.g., **>=95–98% of designated aisle/work area**) rather than literally "100% under every steel forklift column", along with **secondary coverage** (N+1 AP failure survivability) and explicitly excluded areas (inside closed elevator shafts, electrical vaults).',
      'PoE budget & redundancy engineering: Never size switch PSU budgets assuming 15 W per AP. Calculate worst-case **full 802.3bt PD draw + 20% thermal/headroom margin**, and validate dual PSU redundancy (`N+1` or `1+1`) so a single power-supply failure does not drop half a warehouse aisle zone.',
      'Precondition & Risk Warning: Never push high-current 802.3bt (up to 90 W) across uncertified **CCA (Copper-Clad Aluminum)** cabling or tightly cinched 100-cable trays inside 55°C steel roof decks—causes fire-code violations, connector arcing on hot-unplug, and silent 100 Mbps/radio brownouts.',
      'Deterministic Rollback: Require Fluke-style certified permanent-link copper test PDFs (NEXT, Return Loss, Length, DC Resistance Unbalance) and switch `show power inline` audits before hanging APs; isolate failing runs cleanly on tagged patch ports and switch over to spare conduit drops rather than splicing mid-span.'
    ],
    cliConfigs: [
      {
        title: 'Switch PoE / 802.3bt & mGig Verification (Catalyst 9300 IOS-XE 17.12+ — Simulated)',
        platform: 'Cisco Catalyst 9300 IOS-XE 17.12+ (Simulated — Device tested: 0)',
        code: `! Verify actual negotiated PoE class, mGig speed & chassis power headroom
show power inline summary
show power inline module 1 detail | include Interface|Admin|Oper|Power|Class
show interface status | include AP-WH01
! Confirm AP did NOT fall back to low-power mode (802.3af/at degrading radios!)
show ap name AP-WH01-A04 summary
show cdp neighbors detail | section AP-WH01-A04`
      },
      {
        title: 'Contractual Warehouse Wi-Fi SLA Acceptance Clause Template (Simulated)',
        platform: 'Engineering Procurement Schedule (Simulated — Device tested: 0)',
        code: `CLAUSE 4.2 — ACCEPTANCE CRITERIA (ILLUSTRATIVE TEMPLATE; TAILOR PER SITE):
- Test Height & Adapter: 1.5 m AGL; calibrated target scanner OR survey NIC w/ agreed -X dB offset
- Rack State: Minimum 75% representative SKU occupancy (else 20% holdback + re-walk)
- Coverage Target: >= 97% primary (assumption e.g. -67 dBm), >= 90% secondary (-72 dBm)
- Signal Quality: SNR >= 20 dB assuming quiet baseline; CCI <= 2 co-channel APs above -85 dBm
- Roaming & Loss: Active walk ping loss < 1% (64B @ 10pps); roam gap < 150 ms target client
- Layer 1 Gate: 100% Cat6A copper test certs (<= 90 m perm link) + full 802.3bt power reserve
- Spectrum Proof: Waterfall sweep captured during >= 2 hrs active production shift`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show power inline detail` confirms negotiated IEEE 802.3bt Class 6/8 power and mGig link rates across warehouse AP drops, preventing silent radio/stream downgrades on high-bay Wi-Fi 6E/7 APs.',
    comparisonTable: {
      title: 'PoE Standards & Industrial AP Operational Impact',
      headers: ['PoE Standard / Class', 'Max PSE / PD Power', 'Typical Industrial AP Impact', 'Cabling / Thermal Guidance'],
      rows: [
        ['802.3af (Class 3)', '15.4 W / 12.95 W', 'Insufficient for modern enterprise APs (fails boot or drops radios)', 'Legacy phones/sensors only'],
        ['802.3at (Class 4)', '30 W / 25.5 W', 'May force tri-radio Wi-Fi 6E/7 APs into 2x2 or disable 6 GHz / USB', 'Cat6 min; verify roof heat derating'],
        ['802.3bt Type 3 (Class 6)', '60 W / 51 W', 'Full dual/tri-radio Wi-Fi 6E/7 operation on most enterprise APs', '23 AWG Cat6A strongly recommended'],
        ['802.3bt Type 4 (Class 8)', '90 W / 71.3 W', 'Heavy industrial/heated enclosures or high-power multi-radio APs', 'Cat6A + strict bundle/temp derating']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly installed Wi-Fi 6E/7 APs come online and serve clients but report missing 6 GHz radio or "Low Power Mode" alerts',
        causes: ['Switch port only delivers 802.3af/at (15–30 W) due to outdated switch hardware, exhausted PSU budget, or missing LLDP 4-pair negotiation.', 'Excessive DC loop resistance on long/hot Cat5e run triggers PSE voltage drop under peak load.'],
        resolution: ['Audit `show power inline` and confirm LLDP-MED power negotiation is enabled on the switchport.', 'Verify cable length/temperature certification, move AP onto 802.3bt UPOE/UPOE+ ports, and verify chassis PSU redundancy.']
      },
      {
        symptom: 'Remote dock AP flaps link up/down every afternoon during peak summer heat',
        causes: ['Run exceeds 100 m (e.g., 118 m) passing through an unconditioned 55–60°C steel roof truss, failing high-temp insertion loss margin.', 'Marginal punch-down termination or CCA cable expands thermally.'],
        resolution: ['Test permanent link with a certified copper analyzer and locate exact fault distance.', 'Deploy a ruggedized fiber-fed industrial switch (DIN-rail) closer to the dock bay so final copper drop stays <= 60–75 m.']
      }
    ],
    interviewQA: [
      { q: 'Why does high ambient ceiling temperature shorten the maximum allowable Cat6A PoE cable length?', a: 'B1-B2: Hot copper resists electricity more, weakening data and power faster. Senior Detail: Attenuation (insertion loss) rises with temperature—typically ~0.4% per °C for copper twisted-pair. At 55–60°C in a steel warehouse roof deck (plus internal 802.3bt bundle self-heating), TIA/ISO derating reduces maximum safe permanent-link length from 90 m down toward ~75–80 m.', difficulty: 'Senior' },
      { q: 'Why should a contract NEVER say "100% Wi-Fi coverage at -65 dBm everywhere"?', a: 'B1-B2: It is vague and impossible to verify fairly. Senior Detail: Without defining measurement height, exact test NIC/offset, primary vs secondary percentile (e.g., 97% of active aisles), excluded structural zones, channel width, noise floor, and rack occupancy state, vendors can pass using a laptop in an empty hall—or disputes stall sign-off indefinitely.', difficulty: 'Senior' },
      { q: 'What happens if an AP needing 802.3bt (51 W PD) plugs into an older 802.3at (25.5 W PD) switchport?', a: 'B1-B2: It turns on in a cut-down mode with fewer radios or slower speeds. Senior Detail: Most enterprise APs gracefully boot in degraded power mode—shutting off USB/IoT ports, reducing spatial streams (e.g., 4x4 down to 2x2), dropping Ethernet speed, or disabling the 6 GHz radio entirely. Always check WLC `power-mode` telemetry post-cutover.', difficulty: 'Senior' },
      { q: 'Why is 23 AWG Cat6A preferred over thinner Cat5e for 802.3bt 60–90 W warehouse AP deployments?', a: 'B1-B2: Thicker copper wastes less power as heat and handles multi-gigabit speeds better. Senior Detail: Larger conductor diameter lowers DC loop resistance, cutting I²R voltage drop/heat dissipation in tightly bundled trays, improving DC resistance unbalance margins, and enabling clean 2.5G/5G mGig signaling up to full rated lengths.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Audit a 48-Port Switch PoE Budget & Write SLA Acceptance Clauses',
      objectives: ['Switch PSU matrix (e.g., 715 W / 1100 W dual PSU)', 'Sample 24-AP warehouse zone BOM'],
      steps: [
        'Calculate total PoE draw for 24 APs at 802.3bt Class 6 (51 W PD / 60 W PSE) vs Class 4 (30 W PSE) with 20% headroom and N+1 PSU failover.',
        'Identify any AP drops exceeding 85 m in hot roof trusses and mark candidates for intermediate fiber IDFs.',
        'Draft a 6-bullet measurable SLA acceptance schedule removing all subjective adjectives ("strong", "fast", "seamless").'
      ]
    },
    references: [
      { label: 'IEEE 802.3bt Four-Pair PoE Standard', url: REFS.ieee8023bt },
      { label: 'Cisco Catalyst 9100 Access Points Documentation', url: REFS.c9100Support },
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-challenge-contractor-design',
    title: 'Auditing & Challenging Flawed Contractor Wi-Fi Designs: Red Flags, Evidence & Rejection Workflow',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Conduct forensic peer reviews of third-party system-integrator wireless proposals—identifying classic cost-cutting defects (omni APs at 14 m, generic wall dB values, missing APoS, zero secondary coverage, fake scale) and issuing defensible technical rejection memos.',
    tags: ['Design Review', 'Vendor Audit', 'Red Flags', 'APoS', 'Omni Trap', 'Secondary Coverage', 'Governance'],
    overview: 'Integrators under bid pressure routinely ship **minimum-AP predictive PDFs** built in two hours: internal omnis stuck on 14 m trusses, 3 dB default walls replacing steel racks, 40/80 MHz channels inflating predicted throughput, zero secondary redundancy, and pretty green screenshots with no legend. A Principal Wireless Architect protects the business by auditing **assumptions and raw data**—never just glossy summary slides.',
    keyConcepts: [
      { term: 'Classic Warehouse Design Red Flags', detail: 'Red flags demanding immediate pause: ceiling-mounted internal omnis >10 m over racking; missing floorplan scale proof; generic drywall objects used for metal shelving/freezer doors; no secondary coverage view (single-AP failure creates blackouts); 80 MHz channels in scanner zones.' },
      { term: 'Raw Project File vs Locked PDF', detail: 'A static PDF heatmap hides RF cheat codes—such as AP power pinned to illegal 27–30 dBm, cutoff sliders lowered from -65 dBm to -75 dBm to paint floors green, or missing client offsets. Always mandate delivery of the **native editable survey project file** plus raw walk data.' },
      { term: 'Constructive Technical Rejection Memo', detail: 'Reject designs strictly with **quantified physics and risk statements** (impact on SKU fill state, single-AP failure blast radius, EIRP law, switch PoE gap)—never personal friction. Provide the exact remediation delta required to pass gate review.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Never reject a design solely by demanding "more APs" without proof—too many poorly placed omni APs *worsen* CCI. Challenge **antenna pattern selection, placement geometry, attenuation assumptions, and single-failure survivability** backed by calculations or APoS tests.',
      'Legend inspection discipline: First check every heatmap’s **scale bar, frequency band (2.4 vs 5 vs 6 GHz), threshold cutoff, signal metric (primary vs secondary vs SNR), and Tx power setting**. Vendors frequently show 2.4 GHz predictive coverage (propagates farther) to imply warehouse readiness while hiding failing 5/6 GHz cells.',
      'Precondition & Risk Warning: Signing off a flawed design locks PO funds into wrong AP SKUs (internal vs external antenna), wrong mounting steelwork, and undersized switch PoE budgets—turning a $5k APoS omission into a $250k+ scissor-lift rip-and-replace.',
      'Deterministic Rollback: Insert a formal **Stage-Gate Design Sign-Off Freeze** between Design Review and Material Procurement; prohibit AP/switch ordering until open Critical/High RF audit findings are closed with written evidence or signed Executive Risk Acceptance.'
    ],
    cliConfigs: [
      {
        title: 'Python Automated Vendor Design Audit Scorer (Simulated)',
        platform: 'Python 3.12+ Governance Audit Helper (Simulated — Device tested: 0)',
        code: `submission = {
    "native_project_included": False,
    "heatmap_legend_shows_band_and_cutoff": True,
    "omni_above_10m_over_racks": True,
    "apos_performed_in_metal_racks": False,
    "secondary_coverage_map_shown": False,
    "channel_width_5ghz_mhz": 80,
    "poe_8023bt_switch_audit": False,
    "tx_power_realistic_dbm": 23,       # Suspiciously high for handheld symmetry!
}
red_flags = []
if not submission["native_project_included"]: red_flags.append("CRITICAL: Native survey project withheld")
if submission["omni_above_10m_over_racks"]: red_flags.append("CRITICAL: Internal omni >10m over racking")
if not submission["apos_performed_in_metal_racks"]: red_flags.append("CRITICAL: No APoS inside steel racking")
if not submission["secondary_coverage_map_shown"]: red_flags.append("HIGH: Zero secondary N+1 coverage proof")
if submission["channel_width_5ghz_mhz"] > 20: red_flags.append("HIGH: >20MHz width risks CCI/DFS in warehouse")
if submission["tx_power_realistic_dbm"] > 17: red_flags.append("HIGH: Asymmetric AP Tx >17 dBm hides weak handheld uplink")
print(f"AUDIT RESULT: {len(red_flags)} findings -> REJECT UNTIL REMEDIATED")
for f in red_flags: print(" -", f)`
      },
      {
        title: 'Formal Design Audit Rejection Memo Excerpt (Simulated)',
        platform: 'Architecture Review Board Template (Simulated — Device tested: 0)',
        code: `DECISION: CONDITIONAL HOLD (Do NOT release AP/Cabling PO)
FINDING-01 (Critical): Proposed 28x internal-omni APs @ 14m trusses over 12m metal racks.
  Risk: Severe upper-plenum CCI + floor-level aisle shadows once rack fill >70%.
  Action: Redesign w/ external directional aisle patches; execute APoS in 3 representative bays.
FINDING-02 (High): Predictive PDF omits legend cutoff, antenna tilt, and native project file.
  Action: Supply editable native project, laser-verified scale proof, and rack attenuation specs.
FINDING-03 (High): 5 GHz modeled at 23 dBm EIRP / 80 MHz width; scanners transmit ~12 dBm.
  Action: Re-model at 14-17 dBm / 20 MHz showing Primary (-67 dBm) & Secondary (-72 dBm) separately.`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Audit scorer flags 6 concrete technical defects (missing native file, omni-over-rack geometry, absent APoS, no secondary view, 80 MHz width, asymmetric 23 dBm Tx) establishing an indisputable technical hold.',
    comparisonTable: {
      title: 'Contractor Shortcut vs Principal Engineer Counter-Check',
      headers: ['Flawed Vendor Claim / Shortcut', 'Hidden Cost / Failure Risk', 'Principal Audit Verification Question'],
      rows: [
        ['"Our predictive AI tool guarantees accuracy"', '3 dB drywall model fails on steel pallets', 'Where is the calibrated on-site attenuation measurement table?'],
        ['"One omni AP covers 2,000 m² from 14 m up"', 'Plenum CCI + dead corners under full racks', 'Show floor-height 5 GHz SNR + neighbor overlap at 80% full rack!'],
        ['"Coverage shown green (no legend)"', 'Cutoff lowered to -75 dBm or 2.4 GHz band used', 'Re-export separate 5 GHz / 6 GHz legends with numeric dBm bars'],
        ['"We will tune Tx power up after go-live"', 'Asymmetric uplink breaks handheld scanners', 'Show design link budget assuming 12 dBm client TX right now']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Vendor pushes back insisting "APoS costs extra and isn’t in the base bid" while procurement presses to sign immediately',
        causes: ['Under-scoped RFP lacked mandatory APoS deliverables, allowing lowest bidder to omit engineering validation.'],
        resolution: ['Present management with the cost asymmetry ($8k–$15k targeted APoS across 3 worst-case bays vs $150k–$300k rework/downtime risk).', 'Offer a risk-sharing alternative: fund a small fixed-fee APoS phase first, or insert a 25% payment holdback contingent on full-rack post-install pass.']
      },
      {
        symptom: 'Received heatmap passes primary coverage easily, yet single AP maintenance reboot disconnects an entire packing zone',
        causes: ['Zero secondary coverage validation; design optimized minimum AP count rather than N+1 operational continuity.'],
        resolution: ['Demand per-AP "AP-off simulation" / secondary signal view showing continuous coverage for business-critical picking/AGV zones.', 'Add targeted fill APs or tighten directional overlap where single-AP loss exceeds operational tolerance.']
      }
    ],
    interviewQA: [
      { q: 'You have 60 seconds to inspect a contractor’s warehouse Wi-Fi PDF before an executive meeting. What 4 things do you check first?', a: 'B1-B2: Check the legend, the mounting height, the antenna type, and whether they did real on-site tests. Senior Detail: (1) Heatmap legend—band, cutoff dBm, primary vs secondary, TX power; (2) AP SKU—internal omni at >10 m over racking is an instant red flag; (3) Rack attenuation values and fill-state note; (4) Evidence of calibrated APoS/spectrum sweep rather than pure predictive simulation.', difficulty: 'Principal' },
      { q: 'Why must you demand the native editable survey project file instead of only PDF screenshots?', a: 'B1-B2: PDFs can hide shortcuts and altered settings. Senior Detail: PDFs freeze one view and conceal artificially cranked AP TX power, hidden wall gaps, wrong antenna `.ant` files, missing client offsets, or altered dBm color scales. Native files let you independently verify parameters, run AP-off failure tests, and reuse the baseline for future expansions.', difficulty: 'Senior' },
      { q: 'What is the "2.4 GHz decoy" trick in vendor proposals?', a: 'B1-B2: Showing a 2.4 GHz map because it looks much bigger and greener than 5 GHz. Senior Detail: 2.4 GHz suffers ~6–7 dB lower FSPL than 5 GHz and penetrates obstacles more easily, hiding dead zones in the band actually carrying production traffic (5/6 GHz). Always evaluate coverage maps separately per band.', difficulty: 'Senior' },
      { q: 'How do you politely reject a flawed design without starting a political war with the integrator?', a: 'B1-B2: Stick to facts, physics, and written risks—never blame people. Senior Detail: Issue a structured technical findings table tying each defect to measurable risk (e.g., FCC/ETSI EIRP limit, handheld TX asymmetry, single-AP failure outage, unverified fill state) plus the exact pass criteria needed to release the PO. Ask executives to explicitly sign off if they choose to waive any risk.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Red-Team Audit of a Deliberately Flawed Warehouse Proposal',
      objectives: ['Audit scorer Python script above', 'Sample flawed design parameters'],
      steps: [
        'List 5 concrete technical defects in a bid specifying "20x omni Wi-Fi 6 APs at 15 m, 80 MHz, 23 dBm, predictive-only, 100% green map".',
        'Calculate the difference in expected FSPL between 2.4 GHz (2437 MHz) and 5 GHz (5500 MHz) at 30 m to quantify the 2.4 GHz decoy risk.',
        'Draft a 1-page Executive Risk Acceptance clause covering what happens if procurement skips APoS.'
      ]
    },
    references: [
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_IND, {
    id: 'wifi-ind-outdoor-bridges-mesh-yard',
    title: 'Outdoor Yard & Dock Wireless Bridges (PtP/PtMP), Fresnel Clearance, Lightning Arrestors & Mesh Penalties',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer reliable outdoor container yards, guardhouses, and loading docks using point-to-point/multipoint bridges—covering first Fresnel zone clearance math, weather/rain attenuation, surge/lightning grounding, and multi-hop mesh throughput/latency penalties.',
    tags: ['Outdoor Wi-Fi', 'PtP Bridge', 'Fresnel Zone', 'Lightning Arrestor', 'Mesh', 'Yard', 'Grounding'],
    overview: 'Outdoor yards and remote gatehouses punish engineers who assume "if I can see the other antenna, the link works." Visual line-of-sight (LOS) is **not** RF line-of-sight: the **first Fresnel zone** must remain substantially clear (common engineering rule: >=60% unobstructed) above trucks, cranes, trees, and future containers. Furthermore, every outdoor Ethernet/coax run without bonded **lightning/surge arrestors** turns a single storm into a dead core switch stack.',
    keyConcepts: [
      { term: 'First Fresnel Zone Clearance', detail: 'RF waves expand in an ellipsoid between transmitter and receiver. The midpoint radius in meters is approximated by `r1 = 17.32 * sqrt(D_km / (4 * F_GHz))`. Obstructions encroaching inside the inner **60% clearance envelope** cause destructive phase cancellation and sudden fades—even when the antennas are visually unobstructed.' },
      { term: 'Multi-Hop Mesh Throughput & Latency Penalty', detail: 'Single-radio half-duplex mesh repeaters roughly **halve usable throughput and increase jitter/latency per hop** because each node receives and retransmits on the same channel (1 hop ≈ ~45–50%, 2 hops ≈ ~20–25%, 3 hops ≈ unusable for real-time apps). Dedicated dual-radio 5/60 GHz backhaul mitigates but still demands clean LOS.' },
      { term: 'Lightning / Surge Protection & Single-Point Grounding', detail: 'Every outdoor copper Ethernet cable and external coax jumper entering a building requires a **listed surge/lightning arrestor** placed right at the building entry point, bonded via heavy gauge ground wire (e.g., #6 AWG per local electrical code) to the same building ground reference bus.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Link fade margins (e.g., planning 15–20 dB margin above minimum RX sensitivity for target MCS rate) must account for **seasonal tree foliage growth, stacked shipping container heights, heavy rain (especially >10 GHz / 60 GHz mmWave links), and antenna wind-sway**—never calculate strictly for clear sunny weather.',
      'Frequency band selection: Use licensed/60 GHz/dedicated PtP wireless bridges (separate spectrum/radios) for building-to-building or guardhouse trunks rather than overloading the same 5 GHz Wi-Fi client access channels serving dock scanners.',
      'Precondition & Risk Warning: Never mount ungrounded outdoor PoE cameras/APs on tall steel light poles wired back into indoor core switch racks, and never ignore local wind-load calculations for parabolic dishes on dock canopies.',
      'Deterministic Rollback: Align and bench-test PtP pairs indoors at low power before crane/bucket-truck installation; maintain pre-configured spare bridge radio + surge arrestor kits and document exact mast height/azimuth markers so storm realignments restore SLA quickly.'
    ],
    cliConfigs: [
      {
        title: 'Python First Fresnel Zone Radius & Container Obstruction Check (Simulated)',
        platform: 'Python 3.12+ Outdoor Link Budget Tool (Simulated — Device tested: 0)',
        code: `import math

def fresnel_r1_m(dist_km: float, freq_ghz: float) -> float:
    return 17.32 * math.sqrt(dist_km / (4.0 * freq_ghz))

dist_km = 0.6     # 600 m dock-to-guardhouse yard link
freq_ghz = 5.8    # UNII-3 outdoor PtP bridge
r1 = fresnel_r1_m(dist_km, freq_ghz)
req_60pct = 0.6 * r1
mount_h_m = 9.0
container_stack_m = 6.2   # 2-high ISO container + trailer chassis assumption

clearance_above_stack = mount_h_m - container_stack_m
print(f"Midpoint R1 = {r1:.2f} m | 60% clearance = {req_60pct:.2f} m")
print(f"Available above 6.2m stack: {clearance_above_stack:.2f} m ->",
      "PASS" if clearance_above_stack >= req_60pct else "FAIL: RAISE MASTS!")`
      },
      {
        title: 'Outdoor Mesh / Backhaul Diagnostics (Catalyst 9800 IOS-XE 17.15 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Verify RAP/MAP mesh hierarchy, hop count, SNR & backhaul data rate
show ap dot11 5ghz summary
show wireless mesh ap tree
show wireless mesh ap name AP-YARD-MAP02 parent
show wireless mesh ap name AP-YARD-MAP02 link-quality
! Inspect for unexpected daisy-chain hop growth (>= 2 hops) after storm/RAP outage`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): At 600 m and 5.8 GHz, `fresnel_r1_m` yields ~2.78 m midpoint R1 (requiring ~1.67 m clear at 60%). With 9.0 m masts above a 6.2 m container stack (2.8 m gap), the link passes static geometry—verify crane swings and future 3-high stacking!',
    comparisonTable: {
      title: 'Outdoor Connectivity Options: Trade-Off Comparison',
      headers: ['Outdoor Option', 'Throughput / Latency Behavior', 'Weather & Obstruction Risk', 'Ideal Yard / Dock Use Case'],
      rows: [
        ['Armored Single-Mode Fiber', 'Full line rate, <1 ms, EMI-immune', 'None (trenching/civil permit required)', 'Permanent high-value buildings, crane rails, main gate'],
        ['Dedicated 5 GHz PtP Bridge', 'Hundreds of Mbps, low jitter', 'Moderate CCI; requires 60% Fresnel clear', 'Building-to-guardhouse <2 km where trenching is blocked'],
        ['60 GHz mmWave (+5 GHz failover)', 'Multi-Gbps, zero Wi-Fi CCI', 'Heavy rain fade >300–600 m; strict LOS', 'Short high-capacity yard/dock uplinks with 5 GHz backup'],
        ['Multi-Hop Wi-Fi Mesh (MAP)', 'Halves per hop (shared half-duplex)', 'High latency & single-parent cascade failure', 'Temporary overflow yard, max 1–2 hops only']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Outdoor PtP yard bridge drops from 400 Mbps to 18 Mbps strictly during rainstorms or when yard stacks reach 3 containers high',
        causes: ['Stacked containers encroached into the lower 60% first Fresnel zone.', 'Water-ingressed RF coax connector or rain fade on high-frequency link without adequate fade margin.'],
        resolution: ['Audit physical sightline with binoculars/drone noting stacked container height; raise mast height or re-route via offset pole.', 'Inspect connector weatherproofing (butyl tape + heat-shrink + downward drip loops) and measure VSWR/reflection loss.']
      },
      {
        symptom: 'Following a summer thunderstorm, three yard APs and two indoor access switch ports are permanently dead',
        causes: ['Missing or ungrounded outdoor Ethernet surge arrestors allowed induced lightning transient straight into switch PHYs.', 'Separate ground rods created earth potential difference across building grounds.'],
        resolution: ['Install listed PoE++ outdoor surge arrestors right at both pole/mast and building ingress points, bonded cleanly to the common building ground bus.', 'Replace affected switch blade/module and inspect grounding continuity with an electrician.']
      }
    ],
    interviewQA: [
      { q: 'Why isn’t simple visual line-of-sight enough for a reliable outdoor 5 GHz wireless bridge?', a: 'B1-B2: Radio waves spread out like a cigar shape, so objects slightly below the visual line still block the signal. Senior Detail: Energy travels across the first Fresnel zone ellipsoid (midpoint radius `17.32 * sqrt(D_km / (4 * F_GHz))`). Obstructions like roofs, trees, or stacked containers intruding into the inner 60% zone cause out-of-phase reflections and severe fade dips even when both dishes are clearly visible.', difficulty: 'Senior' },
      { q: 'What happens to throughput and latency when you daisy-chain 3 single-radio Wi-Fi mesh APs in a container yard?', a: 'B1-B2: Each extra hop cuts your speed roughly in half and adds delay. Senior Detail: Because a shared half-duplex radio cannot simultaneously receive from a parent and transmit to a child on one channel, usable throughput drops dramatically per hop (~50% at 1 hop, ~20–25% at 2 hops, ~10–12% at 3 hops) while jitter/contention compound—making VoIP or real-time telematics unreliable beyond 1–2 hops.', difficulty: 'Senior' },
      { q: 'What are the two mandatory electrical safety rules for outdoor pole-mounted Ethernet AP drops?', a: 'B1-B2: Put lightning arrestors where cables enter the building and ground them properly. Senior Detail: Install listed PoE-compatible surge/lightning arrestors at building ingress (and mast end where required) bonded via low-impedance copper strap/cable to the building’s unified ground bus—never create floating isolated rods causing ground-potential loops—and maintain upward cable drip loops.', difficulty: 'Senior' },
      { q: 'When should you recommend trenching armored fiber instead of a wireless outdoor bridge?', a: 'B1-B2: Whenever the site is permanent, needs high speed, or has blocking cranes/trees. Senior Detail: For permanent critical buildings/gatehouses requiring deterministic multi-Gbps SLA, zero spectrum contention, zero Fresnel risk from evolving yard stacks, and immune lightning behavior (all-dielectric fiber), fiber wins TCO over 5–7 years despite higher initial civil excavation cost.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Outdoor Dock-to-Guardhouse Fresnel & Protection Design',
      objectives: ['Python Fresnel script above', 'Sample 400 m & 1,200 m yard distances'],
      steps: [
        'Calculate 60% first Fresnel clearance at 2.4 GHz, 5.8 GHz, and 60 GHz over 400 m and 1,200 m.',
        'Estimate required pole height clearance above 2-high and 3-high ISO shipping containers (plus trailer chassis).',
        'Sketch building-entry surge arrestor bonding, drip-loop routing, and spare backup bridge failover (if using 60 GHz).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9100 Access Points Documentation', url: REFS.c9100Support },
      { label: 'Cisco Design Zone (Enterprise & Industrial Wireless)', url: REFS.ciscoDesignZone },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  // =========================================================================
  // SUBCATEGORY 2: CISCO-TO-ARUBA ENTERPRISE MIGRATION (2,000 APs / 50 SITES)
  // =========================================================================

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-platform-feature-mapping',
    title: 'Platform & Control/Data-Plane Mapping: AireOS vs Catalyst 9800 vs Aruba AOS 8 vs AOS 10 / Central',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Translate enterprise wireless architectures accurately across Cisco AireOS (5520/8540), Cisco Catalyst 9800 (IOS-XE), HPE Aruba Networking AOS 8 (Mobility Conductor/Controllers), and cloud-managed AOS 10 (Aruba Central + Gateways).',
    tags: ['Migration', 'AireOS', 'Catalyst 9800', 'AOS 8', 'AOS 10', 'Aruba Central', 'Architecture'],
    overview: 'Migrating 2,000 APs across 50 sites from Cisco to Aruba is **never a literal CLI syntax translation**—it is an architectural re-platforming. Cisco separates **Policy/Site/RF tags** on IOS-XE C9800 controllers (or legacy AP Groups/FlexConnect Groups on AireOS), whereas Aruba shifts from **Mobility Conductor hierarchies + Controller Clusters (AOS 8)** to **cloud-orchestrated APs + optional Gateways (AOS 10 / Aruba Central)** with distributed AirGroup and cloud AirMatch.',
    keyConcepts: [
      { term: 'Management / Control / Data Plane Shift', detail: 'AireOS and C9800 run local/HA-SSO control planes (or cloud-monitored via Catalyst Center). AOS 8 runs hierarchical Mobility Conductors + clustered Mobility Controllers. **AOS 10** moves management, AI Insights, and AirMatch RF control into **Aruba Central**, leaving APs autonomous (Bridge) or tunneling selectively to AOS-10 **Gateways**.' },
      { term: 'Data Forwarding Modes (Flex vs Local vs Bridge vs Tunnel)', detail: 'Cisco **Local Mode** (CAPWAP tunnel to WLC) maps conceptually to Aruba **Tunnel Mode** (GRE/IPsec/PAPI tunnel to Controller/Gateway Cluster). Cisco **FlexConnect Local Switching** maps to Aruba **Bridge Mode** (local VLAN drop at switchport). **Mixed Mode** (AOS 10) lets guest traffic tunnel to DMZ Gateway while corporate bridges locally.' },
      { term: 'Feature Non-Parity Warning', detail: 'Proprietary features do **not** convert 1:1: Cisco CleanAir/TrustSec SGTs, Aironet IEs, CCKM, and custom AireOS CLI macros require deliberate redesign using Aruba AppRF, Policy Enforcement Firewall (PEF) Roles, 802.11r/OKC, and ClearPass VSAs.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Decide **AOS 8 (on-prem Mobility Conductor) vs AOS 10 (Aruba Central cloud)** up front based on data-sovereignty rules across the 10 target countries, air-gapped OT factory requirements, WAN outage survivability, and licensing OPEX—AOS-10 APs do NOT support traditional controller-owned local web config.',
      'Gateway cluster sizing: In tunneled/mixed-mode AOS 10 sites, size Gateway clusters for **peak aggregate bandwidth, user session table limits, IPsec/GRE overhead, and N+1 failover** so losing one Gateway never drops active warehouse sessions.',
      'Precondition & Risk Warning: Never assume an existing AOS-8 config or Cisco C9800 running-config can be "auto-imported" safely into Aruba Central AOS-10; group personas (UI/template vs AP vs Gateway) must be architected cleanly before onboarding the first production AP.',
      'Deterministic Rollback: Keep legacy AireOS/C9800 HA controllers powered, licensed, and reachable on management VLANs throughout the entire migration wave cycle until 30-day post-cutover SLA burn-in completes per region.'
    ],
    cliConfigs: [
      {
        title: 'Side-by-Side Inventory Discovery Commands (Cisco C9800 vs Aruba AOS 8 — Simulated)',
        platform: 'Cisco IOS-XE 17.15 & ArubaOS 8.10 (Simulated — Device tested: 0)',
        code: `! --- CISCO CATALYST 9800 (Export baseline before mapping) ---
show ap summary
show wlan summary
show wireless tag policy summary
show wireless tag site summary
show wireless tag rf summary
show wireless profile policy summary

# --- ARUBA AOS 8 MOBILITY CONDUCTOR / CONTROLLER (Target audit) ---
show ap database long
show wlan ssid-profile
show wlan virtual-ap
show ap-group
show aaa profile
show rights`
      },
      {
        title: 'AOS 10 / Aruba Central Group Persona Design Manifest (Simulated JSON)',
        platform: 'Aruba Central API Concept / JSON Blueprint (Simulated — Device tested: 0)',
        code: `{
  "migration_wave": "W1-PILOT-WH01",
  "aruba_central_group": "GRP-EU-WH-AOS10",
  "persona": "CampusAP + Gateway",
  "forwarding_policy": {
    "CORP-8021X": "tunnel_to_gw_cluster",
    "IND-SCAN-OT": "bridge_local_vlan_210",
    "GUEST-PORTAL": "tunnel_to_dmz_gw"
  },
  "cloud_services": ["AirMatch", "ClientMatch", "Distributed_AirGroup"],
  "wan_outage_survivability": "local_auth_survivability_enabled_for_ot_psk"
}`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Discovery snapshots map C9800 WLAN/Tag objects cleanly onto Aruba AOS-8 AP-Groups or AOS-10 Central Groups with explicit per-SSID bridge/tunnel forwarding decisions.',
    comparisonTable: {
      title: 'Enterprise Wireless Platform Mapping: Cisco vs HPE Aruba Networking',
      headers: ['Function / Plane', 'Cisco AireOS (5520/8540)', 'Cisco Catalyst 9800 (IOS-XE)', 'Aruba AOS 8 (MC/MM)', 'Aruba AOS 10 (Central)'],
      rows: [
        ['Central Orchestration', 'Prime Infrastructure', 'Catalyst Center', 'Mobility Conductor (MM/MCR)', 'HPE Aruba Networking Central'],
        ['AP Logical Grouping', 'AP Group + FlexConnect Group', 'Site Tag + Policy Tag + RF Tag', 'AP Group + Virtual AP (VAP)', 'Central Group + Site + Label'],
        ['Centralized Tunneling', 'Local Mode (CAPWAP)', 'Local Mode (CAPWAP)', 'Tunnel / Decrypt-Tunnel (GRE)', 'Tunnel / Mixed Mode -> Gateway'],
        ['Local Breakout', 'FlexConnect Local Switching', 'FlexConnect Local Switching', 'Bridge Mode (IAP/Controller)', 'Bridge Mode (AP local VLAN)'],
        ['RF Optimization', 'RRM (DCA/TPC/FRA)', 'RRM (DCA/TPC/FRA/AI-RRM)', 'ARM / AirMatch', 'Cloud AirMatch (AI-driven)'],
        ['Policy Construct', 'WLAN + Interface + ACL/SGT', 'WLAN + Policy Profile + SGT', 'AAA Profile + User Role (PEF)', 'Central Role + PEF + GW Policy'],
        ['mDNS / Casting', 'mDNS Gateway / Snooping', 'Wide-Area Bonjour / mDNS', 'Controller AirGroup', 'Distributed AP AirGroup']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After converting a 50-AP FlexConnect branch to AOS 10 Tunnel Mode, branch SaaS/scanner traffic hairpinning saturates the WAN circuit',
        causes: ['Engineer defaulted all SSIDs to Gateway Tunnel Mode instead of matching original Cisco FlexConnect Local Switching (Bridge Mode).'],
        resolution: ['Split forwarding per SSID: migrate corporate/OT local VLAN SSIDs to **Bridge Mode** (verifying trunked native/tagged VLANs on switchports), keeping only Guest/DMZ tunneled to Gateways.']
      },
      {
        symptom: 'Site operating in an intermittent-WAN region loses cloud management visibility during ISP blips',
        causes: ['AOS 10 relies on HTTPS/WebSocket telemetry to Aruba Central; engineers worried it would drop local client traffic too.'],
        resolution: ['Validate **data-plane survivability** explicitly: existing bridged/tunneled clients continue passing traffic and local PSK/survivability profiles stay cached during temporary Central disconnects—document exact behavior in runbooks.']
      }
    ],
    interviewQA: [
      { q: 'What is the single biggest architectural mistake engineers make when moving from Cisco AireOS/C9800 to Aruba AOS 10?', a: 'B1-B2: Treating it like a copy-paste config conversion instead of designing for the new platform. Senior Detail: AOS 10 moves control/RF intelligence (AirMatch, Distributed AirGroup) into Aruba Central and replaces controller hierarchies with APs + optional Gateways. blindly copying old VLAN-per-SSID designs or tunneling FlexConnect sites over scarce WANs breaks performance and loses role-based PEF advantages.', difficulty: 'Principal' },
      { q: 'How do Cisco Catalyst 9800 Policy/Site/RF Tags translate to Aruba AOS 8 and AOS 10?', a: 'B1-B2: Cisco splits settings into 3 separate tags; Aruba groups them under AP Groups or Central Groups. Senior Detail: C9800 decouples **Policy** (SSID-to-PolicyProfile), **Site** (AP Join + Flex), and **RF** (2.4/5/6 GHz profiles). AOS 8 binds Virtual APs, RF profiles, and provisioning under AP Groups; AOS 10 organizes APs/Gateways by **Central Groups** (config), **Sites** (location/topology), and **Labels** (filtering).', difficulty: 'Senior' },
      { q: 'Explain Mixed Mode in Aruba vs FlexConnect Local Switching in Cisco.', a: 'B1-B2: Both let trusted traffic exit locally while keeping untrusted traffic tunneled safely. Senior Detail: Cisco C9800 binds WLANs to Policy Profiles with `central switching` disabled for FlexConnect local breakout while keeping guest anchored to a DMZ WLC. Aruba AOS 10 lets a single AP **bridge** corporate/OT VLANs locally at the switch while **tunneling** Guest or sensitive traffic over encrypted tunnels to a Gateway cluster.', difficulty: 'Senior' },
      { q: 'When would you choose AOS 8 on-prem over AOS 10 cloud for a manufacturing enterprise?', a: 'B1-B2: When strict legal or factory rules forbid cloud management. Senior Detail: If air-gapped OT plants, country-level data-residency laws, or internal security policies disallow outbound cloud telemetry to Aruba Central, AOS 8 (or Central On-Premises where supported/sized) retains full on-premises control—whereas standard multi-country commercial enterprises benefit from AOS 10 operational simplicity.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Complete a 1-Page Cisco-to-Aruba Architecture Translation Blueprint',
      objectives: ['Sample 50-site topology (40 branches, 8 factories, 2 HQ campuses)', 'Mapping table above'],
      steps: [
        'Classify each site archetype into **Bridge**, **Tunnel**, or **Mixed Mode** based on WAN bandwidth and VLAN design.',
        'Map every C9800 Policy/Site/RF tag cleanly into target Aruba Central Groups, Sites, and Labels.',
        'Identify 3 Cisco-proprietary features (e.g., SGT, CleanAir, WGB/Aironet IE) requiring explicit non-1:1 redesign notes.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking AOS-10 Architectural Overview', url: REFS.arubaAos10 },
      { label: 'HPE Aruba Networking Wireless TechDocs', url: REFS.arubaWireless },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-ssid-security-vlan-mapping',
    title: 'SSID, Security, VLAN, AAA Override, SGT vs Aruba Roles & PEF Bridge-vs-Tunnel Mapping',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Map every legacy Cisco SSID, AKM/WPA2/WPA3 setting, VLAN mapping, AAA Override, downloadable ACL, and TrustSec SGT into streamlined Aruba Policy Enforcement Firewall (PEF) User Roles, VSA assignments, and Bridge/Tunnel VLANs.',
    tags: ['SSID Mapping', 'Aruba Roles', 'PEF', 'SGT', 'VLAN', 'VSA', 'WPA2', 'WPA3'],
    overview: 'A 10-year-old Cisco fleet typically accumulates **10–15 sprawling SSIDs** (one per department, scanner group, contractor, and site exception). A Cisco-to-Aruba migration is the single best opportunity to **consolidate down to 3–4 SSIDs** (e.g., Corp 802.1X, OT/Legacy PSK/MAB, Guest, optional IoT) while moving micro-segmentation out of VLAN sprawl into **Aruba stateful User Roles (PEF)**.',
    keyConcepts: [
      { term: 'SSID Consolidation & Beacon Overhead', detail: 'Every broadcast SSID emits management beacons roughly every 102.4 ms per radio at the lowest basic rate. Dropping from 8 SSIDs to 3–4 cuts wasted airtime overhead noticeably—especially in 2.4 GHz and multi-AP warehouse aisles.' },
      { term: 'Cisco ACL/SGT vs Aruba Stateful User Role', detail: 'Aruba’s built-in **Policy Enforcement Firewall (PEF)** binds stateful L3/L4/AppRF firewall rules, QoS DSCP markings, bandwidth contracts, and VLANs directly to a **User Role** (returned via `Aruba-User-Role` VSA 14823-1), replacing flat stateless Cisco ACLs or Switch-side SGT enforcement.' },
      { term: 'VLAN Strategy: Static vs AAA Pool vs Derived Role VLAN', detail: 'In Cisco C9800, VLANs often map via Policy Profile + FlexConnect VLAN-Name mapping + ISE `Tunnel-Private-Group-ID`. In Aruba, named VLAN pools or role-derived VLANs reduce subnet exhaustion while keeping subnet boundaries clean.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Never blindly enforce WPA3-Enterprise/SAE or PMF-Mandatory across consolidated SSIDs without validating **100% of legacy scanner, tablet, and macOS/Windows driver versions**—use transition mode (`WPA2/WPA3`) ONLY after verifying client compatibility (some old scanners reject transition mode!).',
      'SGT replacement mapping: Where Cisco campuses relied on TrustSec SGT matrices propagated over SXP/inline tagging to firewalls/cores, Aruba environments enforce L3/L4/app policy directly in the **Gateway/AP PEF role** and optionally pass **User-ID/syslog context** to upstream NGFWs or ClearPass.',
      'Precondition & Risk Warning: Avoid changing exact production **SSID string names (case-sensitive!)** or security AKMs on day-one cutover unless an EMM/MDM campaign has pre-pushed new Wi-Fi profiles—otherwise thousands of corporate laptops and barcode scanners silently refuse auto-connect.',
      'Deterministic Rollback: Keep exact legacy SSID strings, VLAN IDs, and subnet gateways intact per site during cutover waves; revert Aruba APs back to Cisco ports or rollback ClearPass role enforcement back to permissive transition ACLs (`allow-log-only`) if an undocumented OT app breaks.'
    ],
    cliConfigs: [
      {
        title: 'Cisco C9800 Policy/ACL vs Aruba PEF Role Mapping (Simulated)',
        platform: 'Cisco IOS-XE 17.15 & ArubaOS 8.10 / AOS 10 Concept (Simulated — Device tested: 0)',
        code: `! --- CISCO C9800 (Legacy Corp + Scanner Mapping) ---
wireless profile policy POL-CORP-OFFICE
 vlan VLAN_CORP_110
 aaa-override
 nac
! (ISE returns Filter-Id / dACL / Airespace-ACL-Name / SGT tag)

# --- ARUBA AOS 8 / AOS 10 ROLE DEFINITION (Stateful PEF) ---
netdestination DEST-WMS-SERVERS
 network 198.51.100.0 255.255.255.0
!
ip access-list session ACL-ROLE-SCANNER
 user alias DEST-WMS-SERVERS svc-https permit
 user any svc-dns permit
 user any svc-dhcp permit
 user any any deny log
!
user-role ROLE-IND-SCANNER
 access-list session ACL-ROLE-SCANNER
 vlan 210`
      },
      {
        title: 'RADIUS Attribute / VSA Translation Table Snippet (Simulated)',
        platform: 'Engineering Migration Spec (Simulated — Device tested: 0)',
        code: `# Attribute Mapping: Cisco AireOS / C9800  -->  Aruba AOS 8 / AOS 10
Cisco: Tunnel-Type=13, Tunnel-Medium-Type=6, Tunnel-Private-Group-Id=110
  -> Aruba: Aruba-User-Vlan (VSA 14823, attr 2) = 110 OR Tunnel-Private-Group-Id=110
Cisco: Airespace-ACL-Name = "ACL-GUEST-WEB"  OR  Cisco-AVPair = "url-redirect=..."
  -> Aruba: Aruba-User-Role (VSA 14823, attr 1) = "ROLE-GUEST-LOGON"
Cisco: cisco-av-pair = "cts:security-group-tag=0010-00"
  -> Aruba: Stateful PEF Role + optional Palo Alto/Fortinet User-ID syslog feed`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Every legacy Cisco VLAN/ACL/SGT enforcement object maps explicitly to a stateful Aruba `user-role` and `Aruba-User-Role` VSA with explicit `deny log` visibility before production cutover.',
    comparisonTable: {
      title: 'SSID & Security Construct Mapping: Cisco to Aruba',
      headers: ['Legacy Cisco Construct', 'Aruba Target Equivalent', 'Migration Risk / Gotcha'],
      rows: [
        ['WLAN Profile (`SSID`, AKM, PMF)', 'SSID Profile + Virtual AP (VAP)', 'Case sensitivity & WPA3-transition breaks old drivers'],
        ['`Airespace-ACL-Name` / dACL', '`Aruba-User-Role` (PEF stateful ACL)', 'Stateless vs stateful rule order & implicit return traffic'],
        ['`Tunnel-Private-Group-Id`', 'Role VLAN / `Aruba-User-Vlan` / Pool', 'Check untagged vs tagged trunking in Bridge Mode'],
        ['TrustSec SGT (`cts:sgt`)', 'PEF Role + Firewall User-ID / Policy', 'No native SGT inline header on non-Cisco switches'],
        ['Central WebAuth (CWA redirect)', 'ClearPass Guest Captive Portal Role', 'Cert mismatch on captive portal FQDN triggers browser warnings']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients authenticate cleanly (RADIUS Access-Accept) on Aruba, pull an IP, yet cannot reach WMS or internal DNS',
        causes: ['Returned `Aruba-User-Role` name does not match the exact case-sensitive role name provisioned on the AP/Gateway (falling back to restrictive `logon` role).', 'Missing `svc-dns` / `svc-dhcp` or destination subnet alias inside the stateful PEF session ACL.'],
        resolution: ['Inspect `show user-table` on Gateway/AP to confirm actual assigned role and hit counters (`show rights <role>`).', 'Run dry-run `allow any any log` logging-only transition rule on pilot VLANs briefly to capture undocumented OT flow ports before locking down.']
      },
      {
        symptom: 'Half the legacy warehouse scanners vanish after enabling a shiny new consolidated WPA2/WPA3 Transition Mode SSID',
        causes: ['Older Wi-Fi chipsets/supplicants fail parsing RSNXE / SAE transition elements or mandatory PMF flags in beacon frames.'],
        resolution: ['Immediately revert scanner SSID back to strict WPA2-AES (`PMF disabled/optional`) until OEM driver updates are validated.', 'Keep modern WPA3-capable laptops on a separate SSID or phase scanner hardware refresh separately.']
      }
    ],
    interviewQA: [
      { q: 'Why does consolidating from 10 SSIDs down to 3–4 materially improve warehouse Wi-Fi performance?', a: 'B1-B2: Every SSID constantly announces itself over the air, wasting precious radio time. Senior Detail: Every active BSSID broadcasts beacon frames ~10 times/second at the lowest mandatory basic rate (and attracts separate probe responses). Cutting 10 SSIDs down to 3–4 slashes management airtime overhead drastically—especially on 2.4 GHz or busy multi-AP plenums.', difficulty: 'Senior' },
      { q: 'What is the fundamental difference between a Cisco stateless ACL / dACL and an Aruba PEF User Role?', a: 'B1-B2: Aruba roles understand traffic sessions, apps, QoS, and VLANs together in one smart bundle. Senior Detail: Classic WLAN ACLs filter L3/L4 packets statelessly. Aruba’s Policy Enforcement Firewall (PEF) tracks stateful flows, matches L7 app signatures (AppRF), applies DSCP QoS + bandwidth caps + VLAN derivation inside a single reusable role assigned dynamically via `Aruba-User-Role`.', difficulty: 'Principal' },
      { q: 'What happens if Cisco ISE sends `Airespace-ACL-Name` to an Aruba AP during a staged migration?', a: 'B1-B2: Aruba does not understand Cisco-specific rules and ignores or rejects them. Senior Detail: Vendor-Specific Attributes (VSAs) use vendor IANA Enterprise Numbers (Cisco `9`/Airespace `14179` vs Aruba `14823`). Aruba expects standard RFC attributes (`Tunnel-Private-Group-Id`) or `Aruba-User-Role`. Leaving Cisco policies matched in ISE drops clients into default/logon quarantine roles.', difficulty: 'Senior' },
      { q: 'Why should you keep the exact same SSID name and security AKM during a 2,000-AP hardware swap whenever possible?', a: 'B1-B2: So thousands of laptops and scanners reconnect automatically without touching every device. Senior Detail: Changing SSID spelling, casing, EAP type, or WPA3/PMF requirements forces a coordinated EMM/MDM supplicant push across 50 sites—multiplying outage risk and helpdesk volume. Separate hardware replacement from security-posture upgrades into distinct change windows.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Consolidate 9 Legacy Cisco SSIDs into 4 Target Aruba Roles',
      objectives: ['Legacy inventory (Corp, Exec, Printers, Scanners, AGV, Guest, Contractors, IoT, Voice)', 'VSA mapping table'],
      steps: [
        'Collapse redundant SSIDs into 4 target SSIDs (`CORP-1X`, `OT-LEGACY`, `IOT-MPSK`, `GUEST`).',
        'Write a stateful Aruba PEF ACL for `ROLE-IND-SCANNER` limiting access solely to WMS (`198.51.100.0/24`), DNS, NTP, and DHCP.',
        'Document the dry-run `permit any log` window and exact rollback back to permissive transition role.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking AOS-10 Architectural Overview', url: REFS.arubaAos10 },
      { label: 'HPE Aruba Networking Validated Solution Guide — ClearPass', url: REFS.arubaVsgCp },
      { label: 'Cisco Catalyst 9800 Client Roaming & Policy Profile Guide', url: REFS.c9800Cg1715 }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-ise-to-clearpass-aaa-certs',
    title: 'Cisco ISE to Aruba ClearPass Migration: Enforcement, DUR/dACL, PKI CA Chains & RFC 5176 CoA Ports',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Execute a zero-outage AAA/NAC migration from Cisco ISE to HPE Aruba Networking ClearPass Policy Manager—covering NAD shared secrets, VSA/DUR/dACL differences, EAP-TLS PKI CA chain trust, CoA UDP 1700 vs 3799 discrepancies, and dual-NAC coexistence.',
    tags: ['Cisco ISE', 'ClearPass', 'RADIUS', 'EAP-TLS', 'PKI', 'CoA', 'RFC 5176', 'DUR', 'dACL'],
    overview: 'Swapping wireless APs **while simultaneously switching NAC engines (ISE -> ClearPass)** is the highest-risk phase of any enterprise migration. Most day-one outages trace back to four overlooked fundamentals: **missing Root/Intermediate CA chains** on RADIUS server certs, **mismatched CoA/DM UDP ports** (`1700` legacy Cisco vs `3799` RFC 5176), **unregistered AP/Gateway NAD IPs** in ClearPass, or **incompatible Downloadable User Roles (DUR) vs Cisco dACLs**.',
    keyConcepts: [
      { term: 'Dual-NAC Staging Pattern', detail: 'Best practice separates hardware migration from NAC migration: **Option A** temporarily authenticates new Aruba APs/Gateways against existing Cisco ISE (returning Aruba VSAs via a dedicated ISE Policy Set!). **Option B** stands up ClearPass in parallel returning Cisco VSAs/dACLs first, then flips wireless NADs once ClearPass passes pilot tests.' },
      { term: 'PKI CA Chain & Server Certificate Trust (EAP-TLS / PEAP)', detail: 'Endpoints validate the **RADIUS server certificate** CN/SAN and full issuer CA chain before trusting a new ClearPass node. If ClearPass uses a different issuing CA than ISE (or omits `Server Authentication` EKU / intermediate certs), Windows/macOS/Android devices prompt or silently abort TLS handshakes!' },
      { term: 'CoA / Disconnect-Message (RFC 5176) Port Mismatch', detail: 'RFC 5176 standardizes RADIUS CoA/DM on **UDP/3799**. Legacy Cisco IOS/AireOS defaults often listened on **UDP/1700**. ClearPass vs ISE firewall policies must explicitly permit both **UDP 1812/1813** (auth/acct) and **UDP 3799** (and `1700` where legacy Cisco NADs remain).' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Never rely on "disable server certificate validation" shortcuts on corporate laptops or tablets—doing so creates trivial evil-twin credential theft risk. Always issue ClearPass RADIUS certs from the **exact trusted corporate Root CA** (matching GPO/MDM pinned CA names/SANs).',
      'DUR vs dACL scale check: ClearPass **Downloadable User Roles (DUR)** push full stateful role syntax onto AOS-CX switches/Gateways, requiring explicit HTTPS/API/service account reachability (check cert trust between NAD and ClearPass!). Verify ClearPass Publisher/Subscriber cluster HA sizing and **AD domain join latency** across 10 countries.',
      'Precondition & Risk Warning: Never cut over all 50 sites’ RADIUS pointing simultaneously in one night, and NEVER delete old ISE NAD entries/shared secrets before the final rollback window closes—keep old ISE Policy Sets live with mirrored AD/PKI access.',
      'Deterministic Rollback: Keep both ISE (`192.0.2.20`) and ClearPass (`198.51.100.20`) configured inside every site’s Authentication Server Group with documented priority order; rolling back a misbehaving site reverts primary server priority (and NAD auth profile) back to ISE in <5 minutes.'
    ],
    cliConfigs: [
      {
        title: 'RADIUS / CoA Firewall & Dual-Server Readiness Matrix (Simulated)',
        platform: 'Firewall & NAD Policy Baseline (Simulated — Device tested: 0)',
        code: `# Mandatory UDP flows (Wireless APs/Gateways <-> ClearPass Subscribers)
ALLOW  NAD_SUBNETS  ->  198.51.100.20/32 (CPPM-SUB1)  UDP/1812  (RADIUS Auth - RFC 2865)
ALLOW  NAD_SUBNETS  ->  198.51.100.20/32 (CPPM-SUB1)  UDP/1813  (RADIUS Acct)
ALLOW  CPPM-SUB1    ->  NAD_SUBNETS                   UDP/3799  (CoA / DM - RFC 5176)
# Note: Retain UDP/1700 ONLY if legacy Cisco IOS/AireOS NADs require it during coexistence
ALLOW  CPPM-SUB1    ->  ACTIVE_DIR_DCs                TCP/636   (LDAPS) / Kerberos / SMB

# ClearPass EAP-TLS Certificate Checklist:
# - Issued by SAME trusted Root/Sub CA pinned in GPO/Intune/MDM supplicants
# - EKU includes: Server Authentication (1.3.6.1.5.5.7.3.1)
# - SAN includes FQDN matching client GPO/MDM "Connect to these servers" list!
# - Full Intermediate CA chain bundled; clock synced via NTP (skew breaks TLS/Kerberos)`
      },
      {
        title: 'Aruba Gateway / AOS 8 CoA & Server-Group Validation (Simulated)',
        platform: 'ArubaOS 8.10 / AOS-10 Gateway CLI (Simulated — Device tested: 0)',
        code: `show aaa authentication-server radius CPPM-EU-SUB1
show aaa server-group SG-CORP-DOT1X
show aaa rfc-3576-server statistics
! Confirm ZERO "Unknown Client / Shared Secret Mismatch / Bad Authenticator" counters
test aaa authentication mac 00:50:56:AA:BB:CC pap CPPM-EU-SUB1`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show aaa rfc-3576-server statistics` reports balanced CoA ACK counts on UDP/3799 while RADIUS Access-Accept counters rise cleanly with zero shared-secret or certificate-chain rejections.',
    comparisonTable: {
      title: 'Cisco ISE vs HPE Aruba Networking ClearPass Comparison',
      headers: ['NAC Dimension', 'Cisco ISE', 'Aruba ClearPass Policy Manager', 'Key Migration Check'],
      rows: [
        ['Cluster Model', 'PAN / MnT / PSN personas', 'Publisher + Standby Pub + Subscribers', 'Place local Subscribers near high-latency regions'],
        ['Dynamic Role Enforcement', 'dACL / `Airespace-ACL-Name` / SGT', '`Aruba-User-Role` / DUR (AOS-CX/GW)', 'Verify DUR cert trust & exact case-sensitive role names'],
        ['CoA / Disconnect Default', 'UDP/1700 (legacy) or UDP/3799', 'UDP/3799 (RFC 5176)', 'Update firewall ACLs & NAD `rfc-3576` config'],
        ['Multi-Vendor Posture', 'Strong Cisco, moderate 3rd-party', 'Native broad multi-vendor switch/Wi-Fi', 'Re-profile IoT/OT devices (MAC OUI/DHCP/HTTP)'],
        ['Device Admin (TACACS+)', 'Built-in Device Admin license', 'Built-in TACACS+ license', 'Migrate SSH/TACACS+ separately from 802.1X wave']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Windows laptops silently fail EAP-TLS on Aruba with "Unable to verify server identity" while iOS works or prompts',
        causes: ['ClearPass RADIUS server certificate CN/SAN FQDN is missing from GPO/Intune `Trusted Server Names` allowlist.', 'ClearPass served leaf certificate only without intermediate CA chain.'],
        resolution: ['Inspect EAP-TLS `ServerHello` / `Certificate` packet chain and ClearPass Access Tracker alert reason.', 'Reissue cert matching corporate CA chain + SAN FQDN, or add new ClearPass FQDN to GPO/MDM trusted server list *weeks before* cutover.']
      },
      {
        symptom: 'Guest captive portal authenticates user in ClearPass, yet client stays trapped on the splash screen indefinitely',
        causes: ['Firewall between ClearPass Subscriber and Aruba AP/Gateway silently drops RFC 5176 CoA **UDP/3799** packets.', 'Shared secret mismatch between RADIUS CoA request and AP/Gateway `rfc-3576-server` config.'],
        resolution: ['Check ClearPass Access Tracker CoA audit and Gateway `show aaa rfc-3576-server statistics` for zero packets received or invalid authenticator.', 'Open UDP/3799 bidirectionally (stateful return) and verify exact matching shared secret.']
      }
    ],
    interviewQA: [
      { q: 'Why should you NEVER swap Cisco-to-Aruba wireless hardware AND ISE-to-ClearPass NAC in the exact same cutover night?', a: 'B1-B2: Changing two giant systems at once doubles troubleshooting time when anything breaks. Senior Detail: When a client fails to connect, you must isolate RF/L2/NAD vs AAA/PKI/AD quickly. Staging a dual-NAC bridge (either Aruba APs hitting ISE briefly with an Aruba VSA policy set, or ClearPass ready in parallel weeks earlier) shrinks blast radius and preserves instant deterministic rollback.', difficulty: 'Principal' },
      { q: 'What causes silent Windows EAP-TLS failures when moving from ISE to ClearPass even when both certs come from the same Root CA?', a: 'B1-B2: Windows checks the exact server name written on the certificate, not just the CA. Senior Detail: Enterprise GPO/Intune supplicant profiles pin expected RADIUS FQDNs (e.g., `ise-psn*.corp-lab.example`). If ClearPass presents `cppm-sub1.corp-lab.example` without pre-updating the client trust list (or omits the intermediate CA / Server Auth EKU), Windows silently aborts the handshake.', difficulty: 'Principal' },
      { q: 'Which UDP port mismatch commonly breaks Guest WebAuth CoA after migrating from older Cisco hardware to Aruba?', a: 'B1-B2: Legacy Cisco sometimes used UDP 1700 while Aruba and standard RFC 5176 use UDP 3799. Senior Detail: Authentication (`1812`) succeeds fine, masking the issue until a Guest user submits the portal and ClearPass fires a CoA Role-Change packet to UDP/3799—which firewalls built for legacy Cisco UDP/1700 silently drop.', difficulty: 'Senior' },
      { q: 'If ClearPass Access Tracker shows "Access-Accept" yet the user still has no internet, where do you look next?', a: 'B1-B2: Check what role/VLAN ClearPass sent and whether the AP/switch actually applied it. Senior Detail: Verify case-sensitive `Aruba-User-Role` match on the Gateway/AP (`show user-table`), confirm the role’s PEF ACL allows DHCP/DNS/gateway, check native/tagged VLAN trunking on the access switchport, and confirm upstream DHCP scope headroom.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Pre-Cutover ISE-to-ClearPass Parity & PKI Audit Plan',
      objectives: ['RFC 5176/5216 checklist', 'Sample dual-NAC transition matrix'],
      steps: [
        'Write down the exact phased decoupling sequence: **Phase 1** (ClearPass live + AD/CA + GPO SAN prep), **Phase 2** (Pilot Aruba APs hitting ClearPass), **Phase 3** (Bulk waves), **Phase 4** (Decommission ISE wireless NADs).',
        'Verify every certificate attribute (`Root CA`, `Intermediate`, `EKU`, `SAN FQDN`, `Expiry > 1 yr`) required on ClearPass RADIUS certs.',
        'Draft exact bidirectional firewall rules covering 1812/1813, 3799, 1700 (temp), LDAPS 636, NTP 123, and Syslog.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking ClearPass TechDocs', url: REFS.arubaClearPass },
      { label: 'RFC 5176 — Dynamic Authorization Extensions to RADIUS (CoA)', url: REFS.rfc5176 },
      { label: 'RFC 5216 — The EAP-TLS Authentication Protocol', url: REFS.rfc5216 },
      { label: 'RFC 2865 — Remote Authentication Dial In User Service', url: REFS.rfc2865 }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-roaming-client-compatibility',
    title: 'Cross-Vendor Roaming Boundaries: Why Seamless Cisco↔Aruba Roaming CANNOT Be Assumed',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Explain cryptographically and operationally why live clients cannot perform seamless Fast Transition (802.11r), PMK caching, or stateful IP-preserving roams across Cisco and Aruba infrastructure boundaries—and design driver/roam test matrices.',
    tags: ['Roaming', '802.11r', 'FT', 'PMK Caching', 'OKC', 'Coexistence', 'Driver Matrix'],
    overview: 'Executives often ask: *"Can we swap half the warehouse to Aruba this weekend and let forklifts roam smoothly between Cisco and Aruba APs?"* The honest Principal answer is **NO—seamless cross-vendor roaming CANNOT be assumed.** Different vendors run completely isolated mobility domains, encryption key caches (PMK/PMK-R0/R1), IP-tunnel anchors, and roaming-assist databases—forcing hard **full EAP/4-way re-authentication** (and potential L3 IP renewal breaks) every time a moving scanner crosses the vendor seam.',
    keyConcepts: [
      { term: 'Isolated Mobility Domains & PMK / FT Key Hierarchies', detail: '802.11r Fast Transition derives `PMK-R0` and `PMK-R1` keys distributed strictly inside **one vendor’s Mobility Domain** (Cisco C9800 mobility group OR Aruba Gateway cluster/Virtual Controller). A Cisco WLC never shares PMK/FT keys with an Aruba Gateway, forcing slow full 802.1X EAP-TLS negotiation on every cross-vendor hop.' },
      { term: 'Control/Data Plane Anchor & L3 IP Breakage', detail: 'If Cisco APs tunnel traffic to a C9800 controller while Aruba APs bridge or tunnel to a different subnet/Gateway with separate ARP/DHCP state, crossing the seam breaks stateful TCP/UDP sessions (SSH/RDP/WMS Telnet/VoIP) unless **both vendors drop clients onto the exact same L2 VLAN & gateway**—and even then full L2 re-auth pause remains!' },
      { term: '802.11k/v Neighbor List Blindness', detail: 'Cisco APs advertise only Cisco neighbors in 802.11k Neighbor Reports; Aruba APs advertise only Aruba neighbors. Clients bounce wildly or cling stubbornly across the boundary ("ping-pong roaming") creating dead zones worse than pure single-vendor cells.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical full EAP-TLS re-authentication gaps across vendor boundaries range from **~300 ms to >1,500+ ms** (highly dependent on WAN RTT to RADIUS/AD, client CPU speed, and certificate chain size)—frequently exceeding VoIP/SIP, legacy Telnet WMS, and AGV heartbeat timeouts.',
      'Physical cutover seam strategy: NEVER checkerboard Cisco and Aruba APs in alternating warehouse aisles! Cut over **entire RF-isolated zones/buildings/floors atomically** in a single change window—placing unavoidable temporary boundaries strictly at **low-motion physical barriers** (concrete fire walls, stairwells, closed airlocks, floor slabs).',
      'Precondition & Risk Warning: Do not run identical production `CORP-1X` SSIDs simultaneously on overlapping Cisco + Aruba APs inside an active high-speed forklift/AGV zone without testing actual client session survival (Telnet WMS, RDP, pick-by-voice, AMR dispatch) first.',
      'Deterministic Rollback: Keep replacement Aruba APs pre-staged on dead/admin-down switchports (or powered with **RF radios shut down**) until exact building cutover minute, then flip switchports atomically per fire-zone so active production never sits in a permanent 50/50 split.'
    ],
    cliConfigs: [
      {
        title: 'Boundary Verification: Detect Unwanted Cross-Vendor Roam Ping-Pong (Simulated)',
        platform: 'Python 3.12+ Roaming Gap Analyzer (Simulated Log Audit — Device tested: 0)',
        code: `# Analyze simulated roaming event log (client crossing Cisco C9800 <-> Aruba AP seam)
events = [
    {"ts": 0.000, "vendor": "Cisco", "ap": "CIS-A01", "type": "assoc", "gap_ms": 0},
    {"ts": 14.20, "vendor": "Cisco", "ap": "CIS-A02", "type": "802.11r_FT", "gap_ms": 38},
    {"ts": 28.90, "vendor": "Aruba", "ap": "ARU-A03", "type": "FULL_EAP_TLS", "gap_ms": 680},
    {"ts": 33.10, "vendor": "Cisco", "ap": "CIS-A02", "type": "FULL_EAP_TLS", "gap_ms": 740},
]
seam_events = [e for e in events if e["gap_ms"] > 150]
print(f"Total roams: {len(events)-1} | Seam disruption events (>150ms): {len(seam_events)}")
for s in seam_events:
    print(f"  WARN t={s['ts']}s -> {s['vendor']} ({s['ap']}): {s['type']} ({s['gap_ms']} ms)")`
      },
      {
        title: 'Same-VLAN Coexistence Check (Temporary Cutover Seam Mitigation — Simulated)',
        platform: 'Cisco C9800 & Aruba Gateway Lab Check (Simulated — Device tested: 0)',
        code: `! Verify identical L2 subnet, gateway & MTU across temporary transition barrier
! CISCO:
show wireless profile policy summary
! ARUBA:
show vlan status
show user-table | include 198.51.100
! Reminder: Matching L2 VLAN ONLY prevents IP-address change;
! it does NOT share PMK, 802.11r FT keys, or 802.11k neighbor reports!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Intra-vendor 802.11r FT handoff completes in ~38 ms, whereas crossing Cisco ↔ Aruba forces full EAP-TLS re-authentication (~680–740 ms simulated gap)—demonstrating why moving forklift/AGV zones must cut over atomically.',
    comparisonTable: {
      title: 'Intra-Vendor vs Cross-Vendor Roaming Reality',
      headers: ['Roaming Mechanism', 'Within Cisco C9800 Domain', 'Within Aruba AOS 8/10 Domain', 'Crossing Cisco ↔ Aruba Seam'],
      rows: [
        ['802.11r Fast Transition (FT)', 'Supported (shared MDID / keys)', 'Supported (shared MDID / keys)', 'BROKEN (isolated key domains; falls back/fails)'],
        ['PMK Caching / OKC', 'Supported (controller/group cache)', 'Supported (cluster/AP roam sync)', 'BROKEN (forces full 802.1X EAP)'],
        ['802.11k Neighbor Reports', 'Full intra-vendor neighbor map', 'Full intra-vendor neighbor map', 'Blind to other vendor’s BSSIDs'],
        ['Session IP Preservation', 'Seamless via mobility anchor', 'Seamless via Gateway/same VLAN', 'Breaks unless exact same L2 VLAN + GW']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Pick-by-voice calls drop and WMS Telnet terminals freeze specifically around Building B corridor during phased migration',
        causes: ['Phased crew swapped half the corridor APs to Aruba leaving live Cisco APs on the opposite side of the open aisle (checkerboard split).'],
        resolution: ['Eliminate open-corridor cross-vendor seams immediately: complete the remaining APs in that contiguous RF zone in the next emergency window, or park boundary strictly at closed fire doors.', 'Verify client driver behavior on exact target hardware matrix (`OKC`, `FT`, `MDID` handling when seeing same SSID across two different MDIDs!).']
      },
      {
        symptom: 'Modern Wi-Fi 6 laptops lose connectivity completely when walking from Cisco 802.11r FT AP to Aruba AP broadcasting same SSID',
        causes: ['Mismatch in **Mobility Domain ID (MDID)** or differing AKM suites (FT-enabled vs non-FT) causes supplicant confusion / rejected FT Auth frame.'],
        resolution: ['Temporarily disable 802.11r FT on the transition boundary (or use non-overlapping cutover SSIDs / atomic floor swap) after testing exact Windows/macOS/Android driver versions.', 'Always confirm client matrix handles same-SSID different-MDID transitions cleanly in a lab bench before touching production.']
      }
    ],
    interviewQA: [
      { q: 'Can a forklift scanner roam seamlessly with 802.11r Fast Transition between a Cisco AP and an Aruba AP broadcasting the same SSID?', a: 'B1-B2: No—Cisco and Aruba do not share roaming security keys, so the scanner has to fully log in again. Senior Detail: 802.11r FT distributes `PMK-R0/R1` keys exclusively inside a single vendor’s Mobility Domain (`MDID`). Crossing Cisco ↔ Aruba breaks FT/OKC caching, omits cross-vendor 802.11k neighbors, and forces full EAP-TLS + 4-way handshake (often 300–1,500 ms), risking dropped WMS/VoIP/AGV sessions.', difficulty: 'Principal' },
      { q: 'If both Cisco and Aruba put clients on the exact same L2 VLAN during a migration, is roaming now seamless?', a: 'B1-B2: Better, because the device keeps its IP address, but it still pauses to re-authenticate. Senior Detail: Shared L2 VLAN/gateway avoids DHCP renegotiation and NAT/IP resets, yet L2 cryptographic keys (PMK/PTK/FT) remain completely separate—so full EAP latency and 802.11k neighbor blindness still occur across the boundary.', difficulty: 'Senior' },
      { q: 'Where is the safest place to put a temporary Cisco-to-Aruba physical boundary during a multi-day warehouse cutover?', a: 'B1-B2: At thick walls, closed doors, or between separate floors—never down the middle of an open aisle. Senior Detail: Place cutover seams along RF-isolated architectural boundaries (fire-rated concrete walls, airlocks, stairwells, separate buildings) where moving clients naturally pause or transition briefly, and cut over contiguous production zones atomically.', difficulty: 'Senior' },
      { q: 'What happens if Cisco advertises MDID `0x1111` and Aruba advertises MDID `0x2222` on the same SSID name?', a: 'B1-B2: Some client drivers get confused and drop or take a long time to reconnect. Senior Detail: Older/buggy supplicants cache the initial Mobility Domain ID and attempt invalid FT Reassociation requests when encountering the other vendor’s BSSID, triggering status-code rejections until fallback timer expiry. Always test exact OS/scanner driver versions in a dual-vendor bench before allowing coexistence.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Dual-Vendor Roaming Test Matrix & Cutover Seam Map',
      objectives: ['Target client device list (Windows, macOS, Zebra Android, iOS, AGV)', 'Floorplan zoning sketch'],
      steps: [
        'Design a 6-row lab test script checking: same-SSID same-VLAN transition, different MDID FT behavior, VoIP/Telnet session drop duration, and ping loss count.',
        'Draw atomic cutover boundary lines on a 2-building factory map ensuring zero seams bisect open forklift/AGV transit corridors.',
        'Specify exact rollback switchport/RF steps if pilot client drivers stall across the seam.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 Client Roaming & Policy Profile Guide', url: REFS.c9800Cg1715 },
      { label: 'HPE Aruba Networking AOS-10 Architectural Overview', url: REFS.arubaAos10 },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-rf-ap-placement-poe-switch',
    title: 'RF Profile Conversion, 1:1 Swap vs Redesign Decision Tree & Switchport/PoE/mGig Prep',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Convert Cisco RRM/TPC/DCA settings cleanly into Aruba ARM/AirMatch, decide objectively when a 1:1 AP mount swap is safe vs requiring RF redesign, and standardize access-switchport VLAN/native/trunk/PoE/LLDP/mGig prep before installers arrive.',
    tags: ['RF Conversion', 'AirMatch', 'ARM', '1:1 Swap', 'Switchport Prep', 'LLDP', 'mGig', 'PoE'],
    overview: 'A 1-for-1 bracket swap looks cheapest on paper—until engineers discover the old Cisco APs were spaced for **2.4 GHz legacy office density**, **lacked 6 GHz LPI line-of-sight**, or sat on **802.3af/at 1G switchports** unable to power tri-radio Aruba Wi-Fi 6E/7 APs. Disciplined pre-cutover auditing converts RF profiles safely and prepares switchports programmatically weeks before scissors lifts roll onto the floor.',
    keyConcepts: [
      { term: '1:1 Swap vs RF Redesign Criteria', detail: '1:1 swapping works ONLY when the legacy Cisco deployment already delivered validated 5 GHz (e.g., -65/-67 dBm) coverage using compatible antenna patterns and rack layout has not changed. Sites with historic coverage complaints, 2.4-only spacing, new racking, or 6 GHz goals require **targeted APoS + RF redesign**.' },
      { term: 'Cisco RRM vs Aruba ARM / AirMatch Tuning', detail: 'Translate **minimum/maximum Tx power bounds**, **channel widths** (20 MHz warehouse / 20–40 MHz office), **allowed UNII/DFS channel sets** (per country regulatory domain!), and **legacy data-rate pruning** deliberately—never leave default factory AirMatch/RRM unchecked (`max power` default causes instant warehouse plenum CCI).' },
      { term: 'Switchport Readiness (CDP vs LLDP & VLAN Modes)', detail: 'Cisco APs negotiate power/info heavily via **CDP**; Aruba APs rely strictly on **LLDP / LLDP-MED** (for 802.3at/bt power requests, VLAN discovery, and topology visibility). Pre-stage port templates matching **Bridge Mode** (trunk + untagged mgmt native VLAN) vs **Tunnel Mode** (access VLAN or AP mgmt VLAN).' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Never rely on "6 GHz equals 5 GHz coverage" during 1:1 swaps—higher free-space path loss (~+1.5 to +2.5 dB extra over 5 GHz plus slightly different wall attenuation and strict LPI/SP EIRP caps) means **6 GHz cells shrink** relative to legacy 5 GHz cells unless verified.',
      'Bracket & external antenna trap: Cisco mounting brackets and RP-TNC antenna connectors **do not physically fit** Aruba AP chassis/mounts (some external connectors differ or require approved adapter jumpers adding loss). Budget new mounting kits, conduit clamps, and lift hours explicitly.',
      'Precondition & Risk Warning: Never strip legacy Cisco switchport configs in advance without keeping the exact rollback template backed up per port (`port_desc`, `old_vlan`, `old_trunk_allowed`, `old_power`). Verify switch PSU headroom for **new 802.3bt Class 6 AP draws** before bulk cutover.',
      'Deterministic Rollback: Pre-stage new Aruba AP ports cleanly using documented port profiles (`ARUBA-BRIDGE-AP` / `ARUBA-TUNNEL-AP`) tagged by maintenance script; preserve the pre-cutover IOS/IOS-XE running-config snapshot in Git/NetBox for rapid per-switch rollback.'
    ],
    cliConfigs: [
      {
        title: 'Access Switchport Prep: Cisco AP Legacy -> Aruba Bridge/Tunnel AP (Simulated)',
        platform: 'Cisco Catalyst 9300 IOS-XE 17.12+ (Simulated — Device tested: 0)',
        code: `! Verify switch supports LLDP (MANDATORY for Aruba 802.3at/bt PoE negotiation!)
lldp run
!
! --- Target ARUBA BRIDGE-MODE AP Port Template (AP drops VLAN 110/210/310 locally) ---
interface TenGigabitEthernet1/0/24
 description AP-WH01-A04 [ARUBA-MIG-WAVE1-BRIDGE]
 switchport mode trunk
 switchport trunk native vlan 90
 switchport trunk allowed vlan 90,110,210,310
 switchport nonegotiate
 spanning-tree portfast trunk
 power inline auto
 lldp transmit
 lldp receive
!
! Verify PoE class & mGig link negotiation immediately after plug-in
show lldp neighbors TenGigabitEthernet1/0/24 detail
show power inline TenGigabitEthernet1/0/24 detail`
      },
      {
        title: 'Aruba AOS 10 / AOS 8 Bounded RF Profile Translation (Simulated)',
        platform: 'ArubaOS 8.10 / AOS-10 RF Template (Simulated — Device tested: 0)',
        code: `rf dot11a-radio-profile WH-HIGHBAY-5G-ARUBA
 min-tx-power 11
 max-tx-power 17
 max-channel-bandwidth 20MHz
 min-basic-rate 12
! Note: Verify country regulatory domain (e.g., DE/PL/US/UK) & DFS rules prior to apply!
rf arm-profile ARM-WH-BOUNDED
 assignment maintain
 min-tx-power 11
 max-tx-power 17`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show lldp neighbors detail` validates active LLDP power negotiation (`802.3bt` Class 6 where supported), preventing Aruba APs from booting in downgraded low-power radio mode.',
    comparisonTable: {
      title: '1:1 Swap vs RF Redesign Decision Matrix',
      headers: ['Site Indicator', '1:1 Swap Safe?', 'Required Engineering Action'],
      rows: [
        ['Validated 5 GHz C9100 floor (<3 yrs old, zero tickets)', 'Generally Yes (spot check)', 'Verify bracket/connector fit + spot passive walk + PoE'],
        ['Old 2.4 GHz-era AireOS spacing (20–30 m gaps)', 'NO — Redesign Required', 'Run APoS + add density to eliminate 5/6 GHz holes'],
        ['Warehouse with changed racking / new steel mezzanines', 'NO — Redesign Required', 'Full-rack APoS + directional aisle antenna review'],
        ['New 6 GHz primary requirement across concrete offices', 'Conditional Redesign', 'Re-model LPI 6 GHz attenuation & 802.3bt switch upgrades']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Aruba Wi-Fi 6E AP boots on a Cisco Catalyst 9300 UPOE switchport yet flashes amber LED / disables 6 GHz radio',
        causes: ['Global `lldp run` disabled on legacy Cisco switch (which previously used CDP exclusively for Cisco APs), blocking 4-pair PoE negotiation.'],
        resolution: ['Enable `lldp run` globally plus `lldp transmit`/`lldp receive` on AP ports and bounce port (`shut`/`no shut`) to renegotiate PoE Class 6/8.']
      },
      {
        symptom: 'Bridged Aruba AP comes online in Central (`VLAN 90`), yet corporate clients on `VLAN 110` fail DHCP',
        causes: ['Switchport configured as `switchport mode access vlan 90` (copied from Cisco Local Mode!) instead of trunk permitting client VLANs.'],
        resolution: ['Convert Bridge Mode AP ports to `mode trunk`, `native vlan 90` (AP mgmt), and explicitly permit every bridged client VLAN (`110,210,310`).']
      }
    ],
    interviewQA: [
      { q: 'Why does forgetting `lldp run` on a Cisco access switch cripple newly plugged-in Aruba Wi-Fi 6E/7 APs?', a: 'B1-B2: Cisco switches speak CDP by default, while Aruba APs need LLDP to ask for full PoE power. Senior Detail: High-power 802.3at/bt APs negotiate dynamic wattage via LLDP-MED TLV exchanges. Without LLDP enabled, the switch defaults to basic legacy hardware-class power (often capping at 15.4–25.5 W), forcing APs into reduced-radio/low-power mode.', difficulty: 'Senior' },
      { q: 'Compare switchport config requirements for Cisco Local Mode APs vs Aruba Bridge Mode APs.', a: 'B1-B2: Tunnel APs only need one VLAN port; Bridge APs need a trunk port carrying all user VLANs. Senior Detail: Cisco Local Mode (and Aruba Tunnel Mode) encapsulate client frames back to the controller/gateway over a single AP management VLAN (`mode access`). Aruba Bridge Mode (like Cisco FlexConnect Local Switching) drops client frames straight onto the switch, requiring `mode trunk` + untagged mgmt native VLAN + explicit allowed user VLANs.', difficulty: 'Senior' },
      { q: 'When would you refuse a stakeholder’s request to save money by doing a 1:1 mount swap from 8-year-old Cisco APs to Wi-Fi 6E?', a: 'B1-B2: Whenever the old AP spots were designed for older slow bands or the building changed. Senior Detail: Legacy 2.4 GHz-era AP layouts sit too far apart for dense 5/6 GHz cells, often violate modern rack/wall changes, and fail 6 GHz LPI power budgets. Reusing bad mount spots locks in poor SNR and wasted Wi-Fi 6E CAPEX.', difficulty: 'Principal' },
      { q: 'Why do you keep `min/max TX power` bounded in both Cisco RRM and Aruba AirMatch/ARM?', a: 'B1-B2: Without limits, APs can shout too loud or whisper too quiet depending on noise spikes. Senior Detail: Unbounded max power (20–24+ dBm) breaks TX symmetry with 12 dBm handheld scanners and inflates warehouse plenum CCI; unbounded low power collapses aisle cell edges unexpectedly during inventory swings.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Generate Pre-Cutover Switchport Audit & LLDP Readiness Script',
      objectives: ['Sample 10-port Cisco switch config snippet', 'Target Bridge vs Tunnel VLAN list'],
      steps: [
        'Audit sample switchports for 4 blockers: missing `lldp run`, `mode access` on Bridge Mode APs, insufficient PoE class (`802.3at` vs `bt`), and legacy `100M` speed caps.',
        'Draft clean parameterized Bridge-Mode and Tunnel-Mode Catalyst switchport templates plus exact pre-cutover rollback blocks.',
        'Verify mounting bracket hardware compatibility and external RF connector adapters before scheduling lift crews.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking Wireless TechDocs', url: REFS.arubaWireless },
      { label: 'IEEE 802.3bt Four-Pair PoE Standard', url: REFS.ieee8023bt },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-coexistence-pilot-warehouse',
    title: 'Dual-Vendor Coexistence RF Interference Budget, Pilot Site Scoring & 72-Hour Scanner Soak Test',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Manage dual-vendor Cisco + Aruba coexistence during pilot builds using strict RF channel/EIRP budgets, objective pilot site selection rubrics, and a rigorous 72-hour production warehouse barcode-scanner soak test.',
    tags: ['Coexistence', 'Pilot Site', 'Soak Test', 'Interference Budget', 'Scanner Validation', 'Go/No-Go'],
    overview: 'Hanging 50 pilot Aruba APs right next to 50 live Cisco APs on the same channels instantly **doubles channel utilization, triggers CCI chaos, and invalidates every pilot metric**. Successful pilots engineer an explicit **RF coexistence budget** (split non-overlapping channels, bounded EIRP, isolated test SSIDs) and validate success via an objective **72-hour peak-shift soak test** using real warehouse barcode scanners, forklifts, and WMS apps.',
    keyConcepts: [
      { term: 'Split-Channel Coexistence Budget', detail: 'In a temporary side-by-side pilot zone, assign Cisco and Aruba APs to **mutually exclusive non-overlapping 20 MHz channels** (e.g., Cisco on UNII-1 `36/40/44/48` + selected UNII-3; Aruba pilot on non-DFS UNII-3/UNII-2c subset) with capped Tx power—minimizing mutual CCA contention while keeping production stable.' },
      { term: 'Pilot Site Archetype Selection', detail: 'Never pick only a quiet carpeted HQ floor as the sole pilot! Select **1 representative office + 1 harsh high-bay warehouse/factory site** containing real metal racking, cold/EMI zones, legacy scanners, local IT hands, and active 24x5 shifts.' },
      { term: '72-Hour Production Soak Test Gate', detail: 'A 10-minute engineer ping test proves nothing. A real Go/No-Go pilot soak runs across **multiple shifts (at least 72 hours including peak picking/receiving)** capturing scanner drops, WMS transaction latency, RADIUS auth success %, roaming failures, AP CPU/memory, and helpdesk ticket volume.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Pilot coexistence intentionally leaves **fewer channels per vendor** (e.g., 4–6 channels each in 5 GHz), meaning temporary capacity drops slightly—never size final production throughput from a half-spectrum pilot test; judge stability, roaming, auth, and error rates.',
      'Dedicated test SSID rule: During side-by-side bench/soak coexistence, run pilot scanners on a **dedicated pilot SSID** (e.g., `IND-SCAN-PILOT`) rather than duplicating the live Cisco production SSID—preventing accidental roaming bounce of un-migrated floor workers onto pilot APs.',
      'Precondition & Risk Warning: Never leave temporary dual-vendor APs powered in permanent side-by-side overlap past the agreed pilot window (e.g., 14–21 days). Unplug/admin-down legacy APs immediately after zone sign-off to restore full 5/6 GHz channel reuse.',
      'Deterministic Rollback: Keep a **single-command escape hatch** on pilot Zebra/Honeywell EMM groups to flip scanners back to production Cisco SSID in <2 minutes if WMS freeze/drop rate exceeds agreed pilot thresholds (e.g., >1% failed scans or auth drop >0.5%).'
    ],
    cliConfigs: [
      {
        title: 'Pilot Split-Channel Coexistence Plan (Cisco + Aruba — Simulated)',
        platform: 'RF Coexistence Design Allocation (Simulated — Device tested: 0)',
        code: `# Temporary 20 MHz 5 GHz channel partition (EU/ETSI example — verify local country regs!)
CISCO_PROD_CHANNELS:   36, 40, 44, 48, 100, 104, 108, 112   # Live production locked
ARUBA_PILOT_CHANNELS:  52, 56, 60, 64, 116, 120, 124, 128   # Pilot Aruba ONLY
# Guardrails:
# - Verify DFS channel support on EVERY legacy scanner/AGV before putting pilot on 52-64/116-128!
# - If scanners lack DFS, carve non-DFS UNII-1/3 split: Cisco 36,40,149,153 | Aruba 44,48,157,161
# - Cap 2.4 GHz pilot radios OFF or strictly 1/6 vs 11 at low TX to prevent 2.4 GHz meltdown!`
      },
      {
        title: 'Python 72-Hour Pilot Soak Go/No-Go Rubric Evaluator (Simulated)',
        platform: 'Python 3.12+ Pilot Gate Scorer (Simulated — Device tested: 0)',
        code: `pilot_kpi = {
    "duration_hours": 72,
    "active_scanners_tested": 25,
    "auth_success_pct": 99.7,        # Gate >= 99.5%
    "wms_disconnects_per_shift": 0,  # Gate <= 1 minor transient
    "avg_roam_gap_ms": 64,           # Gate <= 120 ms target client
    "critical_ap_reboots": 0,        # Gate == 0
    "tickets_opened": 1,             # Gate <= baseline
    "legacy_baseline_tickets": 3,
}
checks = [
    ("Duration >= 72h", pilot_kpi["duration_hours"] >= 72),
    ("Auth >= 99.5%", pilot_kpi["auth_success_pct"] >= 99.5),
    ("WMS disconnects <= 1", pilot_kpi["wms_disconnects_per_shift"] <= 1),
    ("Roam gap <= 120ms", pilot_kpi["avg_roam_gap_ms"] <= 120),
    ("Zero AP crashes", pilot_kpi["critical_ap_reboots"] == 0),
    ("Tickets <= baseline", pilot_kpi["tickets_opened"] <= pilot_kpi["legacy_baseline_tickets"]),
]
for name, ok in checks: print(f"[{'PASS' if ok else 'FAIL'}] {name}")
print("WAVE 1 AUTHORIZATION:", "GO" if all(ok for _, ok in checks) else "HOLD")`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Pilot Go/No-Go script verifies all 6 quantitative SLA gates over a full 72-hour shift window (25 live scanners, 99.7% auth, 64 ms avg roam gap, 0 AP reboots) before unlocking bulk 50-site waves.',
    comparisonTable: {
      title: 'Pilot Candidate Archetypes & Validation Score Criteria',
      headers: ['Pilot Selection Factor', 'Weak Pilot (Avoid)', 'Strong Pilot (Recommended)'],
      rows: [
        ['Environment Difficulty', 'Quiet empty HQ conference floor only', 'High-bay metal warehouse + representative branch office'],
        ['Client Fleet Mix', 'IT engineers’ new Wi-Fi 6E laptops', 'Real Zebra/Honeywell scanners, AGV, VoIP, legacy tablets'],
        ['Test Duration', '2-hour evening ping walk', '72-hour continuous peak-shift WMS soak'],
        ['Coexistence RF Hygiene', 'Same channels / Auto-RF fighting live Cisco', 'Explicit split non-overlapping 20 MHz channel partition']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Legacy production Cisco scanners suddenly experience 30% higher latency the day pilot Aruba APs are turned on',
        causes: ['Both vendors ran default Auto-RF/AirMatch selecting identical UNII-1 channels (`36/40/44/48`) and overlapping 2.4 GHz `1/6/11`.', 'Aruba pilot broadcast unnecessary extra SSIDs bloating beacon airtime.'],
        resolution: ['Immediately enforce the split-channel coexistence map and disable/lower 2.4 GHz radios on non-2.4 pilot Aruba APs.', 'Restrict pilot Aruba APs to the single test SSID (`IND-SCAN-PILOT`) until full atomic cutover.']
      },
      {
        symptom: 'Pilot barcode scanners pass roaming tests easily inside UNII-1 but disappear when Aruba shifts to DFS channel 100',
        causes: ['Older handheld firmware/country SKU disables UNII-2/UNII-2e DFS channels or stalls long during passive DFS scanning.'],
        resolution: ['Verify exact scanner regulatory channel support matrix before putting pilot/production APs on DFS channels.', 'Pin scanner-critical zones to supported non-DFS channels until firmware upgrades certify DFS support.']
      }
    ],
    interviewQA: [
      { q: 'Why do you test coexistence pilots on a dedicated test SSID instead of cloning the live production SSID?', a: 'B1-B2: Cloning the live SSID pulls unprepared workers onto the pilot network and breaks roaming. Senior Detail: Broadcasting the live SSID on overlapping Aruba APs causes non-pilot clients to bounce across isolated Cisco ↔ Aruba mobility domains (full EAP-TLS + MDID mismatches). Using `IND-SCAN-PILOT` restricts traffic cleanly to the 20–25 instrumented pilot devices with instant EMM rollback.', difficulty: 'Principal' },
      { q: 'What happens to warehouse RF if you hang pilot Aruba APs alongside live Cisco APs on default Auto-RF settings?', a: 'B1-B2: Both vendors fight over the exact same channels and slow everything down. Senior Detail: Neither vendor’s RRM/AirMatch coordinates channel allocation with the rival platform—both see elevated noise/interference, potentially jump channels simultaneously, double co-channel beacons, inflate CCA busy time, and invalidate pilot throughput/roam baselines.', difficulty: 'Senior' },
      { q: 'Why is a quiet HQ office floor a terrible choice as your ONLY migration pilot site?', a: 'B1-B2: Offices are easy—they won’t catch warehouse scanner, metal rack, or roaming bugs. Senior Detail: Enterprise migrations usually fail on legacy warehouse barcode scanners, directional antennas, high-ceiling multipath, -25°C enclosures, and shift-critical WMS timeouts. Always include your toughest real industrial archetype before authorizing bulk 2,000-AP purchases/waves.', difficulty: 'Principal' },
      { q: 'What minimum quantitative evidence should exist before declaring Pilot "GO" for Wave 1?', a: 'B1-B2: Multiple full work shifts with real devices, low drops, fast roaming, and zero crashes. Senior Detail: At least 72 hours of peak-shift operation across >=20 real scanners/clients measuring auth success >=99.5%, zero AP crashes/memory leaks, roaming gap within app tolerance, zero regression in WMS scan latency, and ticket volume <= legacy baseline—signed off jointly by IT and Warehouse Operations.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Build a Split-Channel Coexistence Plan & 72-Hour Soak Scorecard',
      objectives: ['Local country regulatory channel list (e.g., ETSI/FCC)', 'Python scorer script above'],
      steps: [
        'Partition non-DFS + DFS 20 MHz 5 GHz channels cleanly between Cisco prod and Aruba pilot (note any DFS-incompatible legacy client caveats).',
        'Define 2.4 GHz containment settings preventing pilot beacons from degrading legacy floor IoT.',
        'Draft the Warehouse Manager co-signed Go/No-Go pilot exit criteria sheet (including instant EMM rollback steps).'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking Wireless TechDocs', url: REFS.arubaWireless },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'IEEE 802.11 Wireless LAN Standard', url: REFS.ieee80211 }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-50site-2000ap-cutover-waves',
    title: '50-Site / 10-Country / 2,000-AP Phased Cutover Waves, Regulatory Domains & Manufacturing Rollback',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Orchestrate a multi-country enterprise rollout of 2,000 APs across 50 manufacturing/warehouse/office sites—sequencing wave risk tiers, enforcing local country RF regulatory domains (10 countries), planning shift freezes, and scripting deterministic per-zone rollback.',
    tags: ['Cutover Waves', '50 Sites', '2000 APs', '10 Countries', 'Regulatory Domain', 'Rollback', 'Change Window'],
    overview: 'Executing 2,000 AP cutovers across 10 countries is an **industrial logistics and risk-engineering program** as much as an RF project. Ordering wrong regulatory domain SKUs (e.g., `-US` shipped to EU/Japan), cutting over peak Q4 shipping hubs first, or skipping explicit **Go/No-Go checkpoint clocks** inside Sunday maintenance windows guarantees aborted cutovers and costly halted production lines.',
    keyConcepts: [
      { term: 'Risk-Tiered Wave Sequencing', detail: 'Never start with the flagship 300-AP 24x7 factory! Sequence **Wave 0** (Lab + 1 Office + 1 Pilot Warehouse) → **Wave 1** (3–5 low-risk small branches) → **Wave 2** (Regional mid-size offices/depots) → **Wave 3** (Large daytime factories) → **Wave 4** (Flagship 24x7 logistics hubs with dedicated vendor war-room).' },
      { term: 'Multi-Country Regulatory Domain Compliance', detail: 'Across 10 countries, permitted 5 GHz UNII channels, DFS/TPC rules, outdoor power limits, and **6 GHz Standard Power / LPI / AFC legality** vary drastically (FCC vs ETSI vs UK vs JP/KR/IN/BR). Hardware SKUs (`RW`/`US`/`JP`/`EG`) and Aruba Central/Controller **country codes** must match legal installation jurisdictions strictly before shipment.' },
      { term: 'Time-Boxed Change Window & Point of No Return', detail: 'Every cutover runbook requires hard clock gates (e.g., Window 00:00–06:00: physical swap by 02:30, core smoke tests by 03:30, **Point-of-No-Return Decision at 04:00**, leaving 2 full hours to execute rollback and re-verify Cisco baseline before 06:00 shift start!).' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical realistic overnight swap throughput depends on ceiling height, lift access, rack safety permits, and cabling condition (~15–25 office APs or **6–12 high-bay directional warehouse APs** per 2-person certified rigging crew per 6-hour window)—never assume flat "50 APs/night" inside active 14 m racking.',
      'Supply chain & staging discipline: Pre-stage APs centrally or locally—claim serials in Aruba Central, assign Group/Site/Labels, apply approved golden firmware, print high-contrast asset/AP-name labels **matching physical floorplans**, and test PoE boot before scissor-lift night!',
      'Precondition & Risk Warning: Honor **business blackout freezes** (month-end finance close, peak Black Friday/Q4 warehouse surges, regulatory audits, scheduled ERP upgrades) and NEVER schedule two interdependent changes (e.g., WAN router swap + Wi-Fi migration) in the same site window.',
      'Deterministic Rollback: Keep old Cisco APs **labeled and physically intact beside the lift/staging cage** (never tossed in scrap bins!) with original switchport configs saved per MAC/port until post-cutover stability passes. If the 04:00 gate fails, re-mount/plug legacy Cisco APs, restore switchport profile, verify WLC join + test scanner WMS login before shift handoff.'
    ],
    cliConfigs: [
      {
        title: 'Python 50-Site / 2,000-AP Wave Capacity & Schedule Planner (Simulated)',
        platform: 'Python 3.12+ Rollout Logistics Estimator (Simulated — Device tested: 0)',
        code: `waves = [
    {"wave": "W0 Pilot",    "sites": 2,  "aps": 80,  "type": "1 office + 1 WH",       "soak_days": 14},
    {"wave": "W1 Branches", "sites": 12, "aps": 240, "type": "Small regional sites",  "soak_days": 7},
    {"wave": "W2 Mid-Tier", "sites": 18, "aps": 540, "type": "Depots + large office", "soak_days": 7},
    {"wave": "W3 Factories","sites": 12, "aps": 660, "type": "High-bay mfg plants",   "soak_days": 7},
    {"wave": "W4 Flagship", "sites": 6,  "aps": 480, "type": "24x7 core hubs",        "soak_days": 14},
]
total_sites = sum(w["sites"] for w in waves)
total_aps = sum(w["aps"] for w in waves)
print(f"Total: {total_sites} sites | {total_aps} APs")
for w in waves:
    nights = round(w["aps"] / 20)  # Illustrative blended crew pace (20 APs/program-night)
    print(f"  {w['wave']:12s}: {w['sites']:2d} sites, {w['aps']:3d} APs | ~{nights:2d} crew-nights | soak {w['soak_days']}d")`
      },
      {
        title: 'Cutover Night Runbook Gate Timeline (00:00–06:00 Shift Window — Simulated)',
        platform: 'Manufacturing Change Control CAB Template (Simulated — Device tested: 0)',
        code: `00:00  Confirm backup snapshots (WLC/Switch/ClearPass) + site shift freeze active
00:15  Apply pre-validated Aruba switchport templates (LLDP + Bridge/Tunnel VLANs)
00:30  Physical swap Zone-by-Zone; retain removed Cisco APs labeled in staging crate!
02:30  GATE 1: All target APs online in Aruba Central + expected PoE Class + correct Country Code
03:00  Smoke tests: Corp EAP-TLS, Scanner WMS scan/pick, Guest portal CoA, Roam walk test
04:00  *** POINT OF NO RETURN (GO / ROLLBACK DECISION WITH SITE LEAD) ***
       - IF NO-GO: Re-hang/re-patch labeled Cisco APs, restore switchport backup, verify WLC join
05:30  Shift readiness sign-off + hypercare bridge handoff (local tech on-site Day 1)`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Rollout model sums cleanly to 50 sites / 2,000 APs across 5 risk-tiered waves with explicit 7–14 day soak gates and a hard 04:00 rollback boundary protecting 06:00 manufacturing shift start.',
    comparisonTable: {
      title: 'Multi-Country Cutover Wave Governance Matrix',
      headers: ['Wave Tier', 'Sites / APs', 'Primary Risk Focus', 'Exit Gate to Next Wave'],
      rows: [
        ['Wave 0 (Pilot)', '2 sites / ~80 APs', 'RF/Antenna/ClearPass/Scanner proof', '72h soak + 14d stability + Exec sign-off'],
        ['Wave 1 (Small Branches)', '12 sites / ~240 APs', 'Supply chain, switch prep, remote staging', '0 P1 outages, <2% rework rate'],
        ['Wave 2 (Mid-Tier)', '18 sites / ~540 APs', 'Multi-country regulatory codes, WAN balance', '100% country code audit + auth >=99.5%'],
        ['Wave 3 (Factories)', '12 sites / ~660 APs', 'Rigging safety, EMI, directional aim, shifts', 'WMS pick latency parity + full-rack walk'],
        ['Wave 4 (Flagship 24x7)', '6 sites / ~480 APs', 'Zero-downtime hypercare war-room execution', '30d SLA stability -> unlock decomm']
      ]
    },
    troubleshooting: [
      {
        symptom: 'APs shipped to a regional European or APAC factory refuse to bring up 5 GHz / 6 GHz channels or throw regulatory mismatch alerts',
        causes: ['Wrong regional hardware SKU shipped (e.g., FCC/US hardware sent to non-FCC site) or Aruba Central site country code misconfigured.'],
        resolution: ['STOP installation immediately—do NOT force wrong country codes (illegal radio operation). Quarantine mismatched SKUs and expedite correct `RW` / regional domain AP stock.']
      },
      {
        symptom: 'At 03:45 during a factory window, 40% of scanners fail connecting to Aruba and lift crew has only 1 hour left before shift start',
        causes: ['Unexpected legacy scanner firmware/cert incompatibility missed on a unique plant line (non-pilot model!).'],
        resolution: ['Execute the **04:00 Point-of-No-Return rollback** without ego: leave the working legacy Cisco APs on the floor (or re-patch labeled crates), restore saved Cisco switchport configs, verify WLC join + test WMS scan by 05:30, and schedule root-cause lab repro before rebooking wave.']
      }
    ],
    interviewQA: [
      { q: 'Why do you calculate a hard "Point of No Return" clock time inside every factory Wi-Fi cutover window?', a: 'B1-B2: So you always have enough time to switch back safely before workers arrive at 6 AM. Senior Detail: Without a pre-agreed decision gate (e.g., 04:00 in a 00:00–06:00 window), teams keep debugging optimistically until 05:45—leaving zero runway to restore Cisco APs and causing an unscheduled multi-hour plant stoppage. Hard clocks remove emotion from rollback.', difficulty: 'Principal' },
      { q: 'Why must you NEVER throw away or un-label old Cisco APs during cutover night?', a: 'B1-B2: Because you might need to put them right back up if something breaks. Senior Detail: Labeling each removed Cisco AP with its exact switchport and ceiling grid coordinate—and holding them in a staging crate through the post-cutover soak period—turns an emergency rollback into a deterministic 60-minute physical swap instead of a chaotic guessing game.', difficulty: 'Senior' },
      { q: 'What regulatory trap hits global 10-country wireless rollouts most frequently?', a: 'B1-B2: Different countries allow different Wi-Fi channels and hardware models. Senior Detail: Shipping FCC-locked (`-US`) SKUs into EU/UK/APAC sites, enabling illegal 6 GHz channels where local telecom regulators haven’t cleared LPI/AFC, or forgetting country-specific DFS rules triggers legal non-compliance and unusable radios. Enforce country-code verification at procurement AND Central site staging.', difficulty: 'Principal' },
      { q: 'Why is "50 APs swapped per night" unrealistic in a 14 m high-bay warehouse compared to a dropped-ceiling office?', a: 'B1-B2: High warehouses need lifts, safety barriers, and careful directional aiming, which takes much longer. Senior Detail: Office swaps take 10–15 min/AP on a fiberglass ladder. High-bay warehouses require aisle lockouts, scissor-lift repositions, fall-arrest checks, external coax/weatherproofing, inclinometer downtilt aiming, and bracket torque—realistically ~6–12 APs per 2-person crew per 6-hour window.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Construct a 50-Site Cutover CAB Runbook & Multi-Country Regulatory Checklist',
      objectives: ['Python wave estimator above', 'Synthetic 10-country site list (e.g., US, DE, PL, UK, FR, ES, NL, MX, JP, AU)'],
      steps: [
        'Build a mock SKU/regulatory domain guard matrix flagging `US` vs `RW` vs `JP` hardware & 6 GHz legality per country.',
        'Draft a 00:00–06:00 minute-by-minute runbook containing physical swap milestones, smoke tests, `04:00` Go/Rollback gate, and Day-1 hypercare handoff.',
        'Define exact rollback trigger thresholds (e.g., >5% AP join failure, WMS scan login failure, unresolved CoA drop).'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking AOS-10 Architectural Overview', url: REFS.arubaAos10 },
      { label: 'HPE Aruba Networking Wireless TechDocs', url: REFS.arubaWireless },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support }
    ]
  });

  addTopic(cisco, CAT, SUB_MIG, {
    id: 'wifi-mig-decomm-monitoring-acceptance',
    title: 'Post-Cutover SLA Monitoring, AireOS/C9800 Decommissioning, Asset/License Cleanup & Executive Sign-Off',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Close out a 2,000-AP enterprise migration cleanly—tracking 30-day hypercare SLA telemetry against pre-migration baselines, executing safe AireOS/C9800/ISE decommissioning with zero orphaned configs, reconciling licenses/assets, and delivering executive acceptance sign-off.',
    tags: ['Decommissioning', 'SLA Monitoring', 'Hypercare', 'License Cleanup', 'Asset Inventory', 'Sign-Off'],
    overview: 'A migration is **not finished** when the last AP blinks green. Orphaned WLC management IPs, forgotten RADIUS NADs, dead DHCP reservations, stale SNMP pollers, and double-paid Smart Licenses/maintenance contracts bleed money and attack surface for years. Formal **30-day SLA validation**, **controlled decommissioning**, and **written executive acceptance** turn a technical swap into a closed, auditable program win.',
    keyConcepts: [
      { term: 'Pre- vs Post-Cutover Baseline Parity', detail: 'Compare hard KPIs captured *before* migration against 30-day Aruba Central/ClearPass post-cutover metrics: **802.1X auth success %**, **average roam duration**, **channel utilization / retries**, **DHCP/DNS latency**, and **wireless ServiceDesk tickets per 1,000 users**.' },
      { term: 'Safe Decommissioning Hygiene', detail: 'Decommission in stages: (1) **Power-down/Quarantine** legacy AireOS/C9800 controllers (keep VM snapshot/config archive for 30–60 days!), (2) **Revoke** unused RADIUS NAD secrets, TACACS entries, DNS A/PTR records, DHCP scopes, and monitoring alerts, (3) **Sanitize** decommissioned AP flash/configs (`write erase` / factory reset) before resale or e-waste!' },
      { term: 'License, Asset & CMDB Reconciliation', detail: 'Update NetBox/CMDB/IPAM, remove legacy Cisco AP serials from Smart Licensing / DNA / Catalyst Center inventory & support renewals (preventing renewal double-billing!), and confirm Aruba Central foundation/advanced subscription expiry alignment.' }
    ],
    architectureDetails: [
      'Design assumption & threshold note: Typical hypercare exit assumes **30 consecutive days** post final flagship wave with zero unresolved P1/P2 wireless defects, all critical post-install survey validation files archived, and Day-2 NOC operational handoff complete.',
      'Data sanitization & security rule: Never hand returned/resold Cisco APs or WLC disks to recycling/resale brokers containing cached PSKs, SNMP communities, admin password hashes, or management certificates—execute documented factory-reset/zeroization with serial-number destruction certificates.',
      'Precondition & Risk Warning: Never shut down legacy Cisco WLCs or remove ISE wireless policy sets until confirming **0 active joined APs (`show ap summary` = 0)** and **0 active RADIUS auth hits** from retired NAD subnets over a continuous 14-day watch period (catches forgotten basement/closet APs!).',
      'Deterministic Rollback: Archive encrypted final running-configs, C9800 tech-support bundles, and offline VM snapshots of retired virtual controllers for 90 days in cold storage so regulatory/forensic inquiries or late hidden-site discoveries remain auditable.'
    ],
    cliConfigs: [
      {
        title: 'Final Legacy Controller Zero-Load & Zeroization Audit (C9800 — Simulated)',
        platform: 'Cisco Catalyst 9800 IOS-XE 17.15 (Simulated — Device tested: 0)',
        code: `! Confirm ZERO remaining APs & ZERO active wireless clients across 14-day watch!
show ap summary
show wireless client summary
show wireless stats client summary | include Active
!
! Verify ZERO orphaned Catalyst Center / Prime / ISE / DNS dependencies before shutdown
! Export encrypted final archive config to off-box vault BEFORE erasing!
copy running-config scp://vault@192.0.2.90/backups/c9800-final-decomm.cfg
!
! Post-approval hardware disposal sanitization (destructive — CAB approved ONLY!)
! factory-reset all`
      },
      {
        title: 'Python Post-Cutover Executive SLA & Decomm Readiness Checklist (Simulated)',
        platform: 'Python 3.12+ Closeout Audit Gate (Simulated — Device tested: 0)',
        code: `closeout = {
    "joined_legacy_cisco_aps": 0,
    "ise_wireless_hits_14d": 0,
    "post_install_surveys_archived": 50,  # out of 50 sites
    "tickets_delta_pct": -34.0,           # 34% fewer Wi-Fi tickets vs baseline!
    "auth_success_30d_pct": 99.82,
    "cmdb_serials_reconciled": True,
    "cisco_smart_net_cancelled": True,
    "noc_runbooks_handed_off": True,
}
gates = [
    ("Zero legacy APs", closeout["joined_legacy_cisco_aps"] == 0),
    ("Zero ISE wireless hits (14d)", closeout["ise_wireless_hits_14d"] == 0),
    ("50/50 validation walks archived", closeout["post_install_surveys_archived"] == 50),
    ("CMDB & license cleanup done", closeout["cmdb_serials_reconciled"] and closeout["cisco_smart_net_cancelled"]),
    ("NOC handoff complete", closeout["noc_runbooks_handed_off"]),
]
for label, ok in gates: print(f"[{'CLOSED' if ok else 'OPEN'}] {label}")
print("PROGRAM STATUS:", "READY FOR EXEC SIGN-OFF" if all(ok for _, ok in gates) else "PENDING ITEMS")`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): Program closeout gate verifies 0 legacy APs, 0 14-day ISE wireless hits, 50/50 archived post-install surveys, reconciled CMDB/license cleanup, and -34% wireless ticket reduction prior to executive sign-off.',
    comparisonTable: {
      title: 'Migration Closeout Workstreams & Accountable Owners',
      headers: ['Closeout Stream', 'Verification Artifact', 'Accountable Owner', 'Cost / Security Risk if Skipped'],
      rows: [
        ['30-Day SLA Validation', 'Central/ClearPass KPI report vs baseline', 'Wireless Architect / Ops', 'Hidden shift regressions spark escalations'],
        ['Controller / NAD Decomm', '0 AP join + 14d 0 RADIUS hit log', 'Network Security / AAA Lead', 'Orphaned shared secrets & unpatched attack surface'],
        ['Asset & License Cleanup', 'Asset disposal cert + renewal cancellation', 'ITAM / Procurement', 'Double-paying SmartNet/DNA renewals for years'],
        ['Day-2 NOC Handoff', 'Updated runbooks, escalation tree, CMDB', 'Service Operations Manager', 'Slow MTTR during first real outage post-project']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two weeks after shutting down the legacy C9800 controller, a forgotten guardhouse AP or warehouse corner breaks completely',
        causes: ['Remote/outbuilding AP was missed in the initial discovery inventory and kept running quietly until the old controller went offline.'],
        resolution: ['Always monitor **14 days of zero AP join + zero RADIUS auth logs** *before* powering down, and keep controllers powered off (not wiped/unracked!) during a final 30-day "scream test" window.', 'Keep 1–2% spare Aruba AP stock ready to remediate late-discovered legacy shadow APs rapidly.']
      },
      {
        symptom: 'Finance discovers the company renewed $180k/year in legacy Cisco wireless support & DNA licenses 3 months after migrating to Aruba',
        causes: ['Procurement/ITAM never received the formal decommissioned serial-number CSV export matching retired hardware.'],
        resolution: ['Tie **Program Sign-Off** explicitly to an ITAM license reconciliation CSV: list every retired Cisco AP/WLC serial number, Aruba replacement serial, warranty/SmartNet end date, and Central subscription alignment.']
      }
    ],
    interviewQA: [
      { q: 'Why shouldn’t you wipe and ship retired Cisco controllers to e-waste the day after the last AP migrates?', a: 'B1-B2: Hidden forgotten APs might still depend on them, and you need a safe 30–60 day check window. Senior Detail: Running a **scream test** (monitor 0 AP joins + 0 RADIUS auth hits for 14 days, then power down without erasing for 30 days) safely catches undocumented shadow APs in mechanical closets or outbuildings before irreversible hardware sanitization and archive storage.', difficulty: 'Senior' },
      { q: 'Which 4 quantitative metrics belong on your Executive Migration Sign-Off one-pager?', a: 'B1-B2: Connection success, roaming speed, user helpdesk tickets, and money/licenses cleaned up. Senior Detail: Compare **pre- vs post-migration baselines** for (1) 802.1X/WMS auth success %, (2) client roaming/retry/airtime health across pilot & flagship warehouses, (3) wireless helpdesk ticket volume per 1,000 endpoints, and (4) completion % of 50/50 post-install survey archives + retired license/asset reconciliation.', difficulty: 'Senior' },
      { q: 'What security risk hides inside forgotten retired wireless infrastructure?', a: 'B1-B2: Old passwords, secret keys, and unpatched boxes stay live on the network. Senior Detail: Orphaned C9800/AireOS VMs, stale RADIUS NAD shared secrets in ISE, cached AP PSKs/certs on un-sanitized recycled hardware, and leftover DNS/monitoring entries expand the corporate attack surface and fail ISO 27001/SOC 2 asset-hygiene audits.', difficulty: 'Senior' },
      { q: 'What must be handed over to Day-2 NOC engineers before closing a 2,000-AP migration project?', a: 'B1-B2: Clear guides, maps, spare parts list, and who to call if something breaks. Senior Detail: Updated Aruba Central/ClearPass topology maps, native final post-install validation survey files, switchport Bridge/Tunnel standards, RMA spare-AP inventory locations, escalation runbooks covering CoA/AirMatch/scanner issues, and verified alerting thresholds (suppressing dead Cisco alerts).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Assemble a 1-Page Executive Migration Closeout & Decomm Package',
      objectives: ['Closeout Python gate script above', 'Synthetic 50-site asset tracker'],
      steps: [
        'Write a 4-stage decommissioning timeline (14-day zero-hit watch -> 30-day power-off scream test -> encrypted config vault -> factory-reset/sanitization cert).',
        'Build an executive KPI summary comparing illustrative pre- vs post-migration auth success, roam gap, ticket rate, and cost/license cleanup.',
        'Draft a Day-2 NOC handoff sign-off checklist ensuring zero leftover Cisco monitoring alerts or stale RADIUS NAD entries.'
      ]
    },
    references: [
      { label: 'HPE Aruba Networking AOS-10 Architectural Overview', url: REFS.arubaAos10 },
      { label: 'HPE Aruba Networking ClearPass TechDocs', url: REFS.arubaClearPass },
      { label: 'Cisco Catalyst 9800 Series Support', url: REFS.c9800Support },
      { label: 'Cisco Identity Services Engine (ISE) Support', url: REFS.ciscoIseSupport }
    ]
  });
})();
