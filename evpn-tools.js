/**
 * VXLAN & BGP EVPN Engineering Workbench (#/academy/evpn).
 * 100% offline UMD module (zero fetch, zero eval, zero new Function; browser + Node testable).
 *
 * Implements 10 stateful VXLAN / BGP EVPN interactive engineering tools:
 *  1. Spine-Leaf Fabric Designer (`designEvpnFabric`)
 *  2. VXLAN Packet Encapsulation Explorer (`exploreVxlanEncapsulation`)
 *  3. BGP EVPN Route Interpreter (`EVPN_ROUTE_RECORDS`, `interpretEvpnRoute`)
 *  4. RD/RT & Tenant Import Simulator (`simulateRdRtImport`)
 *  5. Symmetric vs Asymmetric IRB Packet Walk (`IRB_TOPOLOGY_PRESETS`, `walkIrbPacket`)
 *  6. BUM Replication & ARP Suppression Simulator (`simulateBumAndArp`)
 *  7. Stateful MAC Mobility & Endpoint Tracker (`simulateMacMobility`)
 *  8. EVPN Failure & Reachability Simulator (`evaluateEvpnReachability`)
 *  9. Offline EVPN Multi-Device Console (`EVPN_CONSOLE_MISSIONS`, `createEvpnConsoleSession`, `resetEvpnConsoleSession`, `runEvpnConsoleCommand`, `evaluateEvpnConsoleDiagnosis`)
 * 10. Senior EVPN Incident Challenge (`EVPN_CHALLENGE_CASES`, `scoreEvpnChallenge`, `interviewClock`)
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.EVPN_TOOLS = api;
    root.renderEvpnTools = api.renderEvpnTools;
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
    en: 'Simplified educational model — does NOT replace live NX-OS/EOS/Junos VXLAN EVPN hardware or Nexus Dashboard verification. All telemetry and CLI outputs are Simulated evidence (Device tested: 0).',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому обладнанні VXLAN EVPN або в Nexus Dashboard. Усі результати телеметрії та CLI — симуляція (Device tested: 0).',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje weryfikacji na fizycznym sprzęcie VXLAN EVPN ani w Nexus Dashboard. Wszystkie wyniki telemetrii i CLI to symulacja (Device tested: 0).'
  };

  const UI_STRINGS = {
    en: {
      title: 'VXLAN & BGP EVPN Engineering Workbench (10 Interactive Tools)',
      run: 'Evaluate',
      reset: 'Reset',
      execute: 'Execute',
      submitBtn: 'Submit & Score',
      retryBtn: 'New Attempt / Reset',
      hintBtn: 'Reveal Hint (-5 pts)',
      raw: 'Advanced: Raw JSON Evidence',
      tab1: '1. Fabric Designer',
      tab2: '2. VXLAN Encap',
      tab3: '3. EVPN Routes',
      tab4: '4. RD/RT Import',
      tab5: '5. IRB Packet Walk',
      tab6: '6. BUM & ARP Supp',
      tab7: '7. MAC Mobility',
      tab8: '8. Reachability Sim',
      tab9: '9. EVPN Console',
      tab10: '10. EVPN Challenge',
      topologyLbl: 'Spine-Leaf EVPN Fabric Topology (Simulated)',
      scoreLbl: 'Score',
      gradeLbl: 'Grade',
      modeLbl: 'Mode',
      deviceLbl: 'Device',
      missionLbl: 'Mission',
      commandLbl: 'CLI Command',
      evidenceLbl: 'Discovered Evidence',
      hypLbl: '1. Initial Hypothesis',
      probesLbl: '2. Diagnostic Probes',
      rcLbl: '3. Root Cause',
      fixLbl: '4. Safe Recovery Plan',
      verLbl: '5. Verification Command',
      commLbl: '6. Business Communication',
      followLbl: '7. Follow-up Prevention',
      timedOut: 'TIMED OUT',
      cappedLbl: 'Capped <= 35 (no valid evidence)',
      lockedNote: 'Attempt locked & saved to localStorage.sne_academy_v1.evpnHistory. Click Reset for a new attempt.',
      remaining: 'Time left',
      minLbl: 'min',
      modeChallenge: 'Challenge (Graded)',
      modeGuided: 'Guided (Hints)',
      modeLearn: 'Learn (Practice Only)',
      modeTimed: 'Timed Interview',
      hintText: 'Inspect underlay BGP/NVE peers first, then correlate L2/L3 VNI RT import and FIB state.',
      nextStepBtn: 'Step Forward'
    },
    uk: {
      title: 'Інженерна лабораторія VXLAN та BGP EVPN (10 інтерактивних інструментів)',
      run: 'Оцінити',
      reset: 'Скинути',
      execute: 'Виконати',
      submitBtn: 'Надіслати та оцінити',
      retryBtn: 'Нова спроба / Скинути',
      hintBtn: 'Підказка (-5 балів)',
      raw: 'Розширено: сирий JSON',
      tab1: '1. Проєкт фабрики',
      tab2: '2. Інкапсуляція VXLAN',
      tab3: '3. Маршрути EVPN',
      tab4: '4. Імпорт RD/RT',
      tab5: '5. Пакет IRB',
      tab6: '6. BUM та ARP Supp',
      tab7: '7. Мобільність MAC',
      tab8: '8. Досяжність EVPN',
      tab9: '9. Консоль EVPN',
      tab10: '10. Інцидент EVPN',
      topologyLbl: 'Топологія Spine-Leaf EVPN (симуляція)',
      scoreLbl: 'Бал',
      gradeLbl: 'Рівень',
      modeLbl: 'Режим',
      deviceLbl: 'Пристрій',
      missionLbl: 'Місія',
      commandLbl: 'CLI-команда',
      evidenceLbl: 'Знайдені докази',
      hypLbl: '1. Початкова гіпотеза',
      probesLbl: '2. Діагностичні перевірки',
      rcLbl: '3. Першопричина',
      fixLbl: '4. Безпечний план відновлення',
      verLbl: '5. Команда верифікації',
      commLbl: '6. Бізнес-комунікація',
      followLbl: '7. Подальша профілактика',
      timedOut: 'ЧАС ВИЙШОВ',
      cappedLbl: 'Обмежено <= 35 (немає доказів)',
      lockedNote: 'Спробу зафіксовано у localStorage.sne_academy_v1.evpnHistory. Натисніть Скинути для нової спроби.',
      remaining: 'Залишилось часу',
      minLbl: 'хв',
      modeChallenge: 'Іспит (з оцінкою)',
      modeGuided: 'З підказками',
      modeLearn: 'Навчання (без рейтингу)',
      modeTimed: 'Інтервʼю на час',
      hintText: 'Спочатку перевірте underlay BGP/NVE peers, потім зіставте імпорт RT для L2/L3 VNI та стан FIB.',
      nextStepBtn: 'Наступний крок'
    },
    pl: {
      title: 'Laboratorium VXLAN i BGP EVPN (10 interaktywnych narzędzi)',
      run: 'Oceń',
      reset: 'Resetuj',
      execute: 'Wykonaj',
      submitBtn: 'Wyślij i oceń',
      retryBtn: 'Nowa próba / Resetuj',
      hintBtn: 'Pokaż podpowiedź (-5 pkt)',
      raw: 'Zaawansowane: surowy JSON',
      tab1: '1. Projekt Spine-Leaf',
      tab2: '2. Enkapsulacja VXLAN',
      tab3: '3. Trasy EVPN',
      tab4: '4. Import RD/RT',
      tab5: '5. Przebieg IRB',
      tab6: '6. BUM i ARP Supp',
      tab7: '7. Mobilność MAC',
      tab8: '8. Osiągalność EVPN',
      tab9: '9. Konsola EVPN',
      tab10: '10. Wyzwanie EVPN',
      topologyLbl: 'Topologia Spine-Leaf EVPN (symulacja)',
      scoreLbl: 'Wynik',
      gradeLbl: 'Ocena',
      modeLbl: 'Tryb',
      deviceLbl: 'Urządzenie',
      missionLbl: 'Misja',
      commandLbl: 'Polecenie CLI',
      evidenceLbl: 'Zebrane dowody',
      hypLbl: '1. Hipoteza wstępna',
      probesLbl: '2. Sonda diagnostyczna',
      rcLbl: '3. Przyczyna źródłowa',
      fixLbl: '4. Bezpieczny plan naprawy',
      verLbl: '5. Polecenie weryfikacji',
      commLbl: '6. Komunikacja biznesowa',
      followLbl: '7. Działania zapobiegawcze',
      timedOut: 'CZAS MINĄŁ',
      cappedLbl: 'Limit <= 35 (brak dowodów)',
      lockedNote: 'Próba zablokowana i zapisana w localStorage.sne_academy_v1.evpnHistory. Kliknij Resetuj, aby spróbować ponownie.',
      remaining: 'Pozostały czas',
      minLbl: 'min',
      modeChallenge: 'Wyzwanie (na ocenę)',
      modeGuided: 'Z podpowiedziami',
      modeLearn: 'Nauka (bez rankingu)',
      modeTimed: 'Rozmowa na czas',
      hintText: 'Najpierw sprawdź underlay BGP/NVE peers, a następnie dopasuj import RT dla L2/L3 VNI oraz stan FIB.',
      nextStepBtn: 'Następny krok'
    }
  };

  function toNum(v) {
    if (v === '' || v === null || v === undefined || typeof v === 'boolean') return NaN;
    const n = Number(v);
    return Number.isFinite(n) ? n : NaN;
  }

  function toPosInt(v) {
    const n = toNum(v);
    return Number.isInteger(n) && n > 0 ? n : NaN;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  // =========================================================================
  // TOOL 1: INTERACTIVE SPINE-LEAF FABRIC DESIGNER
  // =========================================================================
  const FABRIC_REDUNDANCY_MODES = ['standalone', 'vpc-anycast', 'evpn-esi'];

  function parseIndexList(val, maxCount) {
    if (Array.isArray(val)) {
      return [...new Set(val.map((x) => Number(x)).filter((x) => Number.isInteger(x) && x >= 1 && x <= maxCount))];
    }
    if (typeof val === 'number' && Number.isInteger(val) && val > 0) {
      const out = [];
      for (let i = 1; i <= Math.min(val, maxCount); i++) out.push(i);
      return out;
    }
    if (typeof val === 'string' && val.trim()) {
      return [...new Set(val.split(',').map((x) => Number(x.trim())).filter((x) => Number.isInteger(x) && x >= 1 && x <= maxCount))];
    }
    return [];
  }

  function parseDisabledLinks(val, leaves, spines) {
    if (!Array.isArray(val)) return [];
    const out = [];
    const seen = new Set();
    for (const item of val) {
      if (!item || typeof item !== 'object') continue;
      const leaf = Number(item.leaf);
      const spine = Number(item.spine);
      if (Number.isInteger(leaf) && leaf >= 1 && leaf <= leaves && Number.isInteger(spine) && spine >= 1 && spine <= spines) {
        const key = `${leaf}-${spine}`;
        if (!seen.has(key)) {
          seen.add(key);
          out.push({ leaf, spine });
        }
      }
    }
    return out;
  }

  function designEvpnFabric(opts = {}) {
    const spines = toPosInt(opts.spines ?? 2);
    const leaves = toPosInt(opts.leaves ?? 4);
    const uplinksPerLeaf = toPosInt(opts.uplinksPerLeaf ?? spines);
    const uplinkSpeedGbps = toNum(opts.uplinkSpeedGbps ?? opts.uplinkGbps ?? 100);
    const serversPerLeaf = toPosInt(opts.serversPerLeaf ?? opts.racks ?? 24);
    const serverSpeedGbps = toNum(opts.serverSpeedGbps ?? 25);
    const tenants = toPosInt(opts.tenants ?? 4);
    const growthPct = toNum(opts.growthPct ?? 20);
    const redundancyMode = String(opts.redundancyMode ?? 'evpn-esi');

    if (
      !Number.isFinite(spines) || !Number.isFinite(leaves) ||
      !Number.isFinite(uplinksPerLeaf) || !Number.isFinite(uplinkSpeedGbps) || uplinkSpeedGbps <= 0 ||
      !Number.isFinite(serversPerLeaf) || !Number.isFinite(serverSpeedGbps) || serverSpeedGbps <= 0 ||
      !Number.isFinite(tenants) || !Number.isFinite(growthPct) || growthPct < 0 ||
      !FABRIC_REDUNDANCY_MODES.includes(redundancyMode)
    ) {
      return {
        valid: false,
        error: 'INVALID_FABRIC_INPUT: spines, leaves, uplinksPerLeaf, uplinkSpeedGbps, serversPerLeaf, serverSpeedGbps, tenants must be > 0 and growthPct >= 0.'
      };
    }

    const disabledSpines = parseIndexList(opts.disabledSpines, spines);
    const disabledLeaves = parseIndexList(opts.disabledLeaves, leaves);
    const disabledLinks = parseDisabledLinks(opts.disabledLinks, leaves, spines);

    const healthySpines = spines - disabledSpines.length;
    const healthyLeaves = leaves - disabledLeaves.length;
    const linksPerSpinePair = Math.max(1, Math.floor(uplinksPerLeaf / spines));
    const totalNominalLinks = leaves * uplinksPerLeaf;

    const perLeafLinks = [];
    let healthyLinksTotal = 0;
    let isolatedLeaves = 0;
    for (let l = 1; l <= leaves; l++) {
      const leafDown = disabledLeaves.includes(l);
      let activeToSpines = 0;
      let activeLinksOnLeaf = 0;
      for (let s = 1; s <= spines; s++) {
        const spineDown = disabledSpines.includes(s);
        const linkDown = disabledLinks.some((d) => d.leaf === l && d.spine === s);
        if (!leafDown && !spineDown && !linkDown) {
          activeToSpines++;
          activeLinksOnLeaf += linksPerSpinePair;
        }
      }
      // Account for remainder uplinks when uplinksPerLeaf isn't evenly divisible by spines
      if (!leafDown && healthySpines > 0) {
        const rem = uplinksPerLeaf % spines;
        for (let r = 1; r <= rem; r++) {
          if (!disabledSpines.includes(r) && !disabledLinks.some((d) => d.leaf === l && d.spine === r)) {
            activeLinksOnLeaf++;
          }
        }
      }
      if (!leafDown && activeLinksOnLeaf === 0) isolatedLeaves++;
      if (!leafDown) healthyLinksTotal += activeLinksOnLeaf;
      perLeafLinks.push({ leaf: l, down: leafDown, ecmpPaths: activeToSpines, activeLinks: activeLinksOnLeaf });
    }

    const accessGbpsPerLeaf = round2(serversPerLeaf * serverSpeedGbps);
    const nominalUplinkGbpsPerLeaf = round2(uplinksPerLeaf * uplinkSpeedGbps);
    const totalAccessGbps = round2(leaves * accessGbpsPerLeaf);
    const projectedAccessGbps = round2(totalAccessGbps * (1 + growthPct / 100));
    const totalNominalUplinkGbps = round2(leaves * nominalUplinkGbpsPerLeaf);
    const healthyUplinkGbps = round2(healthyLinksTotal * uplinkSpeedGbps);

    const healthyLeafEntries = perLeafLinks.filter((x) => !x.down);
    const ecmpPathsMin = healthyLeafEntries.length ? Math.min(...healthyLeafEntries.map((x) => x.ecmpPaths)) : 0;
    const ecmpPathsMax = healthyLeafEntries.length ? Math.max(...healthyLeafEntries.map((x) => x.ecmpPaths)) : 0;
    const minActiveLinksPerHealthyLeaf = healthyLeafEntries.length ? Math.min(...healthyLeafEntries.map((x) => x.activeLinks)) : 0;

    const oversubscriptionNormal = totalNominalUplinkGbps > 0 ? round2(totalAccessGbps / totalNominalUplinkGbps) : Infinity;
    const worstLeafUplinkGbps = round2(minActiveLinksPerHealthyLeaf * uplinkSpeedGbps);
    const oversubscriptionWorstCase = worstLeafUplinkGbps > 0 ? round2(accessGbpsPerLeaf / worstLeafUplinkGbps) : Infinity;

    const estimatedL2Vnis = tenants * 4;
    const estimatedL3Vnis = tenants;
    const totalVnis = estimatedL2Vnis + estimatedL3Vnis;

    const bottlenecks = [];
    if (uplinksPerLeaf < spines) bottlenecks.push('UPLINKS_LT_SPINES_ASYMMETRIC_ECMP');
    if (oversubscriptionNormal > 4) bottlenecks.push('HIGH_NORMAL_OVERSUBSCRIPTION_GT_4_TO_1');
    if (!Number.isFinite(oversubscriptionWorstCase) || oversubscriptionWorstCase > 8) bottlenecks.push('WORST_CASE_UPLINK_CONGESTION_OR_ISOLATION');
    if (redundancyMode === 'standalone') bottlenecks.push('NO_MULTIHOMING_REDUNDANCY_SINGLE_LEAF_SPOF');
    if (redundancyMode === 'vpc-anycast' && leaves % 2 !== 0) bottlenecks.push('ODD_LEAF_COUNT_FOR_VPC_PAIRS');
    if (totalVnis > 4096) bottlenecks.push('VNI_SCALE_APPROACHES_PLATFORM_LIMIT');
    if (serversPerLeaf > 48) bottlenecks.push('HIGH_ACCESS_PORT_DENSITY_PER_LEAF');

    const maintenanceImpact = healthySpines === 0 || healthyLeaves === 0
      ? 'TOTAL_FABRIC_OUTAGE'
      : isolatedLeaves > 0
        ? 'LEAF_ISOLATION_DETECTED'
        : (disabledSpines.length > 0 || disabledLeaves.length > 0 || disabledLinks.length > 0)
          ? (redundancyMode === 'standalone' && disabledLeaves.length > 0 ? 'HOST_OUTAGE_ON_DISABLED_STANDALONE_LEAF' : 'DEGRADED_CAPACITY_REDUCED_ECMP')
          : 'NOMINAL_REDUNDANT_OPERATION';

    const warnings = [];
    if (oversubscriptionWorstCase > 4) warnings.push('Oversubscription under failure exceeds 4:1 target.');
    if (redundancyMode === 'vpc-anycast' && leaves % 2 !== 0) warnings.push('vPC Anycast requires paired leaves (even leaf count).');
    if (totalVnis > 2000) warnings.push(`High VNI count (${totalVnis}); verify hardware TCAM/VNI scale.`);

    const singleFlowWarning = `Single 5-tuple flow hashes onto 1 physical uplink and is capped at ${uplinkSpeedGbps} Gbps regardless of ${healthyUplinkGbps} Gbps aggregate fabric bandwidth.`;

    return {
      valid: true,
      inputs: { spines, leaves, uplinksPerLeaf, uplinkSpeedGbps, serversPerLeaf, serverSpeedGbps, redundancyMode, tenants, growthPct },
      disabledSpines,
      disabledLeaves,
      disabledLinks,
      healthySpines,
      healthyLeaves,
      totalNominalLinks,
      healthyLinks: healthyLinksTotal,
      isolatedLeaves,
      ecmpPathsRemaining: ecmpPathsMin,
      ecmpPathsRange: { min: ecmpPathsMin, max: ecmpPathsMax },
      totalAccessGbps,
      projectedAccessGbps,
      totalUplinkGbps: totalNominalUplinkGbps,
      healthyUplinkGbps,
      oversubscriptionNormal,
      oversubscriptionWorstCase,
      vniEstimate: { l2Vnis: estimatedL2Vnis, l3Vnis: estimatedL3Vnis, totalVnis },
      portAndScaleBottlenecks: bottlenecks,
      maintenanceImpact,
      singleFlowWarning,
      perLeafLinks,
      warnings
    };
  }

  function renderFabricSvg(res, L, safeEsc) {
    if (!res || !res.valid) return '';
    const { spines, leaves } = res.inputs;
    const width = Math.max(560, leaves * 115 + 60);
    const height = 250;
    const spineY = 44;
    const leafY = 178;
    const spineXs = [];
    for (let s = 1; s <= spines; s++) {
      spineXs.push((width / (spines + 1)) * s);
    }
    const leafXs = [];
    for (let l = 1; l <= leaves; l++) {
      leafXs.push((width / (leaves + 1)) * l);
    }
    const lines = [];
    for (let l = 1; l <= leaves; l++) {
      const lDown = res.disabledLeaves.includes(l);
      for (let s = 1; s <= spines; s++) {
        const sDown = res.disabledSpines.includes(s);
        const lnkDown = res.disabledLinks.some((d) => d.leaf === l && d.spine === s);
        const isDown = lDown || sDown || lnkDown;
        const col = isDown ? '#ef4444' : '#10b981';
        const dash = isDown ? ' stroke-dasharray="5,4"' : '';
        lines.push(`<line x1="${spineXs[s - 1]}" y1="${spineY + 20}" x2="${leafXs[l - 1]}" y2="${leafY - 20}" stroke="${col}" stroke-width="${isDown ? 2 : 2.5}"${dash} />`);
      }
    }
    const spineNodes = spineXs.map((x, idx) => {
      const id = idx + 1;
      const down = res.disabledSpines.includes(id);
      const col = down ? '#ef4444' : '#38bdf8';
      return `<rect x="${x - 42}" y="${spineY - 20}" width="84" height="40" rx="6" fill="#0f172a" stroke="${col}" stroke-width="2.5" /><text x="${x}" y="${spineY + 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">Spine-0${id}${down ? ' [X]' : ''}</text>`;
    }).join('');
    const leafNodes = leafXs.map((x, idx) => {
      const id = idx + 1;
      const down = res.disabledLeaves.includes(id);
      const col = down ? '#ef4444' : '#10b981';
      return `<rect x="${x - 42}" y="${leafY - 20}" width="84" height="40" rx="6" fill="#1e293b" stroke="${col}" stroke-width="2.5" /><text x="${x}" y="${leafY + 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="bold">Leaf-10${id}${down ? ' [X]' : ''}</text>`;
    }).join('');

    return `<div style="margin:8px 0;padding:8px;border:1px solid rgba(148,163,184,.3);border-radius:8px;background:rgba(15,23,42,.45)">
      <div style="font-size:0.85em;font-weight:700;margin-bottom:4px">${safeEsc(L.topologyLbl)} — [${safeEsc(res.maintenanceImpact)}]</div>
      <svg viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px;height:auto;display:block" role="img" aria-label="${safeEsc(L.topologyLbl)}">
        ${lines.join('')}
        ${spineNodes}
        ${leafNodes}
      </svg>
    </div>`;
  }

  // =========================================================================
  // TOOL 2: VXLAN PACKET ENCAPSULATION EXPLORER
  // =========================================================================
  function exploreVxlanEncapsulation(opts = {}) {
    const srcEndpoint = String(opts.srcEndpoint ?? '10.10.10.11 / 0050.5601.0011').trim();
    const dstEndpoint = String(opts.dstEndpoint ?? '10.20.20.22 / 0050.5602.0022').trim();
    const srcLeaf = String(opts.srcLeaf ?? 'Leaf-101 (VTEP 172.16.0.101)').trim();
    const dstLeaf = String(opts.dstLeaf ?? 'Leaf-102 (VTEP 172.16.0.102)').trim();
    const vlan = toPosInt(opts.vlan ?? 10);
    const l2vni = toPosInt(opts.l2vni ?? 10010);
    const l3vni = toPosInt(opts.l3vni ?? 50001);
    const vrf = String(opts.vrf ?? 'TENANT-PROD').trim();
    const underlayFamily = String(opts.underlayFamily ?? 'ipv4').toLowerCase();
    const innerPayloadBytes = toPosInt(opts.innerPayloadBytes ?? 1500);
    const fabricMtuBytes = toPosInt(opts.fabricMtuBytes ?? 9000);
    const includeOuterDot1q = Boolean(opts.includeOuterDot1q);
    const includeInnerDot1q = Boolean(opts.includeInnerDot1q);
    const includeFcs = Boolean(opts.includeFcs);
    const extraTunnelOverheadBytes = toNum(opts.extraTunnelOverheadBytes ?? 0);
    const irbMode = String(opts.irbMode ?? 'symmetric-irb');

    if (
      !Number.isFinite(vlan) || vlan < 1 || vlan > 4094 ||
      !Number.isFinite(l2vni) || l2vni < 1 || l2vni > 16777215 ||
      !Number.isFinite(l3vni) || l3vni < 1 || l3vni > 16777215 ||
      !Number.isFinite(innerPayloadBytes) || innerPayloadBytes < 46 ||
      !Number.isFinite(fabricMtuBytes) || fabricMtuBytes < 68 ||
      !Number.isFinite(extraTunnelOverheadBytes) || extraTunnelOverheadBytes < 0 ||
      (underlayFamily !== 'ipv4' && underlayFamily !== 'ipv6') ||
      !srcEndpoint || !dstEndpoint || !vrf
    ) {
      return {
        valid: false,
        error: 'INVALID_ENCAP_INPUT: Check VLAN (1-4094), VNI (1-16777215), payload (>=46B), MTU (>=68B), extraOverhead (>=0), and underlayFamily (ipv4|ipv6).'
      };
    }

    const outerIpBytes = underlayFamily === 'ipv6' ? 40 : 20;
    // Outer IP(20/40) + UDP(8) + VXLAN(8) + Inner Eth(14) = 50B (IPv4) or 70B (IPv6) IP MTU overhead
    const baseOverheadBytes = 14 + outerIpBytes + 8 + 8;
    const outerDot1qBytes = includeOuterDot1q ? 4 : 0;
    const innerDot1qBytes = includeInnerDot1q ? 4 : 0;
    const fcsBytes = includeFcs ? 4 : 0;
    const ipMtuOverheadBytes = baseOverheadBytes + innerDot1qBytes + extraTunnelOverheadBytes;
    const outerIpPacketBytes = innerPayloadBytes + ipMtuOverheadBytes;
    const wireFrameOverheadBytes = 14 + outerDot1qBytes + ipMtuOverheadBytes + fcsBytes;
    const wireEthernetFrameBytes = innerPayloadBytes + wireFrameOverheadBytes;
    const totalOverheadBytes = baseOverheadBytes + outerDot1qBytes + innerDot1qBytes + fcsBytes + extraTunnelOverheadBytes;
    const totalEncapsulatedBytes = innerPayloadBytes + totalOverheadBytes;
    const outerIpMtuFits = outerIpPacketBytes <= fabricMtuBytes;
    const mtuFits = totalEncapsulatedBytes <= fabricMtuBytes;
    const pmtudBlackholeRisk = !mtuFits;
    const recommendedFabricMtu = 1500 + totalOverheadBytes;
    const recommendedWireFrameBytes = 1500 + wireFrameOverheadBytes;

    const layers = [
      { name: 'Outer Eth', bytes: 14 + outerDot1qBytes, details: `SrcMAC=${srcLeaf} -> NextHopMAC=Spine-01${includeOuterDot1q ? ' + 802.1Q(4B)' : ''}` },
      { name: underlayFamily === 'ipv6' ? 'Outer IPv6' : 'Outer IPv4', bytes: outerIpBytes, details: `${underlayFamily.toUpperCase()} SrcVTEP=${srcLeaf} -> DstVTEP=${dstLeaf}, DF=1, TTL=64` },
      { name: 'UDP (Dst 4789, ECMP Src Port)', bytes: 8, details: 'SrcPort=hash(inner 5-tuple 49152-65535), DstPort=4789' },
      { name: 'VXLAN (8B, I=1)', bytes: 8, details: `Flags=0x08 (I=1), VNI=${irbMode === 'l2-bridging' ? l2vni : l3vni} (VLAN ${vlan}, VRF ${vrf})` },
      { name: 'Inner Eth', bytes: 14 + innerDot1qBytes, details: `${srcEndpoint} -> ${irbMode === 'l2-bridging' ? dstEndpoint : 'Anycast-GW / Router-MAC'}${includeInnerDot1q ? ' + Inner 802.1Q(4B)' : ''}` },
      { name: 'Inner IP', bytes: innerPayloadBytes, details: `Payload=${innerPayloadBytes}B (${srcEndpoint} -> ${dstEndpoint})` }
    ];
    if (fcsBytes > 0) layers.push({ name: 'Outer FCS', bytes: fcsBytes, details: 'Ethernet CRC-32 FCS (4B)' });
    if (extraTunnelOverheadBytes > 0) layers.push({ name: 'Extra Tunnel Overhead', bytes: extraTunnelOverheadBytes, details: 'IPsec / GRE / MPLS outer wrapper' });

    const stageTransforms = [
      {
        stage: '1. Ingress Leaf Encapsulation',
        outerHeader: `Outer SrcMAC=${srcLeaf}, DstMAC=Spine-01, Outer TTL=64, UDP Dst=4789, VNI=${irbMode === 'l2-bridging' ? l2vni : l3vni}`,
        innerHeader: irbMode === 'l2-bridging'
          ? 'Inner Eth MACs and Inner IP TTL UNCHANGED (pure L2 VXLAN bridging).'
          : `Inner SrcMAC rewritten to Ingress Leaf Router-MAC, Inner DstMAC rewritten to Egress Leaf Router-MAC, Inner IP TTL decremented (-1) for VRF ${vrf}.`
      },
      {
        stage: '2. Spine Underlay Transit',
        outerHeader: 'Outer SrcMAC/DstMAC rewritten hop-by-hop; Outer IP TTL decremented (-1); ECMP hashes on UDP SrcPort.',
        innerHeader: 'VXLAN + Inner Eth + Inner IP payload opaque and UNCHANGED by Spine.'
      },
      {
        stage: '3. Egress Leaf Decapsulation',
        outerHeader: 'Outer Eth + Outer IP + UDP + VXLAN stripped after VNI & VTEP validation.',
        innerHeader: irbMode === 'l2-bridging'
          ? `Inner frame forwarded directly out access VLAN ${vlan} to ${dstEndpoint} (TTL unchanged).`
          : `Second L3 lookup in VRF ${vrf}: Inner SrcMAC rewritten to Egress Anycast-GW MAC, Inner DstMAC rewritten to ${dstEndpoint}, Inner TTL decremented (-1).`
      }
    ];

    return {
      valid: true,
      underlayFamily,
      irbMode,
      vlan,
      l2vni,
      l3vni,
      vrf,
      mtuBasis: 'ip-mtu',
      baseOverheadBytes,
      optionalOverheadBytes: outerDot1qBytes + innerDot1qBytes + fcsBytes + extraTunnelOverheadBytes,
      ipMtuOverheadBytes,
      outerIpPacketBytes,
      outerIpMtuFits,
      wireFrameOverheadBytes,
      wireEthernetFrameBytes,
      totalOverheadBytes,
      innerPayloadBytes,
      totalEncapsulatedBytes,
      fabricMtuBytes,
      mtuFits,
      pmtudBlackholeRisk,
      recommendedFabricMtu,
      recommendedWireFrameBytes,
      layers,
      stageTransforms
    };
  }

  // =========================================================================
  // TOOL 3: BGP EVPN ROUTE INTERPRETER (12 RECORDS, TYPES 1-5)
  // =========================================================================
  const EVPN_ROUTE_RECORDS = [
    {
      id: 'evpn-rt1-ead',
      routeType: 1,
      purpose: 'Ethernet Auto-Discovery (ESI/Aliasing & Mass Withdraw)',
      originDevice: 'Leaf-101',
      tenantContext: 'ESI 0011.2233.4455.6677.8899 (L2VNI 10010)',
      rd: '172.16.0.101:32777',
      rt: '65001:10010',
      nextHop: '172.16.0.101',
      endpointSummary: 'ESI 0011.2233.4455.6677.8899 / Eth-Tag 0',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 1 EAD/ES & EAD/EVI advertise multihomed ES reachability for aliasing (load balancing) and fast mass MAC withdrawal.'
    },
    {
      id: 'evpn-rt2-mac-only',
      routeType: 2,
      purpose: 'MAC Advertisement (L2 Reachability)',
      originDevice: 'Leaf-102',
      tenantContext: 'L2VNI 10010 (VLAN 10)',
      rd: '172.16.0.102:32777',
      rt: '65001:10010',
      nextHop: '172.16.0.102',
      endpointSummary: 'MAC 0050.5689.1022',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 2 MAC-only NLRI populates remote L2 RIB/bridge table with VTEP next-hop for L2VNI 10010.'
    },
    {
      id: 'evpn-rt2-mac-ip',
      routeType: 2,
      purpose: 'MAC+IP Advertisement (ARP Suppression & Host Route)',
      originDevice: 'Leaf-101',
      tenantContext: 'L2VNI 10010 + L3VNI 50001 (VRF PROD)',
      rd: '172.16.0.101:32777',
      rt: '65001:10010, 65001:50001',
      nextHop: '172.16.0.101',
      endpointSummary: 'MAC 0050.5689.1011 / IP 10.10.10.11/32',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 2 MAC+IP carries both L2VNI (RT 65001:10010) and L3VNI (RT 65001:50001) + Router-MAC extended community for Symmetric IRB and ARP suppression.'
    },
    {
      id: 'evpn-rt3-imet',
      routeType: 3,
      purpose: 'Inclusive Multicast Ethernet Tag (BUM Ingress Replication)',
      originDevice: 'Leaf-103',
      tenantContext: 'L2VNI 10020 (VLAN 20)',
      rd: '172.16.0.103:32787',
      rt: '65001:10020',
      nextHop: '172.16.0.103',
      endpointSummary: 'PMSI Tunnel: Ingress Replication 172.16.0.103',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 3 IMET builds the headless ingress-replication peer list per L2VNI across participating VTEPs.'
    },
    {
      id: 'evpn-rt4-es',
      routeType: 4,
      purpose: 'Ethernet Segment Route (Designated Forwarder Election)',
      originDevice: 'Leaf-101',
      tenantContext: 'ES 0011.2233.4455.6677.8899',
      rd: '172.16.0.101:1',
      rt: 'ES-Import 00:11:22:33:44:55',
      nextHop: '172.16.0.101',
      endpointSummary: 'ESI 0011.2233.4455.6677.8899 DF Election',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 4 ES routes allow multihomed VTEPs sharing an ESI to discover each other and elect a Designated Forwarder (DF) for BUM traffic.'
    },
    {
      id: 'evpn-rt5-prefix',
      routeType: 5,
      purpose: 'IP Prefix Route (Inter-VRF / External L3 Reachability)',
      originDevice: 'Border-201',
      tenantContext: 'L3VNI 50001 (VRF PROD)',
      rd: '172.16.0.201:3',
      rt: '65001:50001',
      nextHop: '172.16.0.201',
      endpointSummary: 'Prefix 192.168.100.0/24',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Type 5 IP Prefix routes advertise external or summarized subnets into VRF PROD via L3VNI 50001.'
    },
    {
      id: 'evpn-rt2-missing-rt',
      routeType: 2,
      purpose: 'MAC+IP Advertisement (ARP Suppression & Host Route)',
      originDevice: 'Leaf-104',
      tenantContext: 'L2VNI 10010 (Missing RT)',
      rd: '172.16.0.104:32777',
      rt: 'NONE',
      nextHop: '172.16.0.104',
      endpointSummary: 'MAC 0050.5689.1044 / IP 10.10.10.44/32',
      importEligible: false,
      usableForForwarding: false,
      statusFlag: 'INCOMPLETE_MISSING_RT',
      explanation: 'Route is received in BGP EVPN table, but has no matching Route-Target (missingRt); therefore it is NOT imported into local VRF/MAC-VRF and NOT usable in FIB.'
    },
    {
      id: 'evpn-rt5-missing-nh',
      routeType: 5,
      purpose: 'IP Prefix Route (Inter-VRF / External L3 Reachability)',
      originDevice: 'Border-202',
      tenantContext: 'L3VNI 50001 (VRF PROD)',
      rd: '172.16.0.202:3',
      rt: '65001:50001',
      nextHop: 'UNREACHABLE (172.16.255.202)',
      endpointSummary: 'Prefix 10.99.0.0/16',
      importEligible: true,
      usableForForwarding: false,
      statusFlag: 'INCOMPLETE_MISSING_NH',
      explanation: 'RT matches so route is imported into VRF RIB, but VTEP next-hop 172.16.255.202 has no underlay route (missingNh) -> RIB failure, NOT usable in FIB.'
    },
    {
      id: 'evpn-rt5-rt-conflict',
      routeType: 5,
      purpose: 'IP Prefix Route (Inter-VRF / External L3 Reachability)',
      originDevice: 'Border-201',
      tenantContext: 'L3VNI 50002 (VRF DEV leaked into PROD)',
      rd: '172.16.0.201:4',
      rt: '65001:50099 (MISMATCH/CONFLICT)',
      nextHop: '172.16.0.201',
      endpointSummary: 'Prefix 10.88.0.0/16',
      importEligible: false,
      usableForForwarding: false,
      statusFlag: 'CONTRADICTORY_RT_CONFLICT',
      explanation: 'Contradictory RT (rtConflict): advertised RT 65001:50099 does not match local VRF PROD import RT 65001:50001 (or violates tenant isolation). Rejected from import.'
    },
    {
      id: 'evpn-rt2-invalid-rd',
      routeType: 2,
      purpose: 'MAC Advertisement (L2 Reachability)',
      originDevice: 'Leaf-102',
      tenantContext: 'L2VNI 10010 (Malformed RD)',
      rd: 'INVALID (0:0)',
      rt: '65001:10010',
      nextHop: '172.16.0.102',
      endpointSummary: 'MAC 0050.5689.9999',
      importEligible: false,
      usableForForwarding: false,
      statusFlag: 'CONTRADICTORY_INVALID_RD',
      explanation: 'Malformed/invalid Route Distinguisher (invalidRd: 0:0) violates BGP NLRI uniqueness and fails validation before FIB installation.'
    },
    {
      id: 'evpn-rt3-missing-nh',
      routeType: 3,
      purpose: 'Inclusive Multicast Ethernet Tag (BUM Ingress Replication)',
      originDevice: 'Leaf-104',
      tenantContext: 'L2VNI 10030 (VLAN 30)',
      rd: '172.16.0.104:32797',
      rt: '65001:10030',
      nextHop: 'NONE',
      endpointSummary: 'PMSI Tunnel: missing VTEP address',
      importEligible: true,
      usableForForwarding: false,
      statusFlag: 'INCOMPLETE_MISSING_NH',
      explanation: 'Type 3 IMET route imported via RT 65001:10030, but missing valid VTEP next-hop prevents adding peer to NVE ingress-replication list.'
    },
    {
      id: 'evpn-rt5-vrf-leak-ok',
      routeType: 5,
      purpose: 'IP Prefix Route (Shared Services Inter-VRF Import)',
      originDevice: 'Border-201',
      tenantContext: 'L3VNI 50010 (VRF SHARED-SVC)',
      rd: '172.16.0.201:10',
      rt: '65001:50010',
      nextHop: '172.16.0.201',
      endpointSummary: 'Prefix 10.250.0.0/24',
      importEligible: true,
      usableForForwarding: true,
      statusFlag: 'VALID',
      explanation: 'Valid Type 5 Shared Services route imported via explicit RT 65001:50010 with reachable VTEP 172.16.0.201.'
    }
  ];

  function interpretEvpnRoute(opts = {}) {
    const rec = EVPN_ROUTE_RECORDS.find((r) => r.id === opts.recordId);
    if (!rec) {
      return { valid: false, error: `UNKNOWN_RECORD: ${opts.recordId}` };
    }
    const fields = [
      { key: 'routeType', expected: String(rec.routeType), got: String(opts.routeType ?? '') },
      { key: 'purpose', expected: rec.purpose, got: String(opts.purpose ?? '') },
      { key: 'originDevice', expected: rec.originDevice, got: String(opts.originDevice ?? '') },
      { key: 'tenantContext', expected: rec.tenantContext, got: String(opts.tenantContext ?? '') },
      { key: 'rd', expected: rec.rd, got: String(opts.rd ?? '') },
      { key: 'rt', expected: rec.rt, got: String(opts.rt ?? '') },
      { key: 'nextHop', expected: rec.nextHop, got: String(opts.nextHop ?? '') },
      { key: 'endpointSummary', expected: rec.endpointSummary, got: String(opts.endpointSummary ?? '') },
      { key: 'importEligible', expected: Boolean(rec.importEligible), got: Boolean(opts.importEligible) },
      { key: 'usableForForwarding', expected: Boolean(rec.usableForForwarding), got: Boolean(opts.usableForForwarding) }
    ];

    const fieldResults = {};
    let score = 0;
    for (const f of fields) {
      const ok = f.expected === f.got;
      fieldResults[f.key] = { correct: ok, expected: f.expected, provided: f.got };
      if (ok) score += 10;
    }

    return {
      valid: true,
      recordId: rec.id,
      statusFlag: rec.statusFlag,
      receivedInBgp: true,
      importEligible: rec.importEligible,
      usableForForwarding: rec.usableForForwarding,
      score,
      maxScore: 100,
      allCorrect: score === 100,
      fieldResults,
      explanation: rec.explanation
    };
  }

  // =========================================================================
  // TOOL 4: RD/RT & TENANT IMPORT SIMULATOR
  // =========================================================================
  const RD_RE = /^(\d+\.\d+\.\d+\.\d+|\d+):(\d+)$/;
  const RT_RE = /^(\d+\.\d+\.\d+\.\d+|\d+):(\d+)$/;

  function isValidDistOrTarget(val) {
    const m = String(val ?? '').trim().match(RD_RE);
    if (!m) return false;
    const lhs = m[1];
    const rhs = Number(m[2]);
    if (!Number.isInteger(rhs) || rhs < 0) return false;
    if (lhs.includes('.')) {
      const octs = lhs.split('.').map(Number);
      if (octs.length !== 4 || octs.some((o) => !Number.isInteger(o) || o < 0 || o > 255)) return false;
      if (octs.every((o) => o === 0) && rhs === 0) return false;
      return rhs <= 65535;
    }
    const asn = Number(lhs);
    if (!Number.isInteger(asn) || asn < 0 || asn > 4294967295) return false;
    if (asn === 0 && rhs === 0) return false;
    return asn <= 65535 ? rhs <= 4294967295 : rhs <= 65535;
  }

  function isValidRd(rd) {
    return isValidDistOrTarget(rd);
  }

  function isValidRt(rt) {
    return isValidDistOrTarget(rt);
  }

  function simulateRdRtImport(opts = {}) {
    const vrfName = String(opts.vrfName ?? 'TENANT-PROD').trim();
    const localL3Vni = toPosInt(opts.localL3Vni ?? 50001);
    const importRts = Array.isArray(opts.importRts) ? opts.importRts.map((x) => String(x).trim()).filter(Boolean) : [];
    const exportRts = Array.isArray(opts.exportRts) ? opts.exportRts.map((x) => String(x).trim()).filter(Boolean) : [];
    const routes = Array.isArray(opts.routes) ? opts.routes : [];

    if (!vrfName || !Number.isFinite(localL3Vni) || localL3Vni > 16777215) {
      return { valid: false, error: 'INVALID_VRF_CONFIG: Provide non-empty vrfName and valid localL3Vni (1-16777215).' };
    }

    const configWarnings = [];
    const invalidImportRts = importRts.filter((rt) => !isValidRt(rt));
    const invalidExportRts = exportRts.filter((rt) => !isValidRt(rt));
    if (invalidImportRts.length) configWarnings.push(`INVALID_IMPORT_RT: ${invalidImportRts.join(', ')}`);
    if (invalidExportRts.length) configWarnings.push(`INVALID_EXPORT_RT: ${invalidExportRts.join(', ')}`);
    if (importRts.length === 0) configWarnings.push('EMPTY_IMPORT_RT_LIST: No routes can be imported into this VRF.');

    const importSet = new Set(importRts.filter(isValidRt));
    const foreignLeakRts = importRts.filter((rt) => isValidRt(rt) && exportRts.length > 0 && !exportRts.includes(rt));

    const results = routes.map((r, idx) => {
      const prefix = String(r?.prefix ?? `route-${idx + 1}`).trim();
      const rd = String(r?.rd ?? '').trim();
      const rts = Array.isArray(r?.rt) ? r.rt.map((x) => String(x).trim()).filter(Boolean) : [];
      const rdMatchSameAsLocal = Boolean(r?.rdMatchesLocal);
      const nhRaw = r?.nextHopReachable;
      const vniRaw = r?.vniPresent;
      const nextHopUnknown = nhRaw === 'unknown' || nhRaw === null;
      const vniUnknown = vniRaw === 'unknown' || vniRaw === null;
      const nextHopReachable = nhRaw !== false && !nextHopUnknown;
      const vniPresent = vniRaw !== false && !vniUnknown;
      const targetVrf = r?.targetVrf !== undefined && r?.targetVrf !== null ? String(r.targetVrf).trim() : null;
      const tenantContextMismatch = Boolean(targetVrf && targetVrf !== vrfName);
      const isExternalType5 = Boolean(r?.isExternalType5);

      const trace = [];
      if (!isValidRd(rd) || rts.some((rt) => !isValidRt(rt))) {
        trace.push('Step 1: Malformed RD or RT detected -> input rejected before BGP import evaluation.');
        return {
          prefix, rd, rt: rts,
          rdMatchedOnly: false,
          matchedRts: [],
          importDecision: 'REJECTED_INVALID_INPUT',
          forwardingEligibility: 'UNSUPPORTED_INPUT',
          trace
        };
      }

      trace.push(`Step 1: RD=${rd} validated (RD provides NLRI uniqueness only; RD match NEVER triggers import).`);
      if (rdMatchSameAsLocal) {
        trace.push('Note: RD matches local VRF RD — ignored for import authorization.');
      }

      const matchedRts = rts.filter((rt) => importSet.has(rt));
      if (matchedRts.length === 0) {
        trace.push(`Step 2: Route RTs [${rts.join(', ') || 'NONE'}] have NO match in local importRts [${importRts.join(', ') || 'NONE'}] -> REJECTED_NO_RT_MATCH.`);
        return {
          prefix, rd, rt: rts,
          rdMatchedOnly: rdMatchSameAsLocal,
          matchedRts: [],
          importDecision: 'REJECTED_NO_RT_MATCH',
          forwardingEligibility: 'NOT_IMPORTED',
          trace
        };
      }

      const unintendedLeak = matchedRts.some((rt) => foreignLeakRts.includes(rt)) || Boolean(r?.fromOtherTenant) || tenantContextMismatch;
      const importDecision = unintendedLeak ? 'UNINTENDED_LEAK_WARNING' : 'IMPORTED';
      trace.push(`Step 2: Matched RT(s) [${matchedRts.join(', ')}] -> ${importDecision} into VRF ${vrfName}${tenantContextMismatch ? ` (tenant context mismatch: route targets ${targetVrf})` : ''}.`);

      let forwardingEligibility = 'USABLE';
      if (vniUnknown || nextHopUnknown) {
        forwardingEligibility = 'INSUFFICIENT_EVIDENCE';
        trace.push(`Step 3: Missing forwarding evidence (${vniUnknown ? 'vniPresent=unknown' : ''}${vniUnknown && nextHopUnknown ? ', ' : ''}${nextHopUnknown ? 'nextHopReachable=unknown' : ''}) -> INSUFFICIENT_EVIDENCE.`);
      } else if (!vniPresent) {
        forwardingEligibility = 'DROP_MISSING_L3VNI';
        trace.push(`Step 3: Local L3VNI ${localL3Vni} missing/down in NVE -> ${forwardingEligibility}.`);
      } else if (!nextHopReachable) {
        forwardingEligibility = 'RIB_FAILURE_NH_UNREACHABLE';
        trace.push('Step 3: Underlay VTEP next-hop unreachable -> RIB_FAILURE_NH_UNREACHABLE (not installed in FIB).');
      } else {
        trace.push(`Step 3: L3VNI ${localL3Vni} active & VTEP next-hop reachable (${isExternalType5 ? 'Type-5 External' : 'Type-2 Host'}) -> USABLE in FIB.`);
      }

      return {
        prefix, rd, rt: rts,
        rdMatchedOnly: false,
        tenantContextMismatch,
        matchedRts,
        importDecision,
        forwardingEligibility,
        trace
      };
    });

    return {
      valid: true,
      vrfName,
      localL3Vni,
      importRts,
      exportRts,
      configWarnings,
      foreignLeakRts,
      importedCount: results.filter((x) => x.importDecision === 'IMPORTED' || x.importDecision === 'UNINTENDED_LEAK_WARNING').length,
      usableCount: results.filter((x) => x.forwardingEligibility === 'USABLE').length,
      results
    };
  }

  // =========================================================================
  // TOOL 5: SYMMETRIC VS ASYMMETRIC IRB PACKET WALK
  // =========================================================================
  const IRB_TOPOLOGY_PRESETS = [
    { id: 'same-subnet-same-leaf', label: 'Same Subnet, Same Leaf (VLAN 10 -> VLAN 10, Leaf-101)', srcIp: '10.10.10.11', dstIp: '10.10.10.12', srcVlan: 10, dstVlan: 10, srcL2Vni: 10010, dstL2Vni: 10010, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Leaf-101', sameTenant: true, remoteLeafHasDstL2Vni: true },
    { id: 'same-subnet-remote-leaf', label: 'Same Subnet, Remote Leaf (VLAN 10, Leaf-101 -> Leaf-102)', srcIp: '10.10.10.11', dstIp: '10.10.10.22', srcVlan: 10, dstVlan: 10, srcL2Vni: 10010, dstL2Vni: 10010, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Leaf-102', sameTenant: true, remoteLeafHasDstL2Vni: true },
    { id: 'inter-subnet-same-leaf', label: 'Inter-Subnet, Same Leaf (VLAN 10 -> VLAN 20, Leaf-101)', srcIp: '10.10.10.11', dstIp: '10.10.20.15', srcVlan: 10, dstVlan: 20, srcL2Vni: 10010, dstL2Vni: 10020, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Leaf-101', sameTenant: true, remoteLeafHasDstL2Vni: true },
    { id: 'inter-subnet-remote-leaf', label: 'Inter-Subnet, Remote Leaf (VLAN 10 Leaf-101 -> VLAN 20 Leaf-102)', srcIp: '10.10.10.11', dstIp: '10.10.20.22', srcVlan: 10, dstVlan: 20, srcL2Vni: 10010, dstL2Vni: 10020, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Leaf-102', sameTenant: true, remoteLeafHasDstL2Vni: false },
    { id: 'cross-tenant', label: 'Cross-Tenant (VRF PROD -> VRF DEV without Route Leak)', srcIp: '10.10.10.11', dstIp: '10.80.10.22', srcVlan: 10, dstVlan: 80, srcL2Vni: 10010, dstL2Vni: 10080, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Leaf-102', sameTenant: false, routeLeaked: false, remoteLeafHasDstL2Vni: true },
    { id: 'external-border', label: 'External Border Exit (VLAN 10 Leaf-101 -> Border-201 Type-5)', srcIp: '10.10.10.11', dstIp: '192.168.100.50', srcVlan: 10, dstVlan: null, srcL2Vni: 10010, dstL2Vni: null, l3Vni: 50001, srcLeaf: 'Leaf-101', dstLeaf: 'Border-201', sameTenant: true, remoteLeafHasDstL2Vni: false, isExternal: true }
  ];

  function walkIrbPacket(opts = {}) {
    const scenarioId = String(opts.scenarioId ?? 'inter-subnet-remote-leaf');
    const irbMode = String(opts.irbMode ?? 'symmetric').toLowerCase();
    const preset = IRB_TOPOLOGY_PRESETS.find((p) => p.id === scenarioId);
    if (!preset || (irbMode !== 'symmetric' && irbMode !== 'asymmetric')) {
      return { valid: false, error: 'INVALID_IRB_INPUT: scenarioId must match IRB_TOPOLOGY_PRESETS and irbMode must be symmetric|asymmetric.' };
    }

    const remoteLeafHasDstL2Vni = opts.remoteLeafHasDstL2Vni !== undefined ? Boolean(opts.remoteLeafHasDstL2Vni) : preset.remoteLeafHasDstL2Vni;
    const routeLeaked = opts.routeLeaked !== undefined ? Boolean(opts.routeLeaked) : Boolean(preset.routeLeaked);
    const sameLeaf = preset.srcLeaf === preset.dstLeaf;
    const sameSubnet = preset.srcVlan === preset.dstVlan;

    let outcome = 'FORWARDED';
    let stages = [];

    if (!preset.sameTenant && !routeLeaked) {
      outcome = 'DROP_TENANT_ISOLATION';
      stages = [
        { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} on VLAN ${preset.srcVlan} (L2VNI ${preset.srcL2Vni}).` },
        { stage: 'L3 Lookup', detail: `Lookup for ${preset.dstIp} in VRF PROD (L3VNI ${preset.l3Vni}) fails — cross-tenant route not leaked -> DROP.` }
      ];
    } else if (sameSubnet && sameLeaf) {
      outcome = 'LOCAL_L2_BRIDGED';
      stages = [
        { stage: 'Ingress Bridging', detail: `Local MAC lookup on ${preset.srcLeaf} VLAN ${preset.srcVlan} -> direct local switching.` },
        { stage: 'Egress Delivery', detail: `Delivered locally to ${preset.dstIp} without VXLAN encapsulation.` }
      ];
    } else if (sameSubnet && !sameLeaf) {
      outcome = 'BRIDGED_OVER_L2VNI';
      stages = [
        { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} VLAN ${preset.srcVlan}, L2 lookup finds remote MAC on ${preset.dstLeaf}.` },
        { stage: 'VNI Select', detail: `Selects L2VNI ${preset.srcL2Vni} (no L3 routing needed).` },
        { stage: 'VTEP Encap', detail: `Encapsulates with VXLAN VNI ${preset.srcL2Vni} -> DstVTEP ${preset.dstLeaf}.` },
        { stage: 'Spine Transit', detail: 'Spine forwards outer IP packet via ECMP.' },
        { stage: 'Egress Decap', detail: `${preset.dstLeaf} strips VXLAN header, maps L2VNI ${preset.srcL2Vni} -> VLAN ${preset.dstVlan}.` },
        { stage: 'Egress Delivery', detail: `Delivers unchanged inner frame to ${preset.dstIp}.` }
      ];
    } else if (!sameSubnet && sameLeaf) {
      outcome = 'LOCAL_IRB_ROUTED';
      stages = [
        { stage: 'Ingress Bridging', detail: `Host sends frame to Anycast-GW MAC on ${preset.srcLeaf} VLAN ${preset.srcVlan}.` },
        { stage: 'L3 Lookup', detail: `Local SVI routes ${preset.srcIp} -> ${preset.dstIp} in VRF (L3VNI ${preset.l3Vni}).` },
        { stage: 'MAC Rewrite', detail: `SrcMAC=Anycast-GW, DstMAC=${preset.dstIp} MAC, TTL-1.` },
        { stage: 'Egress Delivery', detail: `Delivered locally on VLAN ${preset.dstVlan} without VXLAN fabric transit.` }
      ];
    } else if (preset.isExternal) {
      if (irbMode === 'asymmetric') {
        outcome = 'UNSUPPORTED';
        stages = [
          { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} VLAN ${preset.srcVlan}.` },
          { stage: 'L3 Lookup', detail: `Asymmetric IRB cannot carry Type-5 external L3 routes without L3VNI -> UNSUPPORTED.` }
        ];
      } else {
        outcome = 'ROUTED_OVER_L3VNI_BORDER';
        stages = [
          { stage: 'Ingress Bridging', detail: `Frame arrives at ${preset.srcLeaf} Anycast-GW on VLAN ${preset.srcVlan}.` },
          { stage: 'L3 Lookup', detail: `Type-5 prefix ${preset.dstIp} resolves to ${preset.dstLeaf} via L3VNI ${preset.l3Vni}.` },
          { stage: 'MAC Rewrite', detail: 'SrcMAC=Leaf-101 RMAC, DstMAC=Border-201 RMAC, TTL-1.' },
          { stage: 'VNI Select', detail: `Selects L3VNI ${preset.l3Vni}.` },
          { stage: 'VTEP Encap', detail: `Encapsulates with VXLAN L3VNI ${preset.l3Vni} -> ${preset.dstLeaf}.` },
          { stage: 'Spine Transit', detail: 'Spine routes outer VTEP packet to Border-201.' },
          { stage: 'Egress Decap', detail: 'Border-201 decapsulates L3VNI 50001.' },
          { stage: 'Second L3 Lookup', detail: 'Border-201 performs VRF lookup for 192.168.100.50 -> external WAN/FW.' },
          { stage: 'Egress Delivery', detail: 'Exits external L3 interface on Border-201.' }
        ];
      }
    } else {
      // Inter-subnet, remote leaf
      if (irbMode === 'asymmetric') {
        if (!remoteLeafHasDstL2Vni) {
          outcome = 'BLACKHOLE_MISSING_REMOTE_VLAN';
          stages = [
            { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} Anycast-GW on VLAN ${preset.srcVlan}.` },
            { stage: 'L3 Lookup', detail: `Asymmetric IRB routes immediately on ingress ${preset.srcLeaf} to VLAN ${preset.dstVlan} (L2VNI ${preset.dstL2Vni}).` },
            { stage: 'VNI Select', detail: `ERROR: Ingress ${preset.srcLeaf} requires destination L2VNI ${preset.dstL2Vni} locally, and ${preset.srcLeaf}/${preset.dstLeaf} lack aligned L2VNI -> BLACKHOLE_MISSING_REMOTE_VLAN.` }
          ];
        } else {
          outcome = 'ASYMMETRIC_IRB_L2VNI_FORWARDED';
          stages = [
            { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} VLAN ${preset.srcVlan}.` },
            { stage: 'L3 Lookup', detail: `Ingress ${preset.srcLeaf} performs L3 lookup -> destination VLAN ${preset.dstVlan}.` },
            { stage: 'MAC Rewrite', detail: `SrcMAC=Anycast-GW, DstMAC=${preset.dstIp} MAC, TTL-1.` },
            { stage: 'VNI Select', detail: `Selects destination L2VNI ${preset.dstL2Vni} (NO L3VNI used!).` },
            { stage: 'VTEP Encap', detail: `Encapsulates with L2VNI ${preset.dstL2Vni} -> ${preset.dstLeaf}.` },
            { stage: 'Spine Transit', detail: 'Spine forwards outer packet.' },
            { stage: 'Egress Decap', detail: `${preset.dstLeaf} strips VXLAN and bridges directly in L2VNI ${preset.dstL2Vni}.` },
            { stage: 'Egress Delivery', detail: `Delivers to ${preset.dstIp} on VLAN ${preset.dstVlan} (no 2nd L3 lookup).` }
          ];
        }
      } else {
        outcome = 'SYMMETRIC_IRB_L3VNI_FORWARDED';
        stages = [
          { stage: 'Ingress Bridging', detail: `Frame enters ${preset.srcLeaf} Anycast-GW on VLAN ${preset.srcVlan}.` },
          { stage: 'L3 Lookup', detail: `Ingress ${preset.srcLeaf} looks up ${preset.dstIp} in VRF -> L3VNI ${preset.l3Vni}.` },
          { stage: 'MAC Rewrite', detail: `SrcMAC=${preset.srcLeaf} RMAC, DstMAC=${preset.dstLeaf} RMAC, TTL-1.` },
          { stage: 'VNI Select', detail: `Selects Symmetric L3VNI ${preset.l3Vni} (remote VLAN ${preset.dstVlan} NOT needed on ${preset.srcLeaf}!).` },
          { stage: 'VTEP Encap', detail: `Encapsulates with L3VNI ${preset.l3Vni} -> ${preset.dstLeaf}.` },
          { stage: 'Spine Transit', detail: 'Spine ECMP forwards outer packet.' },
          { stage: 'Egress Decap', detail: `${preset.dstLeaf} strips VXLAN and recognizes L3VNI ${preset.l3Vni} + its Router-MAC.` },
          { stage: 'Second L3 Lookup', detail: `${preset.dstLeaf} performs 2nd L3 lookup in VRF -> VLAN ${preset.dstVlan}, rewrites DstMAC=${preset.dstIp} MAC, TTL-1.` },
          { stage: 'Egress Delivery', detail: `Delivers to ${preset.dstIp} on VLAN ${preset.dstVlan}.` }
        ];
      }
    }

    const stepIdx = Number.isInteger(opts.currentStepIndex) ? Math.max(0, Math.min(opts.currentStepIndex, stages.length - 1)) : 0;
    const expectedNext = stages[stepIdx + 1]?.stage || null;
    const predictionEvaluated = opts.predictedNextStage !== undefined && opts.predictedNextStage !== null && opts.predictedNextStage !== '';
    const predictionCorrect = predictionEvaluated ? String(opts.predictedNextStage) === expectedNext : null;

    return {
      valid: true,
      scenarioId,
      irbMode,
      remoteLeafHasDstL2Vni,
      outcome,
      usesL3Vni: stages.some((s) => s.stage === 'Second L3 Lookup') || outcome === 'ROUTED_OVER_L3VNI_BORDER',
      stages,
      currentStepIndex: stepIdx,
      expectedNextStage: expectedNext,
      predictionCorrect
    };
  }

  // =========================================================================
  // TOOL 6: BUM REPLICATION & ARP SUPPRESSION SIMULATOR
  // =========================================================================
  const BUM_MODES = ['ingress-replication', 'multicast-underlay'];
  const BUM_PACKETS = ['arp-request', 'broadcast-non-arp', 'unknown-unicast', 'multicast'];

  function simulateBumAndArp(opts = {}) {
    const vtepList = Array.isArray(opts.vtepList) ? opts.vtepList.map((v) => String(v).trim()).filter(Boolean) : [];
    const vni = toPosInt(opts.vni ?? 10010);
    const mode = String(opts.mode ?? 'ingress-replication');
    const sourceVtep = String(opts.sourceVtep ?? vtepList[0] ?? '').trim();
    const packetType = String(opts.packetType ?? 'arp-request');
    const destKnown = Boolean(opts.destKnown);
    const destVtep = String(opts.destVtep ?? '').trim();
    const arpSuppressionEnabled = Boolean(opts.arpSuppressionEnabled);
    const arpCacheHit = Boolean(opts.arpCacheHit);
    const imetVtepsPresent = Array.isArray(opts.imetVtepsPresent) ? opts.imetVtepsPresent.map((v) => String(v).trim()) : vtepList;
    const multicastReceiversPresent = Array.isArray(opts.multicastReceiversPresent) ? opts.multicastReceiversPresent.map((v) => String(v).trim()) : vtepList;

    if (
      vtepList.length === 0 || !vtepList.includes(sourceVtep) ||
      !Number.isFinite(vni) || vni > 16777215 ||
      !BUM_MODES.includes(mode) || !BUM_PACKETS.includes(packetType)
    ) {
      return {
        valid: false,
        error: 'INVALID_BUM_INPUT: Provide non-empty vtepList containing sourceVtep, valid VNI, mode, and packetType.'
      };
    }

    const remoteVteps = vtepList.filter((v) => v !== sourceVtep);
    const missingImetWarnings = remoteVteps.filter((v) => !imetVtepsPresent.includes(v));

    let arpHandledLocally = false;
    let floodReason = '';
    let replicatedVteps = [];
    let replicationPacketCount = 0;

    if (packetType === 'arp-request' && arpSuppressionEnabled && arpCacheHit) {
      arpHandledLocally = true;
      floodReason = 'LOCAL_ARP_PROXY_REPLY';
      replicatedVteps = [];
      replicationPacketCount = 0;
    } else if (packetType === 'unknown-unicast' && destKnown && destVtep && vtepList.includes(destVtep)) {
      floodReason = 'KNOWN_UNICAST_DIRECT_ENCAP_NO_BUM';
      replicatedVteps = destVtep === sourceVtep ? [] : [destVtep];
      replicationPacketCount = replicatedVteps.length;
    } else {
      if (packetType === 'arp-request') {
        floodReason = arpSuppressionEnabled ? 'ARP_SUPPRESSION_CACHE_MISS_GLEAN_FLOOD' : 'ARP_BROADCAST_FLOOD';
      } else if (packetType === 'broadcast-non-arp') {
        floodReason = 'NON_ARP_L2_BROADCAST_FLOOD';
      } else if (packetType === 'unknown-unicast') {
        floodReason = 'UNKNOWN_UNICAST_FLOOD';
      } else {
        floodReason = 'L2_MULTICAST_FLOOD';
      }

      if (mode === 'ingress-replication') {
        replicatedVteps = remoteVteps.filter((v) => imetVtepsPresent.includes(v));
        replicationPacketCount = replicatedVteps.length;
      } else {
        // Multicast underlay: source sends 1 multicast packet into underlay tree, delivered to subscribed receivers
        replicatedVteps = remoteVteps.filter((v) => multicastReceiversPresent.includes(v));
        replicationPacketCount = replicatedVteps.length > 0 ? 1 : 0;
      }
    }

    return {
      valid: true,
      vni,
      mode,
      sourceVtep,
      packetType,
      arpSuppressionEnabled,
      arpCacheHit,
      arpHandledLocally,
      floodReason,
      replicatedVteps,
      replicationPacketCount,
      missingImetWarnings,
      trafficClassification: packetType === 'arp-request'
        ? 'ARP_CONTROL_PLANE_ELIGIBLE_FOR_SUPPRESSION'
        : packetType === 'broadcast-non-arp'
          ? 'NON_ARP_BROADCAST_NOT_SUPPRESSED'
          : packetType === 'unknown-unicast'
            ? (destKnown ? 'KNOWN_UNICAST' : 'UNKNOWN_UNICAST_FLOOD')
            : 'DATA_PLANE_MULTICAST'
    };
  }

  // =========================================================================
  // TOOL 7: STATEFUL MAC MOBILITY & ENDPOINT TRACKER
  // =========================================================================
  function simulateMacMobility(opts = {}) {
    const initialLocation = String(opts.initialLocation ?? 'Leaf-101').trim();
    const mac = String(opts.mac ?? '0050.5689.1101').trim();
    const initialIp = String(opts.ip ?? '10.10.10.50').trim();
    const vni = toPosInt(opts.vni ?? 10010);
    const events = Array.isArray(opts.events) ? opts.events : [];
    const holdWindowSec = toPosInt(opts.holdWindowSec ?? 180);
    const moveThreshold = toPosInt(opts.moveThreshold ?? 5);

    if (!initialLocation || !mac || !Number.isFinite(vni) || vni > 16777215 || !Number.isFinite(holdWindowSec) || !Number.isFinite(moveThreshold)) {
      return { valid: false, error: 'INVALID_MOBILITY_INPUT' };
    }

    let sequenceNumber = 0;
    let currentLocation = initialLocation;
    let previousLocation = initialLocation;
    let lastEventTime = 0;
    let currentIp = initialIp;
    let frozen = false;
    let staleRemoteFlag = false;
    let delayedConvergenceFlag = false;
    const moveTimestamps = [];

    const localMacTable = { [initialLocation]: mac };
    const remoteMacTables = {};
    const arpCache = { [initialLocation]: { ip: currentIp, mac, state: 'LOCAL' } };
    const evpnType2Table = [{ mac, ip: currentIp, vtep: initialLocation, seq: sequenceNumber, active: true }];
    const mobilityTimeline = [{ timeSec: 0, event: 'INIT', leaf: initialLocation, seq: sequenceNumber, note: 'Initial endpoint learn' }];

    for (const ev of events) {
      if (!ev || typeof ev !== 'object') continue;
      const t = toNum(ev.timeSec ?? 0);
      const leaf = String(ev.leaf ?? currentLocation).trim();
      const action = String(ev.action ?? 'move').toLowerCase();
      if (!Number.isFinite(t) || t < 0 || !leaf) {
        return { valid: false, error: 'INVALID_EVENT_TIMESTAMP_OR_LEAF' };
      }
      if (t < lastEventTime) {
        return { valid: false, error: 'INVALID_EVENT_ORDER: Event timestamps must be non-decreasing.' };
      }
      lastEventTime = t;

      if (frozen) {
        mobilityTimeline.push({ timeSec: t, event: action.toUpperCase(), leaf, seq: sequenceNumber, note: 'Ignored: MAC frozen due to duplicate-MAC detection' });
        continue;
      }

      if (action === 'withdraw') {
        delete localMacTable[leaf];
        mobilityTimeline.push({ timeSec: t, event: 'WITHDRAW', leaf, seq: sequenceNumber, note: `Type-2 withdrawn by ${leaf}` });
        continue;
      }

      if (action === 'stale-remote-cache') {
        if (leaf === currentLocation) {
          return { valid: false, error: 'CONTRADICTORY_STALE_CACHE: Current hosting leaf cannot hold a stale remote cache for itself.' };
        }
        staleRemoteFlag = true;
        remoteMacTables[leaf] = { mac, nextHop: previousLocation, stale: true };
        mobilityTimeline.push({ timeSec: t, event: 'STALE_REMOTE_CACHE', leaf, seq: sequenceNumber, note: `Remote ${leaf} retains stale pointer toward ${previousLocation}` });
        continue;
      }

      if (action === 'delayed-convergence') {
        delayedConvergenceFlag = true;
        mobilityTimeline.push({ timeSec: t, event: 'DELAYED_CP_CONVERGENCE', leaf, seq: sequenceNumber, note: `Control-plane Type-2 propagation delayed to ${leaf}` });
        continue;
      }

      if (leaf !== currentLocation) {
        sequenceNumber++;
        previousLocation = currentLocation;
        const prev = currentLocation;
        currentLocation = leaf;
        delete localMacTable[prev];
        localMacTable[leaf] = mac;
        remoteMacTables[prev] = { mac, nextHop: leaf, stale: false };
        if (ev.ip) currentIp = String(ev.ip);
        arpCache[leaf] = { ip: currentIp, mac, state: 'LOCAL' };
        evpnType2Table.forEach((e) => { e.active = false; });
        evpnType2Table.push({ mac, ip: currentIp, vtep: leaf, seq: sequenceNumber, active: true });

        moveTimestamps.push(t);
        const recentMoves = moveTimestamps.filter((ts) => t - ts <= holdWindowSec);
        if (recentMoves.length >= moveThreshold) {
          frozen = true;
          mobilityTimeline.push({ timeSec: t, event: 'DUPLICATE_MAC_FREEZE', leaf, seq: sequenceNumber, note: `${recentMoves.length} moves within ${holdWindowSec}s window -> MAC frozen!` });
        } else {
          mobilityTimeline.push({ timeSec: t, event: action.toUpperCase(), leaf, seq: sequenceNumber, note: `Moved ${prev} -> ${leaf}, seq incremented to ${sequenceNumber}` });
        }
      } else {
        if (action === 'garp') {
          if (ev.ip) currentIp = String(ev.ip);
          arpCache[leaf] = { ip: currentIp, mac, state: 'GARP_REFRESHED' };
        }
        mobilityTimeline.push({ timeSec: t, event: action.toUpperCase(), leaf, seq: sequenceNumber, note: `Refreshed locally on ${leaf}` });
      }
    }

    const status = frozen
      ? 'DUPLICATE_MAC_FREEZE'
      : staleRemoteFlag
        ? 'STALE_REMOTE_CACHE'
        : delayedConvergenceFlag
          ? 'DELAYED_CP_CONVERGENCE'
          : 'NORMAL_MOBILITY';

    return {
      valid: true,
      vendorDependent: true,
      vendorTimerNote: `Cisco NX-OS style duplicate-MAC assumption: ${moveThreshold} moves within ${holdWindowSec}s triggers freeze.`,
      mac,
      ip: currentIp,
      vni,
      sequenceNumber,
      currentLocation,
      status,
      localMacTable,
      remoteMacTables,
      arpCache,
      evpnType2Table,
      mobilityTimeline
    };
  }

  // =========================================================================
  // TOOL 8: EVPN FAILURE & REACHABILITY SIMULATOR (13 DIMENSIONS)
  // =========================================================================
  const REACHABILITY_DIMENSIONS = [
    'physicalLink', 'underlayAdjacency', 'vtepReachability', 'bgpSession',
    'nvePeer', 'vniState', 'vrfState', 'routeImport',
    'macLearning', 'arpResolution', 'fibInstall', 'returnPath', 'externalFirewall'
  ];
  const ALLOWED_DIM_STATES = ['ok', 'fail', 'unknown', 'unsupported'];

  function evaluateEvpnReachability(opts = {}) {
    const failedLayers = [];
    const unknownLayers = [];
    const unsupportedLayers = [];
    const evidenceTrace = [];
    const stateMap = {};

    for (const dim of REACHABILITY_DIMENSIONS) {
      const raw = opts[dim] === undefined ? 'unknown' : String(opts[dim]).toLowerCase();
      const val = ALLOWED_DIM_STATES.includes(raw) ? raw : 'unknown';
      stateMap[dim] = val;
      if (val === 'fail') failedLayers.push(dim);
      else if (val === 'unknown') unknownLayers.push(dim);
      else if (val === 'unsupported') unsupportedLayers.push(dim);
      evidenceTrace.push({ layer: dim, state: val });
    }

    const contradictions = [];
    if (stateMap.physicalLink === 'fail' && stateMap.underlayAdjacency === 'ok') contradictions.push('physicalLink=fail contradicts underlayAdjacency=ok');
    if (stateMap.underlayAdjacency === 'fail' && stateMap.vtepReachability === 'ok') contradictions.push('underlayAdjacency=fail contradicts vtepReachability=ok');
    if (stateMap.bgpSession === 'fail' && stateMap.routeImport === 'ok') contradictions.push('bgpSession=fail contradicts routeImport=ok');
    if (stateMap.vniState === 'fail' && stateMap.fibInstall === 'ok') contradictions.push('vniState=fail contradicts fibInstall=ok');
    if (stateMap.vrfState === 'fail' && stateMap.fibInstall === 'ok') contradictions.push('vrfState=fail contradicts fibInstall=ok');

    let verdict;
    if (failedLayers.length > 0) {
      verdict = 'CONFIRMED_FAILURE';
    } else if (unsupportedLayers.length > 0) {
      verdict = 'UNSUPPORTED_MODEL';
    } else if (unknownLayers.length > 0) {
      verdict = 'INSUFFICIENT_EVIDENCE';
    } else if (opts.potentialDegradation) {
      verdict = 'POTENTIAL_FAILURE';
    } else if (opts.conditionalNote) {
      verdict = 'CONDITIONAL_REACHABILITY';
    } else {
      verdict = 'VERIFIED_SYNTHETIC_REACHABILITY';
    }

    return {
      valid: true,
      verdict,
      dimensionsChecked: REACHABILITY_DIMENSIONS.length,
      failedLayers,
      unknownLayers,
      unsupportedLayers,
      contradictions,
      hasContradictions: contradictions.length > 0,
      missingReturnPathEvidence: unknownLayers.includes('returnPath'),
      evidenceTrace
    };
  }

  // =========================================================================
  // TOOL 9: OFFLINE EVPN MULTI-DEVICE CONSOLE (15 MISSIONS ACROSS 8 DEVICES)
  // =========================================================================
  const EVPN_CONSOLE_DEVICES = ['Spine-01', 'Spine-02', 'Leaf-101', 'Leaf-102', 'Leaf-103', 'Leaf-104', 'Border-201', 'Border-202'];
  const EVPN_WHITELIST_COMMANDS = [
    'help',
    'show nve peers',
    'show nve vni',
    'show interface nve1',
    'show bgp l2vpn evpn',
    'show bgp l2vpn evpn summary',
    'show bgp l2vpn evpn route-type 2',
    'show bgp l2vpn evpn route-type 3',
    'show bgp l2vpn evpn route-type 5',
    'show l2route evpn mac-ip all',
    'show ip arp suppression-cache detail',
    'show mac address-table',
    'show ip arp',
    'show ip route',
    'show vrf',
    'show interface counters errors'
  ];

  const MISSION_SPECS = [
    { id: 'mis-01-nve-peer-down', title: '01: Leaf-102 NVE Peer Down (Missing Underlay /32)', dev: 'Leaf-102', keyCmd: 'show nve peers', evTag: 'nve-peer-172-16-0-102-missing', rc: 'Leaf-102 Loopback0 /32 not advertised into underlay IGP', fix: 'Advertise Leaf-102 Loopback0 /32 into OSPF/IS-IS underlay', ver: 'show nve peers', out: { 'show nve peers': 'Interface Peer-IP          State LearnType Uptime   Router-Mac\nnve1      172.16.0.102     Down  CP        00:00:00 n/a  <-- unreachable', 'show ip route': '172.16.0.102/32 -> NO ROUTE IN UNDERLAY RIB' } },
    { id: 'mis-02-missing-rt-import', title: '02: VRF PROD Missing RT Import for L3VNI 50001', dev: 'Leaf-101', keyCmd: 'show bgp l2vpn evpn route-type 5', evTag: 'rt-import-mismatch-50001', rc: 'VRF PROD missing route-target import 65001:50001 evpn', fix: 'Add route-target import 65001:50001 evpn under vrf context PROD', ver: 'show ip route', out: { 'show bgp l2vpn evpn route-type 5': 'Route 192.168.100.0/24 RD 172.16.0.201:3 RT 65001:50001 (Not Imported - No RT Match)', 'show vrf': 'VRF PROD: L3VNI 50001, import RT: 65001:50999 (WRONG)' } },
    { id: 'mis-03-missing-l3vni', title: '03: L3VNI 50001 Not Associated Under Interface nve1', dev: 'Leaf-103', keyCmd: 'show nve vni', evTag: 'nve1-missing-l3vni-50001', rc: 'member vni 50001 associate-vrf missing on Leaf-103 nve1', fix: 'Configure member vni 50001 associate-vrf under interface nve1', ver: 'show nve vni', out: { 'show nve vni': 'Interface VNI      Multicast-group   State Mode Type [BD/VRF]\nnve1      10010    UnicastBGP        Up    CP   L2 [10]\n(50001 L3VNI MISSING!)', 'show interface nve1': 'nve1 is up, source-interface loopback0 (172.16.0.103)' } },
    { id: 'mis-04-type3-imet-missing', title: '04: BUM Flooding Blackhole (Type-3 IMET Missing on Leaf-104)', dev: 'Leaf-104', keyCmd: 'show bgp l2vpn evpn route-type 3', evTag: 'missing-type3-imet-10020', rc: 'Leaf-104 missing ingress-replication protocol bgp on VNI 10020', fix: 'Enable ingress-replication protocol bgp under member vni 10020', ver: 'show bgp l2vpn evpn route-type 3', out: { 'show bgp l2vpn evpn route-type 3': 'L2VNI 10020: Type-3 IMET from Leaf-104 ABSENT', 'show nve vni': 'nve1 10020 None Down CP L2 [20]' } },
    { id: 'mis-05-arp-suppression-stale', title: '05: ARP Suppression Stale Cache After Silent VM Move', dev: 'Leaf-101', keyCmd: 'show ip arp suppression-cache detail', evTag: 'stale-arp-suppression-10-10-10-50', rc: 'Stale ARP suppression entry on Leaf-101 points to old local port after VM move', fix: 'Clear stale ARP suppression cache / trigger GARP & verify Type-2 seq bump', ver: 'show ip arp suppression-cache detail', out: { 'show ip arp suppression-cache detail': 'IP 10.10.10.50 MAC 0050.5689.1101 VNI 10010 Flag: L (STALE LOCAL, seq 0)', 'show l2route evpn mac-ip all': '10010 0050.5689.1101 10.10.10.50 Seq: 2 Remote 172.16.0.102' } },
    { id: 'mis-06-dup-mac-freeze', title: '06: Duplicate MAC Freeze Loop Between Leaf-101 & Leaf-102', dev: 'Leaf-102', keyCmd: 'show l2route evpn mac-ip all', evTag: 'dup-mac-freeze-detected', rc: 'MAC 0050.56aa.bbcc frozen after 5 moves in <180s due to bridge loop', fix: 'Isolate looping access port, resolve L2 loop, clear MAC freeze', ver: 'show l2route evpn mac-ip all', out: { 'show l2route evpn mac-ip all': '10010 0050.56aa.bbcc Prod: BGP Seq: 5 Flags: DUPLICATE_FROZEN', 'show mac address-table': 'VLAN 10 0050.56aa.bbcc static/frozen Eth1/12' } },
    { id: 'mis-07-asym-irb-missing-vlan', title: '07: Asymmetric IRB Blackhole (Missing Remote VLAN 20 on Leaf-101)', dev: 'Leaf-101', keyCmd: 'show nve vni', evTag: 'asym-irb-missing-vni-10020', rc: 'Leaf-101 configured for Asymmetric IRB lacks destination L2VNI 10020', fix: 'Provision VLAN 20 / L2VNI 10020 on Leaf-101 or migrate fabric to Symmetric IRB', ver: 'show nve vni', out: { 'show nve vni': 'nve1 10010 UnicastBGP Up CP L2 [10] (L2VNI 10020 NOT PRESENT)', 'show ip route': '10.10.20.0/24 -> drop (missing L2VNI 10020 for Asymmetric IRB)' } },
    { id: 'mis-08-mtu-vxlan-drop', title: '08: Jumbo/VXLAN MTU Fragmentation Drop on Spine-01', dev: 'Spine-01', keyCmd: 'show interface counters errors', evTag: 'spine01-mtu-giant-drops', rc: 'Spine-01 fabric link MTU 1500 drops 1550B+ VXLAN-encapsulated frames', fix: 'Raise underlay interface MTU to 9216 across all spine-leaf links', ver: 'show interface counters errors', out: { 'show interface counters errors': 'Eth1/1 Giants: 482910  Rx-Drops: 482910 (MTU=1500)', 'show bgp l2vpn evpn summary': 'All EVPN RR clients Established' } },
    { id: 'mis-09-bgp-rr-missing-send-ext', title: '09: Spine-02 RR Stripping Extended Communities (Missing send-community extended)', dev: 'Spine-02', keyCmd: 'show bgp l2vpn evpn summary', evTag: 'rr-missing-extended-community', rc: 'Spine-02 RR omits send-community extended toward Leaf peers, stripping RTs & RMAC', fix: 'Configure send-community extended on Spine-02 EVPN address-family', ver: 'show bgp l2vpn evpn', out: { 'show bgp l2vpn evpn summary': 'Neighbor 172.16.0.101 Estab (Warning: send-community extended NOT active)', 'show bgp l2vpn evpn': 'Route 10.10.10.11/32 ExtComm: NONE (stripped by RR)' } },
    { id: 'mis-10-anycast-gw-mac-mismatch', title: '10: Anycast Gateway Virtual MAC Mismatch on Leaf-103', dev: 'Leaf-103', keyCmd: 'show ip arp', evTag: 'anycast-gw-vmac-mismatch', rc: 'Leaf-103 fabric forwarding anycast-gateway-mac differs from Leaf-101/102', fix: 'Align fabric forwarding anycast-gateway-mac 0000.2222.3333 on Leaf-103', ver: 'show ip arp', out: { 'show ip arp': 'SVI Vlan10 10.10.10.1 anycast-mac 0000.9999.9999 (expected 0000.2222.3333)', 'show mac address-table': 'G-bit anycast MAC mismatch detected' } },
    { id: 'mis-11-border-type5-missing-rmac', title: '11: Border-201 Type-5 Advertised Without Router-MAC / L3VNI', dev: 'Border-201', keyCmd: 'show bgp l2vpn evpn route-type 5', evTag: 'border201-type5-no-l3vni', rc: 'Border-201 missing advertise l2vpn evpn under BGP VRF PROD', fix: 'Enable advertise l2vpn evpn in BGP IPv4 unicast VRF PROD on Border-201', ver: 'show bgp l2vpn evpn route-type 5', out: { 'show bgp l2vpn evpn route-type 5': '192.168.100.0/24 NextHop 172.16.0.201 L3VNI: 0 (Missing RMAC)', 'show ip route': 'VRF PROD local 192.168.100.0/24 via WAN' } },
    { id: 'mis-12-esi-df-split', title: '12: EVPN ESI Multihoming Split DF Election (Leaf-101/Leaf-102)', dev: 'Leaf-101', keyCmd: 'show nve peers', evTag: 'esi-df-mismatch-vlan10', rc: 'Mismatched ESI 0011.2233.4455.6677.8899 between Leaf-101 and Leaf-102 causes dual DF BUM loop', fix: 'Align identical 10-byte ESI on both Po10 multihomed leaves', ver: 'show bgp l2vpn evpn', out: { 'show nve peers': '172.16.0.102 Up CP (ESI mismatch warning on Po10)', 'show bgp l2vpn evpn': 'Type-4 ES 0011.2233.4455.6677.8899 vs 0011.2233.4455.6677.8800' } },
    { id: 'mis-13-border202-vrf-down', title: '13: Border-202 Backup Exit Unusable (NVE Down / Loopback Shutdown)', dev: 'Border-202', keyCmd: 'show interface nve1', evTag: 'border202-nve1-admin-down', rc: 'Interface nve1 on Border-202 is administratively down after maintenance', fix: 'Verify underlay & BGP, then no shutdown interface nve1 on Border-202', ver: 'show interface nve1', out: { 'show interface nve1': 'nve1 is administratively down, line protocol is down', 'show bgp l2vpn evpn summary': '172.16.0.1 Active/Idle' } },
    { id: 'mis-14-l2vni-vlan-mismatch', title: '14: VLAN-to-VNI Mapping Mismatch on Leaf-104 (VLAN 10 -> VNI 10099)', dev: 'Leaf-104', keyCmd: 'show nve vni', evTag: 'vlan10-mapped-to-vni-10099', rc: 'Leaf-104 maps VLAN 10 to vn-segment 10099 instead of fabric standard 10010', fix: 'Correct VLAN 10 vn-segment 10010 and nve1 member vni 10010 on Leaf-104', ver: 'show nve vni', out: { 'show nve vni': 'nve1 10099 UnicastBGP Up CP L2 [10] (MISMATCH: expected 10010)', 'show mac address-table': 'VLAN 10 MACs isolated in VNI 10099' } },
    { id: 'mis-15-underlay-bgp-asn-mismatch', title: '15: Underlay/Overlay BGP Peer Flap on Leaf-103 (Wrong Remote-AS)', dev: 'Leaf-103', keyCmd: 'show bgp l2vpn evpn summary', evTag: 'leaf103-bgp-remote-as-mismatch', rc: 'Leaf-103 configured with wrong remote-as 65099 toward Spine-01', fix: 'Correct neighbor 172.16.0.1 remote-as 65001 on Leaf-103', ver: 'show bgp l2vpn evpn summary', out: { 'show bgp l2vpn evpn summary': 'Neighbor 172.16.0.1 AS 65099 State: Active (NOTIFICATION: Bad Peer AS)', 'show nve peers': 'No active NVE peers' } }
  ];

  const DEVICE_VTEP_IPS = {
    'Leaf-101': '172.16.0.101',
    'Leaf-102': '172.16.0.102',
    'Leaf-103': '172.16.0.103',
    'Leaf-104': '172.16.0.104',
    'Border-201': '172.16.0.201',
    'Border-202': '172.16.0.202'
  };

  const EVPN_CONSOLE_MISSIONS = MISSION_SPECS.map((m) => {
    const deviceOutputs = {};
    for (const d of EVPN_CONSOLE_DEVICES) {
      const isSpine = d.startsWith('Spine-');
      const peerList = Object.entries(DEVICE_VTEP_IPS)
        .filter(([name]) => name !== d)
        .map(([, ip]) => `${ip}(Up)`)
        .join(', ');
      deviceOutputs[d] = {
        'show nve peers': isSpine
          ? `Device ${d}: Pure IP underlay / BGP EVPN Route Reflector — no NVE interface configured`
          : `Device ${d}: nve1 remote peers ${peerList}`,
        'show nve vni': isSpine
          ? `Device ${d}: Route Reflector (no local VXLAN VNI encap/decap)`
          : `Device ${d}: nve1 10010(Up L2[10]), 10020(Up L2[20]), 50001(Up L3[PROD])`,
        'show interface nve1': isSpine
          ? `Device ${d}: No interface nve1 (Spine acts as underlay IP ECMP transit + EVPN RR)`
          : `Device ${d}: nve1 is up, line protocol is up, VTEP source loopback0 (${DEVICE_VTEP_IPS[d]})`,
        'show bgp l2vpn evpn': `Device ${d}: BGP L2VPN EVPN table nominal (RD/RT aligned)`,
        'show bgp l2vpn evpn summary': isSpine
          ? `Device ${d} (RR): Clients Leaf-101..Border-202 Established (6/6)`
          : `Device ${d}: Spine-01 (172.16.0.1) Established, Spine-02 (172.16.0.2) Established`,
        'show bgp l2vpn evpn route-type 2': `Device ${d}: Type-2 MAC+IP routes synced for L2VNI 10010/10020`,
        'show bgp l2vpn evpn route-type 3': `Device ${d}: Type-3 IMET routes synced for L2VNI 10010/10020`,
        'show bgp l2vpn evpn route-type 5': `Device ${d}: Type-5 192.168.100.0/24 via Border-201 (L3VNI 50001)`,
        'show l2route evpn mac-ip all': isSpine ? `Device ${d}: L2RIB inactive on pure RR` : `Device ${d}: L2RIB MAC-IP entries nominal, seq 0-1`,
        'show ip arp suppression-cache detail': isSpine ? `Device ${d}: N/A on Spine RR` : `Device ${d}: ARP suppression cache synced with EVPN Type-2`,
        'show mac address-table': isSpine ? `Device ${d}: Routed underlay only (no local L2 VLAN MAC table)` : `Device ${d}: VLAN 10/20 MAC entries nominal`,
        'show ip arp': isSpine ? `Device ${d}: Underlay spine p2p ARP nominal` : `Device ${d}: Anycast-GW MAC 0000.2222.3333 active`,
        'show ip route': `Device ${d}: Underlay 172.16.0.0/24 reachable${isSpine ? '' : ' & VRF PROD 192.168.100.0/24 reachable'}`,
        'show vrf': isSpine ? `Device ${d}: default & management VRFs only (no tenant VRF on pure RR)` : `Device ${d}: VRF PROD L3VNI 50001 import/export RT 65001:50001`,
        'show interface counters errors': `Device ${d}: 0 CRC, 0 Giants, 0 Drops`
      };
    }
    // Cross-device consistent mission overlays
    if (m.id === 'mis-01-nve-peer-down') {
      deviceOutputs['Leaf-101']['show nve peers'] = '[Leaf-101] nve1 172.16.0.102 ABSENT (underlay /32 missing); 172.16.0.103(Up), 172.16.0.104(Up), 172.16.0.201(Up), 172.16.0.202(Up)';
      deviceOutputs['Leaf-101']['show ip route'] = '[Leaf-101] 172.16.0.102/32 -> NO ROUTE IN UNDERLAY RIB (other VTEPs reachable)';
    } else if (m.id === 'mis-04-type3-imet-missing') {
      deviceOutputs['Leaf-101']['show bgp l2vpn evpn route-type 3'] = '[Leaf-101] L2VNI 10020 IMET peers: 172.16.0.102, 172.16.0.103 (172.16.0.104 ABSENT)';
    } else if (m.id === 'mis-09-bgp-rr-missing-send-ext') {
      deviceOutputs['Leaf-101']['show bgp l2vpn evpn'] = '[Leaf-101] Routes reflected via Spine-02 (172.16.0.2) missing Extended Communities (RT/RMAC stripped)';
    } else if (m.id === 'mis-13-border202-vrf-down') {
      deviceOutputs['Leaf-101']['show nve peers'] = '[Leaf-101] nve1 172.16.0.202 Down (Border-202 NVE down); 172.16.0.102(Up), 172.16.0.201(Up)';
    } else if (m.id === 'mis-15-underlay-bgp-asn-mismatch') {
      deviceOutputs['Spine-01']['show bgp l2vpn evpn summary'] = '[Spine-01 (RR)] Neighbor 172.16.0.103 (Leaf-103) State: Active (NOTIFICATION: Bad Peer AS); other clients Established';
    }
    // Apply primary mission fault device outputs
    for (const [cmd, text] of Object.entries(m.out)) {
      deviceOutputs[m.dev][cmd] = `[${m.dev}] ${text}`;
    }
    return {
      id: m.id,
      title: m.title,
      devices: [...EVPN_CONSOLE_DEVICES],
      faultDevice: m.dev,
      keyCommands: [m.keyCmd],
      expectedEvidence: [m.evTag],
      deviceOutputs,
      rootCauses: [
        { id: 'rc-correct', label: m.rc, correct: true },
        { id: 'rc-wrong-1', label: 'Hardware ASIC TCAM exhaustion across all Spine switches', correct: false },
        { id: 'rc-wrong-2', label: 'STP TCN storm disabling VXLAN UDP port 4789 on hosts', correct: false }
      ],
      fixes: [
        { id: 'fix-correct', label: m.fix, correct: true },
        { id: 'fix-wrong-1', label: 'Reload all Spine switches simultaneously without maintenance window', correct: false },
        { id: 'fix-wrong-2', label: 'Disable BGP EVPN and fall back to static flood-and-learn', correct: false }
      ],
      verifications: [
        { id: 'ver-correct', label: m.ver, correct: true },
        { id: 'ver-wrong-1', label: 'clear bgp l2vpn evpn * soft-in-only', correct: false }
      ]
    };
  });

  function createEvpnConsoleSession(missionId) {
    const m = EVPN_CONSOLE_MISSIONS.find((x) => x.id === missionId);
    if (!m) return { valid: false, error: `UNKNOWN_MISSION: ${missionId}` };
    return {
      valid: true,
      missionId: m.id,
      devices: [...m.devices],
      history: [],
      discoveredEvidence: [],
      wastedCommands: 0
    };
  }

  function resetEvpnConsoleSession(session) {
    if (!session || !session.missionId) return { valid: false, error: 'INVALID_SESSION' };
    return createEvpnConsoleSession(session.missionId);
  }

  function runEvpnConsoleCommand(session, rawCmd, deviceName) {
    if (!session || !session.valid) return { ok: false, error: 'INVALID_SESSION' };
    const m = EVPN_CONSOLE_MISSIONS.find((x) => x.id === session.missionId);
    if (!m) return { ok: false, error: 'UNKNOWN_MISSION' };

    const dev = deviceName || m.devices[0];
    if (!m.devices.includes(dev)) {
      return { ok: false, error: `UNKNOWN_DEVICE: ${dev}` };
    }
    const cmd = String(rawCmd ?? '').trim().toLowerCase();
    if (!cmd) return { ok: false, error: 'EMPTY_COMMAND' };

    if (!EVPN_WHITELIST_COMMANDS.includes(cmd)) {
      return {
        ok: false,
        error: `READ_ONLY_CONSOLE: Command "${cmd}" blocked. Only whitelisted read-only show/help commands are permitted.`
      };
    }

    if (cmd === 'help') {
      return {
        ok: true,
        device: dev,
        command: cmd,
        output: `Whitelisted read-only commands:\n${EVPN_WHITELIST_COMMANDS.join('\n')}`
      };
    }

    const out = m.deviceOutputs[dev][cmd] || `[${dev}] No output`;
    const foundEvidence = [];
    if (dev === m.faultDevice && m.keyCommands.includes(cmd)) {
      for (const tag of m.expectedEvidence) {
        if (!session.discoveredEvidence.includes(tag)) {
          session.discoveredEvidence.push(tag);
          foundEvidence.push(tag);
        }
      }
    } else {
      session.wastedCommands++;
    }

    session.history.push({ device: dev, command: cmd, output: out, foundEvidence });
    return { ok: true, device: dev, command: cmd, output: out, foundEvidence };
  }

  function evaluateEvpnConsoleDiagnosis(session, opts = {}) {
    if (!session || !session.valid) return { valid: false, error: 'INVALID_SESSION' };
    const m = EVPN_CONSOLE_MISSIONS.find((x) => x.id === session.missionId);
    if (!m) return { valid: false, error: 'UNKNOWN_MISSION' };

    const rcOk = m.rootCauses.some((r) => r.id === opts.selectedRootCause && r.correct);
    const fixOk = m.fixes.some((f) => f.id === opts.selectedFix && f.correct);
    const verOk = m.verifications.some((v) => v.id === opts.selectedVerification && v.correct);

    const evRatio = m.expectedEvidence.length
      ? session.discoveredEvidence.length / m.expectedEvidence.length
      : 1;
    const evidenceScore = Math.round(evRatio * 25);
    const efficiencyScore = Math.max(0, 15 - session.wastedCommands * 2);
    const totalScore = Math.min(100, Math.max(0, evidenceScore + efficiencyScore + (rcOk ? 30 : 0) + (fixOk ? 20 : 0) + (verOk ? 10 : 0)));
    const grade = totalScore >= 85 ? 'PRINCIPAL_READY' : totalScore >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE';

    return {
      valid: true,
      missionId: m.id,
      totalScore,
      grade,
      evidenceScore,
      efficiencyScore,
      discoveredEvidence: [...session.discoveredEvidence],
      rootCauseCorrect: rcOk,
      fixCorrect: fixOk,
      verificationCorrect: verOk,
      rootCauseReveal: m.rootCauses.find((r) => r.correct).label
    };
  }

  // =========================================================================
  // TOOL 10: SENIOR EVPN INCIDENT CHALLENGE (6 TIMED CHALLENGES)
  // =========================================================================
  const EVPN_CHALLENGE_CASES = [
    {
      id: 'evpn-ch-01-mtu-blackhole',
      title: 'Challenge 1: Large Payload VXLAN Blackhole After Fabric Expansion',
      businessImpact: 'P1: Database replication stalls across Leaf-101 to Leaf-102 while ICMP pings succeed.',
      symptom: 'Small packets (<1400B) pass, 1500B DF=1 TCP segments drop silently in spine underlay.',
      hypotheses: [
        { id: 'h1', label: 'Underlay MTU too small for 50B VXLAN IPv4 encapsulation overhead', correct: true },
        { id: 'h2', label: 'Anycast Gateway MAC conflict on Spine-01', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show interface counters errors (Spine-01)', valid: true, evidence: 'Giants counter incrementing on Spine-01 Eth1/1 (MTU 1500)' },
        { id: 'p2', label: 'Test DF=1 1450B vs 1500B across VXLAN VTEP path', valid: true, evidence: '1450B succeeds (1500B wire), 1500B drops (1550B > 1500B)' },
        { id: 'p3', label: 'Disable ARP suppression globally', invalid: true, evidence: 'Irrelevant and increases BUM noise' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'Spine-01 new link provisioned at MTU 1500 instead of 9216, dropping 1550B VXLAN frames', correct: true },
        { id: 'rc2', label: 'Missing Type-3 IMET route on Border-201', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Schedule brief drain/update underlay interface MTU to 9216 on Spine-01 & verify', correct: true, disruptive: false },
        { id: 'f2', label: 'Shut down Spine-01 and Spine-02 simultaneously', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Verify MTU 9216 + DF=1 1500B/8950B ping & zero Giant drops', correct: true },
        { id: 'v2', label: 'Check BGP summary only', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Notify DB team of VXLAN underlay MTU bottleneck, drain link, raise to 9216, confirm replication recovery', correct: true },
        { id: 'c2', label: 'Blame application team without checking underlay counters', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Add automated MTU 9216 pre-flight validation gate to spine-leaf provisioning CI', correct: true },
        { id: 'fu2', label: 'Lower all server NIC MTUs to 1200B permanently', correct: false }
      ]
    },
    {
      id: 'evpn-ch-02-missing-l3vni',
      title: 'Challenge 2: Inter-Subnet Traffic Drop on Newly Added Leaf-104',
      businessImpact: 'P1: Workloads on Leaf-104 VLAN 10 cannot reach VLAN 20 servers on Leaf-102.',
      symptom: 'Same-VLAN L2 traffic works, Type-5 and Type-2 routes appear in BGP, but Symmetric IRB drops packets.',
      hypotheses: [
        { id: 'h1', label: 'Leaf-104 missing L3VNI 50001 associate-vrf under NVE or VRF RT import', correct: true },
        { id: 'h2', label: 'UDP port 4789 blocked only for VLAN 20', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show nve vni on Leaf-104', valid: true, evidence: 'L3VNI 50001 associate-vrf missing from nve1' },
        { id: 'p2', label: 'show vrf PROD & show bgp l2vpn evpn route-type 2', valid: true, evidence: 'Routes present in BGP but not usable in VRF PROD FIB' },
        { id: 'p3', label: 'Clear all NVE peers across fabric', invalid: true, evidence: 'Disrupts healthy leaves' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'member vni 50001 associate-vrf omitted on Leaf-104 interface nve1', correct: true },
        { id: 'rc2', label: 'Duplicate MAC freeze on Leaf-102', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Add member vni 50001 associate-vrf on Leaf-104 nve1 and verify VRF FIB install', correct: true, disruptive: false },
        { id: 'f2', label: 'Delete VRF PROD across all leaves', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Confirm show nve vni shows 50001 Up L3[PROD] and inter-subnet ping succeeds', correct: true },
        { id: 'v2', label: 'Verify Loopback0 ping only', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Inform tenant owner of missing L3VNI binding on Leaf-104 and confirm restoration after NVE check', correct: true },
        { id: 'c2', label: 'Advise tenant to move all VMs into one flat VLAN', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Enforce NVE/L3VNI golden config template compliance checks in NDFC/Ansible', correct: true },
        { id: 'fu2', label: 'Disable Symmetric IRB across fabric', correct: false }
      ]
    },
    {
      id: 'evpn-ch-03-rt-leak',
      title: 'Challenge 3: Cross-Tenant Route Leakage Between VRF PROD and VRF DEV',
      businessImpact: 'Security P1: DEV hosts unexpectedly reach PROD database VIPs.',
      symptom: 'VRF PROD routing table contains DEV 10.80.0.0/16 prefixes despite different RDs.',
      hypotheses: [
        { id: 'h1', label: 'Route-Target import misconfiguration in VRF PROD imports DEV RT', correct: true },
        { id: 'h2', label: 'Matching RD alone caused automatic VRF route leaking', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show vrf PROD & show bgp l2vpn evpn route-type 5', valid: true, evidence: 'VRF PROD imports RT 65001:50080 (DEV)' },
        { id: 'p2', label: 'Verify RD vs RT policy on Leaf-101 and Border-201', valid: true, evidence: 'RT import list contains unintended foreign RT' },
        { id: 'p3', label: 'Change RD only without touching RT', invalid: true, evidence: 'RD change never stops RT-authorized import' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'Foreign RT 65001:50080 added to VRF PROD import policy, authorizing cross-tenant import', correct: true },
        { id: 'rc2', label: 'Underlay OSPF area mismatch', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Remove unintended RT 65001:50080 from VRF PROD import list after impact review', correct: true, disruptive: false },
        { id: 'f2', label: 'Shutdown Border-201 immediately during business hours', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Verify show ip route vrf PROD no longer contains 10.80.0.0/16', correct: true },
        { id: 'v2', label: 'Check show version', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Escalate to Security/SecOps with exact leaked prefixes, remediate RT policy, confirm isolation', correct: true },
        { id: 'c2', label: 'Ignore since RD values are distinct', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Implement automated RD/RT tenant-isolation linter in CI/CD pipeline', correct: true },
        { id: 'fu2', label: 'Use identical RTs across all VRFs', correct: false }
      ]
    },
    {
      id: 'evpn-ch-04-dup-mac',
      title: 'Challenge 4: Frequent Workload Packet Loss & MAC Freeze Alert',
      businessImpact: 'P2: Critical VM 10.10.10.50 drops traffic intermittently for 3-minute intervals.',
      symptom: 'EVPN Type-2 sequence number jumped to 5 within 60 seconds between Leaf-101 and Leaf-102.',
      hypotheses: [
        { id: 'h1', label: 'Duplicate MAC or L2 loop causing EVPN MAC mobility freeze', correct: true },
        { id: 'h2', label: 'BGP EVPN hold timer expired on Spine-02', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show l2route evpn mac-ip all', valid: true, evidence: 'MAC 0050.5689.1101 Seq 5 DUPLICATE_FROZEN' },
        { id: 'p2', label: 'show mac address-table on Leaf-101 & Leaf-102', valid: true, evidence: 'Same MAC flapping across two non-ESI access ports' },
        { id: 'p3', label: 'Disable duplicate MAC detection permanently', invalid: true, evidence: 'Hides active L2 loop and destabilizes fabric' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'Dual-homed host NICs bridged without LACP/ESI causing rapid MAC moves and NX-OS freeze', correct: true },
        { id: 'rc2', label: 'Type-3 IMET missing', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Disable redundant non-LAG port or provision proper EVPN ESI/vPC LAG, then clear freeze', correct: true, disruptive: false },
        { id: 'f2', label: 'Shut down VLAN 10 SVI globally', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Confirm MAC sequence stabilizes and DUPLICATE_FROZEN clears in l2route', correct: true },
        { id: 'v2', label: 'Check only Spine-01 uptime', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Coordinate with virtualization team to fix host NIC teaming/loop and restore stable path', correct: true },
        { id: 'c2', label: 'Claim fabric VXLAN is broken without checking host ports', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Standardize EVPN ESI / LACP port-channel templates and BPDU Guard on access ports', correct: true },
        { id: 'fu2', label: 'Remove all MAC mobility timers', correct: false }
      ]
    },
    {
      id: 'evpn-ch-05-arp-supp',
      title: 'Challenge 5: Silent VM Migration Causes Unreachable Host After ARP Cache Expiry',
      businessImpact: 'P2: Application servers on Leaf-103 cannot reach migrated VM 10.10.10.88.',
      symptom: 'ARP suppression cache on Leaf-103 still resolves 10.10.10.88 to Leaf-101.',
      hypotheses: [
        { id: 'h1', label: 'Stale ARP suppression / Type-2 entry after silent move without GARP', correct: true },
        { id: 'h2', label: 'Spine-01 missing L2VNI 10010 configuration', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show ip arp suppression-cache detail on Leaf-103 & Leaf-102', valid: true, evidence: 'Leaf-103 cache still points to 172.16.0.101' },
        { id: 'p2', label: 'show bgp l2vpn evpn route-type 2', valid: true, evidence: 'Old Type-2 route still preferred until new VTEP learns MAC+IP' },
        { id: 'p3', label: 'Reload Leaf-103 immediately', invalid: true, evidence: 'Unnecessary full switch outage' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'VM migrated to Leaf-102 silently without sending GARP/ARP, leaving stale ARP suppression cache', correct: true },
        { id: 'rc2', label: 'Border-201 Type-5 prefix filtered', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Trigger GARP / probe from VM on Leaf-102 and clear stale ARP suppression entry', correct: true, disruptive: false },
        { id: 'f2', label: 'Delete VLAN 10 across all leaves', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Confirm Type-2 seq increments to Leaf-102 and ARP suppression cache updates', correct: true },
        { id: 'v2', label: 'Verify Spine-01 interface description', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Explain silent migration behavior to compute team and confirm connectivity restored', correct: true },
        { id: 'c2', label: 'Disable all ARP everywhere', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Ensure hypervisor vMotion sends RARP/GARP on port-group attach', correct: true },
        { id: 'fu2', label: 'Turn off BGP EVPN entirely', correct: false }
      ]
    },
    {
      id: 'evpn-ch-06-asym-irb',
      title: 'Challenge 6: Asymmetric IRB Deployment Fails After Adding Workload VLAN 30',
      businessImpact: 'P2: Newly deployed VLAN 30 workloads cannot communicate with VLAN 10 on Leaf-101.',
      symptom: 'Fabric uses Asymmetric IRB; Leaf-101 only has VLAN 10 while Leaf-104 only has VLAN 30.',
      hypotheses: [
        { id: 'h1', label: 'Asymmetric IRB requires all source & destination L2VNIs on every participating Leaf', correct: true },
        { id: 'h2', label: 'Symmetric IRB requires disabling L3VNI', correct: false }
      ],
      probes: [
        { id: 'p1', label: 'show nve vni on Leaf-101 and Leaf-104', valid: true, evidence: 'Leaf-101 lacks L2VNI 10030; Leaf-104 lacks L2VNI 10010' },
        { id: 'p2', label: 'Verify IRB mode & VRF L3VNI consistency across leaves', valid: true, evidence: 'No L3VNI configured; Asymmetric IRB fails without full VLAN mesh' },
        { id: 'p3', label: 'Change UDP port 4789 to 8472 on Leaf-101 only', invalid: true, evidence: 'Breaks all VXLAN interoperability' }
      ],
      rootCauses: [
        { id: 'rc1', label: 'Asymmetric IRB blackholes inter-subnet traffic when ingress Leaf lacks destination L2VNI 10030', correct: true },
        { id: 'rc2', label: 'Anycast-GW IP mask mismatch', correct: false }
      ],
      recoveryPlans: [
        { id: 'f1', label: 'Provision missing L2VNI symmetrically for immediate fix, then plan Symmetric IRB (L3VNI) migration', correct: true, disruptive: false },
        { id: 'f2', label: 'Shutdown Leaf-104 uplinks', correct: false, disruptive: true }
      ],
      verifications: [
        { id: 'v1', label: 'Verify end-to-end VLAN 10 <-> VLAN 30 reachability and VNI state Up', correct: true },
        { id: 'v2', label: 'Check optical power only', correct: false }
      ],
      businessComms: [
        { id: 'c1', label: 'Communicate Asymmetric IRB scale constraint and roadmap to Symmetric IRB L3VNI', correct: true },
        { id: 'c2', label: 'Deny VLAN 30 deployment permanently', correct: false }
      ],
      followUps: [
        { id: 'fu1', label: 'Standardize fabric on Symmetric IRB with per-tenant L3VNI', correct: true },
        { id: 'fu2', label: 'Remove all SVIs from Leaf switches', correct: false }
      ]
    }
  ];

  function interviewClock(limitSec) {
    const start = Date.now();
    const limit = Math.max(1, toPosInt(limitSec) || 180);
    return () => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const remaining = Math.max(0, limit - elapsed);
      return { elapsed, remaining, expired: elapsed >= limit };
    };
  }

  function scoreEvpnChallenge(opts = {}) {
    const ch = EVPN_CHALLENGE_CASES.find((c) => c.id === opts.challengeId);
    if (!ch) return { valid: false, error: `UNKNOWN_CHALLENGE: ${opts.challengeId}` };

    const mode = ['CHALLENGE', 'GUIDED', 'LEARN', 'TIMED_INTERVIEW'].includes(opts.mode) ? opts.mode : 'CHALLENGE';
    const hintsUsed = Math.max(0, Number(opts.hintsUsed || 0));
    const timeLimitSec = toPosInt(opts.timeLimitSec) || 180;
    const elapsedSec = Math.max(0, Number(opts.elapsedSec || 0));
    const timedOut = Boolean(opts.timedOut) || (mode === 'TIMED_INTERVIEW' && elapsedSec >= timeLimitSec);

    const rawProbes = Array.isArray(opts.probesUsed) ? opts.probesUsed : [];
    const uniqueProbes = [...new Set(rawProbes.map((x) => String(x)))];
    const probeMap = new Map(ch.probes.map((p) => [p.id, p]));
    let hitValid = 0;
    let hitInvalid = 0;
    const ignoredUnknownProbes = [];
    for (const pid of uniqueProbes) {
      const p = probeMap.get(pid);
      if (!p) { ignoredUnknownProbes.push(pid); continue; }
      if (p.valid) hitValid++;
      else if (p.invalid) hitInvalid++;
    }

    const hypOk = ch.hypotheses.some((h) => h.id === opts.hypothesis && h.correct);
    const rcOk = ch.rootCauses.some((r) => r.id === opts.rootCause && r.correct);
    const fixObj = ch.recoveryPlans.find((f) => f.id === opts.recoveryPlan);
    const fixOk = Boolean(fixObj?.correct);
    const verOk = ch.verifications.some((v) => v.id === opts.verificationStep && v.correct);
    const commOk = ch.businessComms.some((c) => c.id === opts.businessComm && c.correct);
    const followOk = ch.followUps.some((fu) => fu.id === opts.followUp && fu.correct);

    const zeroEvidence = hitValid === 0;
    const totalValidProbes = ch.probes.filter((p) => p.valid).length;
    const hypScore = hypOk ? 15 : 0;
    let probeScore = Math.min(20, Math.round((hitValid / Math.max(1, totalValidProbes)) * 20));
    if (hitInvalid > 0) probeScore = Math.max(0, probeScore - hitInvalid * 10);
    const rcScore = rcOk ? 20 : 0;
    const fixScore = fixOk ? 15 : 0;
    const verScore = verOk ? 10 : 0;
    const commScore = commOk ? 10 : 0;
    const followScore = followOk ? 10 : 0;

    const hintPenalty = mode === 'GUIDED' ? Math.min(15, hintsUsed * 5) : 0;
    const timeoutPenalty = timedOut ? 15 : 0;
    const disruptivePenalty = fixObj?.disruptive ? 30 : 0;

    let total = hypScore + probeScore + rcScore + fixScore + verScore + commScore + followScore;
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
      disruptiveActionsFlagged: Boolean(fixObj?.disruptive),
      deduplicatedProbeCount: uniqueProbes.length,
      validProbeCount: hitValid,
      ignoredUnknownProbes,
      breakdown: {
        hypothesis: hypScore,
        probes: probeScore,
        rootCause: rcScore,
        recoveryPlan: fixScore,
        verification: verScore,
        businessComm: commScore,
        followUp: followScore,
        hintPenalty: -hintPenalty,
        timeoutPenalty: -timeoutPenalty,
        disruptivePenalty: -disruptivePenalty
      }
    };
  }

  // =========================================================================
  // INTERACTIVE BROWSER UI RENDERER (#/academy/evpn)
  // =========================================================================
  function renderEvpnTools(work, state, esc, noteOverride) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = noteOverride || EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;
    const L = UI_STRINGS[lang] || UI_STRINGS.en;

    work.innerHTML = `<div id="evpn-tools-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(L.title)}</h2>
        <p><small>${safeEsc(note)}</small></p>
        <div id="evpn-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<button type="button" class="evpn-tab" data-evpn-tab="${n}">${safeEsc(L['tab' + n])}</button>`).join('')}
        </div>
      </article>
      <article id="evpn-panel"></article>
    </div>`;

    const panel = work.querySelector('#evpn-panel');
    const jsonDetails = (obj) => `<details style="margin-top:8px"><summary>${safeEsc(L.raw)}</summary><pre style="white-space:pre-wrap;overflow:auto;max-height:240px;padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(JSON.stringify(obj, null, 2))}</pre></details>`;

    let activeTimer = null;
    const stopTimer = () => {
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
      work.querySelectorAll('.evpn-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.evpnTab) === tab));

      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Spines <input id="ev-sp" type="number" value="2" style="width:55px"></label>
            <label>Leaves <input id="ev-lf" type="number" value="4" style="width:55px"></label>
            <label>Uplinks/Leaf <input id="ev-up" type="number" value="2" style="width:55px"></label>
            <label>Uplink Gbps <input id="ev-upsp" type="number" value="100" style="width:65px"></label>
            <label>Srv/Leaf <input id="ev-srv" type="number" value="24" style="width:55px"></label>
            <label>Srv Gbps <input id="ev-srvsp" type="number" value="25" style="width:55px"></label>
            <label>Redundancy <select id="ev-red"><option value="evpn-esi">evpn-esi</option><option value="vpc-anycast">vpc-anycast</option><option value="standalone">standalone</option></select></label>
            <label>Tenants <input id="ev-ten" type="number" value="4" style="width:55px"></label>
            <label>Growth % <input id="ev-gr" type="number" value="20" style="width:55px"></label>
            <label>Disabled Spines <input id="ev-dsp" type="text" value="" placeholder="e.g. 1" style="width:65px"></label>
            <label>Disabled Leaves <input id="ev-dlf" type="text" value="" placeholder="e.g. 2" style="width:65px"></label>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const r = designEvpnFabric({
            spines: panel.querySelector('#ev-sp').value,
            leaves: panel.querySelector('#ev-lf').value,
            uplinksPerLeaf: panel.querySelector('#ev-up').value,
            uplinkSpeedGbps: panel.querySelector('#ev-upsp').value,
            serversPerLeaf: panel.querySelector('#ev-srv').value,
            serverSpeedGbps: panel.querySelector('#ev-srvsp').value,
            redundancyMode: panel.querySelector('#ev-red').value,
            tenants: panel.querySelector('#ev-ten').value,
            growthPct: panel.querySelector('#ev-gr').value,
            disabledSpines: panel.querySelector('#ev-dsp').value,
            disabledLeaves: panel.querySelector('#ev-dlf').value
          });
          panel.querySelector('#ev-out').innerHTML = r.valid
            ? `${renderFabricSvg(r, L, safeEsc)}<p><strong>Impact:</strong> ${safeEsc(r.maintenanceImpact)} · <strong>Oversub Normal/Worst:</strong> ${r.oversubscriptionNormal}:1 / ${r.oversubscriptionWorstCase}:1 · <strong>ECMP:</strong> ${r.ecmpPathsRemaining}</p><p><small>${safeEsc(r.singleFlowWarning)}</small></p>${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 2) {
        panel.innerHTML = `<h3>${safeEsc(L.tab2)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>VLAN <input id="ev-vlan" type="number" value="10" style="width:60px"></label>
            <label>L2VNI <input id="ev-l2v" type="number" value="10010" style="width:75px"></label>
            <label>L3VNI <input id="ev-l3v" type="number" value="50001" style="width:75px"></label>
            <label>Underlay <select id="ev-fam"><option value="ipv4">ipv4 (50B)</option><option value="ipv6">ipv6 (70B)</option></select></label>
            <label>Payload B <input id="ev-pay" type="number" value="1500" style="width:70px"></label>
            <label>Fabric MTU <input id="ev-mtu" type="number" value="9000" style="width:70px"></label>
            <label><input id="ev-odot" type="checkbox"> +Outer 802.1Q</label>
            <label><input id="ev-idot" type="checkbox"> +Inner 802.1Q</label>
            <label><input id="ev-fcs" type="checkbox"> +FCS</label>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const r = exploreVxlanEncapsulation({
            vlan: panel.querySelector('#ev-vlan').value,
            l2vni: panel.querySelector('#ev-l2v').value,
            l3vni: panel.querySelector('#ev-l3v').value,
            underlayFamily: panel.querySelector('#ev-fam').value,
            innerPayloadBytes: panel.querySelector('#ev-pay').value,
            fabricMtuBytes: panel.querySelector('#ev-mtu').value,
            includeOuterDot1q: panel.querySelector('#ev-odot').checked,
            includeInnerDot1q: panel.querySelector('#ev-idot').checked,
            includeFcs: panel.querySelector('#ev-fcs').checked
          });
          panel.querySelector('#ev-out').innerHTML = r.valid
            ? `<p><strong>Overhead:</strong> ${r.totalOverheadBytes}B (base ${r.baseOverheadBytes}B) · <strong>Wire Total:</strong> ${r.totalEncapsulatedBytes}B · <strong>MTU Fits:</strong> ${r.mtuFits} · <strong>Blackhole Risk:</strong> ${r.pmtudBlackholeRisk}</p><ul>${r.layers.map((x) => `<li><b>${safeEsc(x.name)} (${x.bytes}B):</b> ${safeEsc(x.details)}</li>`).join('')}</ul>${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 3) {
        let cur = EVPN_ROUTE_RECORDS[0];
        const drawRt = () => {
          panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="ev-rt-rec">${EVPN_ROUTE_RECORDS.map((r) => `<option value="${r.id}" ${r.id === cur.id ? 'selected' : ''}>${safeEsc(r.id)} (Type ${r.routeType})</option>`).join('')}</select>
              <label>Type <select id="ev-rt-type">${[1, 2, 3, 4, 5].map((t) => `<option value="${t}" ${t === cur.routeType ? 'selected' : ''}>Type ${t}</option>`).join('')}</select></label>
              <label><input id="ev-rt-imp" type="checkbox" ${cur.importEligible ? 'checked' : ''}> Import Eligible</label>
              <label><input id="ev-rt-fib" type="checkbox" ${cur.usableForForwarding ? 'checked' : ''}> Usable in FIB</label>
              <button type="button" id="ev-go">${safeEsc(L.run)}</button>
            </div>
            <p><code>RD=${safeEsc(cur.rd)} | RT=${safeEsc(cur.rt)} | NH=${safeEsc(cur.nextHop)} | ${safeEsc(cur.endpointSummary)}</code></p>
            <div id="ev-out"></div>`;
          const run = () => {
            const r = interpretEvpnRoute({
              recordId: cur.id,
              routeType: panel.querySelector('#ev-rt-type').value,
              purpose: cur.purpose,
              originDevice: cur.originDevice,
              tenantContext: cur.tenantContext,
              rd: cur.rd,
              rt: cur.rt,
              nextHop: cur.nextHop,
              endpointSummary: cur.endpointSummary,
              importEligible: panel.querySelector('#ev-rt-imp').checked,
              usableForForwarding: panel.querySelector('#ev-rt-fib').checked
            });
            panel.querySelector('#ev-out').innerHTML = `<p><strong>${safeEsc(L.scoreLbl)}:</strong> ${r.score}/100 · <strong>Status:</strong> ${safeEsc(r.statusFlag)}</p><p>${safeEsc(r.explanation)}</p>${jsonDetails(r)}`;
          };
          panel.querySelector('#ev-rt-rec').onchange = () => {
            cur = EVPN_ROUTE_RECORDS.find((x) => x.id === panel.querySelector('#ev-rt-rec').value) || EVPN_ROUTE_RECORDS[0];
            drawRt();
          };
          panel.querySelector('#ev-go').onclick = run;
          run();
        };
        drawRt();
      } else if (tab === 4) {
        panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>VRF <input id="ev-vrf" type="text" value="TENANT-PROD" style="width:110px"></label>
            <label>L3VNI <input id="ev-lvni" type="number" value="50001" style="width:75px"></label>
            <label>Import RTs <input id="ev-imp" type="text" value="65001:50001" style="width:140px"></label>
            <label>Export RTs <input id="ev-exp" type="text" value="65001:50001" style="width:140px"></label>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const r = simulateRdRtImport({
            vrfName: panel.querySelector('#ev-vrf').value,
            localL3Vni: panel.querySelector('#ev-lvni').value,
            importRts: panel.querySelector('#ev-imp').value.split(',').map((s) => s.trim()).filter(Boolean),
            exportRts: panel.querySelector('#ev-exp').value.split(',').map((s) => s.trim()).filter(Boolean),
            routes: [
              { prefix: '192.168.100.0/24', rd: '172.16.0.201:3', rt: ['65001:50001'], nextHopReachable: true, vniPresent: true, isExternalType5: true },
              { prefix: '10.80.0.0/16', rd: '172.16.0.101:1', rt: ['65001:50080'], nextHopReachable: true, vniPresent: true, rdMatchesLocal: true },
              { prefix: '10.99.0.0/16', rd: '172.16.0.202:3', rt: ['65001:50001'], nextHopReachable: false, vniPresent: true, isExternalType5: true }
            ]
          });
          panel.querySelector('#ev-out').innerHTML = r.valid
            ? `<p><strong>Imported:</strong> ${r.importedCount}/${r.results.length} · <strong>Usable in FIB:</strong> ${r.usableCount}</p><ul>${r.results.map((x) => `<li><code>${safeEsc(x.prefix)}</code>: ${safeEsc(x.importDecision)} / ${safeEsc(x.forwardingEligibility)}</li>`).join('')}</ul>${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 5) {
        let stepIdx = 0;
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ev-irb-sc">${IRB_TOPOLOGY_PRESETS.map((p) => `<option value="${p.id}">${safeEsc(p.label)}</option>`).join('')}</select>
            <select id="ev-irb-mode"><option value="symmetric">symmetric</option><option value="asymmetric">asymmetric</option></select>
            <label><input id="ev-irb-rvlan" type="checkbox"> Remote Leaf has Dst L2VNI</label>
            <button type="button" id="ev-irb-step">${safeEsc(L.nextStepBtn)}</button>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const r = walkIrbPacket({
            scenarioId: panel.querySelector('#ev-irb-sc').value,
            irbMode: panel.querySelector('#ev-irb-mode').value,
            remoteLeafHasDstL2Vni: panel.querySelector('#ev-irb-rvlan').checked,
            currentStepIndex: stepIdx
          });
          panel.querySelector('#ev-out').innerHTML = `<p><strong>Outcome:</strong> ${safeEsc(r.outcome)} · <strong>Step:</strong> ${r.currentStepIndex + 1}/${r.stages.length}</p><ol>${r.stages.map((s, i) => `<li style="${i === r.currentStepIndex ? 'font-weight:700' : ''}">${safeEsc(s.stage)}: ${safeEsc(s.detail)}</li>`).join('')}</ol>${jsonDetails(r)}`;
        };
        panel.querySelector('#ev-irb-step').onclick = () => { stepIdx++; run(); };
        panel.querySelector('#ev-irb-sc').onchange = () => { stepIdx = 0; run(); };
        panel.querySelector('#ev-irb-mode').onchange = () => { stepIdx = 0; run(); };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 6) {
        panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ev-bum-mode"><option value="ingress-replication">ingress-replication</option><option value="multicast-underlay">multicast-underlay</option></select>
            <select id="ev-bum-pkt"><option value="arp-request">arp-request</option><option value="broadcast-non-arp">broadcast-non-arp</option><option value="unknown-unicast">unknown-unicast</option><option value="multicast">multicast</option></select>
            <label><input id="ev-bum-supp" type="checkbox" checked> ARP Suppression</label>
            <label><input id="ev-bum-hit" type="checkbox" checked> ARP Cache Hit</label>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const r = simulateBumAndArp({
            vtepList: ['Leaf-101', 'Leaf-102', 'Leaf-103', 'Leaf-104'],
            vni: 10010,
            mode: panel.querySelector('#ev-bum-mode').value,
            sourceVtep: 'Leaf-101',
            packetType: panel.querySelector('#ev-bum-pkt').value,
            arpSuppressionEnabled: panel.querySelector('#ev-bum-supp').checked,
            arpCacheHit: panel.querySelector('#ev-bum-hit').checked
          });
          panel.querySelector('#ev-out').innerHTML = `<p><strong>Reason:</strong> ${safeEsc(r.floodReason)} · <strong>Fabric Replicated Packets:</strong> ${r.replicationPacketCount} · <strong>ARP Local:</strong> ${r.arpHandledLocally}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 7) {
        panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ev-mob-preset">
              <option value="normal">Normal Move (Leaf-101 -> Leaf-102)</option>
              <option value="freeze">Duplicate MAC Freeze (5 moves <180s)</option>
              <option value="stale">Stale Remote Cache</option>
            </select>
            <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ev-out"></div>`;
        const run = () => {
          const p = panel.querySelector('#ev-mob-preset').value;
          const events = p === 'freeze'
            ? [
                { timeSec: 10, leaf: 'Leaf-102', action: 'move' },
                { timeSec: 20, leaf: 'Leaf-101', action: 'move' },
                { timeSec: 30, leaf: 'Leaf-102', action: 'move' },
                { timeSec: 40, leaf: 'Leaf-101', action: 'move' },
                { timeSec: 50, leaf: 'Leaf-102', action: 'move' }
              ]
            : p === 'stale'
              ? [{ timeSec: 10, leaf: 'Leaf-102', action: 'move' }, { timeSec: 15, leaf: 'Leaf-103', action: 'stale-remote-cache' }]
              : [{ timeSec: 10, leaf: 'Leaf-102', action: 'garp' }];
          const r = simulateMacMobility({ initialLocation: 'Leaf-101', events });
          panel.querySelector('#ev-out').innerHTML = `<p><strong>Status:</strong> ${safeEsc(r.status)} · <strong>Seq:</strong> ${r.sequenceNumber} · <strong>Location:</strong> ${safeEsc(r.currentLocation)}</p><p><small>${safeEsc(r.vendorTimerNote)}</small></p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 8) {
        panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
          <div style="display:grid;gap:4px;margin-bottom:8px">${REACHABILITY_DIMENSIONS.map((d) => `<label style="display:flex;justify-content:space-between;font-size:0.85em"><span>${safeEsc(d)}</span><select class="ev-dim-sel" data-dim="${d}"><option value="ok">ok</option><option value="fail">fail</option><option value="unknown">unknown</option><option value="unsupported">unsupported</option></select></label>`).join('')}</div>
          <button type="button" id="ev-go">${safeEsc(L.run)}</button>
          <div id="ev-out"></div>`;
        const run = () => {
          const input = {};
          panel.querySelectorAll('.ev-dim-sel').forEach((s) => { input[s.dataset.dim] = s.value; });
          const r = evaluateEvpnReachability(input);
          panel.querySelector('#ev-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Failed:</strong> ${r.failedLayers.length} · <strong>Unknown:</strong> ${r.unknownLayers.length}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ev-go').onclick = run;
        run();
      } else if (tab === 9) {
        let session = createEvpnConsoleSession(EVPN_CONSOLE_MISSIONS[0].id);
        const drawCon = () => {
          const m = EVPN_CONSOLE_MISSIONS.find((x) => x.id === session.missionId);
          panel.innerHTML = `<h3>${safeEsc(L.tab9)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <label>${safeEsc(L.missionLbl)} <select id="ev-con-mis">${EVPN_CONSOLE_MISSIONS.map((x) => `<option value="${x.id}" ${x.id === m.id ? 'selected' : ''}>${safeEsc(x.title)}</option>`).join('')}</select></label>
              <label>${safeEsc(L.deviceLbl)} <select id="ev-con-dev">${m.devices.map((d) => `<option value="${d}">${safeEsc(d)}</option>`).join('')}</select></label>
              <label>${safeEsc(L.commandLbl)} <input id="ev-con-cmd" type="text" value="help" style="width:210px"></label>
              <button type="button" id="ev-con-exec">${safeEsc(L.execute)}</button>
              <button type="button" id="ev-con-reset">${safeEsc(L.reset)}</button>
            </div>
            <div id="ev-con-ev" style="font-size:0.85em;margin-bottom:6px"><b>${safeEsc(L.evidenceLbl)}:</b> <span id="ev-con-ev-txt">none</span></div>
            <pre id="ev-con-log" style="max-height:180px;overflow:auto;padding:8px;border-radius:6px;background:rgba(0,0,0,.3)"></pre>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
              <select id="ev-con-rc">${m.rootCauses.map((r) => `<option value="${r.id}">${safeEsc(r.label)}</option>`).join('')}</select>
              <select id="ev-con-fx">${m.fixes.map((f) => `<option value="${f.id}">${safeEsc(f.label)}</option>`).join('')}</select>
              <select id="ev-con-vr">${m.verifications.map((v) => `<option value="${v.id}">${safeEsc(v.label)}</option>`).join('')}</select>
              <button type="button" id="ev-con-sub">${safeEsc(L.submitBtn)}</button>
            </div>
            <div id="ev-out"></div>`;
          const refresh = () => {
            panel.querySelector('#ev-con-ev-txt').textContent = session.discoveredEvidence.length ? session.discoveredEvidence.join(', ') : 'none';
            panel.querySelector('#ev-con-log').textContent = session.history.map((h) => `[${h.device}]# ${h.command}\n${h.output}`).join('\n\n');
          };
          panel.querySelector('#ev-con-exec').onclick = () => {
            const res = runEvpnConsoleCommand(session, panel.querySelector('#ev-con-cmd').value, panel.querySelector('#ev-con-dev').value);
            if (!res.ok) {
              panel.querySelector('#ev-out').innerHTML = `<p style="color:#ef4444">${safeEsc(res.error)}</p>`;
            } else {
              if (res.command === 'help') {
                panel.querySelector('#ev-con-log').textContent = res.output;
                return;
              }
              panel.querySelector('#ev-out').innerHTML = '';
            }
            refresh();
          };
          panel.querySelector('#ev-con-sub').onclick = () => {
            const ev = evaluateEvpnConsoleDiagnosis(session, {
              selectedRootCause: panel.querySelector('#ev-con-rc').value,
              selectedFix: panel.querySelector('#ev-con-fx').value,
              selectedVerification: panel.querySelector('#ev-con-vr').value
            });
            panel.querySelector('#ev-out').innerHTML = `<p><strong>${safeEsc(L.scoreLbl)}:</strong> ${ev.totalScore}/100 (${safeEsc(ev.grade)}) · <strong>Root Cause:</strong> ${safeEsc(ev.rootCauseReveal)}</p>${jsonDetails(ev)}`;
          };
          panel.querySelector('#ev-con-mis').onchange = () => { session = createEvpnConsoleSession(panel.querySelector('#ev-con-mis').value); drawCon(); };
          panel.querySelector('#ev-con-reset').onclick = () => { session = resetEvpnConsoleSession(session); drawCon(); };
          refresh();
        };
        drawCon();
      } else {
        let activeCh = EVPN_CHALLENGE_CASES[0];
        let activeMode = 'CHALLENGE';
        let selectedLimitSec = 180;
        let hintsUsed = 0;
        let submitted = false;
        let attemptSeq = 0;
        const drawCh = () => {
          stopTimer();
          hintsUsed = 0;
          submitted = false;
          const attemptKey = `${activeCh.id}-${activeMode}-${++attemptSeq}-${Date.now()}`;
          panel.innerHTML = `<h3>${safeEsc(L.tab10)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="ev-ch-sel">${EVPN_CHALLENGE_CASES.map((c) => `<option value="${c.id}" ${c.id === activeCh.id ? 'selected' : ''}>${safeEsc(c.title)}</option>`).join('')}</select>
              <select id="ev-ch-mode">
                <option value="CHALLENGE" ${activeMode === 'CHALLENGE' ? 'selected' : ''}>${safeEsc(L.modeChallenge)}</option>
                <option value="GUIDED" ${activeMode === 'GUIDED' ? 'selected' : ''}>${safeEsc(L.modeGuided)}</option>
                <option value="LEARN" ${activeMode === 'LEARN' ? 'selected' : ''}>${safeEsc(L.modeLearn)}</option>
                <option value="TIMED_INTERVIEW" ${activeMode === 'TIMED_INTERVIEW' ? 'selected' : ''}>${safeEsc(L.modeTimed)}</option>
              </select>
              ${activeMode === 'TIMED_INTERVIEW' ? `<select id="ev-ch-limit"><option value="180" ${selectedLimitSec === 180 ? 'selected' : ''}>3 ${safeEsc(L.minLbl)}</option><option value="300" ${selectedLimitSec === 300 ? 'selected' : ''}>5 ${safeEsc(L.minLbl)}</option><option value="600" ${selectedLimitSec === 600 ? 'selected' : ''}>10 ${safeEsc(L.minLbl)}</option></select>` : ''}
              ${activeMode === 'GUIDED' ? `<button type="button" id="ev-ch-hint">${safeEsc(L.hintBtn)}</button>` : ''}
              <button type="button" id="ev-ch-reset">${safeEsc(L.retryBtn)}</button>
              <span id="ev-ch-timer" style="align-self:center;font-weight:700"></span>
            </div>
            <p><strong>${safeEsc(activeCh.businessImpact)}</strong> <em>${safeEsc(activeCh.symptom)}</em></p>
            <div id="ev-ch-hint-box" style="margin-bottom:6px;font-size:0.88em"></div>
            <div id="ev-ch-form" style="display:grid;gap:8px;font-size:0.9em">
              <div><b>${safeEsc(L.hypLbl)}:</b><br>${activeCh.hypotheses.map((h) => `<label><input type="radio" name="ev-hyp" value="${h.id}"> ${safeEsc(h.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.probesLbl)}:</b><br>${activeCh.probes.map((p) => `<label><input type="checkbox" class="ev-ch-probe" value="${safeEsc(p.id)}"> ${safeEsc(p.label)}${activeMode === 'LEARN' ? ` <small>— ${safeEsc(p.evidence)}</small>` : ''}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.rcLbl)}:</b><br>${activeCh.rootCauses.map((r) => `<label><input type="radio" name="ev-rc" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.fixLbl)}:</b><br>${activeCh.recoveryPlans.map((f) => `<label><input type="radio" name="ev-fix" value="${f.id}"> ${safeEsc(f.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.verLbl)}:</b><br>${activeCh.verifications.map((v) => `<label><input type="radio" name="ev-ver" value="${v.id}"> ${safeEsc(v.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.commLbl)}:</b><br>${activeCh.businessComms.map((c) => `<label><input type="radio" name="ev-comm" value="${c.id}"> ${safeEsc(c.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.followLbl)}:</b><br>${activeCh.followUps.map((fu) => `<label><input type="radio" name="ev-fu" value="${fu.id}"> ${safeEsc(fu.label)}</label><br>`).join('')}</div>
            </div>
            <button type="button" id="ev-ch-submit" style="margin-top:8px">${safeEsc(L.submitBtn)}</button>
            <div id="ev-out" style="margin-top:8px"></div>`;
          const lockForm = () => {
            panel.querySelectorAll('#ev-ch-form input, #ev-ch-submit, #ev-ch-hint').forEach((el) => { el.disabled = true; });
          };
          const clock = interviewClock(selectedLimitSec);
          const submit = () => {
            if (submitted) return;
            submitted = true;
            stopTimer();
            lockForm();
            const probesUsed = [...panel.querySelectorAll('.ev-ch-probe:checked')].map((el) => el.value);
            const finalElapsed = activeMode === 'TIMED_INTERVIEW' ? clock().elapsed : 0;
            const r = scoreEvpnChallenge({
              challengeId: activeCh.id,
              mode: activeMode,
              hintsUsed,
              elapsedSec: finalElapsed,
              timeLimitSec: selectedLimitSec,
              hypothesis: panel.querySelector('input[name="ev-hyp"]:checked')?.value,
              probesUsed,
              rootCause: panel.querySelector('input[name="ev-rc"]:checked')?.value,
              recoveryPlan: panel.querySelector('input[name="ev-fix"]:checked')?.value,
              verificationStep: panel.querySelector('input[name="ev-ver"]:checked')?.value,
              businessComm: panel.querySelector('input[name="ev-comm"]:checked')?.value,
              followUp: panel.querySelector('input[name="ev-fu"]:checked')?.value
            });
            try {
              const rec = JSON.parse(localStorage.getItem('sne_academy_v1') || '{}');
              const hist = Array.isArray(rec.evpnHistory) ? rec.evpnHistory : [];
              if (!hist.some((h) => h.attemptKey === attemptKey)) {
                rec.evpnHistory = [{ attemptKey, id: activeCh.id, mode: activeMode, score: r.totalScore, grade: r.grade, elapsedSec: finalElapsed, timeLimitSec: activeMode === 'TIMED_INTERVIEW' ? selectedLimitSec : null, timedOut: r.timedOut, ts: new Date().toISOString() }, ...hist].slice(0, 20);
                localStorage.setItem('sne_academy_v1', JSON.stringify(rec));
              }
            } catch { /* ignore storage errors */ }
            panel.querySelector('#ev-out').innerHTML = `<p><strong>${safeEsc(L.modeLbl)}:</strong> ${safeEsc(r.mode)} · <strong>${safeEsc(L.scoreLbl)}:</strong> ${r.totalScore}/100 · <strong>${safeEsc(L.gradeLbl)}:</strong> ${safeEsc(r.grade)}${r.timedOut ? ` · <b>${safeEsc(L.timedOut)}</b>` : ''}${r.zeroEvidence ? ` (${safeEsc(L.cappedLbl)})` : ''}</p><p><small>${safeEsc(L.lockedNote)}</small></p>${jsonDetails(r)}`;
          };
          if (activeMode === 'TIMED_INTERVIEW') {
            const tEl = panel.querySelector('#ev-ch-timer');
            const tick = () => {
              if (panel.isConnected === false) { stopTimer(); return; }
              const { remaining: rem, expired } = clock();
              if (tEl) tEl.textContent = `${L.remaining}: ${rem}s`;
              if (expired) submit();
            };
            activeTimer = setInterval(tick, 1000);
            tick();
          }
          if (panel.querySelector('#ev-ch-limit')) {
            panel.querySelector('#ev-ch-limit').onchange = () => { selectedLimitSec = Number(panel.querySelector('#ev-ch-limit').value) || 180; drawCh(); };
          }
          if (panel.querySelector('#ev-ch-hint')) {
            panel.querySelector('#ev-ch-hint').onclick = () => {
              if (submitted) return;
              hintsUsed++;
              panel.querySelector('#ev-ch-hint-box').innerHTML = `<em>#${hintsUsed}: ${safeEsc(L.hintText)}</em>`;
            };
          }
          panel.querySelector('#ev-ch-reset').onclick = drawCh;
          panel.querySelector('#ev-ch-sel').onchange = () => {
            activeCh = EVPN_CHALLENGE_CASES.find((c) => c.id === panel.querySelector('#ev-ch-sel').value) || EVPN_CHALLENGE_CASES[0];
            drawCh();
          };
          panel.querySelector('#ev-ch-mode').onchange = () => { activeMode = panel.querySelector('#ev-ch-mode').value; drawCh(); };
          panel.querySelector('#ev-ch-submit').onclick = () => submit();
        };
        drawCh();
      }
    };

    work.querySelectorAll('.evpn-tab').forEach((b) => {
      b.onclick = () => drawTab(Number(b.dataset.evpnTab));
    });
    drawTab(1);
  }

  return {
    EDUCATIONAL_NOTE,
    UI_STRINGS,
    FABRIC_REDUNDANCY_MODES,
    EVPN_ROUTE_RECORDS,
    IRB_TOPOLOGY_PRESETS,
    BUM_MODES,
    BUM_PACKETS,
    REACHABILITY_DIMENSIONS,
    EVPN_CONSOLE_DEVICES,
    EVPN_WHITELIST_COMMANDS,
    EVPN_CONSOLE_MISSIONS,
    EVPN_CHALLENGE_CASES,
    designEvpnFabric,
    exploreVxlanEncapsulation,
    interpretEvpnRoute,
    simulateRdRtImport,
    walkIrbPacket,
    simulateBumAndArp,
    simulateMacMobility,
    evaluateEvpnReachability,
    createEvpnConsoleSession,
    resetEvpnConsoleSession,
    runEvpnConsoleCommand,
    evaluateEvpnConsoleDiagnosis,
    interviewClock,
    scoreEvpnChallenge,
    renderEvpnTools
  };
});
