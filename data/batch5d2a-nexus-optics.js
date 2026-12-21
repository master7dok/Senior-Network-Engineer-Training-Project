/**
 * Batch 5D.2A Cisco Nexus & Data Center NX-OS Masterclass — Module G (9 Topics):
 * - Subcategory: nexus-optics-physical (IDs nx5d2a-opt-*)
 *
 * Governance notes:
 * - All CLI outputs, DOM telemetry, and FEC counters are Simulated evidence (Device tested: 0).
 * - Optical power budgets and reach figures cite Cisco transceiver datasheets and IEEE 802.3 standards;
 *   no universal link-budget thresholds are invented across different optic SKUs.
 * - Zero employer data, zero secrets, zero credentials.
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

  const addTopic = (vendor, catDef, subDef, topic, hours = 2.5) => {
    const sub = ensureSubcategory(vendor, catDef, subDef);
    if (!sub) return;
    if (!sub.topics.some((t) => t.id === topic.id)) {
      sub.topics.push(topic);
      if (typeof vendor.estimatedHours === 'number') vendor.estimatedHours += hours;
    }
  };

  const CAT = {
    id: 'nexus-dc-masterclass',
    name: 'Cisco Nexus & Data Center NX-OS Masterclass',
    icon: '🏢',
    summary: 'Senior/Principal-level Cisco Nexus 9000/9500/9800 data center engineering: Cloud Scale ASIC internals, modular vs fixed forwarding, TCAM/buffer engineering, NX-OS architecture, vPC, VXLAN EVPN fabrics, and operational lifecycle.'
  };

  const SUB_OPT = {
    id: 'nexus-optics-physical',
    name: 'Data Center Physical Connectivity, Transceivers & Optics',
    summary: 'Single-mode vs multimode physics, SFP/SFP+/SFP28/QSFP+/QSFP28/QSFP-DD form factors, DAC vs AOC vs optical transceivers, LC/MPO polarity, worked dBm optical budgets, DOM/DDM telemetry, RS-FEC vs FC-FEC, NX-OS breakout lane mapping, and Layer 1 troubleshooting.'
  };

  const REFS = {
    sfp10gDs: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/data_sheet_c78-455693.html',
    sfp25gDs: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736950.html',
    qsfp100gDs: 'https://www.cisco.com/c/en/us/products/collateral/interfaces-modules/transceiver-modules/datasheet-c78-736282.html',
    n9kGuides: 'https://www.cisco.com/c/en/us/support/switches/nexus-9000-series-switches/products-installation-and-configuration-guides-list.html',
    n9kDatasheets: 'https://www.cisco.com/c/en/us/products/switches/nexus-9000-series-switches/datasheet-listing-base.html',
    n9kIntf104: 'https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/104x/configuration/interfaces/cisco-nexus-9000-series-nx-os-interfaces-configuration-guide-release-104x.html'
  };

  const PLATFORM_SIM = 'Cisco NX-OS 10.4(x) (Nexus 93180YC-FX3 / 9332D-GX2B) — Simulated evidence';

  // =========================================================================
  // 1. nx5d2a-opt-smf-vs-mmf
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-smf-vs-mmf',
    title: 'Single-Mode (OS2) vs Multimode (OM3/OM4/OM5) Fiber Physics & Reach Limits',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Contrast single-mode OS2 and multimode OM3/OM4/OM5 fiber physics, modal dispersion vs chromatic dispersion, 850nm/1310nm/1550nm windows, SWDM on OM5, and multi-generation 10G/25G/100G/400G reach ceilings in data center structured cabling.',
    tags: ['Fiber Optics', 'OS2', 'OM3', 'OM4', 'OM5', 'Modal Dispersion', 'Nexus 9000'],
    overview: 'Choosing between **Single-Mode Fiber (OS2, 9/125 um core)** and **Multimode Fiber (OM3/OM4/OM5, 50/125 um core)** is a 10-to-15-year structural cabling decision that outlives multiple generations of Nexus 9000 switches. Multimode fiber lowers initial short-reach transceiver cost using 850 nm **VCSEL** lasers, yet **modal dispersion**—different light propagation paths arriving at slightly different times—shrinks reach sharply as per-lane baud rates climb from 10G (`300–400 m`) to 25G/100G (`70–100 m`). Single-mode OS2 eliminates inter-modal dispersion by propagating a single fundamental mode at 1310 nm or 1550 nm, sustaining `2 km`, `10 km`, `40 km`, and `80 km` across 10G, 25G, 100G (`DR/FR1/LR4`), and 400G (`DR4/FR4/LR4`) without replacing in-building trunks.',
    keyConcepts: [
      { term: 'Core Diameter & Propagation Physics (9 um vs 50 um)', detail: 'OS2 single-mode uses an ~9 um core with a 125 um cladding, forcing coherent 1310 nm / 1550 nm laser light down one axial mode so pulses stay sharp over kilometers. OM3, OM4, and OM5 use a graded-index 50 um core where hundreds of spatial modes travel concurrently; Effective Modal Bandwidth (`EMB`: 2000 MHz·km OM3, 4700 MHz·km OM4/OM5 at 850 nm) bounds maximum reach before inter-symbol interference corrupts bits.' },
      { term: 'OM3 vs OM4 vs OM5 (SWDM) Reality Check', detail: 'OM4 doubles 850 nm EMB over OM3 (`4700` vs `2000 MHz·km`), extending `10GBASE-SR` from 300 m to 400 m and `25GBASE-SR` / `100GBASE-SR4` from 70 m to 100 m per Cisco datasheets. OM5 adds wideband optimization (`850–953 nm`) specifically for **SWDM4** (`40G/100G-SWDM4` duplex LC), whereas for standard 850 nm single-wavelength `SR`/`SR4` optics OM5 yields no extra reach beyond OM4.' },
      { term: 'Chromatic Dispersion & Bend-Insensitive Trunks', detail: 'While single-mode avoids modal dispersion, long 40 km (`ER`) and 80 km (`ZR`) links at 1550 nm experience **chromatic dispersion** (different spectral components traveling at different group velocities in silica), requiring narrower DFB/EML lasers and tighter dispersion tolerances. Inside crowded Nexus overhead trays, TIA/ITU-T `G.657.A1/A2` bend-insensitive OS2 and bend-insensitive OM4 reduce macro-bend attenuation spikes.' }
    ],
    architectureDetails: [
      { term: 'Data Center Plant Longevity (MMF vs SMF Economics)', title: 'Data Center Plant Longevity (MMF vs SMF Economics)', detail: 'At 10G and 25G, `SFP-10G-SR` / `SFP-25G-SR-S` transceivers are notably cheaper than `LR` optics, making OM4 trunks attractive inside small enterprise server rooms under 100 m. In modern leaf-spine halls migrating toward 100G/400G (`100G-DR`, `100G-FR`, `400G-DR4`), OS2 single-mode trunks often deliver lower 10-year TCO because they reuse the same duplex LC or MPO-12 SMF plant across 10G, 25G, 100G, and 400G without recabling.' },
      { term: 'Jacket Color Coding & Physical Keying Discipline', title: 'Jacket Color Coding & Physical Keying Discipline', detail: 'Standard TIA-598 jacket conventions distinguish **Yellow** (OS2 SMF), **Aqua** (OM3/OM4 MMF), **Heather Violet** (often OM4 in enterprise vendors), and **Lime Green** (OM5 MMF). Critically, OS2 single-mode connectors also exist in **UPC** (blue housing, flat/domed polish) and **APC** (green housing, 8-degree angled polish); mating APC to UPC creates severe air-gap back-reflection and multi-dB insertion loss.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never patch an `850 nm` multimode fiber directly into a `1310 nm` single-mode transceiver—or connect a `9 um` OS2 patch cord onto a `50 um` MMF trunk without an explicit mode-conditioning design where supported—because core-diameter mismatch causes high insertion loss, modal noise, and erratic CRC errors. Always verify fiber plant grade (OM3 vs OM4 vs OS2) and connector polish (UPC vs APC) before inserting Nexus optics.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'When upgrading legacy OM3 links to 25G/100G or migrating from MMF to OS2 structured trunks, keep existing 10G/40G uplinks live on parallel diversity trunks inside the port-channel or ECMP fabric. If a newly patched 25G/100G span exceeds OM3 distance limits (70 m) and exhibits PCS/CRC errors, revert port membership back to the validated 10G/OM3 optic or reroute onto the pre-staged OS2 trunk and restore `checkpoint pre-optics-cutover`.' }
    ],
    cliConfigs: [
      {
        title: 'Nexus 93180YC-FX3 Media Type & Speed Capability Audit (Simulated evidence)',
        label: 'Nexus 93180YC-FX3 Media Type & Speed Capability Audit (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/1 transceiver
show interface ethernet 1/1 capabilities | include Model|Type|Speed|Media
show interface ethernet 1/49 transceiver
show interface ethernet 1/49 status
! Verify SFP-25G-SR-S (850nm MMF) vs SFP-10/25G-LR-S (1310nm SMF) EEPROM identity`
      },
      {
        title: 'Verifying Link Stability After Fiber Plant Migration (Simulated evidence)',
        label: 'Verifying Link Stability After Fiber Plant Migration (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/1 counters errors
show interface ethernet 1/49 counters errors
show interface ethernet 1/49 transceiver details | include Name|Nominal|Rx Power|Tx Power
! Confirm zero FCS/CRC, Rcv-Err, or Symbol-Err across 15-minute soak`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` reports the exact installed Cisco PID (`SFP-25G-SR-S` at `850 nm` or `SFP-10/25G-LR-S` at `1310 nm`), and `show interface ethernet 1/1 counters errors` remains at `0` for `CRC`, `InErrors`, and `Stomped-CRC` during post-patch verification.',
    comparisonTable: {
      title: 'Optical Fiber Standards & Cisco Nexus Reach Matrix (OM3 vs OM4 vs OM5 vs OS2)',
      headers: ['Fiber Grade', 'Core / Cladding', 'Nominal Wavelength', '25GBASE-SR / 100GBASE-SR4 Reach', '10GBASE-LR / 100GBASE-LR4 Reach'],
      rows: [
        ['**OM3** (Aqua)', '50 / 125 um MMF', '850 nm (VCSEL)', 'Up to 70 m (per Cisco datasheets)', 'Not supported (modal dispersion / core mismatch)'],
        ['**OM4** (Aqua / Violet)', '50 / 125 um MMF', '850 nm (VCSEL)', 'Up to 100 m (per Cisco datasheets)', 'Not supported'],
        ['**OM5** (Lime Green)', '50 / 125 um WBMMF', '850–953 nm (SWDM)', 'Up to 100 m (`SR`/`SR4`); 100–150 m (`SWDM4`)', 'Not supported'],
        ['**OS2** (Yellow)', '9 / 125 um SMF', '1310 nm / 1550 nm', 'Not applicable (uses `25G-LR` / `100G-DR/LR4`)', 'Up to 10 km (`LR`/`LR4`), 40 km (`ER`), 80 km (`ZR`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly deployed 25GBASE-SR uplink over existing building OM3 fiber flaps or accumulates continuous CRC/symbol errors at 85 meters',
        causes: [
          'Legacy structured trunk is OM3 (`2000 MHz·km`), whose Cisco datasheet reach limit for `SFP-25G-SR-S` and `QSFP-100G-SR4-S` is **70 m**—exceeded by the 85 m horizontal + patch run.',
          'Multiple intermediate patch panels add insertion loss beyond the tight `1.9 dB` 25G-SR channel budget.'
        ],
        resolution: [
          'Confirm trunk jacket/OTDR certification (`OM3` vs `OM4`) and exact end-to-end distance; swap to `SFP-10/25G-LR-S` over an OS2 single-mode trunk or shorten path under 70 m.',
          'Temporarily step down to `10GBASE-SR` (`300 m` on OM3) only if bandwidth permits and the optic/port supports dual-rate 10G operation.'
        ]
      },
      {
        symptom: 'Single-mode `QSFP-100G-LR4-S` link shows `-18 dBm` Rx loss across a brand-new 20 m OS2 patch panel cross-connect',
        causes: [
          'An **APC (green, 8-degree angled)** patch cord was mated into a **UPC (blue, flat)** transceiver or bulkhead coupler, leaving an angled air gap.',
          'A multimode `50 um` patch cord was mistakenly inserted into the single-mode trunk path.'
        ],
        resolution: [
          'Visually inspect connector housings and boots at both switch and patch panel: verify **Blue UPC** connectors mate strictly to UPC ports (and yellow OS2 jackets end-to-end).',
          'Clean ferrules with a one-click IBC cleaner, replace the mismatched APC/MMF cord with a verified OS2 LC-UPC cord, and re-check `show interface transceiver details`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Structured Cabling Audit & Fiber Grade Reach Sizing for a 2-Hall Data Center',
      objectives: [
        'Classify structured trunks across ToR-to-Leaf (15 m), Leaf-to-Spine (85 m), and Hall-to-Hall (450 m) spans using Cisco datasheet reach limits',
        'Identify physical connector polish (UPC vs APC) and jacket mismatches on Nexus 9300 uplinks'
      ],
      steps: [
        'Given an 85 m Leaf-to-Spine trunk certified as OM3, determine why `10GBASE-SR` passes (`300 m` limit) while `25GBASE-SR` / `100GBASE-SR4` (`70 m` limit) violates spec.',
        'Select OS2 single-mode optics (`100G-DR` or `100G-LR4`) for the 450 m Hall-to-Hall interconnect and document connector polish (`LC/UPC`) requirements.',
        'Capture `show interface ethernet 1/49 transceiver` and `counters errors` on NX-OS to verify zero physical-layer errors after optic matching.'
      ]
    },
    interviewQA: [
      { q: 'Why does multimode fiber reach shrink from 300 meters at 10G (`10GBASE-SR`) down to 70 meters at 25G (`25GBASE-SR`) on the same OM3 cable?', a: 'B1-B2: Faster bit rates shrink the duration of each optical pulse, so light modes arriving slightly late overlap and blur adjacent bits. Senior Detail: In 50 um MMF, modal dispersion spreads pulse energy in time proportionally to cable length. At 10 Gbps (100 ps bit period), OM3 (2000 MHz·km EMB) tolerates 300 m; at 25 Gbps NRZ (40 ps bit period), the tighter eye-diagram margin and 1.9 dB channel loss ceiling cap OM3 reach at 70 m even with RS-FEC.', difficulty: 'Senior' },
      { q: 'Does installing OM5 lime-green fiber extend the reach of standard `SFP-25G-SR-S` or `QSFP-100G-SR4-S` optics compared to OM4?', a: 'B1-B2: No—standard 850 nm SR/SR4 optics get the exact same reach on OM5 as on OM4. Senior Detail: OM5 shares OM4’s 4700 MHz·km effective modal bandwidth at 850 nm; its differentiator is supporting wideband 850–953 nm wavelengths for SWDM4 transceivers (`40G/100G-SWDM4`). For normal 850 nm SR/SR4 deployments, OM4 and OM5 perform identically.', difficulty: 'Senior' },
      { q: 'Why is Single-Mode OS2 increasingly favored over OM4 even for sub-100-meter Spine-Leaf cabling in modern 100G/400G data centers?', a: 'B1-B2: OS2 supports 100G and 400G upgrades without pulling new fiber trunks in the ceiling. Senior Detail: Parallel MMF (`SR4` / `SR8`) consumes 8 or 16 fibers per link via MPO connectors and struggles past ~100 m at 25G/50G per lane. Duplex OS2 paired with single-lambda PAM4 (`100G-DR`/`FR1`) or 4-lambda `400G-FR4` carries up to 400G over just 2 fibers (`LC`) for 500 m–2 km, protecting structured cabling CAPEX across switch refreshes.', difficulty: 'Principal' },
      { q: 'What happens physically if a technician plugs a green Single-Mode APC patch cord into a blue UPC transceiver bulkhead?', a: 'B1-B2: The angled connector fails to make flush glass-to-glass contact, causing severe optical loss and signal reflections. Senior Detail: APC ferrules are polished at an 8-degree angle while UPC ferrules are flat/slightly domed. Mating APC to UPC creates a wedge-shaped air gap that introduces 3–6+ dB of insertion loss, high return loss that destabilizes lasers, and risk of chipping the ceramic ferrule endface.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 10-Gigabit Ethernet Transceiver Modules Data Sheet', url: REFS.sfp10gDs },
      { label: 'Cisco 25GBASE SFP28 Modules Data Sheet', url: REFS.sfp25gDs },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs }
    ]
  });

  // =========================================================================
  // 2. nx5d2a-opt-form-factors
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-form-factors',
    title: 'SFP, SFP+, SFP28, QSFP+, QSFP28 & QSFP-DD Form Factors & Speed Evolution',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Map electrical SerDes lanes, NRZ vs PAM4 modulation, cage backward compatibility, thermal/power envelopes, and Cisco Nexus 9300/9500/9800 port-cage evolution from 1G SFP through 400G/800G QSFP-DD.',
    tags: ['SFP', 'SFP+', 'SFP28', 'QSFP+', 'QSFP28', 'QSFP-DD', 'PAM4', 'SerDes'],
    overview: 'Data center port density scales along two axes: **lane count** (1 lane in SFP cages vs 4 lanes in QSFP vs 8 lanes in QSFP-DD) and **per-lane SerDes signaling** (1G/10G/25G **NRZ** vs 50G/100G **PAM4**). On Cisco Nexus 9000 switches, a **QSFP28** cage (`4x 25G` NRZ = 100G) shares mechanical dimensions with **QSFP+** (`4x 10G` = 40G), while **QSFP-DD** (`Double Density`, `8x 50G` PAM4 = 400G or `8x 100G` PAM4 = 800G) deepens the electrical connector with a second row of contacts so existing 100G QSFP28 and 40G QSFP+ optics remain mechanically backward-compatible in 400G cages.',
    keyConcepts: [
      { term: 'Single-Lane Evolution (SFP -> SFP+ -> SFP28 -> SFP56)', detail: '`SFP` (1G, ~1.25 Gbps 8b/10b), `SFP+` (10G, 10.3125 Gbps 64b/66b NRZ), `SFP28` (25G, 25.78 Gbps NRZ), and `SFP56` (50G, 26.56 GBd PAM4) share the identical compact single-channel mechanical footprint. Higher speeds tighten PCB trace loss budgets and require switch ASIC SerDes support plus updated thermal/power envelopes (1.0 W SFP+ up to 1.5–2.0 W SFP28/SFP56).' },
      { term: 'Quad-Lane & Double-Density Evolution (QSFP+ -> QSFP28 -> QSFP-DD)', detail: '`QSFP+` aggregates `4x 10G` (`40G`), and `QSFP28` aggregates `4x 25G` (`100G`). `QSFP-DD` adds a second electrical contact row behind the primary QSFP28 pad row inside the same front-panel width, doubling electrical lanes to **8 lanes**: `8x 50G PAM4` (`400G`) or `8x 100G PAM4` (`800G` on QSFP-DD800 / Nexus 9800/9300-GX2), with thermal dissipation rising from ~3.5–5 W (`QSFP28`) to **12–20+ W** (`QSFP-DD` / coherent `400G-ZR`).' },
      { term: 'NRZ vs PAM4 Signaling & Backward Compatibility Rules', detail: 'NRZ encodes 1 bit per symbol (`0` or `1`); **PAM4** (4-level Pulse Amplitude Modulation) encodes 2 bits per symbol (`00, 01, 10, 11`), doubling throughput at ~26.56 GBd (`50G` per lane) or ~53.125 GBd (`100G` per lane) at the expense of ~9.5 dB lower signal-to-noise margin—making strong RS-FEC mandatory. While a `QSFP-DD` cage accepts `QSFP28`/`QSFP+` modules, a `QSFP28` cage cannot physically power or signal a `QSFP-DD` module, and a `1G SFP` optic in an `SFP28` port works only if the Nexus port ASIC/NX-OS release explicitly supports `1G` on that port range.' }
    ],
    architectureDetails: [
      { term: 'Nexus 9300 Hardware Examples Across Generations', title: 'Nexus 9300 Hardware Examples Across Generations', detail: 'On **Nexus 93180YC-FX3**, ports `1–48` are `1G/10G/25G` SFP28 cages and ports `49–54` are `40G/100G` QSFP28 uplinks. On **Nexus 9332D-GX2B** (`400G` leaf/spine), ports `1–32` are `400G QSFP-DD` cages (plus `2x 10G SFP+` sync/mgmt ports on select chassis), letting operators run 100G QSFP28 optics today and migrate to 400G QSFP-DD without replacing the switch.' },
      { term: 'Thermal & Power Envelopes (QSFP28 vs QSFP-DD / ZR)', title: 'Thermal & Power Envelopes (QSFP28 vs QSFP-DD / ZR)', detail: 'Standard `QSFP-100G-SR4-S` draws <=3.5 W, whereas `400G-DR4` / `FR4` QSFP-DD optics draw `8–12 W`, and coherent `400G-ZR` / `OpenZR+` optics draw `16–20+ W`. High-power optics require specific Nexus chassis airflow, fan-speed profiles, and often adjacent-port thermal spacing or explicit NX-OS high-power-optic SKU validation.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Never assume every SFP28 port supports `1G SFP` copper (`GLC-TE`) or `100M`, or that every `QSFP28` port accepts `QSFP+` (`40G`) without port-group speed restrictions. Furthermore, inserting high-wattage `QSFP-DD` coherent `ZR` modules into uncertified slots or reversed-airflow configurations risks thermal throttling (`Transceiver high temp alarm`) and port shutdown.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Before upgrading switch uplinks from `40G QSFP+` to `100G QSFP28` or `400G QSFP-DD`, verify target transceiver PIDs against the Cisco Nexus 9000 Transceiver Matrix and validate port-group speed dependencies (`show interface capabilities`). Maintain one redundant uplink on the existing verified optic generation during cutover so rollback requires only `shutdown` on the new port, reseating the prior optic, and restoring `speed` / `checkpoint` config.' }
    ],
    cliConfigs: [
      {
        title: 'Inspecting SFP28 & QSFP-DD Capabilities and Transceiver EEPROM (Simulated evidence)',
        label: 'Inspecting SFP28 & QSFP-DD Capabilities and Transceiver EEPROM (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/1 capabilities | include Model|Speed|Type
show interface ethernet 1/49 capabilities | include Model|Speed|Type
show inventory | include Transceiver|SFP|QSFP
show hardware internal carmel transceiver-info
! Note: Confirm exact supported speeds (1G/10G/25G or 40G/100G/400G) per port range`
      },
      {
        title: 'Explicit Speed Pinning & High-Power Optic Thermal Check (Simulated evidence)',
        label: 'Explicit Speed Pinning & High-Power Optic Thermal Check (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
 interface ethernet 1/10
  description LEGACY-10G-HOST-IN-SFP28-CAGE
  speed 10000
  no shutdown
 end
show environment temperature | include Module|Transceiver|Exhaust
show interface ethernet 1/49 transceiver details | include Temperature|Voltage`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 capabilities` displays supported `1000,10000,25000` speeds for SFP28 access ports, `show inventory` lists verified Cisco transceiver PIDs (`SFP-25G-SR-S`, `QSFP-100G-FR-S`, `QDD-400G-FR4-S`), and `show environment temperature` confirms optic temperatures remain well below module alarm thresholds.',
    comparisonTable: {
      title: 'Data Center Transceiver Form Factors & Electrical Lane Architecture',
      headers: ['Form Factor', 'Electrical Lanes', 'Modulation / Rate', 'Max Aggregate Speed', 'Backward Compatibility'],
      rows: [
        ['**SFP / SFP+**', '1x Tx/Rx lane', '1G (8b/10b) / 10G NRZ', '1G / 10G', '`SFP+` cage usually accepts `1G SFP` (check ASIC/OS)'],
        ['**SFP28**', '1x Tx/Rx lane', '25G NRZ (~25.78 Gbps)', '25G', 'Accepts `SFP+` (`10G`) and often `SFP` (`1G`) per port rules'],
        ['**QSFP+**', '4x Tx/Rx lanes', '4x 10G NRZ', '40G', 'No native `SFP+` without `QSA` adapter (`CVR-QSFP-SFP10G`)'],
        ['**QSFP28**', '4x Tx/Rx lanes', '4x 25G NRZ (or 1x100G PAM4 optical)', '100G', 'Accepts `QSFP+` (`40G`) or `QSA` (`10G/25G` per SKU)'],
        ['**QSFP-DD**', '8x Tx/Rx lanes (dual row)', '8x 50G PAM4 / 8x 100G PAM4', '400G / 800G', 'Accepts `QSFP28` (`100G`) and `QSFP+` (`40G`)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A `1G` `GLC-TE` copper SFP or `SFP-10G-SR` inserted into a `25G` SFP28 Nexus port stays in `xcvrAbsen` or `Speed mismatch` / `notconnect`',
        causes: [
          'The Nexus port defaults to `speed 25000` or shares a 4-port quad clock group (`port-group`) requiring uniform speed on that hardware generation.',
          'The specific `25G` / `100G` port or QSA adapter lacks `1G` SerDes clock support on that ASIC/NX-OS release.'
        ],
        resolution: [
          'Check `show interface ethernet 1/X capabilities` and Nexus 9000 Release Notes for `1G` and port-group speed restrictions.',
          'Explicitly configure `speed 1000` or `speed 10000` (where supported) or use an approved `CVR-QSFP-SFP10G` (`QSA`) / `CVR-QSFP28-SFP25G` (`QSA28`) adapter.'
        ]
      },
      {
        symptom: 'A `400G QSFP-DD` port shuts down or logs `High Temp Warning` under load while adjacent `100G` ports run cool',
        causes: [
          'High-power `400G-FR4`/`ZR` QSFP-DD optics (10–20 W) generate dense front-panel heat when chassis fan policy or rack airflow is obstructed.',
          'Using standard `QSFP28`-era front-to-back thermal clearances in an under-cooled cabinet.'
        ],
        resolution: [
          'Inspect `show interface transceiver details` temperature and `show environment fan` / `temperature` sensors.',
          'Verify port-side intake/exhaust airflow matches rack hot/cold aisles, clear bezel dust, and confirm NX-OS release meets Cisco minimum software for high-power `QSFP-DD` optics.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Nexus 93180YC-FX3 & 9332D-GX2B Form Factor & Backward Compatibility Plan',
      objectives: [
        'Map 1G/10G/25G/100G/400G server and spine connections onto SFP28, QSFP28, and QSFP-DD cages',
        'Identify where `QSA`/`QSA28` adapters and `speed` pinning are required'
      ],
      steps: [
        'Audit a mixed rack containing 1G OOB/legacy appliances, 25G compute nodes, and 100G/400G spine uplinks.',
        'Check `show interface ethernet 1/1 capabilities` and `show interface ethernet 1/49 capabilities` on NX-OS to document valid speeds per cage.',
        'Specify when a `QSA28` adapter is required to terminate a `25G SFP28` link inside a `QSFP28` or `QSFP-DD` cage, noting single-lane throughput limits.'
      ]
    },
    interviewQA: [
      { q: 'How does `QSFP-DD` double throughput over `QSFP28` inside the exact same front-panel width?', a: 'B1-B2: It adds a second row of electrical contacts inside the cage and upgrades signaling from 25G NRZ to 50G or 100G PAM4. Senior Detail: `QSFP-DD` (Double Density) extends the PCB edge connector slightly deeper with a second 38-pin contact row, expanding from 4 electrical lanes (`QSFP28`) to 8 lanes. Paired with 50G PAM4 (`8x50G = 400G`) or 100G PAM4 (`8x100G = 800G`), it delivers 4x–8x the bandwidth of `QSFP28` while retaining mechanical backward compatibility with `QSFP28` and `QSFP+` modules.', difficulty: 'Senior' },
      { q: 'Why does PAM4 modulation at 50G/100G per lane require stronger Forward Error Correction than 10G/25G NRZ?', a: 'B1-B2: PAM4 packs four voltage levels instead of two into the same signal amplitude, making it much more sensitive to noise. Senior Detail: NRZ uses 2 signal levels (1 bit/symbol), whereas PAM4 divides the vertical eye opening into 4 voltage levels (2 bits/symbol), creating three smaller sub-eyes and ~9.5 dB SNR penalty. Raw pre-FEC bit-error rates (`1e-5` to `1e-4`) would drop frames constantly without KP4 RS-FEC (`Clause 91`/`119`) correcting errors in hardware.', difficulty: 'Principal' },
      { q: 'Can you insert a `100G QSFP28` module into a `400G QSFP-DD` port, and what about the reverse?', a: 'B1-B2: A `100G QSFP28` works in a `400G QSFP-DD` cage (if supported by NX-OS), but a `QSFP-DD` module will not work in a `QSFP28` cage. Senior Detail: `QSFP-DD` cages engage only the front contact row when a shallower `QSFP28` or `QSFP+` module is seated and configure the SerDes lanes accordingly (often via `speed 100000` or `interface breakout`). A `QSFP28` cage lacks the second contact row, SerDes count, and thermal/power budget needed for `QSFP-DD`.', difficulty: 'Senior' },
      { q: 'When would you use a `QSA` or `QSA28` adapter (`CVR-QSFP-SFP10G` / `CVR-QSFP28-SFP25G`) on a Nexus switch?', a: 'B1-B2: When you need to plug a single-lane `10G SFP+` or `25G SFP28` optic into a `40G/100G` QSFP port without breaking out 4 lanes. Senior Detail: A `QSA`/`QSA28` adapter routes 1 of the 4 QSFP electrical lanes to an SFP+/SFP28 receptacle and leaves the other 3 lanes unused, sacrificing 75% of that QSFP port’s capacity—justifiable only for isolated peer connections like a single 10G firewall or legacy storage port.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 Series Switches Data Sheets Listing', url: REFS.n9kDatasheets },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.n9kIntf104 }
    ]
  });

  // =========================================================================
  // 3. nx5d2a-opt-dac-aoc-transceivers
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-dac-aoc-transceivers',
    title: 'Passive/Active DAC vs AOC vs Pluggable Optical Transceivers (ToR vs EoR Design)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Evaluate Passive Twinax DAC, Active Copper ACC/AEC, Active Optical Cables (AOC), and discrete pluggable optics across power draw, reach, bend radius, airflow obstruction, and ToR vs MoR/EoR operational spares.',
    tags: ['DAC', 'ACC', 'AOC', 'Twinax', 'ToR', 'EoR', 'Data Center Cabling'],
    overview: 'Inside a high-density Nexus rack, choosing between **Passive Twinax DAC**, **Active Copper (ACC/AEC)**, **Active Optical Cables (AOC)**, and **discrete pluggable transceivers + patch cords** directly impacts power consumption, front-to-back cooling airflow, bend radius, and failure isolation. **Passive DAC** uses twinaxial copper with zero active laser electronics (`~0.1 W`, sub-nanosecond PHY latency, lowest CAPEX) up to `3–5 m` (or `2–3 m` at `100G/400G`), whereas **AOC** permanently bonds optical engines to thin bend-insensitive fiber (`1–30 m`). Discrete pluggable optics (`SFP28-SR`, `QSFP28-SR4/FR`, `QSFP-DD`) cost more upfront but separate cable faults from optic failures across structured **MoR/EoR** rows.',
    keyConcepts: [
      { term: 'Passive Twinax DAC vs Active Copper (ACC / AEC)', detail: 'Passive DAC relies purely on passive copper attenuation plus switch SerDes equalization (`CTLE`/`DFE`), limiting reach to `1–5 m` at `25G`, `1–3 m` at `100G`, and `1–2.5 m` at `400G` (per Cisco cable matrices). Active Copper (`ACC` linear redriver or `AEC` retimer) embeds signal conditioning/CDR inside the plugshell to push thinner copper up to `5–7 m` at `100G/400G`, trading lower cost than optics for slightly higher power (`1.5–4 W`) and retimer latency.' },
      { term: 'Active Optical Cable (AOC) Tradeoffs', detail: 'AOC integrates lasers and photodiodes permanently into both ends of an optical jacket (`1–30 m`), offering thin diameter, tight bend radius, EMI immunity, and far lighter bundle weight than thick 24–30 AWG Twinax. However, an AOC is a **single field-replaceable unit**: if one end’s laser degrades or a rodent/door pinches the fiber mid-span, you must pull and replace the entire assembly across racks.' },
      { term: 'ToR vs MoR/EoR Cabling & Thermal Airflow Impact', detail: 'In **Top-of-Rack (ToR)** server racks (`<= 2–3 m`), Passive DAC dominates server-to-leaf connections because zero optical power budget is needed and power draw stays near `0.1 W` per port. In **Middle-of-Row (MoR)** or **End-of-Row (EoR)** architectures (`5–50 m`), thick Twinax bundles choke cable management arms and block Nexus perforated airflow doors, favoring discrete `SR/SR4/DR` optics terminated on overhead structured fiber trays.' }
    ],
    architectureDetails: [
      { term: 'DOM Telemetry & Spares Isolation Difference', title: 'DOM Telemetry & Spares Isolation Difference', detail: 'Passive Twinax DACs contain an I2C EEPROM for PID/vendor identification (`show interface transceiver`) but have **no optical lasers or photodiodes**, meaning Tx/Rx optical dBm readings are absent (`N/A` or `-40 dBm` depending on display format). Discrete pluggable optics let technicians swap a suspect transceiver in 30 seconds without disturbing overhead fiber trunks, whereas AOC/DAC swaps require re-routing the entire physical cable.' },
      { term: 'Third-Party NIC Interoperability & FEC Sensitivity', title: 'Third-Party NIC Interoperability & FEC Sensitivity', detail: 'Longer `3 m` / `5 m` passive `25G/100G` DAC cables sit near the edge of copper insertion loss (`~20–22 dB` Nyquist attenuation) and rely heavily on switch/NIC SerDes tuning and matching `CL74`/`CL108`/`CL91` FEC. Mixing a passive 5 m DAC with an aggressive `no fec` NIC setting frequently causes intermittent symbol slips and `CRC` storms under thermal stress.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never exceed the minimum bend radius of heavy Twinax DACs (typically 5x–10x outer cable diameter) inside shallow server rack doors; kinking copper Twinax alters characteristic impedance (`100 ohm` differential), creating reflections and intermittent packet loss even when the cable jacket looks intact. Do not mix passive DACs over `3 m` at `100G`/`400G` without verifying Cisco Nexus hardware/cable compatibility tables.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deterministic rollback: Keep at least two pre-staged Cisco-qualified optical transceivers (`SFP-25G-SR-S` / `QSFP-100G-SR4-S`) and matching OM4/OS2 patch cords in the DC crash cart before replacing ToR DACs or MoR AOCs. When a server/switch vPC port-channel leg fails to maintain error-free link on a long DAC, shift server traffic onto the surviving vPC member, revert to a verified AOC or discrete optical pair, and confirm zero `CRC` increments before re-enabling LACP port-channel membership.' }
    ],
    cliConfigs: [
      {
        title: 'Identifying Passive DAC vs AOC vs Pluggable Optics on NX-OS (Simulated evidence)',
        label: 'Identifying Passive DAC vs AOC vs Pluggable Optics on NX-OS (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/1-4 transceiver
show interface ethernet 1/1 transceiver details
show interface ethernet 1/49 transceiver details
! Observe: SFP-H25G-CU2M (Passive Copper) omits optical Rx/Tx dBm vs QSFP-100G-AOC10M`
      },
      {
        title: 'Validating Copper DAC Link Stability & Error Counters (Simulated evidence)',
        label: 'Validating Copper DAC Link Stability & Error Counters (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
clear counters interface ethernet 1/1
show interface ethernet 1/1 | include rate|FEC|duplex|media
show interface ethernet 1/1 counters errors
show interface ethernet 1/1 counters fec
! Monitor corrected/uncorrected FEC blocks across 100G/25G DAC stress test`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/1 transceiver` identifies `SFP-H25G-CU2M` (Passive Copper) with valid Cisco serial/PID, while `show interface ethernet 1/1 counters errors` and `counters fec` confirm `0` uncorrected FEC blocks and `0` FCS/CRC errors.',
    comparisonTable: {
      title: 'Interconnect Tradeoffs: Passive DAC vs Active Copper vs AOC vs Discrete Optics',
      headers: ['Attribute', 'Passive Twinax DAC', 'Active Copper (ACC/AEC)', 'Active Optical (AOC)', 'Discrete Optics + Patch Fiber'],
      rows: [
        ['Typical Reach (`25G/100G/400G`)', '`1–5 m` (25G) / `1–3 m` (100G) / `<=2.5 m` (400G)', '`5–7 m`', '`1–30 m` (up to `100 m` select)', '`70 m` (OM3) to `80 km` (OS2 ZR)'],
        ['Power Draw (per end)', '`~0.1 W` (ultra-low)', '`1.5–4 W`', '`1.5–5 W`', '`1 W` (SFP28) to `12–20 W` (400G QDD/ZR)'],
        ['Bend Radius & Airflow', 'Thick, stiff (`24–30 AWG`), blocks airflow at scale', 'Thinner than passive DAC', 'Thin, flexible fiber jacket', 'Thin fiber patch; structured trunk isolation'],
        ['Optical DOM Telemetry', 'No (EEPROM ID only)', 'No optical dBm (temp/V only)', 'Yes (internal laser/temp)', 'Yes (full per-lane Tx/Rx dBm, bias, temp)'],
        ['Best Data Center Role', 'Intra-rack ToR (`<=3 m`)', 'Short adjacent-rack copper', 'Adjacent-rack `5–20 m` point-to-point', 'MoR/EoR, Leaf-Spine, structured patch panels']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A `5 m` passive `SFP-H25G-CU5M` Twinax DAC logs intermittent link flaps and rising uncorrected FEC errors whenever rack doors are closed',
        causes: [
          'Closing the rear/front perforated cabinet door pinches the stiff `5 m` Twinax below minimum bend radius, creating high-frequency signal reflections.',
          'At `5 m` (`25G`), passive copper sits near maximum attenuation budget, leaving minimal SerDes margin against thermal rise.'
        ],
        resolution: [
          'Inspect the cable behind the switch and server rack rails for tight kinks or tie-wrap compression.',
          'Replace the `5 m` passive DAC with an `AOC` (`SFP-25G-AOC5M`) or discrete `SFP-25G-SR-S` optics + thin bend-insensitive OM4 patch cord.'
        ]
      },
      {
        symptom: 'An `AOC` link between two racks drops permanently after facilities work on overhead trays while both switch ports show transceiver present',
        causes: [
          'An AOC permanently fuses fiber to transceivers; a crushed fiber mid-span breaks light continuity (`-40 dBm` Rx) with no ability to swap only the patch cord.',
          'Unlike discrete optics, a faulty laser on one end of an AOC requires pulling the entire inter-rack assembly.'
        ],
        resolution: [
          'Check `show interface transceiver details` on both ends: healthy `Tx Power` paired with `-40 dBm` `Rx Power` confirms broken fiber continuity inside the AOC.',
          'Replace the full AOC, or migrate inter-rack links to structured OS2/OM4 trunks with field-replaceable discrete transceivers.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: ToR vs EoR Interconnect Bill-of-Materials & Failure-Domain Sizing',
      objectives: [
        'Select optimal physical media (Passive DAC, AOC, or Discrete Optics) for a 40-rack Nexus 9300 deployment',
        'Verify EEPROM telemetry differences between Passive Copper DAC and Optical AOC on NX-OS'
      ],
      steps: [
        'For a ToR rack with 24 dual-homed 25G servers (`1–2 m` runs), calculate total port power saved using Passive DAC (`~0.1 W`) vs `SFP-25G-SR-S` (`~1.0 W`).',
        'For a 15 m MoR row crossing 6 racks, justify discrete `QSFP-100G-SR4-S` / `DR` optics over Twinax DAC bundles based on bend radius, airflow, and mean-time-to-repair.',
        'Inspect NX-OS `show interface transceiver details` output for a copper DAC vs optical transceiver and document which DOM fields are populated.'
      ]
    },
    interviewQA: [
      { q: 'Why do Passive Twinax DAC cables draw ~0.1 W and add almost zero PHY latency compared to optical transceivers?', a: 'B1-B2: Passive DACs have no lasers, photodiodes, or optical-electrical conversion chips inside the connector. Senior Detail: A passive DAC is purely shielded twinaxial copper wire plus a tiny I2C EEPROM storing Cisco PID and attenuation metadata. Electrical NRZ/PAM4 signals travel directly from the switch ASIC SerDes through the copper to the peer NIC without O-E-O conversion or retimer DSP delay—whereas `AOC` and optical transceivers require laser drivers, transimpedance amplifiers, and often CDR/DSP chips.', difficulty: 'Senior' },
      { q: 'When does an Active Optical Cable (AOC) become an operational liability compared to discrete pluggable transceivers?', a: 'B1-B2: When a cable is routed across multiple racks or overhead trays, replacing a broken AOC means re-pulling the entire assembly. Senior Detail: Because AOCs permanently terminate transceivers onto the fiber, you cannot isolate whether the cable or the optical engine failed, nor can you swap a failed optic at the switch face in 30 seconds. In structured MoR/EoR rows or Spine-Leaf trunks, discrete pluggable optics over patchable OM4/OS2 panels isolate optical swaps from permanent tray cabling.', difficulty: 'Senior' },
      { q: 'Why do `100G` and `400G` passive copper DAC maximum lengths shrink down to `2–3 m` while `10G` passive DACs reached `5–7 m`?', a: 'B1-B2: Higher signal frequencies suffer much stronger skin-effect attenuation in copper wires. Senior Detail: Moving from `10G` (`5.15 GHz` Nyquist) to `25G/100G` (`12.89 GHz` Nyquist) and `400G` (`26.56 GHz` PAM4 Nyquist) multiplies resistive skin-effect and dielectric losses inside twinax copper. Beyond `2–3 m` at 100G/400G, even heavy 26 AWG copper exceeds ASIC SerDes equalization limits unless active retimers (`AEC`) or optical cables (`AOC`) are used.', difficulty: 'Principal' },
      { q: 'How do you interpret `show interface transceiver details` when troubleshooting a suspect Passive Twinax DAC?', a: 'B1-B2: You should not expect Tx or Rx optical power in dBm because copper cables do not emit light. Senior Detail: On NX-OS, passive DACs report EEPROM inventory (`Type`, `Part Number`, `Nominal Bitrate`, `Length`) so you can verify Cisco qualification and cable length, while optical DOM parameters (`Tx Power`, `Rx Power`, `Laser Bias`) are `N/A` or unpopulated. Health verification therefore relies on `counters errors`, `counters fec`, and SerDes/link flap logs.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 25GBASE SFP28 Modules Data Sheet', url: REFS.sfp25gDs },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 Series Switches Data Sheets Listing', url: REFS.n9kDatasheets }
    ]
  });

  // =========================================================================
  // 4. nx5d2a-opt-lc-mpo-polarity
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-lc-mpo-polarity',
    title: 'LC Duplex vs MPO/MTP-12/24 Connectors, Type A/B/C Polarity & Fiber Mapping',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Master TIA-568 MPO-12 and MPO-24 polarity schemes (Type A straight, Type B flipped, Type C pair-flipped), Base-8/12/16 parallel lane layouts, LC A-to-B crossover rules, and gender alignment (pinned vs unpinned) for Nexus 40G/100G/400G optics.',
    tags: ['LC Duplex', 'MPO-12', 'MTP', 'Polarity', 'Type A', 'Type B', 'Type C', '400G-DR4'],
    overview: 'High-speed Nexus optics divide into **serial/WDM duplex LC** modules (`10G-SR/LR`, `25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`) carrying one Tx and one Rx fiber, and **parallel multi-fiber MPO/MTP** modules (`40G-SR4`, `100G-SR4/PSM4`, `400G-DR4/SR8`) sending 4 or 8 spatial lanes concurrently. Unlike duplex LC cords—where flipping an A-to-B latch clip restores Tx-to-Rx alignment in seconds—MPO connectors key 12, 16, or 24 fibers inside a single monolithic ferrule. Selecting the wrong **MPO polarity method (Type A, B, or C)**, mixing **MPO-12 vs MPO-16** keying, or mating two **male pinned** ferrules either leaves all lanes dark (`-40 dBm`) or physically crushes alignment pins.',
    keyConcepts: [
      { term: 'TIA-568 Polarity Methods (Type A vs Type B vs Type C)', detail: '**Type A** (Key-Up to Key-Down) maps fiber `1->1 ... 12->12` straight through; polarity flip must happen on one side via an A-to-A / A-to-B patch cord or cassette. **Type B** (Key-Up to Key-Up) reverses the entire fiber array (`1<->12, 2<->11 ... 4<->9`), naturally mapping `40G/100G-SR4` Tx pins `1–4` directly onto peer Rx pins `9–12` (note: `1<->12` reverses lane order unless handled by transceiver/PCS lane swap). **Type C** (Key-Up to Key-Down) swaps adjacent pairs (`1<->2, 3<->4`) and is designed for duplex LC cassette trunks, **NOT** parallel `SR4`/`DR4` transceivers!' },
      { term: 'MPO-12 vs MPO-24 vs MPO-16 (400G-SR8 / DR4)', detail: 'Standard `QSFP-100G-SR4-S` and `QDD-400G-DR4` (`4x 100G PAM4`) use **MPO-12** (`8` active fibers: `1–4` and `9–12`; center `5–8` dark). `400GBASE-SR8` (`8x 50G PAM4`) requires **16 active fibers**, delivered either via **MPO-16** (single offset-key row of 16 fibers) or **MPO-24** (`2x12` rows). Because MPO-16 uses an offset key, you cannot force an MPO-12 cord into an MPO-16 `SR8` port.' },
      { term: 'MPO Gender Discipline (Pinned Male vs Unpinned Female)', detail: 'Optical transceivers (`QSFP-100G-SR4-S`, `QDD-400G-DR4`) contain **male alignment pins** inside their optical receptacle. Consequently, patch cords plugging directly into Nexus transceivers MUST be **female (unpinned)**! Structured trunk cables often terminate male-to-male inside Type-A/B cassettes; plugging a male-pinned cord into a male-pinned QSFP transceiver damages the MT ferrule and fractures fiber endfaces.' }
    ],
    architectureDetails: [
      { term: 'End-to-End Polarity Counting Rule (Odd Flip Principle)', title: 'End-to-End Polarity Counting Rule (Odd Flip Principle)', detail: 'Every point-to-point optical link requires an **odd total number of Tx/Rx reversals** end-to-end. For direct switch-to-switch `QSFP-100G-SR4` connections, one **Type-B** female-to-female MPO-12 cord provides `1` clean reversal. Across structured trunking (`Cord 1 + Trunk + Cord 2`), use either `Type-B + Type-A + Type-B` (`3` reversals = odd) or `Type-A + Type-B + Type-A` (`1` reversal = odd); two Type-B segments in series (`2` reversals = even) cancel out and leave `Tx` facing `Tx`!' },
      { term: 'Base-8 vs Base-12 Structured Cabling Efficiency', title: 'Base-8 vs Base-12 Structured Cabling Efficiency', detail: 'Traditional MPO-12 trunks waste 4 center fibers (`33%` dark glass) on every `100G-SR4` or `400G-DR4` link unless converted through `2x12 -> 3x8` conversion harnesses. Greenfield AI/leaf-spine builds running `100G-SR4/PSM4` and `400G-DR4` increasingly standardize on **Base-8** (`8` fibers per MPO trunk) or **Base-16** (`400G-SR8`) to achieve 100% fiber utilization.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never insert a male (pinned) MPO patch cord into a Nexus `QSFP28`/`QSFP-DD` optic—always confirm **unpinned female** connectors at the switch face before seating. Likewise, never install a **Type-C** pair-flipped MPO trunk on parallel `40G/100G-SR4` or `400G-DR4` links: Type-C pairs `1<->2` and `3<->4`, which loops Tx pins `1–4` back into Tx pins `1–4` and leaves Rx pins `9–12` completely dark.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Maintain a small stock of verified **MPO-12 Type-B** and **Type-A** female-to-female test cords plus an LC polarity-reversible duplex jumper on site during trunk turn-ups. If a structured MPO cassette path reports `-40 dBm` across all 4 Rx lanes (`show interface transceiver details`), bypass the structured trunk with a direct Type-B cord (if within rack reach) or revert the port-channel member to the prior working uplink before modifying patch-panel cassettes.' }
    ],
    cliConfigs: [
      {
        title: 'Checking 4-Lane MPO Polarity via Per-Lane DOM Rx Power (Simulated evidence)',
        label: 'Checking 4-Lane MPO Polarity via Per-Lane DOM Rx Power (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 transceiver details
! Look at Lane 0..3 Tx Power vs Rx Power:
! Healthy Type-B MPO-12: Tx ~ -2.0 dBm, Rx ~ -2.5 dBm across all 4 lanes
! Polarity mismatch (Type-A/C): Tx ~ -2.0 dBm, Rx = -40.00 dBm (N/A) on all 4 lanes`
      },
      {
        title: 'Verifying PCS Lane Alignment & Port Status on 100G-SR4 / 400G-DR4 (Simulated evidence)',
        label: 'Verifying PCS Lane Alignment & Port Status on 100G-SR4 / 400G-DR4 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 status
show interface ethernet 1/49 | include Ethernet|Hardware|rate|FEC
show interface ethernet 1/49 counters detailed | include PCS|Alignment|CRC
! Verify 4x25G / 4x100G lane lock without PCS deskew failures`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` reports balanced per-lane `Tx Power` and `Rx Power` across `Lane 0` through `Lane 3` (avoiding `-40.00 dBm` dark Rx lanes caused by Type-A/Type-C MPO mismatch), and interface status transitions to `connected`.',
    comparisonTable: {
      title: 'MPO/MTP Polarity Methods & Connector Pinout Matrix',
      headers: ['Method / Connector', 'Key Orientation', 'Fiber Mapping', 'Use Case', 'Switch-Face Gender'],
      rows: [
        ['**MPO Type A**', 'Key-Up to Key-Down', '`1->1, 2->2 ... 12->12`', 'Straight trunk (paired with one Type-B patch)', 'Female (unpinned) at optic'],
        ['**MPO Type B**', 'Key-Up to Key-Up', '`1<->12, 2<->11 ... 4<->9`', 'Direct `100G-SR4` / `400G-DR4` switch-to-switch', 'Female (unpinned) at optic'],
        ['**MPO Type C**', 'Key-Up to Key-Down', '`1<->2, 3<->4 ... 11<->12`', 'Duplex LC cassettes ONLY (fails on `SR4`/`DR4`!)', 'Female (unpinned) at cassette'],
        ['**LC Duplex (A-B)**', 'Latch clip A/B', '`Tx(A)<->Rx(B)`', '`10G/25G-SR/LR`, `100G-FR/LR4`, `400G-FR4`', 'Standard LC/UPC duplex'],
        ['**MPO-16 (Key Offset)**', 'Offset key (16-fiber)', '`1..8 Tx` <-> `9..16 Rx` (Type B)', '`400GBASE-SR8` (`8x 50G PAM4`)', 'Female MPO-16 (unpinned)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'All 4 lanes on a newly cabled `QSFP-100G-SR4-S` spine-leaf link show healthy `Tx Power (-1.8 dBm)` yet `-40.00 dBm Rx Power` at both switches',
        causes: [
          'Two **Type-B** MPO cords were cascaded across a **Type-B** structured trunk (2 or 4 reversals = even parity, returning Tx straight to peer Tx).',
          'A **Type-A** straight-through or **Type-C** pair-flipped cord was installed end-to-end.'
        ],
        resolution: [
          'Trace every segment (`Patch A -> Trunk -> Patch B`) and count polarity flips so the total is **odd** (e.g., `Type-B` + `Type-A` + `Type-B`, or `Type-A` + `Type-B` + `Type-A`).',
          'Replace the excess Type-B jumper with a Type-A jumper (or vice versa) and verify all 4 DOM Rx lanes immediately recover from `-40 dBm` to normal light levels.'
        ]
      },
      {
        symptom: 'A technician reports high insertion loss (`-12 dBm` Rx) or physical resistance when seating an MPO cord into a `QDD-400G-DR4` optic',
        causes: [
          'A **male (pinned)** MPO cord was forced against the internal male alignment pins of the `QSFP-DD` transceiver.',
          'Contaminated MT ferrule endface or misaligned MPO-16 offset key.'
        ],
        resolution: [
          'Stop immediately and inspect both the patch cord and transceiver port with a fiber scope for bent pins or cracked MT ferrule glass.',
          'Install an **unpinned female** MPO-12 Type-B cord after cleaning both endfaces with an MPO one-click cleaner.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End MPO-12 Polarity Verification & Breakout Fiber Mapping',
      objectives: [
        'Trace fiber numbers `1–12` across `Patch A -> Trunk -> Patch B` for `100GBASE-SR4` and `400GBASE-DR4`',
        'Diagnose even-reversal (`Tx-to-Tx`) vs odd-reversal (`Tx-to-Rx`) failure signatures using NX-OS DOM'
      ],
      steps: [
        'Draw the pin mapping (`1–4` Tx, `9–12` Rx) for a `QSFP-100G-SR4-S` link using `Type-B patch + Type-B trunk + Type-B patch` vs `Type-B + Type-A + Type-B`.',
        'Verify why `Type-C` MPO trunks break parallel `SR4` optics while working behind duplex LC cassettes.',
        'Inspect `show interface ethernet 1/49 transceiver details` on NX-OS to verify balanced Rx dBm across `Lane 0..3`.'
      ]
    },
    interviewQA: [
      { q: 'Why does connecting a `QSFP-100G-SR4` switch to a `QSFP-100G-SR4` leaf across two `Type-B` patch cords plus a `Type-B` trunk fail even though every individual cable is "Type-B"?', a: 'B1-B2: Three polarity flips sound odd, wait—if all three are Type-B that is 3 flips (odd, which works), whereas TWO Type-B segments (e.g. Type-B trunk + Type-B patch with a Type-A patch) give an EVEN number of flips and fail! Senior Detail: Always count reversals across the entire path: `Type-B` (1 flip) + `Type-A` (0 flips) + `Type-B` (1 flip) = `2` flips (EVEN -> Tx hits Tx, `-40 dBm` Rx). Standard TIA Method B solves this by using a **Type-B trunk** (`1` flip) paired with **Type-A patch cords** (`0` flips) at both ends, or a single Type-B cord for direct switch-to-switch links.', difficulty: 'Principal' },
      { q: 'Why must MPO patch cords connected directly to `QSFP28`/`QSFP-DD` optical transceivers be female (unpinned)?', a: 'B1-B2: The transceiver already has metal alignment pins inside its optical port, so plugging in a pinned male cord crashes pins together. Senior Detail: Parallel optical transceivers (`SR4`, `PSM4`, `DR4`) house two precision stainless-steel guide pins inside the MPO receptacle to align the 12-fiber MT array. Only a **female (unpinned)** MT ferrule fits onto those guide pins without crushing pins or shattering fibers.', difficulty: 'Senior' },
      { q: 'When a `Type-B` MPO-12 cord reverses fibers `1<->12, 2<->11, 3<->10, 4<->9`, why does lane order (`Tx1` landing on `Rx12` = Lane 4) not break `100GBASE-SR4`?', a: 'B1-B2: `100GBASE-SR4` uses IEEE 802.3 PCS lane markers so the receiver automatically reorders swapped lanes. Senior Detail: In `100GBASE-SR4` (`4x25G`), the 20 PCS virtual lanes carry alignment markers (`AM0..AM19`) that allow the receiving ASIC to tolerate arbitrary lane skew and lane permutation (`Lane 0..3` arriving in reverse order `3..0`), seamlessly deskewing and reassembling the 100G MAC stream.', difficulty: 'Principal' },
      { q: 'Why cannot an MPO-12 cord from a `100GBASE-SR4` link be reused directly on a `400GBASE-SR8` `QSFP-DD` optic?', a: 'B1-B2: `400GBASE-SR8` needs 16 active fibers (8 Tx + 8 Rx), whereas MPO-12 only contains 12 fibers. Senior Detail: `400GBASE-SR8` runs `8x50G PAM4` over 16 multimode fibers using either an offset-keyed **MPO-16** connector or a dual-row **MPO-24** connector. By contrast, `400GBASE-DR4` (`4x100G PAM4` SMF) uses 8 fibers and *does* fit standard **MPO-12** single-mode cabling.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.n9kIntf104 }
    ]
  });

  // =========================================================================
  // 5. nx5d2a-opt-power-budgets
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-power-budgets',
    title: 'Optical Power Budgets (dBm/dB Math, Tx/Rx Limits, Attenuation & Margin)',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Perform deterministic decibel (dBm/dB) optical link-budget calculations from Cisco transceiver datasheets—accounting for worst-case Tx min, Rx sensitivity, Rx overload, fiber attenuation, connector/splice losses, and aging margin.',
    tags: ['Optical Budget', 'dBm', 'Attenuation', 'Rx Overload', 'Cisco Datasheet', 'Nexus 9000'],
    overview: 'Optical link engineering relies on **dBm** (absolute optical power referenced to `1 mW`, where `0 dBm = 1 mW` and `-10 dBm = 0.1 mW`) and **dB** (relative loss or gain). Crucially, **there is no single universal Tx/Rx power threshold across all optics**: `SFP-10G-SR` (`2.6 dB` max channel loss on OM3/OM4), `SFP-25G-SR-S` (`1.9 dB` max insertion loss), `SFP-10G-ER` (`40 km` 1550 nm), and `QSFP-100G-LR4-S` (`6.3 dB` max loss) each publish distinct **Tx min/max**, **Rx sensitivity**, and **Rx overload** specs in Cisco datasheets. Both too little light (below Rx sensitivity) and too much light (above Rx overload on short `ER`/`ZR` loops) degrade BER or damage photodiodes.',
    keyConcepts: [
      { term: 'Absolute Power (dBm) vs Relative Loss (dB)', detail: 'Power in `dBm = 10 * log10(P_mW)`. Doubling power adds `+3 dB`; halving loses `-3 dB`; losing `90%` of light drops `-10 dB`. You NEVER subtract `dBm` directly to get another `dBm` unless interpreting the difference as relative `dB` loss: `Link Budget (dB) = Tx_min (dBm) - Rx_sensitivity_min (dBm)` (plus any datasheet dispersion/power penalty).' },
      { term: 'Worst-Case Cisco Datasheet Link-Budget Formula', detail: 'Compare **Available Optical Budget** (`Tx_min - Rx_sensitivity`, or Cisco datasheet `Max Channel Insertion Loss`) against **Total Link Loss** = `(Length_km * Fiber_Atten_dB_per_km) + (Connector_Pairs * Loss_per_Pair) + (Splices * Loss_per_Splice) + Safety_Margin`. Standard TIA-568 design values use `0.35–0.40 dB/km` (`1310 nm` OS2), `0.22–0.25 dB/km` (`1550 nm` OS2), `3.0–3.5 dB/km` (`850 nm` MMF), `0.3–0.75 dB` per mated connector pair, and `0.1–0.3 dB` per fusion splice.' },
      { term: 'Rx Overload Protection (Short-Span `ER`/`ZR` Hazard)', detail: 'Per Cisco’s 10G transceiver datasheet (`data_sheet_c78-455693.html`), `SFP-10G-ER` transmits up to `+4.0 dBm` (`-4.7` to `+4.0 dBm`) while its **Rx overload ceiling is `-1.0 dBm`**. Looping two `SFP-10G-ER` optics across a 2 m patch cord (~0.5 dB loss) delivers up to `+3.5 dBm` into a `-1.0 dBm` receiver—saturating the photodiode and causing bit errors unless inline optical attenuators (e.g., `5–10 dB`) are installed!' }
    ],
    architectureDetails: [
      { term: 'Worked Example 1 — `SFP-25G-SR-S` Over 80 m OM4 Structured Plant', title: 'Worked Example 1 — SFP-25G-SR-S Over 80 m OM4 Structured Plant', detail: 'Per Cisco `datasheet-c78-736950.html`, `SFP-25G-SR-S` specifies `Tx = -8.4 to +2.4 dBm`, `Rx sensitivity = -10.3 dBm`, and max channel insertion loss **`1.9 dB`** (up to 100 m OM4). Across an 80 m (`0.08 km`) OM4 run (`0.08 * 3.5 dB/km = 0.28 dB`) plus 2 ultra-low-loss LC connector pairs (`2 * 0.30 dB = 0.60 dB`), total loss is `0.88 dB`, leaving `1.02 dB` margin below `1.9 dB`. Adding 2 extra dirty patch panels (`0.75 dB` each = `+1.5 dB`) pushes loss to `2.38 dB`, violating the `1.9 dB` limit even though length is under 100 m!' },
      { term: 'Worked Example 2 — `QSFP-100G-LR4-S` Across 8 km Metro OS2 Dark Fiber', title: 'Worked Example 2 — QSFP-100G-LR4-S Across 8 km Metro OS2 Dark Fiber', detail: 'Per Cisco `datasheet-c78-736282.html`, `QSFP-100G-LR4-S` specifies per-lane `Tx = -4.3 to +4.5 dBm`, `Rx sensitivity = -10.6 dBm`, and `6.3 dB` max link budget over 10 km OS2. On an 8 km metro span (`8 * 0.40 dB/km = 3.20 dB`) with 4 connector pairs (`4 * 0.50 dB = 2.00 dB`) and 3 splices (`3 * 0.15 dB = 0.45 dB`), total loss equals `5.65 dB`—leaving only `0.65 dB` margin against `6.3 dB`, which falls short of a typical `2–3 dB` aging/repair margin and favors either reducing connector pairs or stepping up to an extended-reach optic.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never invent generic rules like "anything above `-12 dBm` is always fine" or "all 10G optics allow `-15 dBm` Rx"—a `10GBASE-SR` receiver loses lock around `-9.9 dBm`, whereas a `10GBASE-ER` receiver saturates above `-1.0 dBm`! Always verify the exact Cisco datasheet `Tx min/max`, `Rx sensitivity`, `Rx overload`, and `Receiver Optical Modulation Amplitude (OMA)` limits before signing off dark-fiber or long-haul DCI designs.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deterministic rollback: Test dark-fiber spans with an optical light source/power meter (OLTS) or OTDR and verify inline `dB` attenuation pads **before** cutting over Nexus DCI port-channels. When testing `ER`/`ZR` optics in a lab or short campus loop, stage `5 dB` / `10 dB` fixed LC attenuators on the Rx side first; if Rx power still approaches overload or sensitivity warnings, shut down the interface immediately and revert to verified `LR`/`LR4` optics or the legacy path.' }
    ],
    cliConfigs: [
      {
        title: 'Auditing Datasheet Alarms & Per-Lane Optical Margin on NX-OS (Simulated evidence)',
        label: 'Auditing Datasheet Alarms & Per-Lane Optical Margin on NX-OS (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 transceiver details
! Inspect High/Low Alarm & Warning thresholds programmed into optic EEPROM:
!   Tx Power:  -1.85 dBm  (High Alarm +4.50, Low Alarm -8.30)
!   Rx Power:  -7.50 dBm  (High Alarm +4.50, Low Alarm -14.60)
! Computed measured span loss (Tx_peer - Rx_local) vs OLTS baseline`
      },
      {
        title: 'Comparing Short-Span ER/ZR Overload Risk vs Clean Attenuated Link (Simulated evidence)',
        label: 'Comparing Short-Span ER/ZR Overload Risk vs Clean Attenuated Link (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/25 transceiver details | include Name|Rx Power|Tx Power|Alarm
show logging logfile | include TRANSCEIVER|HIGH_ALARM|RX_POWER
! Caution: On SFP-10G-ER (Rx overload -1.0 dBm), Rx > -1.0 dBm triggers High Rx Power alarm!`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` exposes the optic’s exact EEPROM high/low alarm thresholds alongside live Tx/Rx `dBm`, enabling engineers to calculate measured path loss (`Peer Tx dBm - Local Rx dBm`) and confirm safety margin against Cisco datasheet `Rx sensitivity` and `Rx overload` bounds.',
    comparisonTable: {
      title: 'Cisco Transceiver Optical Power Budgets (Verified Datasheet Reference Baselines)',
      headers: ['Cisco Transceiver PID', 'Wavelength / Fiber', 'Tx Power (Min..Max)', 'Rx Sensitivity / Overload', 'Max Reach / Link Loss'],
      rows: [
        ['`SFP-10G-SR`', '850 nm MMF', '`-7.3` to `-1.0 dBm`', '`-9.9 dBm` / `-1.0 dBm`', '300 m OM3 / 400 m OM4 (`2.6 dB`)'],
        ['`SFP-10G-LR`', '1310 nm SMF', '`-8.2` to `+0.5 dBm`', '`-14.4 dBm` / `+0.5 dBm`', '10 km OS2 (`6.2 dB` budget)'],
        ['`SFP-10G-ER`', '1550 nm SMF', '`-4.7` to `+4.0 dBm`', '`-15.8 dBm` / **`-1.0 dBm`**', '40 km OS2 (attenuate short spans!)'],
        ['`SFP-25G-SR-S`', '850 nm MMF', '`-8.4` to `+2.4 dBm`', '`-10.3 dBm` / `+2.4 dBm`', '70 m OM3 / 100 m OM4 (`1.9 dB`)'],
        ['`QSFP-100G-LR4-S`', '1295–1310 nm SMF', '`-4.3` to `+4.5 dBm`/lane', '`-10.6 dBm` / `+4.5 dBm`', '10 km OS2 (`6.3 dB` max loss)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A bench-tested pair of `SFP-10G-ER` optics connected by a 3 m yellow OS2 patch cord logs `RX_POWER_HIGH_ALARM` and drops frames intermittently',
        causes: [
          'The `SFP-10G-ER` transmitter launches up to `+4.0 dBm` while its photodiode overload threshold is `-1.0 dBm` (`data_sheet_c78-455693.html`), saturating the receiver across a `< 1 dB` patch cord.',
          'Photodiode saturation distorts pulse edges and creates severe burst CRC errors despite "strong" optical light.'
        ],
        resolution: [
          'Verify `Rx Power` in `show interface transceiver details` against the datasheet `-1.0 dBm` max Rx limit.',
          'Install calibrated `10 dB` fixed LC/UPC optical attenuators on both Rx ports (bringing Rx into `-6` to `-10 dBm`) and verify alarm clearance.'
        ]
      },
      {
        symptom: 'A 100 m OM4 `SFP-25G-SR-S` link passing through 4 patch-panel hops shows `-10.8 dBm` Rx power and climbs in uncorrected FEC errors',
        causes: [
          'Total channel insertion loss (`0.35 dB` fiber + `4 * 0.50 dB` connectors = `2.35 dB`) exceeds the `1.9 dB` maximum channel loss of `25GBASE-SR`.',
          'Dirty patch-panel couplers add another `1–2 dB` of preventable insertion loss.'
        ],
        resolution: [
          'Measure total end-to-end span loss (`Peer Tx - Local Rx`), clean all intermediate LC couplers, and eliminate unnecessary patch-panel hops.',
          'If >3 patch hops are unavoidable at ~100 m, migrate the span to `SFP-10/25G-LR-S` over OS2 single-mode fiber.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Complete dBm Link Budget Worksheet for DCI & Spine-Leaf Spans',
      objectives: [
        'Calculate end-to-end link attenuation and remaining engineering margin using Cisco datasheet limits',
        'Determine exact inline attenuator dB values for short-haul `ER`/`ZR` lab interconnects'
      ],
      steps: [
        'Compute worst-case link loss for a 7.5 km OS2 DCI span (`0.38 dB/km` @ 1310 nm, 4 LC connector pairs @ `0.45 dB`, 2 fusion splices @ `0.15 dB`) and evaluate `QSFP-100G-LR4-S` (`6.3 dB` budget) margin.',
        'Compute required inline Rx attenuator value when bench-testing two `SFP-10G-ER` (`Tx max +4.0 dBm`, `Rx overload -1.0 dBm`, `Rx sens -15.8 dBm`) over a 2 m OS2 jumper (`0.5 dB` loss) to target `-6 dBm` Rx.',
        'Verify your budget math against NX-OS `show interface transceiver details` alarm thresholds.'
      ]
    },
    interviewQA: [
      { q: 'Why does connecting two `10GBASE-ER` or `10GBASE-ZR` optics directly across a 2-meter patch cord cause errors or receiver damage?', a: 'B1-B2: Those long-haul lasers transmit at very high power that overloads receivers designed for distant, weakened signals. Senior Detail: Per Cisco `data_sheet_c78-455693.html`, `SFP-10G-ER` transmits up to `+4.0 dBm` (`ZR` up to `+4.0 dBm`) while its Rx overload ceiling is `-1.0 dBm` (`ZR` around `-7.0 dBm`). Without inline optical attenuation (`5–15 dB` depending on optic), the receiver photodiode saturates, distorting waveform recovery and risking permanent PIN/APD damage.', difficulty: 'Senior' },
      { q: 'If `Peer Tx` is `-2.0 dBm` and `Local Rx` reads `-9.5 dBm` on a `QSFP-100G-LR4-S` span, is `-9.5 dBm` healthy?', a: 'B1-B2: It is close to the `-10.6 dBm` Rx sensitivity floor, so it may stay up today, but `7.5 dB` of path loss exceeds the `6.3 dB` spec and leaves almost no margin. Senior Detail: Never judge optical health solely on whether the link is currently up or on Rx power alone. Subtracting `Local Rx` from `Peer Tx` reveals `7.5 dB` actual span loss—exceeding Cisco’s `6.3 dB` `100G-LR4` max link loss! Dirty connectors or a slight temperature drop could push the link past `-10.6 dBm` into FEC failures.', difficulty: 'Principal' },
      { q: 'Why is `SFP-25G-SR-S` capped at `1.9 dB` maximum channel insertion loss when `10GBASE-SR` allowed `2.6 dB`?', a: 'B1-B2: Higher 25G signaling speeds leave less electrical/optical eye margin, so less fiber and connector loss can be tolerated. Senior Detail: At 25.78 Gbps over 850 nm VCSEL MMF, modal dispersion and noise penalties consume more of the power budget. Cisco’s `datasheet-c78-736950.html` therefore tightens channel insertion loss to `1.9 dB` (with RS-FEC), meaning excessive patch panels can break a 60 m link even though it is shorter than the 100 m OM4 distance ceiling.', difficulty: 'Principal' },
      { q: 'How do you convert `3 dB` and `10 dB` of optical loss into percentage of light lost?', a: 'B1-B2: `-3 dB` means 50% of the light is lost, and `-10 dB` means 90% of the light is lost. Senior Detail: Because decibels are logarithmic (`10 * log10(P_out / P_in)`), every `3 dB` of loss halves optical power (`1 mW -> 0.5 mW -> 0.25 mW`), and `10 dB` reduces power by a factor of `10` (`90%` lost). A single contaminated LC connector introducing `3 dB` loss wastes half the entire optical signal.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 10-Gigabit Ethernet Transceiver Modules Data Sheet', url: REFS.sfp10gDs },
      { label: 'Cisco 25GBASE SFP28 Modules Data Sheet', url: REFS.sfp25gDs },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs }
    ]
  });

  // =========================================================================
  // 6. nx5d2a-opt-dom-ddm-monitoring
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-dom-ddm-monitoring',
    title: 'DOM/DDM Telemetry Interpretation (Tx/Rx Power, Laser Bias Current, Temp & Alarms)',
    level: 'Senior',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Interpret SFF-8472 and CMIS/SFF-8636 Digital Optical Monitoring (DOM/DDM) telemetry in Cisco NX-OS (`show interface transceiver details`), correlating Tx/Rx dBm, laser bias current (mA), voltage, and temperature alarms to predict optic aging before outages occur.',
    tags: ['DOM', 'DDM', 'SFF-8472', 'SFF-8636', 'CMIS', 'Bias Current', 'NX-OS'],
    overview: 'Modern Cisco SFP+/SFP28 (`SFF-8472`), QSFP28 (`SFF-8636`), and QSFP-DD (`CMIS`) optics embed an internal diagnostic microcontroller exposing real-time **Digital Optical Monitoring (DOM / DDM)** over I2C. Running `show interface ethernet X/Y transceiver details` in NX-OS reveals five vital telemetry parameters—**Temperature**, **Supply Voltage**, **Laser Bias Current (mA)**, **Tx Power (dBm)**, and **Rx Power (dBm)**—alongside optic-programmed **High/Low Warning and Alarm** thresholds. Reading bias current trends alongside Rx/Tx drift lets Principal engineers replace dying lasers proactively during maintenance rather than waiting for sudden port drops.',
    keyConcepts: [
      { term: 'The 5 Core DOM Metrics & Per-Lane Reporting', detail: 'Single-lane `SFP28` optics report one set of metrics, whereas `QSFP28` (`4`-lane) and `QSFP-DD` (`8`-lane) optics report **per-lane** `Tx Power`, `Rx Power`, and `Laser Bias Current` (`Lane 0..3` or `0..7`) plus shared module `Temperature` and `Voltage`. A single degraded lane (`Lane 2` at `-14 dBm` while Lanes `0,1,3` sit at `-2 dBm`) immediately points to a dirty individual MPO fiber or single failing laser diode.' },
      { term: 'Laser Bias Current (mA) as a Predictive Aging Indicator', detail: 'Laser diodes weaken as they age or overheat; the transceiver’s Automatic Power Control (APC) loop compensates by pumping higher **Tx Bias Current (mA)** to keep `Tx Power` flat. Consequently, **Tx Power can look completely normal right up until the laser hits High Bias Warning/Alarm** and dies abruptly—making rising `Tx Bias` trend telemetry (via NX-API / gNMI streaming) an essential early-warning signal.' },
      { term: 'Warning vs Alarm Thresholds & `-40.00 dBm` (`N/A`) Semantics', detail: 'Crossing a **Warning** (`++`/`--` or `Warn`) threshold flags early degradation without necessarily dropping frames, whereas crossing an **Alarm** (`+++`/`---`) threshold indicates operation outside optical spec. When a photodiode sees virtually no light (`<= 0.0001 mW`), logarithmic conversion clamps at **`-40.00 dBm`** (or `N/A`), signaling broken fiber, reversed polarity, or a laser turned off (`Tx_Disable`) on the far end.' }
    ],
    architectureDetails: [
      { term: 'Correlating Tx Power vs Rx Power to Localize Fault Side', title: 'Correlating Tx Power vs Rx Power to Localize Fault Side', detail: 'Always compare DOM across **both ends** of a link: if Switch A `Tx Power` is `-2.1 dBm` (healthy) and Switch B `Rx Power` is `-15.5 dBm` (Low Alarm), the loss sits in the `A -> B` fiber path, patch panel, or connector endface—NOT Switch A’s laser. Conversely, if Switch A `Tx Power` itself drops to `-14 dBm` with high bias current, Switch A’s local transceiver is failing.' },
      { term: 'DOM Support Exceptions & Polling Overhead', title: 'DOM Support Exceptions & Polling Overhead', detail: 'Passive Twinax DACs (`SFP-H25G-CU*`), `1000BASE-T` copper SFPs (`GLC-TE`), and some older non-DOM `-S` / legacy optics do not report optical Rx/Tx telemetry (`DOM is not supported`). Additionally, polling `transceiver details` over SNMP/CLI too aggressively across 500+ ports every second adds I2C bus load on line cards; prefer gNMI/NX-OS telemetry intervals (`30–60 s`) for fleet DOM baselining.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never ignore a `High Tx Bias` or `High Temperature` DOM warning simply because `Tx Power` and interface counters look clean today; high bias current indicates a laser diode approaching end-of-life thermal runaway. Also verify that `transceiver` DOM thresholds are enabled (`show interface transceiver details` shows populated thresholds) before trusting third-party optics whose EEPROM calibration tables may be inaccurate.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deterministic rollback: Capture baseline DOM snapshots (`show interface transceiver details`) immediately after every new fiber build or optic replacement so future drift (`> 1.5 dB` Rx drop) is provable against Day-0 telemetry. When swapping a suspect optic flagged by high bias or low Tx power on a vPC/ECMP member, gracefully drain routing/LACP (`shutdown` or BGP maintenance mode) first, swap the optic, confirm clean Rx/Tx/Bias DOM, and re-enable; if new DOM degrades further, immediately revert to the prior spare or shift traffic to the redundant peer.' }
    ],
    cliConfigs: [
      {
        title: 'Full NX-OS DOM Telemetry & Threshold Inspection (Simulated evidence)',
        label: 'Full NX-OS DOM Telemetry & Threshold Inspection (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 transceiver details
! Simulated key excerpt for QSFP-100G-SR4-S (4-lane DOM):
!   Temperature: 41.25 C   (High Alarm 75.00 C, High Warn 70.00 C)
!   Voltage:     3.29 V
!   Lane 0: Tx -2.10 dBm | Rx -2.45 dBm | Bias 6.80 mA
!   Lane 1: Tx -2.05 dBm | Rx -2.50 dBm | Bias 6.75 mA
!   Lane 2: Tx -2.15 dBm | Rx -9.80 dBm (-) | Bias 6.85 mA  <-- Dirty fiber lane 2!
!   Lane 3: Tx -2.00 dBm | Rx -2.40 dBm | Bias 6.70 mA`
      },
      {
        title: 'Fleet-Wide DOM Summary & Alarm Syslog Filtering (Simulated evidence)',
        label: 'Fleet-Wide DOM Summary & Alarm Syslog Filtering (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface transceiver details | include Ethernet|Temperature|Tx Power|Rx Power|Bias|Warning|Alarm
show logging logfile | include DOM|XCVR|TRANSCEIVER|ALARM|WARN
! Use NX-API / gNMI telemetry to trend Laser Bias mA and Rx dBm drift over 30-90 days`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/49 transceiver details` cleanly isolates single-lane optical degradation (`Lane 2 Rx -9.80 dBm` low-warning while `Lane 0,1,3` sit near `-2.45 dBm`), enabling targeted MPO ferrule cleaning before full `100G` link failure.',
    comparisonTable: {
      title: 'DOM/DDM Fault Signature Matrix (How to Read NX-OS Telemetry)',
      headers: ['Observed DOM Pattern', 'Most Probable Root Cause', 'Local vs Path Fault?', 'Immediate Action'],
      rows: [
        ['Local `Tx` normal, Remote `Rx` `-40 dBm`', 'Broken fiber, disconnected patch, or MPO polarity error', 'Path / Fiber fault', 'Trace & test fiber continuity / polarity'],
        ['Local `Tx` normal, Remote `Rx` `-12 dBm` (1 lane)', 'Dirty MPO pin or pinched fiber on that specific lane', 'Path / Endface fault', 'Inspect & clean MPO ferrules with IBC cleaner'],
        ['Local `Tx` dropping + **High Bias (mA)**', 'Aging or thermally stressed local laser diode', 'Local transceiver fault', 'Schedule proactive transceiver replacement'],
        ['Module `Temp` > High Warn (`>70°C`)', 'Blocked rack airflow, failed chassis fan, or hot optic slot', 'Environmental / Hardware', 'Inspect `show environment fan` & rack cooling'],
        ['Remote `Rx` > High Alarm (`>-1 dBm` on ER)', 'Missing optical attenuator on short-span high-power optic', 'Link-budget design fault', 'Add calibrated `5–10 dB` Rx optical attenuator']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A `100GBASE-SR4` leaf uplink stays up (`up/up`) yet logs steady `RS-FEC` corrected/uncorrected counts; DOM shows normal `Tx` on all 4 lanes and `Rx -11.2 dBm` only on `Lane 2`',
        causes: [
          'Dust, skin oil, or micro-scratch contaminating only fiber position 10/11 inside the MPO-12 ferrule.',
          'Partial bend or pinch inside an MPO cassette pigtail affecting one outer fiber.'
        ],
        resolution: [
          'Confirm via `show interface transceiver details` whether the peer’s `Tx` on Lane 2 is normal (`-2 dBm`), proving the fault is on the fiber/connector rather than the laser.',
          'Drain the uplink via LACP/BGP, clean both MPO endfaces and transceiver ports using a dry MPO one-click cleaner, inspect with a video scope, and re-verify `Lane 2 Rx` recovers near `-2.5 dBm`.'
        ]
      },
      {
        symptom: 'A `25G` `SFP-25G-LR-S` transceiver drops suddenly overnight even though yesterday’s `Tx Power` was `-1.5 dBm` and `Rx Power` at the peer was `-3.0 dBm`',
        causes: [
          'The laser diode had been steadily degrading while the internal APC loop masked the power drop by driving **Laser Bias Current (mA)** up to its High Alarm ceiling before abrupt failure.',
          'Lack of historical monitoring on `Bias Current` allowed silent aging to go unnoticed.'
        ],
        resolution: [
          'Check historical telemetry/logs for `Tx Bias Current` High Warning/Alarm preceding the outage.',
          'Replace the failed `SFP-25G-LR-S` and add `Tx Bias Current` + `Temperature` thresholds to your gNMI/SNMP alerting rules alongside `Rx Power`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: DOM Baseline Capture & Multi-Lane Anomaly Triage',
      objectives: [
        'Parse `show interface transceiver details` for both single-lane `SFP28` and 4-lane `QSFP28` modules',
        'Differentiate aging laser bias failures from dirty MPO connector lanes using cross-device Tx/Rx correlation'
      ],
      steps: [
        'Capture Day-0 DOM baselines (`Temp`, `Voltage`, `Bias mA`, `Tx dBm`, `Rx dBm`) for `Ethernet1/1` (`SFP28`) and `Ethernet1/49` (`QSFP28`).',
        'Calculate end-to-end span loss per lane (`Peer Tx dBm - Local Rx dBm`) and flag any lane differing by `> 2.0 dB` from sibling lanes.',
        'Document alert thresholds for `Bias Current` warnings so NOC replaces aging lasers prior to complete Tx loss.'
      ]
    },
    interviewQA: [
      { q: 'Why should an engineer monitor **Laser Bias Current (mA)** when `Tx Power (dBm)` already looks completely stable?', a: 'B1-B2: Transceivers automatically raise bias current to keep Tx output power constant as a laser ages, hiding wear until sudden failure. Senior Detail: Inside `SFF-8472`/`SFF-8636` optics, an Automatic Power Control (APC) feedback loop increases drive current (`mA`) whenever laser efficiency drops due to thermal stress or diode aging. As a result, `Tx Power` stays flat right until bias current hits its hardware ceiling and the laser dies—so rising `Bias Current` is the true leading indicator.', difficulty: 'Senior' },
      { q: 'What does `-40.00 dBm` `Rx Power` in `show interface transceiver details` actually mean physically?', a: 'B1-B2: Virtually zero optical light is hitting the receiver photodiode, typically from an unplugged, broken, or polarity-swapped fiber. Senior Detail: Logarithmic dBm conversion (`10 * log10(P_mW)`) approaches negative infinity as received optical power approaches `0 mW`. SFF/CMIS standards clamp zero/sub-threshold readings (`<= 0.1 uW`) to `-40.00 dBm` (often displayed alongside `N/A`). If the far end’s `Tx` is normal, the fiber path is open or Tx/Rx polarity is reversed.', difficulty: 'Senior' },
      { q: 'On a `QSFP-100G-SR4-S`, how do you distinguish a dirty MPO connector from a failing transceiver using DOM?', a: 'B1-B2: Check whether the drop appears in `Tx Power` (transceiver) or only at the far end’s `Rx Power` across one or more lanes (connector/fiber). Senior Detail: If `Switch A` shows normal `Tx` and normal `Bias Current` across `Lane 0..3`, while `Switch B` sees `-10 dBm` `Rx` on `Lane 2` only, contamination or bend loss sits on fiber lane 2 in the patch path. Conversely, low `Tx` accompanied by high `Bias Current` on `Switch A` incriminates Switch A’s laser.', difficulty: 'Principal' },
      { q: 'Why do Passive Twinax DACs and `GLC-TE` copper SFPs show no optical Tx/Rx DOM readings on NX-OS?', a: 'B1-B2: Copper cables and RJ-45 copper SFPs use electrical signals over wire rather than optical lasers and photodiodes. Senior Detail: Passive DACs (`SFP-H25G-CU*`) contain only an EEPROM with PID, vendor, and cable length metadata (`SFF-8436`/`SFF-8472` without DDM optical pages). Diagnostic verification on copper therefore relies on `show interface counters errors`, `counters fec`, and link-flap telemetry.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco 25GBASE SFP28 Modules Data Sheet', url: REFS.sfp25gDs },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 7. nx5d2a-opt-fec-rs-fc
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-fec-rs-fc',
    title: 'Forward Error Correction (RS-FEC Clause 91/108 vs FC-FEC Clause 74 vs no fec)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Configure and audit Forward Error Correction modes on Cisco NX-OS (`fec rs-fec`, `fec fc-fec`, `fec off`, `fec auto`), contrasting Clause 108/91 Reed-Solomon vs Clause 74 FireCode latency, coding gain, and corrected vs uncorrected FEC counters.',
    tags: ['FEC', 'RS-FEC', 'FC-FEC', 'Clause 108', 'Clause 91', 'Clause 74', 'NX-OS', '25G', '100G'],
    overview: 'At `10G` NRZ, raw channel bit-error rates (`BER <= 1e-12`) allowed links to run reliably without Forward Error Correction. Starting at `25G` NRZ (`SFP28`), `100G` (`4x25G` `QSFP28`), and `400G` PAM4 (`QSFP-DD`), raw pre-FEC error rates rise toward `1e-5` to `1e-4`, requiring **Forward Error Correction (FEC)** parity blocks in hardware to achieve post-FEC `BER <= 1e-12` or `1e-15`. On Cisco NX-OS 10.4(x), matching FEC modes—**RS-FEC** (`Clause 108` at 25G, `Clause 91` at 100G), **FC-FEC** (`Clause 74` FireCode), or **`fec off`**—is mandatory for PCS link synchronization: a mismatch keeps the interface permanently `down` (`Link not connected`) even when DOM Rx light sits at `-2 dBm`.',
    keyConcepts: [
      { term: 'RS-FEC (Clause 108 / 91 / 119) vs FC-FEC (Clause 74)', detail: '**RS-FEC (Reed-Solomon)** delivers ~`5–6 dB` of net coding gain and corrects burst symbol errors (`RS(528,514)` for `25G` Clause 108 / `100G` Clause 91 KR4/SR4; `RS(544,514)` KP4 for `50G/100G/400G` PAM4), adding roughly `100–250 ns` of hardware latency. **FC-FEC (Clause 74 FireCode)** adds slightly lower latency (~`50–100 ns`) with weaker coding gain (`~2–3 dB`) and burst-correction capability, historically used on short `25GBASE-CR` copper DACs or ultra-low-latency HFT links where supported.' },
      { term: 'Interpreting Corrected vs Uncorrected FEC Block Counters', detail: 'Seeing steady **FEC Corrected Blocks** (`fec-corr` / `Corrected Blocks`) is **normal and expected** on healthy 25G/100G/400G links operating near reach limits—it proves FEC is silently repairing pre-FEC bit flips before frames reach the MAC. By contrast, **any non-zero rising FEC Uncorrected Blocks** (`fec-uncorr` / `Uncorrected Blocks`) means channel noise exceeded FEC’s symbol-correction threshold, directly producing MAC `CRC`/`FCS` errors and silent packet drops!' },
      { term: 'Auto-Negotiation (`AN`) vs Fixed `fec` Mode on Non-AN Optics', detail: 'Copper `25GBASE-CR` / `100GBASE-CR4` DACs run IEEE 802.3 Clause 73 Auto-Negotiation to advertise supported FEC modes (`CL74` / `CL108` / `CL91`), whereas optical transceivers (`25GBASE-SR`, `100GBASE-SR4`, `100GBASE-LR4`) do **not** run electrical Clause 73 AN over fiber. Consequently, Nexus NX-OS (`fec auto`) applies deterministic defaults by media type (`RS-FEC` for `25G-SR/LR` and `100G-SR4`), which can clash if a third-party server NIC or peer vendor defaults to `fec off` or `fc-fec`.' }
    ],
    architectureDetails: [
      { term: 'NX-OS FEC CLI Behavior Across Nexus 9300/9500 Generations', title: 'NX-OS FEC CLI Behavior Across Nexus 9300/9500 Generations', detail: 'In Cisco NX-OS interface configuration mode, `fec auto` reverts to platform/optic-specific defaults (`RS-FEC` on `25G-SR/LR` and `100G-SR4`, `off` on `10G` or select `100G-LR4` variants depending on hardware/OS, and mandatory `RS-FEC` on PAM4 `100G-DR/FR` and `400G`). Explicitly pinning `fec rs-fec`, `fec fc-fec` (on 25G ports), or `fec off` overrides auto defaults during heterogeneous NIC/vendor interoperability.' },
      { term: 'Why `100GBASE-LR4` vs `100GBASE-SR4` Differ on Legacy FEC', title: 'Why 100GBASE-LR4 vs 100GBASE-SR4 Differ on Legacy FEC', detail: 'IEEE 802.3bm mandates `Clause 91 RS-FEC` on **`100GBASE-SR4`** (100 m MMF), whereas original IEEE 802.3ba **`100GBASE-LR4`** (10 km SMF) did not mandate FEC (`fec off` default on early platforms, optional `RS-FEC` on newer `-S` / `QSFP28` switches). Cross-connecting a newer Nexus 9300 with `RS-FEC` active on `LR4` to an older router expecting `fec off` causes an immediate link-down state until both sides match!' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never disable FEC (`fec off`) on `25GBASE-SR` (>30 m), `100GBASE-SR4`, or any `PAM4` (`100G-DR/FR`, `400G`) link just to force interoperability with an old peer or shave ~150 nanoseconds of latency: running without RS-FEC strips ~`5+ dB` of coding gain, turning benign optical noise into continuous `CRC` drops. Always confirm peer NIC firmware (`ethtool --show-fec` on Linux) and switch port FEC support before changing `fec` settings.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deterministic rollback: Before changing `fec` mode on a production vPC or routed ECMP uplink, place the link into maintenance (`shutdown` or drain port-channel weight) and record baseline `show interface ethernet X/Y` FEC state. If changing `fec rs-fec` / `fec fc-fec` / `fec off` fails to achieve `connected` status or causes `fec-uncorr` increments within 60 seconds, issue `default fec` (or `fec auto`) in interface config mode to revert to deterministic NX-OS defaults immediately.' }
    ],
    cliConfigs: [
      {
        title: 'Configuring & Verifying NX-OS FEC Modes (`rs-fec` / `fc-fec` / `auto`) (Simulated evidence)',
        label: 'Configuring & Verifying NX-OS FEC Modes (`rs-fec` / `fc-fec` / `auto`) (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
 interface ethernet 1/1
  description SERVER-25G-SR-MATCH-NIC-RS-FEC
  fec rs-fec
  no shutdown
 !
 interface ethernet 1/2
  description SHORT-2M-DAC-LOW-LATENCY
  fec fc-fec
  no shutdown
 end
show interface ethernet 1/1-2 | include Ethernet|FEC|rate`
      },
      {
        title: 'Monitoring Corrected vs Uncorrected FEC Block Counters (Simulated evidence)',
        label: 'Monitoring Corrected vs Uncorrected FEC Block Counters (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/1 fec
show interface ethernet 1/49 counters fec
show interface ethernet 1/49 counters errors
! Healthy 25G/100G link: Corrected blocks may increment slowly; Uncorrected blocks = 0`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface ethernet 1/1` confirms `FEC Mode: RS-FEC` (`connected`), while `show interface ethernet 1/49 counters fec` shows `Uncorrected Blocks: 0` alongside clean `CRC`/`InErrors` counters.',
    comparisonTable: {
      title: 'IEEE 802.3 Forward Error Correction Modes on Cisco Nexus 9000',
      headers: ['FEC Mode', 'IEEE Clause', 'Typical Media / Speed', 'Added Latency', 'Link Impact if Mismatched'],
      rows: [
        ['`fec off` (`no fec`)', 'None', '`1G/10G`, short `<2m 25G-CR`, legacy `100G-LR4`', '0 ns', 'Link stays `down/notconnect` against `RS/FC-FEC` peer'],
        ['`fec fc-fec` (`CL74`)', 'Clause 74 (FireCode)', '`25GBASE-CR` DAC (low-latency)', '~50–100 ns', 'Link stays `down/notconnect` against `RS-FEC` or `off`'],
        ['`fec rs-fec` (`CL108`)', 'Clause 108 (`RS(528,514)`)', '`25GBASE-SR/LR/CR` (`SFP28`)', '~100–200 ns', 'Link stays `down/notconnect` against `FC-FEC` or `off`'],
        ['`fec rs-fec` (`CL91/119`)', 'Clause 91 / 119 (KP4)', '`100GBASE-SR4`, `100G-DR/FR`, `400G` PAM4', '~100–250 ns', 'Link fails PCS alignment (`down`) on mismatch']
      ]
    },
    troubleshooting: [
      {
        symptom: 'A `25GBASE-SR` server connection on Nexus `Ethernet1/1` remains `notconnect` while `show interface transceiver details` reports healthy `-2.8 dBm` Rx power on both switch and Linux NIC',
        causes: [
          'Nexus `Ethernet1/1` uses `fec rs-fec` (`Clause 108`) via `fec auto`, while the server NIC firmware or OS driver forced `fec off` or `baser` (`Clause 74`).',
          'Because optical fiber carries no Clause 73 auto-negotiation frames, neither side reconciles the FEC mismatch automatically.'
        ],
        resolution: [
          'Compare `show interface ethernet 1/1` (`FEC Mode`) on NX-OS with `ethtool --show-fec ethX` on the Linux host.',
          'Configure matching `fec rs-fec` on NX-OS and `ethtool --set-fec ethX encoding rs` on the NIC; confirm immediate transition to `connected`.'
        ]
      },
      {
        symptom: 'A `100GBASE-SR4` spine link stays `connected` (`up/up`) yet triggers BGP/BFD flaps and climbs rapidly in `FEC Uncorrected Blocks` alongside `CRC` errors',
        causes: [
          'Optical signal-to-noise ratio has fallen below the correction ceiling of `Clause 91 RS-FEC` due to dirty MPO ferrules, excessive path loss, or a failing laser.',
          'Once pre-FEC BER exceeds ~`1e-4`, Reed-Solomon blocks overflow (`Uncorrected Blocks > 0`) and pass corrupted Ethernet frames to the MAC.'
        ],
        resolution: [
          'Correlate `show interface ethernet 1/49 counters fec` (`Uncorrected Blocks`) with `show interface ethernet 1/49 transceiver details` per-lane `Rx Power`.',
          'Drain traffic off the flapping link, clean/replace the degraded MPO patch or failing `QSFP28` optic, and verify `Uncorrected Blocks` returns to `0`.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: FEC Mode Alignment & Corrected vs Uncorrected Counter Analysis',
      objectives: [
        'Observe `RS-FEC`, `FC-FEC`, and `fec off` mismatch behavior on NX-OS `25G`/`100G` ports',
        'Distinguish benign `FEC Corrected Blocks` from service-impacting `FEC Uncorrected Blocks`'
      ],
      steps: [
        'Inspect default `FEC Mode` across an `SFP-25G-SR-S`, a `2 m` passive DAC, and a `QSFP-100G-SR4-S` port via `show interface ethernet X/Y`.',
        'Test mismatching `fec off` on one side of a lab `25G-SR` link while leaving `fec rs-fec` on the peer; verify DOM Rx remains clean while interface status stays `notconnect`.',
        'Restore matching `fec rs-fec` (`fec auto`) and baseline `show interface counters fec` over 5 minutes.'
      ]
    },
    interviewQA: [
      { q: 'Why can a `25G` or `100G` link have `-2.5 dBm` Rx light on both ends and still never bring up Layer 1?', a: 'B1-B2: Both sides must run the exact same Forward Error Correction mode, or the receiving PHY cannot decode the incoming bitstream. Senior Detail: Unlike 10G links, `25G` (`Clause 108 RS-FEC` vs `Clause 74 FC-FEC` vs `off`) and `100G` (`Clause 91 RS-FEC` vs `off`) wrap PCS blocks in different FEC parity structures. Optical transceivers do not run Clause 73 Auto-Negotiation over fiber, so an `RS-FEC` vs `fec off` mismatch leaves the PCS framer permanently out of lock (`notconnect`) despite pristine DOM Rx power.', difficulty: 'Senior' },
      { q: 'Should an operations engineer panic if `show interface counters fec` shows `FEC Corrected Blocks` incrementing slowly on a `100G` link?', a: 'B1-B2: No—slowly rising Corrected Blocks show FEC is doing its job repairing minor bit errors cleanly before frames reach the switch. Senior Detail: High-speed `25G`/`100G`/`400G` links intentionally rely on `RS-FEC` coding gain (~5–6 dB) to fix isolated pre-FEC symbol errors without packet loss. The true alarm trigger is **FEC Uncorrected Blocks** (`> 0`) or a sudden order-of-magnitude spike in Corrected Blocks indicating deteriorating fiber/laser margin.', difficulty: 'Principal' },
      { q: 'When is `Clause 74 FC-FEC` (`fec fc-fec`) chosen over `Clause 108 RS-FEC` on a `25G` Nexus link?', a: 'B1-B2: In latency-sensitive environments like financial trading over short copper DAC cables where saving ~100 nanoseconds matters. Senior Detail: `Clause 74` FireCode adds roughly half the latency of `Clause 108` Reed-Solomon (`~50–100 ns` vs `~100–200 ns`) at the cost of lower coding gain and weaker burst-error protection. It works cleanly on short `<= 2–3 m` `25GBASE-CR` DACs, whereas longer `25GBASE-SR/LR` optical links generally require `RS-FEC`.', difficulty: 'Principal' },
      { q: 'Why do `100GBASE-LR4` links sometimes hit FEC mismatches between older and newer data center switches?', a: 'B1-B2: Older `100G-LR4` switches defaulted to `fec off`, whereas newer platforms may enable `RS-FEC` unless configured explicitly. Senior Detail: The original IEEE `100GBASE-LR4` standard (`802.3ba`) achieved 10 km without mandatory FEC, while newer `100G` silicon/optics (and `100G-CWDM4` / `DR` / `FR`) rely heavily on `Clause 91/119 RS-FEC`. Always check `show interface` FEC status on both ends when interconnecting multi-generation `100G-LR4` devices.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco 25GBASE SFP28 Modules Data Sheet', url: REFS.sfp25gDs },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.n9kIntf104 }
    ]
  });

  // =========================================================================
  // 8. nx5d2a-opt-breakout-lane-mapping
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-breakout-lane-mapping',
    title: 'Breakout Interfaces (`interface breakout`) & ASIC Lane Mapping Constraints',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Engineer NX-OS `interface breakout module 1 port ... map 25g-4x` / `10g-4x` / `100g-4x` topologies across Nexus 9300/9500/9332D-GX2B platforms, mastering ASIC SerDes port-group boundaries, reload/non-disruptive rules, and parallel-only optical constraints.',
    tags: ['Breakout', 'NX-OS', '25g-4x', '10g-4x', '100g-4x', 'ASIC Lanes', 'Nexus 9000'],
    overview: 'High-radix Nexus switches frequently convert one `40G`, `100G`, or `400G` cage into four independent lower-speed interfaces—for example splitting a `100G` `QSFP28` port into `4x 25G` (`Ethernet1/49/1..4`) or a `400G` `QSFP-DD` port into `4x 100G` (`Ethernet1/1/1..4`) via `interface breakout module 1 port ... map ...`. Unlike simple interface configuration, breakout reprograms underlying **Cloud Scale / Silicon One SerDes lane mappings** and **port-group clock trees**. Certain Nexus SKUs permit breakout only on designated port ranges, pair adjacent ports (`odd/even` buddy-port disabling), or prohibit mixing speeds inside a shared 4-port quad—and only **parallel spatial optics/cables** (`SR4`, `PSM4`, `DR4`, breakout DAC/AOC) support physical breakout.',
    keyConcepts: [
      { term: 'NX-OS Breakout Syntax & Sub-Interface Naming (`Eth1/P/1..4`)', detail: 'Global NX-OS CLI `interface breakout module 1 port 49 map 25g-4x` (or `10g-4x` on `40G`/`100G` ports, `100g-4x` on `400G` `QSFP-DD` ports) converts `Ethernet1/49` into four independent routed/L2 ports: `Ethernet1/49/1`, `Ethernet1/49/2`, `Ethernet1/49/3`, and `Ethernet1/49/4`, each able to join distinct VLANs, VRFs, or LACP port-channels.' },
      { term: 'Parallel Optics vs WDM Optics (Why `SR4`/`DR4` Break Out and `LR4`/`FR4` Do Not)', detail: 'Breakout requires **one dedicated physical fiber pair (or copper twinax pair) per lane**: `QSFP-100G-SR4-S`, `QSFP-100G-PSM4-S`, `QDD-400G-DR4`, and `4x25G` / `4x10G` breakout DAC/AOC cables expose 4 independent TX/RX pairs over MPO-12 (`1–4` & `9–12`) to 4x LC duplex fan-out harnesses. By contrast, `100GBASE-LR4` and `400GBASE-FR4` multiplex 4 wavelengths onto **one** duplex LC pair and cannot fan out to 4 separate `25G-LR` or `100G-FR` ports.' },
      { term: 'ASIC Port-Group, Buddy-Port & Reload Constraints', detail: 'Depending on the exact Nexus 9300/9500 hardware model and NX-OS release, enabling `interface breakout` may: (1) apply dynamically without reload on modern Cloud Scale platforms (`EX/FX/FX2/FX3/GX`), or require a reload/module reset on legacy hardware; (2) enforce **port-group uniformity** (e.g., 4-port SerDes blocks sharing clock domains); or (3) **disable an adjacent buddy port** when `8`-lane `400G` or specific breakout modes borrow SerDes lanes from the neighboring cage.' }
    ],
    architectureDetails: [
      { term: 'Platform-Specific Breakout Examples (93180YC-FX3 vs 9332D-GX2B)', title: 'Platform-Specific Breakout Examples (93180YC-FX3 vs 9332D-GX2B)', detail: 'On **Nexus 93180YC-FX3**, `100G` uplink ports `49–54` support dynamic breakout (`map 25g-4x` or `10g-4x`) when populated with `QSFP-100G-SR4-S`, `PSM4`, or breakout DAC/AOC. On **Nexus 9332D-GX2B** (`32x 400G QSFP-DD`), ports support `100g-4x` (using `QDD-400G-DR4` -> 4x `100G-DR`!) or `50g-8x` / `25g-4x` per Cisco’s exact port-range matrix—never assuming every port supports `8x` or `10g-4x` equally without checking `show interface breakout` / release notes.' },
      { term: 'MPO-12 to 4xLC Duplex Fan-Out Polarity Rules', title: 'MPO-12 to 4xLC Duplex Fan-Out Polarity Rules', detail: 'In an MPO-12-to-4xLC breakout harness for `100G-SR4 -> 4x 25G-SR`, **Lane 1** maps MPO fibers `(1, 12)` to LC pair 1, **Lane 2** maps `(2, 11)` to LC pair 2, **Lane 3** maps `(3, 10)` to LC pair 3, and **Lane 4** maps `(4, 9)` to LC pair 4. Because `Eth1/49/1..4` correspond strictly to fixed fiber lanes inside the MPO ferrule, mislabeling LC tails swaps physical peer mappings across servers or vPC switches.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never apply `interface breakout` on a port carrying live traffic or sharing an ASIC SerDes port-group with live uplinks without verifying Cisco Nexus 9000 Release Notes for **buddy-port shutdown** or **port-group reset** impacts. Applying breakout removes the parent `Ethernet1/49` configuration cleanly in the running config and replaces it with `Ethernet1/49/1..4`, immediately dropping any active L2/L3/vPC adjacency on that cage.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Take an NX-OS `checkpoint pre-breakout` before executing `interface breakout`. If a breakout port-group disrupts an adjacent link or fails lane sync with downstream servers, issue `no interface breakout module 1 port 49 map 25g-4x` followed by `rollback running-config checkpoint pre-breakout` (or re-apply the saved parent `Ethernet1/49` stanza) and verify `show interface status`.' }
    ],
    cliConfigs: [
      {
        title: 'Dynamic 4x25G Breakout Configuration on Nexus 93180YC-FX3 (Simulated evidence)',
        label: 'Dynamic 4x25G Breakout Configuration on Nexus 93180YC-FX3 (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
checkpoint pre-breakout-p49
configure terminal
 interface breakout module 1 port 49 map 25g-4x
 ! Verify newly created sub-interfaces Eth1/49/1..4:
 interface ethernet 1/49/1-4
  description BREAKOUT-25G-SERVER-UPLINKS
  switchport
  switchport mode trunk
  fec rs-fec
  no shutdown
 end
show interface breakout`
      },
      {
        title: '400G-DR4 to 4x100G Breakout & Lane Status Check on 9332D-GX2B (Simulated evidence)',
        label: '400G-DR4 to 4x100G Breakout & Lane Status Check on 9332D-GX2B (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
configure terminal
 interface breakout module 1 port 1 map 100g-4x
 interface ethernet 1/1/1-4
  no switchport
  mtu 9216
  no shutdown
 end
show interface ethernet 1/1/1-4 status
show interface ethernet 1/1/1 transceiver details | include Lane|Tx|Rx`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface breakout` confirms port `1/49` mapped to `25g-4x` (or `1/1` mapped to `100g-4x`), creating independent `Ethernet1/49/1..4` ports (`connected` at `25G`/`100G`) while parent `Ethernet1/49` is cleanly replaced.',
    comparisonTable: {
      title: 'NX-OS Breakout Modes, Compatible Optics & Physical Lane Constraints',
      headers: ['Breakout Map CLI', 'Parent Optic / Cage', 'Resulting NX-OS Ports', 'Compatible Media Examples', 'Incompatible Optics (Cannot Breakout)'],
      rows: [
        ['`map 10g-4x`', '`40G QSFP+` / `100G QSFP28`', '`Eth1/P/1..4` (`10G`)', '`QSFP-40G-SR4`, `QSFP-H40G-AOC*`, `4x10G` DAC', '`QSFP-40G-LR4` / `CSR4` WDM (unless specific PSM4)'],
        ['`map 25g-4x`', '`100G QSFP28`', '`Eth1/P/1..4` (`25G`)', '`QSFP-100G-SR4-S`, `PSM4`, `QSFP-4X25G-AOC/DAC`', '`QSFP-100G-LR4-S`, `CWDM4`, `FR-S`, `DR-S`'],
        ['`map 100g-4x`', '`400G QSFP-DD`', '`Eth1/P/1..4` (`100G`)', '`QDD-400G-DR4-S`, `QDD-400G-SR4.2` / `4x100G` AOC', '`QDD-400G-FR4-S`, `QDD-400G-LR4-S`'],
        ['`map 50g-8x`', '`400G QSFP-DD`', '`Eth1/P/1..8` (`50G`)', '`QDD-400G-SR8` (MPO-16/24) / `8x50G` DAC/AOC', '`400G-FR4` / `DR4` (only 4 optical lanes)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Executing `interface breakout module 1 port 49 map 25g-4x` throws an error or fails to bring up `Ethernet1/49/1..4` alongside neighboring port `1/50`',
        causes: [
          'Hardware platform enforces a **port-group speed rule** or **buddy-port restriction** where breaking out port `49` shares SerDes clock lanes with an adjacent port.',
          'Old running config remained on `Ethernet1/49` or an unsupported WDM optic (`QSFP-100G-LR4-S`) is inserted.'
        ],
        resolution: [
          'Run `show interface breakout` and consult the exact Nexus 9000 Release Notes breakout table for your SKU (`FX3` vs `GX2B`).',
          'Default the parent/buddy port configuration if required, confirm a parallel optic (`SR4`/`PSM4`/`DR4`) is installed, and re-apply `interface breakout`.'
        ]
      },
      {
        symptom: 'Only `Ethernet1/49/1` and `/3` come up on a `25g-4x` harness while `/2` and `/4` stay `notconnect` despite valid server link config',
        causes: [
          'The MPO-to-4xLC breakout harness was wired with a `Type-A` instead of `Type-B` pinout, or individual LC tails (`Tx`/`Rx`) on legs 2 and 4 were not polarity-flipped.',
          'The server NIC port expects `fec rs-fec` (`CL108`) while a breakout leg defaulted differently or sits in `err-disabled`.'
        ],
        resolution: [
          'Check `show interface ethernet 1/49/1-4 transceiver details` to inspect per-lane `Rx Power` (`-40 dBm` indicates LC Tx/Rx pair swap on that tail).',
          'Flip the LC duplex clip polarity on tails `2` and `4` (or replace with a verified Cisco-qualified `MPO-12 to 4xLC` breakout harness) and confirm `fec rs-fec` matches both ends.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: Designing & Verifying a 100G-to-4x25G and 400G-to-4x100G Breakout Plan',
      objectives: [
        'Configure `interface breakout` sub-interfaces in NX-OS and validate `show interface breakout` output',
        'Verify which Cisco optics support `25g-4x` / `100g-4x` breakout vs WDM optics that forbid breakout'
      ],
      steps: [
        'Take an atomic `checkpoint pre-breakout` before modifying port `1/49`.',
        'Apply `interface breakout module 1 port 49 map 25g-4x` and assign `Ethernet1/49/1-4` to separate server ports with `fec rs-fec`.',
        'Document why replacing `QSFP-100G-SR4-S` with `QSFP-100G-LR4-S` breaks `25g-4x` breakout, and justify `QDD-400G-DR4-S` for `4x 100G-DR` leaf fan-out.'
      ]
    },
    interviewQA: [
      { q: 'Why can `QDD-400G-DR4-S` break out cleanly into four `100G-DR` links (`map 100g-4x`), whereas `QDD-400G-FR4-S` cannot?', a: 'B1-B2: `400G-DR4` uses four separate physical fiber pairs over MPO-12, whereas `400G-FR4` combines four wavelengths onto a single duplex LC fiber pair. Senior Detail: `QDD-400G-DR4` operates 4 parallel `100G PAM4` lanes at `1310 nm` over 8 OS2 fibers (`MPO-12`), matching four independent single-lambda `100GBASE-DR` (`QSFP-100G-DR-S`) transceivers via an MPO-to-4xLC SMF harness. `400G-FR4` uses internal CWDM multiplexing onto one LC pair and cannot fan out to discrete `100G-FR` ports.', difficulty: 'Principal' },
      { q: 'What happens to the existing configuration on `Ethernet1/49` when you execute `interface breakout module 1 port 49 map 25g-4x` on NX-OS?', a: 'B1-B2: The parent `Ethernet1/49` interface disappears and is replaced by four new sub-interfaces `Ethernet1/49/1` through `Ethernet1/49/4`. Senior Detail: NX-OS removes the parent `100G` logical interface from the active interface table and creates four independent `25G` interfaces (`Eth1/49/1..4`) with default config—so any IP address, `channel-group`, or trunk config on `Eth1/49` is wiped unless backed up via `checkpoint` before the change.', difficulty: 'Senior' },
      { q: 'What is a "buddy-port" or "port-group" constraint during NX-OS `interface breakout` planning?', a: 'B1-B2: Breaking out one port on certain Nexus models can force neighboring ports to share the same speed or become disabled. Senior Detail: Switch ASICs group SerDes lanes into shared quad/octal PLL clock blocks. On select Nexus 9300/9500 line cards, changing one port’s SerDes clock or borrowing extra lanes (`8x` breakout or `400G` modes) requires matching speeds across the 4-port quad or disables the paired adjacent cage—making Cisco Release Note port-matrix verification mandatory.', difficulty: 'Principal' },
      { q: 'If one leg (`Eth1/49/2`) of a `4x25G` breakout harness stays down while the other three are up, how do you isolate whether it is the LC tail or the switch ASIC lane?', a: 'B1-B2: Check DOM `Rx Power` per lane and swap the suspected LC tail with a known-good tail or spare server port. Senior Detail: `show interface ethernet 1/49/2 transceiver details` exposes Lane 1/2 optical Tx/Rx power independently. If `Rx Power` reads `-40 dBm` on leg 2, check LC A-B clip polarity or swap leg 2 onto a spare `25G` port; if Tx power itself is dead or missing only on leg 2, the `QSFP28` module’s optical lane 2 has failed and the entire `QSFP28` must be swapped.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.n9kIntf104 },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });

  // =========================================================================
  // 9. nx5d2a-opt-l1-troubleshooting
  // =========================================================================
  addTopic(cisco, CAT, SUB_OPT, {
    id: 'nx5d2a-opt-l1-troubleshooting',
    title: 'Physical-Layer Troubleshooting (Why `link up` != Healthy L1: CRC, PCS, Dirty Ferrule & Unsupported Optics)',
    level: 'Principal',
    studyTime: '3 hrs',
    reviewDate: '2026-12-21',
    designBrief: 'Build a systematic Nexus 9000 Layer 1 triage runbook proving why `up/up` does not guarantee a healthy link—isolating CRC/Stomped-CRC/PCS errors, unidirectional fiber loss, ferrule contamination, FEC/speed mismatches, and unsupported-transceiver err-disable states.',
    tags: ['L1 Troubleshooting', 'CRC', 'Stomped-CRC', 'PCS Errors', 'Ferrule Cleaning', 'Unsupported Transceiver', 'NX-OS'],
    overview: 'One of the most dangerous traps in data center operations is assuming **`connected` (`up/up`) equals a healthy Layer 1 link**. On Cisco Nexus 9000 cut-through switches, a dirty LC ferrule, bent OM4 patch cord, marginal `25G` optical budget, or half-seated `QSFP28` can hold `up/up` status while corrupting 1 in 10,000 frames—causing TCP throughput collapse, BGP keepalive jitter, and **Stomped-CRC** propagation downstream. Conversely, a link with pristine `-2.5 dBm` light can remain `down` (`notconnect` or `err-disabled`) due to unidirectional Rx break, `RS-FEC` mismatch, speed/breakout mismatch, or unapproved third-party transceiver EEPROM locks.',
    keyConcepts: [
      { term: 'Why Cut-Through Forwarding Amplifies L1 CRC & `Stomped-CRC` Diagnosis', detail: 'Because Nexus Cloud Scale ASICs forward frames in **cut-through** mode after reading only the destination MAC header, the switch cannot drop a corrupted frame whose Ethernet FCS fails at the end of the packet! Instead, the ingress port increments `InErrors`/`CRC` and **stomps** the outgoing FCS (`Stomped-CRC`) so the downstream peer drops it cleanly. Consequently, spotting `Stomped-CRC` on an egress port means **do not replace that port’s optic—trace upstream to the ingress port receiving the original raw `CRC` errors**!' },
      { term: 'Unidirectional Fiber Faults & Link-Down Detection', detail: 'If only the Tx fiber of Switch A breaks while Switch B -> A Rx stays lit, Switch A still receives `-2.5 dBm` light while Switch B drops to `-40 dBm` (`Loss of Signal`). Ethernet Remote Fault Indication (`RFI` / `Local Fault` / `Remote Fault` PCS ordered sets) should force both ends down cleanly; however, asymmetric media converters, misconfigured `link debounce`, or passive optical taps can mask unidirectional blackholes unless `BFD` / `UDLD` and DOM cross-checks are active.' },
      { term: 'Unsupported Transceiver Behavior & Contamination Physics', detail: 'Inserting an uncertified third-party optic on NX-OS triggers `xcvrUnsupported` / `err-disabled` unless `service unsupported-transceiver` is configured (caveat: Cisco TAC does not support PHY/DOM issues on third-party optics, and EEPROM calibration may misreport dBm). Meanwhile, **dust particles (`1–5 um`) or skin oil on a `9 um` SMF core** scatter light and scratch mating ferrules permanently if plugged in dry without scope inspection and IBC cleaning.' }
    ],
    architectureDetails: [
      { term: '6-Step Deterministic NX-OS Layer 1 Triage Workflow', title: '6-Step Deterministic NX-OS Layer 1 Triage Workflow', detail: '1) Check `show interface eth X/Y status` (`connected`, `notconnect`, `sfpAbsent`, `err-disabled` via `show interface status err-disabled`). 2) Check `show interface eth X/Y` for `Speed`, `FEC Mode`, and `Link Flaps`. 3) Inspect `show interface eth X/Y counters errors` (`FCS-Err`, `Rcv-Err`, `Stomped-CRC`, `Align-Err`) and `counters fec` (`Uncorrected Blocks`). 4) Inspect `show interface eth X/Y transceiver details` (`Tx`, `Rx`, `Bias`, `Temp`, `-40 dBm`). 5) Correlate `Peer Tx - Local Rx` span loss and check `show logging logfile`. 6) Clean endfaces with one-click cleaner + video scope before swapping hardware.' },
      { term: 'Link Debounce Timers & Micro-Flap Dampening', title: 'Link Debounce Timers & Micro-Flap Dampening', detail: 'NX-OS supports `link debounce time <ms>` (and `carrier-delay` concepts) to filter millisecond optical glitches, plus `errdisable detect cause link-flap` when a bad cable flaps repeatedly. Never mask a dirty fiber or marginal `1.9 dB` `25G-SR` span by cranking `link debounce` up to 5000 ms—that hides failing hardware while starving LACP/BFD convergence.' },
      { term: 'Precondition & Risk Warning', title: 'Precondition & Risk Warning', detail: 'Precondition & risk: Never wipe fiber connectors on clothing, blow air with your mouth, or mate an uninspected patch cord into a clean Nexus transceiver port—microscopic dust crushed between ceramic ferrules permanently pits the glass endface, ruining both cord and expensive `QSFP-DD`/`QSFP28` optic. Likewise, avoid enabling `service unsupported-transceiver` in production without formal architectural sign-off and lab qualification, as unverified optics lack Cisco TAC support and reliable DOM/thermal clamping.' },
      { term: 'Deterministic Rollback Strategy', title: 'Deterministic Rollback Strategy', detail: 'Deterministic rollback: Isolate any suspect port-channel member (`shutdown` on the noisy leg) before cleaning ferrules or swapping optics so LACP/vPC immediately shifts flows onto healthy members without micro-drops. After cleaning and replacing the patch cord or transceiver, run `clear counters interface eth X/Y`, soak for 10–15 minutes under traffic while verifying zero `CRC`, `Stomped-CRC`, and `FEC Uncorrected` increments, and revert to the previous validated optic if errors persist.' }
    ],
    cliConfigs: [
      {
        title: 'NX-OS Complete Layer 1 Triage Command Bundle (Simulated evidence)',
        label: 'NX-OS Complete Layer 1 Triage Command Bundle (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface ethernet 1/49 status
show interface status err-disabled
show interface ethernet 1/49 | include Ethernet|rate|FEC|reset|flapped
show interface ethernet 1/49 counters errors
show interface ethernet 1/49 counters fec
show interface ethernet 1/49 transceiver details
show logging logfile | last 50 | include ETHPORT|XCVR|FEC|LINK|ERR_DISABLE`
      },
      {
        title: 'Isolating Stomped-CRC Upstream Source & Recovering Err-Disabled Port (Simulated evidence)',
        label: 'Isolating Stomped-CRC Upstream Source & Recovering Err-Disabled Port (Simulated evidence)',
        platform: PLATFORM_SIM,
        code: `! # (Simulated evidence) Device tested: 0
show interface counters errors | exclude " 0 +0 +0 +0"
! Note: Ingress port with FCS-Err/Rcv-Err is the true L1 fault; egress Stomped-CRC is only the messenger!
configure terminal
 interface ethernet 1/12
  shutdown
  ! Replace/clean suspect optic or cord before re-enabling
  no shutdown
 end`
      }
    ],
    expected: 'Simulated evidence (Device tested: 0): `show interface counters errors` isolates which ingress port generates raw `FCS-Err`/`CRC` vs downstream `Stomped-CRC`, `show interface status err-disabled` reveals transceiver/link-flap lockouts, and post-remediation counters remain at `0` across a 15-minute traffic soak.',
    comparisonTable: {
      title: 'Nexus 9000 Layer 1 Symptom-to-Root-Cause Diagnostic Table',
      headers: ['CLI / DOM Symptom', 'Primary Root Cause', 'Verification Command', 'Correct Remediation'],
      rows: [
        ['`up/up` + rising `FCS-Err` & `FEC Uncorr`', 'Dirty ferrule, macro-bend, or marginal dB budget', '`counters errors`, `counters fec`, `transceiver details`', 'Clean ferrules, replace cord/optic, verify budget'],
        ['`up/up` + rising `Stomped-CRC` on egress', 'Corrupted frame forwarded cut-through from another ingress port', '`show interface counters errors` across all ports', 'Fix upstream ingress port showing raw `FCS-Err`'],
        ['`notconnect` + healthy `-3 dBm` Rx on both ends', '`RS-FEC` / `FC-FEC` / `off` or `speed` mismatch', '`show interface eth X/Y` (`FEC Mode`, `Speed`)', 'Align exact `fec` mode and `speed` on both ends'],
        ['`notconnect` + `-40 dBm` Rx on 1 end only', 'Unidirectional broken fiber or unseated LC leg', '`transceiver details` on both A and B switches', 'Inspect/re-seat/replace single broken fiber strand'],
        ['`err-disabled` (`xcvrUnsupported`)', 'Uncertified 3rd-party EEPROM or incompatible SKU', '`show interface status err-disabled`, `show logging`', 'Install Cisco-qualified PID (or approved lab policy)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Downstream servers report TCP retransmissions and `Stomped-CRC` increments on Nexus server-facing port `Eth1/10`, while `Eth1/10` DOM Tx/Rx looks spotless',
        causes: [
          'Because Cloud Scale ASICs forward in cut-through mode, `Eth1/10` is merely transmitting a frame that arrived already corrupted on an upstream spine/uplink port (e.g., `Eth1/49`) and marking its FCS as `Stomped-CRC`.',
          'Replacing the server cable or `Eth1/10` optic wastes time while the damaged upstream uplink keeps corrupting packets.'
        ],
        resolution: [
          'Run `show interface counters errors` switch-wide to locate the ingress port (`Eth1/49`) incrementing raw `FCS-Err` / `Rcv-Err` / `FEC Uncorrected`.',
          'Drain `Eth1/49`, clean/inspect its MPO/LC ferrules and swap the degraded fiber/optic, then clear counters and confirm both `Eth1/49` `FCS-Err` and `Eth1/10` `Stomped-CRC` stop incrementing.'
        ]
      },
      {
        symptom: 'Newly installed port `Eth1/20` enters `err-disabled` (`Transceiver validation failed` / `Unsupported transceiver`) immediately upon inserting a spare optic',
        causes: [
          'A non-Cisco third-party coded optic or an incompatible form factor/SKU for that Nexus hardware revision was inserted.',
          'NX-OS `ethpm` blocked port bring-up because EEPROM vendor security check failed.'
        ],
        resolution: [
          'Verify `show interface ethernet 1/20 transceiver` and `show logging logfile | include XCVR|Unsupported` against the Cisco Nexus 9000 Transceiver Matrix.',
          'Replace with a verified Cisco PID (e.g., `SFP-25G-SR-S`) and bounce `shutdown` / `no shutdown`; only consider `service unsupported-transceiver` under approved exception policies acknowledging TAC/DOM caveats.'
        ]
      }
    ],
    labExercise: {
      title: 'Lab: End-to-End L1 Fault Isolation (Stomped-CRC, FEC Mismatch & Dirty Ferrule)',
      objectives: [
        'Trace a `Stomped-CRC` counter on an egress Nexus port back to the true ingress optical fault',
        'Execute the 6-step NX-OS physical-layer triage checklist across `status`, `errors`, `fec`, and `transceiver details`'
      ],
      steps: [
        'Run `show interface counters errors` switch-wide on NX-OS and separate ports incrementing raw `FCS-Err` from ports incrementing `Stomped-CRC`.',
        'Inspect `show interface ethernet 1/49 transceiver details` and `counters fec` to verify whether optical attenuation (`Rx Power`) or `FEC Uncorrected` correlates with the ingress `FCS-Err`.',
        'Document the safe port-channel isolation, ferrule cleaning/inspection, counter-clear, and 15-minute verification soak procedure.'
      ]
    },
    interviewQA: [
      { q: 'Why does `Stomped-CRC` appear on a Nexus switch port, and why should you NOT immediately replace the optic on that port?', a: 'B1-B2: `Stomped-CRC` means the switch received an already corrupted frame on another port and intentionally invalidated its checksum before forwarding it out. Senior Detail: Nexus Cloud Scale ASICs operate in cut-through mode, starting egress transmission before the ingress frame’s trailing 4-byte FCS arrives. When the ingress MAC detects a bad FCS at the end of the frame, it "stomps" (corrupts) the egress FCS so the downstream host discards it cleanly. Therefore, the real L1 fault sits on whichever ingress port is incrementing raw `FCS-Err`/`Rcv-Err`—not the egress port showing `Stomped-CRC`.', difficulty: 'Principal' },
      { q: 'Why is plugging an uncleaned fiber patch cord straight out of a plastic bag into a Nexus `QSFP28` optic dangerous?', a: 'B1-B2: Factory dust or oils on the endface scatter laser light and can permanently scratch the transceiver glass when pushed together. Senior Detail: On `9 um` single-mode cores and `50 um` multimode arrays, a `2–5 um` dust particle blocks significant optical power (`1–5 dB` loss) and generates reflections. Worse, mating contaminated ceramic ferrules under spring tension grinds grit into the transceiver’s internal ferrule, permanently ruining an expensive `QSFP-DD`/`QSFP28` module.', difficulty: 'Senior' },
      { q: 'How can a link stay `connected` (`up/up`) in `show interface status` while dropping 5% of application traffic?', a: 'B1-B2: Ethernet link-up only requires physical signal synchronization, so bit errors from dirty fiber or marginal optical power still leave the port `up/up` while corrupting frames. Senior Detail: If optical `Rx Power` hovers right on the receiver sensitivity cliff or suffers micro-bends, PCS sync holds intermittently while `FEC Uncorrected Blocks` and `FCS-Err` climb. Because Ethernet has no built-in L1 quality-drop threshold unless configured via `link-flap`/monitoring, the port stays `up/up` and silently degrades TCP.', difficulty: 'Senior' },
      { q: 'What are the engineering risks of blindly enabling `service unsupported-transceiver` across production Nexus leaf switches?', a: 'B1-B2: It removes Cisco TAC physical-layer support and can expose the switch to inaccurate DOM alarms or thermal issues. Senior Detail: While `service unsupported-transceiver` bypasses NX-OS vendor EEPROM checks on certain platforms, unverified optics may miscalibrate `Tx Bias`/`Rx Power` DOM pages, draw excess current, fail to meet `100G/400G` PAM4 eye masks at temperature, and prompt Cisco TAC to require swapping to Cisco-qualified optics before troubleshooting link instability.', difficulty: 'Senior' }
    ],
    references: [
      { label: 'Cisco Nexus 9000 NX-OS Interfaces Configuration Guide 10.4(x)', url: REFS.n9kIntf104 },
      { label: 'Cisco 100GBASE QSFP-100G Modules Data Sheet', url: REFS.qsfp100gDs },
      { label: 'Cisco Nexus 9000 Series Installation & Configuration Guides', url: REFS.n9kGuides }
    ]
  });
})();
