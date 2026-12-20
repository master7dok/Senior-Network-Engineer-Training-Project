/**
 * Personalized Practical Learning Path (#/academy/practical-path).
 * Tailored for an experienced Senior Network Infrastructure Engineer supporting
 * ~50 enterprise sites (Cisco Catalyst, Cisco/Aruba wireless, industrial OT,
 * ISE, Catalyst Center, Python automation, enterprise migrations).
 * 100% offline UMD module (zero fetch calls, persists in localStorage.sne_academy_v1).
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const PATH_TRACKS = [
    { id: 'path-a', code: 'PATH A', label: { en: 'Available Today (Browser & Python)', uk: 'Доступно сьогодні (Браузер та Python)', pl: 'Dostępne dziś (Przeglądarka i Python)' }, env: 'Browser + Python 3.11+ stdlib (no Proxmox)' },
    { id: 'path-b', code: 'PATH B', label: { en: 'Local Virtualization (Linux / Docker / Containerlab)', uk: 'Локальна віртуалізація (Linux / Docker / Containerlab)', pl: 'Lokalna wirtualizacja (Linux / Docker / Containerlab)' }, env: 'WSL2 / Linux VM + Docker + Containerlab' },
    { id: 'path-c', code: 'PATH C', label: { en: 'Future Proxmox Lab (Licensed Emulators & VMs)', uk: 'Майбутній Proxmox Lab (Ліцензовані VM та емулятори)', pl: 'Przyszły Proxmox Lab (Licencjonowane VM i emulatory)' }, env: 'Proxmox VE + CML / EVE-NG / VM-Series / FortiGate-VM' }
  ];

  const SESSION_LENGTHS = [
    { id: '30m', label: '30 min' },
    { id: '60m', label: '60 min' },
    { id: '90m', label: '90 min' },
    { id: 'weekend', label: { en: 'Weekend deep practice', uk: 'Глибока практика (вихідні)', pl: 'Głęboka praktyka (weekend)' } }
  ];

  const PRACTICAL_WEEKS = [
    { week: 1, track: 'path-a', session: '60m', title: 'Campus Hardware, SVL, PoE & Failure Domains', objective: 'Audit StackWise/SVL redundancy, PoE derating, and optical link budgets.', lesson: '#/academy/cisco', task: 'Run PoE derating at 115V + execute labs/cisco-svl-redundancy-validator.', env: 'Browser + Python stdlib', evidence: 'SVL validator JSON report + PoE margin screenshot', followUp: 'How do you prevent dual-active split-brain on C9500-48Y4C SVL?' },
    { week: 2, track: 'path-a', session: '60m', title: 'Enterprise Routing Decisions (BGP/OSPF/LPM)', objective: 'Prove RFC 2328/3101 OSPF path selection and BGP 13-step tie-breakers.', lesson: '#/academy/routing', task: 'Solve BGP RIB-Failure + run labs/rt-bgp-bestpath-auditor.', env: 'Browser + Python stdlib', evidence: 'BGP bestpath audit output explaining Step 0–13', followUp: 'Why does RIB-Failure NOT automatically suppress BGP advertisement?' },
    { week: 3, track: 'path-a', session: '60m', title: 'Cisco ISE, 802.1X, IBNS 2.0 & RFC 9930 TEAP', objective: 'Trace EAP-TLS/TEAP authz, policy shadowing, and CoA failure paths.', lesson: '#/academy/nac', task: 'Reorder rules in Policy Simulator + pass 12-scenario Packet Flow Trainer.', env: 'Browser + Python stdlib', evidence: 'Zero shadowing report + labs/nac-migration-readiness output', followUp: 'What changed from historical RFC 7170 to RFC 9930 (Feb 2026)?' },
    { week: 4, track: 'path-a', session: '90m', title: 'Catalyst Center APIs, Pagination & SWIM Safety', objective: 'Implement safe REST pagination, exact serial reconciliation, and SWIM gates.', lesson: '#/academy/catalyst-center', task: 'Execute paginated fetch + reconcile synthetic NetBox drift + SWIM plan.', env: 'Browser + Python stdlib', evidence: 'Full-page JSON export + blocked-device SWIM table', followUp: 'Why must numeric compliance scores never override failed mandatory gates?' },
    { week: 5, track: 'path-a', session: '90m', title: 'Enterprise Wireless RF Physics & ETSI 6 GHz', objective: 'Separate RF causes from DHCP/DNS/MTU and enforce ETSI EN 303 687 limits.', lesson: '#/academy/wireless', task: 'Run Challenge Mode (evidence-backed) + C9800 tag VLAN checks + 20-gate planner.', env: 'Browser + Python stdlib', evidence: 'Reasoning score >=80 + HOLD_INVALID_EXEMPTION verification', followUp: 'Why does ETSI 5 GHz 160 MHz have zero non-DFS blocks?' },
    { week: 6, track: 'path-a', session: '90m', title: 'SD-Access LISP, VXLAN-GPO MTU & Border/Fusion', objective: 'Diagnose inter-VN Shared Services routing, asymmetry, and MTU blackholes.', lesson: '#/academy/sda', task: 'Walk all 10 Border/Fusion scenarios + run labs/sda-vxlan-mtu-auditor.', env: 'Browser + Python stdlib', evidence: 'MTU audit JSON + Border/Fusion diagnosis summary', followUp: 'Why does naming a VN SHARED_SERVICES never guarantee reachability?' },
    { week: 7, track: 'path-a', session: 'weekend', title: 'Multi-Vendor Triage Sprint (Firewall, Cloud, K8s)', objective: 'Execute 10 branching incidents across PAN-OS, FortiGate, AWS, and Cilium.', lesson: '#/academy/tshoot', task: 'Complete 10 scenarios in #/academy/tshoot using high-signal probes only.', env: 'Browser only', evidence: 'Saved simulator logs + MTTR summary in reflection notes', followUp: 'Walk through how you isolate whether slowness is Wi-Fi, FW, or MTU.' },
    { week: 8, track: 'path-a', session: '60m', title: 'NetOps Python Audits & Drift Reconciliation', objective: 'Run real stdlib drift, cert-expiry, and change-gate scripts from VS Code.', lesson: '#/academy/lab-center', task: 'Execute config-drift-gitops, cert-expiry-audit, and pre-post-validation locally.', env: 'VS Code + PowerShell + Python 3.11+', evidence: 'CLI exit codes 0/1/2 captured from synthetic fixtures', followUp: 'How do you enforce idempotency and rollback before pushing automation?' },
    { week: 9, track: 'path-b', session: '90m', title: 'Containerlab: BGP Route Leak & OSPF MTU Lab', objective: 'Reproduce real kernel routing behavior in isolated FRR containers.', lesson: '#/academy/lab-center', task: 'Deploy labs/bgp-leak/bgp-leak.clab.yml in WSL2/Linux and verify prefix-lists.', env: 'WSL2 / Linux + Docker + Containerlab', evidence: 'FRR vtysh show ip bgp outputs (isolate & revert)', followUp: 'What breaks when MTU mismatches on OSPF EXSTART?' },
    { week: 10, track: 'path-b', session: '60m', title: 'Linux Netns, Conntrack & PCAP Triage', objective: 'Practice iproute2 namespaces, PMTUD blackholes, and Wireshark display filters.', lesson: '#/academy/lab-center', task: 'Run labs/linux/link.sh in Linux VM + inspect labs/pcaps/ captures.', env: 'Linux VM + tshark/Wireshark', evidence: 'Annotated packet trace confirming DF-bit drop', followUp: 'Explain rp_filter loose vs strict mode in asymmetric multi-homed Linux hosts.' },
    { week: 11, track: 'path-c', session: 'weekend', title: 'Planned Proxmox Multi-Vendor HA Lab Blueprint', objective: 'Prepare isolated bridge topology, license checklist, and sizing verification.', lesson: '#/academy/lab-center', task: 'Review PROXMOX_INTEGRATION_ROADMAP.md & FUTURE_LAB_API_CONTRACT.md.', env: 'Future Proxmox VE (Planning Only)', evidence: 'Verified resource/license sheet before procuring hardware', followUp: 'Which competencies (RF, PoE, optics, ASIC TCAM) still require physical hardware?' },
    { week: 12, track: 'path-a', session: 'weekend', title: 'Principal Architecture Defense & Portfolio Pack', objective: 'Deliver a 50-site migration HLD/LLD + timed mock panel interview.', lesson: '#/academy/projects', task: 'Complete 1 SD-Access or Wireless capstone + 2 timed panels in English.', env: 'Browser + Notes', evidence: 'Completed rubric + sanitized STAR stories + rollback plan', followUp: 'When should an enterprise NOT deploy SD-Access across 50 sites?' }
  ];

  const SDWAN_8WEEK_TRACK = [
    { week: 101, track: 'path-a', session: '60m', title: 'SD-WAN Week 1: Control Plane, Manager/Controller/Validator & PKI', objective: 'Master 4-plane separation, modern vs Viptela terminology, and DTLS/TLS onboarding.', lesson: '#/academy/sdwan', task: 'Run Control Connection Simulator (Tab 2) + labs/sdwan-control-connections & labs/sdwan-cert-expiry.', env: 'Browser + Python stdlib', evidence: 'Control state matrix + cert expiry report', followUp: 'Why does Organization Name mismatch stop control connections before OMP?' },
    { week: 102, track: 'path-a', session: '60m', title: 'SD-WAN Week 2: VPN 0/512/Service, TLOC & BFD', objective: 'Design VPN isolation, public/private colors, restrict flags, and TLOC Extension.', lesson: '#/academy/sdwan', task: 'Run TLOC & BFD Simulator (Tab 4) + labs/sdwan-tloc-consistency & labs/sdwan-bfd-analyzer.', env: 'Browser + Python stdlib', evidence: 'Color pairing matrix + BFD timer calculation', followUp: 'When does carrier NAT break a private TLOC color?' },
    { week: 103, track: 'path-a', session: '90m', title: 'SD-WAN Week 3: Deep OMP Best-Path & Scaling', objective: 'Predict active/backup/ECMP OMP selection across all tie-breakers and route limits.', lesson: '#/academy/sdwan', task: 'Test OMP Best-Path Engine (Tab 3) + labs/sdwan-omp-reconciler.', env: 'Browser + Python stdlib', evidence: 'Tie-breaker proof for 5 multi-path prefixes', followUp: 'How do OMP preference and TLOC preference interact with AD 250/251?' },
    { week: 104, track: 'path-a', session: '60m', title: 'SD-WAN Week 4: Service-Side BGP/OSPF & Loop Prevention', objective: 'Prevent dual-edge DC redistribution loops with SOO, domain-id, and omp-tag.', lesson: '#/academy/sdwan', task: 'Execute labs/sdwan-loop-prevention + labs/sdwan-vpn-segmentation.', env: 'Browser + Python stdlib', evidence: 'Loop detection JSON report + VRF leak rules', followUp: 'Why can mutual OMP↔BGP redistribution on dual DC edges form a silent loop?' },
    { week: 105, track: 'path-a', session: '90m', title: 'SD-WAN Week 5: Configuration Groups & Centralized Policies', objective: 'Design UX 2.0 feature profiles, control/data policies, and detect rule shadowing.', lesson: '#/academy/sdwan', task: 'Run Centralized Policy Simulator (Tab 6) + labs/sdwan-policy-consistency & labs/sdwan-config-drift.', env: 'Browser + Python stdlib', evidence: 'Zero-shadowing policy table + drift diff', followUp: 'Where do Centralized Control vs Localized Data policies execute?' },
    { week: 106, track: 'path-a', session: '90m', title: 'SD-WAN Week 6: AAR Time-Series, QoS, IPsec MTU & AppQoE', objective: 'Tune brownout failover without oscillation and budget IPsec/NAT-T overhead.', lesson: '#/academy/sdwan', task: 'Run AAR (Tab 5) & QoS/MTU (Tab 7) + labs/sdwan-aar-selector, labs/sdwan-sla-monitor & labs/sdwan-qos-planner.', env: 'Browser + Python stdlib', evidence: 'Anti-oscillation multiplier calc + TCP MSS table', followUp: 'Why does BFD stay UP while Voice suffers brownout drops?' },
    { week: 107, track: 'path-a', session: 'weekend', title: 'SD-WAN Week 7: DIA, ZBFW, SIG/SSE, MRF & Cloud OnRamp', objective: 'Trace Branch→DIA/SIG/Cloud packet walks and evaluate Multi-Region Fabric.', lesson: '#/academy/sdwan', task: 'Walk all 5 Packet Flows (Tab 8) + complete 5 SD-WAN incidents in #/academy/tshoot.', env: 'Browser only', evidence: 'Annotated packet walk + simulator MTTR log', followUp: 'When should a 50-site enterprise choose MRF over flat full-mesh?' },
    { week: 108, track: 'path-a', session: 'weekend', title: 'SD-WAN Week 8: Fail-Safe 50-Site Migration & Interview Defense', objective: 'Execute evidence-gated wave planning, TCO math, and Senior Incident Challenge.', lesson: '#/academy/sdwan', task: 'Run Migration Planner (Tab 9) & Incident Challenge (Tab 10) + labs/sdwan-migration-readiness & labs/sdwan-wan-cost-optimizer.', env: 'Browser + Python stdlib', evidence: 'HOLD/GO gate proof + >=85 challenge score + TCO sheet', followUp: 'Defend your MPLS-to-SD-WAN rollback plan for a 24x7 manufacturing plant.' }
  ];

  const UI_STRINGS = {
    en: {
      heading: 'Personalized 12-Week Practical Learning Path (50-Site Senior Track)',
      disclaimer: 'Honesty rule: completing theory or browser simulations does NOT constitute live hardware/production experience. Use PATH A today; PATH B/C require local virtualization or future licensed infrastructure.',
      allPaths: 'All Paths', allSessions: 'All Durations', objective: 'Objective', task: 'Practical Task', env: 'Environment',
      evidence: 'Expected Evidence', followUp: 'Interview Follow-up', done: 'Completed', notesPh: 'Reflection notes (saved offline)...', openBtn: 'Open Resource →'
    },
    uk: {
      heading: 'Персоналізований 12-тижневий практичний маршрут (50-сайт Senior Track)',
      disclaimer: 'Правило чесності: проходження теорії або браузерних симуляцій НЕ дорівнює досвіду на живому обладнанні. Використовуйте PATH A сьогодні; PATH B/C потребують локальної віртуалізації або майбутнього ліцензованого стенду.',
      allPaths: 'Усі шляхи', allSessions: 'Усі тривалості', objective: 'Ціль', task: 'Практичне завдання', env: 'Середовище',
      evidence: 'Очікувані докази', followUp: 'Питання на співбесіді', done: 'Виконано', notesPh: 'Рефлексія та нотатки (зберігаються офлайн)...', openBtn: 'Відкрити ресурс →'
    },
    pl: {
      heading: 'Spersonalizowana 12-tygodniowa ścieżka praktyczna (50-site Senior Track)',
      disclaimer: 'Zasada uczciwości: ukończenie teorii lub symulacji w przeglądarce NIE oznacza doświadczenia na żywym sprzęcie. Korzystaj z PATH A dziś; PATH B/C wymagają lokalnej wirtualizacji lub przyszłej infrastruktury z licencjami.',
      allPaths: 'Wszystkie ścieżki', allSessions: 'Wszystkie czasy', objective: 'Cel', task: 'Zadanie praktyczne', env: 'Środowisko',
      evidence: 'Oczekiwane dowody', followUp: 'Pytanie rekrutacyjne', done: 'Ukończone', notesPh: 'Notatki z refleksji (zapisywane offline)...', openBtn: 'Otwórz zasób →'
    }
  };

  function pick(v, lang) {
    return (v && typeof v === 'object') ? (v[lang] || v.en || '') : String(v ?? '');
  }

  function renderPracticalPath(work, state, esc) {
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const t = UI_STRINGS[lang];
    const STORE_KEY = 'sne_academy_v1';
    let records = {};
    try { records = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { records = {}; }
    const ppState = (records.practicalPath && typeof records.practicalPath === 'object') ? records.practicalPath : { done: [], notes: {} };
    const savePp = () => {
      records.practicalPath = ppState;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(records)); } catch { /* ignore */ }
    };

    work.innerHTML = `<div id="practical-path-root" style="display:grid;gap:12px">
      <article>
        <h2>${safeEsc(t.heading)}</h2>
        <p><small>${safeEsc(t.disclaimer)}</small></p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">
          <select id="pp-program"><option value="core12">12-Week Senior Track</option><option value="sdwan8">8-Week Catalyst SD-WAN Track</option></select>
          <select id="pp-track"><option value="ALL">${safeEsc(t.allPaths)}</option>${PATH_TRACKS.map((p) => `<option value="${p.id}">${p.code}: ${safeEsc(pick(p.label, lang))}</option>`).join('')}</select>
          <select id="pp-session"><option value="ALL">${safeEsc(t.allSessions)}</option>${SESSION_LENGTHS.map((s) => `<option value="${s.id}">${safeEsc(pick(s.label, lang))}</option>`).join('')}</select>
          <span id="pp-progress" role="status" style="align-self:center;font-weight:700"></span>
        </div>
      </article>
      <div id="pp-list" style="display:grid;gap:10px"></div>
    </div>`;

    const draw = () => {
      const prog = work.querySelector('#pp-program')?.value || 'core12';
      const activeList = prog === 'sdwan8' ? SDWAN_8WEEK_TRACK : PRACTICAL_WEEKS;
      const tr = work.querySelector('#pp-track').value;
      const se = work.querySelector('#pp-session').value;
      const doneSet = new Set(ppState.done || []);
      const rows = activeList.filter((w) => (tr === 'ALL' || w.track === tr) && (se === 'ALL' || w.session === se));
      const doneInActive = activeList.filter((w) => doneSet.has(w.week)).length;
      work.querySelector('#pp-progress').textContent = `${doneInActive} / ${activeList.length} ${t.done}`;
      work.querySelector('#pp-list').innerHTML = rows.map((w) => {
        const pt = PATH_TRACKS.find((x) => x.id === w.track);
        const sLbl = pick(SESSION_LENGTHS.find((x) => x.id === w.session)?.label, lang);
        const wLabel = w.week > 100 ? `Week ${w.week - 100}` : `Week ${w.week}`;
        return `<article style="border:1px solid #334155;border-radius:8px;padding:12px;display:grid;gap:6px">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px">
            <strong>${wLabel}: ${safeEsc(w.title)}</strong>
            <small><b>${safeEsc(pt.code)}</b> · ${safeEsc(sLbl)}</small>
          </div>
          <small><b>${safeEsc(t.objective)}:</b> ${safeEsc(w.objective)}</small>
          <small><b>${safeEsc(t.task)}:</b> ${safeEsc(w.task)}</small>
          <small><b>${safeEsc(t.env)}:</b> ${safeEsc(w.env)} · <b>${safeEsc(t.evidence)}:</b> ${safeEsc(w.evidence)}</small>
          <small><b>${safeEsc(t.followUp)}:</b> ${safeEsc(w.followUp)}</small>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
            <a class="btn" href="${safeEsc(w.lesson)}">${safeEsc(t.openBtn)}</a>
            <label><input type="checkbox" class="pp-done-chk" data-w="${w.week}" ${doneSet.has(w.week) ? 'checked' : ''} />${safeEsc(t.done)}</label>
          </div>
          <textarea class="pp-note" data-w="${w.week}" rows="2" placeholder="${safeEsc(t.notesPh)}">${safeEsc((ppState.notes || {})[w.week] || '')}</textarea>
        </article>`;
      }).join('');

      work.querySelectorAll('.pp-done-chk').forEach((chk) => {
        chk.onchange = () => {
          const s = new Set(ppState.done || []);
          const num = Number(chk.dataset.w);
          if (chk.checked) s.add(num); else s.delete(num);
          ppState.done = [...s];
          savePp();
          work.querySelector('#pp-progress').textContent = `${activeList.filter((w) => s.has(w.week)).length} / ${activeList.length} ${t.done}`;
        };
      });
      work.querySelectorAll('.pp-note').forEach((ta) => {
        ta.oninput = () => {
          ppState.notes = ppState.notes || {};
          ppState.notes[ta.dataset.w] = ta.value;
          savePp();
        };
      });
    };

    if (work.querySelector('#pp-program')) work.querySelector('#pp-program').onchange = draw;
    work.querySelector('#pp-track').onchange = draw;
    work.querySelector('#pp-session').onchange = draw;
    draw();
  }

  const exported = { PATH_TRACKS, SESSION_LENGTHS, PRACTICAL_WEEKS, SDWAN_8WEEK_TRACK, UI_STRINGS, renderPracticalPath };
  if (typeof module === 'object' && module.exports) module.exports = exported;
  if (root && typeof root === 'object') {
    root.PRACTICAL_PATH = exported;
    root.renderPracticalPath = renderPracticalPath;
  }
})(typeof window !== 'undefined' ? window : globalThis);
