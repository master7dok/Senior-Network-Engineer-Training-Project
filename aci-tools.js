/**
 * Cisco ACI Engineering Workbench (#/academy/aci).
 * 100% offline UMD module (zero fetch, zero eval, zero new Function; browser + Node testable).
 *
 * EuroForge Reference Environment:
 *  - Sites / Pods: DC-ALPHA (Pod 1), DC-BETA (Pod 2 / Site 2), DR-GAMMA (Site 3)
 *  - Management: APIC-ALPHA-01/02/03 (Quorum 3, OOB 10.250.0.11..13), NDO-CLUSTER-01
 *  - Nodes: ALPHA-SPINE-101/102, ALPHA-LEAF-101..104 (Node 111..114), ALPHA-BL-105/106 (Node 115/116), WAN-RTR-01/02
 *  - Tenant: TEN-PRODUCTION, VRF-PROD, BD-WEB-101, BD-APP-102, BD-DB-103, BD-ERP-104,
 *            EPG-WEB, EPG-APP, EPG-DB, CON-WEB-TO-APP, L3OUT-WAN-BGP, EXTEPG-CORP-WAN
 *  - Access: PHYS-DOM-PROD, VP-PHYS-STATIC, AEP-PROD-SERVERS
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    root.ACI_TOOLS = api;
    root.renderAciTools = api.renderAciTools;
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
    en: 'Simplified educational model — does NOT replace live APIC/Nexus 9000 ACI hardware verification. All moquery, API payloads, and CLI outputs are Simulated evidence · Device tested: 0.',
    uk: 'Спрощена навчальна модель — НЕ замінює перевірку на живому обладнанні APIC/Nexus 9000 ACI. Усі дані moquery, відповіді API та CLI — Simulated evidence · Device tested: 0.',
    pl: 'Uproszczony model edukacyjny — NIE zastępuje weryfikacji na fizycznym sprzęcie APIC/Nexus 9000 ACI. Wszystkie dane moquery, odpowiedzi API i CLI to Simulated evidence · Device tested: 0.'
  };

  const UI_STRINGS = {
    en: {
      title: 'Cisco ACI Engineering Workbench (12 Interactive Tools)',
      run: 'Evaluate',
      reset: 'Reset',
      execute: 'Run Action',
      submitBtn: 'Submit & Score',
      retryBtn: 'New Attempt / Reset',
      hintBtn: 'Reveal Hint (-5 pts)',
      raw: 'Advanced: Raw JSON Evidence',
      tab1: '1. Fabric Designer',
      tab2: '2. APIC MIT Explorer',
      tab3: '3. Access Policy Chain',
      tab4: '4. Tenant / VRF / BD',
      tab5: '5. Contract Simulator',
      tab6: '6. Endpoint Learning',
      tab7: '7. Packet Walk',
      tab8: '8. L3Out Simulator',
      tab9: '9. APIC API Workshop',
      tab10: '10. ACI Console',
      tab11: '11. Migration & Change',
      tab12: '12. Incident Commander',
      topologyLbl: 'EuroForge ACI Pod & Quorum Topology (Simulated)',
      scoreLbl: 'Score',
      gradeLbl: 'Grade',
      modeLbl: 'Mode',
      nextStepBtn: 'Step Forward',
      checkPredBtn: 'Check Next Stage Prediction',
      timelineLbl: '1. Initial Triage & Timeline',
      evidenceLbl: '2. Diagnostic Evidence Probes',
      impactLbl: '3. Impact & Priority',
      escalationLbl: '4. Cross-Team Escalation',
      recoveryLbl: '5. Recovery Decision',
      commLbl: '6. Executive Communication',
      rcaLbl: '7. Post-Incident RCA & Prevention',
      timedOut: 'TIMED OUT',
      cappedLbl: 'Capped <= 35 (no valid evidence)',
      lockedNote: 'Attempt locked & saved to localStorage.sne_academy_v1.aciHistory. Click Reset for a new attempt.',
      remaining: 'Time left',
      minLbl: 'min',
      modeChallenge: 'Challenge (Graded)',
      modeGuided: 'Guided (Hints)',
      modeLearn: 'Learn (Practice Only)',
      modeTimed: 'Timed Interview',
      hintText: 'Verify APIC cluster quorum separately from Leaf/Spine forwarding, inspect access policy chains for F0467 faults, check COOP/EP tables, and separate L3Out BGP adjacency from External EPG pcTag contracts.'
    },
    uk: {
      title: 'Інженерна лабораторія Cisco ACI (12 інтерактивних інструментів)',
      run: 'Оцінити',
      reset: 'Скинути',
      execute: 'Виконати дію',
      submitBtn: 'Надіслати та оцінити',
      retryBtn: 'Нова спроба / Скинути',
      hintBtn: 'Підказка (-5 балів)',
      raw: 'Розширено: сирий JSON',
      tab1: '1. Дизайнер фабрики',
      tab2: '2. APIC MIT дерева',
      tab3: '3. Політики доступу',
      tab4: '4. Tenant / VRF / BD',
      tab5: '5. Симулятор контрактів',
      tab6: '6. Навчання Endpoint',
      tab7: '7. Шлях пакета',
      tab8: '8. Симулятор L3Out',
      tab9: '9. Майстерня APIC API',
      tab10: '10. Консоль ACI',
      tab11: '11. Міграція та зміни',
      tab12: '12. Інцидент-командир',
      topologyLbl: 'Топологія EuroForge ACI Pod і кворуму (симуляція)',
      scoreLbl: 'Бал',
      gradeLbl: 'Рівень',
      modeLbl: 'Режим',
      nextStepBtn: 'Наступний крок',
      checkPredBtn: 'Перевірити прогноз етапу',
      timelineLbl: '1. Початковий тріаж і таймлайн',
      evidenceLbl: '2. Діагностичні докази',
      impactLbl: '3. Вплив та пріоритет',
      escalationLbl: '4. Крос-командна ескалація',
      recoveryLbl: '5. Рішення щодо відновлення',
      commLbl: '6. Комунікація для керівництва',
      rcaLbl: '7. RCA та профілактика',
      timedOut: 'ЧАС ВИЙШОВ',
      cappedLbl: 'Обмежено <= 35 (немає доказів)',
      lockedNote: 'Спробу зафіксовано у localStorage.sne_academy_v1.aciHistory. Натисніть Скинути для нової спроби.',
      remaining: 'Залишилось часу',
      minLbl: 'хв',
      modeChallenge: 'Іспит (з оцінкою)',
      modeGuided: 'З підказками',
      modeLearn: 'Навчання (без рейтингу)',
      modeTimed: 'Інтервʼю на час',
      hintText: 'Відокремлюйте кворум APIC від форвардингу Leaf/Spine, перевіряйте ланцюжок політик доступу на Fault F0467, таблиці COOP/EP та класифікацію External EPG pcTag у L3Out.'
    },
    pl: {
      title: 'Laboratorium Cisco ACI (12 interaktywnych narzędzi)',
      run: 'Oceń',
      reset: 'Resetuj',
      execute: 'Wykonaj akcję',
      submitBtn: 'Wyślij i oceń',
      retryBtn: 'Nowa próba / Resetuj',
      hintBtn: 'Pokaż podpowiedź (-5 pkt)',
      raw: 'Zaawansowane: surowy JSON',
      tab1: '1. Projektant Fabric',
      tab2: '2. Eksplorator APIC MIT',
      tab3: '3. Łańcuch Access Policy',
      tab4: '4. Tenant / VRF / BD',
      tab5: '5. Symulator kontraktów',
      tab6: '6. Uczenie Endpoint',
      tab7: '7. Przebieg pakietu',
      tab8: '8. Symulator L3Out',
      tab9: '9. Warsztat APIC API',
      tab10: '10. Konsola ACI',
      tab11: '11. Migracja i zmiany',
      tab12: '12. Incident Commander',
      topologyLbl: 'Topologia EuroForge ACI Pod i kworum (symulacja)',
      scoreLbl: 'Wynik',
      gradeLbl: 'Ocena',
      modeLbl: 'Tryb',
      nextStepBtn: 'Następny krok',
      checkPredBtn: 'Sprawdź prognozę etapu',
      timelineLbl: '1. Wstępny triaż i oś czasu',
      evidenceLbl: '2. Sondy diagnostyczne',
      impactLbl: '3. Wpływ i priorytet',
      escalationLbl: '4. Eskalacja międzyzespołowa',
      recoveryLbl: '5. Decyzja odtwarzania',
      commLbl: '6. Komunikacja wykonawcza',
      rcaLbl: '7. RCA i prewencja',
      timedOut: 'CZAS MINĄŁ',
      cappedLbl: 'Limit <= 35 (brak dowodów)',
      lockedNote: 'Próba zablokowana i zapisana w localStorage.sne_academy_v1.aciHistory. Kliknij Resetuj, aby spróbować ponownie.',
      remaining: 'Pozostały czas',
      minLbl: 'min',
      modeChallenge: 'Wyzwanie (na ocenę)',
      modeGuided: 'Z podpowiedziami',
      modeLearn: 'Nauka (bez rankingu)',
      modeTimed: 'Rozmowa na czas',
      hintText: 'Oddziel kworum APIC od przekazywania Leaf/Spine, sprawdzaj łańcuch Access Policy pod kątem Fault F0467, tabele COOP/EP oraz klasyfikację External EPG pcTag w L3Out.'
    }
  };

  const EUROFORGE_ACI_REF = Object.freeze({
    pods: ['DC-ALPHA (Pod 1)', 'DC-BETA (Pod 2)', 'DR-GAMMA (Site 3)'],
    apics: ['APIC-ALPHA-01', 'APIC-ALPHA-02', 'APIC-ALPHA-03'],
    spines: ['ALPHA-SPINE-101', 'ALPHA-SPINE-102'],
    leaves: ['ALPHA-LEAF-101', 'ALPHA-LEAF-102', 'ALPHA-LEAF-103', 'ALPHA-LEAF-104'],
    borderLeaves: ['ALPHA-BL-105', 'ALPHA-BL-106'],
    nodeIds: [111, 112, 113, 114, 115, 116],
    infraVlan: 3967,
    tepPool: '10.0.0.0/16',
    gipoPool: '225.0.0.0/15',
    tenant: 'TEN-PRODUCTION',
    vrf: 'VRF-PROD',
    bds: ['BD-WEB-101', 'BD-APP-102', 'BD-DB-103', 'BD-ERP-104'],
    epgs: ['EPG-WEB', 'EPG-APP', 'EPG-DB', 'EPG-ERP-MFG'],
    contracts: ['CON-WEB-TO-APP', 'CON-APP-TO-DB', 'CON-WAN-TO-WEB', 'CON-SHARED-DNS-AD'],
    l3out: 'L3OUT-WAN-BGP',
    extEpg: 'EXTEPG-CORP-WAN',
    access: {
      physDom: 'PHYS-DOM-PROD',
      vmmDom: 'VMM-DOM-VMWARE',
      l3Dom: 'L3DOM-WAN-BGP',
      vlanPoolStatic: 'VP-PHYS-STATIC',
      vlanPoolDyn: 'VP-VMM-DYN',
      aep: 'AEP-PROD-SERVERS'
    },
    wanRouters: ['WAN-RTR-01', 'WAN-RTR-02'],
    firewall: 'FW-ALPHA-HA'
  });

  function toPosInt(v) {
    const n = Number(v);
    return Number.isFinite(n) && n > 0 && Math.floor(n) === n ? n : null;
  }

  function toNonNegInt(v) {
    const n = Number(v);
    return Number.isFinite(n) && n >= 0 && Math.floor(n) === n ? n : null;
  }

  function isBlank(v) {
    return v === undefined || v === null || String(v).trim() === '';
  }

  function parseList(v) {
    if (Array.isArray(v)) return v.map((x) => String(x).trim()).filter(Boolean);
    if (isBlank(v)) return [];
    return String(v).split(/[\s,;]+/).map((x) => x.trim()).filter(Boolean);
  }

  // =========================================================================
  // TOOL 1: ACI FABRIC DESIGNER & APIC QUORUM VS DATA PLANE
  // =========================================================================
  function designAciFabric(opts = {}) {
    const pods = opts.pods === undefined ? 1 : Number(opts.pods);
    const spineCount = opts.spineCount === undefined ? 2 : Number(opts.spineCount);
    const leafCount = opts.leafCount === undefined ? 4 : Number(opts.leafCount);
    const apicCount = opts.apicCount === undefined ? 3 : Number(opts.apicCount);
    const borderLeafCount = opts.borderLeafCount === undefined ? 2 : Number(opts.borderLeafCount);
    const uplinkCapacityGbps = opts.uplinkCapacityGbps === undefined ? 100 : Number(opts.uplinkCapacityGbps);

    if (![1, 2, 3].includes(pods)) {
      return { valid: false, error: 'INVALID_PODS: pods must be 1, 2, or 3.' };
    }
    if (!Number.isInteger(spineCount) || spineCount < 0 || spineCount > 12) {
      return { valid: false, error: 'INVALID_SPINE_COUNT: must be integer 0..12.' };
    }
    if (!Number.isInteger(leafCount) || leafCount < 0 || leafCount > 64) {
      return { valid: false, error: 'INVALID_LEAF_COUNT: must be integer 0..64.' };
    }
    if (!Number.isInteger(apicCount) || apicCount < 1 || apicCount > 7) {
      return { valid: false, error: 'INVALID_APIC_COUNT: must be integer 1..7.' };
    }
    if (!Number.isInteger(borderLeafCount) || borderLeafCount < 0 || borderLeafCount > leafCount) {
      return { valid: false, error: 'INVALID_BORDER_LEAF_COUNT: must be integer 0..leafCount.' };
    }
    if (!Number.isFinite(uplinkCapacityGbps) || uplinkCapacityGbps <= 0) {
      return { valid: false, error: 'INVALID_UPLINK_CAPACITY: must be > 0 Gbps.' };
    }

    const disabledSet = new Set(parseList(opts.disabledDevices).map((x) => x.toUpperCase()));
    const disabledLinksSet = new Set(parseList(opts.disabledLinks).map((x) => x.toUpperCase()));

    const apics = Array.from({ length: apicCount }, (_, i) => {
      const id = `APIC-ALPHA-0${i + 1}`;
      return { id, up: !disabledSet.has(id) };
    });
    const spines = Array.from({ length: spineCount }, (_, i) => {
      const id = `ALPHA-SPINE-${101 + i}`;
      return { id, up: !disabledSet.has(id) };
    });
    const leaves = Array.from({ length: leafCount }, (_, i) => {
      const isBorder = i >= leafCount - borderLeafCount;
      const id = isBorder ? `ALPHA-BL-${101 + i}` : `ALPHA-LEAF-${101 + i}`;
      const alias = isBorder && i === leafCount - borderLeafCount ? 'ALPHA-BL-105' : (isBorder && i === leafCount - borderLeafCount + 1 ? 'ALPHA-BL-106' : id);
      const up = !disabledSet.has(id) && !disabledSet.has(alias);
      return { id, alias, role: isBorder ? 'BORDER_LEAF' : 'COMPUTE_LEAF', nodeId: 111 + i, up };
    });

    const links = [];
    for (const leaf of leaves) {
      for (const spine of spines) {
        const linkId = `${leaf.id}--${spine.id}`;
        const up = leaf.up && spine.up && !disabledLinksSet.has(linkId.toUpperCase());
        links.push({ id: linkId, from: leaf.id, to: spine.id, capacityGbps: uplinkCapacityGbps, up });
      }
    }

    const upApics = apics.filter((a) => a.up).length;
    const majorityRequired = Math.floor(apicCount / 2) + 1;
    const quorumAlive = upApics >= majorityRequired;

    let managementPlaneStatus = 'HEALTHY_QUORUM';
    if (upApics === 0) managementPlaneStatus = 'CLUSTER_DOWN';
    else if (!quorumAlive) managementPlaneStatus = 'QUORUM_LOST_READ_ONLY';
    else if (upApics < apicCount) managementPlaneStatus = 'DEGRADED_QUORUM_SURVIVED';

    const upSpines = spines.filter((s) => s.up).length;
    const upLeaves = leaves.filter((l) => l.up).length;
    const upLinks = links.filter((l) => l.up).length;
    const leavesWithFabricPath = leaves.filter((l) => l.up && links.some((lk) => lk.from === l.id && lk.up)).length;

    const dataPlaneForwardingAlive = upSpines >= 1 && upLeaves >= 1 && upLinks >= 1;
    const newPolicyCommitsAllowed = quorumAlive;

    let fabricVerdict = 'HEALTHY';
    if (!dataPlaneForwardingAlive) fabricVerdict = 'DATA_PLANE_ISOLATED';
    else if (!quorumAlive) fabricVerdict = 'FORWARDING_SURVIVES_POLICY_COMMITS_FAILED';
    else if (upApics < apicCount || upSpines < spineCount || upLeaves < leafCount || upLinks < links.length) {
      fabricVerdict = 'DEGRADED_FORWARDING_ACTIVE';
    }

    const warnings = [];
    if (apicCount % 2 === 0) {
      warnings.push(`Even APIC count (${apicCount}) cannot tolerate split-brain better than ${apicCount - 1}; use 3 or 5 APICs in production.`);
    }
    if (apicCount === 1) {
      warnings.push('Single-APIC cluster has zero controller redundancy.');
    }
    if (pods > 1 && upSpines === 0) {
      warnings.push('Multi-Pod IPN reachability requires at least 1 healthy Spine per pod.');
    }
    if (!quorumAlive && dataPlaneForwardingAlive) {
      warnings.push(`Management plane quorum lost (${upApics}/${apicCount} APICs up; need ${majorityRequired}): existing Leaf/Spine data-plane forwarding SURVIVES, but new APIC policy commits FAIL.`);
    }

    const totalFabricCapacityGbps = upLinks * uplinkCapacityGbps;

    return {
      valid: true,
      pods,
      apicCount,
      upApics,
      majorityRequired,
      quorumAlive,
      managementPlaneStatus,
      newPolicyCommitsAllowed,
      spineCount,
      upSpines,
      leafCount,
      upLeaves,
      borderLeafCount,
      leavesWithFabricPath,
      totalLinks: links.length,
      upLinks,
      uplinkCapacityGbps,
      totalFabricCapacityGbps,
      dataPlaneForwardingAlive,
      fabricVerdict,
      apics,
      spines,
      leaves,
      links,
      warnings
    };
  }

  function renderAciFabricSvg(design, L = UI_STRINGS.en, esc = DEFAULT_ESC) {
    if (!design || !design.valid) return '';
    const w = 680;
    const h = 230;
    const apicBoxes = design.apics.map((a, i) => {
      const x = 30 + i * 115;
      const fill = a.up ? '#10b981' : '#ef4444';
      return `<rect x="${x}" y="14" width="102" height="28" rx="5" fill="${fill}" fill-opacity="0.22" stroke="${fill}"/><text x="${x + 51}" y="32" text-anchor="middle" fill="#e2e8f0" font-size="10">${esc(a.id)}</text>`;
    }).join('');
    const spineBoxes = design.spines.map((s, i) => {
      const x = 140 + i * 150;
      const fill = s.up ? '#38bdf8' : '#ef4444';
      return `<rect x="${x}" y="70" width="126" height="30" rx="5" fill="${fill}" fill-opacity="0.22" stroke="${fill}"/><text x="${x + 63}" y="89" text-anchor="middle" fill="#e2e8f0" font-size="10">${esc(s.id)}</text>`;
    }).join('');
    const leafSlice = design.leaves.slice(0, 6);
    const leafBoxes = leafSlice.map((l, i) => {
      const x = 20 + i * 108;
      const fill = l.up ? (l.role === 'BORDER_LEAF' ? '#a78bfa' : '#22c55e') : '#ef4444';
      return `<rect x="${x}" y="160" width="96" height="32" rx="5" fill="${fill}" fill-opacity="0.22" stroke="${fill}"/><text x="${x + 48}" y="179" text-anchor="middle" fill="#e2e8f0" font-size="9">${esc(l.id)}</text>`;
    }).join('');
    const linkLines = design.links.slice(0, 12).map((lk) => {
      const lIdx = leafSlice.findIndex((l) => l.id === lk.from);
      const sIdx = design.spines.findIndex((s) => s.id === lk.to);
      if (lIdx < 0 || sIdx < 0) return '';
      const x1 = 68 + lIdx * 108;
      const x2 = 203 + sIdx * 150;
      return `<line x1="${x1}" y1="160" x2="${x2}" y2="100" stroke="${lk.up ? '#38bdf8' : '#ef4444'}" stroke-width="1.5" stroke-dasharray="${lk.up ? 'none' : '4 3'}"/>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" style="max-width:680px;background:#0f172a;border-radius:8px;border:1px solid #334155">
      <text x="16" y="216" fill="#94a3b8" font-size="10">${esc(L.topologyLbl)} · Quorum: ${design.upApics}/${design.apicCount} (${esc(design.managementPlaneStatus)}) · DataPlane: ${design.dataPlaneForwardingAlive ? 'ALIVE' : 'DOWN'}</text>
      ${linkLines}${apicBoxes}${spineBoxes}${leafBoxes}
    </svg>`;
  }

  // =========================================================================
  // TOOL 2: APIC MANAGED OBJECT (MIT) EXPLORER
  // =========================================================================
  const APIC_MIT_OBJECTS = Object.freeze({
    fvTenant: {
      cls: 'fvTenant',
      rn: 'tn-TEN-PRODUCTION',
      dn: 'uni/tn-TEN-PRODUCTION',
      parentClass: 'polUni',
      parentDn: 'uni',
      children: ['fvCtx', 'fvBD', 'fvAp', 'vzBrCP', 'vzFilter', 'l3extOut'],
      attrs: { name: 'TEN-PRODUCTION', descr: 'EuroForge Production Tenant' },
      dependencyChain: 'polUni -> fvTenant (administrative boundary for VRFs, BDs, APs, Contracts, L3Outs)'
    },
    fvCtx: {
      cls: 'fvCtx',
      rn: 'ctx-VRF-PROD',
      dn: 'uni/tn-TEN-PRODUCTION/ctx-VRF-PROD',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['vzAny', 'fvRsCtxToExtRouteTagPol'],
      attrs: { name: 'VRF-PROD', pcEnfPref: 'enforced', pcEnfDir: 'ingress' },
      dependencyChain: 'fvTenant -> fvCtx (L3 routing & policy enforcement domain; pcEnfPref=enforced requires contracts)'
    },
    fvBD: {
      cls: 'fvBD',
      rn: 'BD-BD-WEB-101',
      dn: 'uni/tn-TEN-PRODUCTION/BD-BD-WEB-101',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['fvSubnet', 'fvRsCtx', 'fvRsBDToOut'],
      attrs: { name: 'BD-WEB-101', unicastRoute: 'yes', unkMacUcastAct: 'proxy', arpFlood: 'no' },
      dependencyChain: 'fvTenant -> fvBD -> fvRsCtx(VRF-PROD) -> fvSubnet(10.101.1.1/24) -> fvRsBDToOut(L3OUT-WAN-BGP)'
    },
    fvAp: {
      cls: 'fvAp',
      rn: 'ap-AP-ERP-3TIER',
      dn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['fvAEPg'],
      attrs: { name: 'AP-ERP-3TIER', prio: 'unspecified' },
      dependencyChain: 'fvTenant -> fvAp (logical container grouping tier EPGs)'
    },
    fvAEPg: {
      cls: 'fvAEPg',
      rn: 'epg-EPG-WEB',
      dn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB',
      parentClass: 'fvAp',
      parentDn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER',
      children: ['fvRsBd', 'fvRsDomAtt', 'fvRsPathAtt', 'fvRsCons', 'fvRsProv'],
      attrs: { name: 'EPG-WEB', pcTag: '32770', prefGrMemb: 'exclude' },
      dependencyChain: 'fvAEPg -> fvRsBd(BD-WEB-101) + fvRsDomAtt(PHYS-DOM-PROD) + fvRsPathAtt(vlan-101) + fvRsCons/fvRsProv'
    },
    vzBrCP: {
      cls: 'vzBrCP',
      rn: 'brc-CON-WEB-TO-APP',
      dn: 'uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['vzSubj'],
      attrs: { name: 'CON-WEB-TO-APP', scope: 'context' },
      dependencyChain: 'fvTenant -> vzBrCP -> vzSubj -> vzRsSubjFiltAtt -> vzFilter -> vzEntry'
    },
    vzSubj: {
      cls: 'vzSubj',
      rn: 'subj-SUBJ-HTTPS',
      dn: 'uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP/subj-SUBJ-HTTPS',
      parentClass: 'vzBrCP',
      parentDn: 'uni/tn-TEN-PRODUCTION/brc-CON-WEB-TO-APP',
      children: ['vzRsSubjFiltAtt', 'vzRsSubjGraphAtt'],
      attrs: { name: 'SUBJ-HTTPS', revFltPorts: 'yes', consMatchT: 'AtleastOne', provMatchT: 'AtleastOne' },
      dependencyChain: 'vzBrCP -> vzSubj (controls bidirectional reverseFilterPorts & optional PBR Service Graph)'
    },
    vzFilter: {
      cls: 'vzFilter',
      rn: 'flt-FLT-TCP-8443',
      dn: 'uni/tn-TEN-PRODUCTION/flt-FLT-TCP-8443',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['vzEntry'],
      attrs: { name: 'FLT-TCP-8443' },
      dependencyChain: 'fvTenant -> vzFilter -> vzEntry (stateless TCAM match rules)'
    },
    vzEntry: {
      cls: 'vzEntry',
      rn: 'e-HTTPS-8443',
      dn: 'uni/tn-TEN-PRODUCTION/flt-FLT-TCP-8443/e-HTTPS-8443',
      parentClass: 'vzFilter',
      parentDn: 'uni/tn-TEN-PRODUCTION/flt-FLT-TCP-8443',
      children: [],
      attrs: { name: 'HTTPS-8443', etherT: 'ip', prot: 'tcp', dFromPort: '8443', dToPort: '8443', stateful: 'no' },
      dependencyChain: 'vzFilter -> vzEntry (leaf hardware zoning-rule TCAM entry; NOT stateful NGFW session tracking)'
    },
    l3extOut: {
      cls: 'l3extOut',
      rn: 'out-L3OUT-WAN-BGP',
      dn: 'uni/tn-TEN-PRODUCTION/out-L3OUT-WAN-BGP',
      parentClass: 'fvTenant',
      parentDn: 'uni/tn-TEN-PRODUCTION',
      children: ['l3extRsEctx', 'l3extRsL3DomAtt', 'l3extLNodeP', 'l3extInstP'],
      attrs: { name: 'L3OUT-WAN-BGP', enforceRtctrl: 'export' },
      dependencyChain: 'l3extOut -> l3extRsEctx(VRF-PROD) + l3extRsL3DomAtt(L3DOM-WAN-BGP) + l3extLNodeP + l3extInstP(EXTEPG-CORP-WAN)'
    },
    infraAttEntityP: {
      cls: 'infraAttEntityP',
      rn: 'attentp-AEP-PROD-SERVERS',
      dn: 'uni/infra/attentp-AEP-PROD-SERVERS',
      parentClass: 'infraInfra',
      parentDn: 'uni/infra',
      children: ['infraRsDomP', 'infraGeneric'],
      attrs: { name: 'AEP-PROD-SERVERS' },
      dependencyChain: 'IPG -> AEP(infraAttEntityP) -> Domain(infraRsDomP -> physDomP) -> VLAN Pool(fvnsVlanInstP)'
    },
    physDomP: {
      cls: 'physDomP',
      rn: 'phys-PHYS-DOM-PROD',
      dn: 'uni/phys-PHYS-DOM-PROD',
      parentClass: 'polUni',
      parentDn: 'uni',
      children: ['infraRsVlanNs'],
      attrs: { name: 'PHYS-DOM-PROD' },
      dependencyChain: 'physDomP -> infraRsVlanNs(VP-PHYS-STATIC) & linked by EPG fvRsDomAtt + AEP infraRsDomP'
    }
  });

  function exploreApicMit(opts = {}) {
    const cls = String(opts.objectClass || 'fvAEPg').trim();
    const obj = APIC_MIT_OBJECTS[cls];
    if (!obj) {
      return {
        valid: false,
        error: `UNKNOWN_MIT_CLASS: ${cls}. Supported: ${Object.keys(APIC_MIT_OBJECTS).join(', ')}`
      };
    }
    const tenant = String(opts.tenantName || 'TEN-PRODUCTION').trim() || 'TEN-PRODUCTION';
    const customName = isBlank(opts.objectName) ? obj.attrs.name : String(opts.objectName).trim();

    let dn = obj.dn.replace('TEN-PRODUCTION', tenant);
    let rn = obj.rn;
    if (customName !== obj.attrs.name) {
      const prefix = obj.rn.split('-')[0];
      rn = `${prefix}-${customName}`;
      const parts = dn.split('/');
      parts[parts.length - 1] = rn;
      dn = parts.join('/');
    }
    const parentDn = obj.parentDn.replace('TEN-PRODUCTION', tenant);
    const attrs = { ...obj.attrs, name: customName, dn, rn };

    const jsonRep = {
      [obj.cls]: {
        attributes: attrs,
        children: obj.children.map((c) => ({ [c]: { attributes: { status: 'child-relation-placeholder' } } }))
      }
    };

    const attrXml = Object.entries(attrs)
      .map(([k, v]) => `${k}="${DEFAULT_ESC(v)}"`)
      .join(' ');
    const childXml = obj.children.length
      ? `\n${obj.children.map((c) => `  <${c} />`).join('\n')}\n</${obj.cls}>`
      : `/>`;
    const xmlRep = obj.children.length
      ? `<${obj.cls} ${attrXml}>${childXml}`
      : `<${obj.cls} ${attrXml} />`;

    return {
      valid: true,
      objectClass: obj.cls,
      dn,
      rn,
      parentClass: obj.parentClass,
      parentDn,
      children: [...obj.children],
      dependencyChain: obj.dependencyChain,
      jsonRep,
      xmlRep,
      moqueryEquivalent: `moquery -c ${obj.cls} -f '${obj.cls}.dn=="${dn}"'`
    };
  }

  // =========================================================================
  // TOOL 3: ACCESS POLICY DEPENDENCY DESIGNER (FAIL-CLOSED)
  // =========================================================================
  function validateAccessPolicyChain(opts = {}) {
    const poolMode = String(opts.vlanPoolMode || 'static').toLowerCase();
    const poolStart = Number(opts.vlanPoolStart ?? 101);
    const poolEnd = Number(opts.vlanPoolEnd ?? 120);
    const encapVlan = Number(opts.encapVlan ?? 103);
    const domainType = String(opts.domainType || 'physical').toLowerCase();
    const infraVlan = Number(opts.infraVlan ?? EUROFORGE_ACI_REF.infraVlan);

    const hasPoolToDom = opts.domainLinkedToPool !== false;
    const hasAepToDom = opts.aepLinkedToDomain !== false;
    const hasIpgToAep = opts.ipgLinkedToAep !== false;
    const hasIfpToIpg = opts.ifpLinkedToIpg !== false;
    const hasSwpToIfp = opts.swpLinkedToIfp !== false;
    const hasEpgToDom = opts.epgLinkedToDomain !== false;
    const hasStaticBinding = opts.staticBindingPresent !== false;

    const ipgMode = String(opts.ipgMode || 'vpc-lacp').toLowerCase();
    const cdpEnabled = opts.cdpEnabled !== false;
    const lldpEnabled = opts.lldpEnabled !== false;
    const lacpMode = String(opts.lacpMode || 'active').toLowerCase();

    const missingEvidence = [];
    if (isBlank(opts.vlanPoolName)) missingEvidence.push('vlanPoolName');
    if (isBlank(opts.domainName)) missingEvidence.push('domainName');
    if (isBlank(opts.aepName)) missingEvidence.push('aepName');
    if (isBlank(opts.ipgName)) missingEvidence.push('ipgName');
    if (isBlank(opts.portSelector)) missingEvidence.push('portSelector');

    if (missingEvidence.length > 0 && opts.requireStrictEvidence !== false) {
      return {
        valid: false,
        verdict: 'INSUFFICIENT_EVIDENCE',
        programmedOnLeaf: false,
        linkUpTrafficDropped: true,
        faultCodes: ['F0467-EVIDENCE-GAP'],
        missingEvidence,
        brokenLinks: [],
        conflicts: [],
        explanation: `Fail-closed: mandatory access policy identifiers missing (${missingEvidence.join(', ')}). Cannot verify leaf VLAN programming.`
      };
    }

    const conflicts = [];
    if (!['static', 'dynamic'].includes(poolMode)) {
      conflicts.push(`Unsupported VLAN pool allocation mode '${poolMode}'.`);
    }
    if (!Number.isInteger(poolStart) || !Number.isInteger(poolEnd) || poolStart < 1 || poolEnd > 4094 || poolStart > poolEnd) {
      conflicts.push(`Invalid VLAN pool range ${poolStart}-${poolEnd} (must be 1..4094 and start <= end).`);
    }
    if (!Number.isInteger(encapVlan) || encapVlan < 1 || encapVlan > 4094) {
      conflicts.push(`Invalid encapsulation VLAN ${encapVlan} (must be 1..4094).`);
    }
    if (Number.isInteger(poolStart) && Number.isInteger(poolEnd) && poolStart <= infraVlan && poolEnd >= infraVlan) {
      conflicts.push(`INFRA_VLAN_CONFLICT: VLAN pool ${poolStart}-${poolEnd} overlaps ACI Infra VLAN ${infraVlan}.`);
    }
    if (encapVlan === infraVlan) {
      conflicts.push(`INFRA_VLAN_CONFLICT: encap vlan-${encapVlan} collides with ACI Infra VLAN ${infraVlan}.`);
    }
    if (domainType === 'physical' && poolMode === 'dynamic') {
      conflicts.push('POOL_MODE_CONFLICT: Physical Domain (PHYS-DOM-PROD) static path bindings require static VLAN pool allocation (not dynamic).');
    }
    if (domainType === 'vmm' && poolMode === 'static' && opts.vmmDynamicRequired) {
      conflicts.push('POOL_MODE_CONFLICT: VMM Domain dynamic port-group provisioning requires a dynamic VLAN pool.');
    }
    if (Number.isInteger(poolStart) && Number.isInteger(poolEnd) && (encapVlan < poolStart || encapVlan > poolEnd)) {
      conflicts.push(`ENCAP_OUT_OF_POOL: vlan-${encapVlan} is outside ${opts.vlanPoolName || 'VLAN pool'} (${poolStart}-${poolEnd}).`);
    }
    if (ipgMode === 'vpc-lacp' && lacpMode === 'off') {
      conflicts.push('LACP_MISMATCH: vPC/Port-Channel IPG has LACP disabled while host expects LACP active.');
    }

    const brokenLinks = [];
    if (!hasPoolToDom) brokenLinks.push('Domain -> VLAN Pool (infraRsVlanNs missing)');
    if (!hasAepToDom) brokenLinks.push('AEP -> Domain (infraRsDomP missing)');
    if (!hasIpgToAep) brokenLinks.push('IPG -> AEP (infraRsAttEntP missing)');
    if (!hasIfpToIpg) brokenLinks.push('Interface Selector -> IPG (infraRsAccBaseGrp missing)');
    if (!hasSwpToIfp) brokenLinks.push('Switch Profile -> Interface Profile (infraRsAccPortP missing)');
    if (!hasEpgToDom) brokenLinks.push('EPG -> Domain (fvRsDomAtt missing — triggers Fault F0467 invalid-path!)');
    if (domainType === 'physical' && !hasStaticBinding) {
      brokenLinks.push('EPG -> Static Path Binding (fvRsPathAtt missing on port/vPC)');
    }

    let verdict = 'VALID_PROGRAMMED';
    if (conflicts.length > 0) verdict = 'CONFLICTING_POLICY';
    else if (brokenLinks.length > 0) verdict = 'BROKEN_DEPENDENCY';

    const programmedOnLeaf = verdict === 'VALID_PROGRAMMED';
    const faultCodes = [];
    if (conflicts.some((c) => c.includes('ENCAP_OUT_OF_POOL') || c.includes('INFRA_VLAN_CONFLICT'))) faultCodes.push('F0467');
    if (!hasEpgToDom) faultCodes.push('F0467');
    if (!hasAepToDom || !hasIpgToAep) faultCodes.push('F0469-VLAN-NOT-DEPLOYED');

    const linkUpTrafficDropped = !programmedOnLeaf;
    const explanation = programmedOnLeaf
      ? `Access policy chain complete: vlan-${encapVlan} is allocated in ${opts.vlanPoolName || 'VP-PHYS-STATIC'}, pushed via ${opts.aepName || 'AEP-PROD-SERVERS'} & ${opts.ipgName || 'IPG'}, and deployed to EPG.`
      : `Physical link may show UP/UP, but leaf hardware will NOT deploy encap vlan-${encapVlan} (Fault ${faultCodes[0] || 'F0467'} impact): ingress/egress frames on ${opts.portSelector || 'Eth1/10'} are silently dropped at the leaf port.`;

    return {
      valid: programmedOnLeaf,
      verdict,
      programmedOnLeaf,
      linkUpTrafficDropped,
      faultCodes: [...new Set(faultCodes)],
      brokenLinks,
      conflicts,
      missingEvidence,
      ipgSummary: { ipgMode, cdpEnabled, lldpEnabled, lacpMode },
      explanation
    };
  }

  // =========================================================================
  // TOOL 4: TENANT, VRF, BD & EPG DESIGNER
  // =========================================================================
  function designTenantModel(opts = {}) {
    const tenantName = String(opts.tenantName || '').trim();
    const vrfName = String(opts.vrfName || '').trim();
    const enforcement = String(opts.enforcement || 'enforced').toLowerCase();
    const bds = Array.isArray(opts.bds) ? opts.bds : [];
    const epgs = Array.isArray(opts.epgs) ? opts.epgs : [];

    if (!tenantName || !vrfName) {
      return {
        valid: false,
        verdict: 'INSUFFICIENT_EVIDENCE',
        error: 'MISSING_TENANT_OR_VRF: tenantName and vrfName are mandatory.'
      };
    }
    if (!['enforced', 'unenforced'].includes(enforcement)) {
      return { valid: false, verdict: 'INVALID_CONFIG', error: `INVALID_VRF_ENFORCEMENT: ${enforcement}` };
    }

    const bdMap = new Map();
    const issues = [];
    const warnings = [];

    for (const bd of bds) {
      const name = String(bd?.name || '').trim();
      if (!name) { issues.push('Bridge Domain with blank name detected.'); continue; }
      const vrfLink = String(bd.vrf || '').trim();
      const unicastRouting = bd.unicastRouting !== false;
      const arpFlooding = Boolean(bd.arpFlooding);
      const unkUnicast = String(bd.unkUnicast || 'proxy').toLowerCase();
      const subnets = Array.isArray(bd.subnets) ? bd.subnets : [];

      if (!vrfLink) {
        issues.push(`BD '${name}' has no fvRsCtx VRF link.`);
      } else if (vrfLink !== vrfName) {
        warnings.push(`BD '${name}' links to VRF '${vrfLink}' instead of active VRF '${vrfName}'.`);
      }

      if (unicastRouting && subnets.length === 0) {
        issues.push(`BD '${name}' has unicastRouting=on but zero fvSubnet gateways configured.`);
      }
      if (!unicastRouting && subnets.length > 0) {
        warnings.push(`BD '${name}' defines subnets while unicastRouting=off (L2-only BD; SVI gateway inactive).`);
      }

      for (const sn of subnets) {
        const cidr = String(sn?.cidr || '').trim();
        const scope = String(sn?.scope || 'private').toLowerCase();
        const advertisedExternally = scope.includes('public');
        const sharedBetweenVrfs = scope.includes('shared');
        if (!cidr || !cidr.includes('/')) {
          issues.push(`BD '${name}' has malformed subnet '${cidr}'.`);
        }
        if (sn?.externalReachabilityRequired && !advertisedExternally) {
          issues.push(`BD '${name}' subnet '${cidr}' requires external reachability via L3Out but is marked 'private' (not 'public').`);
        }
        if (sn?.sharedServiceRequired && !sharedBetweenVrfs) {
          issues.push(`BD '${name}' subnet '${cidr}' requires inter-VRF shared service but lacks 'shared' scope flag.`);
        }
      }
      bdMap.set(name, { name, vrfLink, unicastRouting, arpFlooding, unkUnicast, subnets });
    }

    for (const epg of epgs) {
      const eName = String(epg?.name || '').trim();
      const bdRef = String(epg?.bd || '').trim();
      if (!eName) { issues.push('EPG with blank name detected.'); continue; }
      if (!bdRef) {
        issues.push(`EPG '${eName}' has no fvRsBd Bridge Domain association.`);
      } else if (!bdMap.has(bdRef)) {
        issues.push(`EPG '${eName}' references unknown Bridge Domain '${bdRef}'.`);
      }
      if (!epg.domainAttached) {
        warnings.push(`EPG '${eName}' has no Physical/VMM domain (fvRsDomAtt) — static/dynamic bindings will fail.`);
      }
      if (enforcement === 'enforced' && !epg.hasContractRelation && !epg.inPreferredGroup) {
        warnings.push(`EPG '${eName}' in enforced VRF '${vrfName}' has no contract (fvRsCons/fvRsProv) and is excluded from vzAny/Preferred Group.`);
      }
    }

    if (enforcement === 'unenforced') {
      warnings.push(`VRF '${vrfName}' is UNENFORCED: intra-VRF EPG-to-EPG traffic is permitted without contracts (risk of lateral movement).`);
    }

    const objectCreationTrafficWarning = 'ACI Warning: Creating Tenant/VRF/BD/EPG objects does NOT permit traffic. End-to-end forwarding still requires valid Access Policies (domain + encap), Endpoint Learning, Routing/Subnets, and Contracts (in enforced VRFs).';
    const valid = issues.length === 0;

    return {
      valid,
      verdict: valid ? (warnings.length ? 'MODEL_VALID_WITH_WARNINGS' : 'MODEL_VALID') : 'MODEL_INVALID',
      tenantName,
      vrfName,
      enforcement,
      bdCount: bdMap.size,
      epgCount: epgs.length,
      issues,
      warnings,
      objectCreationTrafficWarning
    };
  }

  // =========================================================================
  // TOOL 5: CONTRACT & POLICY SIMULATOR (>= 32 CHALLENGES)
  // =========================================================================
  const ACI_POLICY_CHALLENGES = Object.freeze([
    { id: 'c01', title: 'Same-EPG Intra-EPG Default Permit', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-WEB', srcPcTag: 32770, dstPcTag: 32770, intraEpgIsolation: false, contractScope: 'context', hasProv: false, hasCons: false, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 8443, expected: 'POLICY_PERMITTED' },
    { id: 'c02', title: 'Same-EPG with Intra-EPG Isolation Enforced', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-WEB', srcPcTag: 32770, dstPcTag: 32770, intraEpgIsolation: true, contractScope: 'context', hasProv: false, hasCons: false, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 8443, expected: 'POLICY_DENIED' },
    { id: 'c03', title: 'EPG-WEB -> EPG-APP CON-WEB-TO-APP TCP/8443 Permitted', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 8443, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_PERMITTED' },
    { id: 'c04', title: 'EPG-WEB -> EPG-APP Wrong Port TCP/8080 Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 8080, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_DENIED' },
    { id: 'c05', title: 'EPG-WEB -> EPG-DB Direct Bypass Blocked (No Contract)', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-DB', srcPcTag: 32770, dstPcTag: 32772, contractScope: 'context', hasProv: false, hasCons: false, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 5432, expected: 'POLICY_DENIED' },
    { id: 'c06', title: 'Missing Consumer Attachment on EPG-APP', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-DB', srcPcTag: 32771, dstPcTag: 32772, contractScope: 'context', hasProv: true, hasCons: false, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 5432, filterProto: 'tcp', filterDPort: 5432, expected: 'POLICY_DENIED' },
    { id: 'c07', title: 'Missing Provider Attachment on EPG-DB', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-DB', srcPcTag: 32771, dstPcTag: 32772, contractScope: 'context', hasProv: false, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 5432, filterProto: 'tcp', filterDPort: 5432, expected: 'POLICY_DENIED' },
    { id: 'c08', title: 'Provider & Consumer Reversed Roles Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-DB', dstEpg: 'EPG-APP', srcPcTag: 32772, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, rolesReversed: true, bidirectional: false, reverseFilterPorts: false, proto: 'tcp', dPort: 5432, filterProto: 'tcp', filterDPort: 5432, expected: 'POLICY_DENIED' },
    { id: 'c09', title: 'Unidirectional Subject Return Traffic Fails Without reverseFilterPorts', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-WEB', srcPcTag: 32771, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: false, reverseFilterPorts: false, isReturnFlow: true, proto: 'tcp', sPort: 8443, dPort: 51234, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_DENIED' },
    { id: 'c10', title: 'Bidirectional + reverseFilterPorts Permits Return SYN-ACK', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-WEB', srcPcTag: 32771, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, isReturnFlow: true, proto: 'tcp', sPort: 8443, dPort: 51234, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_PERMITTED' },
    { id: 'c11', title: 'Bidirectional Enabled but reverseFilterPorts=false Breaks Asymmetric Port Return', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-WEB', srcPcTag: 32771, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: false, isReturnFlow: true, proto: 'tcp', sPort: 8443, dPort: 51234, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_DENIED' },
    { id: 'c12', title: 'VRF Unenforced Permits Intra-VRF Without Contract', vrfMode: 'unenforced', srcVrf: 'VRF-DEV', dstVrf: 'VRF-DEV', srcEpg: 'EPG-DEV-APP', dstEpg: 'EPG-DEV-DB', srcPcTag: 49153, dstPcTag: 49154, contractScope: 'context', hasProv: false, hasCons: false, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 3306, expected: 'POLICY_PERMITTED' },
    { id: 'c13', title: 'Preferred Group Both Members Included Permits Without Contract', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-ERP-MFG', srcPcTag: 32770, dstPcTag: 32773, prefGrpActive: true, srcInPrefGrp: true, dstInPrefGrp: true, hasProv: false, hasCons: false, proto: 'tcp', dPort: 8080, expected: 'POLICY_PERMITTED' },
    { id: 'c14', title: 'Preferred Group Only Source Included Still Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-DB', srcPcTag: 32770, dstPcTag: 32772, prefGrpActive: true, srcInPrefGrp: true, dstInPrefGrp: false, hasProv: false, hasCons: false, proto: 'tcp', dPort: 5432, expected: 'POLICY_DENIED' },
    { id: 'c15', title: 'vzAny Provider + Consumer Permits Intra-VRF', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, vzAnyUsed: true, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'icmp', dPort: 0, filterProto: 'icmp', filterDPort: 0, expected: 'POLICY_PERMITTED' },
    { id: 'c16', title: 'vzAny Denied When EPG Excluded or Inter-VRF Without Shared Scope', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-DEV', srcEpg: 'EPG-WEB', dstEpg: 'EPG-DEV-APP', srcPcTag: 32770, dstPcTag: 49153, vzAnyUsed: true, contractScope: 'context', hasProv: true, hasCons: true, proto: 'tcp', dPort: 80, filterProto: 'tcp', filterDPort: 80, expected: 'POLICY_DENIED' },
    { id: 'c17', title: 'Inter-VRF Shared Service with Global Contract & Shared Subnet Permitted', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-SHARED', srcEpg: 'EPG-APP', dstEpg: 'EPG-SHARED-DNS-AD', srcPcTag: 32771, dstPcTag: 16386, contractScope: 'global', sharedSubnetPresent: true, contractInterfaceImported: true, hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'udp', dPort: 53, filterProto: 'udp', filterDPort: 53, expected: 'POLICY_PERMITTED' },
    { id: 'c18', title: 'Inter-VRF Global Contract Missing Shared Subnet Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-SHARED', srcEpg: 'EPG-APP', dstEpg: 'EPG-SHARED-DNS-AD', srcPcTag: 32771, dstPcTag: 16386, contractScope: 'global', sharedSubnetPresent: false, contractInterfaceImported: true, hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'udp', dPort: 53, filterProto: 'udp', filterDPort: 53, expected: 'POLICY_DENIED' },
    { id: 'c19', title: 'Inter-VRF Context-Scoped Contract Fails Across VRFs', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-SHARED', srcEpg: 'EPG-APP', dstEpg: 'EPG-SHARED-DNS-AD', srcPcTag: 32771, dstPcTag: 16386, contractScope: 'context', sharedSubnetPresent: true, contractInterfaceImported: true, hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'udp', dPort: 53, filterProto: 'udp', filterDPort: 53, expected: 'POLICY_DENIED' },
    { id: 'c20', title: 'Cross-Tenant Global Contract Missing Contract Interface Import Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-SHARED', srcTenant: 'TEN-PRODUCTION', dstTenant: 'TEN-SHARED', srcEpg: 'EPG-WEB', dstEpg: 'EPG-SHARED-DNS-AD', srcPcTag: 32770, dstPcTag: 16386, contractScope: 'global', sharedSubnetPresent: true, contractInterfaceImported: false, hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 636, filterProto: 'tcp', filterDPort: 636, expected: 'POLICY_DENIED' },
    { id: 'c21', title: 'Application-Profile Scoped Contract Between Two Different APs Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcAp: 'AP-ERP-3TIER', dstAp: 'AP-CORE-TOOLS', srcEpg: 'EPG-WEB', dstEpg: 'EPG-JUMP', srcPcTag: 32770, dstPcTag: 32779, contractScope: 'application-profile', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 22, filterProto: 'tcp', filterDPort: 22, expected: 'POLICY_DENIED' },
    { id: 'c22', title: 'Application-Profile Scoped Contract Within Same AP Permitted', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcAp: 'AP-ERP-3TIER', dstAp: 'AP-ERP-3TIER', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'application-profile', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 8443, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_PERMITTED' },
    { id: 'c23', title: 'Tenant-Scoped Contract Across Two VRFs in Same Tenant Denied Without Shared Scope', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-DMZ', srcTenant: 'TEN-PRODUCTION', dstTenant: 'TEN-PRODUCTION', srcEpg: 'EPG-WEB', dstEpg: 'EPG-DMZ', srcPcTag: 32770, dstPcTag: 32800, contractScope: 'tenant', sharedSubnetPresent: false, hasProv: true, hasCons: true, proto: 'tcp', dPort: 443, filterProto: 'tcp', filterDPort: 443, expected: 'POLICY_DENIED' },
    { id: 'c24', title: 'TCP Established Filter Only Permits ACK/RST (Blocks Initial SYN)', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-WEB', srcPcTag: 32771, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: false, reverseFilterPorts: false, tcpEstablished: true, tcpFlags: 'SYN', proto: 'tcp', dPort: 8443, filterProto: 'tcp', filterDPort: 8443, expected: 'POLICY_DENIED' },
    { id: 'c25', title: 'TCP Established Filter Permits ACK Return Segment', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-APP', dstEpg: 'EPG-WEB', srcPcTag: 32771, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: false, reverseFilterPorts: false, tcpEstablished: true, tcpFlags: 'ACK', proto: 'tcp', sPort: 8443, dPort: 51234, filterProto: 'tcp', filterSFromPort: 8443, filterDPort: 0, expected: 'POLICY_PERMITTED' },
    { id: 'c26', title: 'L3Out EXTEPG-CORP-WAN -> EPG-WEB CON-WAN-TO-WEB TCP/443 Permitted', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EXTEPG-CORP-WAN', dstEpg: 'EPG-WEB', srcPcTag: 16388, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 443, filterProto: 'tcp', filterDPort: 443, expected: 'POLICY_PERMITTED' },
    { id: 'c27', title: 'L3Out Unclassified Prefix Default pcTag 15 Denied', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EXTEPG-UNCLASSIFIED', dstEpg: 'EPG-WEB', srcPcTag: 15, dstPcTag: 32770, contractScope: 'context', hasProv: true, hasCons: false, proto: 'tcp', dPort: 443, filterProto: 'tcp', filterDPort: 443, expected: 'POLICY_DENIED' },
    { id: 'c28', title: 'ICMP Permitted Under Explicit Filter', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'icmp', dPort: 0, filterProto: 'icmp', filterDPort: 0, expected: 'POLICY_PERMITTED' },
    { id: 'c29', title: 'UDP/53 Blocked by TCP-Only Filter', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'udp', dPort: 53, filterProto: 'tcp', filterDPort: 53, expected: 'POLICY_DENIED' },
    { id: 'c30', title: 'Taboo Contract Denies Specified Port Despite Standard Allow Contract', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, tabooDenyMatched: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 23, filterProto: 'tcp', filterDPort: 0, expected: 'POLICY_DENIED' },
    { id: 'c31', title: 'Missing srcPcTag or dstPcTag Fails Closed (INSUFFICIENT_EVIDENCE)', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: null, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, proto: 'tcp', dPort: 8443, expected: 'INSUFFICIENT_EVIDENCE' },
    { id: 'c32', title: 'Unsupported Stateful L7 Deep Inspection Request Flagged UNSUPPORTED_COMBINATION', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-APP', srcPcTag: 32770, dstPcTag: 32771, contractScope: 'context', hasProv: true, hasCons: true, requireStatefulL7Inspection: true, proto: 'tcp', dPort: 8443, filterProto: 'tcp', filterDPort: 8443, expected: 'UNSUPPORTED_COMBINATION' },
    { id: 'c33', title: 'System Reserved pcTag Range Check & Explicit Allow', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-ERP-MFG', dstEpg: 'EPG-DB', srcPcTag: 32773, dstPcTag: 32772, contractScope: 'context', hasProv: true, hasCons: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 1521, filterProto: 'tcp', filterDPort: 1521, expected: 'POLICY_PERMITTED' },
    { id: 'c34', title: 'Service Graph PBR Redirect Warning Still Evaluates Zoning Rule', vrfMode: 'enforced', srcVrf: 'VRF-PROD', dstVrf: 'VRF-PROD', srcEpg: 'EPG-WEB', dstEpg: 'EPG-DB', srcPcTag: 32770, dstPcTag: 32772, contractScope: 'context', hasProv: true, hasCons: true, pbrGraphAttached: true, bidirectional: true, reverseFilterPorts: true, proto: 'tcp', dPort: 5432, filterProto: 'tcp', filterDPort: 5432, expected: 'POLICY_PERMITTED' }
  ]);

  function simulateAciContract(opts = {}) {
    const preset = opts.challengeId ? ACI_POLICY_CHALLENGES.find((c) => c.id === opts.challengeId) : null;
    if (opts.challengeId && !preset) {
      return { valid: false, verdict: 'INSUFFICIENT_EVIDENCE', error: `UNKNOWN_CHALLENGE_ID: ${opts.challengeId}` };
    }
    const cfg = preset ? { ...preset, ...opts } : { ...opts };

    const srcEpg = String(cfg.srcEpg ?? '').trim();
    const dstEpg = String(cfg.dstEpg ?? '').trim();
    const srcVrf = String(cfg.srcVrf || 'VRF-PROD').trim();
    const dstVrf = String(cfg.dstVrf || srcVrf).trim();
    const vrfMode = String(cfg.vrfMode || 'enforced').toLowerCase();
    const contractScope = String(cfg.contractScope || 'context').toLowerCase();
    const proto = String(cfg.proto || 'tcp').toLowerCase();
    const dPort = Number(cfg.dPort ?? 8443);
    const sPort = Number(cfg.sPort ?? 0);
    const filterProto = String(cfg.filterProto || proto).toLowerCase();
    const filterDPort = cfg.filterDPort === undefined ? dPort : Number(cfg.filterDPort);
    const filterSFromPort = Number(cfg.filterSFromPort ?? 0);

    if (!srcEpg || !dstEpg || cfg.srcPcTag === null || cfg.srcPcTag === undefined || cfg.dstPcTag === null || cfg.dstPcTag === undefined) {
      return {
        valid: false,
        verdict: 'INSUFFICIENT_EVIDENCE',
        policyPermitted: false,
        reasons: ['Missing srcEpg, dstEpg, srcPcTag, or dstPcTag — leaf TCAM zoning-rule cannot be evaluated.'],
        ngfwBoundaryWarning: 'ACI contracts are stateless leaf TCAM zoning-rules (vzFilter/vzEntry), NOT stateful NGFW L7 inspection.',
        reachabilityNote: 'Fail-closed: policyPermitted is false (and policyPermitted alone NEVER implies end-to-end reachability); verify endpoint classification & pcTag first.'
      };
    }

    if (cfg.requireStatefulL7Inspection) {
      return {
        valid: false,
        verdict: 'UNSUPPORTED_COMBINATION',
        policyPermitted: false,
        reasons: ['ACI vzEntry TCAM cannot perform stateful L7 DPI/IPS; attach a Service Graph PBR to FW-ALPHA-HA instead.'],
        ngfwBoundaryWarning: 'ACI contracts are stateless leaf TCAM rules (L2-L4 & TCP flags only); true stateful inspection requires FW-ALPHA-HA.',
        reachabilityNote: 'POLICY_PERMITTED alone NEVER implies end-to-end reachability without routing, EP learning, and access policy verification.'
      };
    }

    const sameVrf = srcVrf === dstVrf;
    const reasons = [];
    let verdict = 'POLICY_DENIED';

    if (cfg.tabooDenyMatched) {
      reasons.push('vzTaboo deny rule takes higher TCAM priority and drops traffic.');
    } else if (srcEpg === dstEpg && !cfg.intraEpgIsolation) {
      verdict = 'POLICY_PERMITTED';
      reasons.push('Same-EPG traffic permitted by default (intra-EPG isolation disabled).');
    } else if (srcEpg === dstEpg && cfg.intraEpgIsolation) {
      reasons.push('Intra-EPG isolation is enabled on this EPG; same-EPG endpoints are isolated.');
    } else if (sameVrf && vrfMode === 'unenforced') {
      verdict = 'POLICY_PERMITTED';
      reasons.push(`VRF '${srcVrf}' is UNENFORCED; intra-VRF traffic permitted without contracts.`);
    } else if (sameVrf && cfg.prefGrpActive && cfg.srcInPrefGrp && cfg.dstInPrefGrp) {
      verdict = 'POLICY_PERMITTED';
      reasons.push('Both source and destination EPGs are members of VRF Preferred Group (prefGrMemb=include).');
    } else {
      const hasProv = Boolean(cfg.hasProv);
      const hasCons = Boolean(cfg.hasCons);
      if (!hasProv || !hasCons || cfg.rolesReversed) {
        reasons.push('Missing or reversed Provider (fvRsProv) / Consumer (fvRsCons) contract relationship.');
      } else if (!sameVrf && contractScope !== 'global') {
        reasons.push(`Inter-VRF traffic (${srcVrf} -> ${dstVrf}) requires contract scope 'global' (found '${contractScope}').`);
      } else if (!sameVrf && !cfg.sharedSubnetPresent) {
        reasons.push('Inter-VRF shared service missing BD subnet "shared" flag for route leaking.');
      } else if (cfg.srcTenant && cfg.dstTenant && cfg.srcTenant !== cfg.dstTenant && cfg.contractInterfaceImported === false) {
        reasons.push('Cross-tenant contract missing vzCPIf Contract Interface import in consumer tenant.');
      } else if (contractScope === 'application-profile' && cfg.srcAp && cfg.dstAp && cfg.srcAp !== cfg.dstAp) {
        reasons.push(`Contract scope 'application-profile' failed: '${cfg.srcAp}' != '${cfg.dstAp}'.`);
      } else if (cfg.tcpEstablished && String(cfg.tcpFlags || 'SYN').toUpperCase() === 'SYN') {
        reasons.push('vzEntry tcpRules=est matches ACK/RST only; initial TCP SYN is denied.');
      } else if (cfg.isReturnFlow && (!cfg.bidirectional || !cfg.reverseFilterPorts)) {
        reasons.push('Return flow denied: subject requires applyBothDirections=yes AND reverseFilterPorts=yes.');
      } else if (filterProto !== 'unspecified' && filterProto !== proto) {
        reasons.push(`Protocol mismatch: packet=${proto}, filter=${filterProto}.`);
      } else if (!cfg.isReturnFlow && filterDPort !== 0 && filterDPort !== dPort) {
        reasons.push(`Destination port mismatch: packet=${dPort}, filter=${filterDPort}.`);
      } else if (cfg.isReturnFlow && filterSFromPort !== 0 && filterSFromPort !== sPort && !cfg.reverseFilterPorts) {
        reasons.push(`Return source port mismatch: packet sPort=${sPort}, filter=${filterSFromPort}.`);
      } else {
        verdict = 'POLICY_PERMITTED';
        reasons.push(`TCAM zoning-rule matched (${srcEpg} pcTag=${cfg.srcPcTag} -> ${dstEpg} pcTag=${cfg.dstPcTag}, scope=${contractScope}, ${proto}/${dPort}).`);
      }
    }

    const policyPermitted = verdict === 'POLICY_PERMITTED';
    return {
      valid: true,
      challengeId: preset ? preset.id : null,
      verdict,
      policyPermitted,
      srcEpg,
      dstEpg,
      srcPcTag: Number(cfg.srcPcTag),
      dstPcTag: Number(cfg.dstPcTag),
      vrfMode,
      contractScope,
      pbrRedirect: Boolean(cfg.pbrGraphAttached),
      zoningRuleSummary: `ruleId=synthetic scope=${srcVrf} sPcTag=${cfg.srcPcTag} dPcTag=${cfg.dstPcTag} action=${policyPermitted ? (cfg.pbrGraphAttached ? 'redir(FW-ALPHA-HA)' : 'permit') : 'deny'}`,
      reasons,
      ngfwBoundaryWarning: 'ACI contracts are stateless leaf TCAM zoning-rules (not stateful NGFW sessions). Return traffic relies on reverseFilterPorts/tcpEstablished or FW-ALPHA-HA PBR.',
      reachabilityNote: 'IMPORTANT: policyPermitted=true alone NEVER implies end-to-end reachability; you must still verify Access Policy encap deployment, Endpoint learning (COOP/Leaf), and L3 routing/return path.'
    };
  }

  // =========================================================================
  // TOOL 6: STATEFUL ENDPOINT LEARNING EXPLORER
  // =========================================================================
  function simulateEndpointLearning(opts = {}) {
    const scenario = String(opts.scenario || 'normal-local').toLowerCase();
    const arpFlooding = Boolean(opts.arpFlooding);
    const limitIpLearnToSubnet = opts.limitIpLearnToSubnet !== false;
    const rogueEpDetection = Boolean(opts.rogueEpDetection);
    const epRetentionSec = toPosInt(opts.epRetentionSec) || 900;
    const elapsedSec = toNonNegInt(opts.elapsedSec) ?? 120;
    const epIp = String(opts.epIp || '10.101.1.50').trim();
    const bdSubnet = String(opts.bdSubnet || '10.101.1.1/24').trim();

    const localLeaf = 'ALPHA-LEAF-101';
    const remoteLeaf = 'ALPHA-LEAF-102';
    const spine = 'ALPHA-SPINE-101';

    let leaf101Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: 'local', interface: 'Eth1/5', ageSec: elapsedSec }];
    let leaf102Table = [];
    let coopOracle = [{ ip: epIp, mac: '00:50:56:aa:10:50', location: 'TEP-10.0.0.111 (ALPHA-LEAF-101)', bounce: false }];
    let trafficOutcome = 'FORWARDED_DIRECTLY';
    const notes = [];

    if (scenario === 'vmotion-move') {
      leaf101Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: 'bounce-entry', interface: 'tunnel-to-112', ageSec: 5 }];
      leaf102Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: 'local', interface: 'Eth1/20', ageSec: 5 }];
      coopOracle = [{ ip: epIp, mac: '00:50:56:aa:10:50', location: 'TEP-10.0.0.112 (ALPHA-LEAF-102)', bounce: true }];
      notes.push('vMotion moved workload from ALPHA-LEAF-101 to ALPHA-LEAF-102; ALPHA-LEAF-101 installed a temporary bounce entry to prevent in-flight drops while remote leaves update.');
    } else if (scenario === 'silent-host') {
      leaf101Table = [];
      coopOracle = [];
      trafficOutcome = arpFlooding ? 'FLOODED_ARP_DISCOVERY' : 'GLEAN_AND_ARP_FROM_BD_SVI';
      notes.push(arpFlooding
        ? 'Silent host not yet in COOP/Leaf tables; BD arpFlooding=on floods ARP across fabric.'
        : 'Silent host not in COOP; BD unkMacUcastAct=proxy + arpFlooding=off triggers Spine glean/ARP from BD SVI gateway.');
    } else if (scenario === 'aged-out') {
      const aged = elapsedSec >= epRetentionSec;
      if (aged) {
        leaf101Table = [];
        coopOracle = [];
        trafficOutcome = 'AGED_OUT_REQUIRES_ARP_RELEARN';
        notes.push(`Endpoint idle (${elapsedSec}s >= retention ${epRetentionSec}s) aged out of Leaf local table and Spine COOP.`);
      } else {
        notes.push(`Endpoint active (${elapsedSec}s < retention ${epRetentionSec}s).`);
      }
    } else if (scenario === 'out-of-subnet-ip') {
      if (limitIpLearnToSubnet) {
        leaf101Table = [{ ip: '(IP NOT LEARNED - MAC ONLY)', mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: 'local-mac', interface: 'Eth1/5', ageSec: elapsedSec }];
        coopOracle = [{ ip: 'none', mac: '00:50:56:aa:10:50', location: 'TEP-10.0.0.111 (ALPHA-LEAF-101)', bounce: false }];
        trafficOutcome = 'IP_LEARNING_SUPPRESSED_BY_LIMIT_TO_SUBNET';
        notes.push(`limitIpLearnToSubnet=on prevented out-of-subnet IP ${epIp} (outside ${bdSubnet}) from polluting Leaf/COOP IP tables.`);
      } else {
        trafficOutcome = 'SPOOFED_OR_MISCONFIGURED_IP_LEARNED';
        notes.push(`WARNING: limitIpLearnToSubnet=off allowed non-BD IP ${epIp} to be learned on ${localLeaf}.`);
      }
    } else if (scenario === 'rogue-ep-flap') {
      leaf101Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: rogueEpDetection ? 'QUARANTINED_ROGUE_EP' : 'FLAPPING_LOCAL', interface: 'Eth1/5', ageSec: 1 }];
      leaf102Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: rogueEpDetection ? 'QUARANTINED_ROGUE_EP' : 'FLAPPING_REMOTE', interface: 'Eth1/8', ageSec: 1 }];
      trafficOutcome = rogueEpDetection ? 'ROGUE_EP_QUARANTINED_FAULT_F2958' : 'EP_FLAP_LOOP_RISK';
      notes.push(rogueEpDetection
        ? 'Rogue Endpoint Control detected rapid MAC/IP moves between ALPHA-LEAF-101 & ALPHA-LEAF-102 and quarantined the port.'
        : 'Rogue EP Control disabled: rapid MAC/IP flapping across leaves risks control-plane churn.');
    } else if (scenario === 'duplicate-ip') {
      leaf101Table = [{ ip: epIp, mac: '00:50:56:aa:10:50', epg: 'EPG-WEB', type: 'local', interface: 'Eth1/5', ageSec: 10 }];
      leaf102Table = [{ ip: epIp, mac: '00:50:56:bb:20:99', epg: 'EPG-WEB', type: 'local', interface: 'Eth1/9', ageSec: 4 }];
      coopOracle = [
        { ip: epIp, mac: '00:50:56:aa:10:50', location: 'TEP-10.0.0.111 (ALPHA-LEAF-101)', conflict: true },
        { ip: epIp, mac: '00:50:56:bb:20:99', location: 'TEP-10.0.0.112 (ALPHA-LEAF-102)', conflict: true }
      ];
      trafficOutcome = 'DUPLICATE_IP_TRACKING_FAULT_F2797';
      notes.push(`Duplicate IP ${epIp} detected across two distinct MACs on ALPHA-LEAF-101 and ALPHA-LEAF-102 (intermittent blackhole).`);
    } else {
      notes.push(`Endpoint ${epIp} learned locally on ${localLeaf} and synchronized to ${spine} COOP oracle.`);
    }

    return {
      valid: true,
      scenario,
      devices: { localLeaf, remoteLeaf, spine },
      settings: { arpFlooding, limitIpLearnToSubnet, rogueEpDetection, epRetentionSec, elapsedSec },
      leaf101Table,
      leaf102Table,
      coopOracle,
      trafficOutcome,
      notes,
      vendorCaveat: 'Vendor-specific ACI caveat: COOP (Council of Oracles Protocol) on Spines holds fabric-wide EP locations, and timer defaults/rogue-EP behavior vary by APIC release (5.2 vs 6.0) and CloudScale ASIC generation (EX/FX3/GX).'
    };
  }

  // =========================================================================
  // TOOL 7: ACI PACKET WALK EXPLORER (>= 30 NAMED WALKS + CHALLENGE MODE)
  // =========================================================================
  const ACI_PACKET_WALKS = Object.freeze([
    {
      id: 'pw01-same-epg-same-leaf',
      title: '1. Same-EPG Same-Leaf (Bypasses Spine)',
      category: 'L2-LOCAL',
      outcome: 'DELIVERED_LOCALLY',
      bypassesSpine: true,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Classify vlan-101 -> EPG-WEB (pcTag 32770), learn src MAC/IP.' },
        { stageId: 'POLICY_TCAM', stage: 'Leaf Policy Lookup', detail: 'Same EPG (32770 -> 32770) and intra-EPG isolation disabled -> permit.' },
        { stageId: 'EGRESS_DELIVERY', stage: 'ALPHA-LEAF-101 Local Egress', detail: 'Local MAC hit on Eth1/6 -> forward directly, Spine NOT traversed.' }
      ]
    },
    {
      id: 'pw02-same-epg-cross-leaf-ivxlan',
      title: '2. Same-EPG Cross-Leaf iVXLAN Encap',
      category: 'L2-CROSS-LEAF',
      outcome: 'DELIVERED_CROSS_LEAF',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Classify vlan-101 -> EPG-WEB (sclass 32770).' },
        { stageId: 'IVXLAN_ENCAP', stage: 'Leaf iVXLAN Encapsulation', detail: 'Remote hit for dst on TEP 10.0.0.112; encapsulate with sclass=32770, BD VNID.' },
        { stageId: 'SPINE_TRANSIT', stage: 'ALPHA-SPINE-101 Transit', detail: 'Underlay IP route to TEP 10.0.0.112.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Egress', detail: 'Decapsulate iVXLAN, apply local policy, deliver on vlan-101.' }
      ]
    },
    {
      id: 'pw03-inter-bd-same-vrf-allowed',
      title: '3. Inter-BD Same-VRF EPG-WEB -> EPG-APP (TCP/8443)',
      category: 'L3-INTRA-VRF',
      outcome: 'DELIVERED_PERMITTED',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Frame destined to BD-WEB-101 pervasive SVI MAC; classify EPG-WEB (32770).' },
        { stageId: 'L3_VRF_LOOKUP', stage: 'VRF-PROD Routing & Policy', detail: 'Route 10.102.1.50 in VRF-PROD; dst pcTag=32771 known on ALPHA-LEAF-102.' },
        { stageId: 'POLICY_TCAM', stage: 'Ingress Leaf Zoning-Rule', detail: 'CON-WEB-TO-APP permits 32770 -> 32771 TCP/8443.' },
        { stageId: 'IVXLAN_ENCAP', stage: 'iVXLAN Encap (vrfVnId)', detail: 'Encap with VRF-PROD VNID + sclass=32770 + DL=1.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Rewrite src MAC to BD-APP-102 SVI MAC, deliver to EPG-APP.' }
      ]
    },
    {
      id: 'pw04-inter-vrf-shared-service',
      title: '4. Inter-VRF Shared Service (VRF-PROD -> VRF-SHARED DNS)',
      category: 'L3-INTER-VRF',
      outcome: 'DELIVERED_SHARED_SERVICE',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'EPG-APP (32771) sends UDP/53 to 10.90.0.53 (BD-SHARED-DNS-AD).' },
        { stageId: 'ROUTE_LEAK_LOOKUP', stage: 'Leaked Shared Route Lookup', detail: 'VRF-PROD has leaked route 10.90.0.0/24 -> VRF-SHARED VNID.' },
        { stageId: 'POLICY_TCAM', stage: 'Global Contract Check', detail: 'CON-SHARED-DNS-AD (scope=global) permits 32771 -> 16386 UDP/53.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-103 Egress', detail: 'Decapsulate VRF-SHARED VNID and deliver to DNS server.' }
      ]
    },
    {
      id: 'pw05-north-south-l3out-ingress',
      title: '5. North-South L3Out Ingress (WAN-RTR-01 -> EPG-WEB)',
      category: 'L3OUT-INGRESS',
      outcome: 'DELIVERED_FROM_WAN',
      bypassesSpine: false,
      stages: [
        { stageId: 'BORDER_LEAF_INGRESS', stage: 'ALPHA-BL-105 Ingress', detail: 'Receive packet from WAN-RTR-01 on routed subif vlan-3901.' },
        { stageId: 'EXTEPG_CLASSIFY', stage: 'L3Out pcTag Classification', detail: 'Match EXTEPG-CORP-WAN prefix -> assign sclass=16388.' },
        { stageId: 'POLICY_TCAM', stage: 'Contract Check CON-WAN-TO-WEB', detail: 'Permit 16388 -> 32770 TCP/443 on Border Leaf / Egress Leaf.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-101 Delivery', detail: 'Forward iVXLAN to EPG-WEB host.' }
      ]
    },
    {
      id: 'pw06-north-south-l3out-egress',
      title: '6. North-South L3Out Egress (EPG-WEB -> WAN-RTR-01)',
      category: 'L3OUT-EGRESS',
      outcome: 'DELIVERED_TO_WAN',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Classify EPG-WEB (32770), route lookup hits WAN prefix via ALPHA-BL-105.' },
        { stageId: 'IVXLAN_ENCAP', stage: 'iVXLAN to Border Leaf', detail: 'Encap with VRF-PROD VNID and sclass=32770 toward TEP 10.0.0.115.' },
        { stageId: 'BORDER_LEAF_EGRESS', stage: 'ALPHA-BL-105 Policy & Egress', detail: 'Classify WAN dst pcTag 16388, match return contract, send to WAN-RTR-01.' }
      ]
    },
    {
      id: 'pw07-service-graph-pbr',
      title: '7. Service Graph PBR Redirect via FW-ALPHA-HA',
      category: 'PBR',
      outcome: 'DELIVERED_VIA_FW_PBR',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'EPG-WEB -> EPG-DB triggers zoning-rule action=redirect(PBR).' },
        { stageId: 'PBR_REDIRECT', stage: 'Policy-Based Redirect', detail: 'Rewrite dst MAC to FW-ALPHA-HA VIP 00:50:56:fa:01:10 and send to service BD.' },
        { stageId: 'FW_INSPECTION', stage: 'FW-ALPHA-HA Stateful Inspection', detail: 'Firewall inspects L7 SQL/app flow and forwards back into ACI.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Second pass permits post-FW traffic to EPG-DB.' }
      ]
    },
    {
      id: 'pw08-hardware-proxy-miss',
      title: '8. Hardware Proxy Miss (Spine COOP Lookup)',
      category: 'COOP-PROXY',
      outcome: 'DELIVERED_VIA_SPINE_PROXY',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Miss', detail: 'Dst MAC/IP absent from local Leaf table; BD unkMacUcastAct=proxy.' },
        { stageId: 'SPINE_PROXY', stage: 'ALPHA-SPINE-101 COOP Proxy', detail: 'Send iVXLAN to Spine Anycast Proxy TEP; Spine COOP resolves real Leaf TEP.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Spine forwards to ALPHA-LEAF-102; leaves learn remote endpoint.' }
      ]
    },
    {
      id: 'pw09-policy-drop-missing-contract',
      title: '9. Policy Drop (Missing Contract in Enforced VRF)',
      category: 'DROP-POLICY',
      outcome: 'DROPPED_BY_POLICY',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Classify EPG-WEB (32770); dst EPG-DB (32772) in enforced VRF-PROD.' },
        { stageId: 'POLICY_DROP', stage: 'TCAM Implicit Deny', detail: 'No zoning-rule matches (32770 -> 32772); increment security-drop counter.' }
      ]
    },
    {
      id: 'pw10-missing-return-path-drop',
      title: '10. Missing Return Path / Unidirectional Contract Drop',
      category: 'DROP-RETURN',
      outcome: 'DROPPED_RETURN_TRAFFIC',
      bypassesSpine: false,
      stages: [
        { stageId: 'FORWARD_OK', stage: 'Forward SYN Delivered', detail: 'EPG-WEB SYN TCP/8443 reaches EPG-APP.' },
        { stageId: 'RETURN_INGRESS', stage: 'EPG-APP SYN-ACK Return', detail: 'EPG-APP sends SYN-ACK from port 8443 -> ephemeral port.' },
        { stageId: 'POLICY_DROP', stage: 'Unidirectional Return Drop', detail: 'Subject lacks bidirectional/reverseFilterPorts -> SYN-ACK dropped.' }
      ]
    },
    {
      id: 'pw11-multipod-east-west',
      title: '11. Multi-Pod East-West (DC-ALPHA Pod 1 -> DC-BETA Pod 2)',
      category: 'MULTIPOD',
      outcome: 'DELIVERED_ACROSS_IPN',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'Pod 1 ALPHA-LEAF-101', detail: 'Dst TEP belongs to Pod 2 (10.1.0.x); encap iVXLAN to Pod 2 TEP.' },
        { stageId: 'POD1_SPINE', stage: 'Pod 1 ALPHA-SPINE-101 -> IPN', detail: 'Spine forwards via OSPF/PIM-Bidir IPN.' },
        { stageId: 'POD2_SPINE', stage: 'Pod 2 BETA-SPINE-201', detail: 'Spine receives from IPN and delivers to Pod 2 leaf.' },
        { stageId: 'EGRESS_LEAF', stage: 'Pod 2 BETA-LEAF-201', detail: 'Decapsulate and deliver to destination EPG.' }
      ]
    },
    {
      id: 'pw12-multisite-east-west',
      title: '12. Multi-Site East-West (DC-ALPHA Site 1 -> DR-GAMMA Site 3)',
      category: 'MULTISITE',
      outcome: 'DELIVERED_VIA_ISN',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'Site 1 ALPHA-LEAF-101', detail: 'Dst sits in Site 3; send to Site 1 Spine Multi-Site Anycast TEP.' },
        { stageId: 'SITE1_SPINE_XLATE', stage: 'Site 1 Spine pcTag/VNID Translation', detail: 'NDO namespace translation of sclass & VNID; forward over ISN.' },
        { stageId: 'SITE3_SPINE', stage: 'Site 3 GAMMA-SPINE-301', detail: 'Translate back to Site 3 local pcTag/VNID.' },
        { stageId: 'EGRESS_LEAF', stage: 'Site 3 GAMMA-LEAF-301', detail: 'Enforce policy and deliver to DR-GAMMA endpoint.' }
      ]
    },
    {
      id: 'pw13-arp-glean-silent-host',
      title: '13. Silent Host ARP Glean from BD SVI',
      category: 'CONTROL-ARP',
      outcome: 'ARP_RESOLVED_THEN_FORWARDED',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Lookup', detail: 'Traffic for unlearned IP in BD-WEB-101 hits pervasive subnet route.' },
        { stageId: 'SPINE_GLEAN', stage: 'Spine Proxy Glean', detail: 'Spine returns packet / triggers CPU glean on BD SVI.' },
        { stageId: 'ARP_DISCOVERY', stage: 'BD ARP Request Flood/Glean', detail: 'Leaves send ARP request out EPG ports; host replies and populates COOP.' }
      ]
    },
    {
      id: 'pw14-bum-gipo-multicast',
      title: '14. BUM Frame Replication via BD GIPo Multicast',
      category: 'L2-BUM',
      outcome: 'REPLICATED_VIA_GIPO',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Broadcast', detail: 'ARP/BUM frame arrives on vlan-101 in BD-WEB-101.' },
        { stageId: 'GIPO_ENCAP', stage: 'iVXLAN to BD GIPo (225.x.x.x)', detail: 'Encap with BD GIPo outer multicast dst IP.' },
        { stageId: 'SPINE_MCAST', stage: 'Spine FTAG Tree Replication', detail: 'Replicate only to leaves with EPG-WEB/BD-WEB-101 deployed.' }
      ]
    },
    {
      id: 'pw15-bounce-entry-vmotion',
      title: '15. In-Flight Packet After vMotion (Leaf Bounce Entry)',
      category: 'EP-MOBILITY',
      outcome: 'DELIVERED_VIA_BOUNCE',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'Remote Leaf Sends to Old TEP', detail: 'Remote leaf still points to ALPHA-LEAF-101.' },
        { stageId: 'BOUNCE_LEAF', stage: 'ALPHA-LEAF-101 Bounce', detail: 'Bounce entry re-encapsulates packet to new TEP 10.0.0.112.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Deliver to migrated VM without TCP reset.' }
      ]
    },
    {
      id: 'pw16-f0467-access-drop',
      title: '16. Fault F0467 Ingress Drop (Missing Domain/Pool)',
      category: 'DROP-ACCESS',
      outcome: 'DROPPED_ON_INGRESS_PORT',
      bypassesSpine: true,
      stages: [
        { stageId: 'INGRESS_PORT', stage: 'ALPHA-LEAF-101 Eth1/10', detail: 'Link is UP/UP, host tags vlan-103.' },
        { stageId: 'PORT_DROP', stage: 'PI VLAN Not Programmed', detail: 'Fault F0467 (invalid-path/missing domain): ingress frame dropped before EPG classification.' }
      ]
    },
    {
      id: 'pw17-vpc-esi-split-horizon',
      title: '17. Dual-Homed vPC Ingress & Peer-Link Avoidance',
      category: 'VPC',
      outcome: 'DELIVERED_VIA_VPC_ANYCAST',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_VPC_LEAF', stage: 'ALPHA-LEAF-101 (vPC VTEP)', detail: 'Receive hashed LACP frame; source tied to shared vPC Anycast TEP.' },
        { stageId: 'SPINE_TRANSIT', stage: 'ALPHA-SPINE-101', detail: 'Route toward destination leaf.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-103 Delivery', detail: 'Avoids bouncing back across vPC peer.' }
      ]
    },
    {
      id: 'pw18-l3out-pctag15-drop',
      title: '18. L3Out Unclassified Prefix (pcTag 15) Drop',
      category: 'DROP-L3OUT',
      outcome: 'DROPPED_PCTAG_15',
      bypassesSpine: false,
      stages: [
        { stageId: 'BORDER_LEAF_INGRESS', stage: 'ALPHA-BL-105 Ingress', detail: 'Packet arrives from src IP not matched by any External EPG subnet.' },
        { stageId: 'POLICY_DROP', stage: 'Default pcTag 15 Drop', detail: 'Assigned default L3Out pcTag 15; no contract allows pcTag 15 -> dropped.' }
      ]
    },
    {
      id: 'pw19-l3out-missing-bd-public',
      title: '19. L3Out Egress Fails Because BD Subnet is Private',
      category: 'DROP-L3OUT-EXPORT',
      outcome: 'DROPPED_NO_RETURN_ROUTE',
      bypassesSpine: false,
      stages: [
        { stageId: 'BORDER_LEAF_EGRESS', stage: 'ALPHA-BL-105 Egress', detail: 'Packet exits to WAN-RTR-01.' },
        { stageId: 'WAN_NO_ROUTE', stage: 'WAN-RTR-01 Return Lookup', detail: 'BD-APP-102 subnet marked private + missing fvRsBDToOut -> WAN lacks return route.' }
      ]
    },
    {
      id: 'pw20-l3out-transit-routing',
      title: '20. L3Out-to-L3Out Transit Routing via ACI',
      category: 'L3OUT-TRANSIT',
      outcome: 'DELIVERED_TRANSIT_L3OUT',
      bypassesSpine: false,
      stages: [
        { stageId: 'BORDER_LEAF_INGRESS', stage: 'ALPHA-BL-105 Ingress', detail: 'Classify EXTEPG-CORP-WAN.' },
        { stageId: 'POLICY_TCAM', stage: 'L3Out-to-L3Out Contract', detail: 'Contract permits EXTEPG-CORP-WAN -> EXTEPG-PARTNER.' },
        { stageId: 'BORDER_LEAF_EGRESS', stage: 'ALPHA-BL-106 Egress', detail: 'Route out second L3Out with export route-control enabled.' }
      ]
    },
    {
      id: 'pw21-esg-intra-vrf',
      title: '21. Endpoint Security Group (ESG) IP-Selector Flow',
      category: 'ESG',
      outcome: 'DELIVERED_ESG_POLICY',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'IP selector maps endpoint into ESG pcTag (APIC 5.2+/6.0 release dependent).' },
        { stageId: 'POLICY_TCAM', stage: 'ESG Contract Check', detail: 'Zoning-rule evaluates ESG-to-ESG pcTags.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Egress', detail: 'Deliver packet across BD boundary.' }
      ]
    },
    {
      id: 'pw22-intra-epg-isolated-drop',
      title: '22. Intra-EPG Isolation Drop on Same Leaf',
      category: 'DROP-ISOLATION',
      outcome: 'DROPPED_INTRA_EPG',
      bypassesSpine: true,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Host A and Host B both in EPG-WEB with pcEnfPref=isolated.' },
        { stageId: 'POLICY_DROP', stage: 'Isolated pcTag Drop', detail: 'Leaf TCAM drops same-EPG east-west flow unless routed via PBR.' }
      ]
    },
    {
      id: 'pw23-rogue-ep-quarantine',
      title: '23. Rogue Endpoint Control Quarantine Drop',
      category: 'DROP-ROGUE-EP',
      outcome: 'DROPPED_QUARANTINED',
      bypassesSpine: true,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Flap Detect', detail: 'EP moves rapidly beyond threshold between Eth1/5 and Eth1/8.' },
        { stageId: 'QUARANTINE_DROP', stage: 'Port/EP Quarantined', detail: 'Fault F2958 raised; ingress traffic dropped.' }
      ]
    },
    {
      id: 'pw24-preferred-group-permit',
      title: '24. VRF Preferred Group Implicit Permit',
      category: 'PREF-GROUP',
      outcome: 'DELIVERED_PREF_GRP',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Both EPGs have prefGrMemb=include in VRF-PROD.' },
        { stageId: 'POLICY_TCAM', stage: 'Preferred Group Rule', detail: 'Leaf zoning-rule allows included EPGs without explicit contract.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Packet delivered.' }
      ]
    },
    {
      id: 'pw25-vzany-to-vzany',
      title: '25. vzAny Provider & Consumer Broad VRF Policy',
      category: 'VZANY',
      outcome: 'DELIVERED_VZANY',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'EPG inherits VRF vzAny contract.' },
        { stageId: 'POLICY_TCAM', stage: 'vzAny Zoning-Rule', detail: 'Matches VRF-wide rule and forwards.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Deliver to destination EPG.' }
      ]
    },
    {
      id: 'pw26-apic-quorum-lost-forwarding-ok',
      title: '26. 2/3 APICs Down — Existing Data-Plane Forwarding Survives',
      category: 'CONTROL-RESILIENCE',
      outcome: 'DELIVERED_DATA_PLANE_SURVIVES',
      bypassesSpine: false,
      stages: [
        { stageId: 'APIC_QUORUM_LOST', stage: 'APIC Cluster Read-Only', detail: '2/3 APICs offline; new policy commits blocked.' },
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Forwarding', detail: 'Leaf ASIC TCAM/COOP state intact; iVXLAN forwarding continues normally.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Packet delivered despite APIC quorum loss.' }
      ]
    },
    {
      id: 'pw27-taboo-override-drop',
      title: '27. Taboo Contract Overrides Allow Contract',
      category: 'DROP-TABOO',
      outcome: 'DROPPED_BY_TABOO',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Packet matches EPG-WEB -> EPG-APP Telnet TCP/23.' },
        { stageId: 'POLICY_DROP', stage: 'vzTaboo Higher Priority Deny', detail: 'Taboo deny rule overrides permit-all contract.' }
      ]
    },
    {
      id: 'pw28-mtu-jumbo-fragmentation-drop',
      title: '28. L3Out / IPN Underlay MTU Mismatch Drop (DF=1)',
      category: 'DROP-MTU',
      outcome: 'DROPPED_MTU_BLACKHOLE',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'Host sends 1500B payload + 50B iVXLAN overhead (1550B).' },
        { stageId: 'IPN_DROP', stage: 'IPN / L3Out 1500B Interface', detail: 'Underlay MTU=1500 drops iVXLAN frame with DF=1 (must be >= 1600/9000).' }
      ]
    },
    {
      id: 'pw29-pbr-asymmetric-fw-drop',
      title: '29. Service Graph PBR Asymmetric Hash Drop on FW-ALPHA-HA',
      category: 'DROP-PBR-ASYM',
      outcome: 'DROPPED_BY_NGFW_STATE',
      bypassesSpine: false,
      stages: [
        { stageId: 'PBR_REDIRECT', stage: 'Forward Flow -> FW Node 1', detail: 'Forward SYN hits active firewall member.' },
        { stageId: 'RETURN_ASYM', stage: 'Return Flow -> Standby/Wrong Node', detail: 'Misconfigured symmetric PBR hash sends SYN-ACK to wrong node -> stateful drop.' }
      ]
    },
    {
      id: 'pw30-flood-in-encap-isolation',
      title: '30. Flood in Encapsulation vs BD Flood Scope',
      category: 'L2-ENCAP-FLOOD',
      outcome: 'FLOODED_WITHIN_ENCAP',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 Ingress', detail: 'BUM frame on vlan-101 with flood-in-encap enabled.' },
        { stageId: 'SPINE_MCAST', stage: 'Encap-Scoped GIPo Replication', detail: 'Replicates only to ports sharing vlan-101 instead of entire BD.' }
      ]
    },
    {
      id: 'pw31-microseg-mac-ip-epg',
      title: '31. uSeg EPG Attribute Classification (IP/MAC/VM Tag)',
      category: 'USEG',
      outcome: 'DELIVERED_USEG',
      bypassesSpine: false,
      stages: [
        { stageId: 'INGRESS_LEAF', stage: 'ALPHA-LEAF-101 uSeg Match', detail: 'Endpoint promoted from base EPG to uSeg pcTag via IP/VM attribute.' },
        { stageId: 'POLICY_TCAM', stage: 'uSeg Zoning-Rule', detail: 'Applies granular microsegmentation contract.' },
        { stageId: 'EGRESS_LEAF', stage: 'ALPHA-LEAF-102 Delivery', detail: 'Delivered under uSeg policy.' }
      ]
    }
  ]);

  function walkAciPacket(opts = {}) {
    const preset = ACI_PACKET_WALKS.find((w) => w.id === opts.presetId);
    if (!preset) {
      return { valid: false, error: `UNKNOWN_PACKET_WALK: ${opts.presetId}` };
    }
    const totalStages = preset.stages.length;
    const stepIdx = Math.max(0, Math.min(totalStages - 1, toNonNegInt(opts.currentStepIndex) ?? 0));
    const nextStageObj = stepIdx + 1 < totalStages ? preset.stages[stepIdx + 1] : null;
    const expectedNextStage = nextStageObj ? nextStageObj.stageId : 'END_OF_WALK';

    let challengeResult = null;
    if (!isBlank(opts.predictedNextStage)) {
      const pred = String(opts.predictedNextStage).trim();
      const correct = pred === expectedNextStage;
      challengeResult = {
        predicted: pred,
        expected: expectedNextStage,
        correct,
        feedback: correct
          ? `Correct: next stage is ${expectedNextStage}.`
          : `Incorrect: predicted ${pred}, expected ${expectedNextStage}.`
      };
    }

    return {
      valid: true,
      presetId: preset.id,
      title: preset.title,
      category: preset.category,
      outcome: preset.outcome,
      bypassesSpine: preset.bypassesSpine,
      currentStepIndex: stepIdx,
      totalStages,
      currentStage: preset.stages[stepIdx],
      expectedNextStage,
      stages: preset.stages,
      challengeResult
    };
  }

  // =========================================================================
  // TOOL 8: L3OUT ROUTING & POLICY SIMULATOR (>= 20 SCENARIOS)
  // =========================================================================
  const ACI_L3OUT_SCENARIOS = Object.freeze([
    { id: 'l3o01-healthy-ebgp', title: '1. Healthy L3OUT-WAN-BGP Bidirectional Flow', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o02-bgp-idle-mtu', title: '2. BGP Idle/Active Due to SVI/L3 MTU Mismatch', bgpState: 'active', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o03-ospf-area-mismatch', title: '3. OSPF L3Out Adjacency Stuck in Init/Exstart', bgpState: 'n/a', ospfState: 'exstart', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o04-missing-node-profile', title: '4. Missing Logical Node Profile on Border Leaf', bgpState: 'down', ospfState: 'n/a', logicalNodeProfile: false, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o05-missing-if-profile', title: '5. Missing Logical Interface Profile (No SVI/Subif)', bgpState: 'down', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: false, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o06-extepg-unclassified-pctag15', title: '6. BGP Up but Src IP Unclassified (pcTag 15)', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'unclassified', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o07-overlapping-extepg-0000', title: '7. Broad 0.0.0.0/0 ExtEPG Classification Shadowing Specific ExtEPG', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'shadowed-0-0-0-0', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o08-bd-subnet-private', title: '8. BD-APP-102 Subnet Private (Not Advertised to WAN)', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: false, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o09-missing-bd-to-out', title: '9. BD Subnet Public but Missing fvRsBDToOut Link', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: false, returnPathVerified: false },
    { id: 'l3o10-export-rtctrl-denied', title: '10. Export Route-Control Blocks Prefix Advertisement', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: false, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o11-import-rtctrl-denied', title: '11. Import Route-Control Drops WAN Prefixes on Border Leaf', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: false, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o12-no-contract-on-extepg', title: '12. Routing Installed but EXTEPG-CORP-WAN Lacks Contract', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: false, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o13-asymmetric-bl-return', title: '13. Asymmetric Border Leaf Return Path Through Unsynced FW', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o14-transit-l3out-blocked', title: '14. L3Out-to-L3Out Transit Missing Export Subnet Scope', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: false, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o15-ospf-healthy-wan', title: '15. Healthy OSPF L3Out Bidirectional Reachability', bgpState: 'n/a', ospfState: 'full', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o16-bl-mpbgp-rr-missing', title: '16. Spine MP-BGP Route-Reflector Missing (Leaves Lack WAN Routes)', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, spineMpBgpRrMissing: true, returnPathVerified: false },
    { id: 'l3o17-missing-l3dom-vlan', title: '17. Missing L3Domain / VLAN Pool on Border Leaf Port', bgpState: 'down', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: false, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o18-shared-l3out-missing-tag', title: '18. Shared L3Out Across VRFs Missing Shared Route-Control', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: false, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o19-bfd-flap-bgp-drop', title: '19. BFD Timer Flap Dropping BGP Session Intermittently', bgpState: 'active', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: false },
    { id: 'l3o20-contract-scope-wrong', title: '20. Shared L3Out Contract Scope Context Instead of Global', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'matched', exportRouteControl: true, importRouteControl: true, contractAttached: false, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true },
    { id: 'l3o21-extepg-0000-security-risk', title: '21. Overly Permissive 0.0.0.0/0 External Security + Import Risk', bgpState: 'established', ospfState: 'n/a', logicalNodeProfile: true, logicalIfProfile: true, extEpgClassification: 'shadowed-0-0-0-0', exportRouteControl: true, importRouteControl: true, contractAttached: true, bdPublicSubnet: true, bdToOutLinked: true, returnPathVerified: true }
  ]);

  function simulateL3Out(opts = {}) {
    const sc = opts.scenarioId ? ACI_L3OUT_SCENARIOS.find((s) => s.id === opts.scenarioId) : null;
    if (opts.scenarioId && !sc) {
      return { valid: false, error: `UNKNOWN_L3OUT_SCENARIO: ${opts.scenarioId}` };
    }
    const cfg = sc ? { ...sc, ...opts } : {
      bgpState: 'established',
      ospfState: 'n/a',
      logicalNodeProfile: true,
      logicalIfProfile: true,
      extEpgClassification: 'matched',
      exportRouteControl: true,
      importRouteControl: true,
      contractAttached: true,
      bdPublicSubnet: true,
      bdToOutLinked: true,
      returnPathVerified: true,
      ...opts
    };

    const bgpUp = cfg.bgpState === 'established';
    const ospfUp = cfg.ospfState === 'full';
    const routeAdjacencyUp = Boolean(cfg.logicalNodeProfile) && Boolean(cfg.logicalIfProfile) && (bgpUp || ospfUp);
    const prefixInstalled = routeAdjacencyUp && Boolean(cfg.importRouteControl) && !cfg.spineMpBgpRrMissing;
    const prefixExported = routeAdjacencyUp && Boolean(cfg.exportRouteControl) && Boolean(cfg.bdPublicSubnet) && Boolean(cfg.bdToOutLinked);

    const extClass = String(cfg.extEpgClassification || 'matched').toLowerCase();
    const extEpgClassified = extClass === 'matched';
    const pcTagAssigned = extClass === 'unclassified' ? 15 : (extClass === 'shadowed-0-0-0-0' ? 16399 : 16388);
    const contractEnforcedPermitted = extEpgClassified && Boolean(cfg.contractAttached);
    const bidirectionalReachable = routeAdjacencyUp && prefixInstalled && prefixExported && contractEnforcedPermitted && Boolean(cfg.returnPathVerified);

    const blockers = [];
    if (!cfg.logicalNodeProfile) blockers.push('Missing Logical Node Profile (l3extLNodeP).');
    if (!cfg.logicalIfProfile) blockers.push('Missing Logical Interface Profile (l3extLIfP).');
    if (!bgpUp && !ospfUp) blockers.push(`Routing adjacency DOWN (bgp=${cfg.bgpState}, ospf=${cfg.ospfState}).`);
    if (cfg.spineMpBgpRrMissing) blockers.push('Spine MP-BGP Route Reflector missing: compute leaves do not receive external VPN routes.');
    if (!cfg.importRouteControl) blockers.push('Import route-control policy drops external prefixes.');
    if (!cfg.exportRouteControl) blockers.push('Export route-control policy blocks advertising ACI BD subnets.');
    if (!cfg.bdPublicSubnet) blockers.push('BD subnet is marked private instead of public (not advertised externally).');
    if (!cfg.bdToOutLinked) blockers.push('BD missing fvRsBDToOut association to L3OUT-WAN-BGP.');
    if (extClass === 'unclassified') blockers.push('External source IP unclassified -> default pcTag 15 (dropped).');
    if (extClass === 'shadowed-0-0-0-0') blockers.push('Broad 0.0.0.0/0 External Subnet shadows intended EXTEPG-CORP-WAN pcTag.');
    if (!cfg.contractAttached) blockers.push('Missing contract between EXTEPG-CORP-WAN and target EPG.');
    if (!cfg.returnPathVerified) blockers.push('Return path unverified or asymmetric.');

    return {
      valid: true,
      scenarioId: sc ? sc.id : null,
      stages: {
        routeAdjacencyUp,
        prefixInstalled,
        prefixExported,
        extEpgClassified,
        pcTagAssigned,
        contractEnforcedPermitted,
        bidirectionalReachable
      },
      verdict: bidirectionalReachable ? 'BIDIRECTIONAL_REACHABLE' : (routeAdjacencyUp ? 'ADJACENCY_UP_TRAFFIC_BLOCKED' : 'L3OUT_ADJACENCY_DOWN'),
      blockers
    };
  }

  // =========================================================================
  // TOOL 9: OFFLINE APIC API WORKSHOP (LOCAL SYNTHETIC FIXTURES)
  // =========================================================================
  const APIC_API_STAGES = Object.freeze({
    'query-class': {
      title: '1. Class Query (fvAEPg)',
      method: 'GET',
      endpoint: '/api/node/class/fvAEPg.json',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Official APIC REST pattern: /api/node/class/<class>.json)',
      moquery: 'moquery -c fvAEPg',
      visore: 'Class: fvAEPg | Scope: Global MIT',
      payload: {
        totalCount: '2',
        imdata: [
          { fvAEPg: { attributes: { dn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-WEB', name: 'EPG-WEB', pcTag: '32770' } } },
          { fvAEPg: { attributes: { dn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP', name: 'EPG-APP', pcTag: '32771' } } }
        ]
      },
      rollbackNote: 'Read-only GET query; zero fabric mutation.',
      pythonSnippet: '# Offline synthetic fixture check (no live APIC connection)\nimport json\ndata = load_synthetic_fixture("fvAEPg.json")\nepgs = [item["fvAEPg"]["attributes"]["dn"] for item in data["imdata"]]'
    },
    'query-target-filter': {
      title: '2. Filtered Query (query-target-filter)',
      method: 'GET',
      endpoint: '/api/node/class/faultInst.json?query-target-filter=eq(faultInst.code,"F0467")',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Official APIC query-target-filter syntax)',
      moquery: 'moquery -c faultInst -f \'faultInst.code=="F0467"\'',
      visore: 'Class: faultInst | Filter: code==F0467',
      payload: {
        totalCount: '1',
        imdata: [
          { faultInst: { attributes: { code: 'F0467', severity: 'major', dn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-DB/fault-F0467', descr: 'invalid-path configuration on Node 111 Eth1/10' } } }
        ]
      },
      rollbackNote: 'Read-only filtered GET query.',
      pythonSnippet: 'faults = query_fixture("faultInst.json", code="F0467")\nassert all(f["severity"] in ("minor","major","critical") for f in faults)'
    },
    'rsp-subtree': {
      title: '3. Subtree Expansion (rsp-subtree=full)',
      method: 'GET',
      endpoint: '/api/node/mo/uni/tn-TEN-PRODUCTION/BD-BD-WEB-101.json?rsp-subtree=full',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Official APIC rsp-subtree parameter)',
      moquery: 'moquery -d uni/tn-TEN-PRODUCTION/BD-BD-WEB-101 -x rsp-subtree=full',
      visore: 'DN: uni/tn-TEN-PRODUCTION/BD-BD-WEB-101 | Subtree: full',
      payload: {
        totalCount: '1',
        imdata: [
          { fvBD: { attributes: { name: 'BD-WEB-101', unicastRoute: 'yes' }, children: [{ fvSubnet: { attributes: { ip: '10.101.1.1/24', scope: 'public' } } }, { fvRsCtx: { attributes: { tnFvCtxName: 'VRF-PROD' } } }] } }
        ]
      },
      rollbackNote: 'Read-only subtree inspection.',
      pythonSnippet: 'bd = load_synthetic_fixture("BD-WEB-101_subtree.json")["imdata"][0]["fvBD"]\nsubnets = [c["fvSubnet"]["attributes"]["ip"] for c in bd["children"] if "fvSubnet" in c]'
    },
    'pagination': {
      title: '4. Paginated Query (page & page-size)',
      method: 'GET',
      endpoint: '/api/node/class/fvCEp.json?order-by=fvCEp.dn|asc&page=0&page-size=50',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Official APIC pagination prevents APIC nginx timeout)',
      moquery: 'moquery -c fvCEp | head -n 50',
      visore: 'Class: fvCEp | Order-by: dn asc | Page 0 Size 50',
      payload: {
        totalCount: '124',
        page: 0,
        pageSize: 50,
        imdata: [{ fvCEp: { attributes: { name: '00:50:56:AA:10:50', ip: '10.101.1.50', encap: 'vlan-101' } } }]
      },
      rollbackNote: 'Always paginate large classes (fvCEp, faultRecord, eventRecord) to avoid APIC REST 400/504 timeouts.',
      pythonSnippet: 'page = 0\nwhile True:\n    chunk = fetch_synthetic_page("fvCEp", page=page, page_size=50)\n    if not chunk["imdata"]: break\n    page += 1'
    },
    'preview-diff': {
      title: '5. Config Preview / Diff Before Commit',
      method: 'POST',
      endpoint: '/api/node/mo/uni/tn-TEN-PRODUCTION.json?rsp-subtree=modified',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Dry-run diff pattern against golden snapshot)',
      moquery: 'Compare target JSON against snapshot-pre-change.json',
      visore: 'Compare MIT attributes before POST',
      payload: {
        diffPreview: {
          targetDn: 'uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP/rscons-CON-APP-TO-DB',
          action: 'created',
          attributes: { tnVzBrCPName: 'CON-APP-TO-DB' }
        }
      },
      rollbackNote: 'Snapshot pre-change MIT JSON (configExportP) before applying POST so status="deleted" restores cleanly.',
      pythonSnippet: 'diff = compute_mit_diff(before_snapshot, proposed_payload)\nassert "deleted" not in [d["action"] for d in diff]'
    },
    'error-handling': {
      title: '6. REST Error Handling (400 / 403 / 503)',
      method: 'POST',
      endpoint: '/api/node/mo/uni/tn-TEN-PRODUCTION/BD-BD-WEB-101.json',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (APIC imdata[].error handling)',
      moquery: 'N/A (REST validation failure)',
      visore: 'Error code 103/400 returned in imdata',
      payload: {
        totalCount: '1',
        imdata: [{ error: { attributes: { code: '103', text: 'Validation failed: subnet overlaps existing BD-APP-102 in VRF-PROD' } } }]
      },
      rollbackNote: 'Abort batch immediately on HTTP >= 400 or imdata[0].error; never ignore non-200 responses.',
      pythonSnippet: 'if resp["status"] >= 400 or "error" in resp["imdata"][0]:\n    raise RuntimeError(resp["imdata"][0]["error"]["attributes"]["text"])'
    },
    'rollback-snapshot': {
      title: '7. Atomic Rollback via status="deleted" / Snapshot',
      method: 'POST',
      endpoint: '/api/node/mo/uni/tn-TEN-PRODUCTION/ap-AP-ERP-3TIER/epg-EPG-APP/rscons-CON-APP-TO-DB.json',
      classification: 'SYNTHETIC EDUCATIONAL FIXTURE (Official APIC status="deleted" pattern)',
      moquery: 'Verify object removed: moquery -d <dn>',
      visore: 'Confirm rscons relation absent after rollback',
      payload: {
        fvRsCons: { attributes: { tnVzBrCPName: 'CON-APP-TO-DB', status: 'deleted' } }
      },
      rollbackNote: 'Using status="deleted" on the exact child RN reverts the change without deleting parent EPG/BD.',
      pythonSnippet: 'rollback_payload = {"fvRsCons": {"attributes": {"tnVzBrCPName": "CON-APP-TO-DB", "status": "deleted"}}}'
    }
  });

  function runApicApiWorkshop(opts = {}) {
    const stageKey = String(opts.stage || 'query-class').trim();
    const st = APIC_API_STAGES[stageKey];
    if (!st) {
      return { valid: false, error: `UNKNOWN_API_STAGE: ${stageKey}` };
    }
    return {
      valid: true,
      stage: stageKey,
      simulatedOnly: true,
      title: st.title,
      httpMethod: st.method,
      endpoint: st.endpoint,
      endpointClassification: st.classification,
      moqueryEquivalent: st.moquery,
      visoreEquivalent: st.visore,
      samplePayload: st.payload,
      rollbackNote: st.rollbackNote,
      pythonSnippet: st.pythonSnippet
    };
  }

  // =========================================================================
  // TOOL 10: ACI TROUBLESHOOTING CONSOLE (>= 20 MISSIONS)
  // =========================================================================
  const ACI_CONSOLE_MISSIONS = Object.freeze([
    {
      id: 'm01', title: 'Mission 1: Fault F0467 Link UP/Traffic Dropped', symptom: 'Bare-metal DB server on Node 111 Eth1/10 has link UP but zero connectivity.',
      expectedRootCause: 'missing-domain-association',
      validProbes: ['apic:moquery-f0467', 'leaf101:show-vlan-extended'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-f0467': 'Fault F0467 invalid-path on EPG-DB (missing fvRsDomAtt PHYS-DOM-PROD)' },
        'ALPHA-LEAF-101': { 'show-vlan-extended': 'Eth1/10 UP/UP; vlan-103 NOT programmed in PI VLAN table' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'No local EP for 10.103.1.50' },
        'ALPHA-SPINE-101': { 'show-coop': 'No COOP record for 10.103.1.50' },
        'ALPHA-BL-105': { 'show-bgp': 'BGP Established to WAN-RTR-01' },
        'WAN-RTR-01': { 'show-ip-route': 'WAN routing nominal' }
      }
    },
    {
      id: 'm02', title: 'Mission 2: EPG-WEB -> EPG-APP TCP/8443 Blocked', symptom: 'Web servers cannot connect to App tier on port 8443.',
      expectedRootCause: 'missing-consumer-contract',
      validProbes: ['leaf101:show-zoning-rule', 'apic:moquery-contract'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-contract': 'CON-WEB-TO-APP provided by EPG-APP, NOT consumed by EPG-WEB' },
        'ALPHA-LEAF-101': { 'show-zoning-rule': 'No rule for srcPcTag=32770 -> dstPcTag=32771' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'EPG-APP 10.102.1.20 learned locally' },
        'ALPHA-SPINE-101': { 'show-coop': 'Both EPs present in COOP' },
        'ALPHA-BL-105': { 'show-bgp': 'N/A intra-fabric' },
        'WAN-RTR-01': { 'show-ip-route': 'N/A' }
      }
    },
    {
      id: 'm03', title: 'Mission 3: Asymmetric TCP Return Drop (reverseFilterPorts)', symptom: 'SYN arrives at EPG-APP, SYN-ACK never returns to EPG-WEB.',
      expectedRootCause: 'reverse-filter-ports-disabled',
      validProbes: ['apic:moquery-subj', 'leaf102:show-zoning-rule'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-subj': 'vzSubj SUBJ-HTTPS revFltPorts=no applyBothDirections=no' },
        'ALPHA-LEAF-101': { 'show-zoning-rule': 'Rule 32770->32771 dPort=8443 permit; no return rule' },
        'ALPHA-LEAF-102': { 'show-zoning-rule': 'Implicit deny 32771->32770 sPort=8443' },
        'ALPHA-SPINE-101': { 'show-coop': 'Healthy' },
        'ALPHA-BL-105': { 'show-bgp': 'Healthy' },
        'WAN-RTR-01': { 'show-ip-route': 'Healthy' }
      }
    },
    {
      id: 'm04', title: 'Mission 4: L3Out Unclassified External IP (pcTag 15)', symptom: 'Branch 172.30.10.0/24 cannot reach EPG-WEB despite BGP Established.',
      expectedRootCause: 'extepg-pctag-15-unclassified',
      validProbes: ['bl105:show-zoning-rule', 'apic:moquery-extepg'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-extepg': 'EXTEPG-CORP-WAN covers 172.16.0.0/16 only; 172.30.10.0/24 missing' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'EPG-WEB 10.101.1.10 local' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Healthy' },
        'ALPHA-SPINE-101': { 'show-coop': 'Healthy' },
        'ALPHA-BL-105': { 'show-zoning-rule': 'Drop sPcTag=15 -> dPcTag=32770 tcp/443' },
        'WAN-RTR-01': { 'show-ip-route': '10.101.1.0/24 learned via ALPHA-BL-105' }
      }
    },
    {
      id: 'm05', title: 'Mission 5: BD-APP-102 Private Subnet Breaks WAN Return', symptom: 'WAN-RTR-01 lacks route to 10.102.1.0/24.',
      expectedRootCause: 'bd-subnet-private',
      validProbes: ['apic:moquery-subnet', 'wan01:show-ip-route'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-subnet': 'BD-APP-102 fvSubnet 10.102.1.1/24 scope=private' },
        'ALPHA-LEAF-101': { 'show-endpoint': '10.102.1.20 local' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Healthy' },
        'ALPHA-SPINE-101': { 'show-coop': 'Healthy' },
        'ALPHA-BL-105': { 'show-bgp': '10.102.1.0/24 NOT advertised to WAN' },
        'WAN-RTR-01': { 'show-ip-route': 'Subnet 10.102.1.0/24 not in BGP table' }
      }
    },
    {
      id: 'm06', title: 'Mission 6: Duplicate IP Tracking Fault F2797', symptom: '10.101.1.50 flaps intermittently between Node 111 and Node 112.',
      expectedRootCause: 'duplicate-ip-conflict',
      validProbes: ['spine101:show-coop', 'leaf101:show-endpoint', 'leaf102:show-endpoint'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-f2797': 'Fault F2797 duplicate IP 10.101.1.50 detected' },
        'ALPHA-LEAF-101': { 'show-endpoint': '10.101.1.50 MAC 00:50:56:aa:10:50 Eth1/5' },
        'ALPHA-LEAF-102': { 'show-endpoint': '10.101.1.50 MAC 00:50:56:bb:20:99 Eth1/9' },
        'ALPHA-SPINE-101': { 'show-coop': 'IP 10.101.1.50 flapping between TEP .111 and .112' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm07', title: 'Mission 7: 2/3 APICs Lost — Data Plane vs Control Plane', symptom: 'APIC-ALPHA-02 & 03 offline; ops fears fabric outage.',
      expectedRootCause: 'apic-quorum-lost-forwarding-intact',
      validProbes: ['apic:acidiag-avread', 'leaf101:show-endpoint'],
      outputs: {
        'APIC-ALPHA-01': { 'acidiag-avread': 'APIC-01 UP; APIC-02/03 LOST; Cluster READ-ONLY (no quorum)' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'All local EPs & TCAM rules intact; forwarding active' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'All local EPs & forwarding active' },
        'ALPHA-SPINE-101': { 'show-coop': 'COOP healthy; iVXLAN forwarding intact' },
        'ALPHA-BL-105': { 'show-bgp': 'WAN BGP Established' },
        'WAN-RTR-01': { 'show-ip-route': 'All ACI prefixes reachable' }
      }
    },
    {
      id: 'm08', title: 'Mission 8: Infra VLAN 3967 Conflict on Access Port', symptom: 'New server deployment rejected with pool/encap conflict.',
      expectedRootCause: 'infra-vlan-3967-overlap',
      validProbes: ['apic:moquery-f0467', 'apic:moquery-vlanpool'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-vlanpool': 'Pool includes 3967 which collides with fabric Infra VLAN 3967', 'moquery-f0467': 'Fault F0467 encap conflict' },
        'ALPHA-LEAF-101': { 'show-vlan-extended': 'VLAN 3967 reserved for infra' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Nominal' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm09', title: 'Mission 9: LACP Active vs On Mismatch on vPC Eth1/10', symptom: 'Only 1 leg of Linux bond forwards; frequent packet loss.',
      expectedRootCause: 'lacp-mode-mismatch',
      validProbes: ['leaf101:show-lacp', 'apic:moquery-ipg'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-ipg': 'IPG-VPC-SRV-LACP configured mode=off instead of active' },
        'ALPHA-LEAF-101': { 'show-lacp': 'Po10 Eth1/10 suspended (no LACP PDU sent)' },
        'ALPHA-LEAF-102': { 'show-lacp': 'Po10 Eth1/10 suspended' },
        'ALPHA-SPINE-101': { 'show-coop': 'Flapping MAC' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm10', title: 'Mission 10: Shared Service Inter-VRF Missing Shared Flag', symptom: 'VRF-PROD cannot reach VRF-SHARED DNS 10.90.0.53.',
      expectedRootCause: 'missing-shared-subnet-flag',
      validProbes: ['apic:moquery-subnet', 'leaf101:show-ip-route-vrf'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-subnet': 'BD-SHARED-DNS-AD 10.90.0.1/24 scope=public (missing shared)' },
        'ALPHA-LEAF-101': { 'show-ip-route-vrf': 'VRF-PROD has NO leaked route for 10.90.0.0/24' },
        'ALPHA-LEAF-102': { 'show-endpoint': '10.90.0.53 healthy in VRF-SHARED' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm11', title: 'Mission 11: Service Graph PBR Asymmetric FW Drop', symptom: 'PBR traffic between EPG-WEB and EPG-DB drops on FW-ALPHA-HA.',
      expectedRootCause: 'pbr-symmetric-hash-missing',
      validProbes: ['leaf101:show-pbr', 'apic:moquery-pbr'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-pbr': 'vnsSvcRedirectPol missing symmetric hashing across active/standby nodes' },
        'ALPHA-LEAF-101': { 'show-pbr': 'Redirecting forward to 10.10.250.11, return to 10.10.250.12' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'EPG-DB reachable' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm12', title: 'Mission 12: Spine MP-BGP RR Not Configured', symptom: 'ALPHA-BL-105 has WAN BGP routes, but compute leaves have none.',
      expectedRootCause: 'spine-mpbgp-rr-missing',
      validProbes: ['spine101:show-bgp-vpnv4', 'leaf101:show-ip-route-vrf'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-rr': 'bgpInstPol missing Spine Route Reflector node entries' },
        'ALPHA-LEAF-101': { 'show-ip-route-vrf': 'Zero 172.16.0.0/12 routes in VRF-PROD' },
        'ALPHA-LEAF-102': { 'show-ip-route-vrf': 'Zero 172.16.0.0/12 routes' },
        'ALPHA-SPINE-101': { 'show-bgp-vpnv4': 'MP-BGP RR peers=0' },
        'ALPHA-BL-105': { 'show-bgp': '172.16.0.0/12 learned from WAN-RTR-01' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm13', title: 'Mission 13: Rogue Endpoint Control Port Quarantine', symptom: 'Host port Eth1/8 stopped passing frames suddenly.',
      expectedRootCause: 'rogue-ep-quarantine',
      validProbes: ['apic:moquery-f2958', 'leaf101:show-endpoint'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-f2958': 'Fault F2958 Rogue EP detected & quarantined on Node 111' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'MAC 00:50:56:cc:33:11 state=quarantined' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Flap source seen on Eth1/8' },
        'ALPHA-SPINE-101': { 'show-coop': 'Rapid move count exceeded' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm14', title: 'Mission 14: Unicast Routing Off on BD-DB-103', symptom: 'EPG-APP cannot ping DB gateway 10.103.1.1.',
      expectedRootCause: 'bd-unicast-routing-disabled',
      validProbes: ['apic:moquery-bd', 'leaf102:show-ip-int-vrf'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-bd': 'BD-DB-103 unicastRoute=no (L2 only)' },
        'ALPHA-LEAF-101': { 'show-ip-route-vrf': 'No pervasive SVI route for 10.103.1.0/24' },
        'ALPHA-LEAF-102': { 'show-ip-int-vrf': 'BD-DB-103 SVI not instantiated' },
        'ALPHA-SPINE-101': { 'show-coop': 'Only MAC learned, no IP' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm15', title: 'Mission 15: Leaf Fabric Discovery FNV Incomplete', symptom: 'New ALPHA-LEAF-104 stuck in discovering state.',
      expectedRootCause: 'dhcp-tep-or-lldp-underlay-fault',
      validProbes: ['apic:acidiag-fnvread', 'spine101:show-lldp'],
      outputs: {
        'APIC-ALPHA-01': { 'acidiag-fnvread': 'Node 114 state=discovering TEP=0.0.0.0' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'Nominal' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Nominal' },
        'ALPHA-SPINE-101': { 'show-lldp': 'Eth1/14 link down / no LLDP neighbor from Node 114' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm16', title: 'Mission 16: TCAM Exhaustion / Contract Scale Alert', symptom: 'New contract rules fail to program on older EX leaf.',
      expectedRootCause: 'tcam-capacity-exhausted',
      validProbes: ['apic:moquery-fault', 'leaf101:show-tcam'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-fault': 'Fault F1633 policy-cam utilization 100% on Node 111' },
        'ALPHA-LEAF-101': { 'show-tcam': 'Policy TCAM 65536/65536 entries used (EX ASIC limit)' },
        'ALPHA-LEAF-102': { 'show-tcam': 'Policy TCAM 45% used (FX3)' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm17', title: 'Mission 17: VMM DVS Port-Group Not Pushed to vCenter', symptom: 'ESXi VM NIC shows disconnected in EPG-APP.',
      expectedRootCause: 'vmm-controller-credential-or-aep-gap',
      validProbes: ['apic:moquery-vmm', 'leaf101:show-vlan-extended'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-vmm': 'VMM-DOM-VMWARE VCENTER-ALPHA-01 session disconnected (Fault F0102)' },
        'ALPHA-LEAF-101': { 'show-vlan-extended': 'Dynamic VLAN 1105 not deployed on Eth1/20' },
        'ALPHA-LEAF-102': { 'show-vlan-extended': 'Dynamic VLAN 1105 not deployed' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm18', title: 'Mission 18: Underlay MTU Mismatch on IPN / Multi-Pod', symptom: 'Small ICMP pings succeed across pods; HTTPS TLS handshake hangs.',
      expectedRootCause: 'ipn-mtu-below-1600',
      validProbes: ['spine101:ping-ipn-df', 'leaf101:show-endpoint'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-fault': 'No critical fabric faults' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'Remote Pod 2 EP learned' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Nominal' },
        'ALPHA-SPINE-101': { 'ping-ipn-df': 'ping 10.1.0.201 df-bit packet-size 1550 FAILS (MTU=1500 on IPN)' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm19', title: 'Mission 19: Missing fvRsBDToOut Prevents External Advertisement', symptom: 'BD-WEB-101 subnet is public, yet WAN-RTR-01 never learns 10.101.1.0/24.',
      expectedRootCause: 'missing-bd-to-l3out-link',
      validProbes: ['apic:moquery-bd', 'bl105:show-bgp'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-bd': 'BD-WEB-101 subnet=public, fvRsBDToOut=NONE' },
        'ALPHA-LEAF-101': { 'show-endpoint': '10.101.1.10 local' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Nominal' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': '10.101.1.0/24 not exported' },
        'WAN-RTR-01': { 'show-ip-route': 'Missing 10.101.1.0/24' }
      }
    },
    {
      id: 'm20', title: 'Mission 20: Application-Profile Contract Scope Across APs', symptom: 'EPG-WEB in AP-ERP-3TIER cannot reach EPG-JUMP in AP-CORE-TOOLS.',
      expectedRootCause: 'contract-scope-application-profile',
      validProbes: ['apic:moquery-contract', 'leaf101:show-zoning-rule'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-contract': 'CON-JUMP scope=application-profile (blocked across different APs)' },
        'ALPHA-LEAF-101': { 'show-zoning-rule': 'No zoning-rule programmed between AP-ERP-3TIER and AP-CORE-TOOLS' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Both EPs learned' },
        'ALPHA-SPINE-101': { 'show-coop': 'Nominal' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    },
    {
      id: 'm21', title: 'Mission 21: Silent Host with arpFlooding=off & No SVI Ping', symptom: 'New passive appliance never answers until BD SVI gleans.',
      expectedRootCause: 'silent-host-arp-flooding-off',
      validProbes: ['apic:moquery-bd', 'spine101:show-coop'],
      outputs: {
        'APIC-ALPHA-01': { 'moquery-bd': 'BD-ERP-104 arpFlood=no unkMacUcastAct=proxy' },
        'ALPHA-LEAF-101': { 'show-endpoint': 'Silent IP 10.104.1.88 absent' },
        'ALPHA-LEAF-102': { 'show-endpoint': 'Absent' },
        'ALPHA-SPINE-101': { 'show-coop': 'IP 10.104.1.88 missing in COOP oracle' },
        'ALPHA-BL-105': { 'show-bgp': 'Nominal' },
        'WAN-RTR-01': { 'show-ip-route': 'Nominal' }
      }
    }
  ]);

  function runAciConsole(opts = {}) {
    const mission = ACI_CONSOLE_MISSIONS.find((m) => m.id === opts.missionId);
    if (!mission) {
      return { valid: false, error: `UNKNOWN_CONSOLE_MISSION: ${opts.missionId}` };
    }
    const device = String(opts.device || 'APIC-ALPHA-01').trim();
    const validDevices = ['APIC-ALPHA-01', 'ALPHA-LEAF-101', 'ALPHA-LEAF-102', 'ALPHA-SPINE-101', 'ALPHA-BL-105', 'WAN-RTR-01'];
    if (!validDevices.includes(device)) {
      return { valid: false, error: `UNKNOWN_CONSOLE_DEVICE: ${device}` };
    }
    const devOutputs = mission.outputs[device] || {};
    const probesRun = [...new Set(parseList(opts.probesRun))];
    const matchedProbes = probesRun.filter((p) => mission.validProbes.includes(p));
    const probeScore = Math.round((matchedProbes.length / Math.max(1, mission.validProbes.length)) * 100);
    const rootCauseRevealed = matchedProbes.length >= 1 && Boolean(opts.revealRootCause);

    let diagnosisCorrect = null;
    if (!isBlank(opts.submittedRootCause)) {
      diagnosisCorrect = String(opts.submittedRootCause).trim() === mission.expectedRootCause;
    }

    return {
      valid: true,
      missionId: mission.id,
      title: mission.title,
      symptom: mission.symptom,
      device,
      deviceOutputs: devOutputs,
      probesRun,
      matchedProbes,
      probeScore,
      rootCauseRevealed,
      revealedRootCause: rootCauseRevealed ? mission.expectedRootCause : 'LOCKED_RUN_VALID_PROBE_FIRST',
      diagnosisCorrect,
      simulatedEvidenceLabel: 'Simulated evidence (Device tested: 0)'
    };
  }

  // =========================================================================
  // TOOL 11: ACI MIGRATION & CHANGE PLANNER (FAIL-CLOSED)
  // =========================================================================
  const ACI_MIGRATION_TYPES = Object.freeze([
    'traditional-vlan-to-aci',
    'nexus-vpc-to-aci',
    'bare-metal-attachment',
    'vmware-vmm-integration',
    'firewall-service-graph-pbr',
    'l3out-bgp-cutover',
    'vrf-enforced-cutover',
    'apic-fabric-upgrade-maintgrp'
  ]);

  function evaluateAciMigrationPlan(opts = {}) {
    const migrationType = String(opts.migrationType || 'traditional-vlan-to-aci').trim();
    if (!ACI_MIGRATION_TYPES.includes(migrationType)) {
      return {
        valid: false,
        verdict: 'UNSUPPORTED_MODEL',
        goAllowed: false,
        error: `UNSUPPORTED_MIGRATION_TYPE: ${migrationType}`
      };
    }

    const changeTicket = String(opts.changeTicket ?? '').trim();
    const targetScope = String(opts.targetScope ?? '').trim();
    const rollbackPlanText = String(opts.rollbackPlanText ?? '').trim();

    const missingEvidence = [];
    if (!changeTicket) missingEvidence.push('changeTicket');
    if (!targetScope) missingEvidence.push('targetScope');
    if (!rollbackPlanText) missingEvidence.push('rollbackPlanText');
    if (!opts.configExportBackupTaken) missingEvidence.push('configExportBackupTaken');
    if (!opts.precheckBaselineCaptured) missingEvidence.push('precheckBaselineCaptured');
    if (!opts.cabApproved) missingEvidence.push('cabApproved');

    if (opts.apicQuorumHealthy === false) {
      return {
        valid: false,
        verdict: 'NO_GO',
        goAllowed: false,
        backupAvailable: Boolean(opts.configExportBackupTaken),
        rollbackFeasible: Boolean(opts.configExportBackupTaken && rollbackPlanText),
        blockers: ['APIC cluster quorum is unhealthy; policy commits and maintMaintGrp upgrades are unsafe/blocked.'],
        missingEvidence
      };
    }

    if (opts.activeCriticalFaults && Number(opts.activeCriticalFaults) > 0) {
      return {
        valid: false,
        verdict: 'NO_GO',
        goAllowed: false,
        backupAvailable: Boolean(opts.configExportBackupTaken),
        rollbackFeasible: Boolean(opts.configExportBackupTaken && rollbackPlanText),
        blockers: [`Active critical/major fabric faults (${opts.activeCriticalFaults}) must be cleared before change.`],
        missingEvidence
      };
    }

    if (opts.contradictoryFlags || (migrationType === 'apic-fabric-upgrade-maintgrp' && opts.upgradeBothFirmwareGroupsSimultaneously)) {
      return {
        valid: false,
        verdict: 'NO_GO',
        goAllowed: false,
        backupAvailable: Boolean(opts.configExportBackupTaken),
        rollbackFeasible: false,
        blockers: ['Contradictory or destructive maintenance configuration: cannot upgrade both even/odd maintMaintGrp leaf groups simultaneously.'],
        missingEvidence
      };
    }

    if (missingEvidence.length > 0) {
      return {
        valid: false,
        verdict: 'INSUFFICIENT_EVIDENCE',
        goAllowed: false,
        rollbackFeasible: Boolean(opts.configExportBackupTaken && rollbackPlanText),
        backupAvailable: Boolean(opts.configExportBackupTaken),
        blockers: [`Fail-closed: mandatory pre-change gates incomplete (${missingEvidence.join(', ')}).`],
        missingEvidence
      };
    }

    const rollbackFeasible = Boolean(opts.configExportBackupTaken) && Boolean(opts.rollbackPlanTested) && Boolean(rollbackPlanText);
    const holdReasons = [];
    if (!opts.rollbackPlanTested) holdReasons.push('Backup snapshot exists, but rollback feasibility has not been dry-run/tested.');
    if (migrationType === 'vrf-enforced-cutover' && !opts.contractsPreValidated) {
      holdReasons.push('VRF Enforced cutover requires vzAny/explicit contract audit before flipping pcEnfPref=enforced.');
    }
    if (migrationType === 'l3out-bgp-cutover' && !opts.extEpgCoverageVerified) {
      holdReasons.push('L3Out cutover requires External EPG subnet coverage verification to prevent pcTag 15 drops.');
    }
    if (migrationType === 'vmware-vmm-integration' && !opts.vcenterCompatChecked) {
      holdReasons.push('VMware VMM integration requires APIC/vCenter/ESXi compatibility matrix verification.');
    }

    const verdict = holdReasons.length > 0 ? 'HOLD' : 'GO';
    return {
      valid: verdict === 'GO',
      verdict,
      goAllowed: verdict === 'GO',
      migrationType,
      changeTicket,
      targetScope,
      backupAvailable: Boolean(opts.configExportBackupTaken),
      rollbackFeasible,
      blockers: holdReasons,
      missingEvidence: []
    };
  }

  // =========================================================================
  // TOOL 12: SENIOR ACI INCIDENT COMMANDER (>= 6 CASES + TIMED INTERVIEW)
  // =========================================================================
  const ACI_INCIDENT_CASES = [
    {
      id: 'aci-case-1-apic-quorum-vs-dataplane',
      title: 'Case 1: 2 of 3 APICs Lost During Change — Panic Over Fabric Outage',
      businessImpact: 'P1 Escalation — APIC-ALPHA-02/03 offline; executives ask whether to reboot Leaves/Spines.',
      symptom: 'APIC-ALPHA-01 GUI is Read-Only (quorum lost), while ERP web/app traffic shows no packet drops.',
      timelines: [
        { id: 'tl-1', label: 'Confirm Leaf/Spine data-plane forwarding is intact before touching any fabric switches', correct: true },
        { id: 'tl-2', label: 'Reboot ALPHA-SPINE-101/102 immediately to force APIC election', correct: false }
      ],
      probes: [
        { id: 'pr-av', label: 'Check acidiag avread on APIC-ALPHA-01 for cluster quorum status', valid: true, evidence: 'APIC-ALPHA-01 UP; 02/03 unreachable; cluster read-only.' },
        { id: 'pr-dp', label: 'Verify show endpoint & interface counters on ALPHA-LEAF-101/102', valid: true, evidence: 'TCAM zoning-rules and iVXLAN forwarding active with zero drops.' },
        { id: 'pr-erase', label: 'Run acidiag touch clean / wipe APIC-ALPHA-01 immediately', valid: false, invalid: true, evidence: 'Destroys sole remaining controller database.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'Management plane Read-Only (policy commits fail); existing data-plane forwarding survives', correct: true },
        { id: 'imp-2', label: 'Complete data-plane blackout across DC-ALPHA', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Engage DC Infra/OOB team to recover APIC-ALPHA-02/03 CIMC/OOB while freezing policy changes', correct: true },
        { id: 'esc-2', label: 'Ask App team to re-IP all ERP servers', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Restore APIC-ALPHA-02/03 OOB/cluster sync to regain 3-node quorum without rebooting leaves', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Reload all compute leaves simultaneously', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Explain ACI control vs data plane separation: production traffic is unaffected; policy changes paused during APIC quorum recovery', correct: true },
        { id: 'com-2', label: 'Declare full DC outage and initiate DR failover', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Enforce redundant OOB/fabric CIMC monitoring and change freeze checks on APIC cluster health', correct: true },
        { id: 'rca-2', label: 'Run production on a single APIC permanently', correct: false }
      ]
    },
    {
      id: 'aci-case-2-f0467-link-up-dropped',
      title: 'Case 2: Fault F0467 — Server Link UP/UP Yet Zero Packets Pass',
      businessImpact: 'P1 — Newly migrated ERP DB node on ALPHA-LEAF-101 Eth1/10 is unreachable.',
      symptom: 'OS shows bond/link UP and LACP bundled; ping to BD-DB-103 gateway 10.103.1.1 fails completely.',
      timelines: [
        { id: 'tl-1', label: 'Inspect Fault F0467 and verify AEP -> Domain -> VLAN Pool -> fvRsDomAtt -> fvRsPathAtt chain', correct: true },
        { id: 'tl-2', label: 'Replace SFP optics repeatedly without checking APIC faults', correct: false }
      ],
      probes: [
        { id: 'pr-f0467', label: 'Run moquery -c faultInst for F0467 on EPG-DB', valid: true, evidence: 'F0467 invalid-path: EPG-DB missing PHYS-DOM-PROD fvRsDomAtt or encap outside VP-PHYS-STATIC.' },
        { id: 'pr-vlan', label: 'Check show vlan extended on ALPHA-LEAF-101 Eth1/10', valid: true, evidence: 'vlan-103 not programmed on Eth1/10 hardware.' },
        { id: 'pr-shut', label: 'Shut/no-shut Spine uplinks', valid: false, invalid: true, evidence: 'Impacts healthy production leaves unnecessarily.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'Targeted outage on new EPG-DB Eth1/10 attachment due to broken access policy chain', correct: true },
        { id: 'imp-2', label: 'Global BGP WAN outage', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Coordinate ACI Fabric Engineer + Server Admin to align vlan-103 pool and domain association', correct: true },
        { id: 'esc-2', label: 'Escalate to ISP carrier', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Attach PHYS-DOM-PROD to EPG-DB and ensure vlan-103 is within VP-PHYS-STATIC (non-overlapping Infra VLAN 3967)', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Delete TEN-PRODUCTION and recreate from scratch', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Clarify physical link is UP, but missing EPG-to-Domain/VLAN pool link prevented leaf programming; restoring now', correct: true },
        { id: 'com-2', label: 'Blame Linux kernel TCP stack', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Require automated Access Policy chain & F0467 gate check before server cutover handoff', correct: true },
        { id: 'rca-2', label: 'Add VLAN 1-4094 including 3967 into every pool', correct: false }
      ]
    },
    {
      id: 'aci-case-3-l3out-pctag15-drop',
      title: 'Case 3: L3Out BGP Established Yet Branch Traffic Silently Dropped (pcTag 15)',
      businessImpact: 'P1 — EuroForge branch 172.30.10.0/24 cannot reach EPG-WEB after WAN router change.',
      symptom: 'ALPHA-BL-105 shows BGP Established with WAN-RTR-01 and routes installed in VRF-PROD.',
      timelines: [
        { id: 'tl-1', label: 'Verify External EPG subnet classification (pcTag) and zoning-rule drops on ALPHA-BL-105', correct: true },
        { id: 'tl-2', label: 'Clear all BGP sessions on WAN-RTR-01', correct: false }
      ],
      probes: [
        { id: 'pr-zr', label: 'Inspect show zoning-rule / drop logs on ALPHA-BL-105', valid: true, evidence: 'Drops matching sPcTag=15 -> dPcTag=32770.' },
        { id: 'pr-ext', label: 'Inspect l3extSubnet under EXTEPG-CORP-WAN', valid: true, evidence: '172.30.10.0/24 missing from External Subnets (falls back to default pcTag 15).' },
        { id: 'pr-unen', label: 'Set VRF-PROD to Unenforced in production', valid: false, invalid: true, evidence: 'Removes all security microsegmentation across production.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'Branch 172.30.10.0/24 dropped at Border Leaf due to unclassified pcTag 15', correct: true },
        { id: 'imp-2', label: 'All intra-DC East-West traffic down', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Coordinate ACI Network & SecOps to approve adding 172.30.10.0/24 to EXTEPG-CORP-WAN', correct: true },
        { id: 'esc-2', label: 'Open hardware RMA for ALPHA-BL-105', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Add 172.30.10.0/24 (External Subnets for External EPG) under EXTEPG-CORP-WAN with CON-WAN-TO-WEB', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Disable VRF policy enforcement globally', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Explain BGP routing was up, but missing External EPG classification assigned default deny pcTag 15; updating ExtEPG prefix', correct: true },
        { id: 'com-2', label: 'Tell leadership BGP failed', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Pair WAN prefix onboarding tickets with L3Out External EPG pcTag verification', correct: true },
        { id: 'rca-2', label: 'Configure 0.0.0.0/0 permit-any on every L3Out', correct: false }
      ]
    },
    {
      id: 'aci-case-4-duplicate-ip-flap',
      title: 'Case 4: Duplicate IP F2797 / Rogue EP Quarantine During VM Migration',
      businessImpact: 'P1 — Production Web VIP 10.101.1.50 drops intermittently every few seconds.',
      symptom: 'COOP on ALPHA-SPINE-101 oscillates 10.101.1.50 between Node 111 and Node 112.',
      timelines: [
        { id: 'tl-1', label: 'Compare MAC addresses in Leaf Endpoint tables and Spine COOP to isolate duplicate IP owner', correct: true },
        { id: 'tl-2', label: 'Disable COOP on ALPHA-SPINE-101', correct: false }
      ],
      probes: [
        { id: 'pr-ep', label: 'Run show endpoint ip 10.101.1.50 on ALPHA-LEAF-101 and ALPHA-LEAF-102', valid: true, evidence: 'Two distinct MACs (aa:10:50 on Node 111 vs bb:20:99 on Node 112) claim 10.101.1.50.' },
        { id: 'pr-coop', label: 'Check show coop internal info repo ep on ALPHA-SPINE-101', valid: true, evidence: 'Fault F2797 duplicate IP oscillation confirmed.' },
        { id: 'pr-clr', label: 'Continuously clear endpoint tables in a loop', valid: false, invalid: true, evidence: 'Worsens control-plane churn without removing duplicate host.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'Intermittent traffic hijacking/blackhole for 10.101.1.50 due to IP conflict', correct: true },
        { id: 'imp-2', label: 'Spine hardware failure', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Page Virtualization/Linux team with both MAC addresses and switch ports to shut down the rogue clone', correct: true },
        { id: 'esc-2', label: 'Escalate to WAN ISP', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Isolate/re-IP the conflicting VM/NIC (MAC bb:20:99 on Node 112) and verify COOP stabilizes', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Reboot ALPHA-SPINE-101', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Identify duplicate IP across two MACs on Nodes 111/112; Server team disconnecting rogue clone', correct: true },
        { id: 'com-2', label: 'Report ACI fabric bug', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Enable IPAM conflict checks + Rogue EP / IP Aging monitoring alerts', correct: true },
        { id: 'rca-2', label: 'Turn off duplicate IP fault reporting', correct: false }
      ]
    },
    {
      id: 'aci-case-5-pbr-asymmetric-fw',
      title: 'Case 5: Service Graph PBR Asymmetric Return Drops on FW-ALPHA-HA',
      businessImpact: 'P1 — ERP-to-DB SQL sessions time out immediately after enabling PBR firewall insertion.',
      symptom: 'SYN reaches DB via FW-ALPHA-HA active unit, but return SYN-ACK hits standby/wrong path and drops.',
      timelines: [
        { id: 'tl-1', label: 'Verify PBR symmetric hashing, reverseFilterPorts, and FW-ALPHA-HA session drop counters', correct: true },
        { id: 'tl-2', label: 'Delete all production contracts', correct: false }
      ],
      probes: [
        { id: 'pr-pbr', label: 'Inspect Service Graph PBR redirect policy & symmetric hash settings', valid: true, evidence: 'Symmetric hash disabled; return flow hashes to secondary node.' },
        { id: 'pr-fw', label: 'Inspect FW-ALPHA-HA session drop counters', valid: true, evidence: 'Drops SYN-ACK without matching SYN state.' },
        { id: 'pr-bypass', label: 'Force firewall fail-open without security signoff', valid: false, invalid: true, evidence: 'Bypasses mandatory compliance inspection.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P1 outage on PBR-protected EPG-WEB/APP -> EPG-DB flows', correct: true },
        { id: 'imp-2', label: 'OOB management outage', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Engage SecOps (FW-ALPHA-HA) and ACI Architect', correct: true },
        { id: 'esc-2', label: 'Engage Facilities HVAC', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Enable PBR symmetric hashing / active-VIP pinning (or roll back Service Graph attachment cleanly)', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Shutdown both FW-ALPHA-HA units', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Explain stateful firewall asymmetry in PBR redirect; restoring symmetric flow hashing', correct: true },
        { id: 'com-2', label: 'Claim SQL database corrupted', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Mandate PBR symmetric hash & vPC hashing validation in pre-cutover test plan', correct: true },
        { id: 'rca-2', label: 'Never test PBR return flows', correct: false }
      ]
    },
    {
      id: 'aci-case-6-vrf-enforced-cutover-outage',
      title: 'Case 6: Premature VRF Enforced Cutover Breaks Unaudited App Flows',
      businessImpact: 'P1 — Switching VRF-PROD from Unenforced to Enforced dropped undocumented batch jobs.',
      symptom: 'Web/App works, but undocumented monitoring & ERP batch ports drop in Leaf TCAM.',
      timelines: [
        { id: 'tl-1', label: 'Roll back VRF enforcement or apply audited vzAny/Preferred Group while capturing missing flows', correct: true },
        { id: 'tl-2', label: 'Leave production broken for 48 hours while guessing ports', correct: false }
      ],
      probes: [
        { id: 'pr-zr', label: 'Check Leaf zoning-rule implicit deny drop counters', valid: true, evidence: 'High drop hits for EPG-ERP-MFG -> EPG-DB ports not in CON-APP-TO-DB.' },
        { id: 'pr-audit', label: 'Compare pre-change NetFlow/contract inventory against VRF-PROD contracts', valid: true, evidence: 'Batch & monitoring contracts omitted from cutover.' },
        { id: 'pr-del', label: 'Delete EPG-ERP-MFG to stop alerts', valid: false, invalid: true, evidence: 'Causes complete manufacturing outage.' }
      ],
      impacts: [
        { id: 'imp-1', label: 'P1 partial production outage on undocumented inter-EPG flows', correct: true },
        { id: 'imp-2', label: 'Zero impact', correct: false }
      ],
      escalations: [
        { id: 'esc-1', label: 'Align Change Manager, ERP App Owners, and SecOps on immediate rollback vs scoped contract addition', correct: true },
        { id: 'esc-2', label: 'Ignore batch failures', correct: false }
      ],
      recoveries: [
        { id: 'rec-1', label: 'Execute tested rollback (or temporary Preferred Group/allow-audit) and onboard missing contracts before re-enforcing', correct: true, disruptive: false },
        { id: 'rec-2', label: 'Reboot APIC cluster', correct: false, disruptive: true }
      ],
      comms: [
        { id: 'com-1', label: 'Report VRF enforcement cutover uncovered undocumented flows; rolling back safely to restore batch operations', correct: true },
        { id: 'com-2', label: 'Blame application team with no mitigation', correct: false }
      ],
      rcas: [
        { id: 'rca-1', label: 'Require flow telemetry & contract coverage signoff in Migration Gate (Tool 11) prior to VRF Enforced cutover', correct: true },
        { id: 'rca-2', label: 'Skip rollback testing before cutovers', correct: false }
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

  function scoreAciIncidentCommander(opts = {}) {
    const ch = ACI_INCIDENT_CASES.find((c) => c.id === opts.caseId);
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
  // INTERACTIVE BROWSER UI RENDERER (#/academy/aci)
  // =========================================================================
  function renderAciTools(work, state, esc, noteOverride) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const note = noteOverride || EDUCATIONAL_NOTE[lang] || EDUCATIONAL_NOTE.en;
    const L = UI_STRINGS[lang] || UI_STRINGS.en;

    work.innerHTML = `<div id="aci-tools-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(L.title)}</h2>
        <p><small>${safeEsc(note)}</small></p>
        <div id="aci-tabs" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">
          ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => `<button type="button" class="aci-tab" data-aci-tab="${n}">${safeEsc(L['tab' + n])}</button>`).join('')}
        </div>
      </article>
      <article id="aci-panel"></article>
    </div>`;

    const panel = work.querySelector('#aci-panel');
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
      work.querySelectorAll('.aci-tab').forEach((b) => b.classList.toggle('active', Number(b.dataset.aciTab) === tab));

      if (tab === 1) {
        panel.innerHTML = `<h3>${safeEsc(L.tab1)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Pods <select id="aci-pods"><option value="1" selected>1 (DC-ALPHA)</option><option value="2">2 (ALPHA+BETA)</option><option value="3">3 (ALPHA+BETA+GAMMA)</option></select></label>
            <label>APICs <input id="aci-apics" type="number" value="3" style="width:50px"></label>
            <label>Spines <input id="aci-spines" type="number" value="2" style="width:50px"></label>
            <label>Leaves <input id="aci-leaves" type="number" value="6" style="width:50px"></label>
            <label>Border Leaves <input id="aci-bl" type="number" value="2" style="width:50px"></label>
            <label>Uplink Gbps <input id="aci-cap" type="number" value="100" style="width:60px"></label>
            <label>Disabled Devices <input id="aci-ddev" type="text" value="" placeholder="APIC-ALPHA-02 APIC-ALPHA-03" style="width:190px"></label>
            <label>Disabled Links <input id="aci-dlnk" type="text" value="" placeholder="ALPHA-LEAF-101--ALPHA-SPINE-101" style="width:200px"></label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = designAciFabric({
            pods: Number(panel.querySelector('#aci-pods').value),
            apicCount: Number(panel.querySelector('#aci-apics').value),
            spineCount: Number(panel.querySelector('#aci-spines').value),
            leafCount: Number(panel.querySelector('#aci-leaves').value),
            borderLeafCount: Number(panel.querySelector('#aci-bl').value),
            uplinkCapacityGbps: Number(panel.querySelector('#aci-cap').value),
            disabledDevices: panel.querySelector('#aci-ddev').value,
            disabledLinks: panel.querySelector('#aci-dlnk').value
          });
          panel.querySelector('#aci-out').innerHTML = r.valid
            ? `${renderAciFabricSvg(r, L, safeEsc)}<p><strong>Verdict:</strong> ${safeEsc(r.fabricVerdict)} · <strong>Mgmt Plane:</strong> ${safeEsc(r.managementPlaneStatus)} (Policy Commits: ${r.newPolicyCommitsAllowed}) · <strong>Data Plane Alive:</strong> ${r.dataPlaneForwardingAlive}</p>${r.warnings.length ? `<p style="color:#f59e0b">${safeEsc(r.warnings.join(' | '))}</p>` : ''}${jsonDetails(r)}`
            : `<p style="color:#ef4444"><strong>ERROR:</strong> ${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 2) {
        panel.innerHTML = `<h3>${safeEsc(L.tab2)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-mit-cls">${Object.keys(APIC_MIT_OBJECTS).map((k) => `<option value="${k}">${safeEsc(k)}</option>`).join('')}</select>
            <label>Tenant <input id="aci-mit-tn" type="text" value="TEN-PRODUCTION" style="width:140px"></label>
            <label>Object Name <input id="aci-mit-nm" type="text" value="" placeholder="(default)" style="width:140px"></label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = exploreApicMit({
            objectClass: panel.querySelector('#aci-mit-cls').value,
            tenantName: panel.querySelector('#aci-mit-tn').value,
            objectName: panel.querySelector('#aci-mit-nm').value
          });
          panel.querySelector('#aci-out').innerHTML = r.valid
            ? `<p><strong>DN:</strong> <code>${safeEsc(r.dn)}</code> · <strong>RN:</strong> <code>${safeEsc(r.rn)}</code> · <strong>Parent:</strong> <code>${safeEsc(r.parentDn)}</code></p><p><small>${safeEsc(r.dependencyChain)}</small></p><pre style="padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(r.xmlRep)}</pre>${jsonDetails(r)}`
            : `<p style="color:#ef4444">${safeEsc(r.error)}</p>`;
        };
        panel.querySelector('#aci-mit-cls').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 3) {
        panel.innerHTML = `<h3>${safeEsc(L.tab3)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Pool <input id="aci-ap-pool" type="text" value="VP-PHYS-STATIC" style="width:125px"></label>
            <label>Mode <select id="aci-ap-pmode"><option value="static" selected>static</option><option value="dynamic">dynamic</option></select></label>
            <label>Start <input id="aci-ap-ps" type="number" value="101" style="width:55px"></label>
            <label>End <input id="aci-ap-pe" type="number" value="120" style="width:55px"></label>
            <label>Encap <input id="aci-ap-enc" type="number" value="103" style="width:55px"></label>
            <label>Domain <input id="aci-ap-dom" type="text" value="PHYS-DOM-PROD" style="width:130px"></label>
            <label>Dom Type <select id="aci-ap-dtype"><option value="physical" selected>physical</option><option value="vmm">vmm</option></select></label>
            <label>AEP <input id="aci-ap-aep" type="text" value="AEP-PROD-SERVERS" style="width:140px"></label>
            <label>IPG <input id="aci-ap-ipg" type="text" value="IPG-VPC-SRV-LACP" style="width:140px"></label>
            <label>Port <input id="aci-ap-port" type="text" value="Node 111/112 Eth1/10" style="width:140px"></label>
            <label><input id="aci-ap-epgdom" type="checkbox" checked> EPG-&gt;Domain (fvRsDomAtt)</label>
            <label><input id="aci-ap-path" type="checkbox" checked> Static Binding (fvRsPathAtt)</label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = validateAccessPolicyChain({
            vlanPoolName: panel.querySelector('#aci-ap-pool').value,
            vlanPoolMode: panel.querySelector('#aci-ap-pmode').value,
            vlanPoolStart: Number(panel.querySelector('#aci-ap-ps').value),
            vlanPoolEnd: Number(panel.querySelector('#aci-ap-pe').value),
            encapVlan: Number(panel.querySelector('#aci-ap-enc').value),
            domainName: panel.querySelector('#aci-ap-dom').value,
            domainType: panel.querySelector('#aci-ap-dtype').value,
            aepName: panel.querySelector('#aci-ap-aep').value,
            ipgName: panel.querySelector('#aci-ap-ipg').value,
            portSelector: panel.querySelector('#aci-ap-port').value,
            epgLinkedToDomain: panel.querySelector('#aci-ap-epgdom').checked,
            staticBindingPresent: panel.querySelector('#aci-ap-path').checked
          });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Programmed:</strong> ${r.programmedOnLeaf} · <strong>Faults:</strong> ${safeEsc(r.faultCodes.join(', ') || 'None')}</p><p>${safeEsc(r.explanation)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 4) {
        panel.innerHTML = `<h3>${safeEsc(L.tab4)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <label>Tenant <input id="aci-tn-name" type="text" value="TEN-PRODUCTION" style="width:140px"></label>
            <label>VRF <input id="aci-tn-vrf" type="text" value="VRF-PROD" style="width:110px"></label>
            <label>Enforcement <select id="aci-tn-enf"><option value="enforced" selected>enforced</option><option value="unenforced">unenforced</option></select></label>
            <label>BD <input id="aci-tn-bd" type="text" value="BD-WEB-101" style="width:110px"></label>
            <label>Subnet <input id="aci-tn-sub" type="text" value="10.101.1.1/24" style="width:120px"></label>
            <label>Scope <select id="aci-tn-sc"><option value="public" selected>public</option><option value="private">private</option><option value="shared,public">shared,public</option></select></label>
            <label><input id="aci-tn-uni" type="checkbox" checked> Unicast Routing</label>
            <label><input id="aci-tn-ext" type="checkbox"> Requires L3Out External</label>
            <label><input id="aci-tn-dom" type="checkbox" checked> EPG-&gt;Domain</label>
            <label><input id="aci-tn-con" type="checkbox" checked> EPG Has Contract</label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const bdName = panel.querySelector('#aci-tn-bd').value;
          const vrfName = panel.querySelector('#aci-tn-vrf').value;
          const sub = panel.querySelector('#aci-tn-sub').value.trim();
          const r = designTenantModel({
            tenantName: panel.querySelector('#aci-tn-name').value,
            vrfName,
            enforcement: panel.querySelector('#aci-tn-enf').value,
            bds: [{
              name: bdName,
              vrf: vrfName,
              unicastRouting: panel.querySelector('#aci-tn-uni').checked,
              subnets: sub ? [{ cidr: sub, scope: panel.querySelector('#aci-tn-sc').value, externalReachabilityRequired: panel.querySelector('#aci-tn-ext').checked }] : []
            }],
            epgs: [{
              name: 'EPG-WEB',
              bd: bdName,
              domainAttached: panel.querySelector('#aci-tn-dom').checked,
              hasContractRelation: panel.querySelector('#aci-tn-con').checked
            }]
          });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Issues:</strong> ${r.issues ? r.issues.length : 1}</p><p><small>${safeEsc(r.objectCreationTrafficWarning || r.error)}</small></p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 5) {
        panel.innerHTML = `<h3>${safeEsc(L.tab5)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-con-ch">${ACI_POLICY_CHALLENGES.map((c) => `<option value="${c.id}">${safeEsc(c.id + ': ' + c.title)}</option>`).join('')}</select>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = simulateAciContract({ challengeId: panel.querySelector('#aci-con-ch').value });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Policy Permitted:</strong> ${r.policyPermitted}</p><p><small>${safeEsc(r.reachabilityNote)}</small></p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-con-ch').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 6) {
        panel.innerHTML = `<h3>${safeEsc(L.tab6)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-ep-sc">
              <option value="normal-local">normal-local</option>
              <option value="vmotion-move">vmotion-move (Bounce Entry)</option>
              <option value="silent-host">silent-host (Glean vs Flood)</option>
              <option value="aged-out">aged-out (Retention Timer)</option>
              <option value="out-of-subnet-ip">out-of-subnet-ip (limitIpLearnToSubnet)</option>
              <option value="rogue-ep-flap">rogue-ep-flap (F2958)</option>
              <option value="duplicate-ip">duplicate-ip (F2797)</option>
            </select>
            <label><input id="aci-ep-arp" type="checkbox"> ARP Flooding</label>
            <label><input id="aci-ep-lim" type="checkbox" checked> Limit IP Learn To Subnet</label>
            <label><input id="aci-ep-rog" type="checkbox" checked> Rogue EP Control</label>
            <label>Elapsed s <input id="aci-ep-el" type="number" value="120" style="width:60px"></label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = simulateEndpointLearning({
            scenario: panel.querySelector('#aci-ep-sc').value,
            arpFlooding: panel.querySelector('#aci-ep-arp').checked,
            limitIpLearnToSubnet: panel.querySelector('#aci-ep-lim').checked,
            rogueEpDetection: panel.querySelector('#aci-ep-rog').checked,
            elapsedSec: Number(panel.querySelector('#aci-ep-el').value)
          });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Outcome:</strong> ${safeEsc(r.trafficOutcome)} · <strong>COOP Entries:</strong> ${r.coopOracle.length}</p><p><small>${safeEsc(r.vendorCaveat)}</small></p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-ep-sc').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 7) {
        let stepIdx = 0;
        let predChoice = '';
        let currentScId = ACI_PACKET_WALKS[0].id;
        const drawWalk = () => {
          const allStageIds = [...new Set(ACI_PACKET_WALKS.flatMap((p) => p.stages.map((s) => s.stageId)).concat(['END_OF_WALK']))];
          panel.innerHTML = `<h3>${safeEsc(L.tab7)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="aci-wk-sc">${ACI_PACKET_WALKS.map((p) => `<option value="${p.id}" ${p.id === currentScId ? 'selected' : ''}>${safeEsc(p.title)}</option>`).join('')}</select>
              <button type="button" id="aci-wk-step">${safeEsc(L.nextStepBtn)}</button>
              <select id="aci-wk-pred"><option value="">-- Predict Next Stage --</option>${allStageIds.map((id) => `<option value="${id}" ${id === predChoice ? 'selected' : ''}>${safeEsc(id)}</option>`).join('')}</select>
              <button type="button" id="aci-wk-check">${safeEsc(L.checkPredBtn)}</button>
            </div>
            <div id="aci-out"></div>`;
          const renderWalkOut = () => {
            const r = walkAciPacket({ presetId: currentScId, currentStepIndex: stepIdx, predictedNextStage: predChoice });
            panel.querySelector('#aci-out').innerHTML = `<p><strong>Outcome:</strong> ${safeEsc(r.outcome)} · <strong>Bypasses Spine:</strong> ${r.bypassesSpine} · <strong>Step:</strong> ${r.currentStepIndex + 1}/${r.totalStages}</p>
              ${r.challengeResult ? `<p><strong>Challenge:</strong> ${safeEsc(r.challengeResult.feedback)}</p>` : ''}
              <ol>${r.stages.map((s, i) => `<li style="${i === r.currentStepIndex ? 'font-weight:700' : ''}">${safeEsc(s.stageId)} — ${safeEsc(s.stage)}: ${safeEsc(s.detail)}</li>`).join('')}</ol>
              ${jsonDetails(r)}`;
          };
          panel.querySelector('#aci-wk-sc').onchange = () => { currentScId = panel.querySelector('#aci-wk-sc').value; stepIdx = 0; predChoice = ''; drawWalk(); };
          panel.querySelector('#aci-wk-step').onclick = () => { stepIdx++; predChoice = ''; renderWalkOut(); };
          panel.querySelector('#aci-wk-check').onclick = () => { predChoice = panel.querySelector('#aci-wk-pred').value; renderWalkOut(); };
          renderWalkOut();
        };
        drawWalk();
      } else if (tab === 8) {
        panel.innerHTML = `<h3>${safeEsc(L.tab8)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-l3o-sc">${ACI_L3OUT_SCENARIOS.map((s) => `<option value="${s.id}">${safeEsc(s.title)}</option>`).join('')}</select>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = simulateL3Out({ scenarioId: panel.querySelector('#aci-l3o-sc').value });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>Adjacency:</strong> ${r.stages.routeAdjacencyUp} · <strong>ExtEPG pcTag:</strong> ${r.stages.pcTagAssigned} · <strong>Bidirectional:</strong> ${r.stages.bidirectionalReachable}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-l3o-sc').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 9) {
        panel.innerHTML = `<h3>${safeEsc(L.tab9)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-api-st">${Object.keys(APIC_API_STAGES).map((k) => `<option value="${k}">${safeEsc(k)}</option>`).join('')}</select>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = runApicApiWorkshop({ stage: panel.querySelector('#aci-api-st').value });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>${safeEsc(r.httpMethod)} ${safeEsc(r.endpoint)}</strong><br><small>${safeEsc(r.endpointClassification)}</small><br><code>${safeEsc(r.moqueryEquivalent)}</code></p><pre style="padding:8px;border-radius:6px;background:rgba(0,0,0,.22)">${safeEsc(r.pythonSnippet)}</pre>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-api-st').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 10) {
        panel.innerHTML = `<h3>${safeEsc(L.tab10)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-con-m">${ACI_CONSOLE_MISSIONS.map((m) => `<option value="${m.id}">${safeEsc(m.title)}</option>`).join('')}</select>
            <select id="aci-con-dev"><option value="APIC-ALPHA-01">APIC-ALPHA-01</option><option value="ALPHA-LEAF-101">ALPHA-LEAF-101</option><option value="ALPHA-LEAF-102">ALPHA-LEAF-102</option><option value="ALPHA-SPINE-101">ALPHA-SPINE-101</option><option value="ALPHA-BL-105">ALPHA-BL-105</option><option value="WAN-RTR-01">WAN-RTR-01</option></select>
            <label>Probes <input id="aci-con-pr" type="text" value="" placeholder="apic:moquery-f0467" style="width:170px"></label>
            <label><input id="aci-con-rev" type="checkbox"> Reveal Root Cause</label>
            <button type="button" id="aci-go">${safeEsc(L.execute)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = runAciConsole({
            missionId: panel.querySelector('#aci-con-m').value,
            device: panel.querySelector('#aci-con-dev').value,
            probesRun: panel.querySelector('#aci-con-pr').value,
            revealRootCause: panel.querySelector('#aci-con-rev').checked
          });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Device:</strong> ${safeEsc(r.device)} · <strong>Probe Score:</strong> ${r.probeScore}% · <strong>Root Cause:</strong> ${safeEsc(r.revealedRootCause)}</p><p>${safeEsc(r.symptom)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-con-m').onchange = run;
        panel.querySelector('#aci-con-dev').onchange = run;
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else if (tab === 11) {
        panel.innerHTML = `<h3>${safeEsc(L.tab11)}</h3>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <select id="aci-mig-type">${ACI_MIGRATION_TYPES.map((t) => `<option value="${t}">${safeEsc(t)}</option>`).join('')}</select>
            <label>Ticket <input id="aci-mig-tkt" type="text" value="" placeholder="CHG-2026-101" style="width:110px"></label>
            <label>Scope <input id="aci-mig-scp" type="text" value="" placeholder="TEN-PRODUCTION/VRF-PROD" style="width:150px"></label>
            <label>Rollback Plan <input id="aci-mig-rb" type="text" value="" placeholder="Restore configExportP snapshot" style="width:170px"></label>
            <label><input id="aci-mig-bak" type="checkbox"> Config Export Backup</label>
            <label><input id="aci-mig-pre" type="checkbox"> Prechecks Captured</label>
            <label><input id="aci-mig-cab" type="checkbox"> CAB Approved</label>
            <label><input id="aci-mig-rbt" type="checkbox"> Rollback Tested</label>
            <label><input id="aci-mig-con" type="checkbox" checked> Contracts Pre-Validated</label>
            <label><input id="aci-mig-ext" type="checkbox" checked> ExtEPG Coverage OK</label>
            <label><input id="aci-mig-vmm" type="checkbox" checked> VMM Matrix Checked</label>
            <button type="button" id="aci-go">${safeEsc(L.run)}</button>
          </div>
          <div id="aci-out"></div>`;
        const run = () => {
          const r = evaluateAciMigrationPlan({
            migrationType: panel.querySelector('#aci-mig-type').value,
            changeTicket: panel.querySelector('#aci-mig-tkt').value,
            targetScope: panel.querySelector('#aci-mig-scp').value,
            rollbackPlanText: panel.querySelector('#aci-mig-rb').value,
            configExportBackupTaken: panel.querySelector('#aci-mig-bak').checked,
            precheckBaselineCaptured: panel.querySelector('#aci-mig-pre').checked,
            cabApproved: panel.querySelector('#aci-mig-cab').checked,
            rollbackPlanTested: panel.querySelector('#aci-mig-rbt').checked,
            contractsPreValidated: panel.querySelector('#aci-mig-con').checked,
            extEpgCoverageVerified: panel.querySelector('#aci-mig-ext').checked,
            vcenterCompatChecked: panel.querySelector('#aci-mig-vmm').checked
          });
          panel.querySelector('#aci-out').innerHTML = `<p><strong>Verdict:</strong> ${safeEsc(r.verdict)} · <strong>GO Allowed:</strong> ${r.goAllowed} · <strong>Rollback Feasible:</strong> ${Boolean(r.rollbackFeasible)}</p>${jsonDetails(r)}`;
        };
        panel.querySelector('#aci-go').onclick = run;
        run();
      } else {
        let activeCase = ACI_INCIDENT_CASES[0];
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
          panel.innerHTML = `<h3>${safeEsc(L.tab12)}</h3>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px">
              <select id="aci-ic-sel">${ACI_INCIDENT_CASES.map((c) => `<option value="${c.id}" ${c.id === activeCase.id ? 'selected' : ''}>${safeEsc(c.title)}</option>`).join('')}</select>
              <select id="aci-ic-mode">
                <option value="CHALLENGE" ${activeMode === 'CHALLENGE' ? 'selected' : ''}>${safeEsc(L.modeChallenge)}</option>
                <option value="GUIDED" ${activeMode === 'GUIDED' ? 'selected' : ''}>${safeEsc(L.modeGuided)}</option>
                <option value="LEARN" ${activeMode === 'LEARN' ? 'selected' : ''}>${safeEsc(L.modeLearn)}</option>
                <option value="TIMED_INTERVIEW" ${activeMode === 'TIMED_INTERVIEW' ? 'selected' : ''}>${safeEsc(L.modeTimed)}</option>
              </select>
              ${activeMode === 'TIMED_INTERVIEW' ? `<select id="aci-ic-limit"><option value="180" ${selectedLimitSec === 180 ? 'selected' : ''}>3 ${safeEsc(L.minLbl)}</option><option value="300" ${selectedLimitSec === 300 ? 'selected' : ''}>5 ${safeEsc(L.minLbl)}</option><option value="600" ${selectedLimitSec === 600 ? 'selected' : ''}>10 ${safeEsc(L.minLbl)}</option></select>` : ''}
              ${activeMode === 'GUIDED' ? `<button type="button" id="aci-ic-hint">${safeEsc(L.hintBtn)}</button>` : ''}
              <button type="button" id="aci-ic-reset">${safeEsc(L.retryBtn)}</button>
              <span id="aci-ic-timer" style="align-self:center;font-weight:700"></span>
            </div>
            <p><strong>${safeEsc(activeCase.businessImpact)}</strong> <em>${safeEsc(activeCase.symptom)}</em></p>
            <div id="aci-ic-hint-box" style="margin-bottom:6px;font-size:0.88em"></div>
            <div id="aci-ic-form" style="display:grid;gap:8px;font-size:0.9em">
              <div><b>${safeEsc(L.timelineLbl)}:</b><br>${activeCase.timelines.map((t) => `<label><input type="radio" name="aci-tl" value="${t.id}"> ${safeEsc(t.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.evidenceLbl)}:</b><br>${activeCase.probes.map((p) => `<label><input type="checkbox" class="aci-ic-probe" value="${safeEsc(p.id)}"> ${safeEsc(p.label)}${activeMode === 'LEARN' ? ` <small>— ${safeEsc(p.evidence)}</small>` : ''}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.impactLbl)}:</b><br>${activeCase.impacts.map((i) => `<label><input type="radio" name="aci-imp" value="${i.id}"> ${safeEsc(i.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.escalationLbl)}:</b><br>${activeCase.escalations.map((e) => `<label><input type="radio" name="aci-esc" value="${e.id}"> ${safeEsc(e.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.recoveryLbl)}:</b><br>${activeCase.recoveries.map((r) => `<label><input type="radio" name="aci-rec" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.commLbl)}:</b><br>${activeCase.comms.map((c) => `<label><input type="radio" name="aci-com" value="${c.id}"> ${safeEsc(c.label)}</label><br>`).join('')}</div>
              <div><b>${safeEsc(L.rcaLbl)}:</b><br>${activeCase.rcas.map((r) => `<label><input type="radio" name="aci-rca" value="${r.id}"> ${safeEsc(r.label)}</label><br>`).join('')}</div>
            </div>
            <button type="button" id="aci-ic-submit" style="margin-top:8px">${safeEsc(L.submitBtn)}</button>
            <div id="aci-out" style="margin-top:8px"></div>`;

          const lockForm = () => {
            panel.querySelectorAll('#aci-ic-form input, #aci-ic-submit, #aci-ic-hint').forEach((el) => { el.disabled = true; });
          };
          const clock = interviewClock(selectedLimitSec);
          const submit = () => {
            if (submitted) return;
            submitted = true;
            stopTimer();
            lockForm();
            const evidenceUsed = [...panel.querySelectorAll('.aci-ic-probe:checked')].map((el) => el.value);
            const finalElapsed = activeMode === 'TIMED_INTERVIEW' ? clock().elapsed : 0;
            const r = scoreAciIncidentCommander({
              caseId: activeCase.id,
              mode: activeMode,
              hintsUsed,
              elapsedSec: finalElapsed,
              timeLimitSec: selectedLimitSec,
              timelineStep: panel.querySelector('input[name="aci-tl"]:checked')?.value,
              evidenceUsed,
              impactPriority: panel.querySelector('input[name="aci-imp"]:checked')?.value,
              escalation: panel.querySelector('input[name="aci-esc"]:checked')?.value,
              recoveryDecision: panel.querySelector('input[name="aci-rec"]:checked')?.value,
              execComm: panel.querySelector('input[name="aci-com"]:checked')?.value,
              postIncidentRca: panel.querySelector('input[name="aci-rca"]:checked')?.value
            });
            try {
              const rec = JSON.parse(localStorage.getItem('sne_academy_v1') || '{}');
              const hist = Array.isArray(rec.aciHistory) ? rec.aciHistory : [];
              if (!hist.some((h) => h.attemptKey === attemptKey)) {
                rec.aciHistory = [{ attemptKey, id: activeCase.id, mode: activeMode, score: r.totalScore, grade: r.grade, elapsedSec: finalElapsed, timeLimitSec: activeMode === 'TIMED_INTERVIEW' ? selectedLimitSec : null, timedOut: r.timedOut, ts: new Date().toISOString() }, ...hist].slice(0, 20);
                localStorage.setItem('sne_academy_v1', JSON.stringify(rec));
              }
            } catch { /* ignore storage errors */ }
            panel.querySelector('#aci-out').innerHTML = `<p><strong>${safeEsc(L.modeLbl)}:</strong> ${safeEsc(r.mode)} · <strong>${safeEsc(L.scoreLbl)}:</strong> ${r.totalScore}/100 · <strong>${safeEsc(L.gradeLbl)}:</strong> ${safeEsc(r.grade)}${r.timedOut ? ` · <b>${safeEsc(L.timedOut)}</b>` : ''}${r.zeroEvidence ? ` (${safeEsc(L.cappedLbl)})` : ''}</p><p><small>${safeEsc(L.lockedNote)}</small></p>${jsonDetails(r)}`;
          };

          if (activeMode === 'TIMED_INTERVIEW') {
            const tEl = panel.querySelector('#aci-ic-timer');
            const tick = () => {
              if (panel.isConnected === false) { stopTimer(); return; }
              const { remaining: rem, expired } = clock();
              if (tEl) tEl.textContent = `${L.remaining}: ${rem}s`;
              if (expired) submit();
            };
            activeTimer = setInterval(tick, 1000);
            tick();
          }
          if (panel.querySelector('#aci-ic-limit')) {
            panel.querySelector('#aci-ic-limit').onchange = () => { selectedLimitSec = Number(panel.querySelector('#aci-ic-limit').value) || 180; drawCase(); };
          }
          if (panel.querySelector('#aci-ic-hint')) {
            panel.querySelector('#aci-ic-hint').onclick = () => {
              if (submitted) return;
              hintsUsed++;
              panel.querySelector('#aci-ic-hint-box').innerHTML = `<em>${safeEsc(L.hintText)}</em>`;
            };
          }
          panel.querySelector('#aci-ic-sel').onchange = () => {
            activeCase = ACI_INCIDENT_CASES.find((c) => c.id === panel.querySelector('#aci-ic-sel').value) || ACI_INCIDENT_CASES[0];
            drawCase();
          };
          panel.querySelector('#aci-ic-mode').onchange = () => {
            activeMode = panel.querySelector('#aci-ic-mode').value;
            drawCase();
          };
          panel.querySelector('#aci-ic-reset').onclick = drawCase;
          panel.querySelector('#aci-ic-submit').onclick = submit;
        };
        drawCase();
      }
    };

    work.querySelectorAll('.aci-tab').forEach((btn) => {
      btn.onclick = () => drawTab(Number(btn.dataset.aciTab));
    });
    drawTab(1);
  }

  return {
    EDUCATIONAL_NOTE,
    UI_STRINGS,
    EUROFORGE_ACI_REF,
    APIC_MIT_OBJECTS,
    ACI_POLICY_CHALLENGES,
    ACI_PACKET_WALKS,
    ACI_L3OUT_SCENARIOS,
    APIC_API_STAGES,
    ACI_CONSOLE_MISSIONS,
    ACI_MIGRATION_TYPES,
    ACI_INCIDENT_CASES,
    designAciFabric,
    renderAciFabricSvg,
    exploreApicMit,
    validateAccessPolicyChain,
    designTenantModel,
    simulateAciContract,
    simulateEndpointLearning,
    walkAciPacket,
    simulateL3Out,
    runApicApiWorkshop,
    runAciConsole,
    evaluateAciMigrationPlan,
    interviewClock,
    scoreAciIncidentCommander,
    renderAciTools
  };
});
