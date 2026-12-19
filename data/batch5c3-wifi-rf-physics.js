/**
 * Batch 5C.3 Enterprise Wireless & RF Engineering Masterclass — Module 1 (16 Topics):
 * - Subcategory: wifi-rf-physics-planning (RF Physics, Link Budgets, Capacity & EU Regulatory)
 * Topics:
 *   1. wifi-rf-db-dbm-mw-math
 *   2. wifi-rf-rssi-snr-noisefloor
 *   3. wifi-rf-fspl-link-budget
 *   4. wifi-rf-indoor-attenuation-fresnel
 *   5. wifi-rf-antennas-polarization-downtilt
 *   6. wifi-rf-mimo-mumimo-streams-bf
 *   7. wifi-rf-ofdma-ru-mcs-gi
 *   8. wifi-rf-phy-vs-app-airtime
 *   9. wifi-rf-cci-aci-hidden-nearfar
 *  10. wifi-rf-cell-overlap-sticky-asymmetry
 *  11. wifi-rf-min-basic-data-rates
 *  12. wifi-rf-dfs-tpc-channel-reuse
 *  13. wifi-rf-channel-widths-20-320mhz
 *  14. wifi-rf-eu-etsi-regulatory-6ghz
 *  15. wifi-rf-spectrum-nonwifi-interference
 *  16. wifi-rf-calculation-assumptions-limits
 *
 * Governance notes:
 * - All CLI/Python outputs are marked Simulated / Device tested: 0.
 * - Lab IPs use RFC 5737 / RFC 1918 synthetic ranges only.
 * - RF thresholds (RSSI/SNR/noise/width) are stated with explicit assumptions and caveats, never as universal guarantees.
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
    id: 'enterprise-wireless-rf-masterclass',
    name: 'Enterprise Wireless & RF Engineering (Wi-Fi 6E/7 & Catalyst 9800)',
    icon: '📶',
    summary: 'Principal-level enterprise wireless engineering: RF physics, IEEE 802.11a–be, Catalyst 9800 operations, packet analysis, industrial/warehouse Wi-Fi, Cisco-to-Aruba 2,000-AP migration, and interview defense.'
  };

  const SUB_RF = {
    id: 'wifi-rf-physics-planning',
    name: 'RF Physics, Link Budgets, Capacity & EU Regulatory',
    summary: 'dB/dBm, FSPL, Fresnel, antennas, MIMO/OFDMA/MCS, airtime, interference, DFS/TPC, 20–320 MHz, and ETSI EN 300 328 / 301 893 / 303 687.'
  };

  const REFS = {
    ciscoRrmWp: 'https://www.cisco.com/c/en/us/td/docs/wireless/technology/rrm/white_paper/rrm_wp.html',
    cisco9800Rrm1715: 'https://www.cisco.com/c/en/us/td/docs/controller/catalyst9800/17-15/config-guide/b_c9800_17_15_cg/radio_resource_management.html',
    ciscoWifi7Mig: 'https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/223061-migrate-to-wi-fi-7-and-6ghz.html',
    etsi300328: 'https://www.etsi.org/deliver/etsi_en/300300_300399/300328/',
    etsi301893: 'https://www.etsi.org/deliver/etsi_en/301800_301899/301893/',
    etsi303687: 'https://www.etsi.org/deliver/etsi_en/303600_303699/303687/',
    ceptEcc: 'https://docdb.cept.org/',
    ieee80211: 'https://standards.ieee.org/ieee/802.11/',
    ieee80211wg: 'https://www.ieee802.org/11/',
    rfc5737: 'https://www.rfc-editor.org/rfc/rfc5737'
  };

  // =========================================================================
  // 1. dB vs dBm vs mW, Rule of 3s & 10s, EIRP
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-db-dbm-mw-math',
    title: 'RF Power Math: dB vs dBm vs mW, Rule of 3s & 10s, and EIRP Compliance',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master logarithmic RF power arithmetic so you can convert between mW and dBm mentally, calculate antenna-adjusted EIRP accurately, and prevent illegal transmitter overrides across 2.4/5/6 GHz regulatory domains.',
    tags: ['RF Math', 'dB', 'dBm', 'mW', 'EIRP', 'Rule of 3s', 'Rule of 10s'],
    overview: 'RF engineering operates across **10+ orders of magnitude**—from a `100 mW` (`20 dBm`) AP transmitter down to a `0.0000000001 mW` (`-100 dBm`) receiver noise floor. Logarithmic notation compresses multiplication and division into simple addition and subtraction. **dBm** is an *absolute* power referenced to `1 milliwatt` (`P(dBm) = 10 × log10(P_mW)`), whereas **dB** is a *relative* ratio of gain or loss (never mix `dBm + dBm` directly!).',
    keyConcepts: [
      { term: 'dBm (Absolute) vs dB (Relative) vs dBi/dBd (Antenna Gain)', detail: '`0 dBm = 1 mW`. Adding a `+6 dB` amplifier to a `14 dBm` (`25 mW`) radio yields `20 dBm` (`100 mW`). You can add `dBm + dB = dBm` or subtract `dBm - dBm = dB` (SNR/path loss), never add `dBm + dBm` to sum power. Antenna gain is quoted in `dBi` (vs isotropic radiator) or `dBd` (vs half-wave dipole), where `0 dBd ≈ 2.15 dBi`.' },
      { term: 'Rule of 3s and Rule of 10s (Mental Approximation)', detail: '`+3 dB ≈ ×2 mW`, `-3 dB ≈ ÷2 mW`, `+10 dB = ×10 mW`, `-10 dB = ÷10 mW`. Chaining works: `14 dBm` = `10 dBm (10 mW) + 3 dB (×2) + 3 dB (×2) - 2 dB` ≈ `25 mW` (exact: `25.12 mW`). Note: `+3 dB` is actually `10^0.3 = 1.995`, slightly under 2×, so chained errors accumulate slightly (~0.02 dB per step).' },
      { term: 'EIRP (Equivalent Isotropically Radiated Power)', detail: '`EIRP (dBm) = Radio_Tx (dBm) - Cable_and_Connector_Loss (dB) + Antenna_Gain (dBi)`. Regulators (ETSI, FCC) cap EIRP, not just radio output power. Replacing a `3 dBi` omni with a `13 dBi` directional patch without reducing radio Tx power adds `+10 dB` (10× radiated power) and can breach regulatory limits.' }
    ],
    architectureDetails: [
      'Non-linear doubling mistake in enterprise designs: Doubling two AP radios from `14 dBm` (`25 mW`) to `17 dBm` (`50 mW`) does NOT double cell radius; in free space (`20 × log10(d)`), `+6 dB` is required to double distance, so `+3 dB` increases free-space range by only ~41% (`10^(3/20) = 1.41`).',
      'Summing uncorrelated RF signals: Two equal `10 dBm` (`10 mW`) interferers yield `20 mW = 13 dBm` (NOT `20 dBm`!). You always convert back to linear `mW`, sum, then reconvert via `10 × log10()`.',
      'Precondition & Risk Warning: Before swapping external antennas or entering custom `antenna-gain` values on a Catalyst 9800 RF profile or AP interface, verify physical cable/connector loss and country-code EIRP ceilings. Over-declaring cable loss or under-declaring antenna gain can produce illegal EIRP emissions under ETSI EN 300 328 / 301 893 / 303 687.',
      'Deterministic Rollback: Record original `tx-power` level, `antenna-gain` setting, and regulatory country code from `show ap config general` prior to editing; revert immediately via `no ap dot11 5ghz txpower` / restoring the baseline RF tag if EIRP or DFS compliance warnings appear.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect AP Radio Tx Power, EIRP & Gain (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Verify per-AP effective Tx power, antenna gain, and regulatory power cap
show ap name AP-EU-LAB-01 config general | include Regulatory|Country|Gain
show ap dot11 5ghz summary
show ap name AP-EU-LAB-01 dot11 5ghz radio

! Inspect RF profile max/min EIRP clamping (example: 5 GHz high-density indoor)
show wireless profile rf detailed RF-5G-OFFICE-EU

! Configure external antenna gain explicitly (1/2 dBi units on some platforms; verify CLI help!)
ap name AP-EU-LAB-01 dot11 5ghz antenna ext-ant-gain 16   ! = 8.0 dBi on AP models using 0.5 dBi units`
      },
      {
        title: 'Offline RF Arithmetic Verification Helper — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Standard Library math) (Simulated)',
        code: `import math

def mw_to_dbm(mw: float) -> float:
    return 10.0 * math.log10(mw)

def dbm_to_mw(dbm: float) -> float:
    return 10.0 ** (dbm / 10.0)

def eirp_dbm(tx_dbm: float, loss_db: float, gain_dbi: float) -> float:
    return tx_dbm - loss_db + gain_dbi

# Example: AP radio 17 dBm (50 mW), 2 dB coax+connector loss, 8 dBi patch
print(f"50 mW -> {mw_to_dbm(50):.2f} dBm")
print(f"EIRP  -> {eirp_dbm(17.0, 2.0, 8.0):.2f} dBm ({dbm_to_mw(23.0):.1f} mW)")
# Sum two equal 10 dBm uncorrelated interferers in linear mW
total_mw = dbm_to_mw(10.0) + dbm_to_mw(10.0)
print(f"10 dBm + 10 dBm = {total_mw:.1f} mW -> {mw_to_dbm(total_mw):.2f} dBm")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. CLI inspection displays AP effective Tx power clamped below the regulatory country ceiling (e.g., 23 dBm EIRP on EU 5 GHz UNII-1); Python snippet outputs `50 mW -> 16.99 dBm`, `EIRP -> 23.00 dBm (199.5 mW)`, and `10 dBm + 10 dBm = 20.0 mW -> 13.01 dBm`.',
    comparisonTable: {
      title: 'Quick-Reference dBm ↔ mW Conversion Table (Exact vs Rule of 3s/10s)',
      headers: ['Power (dBm)', 'Exact Power (mW)', 'Mental Rule Derivation', 'Typical Enterprise Context'],
      rows: [
        ['`0 dBm`', '`1.00 mW`', 'Reference baseline', 'Very low power sensor / lab test'],
        ['`3 dBm`', '`2.00 mW`', '`0 + 3` (`×2`)', 'Ultra-dense IoT / minimum step'],
        ['`10 dBm`', '`10.00 mW`', 'Reference decade', 'Typical indoor smartphone floor / high-density AP'],
        ['`13 dBm`', '`19.95 mW`', '`10 + 3` (`×2`)', 'Common balanced 2.4/5 GHz indoor AP EIRP'],
        ['`14 dBm`', '`25.12 mW`', '`20 - 6` (`÷4`)', 'ETSI 6 GHz VLP / SRD 5.8 GHz cap'],
        ['`17 dBm`', '`50.12 mW`', '`20 - 3` (`÷2`)', 'Typical mid-power 5 GHz AP / strong laptop'],
        ['`20 dBm`', '`100.00 mW`', '`10 + 10` (`×10`)', 'ETSI EN 300 328 2.4 GHz max EIRP'],
        ['`23 dBm`', '`199.53 mW`', '`20 + 3` (`×2`)', 'ETSI 5 GHz UNII-1/2A & 6 GHz LPI max EIRP'],
        ['`30 dBm`', '`1000.00 mW`', '`0 + 30` (`×1000`)', 'ETSI 5 GHz UNII-2C (5470–5725) w/ TPC max EIRP']
      ]
    },
    troubleshooting: [
      {
        symptom: 'AP refuses to transmit above Tx Power level 4 (~11 dBm) after swapping from omni dipoles to 13 dBi warehouse patch antennas',
        causes: ['Catalyst 9800 regulatory engine clamped conducted radio power so `Tx + 13 dBi` stays at or below the domain EIRP cap (e.g., 23 dBm in UNII-1).', 'External antenna gain entered incorrectly (e.g., doubled because CLI expects `0.5 dBi` increments on specific AP models).'],
        resolution: ['Verify actual antenna gain sheet in `dBi` and documented coax/jumper attenuation in `dB`.', 'Confirm unit scale in IOS-XE CLI help (`?`) and verify effective EIRP matches regulatory domain limits before raising power.']
      },
      {
        symptom: 'Junior engineer predicts `+3 dB` Tx increase will double coverage radius in a warehouse aisle',
        causes: ['Conflated linear power doubling (`+3 dB = ×2 mW`) with inverse-square distance attenuation (`+6 dB = ×2 distance` in free space; even more indoors where path-loss exponent `n > 2`).'],
        resolution: ['Recalculate using FSPL/log-distance model (`10 × n × log10(d)`): in typical indoor clutter (`n = 3`), doubling distance demands ~`+9 dB` extra link margin, not `+3 dB`.']
      }
    ],
    interviewQA: [
      { q: 'What is the difference between dB and dBm, and can you add two 20 dBm AP radios together to get 40 dBm?', a: 'B1-B2: dBm is an absolute power referenced to 1 mW, while dB is a relative ratio. No—two 20 dBm transmitters do NOT equal 40 dBm. Senior Detail: Convert to linear milliwatts first: `20 dBm = 100 mW`. Two uncorrelated 100 mW sources sum to `200 mW`, which converts back to `23 dBm` (+3 dB), whereas 40 dBm equals `10,000 mW` (10 Watts!).', difficulty: 'Senior' },
      { q: 'Without a calculator, convert 26 dBm to milliwatts using the Rule of 3s and 10s.', a: 'B1-B2: Break 26 into tens and threes: `26 = 10 + 10 + 3 + 3`. Senior Detail: `0 dBm (1 mW) -> +10 (10 mW) -> +10 (100 mW) -> +3 (200 mW) -> +3 (~400 mW)`. Exact value is `10^2.6 = 398.1 mW` (under 0.5% error).', difficulty: 'Senior' },
      { q: 'Why does adding a 9 dBi patch antenna with 3 dB of LMR-400 cable loss change both range AND regulatory compliance?', a: 'B1-B2: Net gain is `9 - 3 = +6 dB`, boosting radiated signal in the main lobe. Senior Detail: `EIRP = Tx - 3 + 9 = Tx + 6 dB`. The AP must back off conducted Tx power if `Tx + 6` exceeds the ETSI/FCC EIRP limit. Crucially, the antenna gain is passive and reciprocal—it improves both transmit EIRP *and* receive gain for distant weak clients (unless limited by the regulatory Tx backoff).', difficulty: 'Principal' },
      { q: 'Why is `dBd` sometimes confusing in legacy RF datasheets?', a: 'B1-B2: `dBi` compares against a theoretical isotropic sphere, while `dBd` compares against a half-wave dipole. Senior Detail: A half-wave dipole already has `2.15 dBi` gain, so `dBi = dBd + 2.15`. Treating a `6 dBd` antenna as `6 dBi` understates EIRP by `2.15 dB` and risks non-compliant deployments.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Mental & Python EIRP Budget Audit Across 3 Antennas',
      objectives: ['Verify mental Rule of 3s/10s estimates within ±0.3 dB', 'Compute ETSI-compliant maximum conducted radio Tx power for external antennas'],
      steps: [
        'Without a calculator, convert `14 dBm`, `17 dBm`, `23 dBm`, and `27 dBm` to mW and verify against Python `10**(dbm/10)`.',
        'Calculate maximum legal radio Tx power for EU UNII-1 (`23 dBm` EIRP limit) given a `6 dBi` patch, `1.5 dB` jumper loss, and `0.5 dB` lightning arrestor loss.',
        'Compute the combined interference floor of three uncorrelated `-80 dBm` interferers in linear mW and convert back to dBm.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 },
      { label: 'ETSI EN 300 328 (2.4 GHz Wideband Systems)', url: REFS.etsi300328 },
      { label: 'ETSI EN 301 893 (5 GHz WAS/RLAN)', url: REFS.etsi301893 }
    ]
  });

  // =========================================================================
  // 2. RSSI vendor variance, noise floor, SNR, receiver sensitivity
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-rssi-snr-noisefloor',
    title: 'RSSI Vendor Variance, Thermal Noise Floor, SNR & Receiver Sensitivity',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Separate received signal strength (RSSI) from signal-to-noise ratio (SNR), account for IEEE 802.11 vendor-specific RSSI scales, and derive practical receiver sensitivity floors with explicit noise-figure assumptions.',
    tags: ['RSSI', 'SNR', 'Noise Floor', 'kTB', 'Receiver Sensitivity', 'SINR'],
    overview: 'Signal strength alone **never** predicts Wi-Fi quality: `-65 dBm` over a `-95 dBm` noise floor gives `30 dB SNR` (excellent), while `-65 dBm` over a `-78 dBm` noise floor gives only `13 dB SNR` (barely stable for low MCS rates!). Furthermore, IEEE 802.11 deliberately leaves **RSSI** as an uncalibrated vendor-defined integer (0–255), meaning enterprise tools normalize readings to `dBm` differently across chipset drivers.',
    keyConcepts: [
      { term: 'IEEE 802.11 RSSI Lack of Universal Calibration', detail: 'One vendor (e.g., older Atheros/Intel) may report RSSI `0–60`, Cisco historically `0–100`, and macOS/Ekahau map directly to `dBm` via chipset-specific tables (`±3 to ±6 dB` variance is normal between two client adapters standing side by side). Never compare raw client RSSI integers across vendors without referencing calibrated survey adapters.' },
      { term: 'Thermal Noise Floor (kTB) & Receiver Noise Figure', detail: 'At room temperature (`290 K`), thermal noise spectral density is **`-174 dBm/Hz`**. Integrated across a `20 MHz` channel: `-174 + 10×log10(20,000,000) ≈ -101 dBm`. Real silicon adds a `5–8 dB` receiver Noise Figure (NF), yielding a quiet practical floor around `-93 to -96 dBm` before external RF interference raises it.' },
      { term: 'SNR vs SINR & Receiver Sensitivity', detail: 'SNR = `Signal (dBm) - Noise (dBm)`. In dense enterprises, **SINR** (`Signal - (Noise + Co/Adjacent Interference)`) governs demodulation. Receiver sensitivity is the minimum `dBm` required to maintain a defined frame error rate (typically 10% PER for OFDM/HT/VHT/HE frames) at a given MCS—high QAM orders need steeper SINR margins.' }
    ],
    architectureDetails: [
      'Noise floor trap when widening channels: Each doubling of channel bandwidth raises integrated thermal noise by **`+3.01 dB`** (`-101 dBm` @ 20 MHz → `-98` @ 40 → `-95` @ 80 → `-92` @ 160 → `-89` @ 320 MHz) before accounting for local interference.',
      'Assumption caveat: Vendor rules of thumb such as "`-67 dBm` / `25 dB SNR` for voice" assume specific chipset NF, quiet noise floor (~`-92 dBm`), minimal multipath/CCI, and acceptable retry rates—they are **design targets**, NOT universal physical guarantees.',
      'Precondition & Risk Warning: Do not evaluate site health solely from a single laptop OS RSSI bar or AP-reported uplink RSSI; APs have different receive sensitivity and antenna diversity than handheld scanners or smartphones.',
      'Deterministic Rollback: When tuning AP Rx sensitivity thresholds (e.g., RX-SOP on Catalyst 9800 to shed distant clients), baseline client roam/disconnect counts first; revert via `no rx-sop threshold` inside the RF profile if sticky or edge IoT devices lose association.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect Client RSSI, SNR & AP Noise Floor (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Per-client uplink RSSI & SNR as measured by the AP receiver (NOT client downlink!)
show wireless client mac-address 0050.56ab.cdef detail | include RSSI|SNR|Data Rate|Spatial
show wireless client summary detail

! Per-radio channel noise floor and interference utilization reported by RRM/CleanAir
show ap name AP-EU-LAB-01 auto-rf dot11 5ghz | include Noise|Interference|Utilization|Channel`
      },
      {
        title: 'Verify Thermal Noise Floor vs Channel Width — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `import math

KTB_HZ = -174.0  # dBm/Hz at 290 K (ideal thermal noise)
NOISE_FIG_DB = 7.0  # illustrative Wi-Fi chipset noise figure (assumption)

for bw_mhz in [20, 40, 80, 160, 320]:
    ideal = KTB_HZ + 10.0 * math.log10(bw_mhz * 1e6)
    practical = ideal + NOISE_FIG_DB
    print(f"{bw_mhz:3d} MHz | Ideal kTB: {ideal:6.2f} dBm | +7 dB NF: {practical:6.2f} dBm")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show wireless client ... detail` reports AP-side uplink RSSI/SNR (example: `-64 dBm` RSSI, `28 dB` SNR implying ~`-92 dBm` noise floor). Python output confirms `-100.99 dBm` ideal / `-93.99 dBm` practical floor at 20 MHz, rising `+3.01 dB` per width doubling to `-88.95 dBm` ideal / `-81.95 dBm` practical at 320 MHz.',
    comparisonTable: {
      title: 'Illustrative Receiver Sensitivity & SNR Context (20 MHz, Assumptions Stated)',
      headers: ['Metric / Design Target', 'Illustrative Value Range*', 'Key Assumption / Limitation'],
      rows: [
        ['Thermal Noise Floor (20 MHz)', '`-101 dBm` (ideal) / `-92 to -95 dBm` (real)', '290 K, `5–8 dB` RX noise figure, zero external RF noise'],
        ['Basic Discovery / Lowest Rate (6 Mbps)', '`-82 dBm` min sensitivity (IEEE spec)', 'Real enterprise chipsets often achieve `-90 to -94 dBm`'],
        ['Voice / Latency-Sensitive Target', '`-65 to -67 dBm`, `≥25 dB` SNR', 'Design guideline for typical noisy office; verify with active VoIP test'],
        ['High-Order 1024-QAM (HE MCS 10–11)', '`-52 to -58 dBm`, `≥32–37 dB` SNR', 'Requires clean SINR, low EVM, and short/quiet multipath environment'],
        ['4096-QAM (EHT MCS 12–13, Wi-Fi 7)', '`-45 to -52 dBm`, `≥40–45 dB` SNR', 'Short range near AP; sensitive to phase noise and ACI']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Clients show `-62 dBm` strong signal bars yet experience severe packet drops and MCS downgrades to 6–12 Mbps',
        causes: ['Elevated noise floor (`-78 dBm` or worse from non-Wi-Fi interferer) compressing SNR to `~16 dB`.', 'High co-channel contention / hidden-node collisions lowering effective **SINR** without raising thermal noise meter.'],
        resolution: ['Inspect `show ap ... auto-rf` noise/interference metrics and run spectrum analyzer capture on the affected channel.', 'Evaluate SINR via active throughput + packet-retry capture (`dot11 retry`) rather than trusting RSSI bars.']
      },
      {
        symptom: 'Controller CLI shows client uplink `-63 dBm` while user laptop reports `-74 dBm`',
        causes: ['Asymmetric client vs AP Tx power (AP transmitting higher than client) or `±4–6 dB` vendor RSSI reporting offset + antenna diversity difference.'],
        resolution: ['Compare AP Tx power vs typical client Tx power (`11–15 dBm` handhelds) and validate downlink with a calibrated dual-NIC survey adapter.']
      }
    ],
    interviewQA: [
      { q: 'Why can two phones standing at the exact same desk show 6 dB different signal strength?', a: 'B1-B2: Different antennas and chipsets measure RSSI differently. Senior Detail: IEEE 802.11 does not mandate a calibrated dBm-to-RSSI mapping (`0–255` vendor scale). Differences in internal antenna gain, PCB placement, human body attenuation, and driver averaging formulas routinely cause `3–6 dB` variance.', difficulty: 'Senior' },
      { q: 'Calculate the theoretical thermal noise floor of a 20 MHz Wi-Fi channel and explain why real APs measure ~-92 dBm instead.', a: 'B1-B2: Thermal noise scales with bandwidth and temperature. Senior Detail: `kTB = -174 dBm/Hz + 10×log10(20×10^6 Hz) ≈ -101 dBm`. Real RF front-end LNAs, mixers, and ADC quantization add a `5–8 dB` Noise Figure plus ambient background RF emissions, putting practical quiet floors around `-92 to -95 dBm`.', difficulty: 'Principal' },
      { q: 'What is the difference between SNR and SINR in a crowded stadium or warehouse?', a: 'B1-B2: SNR compares signal to background noise; SINR includes interference from other devices too. Senior Detail: A stadium with zero microwave ovens can have `-92 dBm` quiet thermal noise (great SNR on paper) yet suffer terrible SINR due to adjacent-channel bleed and overlapping co-channel transmissions degrading demodulation EVM.', difficulty: 'Senior' },
      { q: 'Why is an AP-side `show wireless client detail` RSSI reading insufficient to certify VoWi-Fi coverage?', a: 'B1-B2: It only shows how well the AP hears the client, not how well the client hears the AP. Senior Detail: Bidirectional link symmetry isn’t guaranteed—if the AP uses higher Tx power or better receive sensitivity (`MRC`), the AP sees strong uplink while the phone may still struggle on downlink (or vice versa in asymmetric battery-saving smartphones).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Separate Noise-Limited vs Interference-Limited Cell Failures',
      objectives: ['Differentiate kTB thermal floor from real noise floor', 'Identify vendor RSSI drift during walk tests'],
      steps: [
        'Run the Python `kTB` script for 20/40/80/160/320 MHz and record the `+3 dB` step per doubling.',
        'Compare two client adapters (e.g., laptop vs phone) in the same room facing the AP and document observed dB variance.',
        'Create a decision matrix showing when `-65 dBm` yields `27 dB` SNR (usable for HE MCS 7–8) vs `14 dB` SNR (degraded).'
      ]
    },
    references: [
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp },
      { label: 'IEEE 802.11 Standard Portal', url: REFS.ieee80211 }
    ]
  });

  // =========================================================================
  // 3. FSPL, antenna gain, cable/connector loss, bidirectional AP<->client link budget
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-fspl-link-budget',
    title: 'Free-Space Path Loss (FSPL), Passive Losses & Bidirectional Link Budgets',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate exact FSPL across 2.4/5/6 GHz, subtract passive coax/connector/arrestor losses, and solve bidirectional AP↔client link budgets to catch uplink-starved designs before installation.',
    tags: ['FSPL', 'Link Budget', 'Bidirectional', 'Cable Loss', 'Fade Margin', '6 GHz'],
    overview: 'Every wireless link obeys the **conservation of dB**: received power equals `Tx Power - Tx Losses + Tx Antenna Gain - Path Loss + Rx Antenna Gain - Rx Losses`. In free space (`FSPL`), path loss grows with both **distance** and **frequency** (`+6 dB` per doubling of distance, and `+6.7 dB` jumping from `2.4 GHz` to `5.2 GHz`, plus another `+1.4 dB` moving to `6.1 GHz`). Crucially, Wi-Fi is **half-duplex bidirectional**—if the AP shouts at `23 dBm` while a barcode scanner replies at `11 dBm`, the link fails in the uplink direction first.',
    keyConcepts: [
      { term: 'FSPL Formula & Frequency Penalty', detail: 'Metric meters/MHz form: **`FSPL (dB) = 20×log10(d_m) + 20×log10(f_MHz) - 27.55`**. Kilometer/MHz form: `32.45 + 20×log10(d_km) + 20×log10(f_MHz)`. At `10 m`: `2400 MHz = 60.05 dB`, `5200 MHz = 66.77 dB` (`+6.7 dB`), `6100 MHz = 68.16 dB` (`+8.1 dB` vs 2.4 GHz).' },
      { term: 'Passive Chain Losses (Coax, Jumpers, Connectors, Arrestors)', detail: 'At 5 GHz, thin `RG-58` or `LMR-195` loses `~0.8–1.0 dB/m`, whereas `LMR-400` loses `~0.3 dB/m`. Add `~0.25–0.5 dB` per RF connector and `~0.5–1.0 dB` per lightning arrestor. Always keep RF jumpers short—put the AP close to the antenna (run Ethernet/PoE instead of coax!).' },
      { term: 'System Operating Margin (SOM / Fade Margin)', detail: '`SOM = Calculated_Rx (dBm) - Target_Rx_Sensitivity (dBm)`. Outdoor point-to-point links typically budget `15–20 dB` fade margin for rain/foliage/ducting; indoor warehouse designs add margin for forklifts, inventory changes, and human-body shadowing (`3–10 dB`).' }
    ],
    architectureDetails: [
      'Reciprocity nuance: In a fixed external-antenna system, AP antenna gain boosts **both** downlink Tx (`EIRP`) and uplink Rx (`collected energy`). However, when regulators cap AP `EIRP` (forcing Tx backoff), the AP still keeps its full high-gain **receive** advantage—helpful for hearing weak handhelds!',
      'Bidirectional imbalance math: Suppose AP `EIRP = 20 dBm`, client `Rx = 0 dBi`, client `Tx = 11 dBm`, AP `Rx gain = 4 dBi` (with no loss). Downlink sees `20 + 0 = 20 dBm` launch gain; uplink sees `11 + 4 = 15 dBm`—a **`5 dB` asymmetry**. Always design around the **weaker** (almost always uplink) direction.',
      'Precondition & Risk Warning: Never plug pure FSPL into an indoor warehouse or hospital bill-of-materials as if walls, racks, and ceilings were vacuum. Use FSPL strictly as the *baseline lower bound* before adding material attenuation and multipath fade margins.',
      'Deterministic Rollback: Document baseline link-budget spreadsheets (exact AP model, antenna SKU, jumper length, regulatory domain) prior to purchasing cabling; if actual installed RSSI falls >6 dB short, audit connector torque, water ingress, and pigtail loss before swapping AP radios.'
    ],
    cliConfigs: [
      {
        title: 'Bidirectional AP↔Client Link Budget Calculator — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `import math

def fspl_db(dist_m: float, freq_mhz: float) -> float:
    return 20.0 * math.log10(dist_m) + 20.0 * math.log10(freq_mhz) - 27.55

def link_budget(tx_dbm, tx_loss, tx_gain, rx_gain, rx_loss, path_loss, target_sens):
    rx_dbm = tx_dbm - tx_loss + tx_gain - path_loss + rx_gain - rx_loss
    return rx_dbm, rx_dbm - target_sens

# Example: 25 m warehouse aisle, 5200 MHz, AP 14 dBm + 6 dBi patch (1 dB jumper) <-> Scanner 11 dBm + 0 dBi
loss_fs = fspl_db(25.0, 5200.0)
dl_rx, dl_som = link_budget(14, 1.0, 6.0, 0.0, 0.0, loss_fs, -67.0)
ul_rx, ul_som = link_budget(11, 0.0, 0.0, 6.0, 1.0, loss_fs, -67.0)
print(f"FSPL(25m, 5.2GHz) = {loss_fs:.2f} dB")
print(f"DL Rx={dl_rx:.2f} dBm (Margin vs -67: {dl_som:+.2f} dB)")
print(f"UL Rx={ul_rx:.2f} dBm (Margin vs -67: {ul_som:+.2f} dB)")`
      },
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Audit One-Way / Asymmetric Power Issues (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Compare AP configured power ceiling against live TPC assignment
show ap dot11 5ghz summary
show wireless profile rf detailed RF-5G-WAREHOUSE

! Check client uplink RSSI distribution & low-rate fallback indicators
show wireless client summary detail
show ap name AP-WH-AISLE-04 dot11 5ghz statistics | include retries|crc|fails`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python outputs `FSPL(25m, 5.2GHz) = 74.73 dB`, `DL Rx=-55.73 dBm (Margin vs -67: +11.27 dB)`, and `UL Rx=-58.73 dBm (Margin vs -67: +8.27 dB)`—showing the uplink is `3 dB` weaker even *before* extra warehouse rack attenuation.',
    comparisonTable: {
      title: 'FSPL Reference Values Across Enterprise Wi-Fi Bands (Free Space Only)',
      headers: ['Distance', '2.4 GHz (2437 MHz)', '5 GHz (5200 MHz)', '6 GHz (6115 MHz)', 'Delta (6 GHz vs 2.4 GHz)'],
      rows: [
        ['`1 m`', '`40.19 dB`', '`46.77 dB`', '`48.18 dB`', '`+7.99 dB`'],
        ['`5 m`', '`54.17 dB`', '`60.75 dB`', '`62.16 dB`', '`+7.99 dB`'],
        ['`10 m`', '`60.19 dB`', '`66.77 dB`', '`68.18 dB`', '`+7.99 dB`'],
        ['`25 m`', '`68.15 dB`', '`74.73 dB`', '`76.14 dB`', '`+7.99 dB`'],
        ['`50 m`', '`74.17 dB`', '`80.75 dB`', '`82.16 dB`', '`+7.99 dB`'],
        ['`100 m`', '`80.19 dB`', '`86.77 dB`', '`88.18 dB`', '`+7.99 dB`']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Outdoor point-to-point bridge achieves 15 dB lower signal than vendor link calculator predicted',
        causes: ['Cable attenuation at 5 GHz underestimated (installer substituted `RG-58` or added unbudgeted 10 m coax run).', 'Connector moisture ingress, un-torqued N-type connector, or Fresnel obstruction adding diffraction loss.'],
        resolution: ['Measure/replace coax with shorter low-loss `LMR-400`/`600` (or mount AP/radio right behind antenna), inspect weatherproofing, and verify line-of-sight Fresnel clearance.']
      },
      {
        symptom: 'Clients associate at 25 m in open yard, show 3 Wi-Fi bars, yet fail DHCP/TCP timeouts',
        causes: ['Downlink AP beacons (low mandatory rate + high Tx power) reach client easily, while client `11 dBm` uplink ACK/DHCP packets fall below AP Rx sensitivity or suffer retries.'],
        resolution: ['Lower AP Tx power to align cell edge with typical client transmit power (`11–14 dBm`) and verify uplink SNR from controller `show wireless client detail`.']
      }
    ],
    interviewQA: [
      { q: 'Why does 5 GHz appear to "travel shorter distances" than 2.4 GHz even in an empty vacuum?', a: 'B1-B2: Higher frequencies have smaller effective capture area at a unity-gain receive antenna. Senior Detail: In FSPL (`20×log10(f)`), moving from `2437 MHz` to `5200 MHz` adds `~6.6 dB` of path loss—not because air absorbs more RF, but because an isotropic antenna’s effective aperture scales with `λ²` (smaller wavelength = less captured energy per unit area).', difficulty: 'Principal' },
      { q: 'In a link budget, why do we calculate both AP→Client and Client→AP separately?', a: 'B1-B2: Wi-Fi is two-way and clients are usually weaker than APs. Senior Detail: APs may transmit `17–23 dBm` while smartphones/scanners transmit `10–14 dBm` with smaller antennas. Checking only downlink hides uplink frame loss, broken TCP ACKs, and one-way VoIP audio.', difficulty: 'Senior' },
      { q: 'If an antenna sits 15 meters away from an indoor IDF closet, should you run coax or Cat6A PoE?', a: 'B1-B2: Run Cat6A PoE and place the AP near the antenna. Senior Detail: Even `LMR-400` loses `~4.5–5 dB` over `15 m` at 5 GHz (two-thirds of your Tx power wasted as heat!), plus degrades Rx sensitivity. Ethernet up to `100 m` carries digital frames with zero RF dB loss.', difficulty: 'Senior' },
      { q: 'Why is 6 GHz LPI in Europe (~8 dB more FSPL vs 2.4 GHz) often still deployed 1:1 on modern 5 GHz grids?', a: 'B1-B2: 6 GHz is only `~1.4 dB` higher FSPL than 5 GHz, which is small. Senior Detail: `20×log10(6115/5200) = +1.41 dB` in free space. On a dense 5 GHz design (designed for `-65 to -67 dBm`), `1.4–3 dB` wall/FSPL delta often still works indoors—though heavier masonry/drywall attenuation (`+2 to +4 dB`) must be validated by survey before promising 1:1 parity.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Build a Bidirectional 2.4 / 5 / 6 GHz Link Budget Table',
      objectives: ['Quantify passive losses accurately', 'Identify asymmetric failure distances'],
      steps: [
        'Extend the Python script to compare `10 m` coax (`LMR-400`, `~0.3 dB/m @ 5 GHz`) vs `1 m` jumper (`~0.5 dB`) plus `2 × 0.3 dB` connectors.',
        'Find the maximum free-space distance where a `12 dBm` IoT tag maintains `≥ -70 dBm` uplink into a `4 dBi` AP antenna vs `17 dBm` AP downlink.',
        'Add `+12 dB` wall attenuation (2 drywall partitions + 1 low-E glass) and observe how maximum range collapses.'
      ]
    },
    references: [
      { label: 'Cisco Wi-Fi 7 & 6 GHz Migration Guide (Catalyst 9800)', url: REFS.ciscoWifi7Mig },
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp }
    ]
  });

  // =========================================================================
  // 4. Indoor attenuation materials, Fresnel zone clearance, multipath
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-indoor-attenuation-fresnel',
    title: 'Indoor Material Attenuation, Fresnel Zone Clearance & Multipath Effects',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Model realistic indoor RF obstacles (drywall, concrete, low-E glass, racking, liquids, bodies), compute first Fresnel zone clearance on corridors and PtP links, and explain constructive vs destructive multipath interference.',
    tags: ['Attenuation', 'Fresnel Zone', 'Multipath', 'Low-E Glass', 'Warehouse', 'Delay Spread'],
    overview: 'Real-world buildings are nothing like free space. Electromagnetic waves experience **absorption** (water, humans, stacked paper), **reflection** (metal racking, foil insulation, mirrors), **refraction**, **scattering** (rough brick, foliage), and **diffraction** around sharp edges. Even a clear visual line of sight can suffer severe loss if objects intrude into the **first Fresnel zone**, while reflected copies arriving out of phase create **multipath fading** and inter-symbol interference (ISI).',
    keyConcepts: [
      { term: 'Typical Indoor Material Attenuation (Highly Variable!)', detail: 'Measured *per wall*, values vary widely by thickness, moisture, rebar, and frequency (5/6 GHz generally higher loss than 2.4 GHz): drywall `~2–4 dB`, solid wood door `~3–6 dB`, brick `~6–10 dB`, poured concrete/rebar `~10–18+ dB`, metal elevator shaft/fire door `~15–30+ dB`, low-E metallic coated glass `~10–25+ dB`. **Always measure with an attenuating material walk-test (wall-loss calibration)** rather than blindly trusting generic lookup tables!' },
      { term: 'First Fresnel Zone (60% Clearance Rule)', detail: 'Radio energy propagates inside an ellipsoidal volume around the direct visual path. Radius at midpoint: **`r1 (m) = 8.66 × sqrt(d_km / f_GHz)`** (general: `17.32 × sqrt((d1×d2)/(f_GHz×d_total))`). Obstructions entering the inner **60% of r1** induce diffraction loss; maintain ≥60% (ideally 80%) clear of rooftops, trees, steel trusses, and warehouse racking.' },
      { term: 'Multipath, Delay Spread & Rayleigh Fading', detail: 'Reflected copies travel slightly longer paths and arrive delayed by nanoseconds (`delay spread`). Narrowband/legacy systems suffered destructive nulling (`up to 20–30 dB` deep fades); modern OFDM/HE/EHT handles reflections far better via **Guard Intervals** and **MIMO/MRC**, turning rich multipath into spatial diversity—provided delay spread stays inside the GI!' }
    ],
    architectureDetails: [
      'Low-E (energy-saving metallic) glass trap: Modern EU office buildings use coated thermal glazing that attenuates 5/6 GHz by `15–25+ dB`—great for reducing outdoor leakage/rogue bleed, terrible if you hoped an indoor AP would cover an outdoor patio.',
      'Warehouse dynamic attenuation ("empty vs full" rack shift): A distribution center surveyed empty can lose **`10–20 dB`** when pallets of beverages, canned goods, foil-wrapped insulation, or car parts fill the racks. Always design for worst-case loaded aisles.',
      'Precondition & Risk Warning: Never mount an outdoor bridge or indoor long-corridor directional AP using optical laser line-of-sight alone without checking Fresnel clearance across steel I-beams, ceiling ducts, cranes, or growing summer foliage.',
      'Deterministic Rollback: When relocating APs or adjusting ceiling-mount height to escape HVAC ducts or steel girders, keep temporary mounting clamps/cable loops during pilot validation before permanently drilling conduit or sealing firestops.'
    ],
    cliConfigs: [
      {
        title: 'First Fresnel Zone Clearance Calculator — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `import math

def fresnel_r1_midpoint(dist_m: float, freq_ghz: float) -> float:
    d_km = dist_m / 1000.0
    return 8.66 * math.sqrt(d_km / freq_ghz)

for dist_m, label in [(50, "Long corridor/aisle"), (150, "Yard bridge"), (1000, "Campus PtP")]:
    for f in [2.4, 5.2, 6.1]:
        r1 = fresnel_r1_midpoint(dist_m, f)
        print(f"{label:19s} {dist_m:4d}m @ {f} GHz -> r1={r1:.2f}m | 60% clear={0.6*r1:.2f}m")`
      },
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Spot High-Multipath / Retry-Heavy APs (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Compare radio frame retry and FCS error symptoms across warehouse aisles
show ap name AP-WH-RACK-02 dot11 5ghz statistics | include retry|CRC|FCS|Tx
show ap auto-rf dot11 5ghz | include AP Name|Interference|Noise`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python outputs for a `150 m` yard bridge at `5.2 GHz`: `r1 = 1.47 m`, `60% clear = 0.88 m`; for `1000 m` campus PtP at `5.2 GHz`: `r1 = 3.80 m`, `60% clear = 2.28 m`. Elevated `retry`/FCS error counts pinpoint aisles with multipath/obstruction stress.',
    comparisonTable: {
      title: 'Indicative Material Attenuation Ranges (Illustrative Planning Values — Measure On Site!)',
      headers: ['Building / Warehouse Material', '2.4 GHz Loss (approx.)', '5 GHz Loss (approx.)', '6 GHz Loss (approx.)', 'Primary Physical Effect'],
      rows: [
        ['Drywall / plasterboard wall', '`2–3 dB`', '`3–4 dB`', '`3–5 dB`', 'Absorption / minor reflection'],
        ['Hollow/solid wood door', '`2–4 dB`', '`3–6 dB`', '`4–7 dB`', 'Absorption (moisture dependent)'],
        ['Clear single-pane window', '`1–2 dB`', '`2–3 dB`', '`2–4 dB`', 'Minor reflection / refraction'],
        ['Low-E thermal coated glass', '`8–15 dB`', '`12–25+ dB`', '`15–25+ dB`', 'Strong metallic reflection'],
        ['Brick / cinderblock wall', '`5–8 dB`', '`7–12 dB`', '`8–14 dB`', 'Absorption & scattering'],
        ['Reinforced concrete wall/slab', '`10–15 dB`', '`12–20+ dB`', '`14–25+ dB`', 'Heavy absorption + rebar reflection'],
        ['Metal door / elevator / racking', '`15–30+ dB`', '`20–35+ dB`', '`20–35+ dB`', 'Near-total reflection / Faraday cage'],
        ['Human body (standing directly inline)', '`2–4 dB`', '`3–6 dB`', '`3–6 dB`', 'Water absorption (2.4–6 GHz)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Outdoor 5 GHz bridge installed between two warehouses works fine in winter, drops throughput heavily in summer',
        causes: ['Deciduous tree canopy grew into the first Fresnel zone (60% clearance violated) adding variable foliage attenuation + scattering during wind/rain.'],
        resolution: ['Compute required `0.6 × r1` radius at midpoint, survey obstruction height optically, and raise mast height above worst-case summer canopy + snow/wind margin.']
      },
      {
        symptom: 'Conference room behind modern glass partition loses 5/6 GHz Wi-Fi even though the hallway AP is clearly visible 4 m away',
        causes: ['Invisible metallic sputtering on low-E thermal glazing reflects RF aggressively (looking transparent to visible light while acting like a mirror to GHz waves).'],
        resolution: ['Perform a 2-point measured attenuation check (inside vs outside glass at fixed distance minus FSPL delta) and place an AP inside the room rather than relying on hallway bleed.']
      }
    ],
    interviewQA: [
      { q: 'Why can you have clear visual line of sight on a 500 m outdoor link and still get terrible signal?', a: 'B1-B2: Radio waves travel in a wider football shape around the visual line. Senior Detail: That ellipsoid is the first Fresnel zone (`r1 = 8.66 × sqrt(0.5 / 5.2) ≈ 2.69 m` at midpoint). Rooftops, HVAC ducts, or trees intruding past 40% (leaving <60% clear) cause destructive diffraction loss and multipath phase cancellation.', difficulty: 'Senior' },
      { q: 'Does multipath always ruin Wi-Fi performance?', a: 'B1-B2: Not anymore—modern Wi-Fi actually uses multipath to boost speed. Senior Detail: Legacy single-carrier systems suffered severe fading/ISI from reflections. Modern MIMO (802.11n/ac/ax/be) exploits uncorrelated multipath reflections as separate spatial channels—*provided* delay spread stays shorter than the OFDM Guard Interval (`0.8 / 1.6 / 3.2 µs`).', difficulty: 'Principal' },
      { q: 'Why do warehouse engineers insist on measuring wall attenuation instead of trusting default software numbers?', a: 'B1-B2: Two walls that look identical can block very different amounts of Wi-Fi. Senior Detail: Hidden foil-backed insulation, wire mesh, damp concrete, or rebar inside cinderblock can swing attenuation by `8–15 dB` vs generic CAD presets—completely invalidating predictive AP counts if uncalibrated.', difficulty: 'Senior' },
      { q: 'Why can placing an AP directly above a suspended metal grid ceiling or HVAC duct degrade coverage?', a: 'B1-B2: Metal reflects radio waves away from the floor. Senior Detail: Mounting behind ductwork creates immediate Fresnel blockage, skewed vertical radiation patterns, and unintended reflections upward into the floor above—causing cross-floor CCI instead of clean downward coverage.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Wall-Loss Measurement Procedure & Fresnel Midpoint Sizing',
      objectives: ['Measure true dB attenuation of 3 physical wall types', 'Calculate Fresnel obstruction risk for a warehouse aisle'],
      steps: [
        'For any accessible partition, take an averaged signal reading 1 m directly on the AP side (`S1`) and directly opposite (`S2`), subtract extra `FSPL` for wall thickness, and log true loss.',
        'Compute midpoint `r1` and `60%` clearance for a `100 m` warehouse main aisle at `5.2 GHz` and check clearance against ceiling lights/cable trays.',
        'Document why palletized liquid inventory changes attenuation between receiving peak and empty Monday morning.'
      ]
    },
    references: [
      { label: 'Cisco Wi-Fi 7 & 6 GHz Migration Guide', url: REFS.ciscoWifi7Mig },
      { label: 'IEEE 802.11 Working Group', url: REFS.ieee80211wg }
    ]
  });

  // =========================================================================
  // 5. Antennas: Omni vs directional patch/Yagi, azimuth/elevation, H/V polarization, downtilt
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-antennas-polarization-downtilt',
    title: 'Antennas: Omni vs Patch vs Yagi, Azimuth/Elevation Patterns, Polarization & Downtilt',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Read antenna azimuth (H-plane) and elevation (E-plane) polar plots, choose omni vs directional patch/Yagi correctly, prevent cross-polarization losses, and apply ceiling/wall downtilt in high-ceiling warehouses.',
    tags: ['Antennas', 'Azimuth', 'Elevation', 'Polarization', 'Downtilt', 'Patch', 'Yagi', 'Omni'],
    overview: 'An antenna **never creates RF energy**—it reshapes existing power into a target radiation pattern like a flashlight lens. Increasing gain flattens the beam in one or both planes: high-gain **omnis** squeeze energy into a thin pancake (creating an "umbrella null" underneath if mounted too high!), **directional patches** focus lobes onto narrow warehouse aisles or stadium seats, and **Yagis/parabolic dishes** shoot narrow pencil beams for PtP links.',
    keyConcepts: [
      { term: 'Azimuth (H-Plane) vs Elevation (E-Plane) Polar Plots', detail: '**Azimuth** = top-down 360° horizontal slice; **Elevation** = side-view vertical slice. Always read **-3 dB Half-Power Beamwidth (HPBW)** in both planes. An indoor ceiling omni typically spans `360°` azimuth and `60–90°` elevation; a narrow warehouse aisle patch might span `30° × 70°` (or rotated `70° × 30°`!).' },
      { term: 'Linear Polarization (Horizontal vs Vertical) & Cross-Pol Loss', detail: 'Most enterprise dipoles/patches use linear polarization (vertical or ±45° slant dual-pol in MIMO arrays). Mismatching transmitter and receiver polarization (`90°` cross-polarized) incurs a theoretical `15–20+ dB` drop in direct line-of-sight (partially mitigated indoors by multipath reflections flipping polarity).' },
      { term: 'Ceiling Mounting Orientation & Electrical/Mechanical Downtilt', detail: 'Standard ceiling-mount APs radiate downward in a hemisphere—mounting them sideways on a wall shoots half the lobe into the ceiling and floor slab! High-ceiling warehouses (`>8–12 m`) use directional patches angled downward (`15–30°` mechanical downtilt) or integrated electrical downtilt to place energy onto floor-level clients instead of heating steel roof trusses.' }
    ],
    architectureDetails: [
      'High-gain omni trap in warehouses: A `6–8 dBi` ceiling omni mounted at `12 m` radiates outward horizontally, starving handheld scanners standing directly below the AP ("donut hole") while spraying interference 60 m across the warehouse.',
      'Dual-polarized (`±45°`) MIMO patch advantage: Packing orthogonally polarized elements into one enclosure gives independent spatial streams (lower correlation) AND protects against random handheld scanner orientations.',
      'Precondition & Risk Warning: Before deploying external directional antennas on Catalyst 9130/9136/9166E or industrial APs, check exact Cisco/vendor antenna connector mapping (4-port DART vs RP-TNC), verify mounting polarity markings (`UP` arrow), and confirm regulatory `ext-ant-gain` settings.',
      'Deterministic Rollback: Photo-document antenna azimuth/downtilt angles (`compass bearing` + `inclinometer degrees`) before locking brackets; keep mounting brackets adjustable during post-install active aisle validation walks.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — External Antenna Gain & Beam Orientation Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Inspect AP hardware model, radio slot antenna config, and external gain
show ap name AP-WH-AISLE-01 inventory
show ap name AP-WH-AISLE-01 config general | include Antenna|Gain|Mounting|Model
show ap name AP-WH-AISLE-01 dot11 5ghz radio | include Antenna|Power|Channel

! Example: verify custom RF tag targeting narrow-aisle directional APs
show wireless tag rf detailed RF-TAG-WAREHOUSE-PATCH`
      },
      {
        title: 'Verify Azimuth/Elevation Coverage Footprint Geometry — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `import math

def hpbw_footprint_m(mount_height_m: float, hpbw_deg: float) -> float:
    half_rad = math.radians(hpbw_deg / 2.0)
    return 2.0 * mount_height_m * math.tan(half_rad)

# Estimate -3 dB floor footprint directly beneath downward-facing AP/patch
for h in [3.0, 9.0, 14.0]:
    for bw in [30, 60, 100]:
        print(f"Height {h:4.1f}m | HPBW {bw:3d} deg -> floor -3dB span: {hpbw_footprint_m(h, bw):5.1f}m")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python shows at `14.0 m` ceiling height, a narrow `30°` beam creates a tight `7.5 m` `-3 dB` aisle spot, whereas a `100°` broad beam spreads `33.4 m` wide (increasing co-channel overlap across adjacent aisles).',
    comparisonTable: {
      title: 'Enterprise Antenna Archetypes, Typical Patterns & Proper Use Cases',
      headers: ['Antenna Type', 'Typical Gain (dBi)', 'Approx. Azimuth × Elevation', 'Best Enterprise Fit / Anti-Pattern'],
      rows: [
        ['Internal Ceiling Omni (AP)', '`3–5 dBi`', '`360° × 60–90°` (hemisphere)', 'Standard offices (`2.7–4 m` ceiling). *Avoid* side-mounting on walls'],
        ['External Dipole Omni', '`2–6 dBi`', '`360° × 30–75°` (toroid)', 'Low/mid open ceilings, flexible installs. High gain creates high-ceiling null'],
        ['Medium Patch (Indoor/Wall)', '`6–9 dBi`', '`~60–90° × 60–70°`', 'Conference halls, long corridors, perimeter wall inward aim'],
        ['Narrow Warehouse Aisle Patch', '`9–13 dBi`', '`~30° × 50–70°`', 'Very-narrow high-bay racking (`10–16 m`). Watch polarity arrow orientation'],
        ['Yagi / Parabolic Grid/Dish', '`12–24+ dBi`', '`~10–35° × 10–30°`', 'Outdoor PtP bridges (strictly check EIRP & Fresnel clearance)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Directional aisle patch covers wide sideways into neighboring racks instead of shining straight down the 120 m aisle',
        causes: ['Installer mounted the rectangular patch rotated `90°`, swapping azimuth (`30°`) and elevation (`70°`) beamwidths—also flipping polarization relative to peers.'],
        resolution: ['Verify manufacturer orientation arrow (`UP` / `TOP` stamp), rotate antenna bracket `90°` to match planned azimuth/elevation plot, and re-walk adjacent aisles.']
      },
      {
        symptom: 'Floor-level barcode scanners drop below `-75 dBm` when walking directly under a `12 m` tall warehouse ceiling AP with dipole omnis',
        causes: ['High-gain vertical dipoles mounted horizontally/incorrectly or thin donut elevation pattern projecting energy above client height.'],
        resolution: ['Switch to downward-aimed internal ceiling omnis (with validated height) or directional patches angled down onto the aisle floor; avoid vertical-toroid high-gain dipoles above `8 m`.']
      }
    ],
    interviewQA: [
      { q: 'Why does mounting a standard ceiling-mount omni AP flat on a brick wall hurt roaming and floor coverage?', a: 'B1-B2: It points the signal sideways into the ceiling and floor instead of into the room. Senior Detail: Ceiling-mount internal omnis are tuned as downward hemispheres. Rotating them 90° wastes up to half the energy vertically into floor/ceiling slabs (causing cross-floor CCI) while weakening coverage along the room perimeter.', difficulty: 'Senior' },
      { q: 'What is the "umbrella" or "donut" effect with high-gain omnidirectional antennas?', a: 'B1-B2: Higher-gain omnis flatten the beam outward like a pancake, leaving a weak zone directly below. Senior Detail: Total radiated energy is fixed—squashing the elevation plane from `75°` to `30°` yields higher horizontal range while sharply reducing gain straight downward along the antenna axis.', difficulty: 'Principal' },
      { q: 'Explain what happens when one PtP bridge dish is mounted vertically polarized and the remote end is rotated 90° horizontally.', a: 'B1-B2: Their electric fields don’t line up, so signal drops dramatically. Senior Detail: Cross-polarization isolation on directional outdoor dishes/Yagis typically introduces **`15–25 dB` of unnecessary signal loss**, crushing MCS rates or dropping the link entirely.', difficulty: 'Senior' },
      { q: 'When would you choose `±45°` slant polarization inside a high-bay warehouse?', a: 'B1-B2: Handheld scanners constantly tilt and rotate as workers scan boxes. Senior Detail: Dual-slant `±45°` MIMO arrays minimize worst-case cross-polarization loss against both vertical and horizontal client antennas simultaneously while improving spatial stream decorrelation.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Polar Plot Matching & High-Bay Warehouse Antenna Selection',
      objectives: ['Map azimuth/elevation `-3 dB` plots to physical aisle geometry', 'Catch a 90°-rotated mounting error before deployment'],
      steps: [
        'Run the Python footprint calculator for `3 m`, `9 m`, and `14 m` mounting heights across `30°`, `60°`, and `100°` HPBW antennas.',
        'Sketch a `4 m` wide, `14 m` tall warehouse aisle and select azimuth vs elevation orientation (check vendor `UP` arrow).',
        'Verify regulatory compliance by combining AP Tx power + jumper loss + patch gain against ETSI EN 301 893 UNII-2C (`30 dBm` w/ TPC) vs UNII-1 (`23 dBm`).'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 },
      { label: 'ETSI EN 301 893 (5 GHz WAS/RLAN)', url: REFS.etsi301893 }
    ]
  });

  // =========================================================================
  // 6. Spatial streams, MRC/STBC, SU/MU-MIMO, TxBF sounding overhead
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-mimo-mumimo-streams-bf',
    title: 'MIMO Architecture: Spatial Streams, MRC, STBC, SU/MU-MIMO & TxBF Sounding Overhead',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Distinguish antenna radio chains (`4×4:4` vs `4×4:2`), explain MRC/STBC/spatial multiplexing gains, evaluate real-world SU- vs MU-MIMO limitations with mobile clients, and quantify explicit TxBF NDP sounding airtime overhead.',
    tags: ['MIMO', 'MU-MIMO', 'Spatial Streams', 'MRC', 'STBC', 'TxBF', 'Sounding Overhead'],
    overview: 'Modern AP datasheets proudly advertise `4×4:4`, `8×8:8`, or `11 Gbps` aggregate rates—yet **90%+ of enterprise smartphones and IoT sensors are `1×1` or `2×2`!** Understanding `T×R:SS` notation clarifies why extra AP radio chains STILL matter (MRC receive gain, STBC diversity, TxBF steering), why **DL/UL MU-MIMO** often underperforms in mobile indoor environments, and how **explicit sounding (`NDP/CBF`)** silently burns airtime.',
    keyConcepts: [
      { term: 'MIMO Notation `T × R : SS` (Chains vs Spatial Streams)', detail: '`T` = transmit chains, `R` = receive chains, `SS` = independent spatial streams. A `4×4:2` AP carries 4 antennas/chains (gain/diversity) yet tops out at 2 simultaneous streams per single client. Effective link streams = **`min(AP_SS, Client_SS)`** (a `2×2` laptop talking to a `4×4:4` AP always negotiates max `2SS`!).' },
      { term: 'MRC (Maximal Ratio Combining) & STBC (Space-Time Block Coding)', detail: '**MRC** combines copies received across multiple AP antennas in-phase to improve SNR (~`+3 dB` for 2 chains, `~+6 dB` for 4 chains in ideal uncorrelated multipath). **STBC** transmits redundant encoded copies across space and time (`e.g., 2×1` or `4×2` chains > streams) to boost range/reliability rather than peak throughput.' },
      { term: 'SU-MIMO vs DL/UL MU-MIMO & TxBF Sounding Overhead', detail: '**SU-MIMO** sends multiple streams to *one* client; **MU-MIMO** splits streams across *multiple spatially separated* clients (`e.g., two 2×2 clients on a 4×4 AP`). Both require **Explicit Transmit Beamforming (TxBF)**: the AP transmits `NDP Announcement + NDP`, and each client returns a large **Compressed Beamforming Feedback (CBF)** frame—frequent mobility forces constant re-sounding, eating real airtime!' }
    ],
    architectureDetails: [
      'Why MU-MIMO often shines on paper yet disappoints in hallways: MU-MIMO demands (a) clients separated spatially with low channel correlation, (b) compatible drivers supporting 802.11ac/ax/be MU grouping, (c) simultaneous buffered traffic, and (d) minimal movement so CSI (Channel State Information) remains fresh. Moving phones invalidate steering matrices in tens of milliseconds.',
      'TxBF airtime tax in high density: Sounding 40+ clients at low legacy MCS rates via unbundled CBF frames can consume notable channel airtime (`5–15%+` in poorly tuned dense classrooms), which is why OFDMA often delivers more predictable real-world gains than MU-MIMO for small packets.',
      'Precondition & Risk Warning: Do not size AP density assuming a `4×4:4` AP delivers `4×` single-client speed to `2×2` laptops or `1×1` barcode scanners. Always compute per-client MCS rates using the **client’s** stream count (`1SS` or `2SS`) and budget extra AP chains for uplink MRC reliability.',
      'Deterministic Rollback: Keep Catalyst 9800 default sounding/MU-MIMO settings unchanged unless packet captures prove excessive `NDP/CBF` sounding airtime; test disabling DL MU-MIMO inside an isolated canary RF profile before rolling site-wide.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect Client Stream Capabilities & TxBF (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Inspect negotiated spatial streams (SS) and PHY protocol on a live client
show wireless client mac-address 0050.56ab.cdef detail | include Protocol|Spatial|Data Rate|MU-MIMO|Beamforming

! Inspect 802.11ax HE capabilities & MU-MIMO / OFDMA toggles in policy/RF
show wireless profile rf detailed RF-5G-OFFICE-EU | include ax|ofdma|mu-mimo|sounding`
      },
      {
        title: 'Tshark Filter Reference — Spot TxBF NDP/CBF Sounding Overhead (Simulated)',
        platform: 'Wireshark / tshark 4.4+ (Monitor Mode Capture) (Simulated)',
        code: `# Count Null Data Packet Announcement (NDPA, subtype 5) and Action No-Ack CBF frames
tshark -r sample_dense_office.pcapng -Y "wlan.fc.type_subtype == 0x15" | wc -l
tshark -r sample_dense_office.pcapng -Y "wlan.fc.type_subtype == 0x0e" | wc -l

# Inspect MU-MIMO/VHT/HE compressed beamforming feedback share
tshark -r sample_dense_office.pcapng -q -z io,stat,1,"COUNT(wlan.fc.type_subtype==0x0e)CBF_Frames","COUNT(wlan.fc.type_subtype==0x28)QoS_Data"`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show wireless client ... detail` reports `Spatial Streams: 2` even when associated to a `4×4:4` AP (client-limited!). `tshark` counts help confirm whether `NDPA` (`0x15`) and Action No-Ack `CBF` (`0x0e`) frames rise disproportionately relative to `QoS Data` (`0x28`).',
    comparisonTable: {
      title: 'MIMO Techniques Compared — Purpose, Client Benefit & Real-World Limits',
      headers: ['Technique', 'Primary Goal', 'Works With 1×1 Legacy?', 'Enterprise Reality / Caveat'],
      rows: [
        ['**MRC (Receive)**', 'Higher uplink SNR via phase-aligned combining', 'Yes (AP-side benefit)', 'Always valuable—even helps tiny IoT tags heard by `4×4` AP'],
        ['**STBC**', 'Link reliability & range via redundant coding', 'Yes (for compatible 802.11n+)', 'Trades peak speed for resilience on edge/multipath links'],
        ['**TxBF (Explicit)**', 'Steer energy lobes directly toward client', 'Requires beamforming-capable client', 'Gains `~2–4 dB` SNR, costs `NDPA/NDP/CBF` sounding airtime'],
        ['**SU-MIMO**', 'Higher single-client throughput (`2–4SS`)', 'Limited to `min(AP, Client)`', 'Dominant mode for laptops (`2×2`) & desktop adapters'],
        ['**DL/UL MU-MIMO**', 'Parallel streams to spatially distinct clients', 'No (client group must support)', 'Works best for stationary high-bandwidth devices, not walking phones']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Customer bought `4×4:4` Wi-Fi 6E APs expecting 4-stream speeds on laptops, yet every laptop caps at 2-stream PHY rates',
        causes: ['Laptop Intel/Qualcomm Wi-Fi cards are `2×2:2` (`min(4, 2) = 2` spatial streams).'],
        resolution: ['Explain `T×R:SS` client gating clearly; emphasize that the extra two AP chains still yield MRC uplink SNR gain, TxBF precision, and potential MU-MIMO concurrency across two `2×2` laptops.']
      },
      {
        symptom: 'High channel utilization (`>65%`) with modest user TCP throughput in a busy classroom of idle/light devices',
        causes: ['Frequent explicit beamforming sounding (`NDPA/NDP/CBF`) + management frames consuming airtime without carrying payload data.'],
        resolution: ['Capture monitor-mode trace to quantify `CBF` vs `QoS Data` share; test tuning TxBF sounding intervals or disabling MU-MIMO if mobile clients show zero grouping benefit.']
      }
    ],
    interviewQA: [
      { q: 'If 95% of your users have 2×2 laptops or 1×1 scanners, why buy a 4×4:4 AP instead of a 2×2:2 AP?', a: 'B1-B2: Extra antennas help the AP hear weak devices better and steer signal more accurately. Senior Detail: Four chains deliver **`MRC` uplink receive diversity** (`~+3 dB` over 2 chains ideally), finer **explicit TxBF beam shaping**, **STBC** redundancy, and headroom for **DL/UL MU-MIMO** grouping (e.g., two `2×2` clients or four `1×1` clients simultaneously).', difficulty: 'Senior' },
      { q: 'Why does MU-MIMO often deliver smaller real-world gains in an office than vendor marketing slides promise?', a: 'B1-B2: People move around and most traffic is small packets. Senior Detail: MU-MIMO needs spatially uncorrelated stationary clients, simultaneous large queued payloads, and fresh CSI. Mobility forces frequent **NDPA/NDP/CBF sounding**, burning airtime—so **OFDMA** often outperforms MU-MIMO for small enterprise packets.', difficulty: 'Principal' },
      { q: 'What is the difference between `4×4:2` and `4×4:4`?', a: 'B1-B2: Both have 4 antennas, but `:2` only sends 2 independent data streams at once while `:4` can send 4. Senior Detail: A `4×4:2` AP gains full 4-chain MRC/TxBF/STBC benefit for `1×1` and `2×2` clients, while a `4×4:4` doubles max aggregate MU-MIMO or rare `4SS` client capacity.', difficulty: 'Senior' },
      { q: 'What frames create "sounding overhead" in explicit beamforming?', a: 'B1-B2: The AP asks clients how the radio channel looks, and clients send back reports. Senior Detail: The AP transmits an **NDPA** (NDP Announcement) followed by an **NDP** (Null Data Packet); each solicited beamformee replies with a **Compressed Beamforming Feedback (CBF)** Action No-Ack frame containing the CSI steering matrix.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Client Capability Matrix & Sounding Overhead Audit',
      objectives: ['Match `T×R:SS` hardware specs to real PHY ceilings', 'Differentiate MRC vs MU-MIMO ROI'],
      steps: [
        'Inventory 5 real devices (laptop, smartphone, IoT sensor, handheld scanner, VR headset) by `T×R:SS` and Wi-Fi generation.',
        'Calculate maximum spatial streams per link on a `2×2:2` vs `4×4:4` AP and estimate theoretical MRC SNR advantage.',
        'Draft a 5-line Wireshark display filter checklist to detect excessive `NDPA`/`CBF` sounding frames in a monitor-mode trace.'
      ]
    },
    references: [
      { label: 'IEEE 802.11 Standard Portal', url: REFS.ieee80211 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 }
    ]
  });

  // =========================================================================
  // 7. OFDMA Resource Units, 64/256/1024/4096-QAM, coding rates, MCS tables, Guard Intervals
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-ofdma-ru-mcs-gi',
    title: 'OFDMA Resource Units, QAM Modulation (64–4096-QAM), Coding Rates, MCS & Guard Intervals',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Connect modulation order (BPSK through 4096-QAM), forward error correction coding rates (1/2 to 5/6), OFDMA RU tone partitioning, and Guard Intervals (`0.8 / 1.6 / 3.2 µs`) directly to SINR demands and packet efficiency.',
    tags: ['OFDMA', 'RU', 'QAM', '4096-QAM', 'MCS', 'Guard Interval', 'HE', 'EHT'],
    overview: 'Before Wi-Fi 6 (`802.11ax`), OFDM gave the **entire channel** to one client at a time—meaning a tiny `64-byte` VoIP frame or TCP ACK wasted the full 20/40/80 MHz airtime slot. **OFDMA** slices the channel into **Resource Units (RUs)** so up to `9` clients (on 20 MHz) transmit in parallel using Trigger Frames. Meanwhile, **MCS index** pairs modulation density (**bits per symbol**: 1 to 12) with FEC **coding rate** (`1/2` to `5/6`), trading noise immunity for raw PHY rate.',
    keyConcepts: [
      { term: 'OFDMA Resource Units (RUs) & Multi-RU (MRU)', detail: 'In `802.11ax` (`HE`), a `20 MHz` channel splits into up to `9×26-tone`, `4×52-tone`, `2×106-tone`, or `1×242-tone` RUs (`80 MHz` adds `996-tone`, up to `37×26-tone`). `802.11be` (`EHT` / Wi-Fi 7) adds **Multi-RU (MRU)** and **preamble puncturing**, avoiding busy narrowband interference while keeping remaining subcarriers active.' },
      { term: 'Modulation Density (QAM) & FEC Coding Rate', detail: '`BPSK` = 1 bit/subcarrier, `QPSK` = 2, `16-QAM` = 4, `64-QAM` = 6, `256-QAM` = 8, `1024-QAM` (`HE`) = 10, **`4096-QAM` (`EHT`) = 12 bits**. Coding rate (`1/2`, `2/3`, `3/4`, `5/6`) defines useful data vs redundancy. Higher QAM packs constellation points closer together—requiring exponentially tighter EVM/SINR!' },
      { term: 'OFDM Symbol Duration & Guard Interval (GI / Cyclic Prefix)', detail: '`802.11a/g/n/ac`: `3.2 µs` DFT + `0.8 µs` GI (`4.0 µs` total) or `0.4 µs` Short GI (`3.6 µs`). `802.11ax/be` quadrupled subcarrier density (`4×` longer symbol!): **`12.8 µs` DFT** + **`0.8 µs` / `1.6 µs` / `3.2 µs` GI** (`13.6 / 14.4 / 16.0 µs`), slashing GI overhead from `20%` (`0.8/4.0`) down to `~5.9%` (`0.8/13.6`) while improving outdoor multipath tolerance!' }
    ],
    architectureDetails: [
      'Why 4096-QAM (Wi-Fi 7) rarely boosts campus-wide average throughput: Moving from `1024-QAM` (10 bits) to `4096-QAM` (12 bits) yields only **`+20%`** raw bit density (`12/10`) yet demands **`~5–6 dB` higher SINR**—meaning it triggers only very close to the AP in clean 6 GHz line-of-sight cells.',
      'Trigger Frame & Buffer Status Report (BSR) overhead: UL OFDMA works only when the AP polls clients (`BSRP`), schedules RUs via **Basic Trigger Frame**, and receives synchronous replies aligned in timing and Tx power. For single-client bulk downloads, pure SU-OFDM with full `242/484/996` tones beats split RUs.',
      'Precondition & Risk Warning: Using `0.4 µs` Short GI (legacy `n/ac`) or `0.8 µs` GI (`ax/be`) in cavernous steel warehouses with long reflection paths (`delay spread > 0.8 µs`) increases inter-symbol interference (ISI) and CRC errors, forcing lower MCS rates.',
      'Deterministic Rollback: Keep GI adaptive/auto in Catalyst 9800 RF profiles; if outdoor or steel-hall packet captures show high FCS errors at steady RSSI, evaluate widening GI (`1.6/3.2 µs` on `ax/be`) or disabling Short GI inside a pilot profile.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect HE/EHT MCS & OFDMA Config (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Inspect global/profile 802.11ax OFDMA & BSS Coloring state
show wireless profile rf detailed RF-5G-OFFICE-EU | include ofdma|bss|guard|mcs
show ap name AP-EU-LAB-01 dot11 5ghz radio | include 11ax|OFDMA|Target|Color

! Inspect live client negotiated MCS index and guard interval
show wireless client mac-address 0050.56ab.cdef detail | include MCS|Data Rate|Guard|Bandwidth`
      },
      {
        title: 'Calculate Exact Single-Stream HE/EHT Raw PHY Rate — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `# Verify IEEE 802.11ax/be 20 MHz (234 data tones) raw PHY rate formula:
# Rate (Mbps) = N_sd * N_ss * N_bpscs * R / T_sym(us)
N_SD_20 = 234  # data subcarriers in 20 MHz 242-tone HE/EHT RU
table = [
    ("MCS 0  BPSK 1/2", 1, 1/2), ("MCS 5  64-QAM 2/3", 6, 2/3),
    ("MCS 7  64-QAM 5/6", 6, 5/6), ("MCS 9  256-QAM 5/6", 8, 5/6),
    ("MCS 11 1024-QAM 5/6", 10, 5/6), ("MCS 13 4096-QAM 5/6 (EHT)", 12, 5/6),
]
for name, bps, cr in table:
    r_08 = (N_SD_20 * 1 * bps * cr) / 13.6
    r_32 = (N_SD_20 * 1 * bps * cr) / 16.0
    print(f"{name:26s} | GI 0.8us: {r_08:6.2f} Mbps | GI 3.2us: {r_32:6.2f} Mbps")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python verifies exact IEEE 20 MHz `1SS` HE/EHT PHY rates: `MCS 0 = 8.60 / 7.31 Mbps`, `MCS 9 = 114.71 / 97.50 Mbps`, `MCS 11 = 143.38 / 121.88 Mbps`, and Wi-Fi 7 `MCS 13 (4096-QAM 5/6) = 172.06 / 146.25 Mbps`.',
    comparisonTable: {
      title: 'Selected HE/EHT MCS Indices (20 MHz, 1SS, GI = 0.8 µs vs Approximate SNR Need)',
      headers: ['MCS', 'Modulation (Bits/Tone)', 'Coding Rate', '1SS 20 MHz PHY Rate', 'Indicative Required SNR*'],
      rows: [
        ['`MCS 0`', 'BPSK (1)', '`1/2`', '`8.6 Mbps`', '`~4–6 dB` (robust edge)'],
        ['`MCS 4`', '16-QAM (4)', '`3/4`', '`51.6 Mbps`', '`~13–16 dB`'],
        ['`MCS 7`', '64-QAM (6)', '`5/6`', '`86.0 Mbps`', '`~22–25 dB`'],
        ['`MCS 9`', '256-QAM (8)', '`5/6`', '`114.7 Mbps`', '`~28–31 dB`'],
        ['`MCS 11`', '1024-QAM (10)', '`5/6`', '`143.4 Mbps`', '`~34–38 dB`'],
        ['`MCS 13` (EHT)', '4096-QAM (12)', '`5/6`', '`172.1 Mbps`', '`~40–45 dB` (short LOS)']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Wi-Fi 6E laptops sitting 10 m away never climb past MCS 7–8 even though signal is `-58 dBm`',
        causes: ['Noise floor or adjacent-channel bleed compresses SNR/SINR below the `~28–36 dB` needed for 256/1024-QAM.', 'Client adapter or AP radio running older driver/firmware bug clamping MCS fallback on high retries.'],
        resolution: ['Measure SINR and non-Wi-Fi/ACI utilization via spectrum analyzer; verify channel width isn’t adding excess noise (`80/160 MHz` penalty).']
      },
      {
        symptom: 'OFDMA appears enabled on Catalyst 9800 yet packet captures show mostly single-user frames',
        causes: ['Light traffic load (no queued multi-client packets simultaneously) or mostly legacy `802.11n/ac` clients ineligible for HE RUs.'],
        resolution: ['Remember OFDMA engages opportunistically under **contention/multi-user backlog**—generate concurrent small-packet load across HE clients to verify Trigger Frames.']
      }
    ],
    interviewQA: [
      { q: 'Why does Wi-Fi 6 OFDMA help a dense stadium more than Wi-Fi 5 SU-OFDM even at the exact same MCS rate?', a: 'B1-B2: It lets multiple clients share one transmission window instead of waiting turns for tiny packets. Senior Detail: In CSMA/CA, every tiny ACK or VoIP frame still incurs DIFS/backoff/preamble overhead (`~100–200 µs`). OFDMA splits the channel into `26/52/106-tone` RUs, amortizing preamble and contention overhead across multiple clients simultaneously.', difficulty: 'Principal' },
      { q: 'How much faster is Wi-Fi 7 `4096-QAM` than Wi-Fi 6 `1024-QAM` on the same channel width and streams?', a: 'B1-B2: Only 20% faster, and only right next to the AP. Senior Detail: `12 bits / 10 bits = 1.20×` (`+20%`). Because constellation spacing shrinks dramatically, `4096-QAM` demands roughly `+5–6 dB` higher SINR—meaning `160/320 MHz` widths and MLO dominate real Wi-Fi 7 speed jumps more than 4096-QAM.', difficulty: 'Principal' },
      { q: 'Why did `802.11ax` make OFDM symbols 4× longer (`12.8 µs` vs `3.2 µs`)?', a: 'B1-B2: Longer symbols make Guard Interval waste much smaller and help fight echoes outdoors. Senior Detail: Subcarrier spacing narrowed `4×` (`312.5 kHz` → `78.125 kHz`), keeping the same bandwidth with 4× more tones. A `0.8 µs` GI consumes only `5.9%` overhead (`vs 20%` in `802.11a/g/n`), while `3.2 µs` GI resists severe industrial/outdoor multipath.', difficulty: 'Principal' },
      { q: 'Does enabling `OFDMA` automatically fix one slow `802.11b` client dragging down the channel?', a: 'B1-B2: No—legacy clients cannot use OFDMA RUs. Senior Detail: OFDMA only schedules `802.11ax/be` (`HE`/`EHT`) stations. Legacy `802.11a/b/g/n/ac` clients still contend using classic CSMA/CA for the entire channel width—you must disable legacy low data rates separately.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: MCS Rate Calculator & Guard Interval Efficiency Analysis',
      objectives: ['Reproduce IEEE 802.11ax/be rates from first principles', 'Calculate exact GI overhead percentage across generations'],
      steps: [
        'Extend the Python script to `40 MHz` (`468` data tones), `80 MHz` (`980` tones), and `2SS` (`×2`) and cross-check against `mcsindex.com` formulas.',
        'Compute GI overhead ratio: `GI / (DFT + GI)` for `802.11ac` (`0.8/4.0`, `0.4/3.6`) vs `802.11ax` (`0.8/13.6`, `1.6/14.4`, `3.2/16.0`).',
        'Explain why `MCS 11` requires `~10–12 dB` higher SINR than `MCS 7` despite identical bandwidth.'
      ]
    },
    references: [
      { label: 'IEEE 802.11 Standard Portal', url: REFS.ieee80211 },
      { label: 'IEEE 802.11 Working Group (ax/be amendments)', url: REFS.ieee80211wg }
    ]
  });

  // =========================================================================
  // 8. PHY rate vs TCP/app throughput, CSMA/CA overhead, airtime utilization formula
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-phy-vs-app-airtime',
    title: 'PHY Rate vs Real TCP/App Throughput, CSMA/CA Overhead & Airtime Utilization Math',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Bridge the gap between advertised PHY rate (`1200 Mbps`) and real TCP goodput (~`50–65%` single-client ideal, much less with contention), model CSMA/CA overhead step-by-step, and calculate per-client airtime utilization.',
    tags: ['PHY Rate', 'Goodput', 'TCP', 'CSMA/CA', 'Airtime Utilization', 'A-MPDU', 'Block ACK'],
    overview: 'Wi-Fi is **half-duplex, shared-medium, contention-based** (`CSMA/CA`). Even a single clean `2×2` Wi-Fi 6 laptop associated at `1201 Mbps` PHY rate typically achieves only **`~600–750 Mbps` TCP goodput** because every transaction pays fixed overhead: PHY preamble, `SIFS`, `DIFS/AIFS`, random backoff slots, frame headers, `Block ACK`, retries, and beacon/probe airtime. **Airtime**, not client count, is the true capacity currency of Wi-Fi.',
    keyConcepts: [
      { term: 'Half-Duplex Overhead & Typical Efficiency Ratio', detail: 'In ideal low-interference single-client bursts with heavy `A-MPDU` aggregation, MAC/TCP efficiency reaches `~55–70%` of PHY rate. Without aggregation, on small VoIP/IoT frames, or at slow rates (`6–12 Mbps`), efficiency collapses to **`<10–30%`** because fixed preamble/contention durations dwarf payload airtime!' },
      { term: 'CSMA/CA Timing Budget (AIFS/DIFS, Slot, SIFS, ACK)', detail: 'Each frame sequence pays: `DIFS/AIFS` (`34 µs` for BE in 5/6 GHz, `9 µs` slot time × average backoff `~67.5 µs` at CWmin=15) + `PHY preamble (~40–52 µs)` + `Data Payload` + `SIFS (16 µs)` + `ACK/Block ACK`. **Airtime is dominated by the slowest sender**, not the fastest!' },
      { term: 'Airtime Utilization Formula (Per Flow & Aggregate)', detail: '`Airtime_Client = (Payload_Bits / Effective_PHY_bps) + Overhead_per_TXOP`. Total channel utilization = sum of **Tx + Rx + Co-Channel Neighbor + Non-Wi-Fi Busy**. Note: **30 slow `6 Mbps` legacy frames can consume the exact same airtime as 100 fast `200+ Mbps` bursts**—causing congestion at low Mbps!' }
    ],
    architectureDetails: [
      'Classic capacity design fallacy: Dividing AP `1201 Mbps` PHY by `10 Mbps` per user to claim "120 simultaneous HD users" ignores half-duplex sharing, real `50%` efficiency (`~600 Mbps`), co-channel reuse, management overhead (`~10–15%`), and heterogeneous client MCS mix.',
      'Airtime fairness vs throughput: A single distant client falling back to `6 Mbps` (without minimum basic rate enforcement or roaming) eats `20×` more airtime per `1500-byte` frame than a nearby `120 Mbps` client—dragging down *every* neighbor sharing the channel.',
      'Precondition & Risk Warning: Never judge radio saturation purely by `Mbps` traffic graphs (`SNMP` byte counters). A channel moving only `15 Mbps` total can hit **`>80%` airtime utilization** if crowded with low-rate beacons, multicast, probes, retries, or distant IoT sensors.',
      'Deterministic Rollback: Benchmark airtime utilization (`show ap auto-rf`, Ekahau/tshark) before changing EDCA/WMM, `A-MPDU` limits, or data-rate floors; restore original WMM/EDCA profile immediately if voice MOS or latency regresses.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect Channel Utilization Breakdown (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Breakdown Total Utilization = Tx + Rx + Interference (CCI + Non-Wi-Fi)
show ap name AP-EU-LAB-01 auto-rf dot11 5ghz | include Channel Utilization|Tx|Rx|Interference|Noise
show ap dot11 5ghz load-info

! Check top low-rate clients burning disproportionate airtime
show wireless client summary | include 6M|11M|12M|24M`
      },
      {
        title: 'Airtime Cost Simulator (Small vs Aggregated Frames) — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `def single_frame_eff_pct(payload_bytes: int, phy_mbps: float, overhead_us: float = 160.0) -> tuple[float, float]:
    payload_us = (payload_bytes * 8.0) / phy_mbps
    total_us = payload_us + overhead_us
    goodput_mbps = (payload_bytes * 8.0) / total_us
    return goodput_mbps, (goodput_mbps / phy_mbps) * 100.0

for label, bytes_len, phy in [
    ("VoIP small frame @ 6 Mbps",    200,   6.0),
    ("VoIP small frame @ 143 Mbps",  200, 143.4),
    ("Unagg 1500B @ 143 Mbps",      1500, 143.4),
    ("A-MPDU 64KB burst @ 143 Mbps",65536, 143.4),
]:
    gp, eff = single_frame_eff_pct(bytes_len, phy)
    print(f"{label:30s} -> Goodput: {gp:6.2f} Mbps ({eff:4.1f}% of PHY)")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python illustrates why aggregation dominates efficiency: `200 B @ 143.4 Mbps` achieves only **`9.35 Mbps` (`6.5%` efficiency)** due to fixed `160 µs` overhead, whereas a `64 KB A-MPDU @ 143.4 Mbps` reaches **`137.39 Mbps` (`95.8%` raw L2 frame ratio before retries/TCP ACKs)**.',
    comparisonTable: {
      title: 'Illustrative Real TCP Goodput vs Advertised PHY Rate (Single Clean Client, 1SS–2SS)',
      headers: ['Scenario', 'Link PHY Rate', 'Indicative TCP Goodput*', 'Primary Bottleneck'],
      rows: [
        ['`802.11ax` 20 MHz 2SS (MCS 11)', '`286.8 Mbps`', '`~170–210 Mbps`', 'Half-duplex overhead, TCP ACKs, beacons'],
        ['`802.11ax` 40 MHz 2SS (MCS 11)', '`573.5 Mbps`', '`~340–420 Mbps`', 'CSMA/CA contention & A-MPDU size'],
        ['`802.11ax` 80 MHz 2SS (MCS 11)', '`1201 Mbps`', '`~650–800 Mbps`', 'Client CPU, SIFS/Block ACK, CCI'],
        ['`802.11be` 160 MHz 2SS (MCS 13)', '`2882 Mbps`', '`~1.5–2.1 Gbps`', '2.5G/5G mGig uplink, clean 6 GHz SNR'],
        ['25× VoIP/IoT phones (`200B` pkt)', '`54–144 Mbps`', '`~2–5 Mbps` total bytes!', 'Fixed preamble/AIFS/backoff airtime dominates']
      ]
    },
    troubleshooting: [
      {
        symptom: 'AP reports `78%` channel utilization even though switch uplink port shows only `18 Mbps` aggregate traffic',
        causes: ['Excessive management/beacon airtime from 8+ SSIDs on low basic rates, heavy multicast/broadcast (`ARP`/`mDNS`), retries (`>25%`), or tiny IoT packets burning fixed preamble overhead.'],
        resolution: ['Reduce SSIDs (`≤3–4` ideal), raise minimum basic rate to `12/24 Mbps` (after legacy audit), convert broadcast/multicast appropriately, and check `retry` percentages.']
      },
      {
        symptom: 'Speedtest app hits `110 Mbps` over `286 Mbps` 20 MHz PHY and user claims AP is defective',
        causes: ['Expecting full-duplex Ethernet efficiency (~94%) instead of half-duplex Wi-Fi efficiency (~55–65% best case, lower with neighbors).'],
        resolution: ['Check channel utilization, RSSI/MCS, and active neighbor traffic; `~160–200 Mbps` is physically normal for clean `286 Mbps` PHY (and `110 Mbps` is normal with modest contention).']
      }
    ],
    interviewQA: [
      { q: 'Why does a laptop showing "1201 Mbps link speed" only download at ~650 Mbps in iPerf3?', a: 'B1-B2: Wi-Fi is half-duplex and spends lots of time taking turns and acknowledging packets. Senior Detail: `1201 Mbps` is the unidirectional raw PHY rate. Subtract `AIFS/DIFS`, random backoff, PHY preambles, `SIFS + Block ACK` (reverse direction), TCP ACK packets, retries, and beacons—real single-client TCP goodput typically settles around `55–68%` of PHY in a clean cell.', difficulty: 'Senior' },
      { q: 'How can an AP reach 80% airtime utilization while passing only 15 Mbps of user data?', a: 'B1-B2: Lots of small or slow packets eat time without moving many bytes. Senior Detail: Fixed overhead (`~150+ µs` per TXOP) makes small frames (IoT, VoIP, probes) hugely airtime-expensive, compounded by low-rate beacons (8 SSIDs @ 6/1 Mbps), retries, multicast, and co-channel neighbor transmissions.', difficulty: 'Principal' },
      { q: 'Why is `A-MPDU` frame aggregation critical to modern Wi-Fi gigabit speeds?', a: 'B1-B2: It bundles dozens of packets behind one single radio preamble and acknowledgment. Senior Detail: Without aggregation, a `1500-byte` frame at `1201 Mbps` takes only `10 µs` of payload while wasting `~150 µs` on overhead (`6%` efficiency!). Aggregating `64 KB–1 MB` turns overhead from `94%` down to `<10–20%`.', difficulty: 'Principal' },
      { q: 'Why do wireless capacity planners budget *airtime per client* instead of counting "50 users per AP"?', a: 'B1-B2: Different apps and signal strengths consume completely different amounts of airtime. Senior Detail: Five video-conferencing users at edge `MCS 2` can consume more airtime than fifty email users at `MCS 9` near the AP. Airtime modeling sums `(bytes / PHY_rate) + fixed_overhead + retries` against a safe channel budget (often targeting `≤50–70%` busy for latency-sensitive apps).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Capacity Airtime Budget Spreadsheet',
      objectives: ['Convert app requirements (Mbps + packet size) into airtime %', 'Prove impact of slow legacy edge clients'],
      steps: [
        'Run the Python airtime script comparing `200 B` vs `1500 B` vs `64 KB A-MPDU` at `6 Mbps` and `143.4 Mbps`.',
        'Model 30 warehouse scanners (`50 kbps`, `250 B` frames, avg `24 Mbps` PHY) vs 15 Teams laptops (`2 Mbps`, `1200 B` frames, avg `143 Mbps` PHY) sharing one `20 MHz` channel.',
        'Check total projected airtime including `12%` beacon/probe/management overhead and decide if a second AP/channel is required.'
      ]
    },
    references: [
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp },
      { label: 'IEEE 802.11 Standard Portal', url: REFS.ieee80211 }
    ]
  });

  // =========================================================================
  // 9. Co-channel contention vs ACI, hidden node/RTS-CTS, near-far effect
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-cci-aci-hidden-nearfar',
    title: 'CCI (Co-Channel Contention) vs ACI, Hidden Node (RTS/CTS) & Near-Far Effect',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Diagnose polite contention (`CCI`) vs destructive spectral collisions (`ACI`), evaluate when `RTS/CTS` helps vs hurts hidden nodes, and spot near-far receiver desensitization in mixed-power deployments.',
    tags: ['CCI', 'ACI', 'Hidden Node', 'RTS/CTS', 'Near-Far', 'OBSS-PD', 'BSS Coloring'],
    overview: 'Not all Wi-Fi "interference" behaves the same! **Co-Channel Interference (CCI / better termed Co-Channel Contention)** makes neighboring BSSs politely pause transmission via CSMA/CA—throttling throughput without corrupting frames. **Adjacent-Channel Interference (ACI)** overlaps partially in spectrum, *bypassing* preamble decoding so frames collide mid-air as garbage! Add **hidden nodes** (two clients blind to each other talking to one AP) and the **near-far effect** (a screaming client next to the AP drowning out a quiet distant client), and channel efficiency collapses.',
    keyConcepts: [
      { term: 'CCI (Polite Contention) vs ACI (Destructive Overlap)', detail: 'In **CCI** (same channel), stations decode 802.11 preambles (`PD ≈ -82 dBm` for valid Wi-Fi frames) and defer politely—raising airtime wait time (`+delay`) but keeping CRC errors low. In **ACI** (e.g., 2.4 GHz ch 3 vs ch 1/6, or 5/6 GHz secondary channel collisions), stations treat overlap as energy noise (`ED ≈ -62 dBm`), transmit simultaneously, and cause **destructive collisions / CRC spikes**.' },
      { term: 'Hidden Node Problem & RTS/CTS Protection Trade-Off', detail: 'Client A and Client B both hear the AP but cannot hear each other (brick pillar or wide cell). Both sense idle medium and collide at the AP. **`RTS/CTS`** forces the AP to echo a short `CTS` frame carrying a `NAV` duration vector heard by both clients. *Trade-off:* adds fixed control-frame airtime overhead on **every** frame exceeding the threshold (`dot11 rts-threshold`).' },
      { term: 'Near-Far Effect & 802.11ax Spatial Reuse (BSS Coloring / OBSS-PD)', detail: 'A client 1 m from the AP arrives at `-35 dBm` while a far client arrives at `-78 dBm` (`43 dB` dynamic gap)—the loud signal triggers AGC/receiver desensitization, masking the weak station during collisions. Meanwhile, **`802.11ax` BSS Coloring + OBSS-PD** lets APs ignore *weak* distant co-channel neighbors (`-82` up to `-62 dBm` threshold) to improve spatial reuse cautiously.' }
    ],
    architectureDetails: [
      'Classic 2.4 GHz sin ("1-3-5-7-9" or "2/4/8"): Using non-standard overlapping channels in 2.4 GHz converts harmless polite CCI into brutal ACI collisions, hurting **both** your own SSIDs and neighboring tenants!',
      'Wi-Fi 5/6/7 `40/80/160 MHz` hidden ACI trap: If AP1 runs `ch 36` primary (`80 MHz = 36–48`) and AP2 accidentally picks `ch 44` primary (`20 MHz` or `80 MHz`), their secondary/primary subchannels collide asymmetrically—only the primary `20 MHz` carries full CSMA/CA protection!',
      'Precondition & Risk Warning: Never blindly lower `RTS/CTS` threshold to `256 bytes` globally across a healthy high-density office—adding `RTS + SIFS + CTS + SIFS` before every small frame degrades total channel throughput measurably. Reserve lowered RTS thresholds for verified hidden-node zones (long aisles, split rooms, high `CRC/retry` on uplink only).',
      'Deterministic Rollback: Record baseline `RTS threshold` (default `2347 bytes` off) and `OBSS-PD` setting in Catalyst 9800 RF profile; revert to defaults if packet captures show RTS/CTS frame inflation or higher retry rates after adjustment.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect CCI/ACI & Tune RTS Threshold (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Spot CCI neighbors seen on identical channel (above -82 dBm) vs ACI bleed
show ap name AP-EU-LAB-01 auto-rf dot11 5ghz | include Neighbor|Channel|Interference|Utilization

! Configure RTS threshold cautiously ONLY on a pilot RF profile with verified hidden nodes
wireless profile rf RF-WH-HIDDEN-TEST 5ghz
 rts-threshold 1000
end
! Rollback:
! no rts-threshold`
      },
      {
        title: 'Tshark Reference — Detect Hidden-Node Retries & RTS/CTS Ratio (Simulated)',
        platform: 'Wireshark / tshark 4.4+ (Monitor Mode Capture) (Simulated)',
        code: `# Check uplink vs downlink retry spikes (hidden node hits AP Rx = client UL retries!)
tshark -r warehouse_aisle.pcapng -Y "wlan.fc.retry == 1 && wlan.fc.tods == 1" | wc -l
tshark -r warehouse_aisle.pcapng -Y "wlan.fc.type_subtype == 0x1b || wlan.fc.type_subtype == 0x1c" | wc -l`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. High `wlan.fc.tods == 1 && wlan.fc.retry == 1` (uplink retries) paired with normal downlink RSSI points toward hidden nodes or uplink interference. Enabling `rts-threshold 1000` causes `0x1b` (RTS) / `0x1c` (CTS) control exchanges before frames >1000 bytes.',
    comparisonTable: {
      title: 'CCI vs ACI vs Hidden Node vs Near-Far Diagnostic Matrix',
      headers: ['Phenomenon', 'Root Cause', 'Retry / FCS Pattern', 'Primary Mitigation'],
      rows: [
        ['**CCI** (Co-Channel)', '2+ APs sharing same channel hearing ≥`-82 dBm`', 'High latency/airtime busy; **low** CRC spikes', 'Reduce AP Tx power, tighten channel reuse, directional antennas'],
        ['**ACI** (Adjacent-Ch)', 'Overlapping partial channel spectral masks (`ch 1 vs 3`)', '**High** retries & CRC errors; unpredictable drops', 'Enforce strict `1/6/11` (2.4 GHz) and non-overlapping 5/6 GHz plans'],
        ['**Hidden Node**', 'Two clients hear AP, blocked from hearing each other', 'Heavy **uplink** collisions while downlink seems OK', 'Fix AP placement/line-of-sight first; targeted `RTS/CTS` second'],
        ['**Near-Far Effect**', 'Very close high-power client masks weak distant client', 'Distant clients drop frames when loud peer bursts', 'Align AP cell size, tune Tx power symmetry, proper AP density']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Two warehouse pickers at opposite ends of a rack aisle get 35% packet loss whenever both run uploads simultaneously, even though each works fast alone',
        causes: ['Classic hidden-node geometry: metal rack corners or distance prevent Client A and B from sensing each other’s carrier, while both reach the center AP.'],
        resolution: ['Reposition APs for mutual line-of-sight / smaller cells; if structural steel remains unavoidable, pilot `rts-threshold` on the affected RF profile and verify retry drop.']
      },
      {
        symptom: 'Neighboring tenant moved onto 2.4 GHz `ch 4` and your `ch 1` and `ch 6` SSIDs suddenly experience severe CRC errors',
        causes: ['Adjacent-channel interference bypassing polite CSMA/CA preamble detection (`ED` vs `PD` mismatch).'],
        resolution: ['Coordinate `1/6/11` channel alignment with the building neighbor if cooperative; otherwise steer enterprise devices completely onto 5 GHz / 6 GHz.']
      }
    ],
    interviewQA: [
      { q: 'Why do experienced Wi-Fi engineers say "CCI is better than ACI"?', a: 'B1-B2: On the same channel, APs politely take turns; on overlapping channels, they talk over each other and corrupt data. Senior Detail: In **CCI**, stations decode IEEE 802.11 preambles (`PD ≈ -82 dBm`) and defer nicely via CSMA/CA—losing throughput but minimizing retries. In **ACI**, overlapping spectrum cannot be decoded cleanly, triggering collisions only above energy-detect (`ED ≈ -62 dBm`), causing massive retry/FCS storms.', difficulty: 'Senior' },
      { q: 'How does `RTS/CTS` mitigate a hidden node, and what is its hidden cost?', a: 'B1-B2: The client asks permission, and the AP broadcasts a "quiet" timer that everyone hears. Senior Detail: Client A sends `RTS` → AP replies `CTS` carrying a `NAV` duration vector heard by hidden Client B, silencing B until Data + ACK finishes. Cost: every protected frame pays extra `RTS + SIFS + CTS + SIFS` airtime overhead.', difficulty: 'Senior' },
      { q: 'What is `PD` (`-82 dBm`) vs `ED` (`-62 dBm`) in Clear Channel Assessment (CCA)?', a: 'B1-B2: Wi-Fi is 20 dB more sensitive to other Wi-Fi signals than to non-Wi-Fi noise. Senior Detail: **Preamble Detect (`PD`)** defers at ~`-82 dBm` for valid 20 MHz 802.11 frames. **Energy Detect (`ED`)** defers at ~`-62 dBm` for unrecognizable RF energy (microwaves, radar, ACI bleed)—explaining why ACI and weak non-Wi-Fi sources corrupt frames rather than politely sharing airtime.', difficulty: 'Principal' },
      { q: 'What happens if you turn `OBSS-PD` spatial reuse aggressiveness up too high in an office?', a: 'B1-B2: APs talk at the same time as neighbors too easily, causing collisions. Senior Detail: Raising `OBSS-PD` from `-82 dBm` toward `-62 dBm` increases simultaneous transmissions, which helps *only* if your own clients maintain strong SNR margins over the ignored co-channel neighbor—otherwise frame errors jump.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Classify CCI vs ACI vs Hidden Node From Packet/Metric Symptoms',
      objectives: ['Differentiate polite deferral from destructive corruption', 'Quantify RTS/CTS overhead impact'],
      steps: [
        'Calculate extra airtime % added by `RTS/CTS` (~`110 µs` at `6 Mbps` control rate) on a `1500 B` frame at `143 Mbps` (`~84 µs` data!).',
        'Build a 3-row troubleshooting triage table separating CCI (`low CRC, high busy`), ACI (`high CRC, non-standard channel`), and hidden node (`UL retries >> DL retries`).',
        'Verify non-overlapping 2.4 GHz channel edges (`ch 1: 2401–2423`, `ch 6: 2426–2448`, `ch 11: 2451–2473 MHz`).'
      ]
    },
    references: [
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp },
      { label: 'IEEE 802.11 Standard Portal', url: REFS.ieee80211 }
    ]
  });

  // =========================================================================
  // 10. Cell overlap, sticky clients, asymmetric client tx power, band steering caveats
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-cell-overlap-sticky-asymmetry',
    title: 'Cell Overlap Design, Sticky Clients, Asymmetric Tx Power & Band Steering Caveats',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Engineer predictable roaming handoffs without drowning the floor in co-channel overlap, resolve sticky-client clinginess cleanly, balance AP-to-client Tx power asymmetry, and avoid fragile band-steering side effects.',
    tags: ['Roaming', 'Cell Overlap', 'Sticky Client', 'Tx Power Asymmetry', 'Band Steering', '802.11k/v/r'],
    overview: 'Roaming is a **client-side decision**—the AP can advise (`802.11k/v`, `BSS Transition Management`), optimize cell edges (`TPC`/power tuning), or reluctantly deauth (last resort!), **never force** smooth client roaming safely. Too little cell overlap creates dead zones between APs; too much overlap (or APs blasting `23 dBm` while scanners whisper `11 dBm`) causes **sticky clients** clinging to distant APs at `6 Mbps` and wreaking havoc on voice/video.',
    keyConcepts: [
      { term: 'Cell Overlap Targets (Design Heuristic, Not Absolute Law)', detail: 'Common enterprise planning heuristics cite **`~15–20%` edge overlap** for data/mobility and **`~20–30%`** for VoWi-Fi/fast-moving warehouse scanners (measuring overlap at the target handoff boundary such as `-65 to -67 dBm`, NOT `-85 dBm`!). Remember: secondary AP visibility (`2nd AP ≥ -67 to -72 dBm`) matters more than exact circles drawn on flat CAD floors.' },
      { term: 'Sticky Clients & Client-Vendor Roam Triggers', detail: 'Every OS uses proprietary roam triggers: e.g., Apple iOS historically scans around `-70 dBm` and switches when a candidate AP beats the current AP by `~8–12 dB`; some Windows/Android/IoT scanners cling down to `-80 dBm` until frames drop! Over-powered APs keep the client above its trigger longer than desired—locking it to a distant slow AP.' },
      { term: 'Asymmetric AP-vs-Client Tx Power & Band Steering Caveats', detail: 'If AP Tx = `20 dBm` and client Tx = `12 dBm`, client thinks signal is great (`-65 dBm`) and stays glued while its weak `12 dBm` uplink collapses! **Band Steering** (delaying/suppressing 2.4 GHz probe responses) can **break** slow IoT devices, delay roaming/reconnection by seconds, and fail entirely for clients probing directly via unicast/cached BSSID—prefer clean RF power balance (`5/6 GHz` slightly higher/matching effective cell edge vs `2.4 GHz`) and `802.11v BTM` instead.' }
    ],
    architectureDetails: [
      'Why AP power should track *client* transmit power: Setting AP 5 GHz power around **`11–17 dBm`** in dense indoor offices (while keeping 2.4 GHz **`~6–9 dB` lower** to account for lower FSPL/wall loss!) encourages balanced bidirectional cells and natural 5/6 GHz client preference *without* deceptive probe suppression.',
      'Dangerous anti-pattern — aggressive `client kick / min-RSSI deauth`: Forcing disconnects via hard RSSI kick thresholds often causes IoT/voice ping-pong loops or brief call drops because the client immediately tries reconnecting to the same AP if its driver hates alternatives.',
      'Precondition & Risk Warning: Before modifying `band-select` / `ClientLink` / `RX-SOP` thresholds or aggressive `802.11v` disassociation timers, test specifically against your oldest barcode scanners, medical tablets, and macOS/iOS devices in a pilot zone.',
      'Deterministic Rollback: Export baseline RF profile + WLAN `802.11k/v/r` parameters before tuning; disable `band-select` or reset `tx-power` max/min bounds inside the pilot RF tag immediately if roam drop events or join latencies increase.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Balanced 2.4 vs 5 GHz RF Power & 802.11k/v Check (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Verify TPC power range (example: 5 GHz higher floor than 2.4 GHz for natural steering)
wireless profile rf RF-5G-OFFICE 5ghz
 tx-power-control-thresh-v1 -67
 transmit-power-max 17
 transmit-power-min 11
end
wireless profile rf RF-24G-OFFICE 24ghz
 transmit-power-max 11
 transmit-power-min 5
end

! Inspect 802.11k Neighbor List & 802.11v BSS Transition (preferred over blind band steering)
show wlan name CORP-DOT1X | include Band Select|11k|11v|11r|BTM`
      },
      {
        title: 'Audit Sticky Clients Below -75 dBm — Catalyst 9800 CLI (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Find clients clinging far below healthy uplink SNR/RSSI thresholds
show wireless client summary detail
show ap name AP-FL2-EAST dot11 5ghz summary
show wireless stats client detail | include Roam|Deauth|Disassoc`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Setting 2.4 GHz AP power `~6 dB` lower than 5 GHz matches path-loss parity so dual-band clients naturally see stronger/equal 5 GHz RSSI without risking probe-suppression timeouts. `802.11k/v` neighbor reports shrink active roaming scan times.',
    comparisonTable: {
      title: 'Steering & Roam Optimization Mechanisms — Reliability vs Risk',
      headers: ['Mechanism', 'How It Works', 'Client Compatibility / Side Effects', 'Architect Recommendation'],
      rows: [
        ['**Balanced Tx Power** (`2.4 < 5 ≤ 6 GHz`)', 'Compensates for `~6–8 dB` band FSPL delta', '100% standards-safe; zero protocol tricks', '**First choice** on every enterprise design'],
        ['**`802.11k` Neighbor Reports**', 'AP hands client list of adjacent AP channels', 'Widely supported; slashes off-channel scan delay', '**Enable** on mobility WLANs'],
        ['**`802.11v` BSS Transition (BTM)**', 'AP politely suggests better BSSID (`load/RSSI`)', 'Honored by modern iOS/Android/Windows; optional', '**Enable** (keep disassoc timer conservative!)'],
        ['**Probe-Suppression Band Steering**', 'Delays/drops 2.4 GHz Probe Responses', 'Can break IoT/slow drivers, slow initial joins', '**Use sparingly**; avoid on critical scanner/OT SSIDs'],
        ['**Hard Min-RSSI Deauth / Kick**', 'AP forcibly kicks weak client', 'Causes VoIP drops & ping-pong reconnect loops', '**Last resort** only after physical/power fixes fail']
      ]
    },
    troubleshooting: [
      {
        symptom: 'User walks 40 m down hallway and stays attached to AP-01 at `-81 dBm` despite standing directly underneath AP-03 at `-48 dBm`',
        causes: ['Client driver aggressive stickiness (`Windows Roaming Aggressiveness = Lowest` or buggy firmware) or AP-01 running excessive Tx power preventing roam trigger.'],
        resolution: ['Verify `802.11k/v` enabled, balance AP Tx power down to match client class, and update client WLAN driver / tune Windows roaming aggressiveness only if fleet-managed.']
      },
      {
        symptom: 'Legacy warehouse handheld scanners fail to join or take 10+ seconds after enabling band steering on the dual-band SSID',
        causes: ['AP suppressed `2.4 GHz` probe responses waiting for a `5 GHz` probe that a `2.4 GHz-only` scanner can never send (or timed out before retrying).'],
        resolution: ['Disable band steering on the scanner WLAN (or separate into dedicated 5 GHz-only corporate/scanner SSIDs where client hardware supports 5 GHz cleanly).']
      }
    ],
    interviewQA: [
      { q: 'Who makes the final decision to roam in Wi-Fi—the AP, the WLC, or the client?', a: 'B1-B2: Always the client. Senior Detail: IEEE 802.11 leaves roaming algorithms proprietary to the client driver. The Catalyst 9800 shapes *RF incentives* (Tx power balance, cell overlap) and sends **hints** (`802.11k` neighbor lists, `802.11v` BTM requests). Hard kicking (`deauth`) is disruptive and only a crude last resort.', difficulty: 'Senior' },
      { q: 'Why do enterprise designs commonly run 2.4 GHz radios 6–9 dB lower Tx power than 5 GHz radios?', a: 'B1-B2: Because 2.4 GHz naturally travels much farther than 5 GHz. Senior Detail: Free-space path loss alone is `~6.6 dB` lower at 2.4 GHz (`plus` lower wall loss). Equal Tx power creates giant 2.4 GHz cells that drown clients in CCI and lure dual-band laptops away from faster 5 GHz cells.', difficulty: 'Senior' },
      { q: 'Why can "100% overlapping full-power APs" destroy roaming instead of improving it?', a: 'B1-B2: If every AP screams across the whole floor, clients hear everything loudly and never realize they should switch—and everyone waits in line on the same channel. Senior Detail: Oversized cells keep clients above roam thresholds (`-68 dBm`) far from the nearest AP, inflate CCI contention, and amplify AP-vs-client power asymmetry.', difficulty: 'Principal' },
      { q: 'Why does aggressive probe-suppression band steering backfire on real networks?', a: 'B1-B2: It pretends the 2.4 GHz AP doesn’t exist briefly, which confuses picky devices. Senior Detail: Modern drivers may cache BSSIDs, connect via directed probes, or time out completely—especially IoT devices or older VoIP handsets—adding latency during fast roaming and breaking troubleshooting determinism.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Roaming Walk Audit & Power-Balance Plan',
      objectives: ['Map client roam trigger asymmetry', 'Design safe 2.4 / 5 / 6 GHz power differentials'],
      steps: [
        'Compare a smartphone vs laptop walking away from an AP: record the exact RSSI where each initiates a roam and the delta (`dB`) to the target AP.',
        'Draft a Catalyst 9800 `transmit-power-min/max` profile table for `2.4 GHz`, `5 GHz`, and `6 GHz` maintaining `~6 dB` 2.4→5 separation.',
        'Document why `802.11k/v` + balanced power should be piloted *before* considering `RX-SOP` or hard RSSI kicks.'
      ]
    },
    references: [
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 }
    ]
  });

  // =========================================================================
  // 11. Mandatory/basic vs supported rates, beacon airtime overhead, legacy b/g disablement
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-min-basic-data-rates',
    title: 'Mandatory/Basic vs Supported Data Rates, Beacon Airtime Overhead & Legacy b/g Pruning',
    level: 'Senior',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Calculate exact beacon and management-frame airtime overhead across SSID counts and basic rates (`1` vs `12` vs `24 Mbps`), disable obsolete `802.11b` DSSS/CCK rates safely, and shrink cell edges cleanly.',
    tags: ['Data Rates', 'Basic Rate', 'Mandatory Rate', 'Beacon Overhead', '802.11b', 'SSID Sprawl'],
    overview: 'Every AP broadcasts a **Beacon frame** every **`102.4 ms`** (`100 TU`, ~10 times/second) **per SSID, per radio**—at the **lowest configured mandatory/basic rate!** Leave `1 Mbps` (`802.11b` DSSS) enabled with 6 SSIDs across 3 co-channel APs, and beacons *alone* can swallow **`30–50%+` of all 2.4 GHz airtime** before a single user transfers a byte. Pruning legacy rates shrinks cell bloat, boosts roaming, and frees dramatic airtime.',
    keyConcepts: [
      { term: 'Mandatory (Basic) vs Supported vs Disabled Rates', detail: '**Mandatory** rates *must* be supported by a client to associate—and govern the speed of **beacons, multicast, broadcast, and probe responses** (lowest mandatory rate wins!). **Supported** rates may be used for unicast data if negotiated. **Disabled** rates cannot be used at all.' },
      { term: 'Beacon Airtime Formula (`SSIDs × Co-Ch APs × Frame Duration`)', detail: 'Each `~250–350 byte` beacon at `1 Mbps` (+`192 µs` DSSS preamble!) eats **`~2,500–3,000 µs` (`2.5–3 ms`)**. At `12 Mbps` OFDM (`~20 µs` preamble), the same beacon takes only **`~250–300 µs`**—a **`~10×` airtime reduction!** Multiply by `10 beacons/sec × SSID count × visible co-channel APs` to find silent capacity theft.' },
      { term: 'Legacy `802.11b` Protection Mechanism Penalty (`ERP/CTS-to-Self`)', detail: 'Allowing even one `802.11b` client (or enabling `1/2/5.5/11 Mbps`) forces `802.11g/n/ax` APs into **ERP protection mode** (`CTS-to-Self` or `RTS/CTS` before every OFDM frame), dragging down **every** modern client on the channel even when the legacy device is mostly idle!' }
    ],
    architectureDetails: [
      'Cell-boundary shaping side effect: Raising the lowest mandatory rate (e.g., `12 Mbps` or `24 Mbps` on 5 GHz) physically shrinks the usable cell perimeter because distant weak clients (`SNR < ~10–15 dB`) can no longer decode beacons—reducing sticky clients naturally!',
      'SSID limit discipline: Best practice keeps **`≤3–4` SSIDs** per radio (using `802.1X` dynamic VLAN/SGT assignment via ISE/RADIUS instead of spawning one SSID per department!). Remember Catalyst 9800 Wi-Fi 6E/7 `6 GHz` radios also enforce stricter maximum WLAN counts (`up to 8` on 6 GHz per Cisco guidance).',
      'Precondition & Risk Warning: Before disabling `1, 2, 5.5, 11 Mbps` in `2.4 GHz` or setting `24 Mbps` mandatory in `5 GHz`, **audit legacy clients** (old medical infusion pumps, warehouse printers, ancient IoT sensors, PLC gateways) and check for Cisco AP-specific caveats (some older IOS-XE versions/ISSU docs advise confirming minimum supported rate requirements before pruning `6 Mbps` on 5 GHz!).',
      'Deterministic Rollback: Export `show running-config` for the wireless RF profile before adjusting `rate` commands; if a critical OT/printer stops associating during change window, restore `11 Mbps` (or `6 Mbps` mandatory on 5 GHz) inside that targeted site RF profile within seconds.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Prune Legacy Rates Safely (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! 2.4 GHz: disable 802.11b (1, 2, 5.5, 11 Mbps) -> 12 Mbps mandatory, 18-54 supported
wireless profile rf RF-24G-CLEAN 24ghz
 rate RATE_1M disable
 rate RATE_2M disable
 rate RATE_5_5M disable
 rate RATE_11M disable
 rate RATE_12M mandatory
 rate RATE_24M supported
end

! 5 GHz: common enterprise baseline -> 12 Mbps mandatory (or 24M in ultra-dense venues)
wireless profile rf RF-5G-CLEAN 5ghz
 rate RATE_6M disable
 rate RATE_9M disable
 rate RATE_12M mandatory
 rate RATE_24M mandatory
end`
      },
      {
        title: 'Beacon Airtime Calculator (1 vs 6 vs 12 vs 24 Mbps) — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `def beacon_airtime_pct(num_ssids: int, co_ch_aps: int, rate_mbps: float, beacon_bytes: int = 300) -> float:
    preamble_us = 192.0 if rate_mbps in (1.0, 2.0, 5.5, 11.0) else 44.0  # DSSS/CCK vs OFDM approx + DIFS/SIFS margin
    frame_us = preamble_us + ((beacon_bytes * 8.0) / rate_mbps)
    total_us_per_sec = num_ssids * co_ch_aps * 9.7656 * frame_us  # 102.4 ms TU = 9.7656/s
    return (total_us_per_sec / 1e6) * 100.0

for rate in [1.0, 6.0, 12.0, 24.0]:
    pct = beacon_airtime_pct(num_ssids=6, co_ch_aps=3, rate_mbps=rate)
    print(f"6 SSIDs, 3 co-ch APs @ {rate:4.1f} Mbps -> Beacon Airtime ONLY: {pct:5.2f}%")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python shows `6 SSIDs × 3 co-channel APs`: `@ 1 Mbps` consumes **`45.55%` of total channel airtime JUST on beacons!** Raising lowest mandatory rate to `12 Mbps` drops it to **`4.29%`**, and `24 Mbps` drops it to **`2.53%`**.',
    comparisonTable: {
      title: 'Impact of Lowest Mandatory Rate & SSID Count (3 Co-Channel APs, 300 B Beacon)',
      headers: ['Lowest Mandatory Rate', '3 SSIDs Overhead', '6 SSIDs Overhead', '10 SSIDs Overhead', 'Legacy Impact'],
      rows: [
        ['`1 Mbps` (DSSS `b`)', '`~22.8%`', '`~45.6%`', '`~75.9%`', 'Catastrophic; triggers ERP protection'],
        ['`6 Mbps` (OFDM `a/g`)', '`~3.9%`', '`~7.8%`', '`~13.0%`', 'Safe baseline; slightly large cells'],
        ['`12 Mbps` (OFDM)', '`~2.1%`', '`~4.3%`', '`~7.1%`', 'Common enterprise sweet spot'],
        ['`24 Mbps` (OFDM)', '`~1.3%`', '`~2.5%`', '`~4.2%`', 'Dense venues; verify cell-edge coverage first']
      ]
    },
    troubleshooting: [
      {
        symptom: 'After disabling `1, 2, 5.5, 11 Mbps` on 2.4 GHz, a 12-year-old Zebra thermal label printer vanishes from the warehouse network',
        causes: ['Legacy `802.11b`-only hardware NIC cannot modulate OFDM rates (`6/12+ Mbps`).'],
        resolution: ['Prefer wired Ethernet or modern adapter upgrade; if forced to keep legacy device temporarily, isolate it to a single dedicated warehouse AP/zone RF profile instead of polluting all 200 APs.']
      },
      {
        symptom: 'Raising 5 GHz mandatory rate to `24 Mbps` creates sudden VoWi-Fi dead zones in stairwells',
        causes: ['Low-density fringe corridors (`-75 dBm`, `~14 dB` SNR) could maintain `6–12 Mbps` fallback links but fail to meet `24 Mbps` SNR margin.'],
        resolution: ['Step minimum mandatory rate back to `12 Mbps` (keeping `24 Mbps` supported) or add fill-in AP coverage in stairwells.']
      }
    ],
    interviewQA: [
      { q: 'Why do 6–8 SSIDs on a 2.4 GHz AP leaving 1 Mbps enabled cripple performance even when nobody is downloading anything?', a: 'B1-B2: Every SSID sends beacons 10 times per second at the slowest mandatory rate. Senior Detail: At `1 Mbps` (`192 µs` DSSS preamble), one `300 B` beacon consumes `~2.6 ms`. Across `6 SSIDs × 3 co-channel APs × ~9.77/s`, beacons alone eat **`~45%` of total airtime**, leaving almost nothing for user traffic and retries.', difficulty: 'Senior' },
      { q: 'What is the difference between a `mandatory` (basic) data rate and a `supported` data rate?', a: 'B1-B2: Mandatory rates are required to join and used for group/management frames; supported rates are optional faster unicast speeds. Senior Detail: If `12 Mbps` is mandatory and `6 Mbps` is disabled, every beacon, multicast/broadcast frame, and probe response transmits at `12 Mbps`, and any client incapable of `12 Mbps` cannot associate.', difficulty: 'Senior' },
      { q: 'Does disabling `802.11b` (`1, 2, 5.5, 11 Mbps`) fix *only* beacon overhead?', a: 'B1-B2: No—it also removes slow protection overhead and shrinks oversized cells. Senior Detail: Disabling `b` removes ERP `CTS-to-Self`/`RTS/CTS` protection frames triggered by legacy presence, speeds up multicast/broadcast traffic, and stops edge clients from hanging on at `1–2 Mbps` eating `20×+` extra airtime per packet.', difficulty: 'Principal' },
      { q: 'Why should an enterprise use 3–4 SSIDs with dynamic VLAN/ISE instead of 10 department SSIDs?', a: 'B1-B2: Every extra SSID adds management beacons that waste radio airtime for everyone. Senior Detail: Radio airtime is shared across all SSIDs on the same channel—multiple SSIDs do *not* create extra capacity! Combine roles onto one `802.1X` SSID with RADIUS Tunnel-Private-Group-ID / SGT enforcement (and keep 6 GHz well under its `8`-WLAN hardware cap).', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Beacon Airtime Audit & Legacy Device Exception Plan',
      objectives: ['Quantify SSID sprawl airtime cost', 'Build a safe rate-pruning rollout checklist'],
      steps: [
        'Run the Python beacon calculator for your own office SSID count (`e.g., 3 vs 5 vs 8`) across `1, 6, 12, 24 Mbps`.',
        'Check Catalyst 9800 `show wireless client summary` logic for identifying any client currently associated using `802.11b` (`CCK/DSSS`) before change day.',
        'Note one exception case where disabling `6 Mbps` on 5 GHz requires verifying AP/controller compatibility documentation first.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 },
      { label: 'Cisco Wi-Fi 7 & 6 GHz Migration Guide', url: REFS.ciscoWifi7Mig }
    ]
  });

  // =========================================================================
  // 12. DFS radar events, CAC/NOP, TPC, channel reuse plans in 2.4/5/6 GHz
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-dfs-tpc-channel-reuse',
    title: 'DFS Radar Events (CAC/NOP), TPC & Enterprise Channel Reuse Plans (2.4/5/6 GHz)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Master ETSI/FCC DFS state machines (CAC 60 s vs 10 min TDWR weather radar, 30-min NOP, Channel Move Time), TPC power-margin rules, and real non-overlapping channel reuse designs across 2.4, 5, and EU 6 GHz.',
    tags: ['DFS', 'CAC', 'NOP', 'TPC', 'TDWR', 'Channel Reuse', 'RRM', 'DCA'],
    overview: 'In **5 GHz**, most of the usable clean spectrum lives inside **DFS (Dynamic Frequency Selection)** bands (`UNII-2A`: ch 52–64, `UNII-2C`: ch 100–140/144) shared with military, aviation, and weather radar (**primary users**). Wi-Fi is a **secondary guest**: if radar pulses hit an AP, regulatory law forces it to vacate immediately! Understanding `CAC`, `NOP`, `TPC`, and false-positive radar triggers separates robust 5 GHz channel plans from mystery mid-day disconnects.',
    keyConcepts: [
      { term: 'DFS Timers: CAC, In-Service Monitoring, Move Time & NOP', detail: '**CAC (Channel Availability Check):** AP listens silently before transmitting (`60 seconds` standard; **`10 minutes`** on European weather radar `5600–5650 MHz`, ch `120/124/128` under ETSI EN 301 893!). **Channel Move Time:** vacate within `10 s` upon radar hit. **NOP (Non-Occupancy Period):** channel is blacklisted for **`30 minutes`** before re-checking.' },
      { term: 'TPC (Transmit Power Control) Regulatory Link', detail: 'Under ETSI EN 301 893, enabling **TPC** (`≥3 dB` backoff capability / dynamic control) unlocks the full **+3 dB EIRP ceiling**: UNII-2A `200 mW (23 dBm)` vs `100 mW (20 dBm)` without TPC; UNII-2C `1 W (30 dBm)` vs `500 mW (27 dBm)` without TPC. In enterprise Catalyst 9800 RRM, TPC also balances cell overlap automatically.' },
      { term: 'Channel Reuse Plans Across All Three Bands', detail: '**2.4 GHz (EU):** stick to **`1 / 6 / 11`** (3 channels — painful reuse!). **5 GHz (EU 20 MHz):** `36–48` (4 non-DFS) + `52–64` (4 DFS) + `100–140` (11 DFS, noting ch 120–128 10-min weather CAC & ch 144 country caveats) = **`19` non-overlapping 20 MHz channels** (no SRD 149–165 in standard EU indoor enterprise high-power!). **6 GHz (EU LPI 5945–6425 MHz):** `24×20 MHz`, `12×40 MHz`, `6×80 MHz`, `3×160 MHz`, `1×320 MHz` — **zero DFS**!' }
    ],
    architectureDetails: [
      'Avoid the "all-DFS disabled" mistake: Disabling DFS leaves only **4 channels** (`36, 40, 44, 48`) in Europe—guaranteeing crippling CCI in any multi-floor office or hospital! Instead, keep DFS enabled (optionally excluding `120/124/128` *only* near airports/weather stations where genuine radar hits happen constantly).',
      'Zero-Wait DFS / Secondary Radio CAC: Modern enterprise APs use dedicated scanning radios or off-channel monitoring (`Zero-Wait DFS`) to pre-clear backup DFS channels continuously, minimizing client interruption on real radar hits.',
      'Precondition & Risk Warning: Never deploy `ch 120–128` blindly in emergency/critical manufacturing zones where AP reboots must recover Wi-Fi inside 2 minutes—a **10-minute CAC** leaves APs silent after power outages or firmware reloads unless pre-validated with non-DFS / non-weather fallback channels.',
      'Deterministic Rollback: Snapshot Catalyst 9800 DCA channel allowlist (`show wireless profile rf detailed` / `show ap dot11 5ghz summary`) before adding/removing DFS channels; revert allowlist immediately if false radar triggers force APs onto only `36–48`.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect DFS Radar Events & DCA Channel List (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! View radar hit history and currently blacklisted NOP channels across APs
show ap dot11 5ghz radar-history
show ap dot11 5ghz summary
show ap name AP-EU-LAB-01 auto-rf dot11 5ghz | include Channel|Radar|DFS|TPC

! Configure clean EU 20 MHz DCA list (example excluding weather radar 120-128 near airport)
ap dot11 5ghz rrm channel dca add 36 40 44 48 52 56 60 64 100 104 108 112 116 132 136 140
ap dot11 5ghz rrm channel dca remove 120 124 128`
      },
      {
        title: 'Verify Active TPC Power Threshold & 6 GHz PSC Plan — Catalyst 9800 (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Verify EU 6 GHz Preferred Scanning Channels (PSCs: 5, 21, 37, 53, 69, 85)
show ap dot11 6ghz summary
show ap dot11 6ghz rrm channel`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show ap dot11 5ghz radar-history` logs exact AP, channel, radar timestamp, and 30-min NOP blackout. Removing `120/124/128` retains `16` clean 20 MHz channels (`4` non-DFS + `12` standard 60-sec CAC DFS) avoiding 10-minute weather-radar CAC boot pauses.',
    comparisonTable: {
      title: 'EU (ETSI) 5 GHz Channel Sub-Bands — DFS, CAC, TPC & EIRP Rules',
      headers: ['Sub-Band (Channels)', 'Frequency (MHz)', 'DFS / Weather CAC', 'Max EIRP (w/ TPC)', 'Enterprise Planning Note'],
      rows: [
        ['**UNII-1** (`36–48`)', '`5150–5250`', 'No DFS (indoor only)', '`23 dBm` (200 mW)', 'Only 4 channels; use with DFS, never alone'],
        ['**UNII-2A** (`52–64`)', '`5250–5350`', 'DFS, `60 s` CAC, `30 m` NOP', '`23 dBm` (20 dBm w/o TPC)', 'Excellent clean indoor enterprise pool'],
        ['**UNII-2C** (`100–116, 132–140`)', '`5470–5725`', 'DFS, `60 s` CAC, `30 m` NOP', '`30 dBm` (27 dBm w/o TPC)', 'Check older client/IoT support for ch 132–140'],
        ['**Weather Radar** (`120–128`)', '`5600–5650`', 'DFS, **`10 min` CAC**, `30 m` NOP', '`30 dBm` w/ TPC', 'Exclude near airports / weather stations if hits frequent'],
        ['**SRD / UNII-3** (`149–165`)*', '`5725–5875`', 'EN 300 440 / ERC 70-03', 'Often `14 dBm` (25 mW) generic', '*Verify national EU state rules before enabling!']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Every afternoon at 14:10, half the APs on the south glass facade drop clients simultaneously and jump onto channel 36',
        causes: ['Legitimate nearby airport/weather radar beam hitting DFS channels (`52–64`, `100–140`), forcing 10 s vacate + 30-min NOP blackout.'],
        resolution: ['Confirm timestamps in `show ap dot11 5ghz radar-history`; exclude only the specific triggering radar channels (e.g., `120–128`), verify AP firmware false-radar fixes, and avoid putting all APs onto 4 non-DFS channels.']
      },
      {
        symptom: 'Brand-new hospital APs reboot during patch night and stay offline (no 5 GHz SSID) for 10 minutes while clients pile onto 2.4 GHz',
        causes: ['APs were assigned weather radar channels (`120/124/128`), forcing a mandatory 10-minute passive CAC listening window under ETSI EN 301 893.'],
        resolution: ['Remove `120–128` from DCA in uptime-critical areas OR verify AP supports Zero-Wait DFS / fast fallback to non-DFS boot channels.']
      }
    ],
    interviewQA: [
      { q: 'Why do EU engineers often run into a 10-minute boot delay on channels 120, 124, and 128?', a: 'B1-B2: Those channels overlap European weather radar, so APs must listen quietly for 10 minutes first. Senior Detail: ETSI EN 301 893 mandates a **`10-minute CAC`** for `5600–5650 MHz` (`vs 60 seconds` on other DFS channels). If radar triggers, the AP must vacate within `10 seconds` and impose a `30-minute NOP` blacklist.', difficulty: 'Senior' },
      { q: 'Should you disable ALL DFS channels in a 200-AP office to avoid radar disconnects?', a: 'B1-B2: No—that leaves only 4 channels (`36–48`) and causes awful congestion. Senior Detail: Turning off DFS eliminates ~75% of EU 5 GHz spectrum, forcing massive co-channel contention across 200 APs. Instead, keep DFS enabled and prune *only* specific radar-polluted channels identified in `radar-history` (and ensure IoT clients support them).', difficulty: 'Principal' },
      { q: 'How does TPC (Transmit Power Control) interact with ETSI EN 301 893 EIRP ceilings?', a: 'B1-B2: TPC lets APs lower power when not needed—and ETSI rewards that with +3 dB more allowed max power. Senior Detail: Without TPC, UNII-2A caps at `20 dBm` and UNII-2C at `27 dBm`. Implementing compliant TPC unlocks `23 dBm` (200 mW) and `30 dBm` (1 W) EIRP respectively, protecting primary radar users while lowering enterprise CCI.', difficulty: 'Principal' },
      { q: 'Why is 6 GHz (`5945–6425 MHz`) considered a massive relief for channel reuse in Europe?', a: 'B1-B2: It has no DFS radar channels and adds 24 fresh 20 MHz channels. Senior Detail: EU lower 6 GHz (`480 MHz`) has zero DFS/CAC delays and only mandates **PSC** (`Preferred Scanning Channels: 5, 21, 37, 53, 69, 85`) planning when using `80 MHz` channels to speed client discovery alongside `RNR` out-of-band beacons.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Design an EU 5 GHz & 6 GHz Non-Overlapping Channel Plan',
      objectives: ['Map DFS/CAC risk around airports', 'Avoid 4-channel non-DFS congestion trap'],
      steps: [
        'List all EU 20 MHz, 40 MHz, and 80 MHz 5 GHz channels separating non-DFS, `60 s` CAC DFS, and `10 min` weather-radar DFS.',
        'Map EU 6 GHz (`5945–6425 MHz`) into `6 × 80 MHz` blocks centered on PSCs `5, 21, 37, 53, 69, 85`.',
        'Write a Catalyst 9800 rollback plan to restore removed weather channels if regional airport stops operating or radar clears.'
      ]
    },
    references: [
      { label: 'ETSI EN 301 893 (5 GHz WAS/RLAN DFS & TPC)', url: REFS.etsi301893 },
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 }
    ]
  });

  // =========================================================================
  // 13. 20/40/80/160/320 MHz noise floor +3 dB/doubling penalty & enterprise trade-offs
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-channel-widths-20-320mhz',
    title: 'Channel Widths (20–320 MHz): The +3 dB Noise Floor Penalty, EU LPI PSD & Enterprise Trade-Offs',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Quantify the exact `+3 dB` noise floor penalty per channel-width doubling, compare US vs EU 6 GHz LPI power scaling, and defend why `20/40 MHz` (5 GHz) and `80 MHz` (6 GHz) beat `160/320 MHz` in multi-AP enterprises.',
    tags: ['Channel Width', '20 MHz', '40 MHz', '80 MHz', '160 MHz', '320 MHz', 'PSD', 'Noise Penalty'],
    overview: 'Widening a channel from `20 → 40 → 80 → 160 → 320 MHz` doubles theoretical peak speed *on paper*—but in real multi-AP enterprises it imposes **three harsh penalties**: (1) **`+3.01 dB` higher thermal noise floor** per doubling (`+12 dB` going 20 → 320 MHz!), (2) **half as many unique non-overlapping channels** (exploding CCI across floors!), and (3) in **EU 6 GHz LPI (`23 dBm` fixed EIRP cap)**, power-per-MHz *drops* `3 dB` per doubling too—shrinking SNR sharply!',
    keyConcepts: [
      { term: 'The +3 dB Thermal Noise Penalty Per Doubling', detail: 'Thermal noise scales linearly with bandwidth (`10×log10(BW)`). Moving from `20 MHz` (`-101 dBm` ideal) to `40 MHz` (`-98`), `80 MHz` (`-95`), `160 MHz` (`-92`), or `320 MHz` (`-89 dBm`) injects **`+3 / +6 / +9 / +12 dB` more noise** directly into the receiver front end, forcing distant clients down to lower MCS orders.' },
      { term: 'Channel Reuse Collapse (EU Spectrum Math)', detail: 'In EU **5 GHz** (~`19` clean 20 MHz channels): `40 MHz` leaves `9` channels, `80 MHz` leaves `4` channels (only `1` non-DFS!), `160 MHz` leaves **`2` channels total** (completely unusable for multi-AP enterprise!). In EU **6 GHz** (`480 MHz`, `5945–6425 MHz`): `20 MHz = 24 ch`, `40 = 12 ch`, `80 = 6 ch`, `160 = 3 ch`, **`320 MHz = 1 single channel!`**' },
      { term: 'EU LPI Fixed-EIRP Trap vs FCC PSD Scaling', detail: 'In the **US (FCC LPI)**, PSD is `5 dBm/MHz`—doubling width *doubles total EIRP* (`+3 dB` Tx offsets `+3 dB` noise!). In **Europe (ETSI EN 303 687 LPI)**, PSD is `10 dBm/MHz` **capped at `23 dBm` total EIRP**: so widening past `20 MHz` (`23 dBm`) does **NOT** add Tx power! PSD falls `-3 dB/MHz` per doubling (`20 MHz ≈ 10 dBm/MHz` → `320 MHz ≈ -2 dBm/MHz`), hurting range/SNR at *every* doubling.' }
    ],
    architectureDetails: [
      'Why 320 MHz Wi-Fi 7 in Europe is mostly a *lab / home / single-room* showpiece: EU lower 6 GHz (`5945–6425 MHz`) only fits **one** `320 MHz` channel—meaning every single AP on the campus would collide on the exact same channel while losing `12 dB` of SNR vs `20 MHz`!',
      'Pragmatic enterprise baselines (adjust by measured density/walls!): **2.4 GHz** = ALWAYS `20 MHz` only (never `40 MHz`!). **5 GHz** = `20 MHz` (dense offices, stadiums, hospitals, warehouses) or `40 MHz` (low/medium-density offices with full DFS pool). **6 GHz (EU)** = **`80 MHz` max** (6 non-overlapping channels on PSCs, sweet spot for speed vs reuse) or **`40 MHz`** (ultra-high density like auditoriums).',
      'Precondition & Risk Warning: Switching an active floor from `20 MHz` to `80/160 MHz` on 5 GHz collapses channel count from `16–19` down to `2–4`, causing dramatic cross-floor CCI spikes and lower aggregate multi-user capacity even if one idle laptop tests faster.',
      'Deterministic Rollback: Apply channel-width changes via RF profile updates (`dca chan-width`) during maintenance windows; verify `show ap dot11 5ghz summary` neighbor reuse and roll back to `20 MHz` immediately if airtime utilization or retry % climbs.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Set Safe Band-Specific Channel Widths (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! 2.4 GHz: strictly 20 MHz
wireless profile rf RF-24G-ENT 24ghz
 channel width 20
end
! 5 GHz: 20 MHz (high density) or 40 MHz (moderate density w/ DFS enabled)
ap dot11 5ghz rrm channel dca chan-width 20
! 6 GHz (EU 5945-6425 MHz): 80 MHz sweet spot (6 PSC channels) or 40 MHz ultra-dense
ap dot11 6ghz rrm channel dca chan-width 80`
      },
      {
        title: 'EU LPI PSD & SNR Penalty Calculator — Python 3.15 (Simulated)',
        platform: 'Python 3.15 (Simulated)',
        code: `import math

EU_LPI_MAX_EIRP = 23.0  # dBm total cap (ETSI EN 303 687)
EU_LPI_MAX_PSD  = 10.0  # dBm/MHz cap

for bw in [20, 40, 80, 160, 320]:
    eirp = min(EU_LPI_MAX_EIRP, EU_LPI_MAX_PSD + 10.0 * math.log10(bw))
    psd  = eirp - 10.0 * math.log10(bw)
    noise_ideal = -174.0 + 10.0 * math.log10(bw * 1e6)
    eu_ch_count = 480 // bw  # EU lower 6 GHz 5945-6425 MHz
    print(f"{bw:3d} MHz | EU Ch:{eu_ch_count:2d} | EIRP:{eirp:5.2f} dBm | PSD:{psd:5.2f} dBm/MHz | kTB:{noise_ideal:7.2f} dBm")`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Python confirms EU 6 GHz LPI stays pinned at **`23.00 dBm` EIRP** across all widths: `20 MHz` gives `24` channels & `9.99 dBm/MHz` PSD (`-100.99 dBm` kTB); `320 MHz` leaves **`1` single channel**, collapses PSD to **`-2.05 dBm/MHz`** (`-12 dB`!), and raises noise to **`-88.95 dBm`**.',
    comparisonTable: {
      title: 'Channel Width Trade-Offs in EU (ETSI) Enterprise Multi-AP Designs',
      headers: ['Width', 'Noise Penalty vs 20 MHz', 'EU 5 GHz Channels*', 'EU 6 GHz Channels', 'Enterprise Fit'],
      rows: [
        ['**`20 MHz`**', '`0 dB` (baseline)', '`16–19`', '`24`', 'Mandatory for 2.4 GHz; **best** for dense 5 GHz & warehouses'],
        ['**`40 MHz`**', '`+3.0 dB`', '`8–9`', '`12`', 'Moderate-density 5 GHz (w/ DFS); ultra-dense 6 GHz'],
        ['**`80 MHz`**', '`+6.0 dB`', '`4` (`1` non-DFS)', '`6` (PSCs)', 'Avoid multi-AP 5 GHz; **sweet spot for EU 6 GHz**'],
        ['**`160 MHz`**', '`+9.0 dB`', '`2`', '`3`', 'Rarely viable in EU multi-floor offices; niche labs/home'],
        ['**`320 MHz`**', '`+12.0 dB`', 'N/A', '**`1` only!**', 'Single-room Wi-Fi 7 demos only in EU until upper 6 GHz opens']
      ]
    },
    troubleshooting: [
      {
        symptom: 'CEO complains single-laptop iPerf dropped after engineer switched a 100-AP office from 80 MHz to 20 MHz, even though Zoom calls suddenly stopped freezing',
        causes: ['Single-client peak burst traded away for `4×` more unique channels, `-6 dB` lower noise floor, and dramatically lower CCI across 100 APs.'],
        resolution: ['Measure **aggregate floor capacity** and **latency/jitter p95** under live meetings—not one idle speedtest at 7 AM. Use `6 GHz` (`80 MHz`) for high-throughput laptops while keeping 5 GHz clean (`20/40 MHz`).']
      },
      {
        symptom: '6 GHz EU clients fall back to 5 GHz at the edge of rooms faster than expected on `160 MHz`',
        causes: ['Under EU fixed `23 dBm` EIRP cap, `160 MHz` spreads energy thinly (`0.96 dBm/MHz`) while raising noise `+9 dB` vs `20 MHz`—slashing SNR edge margin.'],
        resolution: ['Drop EU 6 GHz width from `160 MHz` to `80 MHz` (or `40 MHz` in dense rooms) to recover `+3 to +6 dB` effective SNR and double/quadruple unique channels.']
      }
    ],
    interviewQA: [
      { q: 'Why does widening a Wi-Fi channel from 20 MHz to 80 MHz reduce range and hurt edge SNR?', a: 'B1-B2: Wider channels let in more background noise and split the same transmit power thinner. Senior Detail: Noise rises `10×log10(80/20) = +6.02 dB` (`kTB: -101 → -95 dBm`). Unless the regulator lets total Tx power grow by `+6 dB` (like FCC LPI PSD scaling), SNR drops `6 dB` across the entire cell—causing earlier fallback to lower MCS rates.', difficulty: 'Principal' },
      { q: 'Explain the crucial difference between US FCC and EU ETSI 6 GHz LPI when widening channels from 20 to 160 MHz.', a: 'B1-B2: US lets APs raise total power on wider channels; Europe caps total power flat at 23 dBm. Senior Detail: FCC LPI uses **`5 dBm/MHz`**, so EIRP scales up (`18 → 21 → 24 → 27 → 30 dBm`). ETSI EN 303 687 uses **`10 dBm/MHz` capped at `23 dBm` total**—so `20 MHz` already hits the cap, and widening drops PSD by `3 dB/doubling` (`+9 dB` noise penalty with ZERO Tx gain!).', difficulty: 'Principal' },
      { q: 'Why is `320 MHz` Wi-Fi 7 impractical in a European multi-AP enterprise today?', a: 'B1-B2: Europe only opened the lower half of 6 GHz (`480 MHz`), which fits just one `320 MHz` channel. Senior Detail: One channel means zero frequency reuse across floors/APs (worst-case CCI), plus a `+12 dB` noise floor jump and `-2 dBm/MHz` PSD ceiling—making `80 MHz` (`6` PSC channels) dramatically superior for enterprise capacity.', difficulty: 'Principal' },
      { q: 'Why should `40 MHz` never be enabled on 2.4 GHz in enterprise or apartment environments?', a: 'B1-B2: It eats two-thirds of the entire band and overlaps everything nearby. Senior Detail: 2.4 GHz only spans `~83.5 MHz` (`2400–2483.5 MHz`), leaving room for **one** non-overlapping `40 MHz` channel plus partial overlap on every peer—triggering relentless ACI collisions and hurting Bluetooth/Zigbee too.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Compare FCC vs ETSI 6 GHz LPI Link SNR Across 20–320 MHz',
      objectives: ['Quantify exact PSD/EIRP scaling divergence', 'Justify channel width choices to non-technical stakeholders'],
      steps: [
        'Run the Python EU LPI script and append a side-by-side column for FCC LPI (`min(30.0, 5.0 + 10*log10(bw))`).',
        'Calculate the resulting `dB` SNR delta between EU and US at `20 MHz`, `80 MHz`, `160 MHz`, and `320 MHz`.',
        'Write a 4-sentence executive justification choosing `20 MHz` (2.4/5 GHz dense) + `80 MHz` (EU 6 GHz) over `160/320 MHz`.'
      ]
    },
    references: [
      { label: 'ETSI EN 303 687 (6 GHz WAS/RLAN)', url: REFS.etsi303687 },
      { label: 'Cisco Wi-Fi 7 & 6 GHz Migration Guide', url: REFS.ciscoWifi7Mig }
    ]
  });

  // =========================================================================
  // 14. EU ETSI Regulatory: EN 300 328, EN 301 893, EN 303 687 (no AFC Standard Power yet)
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-eu-etsi-regulatory-6ghz',
    title: 'EU/ETSI Wireless Regulatory Architecture: EN 300 328, EN 301 893 & EN 303 687 (6 GHz)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Navigate European RED 2014/53/EU compliance accurately across `2.4 GHz` (EN 300 328), `5 GHz` (EN 301 893), and `6 GHz` (EN 303 687 / ECC Decision (20)01) — including indoor LPI vs VLP, zero AFC Standard Power today, and cross-border country-code pitfalls.',
    tags: ['ETSI', 'EN 300 328', 'EN 301 893', 'EN 303 687', 'ECC (20)01', '6 GHz', 'LPI', 'VLP', 'No AFC'],
    overview: 'Deploying US-sourced Wi-Fi hardware or applying FCC design guides blindly inside Europe causes **illegal spectrum emissions, non-booting outdoor 6 GHz radios, and customs/audit failures**. Under the EU **Radio Equipment Directive (RED 2014/53/EU)**, three ETSI Harmonised Standards govern enterprise Wi-Fi: **`EN 300 328`** (`2.4 GHz`), **`EN 301 893`** (`5 GHz`), and **`EN 303 687`** (`6 GHz 5945–6425 MHz`).',
    keyConcepts: [
      { term: 'ETSI EN 300 328 (2.4 GHz) & EN 301 893 (5 GHz)', detail: '**EN 300 328** covers `2400–2483.5 MHz` (`100 mW / 20 dBm` max EIRP, channels 1–13; adaptive LBT/CCA rules). **EN 301 893** covers `5 GHz` WAS/RLAN: `5150–5250 MHz` (`23 dBm` indoor), `5250–5350 MHz` (`23 dBm` w/ TPC, DFS, indoor), `5470–5725 MHz` (`30 dBm` w/ TPC, DFS, `10-min` weather CAC on `5600–5650`). Note: `5725–5875` (`SRD`) follows EN 300 440 / national allocations, *not* US `36 dBm` UNII-3 rules!' },
      { term: 'ETSI EN 303 687 & ECC Decision (20)01 (EU 6 GHz: 5945–6425 MHz)', detail: 'Europe harmonized only the **lower 480 MHz (`5945–6425 MHz`)** — **NOT** the US `1200 MHz` (`5925–7125 MHz`). Two classes exist: **LPI (Low Power Indoor):** **`23 dBm (200 mW)` mean EIRP**, **`10 dBm/MHz` PSD**, *indoor only* (no outdoor/weatherproof/battery-only APs, integrated antennas). **VLP (Very Low Power):** **`14 dBm (25 mW)` mean EIRP**, **`1 dBm/MHz` PSD** (allowing short-range outdoor/portable use; narrowband exceptions per standard).' },
      { term: 'NO Standard Power / AFC in Europe Yet & Upper 6 GHz Status', detail: 'Unlike the US/Canada (`FCC Standard Power 36 dBm` outdoor/external antenna using **Automated Frequency Coordination / AFC**), **EU/CEPT has NOT authorized Standard Power 6 GHz AFC operations**. Outdoor EU Wi-Fi deployments must rely on **`2.4 GHz` + `5 GHz` UNII-2C** (where permitted outdoors). Upper 6 GHz (`6425–7125 MHz`) remains under ongoing European/WRC/RSPG sharing study (mobile IMT vs WAS/RLAN).' }
    ],
    architectureDetails: [
      'Hardware SKU regional lock (`-E` vs `-B` domain): Cisco APs bought with US `-B` regulatory domains cannot legally switch to EU `-E` domains in software (and vice versa). Verify exact `-E` / `-Z` / `-ROW` SKUs on every purchase order for EU sites—especially for 6 GHz outdoor/warehouse projects!',
      'Non-EU/country-specific exceptions inside Europe: Even within Europe, check individual national rules (e.g., UK Ofcom differs subtly on upper SRD/6 GHz details; some member states restrict specific `5 GHz` channels or outdoor UNII-2C usage). Never copy one generic country code across `DE`, `PL`, `UA`, `GB`, and `US`!',
      'Precondition & Risk Warning: Never mount an indoor **LPI** 6 GHz AP (`23 dBm` internal-antenna chassis) under an outdoor loading dock canopy, parking garage with open sides, or external weatherproof NEMA plastic enclosure—that violates **ECC Decision (20)01 / EN 303 687** indoor-building attenuation assumptions and risks interfering with incumbent microwave/satellite links.',
      'Deterministic Rollback: Keep multi-country APs partitioned strictly into per-country **Policy/Site Tags** with verified ISO country codes (`DE`, `PL`, `FR`, `NL`, etc.); audit `show ap country` immediately after controller migrations or RMA replacements.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Country Code & Regulatory Domain Audit (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Verify configured controller country list and AP regulatory domain match
show wireless country configured
show ap summary | include Name|Country|Reg Domain
show ap name AP-PL-WAW-01 config general | include Country|Regulatory|6GHz|Indoor|Power

! Verify 6 GHz radio role (LPI indoor-only enforcement)
show ap dot11 6ghz summary`
      },
      {
        title: 'Outdoor Yard / Loading Dock Design Gate Checklist (EU Compliance) (Simulated)',
        platform: 'Architecture Design Policy (EU RED 2014/53/EU) (Simulated)',
        code: `# EU Outdoor AP Gate (ETSI):
# 1. SKU Check: must be -E (ETSI) outdoor IP67 AP, NEVER indoor LPI 6 GHz inside plastic box
# 2. Bands allowed outdoors: 2.4 GHz (<=20 dBm EIRP EN 300 328), 5 GHz UNII-2C (5470-5725 <=30 dBm w/ TPC EN 301 893)
# 3. 5 GHz UNII-1 (5150-5250) & UNII-2A (5250-5350): INDOOR ONLY in EU!
# 4. 6 GHz LPI (5945-6425): INDOOR ONLY! Standard Power / AFC: NOT authorized in EU yet!
# 5. Country Code: verify exact ISO code per site tag (DE, PL, FR, IT, NL, etc.)`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show wireless country configured` verifies exact ISO country codes matching each site’s physical `-E` regulatory domain APs; `show ap dot11 6ghz summary` confirms LPI channels strictly inside `5945–6425 MHz` (`ch 1–93`), never `UNII-6/7/8`.',
    comparisonTable: {
      title: 'EU (ETSI) vs US (FCC) Unlicensed Wi-Fi Regulatory Summary',
      headers: ['Band / Feature', 'EU / CEPT (ETSI)', 'US (FCC)', 'Critical Migration Trap'],
      rows: [
        ['**2.4 GHz**', '`EN 300 328`: ch `1–13`, **`20 dBm` (100 mW)** EIRP', 'ch `1–11`, `30 dBm` conducted (+gain)', 'Never enable EU ch `12/13` if US laptops roam on site'],
        ['**5 GHz UNII-1** (`36–48`)', '`EN 301 893`: **`23 dBm`**, **indoor only**', '`30 dBm` (indoor/outdoor rules)', 'Do NOT run UNII-1 outdoor yard APs in EU!'],
        ['**5 GHz UNII-2C** (`100–140`)', '`EN 301 893`: **`30 dBm`** w/ TPC, `10m` CAC `120–128`', '`24 dBm` conducted / `30 dBm` EIRP', 'Weather radar CAC boot timers in EU'],
        ['**5 GHz UNII-3** (`149–165`)', 'SRD `EN 300 440`: often **`14 dBm`** (varies)', '`30 dBm` conducted / `36 dBm` EIRP', 'Massive US→EU outdoor PtP surprise'],
        ['**6 GHz Spectrum**', '`EN 303 687`: **`5945–6425 MHz`** (`480 MHz`)', '`5925–7125 MHz` (`1200 MHz`)', 'EU has **zero** upper 6 GHz channels (`ch > 93`)'],
        ['**6 GHz LPI / VLP / SP**', 'LPI **`23 dBm`** (`10 dBm/MHz`), VLP `14 dBm`, **No AFC/SP**', 'LPI `5 dBm/MHz` (up to `30 dBm`), **SP `36 dBm` w/ AFC**', 'Cannot deploy 6 GHz outdoor warehouse yards in EU yet']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Newly shipped 6 GHz Wi-Fi 6E AP from US parent company headquarters refuses to join an EU Catalyst 9800 site configured for Poland (`PL`)',
        causes: ['Regulatory domain mismatch: `-B` (FCC) AP cannot join a controller/site asserting `-E` (ETSI) country code without valid hardware regulatory domain match.'],
        resolution: ['Procure region-correct `-E` SKUs for EU offices; never bypass country locks or falsify site country codes (`GB`/`US`) to force joins.']
      },
      {
        symptom: 'US-manufactured rugged barcode scanners never see the EU office `2.4 GHz` AP broadcasting on channel `13`',
        causes: ['Channel `12` and `13` are illegal in FCC domain (`US`); US-configured clients only scan `1–11`!'],
        resolution: ['Keep enterprise `2.4 GHz` DCA strictly restricted to **`1 / 6 / 11`** globally—even inside Europe—for universal client interoperability.']
      }
    ],
    interviewQA: [
      { q: 'Which three ETSI Harmonised Standards govern 2.4 GHz, 5 GHz, and 6 GHz Wi-Fi in Europe?', a: 'B1-B2: EN 300 328 for 2.4 GHz, EN 301 893 for 5 GHz, and EN 303 687 for 6 GHz. Senior Detail: All three operate under the EU Radio Equipment Directive (RED 2014/53/EU): **`EN 300 328`** (`2400–2483.5 MHz`, `20 dBm`), **`EN 301 893`** (`5150–5725 MHz`, DFS/TPC rules), and **`EN 303 687`** (`5945–6425 MHz`, LPI/VLP per ECC Decision (20)01).', difficulty: 'Principal' },
      { q: 'Can you deploy an outdoor 6 GHz Wi-Fi 6E/7 mesh yard across a European logistics hub using AFC Standard Power today?', a: 'B1-B2: No—Standard Power AFC is allowed in the US/Canada, not harmonized in Europe yet. Senior Detail: Under `ECC Decision (20)01` and `ETSI EN 303 687`, only **LPI (`23 dBm`, indoor only)** and **VLP (`14 dBm`, short-range portable)** are permitted in `5945–6425 MHz`. Outdoor EU logistics yards must stay on `2.4 GHz` (`20 dBm`) and `5 GHz UNII-2C` (`30 dBm` w/ TPC).', difficulty: 'Principal' },
      { q: 'Why do EU enterprises still avoid 2.4 GHz channel 13 even though ETSI EN 300 328 permits it?', a: 'B1-B2: Many imported laptops, phones, and IoT devices ignore channels 12 and 13—and `1/5/9/13` slightly overlaps. Senior Detail: `20 MHz` OFDM channels have `22 MHz` spectral masks; `4`-channel spacing (`1-5-9-13`) introduces minor adjacent overlap while excluding FCC-locked global visitor/IoT clients. Sticking to **`1 / 6 / 11`** prevents both bugs.', difficulty: 'Senior' },
      { q: 'Is it legal to put a Cisco indoor 6 GHz LPI AP inside a plastic weatherproof NEMA box outside a loading dock in Germany?', a: 'B1-B2: No—plastic enclosures don’t qualify as indoor buildings! Senior Detail: `LPI` relies on building-wall attenuation to protect incumbent fixed microwave and satellite links inside `5945–6425 MHz`. Putting an LPI radio outdoors (even inside fiberglass/polycarbonate) breaches `ECC Decision (20)01` and `RED 2014/53/EU` compliance.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Cross-Border EU vs US Site Regulatory Audit Matrix',
      objectives: ['Prevent `-B` / `-E` SKU mistakes', 'Map legal outdoor bands per country'],
      steps: [
        'Build a compliance matrix comparing `2.4`, `5 UNII-1/2A/2C/SRD`, and `6 GHz` for an indoor office vs outdoor yard in `DE` / `PL` vs `US`.',
        'Verify Catalyst 9800 `show wireless country configured` audit criteria for a multi-country enterprise.',
        'Document the formal escalation path to check national telecom authority updates before deploying in non-EU countries (e.g., `UK`, `CH`, `UA`).'
      ]
    },
    references: [
      { label: 'ETSI EN 300 328 (2.4 GHz Wideband Systems)', url: REFS.etsi300328 },
      { label: 'ETSI EN 301 893 (5 GHz WAS/RLAN)', url: REFS.etsi301893 },
      { label: 'ETSI EN 303 687 (6 GHz WAS/RLAN)', url: REFS.etsi303687 },
      { label: 'CEPT ECC Documentation Database (ECC Decision (20)01)', url: REFS.ceptEcc }
    ]
  });

  // =========================================================================
  // 15. Spectrum analysis signatures: microwave, DECT, Zigbee, BT, motors, welding, analog video
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-spectrum-nonwifi-interference',
    title: 'Spectrum Analysis Signatures: Non-Wi-Fi Interference (Microwave, DECT, Zigbee, BT, Industrial)',
    level: 'Principal',
    studyTime: '2.5 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Recognize classic non-Wi-Fi RF signatures on FFT/waterfall/duty-cycle spectrograms (microwave ovens, DECT, Zigbee, Bluetooth, motors, welding, analog video) and know why standard Wi-Fi packet captures are blind to them.',
    tags: ['Spectrum Analysis', 'CleanAir', 'Microwave', 'DECT', 'Zigbee', 'Bluetooth', 'Welding', 'Waterfall'],
    overview: 'Standard **Wireshark packet captures are completely blind** to non-Wi-Fi transmitters! An arc welder, leaky breakroom microwave oven, analog security camera, or industrial VFD motor emits raw RF energy that raises noise floors, triggers `ED` (`-62 dBm`) backoff, and shreds 802.11 frames without ever creating a single decodable packet. Only a **spectrum analyzer** (Ekahau Sidekick 2, Cisco CleanAir, Aruba AirMatch/RFProtect) reveals the exact shape, frequency span, and duty cycle.',
    keyConcepts: [
      { term: 'Duty Cycle vs Peak Amplitude (FFT / Density / Waterfall)', detail: '**FFT** shows instantaneous power vs frequency; **Density plot** shows how often energy hits each pixel (separating persistent interferers from brief spikes); **Waterfall** plots frequency vs *time*—ideal for spotting rhythmic bursts (microwave `50/60 Hz` AC half-cycle pulses = `~8–10 ms` every `16–20 ms`!).' },
      { term: 'Consumer & Office Non-Wi-Fi Signatures', detail: '**Microwave oven:** broad messy hum across `~2430–2475 MHz` (`ch 6–11`), rhythmic `50%` duty cycle (`~50/60 Hz` AC pulsing). **Bluetooth (Classic/BLE):** narrow `1–2 MHz` hops (`1600 hops/s` AFH tries to dodge Wi-Fi). **Zigbee/Thread (`802.15.4`):** narrow `2 MHz` flat-top hum (channels `11–26`; `15/20/25/26` squeeze between Wi-Fi `1/6/11`!). **DECT:** typically `1880–1900 MHz` EU (out-of-band, rarely hits 2.4 unless cheap cordless non-DECT!).' },
      { term: 'Industrial & Malicious Signatures', detail: '**Analog wireless video camera:** continuous `100%` duty-cycle FM carrier (very tall steady narrow-ish spike + sidebands) wiping out `1–2` Wi-Fi channels completely (`2.4` or `5.8 GHz`). **Arc welding / brushed motors / faulty ballasts:** jagged **broadband impulsive spikes** spraying noise across huge swathes of `2.4 GHz` (and occasionally lower `5 GHz`). **Jammer:** flat solid brick wall `100%` duty cycle across the entire band.' }
    ],
    architectureDetails: [
      'Why Cisco CleanAir `AQ` (Air Quality) scores and `EDRRM` help operationally: CleanAir ASIC/spectrum-capable APs classify recurring signatures (e.g., `MW Oven`, `Bluetooth`, `Video Camera`) and report Severity + Duty Cycle directly to Catalyst 9800/Catalyst Center—letting RRM trigger **Event-Driven RRM (EDRRM)** channel escapes automatically *if* persistent interference crosses thresholds.',
      'Zigbee/IoT smart-building co-existence plan: When installing `802.15.4` Zigbee/BLE lighting or sensors inside a 2.4 GHz Wi-Fi office, pin Wi-Fi to **`1 / 6 / 11`** and coordinate Zigbee onto **`15, 20, 25, 26`** (specifically **`25/26`** sits cleanly above Wi-Fi `ch 11`!) to minimize mutual collisions.',
      'Precondition & Risk Warning: Do **not** accuse an industrial machine or neighboring tenant of causing Wi-Fi interference solely from high `retry` rates—always capture a **time-stamped spectrum waterfall** correlated to exact machine start/stop times (e.g., lunch hour breakroom microwave or shift weld cycle) before requesting plant-floor shutdowns.',
      'Deterministic Rollback: When switching Cisco CleanAir Persistent Device Avoidance or EDRRM thresholds aggressively, monitor channel-change churn (`show ap dot11 5ghz summary`); revert EDRRM sensitivity to default if APs flap channels repeatedly during brief transient bursts.'
    ],
    cliConfigs: [
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Inspect CleanAir / Spectrum Interferers (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! View live classified non-Wi-Fi interference devices detected by CleanAir APs
show ap dot11 24ghz cleanair device type all
show ap dot11 5ghz cleanair device type all
show ap dot11 24ghz cleanair air-quality summary

! Inspect EDRRM (Event-Driven RRM) status for automatic channel avoidance
show ap dot11 5ghz rrm channel | include Event|Threshold|DCA`
      },
      {
        title: 'Field Spectrum Triage Playbook (Correlate Physical Source!) (Simulated)',
        platform: 'Sidekick / CleanAir Operational Runbook (Simulated)',
        code: `# 1. Start density + waterfall capture on affected channel (record local UTC timestamp)
# 2. Check Duty Cycle:
#    - 100% steady narrow/medium peak -> Analog video, baby monitor, continuous carrier, or jammer
#    - ~50% pulsing 2430-2475 MHz    -> Leaky microwave oven (test breakroom unit ON/OFF!)
#    - Narrow 1-2 MHz fast hopping   -> Bluetooth Classic / BLE / proprietary wireless mouse
#    - Narrow 2 MHz fixed channel    -> Zigbee / Thread (IEEE 802.15.4) smart lighting/sensor
#    - Random broadband jagged grass -> Motors, VFDs, arc welding, failing fluorescent ballast
# 3. Walk toward rising peak dBm (direction-finding w/ directional patch!) to locate exact source`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. `show ap dot11 24ghz cleanair device type all` flags synthetic interferer entries (e.g., `MW Oven` Duty Cycle `48%`, RSSI `-54 dBm`, affected channels `6–11`) and `Air Quality` score drop—guiding physical removal or channel shift.',
    comparisonTable: {
      title: 'Non-Wi-Fi RF Signature Identification Reference Chart',
      headers: ['Source', 'Typical Band / Span', 'Duty Cycle / Pattern', 'Mitigation Action'],
      rows: [
        ['**Microwave Oven**', '`2.4 GHz` (`~2430–2475`, ch 6–11)', '`~50%` rhythmic pulsing (AC half-cycle)', 'Replace faulty door gasket unit; move clients to 5/6 GHz'],
        ['**Bluetooth / BLE**', '`2.4 GHz` (`1–2 MHz` hops)', 'Fast frequency hopping (`AFH`)', 'Usually benign; high density raises floor slightly'],
        ['**Zigbee / Thread**', '`2.4 GHz` (`2 MHz` fixed slot)', 'Burst packets, fixed channel (`11–26`)', 'Map Zigbee to `ch 15/20/25/26` around Wi-Fi `1/6/11`'],
        ['**DECT Cordless (EU)**', '`1880–1900 MHz` (out-of-band)', 'TDMA slots (not in Wi-Fi band!)', 'Verify device isn’t legacy 2.4/5.8 cordless phone instead'],
        ['**Analog Video Camera**', '`2.4` or `5.8 GHz` (`~6–16 MHz` FM)', '`~100%` continuous solid carrier', 'Locate & replace with PoE/IP camera; block channel temporarily'],
        ['**Arc Welder / Motors**', 'Broadband (`2.4 GHz` heavy; spurs)', 'Random sharp broadband impulse bursts', 'Check shielding/grounding; mount APs shielded/5+6 GHz away'],
        ['**RF Jammer (Malicious)**', 'Full band (`20–80+ MHz` wall)', '`100%` flat dense brick across band', 'Physical direction-finding + security/telecom regulator escalation']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Warehouse 2.4 GHz Wi-Fi dies sharply for 3 minutes around 12:15 PM and 12:40 PM every workday',
        causes: ['Breakroom microwave oven near the IDF wall/ceiling leaking high-power `2450 MHz` energy onto `ch 6–11`.'],
        resolution: ['Confirm `~50%` rhythmic waterfall pulse while toggling microwave ON/OFF; replace leaking unit and migrate enterprise devices to 5/6 GHz.']
      },
      {
        symptom: 'Wireshark shows zero strange SSIDs yet `show ap auto-rf` reports `92%` interference utilization and `AQ` score `15/100`',
        causes: ['Non-Wi-Fi continuous carrier (e.g., illegal wireless analog video transmitter or malfunctioning RF equipment) invisible to 802.11 packet decoders.'],
        resolution: ['Run FFT/waterfall spectrum scan (`Sidekick` / `CleanAir`) with a directional patch antenna to physically locate and decommission the transmitter.']
      }
    ],
    interviewQA: [
      { q: 'Why can’t Wireshark in monitor mode tell you that a microwave oven is killing your Wi-Fi?', a: 'B1-B2: Wireshark only understands Wi-Fi packets—a microwave just blasts raw energy. Senior Detail: A Wi-Fi radio NIC drops unrecognizable non-802.11 waveforms silently (only reacting at `ED ≈ -62 dBm` deferral or CRC failure). You need raw **FFT / waterfall spectrum analysis** (CleanAir or dedicated analyzer) to see raw RF power vs frequency vs time.', difficulty: 'Senior' },
      { q: 'How do you visually distinguish a microwave oven from an analog video camera on a spectrum waterfall?', a: 'B1-B2: A microwave pulses on and off across half the band; a video camera stays solidly on at 100%. Senior Detail: Microwave magnetrons fire on half-cycles of `50/60 Hz` AC power—creating **`~50%` duty-cycle pulsing noise** across `~2430–2475 MHz`. An analog FM video transmitter emits a **`~100%` continuous tall carrier** with steady sidebands wiping out 1–2 channels nonstop.', difficulty: 'Principal' },
      { q: 'If a facility runs both EU `2.4 GHz` Wi-Fi and Zigbee lighting, which Zigbee channels cause the least mutual interference?', a: 'B1-B2: Put Zigbee in the tiny gaps between Wi-Fi channels `1, 6, and 11`—especially `25` and `26`. Senior Detail: Wi-Fi `1/6/11` occupies `2401–2423`, `2426–2448`, and `2451–2473 MHz`. Zigbee `ch 15` (`2425 MHz`), `20` (`2450 MHz`), **`25` (`2475 MHz`)**, and **`26` (`2480 MHz`)** avoid primary Wi-Fi passbands (noting low-power sideband bleed still requires physical separation when mounted inches apart).', difficulty: 'Principal' },
      { q: 'Why is EU DECT cordless telephony usually innocent during 2.4/5 GHz Wi-Fi outages?', a: 'B1-B2: European DECT runs in a completely separate licensed band (`1880–1900 MHz`). Senior Detail: Unlike some older US/non-DECT `2.4 GHz` or `5.8 GHz` cordless phones, compliant EU DECT sits `500 MHz` below `2.4 GHz`—though poorly shielded non-compliant imports or adjacent harmonics should still be checked with a spectrum analyzer before ruling anything out.', difficulty: 'Senior' }
    ],
    labExercise: {
      title: 'Lab: Non-Wi-Fi Signature Triage & Direction-Finding Plan',
      objectives: ['Map symptoms to waterfall patterns', 'Coordinate Zigbee vs Wi-Fi channels cleanly'],
      steps: [
        'Draw exact center-frequency overlap of Wi-Fi `1/6/11` (`20 MHz` wide) vs Zigbee `11, 15, 20, 25, 26` (`2 MHz` wide) from `2400` to `2483.5 MHz`.',
        'List 3 steps to direction-find a hidden `100%` duty-cycle analog camera using a handheld analyzer + `9 dBi` directional patch antenna.',
        'Specify when to invoke Cisco CleanAir `EDRRM` vs physically remediating the RF emitter.'
      ]
    },
    references: [
      { label: 'Cisco Catalyst 9800 IOS-XE 17.15 RRM Configuration Guide', url: REFS.cisco9800Rrm1715 },
      { label: 'ETSI EN 300 328 (2.4 GHz ISM Band)', url: REFS.etsi300328 }
    ]
  });

  // =========================================================================
  // 16. Why simplified RF math != Ekahau/active site survey; never treat universal RSSI/SNR rules as guarantees
  // =========================================================================
  addTopic(cisco, CAT, SUB_RF, {
    id: 'wifi-rf-calculation-assumptions-limits',
    title: 'RF Modeling Limits: Why Math Spreadsheets ≠ Ekahau/Active Surveys & Avoiding Universal Rules',
    level: 'Principal',
    studyTime: '2 hrs',
    reviewDate: '2026-12-19',
    designBrief: 'Articulate clearly where analytical RF math ends and calibrated predictive modeling (Ekahau/Hamina) + passive/active post-install site surveys begin—and never sell universal RSSI/SNR rules as guaranteed SLAs.',
    tags: ['Site Survey', 'Ekahau', 'Assumptions', 'Limitations', 'Validation', 'Active Survey', 'Predictive Design'],
    overview: 'Back-of-the-envelope `FSPL`, `link budgets`, and `airtime spreadsheets` are **essential Principal engineering sanity checks**—they catch illegal EIRP, wrong antennas, and hopeless capacity math *in five minutes*. Yet **no spreadsheet can predict 3D multipath, hidden rebar, dynamic forklift bays, client driver bugs, or tenant interference!** Equally dangerous is quoting dogma like *"-67 dBm guarantees VoIP!"* without stating noise, retry, client chipset, and capacity assumptions.',
    keyConcepts: [
      { term: 'Analytical Math vs Predictive 3D Ray-Tracing vs Active Survey', detail: '**Level 1 — RF Math (Sanity Check):** Fast bounds on EIRP, FSPL, Fresnel, `kTB`, airtime. **Level 2 — Predictive Design (Ekahau/Hamina):** 3D floorplans, calibrated wall attenuation, vendor antenna patterns, AP density BOM. **Level 3 — AP-on-a-Stick (APoS) & Post-Install Validation:** Actual AP mounted temporarily, **passive** heatmaps + **spectrum** scan + **active** iPerf/roam/VoIP test using real target client devices!' },
      { term: 'Why Universal RSSI/SNR Numbers Are Never Absolute Guarantees', detail: 'A design guideline like **`-67 dBm / 25 dB SNR`** is meaningless without context: measured on *which* adapter? At *what* noise floor and channel width? With *how many* co-channel APs and what retry rate? A warehouse scanner running `50 kbps` telnet inside `-72 dBm / 20 dB SNR` on a quiet channel often runs flawlessly, while a Teams video call at `-60 dBm` on a `90%` airtime-saturated channel stutters badly!' },
      { term: 'Four Hidden Failure Modes Predictive Tools Miss', detail: '(1) **Unmarked construction materials** (foil insulation, fire-rated lead walls, low-E glass), (2) **Dynamic inventory & occupancy** (empty warehouse vs stacked pallets; empty lecture hall vs 500 human water-bags), (3) **Non-Wi-Fi emitters** (welders, microwaves, neighboring tenants), and (4) **Client firmware/driver quirks** (broken 802.11r/FT, sticky roaming, poor antenna diversity).' }
    ],
    architectureDetails: [
      'Pre-deployment **AP-on-a-Stick (APoS)** ROI: Spend 1–2 days mounting one representative AP on a tripod inside a tricky steel warehouse, hospital wing, or heritage brick building *before* pulling 200 Cat6A drops. Measuring true attenuation once eliminates costly post-install recabling change orders!',
      'Always capture **calibrated client-offset measurements**: Know your survey adapter offset vs the actual corporate smartphone/barcode scanner (often `3–8 dB` difference) and test *with the worst-case production client* during acceptance testing.',
      'Precondition & Risk Warning: Never sign a fixed-price SLA guaranteeing "exact Mbps throughput everywhere" or "guaranteed -65 dBm on every client OS" based solely on an uncalibrated PDF floorplan predictive render. Frame contracts around calibrated test conditions, target client hardware class, band, channel width, and clean-spectrum assumptions.',
      'Deterministic Rollback: Keep every raw survey project file (`.esx`/export), pre-install APoS measurement log, wall-loss table, and post-install **as-built** report versioned alongside the change ticket so future expansions or vendor migrations have an indisputable empirical baseline.'
    ],
    cliConfigs: [
      {
        title: 'Engineering Acceptance Test Criteria Template (With Explicit Assumptions) (Simulated)',
        platform: 'Design Sign-Off Specification (Simulated Template)',
        code: `# Acceptance Criteria Template — Explicit Assumptions Required (NO universal blanket guarantees!)
# 1. Measurement Tool: Calibrated survey adapter (offset logged vs target corporate client: e.g., -4 dB delta)
# 2. Target Band & Width: 5 GHz (20 MHz, DFS enabled excl. 120-128) | 6 GHz (80 MHz, EU LPI 5945-6425)
# 3. Coverage Objective (Passive): Primary >= -67 dBm (design assumption, quiet floor <= -90 dBm)
# 4. Roaming Objective (Active): Secondary AP >= -70 dBm along walking paths; zero lost app sessions
# 5. Capacity & Spectrum Gate: Channel Util < 60% peak baseline; no persistent AQ interferer > 50% duty cycle
# 6. Excluded / Caveat Conditions: Client driver bugs, future tenant CCI, physical shelving relocation >10%`
      },
      {
        title: 'Catalyst 9800 IOS-XE 17.15 — Export Baseline RF Evidence Post-Survey (Simulated)',
        platform: 'Cisco Catalyst 9800 (IOS-XE 17.15.x) CLI (Simulated)',
        code: `! Archive as-built controller RF state immediately after acceptance validation walk
show ap summary
show ap dot11 24ghz summary
show ap dot11 5ghz summary
show ap dot11 6ghz summary
show wireless profile rf summary
show ap dot11 5ghz radar-history
show wireless country configured`
      }
    ],
    expected: 'Simulated evidence: Device tested: 0. Acceptance criteria explicitly tie RSSI/SNR/utilization metrics to band, width, client offset, noise floor, and dynamic occupancy assumptions—replacing vague unprovable "-67 dBm everywhere guaranteed" clauses with defensible engineering evidence.',
    comparisonTable: {
      title: 'RF Validation Methods — What Each Proves & What It CANNOT Prove',
      headers: ['Method', 'Cost / Speed', 'What It Accurately Catches', 'What It CANNOT Guarantee'],
      rows: [
        ['**Analytical RF Math** (FSPL, kTB, airtime)', 'Minutes / Zero $', 'Illegal EIRP, coax waste, capacity impossibilities, band deltas', '3D walls, multipath fading, hidden sources, client drivers'],
        ['**Predictive Software** (Ekahau/Hamina)', 'Hours / Moderate $', 'AP count estimates, channel reuse, antenna height/type comparisons', 'Hidden rebar/foil, tenant CCI, real inventory loads, driver bugs'],
        ['**AP-on-a-Stick (APoS)**', '1–2 days / Mid $', 'True local wall losses, rack shadow depth, ceiling-mount viability', 'Future floor-wide multi-AP contention & peak busy-hour loads'],
        ['**Post-Install Passive + Active Survey**', '1–3 days / High value', 'Actual coverage, spectrum interferers, roam drops, real TCP/VoIP', 'Immunity against future construction, new tenants, or OS bugs']
      ]
    },
    troubleshooting: [
      {
        symptom: 'Predictive Ekahau render showed lush green `-62 dBm` across the entire office, yet post-install walk measures `-78 dBm` behind core corridors',
        causes: ['Architect left default drywall (`3 dB`) on walls that were actually double cinderblock, steel fire barriers, or foil-insulated shafts.'],
        resolution: ['Perform wall-loss calibration measurements, update material attenuation overrides inside the project file, re-run predictive gap fill, and add targeted APs where validated.']
      },
      {
        symptom: 'Customer demands contractual refund claiming their old Windows laptop shows `-71 dBm` inside a room certified at `-66 dBm`',
        causes: ['Unstated measurement assumptions (`-66 dBm` verified on calibrated Sidekick/macOS adapter vs `±5 dB` vendor RSSI variance on legacy laptop NIC).'],
        resolution: ['Always document calibrated test adapter, height (`~1.2–1.5 m`), orientation, and target client-offset table in the Statement of Work and acceptance report before installation.']
      }
    ],
    interviewQA: [
      { q: 'Why do Principal wireless architects refuse to say "-67 dBm guarantees great Wi-Fi"?', a: 'B1-B2: Signal strength alone ignores noise, crowding, and client differences. Senior Detail: `-67 dBm` without stating **noise floor/SINR**, **channel width**, **airtime utilization**, **retry rate**, **vendor RSSI offset (`±3–6 dB`)**, and **target client class** is an incomplete statement. A quiet `-70 dBm` cell outperforms a congested `-58 dBm` cell every time.', difficulty: 'Principal' },
      { q: 'When would you insist on an AP-on-a-Stick (APoS) pre-deployment survey before approving a BOM?', a: 'B1-B2: Whenever walls or racks are unusual or expensive to re-cable later. Senior Detail: High-bay steel warehouses, cold-storage freezers, historic brick/stone buildings, hospitals (lead-lined X-ray rooms), and marine/industrial plants—anywhere generic CAD wall attenuation tables can miss real loss by `10–20+ dB`.', difficulty: 'Senior' },
      { q: 'What is the difference between a passive, active, and spectrum post-install validation survey?', a: 'B1-B2: Passive listens to beacons, active actually sends traffic/tests roaming, and spectrum checks non-Wi-Fi noise. Senior Detail: **Passive** verifies cell coverage/overlap/BSSIDs across channels. **Active** connects real/target client NICs to test DHCP, DNS, iPerf throughput, packet loss, and live roaming transitions. **Spectrum** captures raw FFT/waterfall non-Wi-Fi energy invisible to packet decoders.', difficulty: 'Senior' },
      { q: 'If RF spreadsheets cannot replace Ekahau or site surveys, why do we still learn dB/FSPL/kTB/airtime math?', a: 'B1-B2: To sanity-check tools and spot impossible designs immediately! Senior Detail: Garbage in = garbage out in predictive tools. First-principles math lets you verify EIRP legality, catch `10 m` coax loss mistakes, debunk `320 MHz` EU enterprise hype, and challenge inflated vendor datasheet capacity promises during architecture reviews and interviews.', difficulty: 'Principal' }
    ],
    labExercise: {
      title: 'Lab: Write a Defensible Enterprise Wireless Acceptance Test Spec',
      objectives: ['Replace dogma with assumption-explicit metrics', 'Combine math, predictive, and active validation'],
      steps: [
        'Draft a 1-page acceptance criteria sheet for a 50-AP EU office specifying measurement tool, adapter offset, band/width, active test payload, and explicit out-of-scope exclusions.',
        'List 4 failure modes where an uncalibrated predictive heatmap disagrees with physical reality by `>10 dB`.',
        'Define the exact archive artifact bundle saved to Git/CMDB after sign-off (survey file, wall table, C9800 CLI snapshot, radar history).'
      ]
    },
    references: [
      { label: 'Cisco Radio Resource Management White Paper', url: REFS.ciscoRrmWp },
      { label: 'Cisco Wi-Fi 7 & 6 GHz Migration Guide', url: REFS.ciscoWifi7Mig },
      { label: 'RFC 5737 (Documentation Address Blocks)', url: REFS.rfc5737 }
    ]
  });
})();
