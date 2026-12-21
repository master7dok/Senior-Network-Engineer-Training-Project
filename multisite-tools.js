/**
 * Multi-Site DC, DCI, NDFC & DR Engineering Workbench (#/academy/multisite).
 * 100% offline UMD module (zero fetch, zero eval, zero new Function; browser + Node testable).
 *
 * EuroForge Reference Environment:
 *  - Sites: DC-ALPHA (site 100), DC-BETA (site 200), DR-GAMMA (site 300)
 *  - Devices: ALPHA/BETA/GAMMA Spines/Leaves/BGWs, FW-ALPHA-HA/FW-BETA-HA, ISN-RS-01/02
 *  - DCI Carriers & SRLGs: DCI-CARRIER-A (SRLG-FIBER-NORTH), DCI-CARRIER-B (SRLG-FIBER-SOUTH)
 *  - Tenants: TENANT-ERP (L3VNI 50100, stretched L2VNI 10110), TENANT-OT-WMS (L3VNI 50200), TENANT-SHARED (L3VNI 50900)
 *  - Management: ND-CLUSTER-01, MSD-EUROFORGE
 *
 * Implements 10 stateful Multi-Site & DR engineering tools:
 *  1. Multi-Site Topology & SRLG Failure Designer (`designMultiSiteTopology`, `renderMultiSiteSvg`)
 *  2. DCI Capacity & Replication Window Calculator (`calculateDciCapacityAndReplication`)
 *  3. BGW Failure & Tracking Simulator (`BGW_FAILURE_SCENARIOS`, `simulateBgwFailure`)
 *  4. Inter-Site Packet Walk & Challenge (`INTERSITE_WALK_PRESETS`, `walkInterSitePacket`)
 *  5. Multi-Site Route Propagation & RD/RT Simulator (`simulateMultiSiteRoutePropagation`)
 *  6. NDFC 5-State Intent & Drift Simulator (`simulateNdfcIntentCompliance`)
 *  7. NDFC Synthetic API Workflow Explorer (`simulateNdfcApiWorkflow`)
 *  8. GIR & Maintenance Readiness Gate (`evaluateMaintenanceReadiness`)
 *  9. Stateful DR & Failback Decision Simulator (`simulateDrDecision`)
 * 10. Senior Multi-Site Incident Commander (`MULTISITE_INCIDENT_CASES`, `scoreIncidentCommander`, `interviewClock`)
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.MULTISITE_TOOLS = api;
    root.renderMultisiteTools = api.renderMultisiteTools;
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
    en: 'Simplified educational model — does NOT replace live NX-OS/Nexus Dashboard/DCI hardware verification. All telemetry, API responses, and CLI outputs are Simulated evidence · Device tested: 0.',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому обладнанні NX-OS/Nexus Dashboard/DCI. Усі дані телеметрії, відповіді API та CLI — Simulated evidence · Device tested: 0.',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje weryfikacji na fizycznym sprzęcie NX-OS/Nexus Dashboard/DCI. Wszystkie dane telemetrii, odpowiedzi API i CLI to Simulated evidence · Device tested: 0.'
  };

  const UI_STRINGS = {
    en: {
      title: 'Multi-Site DC, DCI, NDFC & DR Engineering Workbench (10 Interactive Tools)',
      run: 'Evaluate',
      reset: 'Reset',
      execute: 'Run Action',
      submitBtn: 'Submit & Score',
      retryBtn: 'New Attempt / Reset',
      hintBtn: 'Reveal Hint (-5 pts)',
      raw: 'Advanced: Raw JSON Evidence',
      tab1: '1. Multi-Site & SRLG',
      tab2: '2. DCI & Replication',
      tab3: '3. BGW Failure Sim',
      tab4: '4. Inter-Site Walk',
      tab5: '5. Multi-Site Routes',
      tab6: '6. NDFC 5-State Sim',
      tab7: '7. NDFC API Workflow',
      tab8: '8. GIR Readiness',
      tab9: '9. DR & Failback',
      tab10: '10. Incident Commander',
      topologyLbl: 'EuroForge Multi-Site DCI Topology (Simulated)',
      scoreLbl: 'Score',
      gradeLbl: 'Grade',
      modeLbl: 'Mode',
      nextStepBtn: 'Step Forward',
      checkPredBtn: 'Check Next Stage Prediction',
      timelineLbl: '1. Initial Triage & Timeline',
      evidenceLbl: '2. Diagnostic Evidence Probes',
      impactLbl: '3. Impact & Priority',
      escalationLbl: '4. Cross-Team Escalation',
      recoveryLbl: '5. Recovery / Failover Decision',
      commLbl: '6. Executive Communication',
      rcaLbl: '7. Post-Incident RCA & Prevention',
      timedOut: 'TIMED OUT',
      cappedLbl: 'Capped <= 35 (no valid evidence)',
      lockedNote: 'Attempt locked & saved to localStorage.sne_academy_v1.multisiteHistory. Click Reset for a new attempt.',
      remaining: 'Time left',
      minLbl: 'min',
      modeChallenge: 'Challenge (Graded)',
      modeGuided: 'Guided (Hints)',
      modeLearn: 'Learn (Practice Only)',
      modeTimed: 'Timed Interview',
      hintText: 'Check SRLG fiber correlation, BGW tracking/PIP state, NDFC operational vs deployed state, and non-network DR dependencies before acting.'
    },
    uk: {
      title: 'Інженерна лабораторія Multi-Site DC, DCI, NDFC та DR (10 інтерактивних інструментів)',
      run: 'Оцінити',
      reset: 'Скинути',
      execute: 'Виконати дію',
      submitBtn: 'Надіслати та оцінити',
      retryBtn: 'Нова спроба / Скинути',
      hintBtn: 'Підказка (-5 балів)',
      raw: 'Розширено: сирий JSON',
      tab1: '1. Топологія та SRLG',
      tab2: '2. Ємність DCI та RPO',
      tab3: '3. Збій BGW',
      tab4: '4. Шлях пакета',
      tab5: '5. Маршрути Multi-Site',
      tab6: '6. NDFC 5 станів',
      tab7: '7. NDFC API',
      tab8: '8. Готовність GIR',
      tab9: '9. DR та Failback',
      tab10: '10. Інцидент-командир',
      topologyLbl: 'Топологія EuroForge Multi-Site DCI (симуляція)',
      scoreLbl: 'Бал',
      gradeLbl: 'Рівень',
      modeLbl: 'Режим',
      nextStepBtn: 'Наступний крок',
      checkPredBtn: 'Перевірити прогноз етапу',
      timelineLbl: '1. Початковий тріаж і таймлайн',
      evidenceLbl: '2. Діагностичні докази',
      impactLbl: '3. Вплив та пріоритет',
      escalationLbl: '4. Крос-командна ескалація',
      recoveryLbl: '5. Рішення щодо відновлення / DR',
      commLbl: '6. Комунікація для керівництва',
      rcaLbl: '7. RCA та профілактика',
      timedOut: 'ЧАС ВИЙШОВ',
      cappedLbl: 'Обмежено <= 35 (немає доказів)',
      lockedNote: 'Спробу зафіксовано у localStorage.sne_academy_v1.multisiteHistory. Натисніть Скинути для нової спроби.',
      remaining: 'Залишилось часу',
      minLbl: 'хв',
      modeChallenge: 'Іспит (з оцінкою)',
      modeGuided: 'З підказками',
      modeLearn: 'Навчання (без рейтингу)',
      modeTimed: 'Інтервʼю на час',
      hintText: 'Перед діями перевірте спільні SRLG, tracking/PIP на BGW, різницю між deployed та operational у NDFC і не-мережеві залежності DR.'
    },
    pl: {
      title: 'Laboratorium Multi-Site DC, DCI, NDFC i DR (10 interaktywnych narzędzi)',
      run: 'Oceń',
      reset: 'Resetuj',
      execute: 'Wykonaj akcję',
      submitBtn: 'Wyślij i oceń',
      retryBtn: 'Nowa próba / Resetuj',
      hintBtn: 'Pokaż podpowiedź (-5 pkt)',
      raw: 'Zaawansowane: surowy JSON',
      tab1: '1. Topologia i SRLG',
      tab2: '2. Pojemność DCI i RPO',
      tab3: '3. Awaria BGW',
      tab4: '4. Przebieg pakietu',
      tab5: '5. Trasy Multi-Site',
      tab6: '6. NDFC 5 stanów',
      tab7: '7. NDFC API',
      tab8: '8. Gotowość GIR',
      tab9: '9. DR i Failback',
      tab10: '10. Incident Commander',
      topologyLbl: 'Topologia EuroForge Multi-Site DCI (symulacja)',
      scoreLbl: 'Wynik',
      gradeLbl: 'Ocena',
      modeLbl: 'Tryb',
      nextStepBtn: 'Następny krok',
      checkPredBtn: 'Sprawdź prognozę etapu',
      timelineLbl: '1. Wstępny triaż i oś czasu',
      evidenceLbl: '2. Sondy diagnostyczne',
      impactLbl: '3. Wpływ i priorytet',
      escalationLbl: '4. Eskalacja międzyzespołowa',
      recoveryLbl: '5. Decyzja odtwarzania / DR',
      commLbl: '6. Komunikacja wykonawcza',
      rcaLbl: '7. RCA i prewencja',
      timedOut: 'CZAS MINĄŁ',
      cappedLbl: 'Limit <= 35 (brak dowodów)',
      lockedNote: 'Próba zablokowana i zapisana w localStorage.sne_academy_v1.multisiteHistory. Kliknij Resetuj, aby spróbować ponownie.',
      remaining: 'Pozostały czas',
      minLbl: 'min',
      modeChallenge: 'Wyzwanie (na ocenę)',
      modeGuided: 'Z podpowiedziami',
      modeLearn: 'Nauka (bez rankingu)',
      modeTimed: 'Rozmowa na czas',
      hintText: 'Sprawdź korelację SRLG, tracking/PIP na BGW, rozbieżność deployed vs operational w NDFC oraz zależności pozasieciowe DR przed decyzją.'
    }
  };

  const EUROFORGE_REF = {
    domain: 'MSD-EUROFORGE',
    controller: 'ND-CLUSTER-01',
    routeServers: ['ISN-RS-01', 'ISN-RS-02'],
    carriers: [
      { id: 'DCI-CARRIER-A', srlg: 'SRLG-FIBER-NORTH' },
      { id: 'DCI-CARRIER-B', srlg: 'SRLG-FIBER-SOUTH' }
    ],
    sites: [
      { id: 'DC-ALPHA', siteId: 100, prefix: 'ALPHA', firewall: 'FW-ALPHA-HA' },
      { id: 'DC-BETA', siteId: 200, prefix: 'BETA', firewall: 'FW-BETA-HA' },
      { id: 'DR-GAMMA', siteId: 300, prefix: 'GAMMA', firewall: null }
    ],
    tenants: {
      'TENANT-ERP': { l3Vni: 50100, stretchedL2Vni: 10110, rt: '65000:50100', l2Rt: '65000:10110', sites: ['DC-ALPHA', 'DC-BETA', 'DR-GAMMA'] },
      'TENANT-OT-WMS': { l3Vni: 50200, stretchedL2Vni: null, rt: '65000:50200', l2Rt: null, sites: ['DC-ALPHA', 'DC-BETA'] },
      'TENANT-SHARED': { l3Vni: 50900, stretchedL2Vni: null, rt: '65000:50900', l2Rt: null, sites: ['DC-ALPHA', 'DC-BETA', 'DR-GAMMA'] }
    }
  };

  function toNum(v) {
    if (v === '' || v === null || v === undefined || typeof v === 'boolean') return NaN;
    if (typeof v === 'string' && v.trim() === '') return NaN;
    const n = Number(v);
    return Number.isFinite(n) ? n : NaN;
  }

  function toPosInt(v) {
    const n = toNum(v);
    return Number.isInteger(n) && n > 0 ? n : NaN;
  }

  function toNonNegInt(v) {
    const n = toNum(v);
    return Number.isInteger(n) && n >= 0 ? n : NaN;
  }

  function toNonNegNum(v) {
    const n = toNum(v);
    return Number.isFinite(n) && n >= 0 ? n : NaN;
  }

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function round4(n) {
    return Math.round(n * 10000) / 10000;
  }

  function parseList(val) {
    if (Array.isArray(val)) return [...new Set(val.map((s) => String(s).trim()).filter(Boolean))];
    if (typeof val === 'string' && val.trim()) return [...new Set(val.split(',').map((s) => s.trim()).filter(Boolean))];
    return [];
  }

  // =========================================================================
  // TOOL 1: MULTI-SITE TOPOLOGY & SRLG FAILURE DESIGNER
  // =========================================================================
  function buildDefaultDciLinks(activeSites, linkSpeedGbps) {
    const links = [];
    for (let i = 0; i < activeSites.length; i++) {
      for (let j = i + 1; j < activeSites.length; j++) {
        const a = activeSites[i].id;
        const b = activeSites[j].id;
        links.push({
          id: `${a}--${b}--A`,
          fromSite: a,
          toSite: b,
          carrier: 'DCI-CARRIER-A',
          srlg: 'SRLG-FIBER-NORTH',
          capacityGbps: linkSpeedGbps
        });
        links.push({
          id: `${a}--${b}--B`,
          fromSite: a,
          toSite: b,
          carrier: 'DCI-CARRIER-B',
          srlg: 'SRLG-FIBER-SOUTH',
          capacityGbps: linkSpeedGbps
        });
      }
    }
    return links;
  }

  function designMultiSiteTopology(opts = {}) {
    const siteCount = toPosInt(opts.sites ?? 3);
    const spinesPerSite = toPosInt(opts.spinesPerSite ?? 2);
    const leavesPerSite = toPosInt(opts.leavesPerSite ?? 4);
    const bgwsPerSite = toPosInt(opts.bgwsPerSite ?? 2);
    const linkSpeedGbps = toNum(opts.linkSpeedGbps ?? 100);

    if (![2, 3].includes(siteCount)) {
      return { valid: false, error: 'sites must be 2 or 3 for Multi-Site EuroForge topology' };
    }
    if (!Number.isFinite(spinesPerSite) || !Number.isFinite(leavesPerSite) || !Number.isFinite(bgwsPerSite) || !Number.isFinite(linkSpeedGbps) || linkSpeedGbps <= 0) {
      return { valid: false, error: 'spinesPerSite, leavesPerSite, bgwsPerSite, and linkSpeedGbps must be positive' };
    }

    const disabledSrlgs = new Set(parseList(opts.disabledSrlgs));
    const disabledLinks = new Set(parseList(opts.disabledLinks));
    const disabledDevices = new Set(parseList(opts.disabledDevices));
    const disabledSites = new Set(parseList(opts.disabledSites));
    const assumeIndependentCarriers = Boolean(opts.assumeIndependentCarriers);
    const sharedServicesSite = String(opts.sharedServicesSite ?? 'DC-ALPHA');
    const includeFirewalls = opts.includeFirewalls !== false;
    const includeExternalRouters = opts.includeExternalRouters !== false;

    const baseSites = EUROFORGE_REF.sites.slice(0, siteCount);
    const siteNodes = baseSites.map((s) => {
      const siteDown = disabledSites.has(s.id);
      const spines = Array.from({ length: spinesPerSite }, (_, i) => {
        const id = `${s.prefix}-SPINE-0${i + 1}`;
        return { id, up: !siteDown && !disabledDevices.has(id) };
      });
      const leaves = Array.from({ length: leavesPerSite }, (_, i) => {
        const id = `${s.prefix}-LEAF-0${i + 1}`;
        return { id, up: !siteDown && !disabledDevices.has(id) };
      });
      const bgws = Array.from({ length: bgwsPerSite }, (_, i) => {
        const id = `${s.prefix}-BGW-0${i + 1}`;
        return { id, up: !siteDown && !disabledDevices.has(id) };
      });
      const firewall = includeFirewalls && s.firewall ? { id: s.firewall, up: !siteDown && !disabledDevices.has(s.firewall) } : null;
      const upBgws = bgws.filter((b) => b.up).length;
      const upSpines = spines.filter((sp) => sp.up).length;
      const upLeaves = leaves.filter((lf) => lf.up).length;
      const fabricAlive = !siteDown && upSpines > 0 && upLeaves > 0;
      const dciGatewayAlive = fabricAlive && upBgws > 0;
      return {
        id: s.id,
        siteId: s.siteId,
        prefix: s.prefix,
        siteDown,
        spines,
        leaves,
        bgws,
        firewall,
        upSpines,
        upLeaves,
        upBgws,
        fabricAlive,
        dciGatewayAlive
      };
    });

    const siteMap = new Map(siteNodes.map((s) => [s.id, s]));
    const rawLinks = Array.isArray(opts.dciLinks) && opts.dciLinks.length > 0
      ? opts.dciLinks.map((l, idx) => ({
          id: String(l.id || `DCI-LINK-${idx + 1}`),
          fromSite: String(l.fromSite || 'DC-ALPHA'),
          toSite: String(l.toSite || 'DC-BETA'),
          carrier: String(l.carrier || 'DCI-CARRIER-A'),
          srlg: String(l.srlg || 'SRLG-FIBER-NORTH'),
          capacityGbps: toNum(l.capacityGbps ?? linkSpeedGbps)
        }))
      : buildDefaultDciLinks(baseSites, linkSpeedGbps);

    for (const lnk of rawLinks) {
      if (!siteMap.has(lnk.fromSite) || !siteMap.has(lnk.toSite) || lnk.fromSite === lnk.toSite) {
        return { valid: false, error: `Invalid DCI link endpoints in ${lnk.id}` };
      }
      if (!Number.isFinite(lnk.capacityGbps) || lnk.capacityGbps <= 0) {
        return { valid: false, error: `Invalid capacityGbps in DCI link ${lnk.id}` };
      }
    }

    // Check shared SRLG correlation across supposedly distinct carriers
    const srlgToCarriers = new Map();
    for (const lnk of rawLinks) {
      if (!srlgToCarriers.has(lnk.srlg)) srlgToCarriers.set(lnk.srlg, new Set());
      srlgToCarriers.get(lnk.srlg).add(lnk.carrier);
    }
    const correlatedSrlgs = [...srlgToCarriers.entries()]
      .filter(([, carriers]) => carriers.size > 1)
      .map(([srlg, carriers]) => ({ srlg, carriers: [...carriers] }));

    const warnings = [];
    if (correlatedSrlgs.length > 0) {
      warnings.push(
        `SHARED_SRLG_DEPENDENCY: ${correlatedSrlgs.map((c) => `${c.srlg} shared by [${c.carriers.join(', ')}]`).join('; ')}. ` +
        (assumeIndependentCarriers ? 'Assuming carrier independence is INVALID because shared SRLG causes simultaneous multi-carrier failure.' : 'Disabling a shared SRLG drops all carriers mapped to it.')
      );
    }

    const dciLinks = rawLinks.map((lnk) => {
      const fromNode = siteMap.get(lnk.fromSite);
      const toNode = siteMap.get(lnk.toSite);
      const reasons = [];
      if (disabledSrlgs.has(lnk.srlg)) reasons.push(`SRLG_DOWN:${lnk.srlg}`);
      if (disabledLinks.has(lnk.id)) reasons.push('LINK_DISABLED');
      if (!fromNode.dciGatewayAlive) reasons.push(`SITE_DCI_UNAVAILABLE:${lnk.fromSite}`);
      if (!toNode.dciGatewayAlive) reasons.push(`SITE_DCI_UNAVAILABLE:${lnk.toSite}`);
      return {
        ...lnk,
        status: reasons.length === 0 ? 'UP' : 'DOWN',
        downReasons: reasons
      };
    });

    const externalRouters = includeExternalRouters
      ? EUROFORGE_REF.routeServers.map((id) => ({ id, up: !disabledDevices.has(id) }))
      : [];
    const upRouteServers = externalRouters.filter((r) => r.up).length;
    const controlPlaneReachable = !includeExternalRouters || upRouteServers > 0;
    if (!controlPlaneReachable) {
      warnings.push('ALL_ISN_ROUTE_SERVERS_DOWN: Cross-site EVPN Type-2/Type-5 control plane exchange halted.');
    }

    const sitePairs = [];
    for (let i = 0; i < siteNodes.length; i++) {
      for (let j = i + 1; j < siteNodes.length; j++) {
        const a = siteNodes[i].id;
        const b = siteNodes[j].id;
        const pairLinks = dciLinks.filter(
          (l) => (l.fromSite === a && l.toSite === b) || (l.fromSite === b && l.toSite === a)
        );
        const upLinks = pairLinks.filter((l) => l.status === 'UP');
        const remainingSrlgs = [...new Set(upLinks.map((l) => l.srlg))];
        const remainingCapacityGbps = upLinks.reduce((acc, l) => acc + l.capacityGbps, 0);
        const totalCapacityGbps = pairLinks.reduce((acc, l) => acc + l.capacityGbps, 0);
        const srlgSpof = upLinks.length > 0 && remainingSrlgs.length === 1;
        sitePairs.push({
          pair: `${a}<->${b}`,
          fromSite: a,
          toSite: b,
          totalLinks: pairLinks.length,
          remainingLinks: upLinks.length,
          totalCapacityGbps,
          remainingCapacityGbps,
          remainingSrlgs,
          independentPathCount: remainingSrlgs.length,
          srlgSpof,
          isolated: upLinks.length === 0
        });
      }
    }

    const isolatedPairs = sitePairs.filter((p) => p.isolated);
    const srlgSpofPairs = sitePairs.filter((p) => p.srlgSpof);
    const degradedPairs = sitePairs.filter((p) => !p.isolated && p.remainingLinks < p.totalLinks);

    const sharedSvcSiteNode = siteMap.get(sharedServicesSite) || siteNodes[0];
    const sharedServicesReachableFrom = siteNodes.map((s) => {
      if (s.id === sharedSvcSiteNode.id) return { site: s.id, reachable: s.fabricAlive };
      const pair = sitePairs.find((p) => (p.fromSite === s.id && p.toSite === sharedSvcSiteNode.id) || (p.toSite === s.id && p.fromSite === sharedSvcSiteNode.id));
      return { site: s.id, reachable: Boolean(pair && !pair.isolated && controlPlaneReachable && sharedSvcSiteNode.fabricAlive) };
    });

    let verdict = 'HEALTHY_REDUNDANT';
    if (!controlPlaneReachable) verdict = 'CONTROL_PLANE_ISOLATED';
    else if (isolatedPairs.length === sitePairs.length) verdict = 'FULL_DCI_ISOLATION';
    else if (isolatedPairs.length > 0) verdict = 'PARTIAL_ISOLATION';
    else if (srlgSpofPairs.length > 0) verdict = 'DEGRADED_SRLG_SPOF';
    else if (degradedPairs.length > 0 || siteNodes.some((s) => s.upBgws < bgwsPerSite || s.upSpines < spinesPerSite)) verdict = 'DEGRADED_REDUCED_REDUNDANCY';

    return {
      valid: true,
      domain: EUROFORGE_REF.domain,
      controller: EUROFORGE_REF.controller,
      siteCount,
      sites: siteNodes,
      dciLinks,
      sitePairs,
      externalRouters,
      controlPlaneReachable,
      correlatedSrlgs,
      assumeIndependentCarriers,
      sharedServicesSite: sharedSvcSiteNode.id,
      sharedServicesReachableFrom,
      totalUpDciLinks: dciLinks.filter((l) => l.status === 'UP').length,
      totalDciLinks: dciLinks.length,
      verdict,
      warnings
    };
  }

  function renderMultiSiteSvg(res, L = UI_STRINGS.en, esc = DEFAULT_ESC) {
    if (!res || !res.valid) return '';
    const coords = {
      'DC-ALPHA': { x: 40, y: 120 },
      'DC-BETA': { x: 520, y: 120 },
      'DR-GAMMA': { x: 280, y: 230 }
    };
    const siteBoxes = res.sites.map((s) => {
      const p = coords[s.id] || { x: 40, y: 120 };
      const fill = s.dciGatewayAlive ? '#0f172a' : '#450a0a';
      const stroke = s.dciGatewayAlive ? '#38bdf8' : '#ef4444';
      return `<g>
        <rect x="${p.x}" y="${p.y}" width="200" height="82" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
        <text x="${p.x + 10}" y="${p.y + 20}" fill="#f8fafc" font-size="12" font-weight="700">${esc(s.id)} (Site ${s.siteId})</text>
        <text x="${p.x + 10}" y="${p.y + 38}" fill="#cbd5e1" font-size="10">Spines ${s.upSpines}/${s.spines.length} · Leaves ${s.upLeaves}/${s.leaves.length}</text>
        <text x="${p.x + 10}" y="${p.y + 54}" fill="${s.upBgws > 0 ? '#86efac' : '#fca5a5'}" font-size="10">BGWs ${s.upBgws}/${s.bgws.length}${s.firewall ? ` · ${esc(s.firewall.id)}:${s.firewall.up ? 'UP' : 'DOWN'}` : ''}</text>
        <text x="${p.x + 10}" y="${p.y + 70}" fill="#94a3b8" font-size="9">${s.id === res.sharedServicesSite ? 'Shared Svcs Anchor' : 'VXLAN EVPN Site'}</text>
      </g>`;
    }).join('');

    const linksSvg = res.dciLinks.map((l, idx) => {
      const a = coords[l.fromSite];
      const b = coords[l.toSite];
      if (!a || !b) return '';
      const offset = (idx % 2 === 0 ? -10 : 10);
      const x1 = a.x + 100;
      const y1 = a.y + 41 + offset;
      const x2 = b.x + 100;
      const y2 = b.y + 41 + offset;
      const color = l.status === 'UP' ? (l.srlg === 'SRLG-FIBER-NORTH' ? '#22c55e' : '#38bdf8') : '#ef4444';
      const dash = l.status === 'UP' ? '' : 'stroke-dasharray="5,4"';
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 + (offset > 0 ? 10 : -4);
      return `<g>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" ${dash}/>
        <text x="${mx}" y="${my}" text-anchor="middle" fill="${color}" font-size="9">${esc(l.carrier)} (${esc(l.srlg)}) ${l.status}</text>
      </g>`;
    }).join('');

    const rsSvg = res.externalRouters.map((r, i) => {
      const x = 230 + i * 160;
      const col = r.up ? '#22c55e' : '#ef4444';
      return `<g>
        <rect x="${x}" y="18" width="130" height="34" rx="6" fill="#1e293b" stroke="${col}" stroke-width="1.5"/>
        <text x="${x + 65}" y="39" text-anchor="middle" fill="#f8fafc" font-size="10">${esc(r.id)} (${r.up ? 'UP' : 'DOWN'})</text>
      </g>`;
    }).join('');

    return `<svg viewBox="0 0 760 330" width="100%" style="max-width:760px;background:#020617;border-radius:8px;border:1px solid #334155" role="img" aria-label="${esc(L.topologyLbl)}">
      <text x="16" y="20" fill="#94a3b8" font-size="11">${esc(L.topologyLbl)} · ${esc(res.verdict)}</text>
      ${rsSvg}${linksSvg}${siteBoxes}
    </svg>`;
  }

  // =========================================================================
  // TOOL 2: DCI CAPACITY & REPLICATION WINDOW CALCULATOR
  // =========================================================================
  const SPEED_UNITS = ['Mbps', 'Gbps'];
  const VOLUME_UNITS = ['bits', 'bytes', 'GB', 'GiB'];

  function volumeToBits(val, unit) {
    if (unit === 'bits') return val;
    if (unit === 'bytes') return val * 8;
    if (unit === 'GB') return val * 1e9 * 8;
    if (unit === 'GiB') return val * 1073741824 * 8;
    return NaN;
  }

  function calculateDciCapacityAndReplication(opts = {}) {
    const linkCount = toPosInt(opts.linkCount ?? 2);
    const linkSpeed = toNum(opts.linkSpeed ?? 10);
    const linkSpeedUnit = String(opts.linkSpeedUnit ?? 'Gbps');
    const overheadPct = toNonNegNum(opts.overheadPct ?? 12);
    const competingTraffic = toNonNegNum(opts.competingTraffic ?? opts.competingTrafficGbps ?? 0);
    const competingUnit = String(opts.competingUnit ?? 'Gbps');
    const headroomPct = toNonNegNum(opts.headroomPct ?? 20);
    const failedLinks = toNonNegInt(opts.failedLinks ?? 1);
    const replicationVolume = toNum(opts.replicationVolume ?? 500);
    const replicationVolumeUnit = String(opts.replicationVolumeUnit ?? 'GiB');
    const rpoWindowMinutes = toNum(opts.rpoWindowMinutes ?? 15);

    if (!Number.isFinite(linkCount) || !Number.isFinite(linkSpeed) || linkSpeed <= 0) {
      return { valid: false, error: 'linkCount must be positive integer and linkSpeed must be > 0' };
    }
    if (!SPEED_UNITS.includes(linkSpeedUnit) || !SPEED_UNITS.includes(competingUnit)) {
      return { valid: false, error: 'Invalid speed unit (expected Mbps or Gbps)' };
    }
    if (!VOLUME_UNITS.includes(replicationVolumeUnit)) {
      return { valid: false, error: 'Invalid replicationVolumeUnit (expected bits, bytes, GB, or GiB)' };
    }
    if (!Number.isFinite(overheadPct) || overheadPct >= 100) {
      return { valid: false, error: 'overheadPct must be in [0, 100)' };
    }
    if (!Number.isFinite(headroomPct) || headroomPct >= 100) {
      return { valid: false, error: 'headroomPct must be in [0, 100)' };
    }
    if (!Number.isFinite(competingTraffic)) {
      return { valid: false, error: 'competingTraffic must be >= 0' };
    }
    if (!Number.isFinite(failedLinks) || failedLinks > linkCount) {
      return { valid: false, error: 'failedLinks must be integer in [0, linkCount]' };
    }
    if (!Number.isFinite(replicationVolume) || replicationVolume <= 0 || !Number.isFinite(rpoWindowMinutes) || rpoWindowMinutes <= 0) {
      return { valid: false, error: 'replicationVolume and rpoWindowMinutes must be > 0' };
    }

    const perLinkGbps = linkSpeedUnit === 'Mbps' ? linkSpeed / 1000 : linkSpeed;
    const competingGbps = competingUnit === 'Mbps' ? competingTraffic / 1000 : competingTraffic;

    const rawNormalGbps = linkCount * perLinkGbps;
    const remainingLinksFailure = linkCount - failedLinks;
    const rawFailureGbps = remainingLinksFailure * perLinkGbps;

    const effFactor = (1 - overheadPct / 100) * (1 - headroomPct / 100);
    const usableBeforeCompetingNormalGbps = rawNormalGbps * effFactor;
    const usableBeforeCompetingFailureGbps = rawFailureGbps * effFactor;

    const normalNetAvailableGbps = Math.max(0, usableBeforeCompetingNormalGbps - competingGbps);
    const failureNetAvailableGbps = Math.max(0, usableBeforeCompetingFailureGbps - competingGbps);

    const volumeBits = volumeToBits(replicationVolume, replicationVolumeUnit);
    const windowSeconds = rpoWindowMinutes * 60;
    const requiredGoodputGbps = (volumeBits / windowSeconds) / 1e9;

    const completionMinutesNormal = normalNetAvailableGbps > 0 ? round2((volumeBits / (normalNetAvailableGbps * 1e9)) / 60) : Infinity;
    const completionMinutesFailure = failureNetAvailableGbps > 0 ? round2((volumeBits / (failureNetAvailableGbps * 1e9)) / 60) : Infinity;

    const windowFeasibleNormal = normalNetAvailableGbps >= requiredGoodputGbps;
    const windowFeasibleFailure = failureNetAvailableGbps >= requiredGoodputGbps;

    return {
      valid: true,
      linkCount,
      failedLinks,
      remainingLinksFailure,
      linkSpeedUnit,
      replicationVolumeUnit,
      unitStandardNote: replicationVolumeUnit === 'GiB'
        ? 'Binary GiB = 2^30 bytes (1,073,741,824 B) vs Decimal GB = 10^9 bytes'
        : replicationVolumeUnit === 'GB'
          ? 'Decimal GB = 10^9 bytes (1,000,000,000 B) vs Binary GiB = 2^30 bytes'
          : `Exact ${replicationVolumeUnit} conversion`,
      rawNormalGbps: round4(rawNormalGbps),
      rawFailureGbps: round4(rawFailureGbps),
      competingGbps: round4(competingGbps),
      normalNetAvailableGbps: round4(normalNetAvailableGbps),
      failureNetAvailableGbps: round4(failureNetAvailableGbps),
      volumeBits,
      rpoWindowMinutes,
      requiredGoodputGbps: round4(requiredGoodputGbps),
      completionMinutesNormal,
      completionMinutesFailure,
      windowFeasibleNormal,
      windowFeasibleFailure,
      shortfallGbpsNormal: round4(Math.max(0, requiredGoodputGbps - normalNetAvailableGbps)),
      shortfallGbpsFailure: round4(Math.max(0, requiredGoodputGbps - failureNetAvailableGbps)),
      overcommittedNormal: usableBeforeCompetingNormalGbps < competingGbps,
      overcommittedFailure: usableBeforeCompetingFailureGbps < competingGbps,
      drRecoveryWarning: 'DCI bandwidth sufficiency does NOT prove application DR recovery (storage array consistency, database commit replay, DNS cutover, and firewall session state must still be verified).'
    };
  }

  // =========================================================================
  // TOOL 3: BGW FAILURE & TRACKING SIMULATOR (>= 30 SCENARIOS)
  // =========================================================================
  const BGW_FAILURE_SCENARIOS = [
    { id: 'bgw-01-nominal', title: '01. Nominal Dual-BGW Healthy (DC-ALPHA)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'none', recoveryOrder: 'none' },
    { id: 'bgw-02-bgw1-reload', title: '02. BGW-01 Reload with Healthy Tracking', site: 'DC-ALPHA', bgw1Up: false, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'none' },
    { id: 'bgw-03-bgw2-reload', title: '03. BGW-02 Reload with Healthy Tracking (DC-BETA)', site: 'DC-BETA', bgw1Up: true, bgw2Up: false, fabricLinksUp: 'BGW1_ONLY', dciLinksUp: 'BGW1_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'none' },
    { id: 'bgw-04-dual-bgw-down', title: '04. Dual BGW Loss (DC-ALPHA Isolated)', site: 'DC-ALPHA', bgw1Up: false, bgw2Up: false, fabricLinksUp: 'NONE', dciLinksUp: 'NONE', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: false, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dual-bgw-loss', recoveryOrder: 'none' },
    { id: 'bgw-05-fabric-loss-tracked', title: '05. BGW1 Fabric Uplinks Lost + Fabric Tracking ON', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'fabric-first', recoveryOrder: 'none' },
    { id: 'bgw-06-fabric-loss-untracked', title: '06. BGW1 Fabric Uplinks Lost + Fabric Tracking OFF (Ingress Blackhole)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BOTH', fabricTracking: false, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'fabric-first', recoveryOrder: 'none' },
    { id: 'bgw-07-dci-loss-tracked', title: '07. BGW1 DCI Uplinks Lost + DCI Tracking ON', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-08-dci-loss-untracked', title: '08. BGW1 DCI Uplinks Lost + DCI Tracking OFF (Egress Blackhole)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: false, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-09-both-tracking-off', title: '09. Split Fabric/DCI Loss with Both Trackings OFF (Double Blackhole)', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BGW1_ONLY', fabricTracking: false, dciTracking: false, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'simultaneous', recoveryOrder: 'none' },
    { id: 'bgw-10-all-dci-cut', title: '10. All DCI Links Cut at Site (SRLG Double Cut)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'NONE', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: false, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-11-all-fabric-cut', title: '11. All BGW Fabric Links Cut (Site-Local Works, DCI Isolated)', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'NONE', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'fabric-first', recoveryOrder: 'none' },
    { id: 'bgw-12-pip-disabled-type5', title: '12. dciAdvertisePip=false Degrades Type-5 ECMP Path Diversity', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: false, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'none', recoveryOrder: 'none' },
    { id: 'bgw-13-pip-unknown', title: '13. dciAdvertisePip Unknown (Conditional Evidence)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: 'unknown', evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-14-fabric-track-unknown', title: '14. Fabric Tracking Unknown During Uplinks Loss', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BOTH', fabricTracking: 'unknown', dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'fabric-first', recoveryOrder: 'none' },
    { id: 'bgw-15-dci-track-unknown', title: '15. DCI Tracking Unknown During DCI Loss', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW1_ONLY', fabricTracking: true, dciTracking: 'unknown', dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-16-evpn-adj-down', title: '16. Underlay Up but EVPN Overlay Adjacency Down', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'none', recoveryOrder: 'none' },
    { id: 'bgw-17-underlay-down', title: '17. DCI Underlay Routing Down (ISN/OSPF/BGP Underlay Loss)', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: false, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'none', recoveryOrder: 'none' },
    { id: 'bgw-18-tenant-not-extended', title: '18. BGW1 Down for Local-Only Tenant (Not Extended)', site: 'DC-ALPHA', bgw1Up: false, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: false, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'none' },
    { id: 'bgw-19-recovery-safe-order', title: '19. Safe Recovery: Underlay Before Overlay + Restore Delay', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'restore-delay-honored' },
    { id: 'bgw-20-recovery-overlay-first', title: '20. Unsafe Recovery: Overlay Preempted Before Underlay Converged', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: false, failureOrder: 'bgw1-reload', recoveryOrder: 'overlay-before-underlay' },
    { id: 'bgw-21-recovery-immediate-preempt', title: '21. Immediate Preempt Without Delay Timer', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: false, failureOrder: 'bgw1-reload', recoveryOrder: 'immediate-preempt' },
    { id: 'bgw-22-unknown-platform', title: '22. Unknown Platform & Timers (Insufficient Evidence)', site: 'DR-GAMMA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'unknown', timersConfigured: 'unknown', failureOrder: 'bgw1-reload', recoveryOrder: 'restore-delay-honored' },
    { id: 'bgw-23-dr-gamma-single-bgw', title: '23. DR-GAMMA Operating on Single Surviving BGW', site: 'DR-GAMMA', bgw1Up: true, bgw2Up: false, fabricLinksUp: 'BGW1_ONLY', dciLinksUp: 'BGW1_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'none' },
    { id: 'bgw-24-dr-gamma-isolated', title: '24. DR-GAMMA Complete DCI Isolation', site: 'DR-GAMMA', bgw1Up: false, bgw2Up: false, fabricLinksUp: 'NONE', dciLinksUp: 'NONE', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: false, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dual-bgw-loss', recoveryOrder: 'none' },
    { id: 'bgw-25-split-brain-risk-unknown-evpn', title: '25. EVPN Adjacency Unknown After Link Flap', site: 'DC-ALPHA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: 'unknown', underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-26-split-brain-risk-unknown-underlay', title: '26. Underlay Routing Unknown After Maintenance', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: 'unknown', tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'none', recoveryOrder: 'underlay-before-overlay' },
    { id: 'bgw-27-bgw2-fabric-untracked', title: '27. BGW2 Fabric Links Lost + Fabric Tracking OFF (DC-BETA)', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BGW1_ONLY', dciLinksUp: 'BOTH', fabricTracking: false, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'fabric-first', recoveryOrder: 'none' },
    { id: 'bgw-28-bgw2-dci-untracked', title: '28. BGW2 DCI Links Lost + DCI Tracking OFF (DC-BETA)', site: 'DC-BETA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW1_ONLY', fabricTracking: true, dciTracking: false, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-29-bgw1-down-bgw2-dci-down', title: '29. BGW1 Down + BGW2 Lost DCI (Cascading Isolation)', site: 'DC-ALPHA', bgw1Up: false, bgw2Up: true, fabricLinksUp: 'BGW2_ONLY', dciLinksUp: 'NONE', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: false, underlayRoutingUp: false, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'simultaneous', recoveryOrder: 'none' },
    { id: 'bgw-30-bgw1-down-bgw2-fabric-down', title: '30. BGW1 Down + BGW2 Lost Fabric Uplinks (Cascading Isolation)', site: 'DC-ALPHA', bgw1Up: false, bgw2Up: true, fabricLinksUp: 'NONE', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'simultaneous', recoveryOrder: 'none' },
    { id: 'bgw-31-eos-bgw-conditional', title: '31. Non-NX-OS Platform (EOS) Conditional Convergence', site: 'DR-GAMMA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BGW2_ONLY', fabricTracking: true, dciTracking: true, dciAdvertisePip: false, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'EOS', timersConfigured: 'unknown', failureOrder: 'dci-first', recoveryOrder: 'none' },
    { id: 'bgw-32-recovery-underlay-first-ok', title: '32. Underlay-Before-Overlay Recovery With Timers Configured', site: 'DR-GAMMA', bgw1Up: true, bgw2Up: true, fabricLinksUp: 'BOTH', dciLinksUp: 'BOTH', fabricTracking: true, dciTracking: true, dciAdvertisePip: true, evpnAdjacencyUp: true, underlayRoutingUp: true, tenantExtended: true, platform: 'NX-OS', timersConfigured: true, failureOrder: 'bgw1-reload', recoveryOrder: 'underlay-before-overlay' }
  ];

  function simulateBgwFailure(opts = {}) {
    const base = opts.scenarioId ? BGW_FAILURE_SCENARIOS.find((s) => s.id === opts.scenarioId) : null;
    if (opts.scenarioId && !base) {
      return { valid: false, error: `UNKNOWN_BGW_SCENARIO: ${opts.scenarioId}` };
    }
    const cfg = {
      site: 'DC-ALPHA',
      bgw1Up: true,
      bgw2Up: true,
      fabricLinksUp: 'BOTH',
      dciLinksUp: 'BOTH',
      fabricTracking: true,
      dciTracking: true,
      dciAdvertisePip: true,
      evpnAdjacencyUp: true,
      underlayRoutingUp: true,
      tenantExtended: true,
      platform: 'NX-OS',
      timersConfigured: true,
      failureOrder: 'none',
      recoveryOrder: 'none',
      ...(base || {}),
      ...opts
    };

    const validLinks = ['BOTH', 'BGW1_ONLY', 'BGW2_ONLY', 'NONE'];
    if (!validLinks.includes(cfg.fabricLinksUp) || !validLinks.includes(cfg.dciLinksUp)) {
      return { valid: false, error: 'fabricLinksUp and dciLinksUp must be BOTH, BGW1_ONLY, BGW2_ONLY, or NONE' };
    }

    const bgw1HasFabric = cfg.bgw1Up && (cfg.fabricLinksUp === 'BOTH' || cfg.fabricLinksUp === 'BGW1_ONLY');
    const bgw2HasFabric = cfg.bgw2Up && (cfg.fabricLinksUp === 'BOTH' || cfg.fabricLinksUp === 'BGW2_ONLY');
    const bgw1HasDci = cfg.bgw1Up && (cfg.dciLinksUp === 'BOTH' || cfg.dciLinksUp === 'BGW1_ONLY');
    const bgw2HasDci = cfg.bgw2Up && (cfg.dciLinksUp === 'BOTH' || cfg.dciLinksUp === 'BGW2_ONLY');

    const bgw1Healthy = bgw1HasFabric && bgw1HasDci;
    const bgw2Healthy = bgw2HasFabric && bgw2HasDci;

    const missingEvidence = [];
    if (cfg.platform === 'unknown') missingEvidence.push('platform');
    if (cfg.timersConfigured === 'unknown') missingEvidence.push('timersConfigured');
    if (cfg.evpnAdjacencyUp === 'unknown') missingEvidence.push('evpnAdjacencyUp');
    if (cfg.underlayRoutingUp === 'unknown') missingEvidence.push('underlayRoutingUp');
    if (cfg.dciAdvertisePip === 'unknown') missingEvidence.push('dciAdvertisePip');
    if (cfg.fabricTracking === 'unknown' && ((cfg.bgw1Up && !bgw1HasFabric) || (cfg.bgw2Up && !bgw2HasFabric))) {
      missingEvidence.push('fabricTracking');
    }
    if (cfg.dciTracking === 'unknown' && ((cfg.bgw1Up && !bgw1HasDci) || (cfg.bgw2Up && !bgw2HasDci))) {
      missingEvidence.push('dciTracking');
    }

    const blackholeRisks = [];
    if (cfg.bgw1Up && !bgw1HasFabric && cfg.fabricTracking === false) blackholeRisks.push('INGRESS_BLACKHOLE_BGW1_NO_FABRIC_TRACKING');
    if (cfg.bgw2Up && !bgw2HasFabric && cfg.fabricTracking === false) blackholeRisks.push('INGRESS_BLACKHOLE_BGW2_NO_FABRIC_TRACKING');
    if (cfg.bgw1Up && !bgw1HasDci && cfg.dciTracking === false) blackholeRisks.push('EGRESS_BLACKHOLE_BGW1_NO_DCI_TRACKING');
    if (cfg.bgw2Up && !bgw2HasDci && cfg.dciTracking === false) blackholeRisks.push('EGRESS_BLACKHOLE_BGW2_NO_DCI_TRACKING');

    const recoveryHazard =
      cfg.recoveryOrder === 'overlay-before-underlay' ||
      (cfg.recoveryOrder === 'immediate-preempt' && cfg.timersConfigured !== true);
    if (recoveryHazard) blackholeRisks.push('TRANSIENT_BLACKHOLE_UNSAFE_RECOVERY_ORDER');

    const activeForwardingBgws = (bgw1Healthy ? 1 : 0) + (bgw2Healthy ? 1 : 0);
    const localFabricReachable = true; // Intra-site spine-leaf remains up even on BGW/DCI failure

    let verdict = 'HEALTHY_DUAL_BGW';
    if (!cfg.tenantExtended) {
      verdict = 'LOCAL_ONLY_TENANT_NOT_EXTENDED';
    } else if (cfg.underlayRoutingUp === false || cfg.evpnAdjacencyUp === false || activeForwardingBgws === 0) {
      verdict = 'SITE_DCI_ISOLATED';
    } else if (blackholeRisks.length > 0) {
      verdict = 'BLACKHOLE_RISK_DETECTED';
    } else if (missingEvidence.length > 0) {
      verdict = 'INSUFFICIENT_EVIDENCE';
    } else if (activeForwardingBgws === 1) {
      verdict = 'DEGRADED_SINGLE_BGW_SURVIVING';
    } else if (cfg.dciAdvertisePip === false) {
      verdict = 'DEGRADED_NO_PIP_TYPE5_ECMP';
    }

    return {
      valid: true,
      scenarioId: base ? base.id : null,
      site: cfg.site,
      platform: cfg.platform,
      localFabricReachable,
      bgw1Healthy,
      bgw2Healthy,
      activeForwardingBgws,
      blackholeRisks,
      recoveryHazard,
      missingEvidence,
      conditional: missingEvidence.length > 0,
      tenantExtended: Boolean(cfg.tenantExtended),
      verdict
    };
  }

  // =========================================================================
  // TOOL 4: INTER-SITE PACKET WALK & CHALLENGE MODE
  // =========================================================================
  const INTERSITE_WALK_PRESETS = [
    {
      id: 'same-site-alpha-l2',
      title: '1. Same-Site L2 in DC-ALPHA (TENANT-ERP L2VNI 10110)',
      siteCount: 2,
      sameSite: true,
      outcome: 'DELIVERED_SAME_SITE_NO_BGW',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'Source VM (DC-ALPHA)', detail: '10.10.10.11 sends L2 frame to 10.10.10.12 in VLAN 110 / L2VNI 10110.' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-01 (Ingress VTEP)', detail: 'EVPN Type-2 MAC/IP points directly to ALPHA-LEAF-02 VTEP. Encapsulates VXLAN L2VNI 10110.' },
        { stageId: 'LOCAL_SPINE', stage: 'ALPHA-SPINE-01/02 (Intra-Site Underlay)', detail: 'Routes outer VXLAN packet within DC-ALPHA only. Never touches ALPHA-BGW.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-02 (Egress VTEP)', detail: 'Decapsulates VXLAN L2VNI 10110 and delivers L2 frame to 10.10.10.12.' }
      ]
    },
    {
      id: 'same-site-alpha-l3',
      title: '2. Same-Site Inter-VLAN L3 in DC-ALPHA (Symmetric IRB)',
      siteCount: 2,
      sameSite: true,
      outcome: 'DELIVERED_SAME_SITE_SYMMETRIC_IRB',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'Source VM (DC-ALPHA)', detail: '10.10.10.11 sends packet toward anycast gateway for 10.10.20.22 (TENANT-ERP L3VNI 50100).' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-01 (L3 IRB)', detail: 'Routes in TENANT-ERP VRF, rewrites inner MAC to RMAC of ALPHA-LEAF-03, encap VXLAN L3VNI 50100.' },
        { stageId: 'LOCAL_SPINE', stage: 'ALPHA-SPINE-01/02', detail: 'Underlay ECMP forwarding inside DC-ALPHA; BGWs are bypassed.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-03 (Egress VTEP)', detail: 'Decapsulates L3VNI 50100, performs L3 lookup, delivers to 10.10.20.22.' }
      ]
    },
    {
      id: 'stretched-l2-alpha-beta',
      title: '3. Stretched L2VNI 10110 (DC-ALPHA -> DC-BETA)',
      siteCount: 2,
      sameSite: false,
      outcome: 'DELIVERED_INTERSITE_L2VNI',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'Source VM (DC-ALPHA)', detail: '10.10.10.11 sends frame to stretched L2VNI 10110 host 10.10.10.55 in DC-BETA.' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-01', detail: 'Type-2 route points to ALPHA-BGW Anycast VIP (re-originated from DC-BETA).' },
        { stageId: 'LOCAL_BGW', stage: 'ALPHA-BGW-01/02', detail: 'Terminates intra-ALPHA VXLAN tunnel, re-encapsulates with outer src=ALPHA-VIP dst=BETA-VIP over DCI.' },
        { stageId: 'DCI_TRANSIT', stage: 'DCI-CARRIER-A / SRLG-FIBER-NORTH', detail: 'Transports outer VXLAN packet between DC-ALPHA and DC-BETA.' },
        { stageId: 'REMOTE_BGW', stage: 'BETA-BGW-01/02', detail: 'Terminates DCI VXLAN tunnel and re-encapsulates toward BETA-LEAF-02.' },
        { stageId: 'EGRESS_LEAF', stage: 'BETA-LEAF-02', detail: 'Decapsulates L2VNI 10110 and delivers frame to 10.10.10.55.' }
      ]
    },
    {
      id: 'intersite-l3-erp-alpha-beta',
      title: '4. Inter-Site L3VNI 50100 (TENANT-ERP DC-ALPHA -> DC-BETA)',
      siteCount: 2,
      sameSite: false,
      outcome: 'DELIVERED_INTERSITE_L3VNI',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'App Server (DC-ALPHA)', detail: '10.10.10.11 sends packet to 10.20.20.88 in TENANT-ERP (L3VNI 50100).' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-01', detail: 'VRF TENANT-ERP Type-5 route points to ALPHA-BGW-VIP with L3VNI 50100.' },
        { stageId: 'LOCAL_BGW', stage: 'ALPHA-BGW-01', detail: 'Re-encapsulates VXLAN L3VNI 50100 toward BETA-BGW-VIP.' },
        { stageId: 'DCI_TRANSIT', stage: 'DCI-CARRIER-B / SRLG-FIBER-SOUTH', detail: 'DCI underlay carries VXLAN packet to DC-BETA.' },
        { stageId: 'REMOTE_BGW', stage: 'BETA-BGW-02', detail: 'Re-originates tunnel inside DC-BETA toward BETA-LEAF-04.' },
        { stageId: 'EGRESS_LEAF', stage: 'BETA-LEAF-04', detail: 'Decapsulates L3VNI 50100 and delivers to 10.20.20.88.' }
      ]
    },
    {
      id: 'ngfw-north-south-stateful-ok',
      title: '5. External NGFW Symmetric Path (FW-ALPHA-HA Pass)',
      siteCount: 2,
      sameSite: false,
      outcome: 'DELIVERED_NGFW_STATEFUL_SYMMETRIC',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'ERP Client (DC-ALPHA)', detail: 'Initiates TCP SYN to external partner via TENANT-ERP.' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-01', detail: 'Forwards toward Border Leaf / FW-ALPHA-HA.' },
        { stageId: 'NGFW_EGRESS', stage: 'FW-ALPHA-HA (Stateful Inspection)', detail: 'Creates TCP SYN session state and forwards north.' },
        { stageId: 'NGFW_RETURN', stage: 'FW-ALPHA-HA (Return Match)', detail: 'Return SYN-ACK arrives at same FW-ALPHA-HA cluster; state matches and passes.' }
      ]
    },
    {
      id: 'ngfw-asymmetric-dci-drop',
      title: '6. Stretched L2VNI Asymmetric NGFW Drop (FW-ALPHA-HA -> FW-BETA-HA)',
      siteCount: 2,
      sameSite: false,
      outcome: 'DROP_STATEFUL_FIREWALL_ASYMMETRY',
      asymmetricReturn: true,
      stages: [
        { stageId: 'SRC_HOST', stage: 'ERP Workload (Stretched L2VNI 10110)', detail: 'Egresses via local default gateway in DC-ALPHA.' },
        { stageId: 'NGFW_EGRESS', stage: 'FW-ALPHA-HA', detail: 'Creates TCP session state on SYN and sends traffic outbound.' },
        { stageId: 'DCI_TRANSIT', stage: 'Inbound Return via DC-BETA', detail: 'Inbound DNS/BGP advertises same /24 from DC-BETA; return SYN-ACK hits DC-BETA.' },
        { stageId: 'NGFW_RETURN_DROP', stage: 'FW-BETA-HA (Stateful Drop)', detail: 'FW-BETA-HA has no TCP SYN session state -> DROPS SYN-ACK!' }
      ]
    },
    {
      id: 'missing-rt-import-blackhole',
      title: '7. Missing RT Import on DC-BETA (Control-Plane Drop)',
      siteCount: 2,
      sameSite: false,
      outcome: 'DROP_MISSING_RT_IMPORT',
      asymmetricReturn: false,
      stages: [
        { stageId: 'SRC_HOST', stage: 'Source VM (DC-ALPHA)', detail: 'Traffic destined for 10.20.99.10 in TENANT-OT-WMS (L3VNI 50200).' },
        { stageId: 'ISN_CONTROL_PLANE', stage: 'ISN-RS-01 (BGP EVPN)', detail: 'Advertises prefix with RT 65000:50200, but DC-BETA VRF is missing import RT.' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-02 (RIB Lookup Drop)', detail: 'Prefix absent from TENANT-OT-WMS VRF RIB -> packet dropped at ingress leaf.' }
      ]
    },
    {
      id: '3site-dr-gamma-failover-asymmetric',
      title: '8. 3-Site DR-GAMMA Failover With Asymmetric Return via DC-BETA',
      siteCount: 3,
      sameSite: false,
      outcome: 'DEGRADED_ASYMMETRIC_3SITE_PATH',
      asymmetricReturn: true,
      stages: [
        { stageId: 'SRC_HOST', stage: 'Client (DC-ALPHA)', detail: 'Sends request to 10.30.10.20 migrated to DR-GAMMA.' },
        { stageId: 'LOCAL_BGW', stage: 'ALPHA-BGW-01', detail: 'Forward path traverses DCI-CARRIER-A directly to GAMMA-BGW-01.' },
        { stageId: 'REMOTE_BGW', stage: 'GAMMA-BGW-01', detail: 'Delivers to GAMMA-LEAF-01 (DR-GAMMA).' },
        { stageId: 'DCI_TRANSIT', stage: 'Return Path via DC-BETA', detail: 'Asymmetric metric sends return via GAMMA -> BETA -> ALPHA, adding latency and risking NGFW state mismatch.' }
      ]
    }
  ];

  function walkInterSitePacket(opts = {}) {
    const preset = INTERSITE_WALK_PRESETS.find((p) => p.id === (opts.presetId || INTERSITE_WALK_PRESETS[0].id));
    if (!preset) return { valid: false, error: `UNKNOWN_WALK_PRESET: ${opts.presetId}` };

    const totalStages = preset.stages.length;
    const rawIdx = toNonNegInt(opts.currentStepIndex ?? 0);
    const currentStepIndex = Number.isFinite(rawIdx) ? Math.min(rawIdx, totalStages - 1) : 0;
    const currentStage = preset.stages[currentStepIndex];
    const nextStage = currentStepIndex + 1 < totalStages ? preset.stages[currentStepIndex + 1] : null;
    const hairpinnedBgw = preset.stages.some((s) => s.stageId === 'LOCAL_BGW' || s.stageId === 'REMOTE_BGW');

    let challengeResult = null;
    if (opts.predictedNextStage !== undefined && opts.predictedNextStage !== null && String(opts.predictedNextStage).trim() !== '') {
      const pred = String(opts.predictedNextStage).trim();
      const expected = nextStage ? nextStage.stageId : 'END_OF_WALK';
      const correct = pred === expected;
      challengeResult = {
        checked: true,
        correct,
        predictedNextStage: pred,
        expectedStageId: expected,
        feedback: correct
          ? `Correct: next stage is ${expected}.`
          : `Incorrect: predicted ${pred}, but actual next stage is ${expected}.`
      };
    }

    return {
      valid: true,
      presetId: preset.id,
      title: preset.title,
      siteCount: preset.siteCount,
      sameSite: preset.sameSite,
      hairpinnedBgw,
      outcome: preset.outcome,
      asymmetricReturn: preset.asymmetricReturn,
      stages: preset.stages,
      totalStages,
      currentStepIndex,
      currentStage,
      nextStageId: nextStage ? nextStage.stageId : 'END_OF_WALK',
      challengeResult
    };
  }

  // =========================================================================
  // TOOL 5: MULTI-SITE ROUTE PROPAGATION & RD/RT SIMULATOR
  // =========================================================================
  function simulateMultiSiteRoutePropagation(opts = {}) {
    const vrf = String(opts.vrf || 'TENANT-ERP');
    const tenantDef = EUROFORGE_REF.tenants[vrf] || { l3Vni: 50100, rt: '65000:50100', sites: ['DC-ALPHA', 'DC-BETA', 'DR-GAMMA'] };
    const sourceSite = String(opts.sourceSite || 'DC-ALPHA');
    const targetSite = String(opts.targetSite || 'DC-BETA');
    const prefix = String(opts.prefix ?? '10.10.10.0/24').trim();
    const rd = String(opts.rd ?? `100.100.1.1:${tenantDef.l3Vni}`).trim();
    if (!prefix || !rd) return { valid: false, error: 'prefix and rd are required' };
    if (sourceSite === targetSite) return { valid: false, error: 'sourceSite and targetSite must differ for multi-site propagation' };

    const exportRts = parseList(opts.exportRts ?? [tenantDef.rt]);
    const importRts = parseList(opts.importRts ?? [tenantDef.rt]);
    const sourceSiteMember = opts.sourceSiteMember !== false;
    const targetSiteMember = opts.targetSiteMember !== false;
    const bgwReoriginationEnabled = opts.bgwReoriginationEnabled !== false;
    const isnRouteServerUp = opts.isnRouteServerUp ?? true;
    const bgwNextHopReachable = opts.bgwNextHopReachable ?? true;
    const l3VniPresentOnTarget = opts.l3VniPresentOnTarget ?? true;
    const routeType = Number(opts.routeType ?? 5);
    const originVtepReachableAcrossSites = Boolean(opts.originVtepReachableAcrossSites);
    const returnPathVerified = opts.returnPathVerified === undefined ? true : opts.returnPathVerified;
    const evidenceComplete = opts.evidenceComplete ?? true;

    const missingEvidence = [];
    if (isnRouteServerUp === 'unknown') missingEvidence.push('isnRouteServerUp');
    if (bgwNextHopReachable === 'unknown') missingEvidence.push('bgwNextHopReachable');
    if (l3VniPresentOnTarget === 'unknown') missingEvidence.push('l3VniPresentOnTarget');
    if (returnPathVerified === 'unknown') missingEvidence.push('returnPathVerified');
    if (evidenceComplete === false || evidenceComplete === 'unknown') missingEvidence.push('controlAndDataPlaneEvidence');

    const bgpControlPlaneReceived = sourceSiteMember && isnRouteServerUp === true;
    const matchedRts = exportRts.filter((rt) => importRts.includes(rt));
    const rtImported = bgpControlPlaneReceived && targetSiteMember && matchedRts.length > 0;

    let forwardingState = 'NOT_RECEIVED';
    let reason = '';
    if (missingEvidence.length > 0) {
      forwardingState = 'INSUFFICIENT_EVIDENCE';
      reason = `Missing verification for: ${missingEvidence.join(', ')}`;
    } else if (!sourceSiteMember) {
      forwardingState = 'NOT_RECEIVED';
      reason = `Source site ${sourceSite} is not a member of ${vrf}; prefix not originated.`;
    } else if (!isnRouteServerUp) {
      forwardingState = 'NOT_RECEIVED';
      reason = 'ISN-RS-01/02 unreachable; EVPN route not propagated across sites.';
    } else if (!targetSiteMember) {
      forwardingState = 'NOT_IMPORTED';
      reason = `Target site ${targetSite} has no VRF ${vrf} membership.`;
    } else if (matchedRts.length === 0) {
      forwardingState = 'NOT_IMPORTED';
      reason = `No matching RT between export [${exportRts.join(', ')}] and import [${importRts.join(', ')}].`;
    } else if (!bgwReoriginationEnabled && !originVtepReachableAcrossSites) {
      forwardingState = 'UNUSABLE';
      reason = `BGW next-hop re-origination is disabled and origin VTEP on ${sourceSite} is unreachable from ${targetSite}.`;
    } else if (!bgwNextHopReachable) {
      forwardingState = 'UNUSABLE';
      reason = 'Route imported in BGP EVPN table, but BGW next-hop VIP is unreachable in underlay.';
    } else if (!l3VniPresentOnTarget) {
      forwardingState = 'UNUSABLE';
      reason = `Route imported in BGP EVPN table, but L3VNI ${tenantDef.l3Vni} is missing/down on ${targetSite}.`;
    } else if (returnPathVerified === false) {
      forwardingState = 'UNUSABLE_MISSING_RETURN_PATH';
      reason = `Forward path imported in ${targetSite}, but return path back to ${sourceSite} is missing/unverified.`;
    } else {
      forwardingState = 'INSTALLED';
      reason = `Imported and installed in ${targetSite} ${vrf} RIB/FIB with verified return path.`;
    }

    return {
      valid: true,
      vrf,
      l3Vni: tenantDef.l3Vni,
      routeType,
      sourceSite,
      targetSite,
      prefix,
      rd,
      exportRts,
      importRts,
      matchedRts,
      sourceSiteMember,
      targetSiteMember,
      bgwReoriginationEnabled,
      returnPathVerified,
      bidirectionalReachable: forwardingState === 'INSTALLED' && returnPathVerified === true,
      bgwReoriginatedNextHop: bgwReoriginationEnabled ? `${targetSite}-BGW-VIP` : `${sourceSite}-ORIG-VTEP`,
      bgpControlPlaneReceived,
      rtImported,
      forwardingState,
      missingEvidence,
      reason
    };
  }

  // =========================================================================
  // TOOL 6: NDFC 5-STATE INTENT, DRIFT & OPERATIONAL HEALTH SIMULATOR
  // =========================================================================
  const NDFC_VALID_ACTIONS = [
    'create-fabric',
    'assign-roles',
    'create-vrf-network',
    'attach-switches',
    'preview-diff',
    'deploy',
    'inject-cli-drift',
    'inject-operational-fault',
    'reconcile'
  ];

  function createNdfcControllerState() {
    return {
      // 1. Intended state (user desired model)
      intended: {
        domain: EUROFORGE_REF.domain,
        fabricsCreated: false,
        rolesAssigned: false,
        vrfs: [],
        networks: [],
        attachments: []
      },
      // 2. Generated state (controller-rendered CLI policies)
      generated: {
        version: 0,
        policies: []
      },
      // 3. Deployed state (controller deploy database)
      deployed: {
        compliance: 'Not-Deployed',
        lastPushVersion: 0,
        failedSwitches: []
      },
      // 4. Running state (simulated switch running-config)
      running: {
        appliedVersion: 0,
        manualDriftDetected: false,
        driftDetails: []
      },
      // 5. Operational state (runtime control/data-plane reality)
      operational: {
        health: 'Unknown',
        faults: []
      },
      history: []
    };
  }

  function cloneState(st) {
    return JSON.parse(JSON.stringify(st));
  }

  function applyNdfcAction(state, opts) {
    const action = String(opts.action || '');
    if (!NDFC_VALID_ACTIONS.includes(action)) {
      return { valid: false, error: `UNKNOWN_NDFC_ACTION: ${action}` };
    }
    const s = cloneState(state);

    if (action === 'create-fabric') {
      s.intended.fabricsCreated = true;
      s.generated.version++;
      s.generated.policies = ['fabric MSD-EUROFORGE', 'member DC-ALPHA (100)', 'member DC-BETA (200)', 'member DR-GAMMA (300)'];
      s.deployed.compliance = 'Out-Of-Sync';
      s.history.push('Created MSD-EUROFORGE multi-site fabric intent.');
    } else if (action === 'assign-roles') {
      s.intended.rolesAssigned = true;
      s.generated.version++;
      s.generated.policies.push('role Spine: ALPHA/BETA/GAMMA-SPINE-01..02', 'role BGW: ALPHA/BETA/GAMMA-BGW-01..02');
      s.deployed.compliance = 'Out-Of-Sync';
      s.history.push('Assigned Spine/Leaf/BGW switch roles.');
    } else if (action === 'create-vrf-network') {
      const vrf = String(opts.vrf || 'TENANT-ERP');
      if (!s.intended.vrfs.includes(vrf)) s.intended.vrfs.push(vrf);
      const net = String(opts.network || 'L2VNI-10110');
      if (!s.intended.networks.includes(net)) s.intended.networks.push(net);
      s.generated.version++;
      s.generated.policies.push(`vrf ${vrf}`, `network ${net}`);
      s.deployed.compliance = 'Out-Of-Sync';
      s.history.push(`Defined VRF ${vrf} & network ${net} in intended model.`);
    } else if (action === 'attach-switches') {
      const sw = String(opts.switchId || 'ALPHA-LEAF-01');
      if (!s.intended.attachments.includes(sw)) s.intended.attachments.push(sw);
      s.generated.version++;
      s.generated.policies.push(`attach ${sw}`);
      s.deployed.compliance = 'Out-Of-Sync';
      s.history.push(`Attached intent to ${sw}.`);
    } else if (action === 'preview-diff') {
      const pending = s.generated.version !== s.running.appliedVersion || s.running.manualDriftDetected;
      s.history.push(pending ? 'Preview diff: pending changes or drift detected.' : 'Preview diff: zero config diff.');
    } else if (action === 'deploy') {
      if (opts.simulatePartialFailure) {
        s.deployed.compliance = 'Partial-Failure';
        s.deployed.failedSwitches = [String(opts.failedSwitch || 'BETA-BGW-02')];
        s.history.push(`Partial deploy failure on ${s.deployed.failedSwitches.join(', ')}.`);
      } else {
        s.deployed.compliance = 'In-Sync';
        s.deployed.lastPushVersion = s.generated.version;
        s.deployed.failedSwitches = [];
        s.running.appliedVersion = s.generated.version;
        s.running.manualDriftDetected = false;
        s.running.driftDetails = [];
        if (s.operational.faults.length === 0) s.operational.health = 'Healthy';
        s.history.push(`Deployed v${s.generated.version} cleanly (deployed = In-Sync).`);
      }
    } else if (action === 'inject-cli-drift') {
      const detail = String(opts.driftDetail || 'Manual CLI removed route-target import 65000:50100 on BETA-BGW-01');
      s.running.manualDriftDetected = true;
      s.running.driftDetails.push(detail);
      s.deployed.compliance = 'Out-Of-Sync';
      s.operational.health = 'Degraded';
      s.history.push(`CLI Drift injected: ${detail}`);
    } else if (action === 'inject-operational-fault') {
      const fault = String(opts.faultDetail || 'SRLG-FIBER-NORTH cut / BGP EVPN peer down despite In-Sync config');
      s.operational.faults.push(fault);
      s.operational.health = 'Down';
      // Deliberately leave deployed.compliance untouched (e.g. still 'In-Sync'!)
      s.history.push(`Operational fault injected (deployed remains ${s.deployed.compliance}): ${fault}`);
    } else if (action === 'reconcile') {
      s.running.appliedVersion = s.generated.version;
      s.running.manualDriftDetected = false;
      s.running.driftDetails = [];
      s.deployed.compliance = 'In-Sync';
      s.deployed.failedSwitches = [];
      s.operational.health = s.operational.faults.length > 0 ? 'Down' : 'Healthy';
      s.history.push('Reconciled running config back to generated intent.');
    }

    return {
      valid: true,
      action,
      state: s,
      pendingDiff: s.generated.version !== s.running.appliedVersion || s.running.manualDriftDetected,
      inSyncButBroken: s.deployed.compliance === 'In-Sync' && s.operational.health !== 'Healthy'
    };
  }

  function simulateNdfcIntentCompliance(opts = {}) {
    let cur = opts.state ? cloneState(opts.state) : createNdfcControllerState();
    if (Array.isArray(opts.steps)) {
      let lastRes = null;
      for (const step of opts.steps) {
        const stepObj = typeof step === 'string' ? { action: step } : step;
        lastRes = applyNdfcAction(cur, stepObj);
        if (!lastRes.valid) return lastRes;
        cur = lastRes.state;
      }
      return lastRes || { valid: true, action: 'noop', state: cur, pendingDiff: false, inSyncButBroken: false };
    }
    return applyNdfcAction(cur, opts);
  }

  // =========================================================================
  // TOOL 7: NDFC SYNTHETIC API WORKFLOW EXPLORER
  // =========================================================================
  const NDFC_API_STAGES = {
    inventory: {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'object-id',
      syntheticPayload: null,
      syntheticResponse: { items: [{ fabricName: 'MSD-EUROFORGE', fabricTechnology: 'VXLAN_EVPN_MSD', memberCount: 3 }] },
      pythonSnippet: '# Offline fixture example (no live host or token)\nimport json\nfabrics = json.load(open("fixtures/ndfc_fabrics.json"))["items"]\nmsd = [f for f in fabrics if f["fabricName"] == "MSD-EUROFORGE"]',
      operationalNotes: 'Enumerate fabrics from local fixture first; never hardcode credentials or external hosts.'
    },
    'object-id': {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/top-down/fabrics/MSD-EUROFORGE/vrfs',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'pagination',
      syntheticPayload: null,
      syntheticResponse: { vrfs: [{ vrfName: 'TENANT-ERP', vrfId: 50100, vrfStatus: 'DEPLOYED' }] },
      pythonSnippet: 'vrf = next(v for v in fixture["vrfs"] if v["vrfName"] == "TENANT-ERP")\nassert vrf["vrfId"] == 50100',
      operationalNotes: 'Resolve immutable object IDs (vrfId / switchSerial) rather than relying on display names.'
    },
    pagination: {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/switches?offset=0&limit=50',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'preview',
      syntheticPayload: null,
      syntheticResponse: { totalCount: 18, offset: 0, limit: 50, hasMore: false, items: ['ALPHA-BGW-01', 'BETA-BGW-01', 'GAMMA-BGW-01'] },
      pythonSnippet: 'while page.get("hasMore"):\n    offset += limit\n    # fetch next fixture page until totalCount exhausted',
      operationalNotes: 'Always loop until pagination exhaustion; truncated single-page reads silently miss switches.'
    },
    preview: {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/MSD-EUROFORGE/config-preview',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'task-submit',
      syntheticPayload: null,
      syntheticResponse: { switchDiffs: [{ switch: 'ALPHA-BGW-01', pendingLines: 4, risk: 'LOW' }] },
      pythonSnippet: 'if any(d["risk"] == "DESTRUCTIVE" for d in preview["switchDiffs"]):\n    raise RuntimeError("Abort deploy on destructive diff")',
      operationalNotes: 'Mandatory dry-run preview before config-deploy to catch unintended deletions.'
    },
    'task-submit': {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/MSD-EUROFORGE/config-deploy',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'POST',
      httpStatus: 202,
      idempotencySafe: false,
      nextRecommendedStage: 'async-task-poll',
      syntheticPayload: { requestId: 'req-euroforge-1042', forceShowRun: false },
      syntheticResponse: { status: 'ACCEPTED', taskId: 'TASK-9012' },
      pythonSnippet: '# HTTP 202 Accepted means queued, NOT completed\ntask_id = resp["taskId"]',
      operationalNotes: '202 Accepted returns an async task ID; do NOT treat 202 as operational success.'
    },
    'async-task-poll': {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/tasks/TASK-9012',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'reconcile',
      syntheticPayload: null,
      syntheticResponse: { taskId: 'TASK-9012', state: 'COMPLETED', completedSwitches: ['ALPHA-BGW-01', 'BETA-BGW-01'] },
      pythonSnippet: 'assert task_status["state"] in ("COMPLETED", "FAILED", "PARTIAL")',
      operationalNotes: 'Poll with bounded exponential backoff + max timeout.'
    },
    'partial-failure': {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/tasks/TASK-9013',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 207,
      idempotencySafe: true,
      nextRecommendedStage: 'idempotent-retry',
      syntheticPayload: null,
      syntheticResponse: { taskId: 'TASK-9013', state: 'PARTIAL_FAILURE', succeeded: ['ALPHA-BGW-01'], failed: [{ switch: 'BETA-BGW-02', reason: 'NXAPI_LOCKED' }] },
      pythonSnippet: 'failed = [f["switch"] for f in task["failed"]]\n# Target only failed switches after lock clearance',
      operationalNotes: 'Never ignore partial failure; isolate failed switches and verify intent consistency.'
    },
    timeout: {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/tasks/TASK-9014',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 504,
      idempotencySafe: true,
      nextRecommendedStage: 'idempotent-retry',
      syntheticPayload: null,
      syntheticResponse: { taskId: 'TASK-9014', state: 'POLL_TIMEOUT', warning: 'Controller task state unknown; inspect before blind retry.' },
      pythonSnippet: '# On timeout, query task history/preview before re-submitting POST',
      operationalNotes: 'Read-only status check first; blind POST retry on timeout can queue conflicting tasks.'
    },
    'idempotent-retry': {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/MSD-EUROFORGE/config-deploy?idempotencyKey=req-euroforge-1042',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'POST',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'reconcile',
      syntheticPayload: { requestId: 'req-euroforge-1042', targetSwitches: ['BETA-BGW-02'] },
      syntheticResponse: { status: 'DEDUPLICATED_OR_RETRIED', taskId: 'TASK-9015' },
      pythonSnippet: 'headers = {"X-Idempotency-Key": req_id}\n# Retry only after confirming prior task is not running',
      operationalNotes: 'Use deterministic requestId / idempotencyKey and re-preview diffs before retry.'
    },
    reconcile: {
      endpoint: '/appcenter/cisco/ndfc/api/v1/lan-fabric/rest/control/fabrics/MSD-EUROFORGE/config-compliance',
      endpointClassification: '[SYNTHETIC EDUCATIONAL ENDPOINT — offline fixture model]',
      httpMethod: 'GET',
      httpStatus: 200,
      idempotencySafe: true,
      nextRecommendedStage: 'inventory',
      syntheticPayload: null,
      syntheticResponse: { configCompliance: 'IN_SYNC', operationalNote: 'Verify BGP EVPN & DCI telemetry separately.' },
      pythonSnippet: 'assert compliance["configCompliance"] == "IN_SYNC"\n# Still verify BGP/NVE/data-plane!',
      operationalNotes: 'Config compliance IN_SYNC does not replace operational BGP/DCI verification.'
    }
  };

  function simulateNdfcApiWorkflow(opts = {}) {
    const stage = String(opts.stage || 'inventory');
    if (opts.externalUrl || opts.token || opts.password || opts.apiKey) {
      return { valid: false, error: 'REFUSED_EXTERNAL_OR_CREDENTIAL_INPUT: Offline synthetic fixtures only; never pass live URLs or credentials.' };
    }
    const spec = NDFC_API_STAGES[stage];
    if (!spec) {
      return { valid: false, error: `UNKNOWN_API_STAGE: ${stage}` };
    }
    return {
      valid: true,
      offlineOnly: true,
      controller: EUROFORGE_REF.controller,
      stage,
      ...spec
    };
  }

  // =========================================================================
  // TOOL 8: GIR & MAINTENANCE READINESS GATE
  // =========================================================================
  function evaluateMaintenanceReadiness(opts = {}) {
    const targetDevice = String(opts.targetDevice || 'ALPHA-BGW-01');
    const targetRole = String(opts.targetRole || 'bgw');
    const requiredCapacityPct = toNum(opts.requiredCapacityPct ?? 50);
    if (!Number.isFinite(requiredCapacityPct) || requiredCapacityPct <= 0 || requiredCapacityPct > 100) {
      return { valid: false, error: 'requiredCapacityPct must be in (0, 100]' };
    }

    const isBlank = (v) => typeof v === 'string' && v.trim() === '';
    const activeFailuresCount = Array.isArray(opts.activeFailures)
      ? opts.activeFailures.length
      : (opts.activeFailures === 'unknown' || isBlank(opts.activeFailures) ? 'unknown' : toNonNegInt(opts.activeFailures ?? 0));
    if (activeFailuresCount !== 'unknown' && !Number.isFinite(activeFailuresCount)) {
      return { valid: false, error: 'activeFailures must be non-negative integer, array, or unknown' };
    }

    const remainingCapacityPct = opts.remainingCapacityPct === 'unknown' || opts.remainingCapacityPct === undefined || isBlank(opts.remainingCapacityPct)
      ? (opts.remainingCapacityPct === undefined ? 65 : 'unknown')
      : toNum(opts.remainingCapacityPct);
    if (remainingCapacityPct !== 'unknown' && (!Number.isFinite(remainingCapacityPct) || remainingCapacityPct < 0 || remainingCapacityPct > 100)) {
      return { valid: false, error: 'remainingCapacityPct must be in [0, 100] or unknown' };
    }

    const backupAgeHours = opts.backupAgeHours === 'unknown' || opts.backupAgeHours === undefined || isBlank(opts.backupAgeHours)
      ? (opts.backupAgeHours === undefined ? 4 : 'unknown')
      : toNum(opts.backupAgeHours);
    if (backupAgeHours !== 'unknown' && (!Number.isFinite(backupAgeHours) || backupAgeHours < 0)) {
      return { valid: false, error: 'backupAgeHours must be >= 0 or unknown' };
    }

    const girSupported = opts.girSupported === undefined ? true : opts.girSupported;
    const modelSupported = opts.modelSupported !== false;
    const topologyRedundant = opts.topologyRedundant === undefined ? true : opts.topologyRedundant;
    const routingAndBgwHealthy = opts.routingAndBgwHealthy === undefined ? true : opts.routingAndBgwHealthy;
    const backupVerified = opts.backupVerified === undefined ? true : opts.backupVerified;
    const monitoringReady = opts.monitoringReady === undefined ? true : opts.monitoringReady;
    const cabApproved = opts.cabApproved === undefined ? true : opts.cabApproved;
    const compatMatrixChecked = opts.compatMatrixChecked === undefined ? true : opts.compatMatrixChecked;

    const missingEvidence = [];
    const checks = {
      topologyRedundant,
      remainingCapacityPct,
      activeFailures: activeFailuresCount,
      routingAndBgwHealthy,
      girSupported,
      backupVerified,
      backupAgeHours,
      monitoringReady,
      cabApproved,
      compatMatrixChecked
    };
    for (const [k, v] of Object.entries(checks)) {
      if (v === 'unknown' || v === null || v === undefined) missingEvidence.push(k);
    }

    const contradictions = [];
    if (opts.contradictoryEvidence) contradictions.push('EXPLICIT_CONTRADICTION_FLAGGED');
    if (topologyRedundant === true && activeFailuresCount !== 'unknown' && activeFailuresCount > 0 && remainingCapacityPct === 0) {
      contradictions.push('CLAIMS_REDUNDANT_WITH_ZERO_REMAINING_CAPACITY');
    }
    if (backupVerified === false && backupAgeHours !== 'unknown' && backupAgeHours <= 24) {
      contradictions.push('BACKUP_UNVERIFIED_DESPITE_RECENT_TIMESTAMP');
    }
    if (girSupported === false && opts.useGirProcedure === true) {
      contradictions.push('GIR_PROCEDURE_SELECTED_ON_NON_GIR_TARGET');
    }

    const hardBlocks = [];
    if (topologyRedundant === false) hardBlocks.push('NO_TOPOLOGY_REDUNDANCY');
    if (activeFailuresCount !== 'unknown' && activeFailuresCount > 0) hardBlocks.push(`ACTIVE_FAILURES_PRESENT:${activeFailuresCount}`);
    if (remainingCapacityPct !== 'unknown' && remainingCapacityPct < requiredCapacityPct) hardBlocks.push('INSUFFICIENT_REMAINING_CAPACITY');
    if (routingAndBgwHealthy === false) hardBlocks.push('ROUTING_OR_BGW_UNHEALTHY');
    if (backupVerified === false) hardBlocks.push('BACKUP_NOT_VERIFIED');
    if (cabApproved === false) hardBlocks.push('CAB_NOT_APPROVED');
    if (compatMatrixChecked === false) hardBlocks.push('COMPATIBILITY_MATRIX_NOT_VERIFIED');
    if (contradictions.length > 0) hardBlocks.push(...contradictions);

    const holdReasons = [];
    if (backupAgeHours !== 'unknown' && backupAgeHours > 24) holdReasons.push(`STALE_BACKUP_AGE_HOURS:${backupAgeHours}`);
    if (monitoringReady === false) holdReasons.push('MONITORING_TELEMETRY_NOT_READY');
    if (remainingCapacityPct !== 'unknown' && remainingCapacityPct >= requiredCapacityPct && remainingCapacityPct < requiredCapacityPct + 10) {
      holdReasons.push('BORDERLINE_CAPACITY_MARGIN');
    }
    if (girSupported === false) holdReasons.push('GIR_NOT_SUPPORTED_USE_MANUAL_DRAIN');

    let verdict = 'GO';
    if (!modelSupported || girSupported === 'unsupported' || targetRole === 'unknown') {
      verdict = 'UNSUPPORTED_MODEL';
    } else if (hardBlocks.length > 0) {
      verdict = 'NO_GO';
    } else if (missingEvidence.length > 0) {
      verdict = 'INSUFFICIENT_EVIDENCE';
    } else if (holdReasons.length > 0) {
      verdict = 'HOLD';
    }

    return {
      valid: true,
      targetDevice,
      targetRole,
      verdict,
      goAllowed: verdict === 'GO',
      hardBlocks,
      holdReasons,
      missingEvidence,
      contradictions,
      rollbackPlan: `Abort drain, restore BGP/OSPF graceful-shutdown/maintenance-mode off on ${targetDevice}, verify EVPN peer stability before proceeding.`
    };
  }

  // =========================================================================
  // TOOL 9: STATEFUL DR & FAILBACK DECISION SIMULATOR (8 FAILURE TYPES)
  // =========================================================================
  const DR_FAILURE_TYPES = [
    'single-dci-link',
    'single-bgw-failure',
    'full-dci-isolation',
    'primary-site-loss',
    'application-dependency-failure',
    'dns-gslb-failure',
    'firewall-cluster-failure',
    'storage-replication-lag'
  ];

  function simulateDrDecision(opts = {}) {
    const failureType = String(opts.failureType || 'primary-site-loss');
    if (!DR_FAILURE_TYPES.includes(failureType)) {
      return { valid: false, error: `UNKNOWN_DR_FAILURE_TYPE: ${failureType}` };
    }
    const action = String(opts.action || 'assess');
    if (!['assess', 'failover-to-dr', 'declare-restored', 'failback-to-primary'].includes(action)) {
      return { valid: false, error: `UNKNOWN_DR_ACTION: ${action}` };
    }
    const targetRtoMinutes = toNum(opts.targetRtoMinutes ?? 15);
    const targetRpoMinutes = toNonNegNum(opts.targetRpoMinutes ?? 5);
    const observedRpoLagMinutes = toNonNegNum(opts.observedRpoLagMinutes ?? 1);
    if (!Number.isFinite(targetRtoMinutes) || targetRtoMinutes <= 0 || !Number.isFinite(targetRpoMinutes) || !Number.isFinite(observedRpoLagMinutes)) {
      return { valid: false, error: 'targetRtoMinutes must be > 0 and RPO values must be >= 0' };
    }

    const networkReachable = opts.networkReachable !== false;
    const bgwAndEvpnHealthy = opts.bgwAndEvpnHealthy !== false;
    const storageConsistent = Boolean(opts.storageConsistent);
    const dbReady = Boolean(opts.dbReady);
    const appHealthCheckPassed = Boolean(opts.appHealthCheckPassed);
    const dnsCutoverVerified = Boolean(opts.dnsCutoverVerified);
    const firewallStateSynced = opts.firewallStateSynced === undefined
      ? failureType !== 'firewall-cluster-failure'
      : Boolean(opts.firewallStateSynced);
    const primaryPrechecksPassed = Boolean(opts.primaryPrechecksPassed);
    const reverseReplicationSynced = Boolean(opts.reverseReplicationSynced);
    const strictFailbackDeps = Boolean(opts.strictFailbackDeps);

    const rpoBreached = observedRpoLagMinutes > targetRpoMinutes;
    const baseRtoEstimate = {
      'single-dci-link': 0.5,
      'single-bgw-failure': 1,
      'full-dci-isolation': 12,
      'primary-site-loss': 14,
      'application-dependency-failure': 18,
      'dns-gslb-failure': 8,
      'firewall-cluster-failure': 6,
      'storage-replication-lag': 20
    }[failureType];
    const rtoBreached = baseRtoEstimate > targetRtoMinutes;

    const missingNonNetworkEvidence = [];
    if (!storageConsistent) missingNonNetworkEvidence.push('storageConsistent');
    if (!dbReady) missingNonNetworkEvidence.push('dbReady');
    if (!appHealthCheckPassed) missingNonNetworkEvidence.push('appHealthCheckPassed');
    if (!dnsCutoverVerified) missingNonNetworkEvidence.push('dnsCutoverVerified');
    if (!firewallStateSynced) missingNonNetworkEvidence.push('firewallStateSynced');

    let decision = 'ASSESSMENT_COMPLETE';
    let serviceRestored = false;
    let failbackSafe = false;
    const warnings = [];

    if (rpoBreached) warnings.push(`RPO_BREACHED: observed lag ${observedRpoLagMinutes}m > target ${targetRpoMinutes}m`);
    if (rtoBreached) warnings.push(`RTO_AT_RISK: estimated ${baseRtoEstimate}m > target ${targetRtoMinutes}m`);

    if (action === 'failover-to-dr') {
      if (['single-dci-link', 'single-bgw-failure'].includes(failureType)) {
        decision = 'HOLD_LOCAL_REDUNDANCY_SUFFICIENT';
        warnings.push('Do not trigger full DR site failover for a single link or single BGW failure when redundant paths remain.');
      } else if (!storageConsistent || !dbReady) {
        decision = 'FAILOVER_WITH_DATA_LOSS_RISK';
        warnings.push('Storage/DB readiness unconfirmed; activating DR risks split-brain or RPO loss.');
      } else {
        decision = 'FAILOVER_TO_DR_GAMMA_AUTHORIZED';
      }
    } else if (action === 'declare-restored') {
      if (!networkReachable || !bgwAndEvpnHealthy) {
        decision = 'BLOCKED_NETWORK_UNHEALTHY';
        serviceRestored = false;
      } else if (missingNonNetworkEvidence.length > 0) {
        decision = 'BLOCKED_MISSING_APP_EVIDENCE';
        serviceRestored = false;
        warnings.push('Network reachability alone does NOT prove service restoration. Missing: ' + missingNonNetworkEvidence.join(', '));
      } else {
        decision = 'SERVICE_RESTORED_VERIFIED';
        serviceRestored = true;
      }
    } else if (action === 'failback-to-primary') {
      const missingFailback = [];
      if (!networkReachable) missingFailback.push('networkReachable');
      if (!primaryPrechecksPassed) missingFailback.push('primaryPrechecksPassed');
      if (!reverseReplicationSynced) missingFailback.push('reverseReplicationSynced');
      if (strictFailbackDeps && !storageConsistent) missingFailback.push('storageConsistent');
      if (strictFailbackDeps && !dbReady) missingFailback.push('dbReady');
      if (strictFailbackDeps && !firewallStateSynced) missingFailback.push('firewallStateSynced');
      if (missingFailback.length > 0) {
        decision = 'BLOCKED_UNSAFE_FAILBACK';
        failbackSafe = false;
        warnings.push('Unsafe failback blocked (split-brain / data loss prevention). Missing: ' + missingFailback.join(', '));
      } else {
        decision = 'FAILBACK_TO_DC_ALPHA_AUTHORIZED';
        failbackSafe = true;
      }
    }

    return {
      valid: true,
      failureType,
      action,
      decision,
      serviceRestored,
      failbackSafe,
      rpoBreached,
      rtoBreached,
      estimatedRtoMinutes: baseRtoEstimate,
      observedRpoLagMinutes,
      missingNonNetworkEvidence,
      crossTeamDependencies: ['Network/DCI', 'Storage/SAN', 'Database', 'Application/SRE', 'DNS/GSLB', 'Security/NGFW'],
      warnings
    };
  }

  // =========================================================================
  // TOOL 10: SENIOR MULTI-SITE INCIDENT COMMANDER (>= 6 TIMED CASES)
  // =========================================================================
  const MULTISITE_INCIDENT_CASES = [
    {
      id: 'ms-case-1-srlg-dci-blackout',
      title: 'Case 1: SRLG-FIBER-NORTH Cut Drops Dual-Carrier DCI',
      businessImpact: 'P1 — TENANT-ERP (L3VNI 50100 / L2VNI 10110) loses cross-site replication between DC-ALPHA and DC-BETA.',
      symptom: 'Both DCI-CARRIER-A and mis-provisioned backup circuit went down simultaneously during northern fiber dig.',
      timelines: [
        { id: 'tl-1', label: 'Correlate interface down timestamps on ALPHA-BGW & BETA-BGW with carrier SRLG map first', correct: true },
        { id: 'tl-2', label: 'Immediately reload ALPHA-BGW-01 and ALPHA-BGW-02 before checking links', correct: false }
      ],
      probes: [
        { id: 'pr-srlg', label: 'Verify SRLG-FIBER-NORTH mapping across DCI-CARRIER-A & backup circuit', valid: true, evidence: 'Both circuits traverse SRLG-FIBER-NORTH conduit.' },
        { id: 'pr-bgw', label: 'Check show bgp l2vpn evpn summary & nve peers on ALPHA-BGW-01/02', valid: true, evidence: 'DCI underlay down; intra-ALPHA fabric healthy.' },
        { id: 'pr-reload', label: 'Blindly reload ISN-RS-01 during outage', valid: false, invalid: true, evidence: 'Disruptive: drops remaining DR-GAMMA control plane.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P1 DCI isolation between DC-ALPHA & DC-BETA; local fabrics intact; DR-GAMMA via SRLG-FIBER-SOUTH viable', correct: true },
        { id: 'imp-2', label: 'P4 cosmetic SNMP trap; intra-site traffic unaffected so ignore', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Escalate to Optical Carrier NOC (SRLG-FIBER-NORTH RFO) + Storage/DB teams on RPO lag', correct: true },
        { id: 'esc-2', label: 'Escalate only to Desktop Support', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Reroute replication via SRLG-FIBER-SOUTH path / DR-GAMMA relay and verify RPO window', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Force immediate DR failback without checking storage lag', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Report P1 DCI outage due to shared SRLG-FIBER-NORTH cut, local DCs operational, ETR pending carrier splice', correct: true },
        { id: 'com-2', label: 'Declare full service restored because local DC-ALPHA ping works', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Enforce diverse SRLG-FIBER-NORTH vs SRLG-FIBER-SOUTH audit in topology gate', correct: true },
        { id: 'rca-2', label: 'Disable monitoring alerts so dual-link alarms do not page', correct: false }
      ]
    },
    {
      id: 'ms-case-2-bgw-fabric-tracking-blackhole',
      title: 'Case 2: BGW Fabric Tracking Disabled Silent Ingress Blackhole',
      businessImpact: 'P1 — 50% of inter-site TENANT-ERP flows from DC-BETA to DC-ALPHA silently drop.',
      symptom: 'ALPHA-BGW-01 lost fabric uplinks to ALPHA-SPINE-01/02, yet DC-BETA still sends VXLAN traffic to ALPHA-BGW-01.',
      timelines: [
        { id: 'tl-1', label: 'Check BGW fabric-side interface state and evpn multisite fabric-tracking status', correct: true },
        { id: 'tl-2', label: 'Shut down DC-BETA servers to stop traffic', correct: false }
      ],
      probes: [
        { id: 'pr-trk', label: 'Inspect show nve multisite dci-links / fabric-links tracking on ALPHA-BGW-01', valid: true, evidence: 'fabricTracking=disabled; Anycast VIP still advertised.' },
        { id: 'pr-vip', label: 'Check BGP Anycast VIP advertisement toward ISN-RS-01', valid: true, evidence: 'ALPHA-BGW-01 still advertising VIP despite dead fabric links.' },
        { id: 'pr-clear', label: 'Run clear bgp * soft/hard across all sites first', valid: false, invalid: true, evidence: 'Disrupts healthy ALPHA-BGW-02 sessions.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P1 partial data-plane blackhole via ALPHA-BGW-01; ALPHA-BGW-02 healthy', correct: true },
        { id: 'imp-2', label: 'Total site power outage', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Page DC Core/Fabric team + notify ERP App SRE of partial flow drop', correct: true },
        { id: 'esc-2', label: 'Wait until next weekly CAB', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Drain/withdraw ALPHA-BGW-01 VIP (or enable fabric-tracking) so traffic shifts cleanly to ALPHA-BGW-02', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Reboot ALPHA-SPINE-01 and ALPHA-SPINE-02 simultaneously', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Explain silent blackhole from missing fabric tracking; mitigating by shifting 100% to ALPHA-BGW-02', correct: true },
        { id: 'com-2', label: 'Blame ISP DNS', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Mandate fabric & DCI tracking + restore-delay timer audit in NDFC golden policy', correct: true },
        { id: 'rca-2', label: 'Remove second BGW to simplify', correct: false }
      ]
    },
    {
      id: 'ms-case-3-ndfc-insync-but-broken',
      title: 'Case 3: NDFC Reports In-Sync While TENANT-OT-WMS Fails Cross-Site',
      businessImpact: 'P2 — Warehouse scanners in DC-BETA cannot reach TENANT-OT-WMS (L3VNI 50200) DB in DC-ALPHA.',
      symptom: 'ND-CLUSTER-01 compliance dashboard shows MSD-EUROFORGE 100% In-Sync.',
      timelines: [
        { id: 'tl-1', label: 'Separate controller Deployed/In-Sync status from Operational BGP/VRF/DCI telemetry', correct: true },
        { id: 'tl-2', label: 'Close ticket because NDFC says In-Sync', correct: false }
      ],
      probes: [
        { id: 'pr-bgp', label: 'Check BGP EVPN Type-5 route import and NH reachability in TENANT-OT-WMS', valid: true, evidence: 'Route imported in BGP, but BGW NH unreachable due to MTU/OSPF adjacency fault.' },
        { id: 'pr-ndfc', label: 'Run NDFC config-preview vs operational BGP/NVE check', valid: true, evidence: 'Config In-Sync, operational underlay adjacency DOWN.' },
        { id: 'pr-redep', label: 'Force deploy-all across MSD-EUROFORGE blindly', valid: false, invalid: true, evidence: 'Unnecessary config push during live operational fault.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P2 cross-site TENANT-OT-WMS outage despite In-Sync controller compliance', correct: true },
        { id: 'imp-2', label: 'No impact because NDFC compliance is green', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Engage DCI Underlay & OT-WMS App owner', correct: true },
        { id: 'esc-2', label: 'Re-image ND-CLUSTER-01', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Restore DCI underlay OSPF/MTU/BGP peer and verify TENANT-OT-WMS FIB route state becomes INSTALLED', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Delete TENANT-OT-WMS VRF from NDFC', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Clarify NDFC In-Sync reflects config state only; restoring underlay routing for OT-WMS', correct: true },
        { id: 'com-2', label: 'Report controller bug and stop investigating', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Add operational BGP/EVPN/FIB health probes to post-deploy verification', correct: true },
        { id: 'rca-2', label: 'Rely solely on NDFC In-Sync badge', correct: false }
      ]
    },
    {
      id: 'ms-case-4-ngfw-asymmetric-dci',
      title: 'Case 4: Stretched L2VNI 10110 Stateful Firewall Asymmetry',
      businessImpact: 'P1 — External ERP API sessions fail TCP handshake after workload vMotion to DC-BETA.',
      symptom: 'Outbound SYN leaves FW-ALPHA-HA; return SYN-ACK enters FW-BETA-HA and is dropped.',
      timelines: [
        { id: 'tl-1', label: 'Trace ingress/egress NGFW path and verify stretched L2VNI 10110 active/active routing symmetry', correct: true },
        { id: 'tl-2', label: 'Disable stateful TCP inspection on both firewalls permanently', correct: false }
      ],
      probes: [
        { id: 'pr-fw', label: 'Check FW-ALPHA-HA & FW-BETA-HA session tables and drop counters', valid: true, evidence: 'FW-BETA-HA drops SYN-ACK: no matching SYN session.' },
        { id: 'pr-bgp', label: 'Inspect North-South BGP prefix advertisement for stretched /24', valid: true, evidence: 'Both sites advertise identical /24 causing asymmetric return.' },
        { id: 'pr-dis', label: 'Flush all firewall state tables during peak load', valid: false, invalid: true, evidence: 'Drops all active healthy ERP sessions.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P1 North-South stateful drops for migrated stretched-VLAN workloads', correct: true },
        { id: 'imp-2', label: 'P3 cosmetic syslog warning', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Coordinate SecOps (FW-ALPHA-HA / FW-BETA-HA) + WAN/Edge BGP team', correct: true },
        { id: 'esc-2', label: 'Escalate to Facilities HVAC', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Align host-route (/32) ingress symmetry or localize gateway/egress pinning via DC-BETA', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Put FW-BETA-HA in bypass fail-open mode', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Explain stateful firewall asymmetry across stretched L2VNI 10110; restoring symmetric ingress/egress path', correct: true },
        { id: 'com-2', label: 'Tell leadership firewalls are broken and need replacement', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Avoid stretched L2 north-south asymmetry via L3 host-route injection or localized subnets', correct: true },
        { id: 'rca-2', label: 'Stop tracking firewall drops', correct: false }
      ]
    },
    {
      id: 'ms-case-5-dr-gamma-premature-failback',
      title: 'Case 5: Pressure for Premature Failback From DR-GAMMA',
      businessImpact: 'P1 — TENANT-ERP is running on DR-GAMMA after DC-ALPHA power event; management requests immediate failback.',
      symptom: 'DC-ALPHA network BGP/BGWs are back online, but storage reverse replication is 45 minutes behind.',
      timelines: [
        { id: 'tl-1', label: 'Freeze failback and verify storage reverse replication + DB + primary prechecks before cutting back', correct: true },
        { id: 'tl-2', label: 'Cut DNS back to DC-ALPHA immediately since BGWs are up', correct: false }
      ],
      probes: [
        { id: 'pr-rep', label: 'Check storage array reverse replication lag from DR-GAMMA to DC-ALPHA', valid: true, evidence: 'Reverse replication lag = 45 min (RPO target = 5 min).' },
        { id: 'pr-gir', label: 'Run GIR/maintenance readiness & primary site prechecks on DC-ALPHA', valid: true, evidence: 'Power redundancy unconfirmed; backup stale (>36h).' },
        { id: 'pr-dns', label: 'Force GSLB/DNS pointer to DC-ALPHA right now', valid: false, invalid: true, evidence: 'Causes split-brain writes and 45 min data loss.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'Premature failback risks split-brain DB corruption & RPO data loss', correct: true },
        { id: 'imp-2', label: 'Zero risk because network ping succeeds', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Align Storage, DBA, SRE, and Incident Exec on failback gate criteria', correct: true },
        { id: 'esc-2', label: 'Override DBA team unilaterally', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Keep workload stable on DR-GAMMA until reverse replication reaches zero lag & primary prechecks pass', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Execute immediate un-synced failback', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Advise execs network is up, but failback is held to prevent data loss until storage syncs', correct: true },
        { id: 'com-2', label: 'Declare failback complete immediately', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Codify mandatory non-network failback gate (storage/DB/DNS/prechecks)', correct: true },
        { id: 'rca-2', label: 'Remove DBA signoff from DR runbook', correct: false }
      ]
    },
    {
      id: 'ms-case-6-isn-rs-and-pip-conflict',
      title: 'Case 6: ISN-RS-01 Maintenance + dciAdvertisePip Type-5 Outage',
      businessImpact: 'P2 — DR-GAMMA loses Type-5 external reachability to TENANT-SHARED (L3VNI 50900) during ISN-RS-01 GIR.',
      symptom: 'ISN-RS-01 entered maintenance while ISN-RS-02 lacked full route-reflector client session for DR-GAMMA.',
      timelines: [
        { id: 'tl-1', label: 'Abort/rollback ISN-RS-01 maintenance immediately and verify ISN-RS-02 client peering', correct: true },
        { id: 'tl-2', label: 'Proceed to shut down ISN-RS-02 as well', correct: false }
      ],
      probes: [
        { id: 'pr-rs', label: 'Check BGP l2vpn evpn neighbor & route count on ISN-RS-02 vs GAMMA-BGW-01/02', valid: true, evidence: 'GAMMA-BGW-02 missing peering to ISN-RS-02.' },
        { id: 'pr-pip', label: 'Verify dciAdvertisePip & Type-5 next-hop resolution in TENANT-SHARED', valid: true, evidence: 'Next-hop withdrawn when ISN-RS-01 drained.' },
        { id: 'pr-shut', label: 'Reload GAMMA-BGW-01 while ISN-RS-01 is down', valid: false, invalid: true, evidence: 'Causes complete DR-GAMMA control-plane blackout.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P2 DR-GAMMA TENANT-SHARED outage caused by unverified ISN-RS-02 redundancy', correct: true },
        { id: 'imp-2', label: 'No impact to DR-GAMMA', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Engage WAN/ISN team + Change Manager for GIR rollback', correct: true },
        { id: 'esc-2', label: 'Ignore until morning', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Rollback ISN-RS-01 maintenance mode, restore DR-GAMMA Type-5 routes, then fix ISN-RS-02 peering', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Proceed with ISN-RS-01 OS upgrade during outage', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Report maintenance rolled back due to missing ISN-RS-02 peering; TENANT-SHARED restored', correct: true },
        { id: 'com-2', label: 'Claim maintenance succeeded with zero impact', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Require dual-ISN-RS session verification in GIR readiness gate before drain', correct: true },
        { id: 'rca-2', label: 'Skip pre-maintenance checks', correct: false }
      ]
    }
  ];

  function interviewClock(limitSec = 180) {
    const start = Date.now();
    const limit = Math.max(1, toPosInt(limitSec) || 180);
    return () => {
      const elapsed = Math.floor((Date.now() - start) / 1000);
      const remaining = Math.max(0, limit - elapsed);
      return { elapsed, remaining, expired: elapsed >= limit };
    };
  }

  function scoreIncidentCommander(opts = {}) {
    const ch = MULTISITE_INCIDENT_CASES.find((c) => c.id === opts.caseId);
    if (!ch) return { valid: false, error: `UNKNOWN_INCIDENT_CASE: ${opts.caseId}` };

    const mode = ['CHALLENGE', 'GUIDED', 'LEARN', 'TIMED_INTERVIEW'].includes(opts.mode) ? opts.mode : 'CHALLENGE';
    const hintsUsed = Math.max(0, Number(opts.hintsUsed || 0));
    const timeLimitSec = toPosInt(opts.timeLimitSec) || 180;
    const elapsedSec = Math.max(0, Number(opts.elapsedSec || 0));
    const timedOut = Boolean(opts.timedOut) || (mode === 'TIMED_INTERVIEW' && elapsedSec >= timeLimitSec);

    const rawProbes = Array.isArray(opts.evidenceUsed) ? opts.evidenceUsed : [];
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

    const tlOk = ch.timelines.some((t) => t.id === opts.timelineStep && t.correct);
    const impOk = ch.impacts.some((i) => i.id === opts.impactPriority && i.correct);
    const escOk = ch.escalations.some((e) => e.id === opts.escalation && e.correct);
    const recObj = ch.recoveries.find((r) => r.id === opts.recoveryDecision);
    const recOk = Boolean(recObj?.correct);
    const comOk = ch.comms.some((c) => c.id === opts.execComm && c.correct);
    const rcaOk = ch.rcas.some((r) => r.id === opts.postIncidentRca && r.correct);

    const zeroEvidence = hitValid === 0;
    const totalValidProbes = ch.probes.filter((p) => p.valid).length;

    const tlScore = tlOk ? 15 : 0;
    let probeScore = Math.min(20, Math.round((hitValid / Math.max(1, totalValidProbes)) * 20));
    if (hitInvalid > 0) probeScore = Math.max(0, probeScore - hitInvalid * 10);
    const impScore = impOk ? 15 : 0;
    const escScore = escOk ? 10 : 0;
    const recScore = recOk ? 15 : 0;
    const comScore = comOk ? 15 : 0;
    const rcaScore = rcaOk ? 10 : 0;

    const hintPenalty = mode === 'GUIDED' ? Math.min(15, hintsUsed * 5) : 0;
    const timeoutPenalty = timedOut ? 15 : 0;
    const disruptivePenalty = recObj?.disruptive ? 30 : 0;

    let total = tlScore + probeScore + impScore + escScore + recScore + comScore + rcaScore;
    total = Math.max(0, total - hintPenalty - timeoutPenalty - disruptivePenalty);
    if (zeroEvidence) total = Math.min(total, 35);
    total = Math.max(0, Math.min(100, total));

    const grade = mode === 'LEARN'
      ? 'PRACTICE_ONLY'
      : (total >= 85 ? 'PRINCIPAL_READY' : total >= 65 ? 'SENIOR_SOLID' : 'NEEDS_EVIDENCE');

    return {
      valid: true,
      caseId: ch.id,
      mode,
      competitiveGrade: mode !== 'LEARN',
      hintsUsed,
      elapsedSec,
      timeLimitSec: mode === 'TIMED_INTERVIEW' ? timeLimitSec : null,
      timedOut,
      totalScore: total,
      grade,
      zeroEvidence,
      disruptiveActionsFlagged: Boolean(recObj?.disruptive),
      deduplicatedEvidenceCount: uniqueProbes.length,
      validEvidenceCount: hitValid,
      ignoredUnknownProbes,
      breakdown: {
        timeline: tlScore,
        evidence: probeScore,
        impactPriority: impScore,
        escalation: escScore,
        recoveryDecision: recScore,
        execComm: comScore,
        postIncidentRca: rcaScore,
        hintPenalty: hintPenalty ? -hintPenalty : 0,
        timeoutPenalty: timeoutPenalty ? -timeoutPenalty : 0,
        disruptivePenalty: disruptivePenalty ? -disruptivePenalty : 0
      }
    };
  }

  // =========================================================================
  // INTERACTIVE BROWSER UI RENDERER (#/academy/multisite)
  // =========================================================================
  function renderMultisiteTools(work, state, esc, noteOverride) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = noteOverride || EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;
    const L = UI_STRINGS[lang] || UI_STRINGS.en;

    work.innerHTML = `<div id="multisite-tools-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(L.title)}</h2>
        <p><small>${safeEsc(note)}</small></p>
        <div id="multisite-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<button type="button" class="multisite-tab" data-multisite-tab="${n}">${safeEsc(L['tab' + n])}</button>`).join('')}
        </div>
      </article>
      <article id="multisite-panel"></article>
    </div>`;

    const panel = work.querySelector('#multisite-panel');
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

    let ndfcState = createNdfcControllerState();

    const drawTab = (tab) => {
      stopTimer();
      work.querySelectorAll('.multisite-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.multisiteTab) === tab));

      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Sites <select id="ms-sites"><option value="3" selected>3 (ALPHA/BETA/GAMMA)</option><option value="2">2 (ALPHA/BETA)</option></select></label>
            <label>Disabled SRLGs <input id="ms-dsrlg" type="text" value="" placeholder="SRLG-FIBER-NORTH" style="width:140px"></label>
            <label>Disabled Devices <input id="ms-ddev" type="text" value="" placeholder="ALPHA-BGW-01" style="width:130px"></label>
            <label><input id="ms-shared-srlg" type="checkbox"> Shared Conduit (Carrier A+B share SRLG-FIBER-NORTH)</label>
            <label><input id="ms-indep" type="checkbox"> Assume Independent Carriers</label>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const siteCnt = Number(panel.querySelector('#ms-sites').value) || 3;
          const sharedSrlg = panel.querySelector('#ms-shared-srlg').checked;
          const customLinks = sharedSrlg
            ? buildDefaultDciLinks(EUROFORGE_REF.sites.slice(0, siteCnt), 100).map((l) => ({ ...l, srlg: 'SRLG-FIBER-NORTH' }))
            : undefined;
          const r = designMultiSiteTopology({
            sites: siteCnt,
            dciLinks: customLinks,
            disabledSrlgs: panel.querySelector('#ms-dsrlg').value,
            disabledDevices: panel.querySelector('#ms-ddev').value,
            assumeIndependentCarriers: panel.querySelector('#ms-indep').checked
          });
          panel.querySelector('#ms-out').innerHTML = r.valid
            ? `${renderMultiSiteSvg(r, L, safeEsc)}<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>DCI Links Up:</strong> ${r.totalUpDciLinks}/${r.totalDciLinks}</p>${r.warnings.length ? `<p style="color:#f59e0b">${safeEsc(r.warnings.join(' | '))}</p>` : ''}${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 2) {
        panel.innerHTML = `<h3>${safeEsc(L.tab2)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Links <input id="ms-lc" type="number" value="2" style="width:55px"></label>
            <label>Speed <input id="ms-ls" type="number" value="10" style="width:65px"></label>
            <label>Unit <select id="ms-lu"><option value="Gbps" selected>Gbps</option><option value="Mbps">Mbps</option></select></label>
            <label>Overhead % <input id="ms-ov" type="number" value="12" style="width:55px"></label>
            <label>Headroom % <input id="ms-hr" type="number" value="20" style="width:55px"></label>
            <label>Competing Gbps <input id="ms-cmp" type="number" value="2" style="width:60px"></label>
            <label>Failed Links <input id="ms-fl" type="number" value="1" style="width:55px"></label>
            <label>Volume <input id="ms-vol" type="number" value="500" style="width:70px"></label>
            <label>Vol Unit <select id="ms-vu"><option value="GiB" selected>GiB (2^30)</option><option value="GB">GB (10^9)</option><option value="bytes">bytes</option><option value="bits">bits</option></select></label>
            <label>RPO min <input id="ms-rpo" type="number" value="15" style="width:55px"></label>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = calculateDciCapacityAndReplication({
            linkCount: panel.querySelector('#ms-lc').value,
            linkSpeed: panel.querySelector('#ms-ls').value,
            linkSpeedUnit: panel.querySelector('#ms-lu').value,
            overheadPct: panel.querySelector('#ms-ov').value,
            headroomPct: panel.querySelector('#ms-hr').value,
            competingTraffic: panel.querySelector('#ms-cmp').value,
            failedLinks: panel.querySelector('#ms-fl').value,
            replicationVolume: panel.querySelector('#ms-vol').value,
            replicationVolumeUnit: panel.querySelector('#ms-vu').value,
            rpoWindowMinutes: panel.querySelector('#ms-rpo').value
          });
          panel.querySelector('#ms-out').innerHTML = r.valid
            ? `<p><strong>Required:</strong> ${r.requiredGoodputGbps} Gbps · <strong>Normal Avail:</strong> ${r.normalNetAvailableGbps} Gbps (Feasible: ${r.windowFeasibleNormal}) · <strong>Failure Avail:</strong> ${r.failureNetAvailableGbps} Gbps (Feasible: ${r.windowFeasibleFailure})</p><p><small>${safeEsc(r.drRecoveryWarning)}</small></p>${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 3) {
        panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ms-bgw-sc">${BGW_FAILURE_SCENARIOS.map((s) => `<option value="${s.id}">${safeEsc(s.title)}</option>`).join('')}</select>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = simulateBgwFailure({ scenarioId: panel.querySelector('#ms-bgw-sc').value });
          panel.querySelector('#ms-out').innerHTML = r.valid
            ? `<p><strong>Site:</strong> ${safeEsc(r.site)} · <strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Active BGWs:</strong> ${r.activeForwardingBgws} · <strong>Blackhole Risks:</strong> ${r.blackholeRisks.length}</p>${jsonDetails(r)}`
            : `<p style="color:#ef4444">${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#ms-bgw-sc').onchange = run;
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 4) {
        let stepIdx = 0;
        let predChoice = '';
        let currentScId = INTERSITE_WALK_PRESETS[0].id;
        const drawWalk = () => {
          const allStageIds = [...new Set(INTERSITE_WALK_PRESETS.flatMap((p) => p.stages.map((s) => s.stageId)).concat(['END_OF_WALK']))];
          panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="ms-wk-sc">${INTERSITE_WALK_PRESETS.map((p) => `<option value="${p.id}" ${p.id === currentScId ? 'selected' : ''}>${safeEsc(p.title)}</option>`).join('')}</select>
              <button type="button" id="ms-wk-step">${safeEsc(L.nextStepBtn)}</button>
              <select id="ms-wk-pred"><option value="">-- Predict Next Stage --</option>${allStageIds.map((id) => `<option value="${id}" ${id === predChoice ? 'selected' : ''}>${safeEsc(id)}</option>`).join('')}</select>
              <button type="button" id="ms-wk-check">${safeEsc(L.checkPredBtn)}</button>
            </div>
            <div id="ms-out"></div>`;
          const renderWalkOut = () => {
            const r = walkInterSitePacket({ presetId: currentScId, currentStepIndex: stepIdx, predictedNextStage: predChoice });
            panel.querySelector('#ms-out').innerHTML = `<p><strong>Outcome:</strong> ${safeEsc(r.outcome)} · <strong>Same-Site:</strong> ${r.sameSite} · <strong>BGW Hairpin:</strong> ${r.hairpinnedBgw} · <strong>Step:</strong> ${r.currentStepIndex + 1}/${r.totalStages}</p>
              ${r.challengeResult ? `<p><strong>Challenge:</strong> ${safeEsc(r.challengeResult.feedback)}</p>` : ''}
              <ol>${r.stages.map((s, i) => `<li style="${i === r.currentStepIndex ? 'font-weight:700' : ''}">${safeEsc(s.stageId)} — ${safeEsc(s.stage)}: ${safeEsc(s.detail)}</li>`).join('')}</ol>
              ${jsonDetails(r)}`;
          };
          panel.querySelector('#ms-wk-sc').onchange = () => { currentScId = panel.querySelector('#ms-wk-sc').value; stepIdx = 0; predChoice = ''; drawWalk(); };
          panel.querySelector('#ms-wk-step').onclick = () => { stepIdx++; predChoice = ''; renderWalkOut(); };
          panel.querySelector('#ms-wk-check').onclick = () => { predChoice = panel.querySelector('#ms-wk-pred').value; renderWalkOut(); };
          renderWalkOut();
        };
        drawWalk();
      } else if (tab === 5) {
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>VRF <select id="ms-rt-vrf"><option value="TENANT-ERP">TENANT-ERP (50100)</option><option value="TENANT-OT-WMS">TENANT-OT-WMS (50200)</option><option value="TENANT-SHARED">TENANT-SHARED (50900)</option></select></label>
            <label>Export RT <input id="ms-rt-exp" type="text" value="65000:50100" style="width:110px"></label>
            <label>Import RT <input id="ms-rt-imp" type="text" value="65000:50100" style="width:110px"></label>
            <label><input id="ms-rt-nh" type="checkbox" checked> BGW NH Reachable</label>
            <label><input id="ms-rt-vni" type="checkbox" checked> L3VNI Present</label>
            <label><input id="ms-rt-reorig" type="checkbox" checked> BGW Re-originate NH</label>
            <label><input id="ms-rt-ret" type="checkbox" checked> Return Path Verified</label>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = simulateMultiSiteRoutePropagation({
            vrf: panel.querySelector('#ms-rt-vrf').value,
            exportRts: panel.querySelector('#ms-rt-exp').value,
            importRts: panel.querySelector('#ms-rt-imp').value,
            bgwNextHopReachable: panel.querySelector('#ms-rt-nh').checked,
            l3VniPresentOnTarget: panel.querySelector('#ms-rt-vni').checked,
            bgwReoriginationEnabled: panel.querySelector('#ms-rt-reorig').checked,
            returnPathVerified: panel.querySelector('#ms-rt-ret').checked
          });
          panel.querySelector('#ms-out').innerHTML = `<p><strong>BGP Received:</strong> ${r.bgpControlPlaneReceived} · <strong>RT Imported:</strong> ${r.rtImported} · <strong>Forwarding:</strong> ${safeEsc(r.forwardingState)} · <strong>Bidirectional:</strong> ${r.bidirectionalReachable}</p><p>${safeEsc(r.reason)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 6) {
        panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ms-nd-act">${NDFC_VALID_ACTIONS.map((a) => `<option value="${a}">${safeEsc(a)}</option>`).join('')}</select>
            <button type="button" id="ms-nd-exec">${safeEsc(L.execute)}</button>
            <button type="button" id="ms-nd-reset">${safeEsc(L.reset)}</button>
          </div>
          <div id="ms-out"></div>`;
        const renderNdfc = (res) => {
          const st = ndfcState;
          panel.querySelector('#ms-out').innerHTML = `<p><strong>Deployed Compliance:</strong> ${safeEsc(st.deployed.compliance)} · <strong>Operational Health:</strong> ${safeEsc(st.operational.health)} · <strong>Manual Drift:</strong> ${st.running.manualDriftDetected}</p>${res?.inSyncButBroken ? '<p style="color:#f59e0b"><strong>ALERT:</strong> Deployed is In-Sync while Operational is NOT Healthy!</p>' : ''}${jsonDetails(st)}`;
        };
        panel.querySelector('#ms-nd-exec').onclick = () => {
          const r = simulateNdfcIntentCompliance({ state: ndfcState, action: panel.querySelector('#ms-nd-act').value });
          if (r.valid) ndfcState = r.state;
          renderNdfc(r);
        };
        panel.querySelector('#ms-nd-reset').onclick = () => { ndfcState = createNdfcControllerState(); renderNdfc(); };
        renderNdfc();
      } else if (tab === 7) {
        panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ms-api-st">${Object.keys(NDFC_API_STAGES).map((k) => `<option value="${k}">${safeEsc(k)}</option>`).join('')}</select>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = simulateNdfcApiWorkflow({ stage: panel.querySelector('#ms-api-st').value });
          panel.querySelector('#ms-out').innerHTML = `<p><strong>${safeEsc(r.httpMethod)} ${safeEsc(r.endpoint)}</strong> (HTTP ${r.httpStatus})<br><small>${safeEsc(r.endpointClassification)}</small></p><pre style="padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(r.pythonSnippet)}</pre>${jsonDetails(r)}`;
        };
        panel.querySelector('#ms-api-st').onchange = run;
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 8) {
        panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Device <input id="ms-gir-dev" type="text" value="ALPHA-BGW-01" style="width:120px"></label>
            <label>Rem Cap % <input id="ms-gir-cap" type="number" value="65" style="width:55px"></label>
            <label>Active Fails <input id="ms-gir-fail" type="number" value="0" style="width:55px"></label>
            <label>Backup Age h <input id="ms-gir-bak" type="number" value="4" style="width:55px"></label>
            <label><input id="ms-gir-cab" type="checkbox" checked> CAB Approved</label>
            <label><input id="ms-gir-red" type="checkbox" checked> Redundant</label>
            <label><input id="ms-gir-rt" type="checkbox" checked> Routing/BGW Healthy</label>
            <label><input id="ms-gir-bver" type="checkbox"> Backup Verified</label>
            <label><input id="ms-gir-mon" type="checkbox" checked> Monitoring Ready</label>
            <label><input id="ms-gir-cmp" type="checkbox"> Compat Matrix Checked</label>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = evaluateMaintenanceReadiness({
            targetDevice: panel.querySelector('#ms-gir-dev').value,
            remainingCapacityPct: panel.querySelector('#ms-gir-cap').value,
            activeFailures: panel.querySelector('#ms-gir-fail').value,
            backupAgeHours: panel.querySelector('#ms-gir-bak').value,
            cabApproved: panel.querySelector('#ms-gir-cab').checked,
            topologyRedundant: panel.querySelector('#ms-gir-red').checked,
            routingAndBgwHealthy: panel.querySelector('#ms-gir-rt').checked,
            backupVerified: panel.querySelector('#ms-gir-bver').checked,
            monitoringReady: panel.querySelector('#ms-gir-mon').checked,
            compatMatrixChecked: panel.querySelector('#ms-gir-cmp').checked
          });
          panel.querySelector('#ms-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>GO Allowed:</strong> ${r.goAllowed}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else if (tab === 9) {
        panel.innerHTML = `<h3>${safeEsc(L.tab9)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="ms-dr-type">${DR_FAILURE_TYPES.map((t) => `<option value="${t}">${safeEsc(t)}</option>`).join('')}</select>
            <select id="ms-dr-act"><option value="assess">assess</option><option value="failover-to-dr">failover-to-dr</option><option value="declare-restored">declare-restored</option><option value="failback-to-primary">failback-to-primary</option></select>
            <label>RTO Target m <input id="ms-dr-rto" type="number" value="15" style="width:50px"></label>
            <label>RPO Target m <input id="ms-dr-rpo" type="number" value="5" style="width:50px"></label>
            <label>Observed Lag m <input id="ms-dr-lag" type="number" value="1" style="width:50px"></label>
            <label><input id="ms-dr-net" type="checkbox" checked> Network Reachable</label>
            <label><input id="ms-dr-fw" type="checkbox" checked> FW State Synced</label>
            <label><input id="ms-dr-sto" type="checkbox"> Storage Consistent</label>
            <label><input id="ms-dr-db" type="checkbox"> DB Ready</label>
            <label><input id="ms-dr-app" type="checkbox"> App Health OK</label>
            <label><input id="ms-dr-dns" type="checkbox"> DNS Verified</label>
            <label><input id="ms-dr-pre" type="checkbox"> Primary Prechecks OK</label>
            <label><input id="ms-dr-rev" type="checkbox"> Reverse Sync OK</label>
            <button type="button" id="ms-go">${safeEsc(L.run)}</button>
          </div>
          <div id="ms-out"></div>`;
        const run = () => {
          const r = simulateDrDecision({
            failureType: panel.querySelector('#ms-dr-type').value,
            action: panel.querySelector('#ms-dr-act').value,
            targetRtoMinutes: panel.querySelector('#ms-dr-rto').value,
            targetRpoMinutes: panel.querySelector('#ms-dr-rpo').value,
            observedRpoLagMinutes: panel.querySelector('#ms-dr-lag').value,
            networkReachable: panel.querySelector('#ms-dr-net').checked,
            firewallStateSynced: panel.querySelector('#ms-dr-fw').checked,
            storageConsistent: panel.querySelector('#ms-dr-sto').checked,
            dbReady: panel.querySelector('#ms-dr-db').checked,
            appHealthCheckPassed: panel.querySelector('#ms-dr-app').checked,
            dnsCutoverVerified: panel.querySelector('#ms-dr-dns').checked,
            primaryPrechecksPassed: panel.querySelector('#ms-dr-pre').checked,
            reverseReplicationSynced: panel.querySelector('#ms-dr-rev').checked,
            strictFailbackDeps: true
          });
          panel.querySelector('#ms-out').innerHTML = `<p><strong>Decision:</strong> ${safeEsc(r.decision)} · <strong>Service Restored:</strong> ${r.serviceRestored} · <strong>Failback Safe:</strong> ${r.failbackSafe}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#ms-go').onclick = run;
        run();
      } else {
        let activeCase = MULTISITE_INCIDENT_CASES[0];
        let activeMode = 'CHALLENGE';
        let selectedLimitSec = 180;
        let hintsUsed = 0;
        let submitted = false;
        let attemptSeq = 0;
        const drawCase = () => {
          stopTimer();
          hintsUsed = 0;
          submitted = false;
          const attemptKey = `${activeCase.id}-${activeMode}-${++attemptSeq}-${Date.now()}`;
          panel.innerHTML = `<h3>${safeEsc(L.tab10)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="ms-ic-sel">${MULTISITE_INCIDENT_CASES.map((c) => `<option value="${c.id}" ${c.id === activeCase.id ? 'selected' : ''}>${safeEsc(c.title)}</option>`).join('')}</select>
              <select id="ms-ic-mode">
                <option value="CHALLENGE" ${activeMode === 'CHALLENGE' ? 'selected' : ''}>${safeEsc(L.modeChallenge)}</option>
                <option value="GUIDED" ${activeMode === 'GUIDED' ? 'selected' : ''}>${safeEsc(L.modeGuided)}</option>
                <option value="LEARN" ${activeMode === 'LEARN' ? 'selected' : ''}>${safeEsc(L.modeLearn)}</option>
                <option value="TIMED_INTERVIEW" ${activeMode === 'TIMED_INTERVIEW' ? 'selected' : ''}>${safeEsc(L.modeTimed)}</option>
              </select>
              ${activeMode === 'TIMED_INTERVIEW' ? `<select id="ms-ic-limit"><option value="180" ${selectedLimitSec === 180 ? 'selected' : ''}>3 ${safeEsc(L.minLbl)}</option><option value="300" ${selectedLimitSec === 300 ? 'selected' : ''}>5 ${safeEsc(L.minLbl)}</option><option value="600" ${selectedLimitSec === 600 ? 'selected' : ''}>10 ${safeEsc(L.minLbl)}</option></select>` : ''}
              ${activeMode === 'GUIDED' ? `<button type="button" id="ms-ic-hint">${safeEsc(L.hintBtn)}</button>` : ''}
              <button type="button" id="ms-ic-reset">${safeEsc(L.retryBtn)}</button>
              <span id="ms-ic-timer" style="align-self:center;font-weight:700"></span>
            </div>
            <p><strong>${safeEsc(activeCase.businessImpact)}</strong> <em>${safeEsc(activeCase.symptom)}</em></p>
            <div id="ms-ic-hint-box" style="margin-bottom:6px;font-size:0.88em"></div>
            <div id="ms-ic-form" style="display:grid;gap:8px;font-size:0.9em">
              <div><b>${safeEsc(L.timelineLbl)}:</b><br>${activeCase.timelines.map((t) => `<label><input type="radio" name="ms-tl" value="${t.id}"> ${safeEsc(t.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.evidenceLbl)}:</b><br>${activeCase.probes.map((p) => `<label><input type="checkbox" class="ms-ic-probe" value="${safeEsc(p.id)}"> ${safeEsc(p.label)}${activeMode === 'LEARN' ? ` <small>— ${safeEsc(p.evidence)}</small>` : ''}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.impactLbl)}:</b><br>${activeCase.impacts.map((i) => `<label><input type="radio" name="ms-imp" value="${i.id}"> ${safeEsc(i.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.escalationLbl)}:</b><br>${activeCase.escalations.map((e) => `<label><input type="radio" name="ms-esc" value="${e.id}"> ${safeEsc(e.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.recoveryLbl)}:</b><br>${activeCase.recoveries.map((r) => `<label><input type="radio" name="ms-rec" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.commLbl)}:</b><br>${activeCase.comms.map((c) => `<label><input type="radio" name="ms-com" value="${c.id}"> ${safeEsc(c.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.rcaLbl)}:</b><br>${activeCase.rcas.map((r) => `<label><input type="radio" name="ms-rca" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
            </div>
            <button type="button" id="ms-ic-submit" style="margin-top:8px">${safeEsc(L.submitBtn)}</button>
            <div id="ms-out" style="margin-top:8px"></div>`;

          const lockForm = () => {
            panel.querySelectorAll('#ms-ic-form input, #ms-ic-submit, #ms-ic-hint').forEach((el) => { el.disabled = true; });
          };
          const clock = interviewClock(selectedLimitSec);
          const submit = () => {
            if (submitted) return;
            submitted = true;
            stopTimer();
            lockForm();
            const evidenceUsed = [...panel.querySelectorAll('.ms-ic-probe:checked')].map((el) => el.value);
            const finalElapsed = activeMode === 'TIMED_INTERVIEW' ? clock().elapsed : 0;
            const r = scoreIncidentCommander({
              caseId: activeCase.id,
              mode: activeMode,
              hintsUsed,
              elapsedSec: finalElapsed,
              timeLimitSec: selectedLimitSec,
              timelineStep: panel.querySelector('input[name="ms-tl"]:checked')?.value,
              evidenceUsed,
              impactPriority: panel.querySelector('input[name="ms-imp"]:checked')?.value,
              escalation: panel.querySelector('input[name="ms-esc"]:checked')?.value,
              recoveryDecision: panel.querySelector('input[name="ms-rec"]:checked')?.value,
              execComm: panel.querySelector('input[name="ms-com"]:checked')?.value,
              postIncidentRca: panel.querySelector('input[name="ms-rca"]:checked')?.value
            });
            try {
              const rec = JSON.parse(localStorage.getItem('sne_academy_v1') || '{}');
              const hist = Array.isArray(rec.multisiteHistory) ? rec.multisiteHistory : [];
              if (!hist.some((h) => h.attemptKey === attemptKey)) {
                rec.multisiteHistory = [{ attemptKey, id: activeCase.id, mode: activeMode, score: r.totalScore, grade: r.grade, elapsedSec: finalElapsed, timeLimitSec: activeMode === 'TIMED_INTERVIEW' ? selectedLimitSec : null, timedOut: r.timedOut, ts: new Date().toISOString() }, ...hist].slice(0, 20);
                localStorage.setItem('sne_academy_v1', JSON.stringify(rec));
              }
            } catch { /* ignore storage errors */ }
            panel.querySelector('#ms-out').innerHTML = `<p><strong>${safeEsc(L.modeLbl)}:</strong> ${safeEsc(r.mode)} · <strong>${safeEsc(L.scoreLbl)}:</strong> ${r.totalScore}/100 · <strong>${safeEsc(L.gradeLbl)}:</strong> ${safeEsc(r.grade)}${r.timedOut ? ` · <b>${safeEsc(L.timedOut)}</b>` : ''}${r.zeroEvidence ? ` (${safeEsc(L.cappedLbl)})` : ''}</p><p><small>${safeEsc(L.lockedNote)}</small></p>${jsonDetails(r)}`;
          };

          if (activeMode === 'TIMED_INTERVIEW') {
            const tEl = panel.querySelector('#ms-ic-timer');
            const tick = () => {
              if (panel.isConnected === false) { stopTimer(); return; }
              const { remaining: rem, expired } = clock();
              if (tEl) tEl.textContent = `${L.remaining}: ${rem}s`;
              if (expired) submit();
            };
            activeTimer = setInterval(tick, 1000);
            tick();
          }
          if (panel.querySelector('#ms-ic-limit')) {
            panel.querySelector('#ms-ic-limit').onchange = () => { selectedLimitSec = Number(panel.querySelector('#ms-ic-limit').value) || 180; drawCase(); };
          }
          if (panel.querySelector('#ms-ic-hint')) {
            panel.querySelector('#ms-ic-hint').onclick = () => {
              if (submitted) return;
              hintsUsed++;
              panel.querySelector('#ms-ic-hint-box').innerHTML = `<em>#${hintsUsed}: ${safeEsc(L.hintText)}</em>`;
            };
          }
          panel.querySelector('#ms-ic-reset').onclick = drawCase;
          panel.querySelector('#ms-ic-sel').onchange = () => {
            activeCase = MULTISITE_INCIDENT_CASES.find((c) => c.id === panel.querySelector('#ms-ic-sel').value) || MULTISITE_INCIDENT_CASES[0];
            drawCase();
          };
          panel.querySelector('#ms-ic-mode').onchange = () => { activeMode = panel.querySelector('#ms-ic-mode').value; drawCase(); };
          panel.querySelector('#ms-ic-submit').onclick = () => submit();
        };
        drawCase();
      }
    };

    work.querySelectorAll('.multisite-tab').forEach((b) => {
      b.onclick = () => drawTab(Number(b.dataset.multisiteTab));
    });
    drawTab(1);
  }

  return {
    EDUCATIONAL_NOTE,
    UI_STRINGS,
    EUROFORGE_REF,
    SPEED_UNITS,
    VOLUME_UNITS,
    BGW_FAILURE_SCENARIOS,
    INTERSITE_WALK_PRESETS,
    NDFC_VALID_ACTIONS,
    NDFC_API_STAGES,
    DR_FAILURE_TYPES,
    MULTISITE_INCIDENT_CASES,
    designMultiSiteTopology,
    renderMultiSiteSvg,
    calculateDciCapacityAndReplication,
    simulateBgwFailure,
    walkInterSitePacket,
    simulateMultiSiteRoutePropagation,
    createNdfcControllerState,
    simulateNdfcIntentCompliance,
    simulateNdfcApiWorkflow,
    evaluateMaintenanceReadiness,
    simulateDrDecision,
    interviewClock,
    scoreIncidentCommander,
    renderMultisiteTools
  };
});
