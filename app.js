/* ==========================================================================
   SENIOR NETWORK ENGINEER HUB (2026–2027) — APPLICATION CONTROLLER
   100% Offline Static SPA (file:// compatible, zero fetch() calls)
   Multilingual Overlay Engine (EN / UK / PL)
   ========================================================================== */
(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CONSTANTS & STORAGE KEYS
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    theme: 'sne_hub_theme',
    lang: 'sne_hub_lang',
    completed: 'sne_hub_completed',
    bookmarks: 'sne_hub_bookmarks',
    drill: 'sne_hub_drill',
    lastTopic: 'sne_hub_last_topic',
    sidebarOpen: 'sne_hub_sidebar_open'
  };

  const SUPPORTED_LANGS = ['en', 'uk', 'pl'];

  const VENDOR_ORDER = [
    'core-engineering',
    'cisco',
    'aruba',
    'palo-alto',
    'fortinet',
    'juniper',
    'arista',
    'extreme',
    'cloud-native'
  ];

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // --------------------------------------------------------------------------
  const initialLang = loadString(STORAGE_KEYS.lang, 'en');

  const state = {
    vendors: [],
    vendorMap: new Map(),
    topicEntries: [], // Flat list of { key, vendor, category, subcategory, topic, route, searchFields, indexInVendor }
    topicByKey: new Map(),
    topicByIdFallback: new Map(),
    qaPool: [],
    roadmap: null,

    theme: loadString(STORAGE_KEYS.theme, 'dark'), // 'dark' | 'light' | 'system'
    lang: SUPPORTED_LANGS.includes(initialLang) ? initialLang : 'en',
    completed: new Set(loadJson(STORAGE_KEYS.completed, [])),
    bookmarks: new Set(loadJson(STORAGE_KEYS.bookmarks, [])),
    drillStatus: loadJson(STORAGE_KEYS.drill, {}),
    lastTopicRoute: loadString(STORAGE_KEYS.lastTopic, ''),
    sidebarOpen: loadString(STORAGE_KEYS.sidebarOpen, 'true') !== 'false',

    searchQuery: '',
    activeFilter: 'all', // 'all' | 'vendors' | 'core' | 'bookmarked' | 'unstudied'
    route: parseHash(window.location.hash),

    drill: {
      english: loadString('sne_drill_english','false') === 'true',
      vendorId: 'all',
      difficulty: 'all',
      mode: 'smart', // 'smart' | 'all' | 'review'
      queue: [],
      index: 0,
      revealed: false
    }
  };

  // Cached DOM references
  const dom = {
    main: document.getElementById('main-content'),
    sidebar: document.getElementById('topic-sidebar'),
    sidebarToggle: document.getElementById('sidebar-toggle-btn'),
    sidebarToggleLabel: document.getElementById('sidebar-toggle-label'),
    breadcrumbList: document.getElementById('breadcrumb-list'),
    searchInput: document.getElementById('global-search'),
    searchSrLabel: document.getElementById('search-sr-label'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    filterGroup: document.getElementById('filter-group'),
    resultCount: document.getElementById('result-count'),
    progressBadgeText: document.getElementById('progress-badge-text'),
    themeBtn: document.getElementById('theme-btn'),
    themeIcon: document.getElementById('theme-icon'),
    themeText: document.getElementById('theme-text'),
    langSwitcher: document.getElementById('lang-switcher'),
    navRoadmapBtn: document.getElementById('nav-roadmap-btn'),
    navRoadmapLabel: document.getElementById('nav-roadmap-label'),
    navDrillBtn: document.getElementById('nav-drill-btn'),
    navDrillLabel: document.getElementById('nav-drill-label'),
    headerTitle: document.getElementById('header-title'),
    headerSubtitle: document.getElementById('header-subtitle'),
    skipLink: document.getElementById('skip-link'),
    footerPortal: document.getElementById('footer-portal'),
    footerOffline: document.getElementById('footer-offline'),
    footerStats: document.getElementById('footer-stats'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  // --------------------------------------------------------------------------
  // 3. STORAGE & SECURITY HELPERS
  // --------------------------------------------------------------------------
  function loadString(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v === null ? fallback : v;
    } catch (_) {
      return fallback;
    }
  }

  function saveString(key, val) {
    try {
      localStorage.setItem(key, String(val));
    } catch (_) {
      // Ignore storage quota / privacy mode errors
    }
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function sanitizeUrl(url) {
    if (!url || typeof url !== 'string') return '#';
    const trimmed = url.trim();
    if (trimmed.startsWith('#')) return trimmed;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch (_) {
      // Invalid URL
    }
    return '#';
  }

  function sanitizeColor(color, fallback) {
    if (typeof color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(color.trim())) {
      return color.trim();
    }
    return fallback || '#00aaff';
  }

  function makeTopicKey(vendorId, topicId) {
    return `${vendorId}::${topicId}`;
  }

  function topicRoute(vendorId, categoryId, subcategoryId, topicId) {
    const parts = [vendorId, categoryId, subcategoryId, topicId]
      .filter(Boolean)
      .map(p => encodeURIComponent(p));
    return `#/vendor/${parts.join('/')}`;
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2200);
  }

  // --------------------------------------------------------------------------
  // 4. I18N LOCALIZATION HELPERS (EN / UK / PL)
  // --------------------------------------------------------------------------
  function getI18nRoot() {
    return window.LEARNING_I18N || { ui: {}, uk: { vendors: {}, roadmap: null }, pl: { vendors: {}, roadmap: null } };
  }

  function t(key, vars) {
    const ui = getI18nRoot().ui || {};
    const langPack = ui[state.lang] || {};
    const enPack = ui.en || {};

    let template = langPack[key];
    if (template === undefined) template = enPack[key];
    if (template === undefined) return key;

    if (typeof template !== 'string') return template;
    if (!vars) return template;

    return template.replace(/\{(\w+)\}/g, (_, name) => (vars[name] !== undefined ? String(vars[name]) : ''));
  }

  function getOverlayForLang(langCode) {
    if (!langCode || langCode === 'en') return null;
    return getI18nRoot()[langCode] || null;
  }

  function getLocalizedVendor(vendor, langCode = state.lang) {
    const ov = getOverlayForLang(langCode)?.vendors?.[vendor.id];
    if (!ov) return vendor;
    return {
      ...vendor,
      name: ov.name || vendor.name,
      tagline: ov.tagline || vendor.tagline,
      versionFocus: ov.versionFocus || vendor.versionFocus
    };
  }

  function getLocalizedCategory(vendorId, cat, langCode = state.lang) {
    const ov = getOverlayForLang(langCode)?.vendors?.[vendorId]?.categories?.[cat.id];
    if (!ov) return cat;
    return {
      ...cat,
      name: ov.name || cat.name,
      summary: ov.summary || cat.summary
    };
  }

  function getLocalizedSubcategory(vendorId, sub, langCode = state.lang) {
    const ov = getOverlayForLang(langCode)?.vendors?.[vendorId]?.subcategories?.[sub.id];
    if (!ov) return sub;
    return {
      ...sub,
      name: ov.name || sub.name,
      summary: ov.summary || sub.summary
    };
  }

  function getLocalizedTopic(vendorId, topic, langCode = state.lang) {
    const vendor = getOverlayForLang(langCode)?.vendors?.[vendorId];
    // Catalog summaries can ship independently of complete lesson overlays.
    const ov = vendor?.topics?.[topic.id] || vendor?.topicSummaries?.[topic.id];
    if (!ov) return topic;

    const localizedConcepts = topic.keyConcepts.map((kc, idx) => {
      const o = ov.keyConcepts?.[idx];
      if (!o) return kc;
      return { term: o.term || kc.term, detail: o.detail || kc.detail };
    });

    const localizedArch = topic.architectureDetails.map((item, idx) => {
      const o = ov.architectureDetails?.[idx];
      if (!o) return item;
      if (typeof item === 'string') {
        return typeof o === 'string' ? o : (o.detail || item);
      }
      if (typeof o === 'string') return { ...item, detail: o };
      return { title: o.title || item.title, detail: o.detail || item.detail };
    });

    // CRITICAL: NEVER alter cliConfigs[].code — only localize title if cliTitles[idx] exists
    const localizedCli = topic.cliConfigs.map((cfg, idx) => ({
      ...cfg,
      title: (Array.isArray(ov.cliTitles) && ov.cliTitles[idx]) ? ov.cliTitles[idx] : cfg.title
    }));

    let localizedTable = topic.comparisonTable;
    if (topic.comparisonTable && ov.comparisonTable) {
      localizedTable = {
        title: ov.comparisonTable.title || topic.comparisonTable.title,
        headers: Array.isArray(ov.comparisonTable.headers) && ov.comparisonTable.headers.length
          ? ov.comparisonTable.headers
          : topic.comparisonTable.headers,
        rows: Array.isArray(ov.comparisonTable.rows) && ov.comparisonTable.rows.length
          ? ov.comparisonTable.rows
          : topic.comparisonTable.rows
      };
    }

    const localizedTshoot = topic.troubleshooting.map((tr, idx) => {
      const o = ov.troubleshooting?.[idx];
      if (!o) return tr;
      return {
        symptom: o.symptom || tr.symptom,
        causes: Array.isArray(o.causes) && o.causes.length ? o.causes : tr.causes,
        resolution: Array.isArray(o.resolution) && o.resolution.length ? o.resolution : tr.resolution
      };
    });

    const localizedQA = topic.interviewQA.map((qa, idx) => {
      const o = ov.interviewQA?.[idx];
      if (!o) return qa;
      return {
        ...qa,
        q: o.q || qa.q,
        a: o.a || qa.a
      };
    });

    let localizedLab = topic.labExercise;
    if (topic.labExercise && ov.labExercise) {
      localizedLab = {
        title: ov.labExercise.title || topic.labExercise.title,
        objectives: Array.isArray(ov.labExercise.objectives) && ov.labExercise.objectives.length
          ? ov.labExercise.objectives
          : topic.labExercise.objectives,
        steps: Array.isArray(ov.labExercise.steps) && ov.labExercise.steps.length
          ? ov.labExercise.steps
          : topic.labExercise.steps
      };
    }

    return {
      ...topic,
      title: ov.title || topic.title,
      designBrief: ov.designBrief || topic.designBrief,
      expected: ov.expected || topic.expected,
      overview: ov.overview || topic.overview,
      keyConcepts: localizedConcepts,
      architectureDetails: localizedArch,
      cliConfigs: localizedCli,
      comparisonTable: localizedTable,
      troubleshooting: localizedTshoot,
      interviewQA: localizedQA,
      labExercise: localizedLab
    };
  }

  function getLocalizedRoadmap() {
    const base = state.roadmap;
    if (!base) return null;
    const ov = getOverlayForLang(state.lang)?.roadmap;
    if (!ov) return base;

    return {
      ...base,
      title: ov.title || base.title,
      subtitle: ov.subtitle || base.subtitle,
      phases: base.phases.map(phase => {
        const pOv = ov.phases?.[phase.id] || {};
        return {
          ...phase,
          name: pOv.name || phase.name,
          goal: pOv.goal || phase.goal,
          weeks: phase.weeks.map(wk => {
            const wOv = ov.weeks?.[wk.week] || ov.weeks?.[String(wk.week)] || {};
            const items = Array.isArray(wk.items) ? wk.items : [];
            return {
              ...wk,
              title: wOv.title || wk.title,
              focus: wOv.focus || wk.focus,
              outcomes: Array.isArray(wOv.outcomes) && wOv.outcomes.length ? wOv.outcomes : wk.outcomes,
              items: items.map((item, idx) => ({
                ...item,
                label: (Array.isArray(wOv.itemLabels) && wOv.itemLabels[idx]) ? wOv.itemLabels[idx] : item.label
              }))
            };
          })
        };
      })
    };
  }

  function applyLanguageChrome() {
    document.documentElement.lang = state.lang;
    document.title = t('pageTitle');

    if (dom.skipLink) dom.skipLink.textContent = t('skipToMain');
    if (dom.headerTitle) dom.headerTitle.textContent = t('headerTitle');
    if (dom.headerSubtitle) dom.headerSubtitle.textContent = t('headerSubtitle');
    if (dom.navRoadmapLabel) dom.navRoadmapLabel.textContent = t('navRoadmap');
    if (dom.navDrillLabel) dom.navDrillLabel.textContent = t('navDrill');
    if (dom.sidebarToggleLabel) dom.sidebarToggleLabel.textContent = t('sidebarMenu');

    if (dom.searchInput) dom.searchInput.placeholder = t('searchPlaceholder');
    if (dom.searchSrLabel) dom.searchSrLabel.textContent = t('searchPlaceholder');
    if (dom.clearSearchBtn) dom.clearSearchBtn.setAttribute('aria-label', t('clearSearchLabel'));

    const filterLabelMap = {
      all: 'filterAll',
      vendors: 'filterVendors',
      core: 'filterCore',
      bookmarked: 'filterBookmarked',
      unstudied: 'filterUnstudied'
    };
    if (dom.filterGroup) {
      dom.filterGroup.querySelectorAll('.filter-chip').forEach(chip => {
        const fKey = filterLabelMap[chip.getAttribute('data-filter')];
        if (fKey) chip.textContent = t(fKey);
      });
    }

    if (dom.langSwitcher) {
      dom.langSwitcher.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.getAttribute('data-lang') === state.lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    if (dom.footerPortal) dom.footerPortal.textContent = t('footerPortal');
    if (dom.footerOffline) dom.footerOffline.textContent = t('footerOffline');

    updateThemeLabel();
  }

  function setLanguage(newLang) {
    if (!SUPPORTED_LANGS.includes(newLang) || newLang === state.lang) return;
    state.lang = newLang;
    saveString(STORAGE_KEYS.lang, newLang);

    // Rebuild localized QA pool while keeping current drill filters & position cleanly
    const currentQaKey = state.drill.queue[state.drill.index]?.qaKey || null;
    buildQAPool();
    if (state.route.view === 'drill') {
      buildDrillQueue(false);
      if (currentQaKey) {
        const idx = state.drill.queue.findIndex(q => q.qaKey === currentQaKey);
        if (idx !== -1) state.drill.index = idx;
      }
    } else {
      state.drill.queue = [];
    }

    applyLanguageChrome();
    renderApp();
    showToast(t('langToast'));
  }

  // --------------------------------------------------------------------------
  // 5. DATA NORMALIZATION & INDEXING
  // --------------------------------------------------------------------------
  function normalizeCurriculumData() {
    const hub = window.LEARNING_HUB || { vendors: [], roadmap: null };
    const rawVendors = Array.isArray(hub.vendors) ? hub.vendors : [];

    // Deduplicate vendors by id
    const dedupMap = new Map();
    for (const v of rawVendors) {
      if (!v || !v.id) continue;
      dedupMap.set(v.id, normalizeVendor(v));
    }

    const sorted = Array.from(dedupMap.values()).sort((a, b) => {
      const ia = VENDOR_ORDER.indexOf(a.id);
      const ib = VENDOR_ORDER.indexOf(b.id);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.name.localeCompare(b.name);
    });

    state.vendors = sorted;
    state.vendorMap = new Map(sorted.map(v => [v.id, v]));
    state.topicEntries = [];
    state.topicByKey = new Map();
    state.topicByIdFallback = new Map();

    for (const vendor of sorted) {
      let vendorTopicCount = 0;
      for (const category of vendor.categories) {
        let catTopicCount = 0;
        for (const subcategory of category.subcategories) {
          for (const topic of subcategory.topics) {
            const key = makeTopicKey(vendor.id, topic.id);
            const route = topicRoute(vendor.id, category.id, subcategory.id, topic.id);

            // Precompute multilingual searchable fields (EN + UK + PL)
            const searchFields = buildSearchFields(vendor, category, subcategory, topic);
            const entry = {
              key,
              vendor,
              category,
              subcategory,
              topic,
              route,
              searchFields,
              indexInVendor: vendorTopicCount
            };

            state.topicEntries.push(entry);
            state.topicByKey.set(key, entry);
            if (!state.topicByIdFallback.has(topic.id)) {
              state.topicByIdFallback.set(topic.id, entry);
            }

            vendorTopicCount++;
            catTopicCount++;
          }
        }
        category._topicCount = catTopicCount;
      }
      vendor._topicCount = vendorTopicCount;
    }

    state.roadmap = normalizeRoadmap(hub.roadmap);
    buildQAPool();
  }

  function buildQAPool() {
    state.qaPool = [];
    for (const entry of state.topicEntries) {
      const lVendor = getLocalizedVendor(entry.vendor);
      const lCat = getLocalizedCategory(entry.vendor.id, entry.category);
      const lSub = getLocalizedSubcategory(entry.vendor.id, entry.subcategory);
      const lTopic = getLocalizedTopic(entry.vendor.id, entry.topic, state.drill.english ? 'en' : state.lang);

      lTopic.interviewQA.forEach((qa, idx) => {
        if (!qa || !qa.q) return;
        state.qaPool.push({
          qaKey: `${entry.key}::qa::${idx}`,
          q: qa.q,
          a: qa.a || '',
          difficulty: qa.difficulty || lTopic.level || 'Senior',
          vendor: lVendor,
          category: lCat,
          subcategory: lSub,
          topic: lTopic,
          route: entry.route
        });
      });
    }
  }

  function normalizeVendor(v) {
    const categories = Array.isArray(v.categories) ? v.categories : [];
    return {
      id: String(v.id),
      name: String(v.name || v.id),
      shortCode: String(v.shortCode || v.id.toUpperCase()),
      icon: String(v.icon || '📘'),
      accentColor: sanitizeColor(v.accentColor, '#00aaff'),
      tagline: String(v.tagline || ''),
      versionFocus: String(v.versionFocus || ''),
      estimatedHours: Number(v.estimatedHours) || 0,
      officialDocs: Array.isArray(v.officialDocs) ? v.officialDocs : [],
      categories: categories.map(c => normalizeCategory(c))
    };
  }

  function normalizeCategory(c) {
    const subs = Array.isArray(c.subcategories) ? c.subcategories : [];
    return {
      id: String(c.id || slugify(c.name || c.title || 'category')),
      name: String(c.name || c.title || 'Category'),
      icon: String(c.icon || '📂'),
      summary: String(c.summary || ''),
      subcategories: subs.map(s => normalizeSubcategory(s)),
      _topicCount: 0
    };
  }

  function normalizeSubcategory(s) {
    const topics = Array.isArray(s.topics) ? s.topics : [];
    return {
      id: String(s.id || slugify(s.name || s.title || 'subcategory')),
      name: String(s.name || s.title || 'Subcategory'),
      summary: String(s.summary || ''),
      topics: topics.map(t => normalizeTopic(t))
    };
  }

  function normalizeTopic(t) {
    return {
      id: String(t.id || slugify(t.title || 'topic')),
      title: String(t.title || 'Untitled Topic'),
      level: String(t.level || 'Senior'),
      studyTime: String(t.studyTime || '1h'),
      tags: Array.isArray(t.tags) ? t.tags.map(String) : [],
      overview: String(t.overview || ''),
      designBrief: t.designBrief || '',
      reviewDate: t.reviewDate || '',
      expected: t.expected || '',
      keyConcepts: Array.isArray(t.keyConcepts) ? t.keyConcepts : [],
      architectureDetails: Array.isArray(t.architectureDetails) ? t.architectureDetails : [],
      cliConfigs: Array.isArray(t.cliConfigs) ? t.cliConfigs : [],
      comparisonTable: t.comparisonTable && Array.isArray(t.comparisonTable.rows) ? t.comparisonTable : null,
      troubleshooting: Array.isArray(t.troubleshooting) ? t.troubleshooting : [],
      interviewQA: Array.isArray(t.interviewQA) ? t.interviewQA : [],
      labExercise: t.labExercise && typeof t.labExercise === 'object' ? t.labExercise : null,
      references: Array.isArray(t.references) ? t.references : []
    };
  }

  function normalizeRoadmap(raw) {
    if (!raw || !Array.isArray(raw.phases)) return null;
    return {
      title: String(raw.title || '12-Week Senior Network Engineer Study Roadmap'),
      subtitle: String(raw.subtitle || ''),
      totalWeeks: Number(raw.totalWeeks) || 12,
      weeklyHoursTarget: Number(raw.weeklyHoursTarget) || 12,
      phases: raw.phases.map(p => ({
        id: String(p.id || ''),
        name: String(p.name || 'Phase'),
        weeksRange: String(p.weeksRange || ''),
        goal: String(p.goal || ''),
        weeks: Array.isArray(p.weeks) ? p.weeks : []
      }))
    };
  }

  function slugify(str) {
    return String(str).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'item';
  }

  function buildSearchFields(vendor, category, subcategory, topic) {
    // Collect fields across EN + UK + PL overlays so global search works in any language
    const fields = [];
    const langsToIndex = ['en', 'uk', 'pl'];

    for (const langCode of langsToIndex) {
      const lv = getLocalizedVendor(vendor, langCode);
      const lc = getLocalizedCategory(vendor.id, category, langCode);
      const ls = getLocalizedSubcategory(vendor.id, subcategory, langCode);
      const lt = getLocalizedTopic(vendor.id, topic, langCode);

      fields.push({ fieldKey: 'title', lang: langCode, text: lt.title });
      fields.push({ fieldKey: 'vendor', lang: langCode, text: `${lv.name} ${lv.shortCode} ${lc.name} ${ls.name}` });
      const catalog = getOverlayForLang(langCode)?.vendors?.[vendor.id];
      if (langCode !== 'en' && !catalog?.topics?.[topic.id] && !catalog?.topicSummaries?.[topic.id]) continue;
      if (langCode === 'en') {
        fields.push({ fieldKey: 'tags', lang: langCode, text: lt.tags.join(', ') });
      }
      fields.push({ fieldKey: 'overview', lang: langCode, text: lt.overview });

      if (lt.keyConcepts.length) {
        fields.push({
          fieldKey: 'concepts',
          lang: langCode,
          text: lt.keyConcepts.map(k => `${k.term || ''}: ${k.detail || ''}`).join(' | ')
        });
      }
      if (lt.architectureDetails.length) {
        fields.push({
          fieldKey: 'arch',
          lang: langCode,
          text: lt.architectureDetails
            .map(a => (typeof a === 'string' ? a : `${a.title || ''} ${a.detail || ''}`))
            .join(' ')
        });
      }
      if (lt.cliConfigs.length) {
        fields.push({
          fieldKey: 'cli',
          lang: langCode,
          text: lt.cliConfigs
            .map(c => `${c.title || ''} ${langCode === 'en' ? `${c.platform || ''} ${c.code || ''}` : ''}`)
            .join('\n')
        });
      }
      if (lt.troubleshooting.length) {
        fields.push({
          fieldKey: 'tshoot',
          lang: langCode,
          text: lt.troubleshooting
            .map(tr => `${tr.symptom || ''} ${(tr.causes || []).join(' ')} ${(tr.resolution || []).join(' ')}`)
            .join(' ')
        });
      }
      if (lt.interviewQA.length) {
        fields.push({
          fieldKey: 'qa',
          lang: langCode,
          text: lt.interviewQA.map(qa => `${qa.q || ''} ${qa.a || ''}`).join(' ')
        });
      }
      if (lt.labExercise) fields.push({fieldKey:'tshoot',lang:langCode,
        text:[lt.labExercise.title,...(lt.labExercise.objectives||[]),...(lt.labExercise.steps||[])].join(' ')});
    }

    return fields;
  }

  // --------------------------------------------------------------------------
  // 6. THEME LOGIC (DARK / LIGHT / SYSTEM)
  // --------------------------------------------------------------------------
  const systemMedia = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function getThemeMeta(mode) {
    const map = {
      dark: { icon: '🌙', text: t('themeDark') },
      light: { icon: '☀️', text: t('themeLight') },
      system: { icon: '💻', text: t('themeSystem') }
    };
    return map[mode] || map.dark;
  }

  function updateThemeLabel() {
    const meta = getThemeMeta(state.theme);
    dom.themeIcon.textContent = meta.icon;
    dom.themeText.textContent = meta.text;
    dom.themeBtn.title = t('themeTooltip', { mode: meta.text });
  }

  function applyTheme() {
    const mode = state.theme;
    const isLight = mode === 'light' || (mode === 'system' && systemMedia && systemMedia.matches);
    document.body.classList.toggle('light-theme', isLight);
    document.documentElement.style.colorScheme = isLight ? 'light' : 'dark';
    updateThemeLabel();
  }

  function cycleTheme() {
    const order = ['dark', 'light', 'system'];
    const next = order[(order.indexOf(state.theme) + 1) % order.length];
    state.theme = next;
    saveString(STORAGE_KEYS.theme, next);
    applyTheme();
    showToast(t('themeToast', { mode: getThemeMeta(next).text }));
  }

  if (systemMedia && systemMedia.addEventListener) {
    systemMedia.addEventListener('change', () => {
      if (state.theme === 'system') applyTheme();
    });
  }

  // --------------------------------------------------------------------------
  // 7. ROUTING
  // --------------------------------------------------------------------------
  function parseHash(hash) {
    const clean = (hash || '').replace(/^#\/?/, '');
    if (!clean || clean === 'home') {
      return { view: 'home' };
    }
    const parts = clean.split('/').filter(Boolean).map(p => {
      try {
        return decodeURIComponent(p);
      } catch (_) {
        return p;
      }
    });

    if (parts[0] === 'roadmap') return { view: 'roadmap' };
    if (parts[0] === 'academy') return { view: 'academy', track: parts[1], item: parts[2] };
    if (parts[0] === 'drill') return { view: 'drill' };
    if (parts[0] === 'vendor' && parts[1]) {
      return {
        view: 'vendor',
        vendorId: parts[1],
        categoryId: parts[2] || null,
        subcategoryId: parts[3] || null,
        topicId: parts[4] || null
      };
    }
    return { view: 'home' };
  }

  function navigate(hash) {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      handleRouteChange();
    }
  }

  function handleRouteChange() {
    compactMenuOpen = false;
    state.route = parseHash(window.location.hash);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  // --------------------------------------------------------------------------
  // 8. PROGRESS & BOOKMARK MUTATIONS
  // --------------------------------------------------------------------------
  function toggleTopicCompleted(topicKey) {
    if (state.completed.has(topicKey)) {
      state.completed.delete(topicKey);
      showToast(t('markedUnstudiedToast'));
    } else {
      state.completed.add(topicKey);
      showToast(t('markedCompleteToast'));
    }
    saveJson(STORAGE_KEYS.completed, Array.from(state.completed));
    updateGlobalStatsUI();
  }

  function toggleTopicBookmark(topicKey) {
    if (state.bookmarks.has(topicKey)) {
      state.bookmarks.delete(topicKey);
      showToast(t('removedBookmarkToast'));
    } else {
      state.bookmarks.add(topicKey);
      showToast(t('bookmarkedToast'));
    }
    saveJson(STORAGE_KEYS.bookmarks, Array.from(state.bookmarks));
    updateGlobalStatsUI();
  }

  function getVendorProgress(vendor) {
    let total = 0;
    let done = 0;
    for (const cat of vendor.categories) {
      for (const sub of cat.subcategories) {
        for (const tItem of sub.topics) {
          total++;
          if (state.completed.has(makeTopicKey(vendor.id, tItem.id))) done++;
        }
      }
    }
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getCategoryProgress(vendorId, cat) {
    let total = 0;
    let done = 0;
    for (const sub of cat.subcategories) {
      for (const tItem of sub.topics) {
        total++;
        if (state.completed.has(makeTopicKey(vendorId, tItem.id))) done++;
      }
    }
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function updateGlobalStatsUI() {
    const total = state.topicEntries.length;
    const done = state.topicEntries.filter(e => state.completed.has(e.key)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    dom.progressBadgeText.textContent = t('progressBadge', { done, total, pct });
    dom.footerStats.textContent = t('footerStats', {
      vendors: state.vendors.length,
      topics: total,
      qas: state.qaPool.length
    });

    const isSearchOverlay = isSearchOverlayActive();
    dom.navRoadmapBtn.classList.toggle('active', !isSearchOverlay && state.route.view === 'roadmap');
    dom.navDrillBtn.classList.toggle('active', !isSearchOverlay && state.route.view === 'drill');
  }

  // --------------------------------------------------------------------------
  // 9. SEARCH & FILTERING
  // --------------------------------------------------------------------------
  function isSearchOverlayActive() {
    return (
      state.searchQuery.trim().length > 0 ||
      state.activeFilter === 'bookmarked' ||
      state.activeFilter === 'unstudied'
    );
  }

  function filterVendorMatch(vendor) {
    if (state.activeFilter === 'vendors') return vendor.id !== 'core-engineering';
    if (state.activeFilter === 'core') return vendor.id === 'core-engineering';
    return true;
  }

  function cleanSnippetText(raw) {
    return String(raw || '')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/__([^_]+)__/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function runGlobalSearch() {
    const q = state.searchQuery.trim().toLowerCase();
    const results = [];
    const fieldLabels = t('searchFields') || {};

    for (const entry of state.topicEntries) {
      if (!filterVendorMatch(entry.vendor)) continue;
      if (state.activeFilter === 'bookmarked' && !state.bookmarks.has(entry.key)) continue;
      if (state.activeFilter === 'unstudied' && state.completed.has(entry.key)) continue;

      const lTopic = getLocalizedTopic(entry.vendor.id, entry.topic);
      const lSub = getLocalizedSubcategory(entry.vendor.id, entry.subcategory);

      if (!q) {
        results.push({
          entry,
          matchLabel: fieldLabels.overview || 'Overview',
          snippetRaw: cleanSnippetText(lTopic.overview || lSub.summary || '')
        });
        continue;
      }

      // Prefer fields matching current language first, then other languages
      const orderedFields = entry.searchFields.slice().sort((a, b) => {
        if (a.lang === state.lang && b.lang !== state.lang) return -1;
        if (b.lang === state.lang && a.lang !== state.lang) return 1;
        return 0;
      });

      let matchedField = null;
      for (const f of orderedFields) {
        if (f.text && f.text.toLowerCase().includes(q)) {
          matchedField = f;
          break;
        }
      }

      if (matchedField) {
        results.push({
          entry,
          matchLabel: fieldLabels[matchedField.fieldKey] || matchedField.fieldKey,
          snippetRaw: extractSnippet(matchedField.text, q)
        });
      }
    }

    return results;
  }

  function extractSnippet(text, queryLower) {
    const clean = cleanSnippetText(text);
    const idx = clean.toLowerCase().indexOf(queryLower);
    if (idx === -1) return clean.slice(0, 180);
    const start = Math.max(0, idx - 60);
    const end = Math.min(clean.length, idx + queryLower.length + 110);
    const prefix = start > 0 ? '…' : '';
    const suffix = end < clean.length ? '…' : '';
    return prefix + clean.slice(start, end) + suffix;
  }

  function highlightMatches(text, query) {
    const safe = escapeHtml(text);
    const q = query.trim();
    if (!q) return safe;
    const re = new RegExp(`(${escapeRegExp(escapeHtml(q))})`, 'gi');
    return safe.replace(re, '<mark class="hl">$1</mark>');
  }

  // --------------------------------------------------------------------------
  // 10. RENDERING ORCHESTRATION
  // --------------------------------------------------------------------------
  function renderApp() {
    window.academyStop?.();
    const academyTitle = {en:'Academy',pl:'Akademia',uk:'Академія'}[state.lang];
    document.getElementById('academy-nav').textContent = academyTitle;
    updateGlobalStatsUI();

    const searchActive = isSearchOverlayActive();
    dom.clearSearchBtn.classList.toggle('hidden', state.searchQuery.trim().length === 0);

    if (searchActive) {
      renderSidebar(null);
      const matches = runGlobalSearch();
      dom.resultCount.innerHTML = t('resultMatchingTopics', { count: matches.length });
      renderBreadcrumbs([{ label: t('breadcrumbHome'), href: '#/home' }, { label: t('breadcrumbSearch') }]);
      renderSearchResultsView(matches);
      return;
    }

    if (state.route.view === 'academy') {
      renderSidebar(null);
      renderBreadcrumbs([{label:t('breadcrumbHome'),href:'#/home'}, {label:academyTitle}]);
      dom.resultCount.textContent = academyTitle + ' · EN';
      window.renderAcademy(dom.main,state,escapeHtml,STORAGE_KEYS);
      return;
    }
    if (state.route.view === 'roadmap') {
      renderSidebar(null);
      const roadmap = getLocalizedRoadmap();
      const weekCount = roadmap
        ? roadmap.phases.reduce((acc, p) => acc + p.weeks.length, 0)
        : 0;
      dom.resultCount.innerHTML = t('resultRoadmapWeeks', { count: weekCount });
      renderBreadcrumbs([{ label: t('breadcrumbHome'), href: '#/home' }, { label: t('breadcrumbRoadmap') }]);
      renderRoadmapView();
      return;
    }

    if (state.route.view === 'drill') {
      renderSidebar(null);
      dom.resultCount.innerHTML = t('resultInterviewQAs', { count: state.qaPool.length });
      renderBreadcrumbs([{ label: t('breadcrumbHome'), href: '#/home' }, { label: t('breadcrumbDrill') }]);
      renderDrillView();
      return;
    }

    if (state.route.view === 'vendor') {
      renderVendorHierarchyView();
      return;
    }

    // Default: Home
    renderSidebar(null);
    const visibleVendors = state.vendors.filter(filterVendorMatch);
    dom.resultCount.innerHTML = t('resultShowingDomains', {
      visible: visibleVendors.length,
      topics: state.topicEntries.length
    });
    renderBreadcrumbs([{ label: t('breadcrumbHome') }]);
    renderHomeView(visibleVendors);
  }

  function renderBreadcrumbs(items) {
    dom.breadcrumbList.innerHTML = items
      .map((item, idx) => {
        const isLast = idx === items.length - 1;
        if (item.href && !isLast) {
          return `<li class="breadcrumb-item"><a class="breadcrumb-link" href="${escapeHtml(item.href)}">${escapeHtml(item.label)}</a></li>`;
        }
        return `<li class="breadcrumb-item" aria-current="page"><span class="breadcrumb-current">${escapeHtml(item.label)}</span></li>`;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // 11. SIDEBAR (4-LEVEL TREE NAVIGATION)
  // --------------------------------------------------------------------------
  const narrowMenu = window.matchMedia('(max-width: 980px)');
  let compactMenuOpen = false;
  function syncMenu() {
    const expanded = narrowMenu.matches ? compactMenuOpen : state.sidebarOpen;
    dom.sidebarToggle.setAttribute('aria-expanded',String(expanded));
    dom.sidebar.classList.toggle('collapsed',!expanded);
  }
  narrowMenu.addEventListener('change',()=>{
    compactMenuOpen=false;
    syncMenu();
  });
  function renderSidebar(ctx) {
    if (!ctx || !ctx.vendor) {
      dom.sidebar.classList.add('hidden');
      dom.sidebarToggle.classList.add('hidden');
      return;
    }

    dom.sidebarToggle.classList.remove('hidden');
    dom.sidebar.classList.remove('hidden');
    syncMenu();

    const { vendor, category, subcategory, topic } = ctx;
    const lVendor = getLocalizedVendor(vendor);
    const prog = getVendorProgress(vendor);

    const categoriesHtml = vendor.categories
      .map((cat, idx) => {
        const lCat = getLocalizedCategory(vendor.id, cat);
        const isCurrentCat = category && category.id === cat.id;
        const shouldOpen = isCurrentCat || (!category && idx === 0);
        const catProg = getCategoryProgress(vendor.id, cat);

        const subsHtml = cat.subcategories
          .map(sub => {
            const lSub = getLocalizedSubcategory(vendor.id, sub);
            const isCurrentSub = isCurrentCat && subcategory && subcategory.id === sub.id;
            const topicsHtml = sub.topics
              .map(tItem => {
                const lTopic = getLocalizedTopic(vendor.id, tItem);
                const key = makeTopicKey(vendor.id, tItem.id);
                const isDone = state.completed.has(key);
                const isBookmarked = state.bookmarks.has(key);
                const isActive = isCurrentSub && topic && topic.id === tItem.id;
                const href = topicRoute(vendor.id, cat.id, sub.id, tItem.id);

                return `
                  <a href="${href}" class="sidebar-topic-link${isActive ? ' active' : ''}" data-topic-key="${escapeHtml(key)}">
                    <span>${escapeHtml(lTopic.title)}</span>
                    <span class="sidebar-topic-badges">
                      ${isBookmarked ? `<span title="${escapeHtml(t('bookmarkedBtn'))}">★</span>` : ''}
                      ${isDone ? `<span style="color:var(--success)" title="${escapeHtml(t('completedBtn'))}">✓</span>` : ''}
                    </span>
                  </a>`;
              })
              .join('');

            return `
              <div>
                <a href="${topicRoute(vendor.id, cat.id, sub.id)}" class="sidebar-sub-title${isCurrentSub ? ' active' : ''}">
                  ${escapeHtml(lSub.name)}
                </a>
                ${topicsHtml}
              </div>`;
          })
          .join('');

        return `
          <details class="sidebar-cat"${shouldOpen ? ' open' : ''}>
            <summary class="sidebar-cat-summary${isCurrentCat ? ' active' : ''}">
              <span>${escapeHtml(lCat.icon)} ${escapeHtml(lCat.name)}</span>
              <span style="font-family:var(--font-mono);font-size:10px;opacity:0.8">${catProg.done}/${catProg.total}</span>
            </summary>
            <div class="sidebar-sub-list">${subsHtml}</div>
          </details>`;
      })
      .join('');

    dom.sidebar.innerHTML = `
      <button type="button" class="btn" id="close-compact-menu">${escapeHtml(({en:'Close menu',pl:'Zamknij menu',uk:'Закрити меню'})[state.lang])}</button>
      <div class="sidebar-vendor-head">
        <a href="${topicRoute(vendor.id)}" class="sidebar-vendor-title">
          <span>${escapeHtml(lVendor.icon)}</span>
          <span>${escapeHtml(lVendor.name)}</span>
        </a>
        <div class="sidebar-vendor-meta">${escapeHtml(t('sidebarCompletedMeta', { done: prog.done, total: prog.total, pct: prog.pct }))}</div>
      </div>
      ${categoriesHtml}
    `;
  }

  // --------------------------------------------------------------------------
  // 12. HOME VIEW
  // --------------------------------------------------------------------------
  function renderHomeView(visibleVendors) {
    const totalTopics = state.topicEntries.length;
    const completedTopics = state.topicEntries.filter(e => state.completed.has(e.key)).length;
    const pct = totalTopics ? Math.round((completedTopics / totalTopics) * 100) : 0;
    const totalHours = state.vendors.reduce((sum, v) => sum + (v.estimatedHours || 0), 0);
    const gotItCount = Object.values(state.drillStatus).filter(v => v === 'gotIt').length;

    const continueBtnHtml = state.lastTopicRoute
      ? `<a href="${escapeHtml(state.lastTopicRoute)}" class="btn">${escapeHtml(t('heroContinueLast'))}</a>`
      : '';

    const cardsHtml = visibleVendors.length
      ? visibleVendors.map(v => buildVendorCard(v)).join('')
      : `<div class="empty-state">
           <div class="empty-state-icon">📡</div>
           <p>${escapeHtml(t('noDomainsLoaded'))}</p>
         </div>`;

    const recent = loadJson('sne_recent_routes', []);
    const recentEntries = Array.isArray(recent) ? recent.map(route=>state.topicEntries.find(e=>e.route===route)).filter(Boolean).slice(0,6) : [];
    dom.main.innerHTML = `
      <section class="hero-panel" aria-label="Study progress overview">
        <div class="hero-accent"></div>
        <div class="hero-inner">
          <div>
            <div class="hero-kicker">${escapeHtml(t('heroKicker'))}</div>
            <h1 class="hero-heading">${escapeHtml(t('heroHeading'))}</h1>
            <p class="hero-desc">${escapeHtml(t('heroDesc'))}</p>
            <div class="hero-actions">
              <a href="#/roadmap" class="btn btn-primary">${escapeHtml(t('heroOpenRoadmap'))}</a>
              <a href="#/drill" class="btn">${escapeHtml(t('heroLaunchDrill', { count: state.qaPool.length }))}</a>
              ${continueBtnHtml}
            </div>
          </div>

          <div class="stats-grid">
            <div class="stat-box">
              <div class="stat-value">${completedTopics}/${totalTopics}</div>
              <div class="stat-label">${escapeHtml(t('statTopicsCompleted', { pct }))}</div>
              <div class="progress-track" style="margin-top:8px">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${totalHours || '180+'}h</div>
              <div class="stat-label">${escapeHtml(t('statEstStudy'))}</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${state.bookmarks.size}</div>
              <div class="stat-label">${escapeHtml(t('statBookmarked'))}</div>
            </div>
            <div class="stat-box">
              <div class="stat-value">${gotItCount}/${state.qaPool.length}</div>
              <div class="stat-label">${escapeHtml(t('statQaMastered'))}</div>
            </div>
          </div>
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">${escapeHtml(t('homeSectionTitle'))}</h2>
        <div class="section-line"></div>
        <span class="section-count">${escapeHtml(t('homeDomainsLoaded', { visible: visibleVendors.length, total: state.vendors.length }))}</span>
      </div>

      ${recentEntries.length && state.activeFilter === 'all' ? `<details class="academy"><summary>${{en:'Recently viewed',pl:'Ostatnio przeglądane',uk:'Нещодавно переглянуті'}[state.lang]}</summary>
        ${recentEntries.map(e=>`<p><a href="${escapeHtml(e.route)}">${escapeHtml(getLocalizedTopic(e.vendor.id,e.topic).title)}</a></p>`).join('')}</details>` : ''}
      <section class="cards-grid" aria-label="Vendor and domain cards">
        ${cardsHtml}
      </section>
    `;
  }

  function buildVendorCard(v) {
    const lv = getLocalizedVendor(v);
    const prog = getVendorProgress(v);
    const catCount = v.categories.length;
    const previewCats = v.categories.slice(0, 3);

    const previewHtml = previewCats.length
      ? `
        <div class="topo-preview">
          <span class="topo-node" style="background:${v.accentColor};box-shadow:0 0 6px ${v.accentColor}"></span>
          <span class="topo-line"></span>
          ${previewCats
            .map(c => {
              const lc = getLocalizedCategory(v.id, c);
              return `<span class="topo-pill">${escapeHtml(lc.name.split('&')[0].split('(')[0].trim())}</span>`;
            })
            .join('<span class="topo-line"></span>')}
        </div>`
      : '';

    return `
      <a href="${topicRoute(v.id)}" class="vendor-card" style="--card-accent:${v.accentColor}">
        <div class="card-accent" style="background:linear-gradient(90deg, ${v.accentColor}, #0044aa)"></div>
        <div class="card-body">
          <div class="card-header">
            <div>
              <div class="vendor-code" style="color:${v.accentColor}">
                <span aria-hidden="true">${escapeHtml(lv.icon)}</span>
                <span>${escapeHtml(lv.shortCode)}</span>
              </div>
              <div class="vendor-name">${escapeHtml(lv.name)}</div>
            </div>
            <span class="status-dot available" title="${escapeHtml(t('topicsCount', { count: prog.total }))}"></span>
          </div>

          <p class="vendor-tagline">${escapeHtml(lv.tagline)}</p>

          ${previewHtml}

          <div class="card-meta-row">
            <span>${escapeHtml(t('categoriesCount', { count: catCount }))} · ${escapeHtml(t('topicsCount', { count: prog.total }))}</span>
            <span>~${v.estimatedHours || 0}h · ${escapeHtml(t('doneCount', { done: prog.done, total: prog.total }))}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${prog.pct}%"></div>
          </div>

          <div class="card-divider"></div>

          <div class="card-footer">
            <span class="card-label">${escapeHtml(lv.versionFocus || '2026–2027 Curriculum')}</span>
            <span class="open-btn">${escapeHtml(t('openBtn'))} <span class="open-icon" aria-hidden="true">↗</span></span>
          </div>
        </div>
      </a>
    `;
  }

  // --------------------------------------------------------------------------
  // 13. VENDOR / CATEGORY / SUBCATEGORY / TOPIC HIERARCHY VIEWS
  // --------------------------------------------------------------------------
  function renderVendorHierarchyView() {
    const { vendorId, categoryId, subcategoryId, topicId } = state.route;
    const vendor = state.vendorMap.get(vendorId);

    if (!vendor) {
      renderSidebar(null);
      renderBreadcrumbs([{ label: t('breadcrumbHome'), href: '#/home' }, { label: t('breadcrumbNotFound') }]);
      dom.resultCount.innerHTML = escapeHtml(t('resultModuleUnavailable'));
      dom.main.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">⚠️</div>
          <p>${escapeHtml(t('moduleNotLoaded', { id: vendorId }))}</p>
          <p style="margin-top:14px"><a href="#/home" class="btn btn-primary">${escapeHtml(t('returnHomeBtn'))}</a></p>
        </div>`;
      return;
    }

    const category = categoryId ? vendor.categories.find(c => c.id === categoryId) : null;
    const subcategory = category && subcategoryId ? category.subcategories.find(s => s.id === subcategoryId) : null;
    const topic = subcategory && topicId ? subcategory.topics.find(tItem => tItem.id === topicId) : null;

    renderSidebar({ vendor, category, subcategory, topic });

    const lVendor = getLocalizedVendor(vendor);
    const lCategory = category ? getLocalizedCategory(vendor.id, category) : null;
    const lSubcategory = subcategory ? getLocalizedSubcategory(vendor.id, subcategory) : null;
    const lTopic = topic ? getLocalizedTopic(vendor.id, topic) : null;

    // Build Breadcrumbs
    const crumbs = [
      { label: t('breadcrumbHome'), href: '#/home' },
      { label: lVendor.name, href: topicRoute(vendor.id) }
    ];
    if (lCategory) crumbs.push({ label: lCategory.name, href: topicRoute(vendor.id, category.id) });
    if (lSubcategory) crumbs.push({ label: lSubcategory.name, href: topicRoute(vendor.id, category.id, subcategory.id) });
    if (lTopic) crumbs.push({ label: lTopic.title });
    renderBreadcrumbs(crumbs);

    dom.resultCount.innerHTML = t('resultTopicsInVendor', {
      count: vendor._topicCount,
      code: escapeHtml(vendor.shortCode)
    });

    // Level 4: Topic Deep-Dive
    if (topic && subcategory && category) {
      const entry = state.topicByKey.get(makeTopicKey(vendor.id, topic.id));
      state.lastTopicRoute = entry.route;
      saveString(STORAGE_KEYS.lastTopic, entry.route);
      renderTopicDeepDive(entry);
      return;
    }

    // Level 3: Subcategory View
    if (subcategory && category) {
      renderSubcategoryView(vendor, category, subcategory);
      return;
    }

    // Level 2: Category View
    if (category) {
      renderCategoryView(vendor, category);
      return;
    }

    // Level 1: Vendor Overview
    renderVendorOverview(vendor);
  }

  function renderVendorOverview(vendor) {
    const lv = getLocalizedVendor(vendor);
    const prog = getVendorProgress(vendor);
    const docsHtml = vendor.officialDocs.length
      ? `<div class="docs-links">
           ${vendor.id==='fortinet' ? '<a class="doc-link-chip" href="#/academy/fortinet">'+({pl:'Fortinet · plany nauki i diagnostyka',uk:'Fortinet · навчальні плани й діагностика',en:'Fortinet · study plans and troubleshooting'}[state.lang])+'</a>' : ''}
           ${vendor.officialDocs
             .map(d => `<a class="doc-link-chip" href="${escapeHtml(sanitizeUrl(d.url))}" target="_blank" rel="noopener noreferrer">📄 ${escapeHtml(d.label)} ↗</a>`)
             .join('')}
         </div>`
      : '';

    const catCards = vendor.categories
      .map(cat => {
        const lc = getLocalizedCategory(vendor.id, cat);
        const catProg = getCategoryProgress(vendor.id, cat);
        const subPills = cat.subcategories
          .slice(0, 3)
          .map(s => `<span class="topo-pill">${escapeHtml(getLocalizedSubcategory(vendor.id, s).name)}</span>`)
          .join('');

        return `
          <a href="${topicRoute(vendor.id, cat.id)}" class="tile-card">
            <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
            <div class="card-body">
              <div class="card-header">
                <div class="vendor-name" style="font-size:17px">${escapeHtml(lc.icon)} ${escapeHtml(lc.name)}</div>
                <span class="badge badge-total" style="font-size:11px;padding:3px 9px">${catProg.done}/${catProg.total}</span>
              </div>
              <p class="vendor-tagline">${escapeHtml(lc.summary || t('categorySummaryFallback'))}</p>
              ${subPills ? `<div class="topo-preview">${subPills}</div>` : ''}
              <div class="progress-track">
                <div class="progress-fill" style="width:${catProg.pct}%"></div>
              </div>
              <div class="card-divider"></div>
              <div class="card-footer">
                <span class="card-label">${escapeHtml(t('subcategoriesCount', { count: cat.subcategories.length }))} · ${escapeHtml(t('topicsCount', { count: catProg.total }))}</span>
                <span class="open-btn">${escapeHtml(t('exploreBtn'))} <span class="open-icon" aria-hidden="true">↗</span></span>
              </div>
            </div>
          </a>`;
      })
      .join('');

    dom.main.innerHTML = `
      <section class="view-banner">
        <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
        <div class="view-banner-body">
          <div class="view-banner-top">
            <div>
              <h1 class="view-title">
                <span aria-hidden="true">${escapeHtml(lv.icon)}</span>
                <span>${escapeHtml(lv.name)}</span>
              </h1>
              <p class="view-subtitle">${escapeHtml(lv.tagline)}</p>
            </div>
            <a href="#/home" class="btn">${escapeHtml(t('allDomainsBtn'))}</a>
          </div>
          <div class="meta-pills">
            <span class="meta-pill">${escapeHtml(t('codeLabel', { code: lv.shortCode }))}</span>
            <span class="meta-pill">${escapeHtml(t('focusLabel', { focus: lv.versionFocus || '2026–2027' }))}</span>
            <span class="meta-pill">${escapeHtml(t('estStudyLabel', { hours: vendor.estimatedHours || 0 }))}</span>
            <span class="meta-pill">${escapeHtml(t('progressLabel', { done: prog.done, total: prog.total, pct: prog.pct }))}</span>
          </div>
          ${docsHtml}
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">${escapeHtml(t('categoriesIn', { code: vendor.shortCode }))}</h2>
        <div class="section-line"></div>
        <span class="section-count">${escapeHtml(t('categoriesUnit', { count: vendor.categories.length }))}</span>
      </div>

      <section class="cards-grid">${catCards}</section>
    `;
  }

  function renderCategoryView(vendor, category) {
    const lc = getLocalizedCategory(vendor.id, category);
    const catProg = getCategoryProgress(vendor.id, category);

    const subCards = category.subcategories
      .map(sub => {
        const ls = getLocalizedSubcategory(vendor.id, sub);
        const done = sub.topics.filter(tItem => state.completed.has(makeTopicKey(vendor.id, tItem.id))).length;
        const total = sub.topics.length;
        const pct = total ? Math.round((done / total) * 100) : 0;

        const topicPills = sub.topics
          .slice(0, 4)
          .map(tItem => {
            const tick = state.completed.has(makeTopicKey(vendor.id, tItem.id)) ? '✓ ' : '';
            const lt = getLocalizedTopic(vendor.id, tItem);
            return `<span class="topo-pill">${tick}${escapeHtml(lt.title)}</span>`;
          })
          .join('');

        return `
          <a href="${topicRoute(vendor.id, category.id, sub.id)}" class="tile-card">
            <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
            <div class="card-body">
              <div class="card-header">
                <div class="vendor-name" style="font-size:17px">${escapeHtml(ls.name)}</div>
                <span class="badge badge-total" style="font-size:11px;padding:3px 9px">${done}/${total}</span>
              </div>
              <p class="vendor-tagline">${escapeHtml(ls.summary || t('subcategorySummaryFallback'))}</p>
              ${topicPills ? `<div class="topo-preview">${topicPills}</div>` : ''}
              <div class="progress-track">
                <div class="progress-fill" style="width:${pct}%"></div>
              </div>
              <div class="card-divider"></div>
              <div class="card-footer">
                <span class="card-label">${escapeHtml(t('topicsCount', { count: total }))}</span>
                <span class="open-btn">${escapeHtml(t('openSubcategoryBtn'))} <span class="open-icon" aria-hidden="true">↗</span></span>
              </div>
            </div>
          </a>`;
      })
      .join('');

    dom.main.innerHTML = `
      <section class="view-banner">
        <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
        <div class="view-banner-body">
          <div class="view-banner-top">
            <div>
              <h1 class="view-title">
                <span aria-hidden="true">${escapeHtml(lc.icon)}</span>
                <span>${escapeHtml(lc.name)}</span>
              </h1>
              <p class="view-subtitle">${escapeHtml(lc.summary)}</p>
            </div>
            <a href="${topicRoute(vendor.id)}" class="btn">${escapeHtml(t('overviewBtn', { code: vendor.shortCode }))}</a>
          </div>
          <div class="meta-pills">
            <span class="meta-pill">${escapeHtml(t('subcategoriesCount', { count: category.subcategories.length }))}</span>
            <span class="meta-pill">${escapeHtml(t('completedLabel', { done: catProg.done, total: catProg.total, pct: catProg.pct }))}</span>
          </div>
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">${escapeHtml(t('subcategoriesHeading'))}</h2>
        <div class="section-line"></div>
        <span class="section-count">${escapeHtml(t('modulesUnit', { count: category.subcategories.length }))}</span>
      </div>

      <section class="cards-grid">${subCards}</section>
    `;
  }

  function renderSubcategoryView(vendor, category, subcategory) {
    const lv = getLocalizedVendor(vendor);
    const lc = getLocalizedCategory(vendor.id, category);
    const ls = getLocalizedSubcategory(vendor.id, subcategory);

    const topicCards = subcategory.topics
      .map((tItem, idx) => {
        const lt = getLocalizedTopic(vendor.id, tItem);
        const key = makeTopicKey(vendor.id, tItem.id);
        const isDone = state.completed.has(key);
        const isBookmarked = state.bookmarks.has(key);
        const href = topicRoute(vendor.id, category.id, subcategory.id, tItem.id);

        return `
          <a href="${href}" class="tile-card">
            <div class="card-accent" style="background:linear-gradient(90deg, ${isDone ? '#00cc66' : vendor.accentColor}, #0044aa)"></div>
            <div class="card-body">
              <div class="card-header">
                <div class="vendor-name" style="font-size:17px">${idx + 1}. ${escapeHtml(lt.title)}</div>
                <span class="badge badge-total" style="font-size:11px;padding:3px 9px">${escapeHtml(lt.level)}</span>
              </div>
              <p class="vendor-tagline">${escapeHtml(lt.overview.slice(0, 170))}${lt.overview.length > 170 ? '…' : ''}</p>
              <div class="topo-preview">
                <span class="topo-pill">⏱ ${escapeHtml(lt.studyTime)}</span>
                <span class="topo-pill">⌨ ${lt.cliConfigs.length} CLI</span>
                <span class="topo-pill">🎯 ${lt.interviewQA.length} Q&amp;As</span>
                ${isBookmarked ? `<span class="topo-pill">${escapeHtml(t('bookmarkedBtn'))}</span>` : ''}
                ${isDone ? `<span class="topo-pill" style="color:var(--success);border-color:var(--success)">${escapeHtml(t('completedBtn'))}</span>` : ''}
              </div>
              <div class="card-divider"></div>
              <div class="card-footer">
                <span class="card-label">${escapeHtml(lt.tags.slice(0, 3).join(' · ') || t('deepDiveFallback'))}</span>
                <span class="open-btn">${escapeHtml(t('studyTopicBtn'))} <span class="open-icon" aria-hidden="true">↗</span></span>
              </div>
            </div>
          </a>`;
      })
      .join('');

    dom.main.innerHTML = `
      <section class="view-banner">
        <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
        <div class="view-banner-body">
          <div class="view-banner-top">
            <div>
              <h1 class="view-title">${escapeHtml(ls.name)}</h1>
              <p class="view-subtitle">${escapeHtml(ls.summary)}</p>
            </div>
            <a href="${topicRoute(vendor.id, category.id)}" class="btn">← ${escapeHtml(lc.name)}</a>
          </div>
          <div class="meta-pills">
            <span class="meta-pill">${escapeHtml(lv.name)}</span>
            <span class="meta-pill">${escapeHtml(t('deepDiveTopicsLabel', { count: subcategory.topics.length }))}</span>
          </div>
        </div>
      </section>

      <div class="section-header">
        <h2 class="section-title">${escapeHtml(t('topicsIn', { name: ls.name }))}</h2>
        <div class="section-line"></div>
        <span class="section-count">${escapeHtml(t('topicsUnit', { count: subcategory.topics.length }))}</span>
      </div>

      <section class="cards-grid">${topicCards}</section>
    `;
  }

  function renderTopicDeepDive(entry) {
    const recent = loadJson('sne_recent_routes', []);
    saveJson('sne_recent_routes', [entry.route,...(Array.isArray(recent)?recent:[]).filter(r=>r!==entry.route)].slice(0,6));
    const { vendor, category, subcategory, key } = entry;
    const lv = getLocalizedVendor(vendor);
    const lc = getLocalizedCategory(vendor.id, category);
    const topic = getLocalizedTopic(vendor.id, entry.topic);

    const isDone = state.completed.has(key);
    const isBookmarked = state.bookmarks.has(key);

    // Find previous and next topics inside the same vendor
    const vendorTopics = state.topicEntries.filter(e => e.vendor.id === vendor.id);
    const prevEntry = entry.indexInVendor > 0 ? vendorTopics[entry.indexInVendor - 1] : null;
    const nextEntry = entry.indexInVendor < vendorTopics.length - 1 ? vendorTopics[entry.indexInVendor + 1] : null;

    const tagsHtml = topic.tags.map(tag => `<span class="tag-pill">#${escapeHtml(tag)}</span>`).join('');

    const tocLinks = [];
    const sectionsHtml = [];
    const check=window.ENCOR_CHECKS.find(([id])=>id===topic.id)
    if(check){
      const [,ids,trace,question,answer]=check
      const lang=['en','pl','uk'].indexOf(state.lang)
      const label=['ENCOR · simulated trace','ENCOR · symulacja','ENCOR · моделювання'][lang]
      const links=ids.split(' ').map(id=>state.topicEntries.find(e=>e.topic.id===id))
      tocLinks.push({id:'encor-trace',label})
      sectionsHtml.push(`<section id="encor-trace"><h2 class="topic-section-title">${label}</h2>
        <pre class="cli-pre" style="white-space:pre-wrap;overflow-wrap:anywhere">${escapeHtml(trace)}</pre>
        <details><summary>${escapeHtml(question[lang])}</summary><p class="overview-text">${escapeHtml(answer[lang])}</p></details>
        <ul>${links.map(e=>`<li><a href="${escapeHtml(e.route)}">${escapeHtml(getLocalizedTopic(e.vendor.id,e.topic).title)}</a></li>`).join('')}</ul></section>`)
    }

    if (topic.overview) {
      tocLinks.push({ id: 'sec-overview', label: t('tocOverview') });
      sectionsHtml.push(`
        <section id="sec-overview">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secOverview'))}</span></h2>
          ${topic.id.startsWith('sdwan5d1-') && topic.designBrief ? `<p><strong>${{uk:'Завдання',pl:'Zadanie',en:'Design brief'}[state.lang]}</strong> · ${escapeHtml(topic.designBrief)}</p>` : ''}
          <p class="overview-text">${escapeHtml(topic.overview)}</p>
          ${topic.reviewDate?`<small>${escapeHtml(({en:'Content review',pl:'Przegląd materiału',uk:'Перегляд матеріалу'})[state.lang])} · ${escapeHtml(topic.reviewDate)}</small>`:''}
        </section>
      `);
    }

    if (topic.keyConcepts.length) {
      tocLinks.push({ id: 'sec-concepts', label: t('tocConcepts', { count: topic.keyConcepts.length }) });
      sectionsHtml.push(`
        <section id="sec-concepts">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secConcepts'))}</span></h2>
          <div class="concepts-grid">
            ${topic.keyConcepts
              .map(
                kc => `
              <div class="concept-card">
                <div class="concept-term">${escapeHtml(kc.term || '')}</div>
                <div class="concept-detail">${escapeHtml(kc.detail || '')}</div>
              </div>`
              )
              .join('')}
          </div>
        </section>
      `);
    }

    if (topic.architectureDetails.length) {
      tocLinks.push({ id: 'sec-arch', label: t('tocArch') });
      sectionsHtml.push(`
        <section id="sec-arch">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secArch'))}</span></h2>
          <ul class="arch-list">
            ${topic.architectureDetails
              .map(item => {
                if (typeof item === 'string') return `<li>${escapeHtml(item)}</li>`;
                return `<li><strong>${escapeHtml(item.title || '')}:</strong> ${escapeHtml(item.detail || '')}</li>`;
              })
              .join('')}
          </ul>
        </section>
      `);
    }

    if (topic.cliConfigs.length) {
      tocLinks.push({ id: 'sec-cli', label: t('tocCli', { count: topic.cliConfigs.length }) });
      sectionsHtml.push(`
        <section id="sec-cli">
          ${['qos-netem','linux-vxlan','linux-vlan-parent'].includes(topic.id) ? '<p><a class="btn" href="labs/linux/README.md" download>Linux lab guide</a> <a class="btn" href="labs/linux/link.sh" download>link.sh</a></p>' : ''}
          ${topic.id.startsWith('frr-') && !topic.id.includes('ospf') ? '<p><a class="btn" href="labs/frr/README.md" download>FRR lab guide</a> <a class="btn" href="labs/frr/r1.conf" download>R1.conf</a> <a class="btn" href="labs/frr/r2.conf" download>R2.conf</a></p>' : ''}
          ${['bgp-communities-rpki-graceful-restart','frr-ebgp-policy','cat-bgp-export'].includes(topic.id) ? '<p><a class="btn" href="labs/bgp-leak/README.md" download>BGP Leak Containerlab guide</a> <a class="btn" href="labs/bgp-leak/bgp-leak.clab.yml" download>bgp-leak.clab.yml</a> <a class="btn" href="labs/bgp-leak/test_bgp_leak.py" download>test_bgp_leak.py</a></p>' : ''}
          ${['ospf-adjacency-failures','frr-ospf-stub'].includes(topic.id) ? '<p><a class="btn" href="labs/ospf-mtu/README.md" download>OSPF MTU Containerlab guide</a> <a class="btn" href="labs/ospf-mtu/mtu.clab.yml" download>mtu.clab.yml</a> <a class="btn" href="labs/ospf-mtu/test_lab.py" download>test_lab.py</a></p>' : ''}
          ${['netconf-confirm-window','policy-diff','ansible-peer-assert'].includes(topic.id) ? '<p><a class="btn" href="labs/netdevops/README.md" download>NetDevOps GitOps lab guide</a> <a class="btn" href="labs/netdevops/validate_change.py" download>validate_change.py</a> <a class="btn" href="labs/netdevops/inventory.json" download>inventory.json</a></p>' : ''}
          ${['wireshark-tcp-tls-diagnostics','c9300-lacp-rehearsal','pan-vpn-one-way'].includes(topic.id) ? '<p><a class="btn" href="labs/pcaps/README.md" download>Wireshark PCAP lab guide</a> <a class="btn" href="labs/pcaps/ipsec_pmtud_blackhole.pcap" download>ipsec_pmtud_blackhole.pcap</a> <a class="btn" href="labs/pcaps/lacp_mismatch.pcap" download>lacp_mismatch.pcap</a> <a class="btn" href="labs/pcaps/bgp_notification_cease.pcap" download>bgp_notification_cease.pcap</a></p>' : ''}
          ${['python-nornir-netbox-cicd','inventory-contract'].includes(topic.id) ? '<p><a class="btn" href="labs/inventory-compliance/README.md" download>Inventory Compliance lab guide</a> <a class="btn" href="labs/inventory-compliance/audit_inventory.py" download>audit_inventory.py</a> <a class="btn" href="labs/inventory-compliance/sample_switches.json" download>sample_switches.json</a></p>' : ''}
          ${['pan-cert-lifecycle','ise-cert-identity','pan-cert-management-ocsp-crl'].includes(topic.id) ? '<p><a class="btn" href="labs/cert-expiry-audit/README.md" download>Certificate Expiry Audit guide</a> <a class="btn" href="labs/cert-expiry-audit/audit_certs.py" download>audit_certs.py</a> <a class="btn" href="labs/cert-expiry-audit/sample_certs.json" download>sample_certs.json</a></p>' : ''}
          ${['auto-gitops-gitlab-github-cicd','auto-nornir-jinja2-idempotency','policy-diff'].includes(topic.id) ? '<p><a class="btn" href="labs/config-drift-gitops/README.md" download>Config Drift &amp; GitOps guide</a> <a class="btn" href="labs/config-drift-gitops/drift_checker.py" download>drift_checker.py</a> <a class="btn" href="labs/config-drift-gitops/intended_baseline.json" download>intended_baseline.json</a> <a class="btn" href="labs/config-drift-gitops/live_snapshots.json" download>live_snapshots.json</a></p>' : ''}
          ${['auto-pyats-postchange-gates','auto-batfish-prechange-verification','core-arch-change-window-rollback'].includes(topic.id) ? '<p><a class="btn" href="labs/pre-post-validation/README.md" download>Pre/Post Change Validation guide</a> <a class="btn" href="labs/pre-post-validation/validator.py" download>validator.py</a> <a class="btn" href="labs/pre-post-validation/pre_state.json" download>pre_state.json</a> <a class="btn" href="labs/pre-post-validation/post_state.json" download>post_state.json</a></p>' : ''}
          ${['auto-netbox-graphql-webhooks','netbox-page-integrity','netbox-scope-filters'].includes(topic.id) ? '<p><a class="btn" href="labs/netbox-reconciliation/README.md" download>NetBox Reconciliation guide</a> <a class="btn" href="labs/netbox-reconciliation/reconcile_netbox.py" download>reconcile_netbox.py</a> <a class="btn" href="labs/netbox-reconciliation/mock_netbox_api.json" download>mock_netbox_api.json</a> <a class="btn" href="labs/netbox-reconciliation/discovered_lldp.json" download>discovered_lldp.json</a></p>' : ''}
          ${['auto-firmware-swim-orchestration','c9300-install-gate','aruba-cx-vsx-upgrade-splitbrain'].includes(topic.id) ? '<p><a class="btn" href="labs/firmware-lifecycle/README.md" download>Firmware Lifecycle Planner guide</a> <a class="btn" href="labs/firmware-lifecycle/firmware_planner.py" download>firmware_planner.py</a> <a class="btn" href="labs/firmware-lifecycle/fleet_inventory.json" download>fleet_inventory.json</a> <a class="btn" href="labs/firmware-lifecycle/eos_matrix.json" download>eos_matrix.json</a></p>' : ''}
          ${['sre-sli-slo-blameless-rca','auto-gnmi-openconfig-streaming','svc-infoblox-nios-grid-dnssec'].includes(topic.id) ? '<p><a class="btn" href="labs/health-compliance-reporting/README.md" download>Health &amp; Compliance Reporter guide</a> <a class="btn" href="labs/health-compliance-reporting/health_compliance.py" download>health_compliance.py</a> <a class="btn" href="labs/health-compliance-reporting/telemetry_feed.json" download>telemetry_feed.json</a> <a class="btn" href="labs/health-compliance-reporting/cis_policy.json" download>cis_policy.json</a></p>' : ''}
          ${['arista-tcam-env-interface-tshoot','optical-transceivers-dom-link-budgets','junos-ex-dhcp-8021x-poe'].includes(topic.id) ? '<p><a class="btn" href="labs/interface-health-analyzer/README.md" download>Interface Health Analyzer guide</a> <a class="btn" href="labs/interface-health-analyzer/analyze_interfaces.py" download>analyze_interfaces.py</a> <a class="btn" href="labs/interface-health-analyzer/interface_snapshots.json" download>interface_snapshots.json</a></p>' : ''}
          ${['junos-bgp-policies-rr-tshoot','arista-bgp-policies-peergroups','bgp-route-filtering-communities'].includes(topic.id) ? '<p><a class="btn" href="labs/bgp-policy-validator/README.md" download>BGP Policy Validator guide</a> <a class="btn" href="labs/bgp-policy-validator/validate_bgp_policy.py" download>validate_bgp_policy.py</a> <a class="btn" href="labs/bgp-policy-validator/bgp_intended.json" download>bgp_intended.json</a> <a class="btn" href="labs/bgp-policy-validator/bgp_live.json" download>bgp_live.json</a></p>' : ''}
          ${['arista-evpn-vxlan-deep-tshoot','junos-qfx-evpn-anycast-dist-routing','arista-dc-2spine-4leaf-2border-blueprint'].includes(topic.id) ? '<p><a class="btn" href="labs/evpn-vxlan-consistency/README.md" download>EVPN-VXLAN Checker guide</a> <a class="btn" href="labs/evpn-vxlan-consistency/check_evpn_vxlan.py" download>check_evpn_vxlan.py</a> <a class="btn" href="labs/evpn-vxlan-consistency/fabric_state.json" download>fabric_state.json</a></p>' : ''}
          ${['k8s-namespaces-veth-cni-paths','cn-k8s-endpointslices-topology-routing','cn-end-to-end-enterprise-k8s-packet-flow'].includes(topic.id) ? '<p><a class="btn" href="labs/k8s-connectivity-evidence/README.md" download>K8s Connectivity Analyzer guide</a> <a class="btn" href="labs/k8s-connectivity-evidence/analyze_k8s_evidence.py" download>analyze_k8s_evidence.py</a> <a class="btn" href="labs/k8s-connectivity-evidence/cluster_evidence.json" download>cluster_evidence.json</a></p>' : ''}
          ${['forti-b3-sslvpn-ikev2-tcp443-migration','extreme-campus-to-fabric-migration','core-arch-change-window-rollback'].includes(topic.id) ? '<p><a class="btn" href="labs/migration-readiness-assessor/README.md" download>Migration Readiness Assessor guide</a> <a class="btn" href="labs/migration-readiness-assessor/assess_migration.py" download>assess_migration.py</a> <a class="btn" href="labs/migration-readiness-assessor/migration_plan.json" download>migration_plan.json</a></p>' : ''}
      ${['c9k-ha-stackwise-ring-election','c9k-ha-stackwise-lifecycle-rma','stackwise-svl-dad'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-stack-health-analyzer/README.md" download>StackWise Health Analyzer guide</a> <a class="btn" href="labs/cisco-stack-health-analyzer/analyze_stack.py" download>analyze_stack.py</a> <a class="btn" href="labs/cisco-stack-health-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-ha-svl-c9500-48y4c-blueprint','c9k-ha-campus-decision-matrix','cisco-c9500-c9600-svl-dad'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-svl-redundancy-validator/README.md" download>SVL Redundancy Validator guide</a> <a class="btn" href="labs/cisco-svl-redundancy-validator/validate_svl.py" download>validate_svl.py</a> <a class="btn" href="labs/cisco-svl-redundancy-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-l2-lacp-state-machine','c9k-l2-etherchannel-load-balance','c9300-lacp-rehearsal'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-etherchannel-analyzer/README.md" download>EtherChannel Analyzer guide</a> <a class="btn" href="labs/cisco-etherchannel-analyzer/analyze_etherchannel.py" download>analyze_etherchannel.py</a> <a class="btn" href="labs/cisco-etherchannel-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-l2-stp-pvst-rstp-timers','c9k-l2-mstp-regions-boundaries','c9k-l2-unidirectional-udld-loops','c9k-l2-stp-lacp-calc-workbook','c9300-mst-boundary'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-stp-root-validator/README.md" download>STP Root Validator guide</a> <a class="btn" href="labs/cisco-stp-root-validator/validate_stp.py" download>validate_stp.py</a> <a class="btn" href="labs/cisco-stp-root-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-phy-transceivers-fec-dac','c9k-phy-optical-budgets-dom','diagnosing-low-rx-otdr'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-optical-budget-calc/README.md" download>Optical Budget Calc guide</a> <a class="btn" href="labs/cisco-optical-budget-calc/calc_optical_budget.py" download>calc_optical_budget.py</a> <a class="btn" href="labs/cisco-optical-budget-calc/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-poe-standards-lldp-ap','c9k-poe-psu-derating-stackpower','cat-poe'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-poe-budget-planner/README.md" download>PoE Budget Planner guide</a> <a class="btn" href="labs/cisco-poe-budget-planner/plan_poe_budget.py" download>plan_poe_budget.py</a> <a class="btn" href="labs/cisco-poe-budget-planner/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-ops-install-bundle-flash-fpga','c9k-ops-platform-upgrade-matrix','c9k-ops-production-upgrade-mop','issu-xfsu-upgrades'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-iosxe-upgrade-readiness/README.md" download>IOS-XE Upgrade Readiness guide</a> <a class="btn" href="labs/cisco-iosxe-upgrade-readiness/check_upgrade_readiness.py" download>check_upgrade_readiness.py</a> <a class="btn" href="labs/cisco-iosxe-upgrade-readiness/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9k-ops-50site-2000switch-campaign','c9k-ops-python-fleet-audit','c9k-cap-c9500-modernization-hld'].includes(topic.id) ? '<p><a class="btn" href="labs/cisco-hardware-lifecycle-report/README.md" download>Hardware Lifecycle Report guide</a> <a class="btn" href="labs/cisco-hardware-lifecycle-report/audit_lifecycle_report.py" download>audit_lifecycle_report.py</a> <a class="btn" href="labs/cisco-hardware-lifecycle-report/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-bgp-13-step-bestpath','rt-bgp-med-aigp-deterministic','rt-bgp-security-gtsm-ao-rpki','rt-bgp-triage-missing-routes','iosxe-bgp-ospf-bfd-nsf'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-bgp-bestpath-auditor/README.md" download>BGP Best-Path Auditor guide</a> <a class="btn" href="labs/rt-bgp-bestpath-auditor/audit_bgp_bestpath.py" download>audit_bgp_bestpath.py</a> <a class="btn" href="labs/rt-bgp-bestpath-auditor/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-ospf-adjacency-fsm-mtu','rt-ospf-lsa-1-to-7-lsdb','rt-ospf-path-selection-e1-e2','rt-ospf-area-design-stub-nssa'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-ospf-lsdb-analyzer/README.md" download>OSPF LSDB Analyzer guide</a> <a class="btn" href="labs/rt-ospf-lsdb-analyzer/analyze_ospf_lsdb.py" download>analyze_ospf_lsdb.py</a> <a class="btn" href="labs/rt-ospf-lsdb-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-redist-two-way-tag-loop','rt-redist-seeds-ad-metrics','rt-sdwan-wan-handover-bgp-omp'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-redist-loop-detector/README.md" download>Redistribution Loop Detector guide</a> <a class="btn" href="labs/rt-redist-loop-detector/detect_redist_loops.py" download>detect_redist_loops.py</a> <a class="btn" href="labs/rt-redist-loop-detector/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-ipv6-pmtud-ra-guard-tshoot','rt-ipv6-addressing-ndp-dad-slaac','cisco-ipv6-fhs'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-ipv6-ndp-acl-auditor/README.md" download>IPv6 NDP &amp; ACL Auditor guide</a> <a class="btn" href="labs/rt-ipv6-ndp-acl-auditor/audit_ipv6_ndp_acl.py" download>audit_ipv6_ndp_acl.py</a> <a class="btn" href="labs/rt-ipv6-ndp-acl-auditor/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-qos-mqc-llq-cbwfq-wred','rt-qos-cat9k-uadp-vs-cat8k-hqos','rt-qos-voip-teams-microbursts','cisco-iosxe-qos-mqc'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-qos-policy-validator/README.md" download>QoS Policy Validator guide</a> <a class="btn" href="labs/rt-qos-policy-validator/validate_qos_policy.py" download>validate_qos_policy.py</a> <a class="btn" href="labs/rt-qos-policy-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-mcast-pim-sm-rp-rpf','rt-mcast-anycast-rp-msdp','rt-mcast-igmp-snooping-querier','rt-mcast-ssm-bidir-pim'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-mcast-rpf-auditor/README.md" download>Multicast RPF Auditor guide</a> <a class="btn" href="labs/rt-mcast-rpf-auditor/audit_mcast_rpf.py" download>audit_mcast_rpf.py</a> <a class="btn" href="labs/rt-mcast-rpf-auditor/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-bfd-async-echo-multihop','rt-fhrp-hsrp-vrrp-glbp','rt-routing-subsecond-convergence','cisco-pbr-fhrp-nsf-sso'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-bfd-fhrp-convergence/README.md" download>BFD &amp; FHRP Convergence guide</a> <a class="btn" href="labs/rt-bfd-fhrp-convergence/audit_bfd_fhrp.py" download>audit_bfd_fhrp.py</a> <a class="btn" href="labs/rt-bfd-fhrp-convergence/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-isis-nsap-levels-dis','rt-isis-tlv-lsp-csnp-psnp','rt-isis-leaking-mt-fast-conv'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-isis-area-leak-checker/README.md" download>IS-IS Area &amp; Leak Checker guide</a> <a class="btn" href="labs/rt-isis-area-leak-checker/check_isis_area_leak.py" download>check_isis_area_leak.py</a> <a class="btn" href="labs/rt-isis-area-leak-checker/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-vrf-lite-isolation-leaking','rt-mpls-ldp-label-forwarding','rt-mpls-l3vpn-mpbgp-rd-rt'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-vrf-mpls-leak-auditor/README.md" download>VRF &amp; MPLS Leak Auditor guide</a> <a class="btn" href="labs/rt-vrf-mpls-leak-auditor/audit_vrf_mpls_leak.py" download>audit_vrf_mpls_leak.py</a> <a class="btn" href="labs/rt-vrf-mpls-leak-auditor/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-mtu-mss-pmtud-tunnels','rt-ipv6-nat64-6pe-6vpe','rt-eigrp-otp-dmvpn-scale'].includes(topic.id) ? '<p><a class="btn" href="labs/rt-mtu-mss-pmtud-calc/README.md" download>MTU/MSS &amp; PMTUD Auditor guide</a> <a class="btn" href="labs/rt-mtu-mss-pmtud-calc/audit_mtu_mss.py" download>audit_mtu_mss.py</a> <a class="btn" href="labs/rt-mtu-mss-pmtud-calc/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['rt-bgp-dual-isp-multihoming','rt-ospf-scale-vrf-troubleshooting'].includes(topic.id) ? '<p><a class="btn" href="labs/frr-proxmox-routing-labs/README.md" download>FRR 10.2 / Containerlab Linux VM Suite guide</a> <a class="btn" href="labs/frr-proxmox-routing-labs/ospf-multiarea-nssa/ospf-multiarea-nssa.clab.yml" download>ospf-multiarea-nssa.clab.yml</a> <a class="btn" href="labs/frr-proxmox-routing-labs/bgp-dual-isp-rr-communities/bgp-dual-isp-rr-communities.clab.yml" download>bgp-dual-isp-rr-communities.clab.yml</a></p>' : ''}
      ${['ise-sizing-latency-distributed-wan','ise-scale-50sites-2000switches-blueprint','ise-psn-timeline'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-psn-capacity-planner/README.md" download>ISE PSN Capacity Planner guide</a> <a class="btn" href="labs/nac-psn-capacity-planner/plan_psn_capacity.py" download>plan_psn_capacity.py</a> <a class="btn" href="labs/nac-psn-capacity-planner/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-cert-system-trust-store-roles','ise-cert-profile-adcs-scep-est-byod','nac-eap-tls-mutual-auth-tls13','ise-cert-identity'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-cert-eku-validator/README.md" download>802.1X / EAP-TLS EKU Validator guide</a> <a class="btn" href="labs/nac-cert-eku-validator/validate_nac_cert_eku.py" download>validate_nac_cert_eku.py</a> <a class="btn" href="labs/nac-cert-eku-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-policy-sets-eval-order-shadowing','ise-authz-profiles-vlans-dacl-url','ise-dacl-vs-named-acl-tcam-scale','ise-profiling-dacls-sgt-coa'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-policy-consistency-checker/README.md" download>ISE Policy &amp; dACL Checker guide</a> <a class="btn" href="labs/nac-policy-consistency-checker/check_nac_policies.py" download>check_nac_policies.py</a> <a class="btn" href="labs/nac-policy-consistency-checker/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ibns2-c3pl-architecture-vs-legacy','ibns2-switch-triage-debug-rad-eap','ibns2-c3pl-eap-teap'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-switch-session-analyzer/README.md" download>IBNS 2.0 Switch Session Analyzer guide</a> <a class="btn" href="labs/nac-switch-session-analyzer/analyze_switch_sessions.py" download>analyze_switch_sessions.py</a> <a class="btn" href="labs/nac-switch-session-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['nac-radius-udp-ports-avpairs','nac-radius-loadbalance-coa-reauth','ise-vs-clearpass-policy-architecture'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-radius-attr-mapper/README.md" download>Multivendor RADIUS Attribute Mapper guide</a> <a class="btn" href="labs/nac-radius-attr-mapper/map_radius_attrs.py" download>map_radius_attrs.py</a> <a class="btn" href="labs/nac-radius-attr-mapper/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-telemetry-syslog-mnt-forensics','ise-ha-mnt-loss-replication-queue'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-ise-auth-trend-analyzer/README.md" download>ISE MnT Auth Trend Analyzer guide</a> <a class="btn" href="labs/nac-ise-auth-trend-analyzer/analyze_ise_auth_trends.py" download>analyze_ise_auth_trends.py</a> <a class="btn" href="labs/nac-ise-auth-trend-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-profiling-probes-dhcp-http-snmp','ise-profiling-certainty-factor-tuning','ise-device-sensor-iosxe-cdp-lldp-dhcp'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-endpoint-inventory-recon/README.md" download>NAC Endpoint Reconciler guide</a> <a class="btn" href="labs/nac-endpoint-inventory-recon/reconcile_nac_endpoints.py" download>reconcile_nac_endpoints.py</a> <a class="btn" href="labs/nac-endpoint-inventory-recon/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-session-directory-coa-tracking','ibns2-reauth-inactivity-session-timers','nac-access-switch-radius-scale-tuning'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-radius-acct-analyzer/README.md" download>RADIUS Accounting Auditor guide</a> <a class="btn" href="labs/nac-radius-acct-analyzer/analyze_radius_acct.py" download>analyze_radius_acct.py</a> <a class="btn" href="labs/nac-radius-acct-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ibns2-voice-vlan-cdp-lldp-med-phones','trustsec-sgacl-policy-matrix-tcam','cisco-trustsec-sxp-sgacl'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-dyn-vlan-validator/README.md" download>Dynamic VLAN &amp; SGT Validator guide</a> <a class="btn" href="labs/nac-dyn-vlan-validator/validate_dyn_vlans.py" download>validate_dyn_vlans.py</a> <a class="btn" href="labs/nac-dyn-vlan-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ibns2-deployment-monitor-lowimpact-closed','ise-nac-cutover-zero-surprise-playbook','ise-clearpass-migration-multivendor-lan'].includes(topic.id) ? '<p><a class="btn" href="labs/nac-migration-readiness/README.md" download>50-Site NAC Migration Assessor guide</a> <a class="btn" href="labs/nac-migration-readiness/assess_nac_migration.py" download>assess_nac_migration.py</a> <a class="btn" href="labs/nac-migration-readiness/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['ise-policy-sets-eval-order-shadowing','nac-eap-over-lan-8021x-state-machine','ibns2-c3pl-eap-teap','ise-profiling-dacls-sgt-coa'].includes(topic.id) ? '<p><a class="btn" href="#/academy/nac">' + escapeHtml({en:'Open Interactive NAC Policy & 802.1X Simulators →',uk:'Відкрити симулятори політик NAC та 802.1X →',pl:'Otwórz symulatory polityk NAC i 802.1X →'}[state.lang]) + '</a></p>' : ''}
      ${['catc-api-pagination-offset-count-truncation','catc-api-offline-mock-testing-secrets'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-pagination-validator/README.md" download>CatC Pagination Validator guide</a> <a class="btn" href="labs/catc-pagination-validator/validate_catc_pagination.py" download>validate_catc_pagination.py</a> <a class="btn" href="labs/catc-pagination-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-api-auth-token-tls-rbac','catc-api-core-endpoints-inventory-sites-health','catc-api-rate-limits-backoff-timeouts-retries'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-inventory-collector/README.md" download>4,000-Device Inventory Collector guide</a> <a class="btn" href="labs/catc-inventory-collector/collect_catc_inventory.py" download>collect_catc_inventory.py</a> <a class="btn" href="labs/catc-inventory-collector/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-logical-vs-physical-chassis-stack-svl','catc-interview-reachability-stack-reconciliation'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-logical-physical-reconciler/README.md" download>Logical-Physical Stack Reconciler guide</a> <a class="btn" href="labs/catc-logical-physical-reconciler/reconcile_logical_physical.py" download>reconcile_logical_physical.py</a> <a class="btn" href="labs/catc-logical-physical-reconciler/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-discovery-lifecycle-managed-states','catc-reachability-vs-partial-collection-triage'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-stack-svl-validator/README.md" download>StackWise &amp; SVL Validator guide</a> <a class="btn" href="labs/catc-stack-svl-validator/validate_stack_svl.py" download>validate_stack_svl.py</a> <a class="btn" href="labs/catc-stack-svl-validator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-swim-preflight-flash-stack-rommon','catc-swim-2000switch-campaign-wave-architecture'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-swim-readiness-engine/README.md" download>SWIM Readiness Engine guide</a> <a class="btn" href="labs/catc-swim-readiness-engine/evaluate_swim_readiness.py" download>evaluate_swim_readiness.py</a> <a class="btn" href="labs/catc-swim-readiness-engine/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-swim-golden-image-repository-compatibility','catc-swim-distribution-vs-activation-wan-math'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-swim-compliance-analyzer/README.md" download>SWIM Compliance Analyzer guide</a> <a class="btn" href="labs/catc-swim-compliance-analyzer/analyze_swim_compliance.py" download>analyze_swim_compliance.py</a> <a class="btn" href="labs/catc-swim-compliance-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-swim-rollback-boundaries-manual-recovery','catc-swim-post-upgrade-routing-l2-reconciliation'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-change-report-generator/README.md" download>SWIM Change Evidence Generator guide</a> <a class="btn" href="labs/catc-change-report-generator/generate_change_report.py" download>generate_change_report.py</a> <a class="btn" href="labs/catc-change-report-generator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-topology-physical-vs-logical-abstraction','catc-topology-stale-lldp-duplicates-speed-anomalies'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-topology-graph-builder/README.md" download>Topology Anomaly Builder guide</a> <a class="btn" href="labs/catc-topology-graph-builder/build_catc_topology.py" download>build_catc_topology.py</a> <a class="btn" href="labs/catc-topology-graph-builder/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-evidence-compliance-scoring-rules','catc-templates-standardization-vlan-ntp-syslog-radius','catc-composite-templates-preview-drift-rollback'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-multisite-config-compliance/README.md" download>Multisite Compliance Auditor guide</a> <a class="btn" href="labs/catc-multisite-config-compliance/check_multisite_compliance.py" download>check_multisite_compliance.py</a> <a class="btn" href="labs/catc-multisite-config-compliance/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-appliances-virtual-sizing-scale','catc-hierarchy-50site-10country-blueprint'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-capacity-dashboard-builder/README.md" download>50-Site Capacity Dashboard guide</a> <a class="btn" href="labs/catc-capacity-dashboard-builder/build_capacity_dashboard.py" download>build_capacity_dashboard.py</a> <a class="btn" href="labs/catc-capacity-dashboard-builder/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-assurance-historical-trends-ai-baselining'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-health-trend-analyzer/README.md" download>Health Trend Analyzer guide</a> <a class="btn" href="labs/catc-health-trend-analyzer/analyze_health_trends.py" download>analyze_health_trends.py</a> <a class="btn" href="labs/catc-health-trend-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-integ-multivendor-control-ecosystem','catc-integ-webhooks-events-siem-chatops'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-event-webhook-processor/README.md" download>Webhook Event Processor guide</a> <a class="btn" href="labs/catc-event-webhook-processor/process_catc_webhooks.py" download>process_catc_webhooks.py</a> <a class="btn" href="labs/catc-event-webhook-processor/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-ssot-data-owner-conflict-resolution','catc-portfolio-github-anonymization-architecture'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-netbox-reconciler/README.md" download>NetBox vs CatC Reconciler guide</a> <a class="btn" href="labs/catc-netbox-reconciler/reconcile_catc_netbox.py" download>reconcile_catc_netbox.py</a> <a class="btn" href="labs/catc-netbox-reconciler/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-integ-aruba-central-multivendor-normalization'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-aruba-central-normalizer/README.md" download>CatC + Aruba Normalizer guide</a> <a class="btn" href="labs/catc-aruba-central-normalizer/normalize_catc_aruba.py" download>normalize_catc_aruba.py</a> <a class="btn" href="labs/catc-aruba-central-normalizer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-lifecycle-upgrade-hardware-eol-refresh'].includes(topic.id) ? '<p><a class="btn" href="labs/catc-lifecycle-reporter/README.md" download>Hardware Lifecycle Reporter guide</a> <a class="btn" href="labs/catc-lifecycle-reporter/generate_lifecycle_report.py" download>generate_lifecycle_report.py</a> <a class="btn" href="labs/catc-lifecycle-reporter/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['catc-api-auth-token-tls-rbac','catc-api-pagination-offset-count-truncation','catc-api-async-tasks-polling-command-runner','catc-logical-vs-physical-chassis-stack-svl','catc-swim-preflight-flash-stack-rommon','catc-swim-distribution-vs-activation-wan-math','catc-swim-2000switch-campaign-wave-architecture','catc-topology-physical-vs-logical-abstraction','catc-topology-stale-lldp-duplicates-speed-anomalies','catc-evidence-compliance-scoring-rules'].includes(topic.id) ? '<p><a class="btn" href="#/academy/catalyst-center">' + escapeHtml({en:'Open Interactive Catalyst Center Workbench →',uk:'Відкрити стенд Catalyst Center →',pl:'Otwórz laboratorium Catalyst Center →'}[state.lang]) + '</a></p>' : ''}
      ${['wifi-rf-fspl-link-budget','wifi-rf-channel-widths-20-320mhz','wifi-rf-eu-etsi-regulatory-6ghz','wifi-rf-phy-vs-app-airtime','c9800-ops-wlan-policy-tags-profiles','c9800-ops-site-join-flex-tags','wifi-ts-sticky-roam-voice-drops','wifi-ts-ise-vlan-dhcp-dns-noinet','wifi-mig-50site-2000ap-cutover-waves'].includes(topic.id) ? '<p><a class="btn" href="#/academy/wireless">' + escapeHtml({en:'Open Interactive Wireless & RF Workbench →',uk:'Відкрити стенд Wireless та RF →',pl:'Otwórz warsztat Wireless & RF →'}[state.lang]) + '</a></p>' : ''}
      ${['wifi-mig-platform-feature-mapping','wifi-mig-ssid-security-vlan-mapping'].includes(topic.id) ? '<p><a class="btn" href="labs/wifi-ssid-policy-comparator/README.md" download>SSID Policy Comparator guide</a> <a class="btn" href="labs/wifi-ssid-policy-comparator/compare_ssid_policies.py" download>compare_ssid_policies.py</a> <a class="btn" href="labs/wifi-ssid-policy-comparator/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['c9800-ops-capwap-discovery-join','wifi-ts-ap-discovery-join-bootloop'].includes(topic.id) ? '<p><a class="btn" href="labs/wifi-ap-join-log-analyzer/README.md" download>AP Join Log Analyzer guide</a> <a class="btn" href="labs/wifi-ap-join-log-analyzer/analyze_ap_join_logs.py" download>analyze_ap_join_logs.py</a> <a class="btn" href="labs/wifi-ap-join-log-analyzer/sample_input.json" download>sample_input.json</a></p>' : ''}
      ${['sda5c4-arch-node-roles','sda5c4-underlay-mtu-9100','sda5c4-lisp-pubsub-vs-classic','sda5c4-vxlan-mtu-overhead-budget','sda5c4-policy-vn-macro-sgt-micro','sda5c4-border-fusion-router-vs-firewall','sda5c4-wlind-brownfield-coexistence-migration'].includes(topic.id) ? '<p><a class="btn" href="#/academy/sda">' + escapeHtml({en:'Open Interactive SD-Access Fabric Workbench →',uk:'Відкрити стенд SD-Access Fabric →',pl:'Otwórz warsztat SD-Access Fabric →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
${String(topic.id||'').startsWith('sdwan5d1-') ? '<p><a class="btn" href="#/academy/sdwan">' + escapeHtml({en:'Open Interactive SD-WAN Workbench (10 Tools) →',uk:'Відкрити стенд Catalyst SD-WAN (10 інструментів) →',pl:'Otwórz warsztat Catalyst SD-WAN (10 narzędzi) →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
${String(topic.id||'').startsWith('nx5d2a-') ? '<p><a class="btn" href="#/academy/nexus">' + escapeHtml({en:'Open Interactive Nexus & Data Center Workbench (8 Tools) →',uk:'Відкрити стенд Nexus та ЦОД (8 інструментів) →',pl:'Otwórz warsztat Nexus i Data Center (8 narzędzi) →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
${(String(topic.id||'').startsWith('evpn5d2b-') || ['vxlan-evpn-underlay-control-plane','vpc-anycast-vtep-border'].includes(topic.id)) ? '<p><a class="btn" href="#/academy/evpn">' + escapeHtml({en:'Open Interactive VXLAN & BGP EVPN Workbench (10 Tools) →',uk:'Відкрити стенд VXLAN та BGP EVPN (10 інструментів) →',pl:'Otwórz warsztat VXLAN i BGP EVPN (10 narzędzi) →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
${(String(topic.id||'').startsWith('ms5d2c-') || topic.id === 'nxos-msite') ? '<p><a class="btn" href="#/academy/multisite">' + escapeHtml({en:'Open Interactive EVPN Multi-Site, DCI & NDFC Workbench (10 Tools) →',uk:'Відкрити стенд EVPN Multi-Site, DCI та NDFC (10 інструментів) →',pl:'Otwórz warsztat EVPN Multi-Site, DCI i NDFC (10 narzędzi) →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
${(String(topic.id||'').startsWith('aci5d3-') || ['cisco-aci-multipod-l3out','aci-arp','aci-contract','aci-l3out'].includes(topic.id)) ? '<p><a class="btn" href="#/academy/aci">' + escapeHtml({en:'Open Interactive Cisco ACI Engineering Workbench (12 Tools) →',uk:'Відкрити стенд Cisco ACI (12 інструментів) →',pl:'Otwórz warsztat Cisco ACI (12 narzędzi) →'}[state.lang]) + '</a> <a class="btn" href="#/academy/lab-center">' + escapeHtml({en:'Lab Center →',uk:'Центр лабораторій →',pl:'Centrum laboratoriów →'}[state.lang]) + '</a></p>' : ''}
          <h2 class="topic-section-title"><span>${escapeHtml(t('secCli'))}</span></h2>
          <div class="cli-stack">
            ${topic.cliConfigs
              .map(
                (cfg, idx) => `
              <div class="cli-block">
                <div class="cli-block-header">
                  <div>
                    <strong>${escapeHtml(cfg.title || t('configTitleFallback', { n: idx + 1 }))}</strong>
                    ${cfg.platform ? `<span class="cli-platform">${escapeHtml(cfg.platform)}</span>` : ''}
                    <span class="cli-platform">${escapeHtml(window.commandContextLabel(cfg,state.lang))}</span>
                  </div>
                  ${cfg.file ? `<a class="btn" href="data:text/plain;charset=utf-8,${encodeURIComponent(cfg.code)}" download="${escapeHtml(cfg.file)}">${{en:'Download',pl:'Pobierz',uk:'Завантажити'}[state.lang]}</a>` : ''}
                  <button type="button" class="copy-btn" data-copy-index="${idx}">${escapeHtml(t('copy'))}</button>
                </div>
                <pre class="cli-pre"><code>${escapeHtml(cfg.code || '')}</code></pre>
                ${topic.expected && idx === 1 ? `<div class="cli-block-header">${{en:'Expected evidence · simulated',pl:'Oczekiwany wynik · symulacja',uk:'Очікуваний результат · симуляція'}[state.lang]}</div><pre class="cli-pre">${escapeHtml(topic.expected)}</pre>` : ''}
              </div>`
              )
              .join('')}
          </div>
        </section>
      `);
    }

    if (topic.comparisonTable) {
      const tbl = topic.comparisonTable;
      tocLinks.push({ id: 'sec-compare', label: t('tocCompare') });
      sectionsHtml.push(`
        <section id="sec-compare">
          <h2 class="topic-section-title"><span>⚖️ ${escapeHtml(tbl.title || t('secCompareDefault'))}</span></h2>
          <div class="table-wrap">
            <table class="data-table">
              ${
                Array.isArray(tbl.headers) && tbl.headers.length
                  ? `<thead><tr>${tbl.headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`
                  : ''
              }
              <tbody>
                ${tbl.rows
                  .map(row => `<tr>${(Array.isArray(row) ? row : []).map(cell => `<td>${escapeHtml(cell)}</td>`).join('')}</tr>`)
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>
      `);
    }

    if (topic.troubleshooting.length) {
      tocLinks.push({ id: 'sec-tshoot', label: t('tocTshoot', { count: topic.troubleshooting.length }) });
      sectionsHtml.push(`
        <section id="sec-tshoot">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secTshoot'))}</span></h2>
          <div class="accordion-list">
            ${topic.troubleshooting
              .map(
                (tr, idx) => `
              <details class="accordion-item"${idx === 0 ? ' open' : ''}>
                <summary class="accordion-summary">
                  <span>🚨 ${escapeHtml(tr.symptom || t('scenarioFallback', { n: idx + 1 }))}</span>
                  <span class="difficulty-badge">${escapeHtml(t('playbookBadge'))}</span>
                </summary>
                <div class="accordion-body">
                  ${
                    Array.isArray(tr.causes) && tr.causes.length
                      ? `<h4>${escapeHtml(t('likelyCauses'))}</h4><ul>${tr.causes.map(c => `<li>${escapeHtml(c)}</li>`).join('')}</ul>`
                      : ''
                  }
                  ${
                    Array.isArray(tr.resolution) && tr.resolution.length
                      ? `<h4>${escapeHtml(t('resolutionVerification'))}</h4><ol>${tr.resolution.map(r => `<li>${escapeHtml(r)}</li>`).join('')}</ol>`
                      : ''
                  }
                </div>
              </details>`
              )
              .join('')}
          </div>
        </section>
      `);
    }

    if (topic.interviewQA.length) {
      tocLinks.push({ id: 'sec-qa', label: t('tocQa', { count: topic.interviewQA.length }) });
      sectionsHtml.push(`
        <section id="sec-qa">
          <h2 class="topic-section-title">
            <span>${escapeHtml(t('secQa'))}</span>
            <button type="button" class="btn" id="toggle-all-qa-btn" style="padding:4px 10px;font-size:11px">${escapeHtml(t('expandAll'))}</button>
          </h2>
          <div class="accordion-list" id="topic-qa-list">
            ${topic.interviewQA
              .map(
                (qa, idx) => `
              <details class="accordion-item">
                <summary class="accordion-summary">
                  <span>Q${idx + 1}: ${escapeHtml(qa.q || '')}</span>
                  <span class="difficulty-badge">${escapeHtml(qa.difficulty || topic.level)}</span>
                </summary>
                <div class="accordion-body" style="white-space:pre-line">${escapeHtml(qa.a || '')}</div>
              </details>`
              )
              .join('')}
          </div>
        </section>
      `);
    }

    if (topic.labExercise) {
      const lab = topic.labExercise;
      const labBlob = [topic.id, topic.platform || '', lab.title || '', ...(lab.steps || []), ...(topic.cliConfigs || []).map(c => (c.file || '') + ' ' + (c.platform || ''))].join(' ').toLowerCase();
      let labClass = 'Simulated troubleshooting exercise';
      if (topic.cliConfigs.some(c => c.file && /\.(py|js|cjs|sh)$/i.test(c.file)) || /\b(packet_lab|containerlab|python)\b/.test(labBlob)) {
        labClass = /\b(containerlab|frr|vm-series|eve-ng|gns3|cml)\b/.test(labBlob)
          ? 'Virtual appliance laboratory'
          : 'Executable laboratory';
      } else if (/\b(hardware|uadp|np7|dom|otdr|stackwise|poe|vsx|physical)\b/.test(labBlob)) {
        labClass = 'Hardware-dependent laboratory';
      } else if (topic.designBrief || /\b(architecture|whiteboard|design|matrix)\b/.test(labBlob)) {
        labClass = 'Architecture worksheet';
      }
      tocLinks.push({ id: 'sec-lab', label: t('tocLab') });
      sectionsHtml.push(`
        <section id="sec-lab">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secLab'))}</span> <span class="cli-platform">${escapeHtml(labClass)}</span></h2>
          <div class="lab-card">
            <div class="lab-title">${escapeHtml(lab.title || t('labDefaultTitle'))}</div>
            <div class="lab-cols">
              <div>
                <h4>${escapeHtml(t('labObjectives'))}</h4>
                <ul>${(lab.objectives || []).map(o => `<li>${escapeHtml(o)}</li>`).join('')}</ul>
              </div>
              <div>
                <h4>${escapeHtml(t('labSteps'))}</h4>
                <ol>${(lab.steps || []).map(s => `<li>${escapeHtml(s)}</li>`).join('')}</ol>
              </div>
            </div>
          </div>
        </section>
      `);
    }

    const phaseExtensions = (window.PHASE_CASES || []).slice(8).filter(c => c.topic === topic.id);
    if (phaseExtensions.length) {
      const langObj = (state.lang !== 'en' && window.LEARNING_I18N && window.LEARNING_I18N[state.lang]) || {};
      const pcMap = langObj.phaseCases || {};
      const pcByTitle = langObj.phaseCasesByTitle || {};
      const pcUi = langObj.phaseIncidentUi || {};
      const secHeading = (pcUi.sectionHeading || '🔬 Cross-Vendor Production Incident Investigation ({count})').replace('{count}', String(phaseExtensions.length));
      const tocPcLabel = (pcUi.tocLabel || 'Production Incidents ({count})').replace('{count}', String(phaseExtensions.length));
      tocLinks.push({ id: 'sec-phase-incidents', label: tocPcLabel });
      sectionsHtml.push(`
        <section id="sec-phase-incidents">
          <h2 class="topic-section-title"><span>${escapeHtml(secHeading)}</span></h2>
          <div class="accordion-list">
            ${phaseExtensions.map((pc, idx) => {
              const ov = pcMap[`${pc.topic}::${pc.title}`] || pcByTitle[pc.title] || pcMap[pc.topic] || {};
              return `
              <article class="lab-card" style="margin-bottom:14px">
                <div class="lab-title">${idx + 1}. ${escapeHtml(ov.title || pc.title)}</div>
                <div class="meta-pills" style="margin-bottom:10px">
                  <span class="meta-pill">${escapeHtml(ov.platform || pc.platform || '')}</span>
                  <span class="meta-pill">${escapeHtml(ov.status || pc.status || 'Simulated incident')}</span>
                </div>
                <p class="overview-text"><strong>${escapeHtml(pcUi.businessImpact || 'Business Impact:')}</strong> ${escapeHtml(ov.impact || pc.impact)}</p>
                <p class="overview-text"><strong>${escapeHtml(pcUi.topology || 'Topology:')}</strong> ${escapeHtml(ov.topology || pc.topology)}</p>
                <p class="overview-text"><strong>${escapeHtml(pcUi.symptoms || 'Initial Symptoms:')}</strong> ${escapeHtml(ov.symptoms || pc.symptoms)}</p>
                <p class="overview-text"><strong>${escapeHtml(pcUi.risk || 'Operational Risk:')}</strong> ${escapeHtml(ov.risk || pc.risk)}</p>
                <div class="cli-block" style="margin:10px 0">
                  <div class="cli-block-header"><strong>${escapeHtml(pcUi.configOutput || 'Configuration & Scope')}</strong></div>
                  <pre class="cli-pre"><code>${escapeHtml(pc.config)}</code></pre>
                </div>
                <div class="cli-block" style="margin:10px 0">
                  <div class="cli-block-header"><strong>${escapeHtml(pcUi.evidenceOutput || 'Representative Command Output (Simulated Evidence)')}</strong></div>
                  <pre class="cli-pre"><code>${escapeHtml(pc.output)}</code></pre>
                </div>
                <p class="overview-text"><strong>${escapeHtml(pcUi.packetFlow || 'Packet Flow:')}</strong> ${escapeHtml(ov.flow || pc.flow)}</p>
                <p class="overview-text"><strong>${escapeHtml(pcUi.hypotheses || 'Competing Hypotheses:')}</strong> ${escapeHtml(ov.hypotheses || pc.hypotheses)}</p>
                <p class="overview-text" style="white-space:pre-line"><strong>${escapeHtml(pcUi.workflow || 'Investigation Workflow:')}</strong>\n${escapeHtml(ov.workflow || pc.workflow)}</p>
                <details class="accordion-item" style="margin-top:10px">
                  <summary class="accordion-summary">
                    <span>${escapeHtml(pcUi.revealSummary || 'Reveal Root Cause, Corrective Action, Rollback, Validation & Interview Follow-Up')}</span>
                    <span class="difficulty-badge">${escapeHtml(pcUi.investigateBadge || 'Investigate First')}</span>
                  </summary>
                  <div class="accordion-body">
                    <p><strong>${escapeHtml(pcUi.rootCause || 'Root Cause:')}</strong> ${escapeHtml(ov.cause || pc.cause)}</p>
                    <p><strong>${escapeHtml(pcUi.fix || 'Corrective Action:')}</strong> ${escapeHtml(ov.fix || pc.fix)}</p>
                    <p><strong>${escapeHtml(pcUi.rollback || 'Rollback Plan:')}</strong> ${escapeHtml(ov.rollback || pc.rollback)}</p>
                    <p><strong>${escapeHtml(pcUi.validate || 'Service Restoration Validation:')}</strong> ${escapeHtml(ov.validate || pc.validate)}</p>
                    <p><strong>${escapeHtml(pcUi.prevent || 'Preventive Measures:')}</strong> ${escapeHtml(ov.prevent || pc.prevent)}</p>
                    <p><strong>${escapeHtml(pcUi.followupQuestions || 'Interview Follow-Up Questions:')}</strong> ${escapeHtml(ov.questions || pc.questions)}</p>
                    <p><a class="doc-link-chip" href="${escapeHtml(sanitizeUrl(pc.source))}" target="_blank" rel="noopener noreferrer">${escapeHtml(pcUi.officialRef || '📄 Official Reference ↗')}</a></p>
                  </div>
                </details>
              </article>`;
            }).join('')}
          </div>
        </section>
      `);
    }

    if (topic.references.length) {
      tocLinks.push({ id: 'sec-refs', label: t('tocRefs') });
      sectionsHtml.push(`
        <section id="sec-refs">
          <h2 class="topic-section-title"><span>${escapeHtml(t('secRefs'))}</span></h2>
          <div class="docs-links">
            ${topic.references
              .map(r => `<a class="doc-link-chip" href="${escapeHtml(sanitizeUrl(r.url))}" target="_blank" rel="noopener noreferrer">📄 ${escapeHtml(r.label)} ↗</a>`)
              .join('')}
          </div>
        </section>
      `);
    }

    const byTopicId = new Map(state.topicEntries.map(e => [e.topic.id, e]));
    const relatedIds = [];
    const subIdx = subcategory.topics.findIndex(x => x.id === topic.id);
    if (subIdx > 0) relatedIds.push({ id: subcategory.topics[subIdx - 1].id, role: 'prereq' });
    for (const r of [...(window.PAN_PATH || []), ...(window.WEEKS || [])]) {
      if (Array.isArray(r.readings) && r.readings.includes(topic.id)) {
        for (const id of r.readings) if (id !== topic.id) relatedIds.push({ id, role: 'pair' });
      }
    }
    const matchedGlossary = (window.CROSS_VENDOR_GLOSSARY || []).filter(g => (g.topics || []).includes(topic.id));
    for (const g of matchedGlossary) {
      for (const id of g.topics || []) if (id !== topic.id) relatedIds.push({ id, role: 'cross' });
    }
    const seenRelated = new Set();
    const relatedLinks = [];
    for (const item of relatedIds) {
      if (seenRelated.has(item.id)) continue;
      const targetEntry = byTopicId.get(item.id);
      if (!targetEntry) continue;
      seenRelated.add(item.id);
      relatedLinks.push({ entry: targetEntry, role: item.role });
      if (relatedLinks.length >= 6) break;
    }
    if (relatedLinks.length || matchedGlossary.length) {
      const langIdx = ['en', 'pl', 'uk'].indexOf(state.lang);
      const secTitle = ['Prerequisites & Related Topics', 'Wymagania wstępne i powiązane tematy', 'Передумови та пов’язані теми'][langIdx];
      const tocLabel = ['Related', 'Powiązane', 'Пов’язані'][langIdx];
      const roleLabels = {
        prereq: ['Prerequisite', 'Poprzedni krok', 'Передумова'][langIdx],
        pair: ['Paired Module', 'Moduł powiązany', 'Пов’язаний модуль'][langIdx],
        cross: ['Cross-Vendor', 'Międzyvendorowy', 'Міжвендорний'][langIdx]
      };
      tocLinks.push({ id: 'sec-related', label: tocLabel });
      sectionsHtml.push(`
        <section id="sec-related">
          <h2 class="topic-section-title"><span>🔗 ${escapeHtml(secTitle)}</span></h2>
          <div class="docs-links">
            ${relatedLinks.map(({ entry: re, role }) => {
              const rTopic = getLocalizedTopic(re.vendor.id, re.topic);
              const rVendor = getLocalizedVendor(re.vendor);
              return `<a class="doc-link-chip" href="${escapeHtml(re.route)}"><strong>${escapeHtml(roleLabels[role])}:</strong> ${escapeHtml(rVendor.shortCode)} · ${escapeHtml(rTopic.title)}</a>`;
            }).join('')}
            ${matchedGlossary.length ? `<a class="doc-link-chip" href="#/academy/library/glossary">📖 ${escapeHtml(['Technical Glossary', 'Słownik techniczny', 'Технічний глосарій'][langIdx])}: ${escapeHtml(matchedGlossary.map(g => g.term).slice(0, 2).join(', '))}</a>` : ''}
          </div>
        </section>
      `);
    }

    const prevTitle = prevEntry ? getLocalizedTopic(prevEntry.vendor.id, prevEntry.topic).title : '';
    const nextTitle = nextEntry ? getLocalizedTopic(nextEntry.vendor.id, nextEntry.topic).title : '';

    const pagerHtml = `
      <nav class="topic-pager" aria-label="Topic pagination">
        ${
          prevEntry
            ? `<a class="pager-btn" href="${prevEntry.route}">
                 <span class="pager-dir">${escapeHtml(t('prevTopic'))}</span>
                 <span class="pager-title">${escapeHtml(prevTitle)}</span>
               </a>`
            : '<div></div>'
        }
        ${
          nextEntry
            ? `<a class="pager-btn next" href="${nextEntry.route}">
                 <span class="pager-dir">${escapeHtml(t('nextTopic'))}</span>
                 <span class="pager-title">${escapeHtml(nextTitle)}</span>
               </a>`
            : ''
        }
      </nav>
    `;

    dom.main.innerHTML = `
      <article class="topic-article">
        <div class="card-accent" style="background:linear-gradient(90deg, ${vendor.accentColor}, #0044aa)"></div>
        <header class="topic-header">
          <div class="topic-header-top">
            <div>
              <div class="meta-pills" style="margin-top:0;margin-bottom:8px">
                <span class="meta-pill">${escapeHtml(lv.icon)} ${escapeHtml(lv.shortCode)}</span>
                <span class="meta-pill">${escapeHtml(lc.name)}</span>
                <span class="meta-pill">${escapeHtml(t('levelLabel', { level: topic.level }))}</span>
                <span class="meta-pill">⏱ ${escapeHtml(topic.studyTime)}</span>
              </div>
              <h1 class="topic-title">${escapeHtml(topic.title)}</h1>
            </div>
            <div class="topic-actions">
              <button type="button" id="topic-complete-btn" class="btn btn-success${isDone ? ' active' : ''}" data-topic-key="${escapeHtml(key)}">
                ${escapeHtml(isDone ? t('completedBtn') : t('markComplete'))}
              </button>
              <button type="button" id="topic-bookmark-btn" class="btn btn-warning${isBookmarked ? ' active' : ''}" data-topic-key="${escapeHtml(key)}">
                ${escapeHtml(isBookmarked ? t('bookmarkedBtn') : t('bookmarkBtn'))}
              </button>
            </div>
          </div>
          ${tagsHtml ? `<div class="topic-tags">${tagsHtml}</div>` : ''}
        </header>

        ${
          tocLinks.length
            ? `<nav class="topic-toc" aria-label="Topic sections">
                 ${tocLinks.map(l => `<button type="button" class="toc-pill" data-scroll-to="${l.id}">${escapeHtml(l.label)}</button>`).join('')}
               </nav>`
            : ''
        }

        <div class="topic-body">
          <details class="academy">
            <summary>${{en:'Personal notes',pl:'Moje notatki',uk:'Особисті нотатки'}[state.lang]}</summary>
            <textarea id="topic-notes" rows="4" aria-label="${escapeHtml(topic.title)}"></textarea>
          </details>
          ${sectionsHtml.join('')}
        </div>
      </article>
      ${pagerHtml}
    `;

    const notes = dom.main.querySelector('#topic-notes');
    const recordKey = 'topic:' + key;
    notes.value = loadJson('sne_academy_v1', {})?.[recordKey] || '';
    notes.oninput = () => {
      try {
        const data = loadJson('sne_academy_v1', {}) || {};
        data[recordKey] = notes.value;
        localStorage.setItem('sne_academy_v1', JSON.stringify(data));
      } catch { showToast('Notes could not be saved'); }
    };

    // Wire copy buttons using exact raw code strings from topic.cliConfigs
    dom.main.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-copy-index'));
        const cfg = topic.cliConfigs[idx];
        if (!cfg) return;
        copyTextToClipboard(cfg.code || '', btn);
      });
    });

    const completeBtn = document.getElementById('topic-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', () => {
        toggleTopicCompleted(key);
        renderTopicDeepDive(entry);
        renderSidebar({ vendor, category, subcategory, topic: entry.topic });
      });
    }

    const bookmarkBtn = document.getElementById('topic-bookmark-btn');
    if (bookmarkBtn) {
      bookmarkBtn.addEventListener('click', () => {
        toggleTopicBookmark(key);
        renderTopicDeepDive(entry);
        renderSidebar({ vendor, category, subcategory, topic: entry.topic });
      });
    }

    dom.main.querySelectorAll('[data-scroll-to]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-scroll-to'));
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const toggleAllBtn = document.getElementById('toggle-all-qa-btn');
    const qaList = document.getElementById('topic-qa-list');
    if (toggleAllBtn && qaList) {
      toggleAllBtn.addEventListener('click', () => {
        const items = Array.from(qaList.querySelectorAll('details'));
        const allOpen = items.every(d => d.open);
        items.forEach(d => {
          d.open = !allOpen;
        });
        toggleAllBtn.textContent = allOpen ? t('expandAll') : t('collapseAll');
      });
    }
  }

  function copyTextToClipboard(text, btn) {
    const markCopied = () => {
      btn.textContent = t('copied');
      btn.classList.add('copied');
      showToast(t('copyToast'));
      setTimeout(() => {
        btn.textContent = t('copy');
        btn.classList.remove('copied');
      }, 1800);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => fallbackCopy(text, markCopied));
    } else {
      fallbackCopy(text, markCopied);
    }
  }

  function fallbackCopy(text, onSuccess) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onSuccess();
    } catch (_) {
      showToast(t('copyFailToast'));
    } finally {
      document.body.removeChild(ta);
    }
  }

  // --------------------------------------------------------------------------
  // 14. SEARCH RESULTS VIEW
  // --------------------------------------------------------------------------
  function renderSearchResultsView(matches,limit=80) {
    const q = state.searchQuery.trim();
    const extras=[];
    if(q && state.activeFilter==='all'){
      const find=(track,index,title,body)=>{
        if((title+' '+body).toLowerCase().includes(q.toLowerCase()))extras.push(
          `<a class="search-result-card" href="#/academy/${track}/${index}"><strong>${highlightMatches(title,q)}</strong><p>${highlightMatches(extractSnippet(body,q.toLowerCase()),q)}</p></a>`)
      }
      window.ROLE_DECK.forEach(([g,p,a],i)=>find('role',i,g,p+' '+a))
      window.PAN_PATH.forEach((r,i)=>find('pan',i,r.title,[r.lesson,r.task,r.check].join(' ')))
      window.WEEKS.forEach((r,i)=>find('weeks',i,r.title,[r.lesson,r.task,r.check].join(' ')))
      window.INTERVIEW_PANELS.forEach(p=>find('panels',p.id,p.title,p.brief+' '+p.answer))
    }
    const filterTitleMap = {
      all: t('searchFilterAll'),
      vendors: t('searchFilterVendors'),
      core: t('searchFilterCore'),
      bookmarked: t('searchFilterBookmarked'),
      unstudied: t('searchFilterUnstudied')
    };

    const heading = q
      ? t('searchForHeading', { query: q })
      : filterTitleMap[state.activeFilter] || t('searchFilterAll');

    if (!matches.length && !extras.length) {
      dom.main.innerHTML = `
        <div class="section-header">
          <h1 class="section-title">${escapeHtml(heading)}</h1>
          <div class="section-line"></div>
          <span class="section-count">0</span>
        </div>
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <p>${escapeHtml(t('searchNoMatches'))}</p>
          <p style="margin-top:14px">
            <button type="button" class="btn btn-primary" id="reset-search-filters-btn">${escapeHtml(t('searchClearFilters'))}</button>
          </p>
        </div>
      `;
      const resetBtn = document.getElementById('reset-search-filters-btn');
      if (resetBtn) resetBtn.addEventListener('click', resetSearchAndFilters);
      return;
    }

    const cardsHtml = matches
      .slice(0, limit)
      .map(({ entry, matchLabel, snippetRaw }) => {
        const isDone = state.completed.has(entry.key);
        const isBookmarked = state.bookmarks.has(entry.key);
        const lv = getLocalizedVendor(entry.vendor);
        const lc = getLocalizedCategory(entry.vendor.id, entry.category);
        const ls = getLocalizedSubcategory(entry.vendor.id, entry.subcategory);
        const lt = getLocalizedTopic(entry.vendor.id, entry.topic);

        return `
          <a href="${entry.route}" class="search-result-card">
            <div class="search-result-path">
              ${escapeHtml(lv.icon)} ${escapeHtml(lv.shortCode)} › ${escapeHtml(lc.name)} › ${escapeHtml(ls.name)}
              · <strong style="color:var(--accent)">${escapeHtml(t('searchMatchPrefix', { field: matchLabel }))}</strong>
            </div>
            <div class="search-result-title">
              <span>${highlightMatches(lt.title, q)}</span>
              <span style="font-size:12px;font-family:var(--font-mono)">
                ${isBookmarked ? '★ ' : ''}${isDone ? `<span style="color:var(--success)">${escapeHtml(t('searchDoneBadge'))}</span>` : escapeHtml(lt.studyTime)}
              </span>
            </div>
            <div class="search-snippet">${highlightMatches(snippetRaw, q)}</div>
          </a>`;
      })
      .join('');

    const countText = t('searchFound', { count: matches.length });

    dom.main.innerHTML = `
      <div class="section-header">
        <h1 class="section-title">${escapeHtml(heading)}</h1>
        <div class="section-line"></div>
        <span class="section-count">${escapeHtml(countText)}</span>
      </div>
      ${extras.length?`<details class="academy" ${matches.length?'':'open'}><summary>${escapeHtml(document.getElementById('academy-nav').textContent)} · ${extras.length}</summary>${extras.join('')}</details>`:''}
      <div class="search-results-list">${cardsHtml}</div>
      ${matches.length>limit?`<button id="more-results" class="btn">${{en:'Show more',pl:'Pokaż więcej',uk:'Показати ще'}[state.lang]} · ${limit}/${matches.length}</button>`:''}
    `;
    const more=document.getElementById('more-results');
    if(more)more.onclick=()=>{
      renderSearchResultsView(matches,limit+80);
      dom.main.querySelectorAll('.search-results-list a')[limit]?.focus();
    };
  }

  function resetSearchAndFilters() {
    state.searchQuery = '';
    state.activeFilter = 'all';
    dom.searchInput.value = '';
    dom.filterGroup.querySelectorAll('.filter-chip').forEach(c => {
      const isAll = c.getAttribute('data-filter') === 'all';
      c.classList.toggle('active', isAll);
      c.setAttribute('aria-pressed', String(isAll));
    });
    renderApp();
  }

  // --------------------------------------------------------------------------
  // 15. 12-WEEK STUDY ROADMAP VIEW
  // --------------------------------------------------------------------------
  function resolveRoadmapItem(item, weekNum, idx) {
    if (item && item.vendorId && item.topicId) {
      const exact = state.topicByKey.get(makeTopicKey(item.vendorId, item.topicId));
      if (exact) return { key: exact.key, entry: exact };
    }
    if (item && item.topicId && state.topicByIdFallback.has(item.topicId)) {
      const fallback = state.topicByIdFallback.get(item.topicId);
      return { key: fallback.key, entry: fallback };
    }
    if (item && item.vendorId && item.categoryId && item.subcategoryId && item.topicId) {
      return {
        key: makeTopicKey(item.vendorId, item.topicId),
        entry: null,
        route: topicRoute(item.vendorId, item.categoryId, item.subcategoryId, item.topicId)
      };
    }
    return {
      key: `roadmap::w${weekNum}::${idx}`,
      entry: null,
      route: null
    };
  }

  function renderRoadmapView() {
    const roadmap = getLocalizedRoadmap();
    if (!roadmap) {
      dom.main.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🗺️</div>
          <p>${escapeHtml(t('roadmapNotLoaded'))}</p>
          <p style="margin-top:14px"><a href="#/home" class="btn btn-primary">${escapeHtml(t('returnHomeBtn'))}</a></p>
        </div>`;
      return;
    }

    let totalItems = 0;
    let doneItems = 0;

    const phasesHtml = roadmap.phases
      .map(phase => {
        const weeksHtml = phase.weeks
          .map(wk => {
            const items = Array.isArray(wk.items) ? wk.items : [];
            const itemsHtml = items
              .map((item, idx) => {
                const resolved = resolveRoadmapItem(item, wk.week, idx);
                const isDone = state.completed.has(resolved.key);
                totalItems++;
                if (isDone) doneItems++;

                const jumpRoute = resolved.entry ? resolved.entry.route : resolved.route;
                const fallbackTitle = resolved.entry
                  ? getLocalizedTopic(resolved.entry.vendor.id, resolved.entry.topic).title
                  : item.topicId || t('studyModuleFallback');
                const labelText = item.label || fallbackTitle;

                return `
                  <li class="roadmap-item${isDone ? ' done' : ''}">
                    <label class="roadmap-check-label">
                      <input type="checkbox" class="roadmap-checkbox" data-topic-key="${escapeHtml(resolved.key)}"${isDone ? ' checked' : ''}>
                      <span class="roadmap-item-text">${escapeHtml(labelText)}${item.estHours ? ` <span style="color:var(--text-muted);font-family:var(--font-mono)">(${escapeHtml(item.estHours)}h)</span>` : ''}</span>
                    </label>
                    ${jumpRoute ? `<a href="${escapeHtml(jumpRoute)}" class="roadmap-jump">${escapeHtml(t('openBtn'))} ↗</a>` : ''}
                  </li>`;
              })
              .join('');

            const outcomesHtml =
              Array.isArray(wk.outcomes) && wk.outcomes.length
                ? `<div style="font-size:12px;color:var(--text-muted)">
                     <strong>${escapeHtml(t('roadmapOutcomes'))}</strong> ${escapeHtml(wk.outcomes.join(' · '))}
                   </div>`
                : '';

            return `
              <article class="week-card">
                <div class="week-card-head">
                  <div>
                    <span class="week-badge">${escapeHtml(t('roadmapWeekBadge', { n: wk.week }))}</span>
                    <h3 class="week-title">${escapeHtml(wk.title || '')}</h3>
                  </div>
                  <span class="meta-pill">${escapeHtml(wk.hours || roadmap.weeklyHoursTarget)}h</span>
                </div>
                <p class="week-focus">${escapeHtml(wk.focus || '')}</p>
                <ul class="roadmap-items">${itemsHtml}</ul>
                ${outcomesHtml}
              </article>`;
          })
          .join('');

        return `
          <section class="roadmap-phase">
            <div class="phase-header">
              <div class="phase-title">${escapeHtml(phase.name)} ${phase.weeksRange ? `<span style="color:var(--accent);font-family:var(--font-mono);font-size:13px">(${escapeHtml(phase.weeksRange)})</span>` : ''}</div>
              ${phase.goal ? `<p class="phase-goal">${escapeHtml(phase.goal)}</p>` : ''}
            </div>
            <div class="weeks-grid">${weeksHtml}</div>
          </section>`;
      })
      .join('');

    const pct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

    dom.main.innerHTML = `
      <section class="view-banner">
        <div class="card-accent" style="background:linear-gradient(90deg, #00ccff, #00cc66)"></div>
        <div class="view-banner-body">
          <div class="view-banner-top">
            <div>
              <h1 class="view-title">🗺️ ${escapeHtml(roadmap.title)}</h1>
              <p class="view-subtitle">${escapeHtml(roadmap.subtitle)}</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn" id="reset-roadmap-btn">${escapeHtml(t('roadmapResetBtn'))}</button>
              <a href="#/home" class="btn btn-primary">${escapeHtml(t('roadmapHomeBtn'))}</a>
            </div>
          </div>
          <div class="meta-pills">
            <span class="meta-pill">${escapeHtml(t('roadmapWeeksLabel', { count: roadmap.totalWeeks }))}</span>
            <span class="meta-pill">${escapeHtml(t('roadmapTargetLabel', { hours: roadmap.weeklyHoursTarget }))}</span>
            <span class="meta-pill">${escapeHtml(t('roadmapSyncedLabel', { done: doneItems, total: totalItems, pct }))}</span>
          </div>
          <div class="progress-track" style="margin-top:12px">
            <div class="progress-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </section>
      ${phasesHtml}
    `;

    dom.main.querySelectorAll('.roadmap-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        const key = cb.getAttribute('data-topic-key');
        if (!key) return;
        if (cb.checked) state.completed.add(key);
        else state.completed.delete(key);
        saveJson(STORAGE_KEYS.completed, Array.from(state.completed));
        updateGlobalStatsUI();
        renderRoadmapView();
      });
    });

    const resetBtn = document.getElementById('reset-roadmap-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (window.confirm(t('roadmapConfirmReset'))) {
          state.completed.clear();
          saveJson(STORAGE_KEYS.completed, []);
          updateGlobalStatsUI();
          renderRoadmapView();
          showToast(t('roadmapResetToast'));
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 16. INTERVIEW DRILL MODE
  // --------------------------------------------------------------------------
  function buildDrillQueue(shuffle = false) {
    const { vendorId, difficulty, mode } = state.drill;
    let pool = state.qaPool.filter(item => {
      if (vendorId !== 'all' && item.vendor.id !== vendorId) return false;
      if (difficulty !== 'all' && String(item.difficulty).toLowerCase() !== difficulty.toLowerCase()) return false;
      if (mode === 'review') return state.drillStatus[item.qaKey] === 'reviewAgain';
      return true;
    });

    if (mode === 'smart') {
      const rank = status => (status === 'reviewAgain' ? 1 : status === 'gotIt' ? 2 : 0);
      pool = pool.slice().sort((a, b) => rank(state.drillStatus[a.qaKey]) - rank(state.drillStatus[b.qaKey]));
    }

    if (shuffle) {
      pool = pool.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }

    state.drill.queue = pool;
    state.drill.index = 0;
    state.drill.revealed = false;
  }

  function renderDrillDebrief(current) {
    const topic=current.topic
    const issue=topic.troubleshooting[0]
    if (!issue) return ''
    const lang=state.drill.english?'en':state.lang
    const labels={
      en:['Production follow-up','What would you test first?','Compare the diagnosis','Score one point each for a defensible mechanism, a test with an expected observation and a safe next action.','Related question'],
      pl:['Przykład z praktyki','Co sprawdzisz najpierw?','Porównaj diagnozę','Przyznaj po jednym punkcie za wyjaśnienie mechanizmu, test z oczekiwanym wynikiem i bezpieczne działanie.','Powiązane pytanie'],
      uk:['Практичний приклад','Що перевірите спочатку?','Порівняйте діагноз','Додайте по балу за пояснення механізму, тест з очікуваним результатом і безпечну дію.','Пов’язане запитання']
    }[lang]
    const i=topic.interviewQA.findIndex(q=>q.q===current.q)
    const follow=topic.interviewQA[(i+1)%topic.interviewQA.length]
    return `<details class="drill-answer-box" id="drill-case">
      <summary>${labels[0]}</summary><p>${escapeHtml(topic.overview)}</p>
      <p>${escapeHtml(issue.symptom)} ${labels[1]}</p>
      <details><summary>${labels[2]}</summary><p>${escapeHtml(issue.causes.join(' '))}</p>
      <ol>${issue.resolution.map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ol></details>
      ${topic.interviewQA.length>1?`<p>${labels[4]} · ${escapeHtml(follow.q)}</p>`:''}
      <p>${labels[3]}</p><a href="${escapeHtml(current.route)}">${escapeHtml(topic.title)}</a></details>`
  }

  function renderDrillView() {
    if (!state.qaPool.length) {
      dom.main.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🎯</div>
          <p>${escapeHtml(t('drillNoQuestions'))}</p>
          <p style="margin-top:14px"><a href="#/home" class="btn btn-primary">${escapeHtml(t('returnHomeBtn'))}</a></p>
        </div>`;
      return;
    }

    if (!state.drill.queue.length) {
      buildDrillQueue(false);
    }

    const difficulties = Array.from(new Set(state.qaPool.map(q => q.difficulty))).sort();
    const gotItTotal = Object.values(state.drillStatus).filter(v => v === 'gotIt').length;
    const reviewAgainTotal = Object.values(state.drillStatus).filter(v => v === 'reviewAgain').length;

    const current = state.drill.queue[state.drill.index] || null;

    const controlsHtml = `
      <section class="drill-controls" aria-label="Interview drill filters and counters">
        <div class="drill-filters">
          <label for="drill-vendor" class="sr-only">Filter by vendor</label>
          <select id="drill-vendor" class="drill-select">
            <option value="all"${state.drill.vendorId === 'all' ? ' selected' : ''}>${escapeHtml(t('drillAllDomains', { count: state.qaPool.length }))}</option>
            ${state.vendors
              .map(v => {
                const lv = getLocalizedVendor(v);
                return `<option value="${escapeHtml(v.id)}"${state.drill.vendorId === v.id ? ' selected' : ''}>${escapeHtml(lv.shortCode)} — ${escapeHtml(lv.name)}</option>`;
              })
              .join('')}
          </select>

          <label for="drill-difficulty" class="sr-only">Filter by difficulty</label>
          <select id="drill-difficulty" class="drill-select">
            <option value="all"${state.drill.difficulty === 'all' ? ' selected' : ''}>${escapeHtml(t('drillAllLevels'))}</option>
            ${difficulties.map(d => `<option value="${escapeHtml(d)}"${state.drill.difficulty === d ? ' selected' : ''}>${escapeHtml(d)}</option>`).join('')}
          </select>

          <label for="drill-mode" class="sr-only">Drill order</label>
          <select id="drill-mode" class="drill-select">
            <option value="smart"${state.drill.mode === 'smart' ? ' selected' : ''}>${escapeHtml(t('drillSmart'))}</option>
            <option value="all"${state.drill.mode === 'all' ? ' selected' : ''}>${escapeHtml(t('drillAllMatching'))}</option>
            <option value="review"${state.drill.mode === 'review' ? ' selected' : ''}>${escapeHtml(t('drillReviewOnly'))}</option>
          </select>

          <button type="button" class="btn" id="drill-shuffle-btn">${escapeHtml(t('drillShuffle'))}</button>
          <label><input id="drill-english" type="checkbox" ${state.drill.english?'checked':''}> ${{en:'English questions and answers',pl:'Pytania i odpowiedzi po angielsku',uk:'Запитання та відповіді англійською'}[state.lang]}</label>
        </div>

        <div class="drill-counters">
          <span class="counter-pill" style="color:var(--success)">${escapeHtml(t('drillGotItCounter', { count: gotItTotal }))}</span>
          <span class="counter-pill" style="color:var(--warning)">${escapeHtml(t('drillReviewCounter', { count: reviewAgainTotal }))}</span>
          <span class="counter-pill">${escapeHtml(t('drillDeckCounter', { current: state.drill.queue.length ? state.drill.index + 1 : 0, total: state.drill.queue.length }))}</span>
          <button type="button" class="btn" id="drill-reset-btn" style="padding:4px 10px;font-size:11px">${escapeHtml(t('drillResetStats'))}</button>
        </div>
      </section>
    `;

    let cardHtml = '';
    if (!current) {
      cardHtml = `
        <div class="empty-state">
          <div class="empty-state-icon">✅</div>
          <p>${escapeHtml(t('drillEmpty'))}</p>
          <p style="margin-top:14px">
            <button type="button" class="btn btn-primary" id="drill-show-all-btn">${escapeHtml(t('drillShowAll'))}</button>
          </p>
        </div>`;
    } else {
      const currentStatus = state.drillStatus[current.qaKey] || 'unseen';
      const statusText =
        currentStatus === 'gotIt'
          ? t('drillStatusGotIt')
          : currentStatus === 'reviewAgain'
            ? t('drillStatusReview')
            : t('drillStatusUnseen');

      cardHtml = `
        <article class="drill-card">
          <div class="card-accent" style="background:linear-gradient(90deg, ${current.vendor.accentColor}, #0044aa)"></div>
          <div class="drill-card-body">
            <div class="card-header" style="margin-bottom:4px">
              <div class="meta-pills" style="margin-top:0">
                <span class="meta-pill">${escapeHtml(current.vendor.icon)} ${escapeHtml(current.vendor.shortCode)}</span>
                <span class="meta-pill">${escapeHtml(current.topic.title)}</span>
                <span class="meta-pill">${escapeHtml(t('levelLabel', { level: current.difficulty }))}</span>
                <span class="meta-pill">${escapeHtml(t('drillStatusLabel', { status: statusText }))}</span>
              </div>
              <a href="${current.route}" class="btn" style="padding:5px 10px;font-size:12px">${escapeHtml(t('studyTopicBtn'))} ↗</a>
            </div>

            <h2 class="drill-question">${escapeHtml(current.q)}</h2>

            ${
              state.drill.revealed
                ? `<div class="drill-answer-box">${escapeHtml(current.a)}</div>
                  ${renderDrillDebrief(current)}`
                : ''
            }

            <div class="drill-actions">
              ${
                !state.drill.revealed
                  ? `<button type="button" class="btn btn-primary" id="drill-reveal-btn">${escapeHtml(t('drillRevealAnswer'))}</button>`
                  : `<button type="button" class="btn btn-success${currentStatus === 'gotIt' ? ' active' : ''}" id="drill-gotit-btn">${escapeHtml(t('drillGotItBtn'))}</button>
                     <button type="button" class="btn btn-warning${currentStatus === 'reviewAgain' ? ' active' : ''}" id="drill-review-btn">${escapeHtml(t('drillReviewBtn'))}</button>`
              }
              <button type="button" class="btn" id="drill-prev-btn">${escapeHtml(t('drillPrevBtn'))}</button>
              <button type="button" class="btn" id="drill-next-btn">${escapeHtml(t('drillNextBtn'))}</button>
            </div>
          </div>
        </article>
      `;
    }

    dom.main.innerHTML = controlsHtml + cardHtml;

    const vendorSel = document.getElementById('drill-vendor');
    const diffSel = document.getElementById('drill-difficulty');
    const modeSel = document.getElementById('drill-mode');
    document.getElementById('drill-english').onchange = e => {
      state.drill.english = e.target.checked;
      saveString('sne_drill_english',state.drill.english);
      buildQAPool();
      const byId = new Map(state.qaPool.map(q=>[q.qaKey,q]));
      state.drill.queue = state.drill.queue.map(q=>byId.get(q.qaKey));
      renderDrillView();
      document.getElementById('drill-english').focus();
    };

    if (vendorSel) {
      vendorSel.addEventListener('change', () => {
        state.drill.vendorId = vendorSel.value;
        buildDrillQueue(false);
        renderDrillView();
      });
    }
    if (diffSel) {
      diffSel.addEventListener('change', () => {
        state.drill.difficulty = diffSel.value;
        buildDrillQueue(false);
        renderDrillView();
      });
    }
    if (modeSel) {
      modeSel.addEventListener('change', () => {
        state.drill.mode = modeSel.value;
        buildDrillQueue(false);
        renderDrillView();
      });
    }

    const shuffleBtn = document.getElementById('drill-shuffle-btn');
    if (shuffleBtn) {
      shuffleBtn.addEventListener('click', () => {
        buildDrillQueue(true);
        renderDrillView();
        showToast(t('drillShuffledToast'));
      });
    }

    const resetBtn = document.getElementById('drill-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.drillStatus = {};
        saveJson(STORAGE_KEYS.drill, {});
        buildDrillQueue(false);
        renderDrillView();
        showToast(t('drillResetToast'));
      });
    }

    const showAllBtn = document.getElementById('drill-show-all-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', () => {
        state.drill.vendorId = 'all';
        state.drill.difficulty = 'all';
        state.drill.mode = 'all';
        buildDrillQueue(false);
        renderDrillView();
      });
    }

    const revealBtn = document.getElementById('drill-reveal-btn');
    if (revealBtn) {
      revealBtn.addEventListener('click', () => {
        state.drill.revealed = true;
        renderDrillView();
      });
    }

    const gotItBtn = document.getElementById('drill-gotit-btn');
    if (gotItBtn && current) {
      gotItBtn.addEventListener('click', () => {
        state.drillStatus[current.qaKey] = 'gotIt';
        saveJson(STORAGE_KEYS.drill, state.drillStatus);
        advanceDrill(1);
      });
    }

    const reviewBtn = document.getElementById('drill-review-btn');
    if (reviewBtn && current) {
      reviewBtn.addEventListener('click', () => {
        state.drillStatus[current.qaKey] = 'reviewAgain';
        saveJson(STORAGE_KEYS.drill, state.drillStatus);
        advanceDrill(1);
      });
    }

    const prevBtn = document.getElementById('drill-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', () => advanceDrill(-1));

    const nextBtn = document.getElementById('drill-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', () => advanceDrill(1));
  }

  function advanceDrill(delta) {
    if (!state.drill.queue.length) return;
    state.drill.index = (state.drill.index + delta + state.drill.queue.length) % state.drill.queue.length;
    state.drill.revealed = false;
    renderDrillView();
  }

  // --------------------------------------------------------------------------
  // 17. GLOBAL EVENT LISTENERS & INIT
  // --------------------------------------------------------------------------
  function bindGlobalEvents() {
    document.getElementById('academy-nav').onclick = () => {
      if (isSearchOverlayActive()) resetSearchAndFilters();
      navigate('#/academy');
    };
    dom.skipLink.onclick = event => {
      event.preventDefault();
      dom.main.focus();
    };
    window.addEventListener('hashchange', handleRouteChange);

    dom.themeBtn.addEventListener('click', cycleTheme);

    if (dom.langSwitcher) {
      dom.langSwitcher.addEventListener('click', evt => {
        const btn = evt.target.closest('.lang-btn');
        if (!btn) return;
        const lang = btn.getAttribute('data-lang');
        if (lang) setLanguage(lang);
      });
    }

    dom.navRoadmapBtn.addEventListener('click', () => navigate('#/roadmap'));
    dom.navDrillBtn.addEventListener('click', () => navigate('#/drill'));

    dom.sidebarToggle.addEventListener('click', () => {
      if(narrowMenu.matches){
        compactMenuOpen=!compactMenuOpen;
        syncMenu();
        if(compactMenuOpen)document.getElementById('close-compact-menu').focus();
        return;
      }
      state.sidebarOpen = !state.sidebarOpen;
      saveString(STORAGE_KEYS.sidebarOpen, String(state.sidebarOpen));
      syncMenu();
    });
    dom.sidebar.addEventListener('click',event=>{
      if(compactMenuOpen&&event.target.closest('a,#close-compact-menu')){
        compactMenuOpen=false;
        syncMenu();
        dom.sidebarToggle.focus();
      }
    });

    const brandLink = document.getElementById('brand-home-link');
    if (brandLink) {
      brandLink.addEventListener('click', () => {
        if (isSearchOverlayActive()) resetSearchAndFilters();
      });
    }

    dom.searchInput.addEventListener('input', () => {
      state.searchQuery = dom.searchInput.value;
      renderApp();
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.searchInput.focus();
      renderApp();
    });

    dom.filterGroup.addEventListener('click', evt => {
      const chip = evt.target.closest('.filter-chip');
      if (!chip) return;
      const filterVal = chip.getAttribute('data-filter');
      if (!filterVal) return;

      state.activeFilter = filterVal;
      dom.filterGroup.querySelectorAll('.filter-chip').forEach(c => {
        const active = c === chip;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      renderApp();
    });

    document.addEventListener('keydown', evt => {
      if(evt.key==='Escape'&&compactMenuOpen){
        compactMenuOpen=false;
        syncMenu();
        dom.sidebarToggle.focus();
        return;
      }
      const tag = document.activeElement ? document.activeElement.tagName : '';
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (evt.key === '/' && !isTyping) {
        evt.preventDefault();
        dom.searchInput.focus();
      } else if (evt.key === 'Escape' && document.activeElement === dom.searchInput) {
        if (state.searchQuery) {
          state.searchQuery = '';
          dom.searchInput.value = '';
          renderApp();
        } else {
          dom.searchInput.blur();
        }
      }
    });

    dom.main.addEventListener('click', evt => {
      const resultLink = evt.target.closest('.search-result-card');
      if (resultLink) {
        state.searchQuery = '';
        state.activeFilter = 'all';
        dom.searchInput.value = '';
        dom.filterGroup.querySelectorAll('.filter-chip').forEach(c => {
          const isAll = c.getAttribute('data-filter') === 'all';
          c.classList.toggle('active', isAll);
          c.setAttribute('aria-pressed', String(isAll));
        });
      }
    });
  }

  function init() {
    applyTheme();
    normalizeCurriculumData();
    applyLanguageChrome();
    bindGlobalEvents();

    if (!window.location.hash) {
      window.history.replaceState(null, '', '#/home');
      state.route = { view: 'home' };
    }
    renderApp();
  }

  init();
})();
