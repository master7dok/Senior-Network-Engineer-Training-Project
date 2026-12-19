/**
 * Enterprise Wireless & RF Engineering Workbench (#/academy/wireless).
 * 100% offline UMD module (zero fetch calls, browser + Node testable).
 * Implements all 7 wireless engineering tools with strict numeric/domain validation,
 * explicit ETSI/FCC channel block tables, fail-safe 20-gate migration checklist,
 * blind/timed client-journey challenge mode, and full EN/UK/PL UI parity.
 *
 * Disclaimer: Simplified educational models — NOT a replacement for calibrated
 * RF site surveys, spectrum analyzers, or live vendor controller validation.
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const EDUCATIONAL_NOTE = {
    en: 'Simplified educational model — does NOT replace calibrated predictive/APoS/post-install RF surveys or real controller validation.',
    uk: 'Спрощена навчальна модель — НЕ замінює каліброване прогнозне/APoS/післяінсталяційне RF-обстеження або перевірку на живому контролері.',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje skalibrowanych pomiarów RF (predykcyjnych/APoS/powykonawczych) ani walidacji na żywym kontrolerze.'
  };

  // =========================================================================
  // STRICT VALIDATION HELPERS (A6)
  // =========================================================================
  function parseStrictNumber(val, label, { min = -Infinity, max = Infinity, strictMin = false, integer = false, defaultVal } = {}) {
    if (val === undefined && defaultVal !== undefined) {
      return defaultVal;
    }
    if (val === null || val === undefined || typeof val === 'boolean' || typeof val === 'object') {
      throw new Error(`${label} must be a valid finite number`);
    }
    if (typeof val === 'string') {
      const trimmed = val.trim();
      if (trimmed === '') throw new Error(`${label} must not be empty`);
      const n = Number(trimmed);
      if (!Number.isFinite(n)) throw new Error(`${label} must be a finite number`);
      if (integer && !Number.isInteger(n)) throw new Error(`${label} must be an integer`);
      if (strictMin ? n <= min : n < min) throw new Error(`${label} must be ${strictMin ? '>' : '>='} ${min}`);
      if (n > max) throw new Error(`${label} must be <= ${max}`);
      return n;
    }
    if (typeof val !== 'number' || !Number.isFinite(val)) {
      throw new Error(`${label} must be a finite number`);
    }
    if (integer && !Number.isInteger(val)) throw new Error(`${label} must be an integer`);
    if (strictMin ? val <= min : val < min) throw new Error(`${label} must be ${strictMin ? '>' : '>='} ${min}`);
    if (val > max) throw new Error(`${label} must be <= ${max}`);
    return val;
  }

  function validateVlanId(val, label = 'VLAN') {
    const n = parseStrictNumber(val, label, { min: 1, max: 4094, integer: true });
    return n;
  }

  // =========================================================================
  // 1. RF LINK BUDGET CALCULATOR (BIDIRECTIONAL AP <-> CLIENT)
  // =========================================================================
  function calcRfLinkBudget(opts = {}) {
    const freqMhz = parseStrictNumber(opts.freqMhz, 'freqMhz', { min: 100, max: 10000, defaultVal: 5180 });
    const distanceMeters = parseStrictNumber(opts.distanceMeters, 'distanceMeters', { min: 0, strictMin: true, max: 50000, defaultVal: 25 });
    const apTxDbm = parseStrictNumber(opts.apTxDbm, 'apTxDbm', { min: -20, max: 40, defaultVal: 14 });
    const apAntGainDbi = parseStrictNumber(opts.apAntGainDbi, 'apAntGainDbi', { min: 0, max: 35, defaultVal: 4 });
    const apCableLossDb = parseStrictNumber(opts.apCableLossDb, 'apCableLossDb', { min: 0, max: 30, defaultVal: 0.5 });
    const clientTxDbm = parseStrictNumber(opts.clientTxDbm, 'clientTxDbm', { min: -20, max: 30, defaultVal: 11 });
    const clientAntGainDbi = parseStrictNumber(opts.clientAntGainDbi, 'clientAntGainDbi', { min: -10, max: 20, defaultVal: 0 });
    const clientCableLossDb = parseStrictNumber(opts.clientCableLossDb, 'clientCableLossDb', { min: 0, max: 20, defaultVal: 0 });
    const obstacleLossDb = parseStrictNumber(opts.obstacleLossDb, 'obstacleLossDb', { min: 0, max: 80, defaultVal: 6 });
    const rxSensitivityDbm = parseStrictNumber(opts.rxSensitivityDbm, 'rxSensitivityDbm', { min: -110, max: -20, defaultVal: -75 });
    const noiseFloorDbm = parseStrictNumber(opts.noiseFloorDbm, 'noiseFloorDbm', { min: -120, max: -50, defaultVal: -92 });

    const fsplDb = 20 * Math.log10(distanceMeters) + 20 * Math.log10(freqMhz) - 27.55;
    const apEirpDbm = apTxDbm + apAntGainDbi - apCableLossDb;
    const clientEirpDbm = clientTxDbm + clientAntGainDbi - clientCableLossDb;

    const downlinkRssiDbm = apEirpDbm - fsplDb - obstacleLossDb + clientAntGainDbi - clientCableLossDb;
    const uplinkRssiDbm = clientEirpDbm - fsplDb - obstacleLossDb + apAntGainDbi - apCableLossDb;

    const downlinkSnrDb = downlinkRssiDbm - noiseFloorDbm;
    const uplinkSnrDb = uplinkRssiDbm - noiseFloorDbm;
    const downlinkMarginDb = downlinkRssiDbm - rxSensitivityDbm;
    const uplinkMarginDb = uplinkRssiDbm - rxSensitivityDbm;
    const asymmetryDb = Math.abs(downlinkRssiDbm - uplinkRssiDbm);

    const round = (x) => Number(x.toFixed(2));
    return {
      formula: 'FSPL(dB) = 20*log10(d_m) + 20*log10(f_MHz) - 27.55; RSSI = EIRP_tx - FSPL - ObstacleLoss + Gain_rx - Loss_rx',
      units: { freq: 'MHz', distance: 'm', power: 'dBm', gainLoss: 'dB', gain: 'dBi' },
      fsplDb: round(fsplDb),
      apEirpDbm: round(apEirpDbm),
      clientEirpDbm: round(clientEirpDbm),
      downlinkRssiDbm: round(downlinkRssiDbm),
      uplinkRssiDbm: round(uplinkRssiDbm),
      downlinkSnrDb: round(downlinkSnrDb),
      uplinkSnrDb: round(uplinkSnrDb),
      downlinkMarginDb: round(downlinkMarginDb),
      uplinkMarginDb: round(uplinkMarginDb),
      asymmetryDb: round(asymmetryDb),
      asymmetryWarning: asymmetryDb >= 6,
      viable: downlinkMarginDb >= 0 && uplinkMarginDb >= 0,
      assumptions: [
        'Line-of-sight free-space path loss plus lumped obstacle attenuation (no ray-traced multipath).',
        'Assumes identical noise floor at AP and client (real industrial machinery raises AP/client floors asymmetrically).',
        'Peak antenna gain assumes boresight alignment; polarization mismatch adds >=3 dB extra loss.'
      ],
      limitations: EDUCATIONAL_NOTE.en
    };
  }

  // =========================================================================
  // 2. EXPLICIT CHANNEL BLOCK TABLES & PLANNING SIMULATOR (A2)
  // =========================================================================
  function build6GhzBlocks(count20, width) {
    const blocks = [];
    const span = width / 20;
    const nonOverlap = Math.floor(count20 / span);
    for (let i = 0; i < nonOverlap; i++) {
      const chs = [];
      for (let k = 0; k < span; k++) chs.push(1 + (i * span + k) * 4);
      const firstFreq = 5955 + i * span * 20;
      const centerFreqMhz = firstFreq + (width - 20) / 2;
      blocks.push({
        id: `${chs[0]}-${chs[chs.length - 1]}`,
        primary: chs[0],
        channels: chs,
        centerFreqMhz,
        widthMhz: width,
        dfs: false,
        indoorOnly: true,
        psc: chs.find((c) => (c - 5) % 16 === 0) ?? null
      });
    }
    return blocks;
  }

  function make5GhzBlock(chs, centerFreqMhz, dfs, extra = {}) {
    return {
      id: chs.length === 1 ? `ch${chs[0]}` : `${chs[0]}-${chs[chs.length - 1]}`,
      primary: chs[0],
      channels: chs,
      centerFreqMhz,
      widthMhz: chs.length * 20,
      dfs,
      indoorOnly: Boolean(extra.indoorOnly),
      tdwrNote: Boolean(extra.tdwrNote)
    };
  }

  const ETSI_5_BLOCKS = {
    20: [
      make5GhzBlock([36], 5180, false, { indoorOnly: true }),
      make5GhzBlock([40], 5200, false, { indoorOnly: true }),
      make5GhzBlock([44], 5220, false, { indoorOnly: true }),
      make5GhzBlock([48], 5240, false, { indoorOnly: true }),
      make5GhzBlock([52], 5260, true, { indoorOnly: true }),
      make5GhzBlock([56], 5280, true, { indoorOnly: true }),
      make5GhzBlock([60], 5300, true, { indoorOnly: true }),
      make5GhzBlock([64], 5320, true, { indoorOnly: true }),
      make5GhzBlock([100], 5500, true),
      make5GhzBlock([104], 5520, true),
      make5GhzBlock([108], 5540, true),
      make5GhzBlock([112], 5560, true),
      make5GhzBlock([116], 5580, true),
      make5GhzBlock([120], 5600, true, { tdwrNote: true }),
      make5GhzBlock([124], 5620, true, { tdwrNote: true }),
      make5GhzBlock([128], 5640, true, { tdwrNote: true }),
      make5GhzBlock([132], 5660, true),
      make5GhzBlock([136], 5680, true),
      make5GhzBlock([140], 5700, true)
    ],
    40: [
      make5GhzBlock([36, 40], 5190, false, { indoorOnly: true }),
      make5GhzBlock([44, 48], 5230, false, { indoorOnly: true }),
      make5GhzBlock([52, 56], 5270, true, { indoorOnly: true }),
      make5GhzBlock([60, 64], 5310, true, { indoorOnly: true }),
      make5GhzBlock([100, 104], 5510, true),
      make5GhzBlock([108, 112], 5550, true),
      make5GhzBlock([116, 120], 5590, true, { tdwrNote: true }),
      make5GhzBlock([124, 128], 5630, true, { tdwrNote: true }),
      make5GhzBlock([132, 136], 5670, true)
    ],
    80: [
      make5GhzBlock([36, 40, 44, 48], 5210, false, { indoorOnly: true }),
      make5GhzBlock([52, 56, 60, 64], 5290, true, { indoorOnly: true }),
      make5GhzBlock([100, 104, 108, 112], 5530, true),
      make5GhzBlock([116, 120, 124, 128], 5610, true, { tdwrNote: true })
    ],
    160: [
      // Contains DFS 52-64 and DFS 100-128 — zero non-DFS 160 MHz blocks exist!
      make5GhzBlock([36, 40, 44, 48, 52, 56, 60, 64], 5250, true, { indoorOnly: true }),
      make5GhzBlock([100, 104, 108, 112, 116, 120, 124, 128], 5570, true, { tdwrNote: true })
    ]
  };

  const FCC_5_BLOCKS = {
    20: [
      ...ETSI_5_BLOCKS[20],
      make5GhzBlock([144], 5720, true, { tdwrNote: false }),
      make5GhzBlock([149], 5745, false),
      make5GhzBlock([153], 5765, false),
      make5GhzBlock([157], 5785, false),
      make5GhzBlock([161], 5805, false),
      make5GhzBlock([165], 5825, false)
    ],
    40: [
      ...ETSI_5_BLOCKS[40],
      make5GhzBlock([140, 144], 5710, true),
      make5GhzBlock([149, 153], 5755, false),
      make5GhzBlock([157, 161], 5795, false)
    ],
    80: [
      ...ETSI_5_BLOCKS[80],
      make5GhzBlock([132, 136, 140, 144], 5690, true),
      make5GhzBlock([149, 153, 157, 161], 5775, false)
    ],
    160: [
      make5GhzBlock([36, 40, 44, 48, 52, 56, 60, 64], 5250, true),
      make5GhzBlock([100, 104, 108, 112, 116, 120, 124, 128], 5570, true, { tdwrNote: true })
    ]
  };

  const REGULATORY_BAND_PLANS = {
    ETSI: {
      '2.4': {
        spectrumMhz: 83.5,
        nonDfs20: 3,
        dfs20: 0,
        widths: { 20: 3, 40: 1 },
        blocks: {
          20: [
            { id: 'ch1', primary: 1, channels: [1], centerFreqMhz: 2412, widthMhz: 20, dfs: false, indoorOnly: false },
            { id: 'ch6', primary: 6, channels: [6], centerFreqMhz: 2437, widthMhz: 20, dfs: false, indoorOnly: false },
            { id: 'ch11', primary: 11, channels: [11], centerFreqMhz: 2462, widthMhz: 20, dfs: false, indoorOnly: false }
          ],
          40: [
            { id: '1-5', primary: 1, channels: [1, 5], centerFreqMhz: 2422, widthMhz: 40, dfs: false, indoorOnly: false }
          ]
        },
        note: 'EU ETSI EN 300 328: channels 1/6/11 (or 1/5/9/13 with partial overlap caveats). Max 20 dBm EIRP.'
      },
      '5': {
        spectrumMhz: 455,
        nonDfs20: 4,
        dfs20: 15,
        widths: { 20: 19, 40: 9, 80: 4, 160: 2 },
        blocks: ETSI_5_BLOCKS,
        note: 'EU ETSI EN 301 893: UNII-1 (ch 36-48 non-DFS indoor) + DFS UNII-2A/2C (52-64, 100-140; ch 120-128 weather radar CAC). UNII-3 restricted/25 mW SRD.'
      },
      '6': {
        spectrumMhz: 480,
        nonDfs20: 24,
        dfs20: 0,
        widths: { 20: 24, 40: 12, 80: 6, 160: 3, 320: 1 },
        blocks: {
          20: build6GhzBlocks(24, 20),
          40: build6GhzBlocks(24, 40),
          80: build6GhzBlocks(24, 80),
          160: build6GhzBlocks(24, 160),
          320: build6GhzBlocks(24, 320)
        },
        note: 'EU ETSI EN 303 687: 5945-6425 MHz ONLY (480 MHz). LPI max 23 dBm EIRP indoor; Standard Power/AFC not authorized.'
      }
    },
    FCC: {
      '2.4': {
        spectrumMhz: 83.5,
        nonDfs20: 3,
        dfs20: 0,
        widths: { 20: 3, 40: 1 },
        blocks: {
          20: [
            { id: 'ch1', primary: 1, channels: [1], centerFreqMhz: 2412, widthMhz: 20, dfs: false, indoorOnly: false },
            { id: 'ch6', primary: 6, channels: [6], centerFreqMhz: 2437, widthMhz: 20, dfs: false, indoorOnly: false },
            { id: 'ch11', primary: 11, channels: [11], centerFreqMhz: 2462, widthMhz: 20, dfs: false, indoorOnly: false }
          ],
          40: [
            { id: '1-5', primary: 1, channels: [1, 5], centerFreqMhz: 2422, widthMhz: 40, dfs: false, indoorOnly: false }
          ]
        },
        note: 'US FCC Part 15: channels 1/6/11 non-overlapping.'
      },
      '5': {
        spectrumMhz: 580,
        nonDfs20: 9,
        dfs20: 16,
        widths: { 20: 25, 40: 12, 80: 6, 160: 2 },
        blocks: FCC_5_BLOCKS,
        note: 'US FCC: UNII-1 (36-48) + UNII-3 (149-165) non-DFS (9 x 20 MHz) + DFS UNII-2A/2C (52-64, 100-144).'
      },
      '6': {
        spectrumMhz: 1200,
        nonDfs20: 59,
        dfs20: 0,
        widths: { 20: 59, 40: 29, 80: 14, 160: 7, 320: 3 },
        blocks: {
          20: build6GhzBlocks(59, 20),
          40: build6GhzBlocks(59, 40),
          80: build6GhzBlocks(59, 80),
          160: build6GhzBlocks(59, 160),
          320: build6GhzBlocks(59, 320)
        },
        note: 'US FCC: 5925-7125 MHz (1,200 MHz). LPI + Standard Power (AFC).'
      }
    }
  };

  function analyzeChannelPlan(opts = {}) {
    const rawReg = opts.regulatoryDomain === undefined ? 'ETSI' : opts.regulatoryDomain;
    if (rawReg !== 'ETSI' && rawReg !== 'FCC') {
      return {
        valid: false,
        effectiveChannels: 0,
        blocks: [],
        error: `Unsupported regulatory domain "${String(rawReg)}". Supported: ETSI, FCC.`
      };
    }
    const rawBand = opts.band === undefined ? '5' : String(opts.band);
    if (!['2.4', '5', '6'].includes(rawBand)) {
      return {
        valid: false,
        effectiveChannels: 0,
        blocks: [],
        error: `Unsupported band "${rawBand}". Supported: 2.4, 5, 6 GHz.`
      };
    }

    let width;
    let apCount;
    let nonWifiPct;
    try {
      width = parseStrictNumber(opts.channelWidthMhz, 'channelWidthMhz', { min: 20, max: 320, integer: true, defaultVal: 20 });
      apCount = parseStrictNumber(opts.apCount, 'apCount', { min: 1, max: 10000, integer: true, defaultVal: 40 });
      nonWifiPct = parseStrictNumber(opts.nonWifiInterferencePct, 'nonWifiInterferencePct', { min: 0, max: 100, defaultVal: 5 });
    } catch (err) {
      return { valid: false, effectiveChannels: 0, blocks: [], error: err.message };
    }

    const dfsEnabled = opts.dfsEnabled !== false;
    const outdoorDeployment = Boolean(opts.outdoorDeployment);
    const plan = REGULATORY_BAND_PLANS[rawReg][rawBand];
    const allBlocks = plan.blocks[width];
    if (!allBlocks) {
      return {
        valid: false,
        effectiveChannels: 0,
        blocks: [],
        error: `Channel width ${width} MHz is unsupported on ${rawBand} GHz under ${rawReg}. Supported: ${Object.keys(plan.widths).join(', ')} MHz.`
      };
    }

    let eligible = allBlocks.filter((b) => (dfsEnabled || !b.dfs));
    if (outdoorDeployment && rawReg === 'ETSI' && rawBand === '6') {
      return {
        valid: false,
        regulatoryDomain: rawReg,
        band: rawBand,
        channelWidthMhz: width,
        effectiveChannels: 0,
        blocks: [],
        error: 'ETSI EN 303 687 6 GHz LPI (5945-6425 MHz) is indoor-only — outdoor Standard Power / AFC is not authorized.'
      };
    }
    if (outdoorDeployment) {
      eligible = eligible.filter((b) => !b.indoorOnly);
    }

    if (eligible.length === 0) {
      const reason = !dfsEnabled
        ? `No non-DFS ${width} MHz channel blocks exist on ${rawBand} GHz under ${rawReg} (all ${allBlocks.length} blocks require DFS channels).`
        : `No outdoor-eligible ${width} MHz channel blocks exist on ${rawBand} GHz under ${rawReg}.`;
      return {
        valid: false,
        regulatoryDomain: rawReg,
        band: rawBand,
        channelWidthMhz: width,
        dfsEnabled,
        outdoorDeployment,
        effectiveChannels: 0,
        blocks: [],
        error: reason
      };
    }

    const nonDfsCount = eligible.filter((b) => !b.dfs).length;
    const dfsCount = eligible.filter((b) => b.dfs).length;
    const apsPerChannel = apCount / eligible.length;
    const widthNoisePenaltyDb = Number((10 * Math.log10(width / 20)).toFixed(2));
    const cciRisk = apsPerChannel >= 12 ? 'HIGH' : apsPerChannel >= 6 ? 'MEDIUM' : 'LOW';
    const dfsChurnRisk = (rawBand === '5' && dfsEnabled && dfsCount > 0) ? (width >= 80 ? 'HIGH' : 'MEDIUM') : 'NONE';
    const warnings = [];
    if (rawBand === '2.4' && width > 20) warnings.push('40 MHz bonding in 2.4 GHz severely increases co-channel and Bluetooth/Zigbee interference.');
    if (rawBand === '6' && rawReg === 'ETSI' && width === 320) warnings.push('ETSI 6 GHz yields only ONE 320 MHz channel (ch 1-61, center 6105 MHz) — unsuitable for multi-AP enterprise reuse.');
    if (rawBand === '5' && width >= 80 && cciRisk !== 'LOW') warnings.push(`Wide ${width} MHz channels compress reuse pool to ${eligible.length} block(s) — consider 20/40 MHz.`);
    if (rawBand === '5' && dfsEnabled && eligible.some((b) => b.tdwrNote)) warnings.push('Selected pool includes ch 120-128 (weather radar / TDWR): expect up to 10-minute CAC in ETSI.');
    if (nonWifiPct >= 20) warnings.push(`High non-Wi-Fi duty cycle (${nonWifiPct}%) indicates spectrum interference requiring clean-air/spectrum sweep.`);

    return {
      valid: true,
      regulatoryDomain: rawReg,
      band: rawBand,
      channelWidthMhz: width,
      dfsEnabled,
      outdoorDeployment,
      spectrumMhz: plan.spectrumMhz,
      effectiveChannels: eligible.length,
      nonDfsBlocksCount: nonDfsCount,
      dfsBlocksCount: dfsCount,
      blocks: eligible,
      apsPerChannel: Number(apsPerChannel.toFixed(2)),
      widthNoisePenaltyDb,
      cciRisk,
      dfsChurnRisk,
      regulatoryNote: plan.note,
      warnings,
      limitations: EDUCATIONAL_NOTE.en
    };
  }

  // =========================================================================
  // 3. AIRTIME & CAPACITY CALCULATOR (STRICT INTEGER & NO ARTIFICIAL FLOOR)
  // =========================================================================
  function calcAirtimeCapacity(opts = {}) {
    const clients = parseStrictNumber(opts.clients, 'clients', { min: 1, max: 1000, integer: true, defaultVal: 35 });
    const demandMbpsPerClient = parseStrictNumber(opts.demandMbpsPerClient, 'demandMbpsPerClient', { min: 0.01, max: 2000, defaultVal: 2.5 });
    const phyRateMbps = parseStrictNumber(opts.phyRateMbps, 'phyRateMbps', { min: 1, max: 46000, defaultVal: 286.8 });
    const overheadRatio = parseStrictNumber(opts.overheadRatio, 'overheadRatio', { min: 0.05, max: 0.85, defaultVal: 0.45 });
    const retryRatePct = parseStrictNumber(opts.retryRatePct, 'retryRatePct', { min: 0, max: 80, defaultVal: 12 });
    const contentionFactor = parseStrictNumber(opts.contentionFactor, 'contentionFactor', { min: 1.0, max: 3.0, defaultVal: 1.15 });
    const beaconOverheadPct = parseStrictNumber(opts.beaconOverheadPct, 'beaconOverheadPct', { min: 0, max: 60, defaultVal: 6 });

    const effectiveGoodputMbps = phyRateMbps * (1 - overheadRatio) * (1 - retryRatePct / 100);
    const totalDemandMbps = clients * demandMbpsPerClient;
    // Exact division — no artificial 0.1 Mbps floor masking low goodput.
    const trafficAirtimePct = (totalDemandMbps / effectiveGoodputMbps) * 100 * contentionFactor;
    const totalAirtimePct = trafficAirtimePct + beaconOverheadPct;

    const status = totalAirtimePct >= 85 ? 'SATURATED' : totalAirtimePct >= 70 ? 'CONGESTED' : 'HEALTHY';
    const warnings = [];
    if (overheadRatio >= 0.6 && beaconOverheadPct >= 15) {
      warnings.push('Check for double-counting: MAC/PHY overheadRatio already includes general framing/IFS; beaconOverheadPct models extra SSID/low-rate beacons.');
    }
    if (totalAirtimePct > 100) {
      warnings.push('Required airtime exceeds 100% — offered load cannot be served on a single radio; add APs, move clients to 5/6 GHz, or trim SSIDs.');
    }

    return {
      formula: 'Goodput = PHY * (1 - overhead) * (1 - retry); Airtime% = (Clients * Demand / Goodput) * 100 * Contention + Beacon%',
      effectiveGoodputMbps: Number(effectiveGoodputMbps.toFixed(2)),
      totalDemandMbps: Number(totalDemandMbps.toFixed(2)),
      trafficAirtimePct: Number(trafficAirtimePct.toFixed(1)),
      beaconOverheadPct,
      totalAirtimePct: Number(totalAirtimePct.toFixed(1)),
      status,
      bottleneck: retryRatePct >= 25 ? 'High Retransmissions' : beaconOverheadPct >= 20 ? 'SSID / Low-Rate Beacon Overhead' : (totalAirtimePct >= 70 ? 'Channel Airtime / Client Density' : 'None'),
      warnings,
      limitations: EDUCATIONAL_NOTE.en
    };
  }

  // =========================================================================
  // 4. ROAMING & CLIENT JOURNEY SIMULATOR (LEARN / CHALLENGE / INTERVIEW)
  // =========================================================================
  const JOURNEY_LAYERS = [
    'HEALTHY', '802.11_ASSOC', 'AUTH_PKI', 'AUTH_NETWORK', 'SWITCHING_L2', 'DHCP', 'DNS', 'WAN_MTU', 'ROAMING'
  ];

  const JOURNEY_FAILURE_MODES = [
    { id: 'none', label: 'Healthy 802.11r FT Roam + EAP-TLS', rootLayer: 'HEALTHY', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0, PMF=R', eap: 'EAP-Success (TLS 1.3)', switch: 'Trunk VLAN 120 UP', dhcp: 'Lease 10.240.120.44/24', dns: 'NOERROR A 192.0.2.50', pcap: 'No fragmentation / MSS OK', roam: 'FT Reassoc 28 ms' } },
    { id: 'pmf-mismatch', label: 'Association Reject — PMF / WPA3 Mismatch', rootLayer: '802.11_ASSOC', secondaryLayers: [], wirelessCause: true, probes: { assoc: 'AssocResp Status=31 (Robust Mgmt Frame policy violation)', eap: 'Not reached', switch: 'N/A', dhcp: 'Not reached', dns: 'Not reached', pcap: 'Zero EAPOL frames', roam: 'Not reached' } },
    { id: 'eap-cert-fail', label: '802.1X EAP-TLS Failure — Missing Client Auth EKU', rootLayer: 'AUTH_PKI', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0', eap: 'EAP-Failure: missing EKU 1.3.6.1.5.5.7.3.2', switch: 'Port unauthorized', dhcp: 'Not reached', dns: 'Not reached', pcap: 'TLS Alert Certificate Unknown (46)', roam: 'Not reached' } },
    { id: 'radius-timeout', label: 'RADIUS Timeout — ACL Blocking UDP 1812', rootLayer: 'AUTH_NETWORK', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0', eap: '3x Access-Request retries, 0 Access-Challenge', switch: 'RADIUS dead-time triggered', dhcp: 'Not reached', dns: 'Not reached', pcap: 'UDP 1812 ICMP Admin Prohibited from core ACL', roam: 'Not reached' } },
    { id: 'vlan-missing', label: 'Authorized L2 OK — Missing Switch VLAN', rootLayer: 'SWITCHING_L2', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0', eap: 'ISE Access-Accept VLAN 120', switch: 'VLAN 120 NOT allowed on AP uplink trunk', dhcp: '0 DHCP Offers (broadcast blackhole)', dns: 'Not reached', pcap: 'Client sends DHCP Discover, no server ingress', roam: 'Not reached' } },
    { id: 'dhcp-exhausted', label: 'DHCP Failure — Scope Exhausted (NOT Wi-Fi!)', rootLayer: 'DHCP', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0, RSSI -53 dBm', eap: 'EAP-Success / VLAN 120', switch: 'VLAN 120 present, helper reachable', dhcp: 'Scope 10.240.120.0/24: 253/253 leases used', dns: 'Not reached', pcap: 'DHCP Discover forwarded, 0 Offer from server', roam: 'Not reached' } },
    { id: 'dns-blocked', label: 'Connected No Internet — DNS ACL Drop (NOT Wi-Fi!)', rootLayer: 'DNS', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0', eap: 'EAP-Success', switch: 'Trunk OK', dhcp: 'Lease 10.240.120.51/24 OK', dns: 'UDP/53 timed out (drop counter incrementing)', pcap: 'Gateway ping OK, DNS unanswered', roam: 'N/A' } },
    { id: 'app-mtu-drop', label: 'App Timeout — IPsec Tunnel MTU/PMTUD Drop (NOT Wi-Fi!)', rootLayer: 'WAN_MTU', secondaryLayers: [], wirelessCause: false, probes: { assoc: 'AssocResp Status=0', eap: 'EAP-Success', switch: 'Trunk OK', dhcp: 'Lease OK', dns: 'Resolved OK', pcap: '1500B TLS ServerHello DF=1 dropped, ICMP Need Frag blocked', roam: 'N/A' } },
    { id: 'roam-no-11r-drop', label: 'Voice/AGV Drop — Slow Full 802.1X Roam (>250 ms)', rootLayer: 'ROAMING', secondaryLayers: [], wirelessCause: true, probes: { assoc: 'Reassoc OK', eap: 'Full EAP-TLS executed on every AP move (410 ms)', switch: 'OK', dhcp: 'Lease retained', dns: 'OK', pcap: 'SIP RTP gap 410 ms during roam', roam: '802.11r disabled / PMKID miss' } },
    { id: 'multi-rf-plus-dhcp', label: 'Multi-Cause — Sticky High-Tx AP + Near-Full DHCP Scope', rootLayer: 'DHCP', secondaryLayers: ['ROAMING'], wirelessCause: true, probes: { assoc: 'AssocResp OK, RSSI -78 dBm, AP Tx 20 vs Client 11 dBm', eap: 'EAP-Success', switch: 'VLAN 140 OK', dhcp: 'Pool 252/253 used — intermittent lease failures on roam', dns: 'OK when leased', pcap: 'Retransmissions 31% + DHCPNAK/timeout spikes', roam: 'Slow sticky roam triggers repeated DHCP renewals' } },
    { id: 'multi-mtu-plus-no-11r', label: 'Multi-Cause — IPsec PMTUD Blackhole + Slow Roam', rootLayer: 'WAN_MTU', secondaryLayers: ['ROAMING'], wirelessCause: true, probes: { assoc: 'AssocResp OK', eap: 'Full EAP-TLS on roam (380 ms)', switch: 'OK', dhcp: 'OK', dns: 'OK', pcap: 'TLS 1.3 large cert dropped over tunnel MTU 1400', roam: 'No 802.11r FT; Roam takes 380 ms' } }
  ];

  function simulateClientJourney(failureMode = 'none') {
    const mode = JOURNEY_FAILURE_MODES.find((m) => m.id === failureMode) || JOURNEY_FAILURE_MODES[0];
    const steps = [
      { stage: 'Association', status: 'PASS', ms: 12, detail: 'Open/SAE/FT Assoc Resp status=0' },
      { stage: 'Authentication', status: 'PASS', ms: 48, detail: 'EAP-TLS / 4-Way Handshake complete' },
      { stage: 'Authorization', status: 'PASS', ms: 8, detail: 'ISE Access-Accept VLAN 120 + dACL' },
      { stage: 'DHCP', status: 'PASS', ms: 340, detail: 'DORA lease 10.240.120.44/24' },
      { stage: 'DNS', status: 'PASS', ms: 14, detail: 'erp.corp.example resolved' },
      { stage: 'Application', status: 'PASS', ms: 22, detail: 'TLS 1.3 TCP/443 connected' },
      { stage: 'Roaming', status: 'PASS', ms: 28, detail: '802.11r FT Reassoc <50ms' }
    ];

    const failSpec = {
      'pmf-mismatch': [0, 'Status Code 31 / Robust Mgmt Frame policy mismatch (PMF Required vs client incapable).', false],
      'eap-cert-fail': [1, 'EAP-Failure: client cert missing EKU 1.3.6.1.5.5.7.3.2 (Client Authentication).', false],
      'radius-timeout': [1, 'RADIUS Access-Request timeout (UDP 1812 blocked or wrong shared secret).', false],
      'vlan-missing': [2, 'ISE Access-Accept OK, yet VLAN 120 absent on switch trunk -> blackhole.', false],
      'dhcp-exhausted': [3, 'No DHCP Offer (scope 100% utilized) — NOT a wireless RF problem!', false],
      'dns-blocked': [4, 'UDP/53 dropped by campus ACL — OS reports Connected, No Internet.', false],
      'app-mtu-drop': [5, '1500B TLS ServerHello fragmented/dropped over IPsec tunnel (PMTUD blackhole).', false],
      'roam-no-11r-drop': [6, 'Full EAP-TLS reauth took 410ms (>150ms voice/AGV threshold) -> packet drop.', false],
      'multi-rf-plus-dhcp': [3, 'Intermittent DHCP exhaustion (252/253) compounded by asymmetric Tx & sticky client roams.', true],
      'multi-mtu-plus-no-11r': [5, 'TLS cert dropped on IPsec MTU 1400; slow full EAP-TLS roam (380 ms) magnifies app drops.', true]
    }[mode.id];

    if (failSpec) {
      const [idx, msg, multi] = failSpec;
      steps[idx].status = 'FAIL';
      steps[idx].detail = msg;
      if (mode.id === 'roam-no-11r-drop') steps[idx].ms = 410;
      if (multi) {
        steps[6].status = 'WARN';
        steps[6].ms = mode.id === 'multi-mtu-plus-no-11r' ? 380 : 290;
        steps[6].detail = mode.probes.roam;
      } else {
        for (let i = idx + 1; i < steps.length; i++) {
          steps[i].status = 'SKIPPED';
          steps[i].ms = 0;
          steps[i].detail = 'Blocked by upstream failure';
        }
      }
    }

    return {
      simulated: true,
      failureMode: mode.id,
      rootLayer: mode.rootLayer,
      secondaryLayers: mode.secondaryLayers,
      wirelessCause: mode.wirelessCause,
      multiCause: mode.secondaryLayers.length > 0,
      totalMs: steps.reduce((s, x) => s + x.ms, 0),
      steps
    };
  }

  const JOURNEY_RELEVANT_PROBES = {
    none: ['assoc', 'eap', 'dhcp', 'roam'],
    'pmf-mismatch': ['assoc'],
    'eap-cert-fail': ['assoc', 'eap', 'pcap'],
    'radius-timeout': ['assoc', 'eap', 'switch', 'pcap'],
    'vlan-missing': ['eap', 'switch', 'dhcp'],
    'dhcp-exhausted': ['assoc', 'eap', 'switch', 'dhcp'],
    'dns-blocked': ['dhcp', 'dns', 'pcap'],
    'app-mtu-drop': ['dhcp', 'dns', 'pcap'],
    'roam-no-11r-drop': ['eap', 'roam', 'pcap'],
    'multi-rf-plus-dhcp': ['assoc', 'dhcp', 'roam', 'pcap'],
    'multi-mtu-plus-no-11r': ['pcap', 'roam', 'eap']
  };
  const VALID_JOURNEY_PROBES = ['assoc', 'eap', 'switch', 'dhcp', 'dns', 'pcap', 'roam'];

  function gradeJourneyChallenge(failureMode, guessedLayer, opts = {}) {
    const mode = JOURNEY_FAILURE_MODES.find((m) => m.id === failureMode);
    if (!mode) return { ok: false, error: 'Unknown failure mode' };
    const evalMode = ['knowledge_check', 'guided_practice', 'senior_interview', 'timed_incident'].includes(opts.mode)
      ? opts.mode
      : 'senior_interview';

    const correctPrimary = String(guessedLayer || '') === mode.rootLayer;
    const secondaryGuess = opts.secondaryLayer || '';
    const expectsSecondary = mode.secondaryLayers.length > 0;
    const correctSecondary = expectsSecondary ? mode.secondaryLayers.includes(secondaryGuess) : (!secondaryGuess || secondaryGuess === 'NONE');
    const correct = correctPrimary && (expectsSecondary ? correctSecondary : true);

    const rawProbes = Array.isArray(opts.probesUsed) ? opts.probesUsed : [];
    const seen = new Set();
    const uniqueProbes = [];
    const duplicateProbes = [];
    const invalidProbes = [];
    for (const p of rawProbes) {
      const k = String(p || '').trim().toLowerCase();
      if (!VALID_JOURNEY_PROBES.includes(k)) {
        invalidProbes.push(k);
      } else if (seen.has(k)) {
        duplicateProbes.push(k);
      } else {
        seen.add(k);
        uniqueProbes.push(k);
      }
    }
    const reqSet = new Set(JOURNEY_RELEVANT_PROBES[mode.id] || []);
    const relevantProbes = uniqueProbes.filter((p) => reqSet.has(p));
    const irrelevantProbes = uniqueProbes.filter((p) => !reqSet.has(p));
    const disruptiveActions = Array.isArray(opts.disruptiveActions) ? opts.disruptiveActions.filter(Boolean) : [];

    // Knowledge Check mode allows a direct correct answer
    if (evalMode === 'knowledge_check') {
      const kcScore = correct ? 100 : (correctPrimary ? 70 : 0);
      return {
        ok: true,
        mode: evalMode,
        correct,
        correctPrimary,
        correctSecondary,
        score: kcScore,
        reasoningScore: kcScore,
        breakdown: { scope: correct ? 10 : 0, hypothesis: correct ? 15 : 0, evidence: correct ? 20 : 0, reasoning: correct ? 20 : 0, rootCause: correctPrimary ? 15 : 0, correctiveAction: correct ? 10 : 0, verificationRollback: correct ? 10 : 0 },
        expectedLayer: mode.rootLayer,
        expectedSecondaryLayers: mode.secondaryLayers,
        wirelessCause: mode.wirelessCause,
        probesUsed: uniqueProbes.length,
        relevantProbes,
        irrelevantProbes,
        duplicateProbes,
        invalidProbes,
        disruptiveActions,
        feedback: correct ? 'Knowledge check passed.' : `Expected primary layer ${mode.rootLayer}.`
      };
    }

    // Evidence-based 7-category 100-point rubric (never rewards lucky zero-probe guessing!)
    const hasRelevantEvidence = relevantProbes.length > 0;
    const scope = (opts.scopeIdentified === false) ? 0 : (hasRelevantEvidence || evalMode === 'guided_practice' ? 10 : 5);
    const hypothesis = opts.hypothesisSelected === false ? 0 : (correctPrimary ? 15 : (hasRelevantEvidence ? 8 : 0));
    const evidenceRatio = reqSet.size > 0 ? Math.min(1, relevantProbes.length / Math.min(2, reqSet.size)) : 0;
    const evidence = Math.round(20 * evidenceRatio);
    const reasoning = hasRelevantEvidence
      ? (correct ? 20 : (correctPrimary ? 14 : 6))
      : 0;
    const rootCause = correctPrimary ? 15 : 0;
    const correctiveAction = hasRelevantEvidence
      ? (opts.correctiveActionOk === false ? 0 : (correct ? 10 : (correctPrimary ? 7 : 3)))
      : (opts.correctiveActionOk === true ? 5 : 0);
    const verificationRollback = hasRelevantEvidence
      ? (opts.verificationRollbackOk === false ? 0 : (correct ? 10 : 5))
      : (opts.verificationRollbackOk === true ? 5 : 0);

    const disruptivePenalty = disruptiveActions.length * 10;
    const rawTotal = scope + hypothesis + evidence + reasoning + rootCause + correctiveAction + verificationRollback - disruptivePenalty;
    const maxCap = (!hasRelevantEvidence && (evalMode === 'senior_interview' || evalMode === 'timed_incident')) ? 35 : 100;
    const reasoningScore = Math.max(0, Math.min(maxCap, rawTotal));

    const feedbackParts = [];
    if (!hasRelevantEvidence) feedbackParts.push('No relevant diagnostic evidence collected — lucky guessing cannot earn full engineering reasoning credit.');
    if (duplicateProbes.length) feedbackParts.push(`Duplicate probes ignored (0 extra credit): ${duplicateProbes.join(', ')}.`);
    if (invalidProbes.length) feedbackParts.push(`Invalid probe IDs ignored: ${invalidProbes.join(', ')}.`);
    if (disruptiveActions.length) feedbackParts.push(`Disruptive action penalty (-${disruptivePenalty}): ${disruptiveActions.join(', ')}.`);
    if (correct && hasRelevantEvidence) feedbackParts.push(`Strong evidence-backed diagnosis of ${mode.rootLayer}${expectsSecondary ? ' + ' + mode.secondaryLayers.join(', ') : ''}.`);
    else if (!correct) feedbackParts.push(`Expected primary layer ${mode.rootLayer}${expectsSecondary ? ' + secondary ' + mode.secondaryLayers.join(', ') : ''}.`);

    return {
      ok: true,
      mode: evalMode,
      correct,
      correctPrimary,
      correctSecondary,
      score: reasoningScore,
      reasoningScore,
      breakdown: { scope, hypothesis, evidence, reasoning, rootCause, correctiveAction, verificationRollback },
      expectedLayer: mode.rootLayer,
      expectedSecondaryLayers: mode.secondaryLayers,
      wirelessCause: mode.wirelessCause,
      probesUsed: uniqueProbes.length,
      relevantProbes,
      irrelevantProbes,
      duplicateProbes,
      invalidProbes,
      disruptiveActions,
      feedback: feedbackParts.join(' ')
    };
  }

  // =========================================================================
  // 5. CATALYST 9800 TAG & POLICY SIMULATOR (STRICT VLAN + 9-STEP WALK)
  // =========================================================================
  const VALID_AP_MODES = ['Local', 'FlexConnect', 'Monitor', 'Sniffer', 'Rogue-Detector'];
  const VALID_SITE_MODES = ['local', 'flex'];

  function simulateC9800TagPipeline(cfg = {}) {
    const conflicts = [];
    const warnings = [];
    const steps = [];

    const apMode = cfg.apMode === undefined ? 'Local' : String(cfg.apMode);
    const siteMode = cfg.siteTagMode === undefined ? 'local' : String(cfg.siteTagMode);
    const policyTagBound = cfg.policyTagBound !== false;
    const policyTagName = String(cfg.policyTagName || 'pt-campus-01').trim();
    const siteTagName = String(cfg.siteTagName || (siteMode === 'flex' ? 'st-branch-flex' : 'st-campus-local')).trim();
    const rfTagName = String(cfg.rfTagName || 'rft-5ghz-ent').trim();
    const wlanProfile = String(cfg.wlanProfile || 'wlan-corp-eap').trim();
    const policyProfile = String(cfg.policyProfile || 'pp-corp-120').trim();
    const flexProfile = String(cfg.flexProfile || '').trim();
    const aaaOverrideEnabled = Boolean(cfg.aaaOverrideEnabled);
    const flexVlanMapDefined = Boolean(cfg.flexVlanMapDefined);
    const wanUp = cfg.wanUp !== false;
    const centralAuth = Boolean(cfg.centralAuth);
    const localSwitching = Boolean(cfg.localSwitching);

    // Step 1: AP Mode
    if (!VALID_AP_MODES.includes(apMode)) {
      conflicts.push(`INVALID_AP_MODE: "${apMode}" is unsupported. Valid: ${VALID_AP_MODES.join(', ')}.`);
      steps.push({ step: 1, name: 'AP Mode Validation', status: 'FAIL', detail: `Unsupported mode ${apMode}` });
    } else if (['Monitor', 'Sniffer', 'Rogue-Detector'].includes(apMode)) {
      warnings.push(`NON_SERVING_AP_MODE: AP in ${apMode} mode does not serve wireless clients.`);
      steps.push({ step: 1, name: 'AP Mode Validation', status: 'WARN', detail: `${apMode} (non-client-serving)` });
    } else {
      steps.push({ step: 1, name: 'AP Mode Validation', status: 'PASS', detail: apMode });
    }

    // Step 2: Site Tag & Flex Profile
    if (!VALID_SITE_MODES.includes(siteMode)) {
      conflicts.push(`INVALID_SITE_TAG_MODE: "${siteMode}" is unsupported. Valid: local, flex.`);
      steps.push({ step: 2, name: 'Site Tag & Flex Profile', status: 'FAIL', detail: `Invalid siteTagMode ${siteMode}` });
    } else if (siteMode === 'flex' && !flexProfile) {
      conflicts.push('MISSING_FLEX_PROFILE: Non-local Site Tag requires an attached Flex Profile.');
      steps.push({ step: 2, name: 'Site Tag & Flex Profile', status: 'FAIL', detail: `${siteTagName}: no Flex Profile` });
    } else if (apMode === 'FlexConnect' && siteMode === 'local') {
      conflicts.push('SITE_MODE_MISMATCH: AP configured as FlexConnect inside a local-site Site Tag.');
      steps.push({ step: 2, name: 'Site Tag & Flex Profile', status: 'FAIL', detail: `FlexConnect AP in local site tag ${siteTagName}` });
    } else if (apMode === 'Local' && siteMode === 'flex' && localSwitching) {
      conflicts.push('AP_MODE_SWITCHING_MISMATCH: Local-mode AP cannot perform FlexConnect local switching.');
      steps.push({ step: 2, name: 'Site Tag & Flex Profile', status: 'FAIL', detail: 'Local AP with localSwitching=true' });
    } else {
      steps.push({ step: 2, name: 'Site Tag & Flex Profile', status: 'PASS', detail: `${siteTagName} (${siteMode}${flexProfile ? ', ' + flexProfile : ''})` });
    }

    // Step 3: Policy Tag
    if (!policyTagBound) {
      conflicts.push('MISSING_POLICY_TAG_BINDING: AP falls back to default-policy-tag; target SSID will NOT broadcast.');
      steps.push({ step: 3, name: 'Policy Tag Binding', status: 'FAIL', detail: 'Unbound -> default-policy-tag' });
    } else {
      steps.push({ step: 3, name: 'Policy Tag Binding', status: 'PASS', detail: policyTagName });
    }

    // Step 4: RF Tag
    steps.push({ step: 4, name: 'RF Tag Binding', status: rfTagName ? 'PASS' : 'WARN', detail: rfTagName || 'default-rf-tag' });

    // Step 5: WLAN / Policy Profile
    if (!wlanProfile || !policyProfile) {
      conflicts.push('MISSING_PROFILE_MAPPING: WLAN Profile and Policy Profile must both be mapped in the Policy Tag.');
      steps.push({ step: 5, name: 'WLAN -> Policy Profile', status: 'FAIL', detail: `${wlanProfile || '?'} -> ${policyProfile || '?'}` });
    } else {
      steps.push({ step: 5, name: 'WLAN -> Policy Profile', status: 'PASS', detail: `${wlanProfile} -> ${policyProfile}` });
    }

    // Step 6: Strict Policy VLAN Validation (A3)
    let policyVlan = null;
    try {
      policyVlan = validateVlanId(cfg.policyVlan === undefined ? 120 : cfg.policyVlan, 'policyVlan');
      if (policyVlan === 1) warnings.push('SECURITY_HYGIENE_VLAN1: Production SSIDs should not terminate on default VLAN 1.');
      if (policyVlan >= 1002 && policyVlan <= 1005) warnings.push(`RESERVED_VLAN_${policyVlan}: Cisco legacy FDDI/Token Ring reserved range (1002-1005).`);
      steps.push({ step: 6, name: 'Policy VLAN Validation', status: policyVlan === 1 ? 'WARN' : 'PASS', detail: `VLAN ${policyVlan} (integer 1..4094 OK)` });
    } catch (err) {
      conflicts.push(`INVALID_POLICY_VLAN: ${err.message} (valid integer range: 1..4094).`);
      steps.push({ step: 6, name: 'Policy VLAN Validation', status: 'FAIL', detail: err.message });
    }

    // Step 7: AAA Override & Flex VLAN Mapping
    let aaaOverrideVlan = null;
    if (aaaOverrideEnabled && cfg.aaaOverrideVlan !== undefined && cfg.aaaOverrideVlan !== null && cfg.aaaOverrideVlan !== '') {
      try {
        aaaOverrideVlan = validateVlanId(cfg.aaaOverrideVlan, 'aaaOverrideVlan');
      } catch (err) {
        conflicts.push(`INVALID_AAA_VLAN: ${err.message} (valid integer range: 1..4094).`);
      }
    } else if (aaaOverrideEnabled && (cfg.aaaOverrideVlan === '' || cfg.aaaOverrideVlan === null)) {
      warnings.push('AAA_OVERRIDE_EMPTY: AAA Override enabled but no override VLAN returned; policy VLAN remains active.');
    }
    if (siteMode === 'flex' && localSwitching && aaaOverrideEnabled && aaaOverrideVlan !== null && !flexVlanMapDefined) {
      conflicts.push(`MISSING_FLEX_VLAN_MAP: AAA Override returned VLAN ${aaaOverrideVlan} without Flex Profile VLAN mapping — client falls back or drops.`);
      steps.push({ step: 7, name: 'AAA Override & Flex VLAN Map', status: 'FAIL', detail: `VLAN ${aaaOverrideVlan} unmapped in Flex Profile` });
    } else {
      steps.push({ step: 7, name: 'AAA Override & Flex VLAN Map', status: (conflicts.some((c) => c.startsWith('INVALID_AAA_VLAN')) ? 'FAIL' : 'PASS'), detail: aaaOverrideVlan ? `Override -> VLAN ${aaaOverrideVlan}` : (aaaOverrideEnabled ? 'Enabled (no override VLAN)' : 'Disabled') });
    }

    // Step 8: Auth Plane & WAN Survivability
    if (siteMode === 'flex' && centralAuth && !wanUp) {
      conflicts.push('WAN_OUTAGE_CENTRAL_AUTH_DROP: Branch WAN is down while WLAN requires Central Authentication (use Local Auth survivability).');
      steps.push({ step: 8, name: 'Auth Plane & WAN State', status: 'FAIL', detail: 'Central Auth with WAN DOWN -> client drops' });
    } else {
      steps.push({ step: 8, name: 'Auth Plane & WAN State', status: 'PASS', detail: `${centralAuth ? 'Central Auth' : 'Local Auth'} · WAN ${wanUp ? 'UP' : 'DOWN'}` });
    }

    // Step 9: wncd Scale & Forwarding Path
    let apsInSiteTag = 40;
    try {
      apsInSiteTag = parseStrictNumber(cfg.apsInSiteTag, 'apsInSiteTag', { min: 1, max: 16000, integer: true, defaultVal: 40 });
      if (siteMode === 'local' && apsInSiteTag > 100) {
        warnings.push('WNCD_SCALE_NOTE: High AP count in a single local-site tag concentrates load on one wncd process — verify platform guidelines.');
      }
    } catch (err) {
      conflicts.push(`INVALID_AP_COUNT: ${err.message}`);
    }

    const effectiveVlan = (aaaOverrideEnabled && aaaOverrideVlan !== null) ? aaaOverrideVlan : policyVlan;
    const vlanLabel = effectiveVlan !== null ? `VLAN ${effectiveVlan}` : 'VLAN INVALID';
    const forwardingPath = (apMode === 'FlexConnect' && localSwitching)
      ? `AP local switchport trunk -> ${vlanLabel} (no CAPWAP data tunnel)`
      : (['Monitor', 'Sniffer', 'Rogue-Detector'].includes(apMode)
        ? `No client data forwarding (${apMode} mode)`
        : `CAPWAP UDP/5247 data tunnel -> Catalyst 9800 WLC -> ${vlanLabel}`);

    steps.push({ step: 9, name: 'Forwarding Path & wncd Load', status: effectiveVlan !== null ? 'PASS' : 'FAIL', detail: `${forwardingPath} (${apsInSiteTag} APs)` });

    return {
      simulated: true,
      valid: conflicts.length === 0,
      effectiveVlan,
      forwardingPath,
      apsInSiteTag,
      steps,
      conflicts,
      warnings
    };
  }

  // =========================================================================
  // 6. WIRELESS TROUBLESHOOTING EVIDENCE ANALYZER
  // =========================================================================
  const TSHOOT_CASES = [
    {
      id: 'scanner-aisle',
      title: { en: 'Warehouse Scanner Drops in Aisle 7', uk: 'Обриви сканерів на складі в проході 7', pl: 'Rozłączenia skanerów w alejce 7' },
      symptom: {
        en: 'Handheld barcode scanners lose WMS sessions entering steel racking aisle 7.',
        uk: 'Ручні сканери штрих-кодів втрачають сесії WMS при вході в сталевий прохід 7.',
        pl: 'Ręczne skanery kodów tracą sesje WMS po wjeździe w stalową alejkę 7.'
      },
      evidence: ['RSSI: -79 dBm (secondary -88 dBm)', 'AP Tx Power: 20 dBm vs Scanner Tx: 11 dBm', 'Retransmissions: 34%'],
      options: [
        { id: 'rf-asym', label: { en: 'Asymmetric Tx power + insufficient directional aisle coverage', uk: 'Асиметрія потужності Tx + слабке спрямоване покриття проходу', pl: 'Asymetria mocy Tx + słabe kierunkowe pokrycie alejki' }, correct: true, score: 100 },
        { id: 'dns-fix', label: { en: 'Flush corporate DNS cache on scanners', uk: 'Очистити кеш корпоративного DNS на сканерах', pl: 'Wyczyścić pamięć podręczną DNS na skanerach' }, correct: false, score: 10 },
        { id: 'add-ssid', label: { en: 'Add a second dedicated hidden SSID on the same APs', uk: 'Додати другий прихований SSID на тих самих AP', pl: 'Dodać drugi ukryty SSID na tych samych AP' }, correct: false, score: 0 }
      ],
      explanation: {
        en: 'High AP Tx power causes sticky clients with 9 dB weaker uplink return; adding SSIDs only adds beacon airtime.',
        uk: 'Завищена потужність AP створює "липкі" клієнти зі слабшим на 9 dB uplink; додаткові SSID лише витрачають ефірний час на beacon.',
        pl: 'Zbyt wysoka moc AP powoduje "lepkich" klientów z o 9 dB słabszym uplinkiem; kolejne SSID tylko zwiększają narzut beaconów.'
      }
    },
    {
      id: 'dhcp-not-wifi',
      title: { en: 'Conference Room Clients: "Connected, No IP"', uk: 'Конференц-зала: "Підключено, без IP"', pl: 'Sala konferencyjna: "Połączono, brak IP"' },
      symptom: {
        en: '80 laptops associate and pass EAP-TLS at 09:00 yet lose access.',
        uk: '80 ноутбуків успішно проходять асоціацію та EAP-TLS о 09:00, але не мають доступу.',
        pl: '80 laptopów przechodzi asocjację i EAP-TLS o 09:00, lecz traci dostęp.'
      },
      evidence: ['RSSI: -52 dBm, SNR: 38 dB', 'WLC Client State: IP_LEARN', 'DHCP Pool VLAN 140: 253/253 leases used'],
      options: [
        { id: 'dhcp-scope', label: { en: 'DHCP scope exhaustion (non-wireless root cause)', uk: 'Вичерпання пулу DHCP (не-бездротова причина)', pl: 'Wyczerpanie puli DHCP (przyczyna poza Wi-Fi)' }, correct: true, score: 100 },
        { id: 'wlc-reboot', label: { en: 'Reboot Catalyst 9800 WLC HA pair', uk: 'Перезавантажити HA-пару Catalyst 9800 WLC', pl: 'Zrestartować parę HA Catalyst 9800 WLC' }, correct: false, score: 0 },
        { id: 'channel-80', label: { en: 'Widen 5 GHz channels from 20 MHz to 80 MHz', uk: 'Розширити канали 5 GHz з 20 до 80 MHz', pl: 'Poszerzyć kanały 5 GHz z 20 do 80 MHz' }, correct: false, score: 10 }
      ],
      explanation: {
        en: 'L1/L2 RF and 802.1X succeeded cleanly; client stopped at IP_LEARN due to exhausted DHCP pool.',
        uk: 'Рівень L1/L2 RF та 802.1X відпрацювали чисто; клієнт зупинився на IP_LEARN через вичерпання пулу DHCP.',
        pl: 'Warstwy L1/L2 RF oraz 802.1X zadziałały poprawnie; klient zatrzymał się na etapie IP_LEARN z powodu braku wolnych adresów DHCP.'
      }
    }
  ];

  function pickLoc(val, lang) {
    if (val && typeof val === 'object' && !Array.isArray(val)) return val[lang] || val.en || '';
    return String(val ?? '');
  }

  function scoreTshootAnalysis(caseId, chosenOptionId, lang = 'en') {
    const c = TSHOOT_CASES.find((x) => x.id === caseId);
    if (!c) return { ok: false, error: 'Unknown case' };
    const opt = c.options.find((o) => o.id === chosenOptionId);
    if (!opt) return { ok: false, error: 'Unknown option' };
    return { ok: true, correct: opt.correct, score: opt.score, explanation: pickLoc(c.explanation, lang) };
  }

  // =========================================================================
  // 7. FAIL-SAFE MIGRATION PLANNER (A1 — 20 GATES, 6 STATUSES, 7 DECISIONS)
  // =========================================================================
  const GATE_STATUSES = ['NOT_CHECKED', 'PASS', 'FAIL', 'NOT_APPLICABLE', 'STALE', 'REQUIRES_REVIEW', 'UNKNOWN'];

  const MIGRATION_GATES = [
    { id: 'predictiveSurvey', tier: 'MANDATORY', label: { en: 'Predictive RF survey', uk: 'Прогнозне RF-обстеження', pl: 'Predykcyjny pomiar RF' } },
    { id: 'physicalSurvey', tier: 'MANDATORY', label: { en: 'Physical / APoS site survey', uk: 'Фізичне / APoS обстеження', pl: 'Fizyczny pomiar APoS' } },
    { id: 'poeBudget', tier: 'MANDATORY', label: { en: 'PoE / PoE+ / UPOE budget', uk: 'Бюджет PoE / PoE+ / UPOE', pl: 'Budżet PoE / PoE+ / UPOE' } },
    { id: 'switchportReadiness', tier: 'MANDATORY', label: { en: 'Switchport speed / cabling readiness', uk: 'Готовність портів комутаторів / кабелів', pl: 'Gotowość portów przełączników / okablowania' } },
    { id: 'mgmtReachability', tier: 'MANDATORY', label: { en: 'Management reachability (WLC / Central)', uk: 'Доступність управління (WLC / Central)', pl: 'Dostępność zarządzania (WLC / Central)' } },
    { id: 'dhcpReadiness', tier: 'MANDATORY', label: { en: 'DHCP scopes / relays readiness', uk: 'Готовність DHCP-пулів / relay', pl: 'Gotowość zakresów DHCP / relay' } },
    { id: 'dnsReadiness', tier: 'MANDATORY', label: { en: 'DNS resolution readiness', uk: 'Готовність DNS', pl: 'Gotowość DNS' } },
    { id: 'ntpSync', tier: 'MANDATORY', label: { en: 'NTP clock synchronization', uk: 'Синхронізація часу NTP', pl: 'Synchronizacja czasu NTP' } },
    { id: 'radiusReachability', tier: 'MANDATORY', label: { en: 'RADIUS reachability (UDP 1812/1813/3799)', uk: 'Доступність RADIUS (UDP 1812/1813/3799)', pl: 'Dostępność RADIUS (UDP 1812/1813/3799)' } },
    { id: 'certificateTrust', tier: 'MANDATORY', label: { en: 'Certificate / CA trust chain', uk: 'Довіра до сертифікатів / CA', pl: 'Zaufanie certyfikatów / CA' } },
    { id: 'nacPolicyTested', tier: 'MANDATORY', label: { en: 'Cisco ISE or ClearPass policies tested', uk: 'Політики Cisco ISE або ClearPass перевірено', pl: 'Polityki Cisco ISE lub ClearPass przetestowane' } },
    { id: 'ssidMapping', tier: 'MANDATORY', label: { en: 'SSID security & band mapping', uk: 'Мапінг SSID / безпеки / діапазонів', pl: 'Mapowanie SSID / bezpieczeństwa / pasm' } },
    { id: 'vlanMapping', tier: 'MANDATORY', label: { en: 'VLAN & role mapping', uk: 'Мапінг VLAN та ролей', pl: 'Mapowanie VLAN i ról' } },
    { id: 'firewallPolicies', tier: 'MANDATORY', label: { en: 'Firewall / ACL / QoS policies', uk: 'Політики Firewall / ACL / QoS', pl: 'Polityki Firewall / ACL / QoS' } },
    { id: 'scannerPilot', tier: 'CONDITIONAL', conditionFlag: 'hasScanners', label: { en: 'Industrial scanner pilot passed', uk: 'Пілот промислових сканерів пройдено', pl: 'Pilotaż skanerów przemysłowych zaliczony' } },
    { id: 'voicePilot', tier: 'CONDITIONAL', conditionFlag: 'hasVoiceClients', label: { en: 'Voice / VoIP client pilot passed', uk: 'Пілот голосових клієнтів / VoIP пройдено', pl: 'Pilotaż klientów głosowych / VoIP zaliczony' } },
    { id: 'appOwnerAcceptance', tier: 'MANDATORY', label: { en: 'Application owner acceptance', uk: 'Підтвердження власників сервісів', pl: 'Akceptacja właścicieli aplikacji' } },
    { id: 'rollbackPreparation', tier: 'MANDATORY', label: { en: 'Rollback preparation verified', uk: 'Готовність процедури відкату (rollback)', pl: 'Przygotowanie procedury wycofania (rollback)' } },
    { id: 'changeWindowApproval', tier: 'MANDATORY', label: { en: 'Maintenance window / CAB approval', uk: 'Затвердження вікна обслуговування / CAB', pl: 'Zatwierdzenie okna serwisowego / CAB' } },
    { id: 'postCutoverMonitoring', tier: 'MANDATORY', label: { en: 'Post-cutover monitoring ready', uk: 'Моніторинг після перемикання готовий', pl: 'Monitoring po migracji gotowy' } }
  ];

  const LEGACY_GATE_MAP = {
    surveyDone: ['predictiveSurvey', 'physicalSurvey'],
    poeBudgetVerified: ['poeBudget'],
    aaaClearpassTested: ['nacPolicyTested', 'radiusReachability', 'certificateTrust'],
    scannerPilotPassed: ['scannerPilot'],
    rollbackPlanVerified: ['rollbackPreparation']
  };

  function normalizeGateEntry(raw) {
    if (raw === true) return { status: 'PASS', comment: '', verifiedAt: '', contradictory: false };
    if (raw === false) return { status: 'FAIL', comment: '', verifiedAt: '', contradictory: false };
    if (raw && typeof raw === 'object') {
      const st = GATE_STATUSES.includes(raw.status) ? raw.status : (raw.status ? 'UNKNOWN' : 'NOT_CHECKED');
      return {
        status: st,
        comment: String(raw.comment || '').trim(),
        verifiedAt: String(raw.verifiedAt || '').trim(),
        contradictory: Boolean(raw.contradictory)
      };
    }
    if (typeof raw === 'string' && GATE_STATUSES.includes(raw)) {
      return { status: raw, comment: '', verifiedAt: '', contradictory: false };
    }
    return { status: 'NOT_CHECKED', comment: '', verifiedAt: '', contradictory: false };
  }

  function parseWindowBound(val) {
    if (val === undefined || val === null || val === '') return null;
    if (typeof val === 'number' && Number.isFinite(val)) return val;
    const ms = Date.parse(String(val));
    return Number.isFinite(ms) ? ms / 60000 : null;
  }

  function planWirelessMigration(opts = {}) {
    const totalAps = parseStrictNumber(opts.totalAps, 'totalAps', { min: 1, max: 5000, integer: true, defaultVal: 40 });
    const windowMinutes = parseStrictNumber(opts.windowMinutes, 'windowMinutes', { min: 30, max: 1440, integer: true, defaultVal: 240 });
    const minutesPerAp = parseStrictNumber(opts.minutesPerAp, 'minutesPerAp', { min: 1, max: 120, defaultVal: 12 });
    const teamConcurrency = parseStrictNumber(opts.teamConcurrency, 'teamConcurrency', { min: 1, max: 40, integer: true, defaultVal: 4 });
    const rollbackReserveMinutes = parseStrictNumber(opts.rollbackReserveMinutes, 'rollbackReserveMinutes', { min: 10, max: 300, defaultVal: 45 });
    const prepMinutes = parseStrictNumber(opts.prepMinutes, 'prepMinutes', { min: 0, max: 240, defaultVal: 0 });
    const validationMinutes = parseStrictNumber(opts.validationMinutes, 'validationMinutes', { min: 0, max: 240, defaultVal: 0 });
    const maxEvidenceAgeDays = parseStrictNumber(opts.maxEvidenceAgeDays, 'maxEvidenceAgeDays', { min: 1, max: 365, integer: true, defaultVal: 30 });
    const nowMs = opts.now ? Date.parse(opts.now) : Date.now();

    const useLegacy = Boolean(opts.legacyMode);
    const rawGates = opts.gates || opts.readinessEvidence || {};
    const postCutoverIssue = Boolean(opts.postCutoverIssue);
    const pilotWave = Boolean(opts.pilotWave);
    const conditions = opts.conditions || {};
    const allowAggregateMismatch = Boolean(opts.allowAggregateMismatch);
    const sharedTechnicians = opts.sharedTechnicians !== undefined
      ? parseStrictNumber(opts.sharedTechnicians, 'sharedTechnicians', { min: 0, max: 200, integer: true })
      : null;
    const maxSimultaneousSites = opts.maxSimultaneousSites !== undefined
      ? parseStrictNumber(opts.maxSimultaneousSites, 'maxSimultaneousSites', { min: 1, max: 50, integer: true })
      : null;

    if (sharedTechnicians !== null && sharedTechnicians === 0) {
      return {
        totalAps, windowMinutes, ready: false, decision: 'SPLIT_WAVE_WINDOW',
        blockingSites: ['GLOBAL'], constraintFailures: ['ZERO_AVAILABLE_STAFF: sharedTechnicians is 0.'],
        reasons: ['Cannot execute migration wave with 0 available technicians.'],
        passCount: 0, mandatoryPassCount: 0, naCount: 0, totalGates: MIGRATION_GATES.length,
        limitations: 'Fail-safe planner: zero available staff always blocks approval.'
      };
    }

    // Legacy compatibility mode (still strictly fails closed on missing / N/A!)
    const hasModernKeys = MIGRATION_GATES.some((g) => Object.prototype.hasOwnProperty.call(rawGates, g.id));
    if (!hasModernKeys && useLegacy) {
      const legacyKeys = Object.keys(LEGACY_GATE_MAP);
      const invalidLegacy = legacyKeys.filter((k) => rawGates[k] === 'NOT_APPLICABLE' || (rawGates[k] && rawGates[k].status === 'NOT_APPLICABLE'));
      const failedLegacy = legacyKeys.filter((k) => rawGates[k] === false || (rawGates[k] && rawGates[k].status === 'FAIL'));
      const missingGates = legacyKeys.filter((k) => rawGates[k] !== true && !(rawGates[k] && rawGates[k].status === 'PASS'));
      const swapMinutes = Math.ceil(totalAps / teamConcurrency) * minutesPerAp;
      const totalRequired = prepMinutes + swapMinutes + validationMinutes + rollbackReserveMinutes;
      const windowFits = totalRequired <= windowMinutes;
      let legDecision;
      if (postCutoverIssue) legDecision = 'ROLLBACK_REQUIRED';
      else if (failedLegacy.length) legDecision = 'HOLD_FAILED_GATE';
      else if (invalidLegacy.length) legDecision = 'HOLD_INVALID_EXEMPTION';
      else if (missingGates.length) legDecision = 'HOLD_MISSING_EVIDENCE';
      else if (!windowFits) legDecision = 'SPLIT_WAVE_WINDOW';
      else legDecision = pilotWave ? 'GO_FOR_PILOT' : 'GO_FOR_WAVE';
      return {
        totalAps, windowMinutes, swapMinutes, rollbackReserveMinutes, totalRequiredMinutes: totalRequired,
        windowFits, missingGates, failedGates: failedLegacy, invalidExemptions: invalidLegacy, staleOrReviewGates: [],
        ready: legDecision === 'GO_FOR_WAVE' || legDecision === 'GO_FOR_PILOT',
        decision: legDecision,
        limitations: 'Fail-safe planner: missing/invalid readiness evidence NEVER silently passes; cross-vendor seamless roaming is NOT assumed.'
      };
    }

    const gateResults = [];
    const invalidExemptions = [];
    const expiredGates = [];
    const contradictoryGates = [];

    for (const gate of MIGRATION_GATES) {
      let entry = normalizeGateEntry(rawGates[gate.id]);
      if (!Object.prototype.hasOwnProperty.call(rawGates, gate.id) && opts.readinessEvidence) {
        for (const [legKey, targets] of Object.entries(LEGACY_GATE_MAP)) {
          if (targets.includes(gate.id) && Object.prototype.hasOwnProperty.call(rawGates, legKey)) {
            entry = normalizeGateEntry(rawGates[legKey]);
          }
        }
      }
      // Evidence expiry check
      if (entry.status === 'PASS' && entry.verifiedAt) {
        const ts = Date.parse(entry.verifiedAt);
        if (Number.isFinite(ts) && ((nowMs - ts) / 86400000) > maxEvidenceAgeDays) {
          entry.status = 'STALE';
          expiredGates.push(gate.id);
        }
      }
      // Contradiction check
      if (entry.contradictory) {
        contradictoryGates.push(gate.id);
      }
      // Exemption check (MANDATORY can NEVER be N/A; CONDITIONAL requires flag=false + comment >= 8 chars)
      if (entry.status === 'NOT_APPLICABLE') {
        if (gate.tier === 'MANDATORY') {
          invalidExemptions.push(`${gate.id} (mandatory gate cannot be NOT_APPLICABLE)`);
        } else if (gate.tier === 'CONDITIONAL') {
          const condDisabled = gate.conditionFlag && conditions[gate.conditionFlag] === false;
          if (!condDisabled || entry.comment.length < 8) {
            invalidExemptions.push(`${gate.id} (requires ${gate.conditionFlag}=false and justification >=8 chars)`);
          }
        }
      }
      gateResults.push({ id: gate.id, tier: gate.tier, status: entry.status, comment: entry.comment, verifiedAt: entry.verifiedAt, contradictory: entry.contradictory });
    }

    const failedGates = gateResults.filter((g) => g.status === 'FAIL').map((g) => g.id);
    const missingGates = gateResults.filter((g) => g.status === 'NOT_CHECKED' || g.status === 'UNKNOWN').map((g) => g.id);
    const staleOrReviewGates = gateResults.filter((g) => g.status === 'STALE' || g.status === 'REQUIRES_REVIEW' || g.contradictory).map((g) => g.id);
    const naCount = gateResults.filter((g) => g.status === 'NOT_APPLICABLE').length;
    const passCount = gateResults.filter((g) => g.status === 'PASS').length;
    const mandatoryPassCount = gateResults.filter((g) => g.tier === 'MANDATORY' && g.status === 'PASS').length;
    const mandatoryTotal = gateResults.filter((g) => g.tier === 'MANDATORY').length;

    const swapMinutes = Math.ceil(totalAps / teamConcurrency) * minutesPerAp;
    const totalRequired = prepMinutes + swapMinutes + validationMinutes + rollbackReserveMinutes;
    const usableSwapMinutes = Math.max(0, windowMinutes - prepMinutes - validationMinutes - rollbackReserveMinutes);
    const maxApsPerWave = Math.floor(usableSwapMinutes / minutesPerAp) * teamConcurrency;
    const recommendedWaves = maxApsPerWave > 0 ? Math.ceil(totalAps / maxApsPerWave) : null;
    const windowFits = totalRequired <= windowMinutes;

    // Multi-site evaluation BEFORE global decision (§3)
    let sitePlans = null;
    const blockingSites = [];
    const constraintFailures = [];
    if (Array.isArray(opts.sites) && opts.sites.length > 0) {
      let siteApSum = 0;
      sitePlans = opts.sites.map((s) => {
        const sName = String(s.name || 'Site').trim();
        const sAps = parseStrictNumber(s.aps, `${sName}.aps`, { min: 1, max: 5000, integer: true });
        const sWin = parseStrictNumber(s.windowMinutes ?? windowMinutes, `${sName}.windowMinutes`, { min: 15, max: 1440, integer: true });
        const sConc = parseStrictNumber(s.teamConcurrency ?? teamConcurrency, `${sName}.teamConcurrency`, { min: 1, max: 40, integer: true });
        const sPrep = parseStrictNumber(s.prepMinutes ?? prepMinutes, `${sName}.prepMinutes`, { min: 0, max: 240 });
        const sVal = parseStrictNumber(s.validationMinutes ?? validationMinutes, `${sName}.validationMinutes`, { min: 0, max: 240 });
        const sRb = parseStrictNumber(s.rollbackReserveMinutes ?? rollbackReserveMinutes, `${sName}.rollbackReserveMinutes`, { min: 10, max: 300 });
        const sMpa = parseStrictNumber(s.minutesPerAp ?? minutesPerAp, `${sName}.minutesPerAp`, { min: 1, max: 120 });
        const sStart = parseWindowBound(s.windowStart);
        const sEnd = sStart !== null ? (parseWindowBound(s.windowEnd) ?? sStart + sWin) : null;

        siteApSum += sAps;
        const sSwap = Math.ceil(sAps / sConc) * sMpa;
        const sReq = sPrep + sSwap + sVal + sRb;
        const sUsable = Math.max(0, sWin - sPrep - sVal - sRb);
        const sMax = Math.floor(sUsable / sMpa) * sConc;
        const sFits = sReq <= sWin && sMax > 0;
        if (!sFits) {
          blockingSites.push(sName);
          constraintFailures.push(`${sName}: requires ${sReq}m (prep ${sPrep} + swap ${sSwap} + val ${sVal} + rb ${sRb}) > ${sWin}m window`);
        }
        return {
          name: sName,
          criticality: s.criticality || 'STANDARD',
          aps: sAps,
          windowMinutes: sWin,
          teamConcurrency: sConc,
          prepMinutes: sPrep,
          validationMinutes: sVal,
          rollbackReserveMinutes: sRb,
          swapMinutes: sSwap,
          totalRequiredMinutes: sReq,
          fits: sFits,
          maxApsPerWave: sMax,
          recommendedWaves: sMax > 0 ? Math.ceil(sAps / sMax) : null,
          windowStart: sStart,
          windowEnd: sEnd
        };
      });

      if (siteApSum !== totalAps && !allowAggregateMismatch) {
        constraintFailures.push(`AP_TOTAL_MISMATCH: global totalAps=${totalAps} does not match sum of sites=${siteApSum}`);
      }

      // Check overlapping windows for shared technician double-booking & simultaneous site cap
      for (let i = 0; i < sitePlans.length; i++) {
        const a = sitePlans[i];
        if (a.windowStart === null) continue;
        const overlapping = sitePlans.filter((b) => b.windowStart !== null && a.windowStart < b.windowEnd && b.windowStart < a.windowEnd);
        if (maxSimultaneousSites !== null && overlapping.length > maxSimultaneousSites) {
          const msg = `MAX_SIMULTANEOUS_SITES: ${overlapping.length} overlapping sites exceed cap ${maxSimultaneousSites} (${overlapping.map((x) => x.name).join(', ')})`;
          if (!constraintFailures.includes(msg)) constraintFailures.push(msg);
          overlapping.forEach((x) => { if (!blockingSites.includes(x.name)) blockingSites.push(x.name); });
        }
        if (sharedTechnicians !== null) {
          const neededTechs = overlapping.reduce((acc, x) => acc + x.teamConcurrency, 0);
          if (neededTechs > sharedTechnicians) {
            const msg = `SHARED_TECH_CONFLICT: overlapping sites need ${neededTechs} techs > sharedTechnicians=${sharedTechnicians} (${overlapping.map((x) => x.name).join(', ')})`;
            if (!constraintFailures.includes(msg)) constraintFailures.push(msg);
            overlapping.forEach((x) => { if (!blockingSites.includes(x.name)) blockingSites.push(x.name); });
          }
        }
      }
    }

    const allSitesFeasible = !sitePlans || (blockingSites.length === 0 && constraintFailures.length === 0);

    let decision;
    const reasons = [];
    if (postCutoverIssue) {
      decision = 'ROLLBACK_REQUIRED';
      reasons.push('Post-cutover issue signaled — execute deterministic rollback.');
    } else if (failedGates.length > 0) {
      decision = 'HOLD_FAILED_GATE';
      reasons.push(`Failed gate(s): ${failedGates.join(', ')}.`);
    } else if (invalidExemptions.length > 0) {
      decision = 'HOLD_INVALID_EXEMPTION';
      reasons.push(`Invalid NOT_APPLICABLE exemption(s): ${invalidExemptions.join('; ')}.`);
    } else if (staleOrReviewGates.length > 0) {
      decision = 'MANUAL_REVIEW_REQUIRED';
      reasons.push(`Stale, contradictory, or review-required gate(s): ${staleOrReviewGates.join(', ')}.`);
    } else if (missingGates.length > 0 || mandatoryPassCount === 0) {
      decision = 'HOLD_MISSING_EVIDENCE';
      reasons.push(mandatoryPassCount === 0
        ? 'Zero mandatory readiness gates passed — GO decision forbidden.'
        : `Missing/unknown gate(s): ${missingGates.join(', ')}.`);
    } else if (!windowFits || !allSitesFeasible) {
      decision = 'SPLIT_WAVE_WINDOW';
      if (!windowFits) reasons.push(`Global window shortfall: ${totalRequired}m required > ${windowMinutes}m available.`);
      reasons.push(...constraintFailures);
    } else if (pilotWave) {
      decision = 'GO_FOR_PILOT';
      reasons.push(`All ${mandatoryPassCount}/${mandatoryTotal} mandatory gates passed and constraints satisfied.`);
    } else {
      decision = 'GO_FOR_WAVE';
      reasons.push(`All ${mandatoryPassCount}/${mandatoryTotal} mandatory gates passed and all site constraints satisfied.`);
    }

    const ready = (decision === 'GO_FOR_WAVE' || decision === 'GO_FOR_PILOT');
    const warnings = [];
    if (expiredGates.length > 0) warnings.push(`Expired evidence auto-marked STALE (>${maxEvidenceAgeDays}d): ${expiredGates.join(', ')}`);
    if (!windowFits && recommendedWaves) warnings.push(`Window shortfall: split ${totalAps} APs into >=${recommendedWaves} waves (max ${maxApsPerWave} APs/wave).`);

    return {
      totalAps,
      windowMinutes,
      minutesPerAp,
      teamConcurrency,
      prepMinutes,
      validationMinutes,
      swapMinutes,
      rollbackReserveMinutes,
      totalRequiredMinutes: totalRequired,
      maxApsPerWave,
      recommendedWaves,
      windowFits,
      totalGates: MIGRATION_GATES.length,
      mandatoryTotal,
      mandatoryPassCount,
      passCount,
      naCount,
      gateResults,
      failedGates,
      invalidExemptions,
      expiredGates,
      contradictoryGates,
      missingGates,
      staleOrReviewGates,
      blockingSites,
      constraintFailures,
      reasons,
      ready,
      decision,
      sitePlans,
      warnings,
      limitations: 'Fail-safe planner: zero passed mandatory gates, invalid exemptions, stale/contradictory evidence, or infeasible sites NEVER produce GO.'
    };
  }

  // =========================================================================
  // UI STRINGS — FULL EN / UK / PL LOCALIZATION (A5, ZERO CYRILLIC IN PL)
  // =========================================================================
  const UI_STRINGS = {
    en: {
      heading: 'Enterprise Wireless & RF Engineering Workbench',
      disclaimer: EDUCATIONAL_NOTE.en,
      tabs: [
        ['link', '1. RF Link Budget'],
        ['chan', '2. Channel Plan'],
        ['air', '3. Airtime & Capacity'],
        ['roam', '4. Client Journey'],
        ['tags', '5. C9800 Tags'],
        ['tshoot', '6. Evidence Triage'],
        ['mig', '7. Migration Planner']
      ],
      calcBtn: 'Calculate / Evaluate',
      link: {
        title: 'RF Link Budget (Bidirectional AP ↔ Client)',
        freq: 'Freq (MHz)', dist: 'Distance (m)', apTx: 'AP Tx (dBm)', apGain: 'AP Ant Gain (dBi)',
        clTx: 'Client Tx (dBm)', obs: 'Obstacle Loss (dB)', nf: 'Noise Floor (dBm)',
        fspl: 'FSPL', rssi: 'DL / UL RSSI', snr: 'DL / UL SNR', asym: 'Asymmetry', asymWarn: 'Uplink asymmetry warning (>= 6 dB)'
      },
      chan: {
        title: 'Channel Planning Simulator (Explicit Block Tables)',
        domain: 'Domain', band: 'Band', width: 'Width (MHz)', aps: 'AP Count (int)',
        dfs: 'DFS Enabled', outdoor: 'Outdoor Deployment',
        cci: 'CCI Risk', blocks: 'Channel Blocks', noisePen: 'Noise Penalty', nonDfs: 'Non-DFS', dfsCnt: 'DFS'
      },
      air: {
        title: 'Airtime & Capacity Calculator',
        clients: 'Clients / Radio (int)', demand: 'Demand/Client (Mbps)', phy: 'Avg PHY Rate (Mbps)',
        retry: 'Retry Rate (%)', overhead: 'MAC/PHY Overhead (ratio)', beacon: 'Beacon Overhead (%)',
        goodput: 'Goodput', bottleneck: 'Bottleneck'
      },
      roam: {
        title: 'Roaming & Client Journey Simulator',
        modeLabel: 'Mode', learn: 'Learn Mode', challenge: 'Challenge Mode', interview: 'Timed Interview (90s)',
        scenario: 'Scenario', nextBlind: 'New Blind Ticket', probeHint: 'Run Diagnostic Probe',
        guessPrimary: 'Primary Root Layer', guessSecondary: 'Secondary Layer (optional)',
        submit: 'Submit Diagnosis', timer: 'Time Left', score: 'Reasoning Score',
        rootLayer: 'Root Layer', wirelessCause: 'Wireless / RF cause', nonWirelessCause: 'Non-wireless / healthy',
        total: 'Total', probesUsed: 'Probes used', expected: 'Expected', correct: 'CORRECT', recheck: 'RE-CHECK'
      },
      tags: {
        title: 'Catalyst 9800 Tag & Policy Simulator',
        apMode: 'AP Mode', siteTag: 'Site Tag Mode', flexProf: 'Flex Profile', vlan: 'Policy VLAN (1-4094)',
        policyTag: 'Policy Tag Bound', aaaOverride: 'AAA Override Enabled', aaaVlan: 'AAA Override VLAN',
        flexMap: 'Flex VLAN Map Defined', centralAuth: 'Central Auth', localSwitch: 'Local Switching',
        wanUp: 'Branch WAN Up', apsTag: 'APs in Site Tag (int)', valid: 'VALID', conflict: 'CONFLICT',
        path: 'Forwarding Path', walkTitle: '9-Step Decision Walkthrough'
      },
      tshoot: {
        title: 'Wireless Troubleshooting Evidence Analyzer',
        correct: 'CORRECT', recheck: 'RE-CHECK'
      },
      mig: {
        title: 'Cisco-to-Aruba Migration Wave Planner (Fail-Safe)',
        aps: 'APs in Wave (int)', win: 'Window (min)', conc: 'Tech Concurrency (int)',
        minPerAp: 'Minutes / AP', rollback: 'Rollback Reserve (min)', pilot: 'Pilot Wave',
        postIssue: 'Simulate Post-Cutover Issue', sitesLabel: 'Optional Multi-Site List (Name:APs:Win:Tech, ...)',
        checklistTitle: 'Mandatory 20-Gate Readiness Checklist (Defaults to NOT_CHECKED)',
        setAllPass: 'Mark All PASS (Lab Demo Only)', resetGates: 'Reset All NOT_CHECKED',
        commentPh: 'Evidence / ticket reference (optional)',
        swap: 'Swap', req: 'Required', maxWave: 'Max APs/Wave', waves: 'Recommended Waves',
        decision: 'Decision', siteBreakdown: 'Multi-Site Wave Breakdown',
        statuses: {
          NOT_CHECKED: 'NOT_CHECKED', PASS: 'PASS', FAIL: 'FAIL',
          NOT_APPLICABLE: 'NOT_APPLICABLE', STALE: 'STALE', REQUIRES_REVIEW: 'REQUIRES_REVIEW', UNKNOWN: 'UNKNOWN'
        },
        decisions: {
          GO_FOR_PILOT: 'GO_FOR_PILOT', GO_FOR_WAVE: 'GO_FOR_WAVE',
          HOLD_MISSING_EVIDENCE: 'HOLD_MISSING_EVIDENCE', HOLD_INVALID_EXEMPTION: 'HOLD_INVALID_EXEMPTION',
          HOLD_FAILED_GATE: 'HOLD_FAILED_GATE',
          SPLIT_WAVE_WINDOW: 'SPLIT_WAVE_WINDOW', ROLLBACK_REQUIRED: 'ROLLBACK_REQUIRED',
          MANUAL_REVIEW_REQUIRED: 'MANUAL_REVIEW_REQUIRED'
        }
      }
    },
    uk: {
      heading: 'Інженерний стенд Enterprise Wireless та RF',
      disclaimer: EDUCATIONAL_NOTE.uk,
      tabs: [
        ['link', '1. RF Link Budget'],
        ['chan', '2. План каналів'],
        ['air', '3. Ефірний час'],
        ['roam', '4. Шлях клієнта'],
        ['tags', '5. Теги C9800'],
        ['tshoot', '6. Тріаж доказів'],
        ['mig', '7. План міграції']
      ],
      calcBtn: 'Розрахувати / Оцінити',
      link: {
        title: 'Бюджет RF-лінії (двонаправлений AP ↔ клієнт)',
        freq: 'Частота (MHz)', dist: 'Відстань (m)', apTx: 'AP Tx (dBm)', apGain: 'Підсилення антени AP (dBi)',
        clTx: 'Client Tx (dBm)', obs: 'Втрати на перешкодах (dB)', nf: 'Шумовий поріг (dBm)',
        fspl: 'FSPL', rssi: 'DL / UL RSSI', snr: 'DL / UL SNR', asym: 'Асиметрія', asymWarn: 'Попередження: асиметрія uplink (>= 6 dB)'
      },
      chan: {
        title: 'Симулятор планування каналів (точні блоки)',
        domain: 'Домен', band: 'Діапазон', width: 'Ширина (MHz)', aps: 'Кількість AP (ціле)',
        dfs: 'DFS увімкнено', outdoor: 'Зовнішнє розгортання',
        cci: 'Ризик CCI', blocks: 'Блоки каналів', noisePen: 'Шумовий штраф', nonDfs: 'Non-DFS', dfsCnt: 'DFS'
      },
      air: {
        title: 'Калькулятор ефірного часу та ємності',
        clients: 'Клієнти / радіо (ціле)', demand: 'Попит/клієнт (Mbps)', phy: 'Середня PHY-швидкість (Mbps)',
        retry: 'Рівень повторів (%)', overhead: 'MAC/PHY накладні витрати', beacon: 'Beacon-накладні (%)',
        goodput: 'Корисна швидкість', bottleneck: 'Вузьке місце'
      },
      roam: {
        title: 'Симулятор роумінгу та шляху клієнта',
        modeLabel: 'Режим', learn: 'Навчання', challenge: 'Виклик (Challenge)', interview: 'Інтерв\'ю з таймером (90с)',
        scenario: 'Сценарій', nextBlind: 'Новий сліпий інцидент', probeHint: 'Виконати діагностичну перевірку',
        guessPrimary: 'Основний проблемний рівень', guessSecondary: 'Вторинний рівень (опц.)',
        submit: 'Перевірити діагноз', timer: 'Залишилось часу', score: 'Оцінка аргументації',
        rootLayer: 'Першопричина', wirelessCause: 'Причина у Wi-Fi / RF', nonWirelessCause: 'Не-бездротова / норма',
        total: 'Разом', probesUsed: 'Використано проб', expected: 'Очікувалось', correct: 'ВІРНО', recheck: 'ПЕРЕВІРИТИ'
      },
      tags: {
        title: 'Симулятор тегів та політик Catalyst 9800',
        apMode: 'Режим AP', siteTag: 'Тип Site Tag', flexProf: 'Flex Profile', vlan: 'Policy VLAN (1-4094)',
        policyTag: 'Policy Tag прив\'язано', aaaOverride: 'AAA Override увімкнено', aaaVlan: 'AAA Override VLAN',
        flexMap: 'Flex VLAN Map задано', centralAuth: 'Central Auth', localSwitch: 'Local Switching',
        wanUp: 'WAN філії доступний', apsTag: 'AP у Site Tag (ціле)', valid: 'ВАЛІДНО', conflict: 'КОНФЛІКТ',
        path: 'Шлях трафіку', walkTitle: '9-кроковий розбір рішення'
      },
      tshoot: {
        title: 'Аналізатор доказів усунення несправностей Wi-Fi',
        correct: 'ВІРНО', recheck: 'ПЕРЕВІРИТИ'
      },
      mig: {
        title: 'Планувальник хвиль міграції Cisco-на-Aruba (Fail-Safe)',
        aps: 'AP у хвилі (ціле)', win: 'Вікно (хв)', conc: 'Бригади паралельно (ціле)',
        minPerAp: 'Хвилин / AP', rollback: 'Резерв відкату (хв)', pilot: 'Пілотна хвиля',
        postIssue: 'Змоделювати збій після перемикання', sitesLabel: 'Мультисайт список (Назва:AP:Вікно:Бригади, ...)',
        checklistTitle: 'Обов\'язковий чек-лист з 20 критеріїв (за замовчуванням NOT_CHECKED)',
        setAllPass: 'Позначити всі PASS (демо)', resetGates: 'Скинути всі NOT_CHECKED',
        commentPh: 'Доказ / номер заявки (опціонально)',
        swap: 'Заміна', req: 'Потрібно', maxWave: 'Макс. AP/хвиля', waves: 'Рекомендовано хвиль',
        decision: 'Рішення', siteBreakdown: 'План по майданчиках',
        statuses: {
          NOT_CHECKED: 'NOT_CHECKED', PASS: 'PASS', FAIL: 'FAIL',
          NOT_APPLICABLE: 'NOT_APPLICABLE', STALE: 'STALE', REQUIRES_REVIEW: 'REQUIRES_REVIEW', UNKNOWN: 'UNKNOWN'
        },
        decisions: {
          GO_FOR_PILOT: 'GO_FOR_PILOT', GO_FOR_WAVE: 'GO_FOR_WAVE',
          HOLD_MISSING_EVIDENCE: 'HOLD_MISSING_EVIDENCE', HOLD_INVALID_EXEMPTION: 'HOLD_INVALID_EXEMPTION',
          HOLD_FAILED_GATE: 'HOLD_FAILED_GATE',
          SPLIT_WAVE_WINDOW: 'SPLIT_WAVE_WINDOW', ROLLBACK_REQUIRED: 'ROLLBACK_REQUIRED',
          MANUAL_REVIEW_REQUIRED: 'MANUAL_REVIEW_REQUIRED'
        }
      }
    },
    pl: {
      heading: 'Warsztat inżynieryjny Enterprise Wireless i RF',
      disclaimer: EDUCATIONAL_NOTE.pl,
      tabs: [
        ['link', '1. Budżet łącza RF'],
        ['chan', '2. Plan kanałów'],
        ['air', '3. Czas radiowy'],
        ['roam', '4. Podróż klienta'],
        ['tags', '5. Tagi C9800'],
        ['tshoot', '6. Triaż dowodów'],
        ['mig', '7. Plan migracji']
      ],
      calcBtn: 'Oblicz / Oceń',
      link: {
        title: 'Budżet łącza RF (dwukierunkowy AP ↔ klient)',
        freq: 'Częstotliwość (MHz)', dist: 'Odległość (m)', apTx: 'AP Tx (dBm)', apGain: 'Zysk anteny AP (dBi)',
        clTx: 'Client Tx (dBm)', obs: 'Tłumienie przeszkód (dB)', nf: 'Poziom szumu (dBm)',
        fspl: 'FSPL', rssi: 'DL / UL RSSI', snr: 'DL / UL SNR', asym: 'Asymetria', asymWarn: 'Ostrzeżenie: asymetria uplink (>= 6 dB)'
      },
      chan: {
        title: 'Symulator planu kanałów (jawne bloki kanałowe)',
        domain: 'Domena', band: 'Pasmo', width: 'Szerokość (MHz)', aps: 'Liczba AP (całkowita)',
        dfs: 'DFS włączony', outdoor: 'Wdrożenie zewnętrzne',
        cci: 'Ryzyko CCI', blocks: 'Bloki kanałów', noisePen: 'Kara szumowa', nonDfs: 'Non-DFS', dfsCnt: 'DFS'
      },
      air: {
        title: 'Kalkulator czasu radiowego i pojemności',
        clients: 'Klienci / radio (całkowita)', demand: 'Zapotrzebowanie/klient (Mbps)', phy: 'Średnie PHY (Mbps)',
        retry: 'Retransmisje (%)', overhead: 'Narzut MAC/PHY', beacon: 'Narzut beaconów (%)',
        goodput: 'Przepustowość użytkowa', bottleneck: 'Wąskie gardło'
      },
      roam: {
        title: 'Symulator roamingu i podróży klienta',
        modeLabel: 'Tryb', learn: 'Nauka', challenge: 'Wyzwanie (Challenge)', interview: 'Rozmowa na czas (90s)',
        scenario: 'Scenariusz', nextBlind: 'Nowe ślepe zgłoszenie', probeHint: 'Uruchom test diagnostyczny',
        guessPrimary: 'Główna warstwa przyczyny', guessSecondary: 'Warstwa dodatkowa (opcj.)',
        submit: 'Sprawdź diagnozę', timer: 'Pozostało czasu', score: 'Ocena rozumowania',
        rootLayer: 'Warstwa źródłowa', wirelessCause: 'Przyczyna Wi-Fi / RF', nonWirelessCause: 'Poza Wi-Fi / norma',
        total: 'Łącznie', probesUsed: 'Użyte sondy', expected: 'Oczekiwano', correct: 'POPRAWNIE', recheck: 'DO POPRAWY'
      },
      tags: {
        title: 'Symulator tagów i polityk Catalyst 9800',
        apMode: 'Tryb AP', siteTag: 'Tryb Site Tag', flexProf: 'Flex Profile', vlan: 'Policy VLAN (1-4094)',
        policyTag: 'Policy Tag przypisany', aaaOverride: 'AAA Override włączony', aaaVlan: 'AAA Override VLAN',
        flexMap: 'Flex VLAN Map zdefiniowana', centralAuth: 'Central Auth', localSwitch: 'Local Switching',
        wanUp: 'WAN oddziału aktywny', apsTag: 'AP w Site Tag (całkowita)', valid: 'POPRAWNE', conflict: 'KONFLIKT',
        path: 'Ścieżka przekazywania', walkTitle: '9-etapowa analiza decyzji'
      },
      tshoot: {
        title: 'Analizator dowodów diagnostycznych Wi-Fi',
        correct: 'POPRAWNIE', recheck: 'DO POPRAWY'
      },
      mig: {
        title: 'Planer fal migracji Cisco-do-Aruba (Fail-Safe)',
        aps: 'AP w fali (całkowita)', win: 'Okno (min)', conc: 'Zespoły równoległe (całkowita)',
        minPerAp: 'Minut / AP', rollback: 'Rezerwa wycofania (min)', pilot: 'Fala pilotażowa',
        postIssue: 'Symuluj problem po przełączeniu', sitesLabel: 'Lista lokalizacji (Nazwa:AP:Okno:Zespoły, ...)',
        checklistTitle: 'Obowiązkowa lista 20 kryteriów (domyślnie NOT_CHECKED)',
        setAllPass: 'Ustaw wszystkie PASS (demo)', resetGates: 'Resetuj wszystkie NOT_CHECKED',
        commentPh: 'Dowód / numer zgłoszenia (opcjonalnie)',
        swap: 'Wymiana', req: 'Wymagane', maxWave: 'Maks. AP/fala', waves: 'Zalecane fale',
        decision: 'Decyzja', siteBreakdown: 'Plan dla lokalizacji',
        statuses: {
          NOT_CHECKED: 'NOT_CHECKED', PASS: 'PASS', FAIL: 'FAIL',
          NOT_APPLICABLE: 'NOT_APPLICABLE', STALE: 'STALE', REQUIRES_REVIEW: 'REQUIRES_REVIEW', UNKNOWN: 'UNKNOWN'
        },
        decisions: {
          GO_FOR_PILOT: 'GO_FOR_PILOT', GO_FOR_WAVE: 'GO_FOR_WAVE',
          HOLD_MISSING_EVIDENCE: 'HOLD_MISSING_EVIDENCE', HOLD_INVALID_EXEMPTION: 'HOLD_INVALID_EXEMPTION',
          HOLD_FAILED_GATE: 'HOLD_FAILED_GATE',
          SPLIT_WAVE_WINDOW: 'SPLIT_WAVE_WINDOW', ROLLBACK_REQUIRED: 'ROLLBACK_REQUIRED',
          MANUAL_REVIEW_REQUIRED: 'MANUAL_REVIEW_REQUIRED'
        }
      }
    }
  };

  function injectWifiStyles() {
    if (typeof document === 'undefined' || document.getElementById('wifi-workbench-css')) return;
    const s = document.createElement('style');
    s.id = 'wifi-workbench-css';
    s.textContent = `
      .wifi-root { display: grid; gap: 14px; }
      .wifi-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
      .wifi-tabs button.active { background: #10b981; color: #052e16; font-weight: 700; }
      .wifi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(165px, 1fr)); gap: 10px; margin: 10px 0; }
      .wifi-field { display: grid; gap: 4px; font-size: 0.9rem; }
      .wifi-field input, .wifi-field select { width: 100%; box-sizing: border-box; padding: 6px 8px; }
      .wifi-check { display: flex; align-items: center; gap: 6px; font-size: 0.9rem; }
      .wifi-kpis { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 8px; margin: 8px 0; }
      .wifi-kpi { border: 1px solid #334155; border-radius: 6px; padding: 8px 10px; background: rgba(15, 23, 42, 0.35); }
      .wifi-kpi b { display: block; font-size: 1.05rem; color: #34d399; }
      .wifi-ok { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #14532d; color: #f0fdf4; font-weight: 700; }
      .wifi-warn { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #78350f; color: #fef3c7; font-weight: 700; }
      .wifi-err { display: inline-block; padding: 2px 8px; border-radius: 4px; background: #7f1d1d; color: #fef2f2; font-weight: 700; }
      .wifi-gates { display: grid; gap: 6px; margin: 10px 0; max-height: 360px; overflow-y: auto; padding-right: 4px; }
      .wifi-gate-row { display: grid; grid-template-columns: minmax(180px, 1.5fr) 150px minmax(140px, 1fr); gap: 8px; align-items: center; font-size: 0.85rem; }
      .wifi-btn-row { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0; }
      @media (max-width: 640px) { .wifi-gate-row { grid-template-columns: 1fr; } }
    `;
    document.head.appendChild(s);
  }

  function renderWirelessTools(work, state, esc, noteFn) {
    injectWifiStyles();
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const t = UI_STRINGS[lang];
    const $ = (sel) => work.querySelector(sel);
    let activeTab = 'link';
    let interviewTimer = null;

    const clearTimer = () => {
      if (interviewTimer) {
        clearInterval(interviewTimer);
        interviewTimer = null;
      }
    };

    work.innerHTML = `<div class="wifi-root" id="wifi-workbench">
      <article>
        <h2>${safeEsc(t.heading)}</h2>
        <p><small>${safeEsc(t.disclaimer)}</small></p>
        <div class="wifi-tabs" role="tablist">
          ${t.tabs.map(([id, lbl]) => `<button type="button" class="btn wifi-tab-btn${id === activeTab ? ' active' : ''}" data-tab="${id}">${safeEsc(lbl)}</button>`).join('')}
        </div>
      </article>
      <section id="wifi-panel-link"></section>
      <section id="wifi-panel-chan" hidden></section>
      <section id="wifi-panel-air" hidden></section>
      <section id="wifi-panel-roam" hidden></section>
      <section id="wifi-panel-tags" hidden></section>
      <section id="wifi-panel-tshoot" hidden></section>
      <section id="wifi-panel-mig" hidden></section>
      ${typeof noteFn === 'function' ? noteFn('wifi-workbench-notes') : ''}
    </div>`;

    const switchTab = (id) => {
      activeTab = id;
      if (id !== 'roam') clearTimer();
      work.querySelectorAll('.wifi-tab-btn').forEach((b) => b.classList.toggle('active', b.dataset.tab === id));
      ['link', 'chan', 'air', 'roam', 'tags', 'tshoot', 'mig'].forEach((k) => {
        const el = $(`#wifi-panel-${k}`);
        if (el) el.hidden = (k !== id);
      });
    };
    work.querySelectorAll('.wifi-tab-btn').forEach((b) => { b.onclick = () => switchTab(b.dataset.tab); });

    // Panel 1: RF Link Budget
    $('#wifi-panel-link').innerHTML = `<article><h3>${safeEsc(t.link.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.link.freq)}<input id="wf-freq" type="number" value="5180" /></label>
        <label class="wifi-field">${safeEsc(t.link.dist)}<input id="wf-dist" type="number" value="25" /></label>
        <label class="wifi-field">${safeEsc(t.link.apTx)}<input id="wf-aptx" type="number" value="14" /></label>
        <label class="wifi-field">${safeEsc(t.link.apGain)}<input id="wf-apgain" type="number" value="4" /></label>
        <label class="wifi-field">${safeEsc(t.link.clTx)}<input id="wf-cltx" type="number" value="11" /></label>
        <label class="wifi-field">${safeEsc(t.link.obs)}<input id="wf-obs" type="number" value="6" /></label>
        <label class="wifi-field">${safeEsc(t.link.nf)}<input id="wf-nf" type="number" value="-92" /></label>
      </div><button type="button" class="btn" id="wf-link-run">${safeEsc(t.calcBtn)}</button><div id="wf-link-out"></div></article>`;
    const runLink = () => {
      try {
        const r = calcRfLinkBudget({
          freqMhz: $('#wf-freq').value, distanceMeters: $('#wf-dist').value,
          apTxDbm: $('#wf-aptx').value, apAntGainDbi: $('#wf-apgain').value,
          clientTxDbm: $('#wf-cltx').value, obstacleLossDb: $('#wf-obs').value, noiseFloorDbm: $('#wf-nf').value
        });
        $('#wf-link-out').innerHTML = `<div class="wifi-kpis">
          <div class="wifi-kpi"><small>${safeEsc(t.link.fspl)}</small><b>${r.fsplDb} dB</b></div>
          <div class="wifi-kpi"><small>${safeEsc(t.link.rssi)}</small><b>${r.downlinkRssiDbm} / ${r.uplinkRssiDbm} dBm</b></div>
          <div class="wifi-kpi"><small>${safeEsc(t.link.snr)}</small><b>${r.downlinkSnrDb} / ${r.uplinkSnrDb} dB</b></div>
          <div class="wifi-kpi"><small>${safeEsc(t.link.asym)}</small><b>${r.asymmetryDb} dB</b></div>
        </div>${r.asymmetryWarning ? `<p><span class="wifi-warn">${safeEsc(t.link.asymWarn)}</span></p>` : ''}<p><small><code>${safeEsc(r.formula)}</code></small></p>`;
      } catch (e) { $('#wf-link-out').innerHTML = `<p><span class="wifi-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#wf-link-run').onclick = runLink; runLink();

    // Panel 2: Channel Plan
    $('#wifi-panel-chan').innerHTML = `<article><h3>${safeEsc(t.chan.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.chan.domain)}<select id="wf-reg"><option value="ETSI">ETSI (Europe)</option><option value="FCC">FCC (US)</option></select></label>
        <label class="wifi-field">${safeEsc(t.chan.band)}<select id="wf-band"><option value="5">5 GHz</option><option value="6">6 GHz</option><option value="2.4">2.4 GHz</option></select></label>
        <label class="wifi-field">${safeEsc(t.chan.width)}<select id="wf-width"><option value="20">20</option><option value="40">40</option><option value="80">80</option><option value="160">160</option><option value="320">320</option></select></label>
        <label class="wifi-field">${safeEsc(t.chan.aps)}<input id="wf-aps" type="number" step="1" value="40" /></label>
      </div>
      <div class="wifi-btn-row">
        <label class="wifi-check"><input id="wf-dfs" type="checkbox" checked />${safeEsc(t.chan.dfs)}</label>
        <label class="wifi-check"><input id="wf-outdoor" type="checkbox" />${safeEsc(t.chan.outdoor)}</label>
      </div>
      <button type="button" class="btn" id="wf-chan-run">${safeEsc(t.calcBtn)}</button><div id="wf-chan-out"></div></article>`;
    const runChan = () => {
      const r = analyzeChannelPlan({
        regulatoryDomain: $('#wf-reg').value, band: $('#wf-band').value,
        channelWidthMhz: $('#wf-width').value, apCount: $('#wf-aps').value,
        dfsEnabled: $('#wf-dfs').checked, outdoorDeployment: $('#wf-outdoor').checked
      });
      if (!r.valid) {
        $('#wf-chan-out').innerHTML = `<p><span class="wifi-err">${safeEsc(r.error)}</span></p>`;
        return;
      }
      const blockSummary = r.blocks.slice(0, 12).map((b) => `${b.id}(${b.centerFreqMhz}${b.dfs ? ',DFS' : ''})`).join(', ') + (r.blocks.length > 12 ? ` … (+${r.blocks.length - 12})` : '');
      $('#wf-chan-out').innerHTML = `<p><span class="${r.cciRisk === 'LOW' ? 'wifi-ok' : r.cciRisk === 'MEDIUM' ? 'wifi-warn' : 'wifi-err'}">${safeEsc(t.chan.cci)}: ${r.cciRisk}</span> · ${safeEsc(t.chan.blocks)}: <b>${r.effectiveChannels}</b> (${safeEsc(t.chan.nonDfs)}: ${r.nonDfsBlocksCount}, ${safeEsc(t.chan.dfsCnt)}: ${r.dfsBlocksCount}) · ${safeEsc(t.chan.noisePen)}: <b>+${r.widthNoisePenaltyDb} dB</b></p><p><small><code>${safeEsc(blockSummary)}</code></small></p><p><small>${safeEsc(r.regulatoryNote)}</small></p><ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>`;
    };
    $('#wf-chan-run').onclick = runChan; runChan();

    // Panel 3: Airtime
    $('#wifi-panel-air').innerHTML = `<article><h3>${safeEsc(t.air.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.air.clients)}<input id="wf-cli" type="number" step="1" value="35" /></label>
        <label class="wifi-field">${safeEsc(t.air.demand)}<input id="wf-dem" type="number" step="0.5" value="2.5" /></label>
        <label class="wifi-field">${safeEsc(t.air.phy)}<input id="wf-phy" type="number" value="286.8" /></label>
        <label class="wifi-field">${safeEsc(t.air.retry)}<input id="wf-ret" type="number" value="12" /></label>
        <label class="wifi-field">${safeEsc(t.air.overhead)}<input id="wf-ovh" type="number" step="0.05" value="0.45" /></label>
        <label class="wifi-field">${safeEsc(t.air.beacon)}<input id="wf-bcn" type="number" value="6" /></label>
      </div><button type="button" class="btn" id="wf-air-run">${safeEsc(t.calcBtn)}</button><div id="wf-air-out"></div></article>`;
    const runAir = () => {
      try {
        const r = calcAirtimeCapacity({
          clients: $('#wf-cli').value, demandMbpsPerClient: $('#wf-dem').value,
          phyRateMbps: $('#wf-phy').value, retryRatePct: $('#wf-ret').value,
          overheadRatio: $('#wf-ovh').value, beaconOverheadPct: $('#wf-bcn').value
        });
        $('#wf-air-out').innerHTML = `<p><span class="${r.status === 'HEALTHY' ? 'wifi-ok' : r.status === 'CONGESTED' ? 'wifi-warn' : 'wifi-err'}">${r.status} (${r.totalAirtimePct}%)</span> · ${safeEsc(t.air.goodput)}: <b>${r.effectiveGoodputMbps} Mbps</b> · ${safeEsc(t.air.bottleneck)}: ${safeEsc(r.bottleneck)}</p>${r.warnings.length ? `<ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>` : ''}`;
      } catch (e) { $('#wf-air-out').innerHTML = `<p><span class="wifi-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#wf-air-run').onclick = runAir; runAir();

    // Panel 4: Client Journey (Learn / Challenge / Timed Interview) — A4
    let challengeIdx = 1;
    let probesUsed = [];
    let secondsLeft = 90;
    $('#wifi-panel-roam').innerHTML = `<article><h3>${safeEsc(t.roam.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.roam.modeLabel)}<select id="wf-roam-ui-mode">
          <option value="learn">${safeEsc(t.roam.learn)}</option>
          <option value="challenge">${safeEsc(t.roam.challenge)}</option>
          <option value="interview">${safeEsc(t.roam.interview)}</option>
        </select></label>
        <label class="wifi-field" id="wf-roam-scen-wrap">${safeEsc(t.roam.scenario)}<select id="wf-roam-mode">${JOURNEY_FAILURE_MODES.map((m) => `<option value="${m.id}">${safeEsc(m.label)}</option>`).join('')}</select></label>
      </div>
      <div id="wf-roam-controls"></div>
      <div id="wf-roam-out"></div></article>`;

    const renderRoamView = () => {
      clearTimer();
      const uiMode = $('#wf-roam-ui-mode').value;
      const scenWrap = $('#wf-roam-scen-wrap');
      if (uiMode === 'learn') {
        scenWrap.hidden = false;
        $('#wf-roam-controls').innerHTML = `<button type="button" class="btn" id="wf-roam-run">${safeEsc(t.calcBtn)}</button>`;
        const runLearn = () => {
          const r = simulateClientJourney($('#wf-roam-mode').value);
          $('#wf-roam-out').innerHTML = `<p>${safeEsc(t.roam.rootLayer)}: <b>${safeEsc(r.rootLayer)}</b> (${r.wirelessCause ? safeEsc(t.roam.wirelessCause) : safeEsc(t.roam.nonWirelessCause)}) · ${safeEsc(t.roam.total)}: <b>${r.totalMs} ms</b></p><ul>${r.steps.map((st) => `<li><b>${safeEsc(st.stage)}</b> [${st.status}, ${st.ms}ms]: ${safeEsc(st.detail)}</li>`).join('')}</ul>`;
        };
        $('#wf-roam-run').onclick = runLearn; runLearn();
      } else {
        scenWrap.hidden = true;
        probesUsed = [];
        secondsLeft = 90;
        const target = JOURNEY_FAILURE_MODES[challengeIdx % JOURNEY_FAILURE_MODES.length];
        const probeKeys = ['assoc', 'eap', 'switch', 'dhcp', 'dns', 'pcap', 'roam'];
        $('#wf-roam-controls').innerHTML = `
          ${uiMode === 'interview' ? `<p><span class="wifi-warn" id="wf-roam-timer">${safeEsc(t.roam.timer)}: ${secondsLeft}s</span></p>` : ''}
          <p><small>${safeEsc(t.roam.probeHint)}:</small></p>
          <div class="wifi-btn-row">${probeKeys.map((pk) => `<button type="button" class="btn wf-probe-btn" data-probe="${pk}">${pk.toUpperCase()}</button>`).join('')}</div>
          <div id="wf-roam-probe-log"></div>
          <div class="wifi-grid">
            <label class="wifi-field">${safeEsc(t.roam.guessPrimary)}<select id="wf-roam-guess">${JOURNEY_LAYERS.map((l) => `<option value="${l}">${l}</option>`).join('')}</select></label>
            <label class="wifi-field">${safeEsc(t.roam.guessSecondary)}<select id="wf-roam-guess2"><option value="">NONE</option>${JOURNEY_LAYERS.map((l) => `<option value="${l}">${l}</option>`).join('')}</select></label>
          </div>
          <div class="wifi-btn-row">
            <button type="button" class="btn" id="wf-roam-submit">${safeEsc(t.roam.submit)}</button>
            <button type="button" class="btn" id="wf-roam-next">${safeEsc(t.roam.nextBlind)}</button>
          </div>`;
        $('#wf-roam-out').innerHTML = '';

        work.querySelectorAll('.wf-probe-btn').forEach((btn) => {
          btn.onclick = () => {
            const pk = btn.dataset.probe;
            if (!probesUsed.includes(pk)) probesUsed.push(pk);
            const logEl = $('#wf-roam-probe-log');
            logEl.innerHTML = `<ul>${probesUsed.map((k) => `<li><b>${k.toUpperCase()}</b>: <code>${safeEsc(target.probes[k])}</code></li>`).join('')}</ul>`;
          };
        });

        const submitDiag = () => {
          clearTimer();
          const g = gradeJourneyChallenge(target.id, $('#wf-roam-guess').value, { secondaryLayer: $('#wf-roam-guess2').value, probesUsed });
          $('#wf-roam-out').innerHTML = `<p><span class="${g.correct ? 'wifi-ok' : 'wifi-err'}">${g.correct ? safeEsc(t.roam.correct) : safeEsc(t.roam.recheck)} · ${safeEsc(t.roam.score)}: ${g.reasoningScore}/100</span> · ${safeEsc(t.roam.expected)}: <b>${safeEsc(g.expectedLayer)}</b>${g.expectedSecondaryLayers.length ? ` + ${safeEsc(g.expectedSecondaryLayers.join(', '))}` : ''} · ${safeEsc(t.roam.probesUsed)}: ${g.probesUsed}</p>`;
        };
        $('#wf-roam-submit').onclick = submitDiag;
        $('#wf-roam-next').onclick = () => { challengeIdx += 1; renderRoamView(); };
        if (uiMode === 'interview') {
          interviewTimer = setInterval(() => {
            secondsLeft -= 1;
            const timerEl = $('#wf-roam-timer');
            if (timerEl) timerEl.textContent = `${t.roam.timer}: ${Math.max(0, secondsLeft)}s`;
            if (secondsLeft <= 0) submitDiag();
          }, 1000);
        }
      }
    };
    $('#wf-roam-ui-mode').onchange = renderRoamView;
    renderRoamView();

    // Panel 5: C9800 Tags — A3
    $('#wifi-panel-tags').innerHTML = `<article><h3>${safeEsc(t.tags.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.tags.apMode)}<select id="wf-t-ap">${VALID_AP_MODES.map((m) => `<option value="${m}">${m}</option>`).join('')}</select></label>
        <label class="wifi-field">${safeEsc(t.tags.siteTag)}<select id="wf-t-site"><option value="local">local-site</option><option value="flex">non-local (Flex)</option></select></label>
        <label class="wifi-field">${safeEsc(t.tags.flexProf)}<input id="wf-t-flex" value="flex-plant-01" /></label>
        <label class="wifi-field">${safeEsc(t.tags.vlan)}<input id="wf-t-vlan" type="number" step="1" value="120" /></label>
        <label class="wifi-field">${safeEsc(t.tags.aaaVlan)}<input id="wf-t-aaavlan" type="number" step="1" value="220" /></label>
        <label class="wifi-field">${safeEsc(t.tags.apsTag)}<input id="wf-t-aps" type="number" step="1" value="40" /></label>
      </div>
      <div class="wifi-btn-row">
        <label class="wifi-check"><input id="wf-t-ptag" type="checkbox" checked />${safeEsc(t.tags.policyTag)}</label>
        <label class="wifi-check"><input id="wf-t-aaa" type="checkbox" />${safeEsc(t.tags.aaaOverride)}</label>
        <label class="wifi-check"><input id="wf-t-fmap" type="checkbox" checked />${safeEsc(t.tags.flexMap)}</label>
        <label class="wifi-check"><input id="wf-t-cauth" type="checkbox" />${safeEsc(t.tags.centralAuth)}</label>
        <label class="wifi-check"><input id="wf-t-lsw" type="checkbox" />${safeEsc(t.tags.localSwitch)}</label>
        <label class="wifi-check"><input id="wf-t-wan" type="checkbox" checked />${safeEsc(t.tags.wanUp)}</label>
      </div>
      <button type="button" class="btn" id="wf-tag-run">${safeEsc(t.calcBtn)}</button><div id="wf-tag-out"></div></article>`;
    const runTags = () => {
      const r = simulateC9800TagPipeline({
        apMode: $('#wf-t-ap').value, siteTagMode: $('#wf-t-site').value,
        flexProfile: $('#wf-t-flex').value, policyVlan: $('#wf-t-vlan').value,
        policyTagBound: $('#wf-t-ptag').checked, aaaOverrideEnabled: $('#wf-t-aaa').checked,
        aaaOverrideVlan: $('#wf-t-aaa').checked ? $('#wf-t-aaavlan').value : null,
        flexVlanMapDefined: $('#wf-t-fmap').checked, centralAuth: $('#wf-t-cauth').checked,
        localSwitching: $('#wf-t-lsw').checked, wanUp: $('#wf-t-wan').checked,
        apsInSiteTag: $('#wf-t-aps').value
      });
      $('#wf-tag-out').innerHTML = `<p><span class="${r.valid ? 'wifi-ok' : 'wifi-err'}">${r.valid ? safeEsc(t.tags.valid) : safeEsc(t.tags.conflict)}</span> · ${safeEsc(t.tags.path)}: <code>${safeEsc(r.forwardingPath)}</code></p>
        ${r.conflicts.length ? `<ul>${r.conflicts.map((c) => `<li><code>${safeEsc(c)}</code></li>`).join('')}</ul>` : ''}
        ${r.warnings.length ? `<ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>` : ''}
        <details open><summary>${safeEsc(t.tags.walkTitle)}</summary><ol>${r.steps.map((s) => `<li><b>${safeEsc(s.name)}</b> [${s.status}]: <code>${safeEsc(s.detail)}</code></li>`).join('')}</ol></details>`;
    };
    $('#wf-tag-run').onclick = runTags; runTags();

    // Panel 6: Evidence Triage
    $('#wifi-panel-tshoot').innerHTML = `<article><h3>${safeEsc(t.tshoot.title)}</h3>
      <select id="wf-ts-case">${TSHOOT_CASES.map((c) => `<option value="${c.id}">${safeEsc(pickLoc(c.title, lang))}</option>`).join('')}</select>
      <div id="wf-ts-body"></div></article>`;
    const renderTs = () => {
      const c = TSHOOT_CASES.find((x) => x.id === $('#wf-ts-case').value) || TSHOOT_CASES[0];
      $('#wf-ts-body').innerHTML = `<p>${safeEsc(pickLoc(c.symptom, lang))}</p><ul>${c.evidence.map((e) => `<li><code>${safeEsc(e)}</code></li>`).join('')}</ul>
        <select id="wf-ts-opt">${c.options.map((o) => `<option value="${o.id}">${safeEsc(pickLoc(o.label, lang))}</option>`).join('')}</select>
        <button type="button" class="btn" id="wf-ts-go">${safeEsc(t.calcBtn)}</button><div id="wf-ts-res"></div>`;
      $('#wf-ts-go').onclick = () => {
        const g = scoreTshootAnalysis(c.id, $('#wf-ts-opt').value, lang);
        $('#wf-ts-res').innerHTML = `<p><span class="${g.correct ? 'wifi-ok' : 'wifi-err'}">${g.correct ? safeEsc(t.tshoot.correct) : safeEsc(t.tshoot.recheck)} (${g.score}/100)</span> ${safeEsc(g.explanation)}</p>`;
      };
    };
    $('#wf-ts-case').onchange = renderTs; renderTs();

    // Panel 7: Fail-Safe Migration Planner (A1 — 20 interactive gates, NO hardcoded PASS!)
    $('#wifi-panel-mig').innerHTML = `<article><h3>${safeEsc(t.mig.title)}</h3>
      <div class="wifi-grid">
        <label class="wifi-field">${safeEsc(t.mig.aps)}<input id="wf-m-aps" type="number" step="1" value="40" /></label>
        <label class="wifi-field">${safeEsc(t.mig.win)}<input id="wf-m-win" type="number" step="1" value="240" /></label>
        <label class="wifi-field">${safeEsc(t.mig.conc)}<input id="wf-m-conc" type="number" step="1" value="4" /></label>
        <label class="wifi-field">${safeEsc(t.mig.minPerAp)}<input id="wf-m-mpa" type="number" step="1" value="12" /></label>
        <label class="wifi-field">${safeEsc(t.mig.rollback)}<input id="wf-m-rb" type="number" step="1" value="45" /></label>
        <label class="wifi-field">${safeEsc(t.mig.sitesLabel)}<input id="wf-m-sites" placeholder="Plant-PL:40:240:4, WH-DE:60:240:4" /></label>
      </div>
      <div class="wifi-btn-row">
        <label class="wifi-check"><input id="wf-m-pilot" type="checkbox" />${safeEsc(t.mig.pilot)}</label>
        <label class="wifi-check"><input id="wf-m-issue" type="checkbox" />${safeEsc(t.mig.postIssue)}</label>
      </div>
      <h4>${safeEsc(t.mig.checklistTitle)}</h4>
      <div class="wifi-btn-row">
        <button type="button" class="btn" id="wf-m-allpass">${safeEsc(t.mig.setAllPass)}</button>
        <button type="button" class="btn" id="wf-m-reset">${safeEsc(t.mig.resetGates)}</button>
      </div>
      <div class="wifi-gates">
        ${MIGRATION_GATES.map((g) => `<div class="wifi-gate-row">
          <span>${safeEsc(pickLoc(g.label, lang))}</span>
          <select class="wf-gate-sel" data-gate="${g.id}">${GATE_STATUSES.map((st) => `<option value="${st}">${safeEsc(t.mig.statuses[st])}</option>`).join('')}</select>
          <input class="wf-gate-cmt" data-gate="${g.id}" placeholder="${safeEsc(t.mig.commentPh)}" />
        </div>`).join('')}
      </div>
      <button type="button" class="btn" id="wf-m-run">${safeEsc(t.calcBtn)}</button><div id="wf-m-out"></div></article>`;

    const parseSites = (raw) => {
      const txt = String(raw || '').trim();
      if (!txt) return undefined;
      return txt.split(',').map((part) => {
        const [name, aps, win, conc] = part.split(':').map((x) => x.trim());
        return { name: name || 'Site', aps, windowMinutes: win || $('#wf-m-win').value, teamConcurrency: conc || $('#wf-m-conc').value };
      });
    };

    const runMig = () => {
      try {
        const gates = {};
        work.querySelectorAll('.wf-gate-sel').forEach((sel) => {
          const id = sel.dataset.gate;
          const cmt = $(`.wf-gate-cmt[data-gate="${id}"]`)?.value || '';
          gates[id] = { status: sel.value, comment: cmt };
        });
        const r = planWirelessMigration({
          totalAps: $('#wf-m-aps').value,
          windowMinutes: $('#wf-m-win').value,
          teamConcurrency: $('#wf-m-conc').value,
          minutesPerAp: $('#wf-m-mpa').value,
          rollbackReserveMinutes: $('#wf-m-rb').value,
          pilotWave: $('#wf-m-pilot').checked,
          postCutoverIssue: $('#wf-m-issue').checked,
          sites: parseSites($('#wf-m-sites').value),
          gates
        });
        const badgeCls = r.ready ? 'wifi-ok' : (r.decision === 'HOLD_FAILED_GATE' || r.decision === 'ROLLBACK_REQUIRED' || r.decision === 'HOLD_INVALID_EXEMPTION' ? 'wifi-err' : 'wifi-warn');
        const siteHtml = r.sitePlans
          ? `<h4>${safeEsc(t.mig.siteBreakdown)}</h4><ul>${r.sitePlans.map((sp) => `<li><b>${safeEsc(sp.name)}</b>: ${sp.aps} APs · ${sp.totalRequiredMinutes}m / ${sp.windowMinutes}m · ${sp.fits ? 'OK' : `BLOCKED / SPLIT (${sp.recommendedWaves ? sp.recommendedWaves + 'x, max ' + sp.maxApsPerWave : 'window impossible'})`}</li>`).join('')}</ul>`
          : '';
        const reasonsHtml = Array.isArray(r.reasons) && r.reasons.length ? `<ul>${r.reasons.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>` : '';
        $('#wf-m-out').innerHTML = `<p><span class="${badgeCls}">${safeEsc(t.mig.decision)}: ${safeEsc(t.mig.decisions[r.decision] || r.decision)}</span> · PASS: ${r.passCount}/${r.totalGates} (Mandatory: ${r.mandatoryPassCount}/${r.mandatoryTotal}) · N/A: ${r.naCount} · ${safeEsc(t.mig.swap)}: ${r.swapMinutes}m + Rollback: ${r.rollbackReserveMinutes}m = <b>${r.totalRequiredMinutes}m</b> · ${safeEsc(t.mig.maxWave)}: <b>${r.maxApsPerWave}</b></p>${reasonsHtml}${siteHtml}${r.warnings.length ? `<ul>${r.warnings.map((w) => `<li>${safeEsc(w)}</li>`).join('')}</ul>` : ''}<p><small>${safeEsc(r.limitations)}</small></p>`;
      } catch (e) { $('#wf-m-out').innerHTML = `<p><span class="wifi-err">${safeEsc(e.message)}</span></p>`; }
    };
    $('#wf-m-allpass').onclick = () => { work.querySelectorAll('.wf-gate-sel').forEach((s) => { s.value = 'PASS'; }); runMig(); };
    $('#wf-m-reset').onclick = () => { work.querySelectorAll('.wf-gate-sel').forEach((s) => { s.value = 'NOT_CHECKED'; }); runMig(); };
    $('#wf-m-run').onclick = runMig; runMig();
  }

  const exported = {
    REGULATORY_BAND_PLANS,
    JOURNEY_LAYERS,
    JOURNEY_FAILURE_MODES,
    VALID_AP_MODES,
    GATE_STATUSES,
    MIGRATION_GATES,
    TSHOOT_CASES,
    UI_STRINGS,
    parseStrictNumber,
    validateVlanId,
    calcRfLinkBudget,
    analyzeChannelPlan,
    calcAirtimeCapacity,
    simulateClientJourney,
    gradeJourneyChallenge,
    simulateC9800TagPipeline,
    scoreTshootAnalysis,
    planWirelessMigration,
    renderWirelessTools
  };

  if (typeof module === 'object' && module.exports) module.exports = exported;
  if (root && typeof root === 'object') {
    root.WIRELESS_TOOLS = exported;
    root.renderWirelessTools = renderWirelessTools;
  }
})(typeof window !== 'undefined' ? window : globalThis);
