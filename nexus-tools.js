/**
 * Cisco Nexus & Data Center Engineering Workbench (#/academy/nexus).
 * 100% offline UMD module (zero fetch, zero eval, zero new Function; browser + Node testable).
 *
 * Implements 8 genuinely interactive Nexus / Data Center engineering tools:
 *  1. Data Center Capacity Designer (`designDcCapacity`)
 *  2. Stateful vPC Failure Simulator + 26 scenarios + dynamic SVG diagram (`simulateVpcFailure`, `VPC_FAILURE_SCENARIOS`)
 *  3. vPC Consistency Analyzer (`analyzeVpcConsistency`)
 *  4. LACP & Port-Channel Diagnostics (`diagnoseLacpBundle`)
 *  5. Optical Power Budget Calculator (`calculateOpticalBudget`, `OPTICAL_PROFILES`)
 *  6. Offline NX-OS Troubleshooting Console (`NXOS_CONSOLE_INCIDENTS`, `createNxosConsoleSession`, `runNxosConsoleCommand`, `evaluateNxosConsoleDiagnosis`)
 *  7. NX-OS Maintenance Readiness Planner (`evaluateNexusMaintenanceReadiness`, `NEXUS_MAINTENANCE_GATES`)
 *  8. Senior Data Center Incident Challenge (`NEXUS_CHALLENGES`, `scoreNexusChallenge`)
 *
 * Disclaimer: Simplified educational models — NOT a replacement for live Cisco Nexus
 * NX-OS hardware, Cisco Nexus Dashboard / DCNM / NDFC, or Cisco Validated Design verification.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.NEXUS_TOOLS = api;
    root.renderNexusTools = api.renderNexusTools;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const EDUCATIONAL_NOTE = {
    en: 'Simplified educational model — does NOT replace live Cisco Nexus NX-OS hardware, Cisco Nexus Dashboard, or Cisco Validated Design verification. All console and simulation outputs are Simulated evidence (Device tested: 0).',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому обладнанні Cisco Nexus NX-OS, Cisco Nexus Dashboard або Cisco Validated Design. Усі результати консолі та симуляцій — симуляція (Device tested: 0).',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje weryfikacji na fizycznym sprzęcie Cisco Nexus NX-OS, Cisco Nexus Dashboard ani Cisco Validated Design. Wszystkie wyniki konsoli i symulacji to symulacja (Device tested: 0).'
  };

  const UI_STRINGS = {
    en: {
      title: 'Cisco Nexus & Data Center Engineering Workbench (8 Interactive Tools)',
      run: 'Evaluate',
      reset: 'Reset',
      execute: 'Execute',
      raw: 'Advanced: Raw JSON Evidence',
      tab1: '1. DC Capacity',
      tab2: '2. vPC Failure Sim',
      tab3: '3. vPC Consistency',
      tab4: '4. LACP Bundle',
      tab5: '5. Optical Budget',
      tab6: '6. NX-OS Console',
      tab7: '7. Maintenance Gates',
      tab8: '8. Incident Challenge',
      topologyTitle: 'vPC Pair Live State Topology (Simulated)',
      primaryPeer: 'Primary Peer',
      secondaryPeer: 'Secondary Peer',
      peerLink: 'Peer-Link',
      keepalive: 'Peer-Keepalive',
      vpcMembers: 'vPC Port-Channel',
      orphanPorts: 'Orphan Ports',
      modeChallenge: 'Challenge Mode',
      modeGuided: 'Guided Mode (Hints)',
      modeLearn: 'Learn Mode (Explained)',
      modeTimed: 'Timed Interview',
      hintBtn: 'Show Hint (-5 pts)',
      hintText: 'Collect read-only show/probe evidence before committing to a root cause or recovery change.',
      submitBtn: 'Submit Engineering Assessment',
      retryBtn: 'Retry / New Attempt',
      remaining: 'Remaining',
      timedOut: 'TIMED OUT',
      scoreLbl: 'Score',
      gradeLbl: 'Grade',
      modeLbl: 'Mode',
      cappedLbl: 'Capped: zero diagnostic probes collected',
      lockedNote: 'Attempt locked after submission/expiration.',
      incidentLbl: 'Incident',
      hypLbl: '1. Initial Hypothesis',
      probesLbl: '2. Diagnostic Probes',
      rcLbl: '3. Root Cause',
      fixLbl: '4. Safe Recovery Plan',
      verLbl: '5. Post-Change Verification',
      minLbl: 'min',
      consoleDevice: 'Target Device',
      consoleCmd: 'Read-Only NX-OS CLI',
      consoleSubmitDiag: 'Submit Console Diagnosis',
      consoleEvidence: 'Discovered Evidence',
      decisionLbl: 'Decision',
      mandatoryLbl: 'Mandatory Passed',
      errorLbl: 'ERROR'
    },
    uk: {
      title: 'Інженерний стенд Cisco Nexus і Data Center (8 інтерактивних інструментів)',
      run: 'Розрахувати',
      reset: 'Скинути',
      execute: 'Виконати',
      raw: 'Додатково: JSON-докази',
      tab1: '1. Ємність ЦОД',
      tab2: '2. Симулятор vPC',
      tab3: '3. Узгодженість vPC',
      tab4: '4. Діагностика LACP',
      tab5: '5. Оптичний бюджет',
      tab6: '6. Консоль NX-OS',
      tab7: '7. Готовність робіт',
      tab8: '8. Інцидент-челендж',
      topologyTitle: 'Топологія стану пари vPC (симуляція)',
      primaryPeer: 'Primary Peer',
      secondaryPeer: 'Secondary Peer',
      peerLink: 'Peer-Link',
      keepalive: 'Peer-Keepalive',
      vpcMembers: 'vPC Port-Channel',
      orphanPorts: 'Orphan-порти',
      modeChallenge: 'Режим Challenge',
      modeGuided: 'Режим Guided (підказки)',
      modeLearn: 'Режим Learn (пояснення)',
      modeTimed: 'Інтервʼю на час',
      hintBtn: 'Показати підказку (-5 балів)',
      hintText: 'Спершу зберіть read-only діагностичні докази перед визначенням першопричини або змін.',
      submitBtn: 'Надіслати інженерну оцінку',
      retryBtn: 'Повторити / Нова спроба',
      remaining: 'Залишилось',
      timedOut: 'ЧАС ВИЧЕРПАНО',
      scoreLbl: 'Бал',
      gradeLbl: 'Оцінка',
      modeLbl: 'Режим',
      cappedLbl: 'Обмежено: нуль діагностичних проб',
      lockedNote: 'Спробу заблоковано після надсилання або закінчення часу.',
      incidentLbl: 'Інцидент',
      hypLbl: '1. Початкова гіпотеза',
      probesLbl: '2. Діагностичні проби',
      rcLbl: '3. Першопричина',
      fixLbl: '4. Безпечний план відновлення',
      verLbl: '5. Пост-перевірка',
      minLbl: 'хв',
      consoleDevice: 'Цільовий пристрій',
      consoleCmd: 'Read-only NX-OS CLI',
      consoleSubmitDiag: 'Надіслати діагноз консолі',
      consoleEvidence: 'Виявлені докази',
      decisionLbl: 'Рішення',
      mandatoryLbl: 'Обовʼязкові',
      errorLbl: 'ПОМИЛКА'
    },
    pl: {
      title: 'Stanowisko inżynierskie Cisco Nexus i Data Center (8 interaktywnych narzędzi)',
      run: 'Oblicz',
      reset: 'Resetuj',
      execute: 'Wykonaj',
      raw: 'Zaawansowane: dowody JSON',
      tab1: '1. Pojemność DC',
      tab2: '2. Symulator vPC',
      tab3: '3. Spójność vPC',
      tab4: '4. Diagnostyka LACP',
      tab5: '5. Budżet optyczny',
      tab6: '6. Konsola NX-OS',
      tab7: '7. Bramki prac (CHG)',
      tab8: '8. Incydent DC',
      topologyTitle: 'Topologia stanu pary vPC (symulacja)',
      primaryPeer: 'Primary Peer',
      secondaryPeer: 'Secondary Peer',
      peerLink: 'Peer-Link',
      keepalive: 'Peer-Keepalive',
      vpcMembers: 'vPC Port-Channel',
      orphanPorts: 'Porty Orphan',
      modeChallenge: 'Tryb Challenge',
      modeGuided: 'Tryb Guided (podpowiedzi)',
      modeLearn: 'Tryb Learn (wyjaśnienia)',
      modeTimed: 'Rozmowa na czas',
      hintBtn: 'Pokaż podpowiedź (-5 pkt)',
      hintText: 'Najpierw zbierz dowody diagnostyczne read-only przed wyborem przyczyny lub planu naprawy.',
      submitBtn: 'Zatwierdź ocenę inżynierską',
      retryBtn: 'Ponów / Nowa próba',
      remaining: 'Pozostało',
      timedOut: 'CZAS MINĄŁ',
      scoreLbl: 'Wynik',
      gradeLbl: 'Ocena',
      modeLbl: 'Tryb',
      cappedLbl: 'Limit: brak zebranych prób diagnostycznych',
      lockedNote: 'Próba zablokowana po wysłaniu lub upływie czasu.',
      incidentLbl: 'Incydent',
      hypLbl: '1. Hipoteza wstępna',
      probesLbl: '2. Próby diagnostyczne',
      rcLbl: '3. Przyczyna źródłowa',
      fixLbl: '4. Bezpieczny plan naprawy',
      verLbl: '5. Weryfikacja po zmianie',
      minLbl: 'min',
      consoleDevice: 'Urządzenie docelowe',
      consoleCmd: 'Read-only NX-OS CLI',
      consoleSubmitDiag: 'Zatwierdź diagnozę konsoli',
      consoleEvidence: 'Zebrane dowody',
      decisionLbl: 'Decyzja',
      mandatoryLbl: 'Obowiązkowe',
      errorLbl: 'BŁĄD'
    }
  };

  // =========================================================================
  // STRICT VALIDATION HELPERS
  // =========================================================================
  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function round3(n) {
    return Math.round(n * 1000) / 1000;
  }

  function validateNum(val, label, { min = -Infinity, max = Infinity, integer = false, exclusiveMin = false, defaultVal } = {}) {
    if (val === undefined && defaultVal !== undefined) return { ok: true, value: defaultVal };
    if (val === null || val === undefined || typeof val === 'boolean' || typeof val === 'object') {
      return { ok: false, error: `${label} must be a valid finite ${integer ? 'integer' : 'number'}` };
    }
    const raw = typeof val === 'string' ? val.trim() : val;
    if (raw === '') return { ok: false, error: `${label} must not be empty` };
    const n = Number(raw);
    if (!Number.isFinite(n)) return { ok: false, error: `${label} must be finite (NaN/Infinity rejected)` };
    if (integer && !Number.isInteger(n)) return { ok: false, error: `${label} must be an integer` };
    if (exclusiveMin ? n <= min : n < min) {
      return { ok: false, error: `${label} must be ${exclusiveMin ? '>' : '>='} ${min}` };
    }
    if (n > max) return { ok: false, error: `${label} must be <= ${max}` };
    return { ok: true, value: n };
  }

  function invalidResult(error, extra = {}) {
    return { valid: false, error: String(error), ...extra };
  }

  // =========================================================================
  // 1. DATA CENTER CAPACITY DESIGNER
  // =========================================================================
  const DC_FAILURE_MODES = ['NONE', 'SINGLE_UPLINK', 'SINGLE_SPINE', 'MAINTENANCE_PEER'];

  function designDcCapacity(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_INPUT_OBJECT');

    const vRacks = validateNum(opts.racks, 'racks', { min: 1, max: 5000, integer: true, defaultVal: 8 });
    if (!vRacks.ok) return invalidResult(vRacks.error);
    const vSwPerRack = validateNum(opts.switchesPerRack, 'switchesPerRack', { min: 1, max: 4, integer: true, defaultVal: 2 });
    if (!vSwPerRack.ok) return invalidResult(vSwPerRack.error);
    const vSrvPerRack = validateNum(opts.serversPerRack, 'serversPerRack', { min: 1, max: 96, integer: true, defaultVal: 20 });
    if (!vSrvPerRack.ok) return invalidResult(vSrvPerRack.error);
    const vSrvSpeed = validateNum(opts.serverSpeedGbps, 'serverSpeedGbps', { min: 0, exclusiveMin: true, max: 800, defaultVal: 25 });
    if (!vSrvSpeed.ok) return invalidResult(vSrvSpeed.error);
    const vUplinksPerSw = validateNum(opts.uplinksPerSwitch, 'uplinksPerSwitch', { min: 1, max: 64, integer: true, defaultVal: 4 });
    if (!vUplinksPerSw.ok) return invalidResult(vUplinksPerSw.error);
    const vUplinkSpeed = validateNum(opts.uplinkSpeedGbps, 'uplinkSpeedGbps', { min: 0, exclusiveMin: true, max: 800, defaultVal: 100 });
    if (!vUplinkSpeed.ok) return invalidResult(vUplinkSpeed.error);
    const vHeadroom = validateNum(opts.headroomPct, 'headroomPct', { min: 0, max: 95, defaultVal: 30 });
    if (!vHeadroom.ok) return invalidResult(vHeadroom.error);
    const vGrowth = validateNum(opts.growthPct, 'growthPct', { min: 0, max: 500, defaultVal: 20 });
    if (!vGrowth.ok) return invalidResult(vGrowth.error);

    const failureMode = String(opts.failureMode ?? 'NONE').trim().toUpperCase();
    if (!DC_FAILURE_MODES.includes(failureMode)) {
      return invalidResult(`Invalid failureMode "${opts.failureMode}". Allowed: ${DC_FAILURE_MODES.join(', ')}`);
    }

    const racks = vRacks.value;
    const switchesPerRack = vSwPerRack.value;
    const serversPerRack = vSrvPerRack.value;
    const serverSpeedGbps = vSrvSpeed.value;
    const uplinksPerSwitch = vUplinksPerSw.value;
    const uplinkSpeedGbps = vUplinkSpeed.value;
    const headroomPct = vHeadroom.value;
    const growthPct = vGrowth.value;

    const totalSwitches = racks * switchesPerRack;
    const totalAccessGbps = round2(racks * switchesPerRack * serversPerRack * serverSpeedGbps);
    const totalUplinkGbps = round2(totalSwitches * uplinksPerSwitch * uplinkSpeedGbps);
    const oversubscriptionRatio = round2(totalAccessGbps / totalUplinkGbps);

    // Spine distribution assumption for N+1 / SINGLE_SPINE modeling
    const modeledSpines = uplinksPerSwitch === 1 ? 1 : (uplinksPerSwitch <= 4 ? uplinksPerSwitch : 4);
    const nPlus1CapacityGbps = modeledSpines <= 1
      ? 0
      : round2(totalUplinkGbps * ((modeledSpines - 1) / modeledSpines));

    let remainingUplinkGbps = totalUplinkGbps;
    let worstLeafRemainingGbps = round2(uplinksPerSwitch * uplinkSpeedGbps);
    if (failureMode === 'SINGLE_UPLINK') {
      remainingUplinkGbps = round2(Math.max(0, totalUplinkGbps - uplinkSpeedGbps));
      worstLeafRemainingGbps = round2(Math.max(0, (uplinksPerSwitch - 1) * uplinkSpeedGbps));
    } else if (failureMode === 'SINGLE_SPINE') {
      remainingUplinkGbps = nPlus1CapacityGbps;
      worstLeafRemainingGbps = modeledSpines <= 1
        ? 0
        : round2((uplinksPerSwitch * uplinkSpeedGbps) * ((modeledSpines - 1) / modeledSpines));
    } else if (failureMode === 'MAINTENANCE_PEER') {
      if (switchesPerRack <= 1) {
        remainingUplinkGbps = 0;
        worstLeafRemainingGbps = 0;
      } else {
        remainingUplinkGbps = round2(totalUplinkGbps * ((switchesPerRack - 1) / switchesPerRack));
        worstLeafRemainingGbps = round2(uplinksPerSwitch * uplinkSpeedGbps);
      }
    }

    const degradedOversubscription = remainingUplinkGbps > 0
      ? round2(totalAccessGbps / remainingUplinkGbps)
      : Infinity;

    const projectedDemandGbps = round2(totalAccessGbps * (1 + growthPct / 100));
    const requiredWithGrowthAndHeadroomGbps = round2(projectedDemandGbps / (1 - headroomPct / 100));
    const capacityShortfall = round2(Math.max(0, requiredWithGrowthAndHeadroomGbps - remainingUplinkGbps));
    const effectiveUtilizationPct = remainingUplinkGbps > 0
      ? round2((projectedDemandGbps / remainingUplinkGbps) * 100)
      : Infinity;

    const recommendations = [];
    if (switchesPerRack < 2) {
      recommendations.push('CRITICAL_SPOF: switchesPerRack=1 leaves zero ToR/leaf peer redundancy during NX-OS upgrades or hardware failure.');
    }
    if (uplinksPerSwitch < 2) {
      recommendations.push('CRITICAL_UPLINK_SPOF: uplinksPerSwitch=1 creates complete leaf isolation on single optic/spine failure.');
    }
    if (degradedOversubscription === Infinity || remainingUplinkGbps === 0) {
      recommendations.push('OUTAGE_UNDER_FAILURE: Selected failureMode results in 0 Gbps remaining uplink capacity.');
    } else if (degradedOversubscription > 4) {
      recommendations.push(`HIGH_OVERSUBSCRIPTION: Degraded oversubscription (${degradedOversubscription}:1) exceeds typical 3:1–4:1 enterprise leaf-spine ceiling.`);
    }
    if (capacityShortfall > 0) {
      recommendations.push(`SHORTFALL_DETECTED: Add ${capacityShortfall} Gbps of uplink capacity (or increase uplink speed/count) to sustain ${growthPct}% growth with ${headroomPct}% headroom under ${failureMode}.`);
    }
    if (!recommendations.length) {
      recommendations.push(`HEALTHY_MARGIN: Fabric meets ${growthPct}% growth + ${headroomPct}% headroom target under ${failureMode} (${round2(oversubscriptionRatio)}:1 nominal).`);
    }

    const assumptions = [
      `Access capacity assumes dual-homed/per-switch attachment: racks (${racks}) * switchesPerRack (${switchesPerRack}) * serversPerRack (${serversPerRack}) * serverSpeedGbps (${serverSpeedGbps}) = ${totalAccessGbps} Gbps.`,
      `Headroom target (${headroomPct}%) enforces max ${round2(100 - headroomPct)}% steady-state utilization: required = projectedDemand / (1 - ${headroomPct}/100).`,
      `SINGLE_SPINE / N+1 models ${modeledSpines} spine tier(s) evenly striped across ${uplinksPerSwitch} uplink(s) per switch.`,
      'SINGLE_FLOW_LIMITATION: Aggregate uplink bandwidth does NOT guarantee single-flow throughput; individual flows are hashed by 5-tuple ECMP/LACP onto a single physical uplink (e.g., max 100 Gbps for a 100G uplink regardless of total bundle size), and elephant flows can cause hash polarization.'
    ];

    return {
      valid: true,
      inputs: { racks, switchesPerRack, serversPerRack, serverSpeedGbps, uplinksPerSwitch, uplinkSpeedGbps, headroomPct, growthPct, failureMode },
      totalSwitches,
      totalAccessGbps,
      totalUplinkGbps,
      oversubscriptionRatio,
      oversubscriptionLabel: `${oversubscriptionRatio}:1`,
      remainingUplinkGbps,
      worstLeafRemainingGbps,
      degradedOversubscription,
      nPlus1CapacityGbps,
      projectedDemandGbps,
      requiredWithGrowthAndHeadroomGbps,
      effectiveUtilizationPct,
      capacityShortfall,
      recommendations,
      assumptions
    };
  }

  // =========================================================================
  // 2. STATEFUL vPC FAILURE SIMULATOR + 26 SCENARIOS
  // =========================================================================
  const PEER_STATES = ['UP', 'DOWN', 'RELOADING'];
  const LINK_STATES = ['UP', 'DOWN'];
  const VPC_MEMBER_STATES = ['BOTH_UP', 'PRIMARY_DOWN', 'SECONDARY_DOWN', 'BOTH_DOWN'];
  const ORPHAN_STATES = ['NONE', 'PRIMARY_ONLY', 'SECONDARY_ONLY', 'BOTH'];
  const CONSISTENCY_STATES = ['MATCH', 'TYPE1_GLOBAL', 'TYPE1_VLAN', 'TYPE1_IFACE', 'TYPE2'];
  const FAILURE_ORDERS = [
    'NONE',
    'KEEPALIVE_THEN_PEERLINK',
    'PEERLINK_THEN_KEEPALIVE',
    'SIMULTANEOUS',
    'PRIMARY_RELOAD',
    'SECONDARY_RELOAD',
    'BOTH_RECOVER',
    'PARTIAL_MEMBER'
  ];
  const RECOVERY_ORDERS = ['NONE', 'PEERLINK_FIRST', 'KEEPALIVE_FIRST', 'PRIMARY_FIRST', 'SECONDARY_FIRST', 'BOTH_SIMULTANEOUS'];

  function simulateVpcFailure(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_VPC_INPUT');

    const primaryState = String(opts.primaryState ?? 'UP').trim().toUpperCase();
    const secondaryState = String(opts.secondaryState ?? 'UP').trim().toUpperCase();
    const peerLinkState = String(opts.peerLinkState ?? 'UP').trim().toUpperCase();
    const keepaliveState = String(opts.keepaliveState ?? 'UP').trim().toUpperCase();
    const vpcMembers = String(opts.vpcMembers ?? 'BOTH_UP').trim().toUpperCase();

    const orphanRaw = opts.orphanPorts;
    const orphanLoc = typeof orphanRaw === 'object' && orphanRaw !== null
      ? String(orphanRaw.location ?? 'NONE').trim().toUpperCase()
      : String(orphanRaw ?? 'NONE').trim().toUpperCase();
    const orphanSuspendEnabled = typeof orphanRaw === 'object' && orphanRaw !== null && orphanRaw.orphanSuspendEnabled !== undefined
      ? Boolean(orphanRaw.orphanSuspendEnabled)
      : Boolean(opts.orphanSuspendEnabled ?? false);

    const consistencyState = String(opts.consistencyState ?? 'MATCH').trim().toUpperCase();
    const autoRecovery = Boolean(opts.autoRecovery ?? true);
    const failureOrder = String(opts.failureOrder ?? 'NONE').trim().toUpperCase();
    const recoveryOrder = String(opts.recoveryOrder ?? 'NONE').trim().toUpperCase();

    const vPlTotal = validateNum(opts.peerLinkMembersTotal, 'peerLinkMembersTotal', { min: 1, max: 32, integer: true, defaultVal: 2 });
    if (!vPlTotal.ok) return invalidResult(vPlTotal.error);
    const peerLinkMembersTotal = vPlTotal.value;

    const vPlUp = validateNum(opts.peerLinkMembersUp, 'peerLinkMembersUp', {
      min: 0,
      max: peerLinkMembersTotal,
      integer: true,
      defaultVal: peerLinkState === 'UP' ? peerLinkMembersTotal : 0
    });
    if (!vPlUp.ok) return invalidResult(vPlUp.error);
    const peerLinkMembersUp = vPlUp.value;

    const vDelay = validateNum(opts.delayRestoreSec, 'delayRestoreSec', { min: 0, max: 3600, integer: true, defaultVal: 30 });
    if (!vDelay.ok) return invalidResult(vDelay.error);
    const delayRestoreSec = vDelay.value;

    if (!PEER_STATES.includes(primaryState)) return invalidResult(`Invalid primaryState: ${primaryState}`);
    if (!PEER_STATES.includes(secondaryState)) return invalidResult(`Invalid secondaryState: ${secondaryState}`);
    if (!LINK_STATES.includes(peerLinkState)) return invalidResult(`Invalid peerLinkState: ${peerLinkState}`);
    if (!LINK_STATES.includes(keepaliveState)) return invalidResult(`Invalid keepaliveState: ${keepaliveState}`);
    if (!VPC_MEMBER_STATES.includes(vpcMembers)) return invalidResult(`Invalid vpcMembers: ${vpcMembers}`);
    if (!ORPHAN_STATES.includes(orphanLoc)) return invalidResult(`Invalid orphanPorts: ${orphanLoc}`);
    if (!CONSISTENCY_STATES.includes(consistencyState)) return invalidResult(`Invalid consistencyState: ${consistencyState}`);
    if (!FAILURE_ORDERS.includes(failureOrder)) return invalidResult(`Invalid failureOrder: ${failureOrder}`);
    if (!RECOVERY_ORDERS.includes(recoveryOrder)) return invalidResult(`Invalid recoveryOrder: ${recoveryOrder}`);

    const warnings = [];
    const verificationCommands = [
      'show vpc',
      'show vpc brief',
      'show vpc role',
      'show vpc peer-keepalive',
      'show vpc consistency-parameters global',
      'show port-channel summary'
    ];

    // Contradiction / Impossible state checks -> UNSUPPORTED
    const bothPeersNotUp = primaryState !== 'UP' && secondaryState !== 'UP';
    const onePeerNotUp = primaryState !== 'UP' || secondaryState !== 'UP';
    let contradictionReason = null;
    if (peerLinkState === 'UP' && peerLinkMembersUp === 0) {
      contradictionReason = 'Peer-Link cannot be UP while peerLinkMembersUp is 0.';
    } else if (bothPeersNotUp && (peerLinkState === 'UP' || keepaliveState === 'UP')) {
      contradictionReason = 'Peer-Link and Peer-Keepalive cannot remain UP when neither peer is UP.';
    } else if (onePeerNotUp && (peerLinkState === 'UP' || keepaliveState === 'UP')) {
      contradictionReason = 'Peer-Link and Peer-Keepalive cannot be UP while a vPC peer switch is DOWN or RELOADING.';
    } else if (failureOrder === 'PRIMARY_RELOAD' && primaryState === 'UP' && secondaryState !== 'UP') {
      contradictionReason = 'PRIMARY_RELOAD contradicts secondaryState being non-UP while primary is UP.';
    } else if (failureOrder === 'SECONDARY_RELOAD' && secondaryState === 'UP' && primaryState !== 'UP') {
      contradictionReason = 'SECONDARY_RELOAD contradicts primaryState being non-UP while secondary is UP.';
    } else if (failureOrder === 'PARTIAL_MEMBER' && peerLinkMembersUp === 0 && peerLinkState === 'UP') {
      contradictionReason = 'PARTIAL_MEMBER cannot keep Peer-Link UP with 0 operational members.';
    }

    if (contradictionReason) {
      return {
        valid: true,
        status: 'UNSUPPORTED',
        beforeState: 'Nominal vPC pair (Primary=Operational Primary, Secondary=Operational Secondary)',
        afterState: `Contradictory / Impossible input state: ${contradictionReason}`,
        primaryRoleAfter: 'UNKNOWN',
        secondaryRoleAfter: 'UNKNOWN',
        peerLinkResult: `${peerLinkState} (${peerLinkMembersUp}/${peerLinkMembersTotal})`,
        keepaliveResult: keepaliveState,
        vpcPortResult: 'UNVERIFIED_CONTRADICTORY_STATE',
        orphanPortResult: 'UNVERIFIED_CONTRADICTORY_STATE',
        forwardingDecision: 'UNSUPPORTED: Input states contradict NX-OS physical/control-plane invariants.',
        trafficLossRisk: 'UNKNOWN',
        dualActiveRisk: 'UNKNOWN',
        warnings: [contradictionReason],
        verificationCommands,
        safeRecoveryPlan: ['Verify live peer operational status via console/out-of-band before interpreting vPC roles.']
      };
    }

    let status = 'DETERMINISTIC';
    let primaryRoleAfter = 'PRIMARY_OPERATIONAL';
    let secondaryRoleAfter = 'SECONDARY_OPERATIONAL';
    let peerLinkResult = peerLinkState === 'UP'
      ? (peerLinkMembersUp < peerLinkMembersTotal ? `DEGRADED_UP (${peerLinkMembersUp}/${peerLinkMembersTotal} members)` : `UP (${peerLinkMembersUp}/${peerLinkMembersTotal} members)`)
      : `DOWN (${peerLinkMembersUp}/${peerLinkMembersTotal} members)`;
    let keepaliveResult = keepaliveState === 'UP' ? 'UP (Peer Alive)' : 'DOWN (Keepalive Lost)';
    let vpcPortResult = 'BOTH_FORWARDING';
    let orphanPortResult = orphanLoc === 'NONE' ? 'NO_ORPHAN_PORTS' : `ORPHAN_UP (${orphanLoc})`;
    let forwardingDecision = 'Normal active-active vPC L2/L3 forwarding across both peers.';
    let trafficLossRisk = 'NONE';
    let dualActiveRisk = 'NONE';
    const safeRecoveryPlan = [];

    // 1. Peer Reload / Down Scenarios
    if (primaryState !== 'UP' && secondaryState === 'UP') {
      primaryRoleAfter = primaryState === 'RELOADING' ? 'RELOADING_OFFLINE' : 'DOWN';
      secondaryRoleAfter = 'SECONDARY_PROMOTED_PRIMARY';
      vpcPortResult = vpcMembers === 'SECONDARY_DOWN' || vpcMembers === 'BOTH_DOWN'
        ? 'ALL_VPC_PORTS_DOWN_OUTAGE'
        : 'SECONDARY_FORWARDING_PRIMARY_DOWN';
      if (orphanLoc === 'PRIMARY_ONLY' || orphanLoc === 'BOTH') {
        orphanPortResult = `PRIMARY_ORPHAN_DOWN (${orphanLoc})`;
        trafficLossRisk = 'HIGH';
        warnings.push('Orphan ports attached only to Primary are unreachable while Primary is offline.');
      } else {
        trafficLossRisk = vpcPortResult === 'ALL_VPC_PORTS_DOWN_OUTAGE' ? 'CRITICAL' : 'LOW';
      }
      if (primaryState === 'RELOADING' && delayRestoreSec === 0) {
        status = 'CONDITIONAL';
        trafficLossRisk = 'HIGH';
        warnings.push('delayRestoreSec=0 risks premature vPC bring-up before BGP/OSPF/SVI convergence (transient blackhole).');
      }
      forwardingDecision = 'Secondary detects Peer-Link + Keepalive loss, assumes Primary is dead, and promotes to Operational Primary.';
      safeRecoveryPlan.push(
        'Allow Primary to boot cleanly; ensure `vpc delay restore` (>=30s) is configured before restoring ports.',
        'Verify Peer-Keepalive and Peer-Link restore before vPC member port-channels un-suspend.'
      );
    } else if (secondaryState !== 'UP' && primaryState === 'UP') {
      primaryRoleAfter = 'PRIMARY_OPERATIONAL';
      secondaryRoleAfter = secondaryState === 'RELOADING' ? 'RELOADING_OFFLINE' : 'DOWN';
      vpcPortResult = vpcMembers === 'PRIMARY_DOWN' || vpcMembers === 'BOTH_DOWN'
        ? 'ALL_VPC_PORTS_DOWN_OUTAGE'
        : 'PRIMARY_FORWARDING_SECONDARY_DOWN';
      if (orphanLoc === 'SECONDARY_ONLY' || orphanLoc === 'BOTH') {
        orphanPortResult = `SECONDARY_ORPHAN_DOWN (${orphanLoc})`;
        trafficLossRisk = 'HIGH';
        warnings.push('Orphan ports attached to Secondary are unreachable while Secondary is offline.');
      } else {
        trafficLossRisk = vpcPortResult === 'ALL_VPC_PORTS_DOWN_OUTAGE' ? 'CRITICAL' : 'LOW';
      }
      if (secondaryState === 'RELOADING' && delayRestoreSec === 0) {
        status = 'CONDITIONAL';
        trafficLossRisk = 'HIGH';
        warnings.push('delayRestoreSec=0 risks premature vPC forwarding before L3 routing stabilizes.');
      }
      forwardingDecision = 'Primary remains Operational Primary and handles all active vPC forwarding.';
      safeRecoveryPlan.push('Restore Secondary peer, verify Peer-Keepalive and Peer-Link UP, then validate vPC convergence.');
    } else if (bothPeersNotUp) {
      // Both DOWN or RELOADING
      primaryRoleAfter = primaryState === 'RELOADING' ? 'RELOADING' : 'DOWN';
      secondaryRoleAfter = secondaryState === 'RELOADING' ? 'RELOADING' : 'DOWN';
      if (failureOrder === 'BOTH_RECOVER' || (primaryState === 'RELOADING' && secondaryState === 'RELOADING')) {
        if (autoRecovery) {
          status = 'CONDITIONAL';
          vpcPortResult = 'AUTO_RECOVERY_TIMER_DEPENDENT (default 240s reload-delay)';
          warnings.push('Both peers reloading: vPC bring-up depends on `auto-recovery reload-delay` timer if Peer-Link fails to come up.');
        } else {
          status = 'DETERMINISTIC';
          vpcPortResult = 'VPC_PORTS_STAY_SUSPENDED_NO_AUTO_RECOVERY';
          warnings.push('autoRecovery disabled: if one peer fails to boot, the surviving peer keeps vPC ports down until Peer-Link recovers.');
        }
      } else {
        vpcPortResult = 'ALL_VPC_PORTS_DOWN_TOTAL_OUTAGE';
      }
      orphanPortResult = orphanLoc === 'NONE' ? 'NO_ORPHAN_PORTS' : `ALL_ORPHANS_DOWN (${orphanLoc})`;
      trafficLossRisk = 'CRITICAL';
      forwardingDecision = 'Total vPC pair outage; no peer is operational.';
      safeRecoveryPlan.push('Recover out-of-band management, bring Peer-Keepalive and Peer-Link online first, then verify auto-recovery / delay-restore timers.');
    } else {
      // Both peers are UP
      if (peerLinkState === 'DOWN' && keepaliveState === 'UP') {
        // Classic Peer-Link down, Keepalive UP -> Secondary suspends vPCs
        primaryRoleAfter = 'PRIMARY_OPERATIONAL';
        secondaryRoleAfter = 'SECONDARY_VPC_SUSPENDED';
        vpcPortResult = 'PRIMARY_UP_SECONDARY_SUSPENDED';
        if ((orphanLoc === 'SECONDARY_ONLY' || orphanLoc === 'BOTH')) {
          if (orphanSuspendEnabled) {
            orphanPortResult = 'SECONDARY_ORPHAN_SUSPENDED_SAFE_FAILOVER';
            trafficLossRisk = 'MEDIUM';
            warnings.push('vpc orphan-port suspend triggered on Secondary: orphan NICs/firewalls fail over cleanly instead of blackholing.');
          } else {
            orphanPortResult = 'SECONDARY_ORPHAN_UP_BLACKHOLE_RISK';
            trafficLossRisk = 'HIGH';
            warnings.push('CRITICAL: Secondary orphan ports remain UP without Peer-Link (vpc orphan-port suspend is OFF), causing blackhole for Primary-only destinations.');
          }
        } else {
          trafficLossRisk = 'LOW';
        }
        forwardingDecision = 'Secondary hears Primary via Keepalive and suspends all vPC ports (preventing split-brain); Primary forwards all vPC traffic.';
        safeRecoveryPlan.push(
          'Repair physical/LACP Peer-Link members without touching Peer-Keepalive.',
          'Observe Secondary `vpc delay restore` countdown before vPC ports re-enter forwarding.'
        );
      } else if (peerLinkState === 'UP' && keepaliveState === 'DOWN') {
        // Keepalive down only -> elevated dual-active risk
        dualActiveRisk = 'ELEVATED';
        trafficLossRisk = 'LOW';
        warnings.push('Peer-Keepalive is DOWN while Peer-Link is UP: no immediate outage, but ANY subsequent Peer-Link failure will cause Dual-Active Split-Brain!');
        forwardingDecision = 'vPC pair continues forwarding via Peer-Link, but operates without split-brain protection.';
        safeRecoveryPlan.push('Restore Peer-Keepalive L3/mgmt reachability immediately before performing any Peer-Link or switch maintenance.');
      } else if (peerLinkState === 'DOWN' && keepaliveState === 'DOWN') {
        // Order-of-failure matters critically here!
        if (failureOrder === 'KEEPALIVE_THEN_PEERLINK') {
          status = 'DETERMINISTIC';
          primaryRoleAfter = 'PRIMARY_DUAL_ACTIVE';
          secondaryRoleAfter = 'SECONDARY_PROMOTED_DUAL_ACTIVE';
          vpcPortResult = 'DUAL_ACTIVE_BOTH_FORWARDING_SPLIT_BRAIN';
          dualActiveRisk = 'ACTIVE_SPLIT_BRAIN';
          trafficLossRisk = 'CRITICAL';
          warnings.push('DUAL-ACTIVE SPLIT-BRAIN: Keepalive failed first, so when Peer-Link failed, Secondary promoted to Primary while Primary remained active!');
          forwardingDecision = 'Split-brain active: both peers act as Primary (duplicate HSRP/L2 gateways, MAC flapping, asymmetric blackholes).';
          safeRecoveryPlan.push(
            recoveryOrder === 'KEEPALIVE_FIRST'
              ? 'NOTE: Restoring Keepalive alone does NOT immediately resolve split-brain without Peer-Link recovery; restore Peer-Link and check role preemption/reload.'
              : '1. Restore Peer-Keepalive reachability. 2. Restore Peer-Link (expect transient convergence flap as Secondary yields). 3. Verify `show vpc role` and MAC/ARP tables.'
          );
        } else if (failureOrder === 'PEERLINK_THEN_KEEPALIVE') {
          status = 'DETERMINISTIC';
          primaryRoleAfter = 'PRIMARY_OPERATIONAL';
          secondaryRoleAfter = 'SECONDARY_REMAINS_SUSPENDED';
          vpcPortResult = 'PRIMARY_UP_SECONDARY_ALREADY_SUSPENDED';
          dualActiveRisk = 'NONE';
          trafficLossRisk = orphanLoc !== 'NONE' && !orphanSuspendEnabled ? 'HIGH' : 'LOW';
          if ((orphanLoc === 'SECONDARY_ONLY' || orphanLoc === 'BOTH') && !orphanSuspendEnabled) {
            orphanPortResult = 'SECONDARY_ORPHAN_UP_BLACKHOLE_RISK';
            warnings.push('Secondary orphan ports remain UP without orphan-port suspend -> blackhole.');
          } else if ((orphanLoc === 'SECONDARY_ONLY' || orphanLoc === 'BOTH') && orphanSuspendEnabled) {
            orphanPortResult = 'SECONDARY_ORPHAN_SUSPENDED_SAFE_FAILOVER';
          }
          forwardingDecision = 'Peer-Link failed first while Keepalive was UP, so Secondary ALREADY suspended its vPC ports; subsequent Keepalive loss does NOT trigger split-brain.';
          safeRecoveryPlan.push('Restore Peer-Keepalive first, then restore Peer-Link so Secondary cleanly un-suspends after delay-restore.');
        } else {
          // SIMULTANEOUS or NONE (ambiguous order)
          status = 'CONDITIONAL';
          primaryRoleAfter = 'PRIMARY_OPERATIONAL_OR_DUAL_ACTIVE';
          secondaryRoleAfter = 'RACE_CONDITION_SPLIT_BRAIN_RISK';
          vpcPortResult = 'CONDITIONAL_ON_HOLD_TIMER_RACE';
          dualActiveRisk = 'ELEVATED';
          trafficLossRisk = 'HIGH';
          warnings.push('Simultaneous/unspecified failure order of Peer-Link and Keepalive creates race between keepalive hold-timeout and peer-link link-down detection.');
          forwardingDecision = 'Outcome is conditional on exact detection timing: if Peer-Link link-down wins, Secondary suspends; if Keepalive expires first, Dual-Active Split-Brain occurs.';
          safeRecoveryPlan.push('Inspect `show vpc statistics peer-keepalive` and syslog timestamps; restore Keepalive then Peer-Link.');
        }
      } else {
        // Both UP, Peer-Link UP, Keepalive UP
        if (peerLinkMembersUp < peerLinkMembersTotal) {
          status = 'CONDITIONAL';
          trafficLossRisk = 'MEDIUM';
          warnings.push(`Peer-Link degraded (${peerLinkMembersUp}/${peerLinkMembersTotal} members UP): reduced Peer-Link bandwidth for orphan/failover traffic and zero link redundancy.`);
        }
      }

      // Consistency Check Overlay (when Secondary isn't already completely offline)
      if (consistencyState === 'TYPE1_GLOBAL') {
        if (vpcPortResult === 'BOTH_FORWARDING') {
          vpcPortResult = 'ALL_VPC_SUSPENDED_ON_SECONDARY';
          secondaryRoleAfter = 'SECONDARY_TYPE1_SUSPENDED';
        }
        trafficLossRisk = trafficLossRisk === 'CRITICAL' ? 'CRITICAL' : 'MEDIUM';
        warnings.push('Type-1 Global consistency mismatch: Secondary suspends ALL vPC member ports (or both peers suspend if graceful consistency-check is disabled).');
        safeRecoveryPlan.push('Compare `show vpc consistency-parameters global` on both peers and align STP/LACP/system parameters.');
      } else if (consistencyState === 'TYPE1_VLAN') {
        if (vpcPortResult === 'BOTH_FORWARDING') {
          vpcPortResult = 'MISMATCHED_VLANS_SUSPENDED_ONLY';
        }
        trafficLossRisk = trafficLossRisk === 'CRITICAL' ? 'CRITICAL' : 'MEDIUM';
        warnings.push('Type-1 VLAN consistency mismatch: ONLY the mismatched VLAN(s) are suspended on the vPC; matching VLANs keep forwarding.');
        safeRecoveryPlan.push('Run `show vpc consistency-parameters vlans` and align allowed/defined VLANs across both peers.');
      } else if (consistencyState === 'TYPE1_IFACE') {
        if (vpcPortResult === 'BOTH_FORWARDING') {
          vpcPortResult = 'SPECIFIC_VPC_IFACE_SUSPENDED_ONLY';
        }
        trafficLossRisk = trafficLossRisk === 'CRITICAL' ? 'CRITICAL' : 'MEDIUM';
        warnings.push('Type-1 Interface consistency mismatch: ONLY the specific mismatched vPC port-channel is suspended; other vPCs stay UP.');
        safeRecoveryPlan.push('Run `show vpc consistency-parameters interface port-channel <id>` and match MTU/speed/mode/native VLAN.');
      } else if (consistencyState === 'TYPE2') {
        status = status === 'UNSUPPORTED' ? 'UNSUPPORTED' : 'CONDITIONAL';
        trafficLossRisk = trafficLossRisk === 'CRITICAL' ? 'CRITICAL' : 'HIGH';
        warnings.push('Type-2 consistency mismatch: vPC ports remain UP with syslog warning, risking SILENT 50% traffic blackhole or asymmetric L3/QoS drops!');
        safeRecoveryPlan.push('Audit `show vpc consistency-parameters global/interface` warnings (e.g., SVI, peer-gateway, QoS, IGMP) and remediate.');
      }

      // Individual vPC Member Leg Failures (when pair otherwise healthy)
      if (vpcPortResult === 'BOTH_FORWARDING') {
        if (vpcMembers === 'PRIMARY_DOWN') {
          vpcPortResult = 'PRIMARY_LEG_DOWN_TRAFFIC_VIA_PEERLINK';
          trafficLossRisk = trafficLossRisk === 'NONE' ? 'LOW' : trafficLossRisk;
          warnings.push('Primary vPC member leg is DOWN: Primary forwards traffic destined for this vPC over the Peer-Link to Secondary.');
        } else if (vpcMembers === 'SECONDARY_DOWN') {
          vpcPortResult = 'SECONDARY_LEG_DOWN_TRAFFIC_VIA_PEERLINK';
          trafficLossRisk = trafficLossRisk === 'NONE' ? 'LOW' : trafficLossRisk;
          warnings.push('Secondary vPC member leg is DOWN: Secondary forwards traffic destined for this vPC over the Peer-Link to Primary.');
        } else if (vpcMembers === 'BOTH_DOWN') {
          vpcPortResult = 'BOTH_LEGS_DOWN_SERVER_OUTAGE';
          trafficLossRisk = 'CRITICAL';
          warnings.push('Both vPC member legs are DOWN: complete access outage for connected endpoint.');
        }
      }
    }

    if (recoveryOrder !== 'NONE' && peerLinkState === 'DOWN' && keepaliveState === 'DOWN') {
      if (recoveryOrder === 'KEEPALIVE_FIRST') {
        safeRecoveryPlan.unshift('Recovery order KEEPALIVE_FIRST: Keepalive verifies peer health before Peer-Link converges.');
      } else if (recoveryOrder === 'PEERLINK_FIRST') {
        safeRecoveryPlan.unshift('Recovery order PEERLINK_FIRST: Bringing Peer-Link up while Keepalive is down risks transient role-negotiation flap.');
        if (status === 'DETERMINISTIC') status = 'CONDITIONAL';
      }
    }

    if (!safeRecoveryPlan.length) {
      safeRecoveryPlan.push('No failure remediation required; maintain periodic `show vpc` and consistency checks.');
    }

    return {
      valid: true,
      status,
      inputs: {
        primaryState,
        secondaryState,
        peerLinkState,
        peerLinkMembersUp,
        peerLinkMembersTotal,
        keepaliveState,
        vpcMembers,
        orphanPorts: orphanLoc,
        orphanSuspendEnabled,
        consistencyState,
        autoRecovery,
        delayRestoreSec,
        failureOrder,
        recoveryOrder
      },
      beforeState: 'Nominal vPC Pair (Primary=Operational Primary, Secondary=Operational Secondary, Peer-Link=UP, Keepalive=UP)',
      afterState: `${primaryRoleAfter} / ${secondaryRoleAfter} | ${vpcPortResult}`,
      primaryRoleAfter,
      secondaryRoleAfter,
      peerLinkResult,
      keepaliveResult,
      vpcPortResult,
      orphanPortResult,
      forwardingDecision,
      trafficLossRisk,
      dualActiveRisk,
      warnings,
      verificationCommands,
      safeRecoveryPlan
    };
  }

  // At least 25 distinct vPC failure scenarios (26 defined)
  const VPC_FAILURE_SCENARIOS = [
    { id: 'healthy-baseline', name: '01. Healthy vPC Baseline', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'keepalive-down-only', name: '02. Keepalive Down Only (Peer-Link UP)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'peerlink-down-keepalive-up', name: '03. Peer-Link Down, Keepalive UP (Secondary Suspends)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'keepalive-then-peerlink-split-brain', name: '04. Keepalive First THEN Peer-Link (Dual-Active Split-Brain)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'KEEPALIVE_THEN_PEERLINK' } },
    { id: 'peerlink-then-keepalive-suspended', name: '05. Peer-Link First THEN Keepalive (No Split-Brain)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PEERLINK_THEN_KEEPALIVE' } },
    { id: 'simultaneous-pl-ka-race', name: '06. Simultaneous Peer-Link & Keepalive Failure (Timer Race)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'SIMULTANEOUS' } },
    { id: 'peerlink-partial-1-of-2', name: '07. Peer-Link Partial Member Loss (1/2 Members UP)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 1, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PARTIAL_MEMBER' } },
    { id: 'peerlink-partial-2-of-4', name: '08. Peer-Link Partial Member Loss (2/4 Members UP)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 4, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PARTIAL_MEMBER' } },
    { id: 'primary-reload-graceful', name: '09. Primary Reload (Secondary Promotes to Operational Primary)', params: { primaryState: 'RELOADING', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'PRIMARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PRIMARY_RELOAD' } },
    { id: 'primary-down-hard', name: '10. Primary Hard Power Loss', params: { primaryState: 'DOWN', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'PRIMARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PRIMARY_RELOAD' } },
    { id: 'secondary-reload', name: '11. Secondary Reload (Primary Continues Forwarding)', params: { primaryState: 'UP', secondaryState: 'RELOADING', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'SECONDARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'SECONDARY_RELOAD' } },
    { id: 'secondary-down-hard', name: '12. Secondary Hard Power Loss', params: { primaryState: 'UP', secondaryState: 'DOWN', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'SECONDARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'SECONDARY_RELOAD' } },
    { id: 'both-reload-autorecovery-on', name: '13. Dual Peer Reload with auto-recovery ON (Conditional)', params: { primaryState: 'RELOADING', secondaryState: 'RELOADING', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'BOTH_RECOVER' } },
    { id: 'both-reload-autorecovery-off', name: '14. Dual Peer Reload with auto-recovery OFF', params: { primaryState: 'RELOADING', secondaryState: 'RELOADING', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'BOTH_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: false, delayRestoreSec: 30, failureOrder: 'BOTH_RECOVER' } },
    { id: 'primary-reload-zero-delay-restore', name: '15. Primary Reload with delay-restore=0 (Premature Blackhole)', params: { primaryState: 'RELOADING', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'PRIMARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 0, failureOrder: 'PRIMARY_RELOAD' } },
    { id: 'orphan-secondary-suspend-on', name: '16. Secondary Orphan Ports + orphan-port suspend ON', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'SECONDARY_ONLY', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'orphan-secondary-suspend-off', name: '17. Secondary Orphan Ports + orphan-port suspend OFF (Blackhole)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'SECONDARY_ONLY', orphanSuspendEnabled: false, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'orphan-primary-down', name: '18. Primary-Only Orphan Ports During Primary Failure', params: { primaryState: 'DOWN', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'DOWN', vpcMembers: 'PRIMARY_DOWN', orphanPorts: 'PRIMARY_ONLY', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'PRIMARY_RELOAD' } },
    { id: 'orphan-both-pl-down', name: '19. Dual-Peer Orphans + Peer-Link Down + Suspend ON', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'DOWN', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'BOTH', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'consistency-type1-global', name: '20. Type-1 Global Consistency Mismatch', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'TYPE1_GLOBAL', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'consistency-type1-vlan', name: '21. Type-1 VLAN Consistency Mismatch (Per-VLAN Suspend)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'TYPE1_VLAN', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'consistency-type1-iface', name: '22. Type-1 Interface Consistency Mismatch (Single vPC Suspend)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'TYPE1_IFACE', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'consistency-type2-silent-blackhole', name: '23. Type-2 Consistency Mismatch (Silent 50% Blackhole Risk)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'TYPE2', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'vpc-member-primary-leg-down', name: '24. vPC Member Primary Leg Down (Traffic Traverses Peer-Link)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'PRIMARY_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'vpc-member-both-legs-down', name: '25. Both vPC Member Legs Down (Endpoint Outage)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 2, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_DOWN', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } },
    { id: 'contradictory-pl-up-zero-members', name: '26. Contradictory State: Peer-Link UP with 0 Members (Unsupported)', params: { primaryState: 'UP', secondaryState: 'UP', peerLinkState: 'UP', peerLinkMembersUp: 0, peerLinkMembersTotal: 2, keepaliveState: 'UP', vpcMembers: 'BOTH_UP', orphanPorts: 'NONE', orphanSuspendEnabled: true, consistencyState: 'MATCH', autoRecovery: true, delayRestoreSec: 30, failureOrder: 'NONE' } }
  ];

  // =========================================================================
  // 3. vPC CONSISTENCY ANALYZER
  // =========================================================================
  function normalizeVlanSet(val) {
    if (Array.isArray(val)) {
      return [...new Set(val.map((x) => Number(x)).filter((n) => Number.isInteger(n) && n >= 1 && n <= 4094))].sort((a, b) => a - b);
    }
    if (typeof val === 'string' && val.trim()) {
      const out = new Set();
      for (const part of val.split(',')) {
        const p = part.trim();
        if (/^\d+$/.test(p)) {
          const n = Number(p);
          if (n >= 1 && n <= 4094) out.add(n);
        } else if (/^\d+-\d+$/.test(p)) {
          const [a, b] = p.split('-').map(Number);
          if (a >= 1 && b <= 4094 && a <= b) {
            for (let i = a; i <= b; i++) out.add(i);
          }
        }
      }
      return [...out].sort((a, b) => a - b);
    }
    return [];
  }

  function platformFamily(platform) {
    const s = String(platform || '').trim().toUpperCase();
    if (!s) return '';
    if (s.startsWith('N9K') || s.includes('9300') || s.includes('9500')) return 'N9K';
    if (s.startsWith('N7K') || s.includes('7000') || s.includes('7700')) return 'N7K';
    if (s.startsWith('N5K') || s.includes('5500') || s.includes('5600')) return 'N5K';
    if (s.startsWith('N3K') || s.includes('3000') || s.includes('3100')) return 'N3K';
    return s;
  }

  function analyzeVpcConsistency(peerA, peerB) {
    if (!peerA || typeof peerA !== 'object' || !peerB || typeof peerB !== 'object') {
      return invalidResult('Both peerA and peerB configuration objects are required.');
    }

    // Numeric sanity checks if provided
    for (const [label, obj] of [['peerA', peerA], ['peerB', peerB]]) {
      for (const numField of ['domainId', 'stpPriority', 'lacpSystemPriority', 'nativeVlan', 'mtu', 'speedMbps']) {
        if (obj[numField] !== undefined && obj[numField] !== null && obj[numField] !== '') {
          const chk = validateNum(obj[numField], `${label}.${numField}`, { min: 1, max: 1000000, integer: true });
          if (!chk.ok) return invalidResult(chk.error);
        }
      }
    }

    const differences = [];
    const addDiff = (field, aVal, bVal, classification, blastRadius, remediation) => {
      differences.push({ field, peerAValue: aVal, peerBValue: bVal, classification, blastRadius, remediation });
    };

    // Platform check (UNSUPPORTED if mixed families like N7K vs N9K)
    const famA = platformFamily(peerA.platform);
    const famB = platformFamily(peerB.platform);
    if (!famA || !famB) {
      addDiff('platform', peerA.platform ?? null, peerB.platform ?? null, 'MISSING_CONFIG', 'Cannot verify hardware vPC compatibility without platform model on both peers.', 'Specify Nexus platform model (e.g. N9K-C93180YC-FX3) on both peers.');
    } else if (famA !== famB) {
      addDiff('platform', peerA.platform, peerB.platform, 'UNSUPPORTED', 'Cross-family vPC pairing (e.g., N7K + N9K) is unsupported in Cisco NX-OS.', 'Deploy identical Nexus hardware family and NX-OS release train for both vPC peers.');
    }

    // Missing config checks for critical fields
    const requiredFields = ['domainId', 'stpMode', 'stpPriority', 'lacpSystemPriority', 'mtu', 'portChannelMode', 'speedMbps', 'nativeVlan'];
    for (const f of requiredFields) {
      const aMissing = peerA[f] === undefined || peerA[f] === null || peerA[f] === '';
      const bMissing = peerB[f] === undefined || peerB[f] === null || peerB[f] === '';
      if (aMissing || bMissing) {
        addDiff(f, peerA[f] ?? null, peerB[f] ?? null, 'MISSING_CONFIG', `Missing ${f} configuration prevents deterministic vPC consistency verification.`, `Configure ${f} identically on both Peer A and Peer B.`);
      }
    }

    // Type-1 Global checks
    if (peerA.domainId != null && peerB.domainId != null && Number(peerA.domainId) !== Number(peerB.domainId)) {
      addDiff('domainId', peerA.domainId, peerB.domainId, 'TYPE1_GLOBAL', 'Global vPC domain mismatch: Peer-Link adjacency and vPC domain will not form.', 'Set identical `vpc domain <id>` on both peers.');
    }
    if (peerA.stpMode && peerB.stpMode && String(peerA.stpMode).toLowerCase() !== String(peerB.stpMode).toLowerCase()) {
      addDiff('stpMode', peerA.stpMode, peerB.stpMode, 'TYPE1_GLOBAL', 'Global Type-1 mismatch: Secondary suspends ALL vPC member ports.', 'Align `spanning-tree mode` (e.g. rapid-pvst or mst) on both peers.');
    }
    if (peerA.stpPriority != null && peerB.stpPriority != null && Number(peerA.stpPriority) !== Number(peerB.stpPriority)) {
      addDiff('stpPriority', Number(peerA.stpPriority), Number(peerB.stpPriority), 'TYPE1_GLOBAL', 'Global Type-1 STP priority mismatch (critical with peer-switch): suspends vPCs or splits STP root.', 'Match `spanning-tree vlan <range> priority` on both vPC peers.');
    }
    if (peerA.lacpSystemPriority != null && peerB.lacpSystemPriority != null && Number(peerA.lacpSystemPriority) !== Number(peerB.lacpSystemPriority)) {
      addDiff('lacpSystemPriority', Number(peerA.lacpSystemPriority), Number(peerB.lacpSystemPriority), 'TYPE1_GLOBAL', 'Global Type-1 LACP system-priority mismatch: Secondary suspends vPC port-channels.', 'Align `lacp system-priority` across both peers.');
    }
    if (peerA.peerSwitch !== undefined && peerB.peerSwitch !== undefined && Boolean(peerA.peerSwitch) !== Boolean(peerB.peerSwitch)) {
      addDiff('peerSwitch', Boolean(peerA.peerSwitch), Boolean(peerB.peerSwitch), 'TYPE1_GLOBAL', 'Global Type-1 `peer-switch` mismatch: inconsistent STP bridge ID presentation.', 'Enable `peer-switch` identically under `vpc domain` on both peers.');
    }

    // Type-1 Interface checks (affect ONLY the specific port-channel, not global!)
    if (peerA.mtu != null && peerB.mtu != null && Number(peerA.mtu) !== Number(peerB.mtu)) {
      addDiff('mtu', Number(peerA.mtu), Number(peerB.mtu), 'TYPE1_INTERFACE', 'Interface-level Type-1 mismatch: suspends ONLY this vPC port-channel (other vPCs remain UP).', 'Match interface MTU (e.g. 9216 or 1500) on both port-channel members.');
    }
    if (peerA.portChannelMode && peerB.portChannelMode && String(peerA.portChannelMode).toLowerCase() !== String(peerB.portChannelMode).toLowerCase()) {
      addDiff('portChannelMode', peerA.portChannelMode, peerB.portChannelMode, 'TYPE1_INTERFACE', 'Interface-level Type-1 mismatch: suspends ONLY this vPC port-channel.', 'Match `channel-group <id> mode active` on both peers.');
    }
    if (peerA.speedMbps != null && peerB.speedMbps != null && Number(peerA.speedMbps) !== Number(peerB.speedMbps)) {
      addDiff('speedMbps', Number(peerA.speedMbps), Number(peerB.speedMbps), 'TYPE1_INTERFACE', 'Interface-level Type-1 speed mismatch: suspends ONLY this vPC port-channel.', 'Align member link speed across both peers.');
    }
    if (peerA.nativeVlan != null && peerB.nativeVlan != null && Number(peerA.nativeVlan) !== Number(peerB.nativeVlan)) {
      addDiff('nativeVlan', Number(peerA.nativeVlan), Number(peerB.nativeVlan), 'TYPE1_INTERFACE', 'Interface-level Type-1 native VLAN mismatch: suspends ONLY this vPC trunk.', 'Configure identical `switchport trunk native vlan` on both peers.');
    }

    // Type-1 VLAN checks (affect ONLY mismatched VLANs!)
    const vlansA = normalizeVlanSet(peerA.vlans);
    const vlansB = normalizeVlanSet(peerB.vlans);
    const allowedA = normalizeVlanSet(peerA.trunkAllowedVlans);
    const allowedB = normalizeVlanSet(peerB.trunkAllowedVlans);
    const checkVlanDiff = (label, setA, setB) => {
      if (!setA.length && !setB.length) return;
      const onlyA = setA.filter((v) => !setB.includes(v));
      const onlyB = setB.filter((v) => !setA.includes(v));
      if (onlyA.length || onlyB.length) {
        const diffVlans = [...onlyA, ...onlyB].sort((a, b) => a - b);
        addDiff(
          label,
          setA,
          setB,
          'TYPE1_VLAN',
          `VLAN-scoped Type-1 mismatch: suspends ONLY mismatched VLAN(s) [${diffVlans.join(', ')}] on the vPC; matching VLANs keep forwarding.`,
          `Create/allow VLAN(s) ${diffVlans.join(', ')} consistently on both peers and Peer-Link.`
        );
      }
    };
    checkVlanDiff('vlans', vlansA, vlansB);
    checkVlanDiff('trunkAllowedVlans', allowedA, allowedB);

    // Type-2 Warning checks (non-suspending, silent asymmetric blackhole risk!)
    if (peerA.peerGateway !== undefined && peerB.peerGateway !== undefined && Boolean(peerA.peerGateway) !== Boolean(peerB.peerGateway)) {
      addDiff('peerGateway', Boolean(peerA.peerGateway), Boolean(peerB.peerGateway), 'TYPE2_WARNING', 'Type-2 warning: vPC remains UP, but one peer lacks `peer-gateway` L3 optimization (risk of drops for NAS/firewall packets addressed to peer router MAC).', 'Enable `peer-gateway` under `vpc domain` on both peers.');
    }
    if (peerA.gracefulConsistencyCheck !== undefined && peerB.gracefulConsistencyCheck !== undefined && Boolean(peerA.gracefulConsistencyCheck) !== Boolean(peerB.gracefulConsistencyCheck)) {
      addDiff('gracefulConsistencyCheck', Boolean(peerA.gracefulConsistencyCheck), Boolean(peerB.gracefulConsistencyCheck), 'TYPE2_WARNING', 'Type-2 warning: asymmetric `graceful consistency-check` alters failover behavior (Secondary-only vs both-peer suspension on Type-1 fault).', 'Enable `graceful consistency-check` identically on both peers.');
    }

    const hasType = (t) => differences.some((d) => d.classification === t);
    let overallStatus = 'CONSISTENT';
    if (hasType('UNSUPPORTED')) overallStatus = 'UNSUPPORTED';
    else if (hasType('TYPE1_GLOBAL')) overallStatus = 'GLOBAL_SUSPEND_RISK';
    else if (hasType('TYPE1_INTERFACE') || hasType('TYPE1_VLAN')) overallStatus = 'PARTIAL_SUSPEND_RISK';
    else if (hasType('MISSING_CONFIG')) overallStatus = 'INCOMPLETE_CONFIG';
    else if (hasType('TYPE2_WARNING')) overallStatus = 'TYPE2_ONLY';

    return {
      valid: true,
      overallStatus,
      consistent: differences.length === 0,
      differenceCount: differences.length,
      differences,
      blastRadiusSummary: differences.length
        ? differences.map((d) => `[${d.classification}] ${d.field}: ${d.blastRadius}`)
        : ['All evaluated global, interface, VLAN, and Type-2 parameters match across both vPC peers.'],
      remediationSteps: differences.map((d) => `${d.field}: ${d.remediation}`),
      verificationCommands: [
        'show vpc consistency-parameters global',
        'show vpc consistency-parameters interface port-channel 10',
        'show vpc consistency-parameters vlans'
      ]
    };
  }

  // =========================================================================
  // 4. LACP & PORT-CHANNEL DIAGNOSTICS
  // =========================================================================
  const SWITCH_LACP_MODES = ['active', 'passive', 'on'];
  const PEER_LACP_MODES = ['active', 'passive', 'static', 'active-backup'];

  function hash5Tuple(flow, bucketCount) {
    const str = `${flow.srcIp || ''}|${flow.dstIp || ''}|${flow.srcPort || ''}|${flow.dstPort || ''}|${flow.proto || ''}`;
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h % bucketCount;
  }

  function diagnoseLacpBundle(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_LACP_INPUT');

    const switchMode = String(opts.switchMode ?? 'active').trim().toLowerCase();
    const peerMode = String(opts.peerMode ?? 'active').trim().toLowerCase();
    if (!SWITCH_LACP_MODES.includes(switchMode)) return invalidResult(`Invalid switchMode: ${switchMode}`);
    if (!PEER_LACP_MODES.includes(peerMode)) return invalidResult(`Invalid peerMode: ${peerMode}`);

    if (!Array.isArray(opts.members) || opts.members.length === 0) {
      return invalidResult('members must be a non-empty array of physical member ports.');
    }

    const vMinLinks = validateNum(opts.minLinks, 'minLinks', { min: 1, max: opts.members.length, integer: true, defaultVal: 1 });
    if (!vMinLinks.ok) return invalidResult(vMinLinks.error);
    const minLinks = vMinLinks.value;

    const warnings = [];
    let lacpNegotiationResult = 'NEGOTIATED';
    let negotiationOk = true;
    let modeFailureState = null;
    let serverBondingDiagnosis = 'Standard 802.3ad LACP peer matching.';

    if (peerMode === 'active-backup') {
      negotiationOk = false;
      lacpNegotiationResult = 'NO_LACP_ON_PEER_ACTIVE_BACKUP';
      modeFailureState = 'INDIVIDUAL_FALLBACK';
      serverBondingDiagnosis = 'Linux/ESXi active-backup (mode=1) does NOT send LACPDUs; configuring LACP on the switch causes suspended/individual `(I)` ports and asymmetric MAC moves. Use switch access/trunk ports WITHOUT port-channel, or reconfigure host to 802.3ad (mode=4).';
      warnings.push(serverBondingDiagnosis);
    } else if (switchMode === 'passive' && peerMode === 'passive') {
      negotiationOk = false;
      lacpNegotiationResult = 'PASSIVE_PASSIVE_DEADLOCK';
      modeFailureState = 'INDIVIDUAL_FALLBACK';
      serverBondingDiagnosis = 'Both switch and peer are LACP passive: neither initiates LACPDUs, leaving bundle unbundled / `(I)` individual fallback (or suspended when `lacp suspend-individual` is enabled).';
      warnings.push('LACP passive/passive deadlock detected. Set at least one side (preferably switch) to `mode active`.');
    } else if (switchMode === 'on' && peerMode === 'static') {
      negotiationOk = true;
      lacpNegotiationResult = 'STATIC_ON_NO_LACP';
      serverBondingDiagnosis = 'Static EtherChannel (`mode on`) paired with static peer: no LACP keepalive/miswire protection.';
      warnings.push('Static `mode on` lacks LACP PDU validation; silent miswiring or blackholing can occur on partial failure.');
    } else if ((switchMode === 'on' && peerMode !== 'static') || (switchMode !== 'on' && peerMode === 'static')) {
      negotiationOk = false;
      lacpNegotiationResult = 'MODE_MISMATCH_STATIC_VS_LACP';
      modeFailureState = 'MISMATCH_DOWN';
      serverBondingDiagnosis = `Incompatible bundling modes: switch=${switchMode} vs peer=${peerMode}. Static mode 'on' cannot bundle with dynamic LACP.`;
      warnings.push(serverBondingDiagnosis);
    } else {
      serverBondingDiagnosis = `Compatible 802.3ad LACP negotiation (${switchMode} <-> ${peerMode}).`;
    }

    const activeMembers = [];
    const suspendedMembers = [];

    for (let i = 0; i < opts.members.length; i++) {
      const m = opts.members[i];
      if (!m || typeof m !== 'object' || !String(m.id || '').trim()) {
        return invalidResult(`members[${i}] must have a valid id`);
      }
      const id = String(m.id).trim();
      const reasons = [];
      if (!m.up) reasons.push('LINK_DOWN');
      if (m.speedMatch === false) reasons.push('SPEED_MISMATCH');
      if (m.mtuMatch === false) reasons.push('MTU_MISMATCH');
      if (m.vlanMatch === false) reasons.push('VLAN_MISMATCH');
      if (!negotiationOk) reasons.push(lacpNegotiationResult);

      if (reasons.length === 0) {
        activeMembers.push({ id, state: 'BND_P' });
      } else {
        suspendedMembers.push({ id, state: modeFailureState === 'INDIVIDUAL_FALLBACK' && m.up ? 'INDIVIDUAL_OR_SUSP' : 'SUSPENDED', reasons });
      }
    }

    let bundleState = 'UP';
    if (!negotiationOk) {
      bundleState = modeFailureState;
    } else if (activeMembers.length < minLinks) {
      bundleState = 'SUSPENDED';
      warnings.push(`Active eligible members (${activeMembers.length}) < minLinks (${minLinks}); port-channel suspended.`);
      while (activeMembers.length) {
        const moved = activeMembers.shift();
        suspendedMembers.push({ id: moved.id, state: 'SUSPENDED_MIN_LINKS', reasons: ['MIN_LINKS_NOT_MET'] });
      }
    } else if (suspendedMembers.length > 0) {
      bundleState = 'DEGRADED';
      warnings.push(`${suspendedMembers.length} member(s) excluded from bundle; remaining ${activeMembers.length} active.`);
    }

    const flows = Array.isArray(opts.flows) ? opts.flows : [];
    const buckets = {};
    for (const am of activeMembers) buckets[am.id] = 0;
    const flowMappings = flows.map((fl, idx) => {
      if (!activeMembers.length) {
        return { flowIndex: idx, flow: fl, selectedMember: null, status: 'DROPPED_NO_ACTIVE_MEMBERS' };
      }
      const bIdx = hash5Tuple(fl || {}, activeMembers.length);
      const memberId = activeMembers[bIdx].id;
      buckets[memberId]++;
      return { flowIndex: idx, flow: fl, selectedMember: memberId, status: 'HASHED' };
    });

    const syntheticHashDistribution = {
      illustrativeNote: 'Illustrative synthetic 5-tuple modulo hash — NOT a live Cisco Nexus CloudScale/LSE ASIC XOR/CRC hash table.',
      activeBucketCount: activeMembers.length,
      buckets,
      flowMappings
    };

    return {
      valid: true,
      bundleState,
      switchMode,
      peerMode,
      minLinks,
      activeMembers,
      suspendedMembers,
      lacpNegotiationResult,
      serverBondingDiagnosis,
      syntheticHashDistribution,
      warnings,
      verificationCommands: [
        'show port-channel summary',
        'show lacp neighbor',
        'show port-channel load-balance',
        'show interface status'
      ]
    };
  }

  // =========================================================================
  // 5. OPTICAL POWER BUDGET CALCULATOR
  // =========================================================================
  const OPTICAL_PROFILES = {
    '10GBASE-SR': {
      profile: '10GBASE-SR',
      fiberType: 'OM3/OM4 MMF (850nm)',
      wavelengthNm: 850,
      maxReachKm: 0.3,
      txMinDbm: -7.3,
      txMaxDbm: -1.0,
      rxSensitivityDbm: -9.9,
      rxOverloadDbm: -1.0,
      attenuationDbPerKm: 3.5,
      notes: 'Short-reach multimode 10G SFP+ (approx. 300m on OM3, 400m on OM4).'
    },
    '10GBASE-LR': {
      profile: '10GBASE-LR',
      fiberType: 'OS2 SMF (1310nm)',
      wavelengthNm: 1310,
      maxReachKm: 10,
      txMinDbm: -8.2,
      txMaxDbm: 0.5,
      rxSensitivityDbm: -14.4,
      rxOverloadDbm: 0.5,
      attenuationDbPerKm: 0.4,
      notes: 'Long-reach single-mode 10G SFP+ up to 10 km.'
    },
    '25GBASE-SR': {
      profile: '25GBASE-SR',
      fiberType: 'OM3/OM4 MMF (850nm)',
      wavelengthNm: 850,
      maxReachKm: 0.1,
      txMinDbm: -8.4,
      txMaxDbm: 2.4,
      rxSensitivityDbm: -10.3,
      rxOverloadDbm: 2.4,
      attenuationDbPerKm: 3.5,
      notes: 'Short-reach multimode 25G SFP28 (70m OM3 / 100m OM4; FEC RS-528 required).'
    },
    '25GBASE-LR': {
      profile: '25GBASE-LR',
      fiberType: 'OS2 SMF (1310nm)',
      wavelengthNm: 1310,
      maxReachKm: 10,
      txMinDbm: -7.0,
      txMaxDbm: 2.0,
      rxSensitivityDbm: -13.3,
      rxOverloadDbm: 2.0,
      attenuationDbPerKm: 0.4,
      notes: 'Long-reach single-mode 25G SFP28 up to 10 km.'
    },
    '100GBASE-SR4': {
      profile: '100GBASE-SR4',
      fiberType: 'OM3/OM4 MPO-12 MMF (850nm, per-lane)',
      wavelengthNm: 850,
      maxReachKm: 0.1,
      txMinDbm: -8.4,
      txMaxDbm: 2.4,
      rxSensitivityDbm: -10.3,
      rxOverloadDbm: 2.4,
      attenuationDbPerKm: 3.5,
      notes: '4x25G parallel multimode QSFP28 (per-lane dBm budget).'
    },
    '100GBASE-LR4': {
      profile: '100GBASE-LR4',
      fiberType: 'OS2 SMF (1310nm WDM, per-lane)',
      wavelengthNm: 1310,
      maxReachKm: 10,
      txMinDbm: -4.3,
      txMaxDbm: 4.5,
      rxSensitivityDbm: -10.6,
      rxOverloadDbm: 4.5,
      attenuationDbPerKm: 0.4,
      notes: '4x25G LAN-WDM single-mode QSFP28 up to 10 km (per-lane dBm).'
    }
  };

  function calculateOpticalBudget(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_OPTICAL_INPUT');

    let prof = null;
    if (opts.profile !== undefined && opts.profile !== null && String(opts.profile).trim() !== '') {
      const key = String(opts.profile).trim().toUpperCase();
      prof = OPTICAL_PROFILES[key];
      if (!prof) {
        return invalidResult(`Unknown optical profile "${opts.profile}". Valid profiles: ${Object.keys(OPTICAL_PROFILES).join(', ')}`);
      }
    }

    const pick = (field, rule) => validateNum(opts[field] !== undefined ? opts[field] : prof?.[field], field, rule);

    const vTxMin = pick('txMinDbm', { min: -50, max: 30 });
    if (!vTxMin.ok) return invalidResult(vTxMin.error);
    const vTxMax = pick('txMaxDbm', { min: -50, max: 30 });
    if (!vTxMax.ok) return invalidResult(vTxMax.error);
    const vRxSens = pick('rxSensitivityDbm', { min: -50, max: 30 });
    if (!vRxSens.ok) return invalidResult(vRxSens.error);
    const vRxOver = pick('rxOverloadDbm', { min: -50, max: 30 });
    if (!vRxOver.ok) return invalidResult(vRxOver.error);
    const vDist = validateNum(opts.distanceKm, 'distanceKm', { min: 0, max: 500, defaultVal: prof ? Math.min(0.1, prof.maxReachKm) : undefined });
    if (!vDist.ok) return invalidResult(vDist.error);
    const vAtten = pick('attenuationDbPerKm', { min: 0, max: 50 });
    if (!vAtten.ok) return invalidResult(vAtten.error);
    const vConnCnt = validateNum(opts.connectorCount, 'connectorCount', { min: 0, max: 100, integer: true, defaultVal: 2 });
    if (!vConnCnt.ok) return invalidResult(vConnCnt.error);
    const vConnLoss = validateNum(opts.lossPerConnectorDb, 'lossPerConnectorDb', { min: 0, max: 10, defaultVal: 0.5 });
    if (!vConnLoss.ok) return invalidResult(vConnLoss.error);
    const vSpliceCnt = validateNum(opts.spliceCount, 'spliceCount', { min: 0, max: 100, integer: true, defaultVal: 0 });
    if (!vSpliceCnt.ok) return invalidResult(vSpliceCnt.error);
    const vSpliceLoss = validateNum(opts.lossPerSpliceDb, 'lossPerSpliceDb', { min: 0, max: 10, defaultVal: 0.1 });
    if (!vSpliceLoss.ok) return invalidResult(vSpliceLoss.error);
    const vMargin = validateNum(opts.engineeringMarginDb, 'engineeringMarginDb', { min: 0, max: 20, defaultVal: 1.5 });
    if (!vMargin.ok) return invalidResult(vMargin.error);

    const txMinDbm = vTxMin.value;
    const txMaxDbm = vTxMax.value;
    const rxSensitivityDbm = vRxSens.value;
    const rxOverloadDbm = vRxOver.value;

    if (txMinDbm > txMaxDbm) return invalidResult(`txMinDbm (${txMinDbm}) cannot exceed txMaxDbm (${txMaxDbm}).`);
    if (rxSensitivityDbm >= rxOverloadDbm) {
      return invalidResult(`rxSensitivityDbm (${rxSensitivityDbm}) must be strictly less than rxOverloadDbm (${rxOverloadDbm}).`);
    }

    const fiberLossDb = round3(vDist.value * vAtten.value);
    const connectorLossDb = round3(vConnCnt.value * vConnLoss.value);
    const spliceLossDb = round3(vSpliceCnt.value * vSpliceLoss.value);
    const totalPathAttenuationDb = round3(fiberLossDb + connectorLossDb + spliceLossDb);

    const expectedRxMinDbm = round3(txMinDbm - totalPathAttenuationDb);
    const expectedRxMaxDbm = round3(txMaxDbm - totalPathAttenuationDb);
    const sensitivityMarginDb = round3(expectedRxMinDbm - rxSensitivityDbm);
    const overloadMarginDb = round3(rxOverloadDbm - expectedRxMaxDbm);

    const overloadRisk = overloadMarginDb < 0 ? 'HIGH' : overloadMarginDb < 1.0 ? 'MODERATE' : 'LOW';

    let verdict = 'PASS';
    const warnings = [];
    if (overloadMarginDb < 0) {
      verdict = 'FAIL_OVERLOAD';
      warnings.push(`RX OVERLOAD: Expected max Rx (${expectedRxMaxDbm} dBm) exceeds rxOverloadDbm (${rxOverloadDbm} dBm) by ${round3(-overloadMarginDb)} dB. Insert inline optical attenuator.`);
    }
    if (sensitivityMarginDb < 0) {
      if (verdict === 'PASS') verdict = 'FAIL_ATTENUATION';
      warnings.push(`INSUFFICIENT SIGNAL: Expected min Rx (${expectedRxMinDbm} dBm) is below rxSensitivityDbm (${rxSensitivityDbm} dBm) by ${round3(-sensitivityMarginDb)} dB.`);
    } else if (verdict === 'PASS' && sensitivityMarginDb < vMargin.value) {
      verdict = 'WARN_LOW_MARGIN';
      warnings.push(`LOW MARGIN: sensitivityMarginDb (${sensitivityMarginDb} dB) is below engineeringMarginDb (${vMargin.value} dB).`);
    }
    if (prof && vDist.value > prof.maxReachKm) {
      warnings.push(`DISTANCE_NOTE: distanceKm (${vDist.value} km) exceeds typical ${prof.profile} nominal reach (${prof.maxReachKm} km); check modal dispersion/chromatic dispersion in addition to dB budget.`);
    }

    return {
      valid: true,
      profile: prof ? prof.profile : 'CUSTOM',
      inputs: {
        txMinDbm,
        txMaxDbm,
        rxSensitivityDbm,
        rxOverloadDbm,
        distanceKm: vDist.value,
        attenuationDbPerKm: vAtten.value,
        connectorCount: vConnCnt.value,
        lossPerConnectorDb: vConnLoss.value,
        spliceCount: vSpliceCnt.value,
        lossPerSpliceDb: vSpliceLoss.value,
        engineeringMarginDb: vMargin.value
      },
      fiberLossDb,
      connectorLossDb,
      spliceLossDb,
      totalPathAttenuationDb,
      expectedRxMinDbm,
      expectedRxMaxDbm,
      sensitivityMarginDb,
      overloadMarginDb,
      overloadRisk,
      verdict,
      warnings
    };
  }

  // =========================================================================
  // 6. OFFLINE NX-OS TROUBLESHOOTING CONSOLE
  // =========================================================================
  const NXOS_WHITELIST_COMMANDS = [
    'show vpc',
    'show vpc brief',
    'show vpc role',
    'show vpc consistency-parameters global',
    'show port-channel summary',
    'show lacp neighbor',
    'show interface status',
    'show interface counters errors',
    'show interface transceiver details',
    'show spanning-tree',
    'show mac address-table',
    'show ip route',
    'show hsrp brief',
    'show vrf',
    'show version',
    'show feature',
    'help'
  ];

  const DISRUPTIVE_CMD_PATTERNS = [
    /^conf(igure)?(\s+t(erminal)?)?\b/i,
    /^reload\b/i,
    /^(no\s+)?shut(down)?\b/i,
    /^clear\b/i,
    /^write\b/i,
    /^copy\b/i,
    /^erase\b/i,
    /^delete\b/i,
    /^debug\b/i,
    /^interface\b/i,
    /^vpc\b/i,
    /^router\b/i
  ];

  const NXOS_CONSOLE_INCIDENTS = [
    {
      id: 'inc-vpc-type1-vlan',
      title: 'Incident 1: App VLAN 120 Unreachable Across vPC Pair After Change',
      symptom: 'Simulated: New application subnet VLAN 120 drops packets on secondary leaf while VLAN 100 works normally.',
      devices: ['N9K-LEAF-01', 'N9K-LEAF-02'],
      keyCommands: ['show vpc', 'show spanning-tree', 'show interface status'],
      outputs: {
        'N9K-LEAF-01': {
          'show vpc': 'vPC domain id: 10\nPeer status: peer adjacency formed ok\nvPC keep-alive status: peer is alive\nPo10 up 100,120 (VLAN 120 configured locally)',
          'show vpc brief': 'vPC10 Po10 up success success 100,120',
          'show vpc role': 'vPC role: primary, operational primary',
          'show vpc consistency-parameters global': 'STP Mode: rapid-pvst (consistent) | LACP Sys-Pri: 32668 (consistent)',
          'show spanning-tree': 'VLAN0100 Root=N9K-LEAF-01 | VLAN0120 Po10 FWD (VLAN 120 active on Leaf-01)',
          'show port-channel summary': '10 Po10(SU) Eth LACP Eth1/1(P) Eth1/2(P)',
          'show interface status': 'Eth1/1 server-app connected trunk full 25G | Po10 connected trunk'
        },
        'N9K-LEAF-02': {
          'show vpc': 'vPC domain id: 10\nPeer status: peer adjacency formed ok\nvPC keep-alive status: peer is alive\nPo10 up (VLAN 120 suspended due to consistency check!)',
          'show vpc brief': 'vPC10 Po10 up success consistency-failed-vlans:120',
          'show vpc role': 'vPC role: secondary, operational secondary',
          'show vpc consistency-parameters global': 'STP Mode: rapid-pvst (consistent) | LACP Sys-Pri: 32668 (consistent)',
          'show spanning-tree': 'VLAN0100 Po10 FWD | VLAN0120 Po10 BKN* (VPC_VLAN_SUSPEND - VLAN 120 missing on trunk/DB)',
          'show port-channel summary': '10 Po10(SU) Eth LACP Eth1/1(P) Eth1/2(P)',
          'show interface status': 'Eth1/1 server-app connected trunk full 25G | Po10 connected trunk (VLAN 120 suspended)'
        }
      },
      evidenceTags: {
        'show vpc': 'vpc-vlan-120-suspended',
        'show vpc brief': 'vpc-vlan-120-consistency-fail',
        'show spanning-tree': 'stp-bkn-vpc-vlan-120'
      },
      rootCauses: [
        { id: 'rc-vlan-mismatch', label: 'Type-1 VLAN consistency mismatch: VLAN 120 missing/unallowed on N9K-LEAF-02 vPC Po10', correct: true },
        { id: 'rc-stp-mode', label: 'Global STP mode mismatch between Leaf-01 and Leaf-02', correct: false },
        { id: 'rc-optic-fail', label: 'Transceiver failure on Peer-Link', correct: false }
      ],
      fixes: [
        { id: 'fix-add-vlan', label: 'Create VLAN 120 and add it to Peer-Link + Po10 trunk allowed VLANs on N9K-LEAF-02', correct: true },
        { id: 'fix-reload', label: 'Reload N9K-LEAF-02 immediately', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-vpc-vlan', label: 'Verify `show vpc` and `show vpc consistency-parameters vlans` show VLAN 120 active on both peers', correct: true },
        { id: 'ver-skip', label: 'Ignore VLAN 120 status without checking consistency', correct: false }
      ]
    },
    {
      id: 'inc-lacp-passive-deadlock',
      title: 'Incident 2: Newly Cabled Compute Node Port-Channel Stuck Down / Individual',
      symptom: 'Simulated: Server Po20 fails to pass traffic after Linux host NIC team deployment.',
      devices: ['N9K-TOR-01', 'N9K-TOR-02'],
      keyCommands: ['show port-channel summary', 'show lacp neighbor', 'show interface status'],
      outputs: {
        'N9K-TOR-01': {
          'show port-channel summary': '20 Po20(SD) Eth LACP Eth1/15(I) (suspended/individual: no LACP PDUs received)',
          'show lacp neighbor': 'Eth1/15: No LACP neighbor entries (0 PDUs Rx, Tx=passive)',
          'show interface status': 'Eth1/15 srv-node-04 connected 25G (Po20 mode passive)',
          'show vpc': 'vPC20 Po20 down* (no active LACP members)',
          'show version': 'NX-OS 10.3(4a) N9K-C93180YC-FX3'
        },
        'N9K-TOR-02': {
          'show port-channel summary': '20 Po20(SD) Eth LACP Eth1/15(I)',
          'show lacp neighbor': 'Eth1/15: No LACP neighbor entries (Tx=passive)',
          'show interface status': 'Eth1/15 srv-node-04 connected 25G (Po20 mode passive)'
        }
      },
      evidenceTags: {
        'show port-channel summary': 'po20-individual-state',
        'show lacp neighbor': 'zero-lacp-pdu-rx-passive'
      },
      rootCauses: [
        { id: 'rc-passive-passive', label: 'LACP passive-passive deadlock (or host non-802.3ad mode) with zero LACPDUs exchanged', correct: true },
        { id: 'rc-mtu', label: 'Jumbo MTU mismatch on Peer-Link', correct: false }
      ],
      fixes: [
        { id: 'fix-lacp-active', label: 'Configure `channel-group 20 mode active` on ToR switches and confirm host bond mode=4 (802.3ad)', correct: true },
        { id: 'fix-force-on', label: 'Switch Po20 to `mode on` while leaving host in LACP', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-po-bnd', label: 'Verify `show port-channel summary` shows `Po20(SU)` and `Eth1/15(P)` with `show lacp neighbor` populated', correct: true },
        { id: 'ver-none', label: 'Check only physical link light', correct: false }
      ]
    },
    {
      id: 'inc-vpc-ka-split-brain',
      title: 'Incident 3: Dual-Active vPC Split-Brain After Mgmt Outage + Fiber Cut',
      symptom: 'Simulated: Intermittent duplicate gateway ARP and MAC flapping across DC core.',
      devices: ['N9K-CORE-A', 'N9K-CORE-B'],
      keyCommands: ['show vpc role', 'show vpc', 'show ip route', 'show vrf'],
      outputs: {
        'N9K-CORE-A': {
          'show vpc': 'Peer status: peer link is down | vPC keep-alive status: Peer is not reachable over keepalive',
          'show vpc role': 'vPC role: primary, operational primary (dual-active warning)',
          'show vrf': 'VRF VPC-KA: Up (mgmt0 down)',
          'show ip route': 'VRF VPC-KA: 0.0.0.0/0 missing; peer keepalive IP 10.255.0.2 unreachable'
        },
        'N9K-CORE-B': {
          'show vpc': 'Peer status: peer link is down | vPC keep-alive status: Peer is not reachable over keepalive',
          'show vpc role': 'vPC role: secondary, operational primary (ASSUMED PRIMARY ON KEEPALIVE+PEERLINK LOSS)',
          'show vrf': 'VRF VPC-KA: Up (mgmt0 down)',
          'show ip route': 'VRF VPC-KA: no route to 10.255.0.1'
        }
      },
      evidenceTags: {
        'show vpc role': 'dual-operational-primary',
        'show vpc': 'peerlink-and-keepalive-down',
        'show ip route': 'keepalive-route-missing'
      },
      rootCauses: [
        { id: 'rc-split-brain', label: 'Dual-Active Split-Brain: Peer-Keepalive died before Peer-Link cut, causing Core-B to promote to Primary', correct: true },
        { id: 'rc-hsrp-pri', label: 'HSRP priority tie', correct: false }
      ],
      fixes: [
        { id: 'fix-ka-then-pl', label: 'Restore Peer-Keepalive reachability first, then restore Peer-Link and confirm Secondary yields cleanly', correct: true },
        { id: 'fix-reload-both', label: 'Reload both Core-A and Core-B simultaneously', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-role', label: 'Verify `show vpc role` shows one operational primary and one operational secondary with keepalive alive', correct: true },
        { id: 'ver-skip2', label: 'Skip role check', correct: false }
      ]
    },
    {
      id: 'inc-optic-crc-rx',
      title: 'Incident 4: Leaf-Spine Uplink CRC Errors and Micro-Drops',
      symptom: 'Simulated: East-West storage replication sees TCP retransmits across Spine-01 uplink Eth1/49.',
      devices: ['N9K-LEAF-03', 'N9K-SPINE-01'],
      keyCommands: ['show interface counters errors', 'show interface transceiver details'],
      outputs: {
        'N9K-LEAF-03': {
          'show interface counters errors': 'Eth1/49: FCS-Err=48219 CRC=48219 Runt=0 Giant=0',
          'show interface transceiver details': 'Eth1/49 (25GBASE-SR): Tx Power=-2.1 dBm | Rx Power=-14.8 dBm (LOW ALARM! threshold -10.3 dBm)',
          'show interface status': 'Eth1/49 to-Spine-01 connected routed full 25G'
        },
        'N9K-SPINE-01': {
          'show interface counters errors': 'Eth1/3: FCS-Err=12 CRC=12',
          'show interface transceiver details': 'Eth1/3 (25GBASE-SR): Tx Power=-2.3 dBm | Rx Power=-4.1 dBm (OK)'
        }
      },
      evidenceTags: {
        'show interface counters errors': 'eth1-49-fcs-crc-spike',
        'show interface transceiver details': 'eth1-49-rx-power-low-alarm'
      },
      rootCauses: [
        { id: 'rc-dirty-fiber', label: 'Excessive optical attenuation / dirty fiber or failing optic on Leaf-03 Eth1/49 Rx (-14.8 dBm < -10.3 dBm)', correct: true },
        { id: 'rc-bgp-flap', label: 'BGP hold timer too low', correct: false }
      ],
      fixes: [
        { id: 'fix-drain-clean', label: 'Gracefully drain traffic off Eth1/49, clean/replace patch fiber and optic, verify DOM power before restoring', correct: true },
        { id: 'fix-clear-counters', label: 'Run clear counters and ignore DOM alarm', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-dom-crc', label: 'Verify Rx DOM returns within spec (> -8.8 dBm) and zero new CRC increments over 15 min', correct: true },
        { id: 'ver-ping', label: 'Send single ICMP ping only', correct: false }
      ]
    },
    {
      id: 'inc-type2-peer-gw',
      title: 'Incident 5: Asymmetric L3 Drops for NAS Traffic on vPC Pair',
      symptom: 'Simulated: 50% of NAS client flows time out when routed via vPC SVI while L2 traffic works.',
      devices: ['N9K-AGG-01', 'N9K-AGG-02'],
      keyCommands: ['show vpc consistency-parameters global', 'show hsrp brief', 'show mac address-table'],
      outputs: {
        'N9K-AGG-01': {
          'show vpc consistency-parameters global': 'Peer-gateway: enabled (LOCAL) vs disabled (PEER) -- Type-2 Warning!',
          'show hsrp brief': 'Vlan50 Grp 50 P 110 Active local 10.50.0.1 (vMAC 0000.0c9f.f032)',
          'show mac address-table': 'Vlan50 0050.56ab.1122 Po50 vPC',
          'show feature': 'vpc enabled | lacp enabled | hsrp enabled | interface-vlan enabled'
        },
        'N9K-AGG-02': {
          'show vpc consistency-parameters global': 'Peer-gateway: disabled (LOCAL) vs enabled (PEER) -- Type-2 Warning!',
          'show hsrp brief': 'Vlan50 Grp 50 100 Standby 10.50.0.1 (Active 10.50.0.2)',
          'show feature': 'vpc enabled | lacp enabled | hsrp enabled | interface-vlan enabled'
        }
      },
      evidenceTags: {
        'show vpc consistency-parameters global': 'type2-peer-gateway-mismatch',
        'show hsrp brief': 'hsrp-active-standby-svi50'
      },
      rootCauses: [
        { id: 'rc-peer-gw-missing', label: 'Type-2 mismatch: `peer-gateway` missing on N9K-AGG-02 causes peer-L3-MAC packets traversing Peer-Link/vPC to be dropped/blackholed', correct: true },
        { id: 'rc-vlan-missing', label: 'VLAN 50 deleted from AGG-01', correct: false }
      ],
      fixes: [
        { id: 'fix-enable-pgw', label: 'Enable `peer-gateway` under `vpc domain` on N9K-AGG-02 during change window', correct: true },
        { id: 'fix-shut-agg2', label: 'Shut down N9K-AGG-02 SVI VLAN 50 permanently', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-pgw', label: 'Verify `show vpc consistency-parameters global` shows `peer-gateway` enabled on both peers and zero flow drops', correct: true },
        { id: 'ver-no', label: 'Skip verification', correct: false }
      ]
    }
  ];

  function createNxosConsoleSession(incidentId) {
    const inc = NXOS_CONSOLE_INCIDENTS.find((i) => i.id === incidentId);
    if (!inc) return invalidResult(`Unknown NX-OS console incident: ${incidentId}`);
    return {
      valid: true,
      incidentId: inc.id,
      title: inc.title,
      symptom: inc.symptom,
      devices: [...inc.devices],
      activeDevice: inc.devices[0],
      history: [],
      discoveredEvidence: [],
      commandCount: 0,
      diagnosisSubmitted: false,
      rootCauseLeaked: false
    };
  }

  function resetNxosConsoleSession(session) {
    if (!session || !session.incidentId) return invalidResult('INVALID_SESSION');
    return createNxosConsoleSession(session.incidentId);
  }

  function runNxosConsoleCommand(session, rawCommand, deviceName) {
    if (!session || !session.incidentId) return invalidResult('INVALID_CONSOLE_SESSION');
    const inc = NXOS_CONSOLE_INCIDENTS.find((i) => i.id === session.incidentId);
    if (!inc) return invalidResult('UNKNOWN_CONSOLE_INCIDENT');

    const device = deviceName ? String(deviceName).trim() : session.activeDevice;
    if (!inc.devices.includes(device)) {
      return { ok: false, error: `UNKNOWN_DEVICE: ${device}. Available: ${inc.devices.join(', ')}` };
    }
    session.activeDevice = device;

    const cmd = String(rawCommand || '').trim().replace(/\s+/g, ' ');
    if (!cmd) return { ok: false, error: 'EMPTY_COMMAND' };

    for (const pat of DISRUPTIVE_CMD_PATTERNS) {
      if (pat.test(cmd)) {
        session.history.push({ device, command: cmd, status: 'BLOCKED_READ_ONLY' });
        return {
          ok: false,
          blocked: true,
          device,
          command: cmd,
          error: 'READ_ONLY_CONSOLE: Configuration and disruptive commands are disabled in this offline diagnostic console.'
        };
      }
    }

    const norm = cmd.toLowerCase();
    if (!NXOS_WHITELIST_COMMANDS.includes(norm)) {
      session.history.push({ device, command: cmd, status: 'UNSUPPORTED' });
      return {
        ok: false,
        device,
        command: cmd,
        error: 'UNSUPPORTED_COMMAND: Type "help" for supported read-only NX-OS show commands.'
      };
    }

    session.commandCount++;
    if (norm === 'help') {
      const output = `Simulated Read-Only NX-OS Commands:\n  ${NXOS_WHITELIST_COMMANDS.join('\n  ')}`;
      session.history.push({ device, command: norm, status: 'OK', output });
      return { ok: true, simulated: true, device, command: norm, output, discoveredEvidence: [...session.discoveredEvidence] };
    }

    const devOut = inc.outputs[device] || {};
    const output = devOut[norm]
      ? `Simulated (${device}): ${devOut[norm]}`
      : `Simulated (${device}): [${norm}] — Nominal / no fault signature observed on this command.`;

    const tag = inc.evidenceTags[norm];
    if (tag && !session.discoveredEvidence.includes(tag)) {
      session.discoveredEvidence.push(tag);
    }

    session.history.push({ device, command: norm, status: 'OK', output });
    return {
      ok: true,
      simulated: true,
      device,
      command: norm,
      output,
      discoveredEvidence: [...session.discoveredEvidence]
    };
  }

  function evaluateNxosConsoleDiagnosis(session, submission = {}) {
    if (!session || !session.incidentId) return invalidResult('INVALID_CONSOLE_SESSION');
    const inc = NXOS_CONSOLE_INCIDENTS.find((i) => i.id === session.incidentId);
    if (!inc) return invalidResult('UNKNOWN_CONSOLE_INCIDENT');

    const rcOk = inc.rootCauses.some((r) => r.id === submission.selectedRootCause && r.correct);
    const fixObj = inc.fixes.find((f) => f.id === submission.selectedFix);
    const fixOk = Boolean(fixObj?.correct);
    const disruptive = Boolean(fixObj?.disruptive);
    const verOk = inc.verifications.some((v) => v.id === submission.selectedVerification && v.correct);

    const totalEvidenceTags = Object.keys(inc.evidenceTags).length;
    const foundEvidence = session.discoveredEvidence.length;
    const accuracyScore = (rcOk ? 40 : 0) + (fixOk ? 25 : 0) + (verOk ? 15 : 0);
    const evidenceRatio = totalEvidenceTags > 0 ? foundEvidence / totalEvidenceTags : 1;
    const commandPenalty = Math.max(0, session.commandCount - 8) * 2;
    const efficiencyScore = Math.max(0, Math.round(evidenceRatio * 20) - commandPenalty);

    let totalScore = accuracyScore + efficiencyScore;
    if (disruptive) totalScore = Math.max(0, totalScore - 30);
    if (foundEvidence === 0) totalScore = Math.min(totalScore, 35);
    totalScore = Math.max(0, Math.min(100, totalScore));

    session.diagnosisSubmitted = true;
    const correctRc = inc.rootCauses.find((r) => r.correct);
    const grade = totalScore >= 85 ? 'PRINCIPAL_READY' : totalScore >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE';

    return {
      valid: true,
      incidentId: inc.id,
      totalScore,
      grade,
      accuracyScore,
      efficiencyScore,
      zeroEvidenceCapped: foundEvidence === 0,
      disruptivePenaltyApplied: disruptive,
      discoveredEvidenceCount: foundEvidence,
      totalEvidenceCommands: totalEvidenceTags,
      commandsExecuted: session.commandCount,
      rootCauseReveal: correctRc ? correctRc.label : '',
      feedback: foundEvidence === 0
        ? 'Score capped <=35: zero diagnostic evidence was collected before submitting diagnosis.'
        : (totalScore >= 85 ? 'Accurate evidence-driven NX-OS triage.' : 'Review missed diagnostic show commands or remediation safety.')
    };
  }

  // =========================================================================
  // 7. NX-OS MAINTENANCE READINESS PLANNER (FAIL-CLOSED GATES)
  // =========================================================================
  const NEXUS_MAINTENANCE_GATES = [
    { id: 'platformCompat', kind: 'MANDATORY', label: 'Hardware / Platform & EPLD Compatibility Matrix Verified' },
    { id: 'releaseCompat', kind: 'MANDATORY', label: 'Target NX-OS Release Caveats & Recommended Release Checked' },
    { id: 'upgradePath', kind: 'MANDATORY', label: 'Direct vs Multi-Hop Upgrade Path Validated' },
    { id: 'backupAvailable', kind: 'MANDATORY', label: 'Running/Startup Config & Checkpoint Backup Stored Off-Box' },
    { id: 'rollbackFeasible', kind: 'MANDATORY', label: 'Deterministic Rollback Procedure & Boot Variables Verified' },
    { id: 'imageChecksum', kind: 'MANDATORY', label: 'NX-OS Image SHA512/MD5 Checksum Verified on Bootflash' },
    { id: 'redundancyHealthy', kind: 'MANDATORY', label: 'Dual-Peer / Supervisor / Power & Fan Redundancy Healthy' },
    { id: 'vpcHealthy', kind: 'MANDATORY', label: 'vPC Peer-Link, Keepalive, & Consistency Parameters Healthy' },
    { id: 'routingHealthy', kind: 'MANDATORY', label: 'BGP / OSPF / HSRP / EVPN Control Plane Stable' },
    { id: 'interfacesHealthy', kind: 'MANDATORY', label: 'Zero Critical Port/Optic DOM/CRC Anomalies on Uplinks' },
    { id: 'businessApproval', kind: 'MANDATORY', label: 'Approved Change Ticket (CAB / Business Owner Sign-off)' },
    { id: 'maintenanceWindowOk', kind: 'MANDATORY', label: 'Maintenance Window Duration Sufficient for Peer-by-Peer + Rollback' },
    { id: 'postChangeCriteria', kind: 'MANDATORY', label: 'Objective Post-Change Verification Criteria Documented' },
    { id: 'issuEligibility', kind: 'CONDITIONAL', label: 'ISSU Non-Disruptive Upgrade Eligibility Verified (Mandatory when ISSU requested)' }
  ];

  const VALID_GATE_STATES = new Set(['PASS', 'FAIL', 'NOT_CHECKED', 'UNKNOWN', 'STALE', 'NOT_APPLICABLE']);

  function evaluateNexusMaintenanceReadiness(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_MAINTENANCE_INPUT');

    const issuRequested = Boolean(opts.issuRequested);
    const issuEligible = opts.issuEligible;
    const rawGates = opts.gates && typeof opts.gates === 'object' ? opts.gates : opts;

    const evaluated = NEXUS_MAINTENANCE_GATES.map((g) => {
      const raw = rawGates[g.id];
      let stateRaw = 'NOT_CHECKED';
      let applicability = g.id === 'issuEligibility' ? (issuRequested ? 'APPLICABLE' : 'NOT_APPLICABLE') : 'APPLICABLE';
      let justification = '';

      if (typeof raw === 'string') {
        stateRaw = raw.trim().toUpperCase();
      } else if (raw === true) {
        stateRaw = 'PASS';
      } else if (raw === false) {
        stateRaw = 'FAIL';
      } else if (raw && typeof raw === 'object') {
        stateRaw = String(raw.state ?? 'NOT_CHECKED').trim().toUpperCase();
        if (raw.applicability !== undefined) {
          applicability = String(raw.applicability).trim().toUpperCase();
        }
        justification = String(raw.justification || '').trim();
      }

      // Enforce issuRequested/issuEligible synchronization
      if (g.id === 'issuEligibility' && issuRequested) {
        applicability = 'APPLICABLE';
        if (issuEligible === false) stateRaw = 'FAIL';
        else if (issuEligible === undefined && raw === undefined) stateRaw = 'NOT_CHECKED';
        else if (issuEligible === true && raw === undefined) stateRaw = 'PASS';
      }

      const state = VALID_GATE_STATES.has(stateRaw) ? stateRaw : 'UNKNOWN';
      const validApp = ['APPLICABLE', 'NOT_APPLICABLE'].includes(applicability) ? applicability : 'UNKNOWN';
      return { ...g, state, applicability: validApp, justification };
    });

    const mandatory = evaluated.filter((g) => g.kind === 'MANDATORY');
    const mandatoryPassed = mandatory.filter((g) => g.state === 'PASS').length;
    const mandatoryFailed = mandatory.filter((g) => g.state === 'FAIL');
    const mandatoryInvalidExempt = mandatory.filter((g) => g.state === 'NOT_APPLICABLE' || g.applicability === 'NOT_APPLICABLE');
    const mandatoryMissing = mandatory.filter((g) => ['NOT_CHECKED', 'UNKNOWN'].includes(g.state));
    const mandatoryStale = mandatory.filter((g) => g.state === 'STALE');

    const condIssu = evaluated.find((g) => g.id === 'issuEligibility');
    const issuContradiction = !issuRequested && issuEligible === true && condIssu?.state === 'FAIL';
    const issuBlocked = issuRequested && (
      issuEligible === false ||
      condIssu?.state !== 'PASS'
    );

    let decision = 'GO_FOR_MAINTENANCE';
    const blockingReasons = [];

    if (mandatoryFailed.length) {
      decision = 'NO_GO';
      blockingReasons.push(`Failed mandatory gate(s): ${mandatoryFailed.map((g) => g.id).join(', ')}.`);
    }
    if (mandatoryInvalidExempt.length) {
      if (decision === 'GO_FOR_MAINTENANCE') decision = 'HOLD_INVALID_EXEMPTION';
      blockingReasons.push(`Mandatory gate(s) cannot be NOT_APPLICABLE: ${mandatoryInvalidExempt.map((g) => g.id).join(', ')}.`);
    }
    if (mandatoryStale.length) {
      if (decision === 'GO_FOR_MAINTENANCE') decision = 'HOLD_STALE_EVIDENCE';
      blockingReasons.push(`Stale evidence on mandatory gate(s): ${mandatoryStale.map((g) => g.id).join(', ')}.`);
    }
    if (mandatoryMissing.length || mandatoryPassed < mandatory.length) {
      if (decision === 'GO_FOR_MAINTENANCE') decision = 'HOLD_MISSING_EVIDENCE';
      if (mandatoryMissing.length) {
        blockingReasons.push(`Missing/unverified mandatory evidence (${mandatoryPassed}/${mandatory.length}): ${mandatoryMissing.map((g) => g.id).join(', ')}.`);
      }
    }
    if (issuBlocked) {
      if (decision === 'GO_FOR_MAINTENANCE') decision = 'HOLD_ISSU_INELIGIBLE';
      blockingReasons.push('ISSU requested, but ISSU eligibility is not verified PASS (never assume ISSU is supported without EPLD/release/vPC check; fall back to peer-by-peer disruptive reload).');
    }
    if (issuContradiction) {
      if (decision === 'GO_FOR_MAINTENANCE') decision = 'NO_GO';
      blockingReasons.push('Contradictory ISSU flags detected.');
    }

    return {
      valid: true,
      decision,
      goForMaintenance: decision === 'GO_FOR_MAINTENANCE',
      issuRequested,
      issuEligible: Boolean(issuEligible),
      mandatoryPassed,
      mandatoryTotal: mandatory.length,
      blockingReasons,
      gates: evaluated
    };
  }

  // =========================================================================
  // 8. SENIOR DATA CENTER INCIDENT CHALLENGE (6 TIMED INCIDENTS)
  // =========================================================================
  const NEXUS_CHALLENGES = [
    {
      id: 'dc-vpc-split-brain',
      title: '1. vPC Dual-Active Split-Brain After Mgmt + Peer-Link Cut',
      businessImpact: 'Production VMs experience intermittent L3 packet drops and duplicate ARP gateways.',
      symptom: 'Simulated: Both N9K-A and N9K-B report `operational primary` after dark-fiber maintenance.',
      hypotheses: [
        { id: 'ka-then-pl', label: 'Peer-Keepalive failed before Peer-Link, causing dual-active split-brain', correct: true },
        { id: 'ntp-drift', label: 'NTP clock skew between Leaf and Spine', correct: false }
      ],
      probes: [
        { id: 'show vpc role', label: 'show vpc role', valid: true, evidence: 'Simulated: Both peers show operational primary.' },
        { id: 'show vpc peer-keepalive', label: 'show vpc peer-keepalive', valid: true, evidence: 'Simulated: Peer-keepalive unreachable over mgmt0.' },
        { id: 'show vpc', label: 'show vpc', valid: true, evidence: 'Simulated: Peer-Link down, keepalive lost.' },
        { id: 'reload', label: 'reload both peers immediately (disruptive!)', invalid: true, evidence: 'Simulated: Causes full DC outage without isolating root cause.' }
      ],
      rootCauses: [
        { id: 'rc-ka-pl-order', label: 'Keepalive outage preceded Peer-Link cut, allowing Secondary to promote while Primary remained active', correct: true },
        { id: 'rc-hsrp-ver', label: 'HSRP v1 vs v2 mismatch', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-restore-ka-pl', label: 'Restore Peer-Keepalive first, then Peer-Link with delay-restore verification', correct: true },
        { id: 'fix-disable-vpc', label: 'Delete vpc domain on Core-B during business hours', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-roles-clean', label: 'Confirm `show vpc role` shows single operational primary + secondary and clean MAC tables', correct: true },
        { id: 'ver-none', label: 'Skip role check', correct: false }
      ]
    },
    {
      id: 'dc-vpc-type1-mtu',
      title: '2. vPC Port-Channel Suspended on Jumbo MTU Mismatch',
      businessImpact: 'VMware vSAN storage cluster loses half its uplinks immediately after port-channel edit.',
      symptom: 'Simulated: Po30 is up on Leaf-01 and suspended on Leaf-02.',
      hypotheses: [
        { id: 'mtu-type1', label: 'Interface-level Type-1 MTU mismatch suspended Po30 on Leaf-02', correct: true },
        { id: 'bgp-asn', label: 'eBGP ASN mismatch on Spine', correct: false }
      ],
      probes: [
        { id: 'show vpc consistency-parameters interface port-channel 30', label: 'show vpc consistency-parameters interface port-channel 30', valid: true, evidence: 'Simulated: MTU 9216 vs 1500 Type-1 mismatch.' },
        { id: 'show vpc', label: 'show vpc', valid: true, evidence: 'Simulated: Po30 suspended on Secondary; other vPCs remain UP.' },
        { id: 'clear mac address-table dynamic', label: 'clear mac address-table dynamic (unnecessary!)', invalid: true, evidence: 'Simulated: Floods unicast traffic without fixing MTU.' }
      ],
      rootCauses: [
        { id: 'rc-mtu-1500', label: 'Type-1 Interface mismatch (MTU 9216 on Leaf-01 vs 1500 on Leaf-02) suspended Po30', correct: true },
        { id: 'rc-global-stp', label: 'Global STP mode mismatch', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-mtu-9216', label: 'Set `mtu 9216` on Leaf-02 Po30 and member ports to match Leaf-01', correct: true },
        { id: 'fix-no-graceful', label: 'Disable graceful consistency-check globally', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-po30-up', label: 'Confirm `show vpc` shows Po30 active on both peers and end-to-end 9000B DF ping succeeds', correct: true },
        { id: 'ver-skip', label: 'Assume fixed without checking Po30 state', correct: false }
      ]
    },
    {
      id: 'dc-orphan-blackhole',
      title: '3. Single-Homed Firewall Orphan Port Blackhole on Peer-Link Down',
      businessImpact: 'Active/standby perimeter firewall attached only to Secondary loses North-South traffic.',
      symptom: 'Simulated: Peer-Link went down (Keepalive UP); vPC servers work, but Secondary orphan firewall is unreachable.',
      hypotheses: [
        { id: 'orphan-no-suspend', label: 'Secondary orphan port stayed UP without `vpc orphan-port suspend`', correct: true },
        { id: 'dhcp-snooping', label: 'DHCP snooping table full', correct: false }
      ],
      probes: [
        { id: 'show vpc', label: 'show vpc', valid: true, evidence: 'Simulated: Peer-Link DOWN, Keepalive ALIVE, vPCs suspended on Secondary.' },
        { id: 'show running-config interface eth1/10', label: 'show running-config interface eth1/10', valid: true, evidence: 'Simulated: `vpc orphan-port suspend` not configured.' },
        { id: 'shutdown peer-link', label: 'force shut primary uplinks (disruptive!)', invalid: true, evidence: 'Simulated: Breaks working Primary path.' }
      ],
      rootCauses: [
        { id: 'rc-orphan-suspend-missing', label: 'Missing `vpc orphan-port suspend` kept Secondary orphan link UP, blackholing traffic with no Peer-Link', correct: true },
        { id: 'rc-lacp-key', label: 'LACP admin key conflict', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-restore-pl-orphan', label: 'Restore Peer-Link first, then enable `vpc orphan-port suspend` on single-homed HA orphan ports', correct: true },
        { id: 'fix-shut-primary', label: 'Shut down Primary vPC ports', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-orphan', label: 'Verify `show vpc orphan-ports` and test controlled failover behavior', correct: true },
        { id: 'ver-skip', label: 'Skip failover check', correct: false }
      ]
    },
    {
      id: 'dc-lacp-bond-mismatch',
      title: '4. Bare-Metal Kubernetes Node Drops 50% Packets on vPC Bond',
      businessImpact: 'Ingress pod traffic intermittently resets when hitting node worker-07.',
      symptom: 'Simulated: Host configured as Linux `active-backup` (mode=1) connected to vPC `mode active` switch ports.',
      hypotheses: [
        { id: 'bond-mode-mismatch', label: 'Host bonding mode=1 does not speak LACP 802.3ad with Nexus vPC', correct: true },
        { id: 'ospf-mtu', label: 'OSPF area type mismatch', correct: false }
      ],
      probes: [
        { id: 'show port-channel summary', label: 'show port-channel summary', valid: true, evidence: 'Simulated: Po44 shows member ports suspended / `(I)` individual.' },
        { id: 'show lacp neighbor', label: 'show lacp neighbor', valid: true, evidence: 'Simulated: Zero LACP PDUs received from worker-07.' },
        { id: 'clear lacp counters', label: 'shut/no shut entire leaf (disruptive!)', invalid: true, evidence: 'Simulated: Drops all nodes on ToR.' }
      ],
      rootCauses: [
        { id: 'rc-mode1-vs-lacp', label: 'Host active-backup bond sends no LACPDUs to LACP active vPC port-channel', correct: true },
        { id: 'rc-vlan1', label: 'VLAN 1 pruning mismatch', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-mode4', label: 'Reconfigure Linux bond to 802.3ad (mode=4, lacp_rate=fast) matching Nexus LACP active', correct: true },
        { id: 'fix-on-no-check', label: 'Force static `mode on` with active-backup host', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-lacp-bnd', label: 'Confirm `show lacp neighbor` and `Po44(SU)` with `(P)` on both peers', correct: true },
        { id: 'ver-skip', label: 'Skip LACP neighbor check', correct: false }
      ]
    },
    {
      id: 'dc-optical-25g-budget',
      title: '5. 25GBASE-SR Link Flapping Across Two Rows (400m OM3 Run)',
      businessImpact: 'Spine-Leaf fabric experiences repeated link flaps and ECMP churn.',
      symptom: 'Simulated: 25GBASE-SR over 400m OM3 + 6 patch connectors exhibits -13.5 dBm Rx.',
      hypotheses: [
        { id: 'sr-reach-exceeded', label: '25GBASE-SR optical budget & OM3 modal reach (70m) exceeded', correct: true },
        { id: 'qos-wred', label: 'QoS WRED threshold too tight', correct: false }
      ],
      probes: [
        { id: 'show interface transceiver details', label: 'show interface transceiver details', valid: true, evidence: 'Simulated: Rx -13.5 dBm below -10.3 dBm sensitivity alarm.' },
        { id: 'show interface counters errors', label: 'show interface counters errors', valid: true, evidence: 'Simulated: Rapidly climbing FCS/CRC and FEC uncorrectable errors.' },
        { id: 'disable link-debounce', label: 'disable link debounce globally (disruptive!)', invalid: true, evidence: 'Simulated: Masks physical failure and causes blackholes.' }
      ],
      rootCauses: [
        { id: 'rc-25g-sr-budget', label: '25GBASE-SR deployed beyond 70m OM3 reach/budget (-13.5 dBm < -10.3 dBm sensitivity)', correct: true },
        { id: 'rc-vrf-leak', label: 'VRF route leaking loop', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-25g-lr-smf', label: 'Migrate span to OS2 single-mode fiber with 25GBASE-LR optics (or 25GBASE-CSR/AOC within spec)', correct: true },
        { id: 'fix-ignore-crc', label: 'Ignore DOM alarms and leave link in ECMP', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-dom-ok', label: 'Confirm Rx DOM margin > 3 dB above sensitivity and zero CRC/FEC errors', correct: true },
        { id: 'ver-skip', label: 'Skip DOM check', correct: false }
      ]
    },
    {
      id: 'dc-issu-unverified',
      title: '6. Aborted Mid-Day NX-OS ISSU Causes Unplanned Reload',
      businessImpact: 'Maintenance window exceeded after ISSU pre-check was skipped.',
      symptom: 'Simulated: `install all` warned of disruptive EPLD/feature incompatibility before operator forced upgrade.',
      hypotheses: [
        { id: 'issu-not-eligible', label: 'Target NX-OS/EPLD jump was NOT ISSU-eligible and lacked maintenance readiness gate', correct: true },
        { id: 'dns-timeout', label: 'Mgmt DNS timeout during boot', correct: false }
      ],
      probes: [
        { id: 'show install all impact', label: 'show install all impact', valid: true, evidence: 'Simulated: Impact table shows `Upgrade will be DISRUPTIVE`.' },
        { id: 'show vpc', label: 'show vpc', valid: true, evidence: 'Simulated: Check peer health and rollback checkpoint before proceeding.' },
        { id: 'install all force', label: 'force install all mid-day (disruptive!)', invalid: true, evidence: 'Simulated: Triggers unplanned reload during peak traffic.' }
      ],
      rootCauses: [
        { id: 'rc-issu-assumed', label: 'ISSU assumed available without running `show install all impact` and mandatory readiness gates', correct: true },
        { id: 'rc-syslog-full', label: 'Syslog buffer full', correct: false }
      ],
      recoveryPlans: [
        { id: 'fix-peer-window', label: 'Schedule approved maintenance window for peer-by-peer upgrade with verified backup/rollback & `show install all impact`', correct: true },
        { id: 'fix-upgrade-both', label: 'Upgrade both vPC peers simultaneously', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'ver-impact-vpc', label: 'Verify target release, vPC peer health, routing convergence, and rollback checkpoint', correct: true },
        { id: 'ver-skip', label: 'Skip post-upgrade checks', correct: false }
      ]
    }
  ];

  function interviewClock(limitSec, now = Date.now) {
    const start = now();
    const deadline = start + limitSec * 1000;
    return () => {
      const current = now();
      return {
        elapsed: Math.max(0, Math.floor((current - start) / 1000)),
        remaining: Math.max(0, Math.ceil((deadline - current) / 1000)),
        expired: current >= deadline
      };
    };
  }

  function scoreNexusChallenge(opts = {}) {
    if (!opts || typeof opts !== 'object') return invalidResult('INVALID_CHALLENGE_INPUT');
    const ch = NEXUS_CHALLENGES.find((c) => c.id === opts.challengeId);
    if (!ch) return invalidResult(`UNKNOWN_CHALLENGE: ${opts.challengeId}`);

    const modeRaw = String(opts.mode || 'CHALLENGE').trim().toUpperCase();
    const mode = ['LEARN', 'GUIDED', 'CHALLENGE', 'TIMED_INTERVIEW'].includes(modeRaw) ? modeRaw : 'CHALLENGE';

    const hintsUsed = Math.max(0, Number.isFinite(Number(opts.hintsUsed)) ? Math.floor(Number(opts.hintsUsed)) : 0);
    const timeLimitSec = Number.isFinite(Number(opts.timeLimitSec)) && Number(opts.timeLimitSec) > 0
      ? Math.floor(Number(opts.timeLimitSec))
      : 180;
    const elapsedSec = Math.max(0, Number.isFinite(Number(opts.elapsedSec)) ? Math.floor(Number(opts.elapsedSec)) : 0);
    const timedOut = (mode === 'TIMED_INTERVIEW' && elapsedSec >= timeLimitSec) || Boolean(opts.timedOut);

    const rawProbes = Array.isArray(opts.probesUsed)
      ? opts.probesUsed
      : (Array.isArray(opts.selectedProbes) ? opts.selectedProbes : []);
    const uniqueProbes = [...new Set(rawProbes.map((p) => String(p).trim().toLowerCase()).filter(Boolean))];
    const probeMap = new Map(ch.probes.map((p) => [p.id.toLowerCase(), p]));

    let hitValid = 0;
    let hitInvalid = 0;
    const ignoredUnknownProbes = [];
    for (const pid of uniqueProbes) {
      const def = probeMap.get(pid);
      if (!def) {
        ignoredUnknownProbes.push(pid);
        continue;
      }
      if (def.valid) hitValid++;
      else if (def.invalid) hitInvalid++;
    }

    const hypVal = opts.hypothesis ?? opts.selectedHypothesis;
    const rcVal = opts.rootCause ?? opts.selectedRootCause;
    const fixVal = opts.recoveryPlan ?? opts.selectedFix;
    const verVal = opts.verificationStep ?? opts.selectedVerification;

    const hypOk = ch.hypotheses.some((h) => h.id === hypVal && h.correct);
    const rcOk = ch.rootCauses.some((r) => r.id === rcVal && r.correct);
    const fixObj = ch.recoveryPlans.find((f) => f.id === fixVal);
    const fixOk = Boolean(fixObj?.correct);
    const verOk = ch.verifications.some((v) => v.id === verVal && v.correct);

    const disruptiveInputCount = Array.isArray(opts.disruptiveActions)
      ? opts.disruptiveActions.filter(Boolean).length
      : (opts.disruptiveActions ? 1 : 0);
    const disruptiveSelected = Boolean(fixObj?.disruptive) || disruptiveInputCount > 0;

    const totalValidProbes = ch.probes.filter((p) => p.valid).length;
    const zeroEvidence = hitValid === 0;
    const hypScore = hypOk ? 15 : 0;
    let probeScore = Math.min(25, Math.round((hitValid / Math.max(1, totalValidProbes)) * 25));
    if (hitInvalid > 0) probeScore = Math.max(0, probeScore - hitInvalid * 10);
    const rcScore = rcOk ? 25 : 0;
    const fixScore = fixOk ? 20 : 0;
    const verScore = verOk ? 15 : 0;

    const hintPenalty = mode === 'GUIDED' ? Math.min(15, hintsUsed * 5) : 0;
    const timeoutPenalty = timedOut ? 15 : 0;
    const disruptivePenalty = (fixObj?.disruptive ? 30 : 0) + (disruptiveInputCount * 20);

    let total = hypScore + probeScore + rcScore + fixScore + verScore;
    total = Math.max(0, total - hintPenalty - timeoutPenalty - disruptivePenalty);
    if (zeroEvidence) total = Math.min(total, 35);
    total = Math.max(0, Math.min(100, total));

    const grade = mode === 'LEARN'
      ? 'PRACTICE_ONLY'
      : (total >= 85 ? 'PRINCIPAL_READY' : total >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE');

    return {
      valid: true,
      challengeId: ch.id,
      mode,
      competitiveGrade: mode !== 'LEARN',
      hintsUsed,
      elapsedSec,
      timeLimitSec: mode === 'TIMED_INTERVIEW' ? timeLimitSec : null,
      timedOut,
      totalScore: total,
      grade,
      zeroEvidence,
      disruptiveActionsFlagged: disruptiveSelected,
      deduplicatedProbeCount: uniqueProbes.length,
      validProbeCount: hitValid,
      ignoredUnknownProbes,
      answerKey: mode === 'LEARN' ? {
        hypothesis: ch.hypotheses.find((h) => h.correct)?.id,
        rootCause: ch.rootCauses.find((r) => r.correct)?.id,
        recoveryPlan: ch.recoveryPlans.find((f) => f.correct)?.id,
        verificationStep: ch.verifications.find((v) => v.correct)?.id
      } : null,
      breakdown: {
        hypothesis: hypScore,
        probes: probeScore,
        rootCause: rcScore,
        recoveryPlan: fixScore,
        verification: verScore,
        hintPenalty: -hintPenalty,
        timeoutPenalty: -timeoutPenalty,
        disruptivePenalty: -disruptivePenalty,
        invalidProbePenalty: hitInvalid * -10
      }
    };
  }

  // =========================================================================
  // SVG vPC TOPOLOGY RENDERER (TOOL 2 UI)
  // =========================================================================
  function renderVpcTopologySvg(sim, L, safeEsc) {
    if (!sim || !sim.valid) return '';
    const inp = sim.inputs || {};
    const peerColor = (st) => (st === 'UP' ? '#10b981' : st === 'RELOADING' ? '#f59e0b' : '#ef4444');
    const pCol = sim.dualActiveRisk === 'ACTIVE_SPLIT_BRAIN' ? '#ef4444' : peerColor(inp.primaryState);
    const sCol = sim.dualActiveRisk === 'ACTIVE_SPLIT_BRAIN'
      ? '#ef4444'
      : (sim.secondaryRoleAfter === 'SECONDARY_VPC_SUSPENDED' || sim.secondaryRoleAfter === 'SECONDARY_REMAINS_SUSPENDED' || sim.secondaryRoleAfter === 'SECONDARY_TYPE1_SUSPENDED'
          ? '#f59e0b'
          : peerColor(inp.secondaryState));
    const plCol = inp.peerLinkState === 'UP'
      ? (inp.peerLinkMembersUp < inp.peerLinkMembersTotal ? '#f59e0b' : '#10b981')
      : '#ef4444';
    const kaCol = inp.keepaliveState === 'UP' ? '#38bdf8' : '#ef4444';
    const vpcCol = sim.trafficLossRisk === 'CRITICAL' ? '#ef4444' : (sim.trafficLossRisk === 'NONE' ? '#10b981' : '#f59e0b');
    const orpCol = String(sim.orphanPortResult).includes('BLACKHOLE') || String(sim.orphanPortResult).includes('DOWN') ? '#ef4444'
      : String(sim.orphanPortResult).includes('SUSPENDED') ? '#f59e0b' : '#10b981';

    return `<div style="margin:8px 0;padding:8px;border:1px solid rgba(148,163,184,.3);border-radius:8px;background:rgba(15,23,42,.45)">
      <div style="font-size:0.85em;font-weight:700;margin-bottom:4px">${safeEsc(L.topologyTitle)} — [${safeEsc(sim.status)}]</div>
      <svg viewBox="0 0 640 230" width="100%" style="max-width:640px;height:auto;display:block" role="img" aria-label="${safeEsc(L.topologyTitle)}">
        <!-- Peer-Keepalive -->
        <line x1="205" y1="36" x2="435" y2="36" stroke="${kaCol}" stroke-width="3" stroke-dasharray="6,4" />
        <text x="320" y="28" text-anchor="middle" fill="${kaCol}" font-size="11" font-weight="bold">${safeEsc(L.keepalive)}: ${safeEsc(inp.keepaliveState)}</text>
        <!-- Peer-Link -->
        <line x1="205" y1="74" x2="435" y2="74" stroke="${plCol}" stroke-width="6" />
        <text x="320" y="92" text-anchor="middle" fill="${plCol}" font-size="11" font-weight="bold">${safeEsc(L.peerLink)}: ${safeEsc(inp.peerLinkState)} (${inp.peerLinkMembersUp}/${inp.peerLinkMembersTotal})</text>
        <!-- Primary Peer -->
        <rect x="35" y="22" width="170" height="72" rx="8" fill="#1e293b" stroke="${pCol}" stroke-width="3" />
        <text x="120" y="44" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">${safeEsc(L.primaryPeer)} (${safeEsc(inp.primaryState)})</text>
        <text x="120" y="64" text-anchor="middle" fill="${pCol}" font-size="10">${safeEsc(sim.primaryRoleAfter)}</text>
        <!-- Secondary Peer -->
        <rect x="435" y="22" width="170" height="72" rx="8" fill="#1e293b" stroke="${sCol}" stroke-width="3" />
        <text x="520" y="44" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="bold">${safeEsc(L.secondaryPeer)} (${safeEsc(inp.secondaryState)})</text>
        <text x="520" y="64" text-anchor="middle" fill="${sCol}" font-size="10">${safeEsc(sim.secondaryRoleAfter)}</text>
        <!-- vPC Member Port-Channel -->
        <line x1="150" y1="94" x2="295" y2="165" stroke="${vpcCol}" stroke-width="4" />
        <line x1="490" y1="94" x2="345" y2="165" stroke="${vpcCol}" stroke-width="4" />
        <rect x="215" y="160" width="210" height="50" rx="8" fill="#0f172a" stroke="${vpcCol}" stroke-width="2.5" />
        <text x="320" y="181" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">${safeEsc(L.vpcMembers)} (${safeEsc(inp.vpcMembers)})</text>
        <text x="320" y="198" text-anchor="middle" fill="${vpcCol}" font-size="10">${safeEsc(sim.vpcPortResult)}</text>
        <!-- Orphan Ports -->
        ${inp.orphanPorts !== 'NONE' ? `<line x1="75" y1="94" x2="75" y2="165" stroke="${orpCol}" stroke-width="3" stroke-dasharray="4,3" />
        <line x1="565" y1="94" x2="565" y2="165" stroke="${orpCol}" stroke-width="3" stroke-dasharray="4,3" />
        <rect x="16" y="165" width="170" height="40" rx="6" fill="#0f172a" stroke="${orpCol}" stroke-width="2" />
        <text x="101" y="182" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="bold">${safeEsc(L.orphanPorts)}: ${safeEsc(inp.orphanPorts)}</text>
        <text x="101" y="196" text-anchor="middle" fill="${orpCol}" font-size="9">${safeEsc(sim.orphanPortResult)}</text>` : ''}
      </svg>
    </div>`;
  }

  // =========================================================================
  // INTERACTIVE BROWSER UI RENDERER (#/academy/nexus)
  // =========================================================================
  function renderNexusTools(work, state, esc) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;
    const L = UI_STRINGS[lang] || UI_STRINGS.en;

    work.innerHTML = `<div id="nexus-tools-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(L.title)}</h2>
        <p><small>${safeEsc(note)}</small></p>
        <div id="nx-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
          ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<button type="button" class="nx-tab" data-tab="${n}">${safeEsc(L['tab' + n])}</button>`).join('')}
        </div>
      </article>
      <article id="nx-panel"></article>
    </div>`;

    const panel = work.querySelector('#nx-panel');
    const jsonDetails = (obj) => `<details style="margin-top:8px"><summary>${safeEsc(L.raw)}</summary><pre style="white-space:pre-wrap;overflow:auto;max-height:260px;padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(JSON.stringify(obj, null, 2))}</pre></details>`;

    let activeTimer = null;
    let removeWakeListener = () => {};
    const stopTimer = () => {
      removeWakeListener();
      removeWakeListener = () => {};
      if (activeTimer !== null) {
        clearInterval(activeTimer);
        activeTimer = null;
      }
    };
    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('hashchange', stopTimer, { once: true });
    }

    const drawTab = (tab) => {
      stopTimer();
      work.querySelectorAll('.nx-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.tab) === tab));

      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Racks <input id="nx-racks" type="number" value="8" style="width:65px"></label>
            <label>Sw/Rack <input id="nx-swr" type="number" value="2" style="width:55px"></label>
            <label>Srv/Rack <input id="nx-srvr" type="number" value="20" style="width:65px"></label>
            <label>Srv Gbps <input id="nx-srvs" type="number" value="25" style="width:65px"></label>
            <label>Uplinks/Sw <input id="nx-ups" type="number" value="4" style="width:55px"></label>
            <label>Uplink Gbps <input id="nx-upsp" type="number" value="100" style="width:65px"></label>
            <label>Headroom % <input id="nx-hd" type="number" value="30" style="width:60px"></label>
            <label>Growth % <input id="nx-gr" type="number" value="20" style="width:60px"></label>
            <label>Failure <select id="nx-fm">${DC_FAILURE_MODES.map((m) => `<option value="${m}">${m}</option>`).join('')}</select></label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div><div id="nx-out"></div>`;
        const run = () => {
          const r = designDcCapacity({
            racks: panel.querySelector('#nx-racks').value,
            switchesPerRack: panel.querySelector('#nx-swr').value,
            serversPerRack: panel.querySelector('#nx-srvr').value,
            serverSpeedGbps: panel.querySelector('#nx-srvs').value,
            uplinksPerSwitch: panel.querySelector('#nx-ups').value,
            uplinkSpeedGbps: panel.querySelector('#nx-upsp').value,
            headroomPct: panel.querySelector('#nx-hd').value,
            growthPct: panel.querySelector('#nx-gr').value,
            failureMode: panel.querySelector('#nx-fm').value
          });
          if (!r.valid) { panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171"><b>${safeEsc(L.errorLbl)}:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#nx-out').innerHTML = `<p><strong>Access:</strong> ${r.totalAccessGbps} Gbps · <strong>Uplink:</strong> ${r.totalUplinkGbps} Gbps · <strong>Oversubscription:</strong> ${r.oversubscriptionLabel} · <strong>Remaining:</strong> ${r.remainingUplinkGbps} Gbps · <strong>Shortfall:</strong> ${r.capacityShortfall} Gbps</p><ul>${r.recommendations.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-go').onclick = run;
        run();
      } else if (tab === 2) {
        panel.innerHTML = `<h3>${safeEsc(L.tab2)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Scenario <select id="nx-vpc-sc">${VPC_FAILURE_SCENARIOS.map((s) => `<option value="${s.id}">${safeEsc(s.name)}</option>`).join('')}</select></label>
            <label>Primary <select id="nx-vpc-p">${PEER_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>Secondary <select id="nx-vpc-s">${PEER_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>Peer-Link <select id="nx-vpc-pl">${LINK_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>PL Up <input id="nx-vpc-plu" type="number" value="2" style="width:50px"></label>
            <label>PL Total <input id="nx-vpc-plt" type="number" value="2" style="width:50px"></label>
            <label>Keepalive <select id="nx-vpc-ka">${LINK_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>Failure Order <select id="nx-vpc-fo">${FAILURE_ORDERS.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>Consistency <select id="nx-vpc-co">${CONSISTENCY_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label>Orphans <select id="nx-vpc-or">${ORPHAN_STATES.map((x) => `<option>${x}</option>`).join('')}</select></label>
            <label><input id="nx-vpc-ors" type="checkbox" checked> Orphan Suspend</label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div><div id="nx-out"></div>`;
        const applyScenario = (sc) => {
          const p = sc.params;
          panel.querySelector('#nx-vpc-p').value = p.primaryState;
          panel.querySelector('#nx-vpc-s').value = p.secondaryState;
          panel.querySelector('#nx-vpc-pl').value = p.peerLinkState;
          panel.querySelector('#nx-vpc-plu').value = String(p.peerLinkMembersUp);
          panel.querySelector('#nx-vpc-plt').value = String(p.peerLinkMembersTotal);
          panel.querySelector('#nx-vpc-ka').value = p.keepaliveState;
          panel.querySelector('#nx-vpc-fo').value = p.failureOrder;
          panel.querySelector('#nx-vpc-co').value = p.consistencyState;
          panel.querySelector('#nx-vpc-or').value = p.orphanPorts;
          panel.querySelector('#nx-vpc-ors').checked = Boolean(p.orphanSuspendEnabled);
        };
        const run = () => {
          const r = simulateVpcFailure({
            primaryState: panel.querySelector('#nx-vpc-p').value,
            secondaryState: panel.querySelector('#nx-vpc-s').value,
            peerLinkState: panel.querySelector('#nx-vpc-pl').value,
            peerLinkMembersUp: panel.querySelector('#nx-vpc-plu').value,
            peerLinkMembersTotal: panel.querySelector('#nx-vpc-plt').value,
            keepaliveState: panel.querySelector('#nx-vpc-ka').value,
            failureOrder: panel.querySelector('#nx-vpc-fo').value,
            consistencyState: panel.querySelector('#nx-vpc-co').value,
            orphanPorts: panel.querySelector('#nx-vpc-or').value,
            orphanSuspendEnabled: panel.querySelector('#nx-vpc-ors').checked
          });
          if (!r.valid) { panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171"><b>${safeEsc(L.errorLbl)}:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#nx-out').innerHTML = `${renderVpcTopologySvg(r, L, safeEsc)}<p><strong>Status:</strong> ${safeEsc(r.status)} · <strong>Risk:</strong> ${safeEsc(r.trafficLossRisk)} · <strong>Dual-Active:</strong> ${safeEsc(r.dualActiveRisk)}</p><p>${safeEsc(r.forwardingDecision)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-vpc-sc').onchange = () => {
          const sc = VPC_FAILURE_SCENARIOS.find((s) => s.id === panel.querySelector('#nx-vpc-sc').value);
          if (sc) applyScenario(sc);
          run();
        };
        panel.querySelector('#nx-go').onclick = run;
        run();
      } else if (tab === 3) {
        panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Peer B MTU <input id="nx-con-mtu" type="number" value="1500" style="width:70px"></label>
            <label>Peer B STP <select id="nx-con-stp"><option>rapid-pvst</option><option>mst</option></select></label>
            <label>Peer B VLANs <input id="nx-con-vl" value="10,20,30" style="width:110px"></label>
            <label><input id="nx-con-pg" type="checkbox"> Peer B peer-gateway</label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div><div id="nx-out"></div>`;
        const run = () => {
          const r = analyzeVpcConsistency(
            { domainId: 10, stpMode: 'rapid-pvst', stpPriority: 8192, lacpSystemPriority: 32668, vlans: '10,20,30', trunkAllowedVlans: '10,20,30', nativeVlan: 1, mtu: 9216, portChannelMode: 'active', speedMbps: 25000, peerGateway: true, peerSwitch: true, gracefulConsistencyCheck: true, platform: 'N9K-C93180YC-FX3' },
            { domainId: 10, stpMode: panel.querySelector('#nx-con-stp').value, stpPriority: 8192, lacpSystemPriority: 32668, vlans: panel.querySelector('#nx-con-vl').value, trunkAllowedVlans: panel.querySelector('#nx-con-vl').value, nativeVlan: 1, mtu: panel.querySelector('#nx-con-mtu').value, portChannelMode: 'active', speedMbps: 25000, peerGateway: panel.querySelector('#nx-con-pg').checked, peerSwitch: true, gracefulConsistencyCheck: true, platform: 'N9K-C93180YC-FX3' }
          );
          if (!r.valid) { panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171"><b>${safeEsc(L.errorLbl)}:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#nx-out').innerHTML = `<p><strong>Status:</strong> ${safeEsc(r.overallStatus)} · <strong>Differences:</strong> ${r.differenceCount}</p><ul>${r.blastRadiusSummary.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-go').onclick = run;
        run();
      } else if (tab === 4) {
        panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Switch <select id="nx-lacp-sw">${SWITCH_LACP_MODES.map((m) => `<option>${m}</option>`).join('')}</select></label>
            <label>Peer <select id="nx-lacp-pr">${PEER_LACP_MODES.map((m) => `<option>${m}</option>`).join('')}</select></label>
            <label>Min-Links <input id="nx-lacp-ml" type="number" value="1" min="1" max="2" style="width:55px"></label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div><div id="nx-out"></div>`;
        const run = () => {
          const r = diagnoseLacpBundle({
            switchMode: panel.querySelector('#nx-lacp-sw').value,
            peerMode: panel.querySelector('#nx-lacp-pr').value,
            minLinks: panel.querySelector('#nx-lacp-ml').value,
            members: [
              { id: 'Eth1/1', up: true, speedMatch: true, mtuMatch: true, vlanMatch: true },
              { id: 'Eth1/2', up: true, speedMatch: true, mtuMatch: true, vlanMatch: true }
            ],
            flows: [
              { srcIp: '10.1.1.10', dstIp: '10.2.2.20', srcPort: 44321, dstPort: 443, proto: 'TCP' },
              { srcIp: '10.1.1.11', dstIp: '10.2.2.21', srcPort: 44322, dstPort: 443, proto: 'TCP' }
            ]
          });
          if (!r.valid) { panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171"><b>${safeEsc(L.errorLbl)}:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#nx-out').innerHTML = `<p><strong>Bundle:</strong> ${safeEsc(r.bundleState)} · <strong>Active:</strong> ${r.activeMembers.length} · <strong>Suspended:</strong> ${r.suspendedMembers.length}</p><p>${safeEsc(r.serverBondingDiagnosis)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-go').onclick = run;
        run();
      } else if (tab === 5) {
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Optic <select id="nx-opt-pr">${Object.keys(OPTICAL_PROFILES).map((k) => `<option value="${k}">${k}</option>`).join('')}</select></label>
            <label>Distance (km) <input id="nx-opt-d" type="number" step="0.05" value="0.1" style="width:75px"></label>
            <label>Connectors <input id="nx-opt-c" type="number" value="2" style="width:55px"></label>
            <label>Splices <input id="nx-opt-s" type="number" value="0" style="width:55px"></label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div><div id="nx-out"></div>`;
        const run = () => {
          const r = calculateOpticalBudget({
            profile: panel.querySelector('#nx-opt-pr').value,
            distanceKm: panel.querySelector('#nx-opt-d').value,
            connectorCount: panel.querySelector('#nx-opt-c').value,
            spliceCount: panel.querySelector('#nx-opt-s').value
          });
          if (!r.valid) { panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171"><b>${safeEsc(L.errorLbl)}:</b> ${safeEsc(r.error)}</p>`; return; }
          panel.querySelector('#nx-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Attenuation:</strong> ${r.totalPathAttenuationDb} dB · <strong>Rx Min/Max:</strong> ${r.expectedRxMinDbm} / ${r.expectedRxMaxDbm} dBm · <strong>Sens Margin:</strong> ${r.sensitivityMarginDb} dB</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-go').onclick = run;
        run();
      } else if (tab === 6) {
        let session = createNxosConsoleSession(NXOS_CONSOLE_INCIDENTS[0].id);
        const drawConsole = () => {
          const inc = NXOS_CONSOLE_INCIDENTS.find((i) => i.id === session.incidentId);
          panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="nx-con-inc">${NXOS_CONSOLE_INCIDENTS.map((i) => `<option value="${i.id}" ${i.id === session.incidentId ? 'selected' : ''}>${safeEsc(i.title)}</option>`).join('')}</select>
              <label>${safeEsc(L.consoleDevice)} <select id="nx-con-dev">${session.devices.map((d) => `<option value="${d}" ${d === session.activeDevice ? 'selected' : ''}>${safeEsc(d)}</option>`).join('')}</select></label>
              <button type="button" id="nx-con-reset">${safeEsc(L.reset)}</button>
            </div>
            <p><em>${safeEsc(session.symptom)}</em></p>
            <div style="display:flex;gap:8px;margin-bottom:8px">
              <input id="nx-con-cmd" value="show vpc" placeholder="${safeEsc(L.consoleCmd)}" style="flex:1;min-width:220px">
              <button type="button" id="nx-con-exec">${safeEsc(L.execute)}</button>
            </div>
            <div id="nx-con-log" style="max-height:180px;overflow:auto;padding:8px;border-radius:6px;background:rgba(0,0,0,.22);font-family:monospace;font-size:0.85em"></div>
            <p><strong>${safeEsc(L.consoleEvidence)}:</strong> <span id="nx-con-ev"></span></p>
            <div style="display:grid;gap:6px;margin-top:8px">
              <select id="nx-con-rc">${inc.rootCauses.map((r) => `<option value="${r.id}">${safeEsc(r.label)}</option>`).join('')}</select>
              <select id="nx-con-fx">${inc.fixes.map((f) => `<option value="${f.id}">${safeEsc(f.label)}</option>`).join('')}</select>
              <select id="nx-con-vr">${inc.verifications.map((v) => `<option value="${v.id}">${safeEsc(v.label)}</option>`).join('')}</select>
              <button type="button" id="nx-con-sub">${safeEsc(L.consoleSubmitDiag)}</button>
            </div>
            <div id="nx-out" style="margin-top:8px"></div>`;
          const refreshLog = () => {
            panel.querySelector('#nx-con-log').innerHTML = session.history.map((h) => `<div><b>${safeEsc(h.device)}# ${safeEsc(h.command)}</b><pre style="margin:2px 0 6px">${safeEsc(h.output || h.status)}</pre></div>`).join('') || '<div>Type "help" or a read-only NX-OS show command.</div>';
            panel.querySelector('#nx-con-ev').textContent = session.discoveredEvidence.join(', ') || 'none';
          };
          panel.querySelector('#nx-con-exec').onclick = () => {
            const res = runNxosConsoleCommand(session, panel.querySelector('#nx-con-cmd').value, panel.querySelector('#nx-con-dev').value);
            if (!res.ok) {
              panel.querySelector('#nx-out').innerHTML = `<p style="color:#f87171">${safeEsc(res.error)}</p>`;
            } else {
              panel.querySelector('#nx-out').innerHTML = '';
            }
            refreshLog();
          };
          panel.querySelector('#nx-con-sub').onclick = () => {
            const ev = evaluateNxosConsoleDiagnosis(session, {
              selectedRootCause: panel.querySelector('#nx-con-rc').value,
              selectedFix: panel.querySelector('#nx-con-fx').value,
              selectedVerification: panel.querySelector('#nx-con-vr').value
            });
            panel.querySelector('#nx-out').innerHTML = `<p><strong>${safeEsc(L.scoreLbl)}:</strong> ${ev.totalScore}/100 (${safeEsc(ev.grade)}) · <strong>Root Cause:</strong> ${safeEsc(ev.rootCauseReveal)}</p>${jsonDetails(ev)}`;
          };
          panel.querySelector('#nx-con-inc').onchange = () => { session = createNxosConsoleSession(panel.querySelector('#nx-con-inc').value); drawConsole(); };
          panel.querySelector('#nx-con-reset').onclick = () => { session = resetNxosConsoleSession(session); drawConsole(); };
          refreshLog();
        };
        drawConsole();
      } else if (tab === 7) {
        panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label><input id="nx-m-issu" type="checkbox"> ISSU Requested</label>
            <label><input id="nx-m-issu-ok" type="checkbox"> ISSU Eligible</label>
            <button type="button" id="nx-go">${safeEsc(L.run)}</button>
          </div>
          <div style="display:grid;gap:4px;margin-bottom:8px">${NEXUS_MAINTENANCE_GATES.map((g) => `<label style="display:flex;justify-content:space-between;gap:8px;font-size:0.85em"><span>[${g.kind}] ${safeEsc(g.label)}</span><select class="nx-gate-sel" data-gid="${g.id}"><option value="NOT_CHECKED">NOT_CHECKED</option><option value="PASS">PASS</option><option value="FAIL">FAIL</option><option value="STALE">STALE</option><option value="UNKNOWN">UNKNOWN</option><option value="NOT_APPLICABLE">NOT_APPLICABLE</option></select></label>`).join('')}</div>
          <div id="nx-out"></div>`;
        const run = () => {
          const gates = {};
          panel.querySelectorAll('.nx-gate-sel').forEach((s) => { gates[s.dataset.gid] = s.value; });
          const r = evaluateNexusMaintenanceReadiness({
            issuRequested: panel.querySelector('#nx-m-issu').checked,
            issuEligible: panel.querySelector('#nx-m-issu-ok').checked,
            gates
          });
          panel.querySelector('#nx-out').innerHTML = `<p><strong>${safeEsc(L.decisionLbl)}:</strong> ${safeEsc(r.decision)} · <strong>${safeEsc(L.mandatoryLbl)}:</strong> ${r.mandatoryPassed}/${r.mandatoryTotal}</p><ul>${r.blockingReasons.map((x) => `<li>${safeEsc(x)}</li>`).join('')}</ul>${jsonDetails(r)}`;
        };
        panel.querySelector('#nx-go').onclick = run;
        panel.querySelectorAll('.nx-gate-sel').forEach((s) => { s.onchange = run; });
        panel.querySelector('#nx-m-issu').onchange = run;
        panel.querySelector('#nx-m-issu-ok').onchange = run;
        run();
      } else {
        let activeCh = NEXUS_CHALLENGES[0];
        let activeMode = 'CHALLENGE';
        let selectedLimitSec = 180;
        let hintsUsed = 0;
        let submitted = false;
        let attemptSeq = 0;
        const drawCh = () => {
          stopTimer();
          hintsUsed = 0;
          submitted = false;
          const attemptId = `${activeCh.id}-${activeMode}-${++attemptSeq}-${Date.now()}`;
          panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="nx-ch-sel">${NEXUS_CHALLENGES.map((c) => `<option value="${c.id}" ${c.id === activeCh.id ? 'selected' : ''}>${safeEsc(c.title)}</option>`).join('')}</select>
              <select id="nx-ch-mode">
                <option value="CHALLENGE" ${activeMode === 'CHALLENGE' ? 'selected' : ''}>${safeEsc(L.modeChallenge)}</option>
                <option value="GUIDED" ${activeMode === 'GUIDED' ? 'selected' : ''}>${safeEsc(L.modeGuided)}</option>
                <option value="LEARN" ${activeMode === 'LEARN' ? 'selected' : ''}>${safeEsc(L.modeLearn)}</option>
                <option value="TIMED_INTERVIEW" ${activeMode === 'TIMED_INTERVIEW' ? 'selected' : ''}>${safeEsc(L.modeTimed)}</option>
              </select>
              ${activeMode === 'TIMED_INTERVIEW' ? `<select id="nx-ch-limit"><option value="180" ${selectedLimitSec === 180 ? 'selected' : ''}>3 ${safeEsc(L.minLbl)}</option><option value="300" ${selectedLimitSec === 300 ? 'selected' : ''}>5 ${safeEsc(L.minLbl)}</option><option value="600" ${selectedLimitSec === 600 ? 'selected' : ''}>10 ${safeEsc(L.minLbl)}</option></select>` : ''}
              ${activeMode === 'GUIDED' ? `<button type="button" id="nx-ch-hint">${safeEsc(L.hintBtn)}</button>` : ''}
              <button type="button" id="nx-ch-reset">${safeEsc(L.retryBtn)}</button>
              <span id="nx-ch-timer" style="align-self:center;font-weight:700"></span>
            </div>
            <p><strong>${safeEsc(L.incidentLbl)}:</strong> ${safeEsc(activeCh.businessImpact)} <em>${safeEsc(activeCh.symptom)}</em></p>
            <div id="nx-ch-hint-box" style="margin-bottom:6px;font-size:0.88em"></div>
            <div id="nx-ch-form" style="display:grid;gap:8px;font-size:0.9em">
              <div><b>${safeEsc(L.hypLbl)}:</b><br>${activeCh.hypotheses.map((h) => `<label><input type="radio" name="nx-hyp" value="${h.id}"> ${safeEsc(h.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.probesLbl)}:</b><br>${activeCh.probes.map((p) => `<label><input type="checkbox" class="nx-ch-probe" value="${safeEsc(p.id)}"> ${safeEsc(p.label)}${activeMode === 'LEARN' ? ` <small>— ${safeEsc(p.evidence)}</small>` : ''}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.rcLbl)}:</b><br>${activeCh.rootCauses.map((r) => `<label><input type="radio" name="nx-rc" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.fixLbl)}:</b><br>${activeCh.recoveryPlans.map((f) => `<label><input type="radio" name="nx-fix" value="${f.id}"> ${safeEsc(f.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.verLbl)}:</b><br>${activeCh.verifications.map((v) => `<label><input type="radio" name="nx-ver" value="${v.id}"> ${safeEsc(v.label)}</label><br>`).join('')}</div>
            </div>
            <button type="button" id="nx-ch-submit" style="margin-top:8px">${safeEsc(L.submitBtn)}</button>
            <div id="nx-out" style="margin-top:8px"></div>`;
          const lockForm = () => {
            panel.querySelectorAll('#nx-ch-form input, #nx-ch-submit, #nx-ch-hint').forEach((el) => { el.disabled = true; });
          };
          const clock = interviewClock(selectedLimitSec);
          const submit = () => {
            if (submitted) return;
            submitted = true;
            stopTimer();
            lockForm();
            const probesUsed = [...panel.querySelectorAll('.nx-ch-probe:checked')].map((el) => el.value);
            const finalElapsed = activeMode === 'TIMED_INTERVIEW' ? clock().elapsed : 0;
            const r = scoreNexusChallenge({
              challengeId: activeCh.id,
              mode: activeMode,
              hintsUsed,
              elapsedSec: finalElapsed,
              timeLimitSec: selectedLimitSec,
              hypothesis: panel.querySelector('input[name="nx-hyp"]:checked')?.value,
              probesUsed,
              rootCause: panel.querySelector('input[name="nx-rc"]:checked')?.value,
              recoveryPlan: panel.querySelector('input[name="nx-fix"]:checked')?.value,
              verificationStep: panel.querySelector('input[name="nx-ver"]:checked')?.value
            });
            try {
              const rec = JSON.parse(localStorage.getItem('sne_academy_v1') || '{}');
              const hist = Array.isArray(rec.nexusHistory) ? rec.nexusHistory : [];
              if (!hist.some((h) => h.attemptId === attemptId)) {
                rec.nexusHistory = [{ attemptId, id: activeCh.id, mode: activeMode, score: r.totalScore, grade: r.grade, elapsedSec: finalElapsed, timeLimitSec: activeMode === 'TIMED_INTERVIEW' ? selectedLimitSec : null, timedOut: r.timedOut, ts: new Date().toISOString() }, ...hist].slice(0, 20);
                localStorage.setItem('sne_academy_v1', JSON.stringify(rec));
              }
            } catch { /* ignore storage errors */ }
            panel.querySelector('#nx-out').innerHTML = `<p><strong>${safeEsc(L.modeLbl)}:</strong> ${safeEsc(r.mode)} · <strong>${safeEsc(L.scoreLbl)}:</strong> ${r.totalScore}/100 · <strong>${safeEsc(L.gradeLbl)}:</strong> ${safeEsc(r.grade)}${r.timedOut ? ` · <b>${safeEsc(L.timedOut)}</b>` : ''}${r.zeroEvidence ? ` (${safeEsc(L.cappedLbl)})` : ''}</p><p><small>${safeEsc(L.lockedNote)}</small></p>${jsonDetails(r)}`;
          };
          if (activeMode === 'TIMED_INTERVIEW') {
            const tEl = panel.querySelector('#nx-ch-timer');
            const tick = () => {
              if (panel.isConnected === false) { stopTimer(); return; }
              const { remaining: rem, expired } = clock();
              if (tEl) tEl.textContent = `${L.remaining}: ${rem}s`;
              if (expired) submit();
            };
            activeTimer = setInterval(tick, 1000);
            if (typeof document !== 'undefined' && document.addEventListener) {
              document.addEventListener('visibilitychange', tick);
              removeWakeListener = () => document.removeEventListener('visibilitychange', tick);
            }
            tick();
          }
          if (panel.querySelector('#nx-ch-limit')) {
            panel.querySelector('#nx-ch-limit').onchange = () => {
              selectedLimitSec = Number(panel.querySelector('#nx-ch-limit').value) || 180;
              drawCh();
            };
          }
          if (panel.querySelector('#nx-ch-hint')) {
            panel.querySelector('#nx-ch-hint').onclick = () => {
              if (submitted) return;
              hintsUsed++;
              panel.querySelector('#nx-ch-hint-box').innerHTML = `<em>#${hintsUsed}: ${safeEsc(L.hintText)}</em>`;
            };
          }
          panel.querySelector('#nx-ch-reset').onclick = drawCh;
          panel.querySelector('#nx-ch-sel').onchange = () => {
            activeCh = NEXUS_CHALLENGES.find((c) => c.id === panel.querySelector('#nx-ch-sel').value) || NEXUS_CHALLENGES[0];
            drawCh();
          };
          panel.querySelector('#nx-ch-mode').onchange = () => {
            activeMode = panel.querySelector('#nx-ch-mode').value;
            drawCh();
          };
          panel.querySelector('#nx-ch-submit').onclick = () => submit();
        };
        drawCh();
      }
    };

    work.querySelectorAll('.nx-tab').forEach((b) => {
      b.onclick = () => drawTab(Number(b.dataset.tab));
    });
    drawTab(1);
  }

  return {
    EDUCATIONAL_NOTE,
    UI_STRINGS,
    DC_FAILURE_MODES,
    VPC_FAILURE_SCENARIOS,
    OPTICAL_PROFILES,
    NXOS_WHITELIST_COMMANDS,
    NXOS_CONSOLE_INCIDENTS,
    NEXUS_MAINTENANCE_GATES,
    NEXUS_CHALLENGES,
    designDcCapacity,
    simulateVpcFailure,
    analyzeVpcConsistency,
    diagnoseLacpBundle,
    calculateOpticalBudget,
    createNxosConsoleSession,
    resetNxosConsoleSession,
    runNxosConsoleCommand,
    evaluateNxosConsoleDiagnosis,
    evaluateNexusMaintenanceReadiness,
    interviewClock,
    scoreNexusChallenge,
    renderNexusTools
  };
});
