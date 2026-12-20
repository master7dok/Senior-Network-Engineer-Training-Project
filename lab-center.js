/**
 * Lab Center 2.0 & Future Proxmox Integration Registry (#/academy/lab-center).
 * 100% offline UMD module (zero fetch calls, zero backend, zero live Proxmox connection).
 * Loads auto-generated data/lab-registry.js.
 *
 * Anti-Fake-UI Policy: ZERO fake "Launch Lab" buttons. No local script auto-execution.
 */
(function (root) {
  'use strict';

  const DEFAULT_ESC = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const LAB_TYPES = [
    'THEORY', 'GUIDED_EXERCISE', 'BROWSER_SIMULATION', 'OFFLINE_PYTHON',
    'LOCAL_LINUX', 'CONTAINERLAB', 'CISCO_CML', 'EVE_NG',
    'VIRTUAL_APPLIANCE', 'PHYSICAL_HARDWARE_REQUIRED', 'DOCUMENTATION_ONLY'
  ];

  const LAB_STATUSES = [
    'AVAILABLE NOW', 'LOCAL SETUP REQUIRED', 'EMULATOR REQUIRED',
    'LICENSE REQUIRED', 'HARDWARE REQUIRED', 'PLANNED', 'VERIFICATION REQUIRED'
  ];

  const CAPABILITY_FILTERS = [
    { key: 'availableNow', label: { en: 'Available immediately', uk: 'Доступно зараз', pl: 'Dostępne od razu' }, test: (l) => l.status === 'AVAILABLE NOW' },
    { key: 'browserOnly', label: { en: 'Browser only', uk: 'Лише браузер', pl: 'Tylko przeglądarka' }, test: (l) => l.runtime === 'Browser JS' },
    { key: 'windowsCompat', label: { en: 'Windows compatible', uk: 'Сумісно з Windows', pl: 'Kompatybilne z Windows' }, test: (l) => l.windowsCompatible === true },
    { key: 'pythonReq', label: { en: 'Python required', uk: 'Потрібен Python', pl: 'Wymagany Python' }, test: (l) => l.pythonRequired === true },
    { key: 'linuxReq', label: { en: 'Linux required', uk: 'Потрібен Linux', pl: 'Wymagany Linux' }, test: (l) => l.linuxRequired === true },
    { key: 'dockerReq', label: { en: 'Docker required', uk: 'Потрібен Docker', pl: 'Wymagany Docker' }, test: (l) => l.dockerRequired === true },
    { key: 'cmlReq', label: { en: 'CML required', uk: 'Потрібен CML', pl: 'Wymagany CML' }, test: (l) => l.labType === 'CISCO_CML' },
    { key: 'evengReq', label: { en: 'EVE-NG required', uk: 'Потрібен EVE-NG', pl: 'Wymagany EVE-NG' }, test: (l) => l.labType === 'EVE_NG' },
    { key: 'vaReq', label: { en: 'Virtual appliance', uk: 'Віртуальний аплаєнс', pl: 'Wirtualny appliance' }, test: (l) => l.labType === 'VIRTUAL_APPLIANCE' },
    { key: 'licenseReq', label: { en: 'License required', uk: 'Потрібна ліцензія', pl: 'Wymagana licencja' }, test: (l) => l.status === 'LICENSE REQUIRED' || /license/i.test(l.licenseRequirement || '') && !/none/i.test(l.licenseRequirement || '') },
    { key: 'hwReq', label: { en: 'Physical hardware', uk: 'Фізичне обладнання', pl: 'Fizyczny sprzęt' }, test: (l) => l.labType === 'PHYSICAL_HARDWARE_REQUIRED' },
    { key: 'noInstall', label: { en: 'No additional install', uk: 'Без встановлення', pl: 'Bez instalacji' }, test: (l) => l.noAdditionalInstall === true },
    { key: 'unverified', label: { en: 'Not yet verified', uk: 'Ще не перевірено', pl: 'Jeszcze niezweryfikowane' }, test: (l) => l.verified !== true }
  ];

  function getRegistry() {
    if (root && Array.isArray(root.LAB_REGISTRY_DATA) && root.LAB_REGISTRY_DATA.length > 0) {
      return root.LAB_REGISTRY_DATA;
    }
    if (typeof require === 'function') {
      try { return require('./data/lab-registry.js'); } catch { return []; }
    }
    return [];
  }

  const LAB_REGISTRY = getRegistry();

  function filterLabs(filters = {}, customList) {
    const list = Array.isArray(customList) ? customList : getRegistry();
    const q = String(filters.query || '').trim().toLowerCase();
    const caps = Array.isArray(filters.capabilities) ? filters.capabilities : [];
    const doneSet = filters.completedIds instanceof Set ? filters.completedIds : null;
    const favSet = filters.favoriteIds instanceof Set ? filters.favoriteIds : null;

    return list.filter((lab) => {
      if (filters.vendor && filters.vendor !== 'ALL' && lab.vendor !== filters.vendor) return false;
      const tech = lab.technology || lab.domain || '';
      if (filters.domain && filters.domain !== 'ALL' && tech !== filters.domain) return false;
      if (filters.technology && filters.technology !== 'ALL' && tech !== filters.technology) return false;
      if (filters.labType && filters.labType !== 'ALL' && lab.labType !== filters.labType) return false;
      if (filters.status && filters.status !== 'ALL' && lab.status !== filters.status) return false;
      if (filters.difficulty && filters.difficulty !== 'ALL' && lab.difficulty !== filters.difficulty) return false;
      if (filters.maxMinutes && Number.isFinite(Number(filters.maxMinutes)) && lab.estimatedMinutes > Number(filters.maxMinutes)) return false;
      if (filters.completion === 'COMPLETED' && (!doneSet || !doneSet.has(lab.id))) return false;
      if (filters.completion === 'OPEN' && doneSet && doneSet.has(lab.id)) return false;
      if (filters.onlyFavorites && (!favSet || !favSet.has(lab.id))) return false;
      for (const ck of caps) {
        const def = CAPABILITY_FILTERS.find((c) => c.key === ck);
        if (def && !def.test(lab)) return false;
      }
      if (q) {
        const hay = `${lab.id} ${lab.title} ${lab.vendor} ${tech} ${lab.labType} ${lab.status} ${lab.sourcePath || ''} ${(lab.artifacts || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function summarizeRegistry(customList) {
    const list = Array.isArray(customList) ? customList : getRegistry();
    const byStatus = {};
    const byType = {};
    for (const s of LAB_STATUSES) byStatus[s] = 0;
    for (const t of LAB_TYPES) byType[t] = 0;
    for (const lab of list) {
      byStatus[lab.status] = (byStatus[lab.status] || 0) + 1;
      byType[lab.labType] = (byType[lab.labType] || 0) + 1;
    }
    return {
      total: list.length,
      availableNow: byStatus['AVAILABLE NOW'],
      pythonLabs: byType['OFFLINE_PYTHON'],
      browserSims: byType['BROWSER_SIMULATION'],
      byStatus,
      byType
    };
  }

  const UI_STRINGS = {
    en: {
      heading: 'Lab Center 2.0 & Future Proxmox Readiness',
      disclaimer: 'Architecture preparation ONLY. No live Proxmox VE server, emulator API, or network device is connected. Future VM/emulator entries are labeled honestly — ZERO fake execution buttons.',
      searchPh: 'Search labs, paths, types, artifacts...',
      all: 'All', vendor: 'Vendor', tech: 'Technology', type: 'Lab Type', status: 'Status', difficulty: 'Difficulty',
      completion: 'Progress', completedOnly: 'Completed only', openOnly: 'Not completed', favOnly: 'Favorites only',
      continueBtn: 'Continue Last Lab', recentLabel: 'Recently opened', countLabel: 'Matching labs',
      setupTitle: 'VIEW SETUP INSTRUCTIONS / PowerShell & Linux Commands',
      expectedLabel: 'Expected evidence', verifyLabel: 'Verification', resetLabel: 'Reset',
      notConnected: 'Not Connected (Future Integration)', markDone: 'Completed', favLabel: 'Favorite',
      notesPh: 'Personal lab notes (saved offline in browser)...'
    },
    uk: {
      heading: 'Центр лабораторій 2.0 та готовність до Proxmox',
      disclaimer: 'Лише підготовка архітектури. Жодний живий сервер Proxmox VE, емулятор або мережевий пристрій не підключено. Майбутні VM/емулятори чесно позначено — фейкові кнопки запуску відсутні.',
      searchPh: 'Пошук лабораторій, шляхів, типів...',
      all: 'Усі', vendor: 'Вендор', tech: 'Технологія', type: 'Тип лабораторії', status: 'Статус', difficulty: 'Складність',
      completion: 'Прогрес', completedOnly: 'Лише виконані', openOnly: 'Невиконані', favOnly: 'Лише обрані',
      continueBtn: 'Продовжити останню лабораторію', recentLabel: 'Нещодавно відкриті', countLabel: 'Знайдено лабораторій',
      setupTitle: 'ІНСТРУКЦІЇ НАЛАШТУВАННЯ / PowerShell та Linux команди',
      expectedLabel: 'Очікувані докази', verifyLabel: 'Верифікація', resetLabel: 'Скидання',
      notConnected: 'Не підключено (майбутня інтеграція)', markDone: 'Виконано', favLabel: 'Обране',
      notesPh: 'Особисті нотатки по лабораторії (зберігаються офлайн)...'
    },
    pl: {
      heading: 'Centrum laboratoriów 2.0 i gotowość na Proxmox',
      disclaimer: 'Tylko przygotowanie architektury. Brak połączenia z serwerem Proxmox VE, API emulatora lub urządzeniami sieciowymi. Przyszłe VM/emulatory są oznaczone uczciwie — brak fałszywych przycisków uruchomienia.',
      searchPh: 'Szukaj laboratoriów, ścieżek, typów...',
      all: 'Wszystkie', vendor: 'Vendor', tech: 'Technologia', type: 'Typ laboratorium', status: 'Status', difficulty: 'Poziom',
      completion: 'Postęp', completedOnly: 'Tylko ukończone', openOnly: 'Nieukończone', favOnly: 'Tylko ulubione',
      continueBtn: 'Kontynuuj ostatnie laboratorium', recentLabel: 'Ostatnio otwierane', countLabel: 'Pasujące laboratoria',
      setupTitle: 'INSTRUKCJE KONFIGURACJI / Komendy PowerShell i Linux',
      expectedLabel: 'Oczekiwane dowody', verifyLabel: 'Weryfikacja', resetLabel: 'Reset',
      notConnected: 'Brak połączenia (przyszła integracja)', markDone: 'Ukończone', favLabel: 'Ulubione',
      notesPh: 'Osobiste notatki (zapisywane offline w przeglądarce)...'
    }
  };

  function statusClass(status) {
    if (status === 'AVAILABLE NOW') return 'lc-ok';
    if (status === 'LOCAL SETUP REQUIRED' || status === 'PLANNED') return 'lc-warn';
    return 'lc-muted';
  }

  function injectStyles() {
    if (typeof document === 'undefined' || document.getElementById('lab-center-css')) return;
    const s = document.createElement('style');
    s.id = 'lab-center-css';
    s.textContent = `
      .lc-root { display: grid; gap: 12px; }
      .lc-filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
      .lc-filters select, .lc-filters input { width: 100%; box-sizing: border-box; padding: 6px 8px; }
      .lc-caps { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; font-size: 0.8rem; }
      .lc-caps label { display: inline-flex; align-items: center; gap: 4px; border: 1px solid #334155; padding: 3px 7px; border-radius: 4px; cursor: pointer; }
      .lc-kpis { display: flex; flex-wrap: wrap; gap: 8px; }
      .lc-kpi { border: 1px solid #334155; border-radius: 6px; padding: 6px 10px; font-size: 0.85rem; background: rgba(15,23,42,.35); }
      .lc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 10px; }
      .lc-card { border: 1px solid #334155; border-radius: 8px; padding: 12px; display: grid; gap: 6px; background: rgba(15,23,42,.25); }
      .lc-badge { display: inline-block; padding: 2px 7px; border-radius: 4px; font-size: 0.72rem; font-weight: 700; }
      .lc-ok { background: #14532d; color: #f0fdf4; }
      .lc-warn { background: #78350f; color: #fef3c7; }
      .lc-muted { background: #334155; color: #e2e8f0; }
      .lc-actions { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
      .lc-pre { white-space: pre-wrap; overflow-wrap: anywhere; font-size: 0.78rem; padding: 8px; border-radius: 4px; background: rgba(2,6,23,.6); }
    `;
    document.head.appendChild(s);
  }

  function renderLabCenter(work, state, esc) {
    injectStyles();
    const safeEsc = typeof esc === 'function' ? esc : DEFAULT_ESC;
    const lang = ['en', 'uk', 'pl'].includes(state?.lang) ? state.lang : 'en';
    const t = UI_STRINGS[lang];
    const registry = getRegistry();
    const sum = summarizeRegistry(registry);

    const STORE_KEY = 'sne_academy_v1';
    let records = {};
    try { records = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch { records = {}; }
    const lcState = (records.labCenter && typeof records.labCenter === 'object') ? records.labCenter : { completed: [], favorites: [], recent: [], notes: {}, lastLab: null };
    const saveLc = () => {
      records.labCenter = lcState;
      try { localStorage.setItem(STORE_KEY, JSON.stringify(records)); } catch { /* ignore quota */ }
    };

    const vendors = [...new Set(registry.map((l) => l.vendor))].sort();
    const techs = [...new Set(registry.map((l) => l.technology || l.domain || ''))].filter(Boolean).sort();
    const diffs = [...new Set(registry.map((l) => l.difficulty))];

    work.innerHTML = `<div class="lc-root" id="lab-center-root">
      <article>
        <h2>${safeEsc(t.heading)}</h2>
        <p><small>${safeEsc(t.disclaimer)}</small></p>
        <div class="lc-kpis">
          <span class="lc-kpi"><b>${sum.total}</b> total labs</span>
          <span class="lc-kpi"><b>${sum.availableNow}</b> AVAILABLE NOW</span>
          <span class="lc-kpi"><b>${sum.browserSims}</b> BROWSER SIMS</span>
          <span class="lc-kpi"><b>${sum.pythonLabs}</b> PYTHON STDLIB</span>
          <span class="lc-kpi"><b>${sum.byStatus['LOCAL SETUP REQUIRED']}</b> LOCAL SETUP</span>
          <span class="lc-kpi"><b>${sum.total - sum.availableNow - sum.byStatus['LOCAL SETUP REQUIRED']}</b> FUTURE / GATED</span>
        </div>
        <div id="lc-continue-bar" style="margin-top:8px"></div>
      </article>
      <article>
        <div class="lc-filters">
          <input id="lc-q" type="search" placeholder="${safeEsc(t.searchPh)}" />
          <select id="lc-vendor" aria-label="${safeEsc(t.vendor)}"><option value="ALL">${safeEsc(t.vendor)}: ${safeEsc(t.all)}</option>${vendors.map((v) => `<option value="${v}">${v}</option>`).join('')}</select>
          <select id="lc-tech" aria-label="${safeEsc(t.tech)}"><option value="ALL">${safeEsc(t.tech)}: ${safeEsc(t.all)}</option>${techs.map((d) => `<option value="${d}">${d}</option>`).join('')}</select>
          <select id="lc-type" aria-label="${safeEsc(t.type)}"><option value="ALL">${safeEsc(t.type)}: ${safeEsc(t.all)}</option>${LAB_TYPES.map((tp) => `<option value="${tp}">${tp}</option>`).join('')}</select>
          <select id="lc-status" aria-label="${safeEsc(t.status)}"><option value="ALL">${safeEsc(t.status)}: ${safeEsc(t.all)}</option>${LAB_STATUSES.map((st) => `<option value="${st}">${st}</option>`).join('')}</select>
          <select id="lc-diff" aria-label="${safeEsc(t.difficulty)}"><option value="ALL">${safeEsc(t.difficulty)}: ${safeEsc(t.all)}</option>${diffs.map((df) => `<option value="${df}">${df}</option>`).join('')}</select>
          <select id="lc-comp" aria-label="${safeEsc(t.completion)}"><option value="ALL">${safeEsc(t.completion)}: ${safeEsc(t.all)}</option><option value="COMPLETED">${safeEsc(t.completedOnly)}</option><option value="OPEN">${safeEsc(t.openOnly)}</option></select>
        </div>
        <div class="lc-caps">
          <label><input type="checkbox" id="lc-favonly" />★ ${safeEsc(t.favOnly)}</label>
          ${CAPABILITY_FILTERS.map((cf) => `<label><input type="checkbox" class="lc-cap-chk" value="${cf.key}" />${safeEsc(cf.label[lang] || cf.label.en)}</label>`).join('')}
        </div>
        <p id="lc-count" role="status"></p>
      </article>
      <div class="lc-grid" id="lc-list"></div>
    </div>`;

    const drawContinue = () => {
      const bar = work.querySelector('#lc-continue-bar');
      const last = lcState.lastLab ? registry.find((l) => l.id === lcState.lastLab) : null;
      bar.innerHTML = last
        ? `<small><b>${safeEsc(t.recentLabel)}:</b> ${safeEsc(last.title)}${last.route ? ` · <a href="${safeEsc(last.route)}">${safeEsc(t.continueBtn)} →</a>` : ''}</small>`
        : '';
    };

    const draw = () => {
      const caps = [...work.querySelectorAll('.lc-cap-chk:checked')].map((el) => el.value);
      const doneSet = new Set(lcState.completed || []);
      const favSet = new Set(lcState.favorites || []);
      const items = filterLabs({
        query: work.querySelector('#lc-q').value,
        vendor: work.querySelector('#lc-vendor').value,
        technology: work.querySelector('#lc-tech').value,
        labType: work.querySelector('#lc-type').value,
        status: work.querySelector('#lc-status').value,
        difficulty: work.querySelector('#lc-diff').value,
        completion: work.querySelector('#lc-comp').value,
        onlyFavorites: work.querySelector('#lc-favonly').checked,
        capabilities: caps,
        completedIds: doneSet,
        favoriteIds: favSet
      }, registry);

      work.querySelector('#lc-count').textContent = `${t.countLabel}: ${items.length} / ${registry.length}`;
      work.querySelector('#lc-list').innerHTML = items.map((l) => {
        const isDone = doneSet.has(l.id);
        const isFav = favSet.has(l.id);
        const pyFirst = (l.artifacts || []).find((a) => a.endsWith('.py') && !a.includes('/test_'));
        const actionHtml = l.route && l.status === 'AVAILABLE NOW'
          ? `<a class="btn lc-open-link" data-id="${safeEsc(l.id)}" href="${safeEsc(l.route)}">${safeEsc(l.actionKind || 'OPEN SIMULATOR')}</a>`
          : `<span class="lc-badge lc-muted">${safeEsc(t.notConnected)}</span>`;
        const dlHtml = pyFirst
          ? `<a class="btn" href="${safeEsc(pyFirst)}" download>DOWNLOAD LAB FILES</a>`
          : '';
        return `<article class="lc-card" data-lab-id="${safeEsc(l.id)}">
          <div><span class="lc-badge ${statusClass(l.status)}">${safeEsc(l.status)}</span> <span class="lc-badge lc-muted">${safeEsc(l.labType)}</span></div>
          <strong>${safeEsc(l.title)}</strong>
          <small>${safeEsc(l.vendor)} · ${safeEsc(l.technology || '')} · ${safeEsc(l.difficulty)} · ~${l.estimatedMinutes} min · <code>${safeEsc(l.sourcePath || '')}</code></small>
          <div class="lc-actions">
            ${actionHtml}
            ${dlHtml}
            ${l.labType === 'DOCUMENTATION_ONLY' && l.id.startsWith('sdwan-topo-')
              ? l.artifacts.map(a => `<a class="btn" href="${safeEsc(a)}" download>${safeEsc(a.split('/').pop())}</a>`).join(' ')
              : ''}
            <label><input type="checkbox" class="lc-done-chk" data-id="${safeEsc(l.id)}" ${isDone ? 'checked' : ''} />${safeEsc(t.markDone)}</label>
            <label><input type="checkbox" class="lc-fav-chk" data-id="${safeEsc(l.id)}" ${isFav ? 'checked' : ''} />★ ${safeEsc(t.favLabel)}</label>
          </div>
          <details>
            <summary>${safeEsc(t.setupTitle)}</summary>
            <p><small>${safeEsc(l.setupInstructions || '')}</small></p>
            <pre class="lc-pre"><code>${safeEsc(l.executionInstructions || '')}</code></pre>
            <p><small><b>${safeEsc(t.expectedLabel)}:</b> ${safeEsc(l.expectedEvidence || '')}</small></p>
            <p><small><b>${safeEsc(t.verifyLabel)}:</b> <code>${safeEsc(l.verificationMethod || '')}</code> · <b>${safeEsc(t.resetLabel)}:</b> ${safeEsc(l.resetProcedure || '')}</small></p>
            <textarea class="lc-note-box" data-id="${safeEsc(l.id)}" rows="2" placeholder="${safeEsc(t.notesPh)}">${safeEsc((lcState.notes || {})[l.id] || '')}</textarea>
          </details>
        </article>`;
      }).join('');

      work.querySelectorAll('.lc-done-chk').forEach((chk) => {
        chk.onchange = () => {
          const s = new Set(lcState.completed || []);
          if (chk.checked) s.add(chk.dataset.id); else s.delete(chk.dataset.id);
          lcState.completed = [...s];
          saveLc();
        };
      });
      work.querySelectorAll('.lc-fav-chk').forEach((chk) => {
        chk.onchange = () => {
          const s = new Set(lcState.favorites || []);
          if (chk.checked) s.add(chk.dataset.id); else s.delete(chk.dataset.id);
          lcState.favorites = [...s];
          saveLc();
        };
      });
      work.querySelectorAll('.lc-open-link').forEach((a) => {
        a.onclick = () => {
          lcState.lastLab = a.dataset.id;
          lcState.recent = [a.dataset.id, ...(lcState.recent || []).filter((x) => x !== a.dataset.id)].slice(0, 10);
          saveLc();
          drawContinue();
        };
      });
      work.querySelectorAll('.lc-note-box').forEach((ta) => {
        ta.oninput = () => {
          lcState.notes = lcState.notes || {};
          lcState.notes[ta.dataset.id] = ta.value;
          saveLc();
        };
      });
    };

    ['#lc-q', '#lc-vendor', '#lc-tech', '#lc-type', '#lc-status', '#lc-diff', '#lc-comp', '#lc-favonly'].forEach((sel) => {
      const el = work.querySelector(sel);
      el.oninput = draw;
      el.onchange = draw;
    });
    work.querySelectorAll('.lc-cap-chk').forEach((chk) => { chk.onchange = draw; });
    drawContinue();
    draw();
  }

  const exported = {
    LAB_TYPES,
    LAB_STATUSES,
    CAPABILITY_FILTERS,
    LAB_REGISTRY,
    UI_STRINGS,
    getRegistry,
    filterLabs,
    summarizeRegistry,
    renderLabCenter
  };

  if (typeof module === 'object' && module.exports) module.exports = exported;
  if (root && typeof root === 'object') {
    root.LAB_CENTER = exported;
    root.renderLabCenter = renderLabCenter;
  }
})(typeof window !== 'undefined' ? window : globalThis);
